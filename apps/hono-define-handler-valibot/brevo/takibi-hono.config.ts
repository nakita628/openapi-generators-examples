import { defineConfig } from 'takibi-hono/config'

// Brevo API 3.0.0, official OpenAPI spec:
// https://api.brevo.com/v3/swagger_definition_v3.yml
export default defineConfig({ input: 'https://api.brevo.com/v3/swagger_definition_v3.yml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
