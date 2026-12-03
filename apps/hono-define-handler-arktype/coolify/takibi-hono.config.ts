import { defineConfig } from 'takibi-hono/config'

// Coolify 0.1, official OpenAPI spec:
// https://raw.githubusercontent.com/coollabsio/coolify/v4.x/openapi.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/coollabsio/coolify/v4.x/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
