import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Portfolio Optimizer 1.0.9, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/portfoliooptimizer.io/1.0.9/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/portfoliooptimizer.io/1.0.9/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
