import { defineConfig } from 'takibi-hono/config'

// Chatwoot 1.1.0, official OpenAPI spec:
// https://github.com/chatwoot/chatwoot/blob/1d5c836c8fb5f4b53904677864bc9dea8f416222/swagger/swagger.json
export default defineConfig({ input: 'https://raw.githubusercontent.com/chatwoot/chatwoot/develop/swagger/swagger.json', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
