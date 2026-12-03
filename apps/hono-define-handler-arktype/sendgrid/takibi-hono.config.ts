import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Twilio SendGrid Mail API 1.0.0, official OpenAPI spec:
  // https://github.com/twilio/sendgrid-oai/blob/51a0dee5a218634f0775cdc589e3d728136674de/spec/json/tsg_mail_v3.json
  input: 'https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/json/tsg_mail_v3.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
