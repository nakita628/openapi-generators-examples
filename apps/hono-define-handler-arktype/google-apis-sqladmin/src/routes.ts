import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AclEntrySchema = type({
  'expirationTime?': type('string').describe(
    'The time when this access control entry expires in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
  ),
  'kind?': type('string').describe('This is always `sql#aclEntry`.'),
  'name?': type('string').describe('Optional. A label to identify this entry.'),
  'value?': type('string').describe('The allowlisted value for the access control list.'),
}).describe('An entry for an Access Control list.')

export type AclEntry = typeof AclEntrySchema.infer

export const AdvancedMachineFeaturesSchema = type({
  'threadsPerCore?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of threads per physical core.',
  ),
}).describe('Specifies options for controlling advanced machine features.')

export type AdvancedMachineFeatures = typeof AdvancedMachineFeaturesSchema.infer

export const ApiWarningSchema = type({
  'code?': type(
    "'SQL_API_WARNING_CODE_UNSPECIFIED' | 'REGION_UNREACHABLE' | 'MAX_RESULTS_EXCEEDS_LIMIT' | 'COMPROMISED_CREDENTIALS' | 'INTERNAL_STATE_FAILURE'",
  ).describe('Code to uniquely identify the warning type.'),
  'message?': type('string').describe('The warning message.'),
  'region?': type('string').describe('The region name for REGION_UNREACHABLE warning.'),
}).describe('An Admin API warning message.')

export type ApiWarning = typeof ApiWarningSchema.infer

export const BackupRetentionSettingsSchema = type({
  'retainedBackups?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Depending on the value of retention_unit, this is used to determine if a backup needs to be deleted. If retention_unit is 'COUNT', we will retain this many backups.",
  ),
  'retentionUnit?': type("'RETENTION_UNIT_UNSPECIFIED' | 'COUNT'").describe(
    "The unit that 'retained_backups' represents.",
  ),
}).describe(
  'We currently only support backup retention by specifying the number of backups we will retain.',
)

export type BackupRetentionSettings = typeof BackupRetentionSettingsSchema.infer

export const BackupConfigurationSchema = type({
  'backupRetentionSettings?': BackupRetentionSettingsSchema.describe('Backup retention settings.'),
  'binaryLogEnabled?': type('boolean').describe(
    '(MySQL only) Whether binary log is enabled. If backup configuration is disabled, binarylog must be disabled as well.',
  ),
  'enabled?': type('boolean').describe('Whether this configuration is enabled.'),
  'kind?': type('string').describe('This is always `sql#backupConfiguration`.'),
  'location?': type('string').describe('Location of the backup'),
  'pointInTimeRecoveryEnabled?': type('boolean').describe(
    'Whether point in time recovery is enabled.',
  ),
  'replicationLogArchivingEnabled?': type('boolean').describe('Reserved for future use.'),
  'startTime?': type('string').describe(
    'Start time for the daily backup configuration in UTC timezone in the 24 hour format - `HH:MM`.',
  ),
  'transactionLogRetentionDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The number of days of transaction logs we retain for point in time restore, from 1-7.',
  ),
}).describe('Database instance backup configuration.')

export type BackupConfiguration = typeof BackupConfigurationSchema.infer

export const BackupContextSchema = type({
  'backupId?': type('string').describe('The identifier of the backup.'),
  'kind?': type('string').describe('This is always `sql#backupContext`.'),
}).describe('Backup context.')

export type BackupContext = typeof BackupContextSchema.infer

export const BackupReencryptionConfigSchema = type({
  'backupLimit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Backup re-encryption limit',
  ),
  'backupType?': type("'BACKUP_TYPE_UNSPECIFIED' | 'AUTOMATED' | 'ON_DEMAND'").describe(
    'Type of backups users want to re-encrypt.',
  ),
}).describe('Backup Reencryption Config')

export type BackupReencryptionConfig = typeof BackupReencryptionConfigSchema.infer

export const DiskEncryptionConfigurationSchema = type({
  'kind?': type('string').describe('This is always `sql#diskEncryptionConfiguration`.'),
  'kmsKeyName?': type('string').describe('Resource name of KMS key for disk encryption'),
}).describe('Disk encryption configuration for an instance.')

export type DiskEncryptionConfiguration = typeof DiskEncryptionConfigurationSchema.infer

export const DiskEncryptionStatusSchema = type({
  'kind?': type('string').describe('This is always `sql#diskEncryptionStatus`.'),
  'kmsKeyVersionName?': type('string').describe(
    'KMS key version used to encrypt the Cloud SQL instance resource',
  ),
}).describe('Disk encryption status for an instance.')

export type DiskEncryptionStatus = typeof DiskEncryptionStatusSchema.infer

export const OperationErrorSchema = type({
  'code?': type('string').describe('Identifies the specific error that occurred.'),
  'kind?': type('string').describe('This is always `sql#operationError`.'),
  'message?': type('string').describe('Additional information about the error encountered.'),
}).describe('Database instance operation error.')

export type OperationError = typeof OperationErrorSchema.infer

export const BackupRunSchema = type({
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
  'instance?': type('string').describe('Name of the database instance.'),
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
}).describe('A BackupRun resource.')

export type BackupRun = typeof BackupRunSchema.infer

export const BackupRunsListResponseSchema = type({
  'items?': type(BackupRunSchema)
    .array()
    .describe('A list of backup runs in reverse chronological order of the enqueued time.'),
  'kind?': type('string').describe('This is always `sql#backupRunsList`.'),
  'nextPageToken?': type('string').describe(
    'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
  ),
}).describe('Backup run list results.')

export type BackupRunsListResponse = typeof BackupRunsListResponseSchema.infer

export const BinLogCoordinatesSchema = type({
  'binLogFileName?': type('string').describe(
    'Name of the binary log file for a Cloud SQL instance.',
  ),
  'binLogPosition?': type('string').describe('Position (offset) within the binary log file.'),
  'kind?': type('string').describe('This is always `sql#binLogCoordinates`.'),
}).describe('Binary log coordinates.')

export type BinLogCoordinates = typeof BinLogCoordinatesSchema.infer

export const CloneContextSchema = type({
  'allocatedIpRange?': type('string').describe(
    'The name of the allocated ip range for the private ip Cloud SQL instance. For example: "google-managed-services-default". If set, the cloned instance ip will be created in the allocated range. The range name must comply with [RFC 1035](https://tools.ietf.org/html/rfc1035). Specifically, the name must be 1-63 characters long and match the regular expression [a-z]([-a-z0-9]*[a-z0-9])?. Reserved for future use.',
  ),
  'binLogCoordinates?': BinLogCoordinatesSchema.describe(
    'Binary log coordinates, if specified, identify the position up to which the source instance is cloned. If not specified, the source instance is cloned up to the most recent binary log coordinates.',
  ),
  'databaseNames?': type('string[]').describe(
    '(SQL Server only) Clone only the specified databases from the source instance. Clone all databases if empty.',
  ),
  'destinationInstanceName?': type('string').describe(
    'Name of the Cloud SQL instance to be created as a clone.',
  ),
  'kind?': type('string').describe('This is always `sql#cloneContext`.'),
  'pitrTimestampMs?': type('string').describe('Reserved for future use.'),
  'pointInTime?': type('string').describe(
    'Timestamp, if specified, identifies the time to which the source instance is cloned.',
  ),
  'preferredZone?': type('string').describe(
    'Optional. (Point-in-time recovery for PostgreSQL only) Clone to an instance in the specified zone. If no zone is specified, clone to the same zone as the source instance.',
  ),
}).describe('Database instance clone context.')

export type CloneContext = typeof CloneContextSchema.infer

export const IpMappingSchema = type({
  'ipAddress?': type('string').describe('The IP address assigned.'),
  'timeToRetire?': type('string').describe(
    'The due time for this IP to be retired in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`. This field is only available when the IP is scheduled to be retired.',
  ),
  'type?': type(
    "'SQL_IP_ADDRESS_TYPE_UNSPECIFIED' | 'PRIMARY' | 'OUTGOING' | 'PRIVATE' | 'MIGRATED_1ST_GEN'",
  ).describe(
    'The type of this IP address. A `PRIMARY` address is a public address that can accept incoming connections. A `PRIVATE` address is a private address that can accept incoming connections. An `OUTGOING` address is the source address of connections originating from the instance, if supported.',
  ),
}).describe('Database instance IP mapping')

export type IpMapping = typeof IpMappingSchema.infer

export const SslCertSchema = type({
  'cert?': type('string').describe('PEM representation.'),
  'certSerialNumber?': type('string').describe('Serial number, as extracted from the certificate.'),
  'commonName?': type('string').describe('User supplied name. Constrained to [a-zA-Z.-_ ]+.'),
  'createTime?': type('string').describe(
    'The time when the certificate was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`',
  ),
  'expirationTime?': type('string').describe(
    'The time when the certificate expires in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
  ),
  'instance?': type('string').describe('Name of the database instance.'),
  'kind?': type('string').describe('This is always `sql#sslCert`.'),
  'selfLink?': type('string').describe('The URI of this resource.'),
  'sha1Fingerprint?': type('string').describe('Sha1 Fingerprint.'),
}).describe('SslCerts Resource')

export type SslCert = typeof SslCertSchema.infer

