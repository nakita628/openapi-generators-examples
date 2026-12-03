import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Drive API v3, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/drive/v3/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/drive/v3/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
