import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Stream Chat API v79.19.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/stream-io-api.com/v79.19.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/stream-io-api.com/v79.19.1/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
