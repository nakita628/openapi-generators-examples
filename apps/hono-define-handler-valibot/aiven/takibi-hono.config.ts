import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Aiven API Documentation v1, official OpenAPI spec:
  // https://api.aiven.io/doc/openapi.json
  input: 'https://api.aiven.io/doc/openapi.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
