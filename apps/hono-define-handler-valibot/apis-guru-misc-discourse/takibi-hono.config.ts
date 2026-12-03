import { defineConfig } from 'takibi-hono/config'

// Discourse API Documentation latest, official OpenAPI spec:
// https://api.apis.guru/v2/specs/discourse.local/latest/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/discourse.local/latest/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
