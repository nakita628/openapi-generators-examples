import { defineConfig } from 'takibi-hono/config'

// Ory Identities API, official OpenAPI spec:
// https://github.com/ory/kratos/blob/b86338da04a040247a07f46100a86dcfb3875909/spec/api.json
export default defineConfig({ input: 'https://raw.githubusercontent.com/ory/kratos/master/spec/api.json', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
