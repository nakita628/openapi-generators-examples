import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Text Generation Inference 3.3.6-dev0, official OpenAPI spec:
  // https://github.com/huggingface/text-generation-inference/blob/b4adbf2f6e2e721280bd0ea5f91d70f7d033f5ed/docs/openapi.json
  input: 'https://raw.githubusercontent.com/huggingface/text-generation-inference/main/docs/openapi.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
