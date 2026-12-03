import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Open States API v3 2021.11.12, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/openstates.org/2021.11.12/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/openstates.org/2021.11.12/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
