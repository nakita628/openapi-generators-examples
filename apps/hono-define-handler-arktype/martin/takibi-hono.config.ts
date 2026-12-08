import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Martin 2.1.0, official OpenAPI spec:
  // https://github.com/maplibre/martin/blob/59021f43408b7f4a31c968c1e68b4451cef4232c/crates/martin/openapi.json
  input: 'https://raw.githubusercontent.com/maplibre/martin/main/crates/martin/openapi.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
