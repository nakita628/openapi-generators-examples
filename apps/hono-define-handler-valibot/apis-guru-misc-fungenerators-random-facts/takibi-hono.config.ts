import { defineConfig } from 'takibi-hono/config'

// Facts API 1.5, official OpenAPI spec:
// https://api.apis.guru/v2/specs/fungenerators.com/random-facts/1.5/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/fungenerators.com/random-facts/1.5/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
