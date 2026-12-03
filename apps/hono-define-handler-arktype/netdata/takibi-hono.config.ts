import { defineConfig } from 'takibi-hono/config'

// Netdata API v1-rolling, official OpenAPI spec:
// https://github.com/netdata/netdata/blob/8e7c377d5fdbb4aece65893c00c020e05436df19/src/web/api/netdata-swagger.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/netdata/netdata/master/src/web/api/netdata-swagger.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
