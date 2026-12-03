import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // ShipEngine API 1.1.202303022103, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/shipengine.com/1.1.202303022103/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/shipengine.com/1.1.202303022103/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
