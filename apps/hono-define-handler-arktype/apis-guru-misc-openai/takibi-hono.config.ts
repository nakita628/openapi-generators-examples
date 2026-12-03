import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // OpenAI API 1.2.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/openai.com/1.2.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/openai.com/1.2.0/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
