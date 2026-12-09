import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Ollama API 0.1.0, official OpenAPI spec:
  // https://github.com/ollama/ollama/blob/71716689cea7a39ea61fd0a27d4bb056c65ad001/docs/openapi.yaml
  input: 'https://raw.githubusercontent.com/ollama/ollama/main/docs/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
