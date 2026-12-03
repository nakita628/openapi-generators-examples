import { defineConfig } from 'takibi-hono/config'

// Rudder API 16, official OpenAPI spec:
// https://api.apis.guru/v2/specs/rudder.example.local/16/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/rudder.example.local/16/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
