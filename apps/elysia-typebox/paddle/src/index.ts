import { Elysia } from 'elysia'
import { account } from './modules/account'
import { customers } from './modules/customers'
import { adjustments } from './modules/adjustments'
import { settings } from './modules/settings'
import { checkoutDomains } from './modules/checkoutDomains'
import { clientTokens } from './modules/clientTokens'
import { countries } from './modules/countries'
import { currencies } from './modules/currencies'
import { discountGroups } from './modules/discountGroups'
import { discounts } from './modules/discounts'
import { eventTypes } from './modules/eventTypes'
import { events } from './modules/events'
import { ips } from './modules/ips'
import { metrics } from './modules/metrics'
import { notificationSettings } from './modules/notificationSettings'
import { notifications } from './modules/notifications'
import { prices } from './modules/prices'
import { pricingPreview } from './modules/pricingPreview'
import { products } from './modules/products'
import { reports } from './modules/reports'
import { root } from './modules/root'
import { simulationTypes } from './modules/simulationTypes'
import { simulations } from './modules/simulations'
import { subscriptions } from './modules/subscriptions'
import { transactions } from './modules/transactions'
import { verifications } from './modules/verifications'
import { webhooks } from './modules/webhooks'

export const app = new Elysia()
  .use(account)
  .use(customers)
  .use(adjustments)
  .use(settings)
  .use(checkoutDomains)
  .use(clientTokens)
  .use(countries)
  .use(currencies)
  .use(discountGroups)
  .use(discounts)
  .use(eventTypes)
  .use(events)
  .use(ips)
  .use(metrics)
  .use(notificationSettings)
  .use(notifications)
  .use(prices)
  .use(pricingPreview)
  .use(products)
  .use(reports)
  .use(root)
  .use(simulationTypes)
  .use(simulations)
  .use(subscriptions)
  .use(transactions)
  .use(verifications)
  .use(webhooks)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
