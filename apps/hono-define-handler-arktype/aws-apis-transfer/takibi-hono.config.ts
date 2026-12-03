import { defineConfig } from 'takibi-hono/config'

// AWS Transfer Family 2018-11-05, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/transfer/2018-11-05/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/transfer/2018-11-05/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
