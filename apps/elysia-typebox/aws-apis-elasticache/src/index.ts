import { Elysia } from 'elysia'
import { actionAddtagstoresource } from './modules/actionAddtagstoresource'
import { actionAuthorizecachesecuritygroupingress } from './modules/actionAuthorizecachesecuritygroupingress'
import { actionBatchapplyupdateaction } from './modules/actionBatchapplyupdateaction'
import { actionBatchstopupdateaction } from './modules/actionBatchstopupdateaction'
import { actionCompletemigration } from './modules/actionCompletemigration'
import { actionCopysnapshot } from './modules/actionCopysnapshot'
import { actionCreatecachecluster } from './modules/actionCreatecachecluster'
import { actionCreatecacheparametergroup } from './modules/actionCreatecacheparametergroup'
import { actionCreatecachesecuritygroup } from './modules/actionCreatecachesecuritygroup'
import { actionCreatecachesubnetgroup } from './modules/actionCreatecachesubnetgroup'
import { actionCreateglobalreplicationgroup } from './modules/actionCreateglobalreplicationgroup'
import { actionCreatereplicationgroup } from './modules/actionCreatereplicationgroup'
import { actionCreatesnapshot } from './modules/actionCreatesnapshot'
import { actionCreateuser } from './modules/actionCreateuser'
import { actionCreateusergroup } from './modules/actionCreateusergroup'
import { actionDecreasenodegroupsinglobalreplicationgroup } from './modules/actionDecreasenodegroupsinglobalreplicationgroup'
import { actionDecreasereplicacount } from './modules/actionDecreasereplicacount'
import { actionDeletecachecluster } from './modules/actionDeletecachecluster'
import { actionDeletecacheparametergroup } from './modules/actionDeletecacheparametergroup'
import { actionDeletecachesecuritygroup } from './modules/actionDeletecachesecuritygroup'
import { actionDeletecachesubnetgroup } from './modules/actionDeletecachesubnetgroup'
import { actionDeleteglobalreplicationgroup } from './modules/actionDeleteglobalreplicationgroup'
import { actionDeletereplicationgroup } from './modules/actionDeletereplicationgroup'
import { actionDeletesnapshot } from './modules/actionDeletesnapshot'
import { actionDeleteuser } from './modules/actionDeleteuser'
import { actionDeleteusergroup } from './modules/actionDeleteusergroup'
import { actionDescribecacheclusters } from './modules/actionDescribecacheclusters'
import { actionDescribecacheengineversions } from './modules/actionDescribecacheengineversions'
import { actionDescribecacheparametergroups } from './modules/actionDescribecacheparametergroups'
import { actionDescribecacheparameters } from './modules/actionDescribecacheparameters'
import { actionDescribecachesecuritygroups } from './modules/actionDescribecachesecuritygroups'
import { actionDescribecachesubnetgroups } from './modules/actionDescribecachesubnetgroups'
import { actionDescribeenginedefaultparameters } from './modules/actionDescribeenginedefaultparameters'
import { actionDescribeevents } from './modules/actionDescribeevents'
import { actionDescribeglobalreplicationgroups } from './modules/actionDescribeglobalreplicationgroups'
import { actionDescribereplicationgroups } from './modules/actionDescribereplicationgroups'
import { actionDescribereservedcachenodes } from './modules/actionDescribereservedcachenodes'
import { actionDescribereservedcachenodesofferings } from './modules/actionDescribereservedcachenodesofferings'
import { actionDescribeserviceupdates } from './modules/actionDescribeserviceupdates'
import { actionDescribesnapshots } from './modules/actionDescribesnapshots'
import { actionDescribeupdateactions } from './modules/actionDescribeupdateactions'
import { actionDescribeusergroups } from './modules/actionDescribeusergroups'
import { actionDescribeusers } from './modules/actionDescribeusers'
import { actionDisassociateglobalreplicationgroup } from './modules/actionDisassociateglobalreplicationgroup'
import { actionFailoverglobalreplicationgroup } from './modules/actionFailoverglobalreplicationgroup'
import { actionIncreasenodegroupsinglobalreplicationgroup } from './modules/actionIncreasenodegroupsinglobalreplicationgroup'
import { actionIncreasereplicacount } from './modules/actionIncreasereplicacount'
import { actionListallowednodetypemodifications } from './modules/actionListallowednodetypemodifications'
import { actionListtagsforresource } from './modules/actionListtagsforresource'
import { actionModifycachecluster } from './modules/actionModifycachecluster'
import { actionModifycacheparametergroup } from './modules/actionModifycacheparametergroup'
import { actionModifycachesubnetgroup } from './modules/actionModifycachesubnetgroup'
import { actionModifyglobalreplicationgroup } from './modules/actionModifyglobalreplicationgroup'
import { actionModifyreplicationgroup } from './modules/actionModifyreplicationgroup'
import { actionModifyreplicationgroupshardconfiguration } from './modules/actionModifyreplicationgroupshardconfiguration'
import { actionModifyuser } from './modules/actionModifyuser'
import { actionModifyusergroup } from './modules/actionModifyusergroup'
import { actionPurchasereservedcachenodesoffering } from './modules/actionPurchasereservedcachenodesoffering'
import { actionRebalanceslotsinglobalreplicationgroup } from './modules/actionRebalanceslotsinglobalreplicationgroup'
import { actionRebootcachecluster } from './modules/actionRebootcachecluster'
import { actionRemovetagsfromresource } from './modules/actionRemovetagsfromresource'
import { actionResetcacheparametergroup } from './modules/actionResetcacheparametergroup'
import { actionRevokecachesecuritygroupingress } from './modules/actionRevokecachesecuritygroupingress'
import { actionStartmigration } from './modules/actionStartmigration'
import { actionTestfailover } from './modules/actionTestfailover'

