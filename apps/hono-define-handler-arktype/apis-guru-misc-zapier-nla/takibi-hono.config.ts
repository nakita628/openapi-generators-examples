import { defineConfig } from 'takibi-hono/config'

// Zapier Natural Language Actions (NLA) API - Beta 1.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/zapier.com/nla/1.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/zapier.com/nla/1.0.0/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
