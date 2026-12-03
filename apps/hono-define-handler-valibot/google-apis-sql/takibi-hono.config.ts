import { defineConfig } from 'takibi-hono/config'

// Cloud SQL Admin API v1beta4, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/sql/v1beta4/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/sql/v1beta4/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
