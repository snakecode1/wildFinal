import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https:/mjylwaseipnnyzkqwqvk.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1qeWx3YXNlaXBubnl6a3F3cXZrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI2NzYxNTgsImV4cCI6MjA2ODI1MjE1OH0.6FEHhvQd4evgwt2bxYgLklMtOA1T50_9Tia2S7v1MhE";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
