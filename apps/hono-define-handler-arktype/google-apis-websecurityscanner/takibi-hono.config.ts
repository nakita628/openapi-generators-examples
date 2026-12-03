import { defineConfig } from 'takibi-hono/config'

// Web Security Scanner API v1beta, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/websecurityscanner/v1beta/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/websecurityscanner/v1beta/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
