import { defineConfig } from 'takibi-hono/config'

// Hub API Endpoints 0.0.1, official OpenAPI spec:
// https://huggingface.co/.well-known/openapi.json
export default defineConfig({ input: 'https://huggingface.co/.well-known/openapi.json', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
