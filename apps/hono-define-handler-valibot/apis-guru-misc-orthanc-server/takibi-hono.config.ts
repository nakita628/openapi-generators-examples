import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Orthanc API 1.11.3, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/orthanc-server.com/1.11.3/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/orthanc-server.com/1.11.3/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
