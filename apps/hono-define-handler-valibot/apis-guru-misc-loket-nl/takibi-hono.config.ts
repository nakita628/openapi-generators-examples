import { defineConfig } from 'takibi-hono/config'

// Loket.nl API V2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/loket.nl/V2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/loket.nl/V2/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
