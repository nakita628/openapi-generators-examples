import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // CRM Emails 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/0b30110742c9a871dc9d9e9dfc1e9254764ebedf/PublicApiSpecs/CRM/Emails/Rollouts/321895/2026-09/emails.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/CRM/Emails/Rollouts/321895/2026-09/emails.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
