import { Hono } from 'hono'
import {
  getSqlV1beta4FlagsHandler,
  getSqlV1beta4ProjectsProjectInstancesHandler,
  postSqlV1beta4ProjectsProjectInstancesHandler,
  getSqlV1beta4ProjectsProjectInstancesInstanceHandler,
  putSqlV1beta4ProjectsProjectInstancesInstanceHandler,
  deleteSqlV1beta4ProjectsProjectInstancesInstanceHandler,
  patchSqlV1beta4ProjectsProjectInstancesInstanceHandler,
  postSqlV1beta4ProjectsProjectInstancesInstanceAddServerCaHandler,
  getSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsHandler,
  postSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsHandler,
  getSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsIdHandler,
  deleteSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsIdHandler,
  postSqlV1beta4ProjectsProjectInstancesInstanceCloneHandler,
  getSqlV1beta4ProjectsProjectInstancesInstanceConnectSettingsHandler,
  postSqlV1beta4ProjectsProjectInstancesInstanceCreateEphemeralHandler,
  getSqlV1beta4ProjectsProjectInstancesInstanceDatabasesHandler,
  postSqlV1beta4ProjectsProjectInstancesInstanceDatabasesHandler,
  getSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseHandler,
  putSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseHandler,
  deleteSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseHandler,
  patchSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseHandler,
  postSqlV1beta4ProjectsProjectInstancesInstanceDemoteMasterHandler,
  postSqlV1beta4ProjectsProjectInstancesInstanceExportHandler,
  postSqlV1beta4ProjectsProjectInstancesInstanceFailoverHandler,
  getSqlV1beta4ProjectsProjectInstancesInstanceGetDiskShrinkConfigHandler,
  postSqlV1beta4ProjectsProjectInstancesInstanceImportHandler,
  getSqlV1beta4ProjectsProjectInstancesInstanceListServerCasHandler,
  postSqlV1beta4ProjectsProjectInstancesInstancePerformDiskShrinkHandler,
  postSqlV1beta4ProjectsProjectInstancesInstancePromoteReplicaHandler,
  postSqlV1beta4ProjectsProjectInstancesInstanceRescheduleMaintenanceHandler,
  postSqlV1beta4ProjectsProjectInstancesInstanceResetReplicaSizeHandler,
  postSqlV1beta4ProjectsProjectInstancesInstanceResetSslConfigHandler,
  postSqlV1beta4ProjectsProjectInstancesInstanceRestartHandler,
  postSqlV1beta4ProjectsProjectInstancesInstanceRestoreBackupHandler,
  postSqlV1beta4ProjectsProjectInstancesInstanceRotateServerCaHandler,
  getSqlV1beta4ProjectsProjectInstancesInstanceSslCertsHandler,
  postSqlV1beta4ProjectsProjectInstancesInstanceSslCertsHandler,
  getSqlV1beta4ProjectsProjectInstancesInstanceSslCertsSha1FingerprintHandler,
  deleteSqlV1beta4ProjectsProjectInstancesInstanceSslCertsSha1FingerprintHandler,
  postSqlV1beta4ProjectsProjectInstancesInstanceStartExternalSyncHandler,
  postSqlV1beta4ProjectsProjectInstancesInstanceStartReplicaHandler,
  postSqlV1beta4ProjectsProjectInstancesInstanceStopReplicaHandler,
  postSqlV1beta4ProjectsProjectInstancesInstanceTruncateLogHandler,
  getSqlV1beta4ProjectsProjectInstancesInstanceUsersHandler,
  putSqlV1beta4ProjectsProjectInstancesInstanceUsersHandler,
  postSqlV1beta4ProjectsProjectInstancesInstanceUsersHandler,
  deleteSqlV1beta4ProjectsProjectInstancesInstanceUsersHandler,
  getSqlV1beta4ProjectsProjectInstancesInstanceUsersNameHandler,
  postSqlV1beta4ProjectsProjectInstancesInstanceVerifyExternalSyncSettingsHandler,
  postSqlV1beta4ProjectsProjectInstancesInstanceGenerateEphemeralCertHandler,
  getSqlV1beta4ProjectsProjectOperationsHandler,
  getSqlV1beta4ProjectsProjectOperationsOperationHandler,
  getSqlV1beta4ProjectsProjectTiersHandler,
} from '../routes'

