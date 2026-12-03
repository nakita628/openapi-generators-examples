import { defineConfig } from 'takibi-hono/config'

// WireMock 2.35.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/wiremock.org/admin/2.35.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/wiremock.org/admin/2.35.0/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
