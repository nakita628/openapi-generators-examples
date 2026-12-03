import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Enode API 1.3.10, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/enode.io/1.3.10/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/enode.io/1.3.10/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
