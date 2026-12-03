import { defineConfig } from 'takibi-hono/config'

// Rumble API (deprecated) 2.15.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/rumble.run/2.15.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/rumble.run/2.15.0/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
