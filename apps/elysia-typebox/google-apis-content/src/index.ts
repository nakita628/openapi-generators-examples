import { Elysia } from 'elysia'
import { accounts } from './modules/accounts'
import { accountstatuses } from './modules/accountstatuses'
import { accounttax } from './modules/accounttax'
import { datafeeds } from './modules/datafeeds'
import { datafeedstatuses } from './modules/datafeedstatuses'
import { liasettings } from './modules/liasettings'
import { localinventory } from './modules/localinventory'
import { pos } from './modules/pos'
import { products } from './modules/products'
import { productstatuses } from './modules/productstatuses'
import { regionalinventory } from './modules/regionalinventory'
import { returnaddress } from './modules/returnaddress'
import { returnpolicy } from './modules/returnpolicy'
import { shippingsettings } from './modules/shippingsettings'
import { csses } from './modules/csses'
import { buyongoogleprograms } from './modules/buyongoogleprograms'
import { collections } from './modules/collections'
import { collectionstatuses } from './modules/collectionstatuses'
import { conversionsources } from './modules/conversionsources'
import { freelistingsprogram } from './modules/freelistingsprogram'
import { orderinvoices } from './modules/orderinvoices'
import { orderreports } from './modules/orderreports'
import { orderreturns } from './modules/orderreturns'
import { orders } from './modules/orders'
import { ordersbymerchantid } from './modules/ordersbymerchantid'
import { ordertrackingsignals } from './modules/ordertrackingsignals'
import { productdeliverytime } from './modules/productdeliverytime'
import { promotions } from './modules/promotions'
import { pubsubnotificationsettings } from './modules/pubsubnotificationsettings'
import { quotas } from './modules/quotas'
import { recommendations } from './modules/recommendations'
import { regions } from './modules/regions'
import { reports } from './modules/reports'
import { repricingrules } from './modules/repricingrules'
import { returnpolicyonline } from './modules/returnpolicyonline'
import { settlementreports } from './modules/settlementreports'
import { shoppingadsprogram } from './modules/shoppingadsprogram'
import { supportedcarriers } from './modules/supportedcarriers'
import { supportedholidays } from './modules/supportedholidays'
import { supportedpickupservices } from './modules/supportedpickupservices'
import { testorders } from './modules/testorders'
import { testordertemplates } from './modules/testordertemplates'

export const app = new Elysia()
  .use(accounts)
  .use(accountstatuses)
  .use(accounttax)
  .use(datafeeds)
  .use(datafeedstatuses)
  .use(liasettings)
  .use(localinventory)
  .use(pos)
  .use(products)
  .use(productstatuses)
  .use(regionalinventory)
  .use(returnaddress)
  .use(returnpolicy)
  .use(shippingsettings)
  .use(csses)
  .use(buyongoogleprograms)
  .use(collections)
  .use(collectionstatuses)
  .use(conversionsources)
  .use(freelistingsprogram)
  .use(orderinvoices)
  .use(orderreports)
  .use(orderreturns)
  .use(orders)
  .use(ordersbymerchantid)
  .use(ordertrackingsignals)
  .use(productdeliverytime)
  .use(promotions)
  .use(pubsubnotificationsettings)
  .use(quotas)
  .use(recommendations)
  .use(regions)
  .use(reports)
  .use(repricingrules)
  .use(returnpolicyonline)
  .use(settlementreports)
  .use(shoppingadsprogram)
  .use(supportedcarriers)
  .use(supportedholidays)
  .use(supportedpickupservices)
  .use(testorders)
  .use(testordertemplates)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
