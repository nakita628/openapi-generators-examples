import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Interzoid Get Company Name Match Similarity Key API 1.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/interzoid.com/getcompanymatch/1.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/interzoid.com/getcompanymatch/1.0.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
