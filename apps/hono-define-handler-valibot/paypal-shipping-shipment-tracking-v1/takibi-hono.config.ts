import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Shipment Tracking 1.9, official OpenAPI spec:
  // https://github.com/paypal/paypal-rest-api-specifications/blob/90e8041ffe02d80c452d2b476bedd59a8d219bdc/openapi/shipping_shipment_tracking_v1.json
  input: 'https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/shipping_shipment_tracking_v1.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
