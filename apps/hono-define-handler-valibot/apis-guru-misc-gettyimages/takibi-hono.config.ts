import { defineConfig } from 'takibi-hono/config'

// Getty Images 3, official OpenAPI spec:
// https://api.apis.guru/v2/specs/gettyimages.com/3/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/gettyimages.com/3/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
