import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Mailchimp Transactional API 1.4.0, official OpenAPI spec:
  // https://github.com/mailchimp/mailchimp-client-lib-codegen/blob/74feb256f8ba8bb9d5a322de83c92b42306831fd/spec/transactional.openapi.json
  input: 'https://raw.githubusercontent.com/mailchimp/mailchimp-client-lib-codegen/main/spec/transactional.openapi.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