export const ConnectSettingsSchema = type({
  'backendType?': type(
    "'SQL_BACKEND_TYPE_UNSPECIFIED' | 'FIRST_GEN' | 'SECOND_GEN' | 'EXTERNAL'",
  ).describe(
    '`SECOND_GEN`: Cloud SQL database instance. `EXTERNAL`: A database server that is not managed by Google. This property is read-only; use the `tier` property in the `settings` object to determine the database type.',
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
      'The database engine type and version. The `databaseVersion` field cannot be changed after instance creation. MySQL instances: `MYSQL_8_0`, `MYSQL_5_7` (default), or `MYSQL_5_6`. PostgreSQL instances: `POSTGRES_9_6`, `POSTGRES_10`, `POSTGRES_11`, `POSTGRES_12` (default), `POSTGRES_13`, or `POSTGRES_14`. SQL Server instances: `SQLSERVER_2017_STANDARD` (default), `SQLSERVER_2017_ENTERPRISE`, `SQLSERVER_2017_EXPRESS`, `SQLSERVER_2017_WEB`, `SQLSERVER_2019_STANDARD`, `SQLSERVER_2019_ENTERPRISE`, `SQLSERVER_2019_EXPRESS`, or `SQLSERVER_2019_WEB`.',
    ),
  'dnsName?': type('string').describe('The dns name of the instance.'),
  'ipAddresses?': type(IpMappingSchema)
    .array()
    .describe('The assigned IP addresses for the instance.'),
  'kind?': type('string').describe('This is always `sql#connectSettings`.'),
  'pscEnabled?': type('boolean').describe('Whether PSC connectivity is enabled for this instance.'),
  'region?': type('string').describe(
    'The cloud region for the instance. For example, `us-central1`, `europe-west1`. The region cannot be changed after instance creation.',
  ),
  'serverCaCert?': SslCertSchema.describe('SSL configuration.'),
}).describe('Connect settings retrieval response.')

export type ConnectSettings = typeof ConnectSettingsSchema.infer

export const DataCacheConfigSchema = type({
  'dataCacheEnabled?': type('boolean').describe('Whether data cache is enabled for the instance.'),
}).describe('Data cache configurations.')

export type DataCacheConfig = typeof DataCacheConfigSchema.infer

export const SqlServerDatabaseDetailsSchema = type({
  'compatibilityLevel?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The version of SQL Server with which the database is to be made compatible'),
  'recoveryModel?': type('string').describe('The recovery model of a SQL Server database'),
}).describe('Represents a Sql Server database on the Cloud SQL instance.')

export type SqlServerDatabaseDetails = typeof SqlServerDatabaseDetailsSchema.infer

export const DatabaseSchema = type({
  'charset?': type('string').describe('The Cloud SQL charset value.'),
  'collation?': type('string').describe('The Cloud SQL collation value.'),
  'etag?': type('string').describe(
    'This field is deprecated and will be removed from a future version of the API.',
  ),
  'instance?': type('string').describe(
    'The name of the Cloud SQL instance. This does not include the project ID.',
  ),
  'kind?': type('string').describe('This is always `sql#database`.'),
  'name?': type('string').describe(
    'The name of the database in the Cloud SQL instance. This does not include the project ID or instance name.',
  ),
  'project?': type('string').describe(
    'The project ID of the project containing the Cloud SQL database. The Google apps domain is prefixed if applicable.',
  ),
  'selfLink?': type('string').describe('The URI of this resource.'),
  'sqlserverDatabaseDetails?': SqlServerDatabaseDetailsSchema,
}).describe('Represents a SQL database on the Cloud SQL instance.')

export type Database = typeof DatabaseSchema.infer

export const DatabaseFlagsSchema = type({
  'name?': type('string').describe(
    'The name of the flag. These flags are passed at instance startup, so include both server options and system variables. Flags are specified with underscores, not hyphens. For more information, see [Configuring Database Flags](https://cloud.google.com/sql/docs/mysql/flags) in the Cloud SQL documentation.',
  ),
  'value?': type('string').describe(
    "The value of the flag. Boolean flags are set to `on` for true and `off` for false. This field must be omitted if the flag doesn't take a value.",
  ),
}).describe('Database flags for Cloud SQL instances.')

export type DatabaseFlags = typeof DatabaseFlagsSchema.infer

export const InstanceReferenceSchema = type({
  'name?': type('string').describe(
    'The name of the Cloud SQL instance being referenced. This does not include the project ID.',
  ),
  'project?': type('string').describe(
    'The project ID of the Cloud SQL instance being referenced. The default is the same project ID as the instance references it.',
  ),
  'region?': type('string').describe('The region of the Cloud SQL instance being referenced.'),
}).describe('Reference to another Cloud SQL instance.')

export type InstanceReference = typeof InstanceReferenceSchema.infer

export const OnPremisesConfigurationSchema = type({
  'caCertificate?': type('string').describe(
    "PEM representation of the trusted CA's x509 certificate.",
  ),
  'clientCertificate?': type('string').describe(
    "PEM representation of the replica's x509 certificate.",
  ),
  'clientKey?': type('string').describe(
    "PEM representation of the replica's private key. The corresponsing public key is encoded in the client's certificate.",
  ),
  'dumpFilePath?': type('string').describe('The dump file to create the Cloud SQL replica.'),
  'hostPort?': type('string').describe(
    'The host and port of the on-premises instance in host:port format',
  ),
  'kind?': type('string').describe('This is always `sql#onPremisesConfiguration`.'),
  'password?': type('string').describe('The password for connecting to on-premises instance.'),
  'sourceInstance?': InstanceReferenceSchema.describe(
    'The reference to Cloud SQL instance if the source is Cloud SQL.',
  ),
  'username?': type('string').describe('The username for connecting to on-premises instance.'),
}).describe('On-premises instance configuration.')

export type OnPremisesConfiguration = typeof OnPremisesConfigurationSchema.infer

export const SqlOutOfDiskReportSchema = type({
  'sqlMinRecommendedIncreaseSizeGb?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The minimum recommended increase size in GigaBytes This field is consumed by the frontend * Writers: * the proactive database wellness job for OOD. * Readers:',
  ),
  'sqlOutOfDiskState?': type(
    "'SQL_OUT_OF_DISK_STATE_UNSPECIFIED' | 'NORMAL' | 'SOFT_SHUTDOWN'",
  ).describe(
    'This field represents the state generated by the proactive database wellness job for OutOfDisk issues. * Writers: * the proactive database wellness job for OOD. * Readers: * the proactive database wellness job',
  ),
}).describe('This message wraps up the information written by out-of-disk detection job.')

export type SqlOutOfDiskReport = typeof SqlOutOfDiskReportSchema.infer

export const MySqlReplicaConfigurationSchema = type({
  'caCertificate?': type('string').describe(
    "PEM representation of the trusted CA's x509 certificate.",
  ),
  'clientCertificate?': type('string').describe(
    "PEM representation of the replica's x509 certificate.",
  ),
  'clientKey?': type('string').describe(
    "PEM representation of the replica's private key. The corresponsing public key is encoded in the client's certificate.",
  ),
  'connectRetryInterval?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe("Seconds to wait between connect retries. MySQL's default is 60 seconds."),
  'dumpFilePath?': type('string').describe(
    'Path to a SQL dump file in Google Cloud Storage from which the replica instance is to be created. The URI is in the form gs://bucketName/fileName. Compressed gzip files (.gz) are also supported. Dumps have the binlog co-ordinates from which replication begins. This can be accomplished by setting --master-data to 1 when using mysqldump.',
  ),
  'kind?': type('string').describe('This is always `sql#mysqlReplicaConfiguration`.'),
  'masterHeartbeatPeriod?': type('string').describe(
    'Interval in milliseconds between replication heartbeats.',
  ),
  'password?': type('string').describe('The password for the replication connection.'),
  'sslCipher?': type('string').describe('A list of permissible ciphers to use for SSL encryption.'),
  'username?': type('string').describe('The username for the replication connection.'),
  'verifyServerCertificate?': type('boolean').describe(
    "Whether or not to check the primary instance's Common Name value in the certificate that it sends during the SSL handshake.",
  ),
}).describe('Read-replica configuration specific to MySQL databases.')

export type MySqlReplicaConfiguration = typeof MySqlReplicaConfigurationSchema.infer

export const ReplicaConfigurationSchema = type({
  'cascadableReplica?': type('boolean').describe(
    'Optional. Specifies if a SQL Server replica is a cascadable replica. A cascadable replica is a SQL Server cross region replica that supports replica(s) under it.',
  ),
  'failoverTarget?': type('boolean').describe(
    'Specifies if the replica is the failover target. If the field is set to `true`, the replica will be designated as a failover replica. In case the primary instance fails, the replica instance will be promoted as the new primary instance. Only one replica can be specified as failover target, and the replica has to be in different zone with the primary instance.',
  ),
  'kind?': type('string').describe('This is always `sql#replicaConfiguration`.'),
  'mysqlReplicaConfiguration?': MySqlReplicaConfigurationSchema.describe(
    'MySQL specific configuration when replicating from a MySQL on-premises primary instance. Replication configuration information such as the username, password, certificates, and keys are not stored in the instance metadata. The configuration information is used only to set up the replication connection and is stored by MySQL in a file named `master.info` in the data directory.',
  ),
}).describe('Read-replica configuration for connecting to the primary instance.')

export type ReplicaConfiguration = typeof ReplicaConfigurationSchema.infer

export const SqlScheduledMaintenanceSchema = type({
  'canDefer?': 'boolean',
  'canReschedule?': type('boolean').describe('If the scheduled maintenance can be rescheduled.'),
  'scheduleDeadlineTime?': type('string').describe(
    'Maintenance cannot be rescheduled to start beyond this deadline.',
  ),
  'startTime?': type('string').describe(
    'The start time of any upcoming scheduled maintenance for this instance.',
  ),
}).describe('Any scheduled maintenance for this instance.')

export type SqlScheduledMaintenance = typeof SqlScheduledMaintenanceSchema.infer

export const SqlActiveDirectoryConfigSchema = type({
  'domain?': type('string').describe('The name of the domain (e.g., mydomain.com).'),
  'kind?': type('string').describe('This is always sql#activeDirectoryConfig.'),
}).describe('Active Directory configuration, relevant only for Cloud SQL for SQL Server.')

export type SqlActiveDirectoryConfig = typeof SqlActiveDirectoryConfigSchema.infer

