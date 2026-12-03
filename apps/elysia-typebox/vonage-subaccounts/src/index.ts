import { Elysia } from 'elysia'
import { balanceTransfers } from './modules/balanceTransfers'
import { creditTransfers } from './modules/creditTransfers'
import { subaccounts } from './modules/subaccounts'
import { transferNumber } from './modules/transferNumber'

export const app = new Elysia()
  .use(balanceTransfers)
  .use(creditTransfers)
  .use(subaccounts)
  .use(transferNumber)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
