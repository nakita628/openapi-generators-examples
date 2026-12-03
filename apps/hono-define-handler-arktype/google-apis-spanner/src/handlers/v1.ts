import { Hono } from 'hono'
import {
  deleteV1DatabaseHandler,
  getV1DatabaseDdlHandler,
  patchV1DatabaseDdlHandler,
  getV1DatabaseSessionsHandler,
  postV1DatabaseSessionsHandler,
  postV1DatabaseSessionsBatchCreateHandler,
  getV1NameHandler,
  deleteV1NameHandler,
  patchV1NameHandler,
  getV1NameScansHandler,
  postV1NameCancelHandler,
  getV1ParentHandler,
  getV1ParentBackupOperationsHandler,
  getV1ParentBackupsHandler,
  postV1ParentBackupsHandler,
  postV1ParentBackupsCopyHandler,
  getV1ParentDatabaseOperationsHandler,
  getV1ParentDatabaseRolesHandler,
  getV1ParentDatabasesHandler,
  postV1ParentDatabasesHandler,
  postV1ParentDatabasesRestoreHandler,
  getV1ParentInstanceConfigOperationsHandler,
  getV1ParentInstanceConfigsHandler,
  postV1ParentInstanceConfigsHandler,
  getV1ParentInstancesHandler,
  postV1ParentInstancesHandler,
  postV1ResourceGetIamPolicyHandler,
  postV1ResourceSetIamPolicyHandler,
  postV1ResourceTestIamPermissionsHandler,
  postV1SessionBeginTransactionHandler,
  postV1SessionCommitHandler,
  postV1SessionExecuteBatchDmlHandler,
  postV1SessionExecuteSqlHandler,
  postV1SessionExecuteStreamingSqlHandler,
  postV1SessionPartitionQueryHandler,
  postV1SessionPartitionReadHandler,
  postV1SessionReadHandler,
  postV1SessionRollbackHandler,
  postV1SessionStreamingReadHandler,
} from '../routes'

export const v1Handler = new Hono()
  .delete(
    '/v1/:database',
    deleteV1DatabaseHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:database/ddl',
    getV1DatabaseDdlHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/:database/ddl',
    patchV1DatabaseDdlHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:database/sessions',
    getV1DatabaseSessionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:database/sessions',
    postV1DatabaseSessionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:database/sessions:batchCreate',
    postV1DatabaseSessionsBatchCreateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:name',
    deleteV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/:name',
    patchV1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name/scans',
    getV1NameScansHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:cancel',
    postV1NameCancelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent',
    getV1ParentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/backupOperations',
    getV1ParentBackupOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/backups',
    getV1ParentBackupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/backups',
    postV1ParentBackupsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/backups:copy',
    postV1ParentBackupsCopyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/databaseOperations',
    getV1ParentDatabaseOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/databaseRoles',
    getV1ParentDatabaseRolesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/databases',
    getV1ParentDatabasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/databases',
    postV1ParentDatabasesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/databases:restore',
    postV1ParentDatabasesRestoreHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/instanceConfigOperations',
    getV1ParentInstanceConfigOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/instanceConfigs',
    getV1ParentInstanceConfigsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/instanceConfigs',
    postV1ParentInstanceConfigsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/instances',
    getV1ParentInstancesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/instances',
    postV1ParentInstancesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:resource:getIamPolicy',
    postV1ResourceGetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:resource:setIamPolicy',
    postV1ResourceSetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:resource:testIamPermissions',
    postV1ResourceTestIamPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:session:beginTransaction',
    postV1SessionBeginTransactionHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:session:commit',
    postV1SessionCommitHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:session:executeBatchDml',
    postV1SessionExecuteBatchDmlHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:session:executeSql',
    postV1SessionExecuteSqlHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:session:executeStreamingSql',
    postV1SessionExecuteStreamingSqlHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:session:partitionQuery',
    postV1SessionPartitionQueryHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:session:partitionRead',
    postV1SessionPartitionReadHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:session:read',
    postV1SessionReadHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:session:rollback',
    postV1SessionRollbackHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:session:streamingRead',
    postV1SessionStreamingReadHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
