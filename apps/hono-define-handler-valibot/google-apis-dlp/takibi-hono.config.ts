import { defineConfig } from 'takibi-hono/config'

// Cloud Data Loss Prevention (DLP) API v2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/dlp/v2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/dlp/v2/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
