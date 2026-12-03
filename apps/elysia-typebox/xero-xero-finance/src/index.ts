import { Elysia } from 'elysia'
import { cashvalidation } from './modules/cashvalidation'
import { financialstatements } from './modules/financialstatements'
import { bankstatementsplus } from './modules/bankstatementsplus'

export const app = new Elysia().use(cashvalidation).use(financialstatements).use(bankstatementsplus)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
