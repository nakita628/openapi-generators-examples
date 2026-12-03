import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Invoice Ninja API Reference. 5.14.0, official OpenAPI spec:
  // https://github.com/invoiceninja/invoiceninja/blob/40a67c46068791a36990b208e1f189a3cf83e392/openapi/api-docs.yaml
  input: 'https://raw.githubusercontent.com/invoiceninja/invoiceninja/v5-stable/openapi/api-docs.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
