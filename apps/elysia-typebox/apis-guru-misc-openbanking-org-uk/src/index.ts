import { Elysia } from 'elysia'
import { atms } from './modules/atms'
import { branches } from './modules/branches'
import { businessCurrentAccounts } from './modules/businessCurrentAccounts'
import { commercialCreditCards } from './modules/commercialCreditCards'
import { personalCurrentAccounts } from './modules/personalCurrentAccounts'
import { unsecuredSmeLoans } from './modules/unsecuredSmeLoans'

export const app = new Elysia()
  .use(atms)
  .use(branches)
  .use(businessCurrentAccounts)
  .use(commercialCreditCards)
  .use(personalCurrentAccounts)
  .use(unsecuredSmeLoans)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
