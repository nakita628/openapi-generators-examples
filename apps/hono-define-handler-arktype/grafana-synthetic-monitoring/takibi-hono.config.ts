import { defineConfig } from 'takibi-hono/config'

// Grafana Secrets Manager API 0.0.1, official OpenAPI spec:
// https://github.com/grafana/gsm-api-go-client/blob/3653dcee34e2dcc9356447c6efb17ddf6c60bdc5/openapi.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/grafana/gsm-api-go-client/main/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
