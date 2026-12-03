import { defineConfig } from 'takibi-hono/config'

// AWS Resource Groups 2017-11-27, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/resource-groups/2017-11-27/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/resource-groups/2017-11-27/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
