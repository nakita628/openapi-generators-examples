import { Elysia } from 'elysia'
import { xAmzTargetAwsmigrationhubAssociatecreatedartifact } from './modules/xAmzTargetAwsmigrationhubAssociatecreatedartifact'
import { xAmzTargetAwsmigrationhubAssociatediscoveredresource } from './modules/xAmzTargetAwsmigrationhubAssociatediscoveredresource'
import { xAmzTargetAwsmigrationhubCreateprogressupdatestream } from './modules/xAmzTargetAwsmigrationhubCreateprogressupdatestream'
import { xAmzTargetAwsmigrationhubDeleteprogressupdatestream } from './modules/xAmzTargetAwsmigrationhubDeleteprogressupdatestream'
import { xAmzTargetAwsmigrationhubDescribeapplicationstate } from './modules/xAmzTargetAwsmigrationhubDescribeapplicationstate'
import { xAmzTargetAwsmigrationhubDescribemigrationtask } from './modules/xAmzTargetAwsmigrationhubDescribemigrationtask'
import { xAmzTargetAwsmigrationhubDisassociatecreatedartifact } from './modules/xAmzTargetAwsmigrationhubDisassociatecreatedartifact'
import { xAmzTargetAwsmigrationhubDisassociatediscoveredresource } from './modules/xAmzTargetAwsmigrationhubDisassociatediscoveredresource'
import { xAmzTargetAwsmigrationhubImportmigrationtask } from './modules/xAmzTargetAwsmigrationhubImportmigrationtask'
import { xAmzTargetAwsmigrationhubListapplicationstates } from './modules/xAmzTargetAwsmigrationhubListapplicationstates'
import { xAmzTargetAwsmigrationhubListcreatedartifacts } from './modules/xAmzTargetAwsmigrationhubListcreatedartifacts'
import { xAmzTargetAwsmigrationhubListdiscoveredresources } from './modules/xAmzTargetAwsmigrationhubListdiscoveredresources'
import { xAmzTargetAwsmigrationhubListmigrationtasks } from './modules/xAmzTargetAwsmigrationhubListmigrationtasks'
import { xAmzTargetAwsmigrationhubListprogressupdatestreams } from './modules/xAmzTargetAwsmigrationhubListprogressupdatestreams'
import { xAmzTargetAwsmigrationhubNotifyapplicationstate } from './modules/xAmzTargetAwsmigrationhubNotifyapplicationstate'
import { xAmzTargetAwsmigrationhubNotifymigrationtaskstate } from './modules/xAmzTargetAwsmigrationhubNotifymigrationtaskstate'
import { xAmzTargetAwsmigrationhubPutresourceattributes } from './modules/xAmzTargetAwsmigrationhubPutresourceattributes'

export const app = new Elysia()
  .use(xAmzTargetAwsmigrationhubAssociatecreatedartifact)
  .use(xAmzTargetAwsmigrationhubAssociatediscoveredresource)
  .use(xAmzTargetAwsmigrationhubCreateprogressupdatestream)
  .use(xAmzTargetAwsmigrationhubDeleteprogressupdatestream)
  .use(xAmzTargetAwsmigrationhubDescribeapplicationstate)
  .use(xAmzTargetAwsmigrationhubDescribemigrationtask)
  .use(xAmzTargetAwsmigrationhubDisassociatecreatedartifact)
  .use(xAmzTargetAwsmigrationhubDisassociatediscoveredresource)
  .use(xAmzTargetAwsmigrationhubImportmigrationtask)
  .use(xAmzTargetAwsmigrationhubListapplicationstates)
  .use(xAmzTargetAwsmigrationhubListcreatedartifacts)
  .use(xAmzTargetAwsmigrationhubListdiscoveredresources)
  .use(xAmzTargetAwsmigrationhubListmigrationtasks)
  .use(xAmzTargetAwsmigrationhubListprogressupdatestreams)
  .use(xAmzTargetAwsmigrationhubNotifyapplicationstate)
  .use(xAmzTargetAwsmigrationhubNotifymigrationtaskstate)
  .use(xAmzTargetAwsmigrationhubPutresourceattributes)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
