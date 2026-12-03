import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Conversations Inbox & Messages 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/0b30110742c9a871dc9d9e9dfc1e9254764ebedf/PublicApiSpecs/Conversations/Conversations/Rollouts/338925/2026-09/conversations.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/Conversations/Conversations/Rollouts/338925/2026-09/conversations.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
