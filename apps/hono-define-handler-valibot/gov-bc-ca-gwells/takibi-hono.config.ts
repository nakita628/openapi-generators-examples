import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Groundwater Wells, Aquifers and Registry API v1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/gov.bc.ca/gwells/v1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/gov.bc.ca/gwells/v1/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
