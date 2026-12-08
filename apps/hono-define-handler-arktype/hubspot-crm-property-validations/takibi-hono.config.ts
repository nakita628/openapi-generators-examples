import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // CRM Property Validations 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/f5e8fac018f39aaf987315e15a4f4071b066dc5b/PublicApiSpecs/CRM/Property%20Validations/Rollouts/215885/2026-09/propertyValidations.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/CRM/Property%20Validations/Rollouts/215885/2026-09/propertyValidations.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
