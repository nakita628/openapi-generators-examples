import { defineConfig } from 'takibi-hono/config'

// UK Parliament Search Service Live, official OpenAPI spec:
// https://api.apis.guru/v2/specs/parliament.uk/search/Live/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/parliament.uk/search/Live/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
