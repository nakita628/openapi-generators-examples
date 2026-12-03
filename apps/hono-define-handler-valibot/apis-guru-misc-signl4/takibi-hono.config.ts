import { defineConfig } from 'takibi-hono/config'

// SIGNL4 API v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/signl4.com/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/signl4.com/v1/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
