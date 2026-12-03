import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Payment Experience Web Profiles 1.3, official OpenAPI spec:
  // https://github.com/paypal/paypal-rest-api-specifications/blob/90e8041ffe02d80c452d2b476bedd59a8d219bdc/openapi/payment-experience_web_experience_profiles_v1.json
  input: 'https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/payment-experience_web_experience_profiles_v1.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
