import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Datasette API v1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/datasette.local/v1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/datasette.local/v1/openapi.yaml',
  schema: 'effect', defineHandler: { output: 'src/routes.ts', template: true },
})
