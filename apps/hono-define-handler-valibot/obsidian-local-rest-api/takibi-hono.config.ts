import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Local REST API for Obsidian 1.0, official OpenAPI spec:
  // https://github.com/coddingtonbear/obsidian-local-rest-api/blob/ef36bf3a7ec4a05a728e4e474d5a448c3aa33c0d/docs/openapi.yaml
  input: 'https://raw.githubusercontent.com/coddingtonbear/obsidian-local-rest-api/main/docs/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
