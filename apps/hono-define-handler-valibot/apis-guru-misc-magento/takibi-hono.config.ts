import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Magento B2B 2.2.10, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/magento.com/2.2.10/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/magento.com/2.2.10/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
