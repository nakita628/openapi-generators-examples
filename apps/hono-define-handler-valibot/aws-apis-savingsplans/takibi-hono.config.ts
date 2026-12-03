import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Savings Plans 2019-06-28, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/savingsplans/2019-06-28/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/savingsplans/2019-06-28/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
