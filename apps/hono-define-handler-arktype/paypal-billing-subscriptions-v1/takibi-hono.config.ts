import { defineConfig } from 'takibi-hono/config'

export default defineConfig({ input: '../../../openapi/paypal-billing-subscriptions-v1.json', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
