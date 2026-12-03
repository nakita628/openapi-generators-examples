import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Mistral AI API 1.0.0, official OpenAPI spec:
  // https://docs.mistral.ai/openapi.yaml
  input: 'https://docs.mistral.ai/openapi.yaml',
  schema: 'effect', defineHandler: { output: 'src/routes.ts', template: true },
})
