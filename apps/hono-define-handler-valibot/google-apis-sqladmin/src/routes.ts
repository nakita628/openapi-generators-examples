import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AclEntrySchema = v.pipe(
  v.partial(
    v.object({
      expirationTime: v.pipe(
        v.string(),
        v.description(
          'The time when this access control entry expires in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
        ),
      ),
      kind: v.pipe(v.string(), v.description('This is always `sql#aclEntry`.')),
      name: v.pipe(v.string(), v.description('Optional. A label to identify this entry.')),
      value: v.pipe(
        v.string(),
        v.description('The allowlisted value for the access control list.'),
      ),
    }),
  ),
  v.description('An entry for an Access Control list.'),
)

export type AclEntry = v.InferOutput<typeof AclEntrySchema>

export const AdvancedMachineFeaturesSchema = v.pipe(
  v.partial(
    v.object({
      threadsPerCore: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of threads per physical core.'),
      ),
    }),
  ),
  v.description('Specifies options for controlling advanced machine features.'),
)

export type AdvancedMachineFeatures = v.InferOutput<typeof AdvancedMachineFeaturesSchema>

export const ApiWarningSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.picklist([
          'SQL_API_WARNING_CODE_UNSPECIFIED',
          'REGION_UNREACHABLE',
          'MAX_RESULTS_EXCEEDS_LIMIT',
          'COMPROMISED_CREDENTIALS',
          'INTERNAL_STATE_FAILURE',
        ]),
        v.description('Code to uniquely identify the warning type.'),
      ),
      message: v.pipe(v.string(), v.description('The warning message.')),
      region: v.pipe(v.string(), v.description('The region name for REGION_UNREACHABLE warning.')),
    }),
  ),
  v.description('An Admin API warning message.'),
)

export type ApiWarning = v.InferOutput<typeof ApiWarningSchema>

export const BackupRetentionSettingsSchema = v.pipe(
  v.partial(
    v.object({
      retainedBackups: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Depending on the value of retention_unit, this is used to determine if a backup needs to be deleted. If retention_unit is 'COUNT', we will retain this many backups.",
        ),
      ),
      retentionUnit: v.pipe(
        v.picklist(['RETENTION_UNIT_UNSPECIFIED', 'COUNT']),
        v.description("The unit that 'retained_backups' represents."),
      ),
    }),
  ),
  v.description(
    'We currently only support backup retention by specifying the number of backups we will retain.',
  ),
)

export type BackupRetentionSettings = v.InferOutput<typeof BackupRetentionSettingsSchema>

export const BackupConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      backupRetentionSettings: v.pipe(
        BackupRetentionSettingsSchema,
        v.description('Backup retention settings.'),
      ),
      binaryLogEnabled: v.pipe(
        v.boolean(),
        v.description(
          '(MySQL only) Whether binary log is enabled. If backup configuration is disabled, binarylog must be disabled as well.',
        ),
      ),
      enabled: v.pipe(v.boolean(), v.description('Whether this configuration is enabled.')),
      kind: v.pipe(v.string(), v.description('This is always `sql#backupConfiguration`.')),
      location: v.pipe(v.string(), v.description('Location of the backup')),
      pointInTimeRecoveryEnabled: v.pipe(
        v.boolean(),
        v.description('Whether point in time recovery is enabled.'),
      ),
      replicationLogArchivingEnabled: v.pipe(
        v.boolean(),
        v.description('Reserved for future use.'),
      ),
      startTime: v.pipe(
        v.string(),
        v.description(
          'Start time for the daily backup configuration in UTC timezone in the 24 hour format - `HH:MM`.',
        ),
      ),
      transactionLogRetentionDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of days of transaction logs we retain for point in time restore, from 1-7.',
        ),
      ),
    }),
  ),
  v.description('Database instance backup configuration.'),
)

export type BackupConfiguration = v.InferOutput<typeof BackupConfigurationSchema>

export const BackupContextSchema = v.pipe(
  v.partial(
    v.object({
      backupId: v.pipe(v.string(), v.description('The identifier of the backup.')),
      kind: v.pipe(v.string(), v.description('This is always `sql#backupContext`.')),
    }),
  ),
  v.description('Backup context.'),
)

export type BackupContext = v.InferOutput<typeof BackupContextSchema>

export const BackupReencryptionConfigSchema = v.pipe(
  v.partial(
    v.object({
      backupLimit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Backup re-encryption limit'),
      ),
      backupType: v.pipe(
        v.picklist(['BACKUP_TYPE_UNSPECIFIED', 'AUTOMATED', 'ON_DEMAND']),
        v.description('Type of backups users want to re-encrypt.'),
      ),
    }),
  ),
  v.description('Backup Reencryption Config'),
)

export type BackupReencryptionConfig = v.InferOutput<typeof BackupReencryptionConfigSchema>

export const DiskEncryptionConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(v.string(), v.description('This is always `sql#diskEncryptionConfiguration`.')),
      kmsKeyName: v.pipe(v.string(), v.description('Resource name of KMS key for disk encryption')),
    }),
  ),
  v.description('Disk encryption configuration for an instance.'),
)

export type DiskEncryptionConfiguration = v.InferOutput<typeof DiskEncryptionConfigurationSchema>

export const DiskEncryptionStatusSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(v.string(), v.description('This is always `sql#diskEncryptionStatus`.')),
      kmsKeyVersionName: v.pipe(
        v.string(),
        v.description('KMS key version used to encrypt the Cloud SQL instance resource'),
      ),
    }),
  ),
  v.description('Disk encryption status for an instance.'),
)

export type DiskEncryptionStatus = v.InferOutput<typeof DiskEncryptionStatusSchema>

export const OperationErrorSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(v.string(), v.description('Identifies the specific error that occurred.')),
      kind: v.pipe(v.string(), v.description('This is always `sql#operationError`.')),
      message: v.pipe(
        v.string(),
        v.description('Additional information about the error encountered.'),
      ),
    }),
  ),
  v.description('Database instance operation error.'),
)

export type OperationError = v.InferOutput<typeof OperationErrorSchema>

export const BackupRunSchema = v.pipe(
  v.partial(
    v.object({
      backupKind: v.pipe(
        v.picklist(['SQL_BACKUP_KIND_UNSPECIFIED', 'SNAPSHOT', 'PHYSICAL']),
        v.description('Specifies the kind of backup, PHYSICAL or DEFAULT_SNAPSHOT.'),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description of this run, only applicable to on-demand backups.'),
      ),
      diskEncryptionConfiguration: v.pipe(
        DiskEncryptionConfigurationSchema,
        v.description('Encryption configuration specific to a backup.'),
      ),
      diskEncryptionStatus: v.pipe(
        DiskEncryptionStatusSchema,
        v.description('Encryption status specific to a backup.'),
      ),
      endTime: v.pipe(
        v.string(),
        v.description(
          'The time the backup operation completed in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
        ),
      ),
      enqueuedTime: v.pipe(
        v.string(),
        v.description(
          'The time the run was enqueued in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
        ),
      ),
      error: v.pipe(
        OperationErrorSchema,
        v.description(
          'Information about why the backup operation failed. This is only present if the run has the FAILED status.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'The identifier for this backup run. Unique only for a specific Cloud SQL instance.',
        ),
      ),
      instance: v.pipe(v.string(), v.description('Name of the database instance.')),
      kind: v.pipe(v.string(), v.description('This is always `sql#backupRun`.')),
      location: v.pipe(v.string(), v.description('Location of the backups.')),
      selfLink: v.pipe(v.string(), v.description('The URI of this resource.')),
      startTime: v.pipe(
        v.string(),
        v.description(
          'The time the backup operation actually started in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
        ),
      ),
      status: v.pipe(
        v.picklist([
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
        ]),
        v.description('The status of this run.'),
      ),
      timeZone: v.pipe(
        v.string(),
        v.description(
          'Backup time zone to prevent restores to an instance with a different time zone. Now relevant only for SQL Server.',
        ),
      ),
      type: v.pipe(
        v.picklist(['SQL_BACKUP_RUN_TYPE_UNSPECIFIED', 'AUTOMATED', 'ON_DEMAND']),
        v.description(
          'The type of this run; can be either "AUTOMATED" or "ON_DEMAND" or "FINAL". This field defaults to "ON_DEMAND" and is ignored, when specified for insert requests.',
        ),
      ),
      windowStartTime: v.pipe(
        v.string(),
        v.description(
          'The start time of the backup window during which this the backup was attempted in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
        ),
      ),
    }),
  ),
  v.description('A BackupRun resource.'),
)

export type BackupRun = v.InferOutput<typeof BackupRunSchema>

export const BackupRunsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(BackupRunSchema),
        v.description('A list of backup runs in reverse chronological order of the enqueued time.'),
      ),
      kind: v.pipe(v.string(), v.description('This is always `sql#backupRunsList`.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
        ),
      ),
    }),
  ),
  v.description('Backup run list results.'),
)

export type BackupRunsListResponse = v.InferOutput<typeof BackupRunsListResponseSchema>

export const BinLogCoordinatesSchema = v.pipe(
  v.partial(
    v.object({
      binLogFileName: v.pipe(
        v.string(),
        v.description('Name of the binary log file for a Cloud SQL instance.'),
      ),
      binLogPosition: v.pipe(
        v.string(),
        v.description('Position (offset) within the binary log file.'),
      ),
      kind: v.pipe(v.string(), v.description('This is always `sql#binLogCoordinates`.')),
    }),
  ),
  v.description('Binary log coordinates.'),
)

export type BinLogCoordinates = v.InferOutput<typeof BinLogCoordinatesSchema>

export const CloneContextSchema = v.pipe(
  v.partial(
    v.object({
      allocatedIpRange: v.pipe(
        v.string(),
        v.description(
          'The name of the allocated ip range for the private ip Cloud SQL instance. For example: "google-managed-services-default". If set, the cloned instance ip will be created in the allocated range. The range name must comply with [RFC 1035](https://tools.ietf.org/html/rfc1035). Specifically, the name must be 1-63 characters long and match the regular expression [a-z]([-a-z0-9]*[a-z0-9])?. Reserved for future use.',
        ),
      ),
      binLogCoordinates: v.pipe(
        BinLogCoordinatesSchema,
        v.description(
          'Binary log coordinates, if specified, identify the position up to which the source instance is cloned. If not specified, the source instance is cloned up to the most recent binary log coordinates.',
        ),
      ),
      databaseNames: v.pipe(
        v.array(v.string()),
        v.description(
          '(SQL Server only) Clone only the specified databases from the source instance. Clone all databases if empty.',
        ),
      ),
      destinationInstanceName: v.pipe(
        v.string(),
        v.description('Name of the Cloud SQL instance to be created as a clone.'),
      ),
      kind: v.pipe(v.string(), v.description('This is always `sql#cloneContext`.')),
      pitrTimestampMs: v.pipe(v.string(), v.description('Reserved for future use.')),
      pointInTime: v.pipe(
        v.string(),
        v.description(
          'Timestamp, if specified, identifies the time to which the source instance is cloned.',
        ),
      ),
      preferredZone: v.pipe(
        v.string(),
        v.description(
          'Optional. (Point-in-time recovery for PostgreSQL only) Clone to an instance in the specified zone. If no zone is specified, clone to the same zone as the source instance.',
        ),
      ),
    }),
  ),
  v.description('Database instance clone context.'),
)

export type CloneContext = v.InferOutput<typeof CloneContextSchema>

export const IpMappingSchema = v.pipe(
  v.partial(
    v.object({
      ipAddress: v.pipe(v.string(), v.description('The IP address assigned.')),
      timeToRetire: v.pipe(
        v.string(),
        v.description(
          'The due time for this IP to be retired in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`. This field is only available when the IP is scheduled to be retired.',
        ),
      ),
      type: v.pipe(
        v.picklist([
          'SQL_IP_ADDRESS_TYPE_UNSPECIFIED',
          'PRIMARY',
          'OUTGOING',
          'PRIVATE',
          'MIGRATED_1ST_GEN',
        ]),
        v.description(
          'The type of this IP address. A `PRIMARY` address is a public address that can accept incoming connections. A `PRIVATE` address is a private address that can accept incoming connections. An `OUTGOING` address is the source address of connections originating from the instance, if supported.',
        ),
      ),
    }),
  ),
  v.description('Database instance IP mapping'),
)

export type IpMapping = v.InferOutput<typeof IpMappingSchema>

