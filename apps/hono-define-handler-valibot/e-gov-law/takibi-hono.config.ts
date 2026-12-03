import { defineConfig } from 'takibi-hono/config'

// 法令API Version 2 2.1.139, official OpenAPI spec:
// https://laws.e-gov.go.jp/api/2/swagger-ui/lawapi-v2.yaml
export default defineConfig({ input: 'https://laws.e-gov.go.jp/api/2/swagger-ui/lawapi-v2.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
