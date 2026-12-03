import { Hono } from 'hono'
import {
  postV1alpha1DatacenterConnectorUpgradeApplianceHandler,
  postV1alpha1GroupAddGroupMigrationHandler,
  postV1alpha1GroupRemoveGroupMigrationHandler,
  postV1alpha1MigratingVmFinalizeMigrationHandler,
  postV1alpha1MigratingVmPauseMigrationHandler,
  postV1alpha1MigratingVmResumeMigrationHandler,
  postV1alpha1MigratingVmStartMigrationHandler,
  getV1alpha1NameHandler,
  deleteV1alpha1NameHandler,
  patchV1alpha1NameHandler,
  getV1alpha1NameLocationsHandler,
  getV1alpha1NameOperationsHandler,
  postV1alpha1NameCancelHandler,
  getV1alpha1ParentCloneJobsHandler,
  postV1alpha1ParentCloneJobsHandler,
  getV1alpha1ParentCutoverJobsHandler,
  postV1alpha1ParentCutoverJobsHandler,
  getV1alpha1ParentDatacenterConnectorsHandler,
  postV1alpha1ParentDatacenterConnectorsHandler,
  getV1alpha1ParentGroupsHandler,
  postV1alpha1ParentGroupsHandler,
  getV1alpha1ParentMigratingVmsHandler,
  postV1alpha1ParentMigratingVmsHandler,
  getV1alpha1ParentReplicationCyclesHandler,
  getV1alpha1ParentSourcesHandler,
  postV1alpha1ParentSourcesHandler,
  getV1alpha1ParentTargetProjectsHandler,
  postV1alpha1ParentTargetProjectsHandler,
  getV1alpha1ParentUtilizationReportsHandler,
  postV1alpha1ParentUtilizationReportsHandler,
  getV1alpha1SourceFetchInventoryHandler,
} from '../routes'

export const v1alpha1Handler = new Hono()
  .post(
    '/v1alpha1/:datacenterConnector:upgradeAppliance',
    postV1alpha1DatacenterConnectorUpgradeApplianceHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:group:addGroupMigration',
    postV1alpha1GroupAddGroupMigrationHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:group:removeGroupMigration',
    postV1alpha1GroupRemoveGroupMigrationHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:migratingVm:finalizeMigration',
    postV1alpha1MigratingVmFinalizeMigrationHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:migratingVm:pauseMigration',
    postV1alpha1MigratingVmPauseMigrationHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:migratingVm:resumeMigration',
    postV1alpha1MigratingVmResumeMigrationHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:migratingVm:startMigration',
    postV1alpha1MigratingVmStartMigrationHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:name',
    getV1alpha1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1alpha1/:name',
    deleteV1alpha1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1alpha1/:name',
    patchV1alpha1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:name/locations',
    getV1alpha1NameLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:name/operations',
    getV1alpha1NameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:name:cancel',
    postV1alpha1NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:parent/cloneJobs',
    getV1alpha1ParentCloneJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:parent/cloneJobs',
    postV1alpha1ParentCloneJobsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:parent/cutoverJobs',
    getV1alpha1ParentCutoverJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:parent/cutoverJobs',
    postV1alpha1ParentCutoverJobsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:parent/datacenterConnectors',
    getV1alpha1ParentDatacenterConnectorsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:parent/datacenterConnectors',
    postV1alpha1ParentDatacenterConnectorsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:parent/groups',
    getV1alpha1ParentGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:parent/groups',
    postV1alpha1ParentGroupsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:parent/migratingVms',
    getV1alpha1ParentMigratingVmsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:parent/migratingVms',
    postV1alpha1ParentMigratingVmsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:parent/replicationCycles',
    getV1alpha1ParentReplicationCyclesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:parent/sources',
    getV1alpha1ParentSourcesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:parent/sources',
    postV1alpha1ParentSourcesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:parent/targetProjects',
    getV1alpha1ParentTargetProjectsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:parent/targetProjects',
    postV1alpha1ParentTargetProjectsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:parent/utilizationReports',
    getV1alpha1ParentUtilizationReportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1alpha1/:parent/utilizationReports',
    postV1alpha1ParentUtilizationReportsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1alpha1/:source:fetchInventory',
    getV1alpha1SourceFetchInventoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
