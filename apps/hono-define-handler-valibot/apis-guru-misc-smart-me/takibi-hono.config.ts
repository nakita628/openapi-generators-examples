import { defineConfig } from 'takibi-hono/config'

// smart-me v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/smart-me.com/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/smart-me.com/v1/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
