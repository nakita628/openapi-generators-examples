import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Cloud device API 1, official OpenAPI spec:
  // https://github.com/Adyen/adyen-openapi/blob/338426462e95b719302f26a1a354cab9a884c0f7/json/CloudDeviceService-v1.json
  input: 'https://raw.githubusercontent.com/Adyen/adyen-openapi/main/json/CloudDeviceService-v1.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
