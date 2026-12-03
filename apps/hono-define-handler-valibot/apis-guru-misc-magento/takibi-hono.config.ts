import { defineConfig } from 'takibi-hono/config'

// Magento B2B 2.2.10, official OpenAPI spec:
// https://api.apis.guru/v2/specs/magento.com/2.2.10/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/magento.com/2.2.10/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
