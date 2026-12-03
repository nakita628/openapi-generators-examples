import { defineConfig } from 'takibi-hono/config'

// WikiPathways Webservices 1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/wikipathways.org/1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/wikipathways.org/1.0/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
