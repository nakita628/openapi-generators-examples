import { defineConfig } from 'takibi-hono/config'

// Mastodon API Specification (https://github.com/mastodon/mastodon) 1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/mastodon.local/1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/mastodon.local/1.0/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
