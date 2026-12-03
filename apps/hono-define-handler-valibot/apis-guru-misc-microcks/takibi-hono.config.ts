import { defineConfig } from 'takibi-hono/config'

// Microcks API v1.7 1.7.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/microcks.local/1.7.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/microcks.local/1.7.0/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