export const SslCertSchema = v.pipe(
  v.partial(
    v.object({
      cert: v.pipe(v.string(), v.description('PEM representation.')),
      certSerialNumber: v.pipe(
        v.string(),
        v.description('Serial number, as extracted from the certificate.'),
      ),
      commonName: v.pipe(
        v.string(),
        v.description('User supplied name. Constrained to [a-zA-Z.-_ ]+.'),
      ),
      createTime: v.pipe(
        v.string(),
        v.description(
          'The time when the certificate was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`',
        ),
      ),
      expirationTime: v.pipe(
        v.string(),
        v.description(
          'The time when the certificate expires in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
        ),
      ),
      instance: v.pipe(v.string(), v.description('Name of the database instance.')),
      kind: v.pipe(v.string(), v.description('This is always `sql#sslCert`.')),
      selfLink: v.pipe(v.string(), v.description('The URI of this resource.')),
      sha1Fingerprint: v.pipe(v.string(), v.description('Sha1 Fingerprint.')),
    }),
  ),
  v.description('SslCerts Resource'),
)

export type SslCert = v.InferOutput<typeof SslCertSchema>

export const ConnectSettingsSchema = v.pipe(
  v.partial(
    v.object({
      backendType: v.pipe(
        v.picklist(['SQL_BACKEND_TYPE_UNSPECIFIED', 'FIRST_GEN', 'SECOND_GEN', 'EXTERNAL']),
        v.description(
          '`SECOND_GEN`: Cloud SQL database instance. `EXTERNAL`: A database server that is not managed by Google. This property is read-only; use the `tier` property in the `settings` object to determine the database type.',
        ),
      ),
      databaseVersion: v.pipe(
        v.picklist([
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
        v.description(
          'The database engine type and version. The `databaseVersion` field cannot be changed after instance creation. MySQL instances: `MYSQL_8_0`, `MYSQL_5_7` (default), or `MYSQL_5_6`. PostgreSQL instances: `POSTGRES_9_6`, `POSTGRES_10`, `POSTGRES_11`, `POSTGRES_12` (default), `POSTGRES_13`, or `POSTGRES_14`. SQL Server instances: `SQLSERVER_2017_STANDARD` (default), `SQLSERVER_2017_ENTERPRISE`, `SQLSERVER_2017_EXPRESS`, `SQLSERVER_2017_WEB`, `SQLSERVER_2019_STANDARD`, `SQLSERVER_2019_ENTERPRISE`, `SQLSERVER_2019_EXPRESS`, or `SQLSERVER_2019_WEB`.',
        ),
      ),
      dnsName: v.pipe(v.string(), v.description('The dns name of the instance.')),
      ipAddresses: v.pipe(
        v.array(IpMappingSchema),
        v.description('The assigned IP addresses for the instance.'),
      ),
      kind: v.pipe(v.string(), v.description('This is always `sql#connectSettings`.')),
      pscEnabled: v.pipe(
        v.boolean(),
        v.description('Whether PSC connectivity is enabled for this instance.'),
      ),
      region: v.pipe(
        v.string(),
        v.description(
          'The cloud region for the instance. For example, `us-central1`, `europe-west1`. The region cannot be changed after instance creation.',
        ),
      ),
      serverCaCert: v.pipe(SslCertSchema, v.description('SSL configuration.')),
    }),
  ),
  v.description('Connect settings retrieval response.'),
)

export type ConnectSettings = v.InferOutput<typeof ConnectSettingsSchema>

export const DataCacheConfigSchema = v.pipe(
  v.partial(
    v.object({
      dataCacheEnabled: v.pipe(
        v.boolean(),
        v.description('Whether data cache is enabled for the instance.'),
      ),
    }),
  ),
  v.description('Data cache configurations.'),
)

export type DataCacheConfig = v.InferOutput<typeof DataCacheConfigSchema>

export const SqlServerDatabaseDetailsSchema = v.pipe(
  v.partial(
    v.object({
      compatibilityLevel: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The version of SQL Server with which the database is to be made compatible'),
      ),
      recoveryModel: v.pipe(
        v.string(),
        v.description('The recovery model of a SQL Server database'),
      ),
    }),
  ),
  v.description('Represents a Sql Server database on the Cloud SQL instance.'),
)

export type SqlServerDatabaseDetails = v.InferOutput<typeof SqlServerDatabaseDetailsSchema>

export const DatabaseSchema = v.pipe(
  v.partial(
    v.object({
      charset: v.pipe(v.string(), v.description('The Cloud SQL charset value.')),
      collation: v.pipe(v.string(), v.description('The Cloud SQL collation value.')),
      etag: v.pipe(
        v.string(),
        v.description(
          'This field is deprecated and will be removed from a future version of the API.',
        ),
      ),
      instance: v.pipe(
        v.string(),
        v.description('The name of the Cloud SQL instance. This does not include the project ID.'),
      ),
      kind: v.pipe(v.string(), v.description('This is always `sql#database`.')),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the database in the Cloud SQL instance. This does not include the project ID or instance name.',
        ),
      ),
      project: v.pipe(
        v.string(),
        v.description(
          'The project ID of the project containing the Cloud SQL database. The Google apps domain is prefixed if applicable.',
        ),
      ),
      selfLink: v.pipe(v.string(), v.description('The URI of this resource.')),
      sqlserverDatabaseDetails: SqlServerDatabaseDetailsSchema,
    }),
  ),
  v.description('Represents a SQL database on the Cloud SQL instance.'),
)

export type Database = v.InferOutput<typeof DatabaseSchema>

export const DatabaseFlagsSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the flag. These flags are passed at instance startup, so include both server options and system variables. Flags are specified with underscores, not hyphens. For more information, see [Configuring Database Flags](https://cloud.google.com/sql/docs/mysql/flags) in the Cloud SQL documentation.',
        ),
      ),
      value: v.pipe(
        v.string(),
        v.description(
          "The value of the flag. Boolean flags are set to `on` for true and `off` for false. This field must be omitted if the flag doesn't take a value.",
        ),
      ),
    }),
  ),
  v.description('Database flags for Cloud SQL instances.'),
)

export type DatabaseFlags = v.InferOutput<typeof DatabaseFlagsSchema>

export const InstanceReferenceSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the Cloud SQL instance being referenced. This does not include the project ID.',
        ),
      ),
      project: v.pipe(
        v.string(),
        v.description(
          'The project ID of the Cloud SQL instance being referenced. The default is the same project ID as the instance references it.',
        ),
      ),
      region: v.pipe(
        v.string(),
        v.description('The region of the Cloud SQL instance being referenced.'),
      ),
    }),
  ),
  v.description('Reference to another Cloud SQL instance.'),
)

export type InstanceReference = v.InferOutput<typeof InstanceReferenceSchema>

export const OnPremisesConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      caCertificate: v.pipe(
        v.string(),
        v.description("PEM representation of the trusted CA's x509 certificate."),
      ),
      clientCertificate: v.pipe(
        v.string(),
        v.description("PEM representation of the replica's x509 certificate."),
      ),
      clientKey: v.pipe(
        v.string(),
        v.description(
          "PEM representation of the replica's private key. The corresponsing public key is encoded in the client's certificate.",
        ),
      ),
      dumpFilePath: v.pipe(
        v.string(),
        v.description('The dump file to create the Cloud SQL replica.'),
      ),
      hostPort: v.pipe(
        v.string(),
        v.description('The host and port of the on-premises instance in host:port format'),
      ),
      kind: v.pipe(v.string(), v.description('This is always `sql#onPremisesConfiguration`.')),
      password: v.pipe(
        v.string(),
        v.description('The password for connecting to on-premises instance.'),
      ),
      sourceInstance: v.pipe(
        InstanceReferenceSchema,
        v.description('The reference to Cloud SQL instance if the source is Cloud SQL.'),
      ),
      username: v.pipe(
        v.string(),
        v.description('The username for connecting to on-premises instance.'),
      ),
    }),
  ),
  v.description('On-premises instance configuration.'),
)

export type OnPremisesConfiguration = v.InferOutput<typeof OnPremisesConfigurationSchema>

export const SqlOutOfDiskReportSchema = v.pipe(
  v.partial(
    v.object({
      sqlMinRecommendedIncreaseSizeGb: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The minimum recommended increase size in GigaBytes This field is consumed by the frontend * Writers: * the proactive database wellness job for OOD. * Readers:',
        ),
      ),
      sqlOutOfDiskState: v.pipe(
        v.picklist(['SQL_OUT_OF_DISK_STATE_UNSPECIFIED', 'NORMAL', 'SOFT_SHUTDOWN']),
        v.description(
          'This field represents the state generated by the proactive database wellness job for OutOfDisk issues. * Writers: * the proactive database wellness job for OOD. * Readers: * the proactive database wellness job',
        ),
      ),
    }),
  ),
  v.description('This message wraps up the information written by out-of-disk detection job.'),
)

export type SqlOutOfDiskReport = v.InferOutput<typeof SqlOutOfDiskReportSchema>

export const MySqlReplicaConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      caCertificate: v.pipe(
        v.string(),
        v.description("PEM representation of the trusted CA's x509 certificate."),
      ),
      clientCertificate: v.pipe(
        v.string(),
        v.description("PEM representation of the replica's x509 certificate."),
      ),
      clientKey: v.pipe(
        v.string(),
        v.description(
          "PEM representation of the replica's private key. The corresponsing public key is encoded in the client's certificate.",
        ),
      ),
      connectRetryInterval: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description("Seconds to wait between connect retries. MySQL's default is 60 seconds."),
      ),
      dumpFilePath: v.pipe(
        v.string(),
        v.description(
          'Path to a SQL dump file in Google Cloud Storage from which the replica instance is to be created. The URI is in the form gs://bucketName/fileName. Compressed gzip files (.gz) are also supported. Dumps have the binlog co-ordinates from which replication begins. This can be accomplished by setting --master-data to 1 when using mysqldump.',
        ),
      ),
      kind: v.pipe(v.string(), v.description('This is always `sql#mysqlReplicaConfiguration`.')),
      masterHeartbeatPeriod: v.pipe(
        v.string(),
        v.description('Interval in milliseconds between replication heartbeats.'),
      ),
      password: v.pipe(v.string(), v.description('The password for the replication connection.')),
      sslCipher: v.pipe(
        v.string(),
        v.description('A list of permissible ciphers to use for SSL encryption.'),
      ),
      username: v.pipe(v.string(), v.description('The username for the replication connection.')),
      verifyServerCertificate: v.pipe(
        v.boolean(),
        v.description(
          "Whether or not to check the primary instance's Common Name value in the certificate that it sends during the SSL handshake.",
        ),
      ),
    }),
  ),
  v.description('Read-replica configuration specific to MySQL databases.'),
)

export type MySqlReplicaConfiguration = v.InferOutput<typeof MySqlReplicaConfigurationSchema>

export const ReplicaConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      cascadableReplica: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Specifies if a SQL Server replica is a cascadable replica. A cascadable replica is a SQL Server cross region replica that supports replica(s) under it.',
        ),
      ),
      failoverTarget: v.pipe(
        v.boolean(),
        v.description(
          'Specifies if the replica is the failover target. If the field is set to `true`, the replica will be designated as a failover replica. In case the primary instance fails, the replica instance will be promoted as the new primary instance. Only one replica can be specified as failover target, and the replica has to be in different zone with the primary instance.',
        ),
      ),
      kind: v.pipe(v.string(), v.description('This is always `sql#replicaConfiguration`.')),
      mysqlReplicaConfiguration: v.pipe(
        MySqlReplicaConfigurationSchema,
        v.description(
          'MySQL specific configuration when replicating from a MySQL on-premises primary instance. Replication configuration information such as the username, password, certificates, and keys are not stored in the instance metadata. The configuration information is used only to set up the replication connection and is stored by MySQL in a file named `master.info` in the data directory.',
        ),
      ),
    }),
  ),
  v.description('Read-replica configuration for connecting to the primary instance.'),
)

export type ReplicaConfiguration = v.InferOutput<typeof ReplicaConfigurationSchema>

export const SqlScheduledMaintenanceSchema = v.pipe(
  v.partial(
    v.object({
      canDefer: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
      canReschedule: v.pipe(
        v.boolean(),
        v.description('If the scheduled maintenance can be rescheduled.'),
      ),
      scheduleDeadlineTime: v.pipe(
        v.string(),
        v.description('Maintenance cannot be rescheduled to start beyond this deadline.'),
      ),
      startTime: v.pipe(
        v.string(),
        v.description('The start time of any upcoming scheduled maintenance for this instance.'),
      ),
    }),
  ),
  v.description('Any scheduled maintenance for this instance.'),
)

export type SqlScheduledMaintenance = v.InferOutput<typeof SqlScheduledMaintenanceSchema>

export const SqlActiveDirectoryConfigSchema = v.pipe(
  v.partial(
    v.object({
      domain: v.pipe(v.string(), v.description('The name of the domain (e.g., mydomain.com).')),
      kind: v.pipe(v.string(), v.description('This is always sql#activeDirectoryConfig.')),
    }),
  ),
  v.description('Active Directory configuration, relevant only for Cloud SQL for SQL Server.'),
)

export type SqlActiveDirectoryConfig = v.InferOutput<typeof SqlActiveDirectoryConfigSchema>

