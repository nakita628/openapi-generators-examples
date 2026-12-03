import { Elysia } from 'elysia'
import { accountholderbalance } from './modules/accountholderbalance'
import { accountholdertransactionlist } from './modules/accountholdertransactionlist'
import { debitaccountholder } from './modules/debitaccountholder'
import { payoutaccountholder } from './modules/payoutaccountholder'
import { refundfundstransfer } from './modules/refundfundstransfer'
import { refundnotpaidouttransfers } from './modules/refundnotpaidouttransfers'
import { setupbeneficiary } from './modules/setupbeneficiary'
import { transferfunds } from './modules/transferfunds'

export const app = new Elysia()
  .use(accountholderbalance)
  .use(accountholdertransactionlist)
  .use(debitaccountholder)
  .use(payoutaccountholder)
  .use(refundfundstransfer)
  .use(refundnotpaidouttransfers)
  .use(setupbeneficiary)
  .use(transferfunds)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
