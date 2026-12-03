import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Ollama API 0.1.0, official OpenAPI spec:
  // https://github.com/ollama/ollama/blob/abd187bdc55a9e6ebaf96fa0c6e142efd21a769d/docs/openapi.yaml
  input: 'https://raw.githubusercontent.com/ollama/ollama/main/docs/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
