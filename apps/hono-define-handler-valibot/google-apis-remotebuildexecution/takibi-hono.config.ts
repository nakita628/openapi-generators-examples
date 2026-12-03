import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Remote Build Execution API v1alpha, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/remotebuildexecution/v1alpha/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/remotebuildexecution/v1alpha/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
