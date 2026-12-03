import { Elysia } from 'elysia'
import { xAmzTargetOpsworkscmV20161101Associatenode } from './modules/xAmzTargetOpsworkscmV20161101Associatenode'
import { xAmzTargetOpsworkscmV20161101Createbackup } from './modules/xAmzTargetOpsworkscmV20161101Createbackup'
import { xAmzTargetOpsworkscmV20161101Createserver } from './modules/xAmzTargetOpsworkscmV20161101Createserver'
import { xAmzTargetOpsworkscmV20161101Deletebackup } from './modules/xAmzTargetOpsworkscmV20161101Deletebackup'
import { xAmzTargetOpsworkscmV20161101Deleteserver } from './modules/xAmzTargetOpsworkscmV20161101Deleteserver'
import { xAmzTargetOpsworkscmV20161101Describeaccountattributes } from './modules/xAmzTargetOpsworkscmV20161101Describeaccountattributes'
import { xAmzTargetOpsworkscmV20161101Describebackups } from './modules/xAmzTargetOpsworkscmV20161101Describebackups'
import { xAmzTargetOpsworkscmV20161101Describeevents } from './modules/xAmzTargetOpsworkscmV20161101Describeevents'
import { xAmzTargetOpsworkscmV20161101Describenodeassociationstatus } from './modules/xAmzTargetOpsworkscmV20161101Describenodeassociationstatus'
import { xAmzTargetOpsworkscmV20161101Describeservers } from './modules/xAmzTargetOpsworkscmV20161101Describeservers'
import { xAmzTargetOpsworkscmV20161101Disassociatenode } from './modules/xAmzTargetOpsworkscmV20161101Disassociatenode'
import { xAmzTargetOpsworkscmV20161101Exportserverengineattribute } from './modules/xAmzTargetOpsworkscmV20161101Exportserverengineattribute'
import { xAmzTargetOpsworkscmV20161101Listtagsforresource } from './modules/xAmzTargetOpsworkscmV20161101Listtagsforresource'
import { xAmzTargetOpsworkscmV20161101Restoreserver } from './modules/xAmzTargetOpsworkscmV20161101Restoreserver'
import { xAmzTargetOpsworkscmV20161101Startmaintenance } from './modules/xAmzTargetOpsworkscmV20161101Startmaintenance'
import { xAmzTargetOpsworkscmV20161101Tagresource } from './modules/xAmzTargetOpsworkscmV20161101Tagresource'
import { xAmzTargetOpsworkscmV20161101Untagresource } from './modules/xAmzTargetOpsworkscmV20161101Untagresource'
import { xAmzTargetOpsworkscmV20161101Updateserver } from './modules/xAmzTargetOpsworkscmV20161101Updateserver'
import { xAmzTargetOpsworkscmV20161101Updateserverengineattributes } from './modules/xAmzTargetOpsworkscmV20161101Updateserverengineattributes'

export const app = new Elysia()
  .use(xAmzTargetOpsworkscmV20161101Associatenode)
  .use(xAmzTargetOpsworkscmV20161101Createbackup)
  .use(xAmzTargetOpsworkscmV20161101Createserver)
  .use(xAmzTargetOpsworkscmV20161101Deletebackup)
  .use(xAmzTargetOpsworkscmV20161101Deleteserver)
  .use(xAmzTargetOpsworkscmV20161101Describeaccountattributes)
  .use(xAmzTargetOpsworkscmV20161101Describebackups)
  .use(xAmzTargetOpsworkscmV20161101Describeevents)
  .use(xAmzTargetOpsworkscmV20161101Describenodeassociationstatus)
  .use(xAmzTargetOpsworkscmV20161101Describeservers)
  .use(xAmzTargetOpsworkscmV20161101Disassociatenode)
  .use(xAmzTargetOpsworkscmV20161101Exportserverengineattribute)
  .use(xAmzTargetOpsworkscmV20161101Listtagsforresource)
  .use(xAmzTargetOpsworkscmV20161101Restoreserver)
  .use(xAmzTargetOpsworkscmV20161101Startmaintenance)
  .use(xAmzTargetOpsworkscmV20161101Tagresource)
  .use(xAmzTargetOpsworkscmV20161101Untagresource)
  .use(xAmzTargetOpsworkscmV20161101Updateserver)
  .use(xAmzTargetOpsworkscmV20161101Updateserverengineattributes)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
