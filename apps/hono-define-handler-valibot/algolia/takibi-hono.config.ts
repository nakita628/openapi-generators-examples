import { defineConfig } from 'takibi-hono/config'

// Search API 1.0.0, official OpenAPI spec:
// https://github.com/algolia/api-clients-automation/blob/50e7833c47aa6555f17d9b9a0b7e6ec8705cb873/specs/bundled/search.yml
export default defineConfig({ input: 'https://raw.githubusercontent.com/algolia/api-clients-automation/main/specs/bundled/search.yml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
