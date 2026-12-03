import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Open AI Klarna product Api v0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/klarna.com/openai/v0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/klarna.com/openai/v0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
