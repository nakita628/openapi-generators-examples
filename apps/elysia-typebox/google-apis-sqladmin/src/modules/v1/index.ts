import { Elysia } from 'elysia'
import {
  AclEntrySchema,
  AdvancedMachineFeaturesSchema,
  ApiWarningSchema,
  BackupConfigurationSchema,
  BackupContextSchema,
  BackupReencryptionConfigSchema,
  BackupRetentionSettingsSchema,
  BackupRunSchema,
  BackupRunsListResponseSchema,
  BinLogCoordinatesSchema,
  CloneContextSchema,
  ConnectSettingsSchema,
  DataCacheConfigSchema,
  DatabaseSchema,
  DatabaseFlagsSchema,
  DatabaseInstanceSchema,
  DatabasesListResponseSchema,
  DemoteContextSchema,
  DemoteMasterConfigurationSchema,
  DemoteMasterContextSchema,
  DemoteMasterMySqlReplicaConfigurationSchema,
  DenyMaintenancePeriodSchema,
  DiskEncryptionConfigurationSchema,
  DiskEncryptionStatusSchema,
  EmptySchema,
  ExportContextSchema,
  FailoverContextSchema,
  FlagSchema,
  FlagsListResponseSchema,
  ImportContextSchema,
  InsightsConfigSchema,
  InstanceReferenceSchema,
  InstancesCloneRequestSchema,
  InstancesDemoteMasterRequestSchema,
  InstancesDemoteRequestSchema,
  InstancesExportRequestSchema,
  InstancesFailoverRequestSchema,
  InstancesImportRequestSchema,
  InstancesListResponseSchema,
  InstancesListServerCasResponseSchema,
  InstancesReencryptRequestSchema,
  InstancesRestoreBackupRequestSchema,
  InstancesRotateServerCaRequestSchema,
  InstancesTruncateLogRequestSchema,
  IpConfigurationSchema,
  IpMappingSchema,
  LocationPreferenceSchema,
  MaintenanceWindowSchema,
  MySqlReplicaConfigurationSchema,
  MySqlSyncConfigSchema,
  OnPremisesConfigurationSchema,
  OperationSchema,
  OperationErrorSchema,
  OperationErrorsSchema,
  OperationsListResponseSchema,
  PasswordStatusSchema,
  PasswordValidationPolicySchema,
  PerformDiskShrinkContextSchema,
  PscConfigSchema,
  ReplicaConfigurationSchema,
  RescheduleSchema,
  RestoreBackupContextSchema,
  RotateServerCaContextSchema,
  SettingsSchema,
  SqlActiveDirectoryConfigSchema,
  SqlExternalSyncSettingErrorSchema,
  SqlInstancesGetDiskShrinkConfigResponseSchema,
  SqlInstancesGetLatestRecoveryTimeResponseSchema,
  SqlInstancesRescheduleMaintenanceRequestBodySchema,
  SqlInstancesResetReplicaSizeRequestSchema,
  SqlInstancesStartExternalSyncRequestSchema,
  SqlInstancesVerifyExternalSyncSettingsRequestSchema,
  SqlInstancesVerifyExternalSyncSettingsResponseSchema,
  SqlOutOfDiskReportSchema,
  SqlScheduledMaintenanceSchema,
  SqlServerAuditConfigSchema,
  SqlServerDatabaseDetailsSchema,
  SqlServerUserDetailsSchema,
  SslCertSchema,
  SslCertDetailSchema,
  SslCertsCreateEphemeralRequestSchema,
  SslCertsInsertRequestSchema,
  SslCertsInsertResponseSchema,
  SslCertsListResponseSchema,
  SyncFlagsSchema,
  TierSchema,
  TiersListResponseSchema,
  TruncateLogContextSchema,
  UserSchema,
  UserPasswordValidationPolicySchema,
  UsersListResponseSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AclEntry: AclEntrySchema,
    AdvancedMachineFeatures: AdvancedMachineFeaturesSchema,
    ApiWarning: ApiWarningSchema,
    BackupConfiguration: BackupConfigurationSchema,
    BackupContext: BackupContextSchema,
    BackupReencryptionConfig: BackupReencryptionConfigSchema,
    BackupRetentionSettings: BackupRetentionSettingsSchema,
    BackupRun: BackupRunSchema,
    BackupRunsListResponse: BackupRunsListResponseSchema,
    BinLogCoordinates: BinLogCoordinatesSchema,
    CloneContext: CloneContextSchema,
    ConnectSettings: ConnectSettingsSchema,
    DataCacheConfig: DataCacheConfigSchema,
    Database: DatabaseSchema,
    DatabaseFlags: DatabaseFlagsSchema,
    DatabaseInstance: DatabaseInstanceSchema,
    DatabasesListResponse: DatabasesListResponseSchema,
    DemoteContext: DemoteContextSchema,
    DemoteMasterConfiguration: DemoteMasterConfigurationSchema,
    DemoteMasterContext: DemoteMasterContextSchema,
    DemoteMasterMySqlReplicaConfiguration: DemoteMasterMySqlReplicaConfigurationSchema,
    DenyMaintenancePeriod: DenyMaintenancePeriodSchema,
    DiskEncryptionConfiguration: DiskEncryptionConfigurationSchema,
    DiskEncryptionStatus: DiskEncryptionStatusSchema,
    Empty: EmptySchema,
    ExportContext: ExportContextSchema,
    FailoverContext: FailoverContextSchema,
    Flag: FlagSchema,
    FlagsListResponse: FlagsListResponseSchema,
    ImportContext: ImportContextSchema,
    InsightsConfig: InsightsConfigSchema,
    InstanceReference: InstanceReferenceSchema,
    InstancesCloneRequest: InstancesCloneRequestSchema,
    InstancesDemoteMasterRequest: InstancesDemoteMasterRequestSchema,
    InstancesDemoteRequest: InstancesDemoteRequestSchema,
    InstancesExportRequest: InstancesExportRequestSchema,
    InstancesFailoverRequest: InstancesFailoverRequestSchema,
    InstancesImportRequest: InstancesImportRequestSchema,
    InstancesListResponse: InstancesListResponseSchema,
    InstancesListServerCasResponse: InstancesListServerCasResponseSchema,
    InstancesReencryptRequest: InstancesReencryptRequestSchema,
    InstancesRestoreBackupRequest: InstancesRestoreBackupRequestSchema,
    InstancesRotateServerCaRequest: InstancesRotateServerCaRequestSchema,
    InstancesTruncateLogRequest: InstancesTruncateLogRequestSchema,
    IpConfiguration: IpConfigurationSchema,
    IpMapping: IpMappingSchema,
    LocationPreference: LocationPreferenceSchema,
    MaintenanceWindow: MaintenanceWindowSchema,
    MySqlReplicaConfiguration: MySqlReplicaConfigurationSchema,
    MySqlSyncConfig: MySqlSyncConfigSchema,
    OnPremisesConfiguration: OnPremisesConfigurationSchema,
    Operation: OperationSchema,
    OperationError: OperationErrorSchema,
    OperationErrors: OperationErrorsSchema,
    OperationsListResponse: OperationsListResponseSchema,
    PasswordStatus: PasswordStatusSchema,
    PasswordValidationPolicy: PasswordValidationPolicySchema,
    PerformDiskShrinkContext: PerformDiskShrinkContextSchema,
    PscConfig: PscConfigSchema,
    ReplicaConfiguration: ReplicaConfigurationSchema,
    Reschedule: RescheduleSchema,
    RestoreBackupContext: RestoreBackupContextSchema,
    RotateServerCaContext: RotateServerCaContextSchema,
    Settings: SettingsSchema,
    SqlActiveDirectoryConfig: SqlActiveDirectoryConfigSchema,
    SqlExternalSyncSettingError: SqlExternalSyncSettingErrorSchema,
    SqlInstancesGetDiskShrinkConfigResponse: SqlInstancesGetDiskShrinkConfigResponseSchema,
    SqlInstancesGetLatestRecoveryTimeResponse: SqlInstancesGetLatestRecoveryTimeResponseSchema,
    SqlInstancesRescheduleMaintenanceRequestBody:
      SqlInstancesRescheduleMaintenanceRequestBodySchema,
    SqlInstancesResetReplicaSizeRequest: SqlInstancesResetReplicaSizeRequestSchema,
    SqlInstancesStartExternalSyncRequest: SqlInstancesStartExternalSyncRequestSchema,
    SqlInstancesVerifyExternalSyncSettingsRequest:
      SqlInstancesVerifyExternalSyncSettingsRequestSchema,
    SqlInstancesVerifyExternalSyncSettingsResponse:
      SqlInstancesVerifyExternalSyncSettingsResponseSchema,
    SqlOutOfDiskReport: SqlOutOfDiskReportSchema,
    SqlScheduledMaintenance: SqlScheduledMaintenanceSchema,
    SqlServerAuditConfig: SqlServerAuditConfigSchema,
    SqlServerDatabaseDetails: SqlServerDatabaseDetailsSchema,
    SqlServerUserDetails: SqlServerUserDetailsSchema,
    SslCert: SslCertSchema,
    SslCertDetail: SslCertDetailSchema,
    SslCertsCreateEphemeralRequest: SslCertsCreateEphemeralRequestSchema,
    SslCertsInsertRequest: SslCertsInsertRequestSchema,
    SslCertsInsertResponse: SslCertsInsertResponseSchema,
    SslCertsListResponse: SslCertsListResponseSchema,
    SyncFlags: SyncFlagsSchema,
    Tier: TierSchema,
    TiersListResponse: TiersListResponseSchema,
    TruncateLogContext: TruncateLogContextSchema,
    User: UserSchema,
    UserPasswordValidationPolicy: UserPasswordValidationPolicySchema,
    UsersListResponse: UsersListResponseSchema,
  })
  .get('/v1/flags', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.sqlFlagsListQuery,
    response: { 200: 'FlagsListResponse' },
    detail: {
      tags: ['flags'],
      description: 'Lists all available database flags for Cloud SQL instances.',
      operationId: 'sql.flags.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .get('/v1/projects/:project/instances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlInstancesListParams,
    query: V1Model.sqlInstancesListQuery,
    response: { 200: 'InstancesListResponse' },
    detail: {
      tags: ['instances'],
      description: 'Lists instances under a given project.',
      operationId: 'sql.instances.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .post('/v1/projects/:project/instances', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlInstancesInsertParams,
    query: V1Model.sqlInstancesInsertQuery,
    body: 'DatabaseInstance',
    response: { 200: 'Operation' },
    detail: {
      tags: ['instances'],
      description: 'Creates a new Cloud SQL instance.',
      operationId: 'sql.instances.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .get('/v1/projects/:project/instances/:instance', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlInstancesGetParams,
    query: V1Model.sqlInstancesGetQuery,
    response: { 200: 'DatabaseInstance' },
    detail: {
      tags: ['instances'],
      description: 'Retrieves a resource containing information about a Cloud SQL instance.',
      operationId: 'sql.instances.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .put('/v1/projects/:project/instances/:instance', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlInstancesUpdateParams,
    query: V1Model.sqlInstancesUpdateQuery,
    body: 'DatabaseInstance',
    response: { 200: 'Operation' },
    detail: {
      tags: ['instances'],
      description:
        'Updates settings of a Cloud SQL instance. Using this operation might cause your instance to restart.',
      operationId: 'sql.instances.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .delete('/v1/projects/:project/instances/:instance', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlInstancesDeleteParams,
    query: V1Model.sqlInstancesDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['instances'],
      description: 'Deletes a Cloud SQL instance.',
      operationId: 'sql.instances.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .patch('/v1/projects/:project/instances/:instance', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlInstancesPatchParams,
    query: V1Model.sqlInstancesPatchQuery,
    body: 'DatabaseInstance',
    response: { 200: 'Operation' },
    detail: {
      tags: ['instances'],
      description:
        'Partially updates settings of a Cloud SQL instance by merging the request with the current configuration. This method supports patch semantics.',
      operationId: 'sql.instances.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .post('/v1/projects/:project/instances/:instance/addServerCa', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlInstancesAddServerCaParams,
    query: V1Model.sqlInstancesAddServerCaQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['instances'],
      description:
        'Adds a new trusted Certificate Authority (CA) version for the specified instance. Required to prepare for a certificate rotation. If a CA version was previously added but never used in a certificate rotation, this operation replaces that version. There cannot be more than one CA version waiting to be rotated in.',
      operationId: 'sql.instances.addServerCa',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .get('/v1/projects/:project/instances/:instance/backupRuns', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlBackupRunsListParams,
    query: V1Model.sqlBackupRunsListQuery,
    response: { 200: 'BackupRunsListResponse' },
    detail: {
      tags: ['backupRuns'],
      description:
        'Lists all backup runs associated with the project or a given instance and configuration in the reverse chronological order of the backup initiation time.',
      operationId: 'sql.backupRuns.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .post('/v1/projects/:project/instances/:instance/backupRuns', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlBackupRunsInsertParams,
    query: V1Model.sqlBackupRunsInsertQuery,
    body: 'BackupRun',
    response: { 200: 'Operation' },
    detail: {
      tags: ['backupRuns'],
      description: 'Creates a new backup run on demand.',
      operationId: 'sql.backupRuns.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .get('/v1/projects/:project/instances/:instance/backupRuns/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlBackupRunsGetParams,
    query: V1Model.sqlBackupRunsGetQuery,
    response: { 200: 'BackupRun' },
    detail: {
      tags: ['backupRuns'],
      description: 'Retrieves a resource containing information about a backup run.',
      operationId: 'sql.backupRuns.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .delete('/v1/projects/:project/instances/:instance/backupRuns/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlBackupRunsDeleteParams,
    query: V1Model.sqlBackupRunsDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['backupRuns'],
      description: 'Deletes the backup taken by a backup run.',
      operationId: 'sql.backupRuns.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .post('/v1/projects/:project/instances/:instance/clone', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlInstancesCloneParams,
    query: V1Model.sqlInstancesCloneQuery,
    body: 'InstancesCloneRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['instances'],
      description:
        'Creates a Cloud SQL instance as a clone of the source instance. Using this operation might cause your instance to restart.',
      operationId: 'sql.instances.clone',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .get('/v1/projects/:project/instances/:instance/connectSettings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlConnectGetParams,
    query: V1Model.sqlConnectGetQuery,
    response: { 200: 'ConnectSettings' },
    detail: {
      tags: ['connect'],
      description: 'Retrieves connect settings about a Cloud SQL instance.',
      operationId: 'sql.connect.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .post(
    '/v1/projects/:project/instances/:instance/createEphemeral',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.sqlSslCertsCreateEphemeralParams,
      query: V1Model.sqlSslCertsCreateEphemeralQuery,
      body: 'SslCertsCreateEphemeralRequest',
      response: { 200: 'SslCert' },
      detail: {
        tags: ['sslCerts'],
        description:
          'Generates a short-lived X509 certificate containing the provided public key and signed by a private key specific to the target instance. Users may use the certificate to authenticate as themselves when connecting to the database.',
        operationId: 'sql.sslCerts.createEphemeral',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
            Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
          },
        ],
      },
    },
  )
  .get('/v1/projects/:project/instances/:instance/databases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlDatabasesListParams,
    query: V1Model.sqlDatabasesListQuery,
    response: { 200: 'DatabasesListResponse' },
    detail: {
      tags: ['databases'],
      description: 'Lists databases in the specified Cloud SQL instance.',
      operationId: 'sql.databases.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .post('/v1/projects/:project/instances/:instance/databases', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlDatabasesInsertParams,
    query: V1Model.sqlDatabasesInsertQuery,
    body: 'Database',
    response: { 200: 'Operation' },
    detail: {
      tags: ['databases'],
      description:
        "Inserts a resource containing information about a database inside a Cloud SQL instance. **Note:** You can't modify the default character set and collation.",
      operationId: 'sql.databases.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .get('/v1/projects/:project/instances/:instance/databases/:database', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlDatabasesGetParams,
    query: V1Model.sqlDatabasesGetQuery,
    response: { 200: 'Database' },
    detail: {
      tags: ['databases'],
      description:
        'Retrieves a resource containing information about a database inside a Cloud SQL instance.',
      operationId: 'sql.databases.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .put(
    '/v1/projects/:project/instances/:instance/databases/:database',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.sqlDatabasesUpdateParams,
      query: V1Model.sqlDatabasesUpdateQuery,
      body: 'Database',
      response: { 200: 'Operation' },
      detail: {
        tags: ['databases'],
        description:
          'Updates a resource containing information about a database inside a Cloud SQL instance.',
        operationId: 'sql.databases.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
            Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
          },
        ],
      },
    },
  )
  .delete(
    '/v1/projects/:project/instances/:instance/databases/:database',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.sqlDatabasesDeleteParams,
      query: V1Model.sqlDatabasesDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['databases'],
        description: 'Deletes a database from a Cloud SQL instance.',
        operationId: 'sql.databases.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
            Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
          },
        ],
      },
    },
  )
  .patch(
    '/v1/projects/:project/instances/:instance/databases/:database',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.sqlDatabasesPatchParams,
      query: V1Model.sqlDatabasesPatchQuery,
      body: 'Database',
      response: { 200: 'Operation' },
      detail: {
        tags: ['databases'],
        description:
          'Partially updates a resource containing information about a database inside a Cloud SQL instance. This method supports patch semantics.',
        operationId: 'sql.databases.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
            Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
          },
        ],
      },
    },
  )
  .post('/v1/projects/:project/instances/:instance/demote', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlInstancesDemoteParams,
    query: V1Model.sqlInstancesDemoteQuery,
    body: 'InstancesDemoteRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['instances'],
      description:
        'Demotes an existing standalone instance to be a Cloud SQL read replica for an external database server.',
      operationId: 'sql.instances.demote',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .post('/v1/projects/:project/instances/:instance/demoteMaster', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlInstancesDemoteMasterParams,
    query: V1Model.sqlInstancesDemoteMasterQuery,
    body: 'InstancesDemoteMasterRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['instances'],
      description:
        'Demotes the stand-alone instance to be a Cloud SQL read replica for an external database server.',
      operationId: 'sql.instances.demoteMaster',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .post('/v1/projects/:project/instances/:instance/export', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlInstancesExportParams,
    query: V1Model.sqlInstancesExportQuery,
    body: 'InstancesExportRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['instances'],
      description:
        'Exports data from a Cloud SQL instance to a Cloud Storage bucket as a SQL dump or CSV file.',
      operationId: 'sql.instances.export',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/projects/:project/instances/:instance/failover', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlInstancesFailoverParams,
    query: V1Model.sqlInstancesFailoverQuery,
    body: 'InstancesFailoverRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['instances'],
      description:
        'Initiates a manual failover of a high availability (HA) primary instance to a standby instance, which becomes the primary instance. Users are then rerouted to the new primary. For more information, see the [Overview of high availability](https://cloud.google.com/sql/docs/mysql/high-availability) page in the Cloud SQL documentation. If using Legacy HA (MySQL only), this causes the instance to failover to its failover replica instance.',
      operationId: 'sql.instances.failover',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .get('/v1/projects/:project/instances/:instance/getDiskShrinkConfig', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlProjectsInstancesGetDiskShrinkConfigParams,
    query: V1Model.sqlProjectsInstancesGetDiskShrinkConfigQuery,
    response: { 200: 'SqlInstancesGetDiskShrinkConfigResponse' },
    detail: {
      tags: ['projects'],
      description: 'Get Disk Shrink Config for a given instance.',
      operationId: 'sql.projects.instances.getDiskShrinkConfig',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .get(
    '/v1/projects/:project/instances/:instance/getLatestRecoveryTime',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.sqlProjectsInstancesGetLatestRecoveryTimeParams,
      query: V1Model.sqlProjectsInstancesGetLatestRecoveryTimeQuery,
      response: { 200: 'SqlInstancesGetLatestRecoveryTimeResponse' },
      detail: {
        tags: ['projects'],
        description: 'Get Latest Recovery Time for a given instance.',
        operationId: 'sql.projects.instances.getLatestRecoveryTime',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
            Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
          },
        ],
      },
    },
  )
  .post('/v1/projects/:project/instances/:instance/import', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlInstancesImportParams,
    query: V1Model.sqlInstancesImportQuery,
    body: 'InstancesImportRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['instances'],
      description:
        'Imports data into a Cloud SQL instance from a SQL dump or CSV file in Cloud Storage.',
      operationId: 'sql.instances.import',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/projects/:project/instances/:instance/listServerCas', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlInstancesListServerCasParams,
    query: V1Model.sqlInstancesListServerCasQuery,
    response: { 200: 'InstancesListServerCasResponse' },
    detail: {
      tags: ['instances'],
      description:
        'Lists all of the trusted Certificate Authorities (CAs) for the specified instance. There can be up to three CAs listed: the CA that was used to sign the certificate that is currently in use, a CA that has been added but not yet used to sign a certificate, and a CA used to sign a certificate that has previously rotated out.',
      operationId: 'sql.instances.listServerCas',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .post(
    '/v1/projects/:project/instances/:instance/performDiskShrink',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.sqlProjectsInstancesPerformDiskShrinkParams,
      query: V1Model.sqlProjectsInstancesPerformDiskShrinkQuery,
      body: 'PerformDiskShrinkContext',
      response: { 200: 'Operation' },
      detail: {
        tags: ['projects'],
        description: 'Perform Disk Shrink on primary instance.',
        operationId: 'sql.projects.instances.performDiskShrink',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
            Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
          },
        ],
      },
    },
  )
  .post('/v1/projects/:project/instances/:instance/promoteReplica', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlInstancesPromoteReplicaParams,
    query: V1Model.sqlInstancesPromoteReplicaQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['instances'],
      description:
        'Promotes the read replica instance to be a stand-alone Cloud SQL instance. Using this operation might cause your instance to restart.',
      operationId: 'sql.instances.promoteReplica',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .post('/v1/projects/:project/instances/:instance/reencrypt', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlInstancesReencryptParams,
    query: V1Model.sqlInstancesReencryptQuery,
    body: 'InstancesReencryptRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['instances'],
      description: 'Reencrypt CMEK instance with latest key version.',
      operationId: 'sql.instances.reencrypt',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .post(
    '/v1/projects/:project/instances/:instance/rescheduleMaintenance',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.sqlProjectsInstancesRescheduleMaintenanceParams,
      query: V1Model.sqlProjectsInstancesRescheduleMaintenanceQuery,
      body: 'SqlInstancesRescheduleMaintenanceRequestBody',
      response: { 200: 'Operation' },
      detail: {
        tags: ['projects'],
        description: 'Reschedules the maintenance on the given instance.',
        operationId: 'sql.projects.instances.rescheduleMaintenance',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
            Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
          },
        ],
      },
    },
  )
  .post(
    '/v1/projects/:project/instances/:instance/resetReplicaSize',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.sqlProjectsInstancesResetReplicaSizeParams,
      query: V1Model.sqlProjectsInstancesResetReplicaSizeQuery,
      body: 'SqlInstancesResetReplicaSizeRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['projects'],
        description: 'Reset Replica Size to primary instance disk size.',
        operationId: 'sql.projects.instances.resetReplicaSize',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
            Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
          },
        ],
      },
    },
  )
  .post('/v1/projects/:project/instances/:instance/resetSslConfig', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlInstancesResetSslConfigParams,
    query: V1Model.sqlInstancesResetSslConfigQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['instances'],
      description:
        'Deletes all client certificates and generates a new server SSL certificate for the instance.',
      operationId: 'sql.instances.resetSslConfig',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .post('/v1/projects/:project/instances/:instance/restart', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlInstancesRestartParams,
    query: V1Model.sqlInstancesRestartQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['instances'],
      description: 'Restarts a Cloud SQL instance.',
      operationId: 'sql.instances.restart',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .post(
    '/v1/projects/:project/instances/:instance/restoreBackup',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.sqlInstancesRestoreBackupParams,
      query: V1Model.sqlInstancesRestoreBackupQuery,
      body: 'InstancesRestoreBackupRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instances'],
        description:
          'Restores a backup of a Cloud SQL instance. Using this operation might cause your instance to restart.',
        operationId: 'sql.instances.restoreBackup',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
            Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
          },
        ],
      },
    },
  )
  .post(
    '/v1/projects/:project/instances/:instance/rotateServerCa',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.sqlInstancesRotateServerCaParams,
      query: V1Model.sqlInstancesRotateServerCaQuery,
      body: 'InstancesRotateServerCaRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['instances'],
        description:
          'Rotates the server certificate to one signed by the Certificate Authority (CA) version previously added with the addServerCA method.',
        operationId: 'sql.instances.rotateServerCa',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
            Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
          },
        ],
      },
    },
  )
  .get('/v1/projects/:project/instances/:instance/sslCerts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlSslCertsListParams,
    query: V1Model.sqlSslCertsListQuery,
    response: { 200: 'SslCertsListResponse' },
    detail: {
      tags: ['sslCerts'],
      description: 'Lists all of the current SSL certificates for the instance.',
      operationId: 'sql.sslCerts.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .post('/v1/projects/:project/instances/:instance/sslCerts', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlSslCertsInsertParams,
    query: V1Model.sqlSslCertsInsertQuery,
    body: 'SslCertsInsertRequest',
    response: { 200: 'SslCertsInsertResponse' },
    detail: {
      tags: ['sslCerts'],
      description:
        'Creates an SSL certificate and returns it along with the private key and server certificate authority. The new certificate will not be usable until the instance is restarted.',
      operationId: 'sql.sslCerts.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .get(
    '/v1/projects/:project/instances/:instance/sslCerts/:sha1Fingerprint',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.sqlSslCertsGetParams,
      query: V1Model.sqlSslCertsGetQuery,
      response: { 200: 'SslCert' },
      detail: {
        tags: ['sslCerts'],
        description:
          'Retrieves a particular SSL certificate. Does not include the private key (required for usage). The private key must be saved from the response to initial creation.',
        operationId: 'sql.sslCerts.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
            Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
          },
        ],
      },
    },
  )
  .delete(
    '/v1/projects/:project/instances/:instance/sslCerts/:sha1Fingerprint',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.sqlSslCertsDeleteParams,
      query: V1Model.sqlSslCertsDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['sslCerts'],
        description:
          'Deletes the SSL certificate. For First Generation instances, the certificate remains valid until the instance is restarted.',
        operationId: 'sql.sslCerts.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
            Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
          },
        ],
      },
    },
  )
  .post(
    '/v1/projects/:project/instances/:instance/startExternalSync',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.sqlProjectsInstancesStartExternalSyncParams,
      query: V1Model.sqlProjectsInstancesStartExternalSyncQuery,
      body: 'SqlInstancesStartExternalSyncRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['projects'],
        description: 'Start External primary instance migration.',
        operationId: 'sql.projects.instances.startExternalSync',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
            Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
          },
        ],
      },
    },
  )
  .post('/v1/projects/:project/instances/:instance/startReplica', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlInstancesStartReplicaParams,
    query: V1Model.sqlInstancesStartReplicaQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['instances'],
      description: 'Starts the replication in the read replica instance.',
      operationId: 'sql.instances.startReplica',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .post('/v1/projects/:project/instances/:instance/stopReplica', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlInstancesStopReplicaParams,
    query: V1Model.sqlInstancesStopReplicaQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['instances'],
      description: 'Stops the replication in the read replica instance.',
      operationId: 'sql.instances.stopReplica',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .post('/v1/projects/:project/instances/:instance/switchover', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlInstancesSwitchoverParams,
    query: V1Model.sqlInstancesSwitchoverQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['instances'],
      description: 'Switches over from the primary instance to the replica instance.',
      operationId: 'sql.instances.switchover',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .post('/v1/projects/:project/instances/:instance/truncateLog', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlInstancesTruncateLogParams,
    query: V1Model.sqlInstancesTruncateLogQuery,
    body: 'InstancesTruncateLogRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['instances'],
      description: 'Truncate MySQL general and slow query log tables MySQL only.',
      operationId: 'sql.instances.truncateLog',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .get('/v1/projects/:project/instances/:instance/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlUsersListParams,
    query: V1Model.sqlUsersListQuery,
    response: { 200: 'UsersListResponse' },
    detail: {
      tags: ['users'],
      description: 'Lists users in the specified Cloud SQL instance.',
      operationId: 'sql.users.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .put('/v1/projects/:project/instances/:instance/users', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlUsersUpdateParams,
    query: V1Model.sqlUsersUpdateQuery,
    body: 'User',
    response: { 200: 'Operation' },
    detail: {
      tags: ['users'],
      description: 'Updates an existing user in a Cloud SQL instance.',
      operationId: 'sql.users.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .post('/v1/projects/:project/instances/:instance/users', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlUsersInsertParams,
    query: V1Model.sqlUsersInsertQuery,
    body: 'User',
    response: { 200: 'Operation' },
    detail: {
      tags: ['users'],
      description: 'Creates a new user in a Cloud SQL instance.',
      operationId: 'sql.users.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .delete('/v1/projects/:project/instances/:instance/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlUsersDeleteParams,
    query: V1Model.sqlUsersDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['users'],
      description: 'Deletes a user from a Cloud SQL instance.',
      operationId: 'sql.users.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .get('/v1/projects/:project/instances/:instance/users/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlUsersGetParams,
    query: V1Model.sqlUsersGetQuery,
    response: { 200: 'User' },
    detail: {
      tags: ['users'],
      description: 'Retrieves a resource containing information about a user.',
      operationId: 'sql.users.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .post(
    '/v1/projects/:project/instances/:instance/verifyExternalSyncSettings',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.sqlProjectsInstancesVerifyExternalSyncSettingsParams,
      query: V1Model.sqlProjectsInstancesVerifyExternalSyncSettingsQuery,
      body: 'SqlInstancesVerifyExternalSyncSettingsRequest',
      response: { 200: 'SqlInstancesVerifyExternalSyncSettingsResponse' },
      detail: {
        tags: ['projects'],
        description: 'Verify External primary instance external sync settings.',
        operationId: 'sql.projects.instances.verifyExternalSyncSettings',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
            Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
          },
        ],
      },
    },
  )
  .get('/v1/projects/:project/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlOperationsListParams,
    query: V1Model.sqlOperationsListQuery,
    response: { 200: 'OperationsListResponse' },
    detail: {
      tags: ['operations'],
      description:
        'Lists all instance operations that have been performed on the given Cloud SQL instance in the reverse chronological order of the start time.',
      operationId: 'sql.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .get('/v1/projects/:project/operations/:operation', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlOperationsGetParams,
    query: V1Model.sqlOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['operations'],
      description: 'Retrieves an instance operation that has been performed on an instance.',
      operationId: 'sql.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .post('/v1/projects/:project/operations/:operation/cancel', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlOperationsCancelParams,
    query: V1Model.sqlOperationsCancelQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['operations'],
      description: 'Cancels an instance operation that has been performed on an instance.',
      operationId: 'sql.operations.cancel',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
  .get('/v1/projects/:project/tiers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.sqlTiersListParams,
    query: V1Model.sqlTiersListQuery,
    response: { 200: 'TiersListResponse' },
    detail: {
      tags: ['tiers'],
      description:
        'Lists all available machine types (tiers) for Cloud SQL, for example, `db-custom-1-3840`. For more information, see https://cloud.google.com/sql/pricing.',
      operationId: 'sql.tiers.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/sqlservice.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/sqlservice.admin'],
        },
      ],
    },
  })
