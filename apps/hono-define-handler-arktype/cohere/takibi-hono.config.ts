import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // API Reference 1.0, official OpenAPI spec:
  // https://github.com/cohere-ai/cohere-developer-experience/blob/801927996b4dc2d00b4b7ac90115b7bc06bc026b/cohere-openapi.yaml
  input: 'https://raw.githubusercontent.com/cohere-ai/cohere-developer-experience/main/cohere-openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
