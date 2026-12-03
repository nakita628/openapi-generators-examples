import { defineConfig } from 'takibi-hono/config'

// Bungie.Net API 2.18.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/bungie.net/2.18.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/bungie.net/2.18.0/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