export const sqlHandler = new Hono()
  .get(
    '/sql/v1beta4/flags',
    getSqlV1beta4FlagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sql/v1beta4/projects/:project/instances',
    getSqlV1beta4ProjectsProjectInstancesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sql/v1beta4/projects/:project/instances',
    postSqlV1beta4ProjectsProjectInstancesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sql/v1beta4/projects/:project/instances/:instance',
    getSqlV1beta4ProjectsProjectInstancesInstanceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sql/v1beta4/projects/:project/instances/:instance',
    putSqlV1beta4ProjectsProjectInstancesInstanceHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sql/v1beta4/projects/:project/instances/:instance',
    deleteSqlV1beta4ProjectsProjectInstancesInstanceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sql/v1beta4/projects/:project/instances/:instance',
    patchSqlV1beta4ProjectsProjectInstancesInstanceHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sql/v1beta4/projects/:project/instances/:instance/addServerCa',
    postSqlV1beta4ProjectsProjectInstancesInstanceAddServerCaHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/sql/v1beta4/projects/:project/instances/:instance/backupRuns',
    getSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/sql/v1beta4/projects/:project/instances/:instance/backupRuns',
    postSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/sql/v1beta4/projects/:project/instances/:instance/backupRuns/:id',
    getSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/sql/v1beta4/projects/:project/instances/:instance/backupRuns/:id',
    deleteSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/sql/v1beta4/projects/:project/instances/:instance/clone',
    postSqlV1beta4ProjectsProjectInstancesInstanceCloneHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/sql/v1beta4/projects/:project/instances/:instance/connectSettings',
    getSqlV1beta4ProjectsProjectInstancesInstanceConnectSettingsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/sql/v1beta4/projects/:project/instances/:instance/createEphemeral',
    postSqlV1beta4ProjectsProjectInstancesInstanceCreateEphemeralHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/sql/v1beta4/projects/:project/instances/:instance/databases',
    getSqlV1beta4ProjectsProjectInstancesInstanceDatabasesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/sql/v1beta4/projects/:project/instances/:instance/databases',
    postSqlV1beta4ProjectsProjectInstancesInstanceDatabasesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/sql/v1beta4/projects/:project/instances/:instance/databases/:database',
    getSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/sql/v1beta4/projects/:project/instances/:instance/databases/:database',
    putSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/sql/v1beta4/projects/:project/instances/:instance/databases/:database',
    deleteSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/sql/v1beta4/projects/:project/instances/:instance/databases/:database',
    patchSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/sql/v1beta4/projects/:project/instances/:instance/demoteMaster',
    postSqlV1beta4ProjectsProjectInstancesInstanceDemoteMasterHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/sql/v1beta4/projects/:project/instances/:instance/export',
    postSqlV1beta4ProjectsProjectInstancesInstanceExportHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/sql/v1beta4/projects/:project/instances/:instance/failover',
    postSqlV1beta4ProjectsProjectInstancesInstanceFailoverHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/sql/v1beta4/projects/:project/instances/:instance/getDiskShrinkConfig',
    getSqlV1beta4ProjectsProjectInstancesInstanceGetDiskShrinkConfigHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/sql/v1beta4/projects/:project/instances/:instance/import',
    postSqlV1beta4ProjectsProjectInstancesInstanceImportHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/sql/v1beta4/projects/:project/instances/:instance/listServerCas',
    getSqlV1beta4ProjectsProjectInstancesInstanceListServerCasHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/sql/v1beta4/projects/:project/instances/:instance/performDiskShrink',
    postSqlV1beta4ProjectsProjectInstancesInstancePerformDiskShrinkHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/sql/v1beta4/projects/:project/instances/:instance/promoteReplica',
    postSqlV1beta4ProjectsProjectInstancesInstancePromoteReplicaHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/sql/v1beta4/projects/:project/instances/:instance/rescheduleMaintenance',
    postSqlV1beta4ProjectsProjectInstancesInstanceRescheduleMaintenanceHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/sql/v1beta4/projects/:project/instances/:instance/resetReplicaSize',
    postSqlV1beta4ProjectsProjectInstancesInstanceResetReplicaSizeHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/sql/v1beta4/projects/:project/instances/:instance/resetSslConfig',
    postSqlV1beta4ProjectsProjectInstancesInstanceResetSslConfigHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/sql/v1beta4/projects/:project/instances/:instance/restart',
    postSqlV1beta4ProjectsProjectInstancesInstanceRestartHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sql/v1beta4/projects/:project/instances/:instance/restoreBackup',
    postSqlV1beta4ProjectsProjectInstancesInstanceRestoreBackupHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/sql/v1beta4/projects/:project/instances/:instance/rotateServerCa',
    postSqlV1beta4ProjectsProjectInstancesInstanceRotateServerCaHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/sql/v1beta4/projects/:project/instances/:instance/sslCerts',
    getSqlV1beta4ProjectsProjectInstancesInstanceSslCertsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sql/v1beta4/projects/:project/instances/:instance/sslCerts',
    postSqlV1beta4ProjectsProjectInstancesInstanceSslCertsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/sql/v1beta4/projects/:project/instances/:instance/sslCerts/:sha1Fingerprint',
    getSqlV1beta4ProjectsProjectInstancesInstanceSslCertsSha1FingerprintHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/sql/v1beta4/projects/:project/instances/:instance/sslCerts/:sha1Fingerprint',
    deleteSqlV1beta4ProjectsProjectInstancesInstanceSslCertsSha1FingerprintHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/sql/v1beta4/projects/:project/instances/:instance/startExternalSync',
    postSqlV1beta4ProjectsProjectInstancesInstanceStartExternalSyncHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/sql/v1beta4/projects/:project/instances/:instance/startReplica',
    postSqlV1beta4ProjectsProjectInstancesInstanceStartReplicaHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/sql/v1beta4/projects/:project/instances/:instance/stopReplica',
    postSqlV1beta4ProjectsProjectInstancesInstanceStopReplicaHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/sql/v1beta4/projects/:project/instances/:instance/truncateLog',
    postSqlV1beta4ProjectsProjectInstancesInstanceTruncateLogHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/sql/v1beta4/projects/:project/instances/:instance/users',
    getSqlV1beta4ProjectsProjectInstancesInstanceUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sql/v1beta4/projects/:project/instances/:instance/users',
    putSqlV1beta4ProjectsProjectInstancesInstanceUsersHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/sql/v1beta4/projects/:project/instances/:instance/users',
    postSqlV1beta4ProjectsProjectInstancesInstanceUsersHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/sql/v1beta4/projects/:project/instances/:instance/users',
    deleteSqlV1beta4ProjectsProjectInstancesInstanceUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sql/v1beta4/projects/:project/instances/:instance/users/:name',
    getSqlV1beta4ProjectsProjectInstancesInstanceUsersNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/sql/v1beta4/projects/:project/instances/:instance/verifyExternalSyncSettings',
    postSqlV1beta4ProjectsProjectInstancesInstanceVerifyExternalSyncSettingsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/sql/v1beta4/projects/:project/instances/:instance:generateEphemeralCert',
    postSqlV1beta4ProjectsProjectInstancesInstanceGenerateEphemeralCertHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/sql/v1beta4/projects/:project/operations',
    getSqlV1beta4ProjectsProjectOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sql/v1beta4/projects/:project/operations/:operation',
    getSqlV1beta4ProjectsProjectOperationsOperationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sql/v1beta4/projects/:project/tiers',
    getSqlV1beta4ProjectsProjectTiersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