export const DenyMaintenancePeriodSchema = type({
  'endDate?': type('string').describe(
    '"deny maintenance period" end date. If the year of the end date is empty, the year of the start date also must be empty. In this case, it means the no maintenance interval recurs every year. The date is in format yyyy-mm-dd i.e., 2020-11-01, or mm-dd, i.e., 11-01',
  ),
  'startDate?': type('string').describe(
    '"deny maintenance period" start date. If the year of the start date is empty, the year of the end date also must be empty. In this case, it means the deny maintenance period recurs every year. The date is in format yyyy-mm-dd i.e., 2020-11-01, or mm-dd, i.e., 11-01',
  ),
  'time?': type('string').describe(
    'Time in UTC when the "deny maintenance period" starts on start_date and ends on end_date. The time is in format: HH:mm:SS, i.e., 00:00:00',
  ),
}).describe(
  'Deny maintenance Periods. This specifies a date range during when all CSA rollout will be denied.',
)

export type DenyMaintenancePeriod = typeof DenyMaintenancePeriodSchema.infer

export const InsightsConfigSchema = type({
  'queryInsightsEnabled?': type('boolean').describe('Whether Query Insights feature is enabled.'),
  'queryPlansPerMinute?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Number of query execution plans captured by Insights per minute for all queries combined. Default is 5.',
  ),
  'queryStringLength?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Maximum query length stored in bytes. Default value: 1024 bytes. Range: 256-4500 bytes. Query length more than this field value will be truncated to this value. When unset, query length will be the default value. Changing query length will restart the database.',
  ),
  'recordApplicationTags?': type('boolean').describe(
    'Whether Query Insights will record application tags from query when enabled.',
  ),
  'recordClientAddress?': type('boolean').describe(
    'Whether Query Insights will record client address when enabled.',
  ),
}).describe(
  'Insights configuration. This specifies when Cloud SQL Insights feature is enabled and optional configuration.',
)

export type InsightsConfig = typeof InsightsConfigSchema.infer

export const PscConfigSchema = type({
  'allowedConsumerProjects?': type('string[]').describe(
    'Optional. The list of consumer projects that are allow-listed for PSC connections to this instance. This instance can be connected to with PSC from any network in these projects. Each consumer project in this list may be represented by a project number (numeric) or by a project id (alphanumeric).',
  ),
  'pscEnabled?': type('boolean').describe('Whether PSC connectivity is enabled for this instance.'),
}).describe('PSC settings for a Cloud SQL instance.')

export type PscConfig = typeof PscConfigSchema.infer

export const IpConfigurationSchema = type({
  'allocatedIpRange?': type('string').describe(
    'The name of the allocated ip range for the private ip Cloud SQL instance. For example: "google-managed-services-default". If set, the instance ip will be created in the allocated range. The range name must comply with [RFC 1035](https://tools.ietf.org/html/rfc1035). Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?.`',
  ),
  'authorizedNetworks?': type(AclEntrySchema)
    .array()
    .describe(
      "The list of external networks that are allowed to connect to the instance using the IP. In 'CIDR' notation, also known as 'slash' notation (for example: `157.197.200.0/24`).",
    ),
  'enablePrivatePathForGoogleCloudServices?': type('boolean').describe(
    'Controls connectivity to private IP instances from Google services, such as BigQuery.',
  ),
  'ipv4Enabled?': type('boolean').describe(
    'Whether the instance is assigned a public IP address or not.',
  ),
  'privateNetwork?': type('string').describe(
    'The resource link for the VPC network from which the Cloud SQL instance is accessible for private IP. For example, `/projects/myProject/global/networks/default`. This setting can be updated, but it cannot be removed after it is set.',
  ),
  'pscConfig?': PscConfigSchema.describe('PSC settings for this instance.'),
  'requireSsl?': type('boolean').describe(
    "Use `ssl_mode` instead for MySQL and PostgreSQL. SQL Server uses this flag. Whether SSL/TLS connections over IP are enforced. If set to false, then allow both non-SSL/non-TLS and SSL/TLS connections. For SSL/TLS connections, the client certificate won't be verified. If set to true, then only allow connections encrypted with SSL/TLS and with valid client certificates. If you want to enforce SSL/TLS without enforcing the requirement for valid client certificates, then use the `ssl_mode` flag instead of the `require_ssl` flag.",
  ),
  'sslMode?': type(
    "'SSL_MODE_UNSPECIFIED' | 'ALLOW_UNENCRYPTED_AND_ENCRYPTED' | 'ENCRYPTED_ONLY' | 'TRUSTED_CLIENT_CERTIFICATE_REQUIRED'",
  ).describe(
    'Specify how SSL/TLS is enforced in database connections. MySQL and PostgreSQL use the `ssl_mode` flag. If you must use the `require_ssl` flag for backward compatibility, then only the following value pairs are valid: * `ssl_mode=ALLOW_UNENCRYPTED_AND_ENCRYPTED` and `require_ssl=false` * `ssl_mode=ENCRYPTED_ONLY` and `require_ssl=false` * `ssl_mode=TRUSTED_CLIENT_CERTIFICATE_REQUIRED` and `require_ssl=true` The value of `ssl_mode` gets priority over the value of `require_ssl`. For example, for the pair `ssl_mode=ENCRYPTED_ONLY` and `require_ssl=false`, the `ssl_mode=ENCRYPTED_ONLY` means only accept SSL connections, while the `require_ssl=false` means accept both non-SSL and SSL connections. MySQL and PostgreSQL databases respect `ssl_mode` in this case and accept only SSL connections. SQL Server uses the `require_ssl` flag. You can set the value for this flag to `true` or `false`.',
  ),
}).describe('IP Management configuration.')

export type IpConfiguration = typeof IpConfigurationSchema.infer

export const LocationPreferenceSchema = type({
  'followGaeApplication?': type('string').describe(
    'The App Engine application to follow, it must be in the same region as the Cloud SQL instance. WARNING: Changing this might restart the instance.',
  ),
  'kind?': type('string').describe('This is always `sql#locationPreference`.'),
  'secondaryZone?': type('string').describe(
    "The preferred Compute Engine zone for the secondary/failover (for example: us-central1-a, us-central1-b, etc.). To disable this field, set it to 'no_secondary_zone'.",
  ),
  'zone?': type('string').describe(
    'The preferred Compute Engine zone (for example: us-central1-a, us-central1-b, etc.). WARNING: Changing this might restart the instance.',
  ),
}).describe(
  'Preferred location. This specifies where a Cloud SQL instance is located. Note that if the preferred location is not available, the instance will be located as close as possible within the region. Only one location may be specified.',
)

export type LocationPreference = typeof LocationPreferenceSchema.infer

export const MaintenanceWindowSchema = type({
  'day?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'day of week (1-7), starting on Monday.',
  ),
  'hour?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'hour of day - 0 to 23.',
  ),
  'kind?': type('string').describe('This is always `sql#maintenanceWindow`.'),
  'updateTrack?': type("'SQL_UPDATE_TRACK_UNSPECIFIED' | 'canary' | 'stable' | 'week5'").describe(
    'Maintenance timing setting: `canary` (Earlier) or `stable` (Later). [Learn more](https://cloud.google.com/sql/docs/mysql/instance-settings#maintenance-timing-2ndgen).',
  ),
}).describe(
  'Maintenance window. This specifies when a Cloud SQL instance is restarted for system maintenance purposes.',
)

export type MaintenanceWindow = typeof MaintenanceWindowSchema.infer

export const PasswordValidationPolicySchema = type({
  'complexity?': type("'COMPLEXITY_UNSPECIFIED' | 'COMPLEXITY_DEFAULT'").describe(
    'The complexity of the password.',
  ),
  'disallowCompromisedCredentials?': type('boolean').describe(
    'This field is deprecated and will be removed in a future version of the API.',
  ),
  'disallowUsernameSubstring?': type('boolean').describe(
    'Disallow username as a part of the password.',
  ),
  'enablePasswordPolicy?': type('boolean').describe(
    'Whether the password policy is enabled or not.',
  ),
  'minLength?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Minimum number of characters allowed.',
  ),
  'passwordChangeInterval?': type('string').describe(
    'Minimum interval after which the password can be changed. This flag is only supported for PostgreSQL.',
  ),
  'reuseInterval?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of previous passwords that cannot be reused.',
  ),
}).describe('Database instance local user password validation policy')

export type PasswordValidationPolicy = typeof PasswordValidationPolicySchema.infer

export const SqlServerAuditConfigSchema = type({
  'bucket?': type('string').describe('The name of the destination bucket (e.g., gs://mybucket).'),
  'kind?': type('string').describe('This is always sql#sqlServerAuditConfig'),
  'retentionInterval?': type('string').describe('How long to keep generated audit files.'),
  'uploadInterval?': type('string').describe('How often to upload generated audit files.'),
}).describe('SQL Server specific audit configuration.')

export type SqlServerAuditConfig = typeof SqlServerAuditConfigSchema.infer

