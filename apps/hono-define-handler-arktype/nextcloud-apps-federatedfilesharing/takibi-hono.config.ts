import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // federatedfilesharing 0.0.1, official OpenAPI spec:
  // https://github.com/nextcloud/server/blob/461d3ebd785530d80b7e01bcf42951c73e243b6e/apps/federatedfilesharing/openapi.json
  input: 'https://raw.githubusercontent.com/nextcloud/server/master/apps/federatedfilesharing/openapi.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
