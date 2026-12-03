import { defineConfig } from 'takibi-hono/config'

// OpenAI API 2.3.0, official OpenAPI spec:
// https://github.com/openai/openai-openapi/blob/b5670078671a665ea4dbfea3d61c9053efd7f339/openapi.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/openai/openai-openapi/main/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
