import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AclEntrySchema = z
  .object({
    expirationTime: z
      .string()
      .meta({
        description:
          'The time when this access control entry expires in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      })
      .exactOptional(),
    kind: z.string().meta({ description: 'This is always `sql#aclEntry`.' }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'Optional. A label to identify this entry.' })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'The allowlisted value for the access control list.' })
      .exactOptional(),
  })
  .meta({ description: 'An entry for an Access Control list.' })

export type AclEntry = z.infer<typeof AclEntrySchema>

export const AdvancedMachineFeaturesSchema = z
  .object({
    threadsPerCore: z
      .int32()
      .meta({ description: 'The number of threads per physical core.' })
      .exactOptional(),
  })
  .meta({ description: 'Specifies options for controlling advanced machine features.' })

export type AdvancedMachineFeatures = z.infer<typeof AdvancedMachineFeaturesSchema>

export const ApiWarningSchema = z
  .object({
    code: z
      .enum([
        'SQL_API_WARNING_CODE_UNSPECIFIED',
        'REGION_UNREACHABLE',
        'MAX_RESULTS_EXCEEDS_LIMIT',
        'COMPROMISED_CREDENTIALS',
        'INTERNAL_STATE_FAILURE',
      ])
      .meta({ description: 'Code to uniquely identify the warning type.' })
      .exactOptional(),
    message: z.string().meta({ description: 'The warning message.' }).exactOptional(),
    region: z
      .string()
      .meta({ description: 'The region name for REGION_UNREACHABLE warning.' })
      .exactOptional(),
  })
  .meta({ description: 'An Admin API warning message.' })

export type ApiWarning = z.infer<typeof ApiWarningSchema>

export const BackupRetentionSettingsSchema = z
  .object({
    retainedBackups: z
      .int32()
      .meta({
        description:
          "Depending on the value of retention_unit, this is used to determine if a backup needs to be deleted. If retention_unit is 'COUNT', we will retain this many backups.",
      })
      .exactOptional(),
    retentionUnit: z
      .enum(['RETENTION_UNIT_UNSPECIFIED', 'COUNT'])
      .meta({ description: "The unit that 'retained_backups' represents." })
      .exactOptional(),
  })
  .meta({
    description:
      'We currently only support backup retention by specifying the number of backups we will retain.',
  })

export type BackupRetentionSettings = z.infer<typeof BackupRetentionSettingsSchema>

export const BackupConfigurationSchema = z
  .object({
    backupRetentionSettings: BackupRetentionSettingsSchema.meta({
      description: 'Backup retention settings.',
    }).exactOptional(),
    binaryLogEnabled: z
      .boolean()
      .meta({
        description:
          '(MySQL only) Whether binary log is enabled. If backup configuration is disabled, binarylog must be disabled as well.',
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'Whether this configuration is enabled.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({ description: 'This is always `sql#backupConfiguration`.' })
      .exactOptional(),
    location: z.string().meta({ description: 'Location of the backup' }).exactOptional(),
    pointInTimeRecoveryEnabled: z
      .boolean()
      .meta({ description: 'Whether point in time recovery is enabled.' })
      .exactOptional(),
    replicationLogArchivingEnabled: z
      .boolean()
      .meta({ description: 'Reserved for future use.' })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'Start time for the daily backup configuration in UTC timezone in the 24 hour format - `HH:MM`.',
      })
      .exactOptional(),
    transactionLogRetentionDays: z
      .int32()
      .meta({
        description:
          'The number of days of transaction logs we retain for point in time restore, from 1-7.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Database instance backup configuration.' })

export type BackupConfiguration = z.infer<typeof BackupConfigurationSchema>

export const BackupContextSchema = z
  .object({
    backupId: z.string().meta({ description: 'The identifier of the backup.' }).exactOptional(),
    kind: z.string().meta({ description: 'This is always `sql#backupContext`.' }).exactOptional(),
  })
  .meta({ description: 'Backup context.' })

export type BackupContext = z.infer<typeof BackupContextSchema>

export const BackupReencryptionConfigSchema = z
  .object({
    backupLimit: z.int32().meta({ description: 'Backup re-encryption limit' }).exactOptional(),
    backupType: z
      .enum(['BACKUP_TYPE_UNSPECIFIED', 'AUTOMATED', 'ON_DEMAND'])
      .meta({ description: 'Type of backups users want to re-encrypt.' })
      .exactOptional(),
  })
  .meta({ description: 'Backup Reencryption Config' })

export type BackupReencryptionConfig = z.infer<typeof BackupReencryptionConfigSchema>

export const DiskEncryptionConfigurationSchema = z
  .object({
    kind: z
      .string()
      .meta({ description: 'This is always `sql#diskEncryptionConfiguration`.' })
      .exactOptional(),
    kmsKeyName: z
      .string()
      .meta({ description: 'Resource name of KMS key for disk encryption' })
      .exactOptional(),
  })
  .meta({ description: 'Disk encryption configuration for an instance.' })

export type DiskEncryptionConfiguration = z.infer<typeof DiskEncryptionConfigurationSchema>

export const DiskEncryptionStatusSchema = z
  .object({
    kind: z
      .string()
      .meta({ description: 'This is always `sql#diskEncryptionStatus`.' })
      .exactOptional(),
    kmsKeyVersionName: z
      .string()
      .meta({ description: 'KMS key version used to encrypt the Cloud SQL instance resource' })
      .exactOptional(),
  })
  .meta({ description: 'Disk encryption status for an instance.' })

export type DiskEncryptionStatus = z.infer<typeof DiskEncryptionStatusSchema>

export const OperationErrorSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'Identifies the specific error that occurred.' })
      .exactOptional(),
    kind: z.string().meta({ description: 'This is always `sql#operationError`.' }).exactOptional(),
    message: z
      .string()
      .meta({ description: 'Additional information about the error encountered.' })
      .exactOptional(),
  })
  .meta({ description: 'Database instance operation error.' })

export type OperationError = z.infer<typeof OperationErrorSchema>

