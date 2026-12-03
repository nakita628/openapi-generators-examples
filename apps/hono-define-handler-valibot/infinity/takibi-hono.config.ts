import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // ♾️ Infinity - Embedding Inference Server 0.0.78, official OpenAPI spec:
  // https://github.com/michaelfeil/infinity/blob/f42e8bf477b17da00333f2864d23a531d517fb25/docs/assets/openapi.json
  input: 'https://raw.githubusercontent.com/michaelfeil/infinity/main/docs/assets/openapi.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
