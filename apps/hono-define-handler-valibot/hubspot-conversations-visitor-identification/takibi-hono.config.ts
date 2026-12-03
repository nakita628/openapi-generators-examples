import { defineConfig } from 'takibi-hono/config'

// Conversations Visitor Identification 2026-09, official OpenAPI spec:
// https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/0b30110742c9a871dc9d9e9dfc1e9254764ebedf/PublicApiSpecs/Conversations/Visitor%20Identification/Rollouts/140938/2026-09/visitorIdentification.json
export default defineConfig({ input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/Conversations/Visitor%20Identification/Rollouts/140938/2026-09/visitorIdentification.json', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
