import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Hardware Sentry TrueSight Presentation Server REST API 11.1.00, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/truesight.local/11.1.00/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/truesight.local/11.1.00/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