export const DenyMaintenancePeriodSchema = v.pipe(
  v.partial(
    v.object({
      endDate: v.pipe(
        v.string(),
        v.description(
          '"deny maintenance period" end date. If the year of the end date is empty, the year of the start date also must be empty. In this case, it means the no maintenance interval recurs every year. The date is in format yyyy-mm-dd i.e., 2020-11-01, or mm-dd, i.e., 11-01',
        ),
      ),
      startDate: v.pipe(
        v.string(),
        v.description(
          '"deny maintenance period" start date. If the year of the start date is empty, the year of the end date also must be empty. In this case, it means the deny maintenance period recurs every year. The date is in format yyyy-mm-dd i.e., 2020-11-01, or mm-dd, i.e., 11-01',
        ),
      ),
      time: v.pipe(
        v.string(),
        v.description(
          'Time in UTC when the "deny maintenance period" starts on start_date and ends on end_date. The time is in format: HH:mm:SS, i.e., 00:00:00',
        ),
      ),
    }),
  ),
  v.description(
    'Deny maintenance Periods. This specifies a date range during when all CSA rollout will be denied.',
  ),
)

export type DenyMaintenancePeriod = v.InferOutput<typeof DenyMaintenancePeriodSchema>

export const InsightsConfigSchema = v.pipe(
  v.partial(
    v.object({
      queryInsightsEnabled: v.pipe(
        v.boolean(),
        v.description('Whether Query Insights feature is enabled.'),
      ),
      queryPlansPerMinute: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of query execution plans captured by Insights per minute for all queries combined. Default is 5.',
        ),
      ),
      queryStringLength: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Maximum query length stored in bytes. Default value: 1024 bytes. Range: 256-4500 bytes. Query length more than this field value will be truncated to this value. When unset, query length will be the default value. Changing query length will restart the database.',
        ),
      ),
      recordApplicationTags: v.pipe(
        v.boolean(),
        v.description(
          'Whether Query Insights will record application tags from query when enabled.',
        ),
      ),
      recordClientAddress: v.pipe(
        v.boolean(),
        v.description('Whether Query Insights will record client address when enabled.'),
      ),
    }),
  ),
  v.description(
    'Insights configuration. This specifies when Cloud SQL Insights feature is enabled and optional configuration.',
  ),
)

export type InsightsConfig = v.InferOutput<typeof InsightsConfigSchema>

export const PscConfigSchema = v.pipe(
  v.partial(
    v.object({
      allowedConsumerProjects: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. The list of consumer projects that are allow-listed for PSC connections to this instance. This instance can be connected to with PSC from any network in these projects. Each consumer project in this list may be represented by a project number (numeric) or by a project id (alphanumeric).',
        ),
      ),
      pscEnabled: v.pipe(
        v.boolean(),
        v.description('Whether PSC connectivity is enabled for this instance.'),
      ),
    }),
  ),
  v.description('PSC settings for a Cloud SQL instance.'),
)

export type PscConfig = v.InferOutput<typeof PscConfigSchema>

export const IpConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      allocatedIpRange: v.pipe(
        v.string(),
        v.description(
          'The name of the allocated ip range for the private ip Cloud SQL instance. For example: "google-managed-services-default". If set, the instance ip will be created in the allocated range. The range name must comply with [RFC 1035](https://tools.ietf.org/html/rfc1035). Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?.`',
        ),
      ),
      authorizedNetworks: v.pipe(
        v.array(AclEntrySchema),
        v.description(
          "The list of external networks that are allowed to connect to the instance using the IP. In 'CIDR' notation, also known as 'slash' notation (for example: `157.197.200.0/24`).",
        ),
      ),
      enablePrivatePathForGoogleCloudServices: v.pipe(
        v.boolean(),
        v.description(
          'Controls connectivity to private IP instances from Google services, such as BigQuery.',
        ),
      ),
      ipv4Enabled: v.pipe(
        v.boolean(),
        v.description('Whether the instance is assigned a public IP address or not.'),
      ),
      privateNetwork: v.pipe(
        v.string(),
        v.description(
          'The resource link for the VPC network from which the Cloud SQL instance is accessible for private IP. For example, `/projects/myProject/global/networks/default`. This setting can be updated, but it cannot be removed after it is set.',
        ),
      ),
      pscConfig: v.pipe(PscConfigSchema, v.description('PSC settings for this instance.')),
      requireSsl: v.pipe(
        v.boolean(),
        v.description(
          "Use `ssl_mode` instead for MySQL and PostgreSQL. SQL Server uses this flag. Whether SSL/TLS connections over IP are enforced. If set to false, then allow both non-SSL/non-TLS and SSL/TLS connections. For SSL/TLS connections, the client certificate won't be verified. If set to true, then only allow connections encrypted with SSL/TLS and with valid client certificates. If you want to enforce SSL/TLS without enforcing the requirement for valid client certificates, then use the `ssl_mode` flag instead of the `require_ssl` flag.",
        ),
      ),
      sslMode: v.pipe(
        v.picklist([
          'SSL_MODE_UNSPECIFIED',
          'ALLOW_UNENCRYPTED_AND_ENCRYPTED',
          'ENCRYPTED_ONLY',
          'TRUSTED_CLIENT_CERTIFICATE_REQUIRED',
        ]),
        v.description(
          'Specify how SSL/TLS is enforced in database connections. MySQL and PostgreSQL use the `ssl_mode` flag. If you must use the `require_ssl` flag for backward compatibility, then only the following value pairs are valid: * `ssl_mode=ALLOW_UNENCRYPTED_AND_ENCRYPTED` and `require_ssl=false` * `ssl_mode=ENCRYPTED_ONLY` and `require_ssl=false` * `ssl_mode=TRUSTED_CLIENT_CERTIFICATE_REQUIRED` and `require_ssl=true` The value of `ssl_mode` gets priority over the value of `require_ssl`. For example, for the pair `ssl_mode=ENCRYPTED_ONLY` and `require_ssl=false`, the `ssl_mode=ENCRYPTED_ONLY` means only accept SSL connections, while the `require_ssl=false` means accept both non-SSL and SSL connections. MySQL and PostgreSQL databases respect `ssl_mode` in this case and accept only SSL connections. SQL Server uses the `require_ssl` flag. You can set the value for this flag to `true` or `false`.',
        ),
      ),
    }),
  ),
  v.description('IP Management configuration.'),
)

export type IpConfiguration = v.InferOutput<typeof IpConfigurationSchema>

export const LocationPreferenceSchema = v.pipe(
  v.partial(
    v.object({
      followGaeApplication: v.pipe(
        v.string(),
        v.description(
          'The App Engine application to follow, it must be in the same region as the Cloud SQL instance. WARNING: Changing this might restart the instance.',
        ),
        v.metadata({ deprecated: true }),
      ),
      kind: v.pipe(v.string(), v.description('This is always `sql#locationPreference`.')),
      secondaryZone: v.pipe(
        v.string(),
        v.description(
          "The preferred Compute Engine zone for the secondary/failover (for example: us-central1-a, us-central1-b, etc.). To disable this field, set it to 'no_secondary_zone'.",
        ),
      ),
      zone: v.pipe(
        v.string(),
        v.description(
          'The preferred Compute Engine zone (for example: us-central1-a, us-central1-b, etc.). WARNING: Changing this might restart the instance.',
        ),
      ),
    }),
  ),
  v.description(
    'Preferred location. This specifies where a Cloud SQL instance is located. Note that if the preferred location is not available, the instance will be located as close as possible within the region. Only one location may be specified.',
  ),
)

export type LocationPreference = v.InferOutput<typeof LocationPreferenceSchema>

export const MaintenanceWindowSchema = v.pipe(
  v.partial(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('day of week (1-7), starting on Monday.'),
      ),
      hour: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('hour of day - 0 to 23.'),
      ),
      kind: v.pipe(v.string(), v.description('This is always `sql#maintenanceWindow`.')),
      updateTrack: v.pipe(
        v.picklist(['SQL_UPDATE_TRACK_UNSPECIFIED', 'canary', 'stable', 'week5']),
        v.description(
          'Maintenance timing setting: `canary` (Earlier) or `stable` (Later). [Learn more](https://cloud.google.com/sql/docs/mysql/instance-settings#maintenance-timing-2ndgen).',
        ),
      ),
    }),
  ),
  v.description(
    'Maintenance window. This specifies when a Cloud SQL instance is restarted for system maintenance purposes.',
  ),
)

export type MaintenanceWindow = v.InferOutput<typeof MaintenanceWindowSchema>

export const PasswordValidationPolicySchema = v.pipe(
  v.partial(
    v.object({
      complexity: v.pipe(
        v.picklist(['COMPLEXITY_UNSPECIFIED', 'COMPLEXITY_DEFAULT']),
        v.description('The complexity of the password.'),
      ),
      disallowCompromisedCredentials: v.pipe(
        v.boolean(),
        v.description(
          'This field is deprecated and will be removed in a future version of the API.',
        ),
        v.metadata({ deprecated: true }),
      ),
      disallowUsernameSubstring: v.pipe(
        v.boolean(),
        v.description('Disallow username as a part of the password.'),
      ),
      enablePasswordPolicy: v.pipe(
        v.boolean(),
        v.description('Whether the password policy is enabled or not.'),
      ),
      minLength: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Minimum number of characters allowed.'),
      ),
      passwordChangeInterval: v.pipe(
        v.string(),
        v.description(
          'Minimum interval after which the password can be changed. This flag is only supported for PostgreSQL.',
        ),
      ),
      reuseInterval: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of previous passwords that cannot be reused.'),
      ),
    }),
  ),
  v.description('Database instance local user password validation policy'),
)

export type PasswordValidationPolicy = v.InferOutput<typeof PasswordValidationPolicySchema>

export const SqlServerAuditConfigSchema = v.pipe(
  v.partial(
    v.object({
      bucket: v.pipe(
        v.string(),
        v.description('The name of the destination bucket (e.g., gs://mybucket).'),
      ),
      kind: v.pipe(v.string(), v.description('This is always sql#sqlServerAuditConfig')),
      retentionInterval: v.pipe(
        v.string(),
        v.description('How long to keep generated audit files.'),
      ),
      uploadInterval: v.pipe(
        v.string(),
        v.description('How often to upload generated audit files.'),
      ),
    }),
  ),
  v.description('SQL Server specific audit configuration.'),
)

export type SqlServerAuditConfig = v.InferOutput<typeof SqlServerAuditConfigSchema>

