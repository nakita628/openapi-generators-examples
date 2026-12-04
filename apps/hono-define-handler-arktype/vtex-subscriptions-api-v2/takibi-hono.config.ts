import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Subscriptions API (v2 - DEPRECATED) 1.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/vtex.local/Subscriptions-API-(v2)/1.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/vtex.local/Subscriptions-API-(v2)/1.0/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
