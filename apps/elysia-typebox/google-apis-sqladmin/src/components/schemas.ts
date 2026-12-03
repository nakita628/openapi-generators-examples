import { t } from 'elysia'

export const AclEntrySchema = t.Object(
  {
    expirationTime: t.Optional(
      t.String({
        description:
          'The time when this access control entry expires in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      }),
    ),
    kind: t.Optional(t.String({ description: 'This is always `sql#aclEntry`.' })),
    name: t.Optional(t.String({ description: 'Optional. A label to identify this entry.' })),
    value: t.Optional(
      t.String({ description: 'The allowlisted value for the access control list.' }),
    ),
  },
  { description: 'An entry for an Access Control list.' },
)

export const AdvancedMachineFeaturesSchema = t.Object(
  {
    threadsPerCore: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of threads per physical core.',
      }),
    ),
  },
  { description: 'Specifies options for controlling advanced machine features.' },
)

export const ApiWarningSchema = t.Object(
  {
    code: t.Optional(
      t.UnionEnum(
        [
          'SQL_API_WARNING_CODE_UNSPECIFIED',
          'REGION_UNREACHABLE',
          'MAX_RESULTS_EXCEEDS_LIMIT',
          'COMPROMISED_CREDENTIALS',
          'INTERNAL_STATE_FAILURE',
        ],
        { description: 'Code to uniquely identify the warning type.', default: undefined },
      ),
    ),
    message: t.Optional(t.String({ description: 'The warning message.' })),
    region: t.Optional(
      t.String({ description: 'The region name for REGION_UNREACHABLE warning.' }),
    ),
  },
  { description: 'An Admin API warning message.' },
)

export const BackupRetentionSettingsSchema = t.Object(
  {
    retainedBackups: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Depending on the value of retention_unit, this is used to determine if a backup needs to be deleted. If retention_unit is 'COUNT', we will retain this many backups.",
      }),
    ),
    retentionUnit: t.Optional(
      t.UnionEnum(['RETENTION_UNIT_UNSPECIFIED', 'COUNT'], {
        description: "The unit that 'retained_backups' represents.",
        default: undefined,
      }),
    ),
  },
  {
    description:
      'We currently only support backup retention by specifying the number of backups we will retain.',
  },
)

export const BackupConfigurationSchema = t.Object(
  {
    backupRetentionSettings: t.Optional(BackupRetentionSettingsSchema),
    binaryLogEnabled: t.Optional(
      t.Boolean({
        description:
          '(MySQL only) Whether binary log is enabled. If backup configuration is disabled, binarylog must be disabled as well.',
      }),
    ),
    enabled: t.Optional(t.Boolean({ description: 'Whether this configuration is enabled.' })),
    kind: t.Optional(t.String({ description: 'This is always `sql#backupConfiguration`.' })),
    location: t.Optional(t.String({ description: 'Location of the backup' })),
    pointInTimeRecoveryEnabled: t.Optional(
      t.Boolean({ description: 'Whether point in time recovery is enabled.' }),
    ),
    replicationLogArchivingEnabled: t.Optional(
      t.Boolean({ description: 'Reserved for future use.' }),
    ),
    startTime: t.Optional(
      t.String({
        description:
          'Start time for the daily backup configuration in UTC timezone in the 24 hour format - `HH:MM`.',
      }),
    ),
    transactionLogRetentionDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of days of transaction logs we retain for point in time restore, from 1-7.',
      }),
    ),
  },
  { description: 'Database instance backup configuration.' },
)

export const BackupContextSchema = t.Object(
  {
    backupId: t.Optional(t.String({ description: 'The identifier of the backup.' })),
    kind: t.Optional(t.String({ description: 'This is always `sql#backupContext`.' })),
  },
  { description: 'Backup context.' },
)

export const BackupReencryptionConfigSchema = t.Object(
  {
    backupLimit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Backup re-encryption limit',
      }),
    ),
    backupType: t.Optional(
      t.UnionEnum(['BACKUP_TYPE_UNSPECIFIED', 'AUTOMATED', 'ON_DEMAND'], {
        description: 'Type of backups users want to re-encrypt.',
        default: undefined,
      }),
    ),
  },
  { description: 'Backup Reencryption Config' },
)

export const DiskEncryptionConfigurationSchema = t.Object(
  {
    kind: t.Optional(
      t.String({ description: 'This is always `sql#diskEncryptionConfiguration`.' }),
    ),
    kmsKeyName: t.Optional(
      t.String({ description: 'Resource name of KMS key for disk encryption' }),
    ),
  },
  { description: 'Disk encryption configuration for an instance.' },
)

export const DiskEncryptionStatusSchema = t.Object(
  {
    kind: t.Optional(t.String({ description: 'This is always `sql#diskEncryptionStatus`.' })),
    kmsKeyVersionName: t.Optional(
      t.String({ description: 'KMS key version used to encrypt the Cloud SQL instance resource' }),
    ),
  },
  { description: 'Disk encryption status for an instance.' },
)

export const OperationErrorSchema = t.Object(
  {
    code: t.Optional(t.String({ description: 'Identifies the specific error that occurred.' })),
    kind: t.Optional(t.String({ description: 'This is always `sql#operationError`.' })),
    message: t.Optional(
      t.String({ description: 'Additional information about the error encountered.' }),
    ),
  },
  { description: 'Database instance operation error.' },
)

