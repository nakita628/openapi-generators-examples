import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // lakeFS API 1.0.0, official OpenAPI spec:
  // https://github.com/treeverse/lakeFS/blob/a72e9e9a841043298520972da284cf378c402f06/api/swagger.yml
  input: 'https://raw.githubusercontent.com/treeverse/lakeFS/master/api/swagger.yml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
