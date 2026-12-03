import { defineConfig } from 'takibi-hono/config'

// Payment Initiation API 3.1.7, official OpenAPI spec:
// https://api.apis.guru/v2/specs/openbanking.org.uk/payment-initiation-openapi/3.1.7/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/openbanking.org.uk/payment-initiation-openapi/3.1.7/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
