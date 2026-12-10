import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Webhooks Journal Webhooks Journal 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/c370a675f56cff72113edf3c4e62fc4db079317a/PublicApiSpecs/Webhooks%20Journal/Webhooks%20Journal/Rollouts/284944/2026-09/webhooksJournal.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/Webhooks%20Journal/Webhooks%20Journal/Rollouts/284944/2026-09/webhooksJournal.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
