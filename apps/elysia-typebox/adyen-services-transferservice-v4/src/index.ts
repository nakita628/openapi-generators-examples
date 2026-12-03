import { Elysia } from 'elysia'
import { grants } from './modules/grants'
import { transactions } from './modules/transactions'
import { transfers } from './modules/transfers'
import { cashouts } from './modules/cashouts'

export const app = new Elysia().use(grants).use(transactions).use(transfers).use(cashouts)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
