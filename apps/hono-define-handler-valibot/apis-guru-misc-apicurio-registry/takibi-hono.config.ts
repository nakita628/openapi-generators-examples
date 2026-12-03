import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Apicurio Registry API [v2] 2.4.x, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/apicurio.local/registry/2.4.x/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/apicurio.local/registry/2.4.x/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
