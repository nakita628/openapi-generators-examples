import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Data Studio Datasource Ingestion 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/0b30110742c9a871dc9d9e9dfc1e9254764ebedf/PublicApiSpecs/Data%20Studio/Datasource%20Ingestion/Rollouts/248886/2026-09/datasourceIngestion.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/Data%20Studio/Datasource%20Ingestion/Rollouts/248886/2026-09/datasourceIngestion.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
