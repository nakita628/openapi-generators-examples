import { defineConfig } from 'takibi-hono/config'

// Safe Browsing API v4, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/safebrowsing/v4/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/safebrowsing/v4/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
