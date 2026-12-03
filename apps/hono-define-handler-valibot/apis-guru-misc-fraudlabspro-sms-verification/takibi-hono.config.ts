import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // FraudLabs Pro SMS Verification 1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/fraudlabspro.com/sms-verification/1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/fraudlabspro.com/sms-verification/1.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
