import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // CCF Governance 5.0.2, official OpenAPI spec:
  // https://github.com/microsoft/CCF/blob/c1f5b0c73c52fa8eaed484a48ec487b902b33c38/doc/schemas/gov_openapi.json
  input: 'https://raw.githubusercontent.com/microsoft/CCF/main/doc/schemas/gov_openapi.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