export const SettingsSchema = type({
  'activationPolicy?': type(
    "'SQL_ACTIVATION_POLICY_UNSPECIFIED' | 'ALWAYS' | 'NEVER' | 'ON_DEMAND'",
  ).describe(
    'The activation policy specifies when the instance is activated; it is applicable only when the instance state is RUNNABLE. Valid values: * `ALWAYS`: The instance is on, and remains so even in the absence of connection requests. * `NEVER`: The instance is off; it is not activated, even if a connection request arrives.',
  ),
  'activeDirectoryConfig?': SqlActiveDirectoryConfigSchema.describe(
    'Active Directory configuration, relevant only for Cloud SQL for SQL Server.',
  ),
  'advancedMachineFeatures?': AdvancedMachineFeaturesSchema.describe(
    'Specifies advance machine configuration for the instance relevant only for SQL Server.',
  ),
  'authorizedGaeApplications?': type('string[]').describe(
    'The App Engine app IDs that can access this instance. (Deprecated) Applied to First Generation instances only.',
  ),
  'availabilityType?': type("'SQL_AVAILABILITY_TYPE_UNSPECIFIED' | 'ZONAL' | 'REGIONAL'").describe(
    'Availability type. Potential values: * `ZONAL`: The instance serves data from only one zone. Outages in that zone affect data accessibility. * `REGIONAL`: The instance can serve data from more than one zone in a region (it is highly available)./ For more information, see [Overview of the High Availability Configuration](https://cloud.google.com/sql/docs/mysql/high-availability).',
  ),
  'backupConfiguration?': BackupConfigurationSchema.describe(
    'The daily backup configuration for the instance.',
  ),
  'collation?': type('string').describe('The name of server Instance collation.'),
  'connectorEnforcement?': type(
    "'CONNECTOR_ENFORCEMENT_UNSPECIFIED' | 'NOT_REQUIRED' | 'REQUIRED'",
  ).describe(
    'Specifies if connections must use Cloud SQL connectors. Option values include the following: `NOT_REQUIRED` (Cloud SQL instances can be connected without Cloud SQL Connectors) and `REQUIRED` (Only allow connections that use Cloud SQL Connectors). Note that using REQUIRED disables all existing authorized networks. If this field is not specified when creating a new instance, NOT_REQUIRED is used. If this field is not specified when patching or updating an existing instance, it is left unchanged in the instance.',
  ),
  'crashSafeReplicationEnabled?': type('boolean').describe(
    'Configuration specific to read replica instances. Indicates whether database flags for crash-safe replication are enabled. This property was only applicable to First Generation instances.',
  ),
  'dataCacheConfig?': DataCacheConfigSchema.describe('Configuration for data cache.'),
  'dataDiskSizeGb?': type('string').describe(
    'The size of data disk, in GB. The data disk size minimum is 10GB.',
  ),
  'dataDiskType?': type(
    "'SQL_DATA_DISK_TYPE_UNSPECIFIED' | 'PD_SSD' | 'PD_HDD' | 'OBSOLETE_LOCAL_SSD'",
  ).describe(
    'The type of data disk: `PD_SSD` (default) or `PD_HDD`. Not used for First Generation instances.',
  ),
  'databaseFlags?': type(DatabaseFlagsSchema)
    .array()
    .describe('The database flags passed to the instance at startup.'),
  'databaseReplicationEnabled?': type('boolean').describe(
    'Configuration specific to read replica instances. Indicates whether replication is enabled or not. WARNING: Changing this restarts the instance.',
  ),
  'deletionProtectionEnabled?': type('boolean').describe(
    'Configuration to protect against accidental instance deletion.',
  ),
  'denyMaintenancePeriods?': type(DenyMaintenancePeriodSchema)
    .array()
    .describe('Deny maintenance periods'),
  'edition?': type("'EDITION_UNSPECIFIED' | 'ENTERPRISE' | 'ENTERPRISE_PLUS'").describe(
    'Optional. The edition of the instance.',
  ),
  'insightsConfig?': InsightsConfigSchema.describe(
    'Insights configuration, for now relevant only for Postgres.',
  ),
  'ipConfiguration?': IpConfigurationSchema.describe(
    'The settings for IP Management. This allows to enable or disable the instance IP and manage which external networks can connect to the instance. The IPv4 address cannot be disabled for Second Generation instances.',
  ),
  'kind?': type('string').describe('This is always `sql#settings`.'),
  'locationPreference?': LocationPreferenceSchema.describe(
    'The location preference settings. This allows the instance to be located as near as possible to either an App Engine app or Compute Engine zone for better performance. App Engine co-location was only applicable to First Generation instances.',
  ),
  'maintenanceWindow?': MaintenanceWindowSchema.describe(
    'The maintenance window for this instance. This specifies when the instance can be restarted for maintenance purposes.',
  ),
  'passwordValidationPolicy?': PasswordValidationPolicySchema.describe(
    'The local user password validation policy of the instance.',
  ),
  'pricingPlan?': type("'SQL_PRICING_PLAN_UNSPECIFIED' | 'PACKAGE' | 'PER_USE'").describe(
    'The pricing plan for this instance. This can be either `PER_USE` or `PACKAGE`. Only `PER_USE` is supported for Second Generation instances.',
  ),
  'replicationType?': type(
    "'SQL_REPLICATION_TYPE_UNSPECIFIED' | 'SYNCHRONOUS' | 'ASYNCHRONOUS'",
  ).describe(
    'The type of replication this instance uses. This can be either `ASYNCHRONOUS` or `SYNCHRONOUS`. (Deprecated) This property was only applicable to First Generation instances.',
  ),
  'settingsVersion?': type('string').describe(
    'The version of instance settings. This is a required field for update method to make sure concurrent updates are handled properly. During update, use the most recent settingsVersion value for this instance and do not try to update this value.',
  ),
  'sqlServerAuditConfig?': SqlServerAuditConfigSchema.describe(
    'SQL Server specific audit configuration.',
  ),
  'storageAutoResize?': type('boolean').describe(
    'Configuration to increase storage size automatically. The default value is true.',
  ),
  'storageAutoResizeLimit?': type('string').describe(
    'The maximum size to which storage capacity can be automatically increased. The default value is 0, which specifies that there is no limit.',
  ),
  'tier?': type('string').describe(
    'The tier (or machine type) for this instance, for example `db-custom-1-3840`. WARNING: Changing this restarts the instance.',
  ),
  'timeZone?': type('string').describe(
    'Server timezone, relevant only for Cloud SQL for SQL Server.',
  ),
  'userLabels?': type({ '[string]': 'string' }).describe(
    'User-provided labels, represented as a dictionary where each label is a single key value pair.',
  ),
}).describe('Database instance settings.')

export type Settings = typeof SettingsSchema.infer

export const DatabaseInstanceSchema = type({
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
  'maintenanceVersion?': type('string').describe('The current software version on the instance.'),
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
  'project?': type('string').describe(
    'The project ID of the project containing the Cloud SQL instance. The Google apps domain is prefixed if applicable.',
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
}).describe('A Cloud SQL instance resource.')

export type DatabaseInstance = typeof DatabaseInstanceSchema.infer

export const DatabasesListResponseSchema = type({
  'items?': type(DatabaseSchema).array().describe('List of database resources in the instance.'),
  'kind?': type('string').describe('This is always `sql#databasesList`.'),
}).describe('Database list response.')

export type DatabasesListResponse = typeof DatabasesListResponseSchema.infer

export const DemoteContextSchema = type({
  'kind?': type('string').describe('This is always `sql#demoteContext`.'),
  'sourceRepresentativeInstanceName?': type('string').describe(
    'Required. The name of the instance which acts as the on-premises primary instance in the replication setup.',
  ),
}).describe(
  'This context is used to demote an existing standalone instance to be a Cloud SQL read replica for an external database server.',
)

export type DemoteContext = typeof DemoteContextSchema.infer

export const DemoteMasterMySqlReplicaConfigurationSchema = type({
  'caCertificate?': type('string').describe(
    "PEM representation of the trusted CA's x509 certificate.",
  ),
  'clientCertificate?': type('string').describe(
    "PEM representation of the replica's x509 certificate.",
  ),
  'clientKey?': type('string').describe(
    "PEM representation of the replica's private key. The corresponsing public key is encoded in the client's certificate. The format of the replica's private key can be either PKCS #1 or PKCS #8.",
  ),
  'kind?': type('string').describe('This is always `sql#demoteMasterMysqlReplicaConfiguration`.'),
  'password?': type('string').describe('The password for the replication connection.'),
  'username?': type('string').describe('The username for the replication connection.'),
}).describe('Read-replica configuration specific to MySQL databases.')

export type DemoteMasterMySqlReplicaConfiguration =
  typeof DemoteMasterMySqlReplicaConfigurationSchema.infer

export const DemoteMasterConfigurationSchema = type({
  'kind?': type('string').describe('This is always `sql#demoteMasterConfiguration`.'),
  'mysqlReplicaConfiguration?': DemoteMasterMySqlReplicaConfigurationSchema.describe(
    'MySQL specific configuration when replicating from a MySQL on-premises primary instance. Replication configuration information such as the username, password, certificates, and keys are not stored in the instance metadata. The configuration information is used only to set up the replication connection and is stored by MySQL in a file named `master.info` in the data directory.',
  ),
}).describe('Read-replica configuration for connecting to the on-premises primary instance.')

export type DemoteMasterConfiguration = typeof DemoteMasterConfigurationSchema.infer

export const DemoteMasterContextSchema = type({
  'kind?': type('string').describe('This is always `sql#demoteMasterContext`.'),
  'masterInstanceName?': type('string').describe(
    'The name of the instance which will act as on-premises primary instance in the replication setup.',
  ),
  'replicaConfiguration?': DemoteMasterConfigurationSchema.describe(
    'Configuration specific to read-replicas replicating from the on-premises primary instance.',
  ),
  'skipReplicationSetup?': type('boolean').describe(
    'Flag to skip replication setup on the instance.',
  ),
  'verifyGtidConsistency?': type('boolean').describe(
    'Verify the GTID consistency for demote operation. Default value: `True`. Setting this flag to `false` enables you to bypass the GTID consistency check between on-premises primary instance and Cloud SQL instance during the demotion operation but also exposes you to the risk of future replication failures. Change the value only if you know the reason for the GTID divergence and are confident that doing so will not cause any replication issues.',
  ),
}).describe('Database instance demote primary instance context.')

export type DemoteMasterContext = typeof DemoteMasterContextSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const ExportContextSchema = type({
  'bakExportOptions?': type({
    'bakType?': type("'BAK_TYPE_UNSPECIFIED' | 'FULL' | 'DIFF' | 'TLOG'").describe(
      'Type of this bak file will be export, FULL or DIFF, SQL Server only',
    ),
    'copyOnly?': type('boolean').describe(
      'Deprecated: copy_only is deprecated. Use differential_base instead',
    ),
    'differentialBase?': type('boolean').describe(
      'Whether or not the backup can be used as a differential base copy_only backup can not be served as differential base',
    ),
    'stripeCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Option for specifying how many stripes to use for the export. If blank, and the value of the striped field is true, the number of stripes is automatically chosen.',
    ),
    'striped?': type('boolean').describe('Whether or not the export should be striped.'),
  }).describe('Options for exporting BAK files (SQL Server-only)'),
  'csvExportOptions?': type({
    'escapeCharacter?': type('string').describe(
      'Specifies the character that should appear before a data character that needs to be escaped.',
    ),
    'fieldsTerminatedBy?': type('string').describe(
      'Specifies the character that separates columns within each row (line) of the file.',
    ),
    'linesTerminatedBy?': type('string').describe(
      'This is used to separate lines. If a line does not contain all fields, the rest of the columns are set to their default values.',
    ),
    'quoteCharacter?': type('string').describe(
      'Specifies the quoting character to be used when a data value is quoted.',
    ),
    'selectQuery?': type('string').describe('The select query used to extract the data.'),
  }).describe('Options for exporting data as CSV. `MySQL` and `PostgreSQL` instances only.'),
  'databases?': type('string[]').describe(
    'Databases to be exported. `MySQL instances:` If `fileType` is `SQL` and no database is specified, all databases are exported, except for the `mysql` system database. If `fileType` is `CSV`, you can specify one database, either by using this property or by using the `csvExportOptions.selectQuery` property, which takes precedence over this property. `PostgreSQL instances:` You must specify one database to be exported. If `fileType` is `CSV`, this database must match the one specified in the `csvExportOptions.selectQuery` property. `SQL Server instances:` You must specify one database to be exported, and the `fileType` must be `BAK`.',
  ),
  'fileType?': type("'SQL_FILE_TYPE_UNSPECIFIED' | 'SQL' | 'CSV' | 'BAK'").describe(
    'The file type for the specified uri.',
  ),
  'kind?': type('string').describe('This is always `sql#exportContext`.'),
  'offload?': type('boolean').describe('Option for export offload.'),
  'sqlExportOptions?': type({
    'mysqlExportOptions?': type({
      'masterData?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Option to include SQL statement required to set up replication. If set to `1`, the dump file includes a CHANGE MASTER TO statement with the binary log coordinates, and --set-gtid-purged is set to ON. If set to `2`, the CHANGE MASTER TO statement is written as a SQL comment and has no effect. If set to any value other than `1`, --set-gtid-purged is set to OFF.',
      ),
    }).describe('Options for exporting from MySQL.'),
    'parallel?': type('boolean').describe(
      'Optional. Whether or not the export should be parallel.',
    ),
    'schemaOnly?': type('boolean').describe('Export only schemas.'),
    'tables?': type('string[]').describe(
      'Tables to export, or that were exported, from the specified database. If you specify tables, specify one and only one database. For PostgreSQL instances, you can specify only one table.',
    ),
    'threads?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Optional. The number of threads to use for parallel export.',
    ),
  }).describe('Options for exporting data as SQL statements.'),
  'uri?': type('string').describe(
    'The path to the file in Google Cloud Storage where the export will be stored. The URI is in the form `gs://bucketName/fileName`. If the file already exists, the request succeeds, but the operation fails. If `fileType` is `SQL` and the filename ends with .gz, the contents are compressed.',
  ),
}).describe('Database instance export context.')

