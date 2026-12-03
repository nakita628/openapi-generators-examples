import { Elysia } from 'elysia'
import { checkaccountholder } from './modules/checkaccountholder'
import { closeaccount } from './modules/closeaccount'
import { closeaccountholder } from './modules/closeaccountholder'
import { closestores } from './modules/closestores'
import { createaccount } from './modules/createaccount'
import { createaccountholder } from './modules/createaccountholder'
import { deletebankaccounts } from './modules/deletebankaccounts'
import { deletelegalarrangements } from './modules/deletelegalarrangements'
import { deletepayoutmethods } from './modules/deletepayoutmethods'
import { deleteshareholders } from './modules/deleteshareholders'
import { deletesignatories } from './modules/deletesignatories'
import { getaccountholder } from './modules/getaccountholder'
import { gettaxform } from './modules/gettaxform'
import { getuploadeddocuments } from './modules/getuploadeddocuments'
import { suspendaccountholder } from './modules/suspendaccountholder'
import { unsuspendaccountholder } from './modules/unsuspendaccountholder'
import { updateaccount } from './modules/updateaccount'
import { updateaccountholder } from './modules/updateaccountholder'
import { updateaccountholderstate } from './modules/updateaccountholderstate'
import { uploaddocument } from './modules/uploaddocument'

export const app = new Elysia()
  .use(checkaccountholder)
  .use(closeaccount)
  .use(closeaccountholder)
  .use(closestores)
  .use(createaccount)
  .use(createaccountholder)
  .use(deletebankaccounts)
  .use(deletelegalarrangements)
  .use(deletepayoutmethods)
  .use(deleteshareholders)
  .use(deletesignatories)
  .use(getaccountholder)
  .use(gettaxform)
  .use(getuploadeddocuments)
  .use(suspendaccountholder)
  .use(unsuspendaccountholder)
  .use(updateaccount)
  .use(updateaccountholder)
  .use(updateaccountholderstate)
  .use(uploaddocument)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