export const BackupRunSchema = t.Object(
  {
    backupKind: t.Optional(
      t.UnionEnum(['SQL_BACKUP_KIND_UNSPECIFIED', 'SNAPSHOT', 'PHYSICAL'], {
        description: 'Specifies the kind of backup, PHYSICAL or DEFAULT_SNAPSHOT.',
        default: undefined,
      }),
    ),
    description: t.Optional(
      t.String({
        description: 'The description of this run, only applicable to on-demand backups.',
      }),
    ),
    diskEncryptionConfiguration: t.Optional(DiskEncryptionConfigurationSchema),
    diskEncryptionStatus: t.Optional(DiskEncryptionStatusSchema),
    endTime: t.Optional(
      t.String({
        description:
          'The time the backup operation completed in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      }),
    ),
    enqueuedTime: t.Optional(
      t.String({
        description:
          'The time the run was enqueued in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      }),
    ),
    error: t.Optional(OperationErrorSchema),
    id: t.Optional(
      t.String({
        description:
          'The identifier for this backup run. Unique only for a specific Cloud SQL instance.',
      }),
    ),
    instance: t.Optional(t.String({ description: 'Name of the database instance.' })),
    kind: t.Optional(t.String({ description: 'This is always `sql#backupRun`.' })),
    location: t.Optional(t.String({ description: 'Location of the backups.' })),
    selfLink: t.Optional(t.String({ description: 'The URI of this resource.' })),
    startTime: t.Optional(
      t.String({
        description:
          'The time the backup operation actually started in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The status of this run.', default: undefined },
      ),
    ),
    timeZone: t.Optional(
      t.String({
        description:
          'Backup time zone to prevent restores to an instance with a different time zone. Now relevant only for SQL Server.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['SQL_BACKUP_RUN_TYPE_UNSPECIFIED', 'AUTOMATED', 'ON_DEMAND'], {
        description:
          'The type of this run; can be either "AUTOMATED" or "ON_DEMAND" or "FINAL". This field defaults to "ON_DEMAND" and is ignored, when specified for insert requests.',
        default: undefined,
      }),
    ),
    windowStartTime: t.Optional(
      t.String({
        description:
          'The start time of the backup window during which this the backup was attempted in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      }),
    ),
  },
  { description: 'A BackupRun resource.' },
)

export const BackupRunsListResponseSchema = t.Object(
  {
    items: t.Optional(
      t.Array(BackupRunSchema, {
        description: 'A list of backup runs in reverse chronological order of the enqueued time.',
      }),
    ),
    kind: t.Optional(t.String({ description: 'This is always `sql#backupRunsList`.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      }),
    ),
  },
  { description: 'Backup run list results.' },
)

export const BinLogCoordinatesSchema = t.Object(
  {
    binLogFileName: t.Optional(
      t.String({ description: 'Name of the binary log file for a Cloud SQL instance.' }),
    ),
    binLogPosition: t.Optional(
      t.String({ description: 'Position (offset) within the binary log file.' }),
    ),
    kind: t.Optional(t.String({ description: 'This is always `sql#binLogCoordinates`.' })),
  },
  { description: 'Binary log coordinates.' },
)

export const CloneContextSchema = t.Object(
  {
    allocatedIpRange: t.Optional(
      t.String({
        description:
          'The name of the allocated ip range for the private ip Cloud SQL instance. For example: "google-managed-services-default". If set, the cloned instance ip will be created in the allocated range. The range name must comply with [RFC 1035](https://tools.ietf.org/html/rfc1035). Specifically, the name must be 1-63 characters long and match the regular expression [a-z]([-a-z0-9]*[a-z0-9])?. Reserved for future use.',
      }),
    ),
    binLogCoordinates: t.Optional(BinLogCoordinatesSchema),
    databaseNames: t.Optional(
      t.Array(t.String(), {
        description:
          '(SQL Server only) Clone only the specified databases from the source instance. Clone all databases if empty.',
      }),
    ),
    destinationInstanceName: t.Optional(
      t.String({ description: 'Name of the Cloud SQL instance to be created as a clone.' }),
    ),
    kind: t.Optional(t.String({ description: 'This is always `sql#cloneContext`.' })),
    pitrTimestampMs: t.Optional(t.String({ description: 'Reserved for future use.' })),
    pointInTime: t.Optional(
      t.String({
        description:
          'Timestamp, if specified, identifies the time to which the source instance is cloned.',
      }),
    ),
    preferredZone: t.Optional(
      t.String({
        description:
          'Optional. (Point-in-time recovery for PostgreSQL only) Clone to an instance in the specified zone. If no zone is specified, clone to the same zone as the source instance.',
      }),
    ),
  },
  { description: 'Database instance clone context.' },
)

export const IpMappingSchema = t.Object(
  {
    ipAddress: t.Optional(t.String({ description: 'The IP address assigned.' })),
    timeToRetire: t.Optional(
      t.String({
        description:
          'The due time for this IP to be retired in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`. This field is only available when the IP is scheduled to be retired.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        ['SQL_IP_ADDRESS_TYPE_UNSPECIFIED', 'PRIMARY', 'OUTGOING', 'PRIVATE', 'MIGRATED_1ST_GEN'],
        {
          description:
            'The type of this IP address. A `PRIMARY` address is a public address that can accept incoming connections. A `PRIVATE` address is a private address that can accept incoming connections. An `OUTGOING` address is the source address of connections originating from the instance, if supported.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Database instance IP mapping' },
)

export const SslCertSchema = t.Object(
  {
    cert: t.Optional(t.String({ description: 'PEM representation.' })),
    certSerialNumber: t.Optional(
      t.String({ description: 'Serial number, as extracted from the certificate.' }),
    ),
    commonName: t.Optional(
      t.String({ description: 'User supplied name. Constrained to [a-zA-Z.-_ ]+.' }),
    ),
    createTime: t.Optional(
      t.String({
        description:
          'The time when the certificate was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`',
      }),
    ),
    expirationTime: t.Optional(
      t.String({
        description:
          'The time when the certificate expires in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      }),
    ),
    instance: t.Optional(t.String({ description: 'Name of the database instance.' })),
    kind: t.Optional(t.String({ description: 'This is always `sql#sslCert`.' })),
    selfLink: t.Optional(t.String({ description: 'The URI of this resource.' })),
    sha1Fingerprint: t.Optional(t.String({ description: 'Sha1 Fingerprint.' })),
  },
  { description: 'SslCerts Resource' },
)

export const ConnectSettingsSchema = t.Object(
  {
    backendType: t.Optional(
      t.UnionEnum(['SQL_BACKEND_TYPE_UNSPECIFIED', 'FIRST_GEN', 'SECOND_GEN', 'EXTERNAL'], {
        description:
          '`SECOND_GEN`: Cloud SQL database instance. `EXTERNAL`: A database server that is not managed by Google. This property is read-only; use the `tier` property in the `settings` object to determine the database type.',
        default: undefined,
      }),
    ),
    databaseVersion: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The database engine type and version. The `databaseVersion` field cannot be changed after instance creation. MySQL instances: `MYSQL_8_0`, `MYSQL_5_7` (default), or `MYSQL_5_6`. PostgreSQL instances: `POSTGRES_9_6`, `POSTGRES_10`, `POSTGRES_11`, `POSTGRES_12` (default), `POSTGRES_13`, or `POSTGRES_14`. SQL Server instances: `SQLSERVER_2017_STANDARD` (default), `SQLSERVER_2017_ENTERPRISE`, `SQLSERVER_2017_EXPRESS`, `SQLSERVER_2017_WEB`, `SQLSERVER_2019_STANDARD`, `SQLSERVER_2019_ENTERPRISE`, `SQLSERVER_2019_EXPRESS`, or `SQLSERVER_2019_WEB`.',
          default: undefined,
        },
      ),
    ),
    dnsName: t.Optional(t.String({ description: 'The dns name of the instance.' })),
    ipAddresses: t.Optional(
      t.Array(IpMappingSchema, { description: 'The assigned IP addresses for the instance.' }),
    ),
    kind: t.Optional(t.String({ description: 'This is always `sql#connectSettings`.' })),
    pscEnabled: t.Optional(
      t.Boolean({ description: 'Whether PSC connectivity is enabled for this instance.' }),
    ),
    region: t.Optional(
      t.String({
        description:
          'The cloud region for the instance. For example, `us-central1`, `europe-west1`. The region cannot be changed after instance creation.',
      }),
    ),
    serverCaCert: t.Optional(SslCertSchema),
  },
  { description: 'Connect settings retrieval response.' },
)

export const DataCacheConfigSchema = t.Object(
  {
    dataCacheEnabled: t.Optional(
      t.Boolean({ description: 'Whether data cache is enabled for the instance.' }),
    ),
  },
  { description: 'Data cache configurations.' },
)

export const SqlServerDatabaseDetailsSchema = t.Object(
  {
    compatibilityLevel: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The version of SQL Server with which the database is to be made compatible',
      }),
    ),
    recoveryModel: t.Optional(
      t.String({ description: 'The recovery model of a SQL Server database' }),
    ),
  },
  { description: 'Represents a Sql Server database on the Cloud SQL instance.' },
)

export const DatabaseSchema = t.Object(
  {
    charset: t.Optional(t.String({ description: 'The Cloud SQL charset value.' })),
    collation: t.Optional(t.String({ description: 'The Cloud SQL collation value.' })),
    etag: t.Optional(
      t.String({
        description:
          'This field is deprecated and will be removed from a future version of the API.',
      }),
    ),
    instance: t.Optional(
      t.String({
        description: 'The name of the Cloud SQL instance. This does not include the project ID.',
      }),
    ),
    kind: t.Optional(t.String({ description: 'This is always `sql#database`.' })),
    name: t.Optional(
      t.String({
        description:
          'The name of the database in the Cloud SQL instance. This does not include the project ID or instance name.',
      }),
    ),
    project: t.Optional(
      t.String({
        description:
          'The project ID of the project containing the Cloud SQL database. The Google apps domain is prefixed if applicable.',
      }),
    ),
    selfLink: t.Optional(t.String({ description: 'The URI of this resource.' })),
    sqlserverDatabaseDetails: t.Optional(SqlServerDatabaseDetailsSchema),
  },
  { description: 'Represents a SQL database on the Cloud SQL instance.' },
)

export const DatabaseFlagsSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The name of the flag. These flags are passed at instance startup, so include both server options and system variables. Flags are specified with underscores, not hyphens. For more information, see [Configuring Database Flags](https://cloud.google.com/sql/docs/mysql/flags) in the Cloud SQL documentation.',
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          "The value of the flag. Boolean flags are set to `on` for true and `off` for false. This field must be omitted if the flag doesn't take a value.",
      }),
    ),
  },
  { description: 'Database flags for Cloud SQL instances.' },
)

export const InstanceReferenceSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The name of the Cloud SQL instance being referenced. This does not include the project ID.',
      }),
    ),
    project: t.Optional(
      t.String({
        description:
          'The project ID of the Cloud SQL instance being referenced. The default is the same project ID as the instance references it.',
      }),
    ),
    region: t.Optional(
      t.String({ description: 'The region of the Cloud SQL instance being referenced.' }),
    ),
  },
  { description: 'Reference to another Cloud SQL instance.' },
)

export const OnPremisesConfigurationSchema = t.Object(
  {
    caCertificate: t.Optional(
      t.String({ description: "PEM representation of the trusted CA's x509 certificate." }),
    ),
    clientCertificate: t.Optional(
      t.String({ description: "PEM representation of the replica's x509 certificate." }),
    ),
    clientKey: t.Optional(
      t.String({
        description:
          "PEM representation of the replica's private key. The corresponsing public key is encoded in the client's certificate.",
      }),
    ),
    dumpFilePath: t.Optional(
      t.String({ description: 'The dump file to create the Cloud SQL replica.' }),
    ),
    hostPort: t.Optional(
      t.String({
        description: 'The host and port of the on-premises instance in host:port format',
      }),
    ),
    kind: t.Optional(t.String({ description: 'This is always `sql#onPremisesConfiguration`.' })),
    password: t.Optional(
      t.String({ description: 'The password for connecting to on-premises instance.' }),
    ),
    sourceInstance: t.Optional(InstanceReferenceSchema),
    username: t.Optional(
      t.String({ description: 'The username for connecting to on-premises instance.' }),
    ),
  },
  { description: 'On-premises instance configuration.' },
)

export const SqlOutOfDiskReportSchema = t.Object(
  {
    sqlMinRecommendedIncreaseSizeGb: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The minimum recommended increase size in GigaBytes This field is consumed by the frontend * Writers: * the proactive database wellness job for OOD. * Readers:',
      }),
    ),
    sqlOutOfDiskState: t.Optional(
      t.UnionEnum(['SQL_OUT_OF_DISK_STATE_UNSPECIFIED', 'NORMAL', 'SOFT_SHUTDOWN'], {
        description:
          'This field represents the state generated by the proactive database wellness job for OutOfDisk issues. * Writers: * the proactive database wellness job for OOD. * Readers: * the proactive database wellness job',
        default: undefined,
      }),
    ),
  },
  { description: 'This message wraps up the information written by out-of-disk detection job.' },
)

export const MySqlReplicaConfigurationSchema = t.Object(
  {
    caCertificate: t.Optional(
      t.String({ description: "PEM representation of the trusted CA's x509 certificate." }),
    ),
    clientCertificate: t.Optional(
      t.String({ description: "PEM representation of the replica's x509 certificate." }),
    ),
    clientKey: t.Optional(
      t.String({
        description:
          "PEM representation of the replica's private key. The corresponsing public key is encoded in the client's certificate.",
      }),
    ),
    connectRetryInterval: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "Seconds to wait between connect retries. MySQL's default is 60 seconds.",
      }),
    ),
    dumpFilePath: t.Optional(
      t.String({
        description:
          'Path to a SQL dump file in Google Cloud Storage from which the replica instance is to be created. The URI is in the form gs://bucketName/fileName. Compressed gzip files (.gz) are also supported. Dumps have the binlog co-ordinates from which replication begins. This can be accomplished by setting --master-data to 1 when using mysqldump.',
      }),
    ),
    kind: t.Optional(t.String({ description: 'This is always `sql#mysqlReplicaConfiguration`.' })),
    masterHeartbeatPeriod: t.Optional(
      t.String({ description: 'Interval in milliseconds between replication heartbeats.' }),
    ),
    password: t.Optional(t.String({ description: 'The password for the replication connection.' })),
    sslCipher: t.Optional(
      t.String({ description: 'A list of permissible ciphers to use for SSL encryption.' }),
    ),
    username: t.Optional(t.String({ description: 'The username for the replication connection.' })),
    verifyServerCertificate: t.Optional(
      t.Boolean({
        description:
          "Whether or not to check the primary instance's Common Name value in the certificate that it sends during the SSL handshake.",
      }),
    ),
  },
  { description: 'Read-replica configuration specific to MySQL databases.' },
)

