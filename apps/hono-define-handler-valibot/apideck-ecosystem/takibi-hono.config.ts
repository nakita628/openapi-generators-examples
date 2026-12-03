import { defineConfig } from 'takibi-hono/config'

// Ecosystem API 0.0.6, official OpenAPI spec:
// https://api.apis.guru/v2/specs/apideck.com/ecosystem/0.0.6/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/apideck.com/ecosystem/0.0.6/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