export type ExportContext = typeof ExportContextSchema.infer

export const FailoverContextSchema = type({
  'kind?': type('string').describe('This is always `sql#failoverContext`.'),
  'settingsVersion?': type('string').describe(
    "The current settings version of this instance. Request will be rejected if this version doesn't match the current settings version.",
  ),
}).describe('Database instance failover context.')

export type FailoverContext = typeof FailoverContextSchema.infer

export const FlagSchema = type({
  'allowedIntValues?': type('string[]').describe(
    'Use this field if only certain integers are accepted. Can be combined with min_value and max_value to add additional values.',
  ),
  'allowedStringValues?': type('string[]').describe(
    'For `STRING` flags, a list of strings that the value can be set to.',
  ),
  'appliesTo?': type(
    type.enumerated(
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
    ),
  )
    .array()
    .describe(
      'The database version this flag applies to. Can be MySQL instances: `MYSQL_8_0`, `MYSQL_8_0_18`, `MYSQL_8_0_26`, `MYSQL_5_7`, or `MYSQL_5_6`. PostgreSQL instances: `POSTGRES_9_6`, `POSTGRES_10`, `POSTGRES_11` or `POSTGRES_12`. SQL Server instances: `SQLSERVER_2017_STANDARD`, `SQLSERVER_2017_ENTERPRISE`, `SQLSERVER_2017_EXPRESS`, `SQLSERVER_2017_WEB`, `SQLSERVER_2019_STANDARD`, `SQLSERVER_2019_ENTERPRISE`, `SQLSERVER_2019_EXPRESS`, or `SQLSERVER_2019_WEB`. See [the complete list](/sql/docs/mysql/admin-api/rest/v1/SqlDatabaseVersion).',
    ),
  'inBeta?': type('boolean').describe('Whether or not the flag is considered in beta.'),
  'kind?': type('string').describe('This is always `sql#flag`.'),
  'maxValue?': type('string').describe('For `INTEGER` flags, the maximum allowed value.'),
  'minValue?': type('string').describe('For `INTEGER` flags, the minimum allowed value.'),
  'name?': type('string').describe(
    'This is the name of the flag. Flag names always use underscores, not hyphens, for example: `max_allowed_packet`',
  ),
  'requiresRestart?': type('boolean').describe(
    'Indicates whether changing this flag will trigger a database restart. Only applicable to Second Generation instances.',
  ),
  'type?': type(
    "'SQL_FLAG_TYPE_UNSPECIFIED' | 'BOOLEAN' | 'STRING' | 'INTEGER' | 'NONE' | 'MYSQL_TIMEZONE_OFFSET' | 'FLOAT' | 'REPEATED_STRING'",
  ).describe(
    'The type of the flag. Flags are typed to being `BOOLEAN`, `STRING`, `INTEGER` or `NONE`. `NONE` is used for flags that do not take a value, such as `skip_grant_tables`.',
  ),
}).describe('A flag resource.')

export type Flag = typeof FlagSchema.infer

export const FlagsListResponseSchema = type({
  'items?': type(FlagSchema).array().describe('List of flags.'),
  'kind?': type('string').describe('This is always `sql#flagsList`.'),
}).describe('Flags list response.')

export type FlagsListResponse = typeof FlagsListResponseSchema.infer

export const GenerateEphemeralCertRequestSchema = type({
  'access_token?': type('string').describe(
    'Optional. Access token to include in the signed certificate.',
  ),
  'public_key?': type('string').describe(
    'PEM encoded public key to include in the signed certificate.',
  ),
  'readTime?': type('string').describe(
    'Optional. Optional snapshot read timestamp to trade freshness for performance.',
  ),
  'validDuration?': type('string').describe(
    'Optional. If set, it will contain the cert valid duration.',
  ),
}).describe('Ephemeral certificate creation request.')

export type GenerateEphemeralCertRequest = typeof GenerateEphemeralCertRequestSchema.infer

export const GenerateEphemeralCertResponseSchema = type({
  'ephemeralCert?': SslCertSchema.describe('Generated cert'),
}).describe('Ephemeral certificate creation request.')

export type GenerateEphemeralCertResponse = typeof GenerateEphemeralCertResponseSchema.infer

export const ImportContextSchema = type({
  'bakImportOptions?': type({
    'bakType?': type("'BAK_TYPE_UNSPECIFIED' | 'FULL' | 'DIFF' | 'TLOG'").describe(
      'Type of the bak content, FULL or DIFF',
    ),
    'encryptionOptions?': type({
      'certPath?': type('string').describe(
        'Path to the Certificate (.cer) in Cloud Storage, in the form `gs://bucketName/fileName`. The instance must have write permissions to the bucket and read access to the file.',
      ),
      'pvkPassword?': type('string').describe('Password that encrypts the private key'),
      'pvkPath?': type('string').describe(
        'Path to the Certificate Private Key (.pvk) in Cloud Storage, in the form `gs://bucketName/fileName`. The instance must have write permissions to the bucket and read access to the file.',
      ),
    }),
    'noRecovery?': type('boolean').describe(
      'Whether or not the backup importing will restore database with NORECOVERY option Applies only to Cloud SQL for SQL Server.',
    ),
    'recoveryOnly?': type('boolean').describe(
      'Whether or not the backup importing request will just bring database online without downloading Bak content only one of "no_recovery" and "recovery_only" can be true otherwise error will return. Applies only to Cloud SQL for SQL Server.',
    ),
    'stopAt?': type('string').describe(
      'Optional. The timestamp when the import should stop. This timestamp is in the [RFC 3339](https://tools.ietf.org/html/rfc3339) format (for example, `2023-10-01T16:19:00.094`). This field is equivalent to the STOPAT keyword and applies to Cloud SQL for SQL Server only.',
    ),
    'stopAtMark?': type('string').describe(
      'Optional. The marked transaction where the import should stop. This field is equivalent to the STOPATMARK keyword and applies to Cloud SQL for SQL Server only.',
    ),
    'striped?': type('boolean').describe(
      'Whether or not the backup set being restored is striped. Applies only to Cloud SQL for SQL Server.',
    ),
  }).describe('Import parameters specific to SQL Server .BAK files'),
  'csvImportOptions?': type({
    'columns?': type('string[]').describe(
      'The columns to which CSV data is imported. If not specified, all columns of the database table are loaded with CSV data.',
    ),
    'escapeCharacter?': type('string').describe(
      'Specifies the character that should appear before a data character that needs to be escaped.',
    ),
    'fieldsTerminatedBy?': type('string').describe(
      'Specifies the character that separates columns within each row (line) of the file.',
    ),
    'linesTerminatedBy?': type('string').describe(
      'This is used to separate lines. If a line does not contain all fields, the rest of the columns are set to their default values.',
    ),
    'quoteCharacter?': type('string').describe(
      'Specifies the quoting character to be used when a data value is quoted.',
    ),
    'table?': type('string').describe('The table to which CSV data is imported.'),
  }).describe('Options for importing data as CSV.'),
  'database?': type('string').describe(
    'The target database for the import. If `fileType` is `SQL`, this field is required only if the import file does not specify a database, and is overridden by any database specification in the import file. If `fileType` is `CSV`, one database must be specified.',
  ),
  'fileType?': type("'SQL_FILE_TYPE_UNSPECIFIED' | 'SQL' | 'CSV' | 'BAK'").describe(
    'The file type for the specified uri.\\`SQL`: The file contains SQL statements. \\`CSV`: The file contains CSV data.',
  ),
  'importUser?': type('string').describe(
    'The PostgreSQL user for this import operation. PostgreSQL instances only.',
  ),
  'kind?': type('string').describe('This is always `sql#importContext`.'),
  'uri?': type('string').describe(
    'Path to the import file in Cloud Storage, in the form `gs://bucketName/fileName`. Compressed gzip files (.gz) are supported when `fileType` is `SQL`. The instance must have write permissions to the bucket and read access to the file.',
  ),
}).describe('Database instance import context.')

