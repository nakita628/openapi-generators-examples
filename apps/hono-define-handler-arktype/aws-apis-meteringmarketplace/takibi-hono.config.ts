import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWSMarketplace Metering 2016-01-14, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/meteringmarketplace/2016-01-14/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/meteringmarketplace/2016-01-14/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
