import { defineConfig } from 'takibi-hono/config'

// Prime ReportStream 0.2.0-oas3, official OpenAPI spec:
// https://api.apis.guru/v2/specs/cdcgov.local/prime-data-hub/0.2.0-oas3/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/cdcgov.local/prime-data-hub/0.2.0-oas3/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
