import { defineConfig } from 'takibi-hono/config'

// FraudLabs Pro Fraud Detection 1.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/fraudlabspro.com/fraud-detection/1.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/fraudlabspro.com/fraud-detection/1.1/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
