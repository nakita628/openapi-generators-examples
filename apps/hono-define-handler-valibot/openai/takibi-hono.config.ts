import { defineConfig } from 'takibi-hono/config'

// OpenAI API 2.3.0, official OpenAPI spec:
// https://github.com/openai/openai-openapi/blob/ae233e02e5dcfcefb434cc3b55b5749e28b4c005/openapi.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/openai/openai-openapi/main/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