export const ReplicaConfigurationSchema = t.Object(
  {
    cascadableReplica: t.Optional(
      t.Boolean({
        description:
          'Optional. Specifies if a SQL Server replica is a cascadable replica. A cascadable replica is a SQL Server cross region replica that supports replica(s) under it.',
      }),
    ),
    failoverTarget: t.Optional(
      t.Boolean({
        description:
          'Specifies if the replica is the failover target. If the field is set to `true`, the replica will be designated as a failover replica. In case the primary instance fails, the replica instance will be promoted as the new primary instance. Only one replica can be specified as failover target, and the replica has to be in different zone with the primary instance.',
      }),
    ),
    kind: t.Optional(t.String({ description: 'This is always `sql#replicaConfiguration`.' })),
    mysqlReplicaConfiguration: t.Optional(MySqlReplicaConfigurationSchema),
  },
  { description: 'Read-replica configuration for connecting to the primary instance.' },
)

export const SqlScheduledMaintenanceSchema = t.Object(
  {
    canDefer: t.Optional(t.Boolean({ deprecated: true })),
    canReschedule: t.Optional(
      t.Boolean({ description: 'If the scheduled maintenance can be rescheduled.' }),
    ),
    scheduleDeadlineTime: t.Optional(
      t.String({ description: 'Maintenance cannot be rescheduled to start beyond this deadline.' }),
    ),
    startTime: t.Optional(
      t.String({
        description: 'The start time of any upcoming scheduled maintenance for this instance.',
      }),
    ),
  },
  { description: 'Any scheduled maintenance for this instance.' },
)

export const SqlActiveDirectoryConfigSchema = t.Object(
  {
    domain: t.Optional(t.String({ description: 'The name of the domain (e.g., mydomain.com).' })),
    kind: t.Optional(t.String({ description: 'This is always sql#activeDirectoryConfig.' })),
  },
  { description: 'Active Directory configuration, relevant only for Cloud SQL for SQL Server.' },
)

export const DenyMaintenancePeriodSchema = t.Object(
  {
    endDate: t.Optional(
      t.String({
        description:
          '"deny maintenance period" end date. If the year of the end date is empty, the year of the start date also must be empty. In this case, it means the no maintenance interval recurs every year. The date is in format yyyy-mm-dd i.e., 2020-11-01, or mm-dd, i.e., 11-01',
      }),
    ),
    startDate: t.Optional(
      t.String({
        description:
          '"deny maintenance period" start date. If the year of the start date is empty, the year of the end date also must be empty. In this case, it means the deny maintenance period recurs every year. The date is in format yyyy-mm-dd i.e., 2020-11-01, or mm-dd, i.e., 11-01',
      }),
    ),
    time: t.Optional(
      t.String({
        description:
          'Time in UTC when the "deny maintenance period" starts on start_date and ends on end_date. The time is in format: HH:mm:SS, i.e., 00:00:00',
      }),
    ),
  },
  {
    description:
      'Deny maintenance Periods. This specifies a date range during when all CSA rollout will be denied.',
  },
)

export const InsightsConfigSchema = t.Object(
  {
    queryInsightsEnabled: t.Optional(
      t.Boolean({ description: 'Whether Query Insights feature is enabled.' }),
    ),
    queryPlansPerMinute: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of query execution plans captured by Insights per minute for all queries combined. Default is 5.',
      }),
    ),
    queryStringLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum query length stored in bytes. Default value: 1024 bytes. Range: 256-4500 bytes. Query length more than this field value will be truncated to this value. When unset, query length will be the default value. Changing query length will restart the database.',
      }),
    ),
    recordApplicationTags: t.Optional(
      t.Boolean({
        description: 'Whether Query Insights will record application tags from query when enabled.',
      }),
    ),
    recordClientAddress: t.Optional(
      t.Boolean({ description: 'Whether Query Insights will record client address when enabled.' }),
    ),
  },
  {
    description:
      'Insights configuration. This specifies when Cloud SQL Insights feature is enabled and optional configuration.',
  },
)

export const PscConfigSchema = t.Object(
  {
    allowedConsumerProjects: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. The list of consumer projects that are allow-listed for PSC connections to this instance. This instance can be connected to with PSC from any network in these projects. Each consumer project in this list may be represented by a project number (numeric) or by a project id (alphanumeric).',
      }),
    ),
    pscEnabled: t.Optional(
      t.Boolean({ description: 'Whether PSC connectivity is enabled for this instance.' }),
    ),
  },
  { description: 'PSC settings for a Cloud SQL instance.' },
)

export const IpConfigurationSchema = t.Object(
  {
    allocatedIpRange: t.Optional(
      t.String({
        description:
          'The name of the allocated ip range for the private ip Cloud SQL instance. For example: "google-managed-services-default". If set, the instance ip will be created in the allocated range. The range name must comply with [RFC 1035](https://tools.ietf.org/html/rfc1035). Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?.`',
      }),
    ),
    authorizedNetworks: t.Optional(
      t.Array(AclEntrySchema, {
        description:
          "The list of external networks that are allowed to connect to the instance using the IP. In 'CIDR' notation, also known as 'slash' notation (for example: `157.197.200.0/24`).",
      }),
    ),
    enablePrivatePathForGoogleCloudServices: t.Optional(
      t.Boolean({
        description:
          'Controls connectivity to private IP instances from Google services, such as BigQuery.',
      }),
    ),
    ipv4Enabled: t.Optional(
      t.Boolean({ description: 'Whether the instance is assigned a public IP address or not.' }),
    ),
    privateNetwork: t.Optional(
      t.String({
        description:
          'The resource link for the VPC network from which the Cloud SQL instance is accessible for private IP. For example, `/projects/myProject/global/networks/default`. This setting can be updated, but it cannot be removed after it is set.',
      }),
    ),
    pscConfig: t.Optional(PscConfigSchema),
    requireSsl: t.Optional(
      t.Boolean({
        description:
          "Use `ssl_mode` instead for MySQL and PostgreSQL. SQL Server uses this flag. Whether SSL/TLS connections over IP are enforced. If set to false, then allow both non-SSL/non-TLS and SSL/TLS connections. For SSL/TLS connections, the client certificate won't be verified. If set to true, then only allow connections encrypted with SSL/TLS and with valid client certificates. If you want to enforce SSL/TLS without enforcing the requirement for valid client certificates, then use the `ssl_mode` flag instead of the `require_ssl` flag.",
      }),
    ),
    sslMode: t.Optional(
      t.UnionEnum(
        [
          'SSL_MODE_UNSPECIFIED',
          'ALLOW_UNENCRYPTED_AND_ENCRYPTED',
          'ENCRYPTED_ONLY',
          'TRUSTED_CLIENT_CERTIFICATE_REQUIRED',
        ],
        {
          description:
            'Specify how SSL/TLS is enforced in database connections. MySQL and PostgreSQL use the `ssl_mode` flag. If you must use the `require_ssl` flag for backward compatibility, then only the following value pairs are valid: * `ssl_mode=ALLOW_UNENCRYPTED_AND_ENCRYPTED` and `require_ssl=false` * `ssl_mode=ENCRYPTED_ONLY` and `require_ssl=false` * `ssl_mode=TRUSTED_CLIENT_CERTIFICATE_REQUIRED` and `require_ssl=true` The value of `ssl_mode` gets priority over the value of `require_ssl`. For example, for the pair `ssl_mode=ENCRYPTED_ONLY` and `require_ssl=false`, the `ssl_mode=ENCRYPTED_ONLY` means only accept SSL connections, while the `require_ssl=false` means accept both non-SSL and SSL connections. MySQL and PostgreSQL databases respect `ssl_mode` in this case and accept only SSL connections. SQL Server uses the `require_ssl` flag. You can set the value for this flag to `true` or `false`.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'IP Management configuration.' },
)

export const LocationPreferenceSchema = t.Object(
  {
    followGaeApplication: t.Optional(
      t.String({
        description:
          'The App Engine application to follow, it must be in the same region as the Cloud SQL instance. WARNING: Changing this might restart the instance.',
        deprecated: true,
      }),
    ),
    kind: t.Optional(t.String({ description: 'This is always `sql#locationPreference`.' })),
    secondaryZone: t.Optional(
      t.String({
        description:
          "The preferred Compute Engine zone for the secondary/failover (for example: us-central1-a, us-central1-b, etc.). To disable this field, set it to 'no_secondary_zone'.",
      }),
    ),
    zone: t.Optional(
      t.String({
        description:
          'The preferred Compute Engine zone (for example: us-central1-a, us-central1-b, etc.). WARNING: Changing this might restart the instance.',
      }),
    ),
  },
  {
    description:
      'Preferred location. This specifies where a Cloud SQL instance is located. Note that if the preferred location is not available, the instance will be located as close as possible within the region. Only one location may be specified.',
  },
)

export const MaintenanceWindowSchema = t.Object(
  {
    day: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'day of week (1-7), starting on Monday.',
      }),
    ),
    hour: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'hour of day - 0 to 23.',
      }),
    ),
    kind: t.Optional(t.String({ description: 'This is always `sql#maintenanceWindow`.' })),
    updateTrack: t.Optional(
      t.UnionEnum(['SQL_UPDATE_TRACK_UNSPECIFIED', 'canary', 'stable', 'week5'], {
        description:
          'Maintenance timing setting: `canary` (Earlier) or `stable` (Later). [Learn more](https://cloud.google.com/sql/docs/mysql/instance-settings#maintenance-timing-2ndgen).',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Maintenance window. This specifies when a Cloud SQL instance is restarted for system maintenance purposes.',
  },
)

export const PasswordValidationPolicySchema = t.Object(
  {
    complexity: t.Optional(
      t.UnionEnum(['COMPLEXITY_UNSPECIFIED', 'COMPLEXITY_DEFAULT'], {
        description: 'The complexity of the password.',
        default: undefined,
      }),
    ),
    disallowCompromisedCredentials: t.Optional(
      t.Boolean({
        description: 'This field is deprecated and will be removed in a future version of the API.',
        deprecated: true,
      }),
    ),
    disallowUsernameSubstring: t.Optional(
      t.Boolean({ description: 'Disallow username as a part of the password.' }),
    ),
    enablePasswordPolicy: t.Optional(
      t.Boolean({ description: 'Whether the password policy is enabled or not.' }),
    ),
    minLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minimum number of characters allowed.',
      }),
    ),
    passwordChangeInterval: t.Optional(
      t.String({
        description:
          'Minimum interval after which the password can be changed. This flag is only supported for PostgreSQL.',
      }),
    ),
    reuseInterval: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of previous passwords that cannot be reused.',
      }),
    ),
  },
  { description: 'Database instance local user password validation policy' },
)