export type ImportContext = typeof ImportContextSchema.infer

export const InstancesCloneRequestSchema = type({
  'cloneContext?': CloneContextSchema.describe('Contains details about the clone operation.'),
}).describe('Database instance clone request.')

export type InstancesCloneRequest = typeof InstancesCloneRequestSchema.infer

export const InstancesDemoteMasterRequestSchema = type({
  'demoteMasterContext?': DemoteMasterContextSchema.describe(
    'Contains details about the demoteMaster operation.',
  ),
}).describe('Database demote primary instance request.')

export type InstancesDemoteMasterRequest = typeof InstancesDemoteMasterRequestSchema.infer

export const InstancesDemoteRequestSchema = type({
  'demoteContext?': DemoteContextSchema.describe(
    'Required. Contains details about the demote operation.',
  ),
}).describe(
  'This request is used to demote an existing standalone instance to be a Cloud SQL read replica for an external database server.',
)

export type InstancesDemoteRequest = typeof InstancesDemoteRequestSchema.infer

export const InstancesExportRequestSchema = type({
  'exportContext?': ExportContextSchema.describe('Contains details about the export operation.'),
}).describe('Database instance export request.')

export type InstancesExportRequest = typeof InstancesExportRequestSchema.infer

export const InstancesFailoverRequestSchema = type({
  'failoverContext?': FailoverContextSchema.describe('Failover Context.'),
}).describe('Instance failover request.')

export type InstancesFailoverRequest = typeof InstancesFailoverRequestSchema.infer

export const InstancesImportRequestSchema = type({
  'importContext?': ImportContextSchema.describe('Contains details about the import operation.'),
}).describe('Database instance import request.')

export type InstancesImportRequest = typeof InstancesImportRequestSchema.infer

export const InstancesListResponseSchema = type({
  'items?': type(DatabaseInstanceSchema).array().describe('List of database instance resources.'),
  'kind?': type('string').describe('This is always `sql#instancesList`.'),
  'nextPageToken?': type('string').describe(
    'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
  ),
  'warnings?': type(ApiWarningSchema)
    .array()
    .describe('List of warnings that occurred while handling the request.'),
}).describe('Database instances list response.')

export type InstancesListResponse = typeof InstancesListResponseSchema.infer

export const InstancesListServerCasResponseSchema = type({
  'activeVersion?': 'string',
  'certs?': type(SslCertSchema)
    .array()
    .describe('List of server CA certificates for the instance.'),
  'kind?': type('string').describe('This is always `sql#instancesListServerCas`.'),
}).describe('Instances ListServerCas response.')

export type InstancesListServerCasResponse = typeof InstancesListServerCasResponseSchema.infer

export const InstancesReencryptRequestSchema = type({
  'backupReencryptionConfig?': BackupReencryptionConfigSchema.describe(
    'Configuration specific to backup re-encryption',
  ),
}).describe('Database Instance reencrypt request.')

export type InstancesReencryptRequest = typeof InstancesReencryptRequestSchema.infer

export const RestoreBackupContextSchema = type({
  'backupRunId?': type('string').describe('The ID of the backup run to restore from.'),
  'instanceId?': type('string').describe('The ID of the instance that the backup was taken from.'),
  'kind?': type('string').describe('This is always `sql#restoreBackupContext`.'),
  'project?': type('string').describe('The full project ID of the source instance.'),
}).describe(
  'Database instance restore from backup context. Backup context contains source instance id and project id.',
)

export type RestoreBackupContext = typeof RestoreBackupContextSchema.infer

export const InstancesRestoreBackupRequestSchema = type({
  'restoreBackupContext?': RestoreBackupContextSchema.describe(
    'Parameters required to perform the restore backup operation.',
  ),
}).describe('Database instance restore backup request.')

export type InstancesRestoreBackupRequest = typeof InstancesRestoreBackupRequestSchema.infer

export const RotateServerCaContextSchema = type({
  'kind?': type('string').describe('This is always `sql#rotateServerCaContext`.'),
  'nextVersion?': type('string').describe(
    'The fingerprint of the next version to be rotated to. If left unspecified, will be rotated to the most recently added server CA version.',
  ),
}).describe('Instance rotate server CA context.')

export type RotateServerCaContext = typeof RotateServerCaContextSchema.infer

export const InstancesRotateServerCaRequestSchema = type({
  'rotateServerCaContext?': RotateServerCaContextSchema.describe(
    'Contains details about the rotate server CA operation.',
  ),
}).describe('Rotate server CA request.')

export type InstancesRotateServerCaRequest = typeof InstancesRotateServerCaRequestSchema.infer

export const TruncateLogContextSchema = type({
  'kind?': type('string').describe('This is always `sql#truncateLogContext`.'),
  'logType?': type('string').describe(
    'The type of log to truncate. Valid values are `MYSQL_GENERAL_TABLE` and `MYSQL_SLOW_TABLE`.',
  ),
}).describe('Database Instance truncate log context.')

export type TruncateLogContext = typeof TruncateLogContextSchema.infer

export const InstancesTruncateLogRequestSchema = type({
  'truncateLogContext?': TruncateLogContextSchema.describe(
    'Contains details about the truncate log operation.',
  ),
}).describe('Instance truncate log request.')

export type InstancesTruncateLogRequest = typeof InstancesTruncateLogRequestSchema.infer

export const SyncFlagsSchema = type({
  'name?': type('string').describe('The name of the flag.'),
  'value?': type('string').describe(
    "The value of the flag. This field must be omitted if the flag doesn't take a value.",
  ),
}).describe(
  'Initial sync flags for certain Cloud SQL APIs. Currently used for the MySQL external server initial dump.',
)

export type SyncFlags = typeof SyncFlagsSchema.infer

export const MySqlSyncConfigSchema = type({
  'initialSyncFlags?': type(SyncFlagsSchema).array().describe('Flags to use for the initial dump.'),
}).describe('MySQL-specific external server sync settings.')

export type MySqlSyncConfig = typeof MySqlSyncConfigSchema.infer

export const OperationErrorsSchema = type({
  'errors?': type(OperationErrorSchema)
    .array()
    .describe('The list of errors encountered while processing this operation.'),
  'kind?': type('string').describe('This is always `sql#operationErrors`.'),
}).describe('Database instance operation errors list wrapper.')

export type OperationErrors = typeof OperationErrorsSchema.infer

export const OperationSchema = type({
  'apiWarning?': ApiWarningSchema.describe('An Admin API warning message.'),
  'backupContext?': BackupContextSchema.describe(
    'The context for backup operation, if applicable.',
  ),
  'endTime?': type('string').describe(
    'The time this operation finished in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
  ),
  'error?': OperationErrorsSchema.describe(
    'If errors occurred during processing of this operation, this field will be populated.',
  ),
  'exportContext?': ExportContextSchema.describe(
    'The context for export operation, if applicable.',
  ),
  'importContext?': ImportContextSchema.describe(
    'The context for import operation, if applicable.',
  ),
  'insertTime?': type('string').describe(
    'The time this operation was enqueued in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
  ),
  'kind?': type('string').describe('This is always `sql#operation`.'),
  'name?': type('string').describe(
    'An identifier that uniquely identifies the operation. You can use this identifier to retrieve the Operations resource that has information about the operation.',
  ),
  'operationType?': type
    .enumerated(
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
    )
    .describe(
      'The type of the operation. Valid values are: * `CREATE` * `DELETE` * `UPDATE` * `RESTART` * `IMPORT` * `EXPORT` * `BACKUP_VOLUME` * `RESTORE_VOLUME` * `CREATE_USER` * `DELETE_USER` * `CREATE_DATABASE` * `DELETE_DATABASE`',
    ),
  'selfLink?': type('string').describe('The URI of this resource.'),
  'startTime?': type('string').describe(
    'The time this operation actually started in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
  ),
  'status?': type("'SQL_OPERATION_STATUS_UNSPECIFIED' | 'PENDING' | 'RUNNING' | 'DONE'").describe(
    'The status of an operation.',
  ),
  'targetId?': type('string').describe('Name of the database instance related to this operation.'),
  'targetLink?': 'string',
  'targetProject?': type('string').describe(
    'The project ID of the target instance related to this operation.',
  ),
  'user?': type('string').describe('The email address of the user who initiated this operation.'),
}).describe(
  'An Operation resource. For successful operations that return an Operation resource, only the fields relevant to the operation are populated in the resource.',
)

export type Operation = typeof OperationSchema.infer

export const OperationMetadataSchema = type({
  'apiVersion?': type('string').describe('Output only. API version used to start the operation.'),
  'cancelRequested?': type('boolean').describe(
    'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
  ),
  'createTime?': type('string').describe('Output only. The time the operation was created.'),
  'endTime?': type('string').describe('Output only. The time the operation finished running.'),
  'statusDetail?': type('string').describe(
    'Output only. Human-readable status of the operation, if any.',
  ),
  'target?': type('string').describe(
    'Output only. Server-defined resource path for the target of the operation.',
  ),
  'verb?': type('string').describe('Output only. Name of the verb executed by the operation.'),
}).describe('Represents the metadata of the long-running operation.')

export type OperationMetadata = typeof OperationMetadataSchema.infer

export const OperationsListResponseSchema = type({
  'items?': type(OperationSchema).array().describe('List of operation resources.'),
  'kind?': type('string').describe('This is always `sql#operationsList`.'),
  'nextPageToken?': type('string').describe(
    'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
  ),
}).describe('Operations list response.')

