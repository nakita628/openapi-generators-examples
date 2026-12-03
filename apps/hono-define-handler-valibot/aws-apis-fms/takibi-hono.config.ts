import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Firewall Management Service 2018-01-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/fms/2018-01-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/fms/2018-01-01/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
