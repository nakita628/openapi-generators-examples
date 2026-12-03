import { defineConfig } from 'takibi-hono/config'

// ThreatJammer.com User API 1.2.20, official OpenAPI spec:
// https://api.apis.guru/v2/specs/threatjammer.com/1.2.20/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/threatjammer.com/1.2.20/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
