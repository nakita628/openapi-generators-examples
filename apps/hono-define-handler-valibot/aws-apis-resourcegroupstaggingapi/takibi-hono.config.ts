import { defineConfig } from 'takibi-hono/config'

// AWS Resource Groups Tagging API 2017-01-26, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/resourcegroupstaggingapi/2017-01-26/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/resourcegroupstaggingapi/2017-01-26/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
