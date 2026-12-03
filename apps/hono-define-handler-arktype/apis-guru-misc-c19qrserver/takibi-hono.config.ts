import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // API for the COVID-19 Tracking QR Code Signin Server. 1.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/c19qrserver.local/1.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/c19qrserver.local/1.1/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
