import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Navidrome API 1.0.0, official OpenAPI spec:
  // https://github.com/navidrome/navidrome/blob/498fb5e14acff9122c723e3791c24ff2784e704a/api/bundled/openapi.yaml
  input: 'https://raw.githubusercontent.com/navidrome/navidrome/master/api/bundled/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