export type OperationsListResponse = typeof OperationsListResponseSchema.infer

export const PasswordStatusSchema = type({
  'locked?': type('boolean').describe('If true, user does not have login privileges.'),
  'passwordExpirationTime?': type('string').describe(
    'The expiration time of the current password.',
  ),
}).describe('Read-only password status.')

export type PasswordStatus = typeof PasswordStatusSchema.infer

export const PerformDiskShrinkContextSchema = type({
  'targetSizeGb?': type('string').describe('The target disk shrink size in GigaBytes.'),
}).describe('Perform disk shrink context.')

export type PerformDiskShrinkContext = typeof PerformDiskShrinkContextSchema.infer

export const RescheduleSchema = type({
  'rescheduleType?': type(
    "'RESCHEDULE_TYPE_UNSPECIFIED' | 'IMMEDIATE' | 'NEXT_AVAILABLE_WINDOW' | 'SPECIFIC_TIME'",
  ).describe('Required. The type of the reschedule.'),
  'scheduleTime?': type('string').describe(
    'Optional. Timestamp when the maintenance shall be rescheduled to if reschedule_type=SPECIFIC_TIME, in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
  ),
})

export type Reschedule = typeof RescheduleSchema.infer

export const SqlExternalSyncSettingErrorSchema = type({
  'detail?': type('string').describe('Additional information about the error encountered.'),
  'kind?': type('string').describe(
    'Can be `sql#externalSyncSettingError` or `sql#externalSyncSettingWarning`.',
  ),
  'type?': type
    .enumerated(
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
    )
    .describe('Identifies the specific error that occurred.'),
}).describe('External primary instance migration setting error/warning.')

export type SqlExternalSyncSettingError = typeof SqlExternalSyncSettingErrorSchema.infer

export const SqlInstancesGetDiskShrinkConfigResponseSchema = type({
  'kind?': type('string').describe('This is always `sql#getDiskShrinkConfig`.'),
  'message?': type('string').describe('Additional message to customers.'),
  'minimalTargetSizeGb?': type('string').describe(
    'The minimum size to which a disk can be shrunk in GigaBytes.',
  ),
}).describe('Instance get disk shrink config response.')

export type SqlInstancesGetDiskShrinkConfigResponse =
  typeof SqlInstancesGetDiskShrinkConfigResponseSchema.infer

export const SqlInstancesGetLatestRecoveryTimeResponseSchema = type({
  'kind?': type('string').describe('This is always `sql#getLatestRecoveryTime`.'),
  'latestRecoveryTime?': type('string').describe(
    'Timestamp, identifies the latest recovery time of the source instance.',
  ),
}).describe('Instance get latest recovery time response.')

export type SqlInstancesGetLatestRecoveryTimeResponse =
  typeof SqlInstancesGetLatestRecoveryTimeResponseSchema.infer

export const SqlInstancesRescheduleMaintenanceRequestBodySchema = type({
  'reschedule?': RescheduleSchema.describe('Required. The type of the reschedule the user wants.'),
}).describe('Reschedule options for maintenance windows.')

export type SqlInstancesRescheduleMaintenanceRequestBody =
  typeof SqlInstancesRescheduleMaintenanceRequestBodySchema.infer

export const SqlInstancesResetReplicaSizeRequestSchema = type({}).describe(
  'Instance reset replica size request.',
)

export type SqlInstancesResetReplicaSizeRequest =
  typeof SqlInstancesResetReplicaSizeRequestSchema.infer

export const SqlInstancesStartExternalSyncRequestSchema = type({
  'mysqlSyncConfig?': MySqlSyncConfigSchema.describe(
    'MySQL-specific settings for start external sync.',
  ),
  'skipVerification?': type('boolean').describe('Whether to skip the verification step (VESS).'),
  'syncMode?': type("'EXTERNAL_SYNC_MODE_UNSPECIFIED' | 'ONLINE' | 'OFFLINE'").describe(
    'External sync mode.',
  ),
  'syncParallelLevel?': type(
    "'EXTERNAL_SYNC_PARALLEL_LEVEL_UNSPECIFIED' | 'MIN' | 'OPTIMAL' | 'MAX'",
  ).describe(
    'Optional. Parallel level for initial data sync. Currently only applicable for MySQL.',
  ),
}).describe('Instance start external sync request.')

export type SqlInstancesStartExternalSyncRequest =
  typeof SqlInstancesStartExternalSyncRequestSchema.infer

export const SqlInstancesVerifyExternalSyncSettingsRequestSchema = type({
  'mysqlSyncConfig?': MySqlSyncConfigSchema.describe(
    'Optional. MySQL-specific settings for start external sync.',
  ),
  'syncMode?': type("'EXTERNAL_SYNC_MODE_UNSPECIFIED' | 'ONLINE' | 'OFFLINE'").describe(
    'External sync mode',
  ),
  'verifyConnectionOnly?': type('boolean').describe('Flag to enable verifying connection only'),
  'verifyReplicationOnly?': type('boolean').describe(
    'Optional. Flag to verify settings required by replication setup only',
  ),
}).describe('Instance verify external sync settings request.')

export type SqlInstancesVerifyExternalSyncSettingsRequest =
  typeof SqlInstancesVerifyExternalSyncSettingsRequestSchema.infer

export const SqlInstancesVerifyExternalSyncSettingsResponseSchema = type({
  'errors?': type(SqlExternalSyncSettingErrorSchema)
    .array()
    .describe('List of migration violations.'),
  'kind?': type('string').describe('This is always `sql#migrationSettingErrorList`.'),
  'warnings?': type(SqlExternalSyncSettingErrorSchema)
    .array()
    .describe('List of migration warnings.'),
}).describe('Instance verify external sync settings response.')

export type SqlInstancesVerifyExternalSyncSettingsResponse =
  typeof SqlInstancesVerifyExternalSyncSettingsResponseSchema.infer

export const SqlServerUserDetailsSchema = type({
  'disabled?': type('boolean').describe('If the user has been disabled'),
  'serverRoles?': type('string[]').describe('The server roles for this user'),
}).describe('Represents a Sql Server user on the Cloud SQL instance.')

export type SqlServerUserDetails = typeof SqlServerUserDetailsSchema.infer

export const SslCertDetailSchema = type({
  'certInfo?': SslCertSchema.describe('The public information about the cert.'),
  'certPrivateKey?': type('string').describe(
    'The private key for the client cert, in pem format. Keep private in order to protect your security.',
  ),
}).describe('SslCertDetail.')

export type SslCertDetail = typeof SslCertDetailSchema.infer

export const SslCertsCreateEphemeralRequestSchema = type({
  'access_token?': type('string').describe('Access token to include in the signed certificate.'),
  'public_key?': type('string').describe(
    'PEM encoded public key to include in the signed certificate.',
  ),
}).describe('SslCerts create ephemeral certificate request.')

export type SslCertsCreateEphemeralRequest = typeof SslCertsCreateEphemeralRequestSchema.infer

export const SslCertsInsertRequestSchema = type({
  'commonName?': type('string').describe(
    'User supplied name. Must be a distinct name from the other certificates for this instance.',
  ),
}).describe('SslCerts insert request.')

export type SslCertsInsertRequest = typeof SslCertsInsertRequestSchema.infer

export const SslCertsInsertResponseSchema = type({
  'clientCert?': SslCertDetailSchema.describe('The new client certificate and private key.'),
  'kind?': type('string').describe('This is always `sql#sslCertsInsert`.'),
  'operation?': OperationSchema.describe('The operation to track the ssl certs insert request.'),
  'serverCaCert?': SslCertSchema.describe(
    "The server Certificate Authority's certificate. If this is missing you can force a new one to be generated by calling resetSslConfig method on instances resource.",
  ),
}).describe('SslCert insert response.')

export type SslCertsInsertResponse = typeof SslCertsInsertResponseSchema.infer

export const SslCertsListResponseSchema = type({
  'items?': type(SslCertSchema).array().describe('List of client certificates for the instance.'),
  'kind?': type('string').describe('This is always `sql#sslCertsList`.'),
}).describe('SslCerts list response.')

export type SslCertsListResponse = typeof SslCertsListResponseSchema.infer

export const TierSchema = type({
  'DiskQuota?': type('string').describe('The maximum disk size of this tier in bytes.'),
  'RAM?': type('string').describe('The maximum RAM usage of this tier in bytes.'),
  'kind?': type('string').describe('This is always `sql#tier`.'),
  'region?': type('string[]').describe('The applicable regions for this tier.'),
  'tier?': type('string').describe(
    'An identifier for the machine type, for example, `db-custom-1-3840`. For related information, see [Pricing](/sql/pricing).',
  ),
}).describe('A Google Cloud SQL service tier resource.')

export type Tier = typeof TierSchema.infer

export const TiersListResponseSchema = type({
  'items?': type(TierSchema).array().describe('List of tiers.'),
  'kind?': type('string').describe('This is always `sql#tiersList`.'),
}).describe('Tiers list response.')

export type TiersListResponse = typeof TiersListResponseSchema.infer

export const UserPasswordValidationPolicySchema = type({
  'allowedFailedAttempts?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Number of failed login attempts allowed before user get locked.'),
  'enableFailedAttemptsCheck?': type('boolean').describe(
    'If true, failed login attempts check will be enabled.',
  ),
  'enablePasswordVerification?': type('boolean').describe(
    'If true, the user must specify the current password before changing the password. This flag is supported only for MySQL.',
  ),
  'passwordExpirationDuration?': type('string').describe(
    'Expiration duration after password is updated.',
  ),
  'status?': PasswordStatusSchema.describe('Output only. Read-only password status.'),
}).describe('User level password validation policy.')

export type UserPasswordValidationPolicy = typeof UserPasswordValidationPolicySchema.infer

