import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Campaign Manager 360 API v3.4, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/dfareporting/v3.4/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/dfareporting/v3.4/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
