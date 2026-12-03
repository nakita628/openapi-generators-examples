import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Tailscale API v2, official OpenAPI spec:
  // https://api.tailscale.com/api/v2?outputOpenapiSchema=true
  input: 'https://api.tailscale.com/api/v2?outputOpenapiSchema=true',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
