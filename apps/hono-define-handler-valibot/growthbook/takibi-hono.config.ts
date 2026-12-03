import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // GrowthBook REST API 5.2.0, official OpenAPI spec:
  // https://github.com/growthbook/growthbook/blob/4f5fb5581a5a499640ae0ecaa74b77588995d852/packages/back-end/generated/spec.yaml
  input: 'https://raw.githubusercontent.com/growthbook/growthbook/main/packages/back-end/generated/spec.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
