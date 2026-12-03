import { defineConfig } from 'takibi-hono/config'

// Authorized Partner API Specification 1.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/digitallocker.gov.in/authpartner/1.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/digitallocker.gov.in/authpartner/1.0.0/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
