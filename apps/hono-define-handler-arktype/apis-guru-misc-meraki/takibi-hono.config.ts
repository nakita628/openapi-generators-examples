import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Meraki Dashboard API 0.0.0-streaming, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/meraki.com/0.0.0-streaming/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/meraki.com/0.0.0-streaming/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
