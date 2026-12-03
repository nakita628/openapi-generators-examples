import { Elysia } from 'elysia'
import { actionBatchdeleteattributes } from './modules/actionBatchdeleteattributes'
import { actionBatchputattributes } from './modules/actionBatchputattributes'
import { actionCreatedomain } from './modules/actionCreatedomain'
import { actionDeleteattributes } from './modules/actionDeleteattributes'
import { actionDeletedomain } from './modules/actionDeletedomain'
import { actionDomainmetadata } from './modules/actionDomainmetadata'
import { actionGetattributes } from './modules/actionGetattributes'
import { actionListdomains } from './modules/actionListdomains'
import { actionPutattributes } from './modules/actionPutattributes'
import { actionSelect } from './modules/actionSelect'

export const app = new Elysia()
  .use(actionBatchdeleteattributes)
  .use(actionBatchputattributes)
  .use(actionCreatedomain)
  .use(actionDeleteattributes)
  .use(actionDeletedomain)
  .use(actionDomainmetadata)
  .use(actionGetattributes)
  .use(actionListdomains)
  .use(actionPutattributes)
  .use(actionSelect)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
