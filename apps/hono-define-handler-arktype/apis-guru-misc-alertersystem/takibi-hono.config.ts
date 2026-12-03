import { defineConfig } from 'takibi-hono/config'

// Alerter System API 1.6.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/alertersystem.com/1.6.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/alertersystem.com/1.6.0/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
