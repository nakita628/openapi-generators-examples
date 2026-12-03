import { defineConfig } from 'openapi-to-trpc'

// Supabase API (v1) 1.0.0, official OpenAPI spec:
// https://api.supabase.com/api/v1-json
export default defineConfig({ input: 'https://api.supabase.com/api/v1-json', schema: 'arktype' })
