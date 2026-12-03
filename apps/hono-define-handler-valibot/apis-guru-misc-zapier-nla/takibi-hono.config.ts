import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Zapier Natural Language Actions (NLA) API - Beta 1.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/zapier.com/nla/1.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/zapier.com/nla/1.0.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
