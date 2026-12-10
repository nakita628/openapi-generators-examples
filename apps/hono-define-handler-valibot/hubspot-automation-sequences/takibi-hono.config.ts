import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Automation Sequences 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/c370a675f56cff72113edf3c4e62fc4db079317a/PublicApiSpecs/Automation/Sequences/Rollouts/321890/2026-09/sequences.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/Automation/Sequences/Rollouts/321890/2026-09/sequences.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
