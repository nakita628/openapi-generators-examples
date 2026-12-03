import { defineConfig } from 'takibi-hono/config'

// AWS Resource Access Manager 2018-01-04, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/ram/2018-01-04/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/ram/2018-01-04/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
