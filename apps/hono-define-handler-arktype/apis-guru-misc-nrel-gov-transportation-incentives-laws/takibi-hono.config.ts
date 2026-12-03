import { defineConfig } from 'takibi-hono/config'

// Transportation Laws and Incentives 0.1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/nrel.gov/transportation-incentives-laws/0.1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/nrel.gov/transportation-incentives-laws/0.1.0/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
