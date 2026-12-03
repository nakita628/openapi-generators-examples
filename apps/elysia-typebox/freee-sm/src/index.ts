import { Elysia } from 'elysia'
import { businesses } from './modules/businesses'
import { costBudgets } from './modules/costBudgets'
import { master } from './modules/master'
import { purchaseOrders } from './modules/purchaseOrders'
import { quotations } from './modules/quotations'
import { salesOrders } from './modules/salesOrders'
import { deliveries } from './modules/deliveries'
import { sales } from './modules/sales'
import { periodicSales } from './modules/periodicSales'
import { salesSchedules } from './modules/salesSchedules'
import { otherCosts } from './modules/otherCosts'
import { procurements } from './modules/procurements'
import { advanceReceipts } from './modules/advanceReceipts'

export const app = new Elysia()
  .use(businesses)
  .use(costBudgets)
  .use(master)
  .use(purchaseOrders)
  .use(quotations)
  .use(salesOrders)
  .use(deliveries)
  .use(sales)
  .use(periodicSales)
  .use(salesSchedules)
  .use(otherCosts)
  .use(procurements)
  .use(advanceReceipts)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
