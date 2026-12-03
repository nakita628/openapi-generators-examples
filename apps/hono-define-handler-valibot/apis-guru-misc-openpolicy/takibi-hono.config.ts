import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Open Policy Agent (OPA) REST API 0.28.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/openpolicy.local/0.28.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/openpolicy.local/0.28.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
