import { defineConfig } from 'takibi-hono/config'

// AWS Marketplace Entitlement Service 2017-01-11, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/entitlement.marketplace/2017-01-11/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/entitlement.marketplace/2017-01-11/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
