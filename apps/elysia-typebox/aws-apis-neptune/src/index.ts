import { Elysia } from 'elysia'
import { actionAddroletodbcluster } from './modules/actionAddroletodbcluster'
import { actionAddsourceidentifiertosubscription } from './modules/actionAddsourceidentifiertosubscription'
import { actionAddtagstoresource } from './modules/actionAddtagstoresource'
import { actionApplypendingmaintenanceaction } from './modules/actionApplypendingmaintenanceaction'
import { actionCopydbclusterparametergroup } from './modules/actionCopydbclusterparametergroup'
import { actionCopydbclustersnapshot } from './modules/actionCopydbclustersnapshot'
import { actionCopydbparametergroup } from './modules/actionCopydbparametergroup'
import { actionCreatedbcluster } from './modules/actionCreatedbcluster'
import { actionCreatedbclusterendpoint } from './modules/actionCreatedbclusterendpoint'
import { actionCreatedbclusterparametergroup } from './modules/actionCreatedbclusterparametergroup'
import { actionCreatedbclustersnapshot } from './modules/actionCreatedbclustersnapshot'
import { actionCreatedbinstance } from './modules/actionCreatedbinstance'
import { actionCreatedbparametergroup } from './modules/actionCreatedbparametergroup'
import { actionCreatedbsubnetgroup } from './modules/actionCreatedbsubnetgroup'
import { actionCreateeventsubscription } from './modules/actionCreateeventsubscription'
import { actionCreateglobalcluster } from './modules/actionCreateglobalcluster'
import { actionDeletedbcluster } from './modules/actionDeletedbcluster'
import { actionDeletedbclusterendpoint } from './modules/actionDeletedbclusterendpoint'
import { actionDeletedbclusterparametergroup } from './modules/actionDeletedbclusterparametergroup'
import { actionDeletedbclustersnapshot } from './modules/actionDeletedbclustersnapshot'
import { actionDeletedbinstance } from './modules/actionDeletedbinstance'
import { actionDeletedbparametergroup } from './modules/actionDeletedbparametergroup'
import { actionDeletedbsubnetgroup } from './modules/actionDeletedbsubnetgroup'
import { actionDeleteeventsubscription } from './modules/actionDeleteeventsubscription'
import { actionDeleteglobalcluster } from './modules/actionDeleteglobalcluster'
import { actionDescribedbclusterendpoints } from './modules/actionDescribedbclusterendpoints'
import { actionDescribedbclusterparametergroups } from './modules/actionDescribedbclusterparametergroups'
import { actionDescribedbclusterparameters } from './modules/actionDescribedbclusterparameters'
import { actionDescribedbclustersnapshotattributes } from './modules/actionDescribedbclustersnapshotattributes'
import { actionDescribedbclustersnapshots } from './modules/actionDescribedbclustersnapshots'
import { actionDescribedbclusters } from './modules/actionDescribedbclusters'
import { actionDescribedbengineversions } from './modules/actionDescribedbengineversions'
import { actionDescribedbinstances } from './modules/actionDescribedbinstances'
import { actionDescribedbparametergroups } from './modules/actionDescribedbparametergroups'
import { actionDescribedbparameters } from './modules/actionDescribedbparameters'
import { actionDescribedbsubnetgroups } from './modules/actionDescribedbsubnetgroups'
import { actionDescribeenginedefaultclusterparameters } from './modules/actionDescribeenginedefaultclusterparameters'
import { actionDescribeenginedefaultparameters } from './modules/actionDescribeenginedefaultparameters'
import { actionDescribeeventcategories } from './modules/actionDescribeeventcategories'
import { actionDescribeeventsubscriptions } from './modules/actionDescribeeventsubscriptions'
import { actionDescribeevents } from './modules/actionDescribeevents'
import { actionDescribeglobalclusters } from './modules/actionDescribeglobalclusters'
import { actionDescribeorderabledbinstanceoptions } from './modules/actionDescribeorderabledbinstanceoptions'
import { actionDescribependingmaintenanceactions } from './modules/actionDescribependingmaintenanceactions'
import { actionDescribevaliddbinstancemodifications } from './modules/actionDescribevaliddbinstancemodifications'
import { actionFailoverdbcluster } from './modules/actionFailoverdbcluster'
import { actionFailoverglobalcluster } from './modules/actionFailoverglobalcluster'
import { actionListtagsforresource } from './modules/actionListtagsforresource'
import { actionModifydbcluster } from './modules/actionModifydbcluster'
import { actionModifydbclusterendpoint } from './modules/actionModifydbclusterendpoint'
import { actionModifydbclusterparametergroup } from './modules/actionModifydbclusterparametergroup'
import { actionModifydbclustersnapshotattribute } from './modules/actionModifydbclustersnapshotattribute'
import { actionModifydbinstance } from './modules/actionModifydbinstance'
import { actionModifydbparametergroup } from './modules/actionModifydbparametergroup'
import { actionModifydbsubnetgroup } from './modules/actionModifydbsubnetgroup'
import { actionModifyeventsubscription } from './modules/actionModifyeventsubscription'
import { actionModifyglobalcluster } from './modules/actionModifyglobalcluster'
import { actionPromotereadreplicadbcluster } from './modules/actionPromotereadreplicadbcluster'
import { actionRebootdbinstance } from './modules/actionRebootdbinstance'
import { actionRemovefromglobalcluster } from './modules/actionRemovefromglobalcluster'
import { actionRemoverolefromdbcluster } from './modules/actionRemoverolefromdbcluster'
import { actionRemovesourceidentifierfromsubscription } from './modules/actionRemovesourceidentifierfromsubscription'
import { actionRemovetagsfromresource } from './modules/actionRemovetagsfromresource'
import { actionResetdbclusterparametergroup } from './modules/actionResetdbclusterparametergroup'
import { actionResetdbparametergroup } from './modules/actionResetdbparametergroup'
import { actionRestoredbclusterfromsnapshot } from './modules/actionRestoredbclusterfromsnapshot'
import { actionRestoredbclustertopointintime } from './modules/actionRestoredbclustertopointintime'
import { actionStartdbcluster } from './modules/actionStartdbcluster'
import { actionStopdbcluster } from './modules/actionStopdbcluster'

