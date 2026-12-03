import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AclEntrySchema = Schema.Struct({
  expirationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time when this access control entry expires in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#aclEntry`.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. A label to identify this entry.' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The allowlisted value for the access control list.' }),
  ),
}).annotate({ description: 'An entry for an Access Control list.' })

export type AclEntry = Schema.Schema.Type<typeof AclEntrySchema>

export const AdvancedMachineFeaturesSchema = Schema.Struct({
  threadsPerCore: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of threads per physical core.',
    }),
  ),
}).annotate({ description: 'Specifies options for controlling advanced machine features.' })

export type AdvancedMachineFeatures = Schema.Schema.Type<typeof AdvancedMachineFeaturesSchema>

export const ApiWarningSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Literals([
      'SQL_API_WARNING_CODE_UNSPECIFIED',
      'REGION_UNREACHABLE',
      'MAX_RESULTS_EXCEEDS_LIMIT',
      'COMPROMISED_CREDENTIALS',
      'INTERNAL_STATE_FAILURE',
    ]).annotate({ description: 'Code to uniquely identify the warning type.' }),
  ),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'The warning message.' })),
  region: Schema.optionalKey(
    Schema.String.annotate({ description: 'The region name for REGION_UNREACHABLE warning.' }),
  ),
}).annotate({ description: 'An Admin API warning message.' })

export type ApiWarning = Schema.Schema.Type<typeof ApiWarningSchema>

export const BackupRetentionSettingsSchema = Schema.Struct({
  retainedBackups: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Depending on the value of retention_unit, this is used to determine if a backup needs to be deleted. If retention_unit is 'COUNT', we will retain this many backups.",
    }),
  ),
  retentionUnit: Schema.optionalKey(
    Schema.Literals(['RETENTION_UNIT_UNSPECIFIED', 'COUNT']).annotate({
      description: "The unit that 'retained_backups' represents.",
    }),
  ),
}).annotate({
  description:
    'We currently only support backup retention by specifying the number of backups we will retain.',
})

export type BackupRetentionSettings = Schema.Schema.Type<typeof BackupRetentionSettingsSchema>

export const BackupConfigurationSchema = Schema.Struct({
  backupRetentionSettings: Schema.optionalKey(
    BackupRetentionSettingsSchema.annotate({ description: 'Backup retention settings.' }),
  ),
  binaryLogEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '(MySQL only) Whether binary log is enabled. If backup configuration is disabled, binarylog must be disabled as well.',
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this configuration is enabled.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#backupConfiguration`.' }),
  ),
  location: Schema.optionalKey(Schema.String.annotate({ description: 'Location of the backup' })),
  pointInTimeRecoveryEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether point in time recovery is enabled.' }),
  ),
  replicationLogArchivingEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Reserved for future use.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Start time for the daily backup configuration in UTC timezone in the 24 hour format - `HH:MM`.',
    }),
  ),
  transactionLogRetentionDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of days of transaction logs we retain for point in time restore, from 1-7.',
    }),
  ),
}).annotate({ description: 'Database instance backup configuration.' })

export type BackupConfiguration = Schema.Schema.Type<typeof BackupConfigurationSchema>

export const BackupContextSchema = Schema.Struct({
  backupId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identifier of the backup.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#backupContext`.' }),
  ),
}).annotate({ description: 'Backup context.' })

export type BackupContext = Schema.Schema.Type<typeof BackupContextSchema>

export const BackupReencryptionConfigSchema = Schema.Struct({
  backupLimit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Backup re-encryption limit' }),
  ),
  backupType: Schema.optionalKey(
    Schema.Literals(['BACKUP_TYPE_UNSPECIFIED', 'AUTOMATED', 'ON_DEMAND']).annotate({
      description: 'Type of backups users want to re-encrypt.',
    }),
  ),
}).annotate({ description: 'Backup Reencryption Config' })

export type BackupReencryptionConfig = Schema.Schema.Type<typeof BackupReencryptionConfigSchema>

export const DiskEncryptionConfigurationSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#diskEncryptionConfiguration`.' }),
  ),
  kmsKeyName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Resource name of KMS key for disk encryption' }),
  ),
}).annotate({ description: 'Disk encryption configuration for an instance.' })

export type DiskEncryptionConfiguration = Schema.Schema.Type<
  typeof DiskEncryptionConfigurationSchema
>

export const DiskEncryptionStatusSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#diskEncryptionStatus`.' }),
  ),
  kmsKeyVersionName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'KMS key version used to encrypt the Cloud SQL instance resource',
    }),
  ),
}).annotate({ description: 'Disk encryption status for an instance.' })

export type DiskEncryptionStatus = Schema.Schema.Type<typeof DiskEncryptionStatusSchema>

export const OperationErrorSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifies the specific error that occurred.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#operationError`.' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Additional information about the error encountered.' }),
  ),
}).annotate({ description: 'Database instance operation error.' })

export type OperationError = Schema.Schema.Type<typeof OperationErrorSchema>

export const BackupRunSchema = Schema.Struct({
  backupKind: Schema.optionalKey(
    Schema.Literals(['SQL_BACKUP_KIND_UNSPECIFIED', 'SNAPSHOT', 'PHYSICAL']).annotate({
      description: 'Specifies the kind of backup, PHYSICAL or DEFAULT_SNAPSHOT.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of this run, only applicable to on-demand backups.',
    }),
  ),
  diskEncryptionConfiguration: Schema.optionalKey(
    DiskEncryptionConfigurationSchema.annotate({
      description: 'Encryption configuration specific to a backup.',
    }),
  ),
  diskEncryptionStatus: Schema.optionalKey(
    DiskEncryptionStatusSchema.annotate({ description: 'Encryption status specific to a backup.' }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time the backup operation completed in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
    }),
  ),
  enqueuedTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time the run was enqueued in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
    }),
  ),
  error: Schema.optionalKey(
    OperationErrorSchema.annotate({
      description:
        'Information about why the backup operation failed. This is only present if the run has the FAILED status.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier for this backup run. Unique only for a specific Cloud SQL instance.',
    }),
  ),
  instance: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the database instance.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#backupRun`.' }),
  ),
  location: Schema.optionalKey(Schema.String.annotate({ description: 'Location of the backups.' })),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URI of this resource.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time the backup operation actually started in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'SQL_BACKUP_RUN_STATUS_UNSPECIFIED',
      'ENQUEUED',
      'OVERDUE',
      'RUNNING',
      'FAILED',
      'SUCCESSFUL',
      'SKIPPED',
      'DELETION_PENDING',
      'DELETION_FAILED',
      'DELETED',
    ]).annotate({ description: 'The status of this run.' }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Backup time zone to prevent restores to an instance with a different time zone. Now relevant only for SQL Server.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['SQL_BACKUP_RUN_TYPE_UNSPECIFIED', 'AUTOMATED', 'ON_DEMAND']).annotate({
      description:
        'The type of this run; can be either "AUTOMATED" or "ON_DEMAND" or "FINAL". This field defaults to "ON_DEMAND" and is ignored, when specified for insert requests.',
    }),
  ),
  windowStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The start time of the backup window during which this the backup was attempted in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
    }),
  ),
}).annotate({ description: 'A BackupRun resource.' })

export type BackupRun = Schema.Schema.Type<typeof BackupRunSchema>

export const BackupRunsListResponseSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(BackupRunSchema).annotate({
      description: 'A list of backup runs in reverse chronological order of the enqueued time.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#backupRunsList`.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
    }),
  ),
}).annotate({ description: 'Backup run list results.' })

export type BackupRunsListResponse = Schema.Schema.Type<typeof BackupRunsListResponseSchema>

export const BinLogCoordinatesSchema = Schema.Struct({
  binLogFileName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the binary log file for a Cloud SQL instance.',
    }),
  ),
  binLogPosition: Schema.optionalKey(
    Schema.String.annotate({ description: 'Position (offset) within the binary log file.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#binLogCoordinates`.' }),
  ),
}).annotate({ description: 'Binary log coordinates.' })

export type BinLogCoordinates = Schema.Schema.Type<typeof BinLogCoordinatesSchema>

export const CloneContextSchema = Schema.Struct({
  allocatedIpRange: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the allocated ip range for the private ip Cloud SQL instance. For example: "google-managed-services-default". If set, the cloned instance ip will be created in the allocated range. The range name must comply with [RFC 1035](https://tools.ietf.org/html/rfc1035). Specifically, the name must be 1-63 characters long and match the regular expression [a-z]([-a-z0-9]*[a-z0-9])?. Reserved for future use.',
    }),
  ),
  binLogCoordinates: Schema.optionalKey(
    BinLogCoordinatesSchema.annotate({
      description:
        'Binary log coordinates, if specified, identify the position up to which the source instance is cloned. If not specified, the source instance is cloned up to the most recent binary log coordinates.',
    }),
  ),
  databaseNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        '(SQL Server only) Clone only the specified databases from the source instance. Clone all databases if empty.',
    }),
  ),
  destinationInstanceName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the Cloud SQL instance to be created as a clone.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#cloneContext`.' }),
  ),
  pitrTimestampMs: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reserved for future use.' }),
  ),
  pointInTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Timestamp, if specified, identifies the time to which the source instance is cloned.',
    }),
  ),
  preferredZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. (Point-in-time recovery for PostgreSQL only) Clone to an instance in the specified zone. If no zone is specified, clone to the same zone as the source instance.',
    }),
  ),
}).annotate({ description: 'Database instance clone context.' })

export type CloneContext = Schema.Schema.Type<typeof CloneContextSchema>

export const IpMappingSchema = Schema.Struct({
  ipAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'The IP address assigned.' }),
  ),
  timeToRetire: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The due time for this IP to be retired in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`. This field is only available when the IP is scheduled to be retired.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'SQL_IP_ADDRESS_TYPE_UNSPECIFIED',
      'PRIMARY',
      'OUTGOING',
      'PRIVATE',
      'MIGRATED_1ST_GEN',
    ]).annotate({
      description:
        'The type of this IP address. A `PRIMARY` address is a public address that can accept incoming connections. A `PRIVATE` address is a private address that can accept incoming connections. An `OUTGOING` address is the source address of connections originating from the instance, if supported.',
    }),
  ),
}).annotate({ description: 'Database instance IP mapping' })

export type IpMapping = Schema.Schema.Type<typeof IpMappingSchema>

export const SslCertSchema = Schema.Struct({
  cert: Schema.optionalKey(Schema.String.annotate({ description: 'PEM representation.' })),
  certSerialNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Serial number, as extracted from the certificate.' }),
  ),
  commonName: Schema.optionalKey(
    Schema.String.annotate({ description: 'User supplied name. Constrained to [a-zA-Z.-_ ]+.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time when the certificate was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`',
    }),
  ),
  expirationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time when the certificate expires in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
    }),
  ),
  instance: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the database instance.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#sslCert`.' }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URI of this resource.' }),
  ),
  sha1Fingerprint: Schema.optionalKey(Schema.String.annotate({ description: 'Sha1 Fingerprint.' })),
}).annotate({ description: 'SslCerts Resource' })

export type SslCert = Schema.Schema.Type<typeof SslCertSchema>

