import { defineConfig } from 'takibi-hono/config'

export default defineConfig({ input: '../../../openapi/paypal-billing-subscriptions-v1.json', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
