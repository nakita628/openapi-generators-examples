import { defineConfig } from 'takibi-hono/config'

// Content API for Shopping v2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/shoppingcontent/v2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/shoppingcontent/v2/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
