import { Elysia } from 'elysia'
import { actionAddsourceidentifiertosubscription } from './modules/actionAddsourceidentifiertosubscription'
import { actionAddtagstoresource } from './modules/actionAddtagstoresource'
import { actionApplypendingmaintenanceaction } from './modules/actionApplypendingmaintenanceaction'
import { actionCopydbclusterparametergroup } from './modules/actionCopydbclusterparametergroup'
import { actionCopydbclustersnapshot } from './modules/actionCopydbclustersnapshot'
import { actionCreatedbcluster } from './modules/actionCreatedbcluster'
import { actionCreatedbclusterparametergroup } from './modules/actionCreatedbclusterparametergroup'
import { actionCreatedbclustersnapshot } from './modules/actionCreatedbclustersnapshot'
import { actionCreatedbinstance } from './modules/actionCreatedbinstance'
import { actionCreatedbsubnetgroup } from './modules/actionCreatedbsubnetgroup'
import { actionCreateeventsubscription } from './modules/actionCreateeventsubscription'
import { actionCreateglobalcluster } from './modules/actionCreateglobalcluster'
import { actionDeletedbcluster } from './modules/actionDeletedbcluster'
import { actionDeletedbclusterparametergroup } from './modules/actionDeletedbclusterparametergroup'
import { actionDeletedbclustersnapshot } from './modules/actionDeletedbclustersnapshot'
import { actionDeletedbinstance } from './modules/actionDeletedbinstance'
import { actionDeletedbsubnetgroup } from './modules/actionDeletedbsubnetgroup'
import { actionDeleteeventsubscription } from './modules/actionDeleteeventsubscription'
import { actionDeleteglobalcluster } from './modules/actionDeleteglobalcluster'
import { actionDescribecertificates } from './modules/actionDescribecertificates'
import { actionDescribedbclusterparametergroups } from './modules/actionDescribedbclusterparametergroups'
import { actionDescribedbclusterparameters } from './modules/actionDescribedbclusterparameters'
import { actionDescribedbclustersnapshotattributes } from './modules/actionDescribedbclustersnapshotattributes'
import { actionDescribedbclustersnapshots } from './modules/actionDescribedbclustersnapshots'
import { actionDescribedbclusters } from './modules/actionDescribedbclusters'
import { actionDescribedbengineversions } from './modules/actionDescribedbengineversions'
import { actionDescribedbinstances } from './modules/actionDescribedbinstances'
import { actionDescribedbsubnetgroups } from './modules/actionDescribedbsubnetgroups'
import { actionDescribeenginedefaultclusterparameters } from './modules/actionDescribeenginedefaultclusterparameters'
import { actionDescribeeventcategories } from './modules/actionDescribeeventcategories'
import { actionDescribeeventsubscriptions } from './modules/actionDescribeeventsubscriptions'
import { actionDescribeevents } from './modules/actionDescribeevents'
import { actionDescribeglobalclusters } from './modules/actionDescribeglobalclusters'
import { actionDescribeorderabledbinstanceoptions } from './modules/actionDescribeorderabledbinstanceoptions'
import { actionDescribependingmaintenanceactions } from './modules/actionDescribependingmaintenanceactions'
import { actionFailoverdbcluster } from './modules/actionFailoverdbcluster'
import { actionListtagsforresource } from './modules/actionListtagsforresource'
import { actionModifydbcluster } from './modules/actionModifydbcluster'
import { actionModifydbclusterparametergroup } from './modules/actionModifydbclusterparametergroup'
import { actionModifydbclustersnapshotattribute } from './modules/actionModifydbclustersnapshotattribute'
import { actionModifydbinstance } from './modules/actionModifydbinstance'
import { actionModifydbsubnetgroup } from './modules/actionModifydbsubnetgroup'
import { actionModifyeventsubscription } from './modules/actionModifyeventsubscription'
import { actionModifyglobalcluster } from './modules/actionModifyglobalcluster'
import { actionRebootdbinstance } from './modules/actionRebootdbinstance'
import { actionRemovefromglobalcluster } from './modules/actionRemovefromglobalcluster'
import { actionRemovesourceidentifierfromsubscription } from './modules/actionRemovesourceidentifierfromsubscription'
import { actionRemovetagsfromresource } from './modules/actionRemovetagsfromresource'
import { actionResetdbclusterparametergroup } from './modules/actionResetdbclusterparametergroup'
import { actionRestoredbclusterfromsnapshot } from './modules/actionRestoredbclusterfromsnapshot'
import { actionRestoredbclustertopointintime } from './modules/actionRestoredbclustertopointintime'
import { actionStartdbcluster } from './modules/actionStartdbcluster'
import { actionStopdbcluster } from './modules/actionStopdbcluster'

export const app = new Elysia()
  .use(actionAddsourceidentifiertosubscription)
  .use(actionAddtagstoresource)
  .use(actionApplypendingmaintenanceaction)
  .use(actionCopydbclusterparametergroup)
  .use(actionCopydbclustersnapshot)
  .use(actionCreatedbcluster)
  .use(actionCreatedbclusterparametergroup)
  .use(actionCreatedbclustersnapshot)
  .use(actionCreatedbinstance)
  .use(actionCreatedbsubnetgroup)
  .use(actionCreateeventsubscription)
  .use(actionCreateglobalcluster)
  .use(actionDeletedbcluster)
  .use(actionDeletedbclusterparametergroup)
  .use(actionDeletedbclustersnapshot)
  .use(actionDeletedbinstance)
  .use(actionDeletedbsubnetgroup)
  .use(actionDeleteeventsubscription)
  .use(actionDeleteglobalcluster)
  .use(actionDescribecertificates)
  .use(actionDescribedbclusterparametergroups)
  .use(actionDescribedbclusterparameters)
  .use(actionDescribedbclustersnapshotattributes)
  .use(actionDescribedbclustersnapshots)
  .use(actionDescribedbclusters)
  .use(actionDescribedbengineversions)
  .use(actionDescribedbinstances)
  .use(actionDescribedbsubnetgroups)
  .use(actionDescribeenginedefaultclusterparameters)
  .use(actionDescribeeventcategories)
  .use(actionDescribeeventsubscriptions)
  .use(actionDescribeevents)
  .use(actionDescribeglobalclusters)
  .use(actionDescribeorderabledbinstanceoptions)
  .use(actionDescribependingmaintenanceactions)
  .use(actionFailoverdbcluster)
  .use(actionListtagsforresource)
  .use(actionModifydbcluster)
  .use(actionModifydbclusterparametergroup)
  .use(actionModifydbclustersnapshotattribute)
  .use(actionModifydbinstance)
  .use(actionModifydbsubnetgroup)
  .use(actionModifyeventsubscription)
  .use(actionModifyglobalcluster)
  .use(actionRebootdbinstance)
  .use(actionRemovefromglobalcluster)
  .use(actionRemovesourceidentifierfromsubscription)
  .use(actionRemovetagsfromresource)
  .use(actionResetdbclusterparametergroup)
  .use(actionRestoredbclusterfromsnapshot)
  .use(actionRestoredbclustertopointintime)
  .use(actionStartdbcluster)
  .use(actionStopdbcluster)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
