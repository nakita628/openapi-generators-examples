import { defineConfig } from 'takibi-hono/config'

// GeoMark Web Service REST API 4.1.2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/gov.bc.ca/geomark/4.1.2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/gov.bc.ca/geomark/4.1.2/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
