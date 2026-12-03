import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Exa Public API 2.0.0, official OpenAPI spec:
  // https://github.com/exa-labs/openapi-spec/blob/ebdf275f7272274a8d8592d62c80f7dd0196e6aa/exa-openapi-spec.yaml
  input: 'https://raw.githubusercontent.com/exa-labs/openapi-spec/master/exa-openapi-spec.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
