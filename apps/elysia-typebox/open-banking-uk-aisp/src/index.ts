import { Elysia } from 'elysia'
import { accountAccessConsents } from './modules/accountAccessConsents'
import { accounts } from './modules/accounts'
import { balances } from './modules/balances'
import { beneficiaries } from './modules/beneficiaries'
import { directDebits } from './modules/directDebits'
import { offers } from './modules/offers'
import { party } from './modules/party'
import { products } from './modules/products'
import { scheduledPayments } from './modules/scheduledPayments'
import { standingOrders } from './modules/standingOrders'
import { statements } from './modules/statements'
import { transactions } from './modules/transactions'

export const app = new Elysia()
  .use(accountAccessConsents)
  .use(accounts)
  .use(balances)
  .use(beneficiaries)
  .use(directDebits)
  .use(offers)
  .use(party)
  .use(products)
  .use(scheduledPayments)
  .use(standingOrders)
  .use(statements)
  .use(transactions)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