export const SettingsSchema = v.pipe(
  v.partial(
    v.object({
      activationPolicy: v.pipe(
        v.picklist(['SQL_ACTIVATION_POLICY_UNSPECIFIED', 'ALWAYS', 'NEVER', 'ON_DEMAND']),
        v.description(
          'The activation policy specifies when the instance is activated; it is applicable only when the instance state is RUNNABLE. Valid values: * `ALWAYS`: The instance is on, and remains so even in the absence of connection requests. * `NEVER`: The instance is off; it is not activated, even if a connection request arrives.',
        ),
      ),
      activeDirectoryConfig: v.pipe(
        SqlActiveDirectoryConfigSchema,
        v.description(
          'Active Directory configuration, relevant only for Cloud SQL for SQL Server.',
        ),
      ),
      advancedMachineFeatures: v.pipe(
        AdvancedMachineFeaturesSchema,
        v.description(
          'Specifies advance machine configuration for the instance relevant only for SQL Server.',
        ),
      ),
      authorizedGaeApplications: v.pipe(
        v.array(v.string()),
        v.description(
          'The App Engine app IDs that can access this instance. (Deprecated) Applied to First Generation instances only.',
        ),
        v.metadata({ deprecated: true }),
      ),
      availabilityType: v.pipe(
        v.picklist(['SQL_AVAILABILITY_TYPE_UNSPECIFIED', 'ZONAL', 'REGIONAL']),
        v.description(
          'Availability type. Potential values: * `ZONAL`: The instance serves data from only one zone. Outages in that zone affect data accessibility. * `REGIONAL`: The instance can serve data from more than one zone in a region (it is highly available)./ For more information, see [Overview of the High Availability Configuration](https://cloud.google.com/sql/docs/mysql/high-availability).',
        ),
      ),
      backupConfiguration: v.pipe(
        BackupConfigurationSchema,
        v.description('The daily backup configuration for the instance.'),
      ),
      collation: v.pipe(v.string(), v.description('The name of server Instance collation.')),
      connectorEnforcement: v.pipe(
        v.picklist(['CONNECTOR_ENFORCEMENT_UNSPECIFIED', 'NOT_REQUIRED', 'REQUIRED']),
        v.description(
          'Specifies if connections must use Cloud SQL connectors. Option values include the following: `NOT_REQUIRED` (Cloud SQL instances can be connected without Cloud SQL Connectors) and `REQUIRED` (Only allow connections that use Cloud SQL Connectors). Note that using REQUIRED disables all existing authorized networks. If this field is not specified when creating a new instance, NOT_REQUIRED is used. If this field is not specified when patching or updating an existing instance, it is left unchanged in the instance.',
        ),
      ),
      crashSafeReplicationEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Configuration specific to read replica instances. Indicates whether database flags for crash-safe replication are enabled. This property was only applicable to First Generation instances.',
        ),
        v.metadata({ deprecated: true }),
      ),
      dataCacheConfig: v.pipe(
        DataCacheConfigSchema,
        v.description('Configuration for data cache.'),
      ),
      dataDiskSizeGb: v.pipe(
        v.string(),
        v.description('The size of data disk, in GB. The data disk size minimum is 10GB.'),
      ),
      dataDiskType: v.pipe(
        v.picklist(['SQL_DATA_DISK_TYPE_UNSPECIFIED', 'PD_SSD', 'PD_HDD', 'OBSOLETE_LOCAL_SSD']),
        v.description(
          'The type of data disk: `PD_SSD` (default) or `PD_HDD`. Not used for First Generation instances.',
        ),
      ),
      databaseFlags: v.pipe(
        v.array(DatabaseFlagsSchema),
        v.description('The database flags passed to the instance at startup.'),
      ),
      databaseReplicationEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Configuration specific to read replica instances. Indicates whether replication is enabled or not. WARNING: Changing this restarts the instance.',
        ),
      ),
      deletionProtectionEnabled: v.pipe(
        v.boolean(),
        v.description('Configuration to protect against accidental instance deletion.'),
      ),
      denyMaintenancePeriods: v.pipe(
        v.array(DenyMaintenancePeriodSchema),
        v.description('Deny maintenance periods'),
      ),
      edition: v.pipe(
        v.picklist(['EDITION_UNSPECIFIED', 'ENTERPRISE', 'ENTERPRISE_PLUS']),
        v.description('Optional. The edition of the instance.'),
      ),
      insightsConfig: v.pipe(
        InsightsConfigSchema,
        v.description('Insights configuration, for now relevant only for Postgres.'),
      ),
      ipConfiguration: v.pipe(
        IpConfigurationSchema,
        v.description(
          'The settings for IP Management. This allows to enable or disable the instance IP and manage which external networks can connect to the instance. The IPv4 address cannot be disabled for Second Generation instances.',
        ),
      ),
      kind: v.pipe(v.string(), v.description('This is always `sql#settings`.')),
      locationPreference: v.pipe(
        LocationPreferenceSchema,
        v.description(
          'The location preference settings. This allows the instance to be located as near as possible to either an App Engine app or Compute Engine zone for better performance. App Engine co-location was only applicable to First Generation instances.',
        ),
      ),
      maintenanceWindow: v.pipe(
        MaintenanceWindowSchema,
        v.description(
          'The maintenance window for this instance. This specifies when the instance can be restarted for maintenance purposes.',
        ),
      ),
      passwordValidationPolicy: v.pipe(
        PasswordValidationPolicySchema,
        v.description('The local user password validation policy of the instance.'),
      ),
      pricingPlan: v.pipe(
        v.picklist(['SQL_PRICING_PLAN_UNSPECIFIED', 'PACKAGE', 'PER_USE']),
        v.description(
          'The pricing plan for this instance. This can be either `PER_USE` or `PACKAGE`. Only `PER_USE` is supported for Second Generation instances.',
        ),
      ),
      replicationType: v.pipe(
        v.picklist(['SQL_REPLICATION_TYPE_UNSPECIFIED', 'SYNCHRONOUS', 'ASYNCHRONOUS']),
        v.description(
          'The type of replication this instance uses. This can be either `ASYNCHRONOUS` or `SYNCHRONOUS`. (Deprecated) This property was only applicable to First Generation instances.',
        ),
        v.metadata({ deprecated: true }),
      ),
      settingsVersion: v.pipe(
        v.string(),
        v.description(
          'The version of instance settings. This is a required field for update method to make sure concurrent updates are handled properly. During update, use the most recent settingsVersion value for this instance and do not try to update this value.',
        ),
      ),
      sqlServerAuditConfig: v.pipe(
        SqlServerAuditConfigSchema,
        v.description('SQL Server specific audit configuration.'),
      ),
      storageAutoResize: v.pipe(
        v.boolean(),
        v.description(
          'Configuration to increase storage size automatically. The default value is true.',
        ),
      ),
      storageAutoResizeLimit: v.pipe(
        v.string(),
        v.description(
          'The maximum size to which storage capacity can be automatically increased. The default value is 0, which specifies that there is no limit.',
        ),
      ),
      tier: v.pipe(
        v.string(),
        v.description(
          'The tier (or machine type) for this instance, for example `db-custom-1-3840`. WARNING: Changing this restarts the instance.',
        ),
      ),
      timeZone: v.pipe(
        v.string(),
        v.description('Server timezone, relevant only for Cloud SQL for SQL Server.'),
      ),
      userLabels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'User-provided labels, represented as a dictionary where each label is a single key value pair.',
        ),
      ),
    }),
  ),
  v.description('Database instance settings.'),
)

export type Settings = v.InferOutput<typeof SettingsSchema>

export const DatabaseInstanceSchema = v.pipe(
  v.partial(
    v.object({
      availableMaintenanceVersions: v.pipe(
        v.array(v.string()),
        v.description('Output only. List all maintenance versions applicable on the instance'),
        v.metadata({ readOnly: true }),
      ),
      backendType: v.pipe(
        v.picklist(['SQL_BACKEND_TYPE_UNSPECIFIED', 'FIRST_GEN', 'SECOND_GEN', 'EXTERNAL']),
        v.description(
          'The backend type. `SECOND_GEN`: Cloud SQL database instance. `EXTERNAL`: A database server that is not managed by Google. This property is read-only; use the `tier` property in the `settings` object to determine the database type.',
        ),
      ),
      connectionName: v.pipe(
        v.string(),
        v.description('Connection name of the Cloud SQL instance used in connection strings.'),
      ),
      createTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time when the instance was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      currentDiskSize: v.pipe(
        v.string(),
        v.description(
          'The current disk usage of the instance in bytes. This property has been deprecated. Use the "cloudsql.googleapis.com/database/disk/bytes_used" metric in Cloud Monitoring API instead. Please see [this announcement](https://groups.google.com/d/msg/google-cloud-sql-announce/I_7-F9EBhT0/BtvFtdFeAgAJ) for details.',
        ),
        v.metadata({ deprecated: true }),
      ),
      databaseInstalledVersion: v.pipe(
        v.string(),
        v.description(
          'Output only. Stores the current database version running on the instance including minor version such as `MYSQL_8_0_18`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      databaseVersion: v.pipe(
        v.picklist([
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
        v.description(
          'The database engine type and version. The `databaseVersion` field cannot be changed after instance creation.',
        ),
      ),
      diskEncryptionConfiguration: v.pipe(
        DiskEncryptionConfigurationSchema,
        v.description('Disk encryption configuration specific to an instance.'),
      ),
      diskEncryptionStatus: v.pipe(
        DiskEncryptionStatusSchema,
        v.description('Disk encryption status specific to an instance.'),
      ),
      dnsName: v.pipe(
        v.string(),
        v.description('Output only. The dns name of the instance.'),
        v.metadata({ readOnly: true }),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'This field is deprecated and will be removed from a future version of the API. Use the `settings.settingsVersion` field instead.',
        ),
      ),
      failoverReplica: v.pipe(
        v.partial(
          v.object({
            available: v.pipe(
              v.boolean(),
              v.description(
                'The availability status of the failover replica. A false status indicates that the failover replica is out of sync. The primary instance can only failover to the failover replica when the status is true.',
              ),
            ),
            name: v.pipe(
              v.string(),
              v.description(
                "The name of the failover replica. If specified at instance creation, a failover replica is created for the instance. The name doesn't include the project ID.",
              ),
            ),
          }),
        ),
        v.description('The name and status of the failover replica.'),
      ),
      gceZone: v.pipe(
        v.string(),
        v.description(
          'The Compute Engine zone that the instance is currently serving from. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary zone. WARNING: Changing this might restart the instance.',
        ),
      ),
      instanceType: v.pipe(
        v.picklist([
          'SQL_INSTANCE_TYPE_UNSPECIFIED',
          'CLOUD_SQL_INSTANCE',
          'ON_PREMISES_INSTANCE',
          'READ_REPLICA_INSTANCE',
        ]),
        v.description('The instance type.'),
      ),
      ipAddresses: v.pipe(
        v.array(IpMappingSchema),
        v.description('The assigned IP addresses for the instance.'),
      ),
      ipv6Address: v.pipe(
        v.string(),
        v.description(
          'The IPv6 address assigned to the instance. (Deprecated) This property was applicable only to First Generation instances.',
        ),
        v.metadata({ deprecated: true }),
      ),
      kind: v.pipe(v.string(), v.description('This is always `sql#instance`.')),
      maintenanceVersion: v.pipe(
        v.string(),
        v.description('The current software version on the instance.'),
      ),
      masterInstanceName: v.pipe(
        v.string(),
        v.description(
          'The name of the instance which will act as primary in the replication setup.',
        ),
      ),
      maxDiskSize: v.pipe(
        v.string(),
        v.description('The maximum disk size of the instance in bytes.'),
        v.metadata({ deprecated: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the Cloud SQL instance. This does not include the project ID.'),
      ),
      onPremisesConfiguration: v.pipe(
        OnPremisesConfigurationSchema,
        v.description('Configuration specific to on-premises instances.'),
      ),
      outOfDiskReport: v.pipe(
        SqlOutOfDiskReportSchema,
        v.description(
          'This field represents the report generated by the proactive database wellness job for OutOfDisk issues. * Writers: * the proactive database wellness job for OOD. * Readers: * the proactive database wellness job',
        ),
      ),
      primaryDnsName: v.pipe(
        v.string(),
        v.description('Output only. DEPRECATED: please use write_endpoint instead.'),
        v.metadata({ deprecated: true, readOnly: true }),
      ),
      project: v.pipe(
        v.string(),
        v.description(
          'The project ID of the project containing the Cloud SQL instance. The Google apps domain is prefixed if applicable.',
        ),
      ),
      pscServiceAttachmentLink: v.pipe(
        v.string(),
        v.description('Output only. The link to service attachment of PSC instance.'),
        v.metadata({ readOnly: true }),
      ),
      region: v.pipe(
        v.string(),
        v.description(
          'The geographical region of the Cloud SQL instance. It can be one of the [regions](https://cloud.google.com/sql/docs/mysql/locations#location-r) where Cloud SQL operates: For example, `asia-east1`, `europe-west1`, and `us-central1`. The default value is `us-central1`.',
        ),
      ),
      replicaConfiguration: v.pipe(
        ReplicaConfigurationSchema,
        v.description('Configuration specific to failover replicas and read replicas.'),
      ),
      replicaNames: v.pipe(v.array(v.string()), v.description('The replicas of the instance.')),
      rootPassword: v.pipe(
        v.string(),
        v.description(
          'Initial root password. Use only on creation. You must set root passwords before you can connect to PostgreSQL instances.',
        ),
      ),
      satisfiesPzs: v.pipe(
        v.boolean(),
        v.description('The status indicating if instance satisfiesPzs. Reserved for future use.'),
      ),
      scheduledMaintenance: v.pipe(
        SqlScheduledMaintenanceSchema,
        v.description('The start time of any upcoming scheduled maintenance for this instance.'),
      ),
      secondaryGceZone: v.pipe(
        v.string(),
        v.description(
          'The Compute Engine zone that the failover instance is currently serving from for a regional instance. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary/failover zone.',
        ),
      ),
      selfLink: v.pipe(v.string(), v.description('The URI of this resource.')),
      serverCaCert: v.pipe(SslCertSchema, v.description('SSL configuration.')),
      serviceAccountEmailAddress: v.pipe(
        v.string(),
        v.description(
          'The service account email address assigned to the instance.\\This property is read-only.',
        ),
      ),
      settings: v.pipe(SettingsSchema, v.description('The user settings.')),
      sqlNetworkArchitecture: v.picklist([
        'SQL_NETWORK_ARCHITECTURE_UNSPECIFIED',
        'NEW_NETWORK_ARCHITECTURE',
        'OLD_NETWORK_ARCHITECTURE',
      ]),
      state: v.pipe(
        v.picklist([
          'SQL_INSTANCE_STATE_UNSPECIFIED',
          'RUNNABLE',
          'SUSPENDED',
          'PENDING_DELETE',
          'PENDING_CREATE',
          'MAINTENANCE',
          'FAILED',
          'ONLINE_MAINTENANCE',
        ]),
        v.description('The current serving state of the Cloud SQL instance.'),
      ),
      suspensionReason: v.pipe(
        v.array(
          v.picklist([
            'SQL_SUSPENSION_REASON_UNSPECIFIED',
            'BILLING_ISSUE',
            'LEGAL_ISSUE',
            'OPERATIONAL_ISSUE',
            'KMS_KEY_ISSUE',
          ]),
        ),
        v.description('If the instance state is SUSPENDED, the reason for the suspension.'),
      ),
      writeEndpoint: v.pipe(
        v.string(),
        v.description('Output only. The dns name of the primary instance in a replication group.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('A Cloud SQL instance resource.'),
)

export type DatabaseInstance = v.InferOutput<typeof DatabaseInstanceSchema>

export const DatabasesListResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(DatabaseSchema),
        v.description('List of database resources in the instance.'),
      ),
      kind: v.pipe(v.string(), v.description('This is always `sql#databasesList`.')),
    }),
  ),
  v.description('Database list response.'),
)

export type DatabasesListResponse = v.InferOutput<typeof DatabasesListResponseSchema>

export const DemoteContextSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(v.string(), v.description('This is always `sql#demoteContext`.')),
      sourceRepresentativeInstanceName: v.pipe(
        v.string(),
        v.description(
          'Required. The name of the instance which acts as the on-premises primary instance in the replication setup.',
        ),
      ),
    }),
  ),
  v.description(
    'This context is used to demote an existing standalone instance to be a Cloud SQL read replica for an external database server.',
  ),
)

