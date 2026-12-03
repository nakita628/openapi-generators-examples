import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Marketcheck APIs 2.01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/apigee.net/marketcheck-cars/2.01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/apigee.net/marketcheck-cars/2.01/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
