import { defineConfig } from 'takibi-hono/config'

// GCOM API public, official OpenAPI spec:
// https://github.com/grafana/grafana-com-public-clients/blob/f888d862b950969d5063fc265a81d3208f4de42e/go/gcom/api/openapi.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/grafana/grafana-com-public-clients/main/go/gcom/api/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
