import { defineConfig } from 'takibi-hono/config'

// Billingo API v3 3.0.7, official OpenAPI spec:
// https://api.apis.guru/v2/specs/billingo.hu/3.0.7/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/billingo.hu/3.0.7/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