export const ConnectSettingsSchema = Schema.Struct({
  backendType: Schema.optionalKey(
    Schema.Literals([
      'SQL_BACKEND_TYPE_UNSPECIFIED',
      'FIRST_GEN',
      'SECOND_GEN',
      'EXTERNAL',
    ]).annotate({
      description:
        '`SECOND_GEN`: Cloud SQL database instance. `EXTERNAL`: A database server that is not managed by Google. This property is read-only; use the `tier` property in the `settings` object to determine the database type.',
    }),
  ),
  databaseVersion: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'The database engine type and version. The `databaseVersion` field cannot be changed after instance creation. MySQL instances: `MYSQL_8_0`, `MYSQL_5_7` (default), or `MYSQL_5_6`. PostgreSQL instances: `POSTGRES_9_6`, `POSTGRES_10`, `POSTGRES_11`, `POSTGRES_12` (default), `POSTGRES_13`, or `POSTGRES_14`. SQL Server instances: `SQLSERVER_2017_STANDARD` (default), `SQLSERVER_2017_ENTERPRISE`, `SQLSERVER_2017_EXPRESS`, `SQLSERVER_2017_WEB`, `SQLSERVER_2019_STANDARD`, `SQLSERVER_2019_ENTERPRISE`, `SQLSERVER_2019_EXPRESS`, or `SQLSERVER_2019_WEB`.',
    }),
  ),
  dnsName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The dns name of the instance.' }),
  ),
  ipAddresses: Schema.optionalKey(
    Schema.Array(IpMappingSchema).annotate({
      description: 'The assigned IP addresses for the instance.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#connectSettings`.' }),
  ),
  pscEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether PSC connectivity is enabled for this instance.',
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The cloud region for the instance. For example, `us-central1`, `europe-west1`. The region cannot be changed after instance creation.',
    }),
  ),
  serverCaCert: Schema.optionalKey(SslCertSchema.annotate({ description: 'SSL configuration.' })),
}).annotate({ description: 'Connect settings retrieval response.' })

export type ConnectSettings = Schema.Schema.Type<typeof ConnectSettingsSchema>

export const DataCacheConfigSchema = Schema.Struct({
  dataCacheEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether data cache is enabled for the instance.' }),
  ),
}).annotate({ description: 'Data cache configurations.' })

export type DataCacheConfig = Schema.Schema.Type<typeof DataCacheConfigSchema>

export const SqlServerDatabaseDetailsSchema = Schema.Struct({
  compatibilityLevel: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The version of SQL Server with which the database is to be made compatible',
    }),
  ),
  recoveryModel: Schema.optionalKey(
    Schema.String.annotate({ description: 'The recovery model of a SQL Server database' }),
  ),
}).annotate({ description: 'Represents a Sql Server database on the Cloud SQL instance.' })

export type SqlServerDatabaseDetails = Schema.Schema.Type<typeof SqlServerDatabaseDetailsSchema>

export const DatabaseSchema = Schema.Struct({
  charset: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Cloud SQL charset value.' }),
  ),
  collation: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Cloud SQL collation value.' }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This field is deprecated and will be removed from a future version of the API.',
    }),
  ),
  instance: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the Cloud SQL instance. This does not include the project ID.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#database`.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the database in the Cloud SQL instance. This does not include the project ID or instance name.',
    }),
  ),
  project: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The project ID of the project containing the Cloud SQL database. The Google apps domain is prefixed if applicable.',
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URI of this resource.' }),
  ),
  sqlserverDatabaseDetails: Schema.optionalKey(SqlServerDatabaseDetailsSchema),
}).annotate({ description: 'Represents a SQL database on the Cloud SQL instance.' })

export type Database = Schema.Schema.Type<typeof DatabaseSchema>

export const DatabaseFlagsSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the flag. These flags are passed at instance startup, so include both server options and system variables. Flags are specified with underscores, not hyphens. For more information, see [Configuring Database Flags](https://cloud.google.com/sql/docs/mysql/flags) in the Cloud SQL documentation.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value of the flag. Boolean flags are set to `on` for true and `off` for false. This field must be omitted if the flag doesn't take a value.",
    }),
  ),
}).annotate({ description: 'Database flags for Cloud SQL instances.' })

export type DatabaseFlags = Schema.Schema.Type<typeof DatabaseFlagsSchema>

export const InstanceReferenceSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the Cloud SQL instance being referenced. This does not include the project ID.',
    }),
  ),
  project: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The project ID of the Cloud SQL instance being referenced. The default is the same project ID as the instance references it.',
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The region of the Cloud SQL instance being referenced.',
    }),
  ),
}).annotate({ description: 'Reference to another Cloud SQL instance.' })

export type InstanceReference = Schema.Schema.Type<typeof InstanceReferenceSchema>

export const OnPremisesConfigurationSchema = Schema.Struct({
  caCertificate: Schema.optionalKey(
    Schema.String.annotate({
      description: "PEM representation of the trusted CA's x509 certificate.",
    }),
  ),
  clientCertificate: Schema.optionalKey(
    Schema.String.annotate({
      description: "PEM representation of the replica's x509 certificate.",
    }),
  ),
  clientKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "PEM representation of the replica's private key. The corresponsing public key is encoded in the client's certificate.",
    }),
  ),
  dumpFilePath: Schema.optionalKey(
    Schema.String.annotate({ description: 'The dump file to create the Cloud SQL replica.' }),
  ),
  hostPort: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The host and port of the on-premises instance in host:port format',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#onPremisesConfiguration`.' }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({ description: 'The password for connecting to on-premises instance.' }),
  ),
  sourceInstance: Schema.optionalKey(
    InstanceReferenceSchema.annotate({
      description: 'The reference to Cloud SQL instance if the source is Cloud SQL.',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'The username for connecting to on-premises instance.' }),
  ),
}).annotate({ description: 'On-premises instance configuration.' })

export type OnPremisesConfiguration = Schema.Schema.Type<typeof OnPremisesConfigurationSchema>

export const SqlOutOfDiskReportSchema = Schema.Struct({
  sqlMinRecommendedIncreaseSizeGb: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The minimum recommended increase size in GigaBytes This field is consumed by the frontend * Writers: * the proactive database wellness job for OOD. * Readers:',
    }),
  ),
  sqlOutOfDiskState: Schema.optionalKey(
    Schema.Literals(['SQL_OUT_OF_DISK_STATE_UNSPECIFIED', 'NORMAL', 'SOFT_SHUTDOWN']).annotate({
      description:
        'This field represents the state generated by the proactive database wellness job for OutOfDisk issues. * Writers: * the proactive database wellness job for OOD. * Readers: * the proactive database wellness job',
    }),
  ),
}).annotate({
  description: 'This message wraps up the information written by out-of-disk detection job.',
})

export type SqlOutOfDiskReport = Schema.Schema.Type<typeof SqlOutOfDiskReportSchema>

export const MySqlReplicaConfigurationSchema = Schema.Struct({
  caCertificate: Schema.optionalKey(
    Schema.String.annotate({
      description: "PEM representation of the trusted CA's x509 certificate.",
    }),
  ),
  clientCertificate: Schema.optionalKey(
    Schema.String.annotate({
      description: "PEM representation of the replica's x509 certificate.",
    }),
  ),
  clientKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "PEM representation of the replica's private key. The corresponsing public key is encoded in the client's certificate.",
    }),
  ),
  connectRetryInterval: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: "Seconds to wait between connect retries. MySQL's default is 60 seconds.",
    }),
  ),
  dumpFilePath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Path to a SQL dump file in Google Cloud Storage from which the replica instance is to be created. The URI is in the form gs://bucketName/fileName. Compressed gzip files (.gz) are also supported. Dumps have the binlog co-ordinates from which replication begins. This can be accomplished by setting --master-data to 1 when using mysqldump.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#mysqlReplicaConfiguration`.' }),
  ),
  masterHeartbeatPeriod: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Interval in milliseconds between replication heartbeats.',
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({ description: 'The password for the replication connection.' }),
  ),
  sslCipher: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A list of permissible ciphers to use for SSL encryption.',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'The username for the replication connection.' }),
  ),
  verifyServerCertificate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether or not to check the primary instance's Common Name value in the certificate that it sends during the SSL handshake.",
    }),
  ),
}).annotate({ description: 'Read-replica configuration specific to MySQL databases.' })

export type MySqlReplicaConfiguration = Schema.Schema.Type<typeof MySqlReplicaConfigurationSchema>

export const ReplicaConfigurationSchema = Schema.Struct({
  cascadableReplica: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Specifies if a SQL Server replica is a cascadable replica. A cascadable replica is a SQL Server cross region replica that supports replica(s) under it.',
    }),
  ),
  failoverTarget: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Specifies if the replica is the failover target. If the field is set to `true`, the replica will be designated as a failover replica. In case the primary instance fails, the replica instance will be promoted as the new primary instance. Only one replica can be specified as failover target, and the replica has to be in different zone with the primary instance.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#replicaConfiguration`.' }),
  ),
  mysqlReplicaConfiguration: Schema.optionalKey(
    MySqlReplicaConfigurationSchema.annotate({
      description:
        'MySQL specific configuration when replicating from a MySQL on-premises primary instance. Replication configuration information such as the username, password, certificates, and keys are not stored in the instance metadata. The configuration information is used only to set up the replication connection and is stored by MySQL in a file named `master.info` in the data directory.',
    }),
  ),
}).annotate({ description: 'Read-replica configuration for connecting to the primary instance.' })

export type ReplicaConfiguration = Schema.Schema.Type<typeof ReplicaConfigurationSchema>

export const SqlScheduledMaintenanceSchema = Schema.Struct({
  canDefer: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaDeprecated: true })),
  canReschedule: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If the scheduled maintenance can be rescheduled.' }),
  ),
  scheduleDeadlineTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Maintenance cannot be rescheduled to start beyond this deadline.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The start time of any upcoming scheduled maintenance for this instance.',
    }),
  ),
}).annotate({ description: 'Any scheduled maintenance for this instance.' })

export type SqlScheduledMaintenance = Schema.Schema.Type<typeof SqlScheduledMaintenanceSchema>

export const SqlActiveDirectoryConfigSchema = Schema.Struct({
  domain: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the domain (e.g., mydomain.com).' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always sql#activeDirectoryConfig.' }),
  ),
}).annotate({
  description: 'Active Directory configuration, relevant only for Cloud SQL for SQL Server.',
})

export type SqlActiveDirectoryConfig = Schema.Schema.Type<typeof SqlActiveDirectoryConfigSchema>

export const DenyMaintenancePeriodSchema = Schema.Struct({
  endDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '"deny maintenance period" end date. If the year of the end date is empty, the year of the start date also must be empty. In this case, it means the no maintenance interval recurs every year. The date is in format yyyy-mm-dd i.e., 2020-11-01, or mm-dd, i.e., 11-01',
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '"deny maintenance period" start date. If the year of the start date is empty, the year of the end date also must be empty. In this case, it means the deny maintenance period recurs every year. The date is in format yyyy-mm-dd i.e., 2020-11-01, or mm-dd, i.e., 11-01',
    }),
  ),
  time: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time in UTC when the "deny maintenance period" starts on start_date and ends on end_date. The time is in format: HH:mm:SS, i.e., 00:00:00',
    }),
  ),
}).annotate({
  description:
    'Deny maintenance Periods. This specifies a date range during when all CSA rollout will be denied.',
})

export type DenyMaintenancePeriod = Schema.Schema.Type<typeof DenyMaintenancePeriodSchema>

export const InsightsConfigSchema = Schema.Struct({
  queryInsightsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether Query Insights feature is enabled.' }),
  ),
  queryPlansPerMinute: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of query execution plans captured by Insights per minute for all queries combined. Default is 5.',
    }),
  ),
  queryStringLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Maximum query length stored in bytes. Default value: 1024 bytes. Range: 256-4500 bytes. Query length more than this field value will be truncated to this value. When unset, query length will be the default value. Changing query length will restart the database.',
    }),
  ),
  recordApplicationTags: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether Query Insights will record application tags from query when enabled.',
    }),
  ),
  recordClientAddress: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether Query Insights will record client address when enabled.',
    }),
  ),
}).annotate({
  description:
    'Insights configuration. This specifies when Cloud SQL Insights feature is enabled and optional configuration.',
})

