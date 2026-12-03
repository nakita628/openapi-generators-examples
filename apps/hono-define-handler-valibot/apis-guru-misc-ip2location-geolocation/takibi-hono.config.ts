import { defineConfig } from 'takibi-hono/config'

// IP2Location IP Geolocation 1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/ip2location.com/geolocation/1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/ip2location.com/geolocation/1.0/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
