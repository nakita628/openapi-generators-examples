import { defineConfig } from 'takibi-hono/config'

// Amazon WorkLink 2018-09-25, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/worklink/2018-09-25/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/worklink/2018-09-25/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
