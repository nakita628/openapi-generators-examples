import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Replicate HTTP API 1.0.0-a1, official OpenAPI spec:
  // https://api.replicate.com/openapi.json
  input: 'https://api.replicate.com/openapi.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
