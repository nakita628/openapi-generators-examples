import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Hosted onboarding API 6, official OpenAPI spec:
  // https://github.com/Adyen/adyen-openapi/blob/7280e1fdc07c5a2464fe0b268f893df8afaa410c/json/HopService-v6.json
  input: 'https://raw.githubusercontent.com/Adyen/adyen-openapi/main/json/HopService-v6.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
