import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Display & Video 360 API v2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/displayvideo/v2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/displayvideo/v2/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
