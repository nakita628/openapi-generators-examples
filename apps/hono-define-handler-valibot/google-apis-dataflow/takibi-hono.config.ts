import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Dataflow API v1b3, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/dataflow/v1b3/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/dataflow/v1b3/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
