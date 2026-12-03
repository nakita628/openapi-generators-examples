import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Klarna Payments API V1 1.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/klarna.com/payments/1.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/klarna.com/payments/1.0.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