export const BackupRunSchema = z
  .object({
    backupKind: z
      .enum(['SQL_BACKUP_KIND_UNSPECIFIED', 'SNAPSHOT', 'PHYSICAL'])
      .meta({ description: 'Specifies the kind of backup, PHYSICAL or DEFAULT_SNAPSHOT.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of this run, only applicable to on-demand backups.' })
      .exactOptional(),
    diskEncryptionConfiguration: DiskEncryptionConfigurationSchema.meta({
      description: 'Encryption configuration specific to a backup.',
    }).exactOptional(),
    diskEncryptionStatus: DiskEncryptionStatusSchema.meta({
      description: 'Encryption status specific to a backup.',
    }).exactOptional(),
    endTime: z
      .string()
      .meta({
        description:
          'The time the backup operation completed in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      })
      .exactOptional(),
    enqueuedTime: z
      .string()
      .meta({
        description:
          'The time the run was enqueued in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      })
      .exactOptional(),
    error: OperationErrorSchema.meta({
      description:
        'Information about why the backup operation failed. This is only present if the run has the FAILED status.',
    }).exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The identifier for this backup run. Unique only for a specific Cloud SQL instance.',
      })
      .exactOptional(),
    instance: z.string().meta({ description: 'Name of the database instance.' }).exactOptional(),
    kind: z.string().meta({ description: 'This is always `sql#backupRun`.' }).exactOptional(),
    location: z.string().meta({ description: 'Location of the backups.' }).exactOptional(),
    selfLink: z.string().meta({ description: 'The URI of this resource.' }).exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'The time the backup operation actually started in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      })
      .exactOptional(),
    status: z
      .enum([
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
      ])
      .meta({ description: 'The status of this run.' })
      .exactOptional(),
    timeZone: z
      .string()
      .meta({
        description:
          'Backup time zone to prevent restores to an instance with a different time zone. Now relevant only for SQL Server.',
      })
      .exactOptional(),
    type: z
      .enum(['SQL_BACKUP_RUN_TYPE_UNSPECIFIED', 'AUTOMATED', 'ON_DEMAND'])
      .meta({
        description:
          'The type of this run; can be either "AUTOMATED" or "ON_DEMAND" or "FINAL". This field defaults to "ON_DEMAND" and is ignored, when specified for insert requests.',
      })
      .exactOptional(),
    windowStartTime: z
      .string()
      .meta({
        description:
          'The start time of the backup window during which this the backup was attempted in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A BackupRun resource.' })

export type BackupRun = z.infer<typeof BackupRunSchema>

export const BackupRunsListResponseSchema = z
  .object({
    items: z
      .array(BackupRunSchema)
      .meta({
        description: 'A list of backup runs in reverse chronological order of the enqueued time.',
      })
      .exactOptional(),
    kind: z.string().meta({ description: 'This is always `sql#backupRunsList`.' }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Backup run list results.' })

export type BackupRunsListResponse = z.infer<typeof BackupRunsListResponseSchema>

export const BinLogCoordinatesSchema = z
  .object({
    binLogFileName: z
      .string()
      .meta({ description: 'Name of the binary log file for a Cloud SQL instance.' })
      .exactOptional(),
    binLogPosition: z
      .string()
      .meta({ description: 'Position (offset) within the binary log file.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({ description: 'This is always `sql#binLogCoordinates`.' })
      .exactOptional(),
  })
  .meta({ description: 'Binary log coordinates.' })

export type BinLogCoordinates = z.infer<typeof BinLogCoordinatesSchema>

export const CloneContextSchema = z
  .object({
    allocatedIpRange: z
      .string()
      .meta({
        description:
          'The name of the allocated ip range for the private ip Cloud SQL instance. For example: "google-managed-services-default". If set, the cloned instance ip will be created in the allocated range. The range name must comply with [RFC 1035](https://tools.ietf.org/html/rfc1035). Specifically, the name must be 1-63 characters long and match the regular expression [a-z]([-a-z0-9]*[a-z0-9])?. Reserved for future use.',
      })
      .exactOptional(),
    binLogCoordinates: BinLogCoordinatesSchema.meta({
      description:
        'Binary log coordinates, if specified, identify the position up to which the source instance is cloned. If not specified, the source instance is cloned up to the most recent binary log coordinates.',
    }).exactOptional(),
    databaseNames: z
      .array(z.string())
      .meta({
        description:
          '(SQL Server only) Clone only the specified databases from the source instance. Clone all databases if empty.',
      })
      .exactOptional(),
    destinationInstanceName: z
      .string()
      .meta({ description: 'Name of the Cloud SQL instance to be created as a clone.' })
      .exactOptional(),
    kind: z.string().meta({ description: 'This is always `sql#cloneContext`.' }).exactOptional(),
    pitrTimestampMs: z.string().meta({ description: 'Reserved for future use.' }).exactOptional(),
    pointInTime: z
      .string()
      .meta({
        description:
          'Timestamp, if specified, identifies the time to which the source instance is cloned.',
      })
      .exactOptional(),
    preferredZone: z
      .string()
      .meta({
        description:
          'Optional. (Point-in-time recovery for PostgreSQL only) Clone to an instance in the specified zone. If no zone is specified, clone to the same zone as the source instance.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Database instance clone context.' })

export type CloneContext = z.infer<typeof CloneContextSchema>

export const IpMappingSchema = z
  .object({
    ipAddress: z.string().meta({ description: 'The IP address assigned.' }).exactOptional(),
    timeToRetire: z
      .string()
      .meta({
        description:
          'The due time for this IP to be retired in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`. This field is only available when the IP is scheduled to be retired.',
      })
      .exactOptional(),
    type: z
      .enum([
        'SQL_IP_ADDRESS_TYPE_UNSPECIFIED',
        'PRIMARY',
        'OUTGOING',
        'PRIVATE',
        'MIGRATED_1ST_GEN',
      ])
      .meta({
        description:
          'The type of this IP address. A `PRIMARY` address is a public address that can accept incoming connections. A `PRIVATE` address is a private address that can accept incoming connections. An `OUTGOING` address is the source address of connections originating from the instance, if supported.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Database instance IP mapping' })

export type IpMapping = z.infer<typeof IpMappingSchema>

export const SslCertSchema = z
  .object({
    cert: z.string().meta({ description: 'PEM representation.' }).exactOptional(),
    certSerialNumber: z
      .string()
      .meta({ description: 'Serial number, as extracted from the certificate.' })
      .exactOptional(),
    commonName: z
      .string()
      .meta({ description: 'User supplied name. Constrained to [a-zA-Z.-_ ]+.' })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'The time when the certificate was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`',
      })
      .exactOptional(),
    expirationTime: z
      .string()
      .meta({
        description:
          'The time when the certificate expires in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      })
      .exactOptional(),
    instance: z.string().meta({ description: 'Name of the database instance.' }).exactOptional(),
    kind: z.string().meta({ description: 'This is always `sql#sslCert`.' }).exactOptional(),
    selfLink: z.string().meta({ description: 'The URI of this resource.' }).exactOptional(),
    sha1Fingerprint: z.string().meta({ description: 'Sha1 Fingerprint.' }).exactOptional(),
  })
  .meta({ description: 'SslCerts Resource' })

export type SslCert = z.infer<typeof SslCertSchema>

export const ConnectSettingsSchema = z
  .object({
    backendType: z
      .enum(['SQL_BACKEND_TYPE_UNSPECIFIED', 'FIRST_GEN', 'SECOND_GEN', 'EXTERNAL'])
      .meta({
        description:
          '`SECOND_GEN`: Cloud SQL database instance. `EXTERNAL`: A database server that is not managed by Google. This property is read-only; use the `tier` property in the `settings` object to determine the database type.',
      })
      .exactOptional(),
    databaseVersion: z
      .enum([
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
      ])
      .meta({
        description:
          'The database engine type and version. The `databaseVersion` field cannot be changed after instance creation. MySQL instances: `MYSQL_8_0`, `MYSQL_5_7` (default), or `MYSQL_5_6`. PostgreSQL instances: `POSTGRES_9_6`, `POSTGRES_10`, `POSTGRES_11`, `POSTGRES_12` (default), `POSTGRES_13`, or `POSTGRES_14`. SQL Server instances: `SQLSERVER_2017_STANDARD` (default), `SQLSERVER_2017_ENTERPRISE`, `SQLSERVER_2017_EXPRESS`, `SQLSERVER_2017_WEB`, `SQLSERVER_2019_STANDARD`, `SQLSERVER_2019_ENTERPRISE`, `SQLSERVER_2019_EXPRESS`, or `SQLSERVER_2019_WEB`.',
      })
      .exactOptional(),
    dnsName: z.string().meta({ description: 'The dns name of the instance.' }).exactOptional(),
    ipAddresses: z
      .array(IpMappingSchema)
      .meta({ description: 'The assigned IP addresses for the instance.' })
      .exactOptional(),
    kind: z.string().meta({ description: 'This is always `sql#connectSettings`.' }).exactOptional(),
    pscEnabled: z
      .boolean()
      .meta({ description: 'Whether PSC connectivity is enabled for this instance.' })
      .exactOptional(),
    region: z
      .string()
      .meta({
        description:
          'The cloud region for the instance. For example, `us-central1`, `europe-west1`. The region cannot be changed after instance creation.',
      })
      .exactOptional(),
    serverCaCert: SslCertSchema.meta({ description: 'SSL configuration.' }).exactOptional(),
  })
  .meta({ description: 'Connect settings retrieval response.' })

export type ConnectSettings = z.infer<typeof ConnectSettingsSchema>

export const DataCacheConfigSchema = z
  .object({
    dataCacheEnabled: z
      .boolean()
      .meta({ description: 'Whether data cache is enabled for the instance.' })
      .exactOptional(),
  })
  .meta({ description: 'Data cache configurations.' })

export type DataCacheConfig = z.infer<typeof DataCacheConfigSchema>

export const SqlServerDatabaseDetailsSchema = z
  .object({
    compatibilityLevel: z
      .int32()
      .meta({
        description: 'The version of SQL Server with which the database is to be made compatible',
      })
      .exactOptional(),
    recoveryModel: z
      .string()
      .meta({ description: 'The recovery model of a SQL Server database' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a Sql Server database on the Cloud SQL instance.' })

export type SqlServerDatabaseDetails = z.infer<typeof SqlServerDatabaseDetailsSchema>

export const DatabaseSchema = z
  .object({
    charset: z.string().meta({ description: 'The Cloud SQL charset value.' }).exactOptional(),
    collation: z.string().meta({ description: 'The Cloud SQL collation value.' }).exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'This field is deprecated and will be removed from a future version of the API.',
      })
      .exactOptional(),
    instance: z
      .string()
      .meta({
        description: 'The name of the Cloud SQL instance. This does not include the project ID.',
      })
      .exactOptional(),
    kind: z.string().meta({ description: 'This is always `sql#database`.' }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the database in the Cloud SQL instance. This does not include the project ID or instance name.',
      })
      .exactOptional(),
    project: z
      .string()
      .meta({
        description:
          'The project ID of the project containing the Cloud SQL database. The Google apps domain is prefixed if applicable.',
      })
      .exactOptional(),
    selfLink: z.string().meta({ description: 'The URI of this resource.' }).exactOptional(),
    sqlserverDatabaseDetails: SqlServerDatabaseDetailsSchema.exactOptional(),
  })
  .meta({ description: 'Represents a SQL database on the Cloud SQL instance.' })

export type Database = z.infer<typeof DatabaseSchema>

export const DatabaseFlagsSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The name of the flag. These flags are passed at instance startup, so include both server options and system variables. Flags are specified with underscores, not hyphens. For more information, see [Configuring Database Flags](https://cloud.google.com/sql/docs/mysql/flags) in the Cloud SQL documentation.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          "The value of the flag. Boolean flags are set to `on` for true and `off` for false. This field must be omitted if the flag doesn't take a value.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Database flags for Cloud SQL instances.' })

export type DatabaseFlags = z.infer<typeof DatabaseFlagsSchema>

export const InstanceReferenceSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The name of the Cloud SQL instance being referenced. This does not include the project ID.',
      })
      .exactOptional(),
    project: z
      .string()
      .meta({
        description:
          'The project ID of the Cloud SQL instance being referenced. The default is the same project ID as the instance references it.',
      })
      .exactOptional(),
    region: z
      .string()
      .meta({ description: 'The region of the Cloud SQL instance being referenced.' })
      .exactOptional(),
  })
  .meta({ description: 'Reference to another Cloud SQL instance.' })

export type InstanceReference = z.infer<typeof InstanceReferenceSchema>

export const OnPremisesConfigurationSchema = z
  .object({
    caCertificate: z
      .string()
      .meta({ description: "PEM representation of the trusted CA's x509 certificate." })
      .exactOptional(),
    clientCertificate: z
      .string()
      .meta({ description: "PEM representation of the replica's x509 certificate." })
      .exactOptional(),
    clientKey: z
      .string()
      .meta({
        description:
          "PEM representation of the replica's private key. The corresponsing public key is encoded in the client's certificate.",
      })
      .exactOptional(),
    dumpFilePath: z
      .string()
      .meta({ description: 'The dump file to create the Cloud SQL replica.' })
      .exactOptional(),
    hostPort: z
      .string()
      .meta({ description: 'The host and port of the on-premises instance in host:port format' })
      .exactOptional(),
    kind: z
      .string()
      .meta({ description: 'This is always `sql#onPremisesConfiguration`.' })
      .exactOptional(),
    password: z
      .string()
      .meta({ description: 'The password for connecting to on-premises instance.' })
      .exactOptional(),
    sourceInstance: InstanceReferenceSchema.meta({
      description: 'The reference to Cloud SQL instance if the source is Cloud SQL.',
    }).exactOptional(),
    username: z
      .string()
      .meta({ description: 'The username for connecting to on-premises instance.' })
      .exactOptional(),
  })
  .meta({ description: 'On-premises instance configuration.' })

export type OnPremisesConfiguration = z.infer<typeof OnPremisesConfigurationSchema>

export const SqlOutOfDiskReportSchema = z
  .object({
    sqlMinRecommendedIncreaseSizeGb: z
      .int32()
      .meta({
        description:
          'The minimum recommended increase size in GigaBytes This field is consumed by the frontend * Writers: * the proactive database wellness job for OOD. * Readers:',
      })
      .exactOptional(),
    sqlOutOfDiskState: z
      .enum(['SQL_OUT_OF_DISK_STATE_UNSPECIFIED', 'NORMAL', 'SOFT_SHUTDOWN'])
      .meta({
        description:
          'This field represents the state generated by the proactive database wellness job for OutOfDisk issues. * Writers: * the proactive database wellness job for OOD. * Readers: * the proactive database wellness job',
      })
      .exactOptional(),
  })
  .meta({
    description: 'This message wraps up the information written by out-of-disk detection job.',
  })

export type SqlOutOfDiskReport = z.infer<typeof SqlOutOfDiskReportSchema>

export const MySqlReplicaConfigurationSchema = z
  .object({
    caCertificate: z
      .string()
      .meta({ description: "PEM representation of the trusted CA's x509 certificate." })
      .exactOptional(),
    clientCertificate: z
      .string()
      .meta({ description: "PEM representation of the replica's x509 certificate." })
      .exactOptional(),
    clientKey: z
      .string()
      .meta({
        description:
          "PEM representation of the replica's private key. The corresponsing public key is encoded in the client's certificate.",
      })
      .exactOptional(),
    connectRetryInterval: z
      .int32()
      .meta({
        description: "Seconds to wait between connect retries. MySQL's default is 60 seconds.",
      })
      .exactOptional(),
    dumpFilePath: z
      .string()
      .meta({
        description:
          'Path to a SQL dump file in Google Cloud Storage from which the replica instance is to be created. The URI is in the form gs://bucketName/fileName. Compressed gzip files (.gz) are also supported. Dumps have the binlog co-ordinates from which replication begins. This can be accomplished by setting --master-data to 1 when using mysqldump.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({ description: 'This is always `sql#mysqlReplicaConfiguration`.' })
      .exactOptional(),
    masterHeartbeatPeriod: z
      .string()
      .meta({ description: 'Interval in milliseconds between replication heartbeats.' })
      .exactOptional(),
    password: z
      .string()
      .meta({ description: 'The password for the replication connection.' })
      .exactOptional(),
    sslCipher: z
      .string()
      .meta({ description: 'A list of permissible ciphers to use for SSL encryption.' })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'The username for the replication connection.' })
      .exactOptional(),
    verifyServerCertificate: z
      .boolean()
      .meta({
        description:
          "Whether or not to check the primary instance's Common Name value in the certificate that it sends during the SSL handshake.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Read-replica configuration specific to MySQL databases.' })

export type MySqlReplicaConfiguration = z.infer<typeof MySqlReplicaConfigurationSchema>

export const ReplicaConfigurationSchema = z
  .object({
    cascadableReplica: z
      .boolean()
      .meta({
        description:
          'Optional. Specifies if a SQL Server replica is a cascadable replica. A cascadable replica is a SQL Server cross region replica that supports replica(s) under it.',
      })
      .exactOptional(),
    failoverTarget: z
      .boolean()
      .meta({
        description:
          'Specifies if the replica is the failover target. If the field is set to `true`, the replica will be designated as a failover replica. In case the primary instance fails, the replica instance will be promoted as the new primary instance. Only one replica can be specified as failover target, and the replica has to be in different zone with the primary instance.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({ description: 'This is always `sql#replicaConfiguration`.' })
      .exactOptional(),
    mysqlReplicaConfiguration: MySqlReplicaConfigurationSchema.meta({
      description:
        'MySQL specific configuration when replicating from a MySQL on-premises primary instance. Replication configuration information such as the username, password, certificates, and keys are not stored in the instance metadata. The configuration information is used only to set up the replication connection and is stored by MySQL in a file named `master.info` in the data directory.',
    }).exactOptional(),
  })
  .meta({ description: 'Read-replica configuration for connecting to the primary instance.' })

export type ReplicaConfiguration = z.infer<typeof ReplicaConfigurationSchema>

export const SqlScheduledMaintenanceSchema = z
  .object({
    canDefer: z.boolean().meta({ deprecated: true }).exactOptional(),
    canReschedule: z
      .boolean()
      .meta({ description: 'If the scheduled maintenance can be rescheduled.' })
      .exactOptional(),
    scheduleDeadlineTime: z
      .string()
      .meta({ description: 'Maintenance cannot be rescheduled to start beyond this deadline.' })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description: 'The start time of any upcoming scheduled maintenance for this instance.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Any scheduled maintenance for this instance.' })

export type SqlScheduledMaintenance = z.infer<typeof SqlScheduledMaintenanceSchema>

export const SqlActiveDirectoryConfigSchema = z
  .object({
    domain: z
      .string()
      .meta({ description: 'The name of the domain (e.g., mydomain.com).' })
      .exactOptional(),
    kind: z
      .string()
      .meta({ description: 'This is always sql#activeDirectoryConfig.' })
      .exactOptional(),
  })
  .meta({
    description: 'Active Directory configuration, relevant only for Cloud SQL for SQL Server.',
  })

export type SqlActiveDirectoryConfig = z.infer<typeof SqlActiveDirectoryConfigSchema>

export const DenyMaintenancePeriodSchema = z
  .object({
    endDate: z
      .string()
      .meta({
        description:
          '"deny maintenance period" end date. If the year of the end date is empty, the year of the start date also must be empty. In this case, it means the no maintenance interval recurs every year. The date is in format yyyy-mm-dd i.e., 2020-11-01, or mm-dd, i.e., 11-01',
      })
      .exactOptional(),
    startDate: z
      .string()
      .meta({
        description:
          '"deny maintenance period" start date. If the year of the start date is empty, the year of the end date also must be empty. In this case, it means the deny maintenance period recurs every year. The date is in format yyyy-mm-dd i.e., 2020-11-01, or mm-dd, i.e., 11-01',
      })
      .exactOptional(),
    time: z
      .string()
      .meta({
        description:
          'Time in UTC when the "deny maintenance period" starts on start_date and ends on end_date. The time is in format: HH:mm:SS, i.e., 00:00:00',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Deny maintenance Periods. This specifies a date range during when all CSA rollout will be denied.',
  })

export type DenyMaintenancePeriod = z.infer<typeof DenyMaintenancePeriodSchema>

export const InsightsConfigSchema = z
  .object({
    queryInsightsEnabled: z
      .boolean()
      .meta({ description: 'Whether Query Insights feature is enabled.' })
      .exactOptional(),
    queryPlansPerMinute: z
      .int32()
      .meta({
        description:
          'Number of query execution plans captured by Insights per minute for all queries combined. Default is 5.',
      })
      .exactOptional(),
    queryStringLength: z
      .int32()
      .meta({
        description:
          'Maximum query length stored in bytes. Default value: 1024 bytes. Range: 256-4500 bytes. Query length more than this field value will be truncated to this value. When unset, query length will be the default value. Changing query length will restart the database.',
      })
      .exactOptional(),
    recordApplicationTags: z
      .boolean()
      .meta({
        description: 'Whether Query Insights will record application tags from query when enabled.',
      })
      .exactOptional(),
    recordClientAddress: z
      .boolean()
      .meta({ description: 'Whether Query Insights will record client address when enabled.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Insights configuration. This specifies when Cloud SQL Insights feature is enabled and optional configuration.',
  })

export type InsightsConfig = z.infer<typeof InsightsConfigSchema>

export const PscConfigSchema = z
  .object({
    allowedConsumerProjects: z
      .array(z.string())
      .meta({
        description:
          'Optional. The list of consumer projects that are allow-listed for PSC connections to this instance. This instance can be connected to with PSC from any network in these projects. Each consumer project in this list may be represented by a project number (numeric) or by a project id (alphanumeric).',
      })
      .exactOptional(),
    pscEnabled: z
      .boolean()
      .meta({ description: 'Whether PSC connectivity is enabled for this instance.' })
      .exactOptional(),
  })
  .meta({ description: 'PSC settings for a Cloud SQL instance.' })

export type PscConfig = z.infer<typeof PscConfigSchema>

export const IpConfigurationSchema = z
  .object({
    allocatedIpRange: z
      .string()
      .meta({
        description:
          'The name of the allocated ip range for the private ip Cloud SQL instance. For example: "google-managed-services-default". If set, the instance ip will be created in the allocated range. The range name must comply with [RFC 1035](https://tools.ietf.org/html/rfc1035). Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?.`',
      })
      .exactOptional(),
    authorizedNetworks: z
      .array(AclEntrySchema)
      .meta({
        description:
          "The list of external networks that are allowed to connect to the instance using the IP. In 'CIDR' notation, also known as 'slash' notation (for example: `157.197.200.0/24`).",
      })
      .exactOptional(),
    enablePrivatePathForGoogleCloudServices: z
      .boolean()
      .meta({
        description:
          'Controls connectivity to private IP instances from Google services, such as BigQuery.',
      })
      .exactOptional(),
    ipv4Enabled: z
      .boolean()
      .meta({ description: 'Whether the instance is assigned a public IP address or not.' })
      .exactOptional(),
    privateNetwork: z
      .string()
      .meta({
        description:
          'The resource link for the VPC network from which the Cloud SQL instance is accessible for private IP. For example, `/projects/myProject/global/networks/default`. This setting can be updated, but it cannot be removed after it is set.',
      })
      .exactOptional(),
    pscConfig: PscConfigSchema.meta({
      description: 'PSC settings for this instance.',
    }).exactOptional(),
    requireSsl: z
      .boolean()
      .meta({
        description:
          "Use `ssl_mode` instead for MySQL and PostgreSQL. SQL Server uses this flag. Whether SSL/TLS connections over IP are enforced. If set to false, then allow both non-SSL/non-TLS and SSL/TLS connections. For SSL/TLS connections, the client certificate won't be verified. If set to true, then only allow connections encrypted with SSL/TLS and with valid client certificates. If you want to enforce SSL/TLS without enforcing the requirement for valid client certificates, then use the `ssl_mode` flag instead of the `require_ssl` flag.",
      })
      .exactOptional(),
    sslMode: z
      .enum([
        'SSL_MODE_UNSPECIFIED',
        'ALLOW_UNENCRYPTED_AND_ENCRYPTED',
        'ENCRYPTED_ONLY',
        'TRUSTED_CLIENT_CERTIFICATE_REQUIRED',
      ])
      .meta({
        description:
          'Specify how SSL/TLS is enforced in database connections. MySQL and PostgreSQL use the `ssl_mode` flag. If you must use the `require_ssl` flag for backward compatibility, then only the following value pairs are valid: * `ssl_mode=ALLOW_UNENCRYPTED_AND_ENCRYPTED` and `require_ssl=false` * `ssl_mode=ENCRYPTED_ONLY` and `require_ssl=false` * `ssl_mode=TRUSTED_CLIENT_CERTIFICATE_REQUIRED` and `require_ssl=true` The value of `ssl_mode` gets priority over the value of `require_ssl`. For example, for the pair `ssl_mode=ENCRYPTED_ONLY` and `require_ssl=false`, the `ssl_mode=ENCRYPTED_ONLY` means only accept SSL connections, while the `require_ssl=false` means accept both non-SSL and SSL connections. MySQL and PostgreSQL databases respect `ssl_mode` in this case and accept only SSL connections. SQL Server uses the `require_ssl` flag. You can set the value for this flag to `true` or `false`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'IP Management configuration.' })

export type IpConfiguration = z.infer<typeof IpConfigurationSchema>

export const LocationPreferenceSchema = z
  .object({
    followGaeApplication: z
      .string()
      .meta({
        description:
          'The App Engine application to follow, it must be in the same region as the Cloud SQL instance. WARNING: Changing this might restart the instance.',
        deprecated: true,
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({ description: 'This is always `sql#locationPreference`.' })
      .exactOptional(),
    secondaryZone: z
      .string()
      .meta({
        description:
          "The preferred Compute Engine zone for the secondary/failover (for example: us-central1-a, us-central1-b, etc.). To disable this field, set it to 'no_secondary_zone'.",
      })
      .exactOptional(),
    zone: z
      .string()
      .meta({
        description:
          'The preferred Compute Engine zone (for example: us-central1-a, us-central1-b, etc.). WARNING: Changing this might restart the instance.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Preferred location. This specifies where a Cloud SQL instance is located. Note that if the preferred location is not available, the instance will be located as close as possible within the region. Only one location may be specified.',
  })

export type LocationPreference = z.infer<typeof LocationPreferenceSchema>

export const MaintenanceWindowSchema = z
  .object({
    day: z.int32().meta({ description: 'day of week (1-7), starting on Monday.' }).exactOptional(),
    hour: z.int32().meta({ description: 'hour of day - 0 to 23.' }).exactOptional(),
    kind: z
      .string()
      .meta({ description: 'This is always `sql#maintenanceWindow`.' })
      .exactOptional(),
    updateTrack: z
      .enum(['SQL_UPDATE_TRACK_UNSPECIFIED', 'canary', 'stable', 'week5'])
      .meta({
        description:
          'Maintenance timing setting: `canary` (Earlier) or `stable` (Later). [Learn more](https://cloud.google.com/sql/docs/mysql/instance-settings#maintenance-timing-2ndgen).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Maintenance window. This specifies when a Cloud SQL instance is restarted for system maintenance purposes.',
  })

export type MaintenanceWindow = z.infer<typeof MaintenanceWindowSchema>

export const PasswordValidationPolicySchema = z
  .object({
    complexity: z
      .enum(['COMPLEXITY_UNSPECIFIED', 'COMPLEXITY_DEFAULT'])
      .meta({ description: 'The complexity of the password.' })
      .exactOptional(),
    disallowCompromisedCredentials: z
      .boolean()
      .meta({
        description: 'This field is deprecated and will be removed in a future version of the API.',
        deprecated: true,
      })
      .exactOptional(),
    disallowUsernameSubstring: z
      .boolean()
      .meta({ description: 'Disallow username as a part of the password.' })
      .exactOptional(),
    enablePasswordPolicy: z
      .boolean()
      .meta({ description: 'Whether the password policy is enabled or not.' })
      .exactOptional(),
    minLength: z
      .int32()
      .meta({ description: 'Minimum number of characters allowed.' })
      .exactOptional(),
    passwordChangeInterval: z
      .string()
      .meta({
        description:
          'Minimum interval after which the password can be changed. This flag is only supported for PostgreSQL.',
      })
      .exactOptional(),
    reuseInterval: z
      .int32()
      .meta({ description: 'Number of previous passwords that cannot be reused.' })
      .exactOptional(),
  })
  .meta({ description: 'Database instance local user password validation policy' })

export type PasswordValidationPolicy = z.infer<typeof PasswordValidationPolicySchema>

export const SqlServerAuditConfigSchema = z
  .object({
    bucket: z
      .string()
      .meta({ description: 'The name of the destination bucket (e.g., gs://mybucket).' })
      .exactOptional(),
    kind: z
      .string()
      .meta({ description: 'This is always sql#sqlServerAuditConfig' })
      .exactOptional(),
    retentionInterval: z
      .string()
      .meta({ description: 'How long to keep generated audit files.' })
      .exactOptional(),
    uploadInterval: z
      .string()
      .meta({ description: 'How often to upload generated audit files.' })
      .exactOptional(),
  })
  .meta({ description: 'SQL Server specific audit configuration.' })

export type SqlServerAuditConfig = z.infer<typeof SqlServerAuditConfigSchema>

export const SettingsSchema = z
  .object({
    activationPolicy: z
      .enum(['SQL_ACTIVATION_POLICY_UNSPECIFIED', 'ALWAYS', 'NEVER', 'ON_DEMAND'])
      .meta({
        description:
          'The activation policy specifies when the instance is activated; it is applicable only when the instance state is RUNNABLE. Valid values: * `ALWAYS`: The instance is on, and remains so even in the absence of connection requests. * `NEVER`: The instance is off; it is not activated, even if a connection request arrives.',
      })
      .exactOptional(),
    activeDirectoryConfig: SqlActiveDirectoryConfigSchema.meta({
      description: 'Active Directory configuration, relevant only for Cloud SQL for SQL Server.',
    }).exactOptional(),
    advancedMachineFeatures: AdvancedMachineFeaturesSchema.meta({
      description:
        'Specifies advance machine configuration for the instance relevant only for SQL Server.',
    }).exactOptional(),
    authorizedGaeApplications: z
      .array(z.string())
      .meta({
        description:
          'The App Engine app IDs that can access this instance. (Deprecated) Applied to First Generation instances only.',
        deprecated: true,
      })
      .exactOptional(),
    availabilityType: z
      .enum(['SQL_AVAILABILITY_TYPE_UNSPECIFIED', 'ZONAL', 'REGIONAL'])
      .meta({
        description:
          'Availability type. Potential values: * `ZONAL`: The instance serves data from only one zone. Outages in that zone affect data accessibility. * `REGIONAL`: The instance can serve data from more than one zone in a region (it is highly available)./ For more information, see [Overview of the High Availability Configuration](https://cloud.google.com/sql/docs/mysql/high-availability).',
      })
      .exactOptional(),
    backupConfiguration: BackupConfigurationSchema.meta({
      description: 'The daily backup configuration for the instance.',
    }).exactOptional(),
    collation: z
      .string()
      .meta({ description: 'The name of server Instance collation.' })
      .exactOptional(),
    connectorEnforcement: z
      .enum(['CONNECTOR_ENFORCEMENT_UNSPECIFIED', 'NOT_REQUIRED', 'REQUIRED'])
      .meta({
        description:
          'Specifies if connections must use Cloud SQL connectors. Option values include the following: `NOT_REQUIRED` (Cloud SQL instances can be connected without Cloud SQL Connectors) and `REQUIRED` (Only allow connections that use Cloud SQL Connectors). Note that using REQUIRED disables all existing authorized networks. If this field is not specified when creating a new instance, NOT_REQUIRED is used. If this field is not specified when patching or updating an existing instance, it is left unchanged in the instance.',
      })
      .exactOptional(),
    crashSafeReplicationEnabled: z
      .boolean()
      .meta({
        description:
          'Configuration specific to read replica instances. Indicates whether database flags for crash-safe replication are enabled. This property was only applicable to First Generation instances.',
        deprecated: true,
      })
      .exactOptional(),
    dataCacheConfig: DataCacheConfigSchema.meta({
      description: 'Configuration for data cache.',
    }).exactOptional(),
    dataDiskSizeGb: z
      .string()
      .meta({ description: 'The size of data disk, in GB. The data disk size minimum is 10GB.' })
      .exactOptional(),
    dataDiskType: z
      .enum(['SQL_DATA_DISK_TYPE_UNSPECIFIED', 'PD_SSD', 'PD_HDD', 'OBSOLETE_LOCAL_SSD'])
      .meta({
        description:
          'The type of data disk: `PD_SSD` (default) or `PD_HDD`. Not used for First Generation instances.',
      })
      .exactOptional(),
    databaseFlags: z
      .array(DatabaseFlagsSchema)
      .meta({ description: 'The database flags passed to the instance at startup.' })
      .exactOptional(),
    databaseReplicationEnabled: z
      .boolean()
      .meta({
        description:
          'Configuration specific to read replica instances. Indicates whether replication is enabled or not. WARNING: Changing this restarts the instance.',
      })
      .exactOptional(),
    deletionProtectionEnabled: z
      .boolean()
      .meta({ description: 'Configuration to protect against accidental instance deletion.' })
      .exactOptional(),
    denyMaintenancePeriods: z
      .array(DenyMaintenancePeriodSchema)
      .meta({ description: 'Deny maintenance periods' })
      .exactOptional(),
    edition: z
      .enum(['EDITION_UNSPECIFIED', 'ENTERPRISE', 'ENTERPRISE_PLUS'])
      .meta({ description: 'Optional. The edition of the instance.' })
      .exactOptional(),
    insightsConfig: InsightsConfigSchema.meta({
      description: 'Insights configuration, for now relevant only for Postgres.',
    }).exactOptional(),
    ipConfiguration: IpConfigurationSchema.meta({
      description:
        'The settings for IP Management. This allows to enable or disable the instance IP and manage which external networks can connect to the instance. The IPv4 address cannot be disabled for Second Generation instances.',
    }).exactOptional(),
    kind: z.string().meta({ description: 'This is always `sql#settings`.' }).exactOptional(),
    locationPreference: LocationPreferenceSchema.meta({
      description:
        'The location preference settings. This allows the instance to be located as near as possible to either an App Engine app or Compute Engine zone for better performance. App Engine co-location was only applicable to First Generation instances.',
    }).exactOptional(),
    maintenanceWindow: MaintenanceWindowSchema.meta({
      description:
        'The maintenance window for this instance. This specifies when the instance can be restarted for maintenance purposes.',
    }).exactOptional(),
    passwordValidationPolicy: PasswordValidationPolicySchema.meta({
      description: 'The local user password validation policy of the instance.',
    }).exactOptional(),
    pricingPlan: z
      .enum(['SQL_PRICING_PLAN_UNSPECIFIED', 'PACKAGE', 'PER_USE'])
      .meta({
        description:
          'The pricing plan for this instance. This can be either `PER_USE` or `PACKAGE`. Only `PER_USE` is supported for Second Generation instances.',
      })
      .exactOptional(),
    replicationType: z
      .enum(['SQL_REPLICATION_TYPE_UNSPECIFIED', 'SYNCHRONOUS', 'ASYNCHRONOUS'])
      .meta({
        description:
          'The type of replication this instance uses. This can be either `ASYNCHRONOUS` or `SYNCHRONOUS`. (Deprecated) This property was only applicable to First Generation instances.',
        deprecated: true,
      })
      .exactOptional(),
    settingsVersion: z
      .string()
      .meta({
        description:
          'The version of instance settings. This is a required field for update method to make sure concurrent updates are handled properly. During update, use the most recent settingsVersion value for this instance and do not try to update this value.',
      })
      .exactOptional(),
    sqlServerAuditConfig: SqlServerAuditConfigSchema.meta({
      description: 'SQL Server specific audit configuration.',
    }).exactOptional(),
    storageAutoResize: z
      .boolean()
      .meta({
        description:
          'Configuration to increase storage size automatically. The default value is true.',
      })
      .exactOptional(),
    storageAutoResizeLimit: z
      .string()
      .meta({
        description:
          'The maximum size to which storage capacity can be automatically increased. The default value is 0, which specifies that there is no limit.',
      })
      .exactOptional(),
    tier: z
      .string()
      .meta({
        description:
          'The tier (or machine type) for this instance, for example `db-custom-1-3840`. WARNING: Changing this restarts the instance.',
      })
      .exactOptional(),
    timeZone: z
      .string()
      .meta({ description: 'Server timezone, relevant only for Cloud SQL for SQL Server.' })
      .exactOptional(),
    userLabels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'User-provided labels, represented as a dictionary where each label is a single key value pair.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Database instance settings.' })

export type Settings = z.infer<typeof SettingsSchema>

export const DatabaseInstanceSchema = z
  .object({
    availableMaintenanceVersions: z
      .array(z.string())
      .meta({
        description: 'Output only. List all maintenance versions applicable on the instance',
        readOnly: true,
      })
      .exactOptional(),
    backendType: z
      .enum(['SQL_BACKEND_TYPE_UNSPECIFIED', 'FIRST_GEN', 'SECOND_GEN', 'EXTERNAL'])
      .meta({
        description:
          'The backend type. `SECOND_GEN`: Cloud SQL database instance. `EXTERNAL`: A database server that is not managed by Google. This property is read-only; use the `tier` property in the `settings` object to determine the database type.',
      })
      .exactOptional(),
    connectionName: z
      .string()
      .meta({
        description: 'Connection name of the Cloud SQL instance used in connection strings.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'Output only. The time when the instance was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
        readOnly: true,
      })
      .exactOptional(),
    currentDiskSize: z
      .string()
      .meta({
        description:
          'The current disk usage of the instance in bytes. This property has been deprecated. Use the "cloudsql.googleapis.com/database/disk/bytes_used" metric in Cloud Monitoring API instead. Please see [this announcement](https://groups.google.com/d/msg/google-cloud-sql-announce/I_7-F9EBhT0/BtvFtdFeAgAJ) for details.',
        deprecated: true,
      })
      .exactOptional(),
    databaseInstalledVersion: z
      .string()
      .meta({
        description:
          'Output only. Stores the current database version running on the instance including minor version such as `MYSQL_8_0_18`.',
        readOnly: true,
      })
      .exactOptional(),
    databaseVersion: z
      .enum([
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
      ])
      .meta({
        description:
          'The database engine type and version. The `databaseVersion` field cannot be changed after instance creation.',
      })
      .exactOptional(),
    diskEncryptionConfiguration: DiskEncryptionConfigurationSchema.meta({
      description: 'Disk encryption configuration specific to an instance.',
    }).exactOptional(),
    diskEncryptionStatus: DiskEncryptionStatusSchema.meta({
      description: 'Disk encryption status specific to an instance.',
    }).exactOptional(),
    dnsName: z
      .string()
      .meta({ description: 'Output only. The dns name of the instance.', readOnly: true })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'This field is deprecated and will be removed from a future version of the API. Use the `settings.settingsVersion` field instead.',
      })
      .exactOptional(),
    failoverReplica: z
      .object({
        available: z
          .boolean()
          .meta({
            description:
              'The availability status of the failover replica. A false status indicates that the failover replica is out of sync. The primary instance can only failover to the failover replica when the status is true.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              "The name of the failover replica. If specified at instance creation, a failover replica is created for the instance. The name doesn't include the project ID.",
          })
          .exactOptional(),
      })
      .meta({ description: 'The name and status of the failover replica.' })
      .exactOptional(),
    gceZone: z
      .string()
      .meta({
        description:
          'The Compute Engine zone that the instance is currently serving from. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary zone. WARNING: Changing this might restart the instance.',
      })
      .exactOptional(),
    instanceType: z
      .enum([
        'SQL_INSTANCE_TYPE_UNSPECIFIED',
        'CLOUD_SQL_INSTANCE',
        'ON_PREMISES_INSTANCE',
        'READ_REPLICA_INSTANCE',
      ])
      .meta({ description: 'The instance type.' })
      .exactOptional(),
    ipAddresses: z
      .array(IpMappingSchema)
      .meta({ description: 'The assigned IP addresses for the instance.' })
      .exactOptional(),
    ipv6Address: z
      .string()
      .meta({
        description:
          'The IPv6 address assigned to the instance. (Deprecated) This property was applicable only to First Generation instances.',
        deprecated: true,
      })
      .exactOptional(),
    kind: z.string().meta({ description: 'This is always `sql#instance`.' }).exactOptional(),
    maintenanceVersion: z
      .string()
      .meta({ description: 'The current software version on the instance.' })
      .exactOptional(),
    masterInstanceName: z
      .string()
      .meta({
        description: 'The name of the instance which will act as primary in the replication setup.',
      })
      .exactOptional(),
    maxDiskSize: z
      .string()
      .meta({ description: 'The maximum disk size of the instance in bytes.', deprecated: true })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Name of the Cloud SQL instance. This does not include the project ID.',
      })
      .exactOptional(),
    onPremisesConfiguration: OnPremisesConfigurationSchema.meta({
      description: 'Configuration specific to on-premises instances.',
    }).exactOptional(),
    outOfDiskReport: SqlOutOfDiskReportSchema.meta({
      description:
        'This field represents the report generated by the proactive database wellness job for OutOfDisk issues. * Writers: * the proactive database wellness job for OOD. * Readers: * the proactive database wellness job',
    }).exactOptional(),
    primaryDnsName: z
      .string()
      .meta({
        description: 'Output only. DEPRECATED: please use write_endpoint instead.',
        deprecated: true,
        readOnly: true,
      })
      .exactOptional(),
    project: z
      .string()
      .meta({
        description:
          'The project ID of the project containing the Cloud SQL instance. The Google apps domain is prefixed if applicable.',
      })
      .exactOptional(),
    pscServiceAttachmentLink: z
      .string()
      .meta({
        description: 'Output only. The link to service attachment of PSC instance.',
        readOnly: true,
      })
      .exactOptional(),
    region: z
      .string()
      .meta({
        description:
          'The geographical region of the Cloud SQL instance. It can be one of the [regions](https://cloud.google.com/sql/docs/mysql/locations#location-r) where Cloud SQL operates: For example, `asia-east1`, `europe-west1`, and `us-central1`. The default value is `us-central1`.',
      })
      .exactOptional(),
    replicaConfiguration: ReplicaConfigurationSchema.meta({
      description: 'Configuration specific to failover replicas and read replicas.',
    }).exactOptional(),
    replicaNames: z
      .array(z.string())
      .meta({ description: 'The replicas of the instance.' })
      .exactOptional(),
    rootPassword: z
      .string()
      .meta({
        description:
          'Initial root password. Use only on creation. You must set root passwords before you can connect to PostgreSQL instances.',
      })
      .exactOptional(),
    satisfiesPzs: z
      .boolean()
      .meta({
        description: 'The status indicating if instance satisfiesPzs. Reserved for future use.',
      })
      .exactOptional(),
    scheduledMaintenance: SqlScheduledMaintenanceSchema.meta({
      description: 'The start time of any upcoming scheduled maintenance for this instance.',
    }).exactOptional(),
    secondaryGceZone: z
      .string()
      .meta({
        description:
          'The Compute Engine zone that the failover instance is currently serving from for a regional instance. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary/failover zone.',
      })
      .exactOptional(),
    selfLink: z.string().meta({ description: 'The URI of this resource.' }).exactOptional(),
    serverCaCert: SslCertSchema.meta({ description: 'SSL configuration.' }).exactOptional(),
    serviceAccountEmailAddress: z
      .string()
      .meta({
        description:
          'The service account email address assigned to the instance.\\This property is read-only.',
      })
      .exactOptional(),
    settings: SettingsSchema.meta({ description: 'The user settings.' }).exactOptional(),
    sqlNetworkArchitecture: z
      .enum([
        'SQL_NETWORK_ARCHITECTURE_UNSPECIFIED',
        'NEW_NETWORK_ARCHITECTURE',
        'OLD_NETWORK_ARCHITECTURE',
      ])
      .exactOptional(),
    state: z
      .enum([
        'SQL_INSTANCE_STATE_UNSPECIFIED',
        'RUNNABLE',
        'SUSPENDED',
        'PENDING_DELETE',
        'PENDING_CREATE',
        'MAINTENANCE',
        'FAILED',
        'ONLINE_MAINTENANCE',
      ])
      .meta({ description: 'The current serving state of the Cloud SQL instance.' })
      .exactOptional(),
    suspensionReason: z
      .array(
        z.enum([
          'SQL_SUSPENSION_REASON_UNSPECIFIED',
          'BILLING_ISSUE',
          'LEGAL_ISSUE',
          'OPERATIONAL_ISSUE',
          'KMS_KEY_ISSUE',
        ]),
      )
      .meta({ description: 'If the instance state is SUSPENDED, the reason for the suspension.' })
      .exactOptional(),
    writeEndpoint: z
      .string()
      .meta({
        description: 'Output only. The dns name of the primary instance in a replication group.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A Cloud SQL instance resource.' })

export type DatabaseInstance = z.infer<typeof DatabaseInstanceSchema>

export const DatabasesListResponseSchema = z
  .object({
    items: z
      .array(DatabaseSchema)
      .meta({ description: 'List of database resources in the instance.' })
      .exactOptional(),
    kind: z.string().meta({ description: 'This is always `sql#databasesList`.' }).exactOptional(),
  })
  .meta({ description: 'Database list response.' })

export type DatabasesListResponse = z.infer<typeof DatabasesListResponseSchema>

export const DemoteContextSchema = z
  .object({
    kind: z.string().meta({ description: 'This is always `sql#demoteContext`.' }).exactOptional(),
    sourceRepresentativeInstanceName: z
      .string()
      .meta({
        description:
          'Required. The name of the instance which acts as the on-premises primary instance in the replication setup.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This context is used to demote an existing standalone instance to be a Cloud SQL read replica for an external database server.',
  })

export type DemoteContext = z.infer<typeof DemoteContextSchema>

export const DemoteMasterMySqlReplicaConfigurationSchema = z
  .object({
    caCertificate: z
      .string()
      .meta({ description: "PEM representation of the trusted CA's x509 certificate." })
      .exactOptional(),
    clientCertificate: z
      .string()
      .meta({ description: "PEM representation of the replica's x509 certificate." })
      .exactOptional(),
    clientKey: z
      .string()
      .meta({
        description:
          "PEM representation of the replica's private key. The corresponsing public key is encoded in the client's certificate. The format of the replica's private key can be either PKCS #1 or PKCS #8.",
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({ description: 'This is always `sql#demoteMasterMysqlReplicaConfiguration`.' })
      .exactOptional(),
    password: z
      .string()
      .meta({ description: 'The password for the replication connection.' })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'The username for the replication connection.' })
      .exactOptional(),
  })
  .meta({ description: 'Read-replica configuration specific to MySQL databases.' })

export type DemoteMasterMySqlReplicaConfiguration = z.infer<
  typeof DemoteMasterMySqlReplicaConfigurationSchema
>

export const DemoteMasterConfigurationSchema = z
  .object({
    kind: z
      .string()
      .meta({ description: 'This is always `sql#demoteMasterConfiguration`.' })
      .exactOptional(),
    mysqlReplicaConfiguration: DemoteMasterMySqlReplicaConfigurationSchema.meta({
      description:
        'MySQL specific configuration when replicating from a MySQL on-premises primary instance. Replication configuration information such as the username, password, certificates, and keys are not stored in the instance metadata. The configuration information is used only to set up the replication connection and is stored by MySQL in a file named `master.info` in the data directory.',
    }).exactOptional(),
  })
  .meta({
    description: 'Read-replica configuration for connecting to the on-premises primary instance.',
  })

export type DemoteMasterConfiguration = z.infer<typeof DemoteMasterConfigurationSchema>

export const DemoteMasterContextSchema = z
  .object({
    kind: z
      .string()
      .meta({ description: 'This is always `sql#demoteMasterContext`.' })
      .exactOptional(),
    masterInstanceName: z
      .string()
      .meta({
        description:
          'The name of the instance which will act as on-premises primary instance in the replication setup.',
      })
      .exactOptional(),
    replicaConfiguration: DemoteMasterConfigurationSchema.meta({
      description:
        'Configuration specific to read-replicas replicating from the on-premises primary instance.',
    }).exactOptional(),
    skipReplicationSetup: z
      .boolean()
      .meta({ description: 'Flag to skip replication setup on the instance.' })
      .exactOptional(),
    verifyGtidConsistency: z
      .boolean()
      .meta({
        description:
          'Verify the GTID consistency for demote operation. Default value: `True`. Setting this flag to `false` enables you to bypass the GTID consistency check between on-premises primary instance and Cloud SQL instance during the demotion operation but also exposes you to the risk of future replication failures. Change the value only if you know the reason for the GTID divergence and are confident that doing so will not cause any replication issues.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Database instance demote primary instance context.' })

export type DemoteMasterContext = z.infer<typeof DemoteMasterContextSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const ExportContextSchema = z
  .object({
    bakExportOptions: z
      .object({
        bakType: z
          .enum(['BAK_TYPE_UNSPECIFIED', 'FULL', 'DIFF', 'TLOG'])
          .meta({
            description: 'Type of this bak file will be export, FULL or DIFF, SQL Server only',
          })
          .exactOptional(),
        copyOnly: z
          .boolean()
          .meta({
            description: 'Deprecated: copy_only is deprecated. Use differential_base instead',
            deprecated: true,
          })
          .exactOptional(),
        differentialBase: z
          .boolean()
          .meta({
            description:
              'Whether or not the backup can be used as a differential base copy_only backup can not be served as differential base',
          })
          .exactOptional(),
        stripeCount: z
          .int32()
          .meta({
            description:
              'Option for specifying how many stripes to use for the export. If blank, and the value of the striped field is true, the number of stripes is automatically chosen.',
          })
          .exactOptional(),
        striped: z
          .boolean()
          .meta({ description: 'Whether or not the export should be striped.' })
          .exactOptional(),
      })
      .meta({ description: 'Options for exporting BAK files (SQL Server-only)' })
      .exactOptional(),
    csvExportOptions: z
      .object({
        escapeCharacter: z
          .string()
          .meta({
            description:
              'Specifies the character that should appear before a data character that needs to be escaped.',
          })
          .exactOptional(),
        fieldsTerminatedBy: z
          .string()
          .meta({
            description:
              'Specifies the character that separates columns within each row (line) of the file.',
          })
          .exactOptional(),
        linesTerminatedBy: z
          .string()
          .meta({
            description:
              'This is used to separate lines. If a line does not contain all fields, the rest of the columns are set to their default values.',
          })
          .exactOptional(),
        quoteCharacter: z
          .string()
          .meta({
            description: 'Specifies the quoting character to be used when a data value is quoted.',
          })
          .exactOptional(),
        selectQuery: z
          .string()
          .meta({ description: 'The select query used to extract the data.' })
          .exactOptional(),
      })
      .meta({
        description: 'Options for exporting data as CSV. `MySQL` and `PostgreSQL` instances only.',
      })
      .exactOptional(),
    databases: z
      .array(z.string())
      .meta({
        description:
          'Databases to be exported. `MySQL instances:` If `fileType` is `SQL` and no database is specified, all databases are exported, except for the `mysql` system database. If `fileType` is `CSV`, you can specify one database, either by using this property or by using the `csvExportOptions.selectQuery` property, which takes precedence over this property. `PostgreSQL instances:` You must specify one database to be exported. If `fileType` is `CSV`, this database must match the one specified in the `csvExportOptions.selectQuery` property. `SQL Server instances:` You must specify one database to be exported, and the `fileType` must be `BAK`.',
      })
      .exactOptional(),
    fileType: z
      .enum(['SQL_FILE_TYPE_UNSPECIFIED', 'SQL', 'CSV', 'BAK'])
      .meta({ description: 'The file type for the specified uri.' })
      .exactOptional(),
    kind: z.string().meta({ description: 'This is always `sql#exportContext`.' }).exactOptional(),
    offload: z.boolean().meta({ description: 'Option for export offload.' }).exactOptional(),
    sqlExportOptions: z
      .object({
        mysqlExportOptions: z
          .object({
            masterData: z
              .int32()
              .meta({
                description:
                  'Option to include SQL statement required to set up replication. If set to `1`, the dump file includes a CHANGE MASTER TO statement with the binary log coordinates, and --set-gtid-purged is set to ON. If set to `2`, the CHANGE MASTER TO statement is written as a SQL comment and has no effect. If set to any value other than `1`, --set-gtid-purged is set to OFF.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Options for exporting from MySQL.' })
          .exactOptional(),
        parallel: z
          .boolean()
          .meta({ description: 'Optional. Whether or not the export should be parallel.' })
          .exactOptional(),
        schemaOnly: z.boolean().meta({ description: 'Export only schemas.' }).exactOptional(),
        tables: z
          .array(z.string())
          .meta({
            description:
              'Tables to export, or that were exported, from the specified database. If you specify tables, specify one and only one database. For PostgreSQL instances, you can specify only one table.',
          })
          .exactOptional(),
        threads: z
          .int32()
          .meta({ description: 'Optional. The number of threads to use for parallel export.' })
          .exactOptional(),
      })
      .meta({ description: 'Options for exporting data as SQL statements.' })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'The path to the file in Google Cloud Storage where the export will be stored. The URI is in the form `gs://bucketName/fileName`. If the file already exists, the request succeeds, but the operation fails. If `fileType` is `SQL` and the filename ends with .gz, the contents are compressed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Database instance export context.' })

export type ExportContext = z.infer<typeof ExportContextSchema>

export const FailoverContextSchema = z
  .object({
    kind: z.string().meta({ description: 'This is always `sql#failoverContext`.' }).exactOptional(),
    settingsVersion: z
      .string()
      .meta({
        description:
          "The current settings version of this instance. Request will be rejected if this version doesn't match the current settings version.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Database instance failover context.' })

export type FailoverContext = z.infer<typeof FailoverContextSchema>

export const FlagSchema = z
  .object({
    allowedIntValues: z
      .array(z.string())
      .meta({
        description:
          'Use this field if only certain integers are accepted. Can be combined with min_value and max_value to add additional values.',
      })
      .exactOptional(),
    allowedStringValues: z
      .array(z.string())
      .meta({ description: 'For `STRING` flags, a list of strings that the value can be set to.' })
      .exactOptional(),
    appliesTo: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          'The database version this flag applies to. Can be MySQL instances: `MYSQL_8_0`, `MYSQL_8_0_18`, `MYSQL_8_0_26`, `MYSQL_5_7`, or `MYSQL_5_6`. PostgreSQL instances: `POSTGRES_9_6`, `POSTGRES_10`, `POSTGRES_11` or `POSTGRES_12`. SQL Server instances: `SQLSERVER_2017_STANDARD`, `SQLSERVER_2017_ENTERPRISE`, `SQLSERVER_2017_EXPRESS`, `SQLSERVER_2017_WEB`, `SQLSERVER_2019_STANDARD`, `SQLSERVER_2019_ENTERPRISE`, `SQLSERVER_2019_EXPRESS`, or `SQLSERVER_2019_WEB`. See [the complete list](/sql/docs/mysql/admin-api/rest/v1/SqlDatabaseVersion).',
      })
      .exactOptional(),
    inBeta: z
      .boolean()
      .meta({ description: 'Whether or not the flag is considered in beta.' })
      .exactOptional(),
    kind: z.string().meta({ description: 'This is always `sql#flag`.' }).exactOptional(),
    maxValue: z
      .string()
      .meta({ description: 'For `INTEGER` flags, the maximum allowed value.' })
      .exactOptional(),
    minValue: z
      .string()
      .meta({ description: 'For `INTEGER` flags, the minimum allowed value.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'This is the name of the flag. Flag names always use underscores, not hyphens, for example: `max_allowed_packet`',
      })
      .exactOptional(),
    requiresRestart: z
      .boolean()
      .meta({
        description:
          'Indicates whether changing this flag will trigger a database restart. Only applicable to Second Generation instances.',
      })
      .exactOptional(),
    type: z
      .enum([
        'SQL_FLAG_TYPE_UNSPECIFIED',
        'BOOLEAN',
        'STRING',
        'INTEGER',
        'NONE',
        'MYSQL_TIMEZONE_OFFSET',
        'FLOAT',
        'REPEATED_STRING',
      ])
      .meta({
        description:
          'The type of the flag. Flags are typed to being `BOOLEAN`, `STRING`, `INTEGER` or `NONE`. `NONE` is used for flags that do not take a value, such as `skip_grant_tables`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A flag resource.' })

export type Flag = z.infer<typeof FlagSchema>

export const FlagsListResponseSchema = z
  .object({
    items: z.array(FlagSchema).meta({ description: 'List of flags.' }).exactOptional(),
    kind: z.string().meta({ description: 'This is always `sql#flagsList`.' }).exactOptional(),
  })
  .meta({ description: 'Flags list response.' })

export type FlagsListResponse = z.infer<typeof FlagsListResponseSchema>

export const GenerateEphemeralCertRequestSchema = z
  .object({
    access_token: z
      .string()
      .meta({ description: 'Optional. Access token to include in the signed certificate.' })
      .exactOptional(),
    public_key: z
      .string()
      .meta({ description: 'PEM encoded public key to include in the signed certificate.' })
      .exactOptional(),
    readTime: z
      .string()
      .meta({
        description:
          'Optional. Optional snapshot read timestamp to trade freshness for performance.',
      })
      .exactOptional(),
    validDuration: z
      .string()
      .meta({ description: 'Optional. If set, it will contain the cert valid duration.' })
      .exactOptional(),
  })
  .meta({ description: 'Ephemeral certificate creation request.' })

export type GenerateEphemeralCertRequest = z.infer<typeof GenerateEphemeralCertRequestSchema>

export const GenerateEphemeralCertResponseSchema = z
  .object({ ephemeralCert: SslCertSchema.meta({ description: 'Generated cert' }).exactOptional() })
  .meta({ description: 'Ephemeral certificate creation request.' })

export type GenerateEphemeralCertResponse = z.infer<typeof GenerateEphemeralCertResponseSchema>

export const ImportContextSchema = z
  .object({
    bakImportOptions: z
      .object({
        bakType: z
          .enum(['BAK_TYPE_UNSPECIFIED', 'FULL', 'DIFF', 'TLOG'])
          .meta({ description: 'Type of the bak content, FULL or DIFF' })
          .exactOptional(),
        encryptionOptions: z
          .object({
            certPath: z
              .string()
              .meta({
                description:
                  'Path to the Certificate (.cer) in Cloud Storage, in the form `gs://bucketName/fileName`. The instance must have write permissions to the bucket and read access to the file.',
              })
              .exactOptional(),
            pvkPassword: z
              .string()
              .meta({ description: 'Password that encrypts the private key' })
              .exactOptional(),
            pvkPath: z
              .string()
              .meta({
                description:
                  'Path to the Certificate Private Key (.pvk) in Cloud Storage, in the form `gs://bucketName/fileName`. The instance must have write permissions to the bucket and read access to the file.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        noRecovery: z
          .boolean()
          .meta({
            description:
              'Whether or not the backup importing will restore database with NORECOVERY option Applies only to Cloud SQL for SQL Server.',
          })
          .exactOptional(),
        recoveryOnly: z
          .boolean()
          .meta({
            description:
              'Whether or not the backup importing request will just bring database online without downloading Bak content only one of "no_recovery" and "recovery_only" can be true otherwise error will return. Applies only to Cloud SQL for SQL Server.',
          })
          .exactOptional(),
        stopAt: z
          .string()
          .meta({
            description:
              'Optional. The timestamp when the import should stop. This timestamp is in the [RFC 3339](https://tools.ietf.org/html/rfc3339) format (for example, `2023-10-01T16:19:00.094`). This field is equivalent to the STOPAT keyword and applies to Cloud SQL for SQL Server only.',
          })
          .exactOptional(),
        stopAtMark: z
          .string()
          .meta({
            description:
              'Optional. The marked transaction where the import should stop. This field is equivalent to the STOPATMARK keyword and applies to Cloud SQL for SQL Server only.',
          })
          .exactOptional(),
        striped: z
          .boolean()
          .meta({
            description:
              'Whether or not the backup set being restored is striped. Applies only to Cloud SQL for SQL Server.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Import parameters specific to SQL Server .BAK files' })
      .exactOptional(),
    csvImportOptions: z
      .object({
        columns: z
          .array(z.string())
          .meta({
            description:
              'The columns to which CSV data is imported. If not specified, all columns of the database table are loaded with CSV data.',
          })
          .exactOptional(),
        escapeCharacter: z
          .string()
          .meta({
            description:
              'Specifies the character that should appear before a data character that needs to be escaped.',
          })
          .exactOptional(),
        fieldsTerminatedBy: z
          .string()
          .meta({
            description:
              'Specifies the character that separates columns within each row (line) of the file.',
          })
          .exactOptional(),
        linesTerminatedBy: z
          .string()
          .meta({
            description:
              'This is used to separate lines. If a line does not contain all fields, the rest of the columns are set to their default values.',
          })
          .exactOptional(),
        quoteCharacter: z
          .string()
          .meta({
            description: 'Specifies the quoting character to be used when a data value is quoted.',
          })
          .exactOptional(),
        table: z
          .string()
          .meta({ description: 'The table to which CSV data is imported.' })
          .exactOptional(),
      })
      .meta({ description: 'Options for importing data as CSV.' })
      .exactOptional(),
    database: z
      .string()
      .meta({
        description:
          'The target database for the import. If `fileType` is `SQL`, this field is required only if the import file does not specify a database, and is overridden by any database specification in the import file. If `fileType` is `CSV`, one database must be specified.',
      })
      .exactOptional(),
    fileType: z
      .enum(['SQL_FILE_TYPE_UNSPECIFIED', 'SQL', 'CSV', 'BAK'])
      .meta({
        description:
          'The file type for the specified uri.\\`SQL`: The file contains SQL statements. \\`CSV`: The file contains CSV data.',
      })
      .exactOptional(),
    importUser: z
      .string()
      .meta({
        description: 'The PostgreSQL user for this import operation. PostgreSQL instances only.',
      })
      .exactOptional(),
    kind: z.string().meta({ description: 'This is always `sql#importContext`.' }).exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'Path to the import file in Cloud Storage, in the form `gs://bucketName/fileName`. Compressed gzip files (.gz) are supported when `fileType` is `SQL`. The instance must have write permissions to the bucket and read access to the file.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Database instance import context.' })

export type ImportContext = z.infer<typeof ImportContextSchema>

export const InstancesCloneRequestSchema = z
  .object({
    cloneContext: CloneContextSchema.meta({
      description: 'Contains details about the clone operation.',
    }).exactOptional(),
  })
  .meta({ description: 'Database instance clone request.' })

export type InstancesCloneRequest = z.infer<typeof InstancesCloneRequestSchema>

export const InstancesDemoteMasterRequestSchema = z
  .object({
    demoteMasterContext: DemoteMasterContextSchema.meta({
      description: 'Contains details about the demoteMaster operation.',
    }).exactOptional(),
  })
  .meta({ description: 'Database demote primary instance request.' })

export type InstancesDemoteMasterRequest = z.infer<typeof InstancesDemoteMasterRequestSchema>

export const InstancesDemoteRequestSchema = z
  .object({
    demoteContext: DemoteContextSchema.meta({
      description: 'Required. Contains details about the demote operation.',
    }).exactOptional(),
  })
  .meta({
    description:
      'This request is used to demote an existing standalone instance to be a Cloud SQL read replica for an external database server.',
  })

export type InstancesDemoteRequest = z.infer<typeof InstancesDemoteRequestSchema>

export const InstancesExportRequestSchema = z
  .object({
    exportContext: ExportContextSchema.meta({
      description: 'Contains details about the export operation.',
    }).exactOptional(),
  })
  .meta({ description: 'Database instance export request.' })

export type InstancesExportRequest = z.infer<typeof InstancesExportRequestSchema>

export const InstancesFailoverRequestSchema = z
  .object({
    failoverContext: FailoverContextSchema.meta({
      description: 'Failover Context.',
    }).exactOptional(),
  })
  .meta({ description: 'Instance failover request.' })

export type InstancesFailoverRequest = z.infer<typeof InstancesFailoverRequestSchema>

export const InstancesImportRequestSchema = z
  .object({
    importContext: ImportContextSchema.meta({
      description: 'Contains details about the import operation.',
    }).exactOptional(),
  })
  .meta({ description: 'Database instance import request.' })

export type InstancesImportRequest = z.infer<typeof InstancesImportRequestSchema>

export const InstancesListResponseSchema = z
  .object({
    items: z
      .array(DatabaseInstanceSchema)
      .meta({ description: 'List of database instance resources.' })
      .exactOptional(),
    kind: z.string().meta({ description: 'This is always `sql#instancesList`.' }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      })
      .exactOptional(),
    warnings: z
      .array(ApiWarningSchema)
      .meta({ description: 'List of warnings that occurred while handling the request.' })
      .exactOptional(),
  })
  .meta({ description: 'Database instances list response.' })

export type InstancesListResponse = z.infer<typeof InstancesListResponseSchema>

export const InstancesListServerCasResponseSchema = z
  .object({
    activeVersion: z.string().exactOptional(),
    certs: z
      .array(SslCertSchema)
      .meta({ description: 'List of server CA certificates for the instance.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({ description: 'This is always `sql#instancesListServerCas`.' })
      .exactOptional(),
  })
  .meta({ description: 'Instances ListServerCas response.' })

export type InstancesListServerCasResponse = z.infer<typeof InstancesListServerCasResponseSchema>

export const InstancesReencryptRequestSchema = z
  .object({
    backupReencryptionConfig: BackupReencryptionConfigSchema.meta({
      description: 'Configuration specific to backup re-encryption',
    }).exactOptional(),
  })
  .meta({ description: 'Database Instance reencrypt request.' })

export type InstancesReencryptRequest = z.infer<typeof InstancesReencryptRequestSchema>

export const RestoreBackupContextSchema = z
  .object({
    backupRunId: z
      .string()
      .meta({ description: 'The ID of the backup run to restore from.' })
      .exactOptional(),
    instanceId: z
      .string()
      .meta({ description: 'The ID of the instance that the backup was taken from.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({ description: 'This is always `sql#restoreBackupContext`.' })
      .exactOptional(),
    project: z
      .string()
      .meta({ description: 'The full project ID of the source instance.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Database instance restore from backup context. Backup context contains source instance id and project id.',
  })

export type RestoreBackupContext = z.infer<typeof RestoreBackupContextSchema>

export const InstancesRestoreBackupRequestSchema = z
  .object({
    restoreBackupContext: RestoreBackupContextSchema.meta({
      description: 'Parameters required to perform the restore backup operation.',
    }).exactOptional(),
  })
  .meta({ description: 'Database instance restore backup request.' })

export type InstancesRestoreBackupRequest = z.infer<typeof InstancesRestoreBackupRequestSchema>

export const RotateServerCaContextSchema = z
  .object({
    kind: z
      .string()
      .meta({ description: 'This is always `sql#rotateServerCaContext`.' })
      .exactOptional(),
    nextVersion: z
      .string()
      .meta({
        description:
          'The fingerprint of the next version to be rotated to. If left unspecified, will be rotated to the most recently added server CA version.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Instance rotate server CA context.' })

export type RotateServerCaContext = z.infer<typeof RotateServerCaContextSchema>

export const InstancesRotateServerCaRequestSchema = z
  .object({
    rotateServerCaContext: RotateServerCaContextSchema.meta({
      description: 'Contains details about the rotate server CA operation.',
    }).exactOptional(),
  })
  .meta({ description: 'Rotate server CA request.' })

export type InstancesRotateServerCaRequest = z.infer<typeof InstancesRotateServerCaRequestSchema>

export const TruncateLogContextSchema = z
  .object({
    kind: z
      .string()
      .meta({ description: 'This is always `sql#truncateLogContext`.' })
      .exactOptional(),
    logType: z
      .string()
      .meta({
        description:
          'The type of log to truncate. Valid values are `MYSQL_GENERAL_TABLE` and `MYSQL_SLOW_TABLE`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Database Instance truncate log context.' })

export type TruncateLogContext = z.infer<typeof TruncateLogContextSchema>

export const InstancesTruncateLogRequestSchema = z
  .object({
    truncateLogContext: TruncateLogContextSchema.meta({
      description: 'Contains details about the truncate log operation.',
    }).exactOptional(),
  })
  .meta({ description: 'Instance truncate log request.' })

export type InstancesTruncateLogRequest = z.infer<typeof InstancesTruncateLogRequestSchema>

export const SyncFlagsSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the flag.' }).exactOptional(),
    value: z
      .string()
      .meta({
        description:
          "The value of the flag. This field must be omitted if the flag doesn't take a value.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Initial sync flags for certain Cloud SQL APIs. Currently used for the MySQL external server initial dump.',
  })

export type SyncFlags = z.infer<typeof SyncFlagsSchema>

export const MySqlSyncConfigSchema = z
  .object({
    initialSyncFlags: z
      .array(SyncFlagsSchema)
      .meta({ description: 'Flags to use for the initial dump.' })
      .exactOptional(),
  })
  .meta({ description: 'MySQL-specific external server sync settings.' })

export type MySqlSyncConfig = z.infer<typeof MySqlSyncConfigSchema>

export const OperationErrorsSchema = z
  .object({
    errors: z
      .array(OperationErrorSchema)
      .meta({ description: 'The list of errors encountered while processing this operation.' })
      .exactOptional(),
    kind: z.string().meta({ description: 'This is always `sql#operationErrors`.' }).exactOptional(),
  })
  .meta({ description: 'Database instance operation errors list wrapper.' })

export type OperationErrors = z.infer<typeof OperationErrorsSchema>

export const OperationSchema = z
  .object({
    apiWarning: ApiWarningSchema.meta({
      description: 'An Admin API warning message.',
    }).exactOptional(),
    backupContext: BackupContextSchema.meta({
      description: 'The context for backup operation, if applicable.',
    }).exactOptional(),
    endTime: z
      .string()
      .meta({
        description:
          'The time this operation finished in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      })
      .exactOptional(),
    error: OperationErrorsSchema.meta({
      description:
        'If errors occurred during processing of this operation, this field will be populated.',
    }).exactOptional(),
    exportContext: ExportContextSchema.meta({
      description: 'The context for export operation, if applicable.',
    }).exactOptional(),
    importContext: ImportContextSchema.meta({
      description: 'The context for import operation, if applicable.',
    }).exactOptional(),
    insertTime: z
      .string()
      .meta({
        description:
          'The time this operation was enqueued in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      })
      .exactOptional(),
    kind: z.string().meta({ description: 'This is always `sql#operation`.' }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'An identifier that uniquely identifies the operation. You can use this identifier to retrieve the Operations resource that has information about the operation.',
      })
      .exactOptional(),
    operationType: z
      .enum([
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
      ])
      .meta({
        description:
          'The type of the operation. Valid values are: * `CREATE` * `DELETE` * `UPDATE` * `RESTART` * `IMPORT` * `EXPORT` * `BACKUP_VOLUME` * `RESTORE_VOLUME` * `CREATE_USER` * `DELETE_USER` * `CREATE_DATABASE` * `DELETE_DATABASE`',
      })
      .exactOptional(),
    selfLink: z.string().meta({ description: 'The URI of this resource.' }).exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          'The time this operation actually started in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      })
      .exactOptional(),
    status: z
      .enum(['SQL_OPERATION_STATUS_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE'])
      .meta({ description: 'The status of an operation.' })
      .exactOptional(),
    targetId: z
      .string()
      .meta({ description: 'Name of the database instance related to this operation.' })
      .exactOptional(),
    targetLink: z.string().exactOptional(),
    targetProject: z
      .string()
      .meta({ description: 'The project ID of the target instance related to this operation.' })
      .exactOptional(),
    user: z
      .string()
      .meta({ description: 'The email address of the user who initiated this operation.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An Operation resource. For successful operations that return an Operation resource, only the fields relevant to the operation are populated in the resource.',
  })

export type Operation = z.infer<typeof OperationSchema>

export const OperationMetadataSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      })
      .exactOptional(),
    cancelRequested: z
      .boolean()
      .meta({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      })
      .exactOptional(),
    statusDetail: z
      .string()
      .meta({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      })
      .exactOptional(),
    target: z
      .string()
      .meta({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      })
      .exactOptional(),
    verb: z
      .string()
      .meta({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents the metadata of the long-running operation.' })

export type OperationMetadata = z.infer<typeof OperationMetadataSchema>

export const OperationsListResponseSchema = z
  .object({
    items: z
      .array(OperationSchema)
      .meta({ description: 'List of operation resources.' })
      .exactOptional(),
    kind: z.string().meta({ description: 'This is always `sql#operationsList`.' }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Operations list response.' })

export type OperationsListResponse = z.infer<typeof OperationsListResponseSchema>

export const PasswordStatusSchema = z
  .object({
    locked: z
      .boolean()
      .meta({ description: 'If true, user does not have login privileges.' })
      .exactOptional(),
    passwordExpirationTime: z
      .string()
      .meta({ description: 'The expiration time of the current password.' })
      .exactOptional(),
  })
  .meta({ description: 'Read-only password status.' })

export type PasswordStatus = z.infer<typeof PasswordStatusSchema>

export const PerformDiskShrinkContextSchema = z
  .object({
    targetSizeGb: z
      .string()
      .meta({ description: 'The target disk shrink size in GigaBytes.' })
      .exactOptional(),
  })
  .meta({ description: 'Perform disk shrink context.' })

export type PerformDiskShrinkContext = z.infer<typeof PerformDiskShrinkContextSchema>

export const RescheduleSchema = z.object({
  rescheduleType: z
    .enum(['RESCHEDULE_TYPE_UNSPECIFIED', 'IMMEDIATE', 'NEXT_AVAILABLE_WINDOW', 'SPECIFIC_TIME'])
    .meta({ description: 'Required. The type of the reschedule.' })
    .exactOptional(),
  scheduleTime: z
    .string()
    .meta({
      description:
        'Optional. Timestamp when the maintenance shall be rescheduled to if reschedule_type=SPECIFIC_TIME, in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
    })
    .exactOptional(),
})

export type Reschedule = z.infer<typeof RescheduleSchema>

export const SqlExternalSyncSettingErrorSchema = z
  .object({
    detail: z
      .string()
      .meta({ description: 'Additional information about the error encountered.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description: 'Can be `sql#externalSyncSettingError` or `sql#externalSyncSettingWarning`.',
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'Identifies the specific error that occurred.' })
      .exactOptional(),
  })
  .meta({ description: 'External primary instance migration setting error/warning.' })

export type SqlExternalSyncSettingError = z.infer<typeof SqlExternalSyncSettingErrorSchema>

export const SqlInstancesGetDiskShrinkConfigResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({ description: 'This is always `sql#getDiskShrinkConfig`.' })
      .exactOptional(),
    message: z.string().meta({ description: 'Additional message to customers.' }).exactOptional(),
    minimalTargetSizeGb: z
      .string()
      .meta({ description: 'The minimum size to which a disk can be shrunk in GigaBytes.' })
      .exactOptional(),
  })
  .meta({ description: 'Instance get disk shrink config response.' })

export type SqlInstancesGetDiskShrinkConfigResponse = z.infer<
  typeof SqlInstancesGetDiskShrinkConfigResponseSchema
>

export const SqlInstancesGetLatestRecoveryTimeResponseSchema = z
  .object({
    kind: z
      .string()
      .meta({ description: 'This is always `sql#getLatestRecoveryTime`.' })
      .exactOptional(),
    latestRecoveryTime: z
      .string()
      .meta({
        description: 'Timestamp, identifies the latest recovery time of the source instance.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Instance get latest recovery time response.' })

export type SqlInstancesGetLatestRecoveryTimeResponse = z.infer<
  typeof SqlInstancesGetLatestRecoveryTimeResponseSchema
>

export const SqlInstancesRescheduleMaintenanceRequestBodySchema = z
  .object({
    reschedule: RescheduleSchema.meta({
      description: 'Required. The type of the reschedule the user wants.',
    }).exactOptional(),
  })
  .meta({ description: 'Reschedule options for maintenance windows.' })

export type SqlInstancesRescheduleMaintenanceRequestBody = z.infer<
  typeof SqlInstancesRescheduleMaintenanceRequestBodySchema
>

export const SqlInstancesResetReplicaSizeRequestSchema = z
  .object({})
  .meta({ description: 'Instance reset replica size request.' })

export type SqlInstancesResetReplicaSizeRequest = z.infer<
  typeof SqlInstancesResetReplicaSizeRequestSchema
>

export const SqlInstancesStartExternalSyncRequestSchema = z
  .object({
    mysqlSyncConfig: MySqlSyncConfigSchema.meta({
      description: 'MySQL-specific settings for start external sync.',
    }).exactOptional(),
    skipVerification: z
      .boolean()
      .meta({ description: 'Whether to skip the verification step (VESS).' })
      .exactOptional(),
    syncMode: z
      .enum(['EXTERNAL_SYNC_MODE_UNSPECIFIED', 'ONLINE', 'OFFLINE'])
      .meta({ description: 'External sync mode.' })
      .exactOptional(),
    syncParallelLevel: z
      .enum(['EXTERNAL_SYNC_PARALLEL_LEVEL_UNSPECIFIED', 'MIN', 'OPTIMAL', 'MAX'])
      .meta({
        description:
          'Optional. Parallel level for initial data sync. Currently only applicable for MySQL.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Instance start external sync request.' })

export type SqlInstancesStartExternalSyncRequest = z.infer<
  typeof SqlInstancesStartExternalSyncRequestSchema
>

export const SqlInstancesVerifyExternalSyncSettingsRequestSchema = z
  .object({
    mysqlSyncConfig: MySqlSyncConfigSchema.meta({
      description: 'Optional. MySQL-specific settings for start external sync.',
    }).exactOptional(),
    syncMode: z
      .enum(['EXTERNAL_SYNC_MODE_UNSPECIFIED', 'ONLINE', 'OFFLINE'])
      .meta({ description: 'External sync mode' })
      .exactOptional(),
    verifyConnectionOnly: z
      .boolean()
      .meta({ description: 'Flag to enable verifying connection only' })
      .exactOptional(),
    verifyReplicationOnly: z
      .boolean()
      .meta({ description: 'Optional. Flag to verify settings required by replication setup only' })
      .exactOptional(),
  })
  .meta({ description: 'Instance verify external sync settings request.' })

export type SqlInstancesVerifyExternalSyncSettingsRequest = z.infer<
  typeof SqlInstancesVerifyExternalSyncSettingsRequestSchema
>

export const SqlInstancesVerifyExternalSyncSettingsResponseSchema = z
  .object({
    errors: z
      .array(SqlExternalSyncSettingErrorSchema)
      .meta({ description: 'List of migration violations.' })
      .exactOptional(),
    kind: z
      .string()
      .meta({ description: 'This is always `sql#migrationSettingErrorList`.' })
      .exactOptional(),
    warnings: z
      .array(SqlExternalSyncSettingErrorSchema)
      .meta({ description: 'List of migration warnings.' })
      .exactOptional(),
  })
  .meta({ description: 'Instance verify external sync settings response.' })

export type SqlInstancesVerifyExternalSyncSettingsResponse = z.infer<
  typeof SqlInstancesVerifyExternalSyncSettingsResponseSchema
>

export const SqlServerUserDetailsSchema = z
  .object({
    disabled: z.boolean().meta({ description: 'If the user has been disabled' }).exactOptional(),
    serverRoles: z
      .array(z.string())
      .meta({ description: 'The server roles for this user' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a Sql Server user on the Cloud SQL instance.' })

export type SqlServerUserDetails = z.infer<typeof SqlServerUserDetailsSchema>

export const SslCertDetailSchema = z
  .object({
    certInfo: SslCertSchema.meta({
      description: 'The public information about the cert.',
    }).exactOptional(),
    certPrivateKey: z
      .string()
      .meta({
        description:
          'The private key for the client cert, in pem format. Keep private in order to protect your security.',
      })
      .exactOptional(),
  })
  .meta({ description: 'SslCertDetail.' })

export type SslCertDetail = z.infer<typeof SslCertDetailSchema>

export const SslCertsCreateEphemeralRequestSchema = z
  .object({
    access_token: z
      .string()
      .meta({ description: 'Access token to include in the signed certificate.' })
      .exactOptional(),
    public_key: z
      .string()
      .meta({ description: 'PEM encoded public key to include in the signed certificate.' })
      .exactOptional(),
  })
  .meta({ description: 'SslCerts create ephemeral certificate request.' })

export type SslCertsCreateEphemeralRequest = z.infer<typeof SslCertsCreateEphemeralRequestSchema>

export const SslCertsInsertRequestSchema = z
  .object({
    commonName: z
      .string()
      .meta({
        description:
          'User supplied name. Must be a distinct name from the other certificates for this instance.',
      })
      .exactOptional(),
  })
  .meta({ description: 'SslCerts insert request.' })

export type SslCertsInsertRequest = z.infer<typeof SslCertsInsertRequestSchema>

export const SslCertsInsertResponseSchema = z
  .object({
    clientCert: SslCertDetailSchema.meta({
      description: 'The new client certificate and private key.',
    }).exactOptional(),
    kind: z.string().meta({ description: 'This is always `sql#sslCertsInsert`.' }).exactOptional(),
    operation: OperationSchema.meta({
      description: 'The operation to track the ssl certs insert request.',
    }).exactOptional(),
    serverCaCert: SslCertSchema.meta({
      description:
        "The server Certificate Authority's certificate. If this is missing you can force a new one to be generated by calling resetSslConfig method on instances resource.",
    }).exactOptional(),
  })
  .meta({ description: 'SslCert insert response.' })

export type SslCertsInsertResponse = z.infer<typeof SslCertsInsertResponseSchema>

export const SslCertsListResponseSchema = z
  .object({
    items: z
      .array(SslCertSchema)
      .meta({ description: 'List of client certificates for the instance.' })
      .exactOptional(),
    kind: z.string().meta({ description: 'This is always `sql#sslCertsList`.' }).exactOptional(),
  })
  .meta({ description: 'SslCerts list response.' })

export type SslCertsListResponse = z.infer<typeof SslCertsListResponseSchema>

export const TierSchema = z
  .object({
    DiskQuota: z
      .string()
      .meta({ description: 'The maximum disk size of this tier in bytes.' })
      .exactOptional(),
    RAM: z
      .string()
      .meta({ description: 'The maximum RAM usage of this tier in bytes.' })
      .exactOptional(),
    kind: z.string().meta({ description: 'This is always `sql#tier`.' }).exactOptional(),
    region: z
      .array(z.string())
      .meta({ description: 'The applicable regions for this tier.' })
      .exactOptional(),
    tier: z
      .string()
      .meta({
        description:
          'An identifier for the machine type, for example, `db-custom-1-3840`. For related information, see [Pricing](/sql/pricing).',
      })
      .exactOptional(),
  })
  .meta({ description: 'A Google Cloud SQL service tier resource.' })

export type Tier = z.infer<typeof TierSchema>

export const TiersListResponseSchema = z
  .object({
    items: z.array(TierSchema).meta({ description: 'List of tiers.' }).exactOptional(),
    kind: z.string().meta({ description: 'This is always `sql#tiersList`.' }).exactOptional(),
  })
  .meta({ description: 'Tiers list response.' })

export type TiersListResponse = z.infer<typeof TiersListResponseSchema>

export const UserPasswordValidationPolicySchema = z
  .object({
    allowedFailedAttempts: z
      .int32()
      .meta({ description: 'Number of failed login attempts allowed before user get locked.' })
      .exactOptional(),
    enableFailedAttemptsCheck: z
      .boolean()
      .meta({ description: 'If true, failed login attempts check will be enabled.' })
      .exactOptional(),
    enablePasswordVerification: z
      .boolean()
      .meta({
        description:
          'If true, the user must specify the current password before changing the password. This flag is supported only for MySQL.',
      })
      .exactOptional(),
    passwordExpirationDuration: z
      .string()
      .meta({ description: 'Expiration duration after password is updated.' })
      .exactOptional(),
    status: PasswordStatusSchema.meta({
      description: 'Output only. Read-only password status.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'User level password validation policy.' })

export type UserPasswordValidationPolicy = z.infer<typeof UserPasswordValidationPolicySchema>

export const UserSchema = z
  .object({
    dualPasswordType: z
      .enum([
        'DUAL_PASSWORD_TYPE_UNSPECIFIED',
        'NO_MODIFY_DUAL_PASSWORD',
        'NO_DUAL_PASSWORD',
        'DUAL_PASSWORD',
      ])
      .meta({ description: 'Dual password status for the user.' })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'This field is deprecated and will be removed from a future version of the API.',
      })
      .exactOptional(),
    host: z
      .string()
      .meta({
        description:
          "Optional. The host from which the user can connect. For `insert` operations, host defaults to an empty string. For `update` operations, host is specified as part of the request URL. The host name cannot be updated after insertion. For a MySQL instance, it's required; for a PostgreSQL or SQL Server instance, it's optional.",
      })
      .exactOptional(),
    instance: z
      .string()
      .meta({
        description:
          'The name of the Cloud SQL instance. This does not include the project ID. Can be omitted for `update` because it is already specified on the URL.',
      })
      .exactOptional(),
    kind: z.string().meta({ description: 'This is always `sql#user`.' }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the user in the Cloud SQL instance. Can be omitted for `update` because it is already specified in the URL.',
      })
      .exactOptional(),
    password: z.string().meta({ description: 'The password for the user.' }).exactOptional(),
    passwordPolicy: UserPasswordValidationPolicySchema.meta({
      description: 'User level password validation policy.',
    }).exactOptional(),
    project: z
      .string()
      .meta({
        description:
          'The project ID of the project containing the Cloud SQL database. The Google apps domain is prefixed if applicable. Can be omitted for `update` because it is already specified on the URL.',
      })
      .exactOptional(),
    sqlserverUserDetails: SqlServerUserDetailsSchema.exactOptional(),
    type: z
      .enum([
        'BUILT_IN',
        'CLOUD_IAM_USER',
        'CLOUD_IAM_SERVICE_ACCOUNT',
        'CLOUD_IAM_GROUP',
        'CLOUD_IAM_GROUP_USER',
        'CLOUD_IAM_GROUP_SERVICE_ACCOUNT',
      ])
      .meta({
        description:
          "The user type. It determines the method to authenticate the user during login. The default is the database's built-in user type.",
      })
      .exactOptional(),
  })
  .meta({ description: 'A Cloud SQL user resource.' })

export type User = z.infer<typeof UserSchema>

export const UsersListResponseSchema = z
  .object({
    items: z
      .array(UserSchema)
      .meta({ description: 'List of user resources in the instance.' })
      .exactOptional(),
    kind: z.string().meta({ description: 'This is always `sql#usersList`.' }).exactOptional(),
    nextPageToken: z.string().meta({ description: 'Unused.', deprecated: true }).exactOptional(),
  })
  .meta({ description: 'User list response.' })

export type UsersListResponse = z.infer<typeof UsersListResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    databaseVersion: z.string().exactOptional(),
  }),
  response: FlagsListResponseSchema,
})

export const getV1ProjectsProjectInstancesHandler = defineHandler({
  param: z.object({ project: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: InstancesListResponseSchema,
})

export const postV1ProjectsProjectInstancesHandler = defineHandler({
  param: z.object({ project: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DatabaseInstanceSchema,
  response: OperationSchema,
})

export const getV1ProjectsProjectInstancesInstanceHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: DatabaseInstanceSchema,
})

export const putV1ProjectsProjectInstancesInstanceHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DatabaseInstanceSchema,
  response: OperationSchema,
})

export const deleteV1ProjectsProjectInstancesInstanceHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: OperationSchema,
})

export const patchV1ProjectsProjectInstancesInstanceHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DatabaseInstanceSchema,
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceAddServerCaHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: OperationSchema,
})

export const getV1ProjectsProjectInstancesInstanceBackupRunsHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: BackupRunsListResponseSchema,
})

export const postV1ProjectsProjectInstancesInstanceBackupRunsHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: BackupRunSchema,
  response: OperationSchema,
})

export const getV1ProjectsProjectInstancesInstanceBackupRunsIdHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: BackupRunSchema,
})

export const deleteV1ProjectsProjectInstancesInstanceBackupRunsIdHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string(), id: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceCloneHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: InstancesCloneRequestSchema,
  response: OperationSchema,
})

export const getV1ProjectsProjectInstancesInstanceConnectSettingsHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    readTime: z.string().exactOptional(),
  }),
  response: ConnectSettingsSchema,
})

export const postV1ProjectsProjectInstancesInstanceCreateEphemeralHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SslCertsCreateEphemeralRequestSchema,
  response: SslCertSchema,
})

export const getV1ProjectsProjectInstancesInstanceDatabasesHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: DatabasesListResponseSchema,
})

export const postV1ProjectsProjectInstancesInstanceDatabasesHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DatabaseSchema,
  response: OperationSchema,
})

export const getV1ProjectsProjectInstancesInstanceDatabasesDatabaseHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string(), database: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: DatabaseSchema,
})

export const putV1ProjectsProjectInstancesInstanceDatabasesDatabaseHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string(), database: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DatabaseSchema,
  response: OperationSchema,
})

export const deleteV1ProjectsProjectInstancesInstanceDatabasesDatabaseHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string(), database: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: OperationSchema,
})

export const patchV1ProjectsProjectInstancesInstanceDatabasesDatabaseHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string(), database: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: DatabaseSchema,
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceDemoteHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: InstancesDemoteRequestSchema,
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceDemoteMasterHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: InstancesDemoteMasterRequestSchema,
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceExportHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: InstancesExportRequestSchema,
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceFailoverHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: InstancesFailoverRequestSchema,
  response: OperationSchema,
})

export const getV1ProjectsProjectInstancesInstanceGetDiskShrinkConfigHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: SqlInstancesGetDiskShrinkConfigResponseSchema,
})

export const getV1ProjectsProjectInstancesInstanceGetLatestRecoveryTimeHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: SqlInstancesGetLatestRecoveryTimeResponseSchema,
})

export const postV1ProjectsProjectInstancesInstanceImportHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: InstancesImportRequestSchema,
  response: OperationSchema,
})

export const getV1ProjectsProjectInstancesInstanceListServerCasHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: InstancesListServerCasResponseSchema,
})

export const postV1ProjectsProjectInstancesInstancePerformDiskShrinkHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: PerformDiskShrinkContextSchema,
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstancePromoteReplicaHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    failover: z.stringbool().exactOptional(),
  }),
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceReencryptHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: InstancesReencryptRequestSchema,
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceRescheduleMaintenanceHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SqlInstancesRescheduleMaintenanceRequestBodySchema,
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceResetReplicaSizeHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SqlInstancesResetReplicaSizeRequestSchema,
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceResetSslConfigHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceRestartHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceRestoreBackupHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: InstancesRestoreBackupRequestSchema,
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceRotateServerCaHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: InstancesRotateServerCaRequestSchema,
  response: OperationSchema,
})

export const getV1ProjectsProjectInstancesInstanceSslCertsHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: SslCertsListResponseSchema,
})

export const postV1ProjectsProjectInstancesInstanceSslCertsHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SslCertsInsertRequestSchema,
  response: SslCertsInsertResponseSchema,
})

export const getV1ProjectsProjectInstancesInstanceSslCertsSha1FingerprintHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string(), sha1Fingerprint: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: SslCertSchema,
})

export const deleteV1ProjectsProjectInstancesInstanceSslCertsSha1FingerprintHandler = defineHandler(
  {
    param: z.object({ project: z.string(), instance: z.string(), sha1Fingerprint: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    response: OperationSchema,
  },
)

export const postV1ProjectsProjectInstancesInstanceStartExternalSyncHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SqlInstancesStartExternalSyncRequestSchema,
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceStartReplicaHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceStopReplicaHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceSwitchoverHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    dbTimeout: z.string().exactOptional(),
  }),
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceTruncateLogHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: InstancesTruncateLogRequestSchema,
  response: OperationSchema,
})

export const getV1ProjectsProjectInstancesInstanceUsersHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: UsersListResponseSchema,
})

export const putV1ProjectsProjectInstancesInstanceUsersHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    host: z.string().exactOptional(),
    name: z.string().exactOptional(),
  }),
  json: UserSchema,
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceUsersHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: UserSchema,
  response: OperationSchema,
})

export const deleteV1ProjectsProjectInstancesInstanceUsersHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    host: z.string().exactOptional(),
    name: z.string().exactOptional(),
  }),
  response: OperationSchema,
})

export const getV1ProjectsProjectInstancesInstanceUsersNameHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string(), name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    host: z.string().exactOptional(),
  }),
  response: UserSchema,
})

export const postV1ProjectsProjectInstancesInstanceVerifyExternalSyncSettingsHandler =
  defineHandler({
    param: z.object({ project: z.string(), instance: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    json: SqlInstancesVerifyExternalSyncSettingsRequestSchema,
    response: SqlInstancesVerifyExternalSyncSettingsResponseSchema,
  })

export const postV1ProjectsProjectInstancesInstanceGenerateEphemeralCertHandler = defineHandler({
  param: z.object({ project: z.string(), instance: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GenerateEphemeralCertRequestSchema,
  response: GenerateEphemeralCertResponseSchema,
})

export const getV1ProjectsProjectOperationsHandler = defineHandler({
  param: z.object({ project: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    instance: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: OperationsListResponseSchema,
})

export const getV1ProjectsProjectOperationsOperationHandler = defineHandler({
  param: z.object({ project: z.string(), operation: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: OperationSchema,
})

export const postV1ProjectsProjectOperationsOperationCancelHandler = defineHandler({
  param: z.object({ project: z.string(), operation: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const getV1ProjectsProjectTiersHandler = defineHandler({
  param: z.object({ project: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: TiersListResponseSchema,
})
