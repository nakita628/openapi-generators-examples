import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // InfluxDB Cloud API Service 2.0.1, official OpenAPI spec:
  // https://github.com/influxdata/openapi/blob/82f330bdc60a7d15de54519cfc5fe33642f075ae/contracts/cloud.yml
  input: 'https://raw.githubusercontent.com/influxdata/openapi/master/contracts/cloud.yml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
