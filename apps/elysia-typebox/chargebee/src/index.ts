import { Elysia } from 'elysia'
import { subscriptions } from './modules/subscriptions'
import { customers } from './modules/customers'
import { tokens } from './modules/tokens'
import { paymentSources } from './modules/paymentSources'
import { vaultedPaymentMethods } from './modules/vaultedPaymentMethods'
import { virtualBankAccounts } from './modules/virtualBankAccounts'
import { cards } from './modules/cards'
import { promotionalCredits } from './modules/promotionalCredits'
import { gatewayRequestLogs } from './modules/gatewayRequestLogs'
import { gatewayWebhookLogs } from './modules/gatewayWebhookLogs'
import { invoices } from './modules/invoices'
import { paymentSchedules } from './modules/paymentSchedules'
import { creditNotes } from './modules/creditNotes'
import { unbilledCharges } from './modules/unbilledCharges'
import { orders } from './modules/orders'
import { gifts } from './modules/gifts'
import { transactions } from './modules/transactions'
import { disputes } from './modules/disputes'
import { hostedPages } from './modules/hostedPages'
import { estimates } from './modules/estimates'
import { quotes } from './modules/quotes'
import { coupons } from './modules/coupons'
import { couponSets } from './modules/couponSets'
import { couponCodes } from './modules/couponCodes'
import { addresses } from './modules/addresses'
import { usages } from './modules/usages'
import { events } from './modules/events'
import { comments } from './modules/comments'
import { portalSessions } from './modules/portalSessions'
import { siteMigrationDetails } from './modules/siteMigrationDetails'
import { resourceMigrations } from './modules/resourceMigrations'
import { timeMachines } from './modules/timeMachines'
import { exports } from './modules/exports'
import { fullExports } from './modules/fullExports'
import { paymentIntents } from './modules/paymentIntents'
import { customFieldConfigs } from './modules/customFieldConfigs'
import { itemFamilies } from './modules/itemFamilies'
import { products } from './modules/products'
import { variants } from './modules/variants'
import { items } from './modules/items'
import { priceVariants } from './modules/priceVariants'
import { itemPrices } from './modules/itemPrices'
import { attachedItems } from './modules/attachedItems'
import { differentialPrices } from './modules/differentialPrices'
import { priceRamps } from './modules/priceRamps'
import { configurations } from './modules/configurations'
import { features } from './modules/features'
import { creditUnits } from './modules/creditUnits'
import { entitlements } from './modules/entitlements'
import { inAppSubscriptions } from './modules/inAppSubscriptions'
import { nonSubscriptions } from './modules/nonSubscriptions'
import { businessEntities } from './modules/businessEntities'
import { purchases } from './modules/purchases'
import { paymentVouchers } from './modules/paymentVouchers'
import { csvTaxRules } from './modules/csvTaxRules'
import { organizationDetails } from './modules/organizationDetails'
import { currencies } from './modules/currencies'
import { ramps } from './modules/ramps'
import { paymentScheduleSchemes } from './modules/paymentScheduleSchemes'
import { pc2Migrations } from './modules/pc2Migrations'
import { pc2MigrationItemFamilies } from './modules/pc2MigrationItemFamilies'
import { pc2MigrationItems } from './modules/pc2MigrationItems'
import { pc2MigrationItemPrices } from './modules/pc2MigrationItemPrices'
import { pricingPageSessions } from './modules/pricingPageSessions'
import { sitePcMetaRecords } from './modules/sitePcMetaRecords'
import { omnichannelSubscriptions } from './modules/omnichannelSubscriptions'
import { omnichannelSubscriptionItems } from './modules/omnichannelSubscriptionItems'
import { recordedPurchases } from './modules/recordedPurchases'
import { omnichannelOneTimeOrders } from './modules/omnichannelOneTimeOrders'
import { rules } from './modules/rules'
import { retrySegments } from './modules/retrySegments'
import { meters } from './modules/meters'
import { usageEvents } from './modules/usageEvents'
import { batch } from './modules/batch'
import { meteredFeatures } from './modules/meteredFeatures'
import { usageFiles } from './modules/usageFiles'
import { einvoices } from './modules/einvoices'
import { personalizedOffers } from './modules/personalizedOffers'
import { offerFulfillments } from './modules/offerFulfillments'
import { offerEvents } from './modules/offerEvents'
import { webhookEndpoints } from './modules/webhookEndpoints'
import { businessRules } from './modules/businessRules'
import { businessRulesets } from './modules/businessRulesets'
import { alerts } from './modules/alerts'
import { collectionsPaymentPromises } from './modules/collectionsPaymentPromises'
import { ledgerAccountBalances } from './modules/ledgerAccountBalances'
import { ledgerOperations } from './modules/ledgerOperations'
import { grantBlocks } from './modules/grantBlocks'
import { promotionalGrants } from './modules/promotionalGrants'
import { webhooks } from './modules/webhooks'

export const app = new Elysia()
  .use(subscriptions)
  .use(customers)
  .use(tokens)
  .use(paymentSources)
  .use(vaultedPaymentMethods)
  .use(virtualBankAccounts)
  .use(cards)
  .use(promotionalCredits)
  .use(gatewayRequestLogs)
  .use(gatewayWebhookLogs)
  .use(invoices)
  .use(paymentSchedules)
  .use(creditNotes)
  .use(unbilledCharges)
  .use(orders)
  .use(gifts)
  .use(transactions)
  .use(disputes)
  .use(hostedPages)
  .use(estimates)
  .use(quotes)
  .use(coupons)
  .use(couponSets)
  .use(couponCodes)
  .use(addresses)
  .use(usages)
  .use(events)
  .use(comments)
  .use(portalSessions)
  .use(siteMigrationDetails)
  .use(resourceMigrations)
  .use(timeMachines)
  .use(exports)
  .use(fullExports)
  .use(paymentIntents)
  .use(customFieldConfigs)
  .use(itemFamilies)
  .use(products)
  .use(variants)
  .use(items)
  .use(priceVariants)
  .use(itemPrices)
  .use(attachedItems)
  .use(differentialPrices)
  .use(priceRamps)
  .use(configurations)
  .use(features)
  .use(creditUnits)
  .use(entitlements)
  .use(inAppSubscriptions)
  .use(nonSubscriptions)
  .use(businessEntities)
  .use(purchases)
  .use(paymentVouchers)
  .use(csvTaxRules)
  .use(organizationDetails)
  .use(currencies)
  .use(ramps)
  .use(paymentScheduleSchemes)
  .use(pc2Migrations)
  .use(pc2MigrationItemFamilies)
  .use(pc2MigrationItems)
  .use(pc2MigrationItemPrices)
  .use(pricingPageSessions)
  .use(sitePcMetaRecords)
  .use(omnichannelSubscriptions)
  .use(omnichannelSubscriptionItems)
  .use(recordedPurchases)
  .use(omnichannelOneTimeOrders)
  .use(rules)
  .use(retrySegments)
  .use(meters)
  .use(usageEvents)
  .use(batch)
  .use(meteredFeatures)
  .use(usageFiles)
  .use(einvoices)
  .use(personalizedOffers)
  .use(offerFulfillments)
  .use(offerEvents)
  .use(webhookEndpoints)
  .use(businessRules)
  .use(businessRulesets)
  .use(alerts)
  .use(collectionsPaymentPromises)
  .use(ledgerAccountBalances)
  .use(ledgerOperations)
  .use(grantBlocks)
  .use(promotionalGrants)
  .use(webhooks)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
