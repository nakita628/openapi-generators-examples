import { defineConfig } from 'takibi-hono/config'

// Orthanc API 1.11.3, official OpenAPI spec:
// https://api.apis.guru/v2/specs/orthanc-server.com/1.11.3/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/orthanc-server.com/1.11.3/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
