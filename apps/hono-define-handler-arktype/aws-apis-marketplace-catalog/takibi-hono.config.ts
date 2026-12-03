import { defineConfig } from 'takibi-hono/config'

// AWS Marketplace Catalog Service 2018-09-17, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/marketplace-catalog/2018-09-17/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/marketplace-catalog/2018-09-17/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
