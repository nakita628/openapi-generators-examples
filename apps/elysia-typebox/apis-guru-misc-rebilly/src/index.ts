import { Elysia } from 'elysia'
import { _3dsecure } from './modules/3dsecure'
import { aml } from './modules/aml'
import { attachments } from './modules/attachments'
import { authenticationOptions } from './modules/authenticationOptions'
import { authenticationTokens } from './modules/authenticationTokens'
import { bankAccounts } from './modules/bankAccounts'
import { blocklists } from './modules/blocklists'
import { coupons } from './modules/coupons'
import { couponsRedemptions } from './modules/couponsRedemptions'
import { credentials } from './modules/credentials'
import { customFields } from './modules/customFields'
import { customerTimelineCustomEvents } from './modules/customerTimelineCustomEvents'
import { customerTimelineEvents } from './modules/customerTimelineEvents'
import { customers } from './modules/customers'
import { digitalWallets } from './modules/digitalWallets'
import { disputes } from './modules/disputes'
import { files } from './modules/files'
import { invoices } from './modules/invoices'
import { kycDocuments } from './modules/kycDocuments'
import { kycRequests } from './modules/kycRequests'
import { passwordTokens } from './modules/passwordTokens'
import { paymentCards } from './modules/paymentCards'
import { paymentInstruments } from './modules/paymentInstruments'
import { payouts } from './modules/payouts'
import { paypalAccounts } from './modules/paypalAccounts'
import { plans } from './modules/plans'
import { products } from './modules/products'
import { readyToPay } from './modules/readyToPay'
import { search } from './modules/search'
import { shippingZones } from './modules/shippingZones'
import { subscriptionCancellations } from './modules/subscriptionCancellations'
import { subscriptionReactivations } from './modules/subscriptionReactivations'
import { subscriptions } from './modules/subscriptions'
import { tags } from './modules/tags'
import { tokens } from './modules/tokens'
import { transactions } from './modules/transactions'

export const app = new Elysia()
  .use(_3dsecure)
  .use(aml)
  .use(attachments)
  .use(authenticationOptions)
  .use(authenticationTokens)
  .use(bankAccounts)
  .use(blocklists)
  .use(coupons)
  .use(couponsRedemptions)
  .use(credentials)
  .use(customFields)
  .use(customerTimelineCustomEvents)
  .use(customerTimelineEvents)
  .use(customers)
  .use(digitalWallets)
  .use(disputes)
  .use(files)
  .use(invoices)
  .use(kycDocuments)
  .use(kycRequests)
  .use(passwordTokens)
  .use(paymentCards)
  .use(paymentInstruments)
  .use(payouts)
  .use(paypalAccounts)
  .use(plans)
  .use(products)
  .use(readyToPay)
  .use(search)
  .use(shippingZones)
  .use(subscriptionCancellations)
  .use(subscriptionReactivations)
  .use(subscriptions)
  .use(tags)
  .use(tokens)
  .use(transactions)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
