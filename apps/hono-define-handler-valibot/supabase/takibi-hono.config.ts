import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Supabase API (v1) 1.0.0, official OpenAPI spec:
  // https://api.supabase.com/api/v1-json
  input: 'https://api.supabase.com/api/v1-json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
