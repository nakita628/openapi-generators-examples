import { Elysia } from 'elysia'
import { adjustauthorisation } from './modules/adjustauthorisation'
import { authorise } from './modules/authorise'
import { authorise3d } from './modules/authorise3d'
import { authorise3ds2 } from './modules/authorise3ds2'
import { cancel } from './modules/cancel'
import { cancelorrefund } from './modules/cancelorrefund'
import { capture } from './modules/capture'
import { donate } from './modules/donate'
import { getauthenticationresult } from './modules/getauthenticationresult'
import { refund } from './modules/refund'
import { retrieve3ds2result } from './modules/retrieve3ds2result'
import { technicalcancel } from './modules/technicalcancel'
import { voidpendingrefund } from './modules/voidpendingrefund'

export const app = new Elysia()
  .use(adjustauthorisation)
  .use(authorise)
  .use(authorise3d)
  .use(authorise3ds2)
  .use(cancel)
  .use(cancelorrefund)
  .use(capture)
  .use(donate)
  .use(getauthenticationresult)
  .use(refund)
  .use(retrieve3ds2result)
  .use(technicalcancel)
  .use(voidpendingrefund)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
