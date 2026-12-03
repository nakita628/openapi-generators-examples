import { defineConfig } from 'takibi-hono/config'

// Google Play EMM API v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/androidenterprise/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/androidenterprise/v1/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
