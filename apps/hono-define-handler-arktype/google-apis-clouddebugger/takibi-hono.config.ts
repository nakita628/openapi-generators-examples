import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Cloud Debugger API v2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/clouddebugger/v2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/clouddebugger/v2/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
