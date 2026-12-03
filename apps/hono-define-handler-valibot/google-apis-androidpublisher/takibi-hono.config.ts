import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Google Play Android Developer API v3, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/androidpublisher/v3/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/androidpublisher/v3/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
