import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Redocly Museum API 1.2.1, official OpenAPI spec:
  // https://github.com/Redocly/museum-openapi-example/blob/2770b2b2e59832d245c7b0eb0badf6568d7efb53/openapi.yaml
  input: 'https://raw.githubusercontent.com/Redocly/museum-openapi-example/main/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
