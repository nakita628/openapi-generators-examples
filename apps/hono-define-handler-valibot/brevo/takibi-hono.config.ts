import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Brevo API 3.0.0, official OpenAPI spec:
  // https://api.brevo.com/v3/swagger_definition_v3.yml
  input: 'https://api.brevo.com/v3/swagger_definition_v3.yml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
