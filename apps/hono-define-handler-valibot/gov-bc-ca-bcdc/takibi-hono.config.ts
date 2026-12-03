import { defineConfig } from 'takibi-hono/config'

// BC Data Catalogue API 3.0.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/gov.bc.ca/bcdc/3.0.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/gov.bc.ca/bcdc/3.0.1/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
