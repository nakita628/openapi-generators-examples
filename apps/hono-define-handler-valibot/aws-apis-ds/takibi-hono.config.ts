import { defineConfig } from 'takibi-hono/config'

// AWS Directory Service 2015-04-16, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/ds/2015-04-16/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/ds/2015-04-16/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
