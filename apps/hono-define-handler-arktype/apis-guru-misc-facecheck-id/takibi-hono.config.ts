import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Facial Recognition Reverse Image Face Search API v1.02, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/facecheck.id/v1.02/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/facecheck.id/v1.02/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
