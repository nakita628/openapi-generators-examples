import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Libre Graph API v1.0.4, official OpenAPI spec:
  // https://github.com/owncloud/libre-graph-api/blob/d42b2868f6b7afec9b7e4f9f2cc5e55c8646cd0a/api/openapi-spec/v1.0.yaml
  input: 'https://raw.githubusercontent.com/owncloud/libre-graph-api/main/api/openapi-spec/v1.0.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
