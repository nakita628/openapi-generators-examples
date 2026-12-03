import { defineConfig } from 'takibi-hono/config'

// Marketcheck APIs 2.01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/apigee.net/marketcheck-cars/2.01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/apigee.net/marketcheck-cars/2.01/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
