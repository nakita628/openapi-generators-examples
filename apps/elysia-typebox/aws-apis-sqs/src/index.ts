import { Elysia } from 'elysia'
import { actionAddpermission } from './modules/actionAddpermission'
import { actionCancelmessagemovetask } from './modules/actionCancelmessagemovetask'
import { actionChangemessagevisibility } from './modules/actionChangemessagevisibility'
import { actionChangemessagevisibilitybatch } from './modules/actionChangemessagevisibilitybatch'
import { actionCreatequeue } from './modules/actionCreatequeue'
import { actionDeletemessage } from './modules/actionDeletemessage'
import { actionDeletemessagebatch } from './modules/actionDeletemessagebatch'
import { actionDeletequeue } from './modules/actionDeletequeue'
import { actionGetqueueattributes } from './modules/actionGetqueueattributes'
import { actionGetqueueurl } from './modules/actionGetqueueurl'
import { actionListdeadlettersourcequeues } from './modules/actionListdeadlettersourcequeues'
import { actionListmessagemovetasks } from './modules/actionListmessagemovetasks'
import { actionListqueuetags } from './modules/actionListqueuetags'
import { actionListqueues } from './modules/actionListqueues'
import { actionPurgequeue } from './modules/actionPurgequeue'
import { actionReceivemessage } from './modules/actionReceivemessage'
import { actionRemovepermission } from './modules/actionRemovepermission'
import { actionSendmessage } from './modules/actionSendmessage'
import { actionSendmessagebatch } from './modules/actionSendmessagebatch'
import { actionSetqueueattributes } from './modules/actionSetqueueattributes'
import { actionStartmessagemovetask } from './modules/actionStartmessagemovetask'
import { actionTagqueue } from './modules/actionTagqueue'
import { actionUntagqueue } from './modules/actionUntagqueue'

export const app = new Elysia()
  .use(actionAddpermission)
  .use(actionCancelmessagemovetask)
  .use(actionChangemessagevisibility)
  .use(actionChangemessagevisibilitybatch)
  .use(actionCreatequeue)
  .use(actionDeletemessage)
  .use(actionDeletemessagebatch)
  .use(actionDeletequeue)
  .use(actionGetqueueattributes)
  .use(actionGetqueueurl)
  .use(actionListdeadlettersourcequeues)
  .use(actionListmessagemovetasks)
  .use(actionListqueuetags)
  .use(actionListqueues)
  .use(actionPurgequeue)
  .use(actionReceivemessage)
  .use(actionRemovepermission)
  .use(actionSendmessage)
  .use(actionSendmessagebatch)
  .use(actionSetqueueattributes)
  .use(actionStartmessagemovetask)
  .use(actionTagqueue)
  .use(actionUntagqueue)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
