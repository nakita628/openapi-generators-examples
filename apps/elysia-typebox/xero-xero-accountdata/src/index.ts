import { Elysia } from 'elysia'
import { accountBalances } from './modules/accountBalances'
import { accountMovements } from './modules/accountMovements'
import { accountTransactions } from './modules/accountTransactions'

export const app = new Elysia().use(accountBalances).use(accountMovements).use(accountTransactions)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
