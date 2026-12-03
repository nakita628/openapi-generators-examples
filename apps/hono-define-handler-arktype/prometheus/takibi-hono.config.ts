import { defineConfig } from 'takibi-hono/config'

// Prometheus API 0.0.1-undefined, official OpenAPI spec:
// https://github.com/prometheus/prometheus/blob/f211ea680fcdca5142b24b01c0983993478e2693/web/api/v1/testdata/openapi_3.1_golden.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/prometheus/prometheus/main/web/api/v1/testdata/openapi_3.1_golden.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
