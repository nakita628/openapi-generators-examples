import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Prime ReportStream 0.2.0-oas3, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/cdcgov.local/prime-data-hub/0.2.0-oas3/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/cdcgov.local/prime-data-hub/0.2.0-oas3/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
