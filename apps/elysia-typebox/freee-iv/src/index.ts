import { Elysia } from 'elysia'
import { deliverySlips } from './modules/deliverySlips'
import { invoices } from './modules/invoices'
import { paymentNotices } from './modules/paymentNotices'
import { purchaseOrders } from './modules/purchaseOrders'
import { quotations } from './modules/quotations'
import { receipts } from './modules/receipts'

export const app = new Elysia()
  .use(deliverySlips)
  .use(invoices)
  .use(paymentNotices)
  .use(purchaseOrders)
  .use(quotations)
  .use(receipts)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
