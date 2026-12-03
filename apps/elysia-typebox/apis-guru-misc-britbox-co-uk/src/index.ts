import { Elysia } from 'elysia'
import { account } from './modules/account'
import { authorization } from './modules/authorization'
import { bt } from './modules/bt'
import { checkSubscription } from './modules/checkSubscription'
import { config } from './modules/config'
import { eeBt } from './modules/eeBt'
import { ee } from './modules/ee'
import { items } from './modules/items'
import { itv } from './modules/itv'
import { lists } from './modules/lists'
import { page } from './modules/page'
import { plans } from './modules/plans'
import { register } from './modules/register'
import { requestPasswordReset } from './modules/requestPasswordReset'
import { resetPassword } from './modules/resetPassword'
import { samsungPreview } from './modules/samsungPreview'
import { schedules } from './modules/schedules'
import { search } from './modules/search'
import { verifyEmail } from './modules/verifyEmail'

export const app = new Elysia()
  .use(account)
  .use(authorization)
  .use(bt)
  .use(checkSubscription)
  .use(config)
  .use(eeBt)
  .use(ee)
  .use(items)
  .use(itv)
  .use(lists)
  .use(page)
  .use(plans)
  .use(register)
  .use(requestPasswordReset)
  .use(resetPassword)
  .use(samsungPreview)
  .use(schedules)
  .use(search)
  .use(verifyEmail)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
