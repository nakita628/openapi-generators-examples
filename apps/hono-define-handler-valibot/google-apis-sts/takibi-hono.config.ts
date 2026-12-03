import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Security Token Service API v1beta, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/sts/v1beta/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/sts/v1beta/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
