import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // NetBox REST API 4.7.6, official OpenAPI spec:
  // https://github.com/netbox-community/netbox/blob/b48ddec1ba2899db97cca9e703075e02caad92d9/contrib/openapi.json
  input: 'https://raw.githubusercontent.com/netbox-community/netbox/main/contrib/openapi.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
