import { defineConfig } from 'takibi-hono/config'

// Amazon Detective 2018-10-26, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/detective/2018-10-26/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/detective/2018-10-26/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
