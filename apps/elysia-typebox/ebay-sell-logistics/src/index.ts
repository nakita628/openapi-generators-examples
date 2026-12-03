import { Elysia } from 'elysia'
import { shipment } from './modules/shipment'
import { shippingQuote } from './modules/shippingQuote'

export const app = new Elysia().use(shipment).use(shippingQuote)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
