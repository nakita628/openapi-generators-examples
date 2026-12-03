import { defineConfig } from 'takibi-hono/config'

// AWS Budgets 2016-10-20, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/budgets/2016-10-20/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/budgets/2016-10-20/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
