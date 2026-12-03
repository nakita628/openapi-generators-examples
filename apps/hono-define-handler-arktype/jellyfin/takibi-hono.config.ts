import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Jellyfin API 12.4.0, official OpenAPI spec:
  // https://api.jellyfin.org/openapi/jellyfin-openapi-stable.json
  input: 'https://api.jellyfin.org/openapi/jellyfin-openapi-stable.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