export type DemoteContext = v.InferOutput<typeof DemoteContextSchema>

export const DemoteMasterMySqlReplicaConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      caCertificate: v.pipe(
        v.string(),
        v.description("PEM representation of the trusted CA's x509 certificate."),
      ),
      clientCertificate: v.pipe(
        v.string(),
        v.description("PEM representation of the replica's x509 certificate."),
      ),
      clientKey: v.pipe(
        v.string(),
        v.description(
          "PEM representation of the replica's private key. The corresponsing public key is encoded in the client's certificate. The format of the replica's private key can be either PKCS #1 or PKCS #8.",
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description('This is always `sql#demoteMasterMysqlReplicaConfiguration`.'),
      ),
      password: v.pipe(v.string(), v.description('The password for the replication connection.')),
      username: v.pipe(v.string(), v.description('The username for the replication connection.')),
    }),
  ),
  v.description('Read-replica configuration specific to MySQL databases.'),
)

export type DemoteMasterMySqlReplicaConfiguration = v.InferOutput<
  typeof DemoteMasterMySqlReplicaConfigurationSchema
>

export const DemoteMasterConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(v.string(), v.description('This is always `sql#demoteMasterConfiguration`.')),
      mysqlReplicaConfiguration: v.pipe(
        DemoteMasterMySqlReplicaConfigurationSchema,
        v.description(
          'MySQL specific configuration when replicating from a MySQL on-premises primary instance. Replication configuration information such as the username, password, certificates, and keys are not stored in the instance metadata. The configuration information is used only to set up the replication connection and is stored by MySQL in a file named `master.info` in the data directory.',
        ),
      ),
    }),
  ),
  v.description('Read-replica configuration for connecting to the on-premises primary instance.'),
)

export type DemoteMasterConfiguration = v.InferOutput<typeof DemoteMasterConfigurationSchema>

export const DemoteMasterContextSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(v.string(), v.description('This is always `sql#demoteMasterContext`.')),
      masterInstanceName: v.pipe(
        v.string(),
        v.description(
          'The name of the instance which will act as on-premises primary instance in the replication setup.',
        ),
      ),
      replicaConfiguration: v.pipe(
        DemoteMasterConfigurationSchema,
        v.description(
          'Configuration specific to read-replicas replicating from the on-premises primary instance.',
        ),
      ),
      skipReplicationSetup: v.pipe(
        v.boolean(),
        v.description('Flag to skip replication setup on the instance.'),
      ),
      verifyGtidConsistency: v.pipe(
        v.boolean(),
        v.description(
          'Verify the GTID consistency for demote operation. Default value: `True`. Setting this flag to `false` enables you to bypass the GTID consistency check between on-premises primary instance and Cloud SQL instance during the demotion operation but also exposes you to the risk of future replication failures. Change the value only if you know the reason for the GTID divergence and are confident that doing so will not cause any replication issues.',
        ),
      ),
    }),
  ),
  v.description('Database instance demote primary instance context.'),
)

export type DemoteMasterContext = v.InferOutput<typeof DemoteMasterContextSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const ExportContextSchema = v.pipe(
  v.partial(
    v.object({
      bakExportOptions: v.pipe(
        v.partial(
          v.object({
            bakType: v.pipe(
              v.picklist(['BAK_TYPE_UNSPECIFIED', 'FULL', 'DIFF', 'TLOG']),
              v.description('Type of this bak file will be export, FULL or DIFF, SQL Server only'),
            ),
            copyOnly: v.pipe(
              v.boolean(),
              v.description('Deprecated: copy_only is deprecated. Use differential_base instead'),
              v.metadata({ deprecated: true }),
            ),
            differentialBase: v.pipe(
              v.boolean(),
              v.description(
                'Whether or not the backup can be used as a differential base copy_only backup can not be served as differential base',
              ),
            ),
            stripeCount: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description(
                'Option for specifying how many stripes to use for the export. If blank, and the value of the striped field is true, the number of stripes is automatically chosen.',
              ),
            ),
            striped: v.pipe(
              v.boolean(),
              v.description('Whether or not the export should be striped.'),
            ),
          }),
        ),
        v.description('Options for exporting BAK files (SQL Server-only)'),
      ),
      csvExportOptions: v.pipe(
        v.partial(
          v.object({
            escapeCharacter: v.pipe(
              v.string(),
              v.description(
                'Specifies the character that should appear before a data character that needs to be escaped.',
              ),
            ),
            fieldsTerminatedBy: v.pipe(
              v.string(),
              v.description(
                'Specifies the character that separates columns within each row (line) of the file.',
              ),
            ),
            linesTerminatedBy: v.pipe(
              v.string(),
              v.description(
                'This is used to separate lines. If a line does not contain all fields, the rest of the columns are set to their default values.',
              ),
            ),
            quoteCharacter: v.pipe(
              v.string(),
              v.description(
                'Specifies the quoting character to be used when a data value is quoted.',
              ),
            ),
            selectQuery: v.pipe(
              v.string(),
              v.description('The select query used to extract the data.'),
            ),
          }),
        ),
        v.description(
          'Options for exporting data as CSV. `MySQL` and `PostgreSQL` instances only.',
        ),
      ),
      databases: v.pipe(
        v.array(v.string()),
        v.description(
          'Databases to be exported. `MySQL instances:` If `fileType` is `SQL` and no database is specified, all databases are exported, except for the `mysql` system database. If `fileType` is `CSV`, you can specify one database, either by using this property or by using the `csvExportOptions.selectQuery` property, which takes precedence over this property. `PostgreSQL instances:` You must specify one database to be exported. If `fileType` is `CSV`, this database must match the one specified in the `csvExportOptions.selectQuery` property. `SQL Server instances:` You must specify one database to be exported, and the `fileType` must be `BAK`.',
        ),
      ),
      fileType: v.pipe(
        v.picklist(['SQL_FILE_TYPE_UNSPECIFIED', 'SQL', 'CSV', 'BAK']),
        v.description('The file type for the specified uri.'),
      ),
      kind: v.pipe(v.string(), v.description('This is always `sql#exportContext`.')),
      offload: v.pipe(v.boolean(), v.description('Option for export offload.')),
      sqlExportOptions: v.pipe(
        v.partial(
          v.object({
            mysqlExportOptions: v.pipe(
              v.partial(
                v.object({
                  masterData: v.pipe(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    v.description(
                      'Option to include SQL statement required to set up replication. If set to `1`, the dump file includes a CHANGE MASTER TO statement with the binary log coordinates, and --set-gtid-purged is set to ON. If set to `2`, the CHANGE MASTER TO statement is written as a SQL comment and has no effect. If set to any value other than `1`, --set-gtid-purged is set to OFF.',
                    ),
                  ),
                }),
              ),
              v.description('Options for exporting from MySQL.'),
            ),
            parallel: v.pipe(
              v.boolean(),
              v.description('Optional. Whether or not the export should be parallel.'),
            ),
            schemaOnly: v.pipe(v.boolean(), v.description('Export only schemas.')),
            tables: v.pipe(
              v.array(v.string()),
              v.description(
                'Tables to export, or that were exported, from the specified database. If you specify tables, specify one and only one database. For PostgreSQL instances, you can specify only one table.',
              ),
            ),
            threads: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Optional. The number of threads to use for parallel export.'),
            ),
          }),
        ),
        v.description('Options for exporting data as SQL statements.'),
      ),
      uri: v.pipe(
        v.string(),
        v.description(
          'The path to the file in Google Cloud Storage where the export will be stored. The URI is in the form `gs://bucketName/fileName`. If the file already exists, the request succeeds, but the operation fails. If `fileType` is `SQL` and the filename ends with .gz, the contents are compressed.',
        ),
      ),
    }),
  ),
  v.description('Database instance export context.'),
)

export type ExportContext = v.InferOutput<typeof ExportContextSchema>

export const FailoverContextSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(v.string(), v.description('This is always `sql#failoverContext`.')),
      settingsVersion: v.pipe(
        v.string(),
        v.description(
          "The current settings version of this instance. Request will be rejected if this version doesn't match the current settings version.",
        ),
      ),
    }),
  ),
  v.description('Database instance failover context.'),
)

export type FailoverContext = v.InferOutput<typeof FailoverContextSchema>

export const FlagSchema = v.pipe(
  v.partial(
    v.object({
      allowedIntValues: v.pipe(
        v.array(v.string()),
        v.description(
          'Use this field if only certain integers are accepted. Can be combined with min_value and max_value to add additional values.',
        ),
      ),
      allowedStringValues: v.pipe(
        v.array(v.string()),
        v.description('For `STRING` flags, a list of strings that the value can be set to.'),
      ),
      appliesTo: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description(
          'The database version this flag applies to. Can be MySQL instances: `MYSQL_8_0`, `MYSQL_8_0_18`, `MYSQL_8_0_26`, `MYSQL_5_7`, or `MYSQL_5_6`. PostgreSQL instances: `POSTGRES_9_6`, `POSTGRES_10`, `POSTGRES_11` or `POSTGRES_12`. SQL Server instances: `SQLSERVER_2017_STANDARD`, `SQLSERVER_2017_ENTERPRISE`, `SQLSERVER_2017_EXPRESS`, `SQLSERVER_2017_WEB`, `SQLSERVER_2019_STANDARD`, `SQLSERVER_2019_ENTERPRISE`, `SQLSERVER_2019_EXPRESS`, or `SQLSERVER_2019_WEB`. See [the complete list](/sql/docs/mysql/admin-api/rest/v1/SqlDatabaseVersion).',
        ),
      ),
      inBeta: v.pipe(v.boolean(), v.description('Whether or not the flag is considered in beta.')),
      kind: v.pipe(v.string(), v.description('This is always `sql#flag`.')),
      maxValue: v.pipe(
        v.string(),
        v.description('For `INTEGER` flags, the maximum allowed value.'),
      ),
      minValue: v.pipe(
        v.string(),
        v.description('For `INTEGER` flags, the minimum allowed value.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'This is the name of the flag. Flag names always use underscores, not hyphens, for example: `max_allowed_packet`',
        ),
      ),
      requiresRestart: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether changing this flag will trigger a database restart. Only applicable to Second Generation instances.',
        ),
      ),
      type: v.pipe(
        v.picklist([
          'SQL_FLAG_TYPE_UNSPECIFIED',
          'BOOLEAN',
          'STRING',
          'INTEGER',
          'NONE',
          'MYSQL_TIMEZONE_OFFSET',
          'FLOAT',
          'REPEATED_STRING',
        ]),
        v.description(
          'The type of the flag. Flags are typed to being `BOOLEAN`, `STRING`, `INTEGER` or `NONE`. `NONE` is used for flags that do not take a value, such as `skip_grant_tables`.',
        ),
      ),
    }),
  ),
  v.description('A flag resource.'),
)

export type Flag = v.InferOutput<typeof FlagSchema>

export const FlagsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(v.array(FlagSchema), v.description('List of flags.')),
      kind: v.pipe(v.string(), v.description('This is always `sql#flagsList`.')),
    }),
  ),
  v.description('Flags list response.'),
)

export type FlagsListResponse = v.InferOutput<typeof FlagsListResponseSchema>

