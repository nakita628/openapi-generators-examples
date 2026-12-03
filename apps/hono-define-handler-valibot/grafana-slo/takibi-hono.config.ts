import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Grafana SLO API 1.0.0, official OpenAPI spec:
  // https://github.com/grafana/slo-openapi-client/blob/21f869ea4eb7d1fc1d0d75da1e9254c8e5546adc/openapi.yaml
  input: 'https://raw.githubusercontent.com/grafana/slo-openapi-client/main/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