export const app = new Elysia()
  .use(actionAddroletodbcluster)
  .use(actionAddsourceidentifiertosubscription)
  .use(actionAddtagstoresource)
  .use(actionApplypendingmaintenanceaction)
  .use(actionCopydbclusterparametergroup)
  .use(actionCopydbclustersnapshot)
  .use(actionCopydbparametergroup)
  .use(actionCreatedbcluster)
  .use(actionCreatedbclusterendpoint)
  .use(actionCreatedbclusterparametergroup)
  .use(actionCreatedbclustersnapshot)
  .use(actionCreatedbinstance)
  .use(actionCreatedbparametergroup)
  .use(actionCreatedbsubnetgroup)
  .use(actionCreateeventsubscription)
  .use(actionCreateglobalcluster)
  .use(actionDeletedbcluster)
  .use(actionDeletedbclusterendpoint)
  .use(actionDeletedbclusterparametergroup)
  .use(actionDeletedbclustersnapshot)
  .use(actionDeletedbinstance)
  .use(actionDeletedbparametergroup)
  .use(actionDeletedbsubnetgroup)
  .use(actionDeleteeventsubscription)
  .use(actionDeleteglobalcluster)
  .use(actionDescribedbclusterendpoints)
  .use(actionDescribedbclusterparametergroups)
  .use(actionDescribedbclusterparameters)
  .use(actionDescribedbclustersnapshotattributes)
  .use(actionDescribedbclustersnapshots)
  .use(actionDescribedbclusters)
  .use(actionDescribedbengineversions)
  .use(actionDescribedbinstances)
  .use(actionDescribedbparametergroups)
  .use(actionDescribedbparameters)
  .use(actionDescribedbsubnetgroups)
  .use(actionDescribeenginedefaultclusterparameters)
  .use(actionDescribeenginedefaultparameters)
  .use(actionDescribeeventcategories)
  .use(actionDescribeeventsubscriptions)
  .use(actionDescribeevents)
  .use(actionDescribeglobalclusters)
  .use(actionDescribeorderabledbinstanceoptions)
  .use(actionDescribependingmaintenanceactions)
  .use(actionDescribevaliddbinstancemodifications)
  .use(actionFailoverdbcluster)
  .use(actionFailoverglobalcluster)
  .use(actionListtagsforresource)
  .use(actionModifydbcluster)
  .use(actionModifydbclusterendpoint)
  .use(actionModifydbclusterparametergroup)
  .use(actionModifydbclustersnapshotattribute)
  .use(actionModifydbinstance)
  .use(actionModifydbparametergroup)
  .use(actionModifydbsubnetgroup)
  .use(actionModifyeventsubscription)
  .use(actionModifyglobalcluster)
  .use(actionPromotereadreplicadbcluster)
  .use(actionRebootdbinstance)
  .use(actionRemovefromglobalcluster)
  .use(actionRemoverolefromdbcluster)
  .use(actionRemovesourceidentifierfromsubscription)
  .use(actionRemovetagsfromresource)
  .use(actionResetdbclusterparametergroup)
  .use(actionResetdbparametergroup)
  .use(actionRestoredbclusterfromsnapshot)
  .use(actionRestoredbclustertopointintime)
  .use(actionStartdbcluster)
  .use(actionStopdbcluster)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