export type InsightsConfig = Schema.Schema.Type<typeof InsightsConfigSchema>

export const PscConfigSchema = Schema.Struct({
  allowedConsumerProjects: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. The list of consumer projects that are allow-listed for PSC connections to this instance. This instance can be connected to with PSC from any network in these projects. Each consumer project in this list may be represented by a project number (numeric) or by a project id (alphanumeric).',
    }),
  ),
  pscEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether PSC connectivity is enabled for this instance.',
    }),
  ),
}).annotate({ description: 'PSC settings for a Cloud SQL instance.' })

export type PscConfig = Schema.Schema.Type<typeof PscConfigSchema>

export const IpConfigurationSchema = Schema.Struct({
  allocatedIpRange: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the allocated ip range for the private ip Cloud SQL instance. For example: "google-managed-services-default". If set, the instance ip will be created in the allocated range. The range name must comply with [RFC 1035](https://tools.ietf.org/html/rfc1035). Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?.`',
    }),
  ),
  authorizedNetworks: Schema.optionalKey(
    Schema.Array(AclEntrySchema).annotate({
      description:
        "The list of external networks that are allowed to connect to the instance using the IP. In 'CIDR' notation, also known as 'slash' notation (for example: `157.197.200.0/24`).",
    }),
  ),
  enablePrivatePathForGoogleCloudServices: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Controls connectivity to private IP instances from Google services, such as BigQuery.',
    }),
  ),
  ipv4Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the instance is assigned a public IP address or not.',
    }),
  ),
  privateNetwork: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource link for the VPC network from which the Cloud SQL instance is accessible for private IP. For example, `/projects/myProject/global/networks/default`. This setting can be updated, but it cannot be removed after it is set.',
    }),
  ),
  pscConfig: Schema.optionalKey(
    PscConfigSchema.annotate({ description: 'PSC settings for this instance.' }),
  ),
  requireSsl: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Use `ssl_mode` instead for MySQL and PostgreSQL. SQL Server uses this flag. Whether SSL/TLS connections over IP are enforced. If set to false, then allow both non-SSL/non-TLS and SSL/TLS connections. For SSL/TLS connections, the client certificate won't be verified. If set to true, then only allow connections encrypted with SSL/TLS and with valid client certificates. If you want to enforce SSL/TLS without enforcing the requirement for valid client certificates, then use the `ssl_mode` flag instead of the `require_ssl` flag.",
    }),
  ),
  sslMode: Schema.optionalKey(
    Schema.Literals([
      'SSL_MODE_UNSPECIFIED',
      'ALLOW_UNENCRYPTED_AND_ENCRYPTED',
      'ENCRYPTED_ONLY',
      'TRUSTED_CLIENT_CERTIFICATE_REQUIRED',
    ]).annotate({
      description:
        'Specify how SSL/TLS is enforced in database connections. MySQL and PostgreSQL use the `ssl_mode` flag. If you must use the `require_ssl` flag for backward compatibility, then only the following value pairs are valid: * `ssl_mode=ALLOW_UNENCRYPTED_AND_ENCRYPTED` and `require_ssl=false` * `ssl_mode=ENCRYPTED_ONLY` and `require_ssl=false` * `ssl_mode=TRUSTED_CLIENT_CERTIFICATE_REQUIRED` and `require_ssl=true` The value of `ssl_mode` gets priority over the value of `require_ssl`. For example, for the pair `ssl_mode=ENCRYPTED_ONLY` and `require_ssl=false`, the `ssl_mode=ENCRYPTED_ONLY` means only accept SSL connections, while the `require_ssl=false` means accept both non-SSL and SSL connections. MySQL and PostgreSQL databases respect `ssl_mode` in this case and accept only SSL connections. SQL Server uses the `require_ssl` flag. You can set the value for this flag to `true` or `false`.',
    }),
  ),
}).annotate({ description: 'IP Management configuration.' })

export type IpConfiguration = Schema.Schema.Type<typeof IpConfigurationSchema>

export const LocationPreferenceSchema = Schema.Struct({
  followGaeApplication: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The App Engine application to follow, it must be in the same region as the Cloud SQL instance. WARNING: Changing this might restart the instance.',
      jsonSchemaDeprecated: true,
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#locationPreference`.' }),
  ),
  secondaryZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The preferred Compute Engine zone for the secondary/failover (for example: us-central1-a, us-central1-b, etc.). To disable this field, set it to 'no_secondary_zone'.",
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The preferred Compute Engine zone (for example: us-central1-a, us-central1-b, etc.). WARNING: Changing this might restart the instance.',
    }),
  ),
}).annotate({
  description:
    'Preferred location. This specifies where a Cloud SQL instance is located. Note that if the preferred location is not available, the instance will be located as close as possible within the region. Only one location may be specified.',
})

export type LocationPreference = Schema.Schema.Type<typeof LocationPreferenceSchema>

export const MaintenanceWindowSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'day of week (1-7), starting on Monday.',
    }),
  ),
  hour: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'hour of day - 0 to 23.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#maintenanceWindow`.' }),
  ),
  updateTrack: Schema.optionalKey(
    Schema.Literals(['SQL_UPDATE_TRACK_UNSPECIFIED', 'canary', 'stable', 'week5']).annotate({
      description:
        'Maintenance timing setting: `canary` (Earlier) or `stable` (Later). [Learn more](https://cloud.google.com/sql/docs/mysql/instance-settings#maintenance-timing-2ndgen).',
    }),
  ),
}).annotate({
  description:
    'Maintenance window. This specifies when a Cloud SQL instance is restarted for system maintenance purposes.',
})

export type MaintenanceWindow = Schema.Schema.Type<typeof MaintenanceWindowSchema>

export const PasswordValidationPolicySchema = Schema.Struct({
  complexity: Schema.optionalKey(
    Schema.Literals(['COMPLEXITY_UNSPECIFIED', 'COMPLEXITY_DEFAULT']).annotate({
      description: 'The complexity of the password.',
    }),
  ),
  disallowCompromisedCredentials: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'This field is deprecated and will be removed in a future version of the API.',
      jsonSchemaDeprecated: true,
    }),
  ),
  disallowUsernameSubstring: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Disallow username as a part of the password.' }),
  ),
  enablePasswordPolicy: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the password policy is enabled or not.' }),
  ),
  minLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Minimum number of characters allowed.',
    }),
  ),
  passwordChangeInterval: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Minimum interval after which the password can be changed. This flag is only supported for PostgreSQL.',
    }),
  ),
  reuseInterval: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of previous passwords that cannot be reused.',
    }),
  ),
}).annotate({ description: 'Database instance local user password validation policy' })

export type PasswordValidationPolicy = Schema.Schema.Type<typeof PasswordValidationPolicySchema>

export const SqlServerAuditConfigSchema = Schema.Struct({
  bucket: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the destination bucket (e.g., gs://mybucket).',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always sql#sqlServerAuditConfig' }),
  ),
  retentionInterval: Schema.optionalKey(
    Schema.String.annotate({ description: 'How long to keep generated audit files.' }),
  ),
  uploadInterval: Schema.optionalKey(
    Schema.String.annotate({ description: 'How often to upload generated audit files.' }),
  ),
}).annotate({ description: 'SQL Server specific audit configuration.' })

export type SqlServerAuditConfig = Schema.Schema.Type<typeof SqlServerAuditConfigSchema>

export const SettingsSchema = Schema.Struct({
  activationPolicy: Schema.optionalKey(
    Schema.Literals(['SQL_ACTIVATION_POLICY_UNSPECIFIED', 'ALWAYS', 'NEVER', 'ON_DEMAND']).annotate(
      {
        description:
          'The activation policy specifies when the instance is activated; it is applicable only when the instance state is RUNNABLE. Valid values: * `ALWAYS`: The instance is on, and remains so even in the absence of connection requests. * `NEVER`: The instance is off; it is not activated, even if a connection request arrives.',
      },
    ),
  ),
  activeDirectoryConfig: Schema.optionalKey(
    SqlActiveDirectoryConfigSchema.annotate({
      description: 'Active Directory configuration, relevant only for Cloud SQL for SQL Server.',
    }),
  ),
  advancedMachineFeatures: Schema.optionalKey(
    AdvancedMachineFeaturesSchema.annotate({
      description:
        'Specifies advance machine configuration for the instance relevant only for SQL Server.',
    }),
  ),
  authorizedGaeApplications: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The App Engine app IDs that can access this instance. (Deprecated) Applied to First Generation instances only.',
      jsonSchemaDeprecated: true,
    }),
  ),
  availabilityType: Schema.optionalKey(
    Schema.Literals(['SQL_AVAILABILITY_TYPE_UNSPECIFIED', 'ZONAL', 'REGIONAL']).annotate({
      description:
        'Availability type. Potential values: * `ZONAL`: The instance serves data from only one zone. Outages in that zone affect data accessibility. * `REGIONAL`: The instance can serve data from more than one zone in a region (it is highly available)./ For more information, see [Overview of the High Availability Configuration](https://cloud.google.com/sql/docs/mysql/high-availability).',
    }),
  ),
  backupConfiguration: Schema.optionalKey(
    BackupConfigurationSchema.annotate({
      description: 'The daily backup configuration for the instance.',
    }),
  ),
  collation: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of server Instance collation.' }),
  ),
  connectorEnforcement: Schema.optionalKey(
    Schema.Literals(['CONNECTOR_ENFORCEMENT_UNSPECIFIED', 'NOT_REQUIRED', 'REQUIRED']).annotate({
      description:
        'Specifies if connections must use Cloud SQL connectors. Option values include the following: `NOT_REQUIRED` (Cloud SQL instances can be connected without Cloud SQL Connectors) and `REQUIRED` (Only allow connections that use Cloud SQL Connectors). Note that using REQUIRED disables all existing authorized networks. If this field is not specified when creating a new instance, NOT_REQUIRED is used. If this field is not specified when patching or updating an existing instance, it is left unchanged in the instance.',
    }),
  ),
  crashSafeReplicationEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Configuration specific to read replica instances. Indicates whether database flags for crash-safe replication are enabled. This property was only applicable to First Generation instances.',
      jsonSchemaDeprecated: true,
    }),
  ),
  dataCacheConfig: Schema.optionalKey(
    DataCacheConfigSchema.annotate({ description: 'Configuration for data cache.' }),
  ),
  dataDiskSizeGb: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The size of data disk, in GB. The data disk size minimum is 10GB.',
    }),
  ),
  dataDiskType: Schema.optionalKey(
    Schema.Literals([
      'SQL_DATA_DISK_TYPE_UNSPECIFIED',
      'PD_SSD',
      'PD_HDD',
      'OBSOLETE_LOCAL_SSD',
    ]).annotate({
      description:
        'The type of data disk: `PD_SSD` (default) or `PD_HDD`. Not used for First Generation instances.',
    }),
  ),
  databaseFlags: Schema.optionalKey(
    Schema.Array(DatabaseFlagsSchema).annotate({
      description: 'The database flags passed to the instance at startup.',
    }),
  ),
  databaseReplicationEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Configuration specific to read replica instances. Indicates whether replication is enabled or not. WARNING: Changing this restarts the instance.',
    }),
  ),
  deletionProtectionEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Configuration to protect against accidental instance deletion.',
    }),
  ),
  denyMaintenancePeriods: Schema.optionalKey(
    Schema.Array(DenyMaintenancePeriodSchema).annotate({ description: 'Deny maintenance periods' }),
  ),
  edition: Schema.optionalKey(
    Schema.Literals(['EDITION_UNSPECIFIED', 'ENTERPRISE', 'ENTERPRISE_PLUS']).annotate({
      description: 'Optional. The edition of the instance.',
    }),
  ),
  insightsConfig: Schema.optionalKey(
    InsightsConfigSchema.annotate({
      description: 'Insights configuration, for now relevant only for Postgres.',
    }),
  ),
  ipConfiguration: Schema.optionalKey(
    IpConfigurationSchema.annotate({
      description:
        'The settings for IP Management. This allows to enable or disable the instance IP and manage which external networks can connect to the instance. The IPv4 address cannot be disabled for Second Generation instances.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#settings`.' }),
  ),
  locationPreference: Schema.optionalKey(
    LocationPreferenceSchema.annotate({
      description:
        'The location preference settings. This allows the instance to be located as near as possible to either an App Engine app or Compute Engine zone for better performance. App Engine co-location was only applicable to First Generation instances.',
    }),
  ),
  maintenanceWindow: Schema.optionalKey(
    MaintenanceWindowSchema.annotate({
      description:
        'The maintenance window for this instance. This specifies when the instance can be restarted for maintenance purposes.',
    }),
  ),
  passwordValidationPolicy: Schema.optionalKey(
    PasswordValidationPolicySchema.annotate({
      description: 'The local user password validation policy of the instance.',
    }),
  ),
  pricingPlan: Schema.optionalKey(
    Schema.Literals(['SQL_PRICING_PLAN_UNSPECIFIED', 'PACKAGE', 'PER_USE']).annotate({
      description:
        'The pricing plan for this instance. This can be either `PER_USE` or `PACKAGE`. Only `PER_USE` is supported for Second Generation instances.',
    }),
  ),
  replicationType: Schema.optionalKey(
    Schema.Literals(['SQL_REPLICATION_TYPE_UNSPECIFIED', 'SYNCHRONOUS', 'ASYNCHRONOUS']).annotate({
      description:
        'The type of replication this instance uses. This can be either `ASYNCHRONOUS` or `SYNCHRONOUS`. (Deprecated) This property was only applicable to First Generation instances.',
      jsonSchemaDeprecated: true,
    }),
  ),
  settingsVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version of instance settings. This is a required field for update method to make sure concurrent updates are handled properly. During update, use the most recent settingsVersion value for this instance and do not try to update this value.',
    }),
  ),
  sqlServerAuditConfig: Schema.optionalKey(
    SqlServerAuditConfigSchema.annotate({
      description: 'SQL Server specific audit configuration.',
    }),
  ),
  storageAutoResize: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Configuration to increase storage size automatically. The default value is true.',
    }),
  ),
  storageAutoResizeLimit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The maximum size to which storage capacity can be automatically increased. The default value is 0, which specifies that there is no limit.',
    }),
  ),
  tier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The tier (or machine type) for this instance, for example `db-custom-1-3840`. WARNING: Changing this restarts the instance.',
    }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Server timezone, relevant only for Cloud SQL for SQL Server.',
    }),
  ),
  userLabels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'User-provided labels, represented as a dictionary where each label is a single key value pair.',
    }),
  ),
}).annotate({ description: 'Database instance settings.' })

