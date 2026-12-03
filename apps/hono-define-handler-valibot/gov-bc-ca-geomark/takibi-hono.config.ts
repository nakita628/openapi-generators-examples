import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // GeoMark Web Service REST API 4.1.2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/gov.bc.ca/geomark/4.1.2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/gov.bc.ca/geomark/4.1.2/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