export const UserSchema = type({
  'dualPasswordType?': type(
    "'DUAL_PASSWORD_TYPE_UNSPECIFIED' | 'NO_MODIFY_DUAL_PASSWORD' | 'NO_DUAL_PASSWORD' | 'DUAL_PASSWORD'",
  ).describe('Dual password status for the user.'),
  'etag?': type('string').describe(
    'This field is deprecated and will be removed from a future version of the API.',
  ),
  'host?': type('string').describe(
    "Optional. The host from which the user can connect. For `insert` operations, host defaults to an empty string. For `update` operations, host is specified as part of the request URL. The host name cannot be updated after insertion. For a MySQL instance, it's required; for a PostgreSQL or SQL Server instance, it's optional.",
  ),
  'instance?': type('string').describe(
    'The name of the Cloud SQL instance. This does not include the project ID. Can be omitted for `update` because it is already specified on the URL.',
  ),
  'kind?': type('string').describe('This is always `sql#user`.'),
  'name?': type('string').describe(
    'The name of the user in the Cloud SQL instance. Can be omitted for `update` because it is already specified in the URL.',
  ),
  'password?': type('string').describe('The password for the user.'),
  'passwordPolicy?': UserPasswordValidationPolicySchema.describe(
    'User level password validation policy.',
  ),
  'project?': type('string').describe(
    'The project ID of the project containing the Cloud SQL database. The Google apps domain is prefixed if applicable. Can be omitted for `update` because it is already specified on the URL.',
  ),
  'sqlserverUserDetails?': SqlServerUserDetailsSchema,
  'type?': type(
    "'BUILT_IN' | 'CLOUD_IAM_USER' | 'CLOUD_IAM_SERVICE_ACCOUNT' | 'CLOUD_IAM_GROUP' | 'CLOUD_IAM_GROUP_USER' | 'CLOUD_IAM_GROUP_SERVICE_ACCOUNT'",
  ).describe(
    "The user type. It determines the method to authenticate the user during login. The default is the database's built-in user type.",
  ),
}).describe('A Cloud SQL user resource.')

export type User = typeof UserSchema.infer

export const UsersListResponseSchema = type({
  'items?': type(UserSchema).array().describe('List of user resources in the instance.'),
  'kind?': type('string').describe('This is always `sql#usersList`.'),
  'nextPageToken?': type('string').describe('Unused.'),
}).describe('User list response.')

export type UsersListResponse = typeof UsersListResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'databaseVersion?': 'string',
    })['~standard'],
  },
  response: { '~standard': FlagsListResponseSchema['~standard'] },
})

export const getV1ProjectsProjectInstancesHandler = defineHandler({
  param: { '~standard': type({ project: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': InstancesListResponseSchema['~standard'] },
})

export const postV1ProjectsProjectInstancesHandler = defineHandler({
  param: { '~standard': type({ project: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': DatabaseInstanceSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1ProjectsProjectInstancesInstanceHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': DatabaseInstanceSchema['~standard'] },
})

export const putV1ProjectsProjectInstancesInstanceHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': DatabaseInstanceSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteV1ProjectsProjectInstancesInstanceHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const patchV1ProjectsProjectInstancesInstanceHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': DatabaseInstanceSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1ProjectsProjectInstancesInstanceAddServerCaHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1ProjectsProjectInstancesInstanceBackupRunsHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': BackupRunsListResponseSchema['~standard'] },
})

export const postV1ProjectsProjectInstancesInstanceBackupRunsHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': BackupRunSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1ProjectsProjectInstancesInstanceBackupRunsIdHandler = defineHandler({
  param: {
    '~standard': type({ project: 'string', instance: 'string', id: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': BackupRunSchema['~standard'] },
})

export const deleteV1ProjectsProjectInstancesInstanceBackupRunsIdHandler = defineHandler({
  param: {
    '~standard': type({ project: 'string', instance: 'string', id: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1ProjectsProjectInstancesInstanceCloneHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': InstancesCloneRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1ProjectsProjectInstancesInstanceConnectSettingsHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'readTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': ConnectSettingsSchema['~standard'] },
})

export const postV1ProjectsProjectInstancesInstanceCreateEphemeralHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SslCertsCreateEphemeralRequestSchema['~standard'] },
  response: { '~standard': SslCertSchema['~standard'] },
})

export const getV1ProjectsProjectInstancesInstanceDatabasesHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': DatabasesListResponseSchema['~standard'] },
})

export const postV1ProjectsProjectInstancesInstanceDatabasesHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': DatabaseSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1ProjectsProjectInstancesInstanceDatabasesDatabaseHandler = defineHandler({
  param: {
    '~standard': type({ project: 'string', instance: 'string', database: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': DatabaseSchema['~standard'] },
})

export const putV1ProjectsProjectInstancesInstanceDatabasesDatabaseHandler = defineHandler({
  param: {
    '~standard': type({ project: 'string', instance: 'string', database: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': DatabaseSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteV1ProjectsProjectInstancesInstanceDatabasesDatabaseHandler = defineHandler({
  param: {
    '~standard': type({ project: 'string', instance: 'string', database: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const patchV1ProjectsProjectInstancesInstanceDatabasesDatabaseHandler = defineHandler({
  param: {
    '~standard': type({ project: 'string', instance: 'string', database: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': DatabaseSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1ProjectsProjectInstancesInstanceDemoteHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': InstancesDemoteRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1ProjectsProjectInstancesInstanceDemoteMasterHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': InstancesDemoteMasterRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1ProjectsProjectInstancesInstanceExportHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': InstancesExportRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1ProjectsProjectInstancesInstanceFailoverHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': InstancesFailoverRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1ProjectsProjectInstancesInstanceGetDiskShrinkConfigHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': SqlInstancesGetDiskShrinkConfigResponseSchema['~standard'] },
})

export const getV1ProjectsProjectInstancesInstanceGetLatestRecoveryTimeHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': SqlInstancesGetLatestRecoveryTimeResponseSchema['~standard'] },
})

export const postV1ProjectsProjectInstancesInstanceImportHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': InstancesImportRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1ProjectsProjectInstancesInstanceListServerCasHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': InstancesListServerCasResponseSchema['~standard'] },
})

export const postV1ProjectsProjectInstancesInstancePerformDiskShrinkHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': PerformDiskShrinkContextSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1ProjectsProjectInstancesInstancePromoteReplicaHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'failover?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1ProjectsProjectInstancesInstanceReencryptHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': InstancesReencryptRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1ProjectsProjectInstancesInstanceRescheduleMaintenanceHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SqlInstancesRescheduleMaintenanceRequestBodySchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1ProjectsProjectInstancesInstanceResetReplicaSizeHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SqlInstancesResetReplicaSizeRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1ProjectsProjectInstancesInstanceResetSslConfigHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1ProjectsProjectInstancesInstanceRestartHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1ProjectsProjectInstancesInstanceRestoreBackupHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': InstancesRestoreBackupRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1ProjectsProjectInstancesInstanceRotateServerCaHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': InstancesRotateServerCaRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1ProjectsProjectInstancesInstanceSslCertsHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': SslCertsListResponseSchema['~standard'] },
})

export const postV1ProjectsProjectInstancesInstanceSslCertsHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SslCertsInsertRequestSchema['~standard'] },
  response: { '~standard': SslCertsInsertResponseSchema['~standard'] },
})

export const getV1ProjectsProjectInstancesInstanceSslCertsSha1FingerprintHandler = defineHandler({
  param: {
    '~standard': type({ project: 'string', instance: 'string', sha1Fingerprint: 'string' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': SslCertSchema['~standard'] },
})

export const deleteV1ProjectsProjectInstancesInstanceSslCertsSha1FingerprintHandler = defineHandler(
  {
    param: {
      '~standard': type({ project: 'string', instance: 'string', sha1Fingerprint: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      })['~standard'],
    },
    response: { '~standard': OperationSchema['~standard'] },
  },
)

export const postV1ProjectsProjectInstancesInstanceStartExternalSyncHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SqlInstancesStartExternalSyncRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1ProjectsProjectInstancesInstanceStartReplicaHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1ProjectsProjectInstancesInstanceStopReplicaHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1ProjectsProjectInstancesInstanceSwitchoverHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'dbTimeout?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1ProjectsProjectInstancesInstanceTruncateLogHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': InstancesTruncateLogRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1ProjectsProjectInstancesInstanceUsersHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': UsersListResponseSchema['~standard'] },
})

export const putV1ProjectsProjectInstancesInstanceUsersHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'host?': 'string',
      'name?': 'string',
    })['~standard'],
  },
  json: { '~standard': UserSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1ProjectsProjectInstancesInstanceUsersHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': UserSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const deleteV1ProjectsProjectInstancesInstanceUsersHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'host?': 'string',
      'name?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1ProjectsProjectInstancesInstanceUsersNameHandler = defineHandler({
  param: {
    '~standard': type({ project: 'string', instance: 'string', name: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'host?': 'string',
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const postV1ProjectsProjectInstancesInstanceVerifyExternalSyncSettingsHandler =
  defineHandler({
    param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      })['~standard'],
    },
    json: { '~standard': SqlInstancesVerifyExternalSyncSettingsRequestSchema['~standard'] },
    response: { '~standard': SqlInstancesVerifyExternalSyncSettingsResponseSchema['~standard'] },
  })

export const postV1ProjectsProjectInstancesInstanceGenerateEphemeralCertHandler = defineHandler({
  param: { '~standard': type({ project: 'string', instance: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GenerateEphemeralCertRequestSchema['~standard'] },
  response: { '~standard': GenerateEphemeralCertResponseSchema['~standard'] },
})

export const getV1ProjectsProjectOperationsHandler = defineHandler({
  param: { '~standard': type({ project: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'instance?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperationsListResponseSchema['~standard'] },
})

export const getV1ProjectsProjectOperationsOperationHandler = defineHandler({
  param: { '~standard': type({ project: 'string', operation: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1ProjectsProjectOperationsOperationCancelHandler = defineHandler({
  param: { '~standard': type({ project: 'string', operation: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const getV1ProjectsProjectTiersHandler = defineHandler({
  param: { '~standard': type({ project: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': TiersListResponseSchema['~standard'] },
})
