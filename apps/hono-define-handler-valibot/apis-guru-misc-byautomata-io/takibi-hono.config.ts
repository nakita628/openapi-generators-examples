import { defineConfig } from 'takibi-hono/config'

// Automata Market Intelligence API 1.0.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/byautomata.io/1.0.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/byautomata.io/1.0.1/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