export const SqlServerAuditConfigSchema = t.Object(
  {
    bucket: t.Optional(
      t.String({ description: 'The name of the destination bucket (e.g., gs://mybucket).' }),
    ),
    kind: t.Optional(t.String({ description: 'This is always sql#sqlServerAuditConfig' })),
    retentionInterval: t.Optional(
      t.String({ description: 'How long to keep generated audit files.' }),
    ),
    uploadInterval: t.Optional(
      t.String({ description: 'How often to upload generated audit files.' }),
    ),
  },
  { description: 'SQL Server specific audit configuration.' },
)

export const SettingsSchema = t.Object(
  {
    activationPolicy: t.Optional(
      t.UnionEnum(['SQL_ACTIVATION_POLICY_UNSPECIFIED', 'ALWAYS', 'NEVER', 'ON_DEMAND'], {
        description:
          'The activation policy specifies when the instance is activated; it is applicable only when the instance state is RUNNABLE. Valid values: * `ALWAYS`: The instance is on, and remains so even in the absence of connection requests. * `NEVER`: The instance is off; it is not activated, even if a connection request arrives.',
        default: undefined,
      }),
    ),
    activeDirectoryConfig: t.Optional(SqlActiveDirectoryConfigSchema),
    advancedMachineFeatures: t.Optional(AdvancedMachineFeaturesSchema),
    authorizedGaeApplications: t.Optional(
      t.Array(t.String(), {
        description:
          'The App Engine app IDs that can access this instance. (Deprecated) Applied to First Generation instances only.',
        deprecated: true,
      }),
    ),
    availabilityType: t.Optional(
      t.UnionEnum(['SQL_AVAILABILITY_TYPE_UNSPECIFIED', 'ZONAL', 'REGIONAL'], {
        description:
          'Availability type. Potential values: * `ZONAL`: The instance serves data from only one zone. Outages in that zone affect data accessibility. * `REGIONAL`: The instance can serve data from more than one zone in a region (it is highly available)./ For more information, see [Overview of the High Availability Configuration](https://cloud.google.com/sql/docs/mysql/high-availability).',
        default: undefined,
      }),
    ),
    backupConfiguration: t.Optional(BackupConfigurationSchema),
    collation: t.Optional(t.String({ description: 'The name of server Instance collation.' })),
    connectorEnforcement: t.Optional(
      t.UnionEnum(['CONNECTOR_ENFORCEMENT_UNSPECIFIED', 'NOT_REQUIRED', 'REQUIRED'], {
        description:
          'Specifies if connections must use Cloud SQL connectors. Option values include the following: `NOT_REQUIRED` (Cloud SQL instances can be connected without Cloud SQL Connectors) and `REQUIRED` (Only allow connections that use Cloud SQL Connectors). Note that using REQUIRED disables all existing authorized networks. If this field is not specified when creating a new instance, NOT_REQUIRED is used. If this field is not specified when patching or updating an existing instance, it is left unchanged in the instance.',
        default: undefined,
      }),
    ),
    crashSafeReplicationEnabled: t.Optional(
      t.Boolean({
        description:
          'Configuration specific to read replica instances. Indicates whether database flags for crash-safe replication are enabled. This property was only applicable to First Generation instances.',
        deprecated: true,
      }),
    ),
    dataCacheConfig: t.Optional(DataCacheConfigSchema),
    dataDiskSizeGb: t.Optional(
      t.String({
        description: 'The size of data disk, in GB. The data disk size minimum is 10GB.',
      }),
    ),
    dataDiskType: t.Optional(
      t.UnionEnum(['SQL_DATA_DISK_TYPE_UNSPECIFIED', 'PD_SSD', 'PD_HDD', 'OBSOLETE_LOCAL_SSD'], {
        description:
          'The type of data disk: `PD_SSD` (default) or `PD_HDD`. Not used for First Generation instances.',
        default: undefined,
      }),
    ),
    databaseFlags: t.Optional(
      t.Array(DatabaseFlagsSchema, {
        description: 'The database flags passed to the instance at startup.',
      }),
    ),
    databaseReplicationEnabled: t.Optional(
      t.Boolean({
        description:
          'Configuration specific to read replica instances. Indicates whether replication is enabled or not. WARNING: Changing this restarts the instance.',
      }),
    ),
    deletionProtectionEnabled: t.Optional(
      t.Boolean({ description: 'Configuration to protect against accidental instance deletion.' }),
    ),
    denyMaintenancePeriods: t.Optional(
      t.Array(DenyMaintenancePeriodSchema, { description: 'Deny maintenance periods' }),
    ),
    edition: t.Optional(
      t.UnionEnum(['EDITION_UNSPECIFIED', 'ENTERPRISE', 'ENTERPRISE_PLUS'], {
        description: 'Optional. The edition of the instance.',
        default: undefined,
      }),
    ),
    insightsConfig: t.Optional(InsightsConfigSchema),
    ipConfiguration: t.Optional(IpConfigurationSchema),
    kind: t.Optional(t.String({ description: 'This is always `sql#settings`.' })),
    locationPreference: t.Optional(LocationPreferenceSchema),
    maintenanceWindow: t.Optional(MaintenanceWindowSchema),
    passwordValidationPolicy: t.Optional(PasswordValidationPolicySchema),
    pricingPlan: t.Optional(
      t.UnionEnum(['SQL_PRICING_PLAN_UNSPECIFIED', 'PACKAGE', 'PER_USE'], {
        description:
          'The pricing plan for this instance. This can be either `PER_USE` or `PACKAGE`. Only `PER_USE` is supported for Second Generation instances.',
        default: undefined,
      }),
    ),
    replicationType: t.Optional(
      t.UnionEnum(['SQL_REPLICATION_TYPE_UNSPECIFIED', 'SYNCHRONOUS', 'ASYNCHRONOUS'], {
        description:
          'The type of replication this instance uses. This can be either `ASYNCHRONOUS` or `SYNCHRONOUS`. (Deprecated) This property was only applicable to First Generation instances.',
        deprecated: true,
        default: undefined,
      }),
    ),
    settingsVersion: t.Optional(
      t.String({
        description:
          'The version of instance settings. This is a required field for update method to make sure concurrent updates are handled properly. During update, use the most recent settingsVersion value for this instance and do not try to update this value.',
      }),
    ),
    sqlServerAuditConfig: t.Optional(SqlServerAuditConfigSchema),
    storageAutoResize: t.Optional(
      t.Boolean({
        description:
          'Configuration to increase storage size automatically. The default value is true.',
      }),
    ),
    storageAutoResizeLimit: t.Optional(
      t.String({
        description:
          'The maximum size to which storage capacity can be automatically increased. The default value is 0, which specifies that there is no limit.',
      }),
    ),
    tier: t.Optional(
      t.String({
        description:
          'The tier (or machine type) for this instance, for example `db-custom-1-3840`. WARNING: Changing this restarts the instance.',
      }),
    ),
    timeZone: t.Optional(
      t.String({ description: 'Server timezone, relevant only for Cloud SQL for SQL Server.' }),
    ),
    userLabels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'User-provided labels, represented as a dictionary where each label is a single key value pair.',
      }),
    ),
  },
  { description: 'Database instance settings.' },
)