export type Settings = Schema.Schema.Type<typeof SettingsSchema>

export const DatabaseInstanceSchema = Schema.Struct({
  availableMaintenanceVersions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. List all maintenance versions applicable on the instance',
      readOnly: true,
    }),
  ),
  backendType: Schema.optionalKey(
    Schema.Literals([
      'SQL_BACKEND_TYPE_UNSPECIFIED',
      'FIRST_GEN',
      'SECOND_GEN',
      'EXTERNAL',
    ]).annotate({
      description:
        'The backend type. `SECOND_GEN`: Cloud SQL database instance. `EXTERNAL`: A database server that is not managed by Google. This property is read-only; use the `tier` property in the `settings` object to determine the database type.',
    }),
  ),
  connectionName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Connection name of the Cloud SQL instance used in connection strings.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time when the instance was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      readOnly: true,
    }),
  ),
  currentDiskSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The current disk usage of the instance in bytes. This property has been deprecated. Use the "cloudsql.googleapis.com/database/disk/bytes_used" metric in Cloud Monitoring API instead. Please see [this announcement](https://groups.google.com/d/msg/google-cloud-sql-announce/I_7-F9EBhT0/BtvFtdFeAgAJ) for details.',
      jsonSchemaDeprecated: true,
    }),
  ),
  databaseInstalledVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Stores the current database version running on the instance including minor version such as `MYSQL_8_0_18`.',
      readOnly: true,
    }),
  ),
  databaseVersion: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'The database engine type and version. The `databaseVersion` field cannot be changed after instance creation.',
    }),
  ),
  diskEncryptionConfiguration: Schema.optionalKey(
    DiskEncryptionConfigurationSchema.annotate({
      description: 'Disk encryption configuration specific to an instance.',
    }),
  ),
  diskEncryptionStatus: Schema.optionalKey(
    DiskEncryptionStatusSchema.annotate({
      description: 'Disk encryption status specific to an instance.',
    }),
  ),
  dnsName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The dns name of the instance.',
      readOnly: true,
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This field is deprecated and will be removed from a future version of the API. Use the `settings.settingsVersion` field instead.',
    }),
  ),
  failoverReplica: Schema.optionalKey(
    Schema.Struct({
      available: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'The availability status of the failover replica. A false status indicates that the failover replica is out of sync. The primary instance can only failover to the failover replica when the status is true.',
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The name of the failover replica. If specified at instance creation, a failover replica is created for the instance. The name doesn't include the project ID.",
        }),
      ),
    }).annotate({ description: 'The name and status of the failover replica.' }),
  ),
  gceZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Compute Engine zone that the instance is currently serving from. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary zone. WARNING: Changing this might restart the instance.',
    }),
  ),
  instanceType: Schema.optionalKey(
    Schema.Literals([
      'SQL_INSTANCE_TYPE_UNSPECIFIED',
      'CLOUD_SQL_INSTANCE',
      'ON_PREMISES_INSTANCE',
      'READ_REPLICA_INSTANCE',
    ]).annotate({ description: 'The instance type.' }),
  ),
  ipAddresses: Schema.optionalKey(
    Schema.Array(IpMappingSchema).annotate({
      description: 'The assigned IP addresses for the instance.',
    }),
  ),
  ipv6Address: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The IPv6 address assigned to the instance. (Deprecated) This property was applicable only to First Generation instances.',
      jsonSchemaDeprecated: true,
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#instance`.' }),
  ),
  maintenanceVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'The current software version on the instance.' }),
  ),
  masterInstanceName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the instance which will act as primary in the replication setup.',
    }),
  ),
  maxDiskSize: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The maximum disk size of the instance in bytes.',
      jsonSchemaDeprecated: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the Cloud SQL instance. This does not include the project ID.',
    }),
  ),
  onPremisesConfiguration: Schema.optionalKey(
    OnPremisesConfigurationSchema.annotate({
      description: 'Configuration specific to on-premises instances.',
    }),
  ),
  outOfDiskReport: Schema.optionalKey(
    SqlOutOfDiskReportSchema.annotate({
      description:
        'This field represents the report generated by the proactive database wellness job for OutOfDisk issues. * Writers: * the proactive database wellness job for OOD. * Readers: * the proactive database wellness job',
    }),
  ),
  primaryDnsName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. DEPRECATED: please use write_endpoint instead.',
      jsonSchemaDeprecated: true,
      readOnly: true,
    }),
  ),
  project: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The project ID of the project containing the Cloud SQL instance. The Google apps domain is prefixed if applicable.',
    }),
  ),
  pscServiceAttachmentLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The link to service attachment of PSC instance.',
      readOnly: true,
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The geographical region of the Cloud SQL instance. It can be one of the [regions](https://cloud.google.com/sql/docs/mysql/locations#location-r) where Cloud SQL operates: For example, `asia-east1`, `europe-west1`, and `us-central1`. The default value is `us-central1`.',
    }),
  ),
  replicaConfiguration: Schema.optionalKey(
    ReplicaConfigurationSchema.annotate({
      description: 'Configuration specific to failover replicas and read replicas.',
    }),
  ),
  replicaNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The replicas of the instance.' }),
  ),
  rootPassword: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Initial root password. Use only on creation. You must set root passwords before you can connect to PostgreSQL instances.',
    }),
  ),
  satisfiesPzs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The status indicating if instance satisfiesPzs. Reserved for future use.',
    }),
  ),
  scheduledMaintenance: Schema.optionalKey(
    SqlScheduledMaintenanceSchema.annotate({
      description: 'The start time of any upcoming scheduled maintenance for this instance.',
    }),
  ),
  secondaryGceZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Compute Engine zone that the failover instance is currently serving from for a regional instance. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary/failover zone.',
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URI of this resource.' }),
  ),
  serverCaCert: Schema.optionalKey(SslCertSchema.annotate({ description: 'SSL configuration.' })),
  serviceAccountEmailAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The service account email address assigned to the instance.\\This property is read-only.',
    }),
  ),
  settings: Schema.optionalKey(SettingsSchema.annotate({ description: 'The user settings.' })),
  sqlNetworkArchitecture: Schema.optionalKey(
    Schema.Literals([
      'SQL_NETWORK_ARCHITECTURE_UNSPECIFIED',
      'NEW_NETWORK_ARCHITECTURE',
      'OLD_NETWORK_ARCHITECTURE',
    ]),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'SQL_INSTANCE_STATE_UNSPECIFIED',
      'RUNNABLE',
      'SUSPENDED',
      'PENDING_DELETE',
      'PENDING_CREATE',
      'MAINTENANCE',
      'FAILED',
      'ONLINE_MAINTENANCE',
    ]).annotate({ description: 'The current serving state of the Cloud SQL instance.' }),
  ),
  suspensionReason: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'SQL_SUSPENSION_REASON_UNSPECIFIED',
        'BILLING_ISSUE',
        'LEGAL_ISSUE',
        'OPERATIONAL_ISSUE',
        'KMS_KEY_ISSUE',
      ]),
    ).annotate({
      description: 'If the instance state is SUSPENDED, the reason for the suspension.',
    }),
  ),
  writeEndpoint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The dns name of the primary instance in a replication group.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'A Cloud SQL instance resource.' })

export type DatabaseInstance = Schema.Schema.Type<typeof DatabaseInstanceSchema>

export const DatabasesListResponseSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(DatabaseSchema).annotate({
      description: 'List of database resources in the instance.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#databasesList`.' }),
  ),
}).annotate({ description: 'Database list response.' })

export type DatabasesListResponse = Schema.Schema.Type<typeof DatabasesListResponseSchema>

export const DemoteContextSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#demoteContext`.' }),
  ),
  sourceRepresentativeInstanceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The name of the instance which acts as the on-premises primary instance in the replication setup.',
    }),
  ),
}).annotate({
  description:
    'This context is used to demote an existing standalone instance to be a Cloud SQL read replica for an external database server.',
})

export type DemoteContext = Schema.Schema.Type<typeof DemoteContextSchema>

export const DemoteMasterMySqlReplicaConfigurationSchema = Schema.Struct({
  caCertificate: Schema.optionalKey(
    Schema.String.annotate({
      description: "PEM representation of the trusted CA's x509 certificate.",
    }),
  ),
  clientCertificate: Schema.optionalKey(
    Schema.String.annotate({
      description: "PEM representation of the replica's x509 certificate.",
    }),
  ),
  clientKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "PEM representation of the replica's private key. The corresponsing public key is encoded in the client's certificate. The format of the replica's private key can be either PKCS #1 or PKCS #8.",
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This is always `sql#demoteMasterMysqlReplicaConfiguration`.',
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({ description: 'The password for the replication connection.' }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'The username for the replication connection.' }),
  ),
}).annotate({ description: 'Read-replica configuration specific to MySQL databases.' })

