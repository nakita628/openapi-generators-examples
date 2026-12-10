import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Navidrome API 1.0.0, official OpenAPI spec:
  // https://github.com/navidrome/navidrome/blob/8b602e895d2a0e20dbcd8ce9c1fb08e1c7aad662/api/bundled/openapi.yaml
  input: 'https://raw.githubusercontent.com/navidrome/navidrome/master/api/bundled/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
