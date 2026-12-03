import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Search Ads 360 Reporting API v0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/searchads360/v0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/searchads360/v0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
