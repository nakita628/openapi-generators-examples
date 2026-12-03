import { defineConfig } from 'takibi-hono/config'

// Unity Catalog API 0.1, official OpenAPI spec:
// https://github.com/unitycatalog/unitycatalog/blob/526d37efea3dc324bb0d651392d300c269ed1ebe/api/all.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/unitycatalog/unitycatalog/main/api/all.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
