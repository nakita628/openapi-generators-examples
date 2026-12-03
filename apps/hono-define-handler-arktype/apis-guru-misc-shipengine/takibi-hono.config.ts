import { defineConfig } from 'takibi-hono/config'

// ShipEngine API 1.1.202303022103, official OpenAPI spec:
// https://api.apis.guru/v2/specs/shipengine.com/1.1.202303022103/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/shipengine.com/1.1.202303022103/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
