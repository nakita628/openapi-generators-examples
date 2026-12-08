import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Report webhooks 1, official OpenAPI spec:
  // https://github.com/Adyen/adyen-openapi/blob/761de6c4cd72c146139fe5bf10aedeed6efef6c2/json/BalancePlatformReportNotification-v1.json
  input: 'https://raw.githubusercontent.com/Adyen/adyen-openapi/main/json/BalancePlatformReportNotification-v1.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
