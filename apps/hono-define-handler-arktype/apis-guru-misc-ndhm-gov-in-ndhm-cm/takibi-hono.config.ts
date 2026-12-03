import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Health Data Consent Manager 0.5, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/ndhm.gov.in/ndhm-cm/0.5/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/ndhm.gov.in/ndhm-cm/0.5/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
