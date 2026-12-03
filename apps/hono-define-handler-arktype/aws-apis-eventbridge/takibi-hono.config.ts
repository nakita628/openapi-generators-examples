import { defineConfig } from 'takibi-hono/config'

// Amazon EventBridge 2015-10-07, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/eventbridge/2015-10-07/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/eventbridge/2015-10-07/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
