import { Elysia } from 'elysia'
import { xAmzTargetAwssupport20130415Addattachmentstoset } from './modules/xAmzTargetAwssupport20130415Addattachmentstoset'
import { xAmzTargetAwssupport20130415Addcommunicationtocase } from './modules/xAmzTargetAwssupport20130415Addcommunicationtocase'
import { xAmzTargetAwssupport20130415Createcase } from './modules/xAmzTargetAwssupport20130415Createcase'
import { xAmzTargetAwssupport20130415Describeattachment } from './modules/xAmzTargetAwssupport20130415Describeattachment'
import { xAmzTargetAwssupport20130415Describecases } from './modules/xAmzTargetAwssupport20130415Describecases'
import { xAmzTargetAwssupport20130415Describecommunications } from './modules/xAmzTargetAwssupport20130415Describecommunications'
import { xAmzTargetAwssupport20130415Describeservices } from './modules/xAmzTargetAwssupport20130415Describeservices'
import { xAmzTargetAwssupport20130415Describeseveritylevels } from './modules/xAmzTargetAwssupport20130415Describeseveritylevels'
import { xAmzTargetAwssupport20130415Describetrustedadvisorcheckrefreshstatuses } from './modules/xAmzTargetAwssupport20130415Describetrustedadvisorcheckrefreshstatuses'
import { xAmzTargetAwssupport20130415Describetrustedadvisorcheckresult } from './modules/xAmzTargetAwssupport20130415Describetrustedadvisorcheckresult'
import { xAmzTargetAwssupport20130415Describetrustedadvisorchecksummaries } from './modules/xAmzTargetAwssupport20130415Describetrustedadvisorchecksummaries'
import { xAmzTargetAwssupport20130415Describetrustedadvisorchecks } from './modules/xAmzTargetAwssupport20130415Describetrustedadvisorchecks'
import { xAmzTargetAwssupport20130415Refreshtrustedadvisorcheck } from './modules/xAmzTargetAwssupport20130415Refreshtrustedadvisorcheck'
import { xAmzTargetAwssupport20130415Resolvecase } from './modules/xAmzTargetAwssupport20130415Resolvecase'

export const app = new Elysia()
  .use(xAmzTargetAwssupport20130415Addattachmentstoset)
  .use(xAmzTargetAwssupport20130415Addcommunicationtocase)
  .use(xAmzTargetAwssupport20130415Createcase)
  .use(xAmzTargetAwssupport20130415Describeattachment)
  .use(xAmzTargetAwssupport20130415Describecases)
  .use(xAmzTargetAwssupport20130415Describecommunications)
  .use(xAmzTargetAwssupport20130415Describeservices)
  .use(xAmzTargetAwssupport20130415Describeseveritylevels)
  .use(xAmzTargetAwssupport20130415Describetrustedadvisorcheckrefreshstatuses)
  .use(xAmzTargetAwssupport20130415Describetrustedadvisorcheckresult)
  .use(xAmzTargetAwssupport20130415Describetrustedadvisorchecksummaries)
  .use(xAmzTargetAwssupport20130415Describetrustedadvisorchecks)
  .use(xAmzTargetAwssupport20130415Refreshtrustedadvisorcheck)
  .use(xAmzTargetAwssupport20130415Resolvecase)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
