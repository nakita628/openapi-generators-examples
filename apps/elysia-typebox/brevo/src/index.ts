import { Elysia } from 'elysia'
import { account } from './modules/account'
import { corporate } from './modules/corporate'
import { organization } from './modules/organization'
import { processes } from './modules/processes'
import { senders } from './modules/senders'
import { webhooks } from './modules/webhooks'
import { feeds } from './modules/feeds'
import { objects } from './modules/objects'
import { contacts } from './modules/contacts'
import { conversations } from './modules/conversations'
import { categories } from './modules/categories'
import { couponcollections } from './modules/couponcollections'
import { coupons } from './modules/coupons'
import { ecommerce } from './modules/ecommerce'
import { orders } from './modules/orders'
import { payments } from './modules/payments'
import { products } from './modules/products'
import { events } from './modules/events'
import { inbound } from './modules/inbound'
import { loyalty } from './modules/loyalty'
import { wallet } from './modules/wallet'
import { automation } from './modules/automation'
import { emailcampaigns } from './modules/emailcampaigns'
import { smscampaigns } from './modules/smscampaigns'
import { whatsappcampaigns } from './modules/whatsappcampaigns'
import { companies } from './modules/companies'
import { crm } from './modules/crm'
import { whatsapp } from './modules/whatsapp'
import { smtp } from './modules/smtp'
import { transactionalsms } from './modules/transactionalsms'

export const app = new Elysia()
  .use(account)
  .use(corporate)
  .use(organization)
  .use(processes)
  .use(senders)
  .use(webhooks)
  .use(feeds)
  .use(objects)
  .use(contacts)
  .use(conversations)
  .use(categories)
  .use(couponcollections)
  .use(coupons)
  .use(ecommerce)
  .use(orders)
  .use(payments)
  .use(products)
  .use(events)
  .use(inbound)
  .use(loyalty)
  .use(wallet)
  .use(automation)
  .use(emailcampaigns)
  .use(smscampaigns)
  .use(whatsappcampaigns)
  .use(companies)
  .use(crm)
  .use(whatsapp)
  .use(smtp)
  .use(transactionalsms)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
