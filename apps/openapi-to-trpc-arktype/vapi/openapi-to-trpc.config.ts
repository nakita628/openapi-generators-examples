import { defineConfig } from 'openapi-to-trpc'

export default defineConfig({
  // Vapi API 1.0, official OpenAPI spec:
  // https://api.vapi.ai/api-json
  input: 'https://api.vapi.ai/api-json',
  schema: 'arktype',
})
