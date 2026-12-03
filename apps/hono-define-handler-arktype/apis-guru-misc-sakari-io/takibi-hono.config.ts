import { defineConfig } from 'takibi-hono/config'

// Sakari 1.0.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/sakari.io/1.0.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/sakari.io/1.0.1/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