export const DatabaseInstanceSchema = t.Object(
  {
    availableMaintenanceVersions: t.ReadonlyOptional(
      t.Array(t.String(), {
        description: 'Output only. List all maintenance versions applicable on the instance',
        readOnly: true,
      }),
    ),
    backendType: t.Optional(
      t.UnionEnum(['SQL_BACKEND_TYPE_UNSPECIFIED', 'FIRST_GEN', 'SECOND_GEN', 'EXTERNAL'], {
        description:
          'The backend type. `SECOND_GEN`: Cloud SQL database instance. `EXTERNAL`: A database server that is not managed by Google. This property is read-only; use the `tier` property in the `settings` object to determine the database type.',
        default: undefined,
      }),
    ),
    connectionName: t.Optional(
      t.String({
        description: 'Connection name of the Cloud SQL instance used in connection strings.',
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time when the instance was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
        readOnly: true,
      }),
    ),
    currentDiskSize: t.Optional(
      t.String({
        description:
          'The current disk usage of the instance in bytes. This property has been deprecated. Use the "cloudsql.googleapis.com/database/disk/bytes_used" metric in Cloud Monitoring API instead. Please see [this announcement](https://groups.google.com/d/msg/google-cloud-sql-announce/I_7-F9EBhT0/BtvFtdFeAgAJ) for details.',
        deprecated: true,
      }),
    ),
    databaseInstalledVersion: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Stores the current database version running on the instance including minor version such as `MYSQL_8_0_18`.',
        readOnly: true,
      }),
    ),
    databaseVersion: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The database engine type and version. The `databaseVersion` field cannot be changed after instance creation.',
          default: undefined,
        },
      ),
    ),
    diskEncryptionConfiguration: t.Optional(DiskEncryptionConfigurationSchema),
    diskEncryptionStatus: t.Optional(DiskEncryptionStatusSchema),
    dnsName: t.ReadonlyOptional(
      t.String({ description: 'Output only. The dns name of the instance.', readOnly: true }),
    ),
    etag: t.Optional(
      t.String({
        description:
          'This field is deprecated and will be removed from a future version of the API. Use the `settings.settingsVersion` field instead.',
      }),
    ),
    failoverReplica: t.Optional(
      t.Object(
        {
          available: t.Optional(
            t.Boolean({
              description:
                'The availability status of the failover replica. A false status indicates that the failover replica is out of sync. The primary instance can only failover to the failover replica when the status is true.',
            }),
          ),
          name: t.Optional(
            t.String({
              description:
                "The name of the failover replica. If specified at instance creation, a failover replica is created for the instance. The name doesn't include the project ID.",
            }),
          ),
        },
        { description: 'The name and status of the failover replica.' },
      ),
    ),
    gceZone: t.Optional(
      t.String({
        description:
          'The Compute Engine zone that the instance is currently serving from. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary zone. WARNING: Changing this might restart the instance.',
      }),
    ),
    instanceType: t.Optional(
      t.UnionEnum(
        [
          'SQL_INSTANCE_TYPE_UNSPECIFIED',
          'CLOUD_SQL_INSTANCE',
          'ON_PREMISES_INSTANCE',
          'READ_REPLICA_INSTANCE',
        ],
        { description: 'The instance type.', default: undefined },
      ),
    ),
    ipAddresses: t.Optional(
      t.Array(IpMappingSchema, { description: 'The assigned IP addresses for the instance.' }),
    ),
    ipv6Address: t.Optional(
      t.String({
        description:
          'The IPv6 address assigned to the instance. (Deprecated) This property was applicable only to First Generation instances.',
        deprecated: true,
      }),
    ),
    kind: t.Optional(t.String({ description: 'This is always `sql#instance`.' })),
    maintenanceVersion: t.Optional(
      t.String({ description: 'The current software version on the instance.' }),
    ),
    masterInstanceName: t.Optional(
      t.String({
        description: 'The name of the instance which will act as primary in the replication setup.',
      }),
    ),
    maxDiskSize: t.Optional(
      t.String({
        description: 'The maximum disk size of the instance in bytes.',
        deprecated: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description: 'Name of the Cloud SQL instance. This does not include the project ID.',
      }),
    ),
    onPremisesConfiguration: t.Optional(OnPremisesConfigurationSchema),
    outOfDiskReport: t.Optional(SqlOutOfDiskReportSchema),
    primaryDnsName: t.ReadonlyOptional(
      t.String({
        description: 'Output only. DEPRECATED: please use write_endpoint instead.',
        readOnly: true,
        deprecated: true,
      }),
    ),
    project: t.Optional(
      t.String({
        description:
          'The project ID of the project containing the Cloud SQL instance. The Google apps domain is prefixed if applicable.',
      }),
    ),
    pscServiceAttachmentLink: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The link to service attachment of PSC instance.',
        readOnly: true,
      }),
    ),
    region: t.Optional(
      t.String({
        description:
          'The geographical region of the Cloud SQL instance. It can be one of the [regions](https://cloud.google.com/sql/docs/mysql/locations#location-r) where Cloud SQL operates: For example, `asia-east1`, `europe-west1`, and `us-central1`. The default value is `us-central1`.',
      }),
    ),
    replicaConfiguration: t.Optional(ReplicaConfigurationSchema),
    replicaNames: t.Optional(t.Array(t.String(), { description: 'The replicas of the instance.' })),
    rootPassword: t.Optional(
      t.String({
        description:
          'Initial root password. Use only on creation. You must set root passwords before you can connect to PostgreSQL instances.',
      }),
    ),
    satisfiesPzs: t.Optional(
      t.Boolean({
        description: 'The status indicating if instance satisfiesPzs. Reserved for future use.',
      }),
    ),
    scheduledMaintenance: t.Optional(SqlScheduledMaintenanceSchema),
    secondaryGceZone: t.Optional(
      t.String({
        description:
          'The Compute Engine zone that the failover instance is currently serving from for a regional instance. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary/failover zone.',
      }),
    ),
    selfLink: t.Optional(t.String({ description: 'The URI of this resource.' })),
    serverCaCert: t.Optional(SslCertSchema),
    serviceAccountEmailAddress: t.Optional(
      t.String({
        description:
          'The service account email address assigned to the instance.\\This property is read-only.',
      }),
    ),
    settings: t.Optional(SettingsSchema),
    sqlNetworkArchitecture: t.Optional(
      t.UnionEnum(
        [
          'SQL_NETWORK_ARCHITECTURE_UNSPECIFIED',
          'NEW_NETWORK_ARCHITECTURE',
          'OLD_NETWORK_ARCHITECTURE',
        ],
        { default: undefined },
      ),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
          'SQL_INSTANCE_STATE_UNSPECIFIED',
          'RUNNABLE',
          'SUSPENDED',
          'PENDING_DELETE',
          'PENDING_CREATE',
          'MAINTENANCE',
          'FAILED',
          'ONLINE_MAINTENANCE',
        ],
        { description: 'The current serving state of the Cloud SQL instance.', default: undefined },
      ),
    ),
    suspensionReason: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'SQL_SUSPENSION_REASON_UNSPECIFIED',
            'BILLING_ISSUE',
            'LEGAL_ISSUE',
            'OPERATIONAL_ISSUE',
            'KMS_KEY_ISSUE',
          ],
          { default: undefined },
        ),
        { description: 'If the instance state is SUSPENDED, the reason for the suspension.' },
      ),
    ),
    writeEndpoint: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The dns name of the primary instance in a replication group.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A Cloud SQL instance resource.' },
)

export const DatabasesListResponseSchema = t.Object(
  {
    items: t.Optional(
      t.Array(DatabaseSchema, { description: 'List of database resources in the instance.' }),
    ),
    kind: t.Optional(t.String({ description: 'This is always `sql#databasesList`.' })),
  },
  { description: 'Database list response.' },
)

export const DemoteContextSchema = t.Object(
  {
    kind: t.Optional(t.String({ description: 'This is always `sql#demoteContext`.' })),
    sourceRepresentativeInstanceName: t.Optional(
      t.String({
        description:
          'Required. The name of the instance which acts as the on-premises primary instance in the replication setup.',
      }),
    ),
  },
  {
    description:
      'This context is used to demote an existing standalone instance to be a Cloud SQL read replica for an external database server.',
  },
)

export const DemoteMasterMySqlReplicaConfigurationSchema = t.Object(
  {
    caCertificate: t.Optional(
      t.String({ description: "PEM representation of the trusted CA's x509 certificate." }),
    ),
    clientCertificate: t.Optional(
      t.String({ description: "PEM representation of the replica's x509 certificate." }),
    ),
    clientKey: t.Optional(
      t.String({
        description:
          "PEM representation of the replica's private key. The corresponsing public key is encoded in the client's certificate. The format of the replica's private key can be either PKCS #1 or PKCS #8.",
      }),
    ),
    kind: t.Optional(
      t.String({ description: 'This is always `sql#demoteMasterMysqlReplicaConfiguration`.' }),
    ),
    password: t.Optional(t.String({ description: 'The password for the replication connection.' })),
    username: t.Optional(t.String({ description: 'The username for the replication connection.' })),
  },
  { description: 'Read-replica configuration specific to MySQL databases.' },
)

export const DemoteMasterConfigurationSchema = t.Object(
  {
    kind: t.Optional(t.String({ description: 'This is always `sql#demoteMasterConfiguration`.' })),
    mysqlReplicaConfiguration: t.Optional(DemoteMasterMySqlReplicaConfigurationSchema),
  },
  { description: 'Read-replica configuration for connecting to the on-premises primary instance.' },
)

export const DemoteMasterContextSchema = t.Object(
  {
    kind: t.Optional(t.String({ description: 'This is always `sql#demoteMasterContext`.' })),
    masterInstanceName: t.Optional(
      t.String({
        description:
          'The name of the instance which will act as on-premises primary instance in the replication setup.',
      }),
    ),
    replicaConfiguration: t.Optional(DemoteMasterConfigurationSchema),
    skipReplicationSetup: t.Optional(
      t.Boolean({ description: 'Flag to skip replication setup on the instance.' }),
    ),
    verifyGtidConsistency: t.Optional(
      t.Boolean({
        description:
          'Verify the GTID consistency for demote operation. Default value: `True`. Setting this flag to `false` enables you to bypass the GTID consistency check between on-premises primary instance and Cloud SQL instance during the demotion operation but also exposes you to the risk of future replication failures. Change the value only if you know the reason for the GTID divergence and are confident that doing so will not cause any replication issues.',
      }),
    ),
  },
  { description: 'Database instance demote primary instance context.' },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const ExportContextSchema = t.Object(
  {
    bakExportOptions: t.Optional(
      t.Object(
        {
          bakType: t.Optional(
            t.UnionEnum(['BAK_TYPE_UNSPECIFIED', 'FULL', 'DIFF', 'TLOG'], {
              description: 'Type of this bak file will be export, FULL or DIFF, SQL Server only',
              default: undefined,
            }),
          ),
          copyOnly: t.Optional(
            t.Boolean({
              description: 'Deprecated: copy_only is deprecated. Use differential_base instead',
              deprecated: true,
            }),
          ),
          differentialBase: t.Optional(
            t.Boolean({
              description:
                'Whether or not the backup can be used as a differential base copy_only backup can not be served as differential base',
            }),
          ),
          stripeCount: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description:
                'Option for specifying how many stripes to use for the export. If blank, and the value of the striped field is true, the number of stripes is automatically chosen.',
            }),
          ),
          striped: t.Optional(
            t.Boolean({ description: 'Whether or not the export should be striped.' }),
          ),
        },
        { description: 'Options for exporting BAK files (SQL Server-only)' },
      ),
    ),
    csvExportOptions: t.Optional(
      t.Object(
        {
          escapeCharacter: t.Optional(
            t.String({
              description:
                'Specifies the character that should appear before a data character that needs to be escaped.',
            }),
          ),
          fieldsTerminatedBy: t.Optional(
            t.String({
              description:
                'Specifies the character that separates columns within each row (line) of the file.',
            }),
          ),
          linesTerminatedBy: t.Optional(
            t.String({
              description:
                'This is used to separate lines. If a line does not contain all fields, the rest of the columns are set to their default values.',
            }),
          ),
          quoteCharacter: t.Optional(
            t.String({
              description:
                'Specifies the quoting character to be used when a data value is quoted.',
            }),
          ),
          selectQuery: t.Optional(
            t.String({ description: 'The select query used to extract the data.' }),
          ),
        },
        {
          description:
            'Options for exporting data as CSV. `MySQL` and `PostgreSQL` instances only.',
        },
      ),
    ),
    databases: t.Optional(
      t.Array(t.String(), {
        description:
          'Databases to be exported. `MySQL instances:` If `fileType` is `SQL` and no database is specified, all databases are exported, except for the `mysql` system database. If `fileType` is `CSV`, you can specify one database, either by using this property or by using the `csvExportOptions.selectQuery` property, which takes precedence over this property. `PostgreSQL instances:` You must specify one database to be exported. If `fileType` is `CSV`, this database must match the one specified in the `csvExportOptions.selectQuery` property. `SQL Server instances:` You must specify one database to be exported, and the `fileType` must be `BAK`.',
      }),
    ),
    fileType: t.Optional(
      t.UnionEnum(['SQL_FILE_TYPE_UNSPECIFIED', 'SQL', 'CSV', 'BAK'], {
        description: 'The file type for the specified uri.',
        default: undefined,
      }),
    ),
    kind: t.Optional(t.String({ description: 'This is always `sql#exportContext`.' })),
    offload: t.Optional(t.Boolean({ description: 'Option for export offload.' })),
    sqlExportOptions: t.Optional(
      t.Object(
        {
          mysqlExportOptions: t.Optional(
            t.Object(
              {
                masterData: t.Optional(
                  t.Integer({
                    format: 'int32',
                    minimum: -2147483648,
                    maximum: 2147483647,
                    description:
                      'Option to include SQL statement required to set up replication. If set to `1`, the dump file includes a CHANGE MASTER TO statement with the binary log coordinates, and --set-gtid-purged is set to ON. If set to `2`, the CHANGE MASTER TO statement is written as a SQL comment and has no effect. If set to any value other than `1`, --set-gtid-purged is set to OFF.',
                  }),
                ),
              },
              { description: 'Options for exporting from MySQL.' },
            ),
          ),
          parallel: t.Optional(
            t.Boolean({ description: 'Optional. Whether or not the export should be parallel.' }),
          ),
          schemaOnly: t.Optional(t.Boolean({ description: 'Export only schemas.' })),
          tables: t.Optional(
            t.Array(t.String(), {
              description:
                'Tables to export, or that were exported, from the specified database. If you specify tables, specify one and only one database. For PostgreSQL instances, you can specify only one table.',
            }),
          ),
          threads: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Optional. The number of threads to use for parallel export.',
            }),
          ),
        },
        { description: 'Options for exporting data as SQL statements.' },
      ),
    ),
    uri: t.Optional(
      t.String({
        description:
          'The path to the file in Google Cloud Storage where the export will be stored. The URI is in the form `gs://bucketName/fileName`. If the file already exists, the request succeeds, but the operation fails. If `fileType` is `SQL` and the filename ends with .gz, the contents are compressed.',
      }),
    ),
  },
  { description: 'Database instance export context.' },
)

