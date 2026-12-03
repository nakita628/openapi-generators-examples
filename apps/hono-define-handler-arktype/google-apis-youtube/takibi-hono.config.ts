import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // YouTube Data API v3 v3, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/youtube/v3/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/youtube/v3/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
