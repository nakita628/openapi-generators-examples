import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Text Embeddings Inference 1.10.1, official OpenAPI spec:
  // https://github.com/huggingface/text-embeddings-inference/blob/e5bae877d23aa17f2f5d44717efb0a7c72e7de44/docs/openapi.json
  input: 'https://raw.githubusercontent.com/huggingface/text-embeddings-inference/main/docs/openapi.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
