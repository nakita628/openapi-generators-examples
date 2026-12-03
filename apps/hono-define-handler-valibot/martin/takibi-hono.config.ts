import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Martin 2.0.0-beta.9, official OpenAPI spec:
  // https://github.com/maplibre/martin/blob/09ede90ea9bddf7c0a54c1d2a41e230d8a8e97a1/crates/martin/openapi.json
  input: 'https://raw.githubusercontent.com/maplibre/martin/main/crates/martin/openapi.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
