import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Audit Logs 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/57d609a6d913d5db230561648874371eb0cc4b7a/PublicApiSpecs/Account/Audit%20Logs/Rollouts/144923/2026-09/auditLogs.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/Account/Audit%20Logs/Rollouts/144923/2026-09/auditLogs.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
