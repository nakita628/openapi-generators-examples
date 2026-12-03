import { defineConfig } from 'takibi-hono/config'

// ApiDapp 2019-02-14T16:47:01Z, official OpenAPI spec:
// https://api.apis.guru/v2/specs/apidapp.com/2019-02-14T164701Z/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/apidapp.com/2019-02-14T164701Z/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