export type DemoteMasterMySqlReplicaConfiguration = Schema.Schema.Type<
  typeof DemoteMasterMySqlReplicaConfigurationSchema
>

export const DemoteMasterConfigurationSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#demoteMasterConfiguration`.' }),
  ),
  mysqlReplicaConfiguration: Schema.optionalKey(
    DemoteMasterMySqlReplicaConfigurationSchema.annotate({
      description:
        'MySQL specific configuration when replicating from a MySQL on-premises primary instance. Replication configuration information such as the username, password, certificates, and keys are not stored in the instance metadata. The configuration information is used only to set up the replication connection and is stored by MySQL in a file named `master.info` in the data directory.',
    }),
  ),
}).annotate({
  description: 'Read-replica configuration for connecting to the on-premises primary instance.',
})

export type DemoteMasterConfiguration = Schema.Schema.Type<typeof DemoteMasterConfigurationSchema>

export const DemoteMasterContextSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#demoteMasterContext`.' }),
  ),
  masterInstanceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the instance which will act as on-premises primary instance in the replication setup.',
    }),
  ),
  replicaConfiguration: Schema.optionalKey(
    DemoteMasterConfigurationSchema.annotate({
      description:
        'Configuration specific to read-replicas replicating from the on-premises primary instance.',
    }),
  ),
  skipReplicationSetup: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Flag to skip replication setup on the instance.' }),
  ),
  verifyGtidConsistency: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Verify the GTID consistency for demote operation. Default value: `True`. Setting this flag to `false` enables you to bypass the GTID consistency check between on-premises primary instance and Cloud SQL instance during the demotion operation but also exposes you to the risk of future replication failures. Change the value only if you know the reason for the GTID divergence and are confident that doing so will not cause any replication issues.',
    }),
  ),
}).annotate({ description: 'Database instance demote primary instance context.' })

export type DemoteMasterContext = Schema.Schema.Type<typeof DemoteMasterContextSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const ExportContextSchema = Schema.Struct({
  bakExportOptions: Schema.optionalKey(
    Schema.Struct({
      bakType: Schema.optionalKey(
        Schema.Literals(['BAK_TYPE_UNSPECIFIED', 'FULL', 'DIFF', 'TLOG']).annotate({
          description: 'Type of this bak file will be export, FULL or DIFF, SQL Server only',
        }),
      ),
      copyOnly: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Deprecated: copy_only is deprecated. Use differential_base instead',
          jsonSchemaDeprecated: true,
        }),
      ),
      differentialBase: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether or not the backup can be used as a differential base copy_only backup can not be served as differential base',
        }),
      ),
      stripeCount: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description:
            'Option for specifying how many stripes to use for the export. If blank, and the value of the striped field is true, the number of stripes is automatically chosen.',
        }),
      ),
      striped: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether or not the export should be striped.' }),
      ),
    }).annotate({ description: 'Options for exporting BAK files (SQL Server-only)' }),
  ),
  csvExportOptions: Schema.optionalKey(
    Schema.Struct({
      escapeCharacter: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Specifies the character that should appear before a data character that needs to be escaped.',
        }),
      ),
      fieldsTerminatedBy: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Specifies the character that separates columns within each row (line) of the file.',
        }),
      ),
      linesTerminatedBy: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'This is used to separate lines. If a line does not contain all fields, the rest of the columns are set to their default values.',
        }),
      ),
      quoteCharacter: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Specifies the quoting character to be used when a data value is quoted.',
        }),
      ),
      selectQuery: Schema.optionalKey(
        Schema.String.annotate({ description: 'The select query used to extract the data.' }),
      ),
    }).annotate({
      description: 'Options for exporting data as CSV. `MySQL` and `PostgreSQL` instances only.',
    }),
  ),
  databases: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Databases to be exported. `MySQL instances:` If `fileType` is `SQL` and no database is specified, all databases are exported, except for the `mysql` system database. If `fileType` is `CSV`, you can specify one database, either by using this property or by using the `csvExportOptions.selectQuery` property, which takes precedence over this property. `PostgreSQL instances:` You must specify one database to be exported. If `fileType` is `CSV`, this database must match the one specified in the `csvExportOptions.selectQuery` property. `SQL Server instances:` You must specify one database to be exported, and the `fileType` must be `BAK`.',
    }),
  ),
  fileType: Schema.optionalKey(
    Schema.Literals(['SQL_FILE_TYPE_UNSPECIFIED', 'SQL', 'CSV', 'BAK']).annotate({
      description: 'The file type for the specified uri.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#exportContext`.' }),
  ),
  offload: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Option for export offload.' }),
  ),
  sqlExportOptions: Schema.optionalKey(
    Schema.Struct({
      mysqlExportOptions: Schema.optionalKey(
        Schema.Struct({
          masterData: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Option to include SQL statement required to set up replication. If set to `1`, the dump file includes a CHANGE MASTER TO statement with the binary log coordinates, and --set-gtid-purged is set to ON. If set to `2`, the CHANGE MASTER TO statement is written as a SQL comment and has no effect. If set to any value other than `1`, --set-gtid-purged is set to OFF.',
            }),
          ),
        }).annotate({ description: 'Options for exporting from MySQL.' }),
      ),
      parallel: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Optional. Whether or not the export should be parallel.',
        }),
      ),
      schemaOnly: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Export only schemas.' }),
      ),
      tables: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'Tables to export, or that were exported, from the specified database. If you specify tables, specify one and only one database. For PostgreSQL instances, you can specify only one table.',
        }),
      ),
      threads: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Optional. The number of threads to use for parallel export.',
        }),
      ),
    }).annotate({ description: 'Options for exporting data as SQL statements.' }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The path to the file in Google Cloud Storage where the export will be stored. The URI is in the form `gs://bucketName/fileName`. If the file already exists, the request succeeds, but the operation fails. If `fileType` is `SQL` and the filename ends with .gz, the contents are compressed.',
    }),
  ),
}).annotate({ description: 'Database instance export context.' })

export type ExportContext = Schema.Schema.Type<typeof ExportContextSchema>

export const FailoverContextSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#failoverContext`.' }),
  ),
  settingsVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The current settings version of this instance. Request will be rejected if this version doesn't match the current settings version.",
    }),
  ),
}).annotate({ description: 'Database instance failover context.' })

export type FailoverContext = Schema.Schema.Type<typeof FailoverContextSchema>

export const FlagSchema = Schema.Struct({
  allowedIntValues: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Use this field if only certain integers are accepted. Can be combined with min_value and max_value to add additional values.',
    }),
  ),
  allowedStringValues: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'For `STRING` flags, a list of strings that the value can be set to.',
    }),
  ),
  appliesTo: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
      ]),
    ).annotate({
      description:
        'The database version this flag applies to. Can be MySQL instances: `MYSQL_8_0`, `MYSQL_8_0_18`, `MYSQL_8_0_26`, `MYSQL_5_7`, or `MYSQL_5_6`. PostgreSQL instances: `POSTGRES_9_6`, `POSTGRES_10`, `POSTGRES_11` or `POSTGRES_12`. SQL Server instances: `SQLSERVER_2017_STANDARD`, `SQLSERVER_2017_ENTERPRISE`, `SQLSERVER_2017_EXPRESS`, `SQLSERVER_2017_WEB`, `SQLSERVER_2019_STANDARD`, `SQLSERVER_2019_ENTERPRISE`, `SQLSERVER_2019_EXPRESS`, or `SQLSERVER_2019_WEB`. See [the complete list](/sql/docs/mysql/admin-api/rest/v1/SqlDatabaseVersion).',
    }),
  ),
  inBeta: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not the flag is considered in beta.' }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'This is always `sql#flag`.' })),
  maxValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'For `INTEGER` flags, the maximum allowed value.' }),
  ),
  minValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'For `INTEGER` flags, the minimum allowed value.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This is the name of the flag. Flag names always use underscores, not hyphens, for example: `max_allowed_packet`',
    }),
  ),
  requiresRestart: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether changing this flag will trigger a database restart. Only applicable to Second Generation instances.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'SQL_FLAG_TYPE_UNSPECIFIED',
      'BOOLEAN',
      'STRING',
      'INTEGER',
      'NONE',
      'MYSQL_TIMEZONE_OFFSET',
      'FLOAT',
      'REPEATED_STRING',
    ]).annotate({
      description:
        'The type of the flag. Flags are typed to being `BOOLEAN`, `STRING`, `INTEGER` or `NONE`. `NONE` is used for flags that do not take a value, such as `skip_grant_tables`.',
    }),
  ),
}).annotate({ description: 'A flag resource.' })

export type Flag = Schema.Schema.Type<typeof FlagSchema>

export const FlagsListResponseSchema = Schema.Struct({
  items: Schema.optionalKey(Schema.Array(FlagSchema).annotate({ description: 'List of flags.' })),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#flagsList`.' }),
  ),
}).annotate({ description: 'Flags list response.' })

export type FlagsListResponse = Schema.Schema.Type<typeof FlagsListResponseSchema>

export const GenerateEphemeralCertRequestSchema = Schema.Struct({
  access_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Access token to include in the signed certificate.',
    }),
  ),
  public_key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'PEM encoded public key to include in the signed certificate.',
    }),
  ),
  readTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Optional snapshot read timestamp to trade freshness for performance.',
    }),
  ),
  validDuration: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. If set, it will contain the cert valid duration.',
    }),
  ),
}).annotate({ description: 'Ephemeral certificate creation request.' })

export type GenerateEphemeralCertRequest = Schema.Schema.Type<
  typeof GenerateEphemeralCertRequestSchema
>

export const GenerateEphemeralCertResponseSchema = Schema.Struct({
  ephemeralCert: Schema.optionalKey(SslCertSchema.annotate({ description: 'Generated cert' })),
}).annotate({ description: 'Ephemeral certificate creation request.' })

export type GenerateEphemeralCertResponse = Schema.Schema.Type<
  typeof GenerateEphemeralCertResponseSchema
>

