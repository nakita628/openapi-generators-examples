import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Accelerated Mobile Pages (AMP) URL API v1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/acceleratedmobilepageurl/v1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/acceleratedmobilepageurl/v1/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
