import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Supabase Auth REST API latest, official OpenAPI spec:
  // https://github.com/supabase/auth/blob/0725a1d90cd9fbbb2a26f3baf18afd400a436f66/openapi.yaml
  input: 'https://raw.githubusercontent.com/supabase/auth/master/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
