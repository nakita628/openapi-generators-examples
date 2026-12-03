import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Access Approval API v1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/accessapproval/v1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/accessapproval/v1/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
