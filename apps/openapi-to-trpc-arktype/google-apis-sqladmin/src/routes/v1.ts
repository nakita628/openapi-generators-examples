import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BackupReencryptionConfigSchema,
  BackupRunSchema,
  BackupRunsListResponseSchema,
  CloneContextSchema,
  ConnectSettingsSchema,
  DatabaseInstanceSchema,
  DatabaseSchema,
  DatabasesListResponseSchema,
  DemoteContextSchema,
  DemoteMasterContextSchema,
  DiskEncryptionConfigurationSchema,
  DiskEncryptionStatusSchema,
  EmptySchema,
  ExportContextSchema,
  FailoverContextSchema,
  FlagsListResponseSchema,
  GenerateEphemeralCertResponseSchema,
  ImportContextSchema,
  InstancesListResponseSchema,
  InstancesListServerCasResponseSchema,
  IpMappingSchema,
  MySqlSyncConfigSchema,
  OnPremisesConfigurationSchema,
  OperationErrorSchema,
  OperationSchema,
  OperationsListResponseSchema,
  ReplicaConfigurationSchema,
  RescheduleSchema,
  RestoreBackupContextSchema,
  RotateServerCaContextSchema,
  SettingsSchema,
  SqlInstancesGetDiskShrinkConfigResponseSchema,
  SqlInstancesGetLatestRecoveryTimeResponseSchema,
  SqlInstancesVerifyExternalSyncSettingsResponseSchema,
  SqlOutOfDiskReportSchema,
  SqlScheduledMaintenanceSchema,
  SqlServerDatabaseDetailsSchema,
  SqlServerUserDetailsSchema,
  SslCertSchema,
  SslCertsInsertResponseSchema,
  SslCertsListResponseSchema,
  TiersListResponseSchema,
  TruncateLogContextSchema,
  UserPasswordValidationPolicySchema,
  UserSchema,
  UsersListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Flags: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'databaseVersion?': 'string',
      }),
    )
    .output(FlagsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstances: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        'filter?': 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(InstancesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstances: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        'availableMaintenanceVersions?': type('string[]').describe(
          'Output only. List all maintenance versions applicable on the instance',
        ),
        'backendType?': type(
          "'SQL_BACKEND_TYPE_UNSPECIFIED' | 'FIRST_GEN' | 'SECOND_GEN' | 'EXTERNAL'",
        ).describe(
          'The backend type. `SECOND_GEN`: Cloud SQL database instance. `EXTERNAL`: A database server that is not managed by Google. This property is read-only; use the `tier` property in the `settings` object to determine the database type.',
        ),
        'connectionName?': type('string').describe(
          'Connection name of the Cloud SQL instance used in connection strings.',
        ),
        'createTime?': type('string').describe(
          'Output only. The time when the instance was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
        ),
        'currentDiskSize?': type('string').describe(
          'The current disk usage of the instance in bytes. This property has been deprecated. Use the "cloudsql.googleapis.com/database/disk/bytes_used" metric in Cloud Monitoring API instead. Please see [this announcement](https://groups.google.com/d/msg/google-cloud-sql-announce/I_7-F9EBhT0/BtvFtdFeAgAJ) for details.',
        ),
        'databaseInstalledVersion?': type('string').describe(
          'Output only. Stores the current database version running on the instance including minor version such as `MYSQL_8_0_18`.',
        ),
        'databaseVersion?': type
          .enumerated(
            'SQL_DATABASE_VERSION_UNSPECIFIED',
            'MYSQL_5_1',
            'MYSQL_5_5',
            'MYSQL_5_6',
            'MYSQL_5_7',
            'SQLSERVER_2017_STANDARD',
            'SQLSERVER_2017_ENTERPRISE',
            'SQLSERVER_2017_EXPRESS',
            'SQLSERVER_2017_WEB',
            'POSTGRES_9_6',
            'POSTGRES_10',
            'POSTGRES_11',
            'POSTGRES_12',
            'POSTGRES_13',
            'POSTGRES_14',
            'POSTGRES_15',
            'MYSQL_8_0',
            'MYSQL_8_0_18',
            'MYSQL_8_0_26',
            'MYSQL_8_0_27',
            'MYSQL_8_0_28',
            'MYSQL_8_0_29',
            'MYSQL_8_0_30',
            'MYSQL_8_0_31',
            'MYSQL_8_0_32',
            'MYSQL_8_0_33',
            'MYSQL_8_0_34',
            'MYSQL_8_0_35',
            'MYSQL_8_0_36',
            'SQLSERVER_2019_STANDARD',
            'SQLSERVER_2019_ENTERPRISE',
            'SQLSERVER_2019_EXPRESS',
            'SQLSERVER_2019_WEB',
            'SQLSERVER_2022_STANDARD',
            'SQLSERVER_2022_ENTERPRISE',
            'SQLSERVER_2022_EXPRESS',
            'SQLSERVER_2022_WEB',
          )
          .describe(
            'The database engine type and version. The `databaseVersion` field cannot be changed after instance creation.',
          ),
        'diskEncryptionConfiguration?': DiskEncryptionConfigurationSchema.describe(
          'Disk encryption configuration specific to an instance.',
        ),
        'diskEncryptionStatus?': DiskEncryptionStatusSchema.describe(
          'Disk encryption status specific to an instance.',
        ),
        'dnsName?': type('string').describe('Output only. The dns name of the instance.'),
        'etag?': type('string').describe(
          'This field is deprecated and will be removed from a future version of the API. Use the `settings.settingsVersion` field instead.',
        ),
        'failoverReplica?': type({
          'available?': type('boolean').describe(
            'The availability status of the failover replica. A false status indicates that the failover replica is out of sync. The primary instance can only failover to the failover replica when the status is true.',
          ),
          'name?': type('string').describe(
            "The name of the failover replica. If specified at instance creation, a failover replica is created for the instance. The name doesn't include the project ID.",
          ),
        }).describe('The name and status of the failover replica.'),
        'gceZone?': type('string').describe(
          'The Compute Engine zone that the instance is currently serving from. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary zone. WARNING: Changing this might restart the instance.',
        ),
        'instanceType?': type(
          "'SQL_INSTANCE_TYPE_UNSPECIFIED' | 'CLOUD_SQL_INSTANCE' | 'ON_PREMISES_INSTANCE' | 'READ_REPLICA_INSTANCE'",
        ).describe('The instance type.'),
        'ipAddresses?': type(IpMappingSchema)
          .array()
          .describe('The assigned IP addresses for the instance.'),
        'ipv6Address?': type('string').describe(
          'The IPv6 address assigned to the instance. (Deprecated) This property was applicable only to First Generation instances.',
        ),
        'kind?': type('string').describe('This is always `sql#instance`.'),
        'maintenanceVersion?': type('string').describe(
          'The current software version on the instance.',
        ),
        'masterInstanceName?': type('string').describe(
          'The name of the instance which will act as primary in the replication setup.',
        ),
        'maxDiskSize?': type('string').describe('The maximum disk size of the instance in bytes.'),
        'name?': type('string').describe(
          'Name of the Cloud SQL instance. This does not include the project ID.',
        ),
        'onPremisesConfiguration?': OnPremisesConfigurationSchema.describe(
          'Configuration specific to on-premises instances.',
        ),
        'outOfDiskReport?': SqlOutOfDiskReportSchema.describe(
          'This field represents the report generated by the proactive database wellness job for OutOfDisk issues. * Writers: * the proactive database wellness job for OOD. * Readers: * the proactive database wellness job',
        ),
        'primaryDnsName?': type('string').describe(
          'Output only. DEPRECATED: please use write_endpoint instead.',
        ),
        'pscServiceAttachmentLink?': type('string').describe(
          'Output only. The link to service attachment of PSC instance.',
        ),
        'region?': type('string').describe(
          'The geographical region of the Cloud SQL instance. It can be one of the [regions](https://cloud.google.com/sql/docs/mysql/locations#location-r) where Cloud SQL operates: For example, `asia-east1`, `europe-west1`, and `us-central1`. The default value is `us-central1`.',
        ),
        'replicaConfiguration?': ReplicaConfigurationSchema.describe(
          'Configuration specific to failover replicas and read replicas.',
        ),
        'replicaNames?': type('string[]').describe('The replicas of the instance.'),
        'rootPassword?': type('string').describe(
          'Initial root password. Use only on creation. You must set root passwords before you can connect to PostgreSQL instances.',
        ),
        'satisfiesPzs?': type('boolean').describe(
          'The status indicating if instance satisfiesPzs. Reserved for future use.',
        ),
        'scheduledMaintenance?': SqlScheduledMaintenanceSchema.describe(
          'The start time of any upcoming scheduled maintenance for this instance.',
        ),
        'secondaryGceZone?': type('string').describe(
          'The Compute Engine zone that the failover instance is currently serving from for a regional instance. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary/failover zone.',
        ),
        'selfLink?': type('string').describe('The URI of this resource.'),
        'serverCaCert?': SslCertSchema.describe('SSL configuration.'),
        'serviceAccountEmailAddress?': type('string').describe(
          'The service account email address assigned to the instance.\\This property is read-only.',
        ),
        'settings?': SettingsSchema.describe('The user settings.'),
        'sqlNetworkArchitecture?':
          "'SQL_NETWORK_ARCHITECTURE_UNSPECIFIED' | 'NEW_NETWORK_ARCHITECTURE' | 'OLD_NETWORK_ARCHITECTURE'",
        'state?': type(
          "'SQL_INSTANCE_STATE_UNSPECIFIED' | 'RUNNABLE' | 'SUSPENDED' | 'PENDING_DELETE' | 'PENDING_CREATE' | 'MAINTENANCE' | 'FAILED' | 'ONLINE_MAINTENANCE'",
        ).describe('The current serving state of the Cloud SQL instance.'),
        'suspensionReason?': type(
          "'SQL_SUSPENSION_REASON_UNSPECIFIED' | 'BILLING_ISSUE' | 'LEGAL_ISSUE' | 'OPERATIONAL_ISSUE' | 'KMS_KEY_ISSUE'",
        )
          .array()
          .describe('If the instance state is SUSPENDED, the reason for the suspension.'),
        'writeEndpoint?': type('string').describe(
          'Output only. The dns name of the primary instance in a replication group.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstance: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
      }),
    )
    .output(DatabaseInstanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsProjectInstancesInstance: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        'availableMaintenanceVersions?': type('string[]').describe(
          'Output only. List all maintenance versions applicable on the instance',
        ),
        'backendType?': type(
          "'SQL_BACKEND_TYPE_UNSPECIFIED' | 'FIRST_GEN' | 'SECOND_GEN' | 'EXTERNAL'",
        ).describe(
          'The backend type. `SECOND_GEN`: Cloud SQL database instance. `EXTERNAL`: A database server that is not managed by Google. This property is read-only; use the `tier` property in the `settings` object to determine the database type.',
        ),
        'connectionName?': type('string').describe(
          'Connection name of the Cloud SQL instance used in connection strings.',
        ),
        'createTime?': type('string').describe(
          'Output only. The time when the instance was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
        ),
        'currentDiskSize?': type('string').describe(
          'The current disk usage of the instance in bytes. This property has been deprecated. Use the "cloudsql.googleapis.com/database/disk/bytes_used" metric in Cloud Monitoring API instead. Please see [this announcement](https://groups.google.com/d/msg/google-cloud-sql-announce/I_7-F9EBhT0/BtvFtdFeAgAJ) for details.',
        ),
        'databaseInstalledVersion?': type('string').describe(
          'Output only. Stores the current database version running on the instance including minor version such as `MYSQL_8_0_18`.',
        ),
        'databaseVersion?': type
          .enumerated(
            'SQL_DATABASE_VERSION_UNSPECIFIED',
            'MYSQL_5_1',
            'MYSQL_5_5',
            'MYSQL_5_6',
            'MYSQL_5_7',
            'SQLSERVER_2017_STANDARD',
            'SQLSERVER_2017_ENTERPRISE',
            'SQLSERVER_2017_EXPRESS',
            'SQLSERVER_2017_WEB',
            'POSTGRES_9_6',
            'POSTGRES_10',
            'POSTGRES_11',
            'POSTGRES_12',
            'POSTGRES_13',
            'POSTGRES_14',
            'POSTGRES_15',
            'MYSQL_8_0',
            'MYSQL_8_0_18',
            'MYSQL_8_0_26',
            'MYSQL_8_0_27',
            'MYSQL_8_0_28',
            'MYSQL_8_0_29',
            'MYSQL_8_0_30',
            'MYSQL_8_0_31',
            'MYSQL_8_0_32',
            'MYSQL_8_0_33',
            'MYSQL_8_0_34',
            'MYSQL_8_0_35',
            'MYSQL_8_0_36',
            'SQLSERVER_2019_STANDARD',
            'SQLSERVER_2019_ENTERPRISE',
            'SQLSERVER_2019_EXPRESS',
            'SQLSERVER_2019_WEB',
            'SQLSERVER_2022_STANDARD',
            'SQLSERVER_2022_ENTERPRISE',
            'SQLSERVER_2022_EXPRESS',
            'SQLSERVER_2022_WEB',
          )
          .describe(
            'The database engine type and version. The `databaseVersion` field cannot be changed after instance creation.',
          ),
        'diskEncryptionConfiguration?': DiskEncryptionConfigurationSchema.describe(
          'Disk encryption configuration specific to an instance.',
        ),
        'diskEncryptionStatus?': DiskEncryptionStatusSchema.describe(
          'Disk encryption status specific to an instance.',
        ),
        'dnsName?': type('string').describe('Output only. The dns name of the instance.'),
        'etag?': type('string').describe(
          'This field is deprecated and will be removed from a future version of the API. Use the `settings.settingsVersion` field instead.',
        ),
        'failoverReplica?': type({
          'available?': type('boolean').describe(
            'The availability status of the failover replica. A false status indicates that the failover replica is out of sync. The primary instance can only failover to the failover replica when the status is true.',
          ),
          'name?': type('string').describe(
            "The name of the failover replica. If specified at instance creation, a failover replica is created for the instance. The name doesn't include the project ID.",
          ),
        }).describe('The name and status of the failover replica.'),
        'gceZone?': type('string').describe(
          'The Compute Engine zone that the instance is currently serving from. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary zone. WARNING: Changing this might restart the instance.',
        ),
        'instanceType?': type(
          "'SQL_INSTANCE_TYPE_UNSPECIFIED' | 'CLOUD_SQL_INSTANCE' | 'ON_PREMISES_INSTANCE' | 'READ_REPLICA_INSTANCE'",
        ).describe('The instance type.'),
        'ipAddresses?': type(IpMappingSchema)
          .array()
          .describe('The assigned IP addresses for the instance.'),
        'ipv6Address?': type('string').describe(
          'The IPv6 address assigned to the instance. (Deprecated) This property was applicable only to First Generation instances.',
        ),
        'kind?': type('string').describe('This is always `sql#instance`.'),
        'maintenanceVersion?': type('string').describe(
          'The current software version on the instance.',
        ),
        'masterInstanceName?': type('string').describe(
          'The name of the instance which will act as primary in the replication setup.',
        ),
        'maxDiskSize?': type('string').describe('The maximum disk size of the instance in bytes.'),
        'name?': type('string').describe(
          'Name of the Cloud SQL instance. This does not include the project ID.',
        ),
        'onPremisesConfiguration?': OnPremisesConfigurationSchema.describe(
          'Configuration specific to on-premises instances.',
        ),
        'outOfDiskReport?': SqlOutOfDiskReportSchema.describe(
          'This field represents the report generated by the proactive database wellness job for OutOfDisk issues. * Writers: * the proactive database wellness job for OOD. * Readers: * the proactive database wellness job',
        ),
        'primaryDnsName?': type('string').describe(
          'Output only. DEPRECATED: please use write_endpoint instead.',
        ),
        'pscServiceAttachmentLink?': type('string').describe(
          'Output only. The link to service attachment of PSC instance.',
        ),
        'region?': type('string').describe(
          'The geographical region of the Cloud SQL instance. It can be one of the [regions](https://cloud.google.com/sql/docs/mysql/locations#location-r) where Cloud SQL operates: For example, `asia-east1`, `europe-west1`, and `us-central1`. The default value is `us-central1`.',
        ),
        'replicaConfiguration?': ReplicaConfigurationSchema.describe(
          'Configuration specific to failover replicas and read replicas.',
        ),
        'replicaNames?': type('string[]').describe('The replicas of the instance.'),
        'rootPassword?': type('string').describe(
          'Initial root password. Use only on creation. You must set root passwords before you can connect to PostgreSQL instances.',
        ),
        'satisfiesPzs?': type('boolean').describe(
          'The status indicating if instance satisfiesPzs. Reserved for future use.',
        ),
        'scheduledMaintenance?': SqlScheduledMaintenanceSchema.describe(
          'The start time of any upcoming scheduled maintenance for this instance.',
        ),
        'secondaryGceZone?': type('string').describe(
          'The Compute Engine zone that the failover instance is currently serving from for a regional instance. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary/failover zone.',
        ),
        'selfLink?': type('string').describe('The URI of this resource.'),
        'serverCaCert?': SslCertSchema.describe('SSL configuration.'),
        'serviceAccountEmailAddress?': type('string').describe(
          'The service account email address assigned to the instance.\\This property is read-only.',
        ),
        'settings?': SettingsSchema.describe('The user settings.'),
        'sqlNetworkArchitecture?':
          "'SQL_NETWORK_ARCHITECTURE_UNSPECIFIED' | 'NEW_NETWORK_ARCHITECTURE' | 'OLD_NETWORK_ARCHITECTURE'",
        'state?': type(
          "'SQL_INSTANCE_STATE_UNSPECIFIED' | 'RUNNABLE' | 'SUSPENDED' | 'PENDING_DELETE' | 'PENDING_CREATE' | 'MAINTENANCE' | 'FAILED' | 'ONLINE_MAINTENANCE'",
        ).describe('The current serving state of the Cloud SQL instance.'),
        'suspensionReason?': type(
          "'SQL_SUSPENSION_REASON_UNSPECIFIED' | 'BILLING_ISSUE' | 'LEGAL_ISSUE' | 'OPERATIONAL_ISSUE' | 'KMS_KEY_ISSUE'",
        )
          .array()
          .describe('If the instance state is SUSPENDED, the reason for the suspension.'),
        'writeEndpoint?': type('string').describe(
          'Output only. The dns name of the primary instance in a replication group.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectInstancesInstance: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectInstancesInstance: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        'availableMaintenanceVersions?': type('string[]').describe(
          'Output only. List all maintenance versions applicable on the instance',
        ),
        'backendType?': type(
          "'SQL_BACKEND_TYPE_UNSPECIFIED' | 'FIRST_GEN' | 'SECOND_GEN' | 'EXTERNAL'",
        ).describe(
          'The backend type. `SECOND_GEN`: Cloud SQL database instance. `EXTERNAL`: A database server that is not managed by Google. This property is read-only; use the `tier` property in the `settings` object to determine the database type.',
        ),
        'connectionName?': type('string').describe(
          'Connection name of the Cloud SQL instance used in connection strings.',
        ),
        'createTime?': type('string').describe(
          'Output only. The time when the instance was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
        ),
        'currentDiskSize?': type('string').describe(
          'The current disk usage of the instance in bytes. This property has been deprecated. Use the "cloudsql.googleapis.com/database/disk/bytes_used" metric in Cloud Monitoring API instead. Please see [this announcement](https://groups.google.com/d/msg/google-cloud-sql-announce/I_7-F9EBhT0/BtvFtdFeAgAJ) for details.',
        ),
        'databaseInstalledVersion?': type('string').describe(
          'Output only. Stores the current database version running on the instance including minor version such as `MYSQL_8_0_18`.',
        ),
        'databaseVersion?': type
          .enumerated(
            'SQL_DATABASE_VERSION_UNSPECIFIED',
            'MYSQL_5_1',
            'MYSQL_5_5',
            'MYSQL_5_6',
            'MYSQL_5_7',
            'SQLSERVER_2017_STANDARD',
            'SQLSERVER_2017_ENTERPRISE',
            'SQLSERVER_2017_EXPRESS',
            'SQLSERVER_2017_WEB',
            'POSTGRES_9_6',
            'POSTGRES_10',
            'POSTGRES_11',
            'POSTGRES_12',
            'POSTGRES_13',
            'POSTGRES_14',
            'POSTGRES_15',
            'MYSQL_8_0',
            'MYSQL_8_0_18',
            'MYSQL_8_0_26',
            'MYSQL_8_0_27',
            'MYSQL_8_0_28',
            'MYSQL_8_0_29',
            'MYSQL_8_0_30',
            'MYSQL_8_0_31',
            'MYSQL_8_0_32',
            'MYSQL_8_0_33',
            'MYSQL_8_0_34',
            'MYSQL_8_0_35',
            'MYSQL_8_0_36',
            'SQLSERVER_2019_STANDARD',
            'SQLSERVER_2019_ENTERPRISE',
            'SQLSERVER_2019_EXPRESS',
            'SQLSERVER_2019_WEB',
            'SQLSERVER_2022_STANDARD',
            'SQLSERVER_2022_ENTERPRISE',
            'SQLSERVER_2022_EXPRESS',
            'SQLSERVER_2022_WEB',
          )
          .describe(
            'The database engine type and version. The `databaseVersion` field cannot be changed after instance creation.',
          ),
        'diskEncryptionConfiguration?': DiskEncryptionConfigurationSchema.describe(
          'Disk encryption configuration specific to an instance.',
        ),
        'diskEncryptionStatus?': DiskEncryptionStatusSchema.describe(
          'Disk encryption status specific to an instance.',
        ),
        'dnsName?': type('string').describe('Output only. The dns name of the instance.'),
        'etag?': type('string').describe(
          'This field is deprecated and will be removed from a future version of the API. Use the `settings.settingsVersion` field instead.',
        ),
        'failoverReplica?': type({
          'available?': type('boolean').describe(
            'The availability status of the failover replica. A false status indicates that the failover replica is out of sync. The primary instance can only failover to the failover replica when the status is true.',
          ),
          'name?': type('string').describe(
            "The name of the failover replica. If specified at instance creation, a failover replica is created for the instance. The name doesn't include the project ID.",
          ),
        }).describe('The name and status of the failover replica.'),
        'gceZone?': type('string').describe(
          'The Compute Engine zone that the instance is currently serving from. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary zone. WARNING: Changing this might restart the instance.',
        ),
        'instanceType?': type(
          "'SQL_INSTANCE_TYPE_UNSPECIFIED' | 'CLOUD_SQL_INSTANCE' | 'ON_PREMISES_INSTANCE' | 'READ_REPLICA_INSTANCE'",
        ).describe('The instance type.'),
        'ipAddresses?': type(IpMappingSchema)
          .array()
          .describe('The assigned IP addresses for the instance.'),
        'ipv6Address?': type('string').describe(
          'The IPv6 address assigned to the instance. (Deprecated) This property was applicable only to First Generation instances.',
        ),
        'kind?': type('string').describe('This is always `sql#instance`.'),
        'maintenanceVersion?': type('string').describe(
          'The current software version on the instance.',
        ),
        'masterInstanceName?': type('string').describe(
          'The name of the instance which will act as primary in the replication setup.',
        ),
        'maxDiskSize?': type('string').describe('The maximum disk size of the instance in bytes.'),
        'name?': type('string').describe(
          'Name of the Cloud SQL instance. This does not include the project ID.',
        ),
        'onPremisesConfiguration?': OnPremisesConfigurationSchema.describe(
          'Configuration specific to on-premises instances.',
        ),
        'outOfDiskReport?': SqlOutOfDiskReportSchema.describe(
          'This field represents the report generated by the proactive database wellness job for OutOfDisk issues. * Writers: * the proactive database wellness job for OOD. * Readers: * the proactive database wellness job',
        ),
        'primaryDnsName?': type('string').describe(
          'Output only. DEPRECATED: please use write_endpoint instead.',
        ),
        'pscServiceAttachmentLink?': type('string').describe(
          'Output only. The link to service attachment of PSC instance.',
        ),
        'region?': type('string').describe(
          'The geographical region of the Cloud SQL instance. It can be one of the [regions](https://cloud.google.com/sql/docs/mysql/locations#location-r) where Cloud SQL operates: For example, `asia-east1`, `europe-west1`, and `us-central1`. The default value is `us-central1`.',
        ),
        'replicaConfiguration?': ReplicaConfigurationSchema.describe(
          'Configuration specific to failover replicas and read replicas.',
        ),
        'replicaNames?': type('string[]').describe('The replicas of the instance.'),
        'rootPassword?': type('string').describe(
          'Initial root password. Use only on creation. You must set root passwords before you can connect to PostgreSQL instances.',
        ),
        'satisfiesPzs?': type('boolean').describe(
          'The status indicating if instance satisfiesPzs. Reserved for future use.',
        ),
        'scheduledMaintenance?': SqlScheduledMaintenanceSchema.describe(
          'The start time of any upcoming scheduled maintenance for this instance.',
        ),
        'secondaryGceZone?': type('string').describe(
          'The Compute Engine zone that the failover instance is currently serving from for a regional instance. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary/failover zone.',
        ),
        'selfLink?': type('string').describe('The URI of this resource.'),
        'serverCaCert?': SslCertSchema.describe('SSL configuration.'),
        'serviceAccountEmailAddress?': type('string').describe(
          'The service account email address assigned to the instance.\\This property is read-only.',
        ),
        'settings?': SettingsSchema.describe('The user settings.'),
        'sqlNetworkArchitecture?':
          "'SQL_NETWORK_ARCHITECTURE_UNSPECIFIED' | 'NEW_NETWORK_ARCHITECTURE' | 'OLD_NETWORK_ARCHITECTURE'",
        'state?': type(
          "'SQL_INSTANCE_STATE_UNSPECIFIED' | 'RUNNABLE' | 'SUSPENDED' | 'PENDING_DELETE' | 'PENDING_CREATE' | 'MAINTENANCE' | 'FAILED' | 'ONLINE_MAINTENANCE'",
        ).describe('The current serving state of the Cloud SQL instance.'),
        'suspensionReason?': type(
          "'SQL_SUSPENSION_REASON_UNSPECIFIED' | 'BILLING_ISSUE' | 'LEGAL_ISSUE' | 'OPERATIONAL_ISSUE' | 'KMS_KEY_ISSUE'",
        )
          .array()
          .describe('If the instance state is SUSPENDED, the reason for the suspension.'),
        'writeEndpoint?': type('string').describe(
          'Output only. The dns name of the primary instance in a replication group.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceAddServerCa: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceBackupRuns: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(BackupRunsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceBackupRuns: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        'backupKind?': type("'SQL_BACKUP_KIND_UNSPECIFIED' | 'SNAPSHOT' | 'PHYSICAL'").describe(
          'Specifies the kind of backup, PHYSICAL or DEFAULT_SNAPSHOT.',
        ),
        'description?': type('string').describe(
          'The description of this run, only applicable to on-demand backups.',
        ),
        'diskEncryptionConfiguration?': DiskEncryptionConfigurationSchema.describe(
          'Encryption configuration specific to a backup.',
        ),
        'diskEncryptionStatus?': DiskEncryptionStatusSchema.describe(
          'Encryption status specific to a backup.',
        ),
        'endTime?': type('string').describe(
          'The time the backup operation completed in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
        ),
        'enqueuedTime?': type('string').describe(
          'The time the run was enqueued in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
        ),
        'error?': OperationErrorSchema.describe(
          'Information about why the backup operation failed. This is only present if the run has the FAILED status.',
        ),
        'id?': type('string').describe(
          'The identifier for this backup run. Unique only for a specific Cloud SQL instance.',
        ),
        'kind?': type('string').describe('This is always `sql#backupRun`.'),
        'location?': type('string').describe('Location of the backups.'),
        'selfLink?': type('string').describe('The URI of this resource.'),
        'startTime?': type('string').describe(
          'The time the backup operation actually started in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
        ),
        'status?': type(
          "'SQL_BACKUP_RUN_STATUS_UNSPECIFIED' | 'ENQUEUED' | 'OVERDUE' | 'RUNNING' | 'FAILED' | 'SUCCESSFUL' | 'SKIPPED' | 'DELETION_PENDING' | 'DELETION_FAILED' | 'DELETED'",
        ).describe('The status of this run.'),
        'timeZone?': type('string').describe(
          'Backup time zone to prevent restores to an instance with a different time zone. Now relevant only for SQL Server.',
        ),
        'type?': type("'SQL_BACKUP_RUN_TYPE_UNSPECIFIED' | 'AUTOMATED' | 'ON_DEMAND'").describe(
          'The type of this run; can be either "AUTOMATED" or "ON_DEMAND" or "FINAL". This field defaults to "ON_DEMAND" and is ignored, when specified for insert requests.',
        ),
        'windowStartTime?': type('string').describe(
          'The start time of the backup window during which this the backup was attempted in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceBackupRunsId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        id: 'string',
      }),
    )
    .output(BackupRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectInstancesInstanceBackupRunsId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        id: 'string',
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceClone: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        'cloneContext?': CloneContextSchema.describe('Contains details about the clone operation.'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceConnectSettings: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        'readTime?': 'string',
      }),
    )
    .output(ConnectSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceCreateEphemeral: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        'public_key?': type('string').describe(
          'PEM encoded public key to include in the signed certificate.',
        ),
      }),
    )
    .output(SslCertSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceDatabases: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
      }),
    )
    .output(DatabasesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceDatabases: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        'charset?': type('string').describe('The Cloud SQL charset value.'),
        'collation?': type('string').describe('The Cloud SQL collation value.'),
        'etag?': type('string').describe(
          'This field is deprecated and will be removed from a future version of the API.',
        ),
        'kind?': type('string').describe('This is always `sql#database`.'),
        'name?': type('string').describe(
          'The name of the database in the Cloud SQL instance. This does not include the project ID or instance name.',
        ),
        'selfLink?': type('string').describe('The URI of this resource.'),
        'sqlserverDatabaseDetails?': SqlServerDatabaseDetailsSchema,
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceDatabasesDatabase: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        database: 'string',
      }),
    )
    .output(DatabaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsProjectInstancesInstanceDatabasesDatabase: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        database: 'string',
        'charset?': type('string').describe('The Cloud SQL charset value.'),
        'collation?': type('string').describe('The Cloud SQL collation value.'),
        'etag?': type('string').describe(
          'This field is deprecated and will be removed from a future version of the API.',
        ),
        'kind?': type('string').describe('This is always `sql#database`.'),
        'name?': type('string').describe(
          'The name of the database in the Cloud SQL instance. This does not include the project ID or instance name.',
        ),
        'selfLink?': type('string').describe('The URI of this resource.'),
        'sqlserverDatabaseDetails?': SqlServerDatabaseDetailsSchema,
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectInstancesInstanceDatabasesDatabase: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        database: 'string',
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectInstancesInstanceDatabasesDatabase: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        database: 'string',
        'charset?': type('string').describe('The Cloud SQL charset value.'),
        'collation?': type('string').describe('The Cloud SQL collation value.'),
        'etag?': type('string').describe(
          'This field is deprecated and will be removed from a future version of the API.',
        ),
        'kind?': type('string').describe('This is always `sql#database`.'),
        'name?': type('string').describe(
          'The name of the database in the Cloud SQL instance. This does not include the project ID or instance name.',
        ),
        'selfLink?': type('string').describe('The URI of this resource.'),
        'sqlserverDatabaseDetails?': SqlServerDatabaseDetailsSchema,
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceDemote: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        'demoteContext?': DemoteContextSchema.describe(
          'Required. Contains details about the demote operation.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceDemoteMaster: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        'demoteMasterContext?': DemoteMasterContextSchema.describe(
          'Contains details about the demoteMaster operation.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceExport: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        'exportContext?': ExportContextSchema.describe(
          'Contains details about the export operation.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceFailover: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        'failoverContext?': FailoverContextSchema.describe('Failover Context.'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceGetDiskShrinkConfig: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
      }),
    )
    .output(SqlInstancesGetDiskShrinkConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceGetLatestRecoveryTime: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
      }),
    )
    .output(SqlInstancesGetLatestRecoveryTimeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceImport: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        'importContext?': ImportContextSchema.describe(
          'Contains details about the import operation.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceListServerCas: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
      }),
    )
    .output(InstancesListServerCasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstancePerformDiskShrink: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        'targetSizeGb?': type('string').describe('The target disk shrink size in GigaBytes.'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstancePromoteReplica: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        'failover?': 'boolean',
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceReencrypt: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        'backupReencryptionConfig?': BackupReencryptionConfigSchema.describe(
          'Configuration specific to backup re-encryption',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceRescheduleMaintenance: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        'reschedule?': RescheduleSchema.describe(
          'Required. The type of the reschedule the user wants.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceResetReplicaSize: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceResetSslConfig: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceRestart: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceRestoreBackup: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        'restoreBackupContext?': RestoreBackupContextSchema.describe(
          'Parameters required to perform the restore backup operation.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceRotateServerCa: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        'rotateServerCaContext?': RotateServerCaContextSchema.describe(
          'Contains details about the rotate server CA operation.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceSslCerts: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
      }),
    )
    .output(SslCertsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceSslCerts: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        'commonName?': type('string').describe(
          'User supplied name. Must be a distinct name from the other certificates for this instance.',
        ),
      }),
    )
    .output(SslCertsInsertResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceSslCertsSha1Fingerprint: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        sha1Fingerprint: 'string',
      }),
    )
    .output(SslCertSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectInstancesInstanceSslCertsSha1Fingerprint: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        sha1Fingerprint: 'string',
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceStartExternalSync: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        'mysqlSyncConfig?': MySqlSyncConfigSchema.describe(
          'MySQL-specific settings for start external sync.',
        ),
        'skipVerification?': type('boolean').describe(
          'Whether to skip the verification step (VESS).',
        ),
        'syncMode?': type("'EXTERNAL_SYNC_MODE_UNSPECIFIED' | 'ONLINE' | 'OFFLINE'").describe(
          'External sync mode.',
        ),
        'syncParallelLevel?': type(
          "'EXTERNAL_SYNC_PARALLEL_LEVEL_UNSPECIFIED' | 'MIN' | 'OPTIMAL' | 'MAX'",
        ).describe(
          'Optional. Parallel level for initial data sync. Currently only applicable for MySQL.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceStartReplica: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceStopReplica: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceSwitchover: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        'dbTimeout?': 'string',
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceTruncateLog: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        'truncateLogContext?': TruncateLogContextSchema.describe(
          'Contains details about the truncate log operation.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceUsers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
      }),
    )
    .output(UsersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsProjectInstancesInstanceUsers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        'host?': 'string',
        'name?': 'string',
        'dualPasswordType?': type(
          "'DUAL_PASSWORD_TYPE_UNSPECIFIED' | 'NO_MODIFY_DUAL_PASSWORD' | 'NO_DUAL_PASSWORD' | 'DUAL_PASSWORD'",
        ).describe('Dual password status for the user.'),
        'etag?': type('string').describe(
          'This field is deprecated and will be removed from a future version of the API.',
        ),
        'kind?': type('string').describe('This is always `sql#user`.'),
        'password?': type('string').describe('The password for the user.'),
        'passwordPolicy?': UserPasswordValidationPolicySchema.describe(
          'User level password validation policy.',
        ),
        'sqlserverUserDetails?': SqlServerUserDetailsSchema,
        'type?': type(
          "'BUILT_IN' | 'CLOUD_IAM_USER' | 'CLOUD_IAM_SERVICE_ACCOUNT' | 'CLOUD_IAM_GROUP' | 'CLOUD_IAM_GROUP_USER' | 'CLOUD_IAM_GROUP_SERVICE_ACCOUNT'",
        ).describe(
          "The user type. It determines the method to authenticate the user during login. The default is the database's built-in user type.",
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceUsers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        'dualPasswordType?': type(
          "'DUAL_PASSWORD_TYPE_UNSPECIFIED' | 'NO_MODIFY_DUAL_PASSWORD' | 'NO_DUAL_PASSWORD' | 'DUAL_PASSWORD'",
        ).describe('Dual password status for the user.'),
        'etag?': type('string').describe(
          'This field is deprecated and will be removed from a future version of the API.',
        ),
        'host?': type('string').describe(
          "Optional. The host from which the user can connect. For `insert` operations, host defaults to an empty string. For `update` operations, host is specified as part of the request URL. The host name cannot be updated after insertion. For a MySQL instance, it's required; for a PostgreSQL or SQL Server instance, it's optional.",
        ),
        'kind?': type('string').describe('This is always `sql#user`.'),
        'name?': type('string').describe(
          'The name of the user in the Cloud SQL instance. Can be omitted for `update` because it is already specified in the URL.',
        ),
        'password?': type('string').describe('The password for the user.'),
        'passwordPolicy?': UserPasswordValidationPolicySchema.describe(
          'User level password validation policy.',
        ),
        'sqlserverUserDetails?': SqlServerUserDetailsSchema,
        'type?': type(
          "'BUILT_IN' | 'CLOUD_IAM_USER' | 'CLOUD_IAM_SERVICE_ACCOUNT' | 'CLOUD_IAM_GROUP' | 'CLOUD_IAM_GROUP_USER' | 'CLOUD_IAM_GROUP_SERVICE_ACCOUNT'",
        ).describe(
          "The user type. It determines the method to authenticate the user during login. The default is the database's built-in user type.",
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectInstancesInstanceUsers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        'host?': 'string',
        'name?': 'string',
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectInstancesInstanceUsersName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        name: 'string',
        'host?': 'string',
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceVerifyExternalSyncSettings: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        'mysqlSyncConfig?': MySqlSyncConfigSchema.describe(
          'Optional. MySQL-specific settings for start external sync.',
        ),
        'syncMode?': type("'EXTERNAL_SYNC_MODE_UNSPECIFIED' | 'ONLINE' | 'OFFLINE'").describe(
          'External sync mode',
        ),
        'verifyConnectionOnly?': type('boolean').describe(
          'Flag to enable verifying connection only',
        ),
        'verifyReplicationOnly?': type('boolean').describe(
          'Optional. Flag to verify settings required by replication setup only',
        ),
      }),
    )
    .output(SqlInstancesVerifyExternalSyncSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectInstancesInstanceGenerateEphemeralCert: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        instance: 'string',
        'public_key?': type('string').describe(
          'PEM encoded public key to include in the signed certificate.',
        ),
        'readTime?': type('string').describe(
          'Optional. Optional snapshot read timestamp to trade freshness for performance.',
        ),
        'validDuration?': type('string').describe(
          'Optional. If set, it will contain the cert valid duration.',
        ),
      }),
    )
    .output(GenerateEphemeralCertResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectOperations: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        'instance?': 'string',
        'maxResults?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(OperationsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectOperationsOperation: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        operation: 'string',
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectOperationsOperationCancel: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
        operation: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectTiers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        project: 'string',
      }),
    )
    .output(TiersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
