import { defineConfig } from 'takibi-hono/config'

// Analytics Reporting API v4, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/analyticsreporting/v4/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/analyticsreporting/v4/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
