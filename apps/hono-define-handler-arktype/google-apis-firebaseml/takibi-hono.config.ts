import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Firebase ML API v1beta2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/firebaseml/v1beta2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/firebaseml/v1beta2/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
