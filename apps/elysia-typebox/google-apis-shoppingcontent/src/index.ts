import { Elysia } from 'elysia'
import { accounts } from './modules/accounts'
import { accountstatuses } from './modules/accountstatuses'
import { accounttax } from './modules/accounttax'
import { datafeeds } from './modules/datafeeds'
import { datafeedstatuses } from './modules/datafeedstatuses'
import { liasettings } from './modules/liasettings'
import { orders } from './modules/orders'
import { pos } from './modules/pos'
import { products } from './modules/products'
import { productstatuses } from './modules/productstatuses'
import { shippingsettings } from './modules/shippingsettings'
import { orderinvoices } from './modules/orderinvoices'
import { orderreports } from './modules/orderreports'
import { orderreturns } from './modules/orderreturns'
import { ordersbymerchantid } from './modules/ordersbymerchantid'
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
  .use(orders)
  .use(pos)
  .use(products)
  .use(productstatuses)
  .use(shippingsettings)
  .use(orderinvoices)
  .use(orderreports)
  .use(orderreturns)
  .use(ordersbymerchantid)
  .use(supportedcarriers)
  .use(supportedholidays)
  .use(supportedpickupservices)
  .use(testorders)
  .use(testordertemplates)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
