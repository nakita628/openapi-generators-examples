import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // OpenProject API V3 (Stable) 3, official OpenAPI spec:
  // https://github.com/opf/openproject/blob/115de13bc49295c82047b4d66bea37722919959f/docs/api/apiv3/openapi-spec.yml
  input: 'https://raw.githubusercontent.com/opf/openproject/dev/docs/api/apiv3/openapi-spec.yml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
