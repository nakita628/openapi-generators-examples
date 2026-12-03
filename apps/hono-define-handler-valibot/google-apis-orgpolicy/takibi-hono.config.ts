import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Organization Policy API v2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/orgpolicy/v2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/orgpolicy/v2/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