export const ImportContextSchema = Schema.Struct({
  bakImportOptions: Schema.optionalKey(
    Schema.Struct({
      bakType: Schema.optionalKey(
        Schema.Literals(['BAK_TYPE_UNSPECIFIED', 'FULL', 'DIFF', 'TLOG']).annotate({
          description: 'Type of the bak content, FULL or DIFF',
        }),
      ),
      encryptionOptions: Schema.optionalKey(
        Schema.Struct({
          certPath: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Path to the Certificate (.cer) in Cloud Storage, in the form `gs://bucketName/fileName`. The instance must have write permissions to the bucket and read access to the file.',
            }),
          ),
          pvkPassword: Schema.optionalKey(
            Schema.String.annotate({ description: 'Password that encrypts the private key' }),
          ),
          pvkPath: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Path to the Certificate Private Key (.pvk) in Cloud Storage, in the form `gs://bucketName/fileName`. The instance must have write permissions to the bucket and read access to the file.',
            }),
          ),
        }),
      ),
      noRecovery: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether or not the backup importing will restore database with NORECOVERY option Applies only to Cloud SQL for SQL Server.',
        }),
      ),
      recoveryOnly: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether or not the backup importing request will just bring database online without downloading Bak content only one of "no_recovery" and "recovery_only" can be true otherwise error will return. Applies only to Cloud SQL for SQL Server.',
        }),
      ),
      stopAt: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Optional. The timestamp when the import should stop. This timestamp is in the [RFC 3339](https://tools.ietf.org/html/rfc3339) format (for example, `2023-10-01T16:19:00.094`). This field is equivalent to the STOPAT keyword and applies to Cloud SQL for SQL Server only.',
        }),
      ),
      stopAtMark: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Optional. The marked transaction where the import should stop. This field is equivalent to the STOPATMARK keyword and applies to Cloud SQL for SQL Server only.',
        }),
      ),
      striped: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether or not the backup set being restored is striped. Applies only to Cloud SQL for SQL Server.',
        }),
      ),
    }).annotate({ description: 'Import parameters specific to SQL Server .BAK files' }),
  ),
  csvImportOptions: Schema.optionalKey(
    Schema.Struct({
      columns: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'The columns to which CSV data is imported. If not specified, all columns of the database table are loaded with CSV data.',
        }),
      ),
      escapeCharacter: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Specifies the character that should appear before a data character that needs to be escaped.',
        }),
      ),
      fieldsTerminatedBy: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Specifies the character that separates columns within each row (line) of the file.',
        }),
      ),
      linesTerminatedBy: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'This is used to separate lines. If a line does not contain all fields, the rest of the columns are set to their default values.',
        }),
      ),
      quoteCharacter: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Specifies the quoting character to be used when a data value is quoted.',
        }),
      ),
      table: Schema.optionalKey(
        Schema.String.annotate({ description: 'The table to which CSV data is imported.' }),
      ),
    }).annotate({ description: 'Options for importing data as CSV.' }),
  ),
  database: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The target database for the import. If `fileType` is `SQL`, this field is required only if the import file does not specify a database, and is overridden by any database specification in the import file. If `fileType` is `CSV`, one database must be specified.',
    }),
  ),
  fileType: Schema.optionalKey(
    Schema.Literals(['SQL_FILE_TYPE_UNSPECIFIED', 'SQL', 'CSV', 'BAK']).annotate({
      description:
        'The file type for the specified uri.\\`SQL`: The file contains SQL statements. \\`CSV`: The file contains CSV data.',
    }),
  ),
  importUser: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PostgreSQL user for this import operation. PostgreSQL instances only.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#importContext`.' }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Path to the import file in Cloud Storage, in the form `gs://bucketName/fileName`. Compressed gzip files (.gz) are supported when `fileType` is `SQL`. The instance must have write permissions to the bucket and read access to the file.',
    }),
  ),
}).annotate({ description: 'Database instance import context.' })

export type ImportContext = Schema.Schema.Type<typeof ImportContextSchema>

export const InstancesCloneRequestSchema = Schema.Struct({
  cloneContext: Schema.optionalKey(
    CloneContextSchema.annotate({ description: 'Contains details about the clone operation.' }),
  ),
}).annotate({ description: 'Database instance clone request.' })

export type InstancesCloneRequest = Schema.Schema.Type<typeof InstancesCloneRequestSchema>

export const InstancesDemoteMasterRequestSchema = Schema.Struct({
  demoteMasterContext: Schema.optionalKey(
    DemoteMasterContextSchema.annotate({
      description: 'Contains details about the demoteMaster operation.',
    }),
  ),
}).annotate({ description: 'Database demote primary instance request.' })

export type InstancesDemoteMasterRequest = Schema.Schema.Type<
  typeof InstancesDemoteMasterRequestSchema
>

export const InstancesDemoteRequestSchema = Schema.Struct({
  demoteContext: Schema.optionalKey(
    DemoteContextSchema.annotate({
      description: 'Required. Contains details about the demote operation.',
    }),
  ),
}).annotate({
  description:
    'This request is used to demote an existing standalone instance to be a Cloud SQL read replica for an external database server.',
})

export type InstancesDemoteRequest = Schema.Schema.Type<typeof InstancesDemoteRequestSchema>

export const InstancesExportRequestSchema = Schema.Struct({
  exportContext: Schema.optionalKey(
    ExportContextSchema.annotate({ description: 'Contains details about the export operation.' }),
  ),
}).annotate({ description: 'Database instance export request.' })

export type InstancesExportRequest = Schema.Schema.Type<typeof InstancesExportRequestSchema>

export const InstancesFailoverRequestSchema = Schema.Struct({
  failoverContext: Schema.optionalKey(
    FailoverContextSchema.annotate({ description: 'Failover Context.' }),
  ),
}).annotate({ description: 'Instance failover request.' })

export type InstancesFailoverRequest = Schema.Schema.Type<typeof InstancesFailoverRequestSchema>

export const InstancesImportRequestSchema = Schema.Struct({
  importContext: Schema.optionalKey(
    ImportContextSchema.annotate({ description: 'Contains details about the import operation.' }),
  ),
}).annotate({ description: 'Database instance import request.' })

export type InstancesImportRequest = Schema.Schema.Type<typeof InstancesImportRequestSchema>

export const InstancesListResponseSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(DatabaseInstanceSchema).annotate({
      description: 'List of database instance resources.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#instancesList`.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
    }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(ApiWarningSchema).annotate({
      description: 'List of warnings that occurred while handling the request.',
    }),
  ),
}).annotate({ description: 'Database instances list response.' })

export type InstancesListResponse = Schema.Schema.Type<typeof InstancesListResponseSchema>

export const InstancesListServerCasResponseSchema = Schema.Struct({
  activeVersion: Schema.optionalKey(Schema.String),
  certs: Schema.optionalKey(
    Schema.Array(SslCertSchema).annotate({
      description: 'List of server CA certificates for the instance.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#instancesListServerCas`.' }),
  ),
}).annotate({ description: 'Instances ListServerCas response.' })

export type InstancesListServerCasResponse = Schema.Schema.Type<
  typeof InstancesListServerCasResponseSchema
>

export const InstancesReencryptRequestSchema = Schema.Struct({
  backupReencryptionConfig: Schema.optionalKey(
    BackupReencryptionConfigSchema.annotate({
      description: 'Configuration specific to backup re-encryption',
    }),
  ),
}).annotate({ description: 'Database Instance reencrypt request.' })

export type InstancesReencryptRequest = Schema.Schema.Type<typeof InstancesReencryptRequestSchema>

export const RestoreBackupContextSchema = Schema.Struct({
  backupRunId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the backup run to restore from.' }),
  ),
  instanceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the instance that the backup was taken from.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#restoreBackupContext`.' }),
  ),
  project: Schema.optionalKey(
    Schema.String.annotate({ description: 'The full project ID of the source instance.' }),
  ),
}).annotate({
  description:
    'Database instance restore from backup context. Backup context contains source instance id and project id.',
})

export type RestoreBackupContext = Schema.Schema.Type<typeof RestoreBackupContextSchema>

export const InstancesRestoreBackupRequestSchema = Schema.Struct({
  restoreBackupContext: Schema.optionalKey(
    RestoreBackupContextSchema.annotate({
      description: 'Parameters required to perform the restore backup operation.',
    }),
  ),
}).annotate({ description: 'Database instance restore backup request.' })

export type InstancesRestoreBackupRequest = Schema.Schema.Type<
  typeof InstancesRestoreBackupRequestSchema
>

export const RotateServerCaContextSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#rotateServerCaContext`.' }),
  ),
  nextVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fingerprint of the next version to be rotated to. If left unspecified, will be rotated to the most recently added server CA version.',
    }),
  ),
}).annotate({ description: 'Instance rotate server CA context.' })

export type RotateServerCaContext = Schema.Schema.Type<typeof RotateServerCaContextSchema>

export const InstancesRotateServerCaRequestSchema = Schema.Struct({
  rotateServerCaContext: Schema.optionalKey(
    RotateServerCaContextSchema.annotate({
      description: 'Contains details about the rotate server CA operation.',
    }),
  ),
}).annotate({ description: 'Rotate server CA request.' })

export type InstancesRotateServerCaRequest = Schema.Schema.Type<
  typeof InstancesRotateServerCaRequestSchema
>

export const TruncateLogContextSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#truncateLogContext`.' }),
  ),
  logType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of log to truncate. Valid values are `MYSQL_GENERAL_TABLE` and `MYSQL_SLOW_TABLE`.',
    }),
  ),
}).annotate({ description: 'Database Instance truncate log context.' })

export type TruncateLogContext = Schema.Schema.Type<typeof TruncateLogContextSchema>

export const InstancesTruncateLogRequestSchema = Schema.Struct({
  truncateLogContext: Schema.optionalKey(
    TruncateLogContextSchema.annotate({
      description: 'Contains details about the truncate log operation.',
    }),
  ),
}).annotate({ description: 'Instance truncate log request.' })

export type InstancesTruncateLogRequest = Schema.Schema.Type<
  typeof InstancesTruncateLogRequestSchema
>

export const SyncFlagsSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the flag.' })),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value of the flag. This field must be omitted if the flag doesn't take a value.",
    }),
  ),
}).annotate({
  description:
    'Initial sync flags for certain Cloud SQL APIs. Currently used for the MySQL external server initial dump.',
})

export type SyncFlags = Schema.Schema.Type<typeof SyncFlagsSchema>

export const MySqlSyncConfigSchema = Schema.Struct({
  initialSyncFlags: Schema.optionalKey(
    Schema.Array(SyncFlagsSchema).annotate({ description: 'Flags to use for the initial dump.' }),
  ),
}).annotate({ description: 'MySQL-specific external server sync settings.' })

export type MySqlSyncConfig = Schema.Schema.Type<typeof MySqlSyncConfigSchema>

export const OperationErrorsSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(OperationErrorSchema).annotate({
      description: 'The list of errors encountered while processing this operation.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#operationErrors`.' }),
  ),
}).annotate({ description: 'Database instance operation errors list wrapper.' })

export type OperationErrors = Schema.Schema.Type<typeof OperationErrorsSchema>

export const OperationSchema = Schema.Struct({
  apiWarning: Schema.optionalKey(
    ApiWarningSchema.annotate({ description: 'An Admin API warning message.' }),
  ),
  backupContext: Schema.optionalKey(
    BackupContextSchema.annotate({
      description: 'The context for backup operation, if applicable.',
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time this operation finished in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
    }),
  ),
  error: Schema.optionalKey(
    OperationErrorsSchema.annotate({
      description:
        'If errors occurred during processing of this operation, this field will be populated.',
    }),
  ),
  exportContext: Schema.optionalKey(
    ExportContextSchema.annotate({
      description: 'The context for export operation, if applicable.',
    }),
  ),
  importContext: Schema.optionalKey(
    ImportContextSchema.annotate({
      description: 'The context for import operation, if applicable.',
    }),
  ),
  insertTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time this operation was enqueued in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#operation`.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An identifier that uniquely identifies the operation. You can use this identifier to retrieve the Operations resource that has information about the operation.',
    }),
  ),
  operationType: Schema.optionalKey(
    Schema.Literals([
      'SQL_OPERATION_TYPE_UNSPECIFIED',
      'IMPORT',
      'EXPORT',
      'CREATE',
      'UPDATE',
      'DELETE',
      'RESTART',
      'BACKUP',
      'SNAPSHOT',
      'BACKUP_VOLUME',
      'DELETE_VOLUME',
      'RESTORE_VOLUME',
      'INJECT_USER',
      'CLONE',
      'STOP_REPLICA',
      'START_REPLICA',
      'PROMOTE_REPLICA',
      'CREATE_REPLICA',
      'CREATE_USER',
      'DELETE_USER',
      'UPDATE_USER',
      'CREATE_DATABASE',
      'DELETE_DATABASE',
      'UPDATE_DATABASE',
      'FAILOVER',
      'DELETE_BACKUP',
      'RECREATE_REPLICA',
      'TRUNCATE_LOG',
      'DEMOTE_MASTER',
      'MAINTENANCE',
      'ENABLE_PRIVATE_IP',
      'DEFER_MAINTENANCE',
      'CREATE_CLONE',
      'RESCHEDULE_MAINTENANCE',
      'START_EXTERNAL_SYNC',
      'LOG_CLEANUP',
      'AUTO_RESTART',
      'REENCRYPT',
      'SWITCHOVER',
    ]).annotate({
      description:
        'The type of the operation. Valid values are: * `CREATE` * `DELETE` * `UPDATE` * `RESTART` * `IMPORT` * `EXPORT` * `BACKUP_VOLUME` * `RESTORE_VOLUME` * `CREATE_USER` * `DELETE_USER` * `CREATE_DATABASE` * `DELETE_DATABASE`',
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URI of this resource.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time this operation actually started in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['SQL_OPERATION_STATUS_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE']).annotate({
      description: 'The status of an operation.',
    }),
  ),
  targetId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the database instance related to this operation.',
    }),
  ),
  targetLink: Schema.optionalKey(Schema.String),
  targetProject: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The project ID of the target instance related to this operation.',
    }),
  ),
  user: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email address of the user who initiated this operation.',
    }),
  ),
}).annotate({
  description:
    'An Operation resource. For successful operations that return an Operation resource, only the fields relevant to the operation are populated in the resource.',
})

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const OperationMetadataSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. API version used to start the operation.',
      readOnly: true,
    }),
  ),
  cancelRequested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation was created.',
      readOnly: true,
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation finished running.',
      readOnly: true,
    }),
  ),
  statusDetail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Human-readable status of the operation, if any.',
      readOnly: true,
    }),
  ),
  target: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Server-defined resource path for the target of the operation.',
      readOnly: true,
    }),
  ),
  verb: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Name of the verb executed by the operation.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Represents the metadata of the long-running operation.' })

