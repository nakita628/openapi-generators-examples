import { defineConfig } from 'takibi-hono/config'

// authentik 2027.2.0-rc1, official OpenAPI spec:
// https://github.com/goauthentik/authentik/blob/3931139c2300b3e70a8ddaef2e9b693b45c25685/schema.yml
export default defineConfig({ input: 'https://raw.githubusercontent.com/goauthentik/authentik/main/schema.yml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
