import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Google Mirror v1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/mirror/v1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/mirror/v1/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