export type OperationMetadata = Schema.Schema.Type<typeof OperationMetadataSchema>

export const OperationsListResponseSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(OperationSchema).annotate({ description: 'List of operation resources.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#operationsList`.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
    }),
  ),
}).annotate({ description: 'Operations list response.' })

export type OperationsListResponse = Schema.Schema.Type<typeof OperationsListResponseSchema>

export const PasswordStatusSchema = Schema.Struct({
  locked: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, user does not have login privileges.' }),
  ),
  passwordExpirationTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The expiration time of the current password.' }),
  ),
}).annotate({ description: 'Read-only password status.' })

export type PasswordStatus = Schema.Schema.Type<typeof PasswordStatusSchema>

export const PerformDiskShrinkContextSchema = Schema.Struct({
  targetSizeGb: Schema.optionalKey(
    Schema.String.annotate({ description: 'The target disk shrink size in GigaBytes.' }),
  ),
}).annotate({ description: 'Perform disk shrink context.' })

export type PerformDiskShrinkContext = Schema.Schema.Type<typeof PerformDiskShrinkContextSchema>

export const RescheduleSchema = Schema.Struct({
  rescheduleType: Schema.optionalKey(
    Schema.Literals([
      'RESCHEDULE_TYPE_UNSPECIFIED',
      'IMMEDIATE',
      'NEXT_AVAILABLE_WINDOW',
      'SPECIFIC_TIME',
    ]).annotate({ description: 'Required. The type of the reschedule.' }),
  ),
  scheduleTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Timestamp when the maintenance shall be rescheduled to if reschedule_type=SPECIFIC_TIME, in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
    }),
  ),
})

export type Reschedule = Schema.Schema.Type<typeof RescheduleSchema>

export const SqlExternalSyncSettingErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({ description: 'Additional information about the error encountered.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Can be `sql#externalSyncSettingError` or `sql#externalSyncSettingWarning`.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'SQL_EXTERNAL_SYNC_SETTING_ERROR_TYPE_UNSPECIFIED',
      'CONNECTION_FAILURE',
      'BINLOG_NOT_ENABLED',
      'INCOMPATIBLE_DATABASE_VERSION',
      'REPLICA_ALREADY_SETUP',
      'INSUFFICIENT_PRIVILEGE',
      'UNSUPPORTED_MIGRATION_TYPE',
      'NO_PGLOGICAL_INSTALLED',
      'PGLOGICAL_NODE_ALREADY_EXISTS',
      'INVALID_WAL_LEVEL',
      'INVALID_SHARED_PRELOAD_LIBRARY',
      'INSUFFICIENT_MAX_REPLICATION_SLOTS',
      'INSUFFICIENT_MAX_WAL_SENDERS',
      'INSUFFICIENT_MAX_WORKER_PROCESSES',
      'UNSUPPORTED_EXTENSIONS',
      'INVALID_RDS_LOGICAL_REPLICATION',
      'INVALID_LOGGING_SETUP',
      'INVALID_DB_PARAM',
      'UNSUPPORTED_GTID_MODE',
      'SQLSERVER_AGENT_NOT_RUNNING',
      'UNSUPPORTED_TABLE_DEFINITION',
      'UNSUPPORTED_DEFINER',
      'SQLSERVER_SERVERNAME_MISMATCH',
      'PRIMARY_ALREADY_SETUP',
      'UNSUPPORTED_BINLOG_FORMAT',
      'BINLOG_RETENTION_SETTING',
      'UNSUPPORTED_STORAGE_ENGINE',
      'LIMITED_SUPPORT_TABLES',
      'EXISTING_DATA_IN_REPLICA',
      'MISSING_OPTIONAL_PRIVILEGES',
      'RISKY_BACKUP_ADMIN_PRIVILEGE',
      'INSUFFICIENT_GCS_PERMISSIONS',
      'INVALID_FILE_INFO',
      'UNSUPPORTED_DATABASE_SETTINGS',
      'MYSQL_PARALLEL_IMPORT_INSUFFICIENT_PRIVILEGE',
      'LOCAL_INFILE_OFF',
      'TURN_ON_PITR_AFTER_PROMOTE',
      'INCOMPATIBLE_DATABASE_MINOR_VERSION',
      'SOURCE_MAX_SUBSCRIPTIONS',
      'UNABLE_TO_VERIFY_DEFINERS',
      'SUBSCRIPTION_CALCULATION_STATUS',
      'PG_SUBSCRIPTION_COUNT',
      'PG_SYNC_PARALLEL_LEVEL',
      'INSUFFICIENT_DISK_SIZE',
      'INSUFFICIENT_MACHINE_TIER',
    ]).annotate({ description: 'Identifies the specific error that occurred.' }),
  ),
}).annotate({ description: 'External primary instance migration setting error/warning.' })

export type SqlExternalSyncSettingError = Schema.Schema.Type<
  typeof SqlExternalSyncSettingErrorSchema
>

export const SqlInstancesGetDiskShrinkConfigResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#getDiskShrinkConfig`.' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Additional message to customers.' }),
  ),
  minimalTargetSizeGb: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The minimum size to which a disk can be shrunk in GigaBytes.',
    }),
  ),
}).annotate({ description: 'Instance get disk shrink config response.' })

export type SqlInstancesGetDiskShrinkConfigResponse = Schema.Schema.Type<
  typeof SqlInstancesGetDiskShrinkConfigResponseSchema
>

export const SqlInstancesGetLatestRecoveryTimeResponseSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#getLatestRecoveryTime`.' }),
  ),
  latestRecoveryTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp, identifies the latest recovery time of the source instance.',
    }),
  ),
}).annotate({ description: 'Instance get latest recovery time response.' })

export type SqlInstancesGetLatestRecoveryTimeResponse = Schema.Schema.Type<
  typeof SqlInstancesGetLatestRecoveryTimeResponseSchema
>

export const SqlInstancesRescheduleMaintenanceRequestBodySchema = Schema.Struct({
  reschedule: Schema.optionalKey(
    RescheduleSchema.annotate({
      description: 'Required. The type of the reschedule the user wants.',
    }),
  ),
}).annotate({ description: 'Reschedule options for maintenance windows.' })

export type SqlInstancesRescheduleMaintenanceRequestBody = Schema.Schema.Type<
  typeof SqlInstancesRescheduleMaintenanceRequestBodySchema
>

export const SqlInstancesResetReplicaSizeRequestSchema = Schema.Struct({}).annotate({
  description: 'Instance reset replica size request.',
})

export type SqlInstancesResetReplicaSizeRequest = Schema.Schema.Type<
  typeof SqlInstancesResetReplicaSizeRequestSchema
>

export const SqlInstancesStartExternalSyncRequestSchema = Schema.Struct({
  mysqlSyncConfig: Schema.optionalKey(
    MySqlSyncConfigSchema.annotate({
      description: 'MySQL-specific settings for start external sync.',
    }),
  ),
  skipVerification: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to skip the verification step (VESS).' }),
  ),
  syncMode: Schema.optionalKey(
    Schema.Literals(['EXTERNAL_SYNC_MODE_UNSPECIFIED', 'ONLINE', 'OFFLINE']).annotate({
      description: 'External sync mode.',
    }),
  ),
  syncParallelLevel: Schema.optionalKey(
    Schema.Literals(['EXTERNAL_SYNC_PARALLEL_LEVEL_UNSPECIFIED', 'MIN', 'OPTIMAL', 'MAX']).annotate(
      {
        description:
          'Optional. Parallel level for initial data sync. Currently only applicable for MySQL.',
      },
    ),
  ),
}).annotate({ description: 'Instance start external sync request.' })

export type SqlInstancesStartExternalSyncRequest = Schema.Schema.Type<
  typeof SqlInstancesStartExternalSyncRequestSchema
>

export const SqlInstancesVerifyExternalSyncSettingsRequestSchema = Schema.Struct({
  mysqlSyncConfig: Schema.optionalKey(
    MySqlSyncConfigSchema.annotate({
      description: 'Optional. MySQL-specific settings for start external sync.',
    }),
  ),
  syncMode: Schema.optionalKey(
    Schema.Literals(['EXTERNAL_SYNC_MODE_UNSPECIFIED', 'ONLINE', 'OFFLINE']).annotate({
      description: 'External sync mode',
    }),
  ),
  verifyConnectionOnly: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Flag to enable verifying connection only' }),
  ),
  verifyReplicationOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Flag to verify settings required by replication setup only',
    }),
  ),
}).annotate({ description: 'Instance verify external sync settings request.' })

export type SqlInstancesVerifyExternalSyncSettingsRequest = Schema.Schema.Type<
  typeof SqlInstancesVerifyExternalSyncSettingsRequestSchema
>

export const SqlInstancesVerifyExternalSyncSettingsResponseSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(SqlExternalSyncSettingErrorSchema).annotate({
      description: 'List of migration violations.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#migrationSettingErrorList`.' }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(SqlExternalSyncSettingErrorSchema).annotate({
      description: 'List of migration warnings.',
    }),
  ),
}).annotate({ description: 'Instance verify external sync settings response.' })

export type SqlInstancesVerifyExternalSyncSettingsResponse = Schema.Schema.Type<
  typeof SqlInstancesVerifyExternalSyncSettingsResponseSchema
>

export const SqlServerUserDetailsSchema = Schema.Struct({
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If the user has been disabled' }),
  ),
  serverRoles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The server roles for this user' }),
  ),
}).annotate({ description: 'Represents a Sql Server user on the Cloud SQL instance.' })

export type SqlServerUserDetails = Schema.Schema.Type<typeof SqlServerUserDetailsSchema>

export const SslCertDetailSchema = Schema.Struct({
  certInfo: Schema.optionalKey(
    SslCertSchema.annotate({ description: 'The public information about the cert.' }),
  ),
  certPrivateKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The private key for the client cert, in pem format. Keep private in order to protect your security.',
    }),
  ),
}).annotate({ description: 'SslCertDetail.' })

export type SslCertDetail = Schema.Schema.Type<typeof SslCertDetailSchema>

export const SslCertsCreateEphemeralRequestSchema = Schema.Struct({
  access_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'Access token to include in the signed certificate.' }),
  ),
  public_key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'PEM encoded public key to include in the signed certificate.',
    }),
  ),
}).annotate({ description: 'SslCerts create ephemeral certificate request.' })

