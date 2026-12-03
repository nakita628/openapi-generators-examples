import { defineConfig } from 'takibi-hono/config'

// Meraki Dashboard API 0.0.0-streaming, official OpenAPI spec:
// https://api.apis.guru/v2/specs/meraki.com/0.0.0-streaming/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/meraki.com/0.0.0-streaming/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
