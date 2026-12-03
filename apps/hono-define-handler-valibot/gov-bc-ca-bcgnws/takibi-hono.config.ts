import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // BC Geographical Names Web Service - REST API 3.x.x, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/gov.bc.ca/bcgnws/3.x.x/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/gov.bc.ca/bcgnws/3.x.x/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