export type SslCertsCreateEphemeralRequest = Schema.Schema.Type<
  typeof SslCertsCreateEphemeralRequestSchema
>

export const SslCertsInsertRequestSchema = Schema.Struct({
  commonName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'User supplied name. Must be a distinct name from the other certificates for this instance.',
    }),
  ),
}).annotate({ description: 'SslCerts insert request.' })

export type SslCertsInsertRequest = Schema.Schema.Type<typeof SslCertsInsertRequestSchema>

export const SslCertsInsertResponseSchema = Schema.Struct({
  clientCert: Schema.optionalKey(
    SslCertDetailSchema.annotate({ description: 'The new client certificate and private key.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#sslCertsInsert`.' }),
  ),
  operation: Schema.optionalKey(
    OperationSchema.annotate({
      description: 'The operation to track the ssl certs insert request.',
    }),
  ),
  serverCaCert: Schema.optionalKey(
    SslCertSchema.annotate({
      description:
        "The server Certificate Authority's certificate. If this is missing you can force a new one to be generated by calling resetSslConfig method on instances resource.",
    }),
  ),
}).annotate({ description: 'SslCert insert response.' })

export type SslCertsInsertResponse = Schema.Schema.Type<typeof SslCertsInsertResponseSchema>

export const SslCertsListResponseSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(SslCertSchema).annotate({
      description: 'List of client certificates for the instance.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#sslCertsList`.' }),
  ),
}).annotate({ description: 'SslCerts list response.' })

export type SslCertsListResponse = Schema.Schema.Type<typeof SslCertsListResponseSchema>

export const TierSchema = Schema.Struct({
  DiskQuota: Schema.optionalKey(
    Schema.String.annotate({ description: 'The maximum disk size of this tier in bytes.' }),
  ),
  RAM: Schema.optionalKey(
    Schema.String.annotate({ description: 'The maximum RAM usage of this tier in bytes.' }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'This is always `sql#tier`.' })),
  region: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The applicable regions for this tier.' }),
  ),
  tier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An identifier for the machine type, for example, `db-custom-1-3840`. For related information, see [Pricing](/sql/pricing).',
    }),
  ),
}).annotate({ description: 'A Google Cloud SQL service tier resource.' })

export type Tier = Schema.Schema.Type<typeof TierSchema>

export const TiersListResponseSchema = Schema.Struct({
  items: Schema.optionalKey(Schema.Array(TierSchema).annotate({ description: 'List of tiers.' })),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#tiersList`.' }),
  ),
}).annotate({ description: 'Tiers list response.' })

export type TiersListResponse = Schema.Schema.Type<typeof TiersListResponseSchema>

export const UserPasswordValidationPolicySchema = Schema.Struct({
  allowedFailedAttempts: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of failed login attempts allowed before user get locked.',
    }),
  ),
  enableFailedAttemptsCheck: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, failed login attempts check will be enabled.',
    }),
  ),
  enablePasswordVerification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, the user must specify the current password before changing the password. This flag is supported only for MySQL.',
    }),
  ),
  passwordExpirationDuration: Schema.optionalKey(
    Schema.String.annotate({ description: 'Expiration duration after password is updated.' }),
  ),
  status: Schema.optionalKey(
    PasswordStatusSchema.annotate({
      description: 'Output only. Read-only password status.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'User level password validation policy.' })

export type UserPasswordValidationPolicy = Schema.Schema.Type<
  typeof UserPasswordValidationPolicySchema
>

export const UserSchema = Schema.Struct({
  dualPasswordType: Schema.optionalKey(
    Schema.Literals([
      'DUAL_PASSWORD_TYPE_UNSPECIFIED',
      'NO_MODIFY_DUAL_PASSWORD',
      'NO_DUAL_PASSWORD',
      'DUAL_PASSWORD',
    ]).annotate({ description: 'Dual password status for the user.' }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This field is deprecated and will be removed from a future version of the API.',
    }),
  ),
  host: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The host from which the user can connect. For `insert` operations, host defaults to an empty string. For `update` operations, host is specified as part of the request URL. The host name cannot be updated after insertion. For a MySQL instance, it's required; for a PostgreSQL or SQL Server instance, it's optional.",
    }),
  ),
  instance: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the Cloud SQL instance. This does not include the project ID. Can be omitted for `update` because it is already specified on the URL.',
    }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'This is always `sql#user`.' })),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the user in the Cloud SQL instance. Can be omitted for `update` because it is already specified in the URL.',
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({ description: 'The password for the user.' }),
  ),
  passwordPolicy: Schema.optionalKey(
    UserPasswordValidationPolicySchema.annotate({
      description: 'User level password validation policy.',
    }),
  ),
  project: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The project ID of the project containing the Cloud SQL database. The Google apps domain is prefixed if applicable. Can be omitted for `update` because it is already specified on the URL.',
    }),
  ),
  sqlserverUserDetails: Schema.optionalKey(SqlServerUserDetailsSchema),
  type: Schema.optionalKey(
    Schema.Literals([
      'BUILT_IN',
      'CLOUD_IAM_USER',
      'CLOUD_IAM_SERVICE_ACCOUNT',
      'CLOUD_IAM_GROUP',
      'CLOUD_IAM_GROUP_USER',
      'CLOUD_IAM_GROUP_SERVICE_ACCOUNT',
    ]).annotate({
      description:
        "The user type. It determines the method to authenticate the user during login. The default is the database's built-in user type.",
    }),
  ),
}).annotate({ description: 'A Cloud SQL user resource.' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const UsersListResponseSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(UserSchema).annotate({ description: 'List of user resources in the instance.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'This is always `sql#usersList`.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unused.', jsonSchemaDeprecated: true }),
  ),
}).annotate({ description: 'User list response.' })

export type UsersListResponse = Schema.Schema.Type<typeof UsersListResponseSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/sqlservice.admin':
          'Manage your Google SQL Service instances',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/sqlservice.admin':
          'Manage your Google SQL Service instances',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1FlagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      databaseVersion: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FlagsListResponseSchema),
})

export const getV1ProjectsProjectInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(InstancesListResponseSchema),
})

export const postV1ProjectsProjectInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DatabaseInstanceSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1ProjectsProjectInstancesInstanceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DatabaseInstanceSchema),
})

export const putV1ProjectsProjectInstancesInstanceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DatabaseInstanceSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteV1ProjectsProjectInstancesInstanceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const patchV1ProjectsProjectInstancesInstanceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DatabaseInstanceSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1ProjectsProjectInstancesInstanceAddServerCaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1ProjectsProjectInstancesInstanceBackupRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BackupRunsListResponseSchema),
})

export const postV1ProjectsProjectInstancesInstanceBackupRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BackupRunSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1ProjectsProjectInstancesInstanceBackupRunsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String, id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BackupRunSchema),
})

export const deleteV1ProjectsProjectInstancesInstanceBackupRunsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String, id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1ProjectsProjectInstancesInstanceCloneHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(InstancesCloneRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1ProjectsProjectInstancesInstanceConnectSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      readTime: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConnectSettingsSchema),
})

export const postV1ProjectsProjectInstancesInstanceCreateEphemeralHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SslCertsCreateEphemeralRequestSchema),
  response: Schema.toStandardSchemaV1(SslCertSchema),
})

export const getV1ProjectsProjectInstancesInstanceDatabasesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DatabasesListResponseSchema),
})

export const postV1ProjectsProjectInstancesInstanceDatabasesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DatabaseSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1ProjectsProjectInstancesInstanceDatabasesDatabaseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String, database: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DatabaseSchema),
})

export const putV1ProjectsProjectInstancesInstanceDatabasesDatabaseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String, database: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DatabaseSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteV1ProjectsProjectInstancesInstanceDatabasesDatabaseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String, database: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const patchV1ProjectsProjectInstancesInstanceDatabasesDatabaseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String, database: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DatabaseSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1ProjectsProjectInstancesInstanceDemoteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(InstancesDemoteRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1ProjectsProjectInstancesInstanceDemoteMasterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(InstancesDemoteMasterRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1ProjectsProjectInstancesInstanceExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(InstancesExportRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1ProjectsProjectInstancesInstanceFailoverHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(InstancesFailoverRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1ProjectsProjectInstancesInstanceGetDiskShrinkConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SqlInstancesGetDiskShrinkConfigResponseSchema),
})

export const getV1ProjectsProjectInstancesInstanceGetLatestRecoveryTimeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SqlInstancesGetLatestRecoveryTimeResponseSchema),
})

export const postV1ProjectsProjectInstancesInstanceImportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(InstancesImportRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1ProjectsProjectInstancesInstanceListServerCasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(InstancesListServerCasResponseSchema),
})

export const postV1ProjectsProjectInstancesInstancePerformDiskShrinkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PerformDiskShrinkContextSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1ProjectsProjectInstancesInstancePromoteReplicaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      failover: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1ProjectsProjectInstancesInstanceReencryptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(InstancesReencryptRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1ProjectsProjectInstancesInstanceRescheduleMaintenanceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SqlInstancesRescheduleMaintenanceRequestBodySchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1ProjectsProjectInstancesInstanceResetReplicaSizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SqlInstancesResetReplicaSizeRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1ProjectsProjectInstancesInstanceResetSslConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1ProjectsProjectInstancesInstanceRestartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1ProjectsProjectInstancesInstanceRestoreBackupHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(InstancesRestoreBackupRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1ProjectsProjectInstancesInstanceRotateServerCaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(InstancesRotateServerCaRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1ProjectsProjectInstancesInstanceSslCertsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SslCertsListResponseSchema),
})

export const postV1ProjectsProjectInstancesInstanceSslCertsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SslCertsInsertRequestSchema),
  response: Schema.toStandardSchemaV1(SslCertsInsertResponseSchema),
})

export const getV1ProjectsProjectInstancesInstanceSslCertsSha1FingerprintHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      project: Schema.String,
      instance: Schema.String,
      sha1Fingerprint: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SslCertSchema),
})

export const deleteV1ProjectsProjectInstancesInstanceSslCertsSha1FingerprintHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        project: Schema.String,
        instance: Schema.String,
        sha1Fingerprint: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(OperationSchema),
  },
)

export const postV1ProjectsProjectInstancesInstanceStartExternalSyncHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SqlInstancesStartExternalSyncRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1ProjectsProjectInstancesInstanceStartReplicaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1ProjectsProjectInstancesInstanceStopReplicaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1ProjectsProjectInstancesInstanceSwitchoverHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      dbTimeout: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1ProjectsProjectInstancesInstanceTruncateLogHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(InstancesTruncateLogRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1ProjectsProjectInstancesInstanceUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UsersListResponseSchema),
})

export const putV1ProjectsProjectInstancesInstanceUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      host: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1ProjectsProjectInstancesInstanceUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteV1ProjectsProjectInstancesInstanceUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      host: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1ProjectsProjectInstancesInstanceUsersNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String, name: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      host: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postV1ProjectsProjectInstancesInstanceVerifyExternalSyncSettingsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ project: Schema.String, instance: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(SqlInstancesVerifyExternalSyncSettingsRequestSchema),
    response: Schema.toStandardSchemaV1(SqlInstancesVerifyExternalSyncSettingsResponseSchema),
  })

export const postV1ProjectsProjectInstancesInstanceGenerateEphemeralCertHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, instance: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenerateEphemeralCertRequestSchema),
  response: Schema.toStandardSchemaV1(GenerateEphemeralCertResponseSchema),
})

export const getV1ProjectsProjectOperationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      instance: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationsListResponseSchema),
})

export const getV1ProjectsProjectOperationsOperationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, operation: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1ProjectsProjectOperationsOperationCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project: Schema.String, operation: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getV1ProjectsProjectTiersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TiersListResponseSchema),
})
