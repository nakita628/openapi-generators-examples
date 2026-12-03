import { defineConfig } from 'openapi-to-trpc'

// Vapi API 1.0, official OpenAPI spec:
// https://api.vapi.ai/api-json
export default defineConfig({ input: 'https://api.vapi.ai/api-json', schema: 'arktype' })
