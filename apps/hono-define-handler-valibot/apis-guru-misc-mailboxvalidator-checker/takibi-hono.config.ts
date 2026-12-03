import { defineConfig } from 'takibi-hono/config'

// MailboxValidator Free Email Checker 1.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/mailboxvalidator.com/checker/1.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/mailboxvalidator.com/checker/1.0.0/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
