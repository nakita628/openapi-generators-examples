import { defineConfig } from 'takibi-hono/config'

// Apicurio Registry API [v2] 2.4.x, official OpenAPI spec:
// https://api.apis.guru/v2/specs/apicurio.local/registry/2.4.x/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/apicurio.local/registry/2.4.x/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