export const FailoverContextSchema = t.Object(
  {
    kind: t.Optional(t.String({ description: 'This is always `sql#failoverContext`.' })),
    settingsVersion: t.Optional(
      t.String({
        description:
          "The current settings version of this instance. Request will be rejected if this version doesn't match the current settings version.",
      }),
    ),
  },
  { description: 'Database instance failover context.' },
)

export const FlagSchema = t.Object(
  {
    allowedIntValues: t.Optional(
      t.Array(t.String(), {
        description:
          'Use this field if only certain integers are accepted. Can be combined with min_value and max_value to add additional values.',
      }),
    ),
    allowedStringValues: t.Optional(
      t.Array(t.String(), {
        description: 'For `STRING` flags, a list of strings that the value can be set to.',
      }),
    ),
    appliesTo: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        {
          description:
            'The database version this flag applies to. Can be MySQL instances: `MYSQL_8_0`, `MYSQL_8_0_18`, `MYSQL_8_0_26`, `MYSQL_5_7`, or `MYSQL_5_6`. PostgreSQL instances: `POSTGRES_9_6`, `POSTGRES_10`, `POSTGRES_11` or `POSTGRES_12`. SQL Server instances: `SQLSERVER_2017_STANDARD`, `SQLSERVER_2017_ENTERPRISE`, `SQLSERVER_2017_EXPRESS`, `SQLSERVER_2017_WEB`, `SQLSERVER_2019_STANDARD`, `SQLSERVER_2019_ENTERPRISE`, `SQLSERVER_2019_EXPRESS`, or `SQLSERVER_2019_WEB`. See [the complete list](/sql/docs/mysql/admin-api/rest/v1/SqlDatabaseVersion).',
        },
      ),
    ),
    inBeta: t.Optional(
      t.Boolean({ description: 'Whether or not the flag is considered in beta.' }),
    ),
    kind: t.Optional(t.String({ description: 'This is always `sql#flag`.' })),
    maxValue: t.Optional(
      t.String({ description: 'For `INTEGER` flags, the maximum allowed value.' }),
    ),
    minValue: t.Optional(
      t.String({ description: 'For `INTEGER` flags, the minimum allowed value.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'This is the name of the flag. Flag names always use underscores, not hyphens, for example: `max_allowed_packet`',
      }),
    ),
    requiresRestart: t.Optional(
      t.Boolean({
        description:
          'Indicates whether changing this flag will trigger a database restart. Only applicable to Second Generation instances.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'SQL_FLAG_TYPE_UNSPECIFIED',
          'BOOLEAN',
          'STRING',
          'INTEGER',
          'NONE',
          'MYSQL_TIMEZONE_OFFSET',
          'FLOAT',
          'REPEATED_STRING',
        ],
        {
          description:
            'The type of the flag. Flags are typed to being `BOOLEAN`, `STRING`, `INTEGER` or `NONE`. `NONE` is used for flags that do not take a value, such as `skip_grant_tables`.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'A flag resource.' },
)

export const FlagsListResponseSchema = t.Object(
  {
    items: t.Optional(t.Array(FlagSchema, { description: 'List of flags.' })),
    kind: t.Optional(t.String({ description: 'This is always `sql#flagsList`.' })),
  },
  { description: 'Flags list response.' },
)

export const GenerateEphemeralCertRequestSchema = t.Object(
  {
    access_token: t.Optional(
      t.String({ description: 'Optional. Access token to include in the signed certificate.' }),
    ),
    public_key: t.Optional(
      t.String({ description: 'PEM encoded public key to include in the signed certificate.' }),
    ),
    readTime: t.Optional(
      t.String({
        description:
          'Optional. Optional snapshot read timestamp to trade freshness for performance.',
      }),
    ),
    validDuration: t.Optional(
      t.String({ description: 'Optional. If set, it will contain the cert valid duration.' }),
    ),
  },
  { description: 'Ephemeral certificate creation request.' },
)

export const GenerateEphemeralCertResponseSchema = t.Object(
  { ephemeralCert: t.Optional(SslCertSchema) },
  { description: 'Ephemeral certificate creation request.' },
)

export const ImportContextSchema = t.Object(
  {
    bakImportOptions: t.Optional(
      t.Object(
        {
          bakType: t.Optional(
            t.UnionEnum(['BAK_TYPE_UNSPECIFIED', 'FULL', 'DIFF', 'TLOG'], {
              description: 'Type of the bak content, FULL or DIFF',
              default: undefined,
            }),
          ),
          encryptionOptions: t.Optional(
            t.Object({
              certPath: t.Optional(
                t.String({
                  description:
                    'Path to the Certificate (.cer) in Cloud Storage, in the form `gs://bucketName/fileName`. The instance must have write permissions to the bucket and read access to the file.',
                }),
              ),
              pvkPassword: t.Optional(
                t.String({ description: 'Password that encrypts the private key' }),
              ),
              pvkPath: t.Optional(
                t.String({
                  description:
                    'Path to the Certificate Private Key (.pvk) in Cloud Storage, in the form `gs://bucketName/fileName`. The instance must have write permissions to the bucket and read access to the file.',
                }),
              ),
            }),
          ),
          noRecovery: t.Optional(
            t.Boolean({
              description:
                'Whether or not the backup importing will restore database with NORECOVERY option Applies only to Cloud SQL for SQL Server.',
            }),
          ),
          recoveryOnly: t.Optional(
            t.Boolean({
              description:
                'Whether or not the backup importing request will just bring database online without downloading Bak content only one of "no_recovery" and "recovery_only" can be true otherwise error will return. Applies only to Cloud SQL for SQL Server.',
            }),
          ),
          stopAt: t.Optional(
            t.String({
              description:
                'Optional. The timestamp when the import should stop. This timestamp is in the [RFC 3339](https://tools.ietf.org/html/rfc3339) format (for example, `2023-10-01T16:19:00.094`). This field is equivalent to the STOPAT keyword and applies to Cloud SQL for SQL Server only.',
            }),
          ),
          stopAtMark: t.Optional(
            t.String({
              description:
                'Optional. The marked transaction where the import should stop. This field is equivalent to the STOPATMARK keyword and applies to Cloud SQL for SQL Server only.',
            }),
          ),
          striped: t.Optional(
            t.Boolean({
              description:
                'Whether or not the backup set being restored is striped. Applies only to Cloud SQL for SQL Server.',
            }),
          ),
        },
        { description: 'Import parameters specific to SQL Server .BAK files' },
      ),
    ),
    csvImportOptions: t.Optional(
      t.Object(
        {
          columns: t.Optional(
            t.Array(t.String(), {
              description:
                'The columns to which CSV data is imported. If not specified, all columns of the database table are loaded with CSV data.',
            }),
          ),
          escapeCharacter: t.Optional(
            t.String({
              description:
                'Specifies the character that should appear before a data character that needs to be escaped.',
            }),
          ),
          fieldsTerminatedBy: t.Optional(
            t.String({
              description:
                'Specifies the character that separates columns within each row (line) of the file.',
            }),
          ),
          linesTerminatedBy: t.Optional(
            t.String({
              description:
                'This is used to separate lines. If a line does not contain all fields, the rest of the columns are set to their default values.',
            }),
          ),
          quoteCharacter: t.Optional(
            t.String({
              description:
                'Specifies the quoting character to be used when a data value is quoted.',
            }),
          ),
          table: t.Optional(t.String({ description: 'The table to which CSV data is imported.' })),
        },
        { description: 'Options for importing data as CSV.' },
      ),
    ),
    database: t.Optional(
      t.String({
        description:
          'The target database for the import. If `fileType` is `SQL`, this field is required only if the import file does not specify a database, and is overridden by any database specification in the import file. If `fileType` is `CSV`, one database must be specified.',
      }),
    ),
    fileType: t.Optional(
      t.UnionEnum(['SQL_FILE_TYPE_UNSPECIFIED', 'SQL', 'CSV', 'BAK'], {
        description:
          'The file type for the specified uri.\\`SQL`: The file contains SQL statements. \\`CSV`: The file contains CSV data.',
        default: undefined,
      }),
    ),
    importUser: t.Optional(
      t.String({
        description: 'The PostgreSQL user for this import operation. PostgreSQL instances only.',
      }),
    ),
    kind: t.Optional(t.String({ description: 'This is always `sql#importContext`.' })),
    uri: t.Optional(
      t.String({
        description:
          'Path to the import file in Cloud Storage, in the form `gs://bucketName/fileName`. Compressed gzip files (.gz) are supported when `fileType` is `SQL`. The instance must have write permissions to the bucket and read access to the file.',
      }),
    ),
  },
  { description: 'Database instance import context.' },
)

export const InstancesCloneRequestSchema = t.Object(
  { cloneContext: t.Optional(CloneContextSchema) },
  { description: 'Database instance clone request.' },
)

export const InstancesDemoteMasterRequestSchema = t.Object(
  { demoteMasterContext: t.Optional(DemoteMasterContextSchema) },
  { description: 'Database demote primary instance request.' },
)

export const InstancesDemoteRequestSchema = t.Object(
  { demoteContext: t.Optional(DemoteContextSchema) },
  {
    description:
      'This request is used to demote an existing standalone instance to be a Cloud SQL read replica for an external database server.',
  },
)

export const InstancesExportRequestSchema = t.Object(
  { exportContext: t.Optional(ExportContextSchema) },
  { description: 'Database instance export request.' },
)

export const InstancesFailoverRequestSchema = t.Object(
  { failoverContext: t.Optional(FailoverContextSchema) },
  { description: 'Instance failover request.' },
)

export const InstancesImportRequestSchema = t.Object(
  { importContext: t.Optional(ImportContextSchema) },
  { description: 'Database instance import request.' },
)

export const InstancesListResponseSchema = t.Object(
  {
    items: t.Optional(
      t.Array(DatabaseInstanceSchema, { description: 'List of database instance resources.' }),
    ),
    kind: t.Optional(t.String({ description: 'This is always `sql#instancesList`.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      }),
    ),
    warnings: t.Optional(
      t.Array(ApiWarningSchema, {
        description: 'List of warnings that occurred while handling the request.',
      }),
    ),
  },
  { description: 'Database instances list response.' },
)

export const InstancesListServerCasResponseSchema = t.Object(
  {
    activeVersion: t.Optional(t.String()),
    certs: t.Optional(
      t.Array(SslCertSchema, { description: 'List of server CA certificates for the instance.' }),
    ),
    kind: t.Optional(t.String({ description: 'This is always `sql#instancesListServerCas`.' })),
  },
  { description: 'Instances ListServerCas response.' },
)

export const InstancesReencryptRequestSchema = t.Object(
  { backupReencryptionConfig: t.Optional(BackupReencryptionConfigSchema) },
  { description: 'Database Instance reencrypt request.' },
)

export const RestoreBackupContextSchema = t.Object(
  {
    backupRunId: t.Optional(t.String({ description: 'The ID of the backup run to restore from.' })),
    instanceId: t.Optional(
      t.String({ description: 'The ID of the instance that the backup was taken from.' }),
    ),
    kind: t.Optional(t.String({ description: 'This is always `sql#restoreBackupContext`.' })),
    project: t.Optional(t.String({ description: 'The full project ID of the source instance.' })),
  },
  {
    description:
      'Database instance restore from backup context. Backup context contains source instance id and project id.',
  },
)

export const InstancesRestoreBackupRequestSchema = t.Object(
  { restoreBackupContext: t.Optional(RestoreBackupContextSchema) },
  { description: 'Database instance restore backup request.' },
)

export const RotateServerCaContextSchema = t.Object(
  {
    kind: t.Optional(t.String({ description: 'This is always `sql#rotateServerCaContext`.' })),
    nextVersion: t.Optional(
      t.String({
        description:
          'The fingerprint of the next version to be rotated to. If left unspecified, will be rotated to the most recently added server CA version.',
      }),
    ),
  },
  { description: 'Instance rotate server CA context.' },
)

export const InstancesRotateServerCaRequestSchema = t.Object(
  { rotateServerCaContext: t.Optional(RotateServerCaContextSchema) },
  { description: 'Rotate server CA request.' },
)

export const TruncateLogContextSchema = t.Object(
  {
    kind: t.Optional(t.String({ description: 'This is always `sql#truncateLogContext`.' })),
    logType: t.Optional(
      t.String({
        description:
          'The type of log to truncate. Valid values are `MYSQL_GENERAL_TABLE` and `MYSQL_SLOW_TABLE`.',
      }),
    ),
  },
  { description: 'Database Instance truncate log context.' },
)

export const InstancesTruncateLogRequestSchema = t.Object(
  { truncateLogContext: t.Optional(TruncateLogContextSchema) },
  { description: 'Instance truncate log request.' },
)

export const SyncFlagsSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The name of the flag.' })),
    value: t.Optional(
      t.String({
        description:
          "The value of the flag. This field must be omitted if the flag doesn't take a value.",
      }),
    ),
  },
  {
    description:
      'Initial sync flags for certain Cloud SQL APIs. Currently used for the MySQL external server initial dump.',
  },
)

export const MySqlSyncConfigSchema = t.Object(
  {
    initialSyncFlags: t.Optional(
      t.Array(SyncFlagsSchema, { description: 'Flags to use for the initial dump.' }),
    ),
  },
  { description: 'MySQL-specific external server sync settings.' },
)

export const OperationErrorsSchema = t.Object(
  {
    errors: t.Optional(
      t.Array(OperationErrorSchema, {
        description: 'The list of errors encountered while processing this operation.',
      }),
    ),
    kind: t.Optional(t.String({ description: 'This is always `sql#operationErrors`.' })),
  },
  { description: 'Database instance operation errors list wrapper.' },
)

export const OperationSchema = t.Object(
  {
    apiWarning: t.Optional(ApiWarningSchema),
    backupContext: t.Optional(BackupContextSchema),
    endTime: t.Optional(
      t.String({
        description:
          'The time this operation finished in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      }),
    ),
    error: t.Optional(OperationErrorsSchema),
    exportContext: t.Optional(ExportContextSchema),
    importContext: t.Optional(ImportContextSchema),
    insertTime: t.Optional(
      t.String({
        description:
          'The time this operation was enqueued in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      }),
    ),
    kind: t.Optional(t.String({ description: 'This is always `sql#operation`.' })),
    name: t.Optional(
      t.String({
        description:
          'An identifier that uniquely identifies the operation. You can use this identifier to retrieve the Operations resource that has information about the operation.',
      }),
    ),
    operationType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The type of the operation. Valid values are: * `CREATE` * `DELETE` * `UPDATE` * `RESTART` * `IMPORT` * `EXPORT` * `BACKUP_VOLUME` * `RESTORE_VOLUME` * `CREATE_USER` * `DELETE_USER` * `CREATE_DATABASE` * `DELETE_DATABASE`',
          default: undefined,
        },
      ),
    ),
    selfLink: t.Optional(t.String({ description: 'The URI of this resource.' })),
    startTime: t.Optional(
      t.String({
        description:
          'The time this operation actually started in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['SQL_OPERATION_STATUS_UNSPECIFIED', 'PENDING', 'RUNNING', 'DONE'], {
        description: 'The status of an operation.',
        default: undefined,
      }),
    ),
    targetId: t.Optional(
      t.String({ description: 'Name of the database instance related to this operation.' }),
    ),
    targetLink: t.Optional(t.String()),
    targetProject: t.Optional(
      t.String({ description: 'The project ID of the target instance related to this operation.' }),
    ),
    user: t.Optional(
      t.String({ description: 'The email address of the user who initiated this operation.' }),
    ),
  },
  {
    description:
      'An Operation resource. For successful operations that return an Operation resource, only the fields relevant to the operation are populated in the resource.',
  },
)

export const OperationMetadataSchema = t.Object(
  {
    apiVersion: t.ReadonlyOptional(
      t.String({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      }),
    ),
    cancelRequested: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the operation was created.', readOnly: true }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    statusDetail: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      }),
    ),
    target: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      }),
    ),
    verb: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Represents the metadata of the long-running operation.' },
)

