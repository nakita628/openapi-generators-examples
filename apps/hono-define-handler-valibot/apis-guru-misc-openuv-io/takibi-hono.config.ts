import { defineConfig } from 'takibi-hono/config'

// OpenUV - Global Real-Time UV Index Forecast API v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/openuv.io/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/openuv.io/v1/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
