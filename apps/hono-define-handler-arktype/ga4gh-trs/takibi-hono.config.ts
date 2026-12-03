import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // GA4GH Tool Discovery API 2.1.0, official OpenAPI spec:
  // https://github.com/ga4gh/tool-registry-service-schemas/blob/d13ae5b7695a31ffe191fbde1ea538f85212663a/openapi/openapi.yaml
  input: 'https://raw.githubusercontent.com/ga4gh/tool-registry-service-schemas/develop/openapi/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