export const app = new Elysia()
  .use(actionAddtagstoresource)
  .use(actionAuthorizecachesecuritygroupingress)
  .use(actionBatchapplyupdateaction)
  .use(actionBatchstopupdateaction)
  .use(actionCompletemigration)
  .use(actionCopysnapshot)
  .use(actionCreatecachecluster)
  .use(actionCreatecacheparametergroup)
  .use(actionCreatecachesecuritygroup)
  .use(actionCreatecachesubnetgroup)
  .use(actionCreateglobalreplicationgroup)
  .use(actionCreatereplicationgroup)
  .use(actionCreatesnapshot)
  .use(actionCreateuser)
  .use(actionCreateusergroup)
  .use(actionDecreasenodegroupsinglobalreplicationgroup)
  .use(actionDecreasereplicacount)
  .use(actionDeletecachecluster)
  .use(actionDeletecacheparametergroup)
  .use(actionDeletecachesecuritygroup)
  .use(actionDeletecachesubnetgroup)
  .use(actionDeleteglobalreplicationgroup)
  .use(actionDeletereplicationgroup)
  .use(actionDeletesnapshot)
  .use(actionDeleteuser)
  .use(actionDeleteusergroup)
  .use(actionDescribecacheclusters)
  .use(actionDescribecacheengineversions)
  .use(actionDescribecacheparametergroups)
  .use(actionDescribecacheparameters)
  .use(actionDescribecachesecuritygroups)
  .use(actionDescribecachesubnetgroups)
  .use(actionDescribeenginedefaultparameters)
  .use(actionDescribeevents)
  .use(actionDescribeglobalreplicationgroups)
  .use(actionDescribereplicationgroups)
  .use(actionDescribereservedcachenodes)
  .use(actionDescribereservedcachenodesofferings)
  .use(actionDescribeserviceupdates)
  .use(actionDescribesnapshots)
  .use(actionDescribeupdateactions)
  .use(actionDescribeusergroups)
  .use(actionDescribeusers)
  .use(actionDisassociateglobalreplicationgroup)
  .use(actionFailoverglobalreplicationgroup)
  .use(actionIncreasenodegroupsinglobalreplicationgroup)
  .use(actionIncreasereplicacount)
  .use(actionListallowednodetypemodifications)
  .use(actionListtagsforresource)
  .use(actionModifycachecluster)
  .use(actionModifycacheparametergroup)
  .use(actionModifycachesubnetgroup)
  .use(actionModifyglobalreplicationgroup)
  .use(actionModifyreplicationgroup)
  .use(actionModifyreplicationgroupshardconfiguration)
  .use(actionModifyuser)
  .use(actionModifyusergroup)
  .use(actionPurchasereservedcachenodesoffering)
  .use(actionRebalanceslotsinglobalreplicationgroup)
  .use(actionRebootcachecluster)
  .use(actionRemovetagsfromresource)
  .use(actionResetcacheparametergroup)
  .use(actionRevokecachesecuritygroupingress)
  .use(actionStartmigration)
  .use(actionTestfailover)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
