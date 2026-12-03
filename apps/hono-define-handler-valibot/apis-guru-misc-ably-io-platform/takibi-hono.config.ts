import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Platform API 1.1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/ably.io/platform/1.1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/ably.io/platform/1.1.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
