import { defineConfig } from 'takibi-hono/config'

// Supabase Auth REST API latest, official OpenAPI spec:
// https://github.com/supabase/auth/blob/0725a1d90cd9fbbb2a26f3baf18afd400a436f66/openapi.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/supabase/auth/master/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
