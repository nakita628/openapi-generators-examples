import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Alerter System API 1.6.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/alertersystem.com/1.6.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/alertersystem.com/1.6.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
