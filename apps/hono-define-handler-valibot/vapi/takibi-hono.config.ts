import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Vapi API 1.0, official OpenAPI spec:
  // https://api.vapi.ai/api-json
  input: 'https://api.vapi.ai/api-json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
