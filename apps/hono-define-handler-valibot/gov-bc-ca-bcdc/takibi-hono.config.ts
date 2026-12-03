import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // BC Data Catalogue API 3.0.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/gov.bc.ca/bcdc/3.0.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/gov.bc.ca/bcdc/3.0.1/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
