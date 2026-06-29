import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export async function saveConsultation(data) {
  console.log("saveConsultation called");
  console.log(data);

  const { error } = await supabase
    .from("consultations")
    .insert([data]);

  if (error) {
    console.error(error);
    throw error;
  }

  console.log("Saved successfully");

  return data.id;
}

export async function getConsultations(date) {
  let query = supabase
    .from("consultations")
    .select("*")
    .order("savedAt", { ascending: false });

  if (date) {
    query = query.eq("date", date);
  }

  const { data, error } = await query;

  if (error) throw error;

  return data || [];
}

export async function approveConsultation(id) {
  const { data, error } = await supabase
    .from("consultations")
    .update({
      approved: true,
      approvedAt: new Date().toISOString(),
    })
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;

  return data;
}

export async function updateConsultationSoap(id, soap) {
  const { data, error } = await supabase
    .from("consultations")
    .update({
      soap,
    })
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;

  return data;
}