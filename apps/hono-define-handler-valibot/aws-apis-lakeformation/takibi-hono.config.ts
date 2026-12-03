import { defineConfig } from 'takibi-hono/config'

// AWS Lake Formation 2017-03-31, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/lakeformation/2017-03-31/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/lakeformation/2017-03-31/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
