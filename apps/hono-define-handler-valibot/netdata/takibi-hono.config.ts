import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Netdata API v1-rolling, official OpenAPI spec:
  // https://github.com/netdata/netdata/blob/8e7c377d5fdbb4aece65893c00c020e05436df19/src/web/api/netdata-swagger.yaml
  input: 'https://raw.githubusercontent.com/netdata/netdata/master/src/web/api/netdata-swagger.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
