import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Payment Initiation API 4.0.1, official OpenAPI spec:
  // https://github.com/OpenBankingUK/read-write-api-specs/blob/484a1795680d9852600247878b9fd2bfe584c0aa/dist/openapi/payment-initiation-openapi.yaml
  input: 'https://raw.githubusercontent.com/OpenBankingUK/read-write-api-specs/master/dist/openapi/payment-initiation-openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
