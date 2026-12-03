import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // FraudLabs Pro Fraud Detection 1.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/fraudlabspro.com/fraud-detection/1.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/fraudlabspro.com/fraud-detection/1.1/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
