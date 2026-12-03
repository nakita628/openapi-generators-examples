import { defineConfig } from 'takibi-hono/config'

// AWSMarketplace Metering 2016-01-14, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/meteringmarketplace/2016-01-14/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/meteringmarketplace/2016-01-14/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
