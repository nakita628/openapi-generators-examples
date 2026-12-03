import { defineConfig } from 'takibi-hono/config'

// Dataflow API v1b3, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/dataflow/v1b3/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/dataflow/v1b3/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
