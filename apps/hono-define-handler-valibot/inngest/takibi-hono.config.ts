import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // API v1 1.0, official OpenAPI spec:
  // https://github.com/inngest/inngest/blob/702847a5ed5518519e4cd8048d68a722d22e4f32/docs/openapi/v3/api/v1/spec.yaml
  input: 'https://raw.githubusercontent.com/inngest/inngest/main/docs/openapi/v3/api/v1/spec.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
