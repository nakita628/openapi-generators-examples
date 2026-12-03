import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // dbt Cloud API v3 3.0.0, official OpenAPI spec:
  // https://github.com/dbt-labs/dbt-cloud-openapi-spec/blob/20cc82ee389660bcb27bdf1c10b467b68bf065fc/openapi-v3.yaml
  input: 'https://raw.githubusercontent.com/dbt-labs/dbt-cloud-openapi-spec/master/openapi-v3.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
