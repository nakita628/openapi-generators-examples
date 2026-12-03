import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Migration Center API v1alpha1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/migrationcenter/v1alpha1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/migrationcenter/v1alpha1/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
