import { defineConfig } from 'takibi-hono/config'

// Confirmation of Funds API Specification 3.1.7, official OpenAPI spec:
// https://api.apis.guru/v2/specs/openbanking.org.uk/confirmation-funds-openapi/3.1.7/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/openbanking.org.uk/confirmation-funds-openapi/3.1.7/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
