import { defineConfig } from 'takibi-hono/config'

// Wordnik 4.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/wordnik.com/4.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/wordnik.com/4.0/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
