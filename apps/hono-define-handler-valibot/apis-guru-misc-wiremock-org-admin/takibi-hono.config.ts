import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // WireMock 2.35.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/wiremock.org/admin/2.35.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/wiremock.org/admin/2.35.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