export const GenerateEphemeralCertRequestSchema = v.pipe(
  v.partial(
    v.object({
      access_token: v.pipe(
        v.string(),
        v.description('Optional. Access token to include in the signed certificate.'),
      ),
      public_key: v.pipe(
        v.string(),
        v.description('PEM encoded public key to include in the signed certificate.'),
      ),
      readTime: v.pipe(
        v.string(),
        v.description(
          'Optional. Optional snapshot read timestamp to trade freshness for performance.',
        ),
      ),
      validDuration: v.pipe(
        v.string(),
        v.description('Optional. If set, it will contain the cert valid duration.'),
      ),
    }),
  ),
  v.description('Ephemeral certificate creation request.'),
)

export type GenerateEphemeralCertRequest = v.InferOutput<typeof GenerateEphemeralCertRequestSchema>

export const GenerateEphemeralCertResponseSchema = v.pipe(
  v.partial(v.object({ ephemeralCert: v.pipe(SslCertSchema, v.description('Generated cert')) })),
  v.description('Ephemeral certificate creation request.'),
)

export type GenerateEphemeralCertResponse = v.InferOutput<
  typeof GenerateEphemeralCertResponseSchema
>

export const ImportContextSchema = v.pipe(
  v.partial(
    v.object({
      bakImportOptions: v.pipe(
        v.partial(
          v.object({
            bakType: v.pipe(
              v.picklist(['BAK_TYPE_UNSPECIFIED', 'FULL', 'DIFF', 'TLOG']),
              v.description('Type of the bak content, FULL or DIFF'),
            ),
            encryptionOptions: v.partial(
              v.object({
                certPath: v.pipe(
                  v.string(),
                  v.description(
                    'Path to the Certificate (.cer) in Cloud Storage, in the form `gs://bucketName/fileName`. The instance must have write permissions to the bucket and read access to the file.',
                  ),
                ),
                pvkPassword: v.pipe(
                  v.string(),
                  v.description('Password that encrypts the private key'),
                ),
                pvkPath: v.pipe(
                  v.string(),
                  v.description(
                    'Path to the Certificate Private Key (.pvk) in Cloud Storage, in the form `gs://bucketName/fileName`. The instance must have write permissions to the bucket and read access to the file.',
                  ),
                ),
              }),
            ),
            noRecovery: v.pipe(
              v.boolean(),
              v.description(
                'Whether or not the backup importing will restore database with NORECOVERY option Applies only to Cloud SQL for SQL Server.',
              ),
            ),
            recoveryOnly: v.pipe(
              v.boolean(),
              v.description(
                'Whether or not the backup importing request will just bring database online without downloading Bak content only one of "no_recovery" and "recovery_only" can be true otherwise error will return. Applies only to Cloud SQL for SQL Server.',
              ),
            ),
            stopAt: v.pipe(
              v.string(),
              v.description(
                'Optional. The timestamp when the import should stop. This timestamp is in the [RFC 3339](https://tools.ietf.org/html/rfc3339) format (for example, `2023-10-01T16:19:00.094`). This field is equivalent to the STOPAT keyword and applies to Cloud SQL for SQL Server only.',
              ),
            ),
            stopAtMark: v.pipe(
              v.string(),
              v.description(
                'Optional. The marked transaction where the import should stop. This field is equivalent to the STOPATMARK keyword and applies to Cloud SQL for SQL Server only.',
              ),
            ),
            striped: v.pipe(
              v.boolean(),
              v.description(
                'Whether or not the backup set being restored is striped. Applies only to Cloud SQL for SQL Server.',
              ),
            ),
          }),
        ),
        v.description('Import parameters specific to SQL Server .BAK files'),
      ),
      csvImportOptions: v.pipe(
        v.partial(
          v.object({
            columns: v.pipe(
              v.array(v.string()),
              v.description(
                'The columns to which CSV data is imported. If not specified, all columns of the database table are loaded with CSV data.',
              ),
            ),
            escapeCharacter: v.pipe(
              v.string(),
              v.description(
                'Specifies the character that should appear before a data character that needs to be escaped.',
              ),
            ),
            fieldsTerminatedBy: v.pipe(
              v.string(),
              v.description(
                'Specifies the character that separates columns within each row (line) of the file.',
              ),
            ),
            linesTerminatedBy: v.pipe(
              v.string(),
              v.description(
                'This is used to separate lines. If a line does not contain all fields, the rest of the columns are set to their default values.',
              ),
            ),
            quoteCharacter: v.pipe(
              v.string(),
              v.description(
                'Specifies the quoting character to be used when a data value is quoted.',
              ),
            ),
            table: v.pipe(v.string(), v.description('The table to which CSV data is imported.')),
          }),
        ),
        v.description('Options for importing data as CSV.'),
      ),
      database: v.pipe(
        v.string(),
        v.description(
          'The target database for the import. If `fileType` is `SQL`, this field is required only if the import file does not specify a database, and is overridden by any database specification in the import file. If `fileType` is `CSV`, one database must be specified.',
        ),
      ),
      fileType: v.pipe(
        v.picklist(['SQL_FILE_TYPE_UNSPECIFIED', 'SQL', 'CSV', 'BAK']),
        v.description(
          'The file type for the specified uri.\\`SQL`: The file contains SQL statements. \\`CSV`: The file contains CSV data.',
        ),
      ),
      importUser: v.pipe(
        v.string(),
        v.description('The PostgreSQL user for this import operation. PostgreSQL instances only.'),
      ),
      kind: v.pipe(v.string(), v.description('This is always `sql#importContext`.')),
      uri: v.pipe(
        v.string(),
        v.description(
          'Path to the import file in Cloud Storage, in the form `gs://bucketName/fileName`. Compressed gzip files (.gz) are supported when `fileType` is `SQL`. The instance must have write permissions to the bucket and read access to the file.',
        ),
      ),
    }),
  ),
  v.description('Database instance import context.'),
)

export type ImportContext = v.InferOutput<typeof ImportContextSchema>

export const InstancesCloneRequestSchema = v.pipe(
  v.partial(
    v.object({
      cloneContext: v.pipe(
        CloneContextSchema,
        v.description('Contains details about the clone operation.'),
      ),
    }),
  ),
  v.description('Database instance clone request.'),
)

export type InstancesCloneRequest = v.InferOutput<typeof InstancesCloneRequestSchema>

export const InstancesDemoteMasterRequestSchema = v.pipe(
  v.partial(
    v.object({
      demoteMasterContext: v.pipe(
        DemoteMasterContextSchema,
        v.description('Contains details about the demoteMaster operation.'),
      ),
    }),
  ),
  v.description('Database demote primary instance request.'),
)

export type InstancesDemoteMasterRequest = v.InferOutput<typeof InstancesDemoteMasterRequestSchema>

export const InstancesDemoteRequestSchema = v.pipe(
  v.partial(
    v.object({
      demoteContext: v.pipe(
        DemoteContextSchema,
        v.description('Required. Contains details about the demote operation.'),
      ),
    }),
  ),
  v.description(
    'This request is used to demote an existing standalone instance to be a Cloud SQL read replica for an external database server.',
  ),
)

export type InstancesDemoteRequest = v.InferOutput<typeof InstancesDemoteRequestSchema>

export const InstancesExportRequestSchema = v.pipe(
  v.partial(
    v.object({
      exportContext: v.pipe(
        ExportContextSchema,
        v.description('Contains details about the export operation.'),
      ),
    }),
  ),
  v.description('Database instance export request.'),
)

export type InstancesExportRequest = v.InferOutput<typeof InstancesExportRequestSchema>

export const InstancesFailoverRequestSchema = v.pipe(
  v.partial(
    v.object({
      failoverContext: v.pipe(FailoverContextSchema, v.description('Failover Context.')),
    }),
  ),
  v.description('Instance failover request.'),
)

export type InstancesFailoverRequest = v.InferOutput<typeof InstancesFailoverRequestSchema>

export const InstancesImportRequestSchema = v.pipe(
  v.partial(
    v.object({
      importContext: v.pipe(
        ImportContextSchema,
        v.description('Contains details about the import operation.'),
      ),
    }),
  ),
  v.description('Database instance import request.'),
)

export type InstancesImportRequest = v.InferOutput<typeof InstancesImportRequestSchema>

export const InstancesListResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(DatabaseInstanceSchema),
        v.description('List of database instance resources.'),
      ),
      kind: v.pipe(v.string(), v.description('This is always `sql#instancesList`.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
        ),
      ),
      warnings: v.pipe(
        v.array(ApiWarningSchema),
        v.description('List of warnings that occurred while handling the request.'),
      ),
    }),
  ),
  v.description('Database instances list response.'),
)

export type InstancesListResponse = v.InferOutput<typeof InstancesListResponseSchema>

export const InstancesListServerCasResponseSchema = v.pipe(
  v.partial(
    v.object({
      activeVersion: v.string(),
      certs: v.pipe(
        v.array(SslCertSchema),
        v.description('List of server CA certificates for the instance.'),
      ),
      kind: v.pipe(v.string(), v.description('This is always `sql#instancesListServerCas`.')),
    }),
  ),
  v.description('Instances ListServerCas response.'),
)

export type InstancesListServerCasResponse = v.InferOutput<
  typeof InstancesListServerCasResponseSchema
>

export const InstancesReencryptRequestSchema = v.pipe(
  v.partial(
    v.object({
      backupReencryptionConfig: v.pipe(
        BackupReencryptionConfigSchema,
        v.description('Configuration specific to backup re-encryption'),
      ),
    }),
  ),
  v.description('Database Instance reencrypt request.'),
)

export type InstancesReencryptRequest = v.InferOutput<typeof InstancesReencryptRequestSchema>

export const RestoreBackupContextSchema = v.pipe(
  v.partial(
    v.object({
      backupRunId: v.pipe(v.string(), v.description('The ID of the backup run to restore from.')),
      instanceId: v.pipe(
        v.string(),
        v.description('The ID of the instance that the backup was taken from.'),
      ),
      kind: v.pipe(v.string(), v.description('This is always `sql#restoreBackupContext`.')),
      project: v.pipe(v.string(), v.description('The full project ID of the source instance.')),
    }),
  ),
  v.description(
    'Database instance restore from backup context. Backup context contains source instance id and project id.',
  ),
)

export type RestoreBackupContext = v.InferOutput<typeof RestoreBackupContextSchema>

export const InstancesRestoreBackupRequestSchema = v.pipe(
  v.partial(
    v.object({
      restoreBackupContext: v.pipe(
        RestoreBackupContextSchema,
        v.description('Parameters required to perform the restore backup operation.'),
      ),
    }),
  ),
  v.description('Database instance restore backup request.'),
)

export type InstancesRestoreBackupRequest = v.InferOutput<
  typeof InstancesRestoreBackupRequestSchema
>

export const RotateServerCaContextSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(v.string(), v.description('This is always `sql#rotateServerCaContext`.')),
      nextVersion: v.pipe(
        v.string(),
        v.description(
          'The fingerprint of the next version to be rotated to. If left unspecified, will be rotated to the most recently added server CA version.',
        ),
      ),
    }),
  ),
  v.description('Instance rotate server CA context.'),
)

export type RotateServerCaContext = v.InferOutput<typeof RotateServerCaContextSchema>

export const InstancesRotateServerCaRequestSchema = v.pipe(
  v.partial(
    v.object({
      rotateServerCaContext: v.pipe(
        RotateServerCaContextSchema,
        v.description('Contains details about the rotate server CA operation.'),
      ),
    }),
  ),
  v.description('Rotate server CA request.'),
)

export type InstancesRotateServerCaRequest = v.InferOutput<
  typeof InstancesRotateServerCaRequestSchema
>

export const TruncateLogContextSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(v.string(), v.description('This is always `sql#truncateLogContext`.')),
      logType: v.pipe(
        v.string(),
        v.description(
          'The type of log to truncate. Valid values are `MYSQL_GENERAL_TABLE` and `MYSQL_SLOW_TABLE`.',
        ),
      ),
    }),
  ),
  v.description('Database Instance truncate log context.'),
)

export type TruncateLogContext = v.InferOutput<typeof TruncateLogContextSchema>

export const InstancesTruncateLogRequestSchema = v.pipe(
  v.partial(
    v.object({
      truncateLogContext: v.pipe(
        TruncateLogContextSchema,
        v.description('Contains details about the truncate log operation.'),
      ),
    }),
  ),
  v.description('Instance truncate log request.'),
)

export type InstancesTruncateLogRequest = v.InferOutput<typeof InstancesTruncateLogRequestSchema>

export const SyncFlagsSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The name of the flag.')),
      value: v.pipe(
        v.string(),
        v.description(
          "The value of the flag. This field must be omitted if the flag doesn't take a value.",
        ),
      ),
    }),
  ),
  v.description(
    'Initial sync flags for certain Cloud SQL APIs. Currently used for the MySQL external server initial dump.',
  ),
)

export type SyncFlags = v.InferOutput<typeof SyncFlagsSchema>

export const MySqlSyncConfigSchema = v.pipe(
  v.partial(
    v.object({
      initialSyncFlags: v.pipe(
        v.array(SyncFlagsSchema),
        v.description('Flags to use for the initial dump.'),
      ),
    }),
  ),
  v.description('MySQL-specific external server sync settings.'),
)

