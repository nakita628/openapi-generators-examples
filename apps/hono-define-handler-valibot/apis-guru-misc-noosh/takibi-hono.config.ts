import { defineConfig } from 'takibi-hono/config'

// Noosh API application 1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/noosh.com/1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/noosh.com/1.0/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
