import { defineConfig } from 'takibi-hono/config'

// TrapStreet API 1.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/trapstreet.com/1.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/trapstreet.com/1.0.0/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
