import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Marketplace Commerce Analytics 2015-07-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/marketplacecommerceanalytics/2015-07-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/marketplacecommerceanalytics/2015-07-01/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
