import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Wordnik 4.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/wordnik.com/4.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/wordnik.com/4.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
