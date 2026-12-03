import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // MailboxValidator Email Validation 0.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/mailboxvalidator.com/validation/0.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/mailboxvalidator.com/validation/0.1/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
