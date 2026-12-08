import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Automation Email Templates 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/f5e8fac018f39aaf987315e15a4f4071b066dc5b/PublicApiSpecs/Automation/Email%20Templates/Rollouts/321889/2026-09/emailTemplates.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/Automation/Email%20Templates/Rollouts/321889/2026-09/emailTemplates.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
