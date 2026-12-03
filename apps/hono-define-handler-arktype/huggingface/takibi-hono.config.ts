import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Hub API Endpoints 0.0.1, official OpenAPI spec:
  // https://huggingface.co/.well-known/openapi.json
  input: 'https://huggingface.co/.well-known/openapi.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
