import { defineConfig } from 'takibi-hono/config'

// Anchore Engine API Server 0.1.20, official OpenAPI spec:
// https://api.apis.guru/v2/specs/anchore.io/0.1.20/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/anchore.io/0.1.20/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
