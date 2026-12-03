import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Transactional Single Send 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/0b30110742c9a871dc9d9e9dfc1e9254764ebedf/PublicApiSpecs/Marketing/Transactional%20Single%20Send/Rollouts/140892/2026-09/transactionalSingleSend.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/Marketing/Transactional%20Single%20Send/Rollouts/140892/2026-09/transactionalSingleSend.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
