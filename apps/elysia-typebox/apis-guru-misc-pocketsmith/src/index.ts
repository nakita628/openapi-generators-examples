import { Elysia } from 'elysia'
import { accounts } from './modules/accounts'
import { attachments } from './modules/attachments'
import { categories } from './modules/categories'
import { currencies } from './modules/currencies'
import { events } from './modules/events'
import { institutions } from './modules/institutions'
import { me } from './modules/me'
import { scenarios } from './modules/scenarios'
import { timeZones } from './modules/timeZones'
import { transactionAccounts } from './modules/transactionAccounts'
import { transactions } from './modules/transactions'
import { users } from './modules/users'

export const app = new Elysia()
  .use(accounts)
  .use(attachments)
  .use(categories)
  .use(currencies)
  .use(events)
  .use(institutions)
  .use(me)
  .use(scenarios)
  .use(timeZones)
  .use(transactionAccounts)
  .use(transactions)
  .use(users)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
