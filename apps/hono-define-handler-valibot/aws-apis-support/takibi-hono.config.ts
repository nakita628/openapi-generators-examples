import { defineConfig } from 'takibi-hono/config'

// AWS Support 2013-04-15, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/support/2013-04-15/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/support/2013-04-15/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
