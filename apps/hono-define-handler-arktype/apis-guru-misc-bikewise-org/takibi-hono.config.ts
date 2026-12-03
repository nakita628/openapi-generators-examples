import { defineConfig } from 'takibi-hono/config'

// BikeWise API v2 v2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/bikewise.org/v2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/bikewise.org/v2/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