export const OperationsListResponseSchema = t.Object(
  {
    items: t.Optional(t.Array(OperationSchema, { description: 'List of operation resources.' })),
    kind: t.Optional(t.String({ description: 'This is always `sql#operationsList`.' })),
    nextPageToken: t.Optional(
      t.String({
        description:
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      }),
    ),
  },
  { description: 'Operations list response.' },
)

export const PasswordStatusSchema = t.Object(
  {
    locked: t.Optional(t.Boolean({ description: 'If true, user does not have login privileges.' })),
    passwordExpirationTime: t.Optional(
      t.String({ description: 'The expiration time of the current password.' }),
    ),
  },
  { description: 'Read-only password status.' },
)

export const PerformDiskShrinkContextSchema = t.Object(
  {
    targetSizeGb: t.Optional(
      t.String({ description: 'The target disk shrink size in GigaBytes.' }),
    ),
  },
  { description: 'Perform disk shrink context.' },
)

export const RescheduleSchema = t.Object({
  rescheduleType: t.Optional(
    t.UnionEnum(
      ['RESCHEDULE_TYPE_UNSPECIFIED', 'IMMEDIATE', 'NEXT_AVAILABLE_WINDOW', 'SPECIFIC_TIME'],
      { description: 'Required. The type of the reschedule.', default: undefined },
    ),
  ),
  scheduleTime: t.Optional(
    t.String({
      description:
        'Optional. Timestamp when the maintenance shall be rescheduled to if reschedule_type=SPECIFIC_TIME, in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
    }),
  ),
})

export const SqlExternalSyncSettingErrorSchema = t.Object(
  {
    detail: t.Optional(
      t.String({ description: 'Additional information about the error encountered.' }),
    ),
    kind: t.Optional(
      t.String({
        description: 'Can be `sql#externalSyncSettingError` or `sql#externalSyncSettingWarning`.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Identifies the specific error that occurred.', default: undefined },
      ),
    ),
  },
  { description: 'External primary instance migration setting error/warning.' },
)

