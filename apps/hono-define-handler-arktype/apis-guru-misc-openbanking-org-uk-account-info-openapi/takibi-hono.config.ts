import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Account and Transaction API Specification 3.1.7, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/openbanking.org.uk/account-info-openapi/3.1.7/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/openbanking.org.uk/account-info-openapi/3.1.7/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
