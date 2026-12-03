import { Elysia } from 'elysia'
import { order } from './modules/order'
import { paymentDispute } from './modules/paymentDispute'
import { paymentDisputeSummary } from './modules/paymentDisputeSummary'

export const app = new Elysia().use(order).use(paymentDispute).use(paymentDisputeSummary)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
