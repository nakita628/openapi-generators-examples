import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Binance Public Spot API 1.0, official OpenAPI spec:
  // https://github.com/binance/binance-api-swagger/blob/64b327c0addadd191ca0dca8e6b4cebd8a97c05c/spot_api.yaml
  input: 'https://raw.githubusercontent.com/binance/binance-api-swagger/master/spot_api.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
