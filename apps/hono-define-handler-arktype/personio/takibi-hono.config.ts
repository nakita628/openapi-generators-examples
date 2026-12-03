import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Personnel Data 1.0, official OpenAPI spec:
  // https://github.com/personio/api-docs/blob/8c67d6e762b8ea4391da7d21f76a9b289420c332/personio-personnel-data-api-oa3.yaml
  input: 'https://raw.githubusercontent.com/personio/api-docs/master/personio-personnel-data-api-oa3.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
