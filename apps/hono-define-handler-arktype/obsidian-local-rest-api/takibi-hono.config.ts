import { defineConfig } from 'takibi-hono/config'

// Local REST API for Obsidian 1.0, official OpenAPI spec:
// https://github.com/coddingtonbear/obsidian-local-rest-api/blob/ef36bf3a7ec4a05a728e4e474d5a448c3aa33c0d/docs/openapi.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/coddingtonbear/obsidian-local-rest-api/main/docs/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
