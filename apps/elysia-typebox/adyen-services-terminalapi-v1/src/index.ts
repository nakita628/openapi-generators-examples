import { Elysia } from 'elysia'
import { login } from './modules/login'
import { logout } from './modules/logout'
import { enableservice } from './modules/enableservice'
import { admin } from './modules/admin'
import { payment } from './modules/payment'
import { cardacquisition } from './modules/cardacquisition'
import { storedvalue } from './modules/storedvalue'
import { reversal } from './modules/reversal'
import { reconciliation } from './modules/reconciliation'
import { gettotals } from './modules/gettotals'
import { balanceinquiry } from './modules/balanceinquiry'
import { transactionstatus } from './modules/transactionstatus'
import { abort } from './modules/abort'
import { diagnosis } from './modules/diagnosis'
import { display } from './modules/display'
import { input } from './modules/input'
import { print } from './modules/print'

export const app = new Elysia()
  .use(login)
  .use(logout)
  .use(enableservice)
  .use(admin)
  .use(payment)
  .use(cardacquisition)
  .use(storedvalue)
  .use(reversal)
  .use(reconciliation)
  .use(gettotals)
  .use(balanceinquiry)
  .use(transactionstatus)
  .use(abort)
  .use(diagnosis)
  .use(display)
  .use(input)
  .use(print)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
