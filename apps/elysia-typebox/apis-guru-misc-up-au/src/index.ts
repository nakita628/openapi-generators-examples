import { Elysia } from 'elysia'
import { accounts } from './modules/accounts'
import { categories } from './modules/categories'
import { tags } from './modules/tags'
import { transactions } from './modules/transactions'
import { util } from './modules/util'
import { webhooks } from './modules/webhooks'

export const app = new Elysia()
  .use(accounts)
  .use(categories)
  .use(tags)
  .use(transactions)
  .use(util)
  .use(webhooks)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
