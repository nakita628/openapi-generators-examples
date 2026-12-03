import { defineConfig } from 'takibi-hono/config'

// AWS Savings Plans 2019-06-28, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/savingsplans/2019-06-28/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/savingsplans/2019-06-28/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
