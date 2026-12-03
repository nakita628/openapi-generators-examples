import { defineConfig } from 'takibi-hono/config'

// Enode API 1.3.10, official OpenAPI spec:
// https://api.apis.guru/v2/specs/enode.io/1.3.10/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/enode.io/1.3.10/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
