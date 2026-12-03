import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // YNAB API Endpoints 1.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/youneedabudget.com/1.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/youneedabudget.com/1.0.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
