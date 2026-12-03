import { Hono } from 'hono'
import {
  getV1FlagsHandler,
  getV1ProjectsProjectInstancesHandler,
  postV1ProjectsProjectInstancesHandler,
  getV1ProjectsProjectInstancesInstanceHandler,
  putV1ProjectsProjectInstancesInstanceHandler,
  deleteV1ProjectsProjectInstancesInstanceHandler,
  patchV1ProjectsProjectInstancesInstanceHandler,
  postV1ProjectsProjectInstancesInstanceAddServerCaHandler,
  getV1ProjectsProjectInstancesInstanceBackupRunsHandler,
  postV1ProjectsProjectInstancesInstanceBackupRunsHandler,
  getV1ProjectsProjectInstancesInstanceBackupRunsIdHandler,
  deleteV1ProjectsProjectInstancesInstanceBackupRunsIdHandler,
  postV1ProjectsProjectInstancesInstanceCloneHandler,
  getV1ProjectsProjectInstancesInstanceConnectSettingsHandler,
  postV1ProjectsProjectInstancesInstanceCreateEphemeralHandler,
  getV1ProjectsProjectInstancesInstanceDatabasesHandler,
  postV1ProjectsProjectInstancesInstanceDatabasesHandler,
  getV1ProjectsProjectInstancesInstanceDatabasesDatabaseHandler,
  putV1ProjectsProjectInstancesInstanceDatabasesDatabaseHandler,
  deleteV1ProjectsProjectInstancesInstanceDatabasesDatabaseHandler,
  patchV1ProjectsProjectInstancesInstanceDatabasesDatabaseHandler,
  postV1ProjectsProjectInstancesInstanceDemoteHandler,
  postV1ProjectsProjectInstancesInstanceDemoteMasterHandler,
  postV1ProjectsProjectInstancesInstanceExportHandler,
  postV1ProjectsProjectInstancesInstanceFailoverHandler,
  getV1ProjectsProjectInstancesInstanceGetDiskShrinkConfigHandler,
  getV1ProjectsProjectInstancesInstanceGetLatestRecoveryTimeHandler,
  postV1ProjectsProjectInstancesInstanceImportHandler,
  getV1ProjectsProjectInstancesInstanceListServerCasHandler,
  postV1ProjectsProjectInstancesInstancePerformDiskShrinkHandler,
  postV1ProjectsProjectInstancesInstancePromoteReplicaHandler,
  postV1ProjectsProjectInstancesInstanceReencryptHandler,
  postV1ProjectsProjectInstancesInstanceRescheduleMaintenanceHandler,
  postV1ProjectsProjectInstancesInstanceResetReplicaSizeHandler,
  postV1ProjectsProjectInstancesInstanceResetSslConfigHandler,
  postV1ProjectsProjectInstancesInstanceRestartHandler,
  postV1ProjectsProjectInstancesInstanceRestoreBackupHandler,
  postV1ProjectsProjectInstancesInstanceRotateServerCaHandler,
  getV1ProjectsProjectInstancesInstanceSslCertsHandler,
  postV1ProjectsProjectInstancesInstanceSslCertsHandler,
  getV1ProjectsProjectInstancesInstanceSslCertsSha1FingerprintHandler,
  deleteV1ProjectsProjectInstancesInstanceSslCertsSha1FingerprintHandler,
  postV1ProjectsProjectInstancesInstanceStartExternalSyncHandler,
  postV1ProjectsProjectInstancesInstanceStartReplicaHandler,
  postV1ProjectsProjectInstancesInstanceStopReplicaHandler,
  postV1ProjectsProjectInstancesInstanceSwitchoverHandler,
  postV1ProjectsProjectInstancesInstanceTruncateLogHandler,
  getV1ProjectsProjectInstancesInstanceUsersHandler,
  putV1ProjectsProjectInstancesInstanceUsersHandler,
  postV1ProjectsProjectInstancesInstanceUsersHandler,
  deleteV1ProjectsProjectInstancesInstanceUsersHandler,
  getV1ProjectsProjectInstancesInstanceUsersNameHandler,
  postV1ProjectsProjectInstancesInstanceVerifyExternalSyncSettingsHandler,
  postV1ProjectsProjectInstancesInstanceGenerateEphemeralCertHandler,
  getV1ProjectsProjectOperationsHandler,
  getV1ProjectsProjectOperationsOperationHandler,
  postV1ProjectsProjectOperationsOperationCancelHandler,
  getV1ProjectsProjectTiersHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/flags',
    getV1FlagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project/instances',
    getV1ProjectsProjectInstancesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:project/instances',
    postV1ProjectsProjectInstancesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project/instances/:instance',
    getV1ProjectsProjectInstancesInstanceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/projects/:project/instances/:instance',
    putV1ProjectsProjectInstancesInstanceHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:project/instances/:instance',
    deleteV1ProjectsProjectInstancesInstanceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/projects/:project/instances/:instance',
    patchV1ProjectsProjectInstancesInstanceHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:project/instances/:instance/addServerCa',
    postV1ProjectsProjectInstancesInstanceAddServerCaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project/instances/:instance/backupRuns',
    getV1ProjectsProjectInstancesInstanceBackupRunsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:project/instances/:instance/backupRuns',
    postV1ProjectsProjectInstancesInstanceBackupRunsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/projects/:project/instances/:instance/backupRuns/:id',
    getV1ProjectsProjectInstancesInstanceBackupRunsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:project/instances/:instance/backupRuns/:id',
    deleteV1ProjectsProjectInstancesInstanceBackupRunsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:project/instances/:instance/clone',
    postV1ProjectsProjectInstancesInstanceCloneHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project/instances/:instance/connectSettings',
    getV1ProjectsProjectInstancesInstanceConnectSettingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:project/instances/:instance/createEphemeral',
    postV1ProjectsProjectInstancesInstanceCreateEphemeralHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/projects/:project/instances/:instance/databases',
    getV1ProjectsProjectInstancesInstanceDatabasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:project/instances/:instance/databases',
    postV1ProjectsProjectInstancesInstanceDatabasesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project/instances/:instance/databases/:database',
    getV1ProjectsProjectInstancesInstanceDatabasesDatabaseHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/projects/:project/instances/:instance/databases/:database',
    putV1ProjectsProjectInstancesInstanceDatabasesDatabaseHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/projects/:project/instances/:instance/databases/:database',
    deleteV1ProjectsProjectInstancesInstanceDatabasesDatabaseHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/projects/:project/instances/:instance/databases/:database',
    patchV1ProjectsProjectInstancesInstanceDatabasesDatabaseHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/projects/:project/instances/:instance/demote',
    postV1ProjectsProjectInstancesInstanceDemoteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:project/instances/:instance/demoteMaster',
    postV1ProjectsProjectInstancesInstanceDemoteMasterHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/projects/:project/instances/:instance/export',
    postV1ProjectsProjectInstancesInstanceExportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:project/instances/:instance/failover',
    postV1ProjectsProjectInstancesInstanceFailoverHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project/instances/:instance/getDiskShrinkConfig',
    getV1ProjectsProjectInstancesInstanceGetDiskShrinkConfigHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/projects/:project/instances/:instance/getLatestRecoveryTime',
    getV1ProjectsProjectInstancesInstanceGetLatestRecoveryTimeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/projects/:project/instances/:instance/import',
    postV1ProjectsProjectInstancesInstanceImportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project/instances/:instance/listServerCas',
    getV1ProjectsProjectInstancesInstanceListServerCasHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:project/instances/:instance/performDiskShrink',
    postV1ProjectsProjectInstancesInstancePerformDiskShrinkHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/projects/:project/instances/:instance/promoteReplica',
    postV1ProjectsProjectInstancesInstancePromoteReplicaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:project/instances/:instance/reencrypt',
    postV1ProjectsProjectInstancesInstanceReencryptHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:project/instances/:instance/rescheduleMaintenance',
    postV1ProjectsProjectInstancesInstanceRescheduleMaintenanceHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/projects/:project/instances/:instance/resetReplicaSize',
    postV1ProjectsProjectInstancesInstanceResetReplicaSizeHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/projects/:project/instances/:instance/resetSslConfig',
    postV1ProjectsProjectInstancesInstanceResetSslConfigHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:project/instances/:instance/restart',
    postV1ProjectsProjectInstancesInstanceRestartHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:project/instances/:instance/restoreBackup',
    postV1ProjectsProjectInstancesInstanceRestoreBackupHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/projects/:project/instances/:instance/rotateServerCa',
    postV1ProjectsProjectInstancesInstanceRotateServerCaHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/projects/:project/instances/:instance/sslCerts',
    getV1ProjectsProjectInstancesInstanceSslCertsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:project/instances/:instance/sslCerts',
    postV1ProjectsProjectInstancesInstanceSslCertsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project/instances/:instance/sslCerts/:sha1Fingerprint',
    getV1ProjectsProjectInstancesInstanceSslCertsSha1FingerprintHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/projects/:project/instances/:instance/sslCerts/:sha1Fingerprint',
    deleteV1ProjectsProjectInstancesInstanceSslCertsSha1FingerprintHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/projects/:project/instances/:instance/startExternalSync',
    postV1ProjectsProjectInstancesInstanceStartExternalSyncHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/projects/:project/instances/:instance/startReplica',
    postV1ProjectsProjectInstancesInstanceStartReplicaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:project/instances/:instance/stopReplica',
    postV1ProjectsProjectInstancesInstanceStopReplicaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:project/instances/:instance/switchover',
    postV1ProjectsProjectInstancesInstanceSwitchoverHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:project/instances/:instance/truncateLog',
    postV1ProjectsProjectInstancesInstanceTruncateLogHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/projects/:project/instances/:instance/users',
    getV1ProjectsProjectInstancesInstanceUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/projects/:project/instances/:instance/users',
    putV1ProjectsProjectInstancesInstanceUsersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:project/instances/:instance/users',
    postV1ProjectsProjectInstancesInstanceUsersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/projects/:project/instances/:instance/users',
    deleteV1ProjectsProjectInstancesInstanceUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project/instances/:instance/users/:name',
    getV1ProjectsProjectInstancesInstanceUsersNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:project/instances/:instance/verifyExternalSyncSettings',
    postV1ProjectsProjectInstancesInstanceVerifyExternalSyncSettingsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/projects/:project/instances/:instance:generateEphemeralCert',
    postV1ProjectsProjectInstancesInstanceGenerateEphemeralCertHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/projects/:project/operations',
    getV1ProjectsProjectOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project/operations/:operation',
    getV1ProjectsProjectOperationsOperationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:project/operations/:operation/cancel',
    postV1ProjectsProjectOperationsOperationCancelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project/tiers',
    getV1ProjectsProjectTiersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
