import { Elysia } from 'elysia'
import { actionAddroletodbcluster } from './modules/actionAddroletodbcluster'
import { actionAddroletodbinstance } from './modules/actionAddroletodbinstance'
import { actionAddsourceidentifiertosubscription } from './modules/actionAddsourceidentifiertosubscription'
import { actionAddtagstoresource } from './modules/actionAddtagstoresource'
import { actionApplypendingmaintenanceaction } from './modules/actionApplypendingmaintenanceaction'
import { actionAuthorizedbsecuritygroupingress } from './modules/actionAuthorizedbsecuritygroupingress'
import { actionBacktrackdbcluster } from './modules/actionBacktrackdbcluster'
import { actionCancelexporttask } from './modules/actionCancelexporttask'
import { actionCopydbclusterparametergroup } from './modules/actionCopydbclusterparametergroup'
import { actionCopydbclustersnapshot } from './modules/actionCopydbclustersnapshot'
import { actionCopydbparametergroup } from './modules/actionCopydbparametergroup'
import { actionCopydbsnapshot } from './modules/actionCopydbsnapshot'
import { actionCopyoptiongroup } from './modules/actionCopyoptiongroup'
import { actionCreatebluegreendeployment } from './modules/actionCreatebluegreendeployment'
import { actionCreatecustomdbengineversion } from './modules/actionCreatecustomdbengineversion'
import { actionCreatedbcluster } from './modules/actionCreatedbcluster'
import { actionCreatedbclusterendpoint } from './modules/actionCreatedbclusterendpoint'
import { actionCreatedbclusterparametergroup } from './modules/actionCreatedbclusterparametergroup'
import { actionCreatedbclustersnapshot } from './modules/actionCreatedbclustersnapshot'
import { actionCreatedbinstance } from './modules/actionCreatedbinstance'
import { actionCreatedbinstancereadreplica } from './modules/actionCreatedbinstancereadreplica'
import { actionCreatedbparametergroup } from './modules/actionCreatedbparametergroup'
import { actionCreatedbproxy } from './modules/actionCreatedbproxy'
import { actionCreatedbproxyendpoint } from './modules/actionCreatedbproxyendpoint'
import { actionCreatedbsecuritygroup } from './modules/actionCreatedbsecuritygroup'
import { actionCreatedbsnapshot } from './modules/actionCreatedbsnapshot'
import { actionCreatedbsubnetgroup } from './modules/actionCreatedbsubnetgroup'
import { actionCreateeventsubscription } from './modules/actionCreateeventsubscription'
import { actionCreateglobalcluster } from './modules/actionCreateglobalcluster'
import { actionCreateoptiongroup } from './modules/actionCreateoptiongroup'
import { actionDeletebluegreendeployment } from './modules/actionDeletebluegreendeployment'
import { actionDeletecustomdbengineversion } from './modules/actionDeletecustomdbengineversion'
import { actionDeletedbcluster } from './modules/actionDeletedbcluster'
import { actionDeletedbclusterautomatedbackup } from './modules/actionDeletedbclusterautomatedbackup'
import { actionDeletedbclusterendpoint } from './modules/actionDeletedbclusterendpoint'
import { actionDeletedbclusterparametergroup } from './modules/actionDeletedbclusterparametergroup'
import { actionDeletedbclustersnapshot } from './modules/actionDeletedbclustersnapshot'
import { actionDeletedbinstance } from './modules/actionDeletedbinstance'
import { actionDeletedbinstanceautomatedbackup } from './modules/actionDeletedbinstanceautomatedbackup'
import { actionDeletedbparametergroup } from './modules/actionDeletedbparametergroup'
import { actionDeletedbproxy } from './modules/actionDeletedbproxy'
import { actionDeletedbproxyendpoint } from './modules/actionDeletedbproxyendpoint'
import { actionDeletedbsecuritygroup } from './modules/actionDeletedbsecuritygroup'
import { actionDeletedbsnapshot } from './modules/actionDeletedbsnapshot'
import { actionDeletedbsubnetgroup } from './modules/actionDeletedbsubnetgroup'
import { actionDeleteeventsubscription } from './modules/actionDeleteeventsubscription'
import { actionDeleteglobalcluster } from './modules/actionDeleteglobalcluster'
import { actionDeleteoptiongroup } from './modules/actionDeleteoptiongroup'
import { actionDeregisterdbproxytargets } from './modules/actionDeregisterdbproxytargets'
import { actionDescribeaccountattributes } from './modules/actionDescribeaccountattributes'
import { actionDescribebluegreendeployments } from './modules/actionDescribebluegreendeployments'
import { actionDescribecertificates } from './modules/actionDescribecertificates'
import { actionDescribedbclusterautomatedbackups } from './modules/actionDescribedbclusterautomatedbackups'
import { actionDescribedbclusterbacktracks } from './modules/actionDescribedbclusterbacktracks'
import { actionDescribedbclusterendpoints } from './modules/actionDescribedbclusterendpoints'
import { actionDescribedbclusterparametergroups } from './modules/actionDescribedbclusterparametergroups'
import { actionDescribedbclusterparameters } from './modules/actionDescribedbclusterparameters'
import { actionDescribedbclustersnapshotattributes } from './modules/actionDescribedbclustersnapshotattributes'
import { actionDescribedbclustersnapshots } from './modules/actionDescribedbclustersnapshots'
import { actionDescribedbclusters } from './modules/actionDescribedbclusters'
import { actionDescribedbengineversions } from './modules/actionDescribedbengineversions'
import { actionDescribedbinstanceautomatedbackups } from './modules/actionDescribedbinstanceautomatedbackups'
import { actionDescribedbinstances } from './modules/actionDescribedbinstances'
import { actionDescribedblogfiles } from './modules/actionDescribedblogfiles'
import { actionDescribedbparametergroups } from './modules/actionDescribedbparametergroups'
import { actionDescribedbparameters } from './modules/actionDescribedbparameters'
import { actionDescribedbproxies } from './modules/actionDescribedbproxies'
import { actionDescribedbproxyendpoints } from './modules/actionDescribedbproxyendpoints'
import { actionDescribedbproxytargetgroups } from './modules/actionDescribedbproxytargetgroups'
import { actionDescribedbproxytargets } from './modules/actionDescribedbproxytargets'
import { actionDescribedbsecuritygroups } from './modules/actionDescribedbsecuritygroups'
import { actionDescribedbsnapshotattributes } from './modules/actionDescribedbsnapshotattributes'
import { actionDescribedbsnapshots } from './modules/actionDescribedbsnapshots'
import { actionDescribedbsubnetgroups } from './modules/actionDescribedbsubnetgroups'
import { actionDescribeenginedefaultclusterparameters } from './modules/actionDescribeenginedefaultclusterparameters'
import { actionDescribeenginedefaultparameters } from './modules/actionDescribeenginedefaultparameters'
import { actionDescribeeventcategories } from './modules/actionDescribeeventcategories'
import { actionDescribeeventsubscriptions } from './modules/actionDescribeeventsubscriptions'
import { actionDescribeevents } from './modules/actionDescribeevents'
import { actionDescribeexporttasks } from './modules/actionDescribeexporttasks'
import { actionDescribeglobalclusters } from './modules/actionDescribeglobalclusters'
import { actionDescribeoptiongroupoptions } from './modules/actionDescribeoptiongroupoptions'
import { actionDescribeoptiongroups } from './modules/actionDescribeoptiongroups'
import { actionDescribeorderabledbinstanceoptions } from './modules/actionDescribeorderabledbinstanceoptions'
import { actionDescribependingmaintenanceactions } from './modules/actionDescribependingmaintenanceactions'
import { actionDescribereserveddbinstances } from './modules/actionDescribereserveddbinstances'
import { actionDescribereserveddbinstancesofferings } from './modules/actionDescribereserveddbinstancesofferings'
import { actionDescribesourceregions } from './modules/actionDescribesourceregions'
import { actionDescribevaliddbinstancemodifications } from './modules/actionDescribevaliddbinstancemodifications'
import { actionDownloaddblogfileportion } from './modules/actionDownloaddblogfileportion'
import { actionFailoverdbcluster } from './modules/actionFailoverdbcluster'
import { actionFailoverglobalcluster } from './modules/actionFailoverglobalcluster'
import { actionListtagsforresource } from './modules/actionListtagsforresource'
import { actionModifyactivitystream } from './modules/actionModifyactivitystream'
import { actionModifycertificates } from './modules/actionModifycertificates'
import { actionModifycurrentdbclustercapacity } from './modules/actionModifycurrentdbclustercapacity'
import { actionModifycustomdbengineversion } from './modules/actionModifycustomdbengineversion'
import { actionModifydbcluster } from './modules/actionModifydbcluster'
import { actionModifydbclusterendpoint } from './modules/actionModifydbclusterendpoint'
import { actionModifydbclusterparametergroup } from './modules/actionModifydbclusterparametergroup'
import { actionModifydbclustersnapshotattribute } from './modules/actionModifydbclustersnapshotattribute'
import { actionModifydbinstance } from './modules/actionModifydbinstance'
import { actionModifydbparametergroup } from './modules/actionModifydbparametergroup'
import { actionModifydbproxy } from './modules/actionModifydbproxy'
import { actionModifydbproxyendpoint } from './modules/actionModifydbproxyendpoint'
import { actionModifydbproxytargetgroup } from './modules/actionModifydbproxytargetgroup'
import { actionModifydbsnapshot } from './modules/actionModifydbsnapshot'
import { actionModifydbsnapshotattribute } from './modules/actionModifydbsnapshotattribute'
import { actionModifydbsubnetgroup } from './modules/actionModifydbsubnetgroup'
import { actionModifyeventsubscription } from './modules/actionModifyeventsubscription'
import { actionModifyglobalcluster } from './modules/actionModifyglobalcluster'
import { actionModifyoptiongroup } from './modules/actionModifyoptiongroup'
import { actionPromotereadreplica } from './modules/actionPromotereadreplica'
import { actionPromotereadreplicadbcluster } from './modules/actionPromotereadreplicadbcluster'
import { actionPurchasereserveddbinstancesoffering } from './modules/actionPurchasereserveddbinstancesoffering'
import { actionRebootdbcluster } from './modules/actionRebootdbcluster'
import { actionRebootdbinstance } from './modules/actionRebootdbinstance'
import { actionRegisterdbproxytargets } from './modules/actionRegisterdbproxytargets'
import { actionRemovefromglobalcluster } from './modules/actionRemovefromglobalcluster'
import { actionRemoverolefromdbcluster } from './modules/actionRemoverolefromdbcluster'
import { actionRemoverolefromdbinstance } from './modules/actionRemoverolefromdbinstance'
import { actionRemovesourceidentifierfromsubscription } from './modules/actionRemovesourceidentifierfromsubscription'
import { actionRemovetagsfromresource } from './modules/actionRemovetagsfromresource'
import { actionResetdbclusterparametergroup } from './modules/actionResetdbclusterparametergroup'
import { actionResetdbparametergroup } from './modules/actionResetdbparametergroup'
import { actionRestoredbclusterfroms3 } from './modules/actionRestoredbclusterfroms3'
import { actionRestoredbclusterfromsnapshot } from './modules/actionRestoredbclusterfromsnapshot'
import { actionRestoredbclustertopointintime } from './modules/actionRestoredbclustertopointintime'
import { actionRestoredbinstancefromdbsnapshot } from './modules/actionRestoredbinstancefromdbsnapshot'
import { actionRestoredbinstancefroms3 } from './modules/actionRestoredbinstancefroms3'
import { actionRestoredbinstancetopointintime } from './modules/actionRestoredbinstancetopointintime'
import { actionRevokedbsecuritygroupingress } from './modules/actionRevokedbsecuritygroupingress'
import { actionStartactivitystream } from './modules/actionStartactivitystream'
import { actionStartdbcluster } from './modules/actionStartdbcluster'
import { actionStartdbinstance } from './modules/actionStartdbinstance'
import { actionStartdbinstanceautomatedbackupsreplication } from './modules/actionStartdbinstanceautomatedbackupsreplication'
import { actionStartexporttask } from './modules/actionStartexporttask'
import { actionStopactivitystream } from './modules/actionStopactivitystream'
import { actionStopdbcluster } from './modules/actionStopdbcluster'
import { actionStopdbinstance } from './modules/actionStopdbinstance'
import { actionStopdbinstanceautomatedbackupsreplication } from './modules/actionStopdbinstanceautomatedbackupsreplication'
import { actionSwitchoverbluegreendeployment } from './modules/actionSwitchoverbluegreendeployment'
import { actionSwitchoverreadreplica } from './modules/actionSwitchoverreadreplica'

