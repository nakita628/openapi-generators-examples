import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Listen API: Podcast Search, Directory, and Insights API 2.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/listennotes.com/2.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/listennotes.com/2.0/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
