import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Catalog Inventory 1.0.0, official OpenAPI spec:
  // https://github.com/RedHatInsights/catalog_inventory-api/blob/407146382faa4405c5221dc38b926b04a0bfaf77/public/doc/openapi-3-v1.0.json
  input: 'https://raw.githubusercontent.com/RedHatInsights/catalog_inventory-api/main/public/doc/openapi-3-v1.0.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
