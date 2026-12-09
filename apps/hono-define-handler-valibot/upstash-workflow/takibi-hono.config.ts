import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Upstash Workflow REST API 2.0.0, official OpenAPI spec:
  // https://github.com/upstash/docs/blob/7036934d07e4c146a0b78ff333c7820efca93e7d/workflow/openapi.yaml
  input: 'https://raw.githubusercontent.com/upstash/docs/main/workflow/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
