import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // InfluxDB OSS API Service 2.0.0, official OpenAPI spec:
  // https://github.com/influxdata/openapi/blob/82f330bdc60a7d15de54519cfc5fe33642f075ae/contracts/oss.yml
  input: 'https://raw.githubusercontent.com/influxdata/openapi/master/contracts/oss.yml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
