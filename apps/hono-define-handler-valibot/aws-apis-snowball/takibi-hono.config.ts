import { defineConfig } from 'takibi-hono/config'

// Amazon Import/Export Snowball 2016-06-30, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/snowball/2016-06-30/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/snowball/2016-06-30/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
