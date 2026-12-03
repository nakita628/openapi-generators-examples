import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // catalog 1, official OpenAPI spec:
  // https://github.com/backstage/backstage/blob/4755167125b2bdd584e3e20012162469e64cfbda/plugins/catalog-backend/src/schema/openapi.yaml
  input: 'https://raw.githubusercontent.com/backstage/backstage/master/plugins/catalog-backend/src/schema/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
