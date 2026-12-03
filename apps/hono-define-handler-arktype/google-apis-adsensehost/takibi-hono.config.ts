import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AdSense Host API v4.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/adsensehost/v4.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/adsensehost/v4.1/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
