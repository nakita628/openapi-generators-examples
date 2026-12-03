import { defineConfig } from 'takibi-hono/config'

// RAWG Video Games Database API v1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/rawg.io/v1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/rawg.io/v1.0/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
