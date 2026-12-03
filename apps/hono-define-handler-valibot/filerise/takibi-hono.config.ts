import { defineConfig } from 'takibi-hono/config'

// FileRise API 3.3.2, official OpenAPI spec:
// https://github.com/error311/FileRise/blob/824af0f472534e49b23b085144773a5ee5fa67d4/openapi.json.dist
export default defineConfig({ input: 'https://raw.githubusercontent.com/error311/FileRise/master/openapi.json.dist', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