export type MySqlSyncConfig = v.InferOutput<typeof MySqlSyncConfigSchema>

export const OperationErrorsSchema = v.pipe(
  v.partial(
    v.object({
      errors: v.pipe(
        v.array(OperationErrorSchema),
        v.description('The list of errors encountered while processing this operation.'),
      ),
      kind: v.pipe(v.string(), v.description('This is always `sql#operationErrors`.')),
    }),
  ),
  v.description('Database instance operation errors list wrapper.'),
)

export type OperationErrors = v.InferOutput<typeof OperationErrorsSchema>

export const OperationSchema = v.pipe(
  v.partial(
    v.object({
      apiWarning: v.pipe(ApiWarningSchema, v.description('An Admin API warning message.')),
      backupContext: v.pipe(
        BackupContextSchema,
        v.description('The context for backup operation, if applicable.'),
      ),
      endTime: v.pipe(
        v.string(),
        v.description(
          'The time this operation finished in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
        ),
      ),
      error: v.pipe(
        OperationErrorsSchema,
        v.description(
          'If errors occurred during processing of this operation, this field will be populated.',
        ),
      ),
      exportContext: v.pipe(
        ExportContextSchema,
        v.description('The context for export operation, if applicable.'),
      ),
      importContext: v.pipe(
        ImportContextSchema,
        v.description('The context for import operation, if applicable.'),
      ),
      insertTime: v.pipe(
        v.string(),
        v.description(
          'The time this operation was enqueued in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
        ),
      ),
      kind: v.pipe(v.string(), v.description('This is always `sql#operation`.')),
      name: v.pipe(
        v.string(),
        v.description(
          'An identifier that uniquely identifies the operation. You can use this identifier to retrieve the Operations resource that has information about the operation.',
        ),
      ),
      operationType: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The type of the operation. Valid values are: * `CREATE` * `DELETE` * `UPDATE` * `RESTART` * `IMPORT` * `EXPORT` * `BACKUP_VOLUME` * `RESTORE_VOLUME` * `CREATE_USER` * `DELETE_USER` * `CREATE_DATABASE` * `DELETE_DATABASE`',
        ),
      ),
      selfLink: v.pipe(v.string(), v.description('The URI of this resource.')),
      startTime: v.pipe(
        v.string(),
        v.description(
          'The time this operation actually started in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
        ),
      ),
      status: v.pipe(
        v.picklist(['SQL_OPERATION_STATUS_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE']),
        v.description('The status of an operation.'),
      ),
      targetId: v.pipe(
        v.string(),
        v.description('Name of the database instance related to this operation.'),
      ),
      targetLink: v.string(),
      targetProject: v.pipe(
        v.string(),
        v.description('The project ID of the target instance related to this operation.'),
      ),
      user: v.pipe(
        v.string(),
        v.description('The email address of the user who initiated this operation.'),
      ),
    }),
  ),
  v.description(
    'An Operation resource. For successful operations that return an Operation resource, only the fields relevant to the operation are populated in the resource.',
  ),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const OperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      apiVersion: v.pipe(
        v.string(),
        v.description('Output only. API version used to start the operation.'),
        v.metadata({ readOnly: true }),
      ),
      cancelRequested: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time the operation was created.'),
        v.metadata({ readOnly: true }),
      ),
      endTime: v.pipe(
        v.string(),
        v.description('Output only. The time the operation finished running.'),
        v.metadata({ readOnly: true }),
      ),
      statusDetail: v.pipe(
        v.string(),
        v.description('Output only. Human-readable status of the operation, if any.'),
        v.metadata({ readOnly: true }),
      ),
      target: v.pipe(
        v.string(),
        v.description('Output only. Server-defined resource path for the target of the operation.'),
        v.metadata({ readOnly: true }),
      ),
      verb: v.pipe(
        v.string(),
        v.description('Output only. Name of the verb executed by the operation.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Represents the metadata of the long-running operation.'),
)

export type OperationMetadata = v.InferOutput<typeof OperationMetadataSchema>

export const OperationsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(v.array(OperationSchema), v.description('List of operation resources.')),
      kind: v.pipe(v.string(), v.description('This is always `sql#operationsList`.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
        ),
      ),
    }),
  ),
  v.description('Operations list response.'),
)

export type OperationsListResponse = v.InferOutput<typeof OperationsListResponseSchema>

export const PasswordStatusSchema = v.pipe(
  v.partial(
    v.object({
      locked: v.pipe(v.boolean(), v.description('If true, user does not have login privileges.')),
      passwordExpirationTime: v.pipe(
        v.string(),
        v.description('The expiration time of the current password.'),
      ),
    }),
  ),
  v.description('Read-only password status.'),
)

export type PasswordStatus = v.InferOutput<typeof PasswordStatusSchema>

export const PerformDiskShrinkContextSchema = v.pipe(
  v.partial(
    v.object({
      targetSizeGb: v.pipe(v.string(), v.description('The target disk shrink size in GigaBytes.')),
    }),
  ),
  v.description('Perform disk shrink context.'),
)

export type PerformDiskShrinkContext = v.InferOutput<typeof PerformDiskShrinkContextSchema>

export const RescheduleSchema = v.partial(
  v.object({
    rescheduleType: v.pipe(
      v.picklist([
        'RESCHEDULE_TYPE_UNSPECIFIED',
        'IMMEDIATE',
        'NEXT_AVAILABLE_WINDOW',
        'SPECIFIC_TIME',
      ]),
      v.description('Required. The type of the reschedule.'),
    ),
    scheduleTime: v.pipe(
      v.string(),
      v.description(
        'Optional. Timestamp when the maintenance shall be rescheduled to if reschedule_type=SPECIFIC_TIME, in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      ),
    ),
  }),
)

export type Reschedule = v.InferOutput<typeof RescheduleSchema>

export const SqlExternalSyncSettingErrorSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.string(),
        v.description('Additional information about the error encountered.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description('Can be `sql#externalSyncSettingError` or `sql#externalSyncSettingWarning`.'),
      ),
      type: v.pipe(
        v.picklist([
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
        ]),
        v.description('Identifies the specific error that occurred.'),
      ),
    }),
  ),
  v.description('External primary instance migration setting error/warning.'),
)

export type SqlExternalSyncSettingError = v.InferOutput<typeof SqlExternalSyncSettingErrorSchema>

export const SqlInstancesGetDiskShrinkConfigResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(v.string(), v.description('This is always `sql#getDiskShrinkConfig`.')),
      message: v.pipe(v.string(), v.description('Additional message to customers.')),
      minimalTargetSizeGb: v.pipe(
        v.string(),
        v.description('The minimum size to which a disk can be shrunk in GigaBytes.'),
      ),
    }),
  ),
  v.description('Instance get disk shrink config response.'),
)

export type SqlInstancesGetDiskShrinkConfigResponse = v.InferOutput<
  typeof SqlInstancesGetDiskShrinkConfigResponseSchema
>

export const SqlInstancesGetLatestRecoveryTimeResponseSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(v.string(), v.description('This is always `sql#getLatestRecoveryTime`.')),
      latestRecoveryTime: v.pipe(
        v.string(),
        v.description('Timestamp, identifies the latest recovery time of the source instance.'),
      ),
    }),
  ),
  v.description('Instance get latest recovery time response.'),
)

export type SqlInstancesGetLatestRecoveryTimeResponse = v.InferOutput<
  typeof SqlInstancesGetLatestRecoveryTimeResponseSchema
>

export const SqlInstancesRescheduleMaintenanceRequestBodySchema = v.pipe(
  v.partial(
    v.object({
      reschedule: v.pipe(
        RescheduleSchema,
        v.description('Required. The type of the reschedule the user wants.'),
      ),
    }),
  ),
  v.description('Reschedule options for maintenance windows.'),
)

export type SqlInstancesRescheduleMaintenanceRequestBody = v.InferOutput<
  typeof SqlInstancesRescheduleMaintenanceRequestBodySchema
>

export const SqlInstancesResetReplicaSizeRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Instance reset replica size request.'),
)

export type SqlInstancesResetReplicaSizeRequest = v.InferOutput<
  typeof SqlInstancesResetReplicaSizeRequestSchema
>

export const SqlInstancesStartExternalSyncRequestSchema = v.pipe(
  v.partial(
    v.object({
      mysqlSyncConfig: v.pipe(
        MySqlSyncConfigSchema,
        v.description('MySQL-specific settings for start external sync.'),
      ),
      skipVerification: v.pipe(
        v.boolean(),
        v.description('Whether to skip the verification step (VESS).'),
      ),
      syncMode: v.pipe(
        v.picklist(['EXTERNAL_SYNC_MODE_UNSPECIFIED', 'ONLINE', 'OFFLINE']),
        v.description('External sync mode.'),
      ),
      syncParallelLevel: v.pipe(
        v.picklist(['EXTERNAL_SYNC_PARALLEL_LEVEL_UNSPECIFIED', 'MIN', 'OPTIMAL', 'MAX']),
        v.description(
          'Optional. Parallel level for initial data sync. Currently only applicable for MySQL.',
        ),
      ),
    }),
  ),
  v.description('Instance start external sync request.'),
)

export type SqlInstancesStartExternalSyncRequest = v.InferOutput<
  typeof SqlInstancesStartExternalSyncRequestSchema
>

export const SqlInstancesVerifyExternalSyncSettingsRequestSchema = v.pipe(
  v.partial(
    v.object({
      mysqlSyncConfig: v.pipe(
        MySqlSyncConfigSchema,
        v.description('Optional. MySQL-specific settings for start external sync.'),
      ),
      syncMode: v.pipe(
        v.picklist(['EXTERNAL_SYNC_MODE_UNSPECIFIED', 'ONLINE', 'OFFLINE']),
        v.description('External sync mode'),
      ),
      verifyConnectionOnly: v.pipe(
        v.boolean(),
        v.description('Flag to enable verifying connection only'),
      ),
      verifyReplicationOnly: v.pipe(
        v.boolean(),
        v.description('Optional. Flag to verify settings required by replication setup only'),
      ),
    }),
  ),
  v.description('Instance verify external sync settings request.'),
)

export type SqlInstancesVerifyExternalSyncSettingsRequest = v.InferOutput<
  typeof SqlInstancesVerifyExternalSyncSettingsRequestSchema
>

export const SqlInstancesVerifyExternalSyncSettingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      errors: v.pipe(
        v.array(SqlExternalSyncSettingErrorSchema),
        v.description('List of migration violations.'),
      ),
      kind: v.pipe(v.string(), v.description('This is always `sql#migrationSettingErrorList`.')),
      warnings: v.pipe(
        v.array(SqlExternalSyncSettingErrorSchema),
        v.description('List of migration warnings.'),
      ),
    }),
  ),
  v.description('Instance verify external sync settings response.'),
)

export type SqlInstancesVerifyExternalSyncSettingsResponse = v.InferOutput<
  typeof SqlInstancesVerifyExternalSyncSettingsResponseSchema
>

export const SqlServerUserDetailsSchema = v.pipe(
  v.partial(
    v.object({
      disabled: v.pipe(v.boolean(), v.description('If the user has been disabled')),
      serverRoles: v.pipe(v.array(v.string()), v.description('The server roles for this user')),
    }),
  ),
  v.description('Represents a Sql Server user on the Cloud SQL instance.'),
)

export type SqlServerUserDetails = v.InferOutput<typeof SqlServerUserDetailsSchema>

export const SslCertDetailSchema = v.pipe(
  v.partial(
    v.object({
      certInfo: v.pipe(SslCertSchema, v.description('The public information about the cert.')),
      certPrivateKey: v.pipe(
        v.string(),
        v.description(
          'The private key for the client cert, in pem format. Keep private in order to protect your security.',
        ),
      ),
    }),
  ),
  v.description('SslCertDetail.'),
)

export type SslCertDetail = v.InferOutput<typeof SslCertDetailSchema>

export const SslCertsCreateEphemeralRequestSchema = v.pipe(
  v.partial(
    v.object({
      access_token: v.pipe(
        v.string(),
        v.description('Access token to include in the signed certificate.'),
      ),
      public_key: v.pipe(
        v.string(),
        v.description('PEM encoded public key to include in the signed certificate.'),
      ),
    }),
  ),
  v.description('SslCerts create ephemeral certificate request.'),
)

export type SslCertsCreateEphemeralRequest = v.InferOutput<
  typeof SslCertsCreateEphemeralRequestSchema
>

export const SslCertsInsertRequestSchema = v.pipe(
  v.partial(
    v.object({
      commonName: v.pipe(
        v.string(),
        v.description(
          'User supplied name. Must be a distinct name from the other certificates for this instance.',
        ),
      ),
    }),
  ),
  v.description('SslCerts insert request.'),
)

