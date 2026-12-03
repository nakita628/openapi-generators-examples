import { defineConfig } from 'takibi-hono/config'

// IP2Location.io IP Geolocation API 1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/ip2location.io/1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/ip2location.io/1.0/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
