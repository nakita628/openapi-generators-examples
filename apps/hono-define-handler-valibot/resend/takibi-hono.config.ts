import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Resend 1.5.1, official OpenAPI spec:
  // https://github.com/resend/resend-openapi/blob/5ac8a5faa228424374675a9444054cd12aef1c0e/resend.yaml
  input: 'https://raw.githubusercontent.com/resend/resend-openapi/main/resend.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
