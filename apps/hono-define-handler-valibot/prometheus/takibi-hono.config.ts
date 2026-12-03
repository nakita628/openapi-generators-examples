import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Prometheus API 0.0.1-undefined, official OpenAPI spec:
  // https://github.com/prometheus/prometheus/blob/f211ea680fcdca5142b24b01c0983993478e2693/web/api/v1/testdata/openapi_3.1_golden.yaml
  input: 'https://raw.githubusercontent.com/prometheus/prometheus/main/web/api/v1/testdata/openapi_3.1_golden.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
