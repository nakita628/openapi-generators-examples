import { defineConfig } from 'takibi-hono/config'

// Flat API 2.13.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/flat.io/2.13.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/flat.io/2.13.0/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
