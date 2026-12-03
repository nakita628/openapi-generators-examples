import { defineConfig } from 'takibi-hono/config'

// getBible JSON API v2, official OpenAPI spec:
// https://github.com/getbible/v2/blob/58ccb95982059a3aae36ebde2a84b99fa34742ab/openapi.json
export default defineConfig({ input: 'https://raw.githubusercontent.com/getbible/v2/master/openapi.json', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
