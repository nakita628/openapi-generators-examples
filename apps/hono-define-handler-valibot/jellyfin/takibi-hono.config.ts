import { defineConfig } from 'takibi-hono/config'

// Jellyfin API 12.4.0, official OpenAPI spec:
// https://api.jellyfin.org/openapi/jellyfin-openapi-stable.json
export default defineConfig({ input: 'https://api.jellyfin.org/openapi/jellyfin-openapi-stable.json', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
