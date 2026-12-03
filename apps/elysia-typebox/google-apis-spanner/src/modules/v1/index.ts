import { Elysia } from 'elysia'
import {
  BackupSchema,
  BackupInfoSchema,
  BatchCreateSessionsRequestSchema,
  BatchCreateSessionsResponseSchema,
  ContextValueSchema,
  CopyBackupEncryptionConfigSchema,
  CopyBackupRequestSchema,
  CreateDatabaseRequestSchema,
  CreateInstanceConfigRequestSchema,
  CreateInstanceRequestSchema,
  CreateSessionRequestSchema,
  DatabaseSchema,
  DatabaseRoleSchema,
  DerivedMetricSchema,
  DiagnosticMessageSchema,
  EmptySchema,
  EncryptionConfigSchema,
  EncryptionInfoSchema,
  FreeInstanceMetadataSchema,
  GetDatabaseDdlResponseSchema,
  IndexedHotKeySchema,
  IndexedKeyRangeInfosSchema,
  InstanceSchema,
  InstanceConfigSchema,
  KeyRangeInfoSchema,
  KeyRangeInfosSchema,
  ListBackupOperationsResponseSchema,
  ListBackupsResponseSchema,
  ListDatabaseOperationsResponseSchema,
  ListDatabaseRolesResponseSchema,
  ListDatabasesResponseSchema,
  ListInstanceConfigOperationsResponseSchema,
  ListInstanceConfigsResponseSchema,
  ListInstancesResponseSchema,
  ListOperationsResponseSchema,
  ListScansResponseSchema,
  ListSessionsResponseSchema,
  LocalizedStringSchema,
  MetricSchema,
  MetricMatrixSchema,
  MetricMatrixRowSchema,
  OperationSchema,
  PrefixNodeSchema,
  ReplicaInfoSchema,
  RestoreDatabaseEncryptionConfigSchema,
  RestoreDatabaseRequestSchema,
  RestoreInfoSchema,
  ScanSchema,
  ScanDataSchema,
  SessionSchema,
  StatusSchema,
  UpdateDatabaseDdlRequestSchema,
  VisualizationDataSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Backup: BackupSchema,
    BackupInfo: BackupInfoSchema,
    BatchCreateSessionsRequest: BatchCreateSessionsRequestSchema,
    BatchCreateSessionsResponse: BatchCreateSessionsResponseSchema,
    ContextValue: ContextValueSchema,
    CopyBackupEncryptionConfig: CopyBackupEncryptionConfigSchema,
    CopyBackupRequest: CopyBackupRequestSchema,
    CreateDatabaseRequest: CreateDatabaseRequestSchema,
    CreateInstanceConfigRequest: CreateInstanceConfigRequestSchema,
    CreateInstanceRequest: CreateInstanceRequestSchema,
    CreateSessionRequest: CreateSessionRequestSchema,
    Database: DatabaseSchema,
    DatabaseRole: DatabaseRoleSchema,
    DerivedMetric: DerivedMetricSchema,
    DiagnosticMessage: DiagnosticMessageSchema,
    Empty: EmptySchema,
    EncryptionConfig: EncryptionConfigSchema,
    EncryptionInfo: EncryptionInfoSchema,
    FreeInstanceMetadata: FreeInstanceMetadataSchema,
    GetDatabaseDdlResponse: GetDatabaseDdlResponseSchema,
    IndexedHotKey: IndexedHotKeySchema,
    IndexedKeyRangeInfos: IndexedKeyRangeInfosSchema,
    Instance: InstanceSchema,
    InstanceConfig: InstanceConfigSchema,
    KeyRangeInfo: KeyRangeInfoSchema,
    KeyRangeInfos: KeyRangeInfosSchema,
    ListBackupOperationsResponse: ListBackupOperationsResponseSchema,
    ListBackupsResponse: ListBackupsResponseSchema,
    ListDatabaseOperationsResponse: ListDatabaseOperationsResponseSchema,
    ListDatabaseRolesResponse: ListDatabaseRolesResponseSchema,
    ListDatabasesResponse: ListDatabasesResponseSchema,
    ListInstanceConfigOperationsResponse: ListInstanceConfigOperationsResponseSchema,
    ListInstanceConfigsResponse: ListInstanceConfigsResponseSchema,
    ListInstancesResponse: ListInstancesResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    ListScansResponse: ListScansResponseSchema,
    ListSessionsResponse: ListSessionsResponseSchema,
    LocalizedString: LocalizedStringSchema,
    Metric: MetricSchema,
    MetricMatrix: MetricMatrixSchema,
    MetricMatrixRow: MetricMatrixRowSchema,
    Operation: OperationSchema,
    PrefixNode: PrefixNodeSchema,
    ReplicaInfo: ReplicaInfoSchema,
    RestoreDatabaseEncryptionConfig: RestoreDatabaseEncryptionConfigSchema,
    RestoreDatabaseRequest: RestoreDatabaseRequestSchema,
    RestoreInfo: RestoreInfoSchema,
    Scan: ScanSchema,
    ScanData: ScanDataSchema,
    Session: SessionSchema,
    Status: StatusSchema,
    UpdateDatabaseDdlRequest: UpdateDatabaseDdlRequestSchema,
    VisualizationData: VisualizationDataSchema,
  })
  .delete('/v1/:database', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.spannerProjectsInstancesDatabasesDropDatabaseParams,
    query: V1Model.spannerProjectsInstancesDatabasesDropDatabaseQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        'Drops (aka deletes) a Cloud Spanner database. Completed backups for the database will be retained according to their `expire_time`. Note: Cloud Spanner might continue to accept requests for a few seconds after the database has been deleted.',
      operationId: 'spanner.projects.instances.databases.dropDatabase',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spanner.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/spanner.admin'],
        },
      ],
    },
  })
  .get('/v1/:database/ddl', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.spannerProjectsInstancesDatabasesGetDdlParams,
    query: V1Model.spannerProjectsInstancesDatabasesGetDdlQuery,
    response: { 200: 'GetDatabaseDdlResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Returns the schema of a Cloud Spanner database as a list of formatted DDL statements. This method does not show pending schema updates, those may be queried using the Operations API.',
      operationId: 'spanner.projects.instances.databases.getDdl',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spanner.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/spanner.admin'],
        },
      ],
    },
  })
  .patch('/v1/:database/ddl', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.spannerProjectsInstancesDatabasesUpdateDdlParams,
    query: V1Model.spannerProjectsInstancesDatabasesUpdateDdlQuery,
    body: 'UpdateDatabaseDdlRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Updates the schema of a Cloud Spanner database by creating/altering/dropping tables, columns, indexes, etc. The returned long-running operation will have a name of the format `/operations/` and can be used to track execution of the schema change(s). The metadata field type is UpdateDatabaseDdlMetadata. The operation has no response.',
      operationId: 'spanner.projects.instances.databases.updateDdl',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spanner.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/spanner.admin'],
        },
      ],
    },
  })
  .get('/v1/:database/sessions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.spannerProjectsInstancesDatabasesSessionsListParams,
    query: V1Model.spannerProjectsInstancesDatabasesSessionsListQuery,
    response: { 200: 'ListSessionsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists all sessions in a given database.',
      operationId: 'spanner.projects.instances.databases.sessions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spanner.data'],
          Oauth2c: ['https://www.googleapis.com/auth/spanner.data'],
        },
      ],
    },
  })
  .post('/v1/:database/sessions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.spannerProjectsInstancesDatabasesSessionsCreateParams,
    query: V1Model.spannerProjectsInstancesDatabasesSessionsCreateQuery,
    body: 'CreateSessionRequest',
    response: { 200: 'Session' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a new session. A session can be used to perform transactions that read and/or modify data in a Cloud Spanner database. Sessions are meant to be reused for many consecutive transactions. Sessions can only execute one transaction at a time. To execute multiple concurrent read-write/write-only transactions, create multiple sessions. Note that standalone reads and queries use a transaction internally, and count toward the one transaction limit. Active sessions use additional server resources, so it is a good idea to delete idle and unneeded sessions. Aside from explicit deletes, Cloud Spanner may delete sessions for which no operations are sent for more than an hour. If a session is deleted, requests to it return `NOT_FOUND`. Idle sessions can be kept alive by sending a trivial SQL query periodically, e.g., `"SELECT 1"`.',
      operationId: 'spanner.projects.instances.databases.sessions.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spanner.data'],
          Oauth2c: ['https://www.googleapis.com/auth/spanner.data'],
        },
      ],
    },
  })
  .post('/v1/:database/sessions:batchCreate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.spannerProjectsInstancesDatabasesSessionsBatchCreateParams,
    query: V1Model.spannerProjectsInstancesDatabasesSessionsBatchCreateQuery,
    body: 'BatchCreateSessionsRequest',
    response: { 200: 'BatchCreateSessionsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Creates multiple new sessions. This API can be used to initialize a session cache on the clients. See https://goo.gl/TgSFN2 for best practices on session cache management.',
      operationId: 'spanner.projects.instances.databases.sessions.batchCreate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spanner.data'],
          Oauth2c: ['https://www.googleapis.com/auth/spanner.data'],
        },
      ],
    },
  })
  .get('/v1/:database', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.spannerProjectsInstancesOperationsListParams,
    query: V1Model.spannerProjectsInstancesOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'spanner.projects.instances.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spanner.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/spanner.admin'],
        },
      ],
    },
  })
  .delete('/v1/:database', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.spannerProjectsInstancesOperationsDeleteParams,
    query: V1Model.spannerProjectsInstancesOperationsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
      operationId: 'spanner.projects.instances.operations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spanner.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/spanner.admin'],
        },
      ],
    },
  })
  .patch('/v1/:database', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.spannerProjectsInstancesDatabasesPatchParams,
    query: V1Model.spannerProjectsInstancesDatabasesPatchQuery,
    body: 'Database',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        "Updates a Cloud Spanner database. The returned long-running operation can be used to track the progress of updating the database. If the named database does not exist, returns `NOT_FOUND`. While the operation is pending: * The database's reconciling field is set to true. * Cancelling the operation is best-effort. If the cancellation succeeds, the operation metadata's cancel_time is set, the updates are reverted, and the operation terminates with a `CANCELLED` status. * New UpdateDatabase requests will return a `FAILED_PRECONDITION` error until the pending operation is done (returns successfully or with error). * Reading the database via the API continues to give the pre-request values. Upon completion of the returned operation: * The new values are in effect and readable via the API. * The database's reconciling field becomes false. The returned long-running operation will have a name of the format `projects//instances//databases//operations/` and can be used to track the database modification. The metadata field type is UpdateDatabaseMetadata. The response field type is Database, if successful.",
      operationId: 'spanner.projects.instances.databases.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spanner.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/spanner.admin'],
        },
      ],
    },
  })
  .get('/v1/:database/scans', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.spannerProjectsInstancesDatabasesGetScansParams,
    query: V1Model.spannerProjectsInstancesDatabasesGetScansQuery,
    response: { 200: 'Scan' },
    detail: {
      tags: ['projects'],
      description: 'Request a specific scan with Database-specific data for Cloud Key Visualizer.',
      operationId: 'spanner.projects.instances.databases.getScans',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spanner.data'],
          Oauth2c: ['https://www.googleapis.com/auth/spanner.data'],
        },
      ],
    },
  })
  .get('/v1/:database', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.spannerScansListParams,
    query: V1Model.spannerScansListQuery,
    response: { 200: 'ListScansResponse' },
    detail: {
      tags: ['scans'],
      description: 'Return available scans given a Database-specific resource name.',
      operationId: 'spanner.scans.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spanner.data'],
          Oauth2c: ['https://www.googleapis.com/auth/spanner.data'],
        },
      ],
    },
  })
  .get('/v1/:database/backupOperations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.spannerProjectsInstancesBackupOperationsListParams,
    query: V1Model.spannerProjectsInstancesBackupOperationsListQuery,
    response: { 200: 'ListBackupOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists the backup long-running operations in the given instance. A backup operation has a name of the form `projects//instances//backups//operations/`. The long-running operation metadata field type `metadata.type_url` describes the type of the metadata. Operations returned include those that have completed/failed/canceled within the last 7 days, and pending operations. Operations returned are ordered by `operation.metadata.value.progress.start_time` in descending order starting from the most recently started operation.',
      operationId: 'spanner.projects.instances.backupOperations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spanner.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/spanner.admin'],
        },
      ],
    },
  })
  .get('/v1/:database/backups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.spannerProjectsInstancesBackupsListParams,
    query: V1Model.spannerProjectsInstancesBackupsListQuery,
    response: { 200: 'ListBackupsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists completed and pending backups. Backups returned are ordered by `create_time` in descending order, starting from the most recent `create_time`.',
      operationId: 'spanner.projects.instances.backups.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spanner.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/spanner.admin'],
        },
      ],
    },
  })
  .post('/v1/:database/backups', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.spannerProjectsInstancesBackupsCreateParams,
    query: V1Model.spannerProjectsInstancesBackupsCreateQuery,
    body: 'Backup',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Starts creating a new Cloud Spanner Backup. The returned backup long-running operation will have a name of the format `projects//instances//backups//operations/` and can be used to track creation of the backup. The metadata field type is CreateBackupMetadata. The response field type is Backup, if successful. Cancelling the returned operation will stop the creation and delete the backup. There can be only one pending backup creation per database. Backup creation of different databases can run concurrently.',
      operationId: 'spanner.projects.instances.backups.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spanner.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/spanner.admin'],
        },
      ],
    },
  })
  .post('/v1/:database/backups:copy', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.spannerProjectsInstancesBackupsCopyParams,
    query: V1Model.spannerProjectsInstancesBackupsCopyQuery,
    body: 'CopyBackupRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Starts copying a Cloud Spanner Backup. The returned backup long-running operation will have a name of the format `projects//instances//backups//operations/` and can be used to track copying of the backup. The operation is associated with the destination backup. The metadata field type is CopyBackupMetadata. The response field type is Backup, if successful. Cancelling the returned operation will stop the copying and delete the destination backup. Concurrent CopyBackup requests can run on the same source backup.',
      operationId: 'spanner.projects.instances.backups.copy',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spanner.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/spanner.admin'],
        },
      ],
    },
  })
  .get('/v1/:database/databaseOperations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.spannerProjectsInstancesDatabaseOperationsListParams,
    query: V1Model.spannerProjectsInstancesDatabaseOperationsListQuery,
    response: { 200: 'ListDatabaseOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists database longrunning-operations. A database operation has a name of the form `projects//instances//databases//operations/`. The long-running operation metadata field type `metadata.type_url` describes the type of the metadata. Operations returned include those that have completed/failed/canceled within the last 7 days, and pending operations.',
      operationId: 'spanner.projects.instances.databaseOperations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spanner.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/spanner.admin'],
        },
      ],
    },
  })
  .get('/v1/:database/databaseRoles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.spannerProjectsInstancesDatabasesDatabaseRolesListParams,
    query: V1Model.spannerProjectsInstancesDatabasesDatabaseRolesListQuery,
    response: { 200: 'ListDatabaseRolesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists Cloud Spanner database roles.',
      operationId: 'spanner.projects.instances.databases.databaseRoles.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spanner.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/spanner.admin'],
        },
      ],
    },
  })
  .get('/v1/:database/databases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.spannerProjectsInstancesDatabasesListParams,
    query: V1Model.spannerProjectsInstancesDatabasesListQuery,
    response: { 200: 'ListDatabasesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists Cloud Spanner databases.',
      operationId: 'spanner.projects.instances.databases.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spanner.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/spanner.admin'],
        },
      ],
    },
  })
  .post('/v1/:database/databases', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.spannerProjectsInstancesDatabasesCreateParams,
    query: V1Model.spannerProjectsInstancesDatabasesCreateQuery,
    body: 'CreateDatabaseRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a new Cloud Spanner database and starts to prepare it for serving. The returned long-running operation will have a name of the format `/operations/` and can be used to track preparation of the database. The metadata field type is CreateDatabaseMetadata. The response field type is Database, if successful.',
      operationId: 'spanner.projects.instances.databases.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spanner.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/spanner.admin'],
        },
      ],
    },
  })
  .post('/v1/:database/databases:restore', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.spannerProjectsInstancesDatabasesRestoreParams,
    query: V1Model.spannerProjectsInstancesDatabasesRestoreQuery,
    body: 'RestoreDatabaseRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Create a new database by restoring from a completed backup. The new database must be in the same project and in an instance with the same instance configuration as the instance containing the backup. The returned database long-running operation has a name of the format `projects//instances//databases//operations/`, and can be used to track the progress of the operation, and to cancel it. The metadata field type is RestoreDatabaseMetadata. The response type is Database, if successful. Cancelling the returned operation will stop the restore and delete the database. There can be only one database being restored into an instance at a time. Once the restore operation completes, a new restore operation can be initiated, without waiting for the optimize operation associated with the first restore to complete.',
      operationId: 'spanner.projects.instances.databases.restore',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spanner.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/spanner.admin'],
        },
      ],
    },
  })
  .get('/v1/:database/instanceConfigOperations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.spannerProjectsInstanceConfigOperationsListParams,
    query: V1Model.spannerProjectsInstanceConfigOperationsListQuery,
    response: { 200: 'ListInstanceConfigOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists the user-managed instance config long-running operations in the given project. An instance config operation has a name of the form `projects//instanceConfigs//operations/`. The long-running operation metadata field type `metadata.type_url` describes the type of the metadata. Operations returned include those that have completed/failed/canceled within the last 7 days, and pending operations. Operations returned are ordered by `operation.metadata.value.start_time` in descending order starting from the most recently started operation.',
      operationId: 'spanner.projects.instanceConfigOperations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spanner.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/spanner.admin'],
        },
      ],
    },
  })
  .get('/v1/:database/instanceConfigs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.spannerProjectsInstanceConfigsListParams,
    query: V1Model.spannerProjectsInstanceConfigsListQuery,
    response: { 200: 'ListInstanceConfigsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists the supported instance configurations for a given project.',
      operationId: 'spanner.projects.instanceConfigs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spanner.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/spanner.admin'],
        },
      ],
    },
  })
  .post('/v1/:database/instanceConfigs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.spannerProjectsInstanceConfigsCreateParams,
    query: V1Model.spannerProjectsInstanceConfigsCreateQuery,
    body: 'CreateInstanceConfigRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        "Creates an instance config and begins preparing it to be used. The returned long-running operation can be used to track the progress of preparing the new instance config. The instance config name is assigned by the caller. If the named instance config already exists, `CreateInstanceConfig` returns `ALREADY_EXISTS`. Immediately after the request returns: * The instance config is readable via the API, with all requested attributes. The instance config's reconciling field is set to true. Its state is `CREATING`. While the operation is pending: * Cancelling the operation renders the instance config immediately unreadable via the API. * Except for deleting the creating resource, all other attempts to modify the instance config are rejected. Upon completion of the returned operation: * Instances can be created using the instance configuration. * The instance config's reconciling field becomes false. Its state becomes `READY`. The returned long-running operation will have a name of the format `/operations/` and can be used to track creation of the instance config. The metadata field type is CreateInstanceConfigMetadata. The response field type is InstanceConfig, if successful. Authorization requires `spanner.instanceConfigs.create` permission on the resource parent.",
      operationId: 'spanner.projects.instanceConfigs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spanner.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/spanner.admin'],
        },
      ],
    },
  })
  .get('/v1/:database/instances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.spannerProjectsInstancesListParams,
    query: V1Model.spannerProjectsInstancesListQuery,
    response: { 200: 'ListInstancesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists all instances in the given project.',
      operationId: 'spanner.projects.instances.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spanner.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/spanner.admin'],
        },
      ],
    },
  })
  .post('/v1/:database/instances', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.spannerProjectsInstancesCreateParams,
    query: V1Model.spannerProjectsInstancesCreateQuery,
    body: 'CreateInstanceRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        "Creates an instance and begins preparing it to begin serving. The returned long-running operation can be used to track the progress of preparing the new instance. The instance name is assigned by the caller. If the named instance already exists, `CreateInstance` returns `ALREADY_EXISTS`. Immediately upon completion of this request: * The instance is readable via the API, with all requested attributes but no allocated resources. Its state is `CREATING`. Until completion of the returned operation: * Cancelling the operation renders the instance immediately unreadable via the API. * The instance can be deleted. * All other attempts to modify the instance are rejected. Upon completion of the returned operation: * Billing for all successfully-allocated resources begins (some types may have lower than the requested levels). * Databases can be created in the instance. * The instance's allocated resource levels are readable via the API. * The instance's state becomes `READY`. The returned long-running operation will have a name of the format `/operations/` and can be used to track creation of the instance. The metadata field type is CreateInstanceMetadata. The response field type is Instance, if successful.",
      operationId: 'spanner.projects.instances.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/spanner.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/spanner.admin'],
        },
      ],
    },
  })