export type SslCertsInsertRequest = v.InferOutput<typeof SslCertsInsertRequestSchema>

export const SslCertsInsertResponseSchema = v.pipe(
  v.partial(
    v.object({
      clientCert: v.pipe(
        SslCertDetailSchema,
        v.description('The new client certificate and private key.'),
      ),
      kind: v.pipe(v.string(), v.description('This is always `sql#sslCertsInsert`.')),
      operation: v.pipe(
        OperationSchema,
        v.description('The operation to track the ssl certs insert request.'),
      ),
      serverCaCert: v.pipe(
        SslCertSchema,
        v.description(
          "The server Certificate Authority's certificate. If this is missing you can force a new one to be generated by calling resetSslConfig method on instances resource.",
        ),
      ),
    }),
  ),
  v.description('SslCert insert response.'),
)

export type SslCertsInsertResponse = v.InferOutput<typeof SslCertsInsertResponseSchema>

export const SslCertsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(SslCertSchema),
        v.description('List of client certificates for the instance.'),
      ),
      kind: v.pipe(v.string(), v.description('This is always `sql#sslCertsList`.')),
    }),
  ),
  v.description('SslCerts list response.'),
)

export type SslCertsListResponse = v.InferOutput<typeof SslCertsListResponseSchema>

export const TierSchema = v.pipe(
  v.partial(
    v.object({
      DiskQuota: v.pipe(v.string(), v.description('The maximum disk size of this tier in bytes.')),
      RAM: v.pipe(v.string(), v.description('The maximum RAM usage of this tier in bytes.')),
      kind: v.pipe(v.string(), v.description('This is always `sql#tier`.')),
      region: v.pipe(v.array(v.string()), v.description('The applicable regions for this tier.')),
      tier: v.pipe(
        v.string(),
        v.description(
          'An identifier for the machine type, for example, `db-custom-1-3840`. For related information, see [Pricing](/sql/pricing).',
        ),
      ),
    }),
  ),
  v.description('A Google Cloud SQL service tier resource.'),
)

export type Tier = v.InferOutput<typeof TierSchema>

export const TiersListResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(v.array(TierSchema), v.description('List of tiers.')),
      kind: v.pipe(v.string(), v.description('This is always `sql#tiersList`.')),
    }),
  ),
  v.description('Tiers list response.'),
)

export type TiersListResponse = v.InferOutput<typeof TiersListResponseSchema>

export const UserPasswordValidationPolicySchema = v.pipe(
  v.partial(
    v.object({
      allowedFailedAttempts: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of failed login attempts allowed before user get locked.'),
      ),
      enableFailedAttemptsCheck: v.pipe(
        v.boolean(),
        v.description('If true, failed login attempts check will be enabled.'),
      ),
      enablePasswordVerification: v.pipe(
        v.boolean(),
        v.description(
          'If true, the user must specify the current password before changing the password. This flag is supported only for MySQL.',
        ),
      ),
      passwordExpirationDuration: v.pipe(
        v.string(),
        v.description('Expiration duration after password is updated.'),
      ),
      status: v.pipe(
        PasswordStatusSchema,
        v.description('Output only. Read-only password status.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('User level password validation policy.'),
)

export type UserPasswordValidationPolicy = v.InferOutput<typeof UserPasswordValidationPolicySchema>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      dualPasswordType: v.pipe(
        v.picklist([
          'DUAL_PASSWORD_TYPE_UNSPECIFIED',
          'NO_MODIFY_DUAL_PASSWORD',
          'NO_DUAL_PASSWORD',
          'DUAL_PASSWORD',
        ]),
        v.description('Dual password status for the user.'),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'This field is deprecated and will be removed from a future version of the API.',
        ),
      ),
      host: v.pipe(
        v.string(),
        v.description(
          "Optional. The host from which the user can connect. For `insert` operations, host defaults to an empty string. For `update` operations, host is specified as part of the request URL. The host name cannot be updated after insertion. For a MySQL instance, it's required; for a PostgreSQL or SQL Server instance, it's optional.",
        ),
      ),
      instance: v.pipe(
        v.string(),
        v.description(
          'The name of the Cloud SQL instance. This does not include the project ID. Can be omitted for `update` because it is already specified on the URL.',
        ),
      ),
      kind: v.pipe(v.string(), v.description('This is always `sql#user`.')),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the user in the Cloud SQL instance. Can be omitted for `update` because it is already specified in the URL.',
        ),
      ),
      password: v.pipe(v.string(), v.description('The password for the user.')),
      passwordPolicy: v.pipe(
        UserPasswordValidationPolicySchema,
        v.description('User level password validation policy.'),
      ),
      project: v.pipe(
        v.string(),
        v.description(
          'The project ID of the project containing the Cloud SQL database. The Google apps domain is prefixed if applicable. Can be omitted for `update` because it is already specified on the URL.',
        ),
      ),
      sqlserverUserDetails: SqlServerUserDetailsSchema,
      type: v.pipe(
        v.picklist([
          'BUILT_IN',
          'CLOUD_IAM_USER',
          'CLOUD_IAM_SERVICE_ACCOUNT',
          'CLOUD_IAM_GROUP',
          'CLOUD_IAM_GROUP_USER',
          'CLOUD_IAM_GROUP_SERVICE_ACCOUNT',
        ]),
        v.description(
          "The user type. It determines the method to authenticate the user during login. The default is the database's built-in user type.",
        ),
      ),
    }),
  ),
  v.description('A Cloud SQL user resource.'),
)

export type User = v.InferOutput<typeof UserSchema>

export const UsersListResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(v.array(UserSchema), v.description('List of user resources in the instance.')),
      kind: v.pipe(v.string(), v.description('This is always `sql#usersList`.')),
      nextPageToken: v.pipe(v.string(), v.description('Unused.'), v.metadata({ deprecated: true })),
    }),
  ),
  v.description('User list response.'),
)

export type UsersListResponse = v.InferOutput<typeof UsersListResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      databaseVersion: v.string(),
    }),
  ),
  response: FlagsListResponseSchema,
})

export const getV1ProjectsProjectInstancesHandler = defineHandler({
  param: v.object({ project: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: InstancesListResponseSchema,
})

export const postV1ProjectsProjectInstancesHandler = defineHandler({
  param: v.object({ project: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: DatabaseInstanceSchema,
  response: OperationSchema,
})

export const getV1ProjectsProjectInstancesInstanceHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: DatabaseInstanceSchema,
})

export const putV1ProjectsProjectInstancesInstanceHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: DatabaseInstanceSchema,
  response: OperationSchema,
})

export const deleteV1ProjectsProjectInstancesInstanceHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: OperationSchema,
})

export const patchV1ProjectsProjectInstancesInstanceHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: DatabaseInstanceSchema,
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceAddServerCaHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: OperationSchema,
})

export const getV1ProjectsProjectInstancesInstanceBackupRunsHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: BackupRunsListResponseSchema,
})

export const postV1ProjectsProjectInstancesInstanceBackupRunsHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: BackupRunSchema,
  response: OperationSchema,
})

export const getV1ProjectsProjectInstancesInstanceBackupRunsIdHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: BackupRunSchema,
})

export const deleteV1ProjectsProjectInstancesInstanceBackupRunsIdHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceCloneHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: InstancesCloneRequestSchema,
  response: OperationSchema,
})

export const getV1ProjectsProjectInstancesInstanceConnectSettingsHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      readTime: v.string(),
    }),
  ),
  response: ConnectSettingsSchema,
})

export const postV1ProjectsProjectInstancesInstanceCreateEphemeralHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SslCertsCreateEphemeralRequestSchema,
  response: SslCertSchema,
})

export const getV1ProjectsProjectInstancesInstanceDatabasesHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: DatabasesListResponseSchema,
})

export const postV1ProjectsProjectInstancesInstanceDatabasesHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: DatabaseSchema,
  response: OperationSchema,
})

export const getV1ProjectsProjectInstancesInstanceDatabasesDatabaseHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string(), database: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: DatabaseSchema,
})

export const putV1ProjectsProjectInstancesInstanceDatabasesDatabaseHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string(), database: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: DatabaseSchema,
  response: OperationSchema,
})

export const deleteV1ProjectsProjectInstancesInstanceDatabasesDatabaseHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string(), database: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: OperationSchema,
})

export const patchV1ProjectsProjectInstancesInstanceDatabasesDatabaseHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string(), database: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: DatabaseSchema,
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceDemoteHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: InstancesDemoteRequestSchema,
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceDemoteMasterHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: InstancesDemoteMasterRequestSchema,
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceExportHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: InstancesExportRequestSchema,
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceFailoverHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: InstancesFailoverRequestSchema,
  response: OperationSchema,
})

export const getV1ProjectsProjectInstancesInstanceGetDiskShrinkConfigHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: SqlInstancesGetDiskShrinkConfigResponseSchema,
})

export const getV1ProjectsProjectInstancesInstanceGetLatestRecoveryTimeHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: SqlInstancesGetLatestRecoveryTimeResponseSchema,
})

export const postV1ProjectsProjectInstancesInstanceImportHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: InstancesImportRequestSchema,
  response: OperationSchema,
})

export const getV1ProjectsProjectInstancesInstanceListServerCasHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: InstancesListServerCasResponseSchema,
})

export const postV1ProjectsProjectInstancesInstancePerformDiskShrinkHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: PerformDiskShrinkContextSchema,
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstancePromoteReplicaHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      failover: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceReencryptHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: InstancesReencryptRequestSchema,
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceRescheduleMaintenanceHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SqlInstancesRescheduleMaintenanceRequestBodySchema,
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceResetReplicaSizeHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SqlInstancesResetReplicaSizeRequestSchema,
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceResetSslConfigHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceRestartHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceRestoreBackupHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: InstancesRestoreBackupRequestSchema,
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceRotateServerCaHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: InstancesRotateServerCaRequestSchema,
  response: OperationSchema,
})

export const getV1ProjectsProjectInstancesInstanceSslCertsHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: SslCertsListResponseSchema,
})

export const postV1ProjectsProjectInstancesInstanceSslCertsHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SslCertsInsertRequestSchema,
  response: SslCertsInsertResponseSchema,
})

export const getV1ProjectsProjectInstancesInstanceSslCertsSha1FingerprintHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string(), sha1Fingerprint: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: SslCertSchema,
})

export const deleteV1ProjectsProjectInstancesInstanceSslCertsSha1FingerprintHandler = defineHandler(
  {
    param: v.object({ project: v.string(), instance: v.string(), sha1Fingerprint: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    response: OperationSchema,
  },
)

export const postV1ProjectsProjectInstancesInstanceStartExternalSyncHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SqlInstancesStartExternalSyncRequestSchema,
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceStartReplicaHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceStopReplicaHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceSwitchoverHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      dbTimeout: v.string(),
    }),
  ),
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceTruncateLogHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: InstancesTruncateLogRequestSchema,
  response: OperationSchema,
})

export const getV1ProjectsProjectInstancesInstanceUsersHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: UsersListResponseSchema,
})

export const putV1ProjectsProjectInstancesInstanceUsersHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      host: v.string(),
      name: v.string(),
    }),
  ),
  json: UserSchema,
  response: OperationSchema,
})

export const postV1ProjectsProjectInstancesInstanceUsersHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: UserSchema,
  response: OperationSchema,
})

export const deleteV1ProjectsProjectInstancesInstanceUsersHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      host: v.string(),
      name: v.string(),
    }),
  ),
  response: OperationSchema,
})

export const getV1ProjectsProjectInstancesInstanceUsersNameHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string(), name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      host: v.string(),
    }),
  ),
  response: UserSchema,
})

export const postV1ProjectsProjectInstancesInstanceVerifyExternalSyncSettingsHandler =
  defineHandler({
    param: v.object({ project: v.string(), instance: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: SqlInstancesVerifyExternalSyncSettingsRequestSchema,
    response: SqlInstancesVerifyExternalSyncSettingsResponseSchema,
  })

export const postV1ProjectsProjectInstancesInstanceGenerateEphemeralCertHandler = defineHandler({
  param: v.object({ project: v.string(), instance: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GenerateEphemeralCertRequestSchema,
  response: GenerateEphemeralCertResponseSchema,
})

export const getV1ProjectsProjectOperationsHandler = defineHandler({
  param: v.object({ project: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      instance: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: OperationsListResponseSchema,
})

export const getV1ProjectsProjectOperationsOperationHandler = defineHandler({
  param: v.object({ project: v.string(), operation: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: OperationSchema,
})

export const postV1ProjectsProjectOperationsOperationCancelHandler = defineHandler({
  param: v.object({ project: v.string(), operation: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const getV1ProjectsProjectTiersHandler = defineHandler({
  param: v.object({ project: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: TiersListResponseSchema,
})
