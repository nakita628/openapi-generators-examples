import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // DoubleClick Bid Manager API v1.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/doubleclickbidmanager/v1.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/doubleclickbidmanager/v1.1/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
