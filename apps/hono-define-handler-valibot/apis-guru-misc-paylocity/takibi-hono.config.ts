import { defineConfig } from 'takibi-hono/config'

// Paylocity API 2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/paylocity.com/2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/paylocity.com/2/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