export const app = new Elysia()
  .use(actionAddroletodbcluster)
  .use(actionAddroletodbinstance)
  .use(actionAddsourceidentifiertosubscription)
  .use(actionAddtagstoresource)
  .use(actionApplypendingmaintenanceaction)
  .use(actionAuthorizedbsecuritygroupingress)
  .use(actionBacktrackdbcluster)
  .use(actionCancelexporttask)
  .use(actionCopydbclusterparametergroup)
  .use(actionCopydbclustersnapshot)
  .use(actionCopydbparametergroup)
  .use(actionCopydbsnapshot)
  .use(actionCopyoptiongroup)
  .use(actionCreatebluegreendeployment)
  .use(actionCreatecustomdbengineversion)
  .use(actionCreatedbcluster)
  .use(actionCreatedbclusterendpoint)
  .use(actionCreatedbclusterparametergroup)
  .use(actionCreatedbclustersnapshot)
  .use(actionCreatedbinstance)
  .use(actionCreatedbinstancereadreplica)
  .use(actionCreatedbparametergroup)
  .use(actionCreatedbproxy)
  .use(actionCreatedbproxyendpoint)
  .use(actionCreatedbsecuritygroup)
  .use(actionCreatedbsnapshot)
  .use(actionCreatedbsubnetgroup)
  .use(actionCreateeventsubscription)
  .use(actionCreateglobalcluster)
  .use(actionCreateoptiongroup)
  .use(actionDeletebluegreendeployment)
  .use(actionDeletecustomdbengineversion)
  .use(actionDeletedbcluster)
  .use(actionDeletedbclusterautomatedbackup)
  .use(actionDeletedbclusterendpoint)
  .use(actionDeletedbclusterparametergroup)
  .use(actionDeletedbclustersnapshot)
  .use(actionDeletedbinstance)
  .use(actionDeletedbinstanceautomatedbackup)
  .use(actionDeletedbparametergroup)
  .use(actionDeletedbproxy)
  .use(actionDeletedbproxyendpoint)
  .use(actionDeletedbsecuritygroup)
  .use(actionDeletedbsnapshot)
  .use(actionDeletedbsubnetgroup)
  .use(actionDeleteeventsubscription)
  .use(actionDeleteglobalcluster)
  .use(actionDeleteoptiongroup)
  .use(actionDeregisterdbproxytargets)
  .use(actionDescribeaccountattributes)
  .use(actionDescribebluegreendeployments)
  .use(actionDescribecertificates)
  .use(actionDescribedbclusterautomatedbackups)
  .use(actionDescribedbclusterbacktracks)
  .use(actionDescribedbclusterendpoints)
  .use(actionDescribedbclusterparametergroups)
  .use(actionDescribedbclusterparameters)
  .use(actionDescribedbclustersnapshotattributes)
  .use(actionDescribedbclustersnapshots)
  .use(actionDescribedbclusters)
  .use(actionDescribedbengineversions)
  .use(actionDescribedbinstanceautomatedbackups)
  .use(actionDescribedbinstances)
  .use(actionDescribedblogfiles)
  .use(actionDescribedbparametergroups)
  .use(actionDescribedbparameters)
  .use(actionDescribedbproxies)
  .use(actionDescribedbproxyendpoints)
  .use(actionDescribedbproxytargetgroups)
  .use(actionDescribedbproxytargets)
  .use(actionDescribedbsecuritygroups)
  .use(actionDescribedbsnapshotattributes)
  .use(actionDescribedbsnapshots)
  .use(actionDescribedbsubnetgroups)
  .use(actionDescribeenginedefaultclusterparameters)
  .use(actionDescribeenginedefaultparameters)
  .use(actionDescribeeventcategories)
  .use(actionDescribeeventsubscriptions)
  .use(actionDescribeevents)
  .use(actionDescribeexporttasks)
  .use(actionDescribeglobalclusters)
  .use(actionDescribeoptiongroupoptions)
  .use(actionDescribeoptiongroups)
  .use(actionDescribeorderabledbinstanceoptions)
  .use(actionDescribependingmaintenanceactions)
  .use(actionDescribereserveddbinstances)
  .use(actionDescribereserveddbinstancesofferings)
  .use(actionDescribesourceregions)
  .use(actionDescribevaliddbinstancemodifications)
  .use(actionDownloaddblogfileportion)
  .use(actionFailoverdbcluster)
  .use(actionFailoverglobalcluster)
  .use(actionListtagsforresource)
  .use(actionModifyactivitystream)
  .use(actionModifycertificates)
  .use(actionModifycurrentdbclustercapacity)
  .use(actionModifycustomdbengineversion)
  .use(actionModifydbcluster)
  .use(actionModifydbclusterendpoint)
  .use(actionModifydbclusterparametergroup)
  .use(actionModifydbclustersnapshotattribute)
  .use(actionModifydbinstance)
  .use(actionModifydbparametergroup)
  .use(actionModifydbproxy)
  .use(actionModifydbproxyendpoint)
  .use(actionModifydbproxytargetgroup)
  .use(actionModifydbsnapshot)
  .use(actionModifydbsnapshotattribute)
  .use(actionModifydbsubnetgroup)
  .use(actionModifyeventsubscription)
  .use(actionModifyglobalcluster)
  .use(actionModifyoptiongroup)
  .use(actionPromotereadreplica)
  .use(actionPromotereadreplicadbcluster)
  .use(actionPurchasereserveddbinstancesoffering)
  .use(actionRebootdbcluster)
  .use(actionRebootdbinstance)
  .use(actionRegisterdbproxytargets)
  .use(actionRemovefromglobalcluster)
  .use(actionRemoverolefromdbcluster)
  .use(actionRemoverolefromdbinstance)
  .use(actionRemovesourceidentifierfromsubscription)
  .use(actionRemovetagsfromresource)
  .use(actionResetdbclusterparametergroup)
  .use(actionResetdbparametergroup)
  .use(actionRestoredbclusterfroms3)
  .use(actionRestoredbclusterfromsnapshot)
  .use(actionRestoredbclustertopointintime)
  .use(actionRestoredbinstancefromdbsnapshot)
  .use(actionRestoredbinstancefroms3)
  .use(actionRestoredbinstancetopointintime)
  .use(actionRevokedbsecuritygroupingress)
  .use(actionStartactivitystream)
  .use(actionStartdbcluster)
  .use(actionStartdbinstance)
  .use(actionStartdbinstanceautomatedbackupsreplication)
  .use(actionStartexporttask)
  .use(actionStopactivitystream)
  .use(actionStopdbcluster)
  .use(actionStopdbinstance)
  .use(actionStopdbinstanceautomatedbackupsreplication)
  .use(actionSwitchoverbluegreendeployment)
  .use(actionSwitchoverreadreplica)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
