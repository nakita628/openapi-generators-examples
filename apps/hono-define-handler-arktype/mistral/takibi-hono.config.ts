import { defineConfig } from 'takibi-hono/config'

// Mistral AI API 1.0.0, official OpenAPI spec:
// https://docs.mistral.ai/openapi.yaml
export default defineConfig({ input: 'https://docs.mistral.ai/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
