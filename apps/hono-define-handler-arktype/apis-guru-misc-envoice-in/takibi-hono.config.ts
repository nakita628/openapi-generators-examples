import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // API v1.0.0 v1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/envoice.in/v1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/envoice.in/v1/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