export const SqlInstancesGetDiskShrinkConfigResponseSchema = t.Object(
  {
    kind: t.Optional(t.String({ description: 'This is always `sql#getDiskShrinkConfig`.' })),
    message: t.Optional(t.String({ description: 'Additional message to customers.' })),
    minimalTargetSizeGb: t.Optional(
      t.String({ description: 'The minimum size to which a disk can be shrunk in GigaBytes.' }),
    ),
  },
  { description: 'Instance get disk shrink config response.' },
)

export const SqlInstancesGetLatestRecoveryTimeResponseSchema = t.Object(
  {
    kind: t.Optional(t.String({ description: 'This is always `sql#getLatestRecoveryTime`.' })),
    latestRecoveryTime: t.Optional(
      t.String({
        description: 'Timestamp, identifies the latest recovery time of the source instance.',
      }),
    ),
  },
  { description: 'Instance get latest recovery time response.' },
)

export const SqlInstancesRescheduleMaintenanceRequestBodySchema = t.Object(
  { reschedule: t.Optional(RescheduleSchema) },
  { description: 'Reschedule options for maintenance windows.' },
)

export const SqlInstancesResetReplicaSizeRequestSchema = t.Object(
  {},
  { description: 'Instance reset replica size request.' },
)

export const SqlInstancesStartExternalSyncRequestSchema = t.Object(
  {
    mysqlSyncConfig: t.Optional(MySqlSyncConfigSchema),
    skipVerification: t.Optional(
      t.Boolean({ description: 'Whether to skip the verification step (VESS).' }),
    ),
    syncMode: t.Optional(
      t.UnionEnum(['EXTERNAL_SYNC_MODE_UNSPECIFIED', 'ONLINE', 'OFFLINE'], {
        description: 'External sync mode.',
        default: undefined,
      }),
    ),
    syncParallelLevel: t.Optional(
      t.UnionEnum(['EXTERNAL_SYNC_PARALLEL_LEVEL_UNSPECIFIED', 'MIN', 'OPTIMAL', 'MAX'], {
        description:
          'Optional. Parallel level for initial data sync. Currently only applicable for MySQL.',
        default: undefined,
      }),
    ),
  },
  { description: 'Instance start external sync request.' },
)

export const SqlInstancesVerifyExternalSyncSettingsRequestSchema = t.Object(
  {
    mysqlSyncConfig: t.Optional(MySqlSyncConfigSchema),
    syncMode: t.Optional(
      t.UnionEnum(['EXTERNAL_SYNC_MODE_UNSPECIFIED', 'ONLINE', 'OFFLINE'], {
        description: 'External sync mode',
        default: undefined,
      }),
    ),
    verifyConnectionOnly: t.Optional(
      t.Boolean({ description: 'Flag to enable verifying connection only' }),
    ),
    verifyReplicationOnly: t.Optional(
      t.Boolean({
        description: 'Optional. Flag to verify settings required by replication setup only',
      }),
    ),
  },
  { description: 'Instance verify external sync settings request.' },
)

export const SqlInstancesVerifyExternalSyncSettingsResponseSchema = t.Object(
  {
    errors: t.Optional(
      t.Array(SqlExternalSyncSettingErrorSchema, { description: 'List of migration violations.' }),
    ),
    kind: t.Optional(t.String({ description: 'This is always `sql#migrationSettingErrorList`.' })),
    warnings: t.Optional(
      t.Array(SqlExternalSyncSettingErrorSchema, { description: 'List of migration warnings.' }),
    ),
  },
  { description: 'Instance verify external sync settings response.' },
)

export const SqlServerUserDetailsSchema = t.Object(
  {
    disabled: t.Optional(t.Boolean({ description: 'If the user has been disabled' })),
    serverRoles: t.Optional(t.Array(t.String(), { description: 'The server roles for this user' })),
  },
  { description: 'Represents a Sql Server user on the Cloud SQL instance.' },
)

export const SslCertDetailSchema = t.Object(
  {
    certInfo: t.Optional(SslCertSchema),
    certPrivateKey: t.Optional(
      t.String({
        description:
          'The private key for the client cert, in pem format. Keep private in order to protect your security.',
      }),
    ),
  },
  { description: 'SslCertDetail.' },
)

export const SslCertsCreateEphemeralRequestSchema = t.Object(
  {
    access_token: t.Optional(
      t.String({ description: 'Access token to include in the signed certificate.' }),
    ),
    public_key: t.Optional(
      t.String({ description: 'PEM encoded public key to include in the signed certificate.' }),
    ),
  },
  { description: 'SslCerts create ephemeral certificate request.' },
)

export const SslCertsInsertRequestSchema = t.Object(
  {
    commonName: t.Optional(
      t.String({
        description:
          'User supplied name. Must be a distinct name from the other certificates for this instance.',
      }),
    ),
  },
  { description: 'SslCerts insert request.' },
)

export const SslCertsInsertResponseSchema = t.Object(
  {
    clientCert: t.Optional(SslCertDetailSchema),
    kind: t.Optional(t.String({ description: 'This is always `sql#sslCertsInsert`.' })),
    operation: t.Optional(OperationSchema),
    serverCaCert: t.Optional(SslCertSchema),
  },
  { description: 'SslCert insert response.' },
)

export const SslCertsListResponseSchema = t.Object(
  {
    items: t.Optional(
      t.Array(SslCertSchema, { description: 'List of client certificates for the instance.' }),
    ),
    kind: t.Optional(t.String({ description: 'This is always `sql#sslCertsList`.' })),
  },
  { description: 'SslCerts list response.' },
)

export const TierSchema = t.Object(
  {
    DiskQuota: t.Optional(
      t.String({ description: 'The maximum disk size of this tier in bytes.' }),
    ),
    RAM: t.Optional(t.String({ description: 'The maximum RAM usage of this tier in bytes.' })),
    kind: t.Optional(t.String({ description: 'This is always `sql#tier`.' })),
    region: t.Optional(
      t.Array(t.String(), { description: 'The applicable regions for this tier.' }),
    ),
    tier: t.Optional(
      t.String({
        description:
          'An identifier for the machine type, for example, `db-custom-1-3840`. For related information, see [Pricing](/sql/pricing).',
      }),
    ),
  },
  { description: 'A Google Cloud SQL service tier resource.' },
)

export const TiersListResponseSchema = t.Object(
  {
    items: t.Optional(t.Array(TierSchema, { description: 'List of tiers.' })),
    kind: t.Optional(t.String({ description: 'This is always `sql#tiersList`.' })),
  },
  { description: 'Tiers list response.' },
)

export const UserPasswordValidationPolicySchema = t.Object(
  {
    allowedFailedAttempts: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of failed login attempts allowed before user get locked.',
      }),
    ),
    enableFailedAttemptsCheck: t.Optional(
      t.Boolean({ description: 'If true, failed login attempts check will be enabled.' }),
    ),
    enablePasswordVerification: t.Optional(
      t.Boolean({
        description:
          'If true, the user must specify the current password before changing the password. This flag is supported only for MySQL.',
      }),
    ),
    passwordExpirationDuration: t.Optional(
      t.String({ description: 'Expiration duration after password is updated.' }),
    ),
    status: t.ReadonlyOptional(PasswordStatusSchema),
  },
  { description: 'User level password validation policy.' },
)

export const UserSchema = t.Object(
  {
    dualPasswordType: t.Optional(
      t.UnionEnum(
        [
          'DUAL_PASSWORD_TYPE_UNSPECIFIED',
          'NO_MODIFY_DUAL_PASSWORD',
          'NO_DUAL_PASSWORD',
          'DUAL_PASSWORD',
        ],
        { description: 'Dual password status for the user.', default: undefined },
      ),
    ),
    etag: t.Optional(
      t.String({
        description:
          'This field is deprecated and will be removed from a future version of the API.',
      }),
    ),
    host: t.Optional(
      t.String({
        description:
          "Optional. The host from which the user can connect. For `insert` operations, host defaults to an empty string. For `update` operations, host is specified as part of the request URL. The host name cannot be updated after insertion. For a MySQL instance, it's required; for a PostgreSQL or SQL Server instance, it's optional.",
      }),
    ),
    instance: t.Optional(
      t.String({
        description:
          'The name of the Cloud SQL instance. This does not include the project ID. Can be omitted for `update` because it is already specified on the URL.',
      }),
    ),
    kind: t.Optional(t.String({ description: 'This is always `sql#user`.' })),
    name: t.Optional(
      t.String({
        description:
          'The name of the user in the Cloud SQL instance. Can be omitted for `update` because it is already specified in the URL.',
      }),
    ),
    password: t.Optional(t.String({ description: 'The password for the user.' })),
    passwordPolicy: t.Optional(UserPasswordValidationPolicySchema),
    project: t.Optional(
      t.String({
        description:
          'The project ID of the project containing the Cloud SQL database. The Google apps domain is prefixed if applicable. Can be omitted for `update` because it is already specified on the URL.',
      }),
    ),
    sqlserverUserDetails: t.Optional(SqlServerUserDetailsSchema),
    type: t.Optional(
      t.UnionEnum(
        [
          'BUILT_IN',
          'CLOUD_IAM_USER',
          'CLOUD_IAM_SERVICE_ACCOUNT',
          'CLOUD_IAM_GROUP',
          'CLOUD_IAM_GROUP_USER',
          'CLOUD_IAM_GROUP_SERVICE_ACCOUNT',
        ],
        {
          description:
            "The user type. It determines the method to authenticate the user during login. The default is the database's built-in user type.",
          default: undefined,
        },
      ),
    ),
  },
  { description: 'A Cloud SQL user resource.' },
)

export const UsersListResponseSchema = t.Object(
  {
    items: t.Optional(
      t.Array(UserSchema, { description: 'List of user resources in the instance.' }),
    ),
    kind: t.Optional(t.String({ description: 'This is always `sql#usersList`.' })),
    nextPageToken: t.Optional(t.String({ description: 'Unused.', deprecated: true })),
  },
  { description: 'User list response.' },
)
