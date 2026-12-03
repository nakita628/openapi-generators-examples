import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Genomics API v2alpha1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/genomics/v2alpha1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/genomics/v2alpha1/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
