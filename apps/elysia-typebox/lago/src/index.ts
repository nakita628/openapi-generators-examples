import { Elysia } from 'elysia'
import { billingEntities } from './modules/billingEntities'
import { activityLogs } from './modules/activityLogs'
import { addOns } from './modules/addOns'
import { apiLogs } from './modules/apiLogs'
import { analytics } from './modules/analytics'
import { appliedCoupons } from './modules/appliedCoupons'
import { billableMetrics } from './modules/billableMetrics'
import { features } from './modules/features'
import { coupons } from './modules/coupons'
import { creditNotes } from './modules/creditNotes'
import { customers } from './modules/customers'
import { events } from './modules/events'
import { fees } from './modules/fees'
import { invoices } from './modules/invoices'
import { orderForms } from './modules/orderForms'
import { orders } from './modules/orders'
import { organizations } from './modules/organizations'
import { paymentReceipts } from './modules/paymentReceipts'
import { paymentRequests } from './modules/paymentRequests'
import { payments } from './modules/payments'
import { plans } from './modules/plans'
import { quotes } from './modules/quotes'
import { quoteVersions } from './modules/quoteVersions'
import { subscriptions } from './modules/subscriptions'
import { taxes } from './modules/taxes'
import { usageAttributionTypes } from './modules/usageAttributionTypes'
import { wallets } from './modules/wallets'
import { walletTransactions } from './modules/walletTransactions'
import { webhooks } from './modules/webhooks'
import { webhookEndpoints } from './modules/webhookEndpoints'

export const app = new Elysia()
  .use(billingEntities)
  .use(activityLogs)
  .use(addOns)
  .use(apiLogs)
  .use(analytics)
  .use(appliedCoupons)
  .use(billableMetrics)
  .use(features)
  .use(coupons)
  .use(creditNotes)
  .use(customers)
  .use(events)
  .use(fees)
  .use(invoices)
  .use(orderForms)
  .use(orders)
  .use(organizations)
  .use(paymentReceipts)
  .use(paymentRequests)
  .use(payments)
  .use(plans)
  .use(quotes)
  .use(quoteVersions)
  .use(subscriptions)
  .use(taxes)
  .use(usageAttributionTypes)
  .use(wallets)
  .use(walletTransactions)
  .use(webhooks)
  .use(webhookEndpoints)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
