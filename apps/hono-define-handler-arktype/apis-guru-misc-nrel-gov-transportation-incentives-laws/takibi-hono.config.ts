import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Transportation Laws and Incentives 0.1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/nrel.gov/transportation-incentives-laws/0.1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/nrel.gov/transportation-incentives-laws/0.1.0/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
