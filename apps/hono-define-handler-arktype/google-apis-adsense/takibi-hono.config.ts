import { defineConfig } from 'takibi-hono/config'

// AdSense Management API v1.4, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/adsense/v1.4/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/adsense/v1.4/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
