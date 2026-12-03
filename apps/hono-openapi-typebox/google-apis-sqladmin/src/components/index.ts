import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AclEntrySchema = Type.Object(
  {
    expirationTime: Type.Optional(
      Type.String({
        description:
          'The time when this access control entry expires in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      }),
    ),
    kind: Type.Optional(Type.String({ description: 'This is always `sql#aclEntry`.' })),
    name: Type.Optional(Type.String({ description: 'Optional. A label to identify this entry.' })),
    value: Type.Optional(
      Type.String({ description: 'The allowlisted value for the access control list.' }),
    ),
  },
  { ref: 'AclEntry', description: 'An entry for an Access Control list.' },
)

export type AclEntry = Static<typeof AclEntrySchema>

export const AdvancedMachineFeaturesSchema = Type.Object(
  {
    threadsPerCore: Type.Optional(
      Type.Integer({ description: 'The number of threads per physical core.' }),
    ),
  },
  {
    ref: 'AdvancedMachineFeatures',
    description: 'Specifies options for controlling advanced machine features.',
  },
)

export type AdvancedMachineFeatures = Static<typeof AdvancedMachineFeaturesSchema>

export const ApiWarningSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('SQL_API_WARNING_CODE_UNSPECIFIED'),
          Type.Literal('REGION_UNREACHABLE'),
          Type.Literal('MAX_RESULTS_EXCEEDS_LIMIT'),
          Type.Literal('COMPROMISED_CREDENTIALS'),
          Type.Literal('INTERNAL_STATE_FAILURE'),
        ],
        { description: 'Code to uniquely identify the warning type.' },
      ),
    ),
    message: Type.Optional(Type.String({ description: 'The warning message.' })),
    region: Type.Optional(
      Type.String({ description: 'The region name for REGION_UNREACHABLE warning.' }),
    ),
  },
  { ref: 'ApiWarning', description: 'An Admin API warning message.' },
)

export type ApiWarning = Static<typeof ApiWarningSchema>

export const BackupRetentionSettingsSchema = Type.Object(
  {
    retainedBackups: Type.Optional(
      Type.Integer({
        description:
          "Depending on the value of retention_unit, this is used to determine if a backup needs to be deleted. If retention_unit is 'COUNT', we will retain this many backups.",
      }),
    ),
    retentionUnit: Type.Optional(
      Type.Union([Type.Literal('RETENTION_UNIT_UNSPECIFIED'), Type.Literal('COUNT')], {
        description: "The unit that 'retained_backups' represents.",
      }),
    ),
  },
  {
    ref: 'BackupRetentionSettings',
    description:
      'We currently only support backup retention by specifying the number of backups we will retain.',
  },
)

export type BackupRetentionSettings = Static<typeof BackupRetentionSettingsSchema>

export const BackupConfigurationSchema = Type.Object(
  {
    backupRetentionSettings: Type.Optional(BackupRetentionSettingsSchema),
    binaryLogEnabled: Type.Optional(
      Type.Boolean({
        description:
          '(MySQL only) Whether binary log is enabled. If backup configuration is disabled, binarylog must be disabled as well.',
      }),
    ),
    enabled: Type.Optional(Type.Boolean({ description: 'Whether this configuration is enabled.' })),
    kind: Type.Optional(Type.String({ description: 'This is always `sql#backupConfiguration`.' })),
    location: Type.Optional(Type.String({ description: 'Location of the backup' })),
    pointInTimeRecoveryEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether point in time recovery is enabled.' }),
    ),
    replicationLogArchivingEnabled: Type.Optional(
      Type.Boolean({ description: 'Reserved for future use.' }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'Start time for the daily backup configuration in UTC timezone in the 24 hour format - `HH:MM`.',
      }),
    ),
    transactionLogRetentionDays: Type.Optional(
      Type.Integer({
        description:
          'The number of days of transaction logs we retain for point in time restore, from 1-7.',
      }),
    ),
  },
  { ref: 'BackupConfiguration', description: 'Database instance backup configuration.' },
)

export type BackupConfiguration = Static<typeof BackupConfigurationSchema>

export const BackupContextSchema = Type.Object(
  {
    backupId: Type.Optional(Type.String({ description: 'The identifier of the backup.' })),
    kind: Type.Optional(Type.String({ description: 'This is always `sql#backupContext`.' })),
  },
  { ref: 'BackupContext', description: 'Backup context.' },
)

export type BackupContext = Static<typeof BackupContextSchema>

export const BackupReencryptionConfigSchema = Type.Object(
  {
    backupLimit: Type.Optional(Type.Integer({ description: 'Backup re-encryption limit' })),
    backupType: Type.Optional(
      Type.Union(
        [
          Type.Literal('BACKUP_TYPE_UNSPECIFIED'),
          Type.Literal('AUTOMATED'),
          Type.Literal('ON_DEMAND'),
        ],
        { description: 'Type of backups users want to re-encrypt.' },
      ),
    ),
  },
  { ref: 'BackupReencryptionConfig', description: 'Backup Reencryption Config' },
)

export type BackupReencryptionConfig = Static<typeof BackupReencryptionConfigSchema>

export const DiskEncryptionConfigurationSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({ description: 'This is always `sql#diskEncryptionConfiguration`.' }),
    ),
    kmsKeyName: Type.Optional(
      Type.String({ description: 'Resource name of KMS key for disk encryption' }),
    ),
  },
  {
    ref: 'DiskEncryptionConfiguration',
    description: 'Disk encryption configuration for an instance.',
  },
)

export type DiskEncryptionConfiguration = Static<typeof DiskEncryptionConfigurationSchema>

export const DiskEncryptionStatusSchema = Type.Object(
  {
    kind: Type.Optional(Type.String({ description: 'This is always `sql#diskEncryptionStatus`.' })),
    kmsKeyVersionName: Type.Optional(
      Type.String({
        description: 'KMS key version used to encrypt the Cloud SQL instance resource',
      }),
    ),
  },
  { ref: 'DiskEncryptionStatus', description: 'Disk encryption status for an instance.' },
)

export type DiskEncryptionStatus = Static<typeof DiskEncryptionStatusSchema>

export const OperationErrorSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({ description: 'Identifies the specific error that occurred.' }),
    ),
    kind: Type.Optional(Type.String({ description: 'This is always `sql#operationError`.' })),
    message: Type.Optional(
      Type.String({ description: 'Additional information about the error encountered.' }),
    ),
  },
  { ref: 'OperationError', description: 'Database instance operation error.' },
)

export type OperationError = Static<typeof OperationErrorSchema>

export const BackupRunSchema = Type.Object(
  {
    backupKind: Type.Optional(
      Type.Union(
        [
          Type.Literal('SQL_BACKUP_KIND_UNSPECIFIED'),
          Type.Literal('SNAPSHOT'),
          Type.Literal('PHYSICAL'),
        ],
        { description: 'Specifies the kind of backup, PHYSICAL or DEFAULT_SNAPSHOT.' },
      ),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description of this run, only applicable to on-demand backups.',
      }),
    ),
    diskEncryptionConfiguration: Type.Optional(DiskEncryptionConfigurationSchema),
    diskEncryptionStatus: Type.Optional(DiskEncryptionStatusSchema),
    endTime: Type.Optional(
      Type.String({
        description:
          'The time the backup operation completed in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      }),
    ),
    enqueuedTime: Type.Optional(
      Type.String({
        description:
          'The time the run was enqueued in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      }),
    ),
    error: Type.Optional(OperationErrorSchema),
    id: Type.Optional(
      Type.String({
        description:
          'The identifier for this backup run. Unique only for a specific Cloud SQL instance.',
      }),
    ),
    instance: Type.Optional(Type.String({ description: 'Name of the database instance.' })),
    kind: Type.Optional(Type.String({ description: 'This is always `sql#backupRun`.' })),
    location: Type.Optional(Type.String({ description: 'Location of the backups.' })),
    selfLink: Type.Optional(Type.String({ description: 'The URI of this resource.' })),
    startTime: Type.Optional(
      Type.String({
        description:
          'The time the backup operation actually started in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('SQL_BACKUP_RUN_STATUS_UNSPECIFIED'),
          Type.Literal('ENQUEUED'),
          Type.Literal('OVERDUE'),
          Type.Literal('RUNNING'),
          Type.Literal('FAILED'),
          Type.Literal('SUCCESSFUL'),
          Type.Literal('SKIPPED'),
          Type.Literal('DELETION_PENDING'),
          Type.Literal('DELETION_FAILED'),
          Type.Literal('DELETED'),
        ],
        { description: 'The status of this run.' },
      ),
    ),
    timeZone: Type.Optional(
      Type.String({
        description:
          'Backup time zone to prevent restores to an instance with a different time zone. Now relevant only for SQL Server.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('SQL_BACKUP_RUN_TYPE_UNSPECIFIED'),
          Type.Literal('AUTOMATED'),
          Type.Literal('ON_DEMAND'),
        ],
        {
          description:
            'The type of this run; can be either "AUTOMATED" or "ON_DEMAND" or "FINAL". This field defaults to "ON_DEMAND" and is ignored, when specified for insert requests.',
        },
      ),
    ),
    windowStartTime: Type.Optional(
      Type.String({
        description:
          'The start time of the backup window during which this the backup was attempted in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      }),
    ),
  },
  { ref: 'BackupRun', description: 'A BackupRun resource.' },
)

export type BackupRun = Static<typeof BackupRunSchema>

export const BackupRunsListResponseSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(BackupRunSchema, {
        description: 'A list of backup runs in reverse chronological order of the enqueued time.',
      }),
    ),
    kind: Type.Optional(Type.String({ description: 'This is always `sql#backupRunsList`.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      }),
    ),
  },
  { ref: 'BackupRunsListResponse', description: 'Backup run list results.' },
)

export type BackupRunsListResponse = Static<typeof BackupRunsListResponseSchema>

export const BinLogCoordinatesSchema = Type.Object(
  {
    binLogFileName: Type.Optional(
      Type.String({ description: 'Name of the binary log file for a Cloud SQL instance.' }),
    ),
    binLogPosition: Type.Optional(
      Type.String({ description: 'Position (offset) within the binary log file.' }),
    ),
    kind: Type.Optional(Type.String({ description: 'This is always `sql#binLogCoordinates`.' })),
  },
  { ref: 'BinLogCoordinates', description: 'Binary log coordinates.' },
)

export type BinLogCoordinates = Static<typeof BinLogCoordinatesSchema>

export const CloneContextSchema = Type.Object(
  {
    allocatedIpRange: Type.Optional(
      Type.String({
        description:
          'The name of the allocated ip range for the private ip Cloud SQL instance. For example: "google-managed-services-default". If set, the cloned instance ip will be created in the allocated range. The range name must comply with [RFC 1035](https://tools.ietf.org/html/rfc1035). Specifically, the name must be 1-63 characters long and match the regular expression [a-z]([-a-z0-9]*[a-z0-9])?. Reserved for future use.',
      }),
    ),
    binLogCoordinates: Type.Optional(BinLogCoordinatesSchema),
    databaseNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          '(SQL Server only) Clone only the specified databases from the source instance. Clone all databases if empty.',
      }),
    ),
    destinationInstanceName: Type.Optional(
      Type.String({ description: 'Name of the Cloud SQL instance to be created as a clone.' }),
    ),
    kind: Type.Optional(Type.String({ description: 'This is always `sql#cloneContext`.' })),
    pitrTimestampMs: Type.Optional(Type.String({ description: 'Reserved for future use.' })),
    pointInTime: Type.Optional(
      Type.String({
        description:
          'Timestamp, if specified, identifies the time to which the source instance is cloned.',
      }),
    ),
    preferredZone: Type.Optional(
      Type.String({
        description:
          'Optional. (Point-in-time recovery for PostgreSQL only) Clone to an instance in the specified zone. If no zone is specified, clone to the same zone as the source instance.',
      }),
    ),
  },
  { ref: 'CloneContext', description: 'Database instance clone context.' },
)

export type CloneContext = Static<typeof CloneContextSchema>

export const IpMappingSchema = Type.Object(
  {
    ipAddress: Type.Optional(Type.String({ description: 'The IP address assigned.' })),
    timeToRetire: Type.Optional(
      Type.String({
        description:
          'The due time for this IP to be retired in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`. This field is only available when the IP is scheduled to be retired.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('SQL_IP_ADDRESS_TYPE_UNSPECIFIED'),
          Type.Literal('PRIMARY'),
          Type.Literal('OUTGOING'),
          Type.Literal('PRIVATE'),
          Type.Literal('MIGRATED_1ST_GEN'),
        ],
        {
          description:
            'The type of this IP address. A `PRIMARY` address is a public address that can accept incoming connections. A `PRIVATE` address is a private address that can accept incoming connections. An `OUTGOING` address is the source address of connections originating from the instance, if supported.',
        },
      ),
    ),
  },
  { ref: 'IpMapping', description: 'Database instance IP mapping' },
)

export type IpMapping = Static<typeof IpMappingSchema>

export const SslCertSchema = Type.Object(
  {
    cert: Type.Optional(Type.String({ description: 'PEM representation.' })),
    certSerialNumber: Type.Optional(
      Type.String({ description: 'Serial number, as extracted from the certificate.' }),
    ),
    commonName: Type.Optional(
      Type.String({ description: 'User supplied name. Constrained to [a-zA-Z.-_ ]+.' }),
    ),
    createTime: Type.Optional(
      Type.String({
        description:
          'The time when the certificate was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`',
      }),
    ),
    expirationTime: Type.Optional(
      Type.String({
        description:
          'The time when the certificate expires in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      }),
    ),
    instance: Type.Optional(Type.String({ description: 'Name of the database instance.' })),
    kind: Type.Optional(Type.String({ description: 'This is always `sql#sslCert`.' })),
    selfLink: Type.Optional(Type.String({ description: 'The URI of this resource.' })),
    sha1Fingerprint: Type.Optional(Type.String({ description: 'Sha1 Fingerprint.' })),
  },
  { ref: 'SslCert', description: 'SslCerts Resource' },
)

export type SslCert = Static<typeof SslCertSchema>

export const ConnectSettingsSchema = Type.Object(
  {
    backendType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SQL_BACKEND_TYPE_UNSPECIFIED'),
          Type.Literal('FIRST_GEN'),
          Type.Literal('SECOND_GEN'),
          Type.Literal('EXTERNAL'),
        ],
        {
          description:
            '`SECOND_GEN`: Cloud SQL database instance. `EXTERNAL`: A database server that is not managed by Google. This property is read-only; use the `tier` property in the `settings` object to determine the database type.',
        },
      ),
    ),
    databaseVersion: Type.Optional(
      Type.Union(
        [
          Type.Literal('SQL_DATABASE_VERSION_UNSPECIFIED'),
          Type.Literal('MYSQL_5_1'),
          Type.Literal('MYSQL_5_5'),
          Type.Literal('MYSQL_5_6'),
          Type.Literal('MYSQL_5_7'),
          Type.Literal('SQLSERVER_2017_STANDARD'),
          Type.Literal('SQLSERVER_2017_ENTERPRISE'),
          Type.Literal('SQLSERVER_2017_EXPRESS'),
          Type.Literal('SQLSERVER_2017_WEB'),
          Type.Literal('POSTGRES_9_6'),
          Type.Literal('POSTGRES_10'),
          Type.Literal('POSTGRES_11'),
          Type.Literal('POSTGRES_12'),
          Type.Literal('POSTGRES_13'),
          Type.Literal('POSTGRES_14'),
          Type.Literal('POSTGRES_15'),
          Type.Literal('MYSQL_8_0'),
          Type.Literal('MYSQL_8_0_18'),
          Type.Literal('MYSQL_8_0_26'),
          Type.Literal('MYSQL_8_0_27'),
          Type.Literal('MYSQL_8_0_28'),
          Type.Literal('MYSQL_8_0_29'),
          Type.Literal('MYSQL_8_0_30'),
          Type.Literal('MYSQL_8_0_31'),
          Type.Literal('MYSQL_8_0_32'),
          Type.Literal('MYSQL_8_0_33'),
          Type.Literal('MYSQL_8_0_34'),
          Type.Literal('MYSQL_8_0_35'),
          Type.Literal('MYSQL_8_0_36'),
          Type.Literal('SQLSERVER_2019_STANDARD'),
          Type.Literal('SQLSERVER_2019_ENTERPRISE'),
          Type.Literal('SQLSERVER_2019_EXPRESS'),
          Type.Literal('SQLSERVER_2019_WEB'),
          Type.Literal('SQLSERVER_2022_STANDARD'),
          Type.Literal('SQLSERVER_2022_ENTERPRISE'),
          Type.Literal('SQLSERVER_2022_EXPRESS'),
          Type.Literal('SQLSERVER_2022_WEB'),
        ],
        {
          description:
            'The database engine type and version. The `databaseVersion` field cannot be changed after instance creation. MySQL instances: `MYSQL_8_0`, `MYSQL_5_7` (default), or `MYSQL_5_6`. PostgreSQL instances: `POSTGRES_9_6`, `POSTGRES_10`, `POSTGRES_11`, `POSTGRES_12` (default), `POSTGRES_13`, or `POSTGRES_14`. SQL Server instances: `SQLSERVER_2017_STANDARD` (default), `SQLSERVER_2017_ENTERPRISE`, `SQLSERVER_2017_EXPRESS`, `SQLSERVER_2017_WEB`, `SQLSERVER_2019_STANDARD`, `SQLSERVER_2019_ENTERPRISE`, `SQLSERVER_2019_EXPRESS`, or `SQLSERVER_2019_WEB`.',
        },
      ),
    ),
    dnsName: Type.Optional(Type.String({ description: 'The dns name of the instance.' })),
    ipAddresses: Type.Optional(
      Type.Array(IpMappingSchema, { description: 'The assigned IP addresses for the instance.' }),
    ),
    kind: Type.Optional(Type.String({ description: 'This is always `sql#connectSettings`.' })),
    pscEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether PSC connectivity is enabled for this instance.' }),
    ),
    region: Type.Optional(
      Type.String({
        description:
          'The cloud region for the instance. For example, `us-central1`, `europe-west1`. The region cannot be changed after instance creation.',
      }),
    ),
    serverCaCert: Type.Optional(SslCertSchema),
  },
  { ref: 'ConnectSettings', description: 'Connect settings retrieval response.' },
)

export type ConnectSettings = Static<typeof ConnectSettingsSchema>

export const DataCacheConfigSchema = Type.Object(
  {
    dataCacheEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether data cache is enabled for the instance.' }),
    ),
  },
  { ref: 'DataCacheConfig', description: 'Data cache configurations.' },
)

export type DataCacheConfig = Static<typeof DataCacheConfigSchema>

export const SqlServerDatabaseDetailsSchema = Type.Object(
  {
    compatibilityLevel: Type.Optional(
      Type.Integer({
        description: 'The version of SQL Server with which the database is to be made compatible',
      }),
    ),
    recoveryModel: Type.Optional(
      Type.String({ description: 'The recovery model of a SQL Server database' }),
    ),
  },
  {
    ref: 'SqlServerDatabaseDetails',
    description: 'Represents a Sql Server database on the Cloud SQL instance.',
  },
)

export type SqlServerDatabaseDetails = Static<typeof SqlServerDatabaseDetailsSchema>

export const DatabaseSchema = Type.Object(
  {
    charset: Type.Optional(Type.String({ description: 'The Cloud SQL charset value.' })),
    collation: Type.Optional(Type.String({ description: 'The Cloud SQL collation value.' })),
    etag: Type.Optional(
      Type.String({
        description:
          'This field is deprecated and will be removed from a future version of the API.',
      }),
    ),
    instance: Type.Optional(
      Type.String({
        description: 'The name of the Cloud SQL instance. This does not include the project ID.',
      }),
    ),
    kind: Type.Optional(Type.String({ description: 'This is always `sql#database`.' })),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the database in the Cloud SQL instance. This does not include the project ID or instance name.',
      }),
    ),
    project: Type.Optional(
      Type.String({
        description:
          'The project ID of the project containing the Cloud SQL database. The Google apps domain is prefixed if applicable.',
      }),
    ),
    selfLink: Type.Optional(Type.String({ description: 'The URI of this resource.' })),
    sqlserverDatabaseDetails: Type.Optional(SqlServerDatabaseDetailsSchema),
  },
  { ref: 'Database', description: 'Represents a SQL database on the Cloud SQL instance.' },
)

export type Database = Static<typeof DatabaseSchema>

export const DatabaseFlagsSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The name of the flag. These flags are passed at instance startup, so include both server options and system variables. Flags are specified with underscores, not hyphens. For more information, see [Configuring Database Flags](https://cloud.google.com/sql/docs/mysql/flags) in the Cloud SQL documentation.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          "The value of the flag. Boolean flags are set to `on` for true and `off` for false. This field must be omitted if the flag doesn't take a value.",
      }),
    ),
  },
  { ref: 'DatabaseFlags', description: 'Database flags for Cloud SQL instances.' },
)

export type DatabaseFlags = Static<typeof DatabaseFlagsSchema>

export const InstanceReferenceSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The name of the Cloud SQL instance being referenced. This does not include the project ID.',
      }),
    ),
    project: Type.Optional(
      Type.String({
        description:
          'The project ID of the Cloud SQL instance being referenced. The default is the same project ID as the instance references it.',
      }),
    ),
    region: Type.Optional(
      Type.String({ description: 'The region of the Cloud SQL instance being referenced.' }),
    ),
  },
  { ref: 'InstanceReference', description: 'Reference to another Cloud SQL instance.' },
)

export type InstanceReference = Static<typeof InstanceReferenceSchema>

export const OnPremisesConfigurationSchema = Type.Object(
  {
    caCertificate: Type.Optional(
      Type.String({ description: "PEM representation of the trusted CA's x509 certificate." }),
    ),
    clientCertificate: Type.Optional(
      Type.String({ description: "PEM representation of the replica's x509 certificate." }),
    ),
    clientKey: Type.Optional(
      Type.String({
        description:
          "PEM representation of the replica's private key. The corresponsing public key is encoded in the client's certificate.",
      }),
    ),
    dumpFilePath: Type.Optional(
      Type.String({ description: 'The dump file to create the Cloud SQL replica.' }),
    ),
    hostPort: Type.Optional(
      Type.String({
        description: 'The host and port of the on-premises instance in host:port format',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'This is always `sql#onPremisesConfiguration`.' }),
    ),
    password: Type.Optional(
      Type.String({ description: 'The password for connecting to on-premises instance.' }),
    ),
    sourceInstance: Type.Optional(InstanceReferenceSchema),
    username: Type.Optional(
      Type.String({ description: 'The username for connecting to on-premises instance.' }),
    ),
  },
  { ref: 'OnPremisesConfiguration', description: 'On-premises instance configuration.' },
)

export type OnPremisesConfiguration = Static<typeof OnPremisesConfigurationSchema>

export const SqlOutOfDiskReportSchema = Type.Object(
  {
    sqlMinRecommendedIncreaseSizeGb: Type.Optional(
      Type.Integer({
        description:
          'The minimum recommended increase size in GigaBytes This field is consumed by the frontend * Writers: * the proactive database wellness job for OOD. * Readers:',
      }),
    ),
    sqlOutOfDiskState: Type.Optional(
      Type.Union(
        [
          Type.Literal('SQL_OUT_OF_DISK_STATE_UNSPECIFIED'),
          Type.Literal('NORMAL'),
          Type.Literal('SOFT_SHUTDOWN'),
        ],
        {
          description:
            'This field represents the state generated by the proactive database wellness job for OutOfDisk issues. * Writers: * the proactive database wellness job for OOD. * Readers: * the proactive database wellness job',
        },
      ),
    ),
  },
  {
    ref: 'SqlOutOfDiskReport',
    description: 'This message wraps up the information written by out-of-disk detection job.',
  },
)

export type SqlOutOfDiskReport = Static<typeof SqlOutOfDiskReportSchema>

export const MySqlReplicaConfigurationSchema = Type.Object(
  {
    caCertificate: Type.Optional(
      Type.String({ description: "PEM representation of the trusted CA's x509 certificate." }),
    ),
    clientCertificate: Type.Optional(
      Type.String({ description: "PEM representation of the replica's x509 certificate." }),
    ),
    clientKey: Type.Optional(
      Type.String({
        description:
          "PEM representation of the replica's private key. The corresponsing public key is encoded in the client's certificate.",
      }),
    ),
    connectRetryInterval: Type.Optional(
      Type.Integer({
        description: "Seconds to wait between connect retries. MySQL's default is 60 seconds.",
      }),
    ),
    dumpFilePath: Type.Optional(
      Type.String({
        description:
          'Path to a SQL dump file in Google Cloud Storage from which the replica instance is to be created. The URI is in the form gs://bucketName/fileName. Compressed gzip files (.gz) are also supported. Dumps have the binlog co-ordinates from which replication begins. This can be accomplished by setting --master-data to 1 when using mysqldump.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'This is always `sql#mysqlReplicaConfiguration`.' }),
    ),
    masterHeartbeatPeriod: Type.Optional(
      Type.String({ description: 'Interval in milliseconds between replication heartbeats.' }),
    ),
    password: Type.Optional(
      Type.String({ description: 'The password for the replication connection.' }),
    ),
    sslCipher: Type.Optional(
      Type.String({ description: 'A list of permissible ciphers to use for SSL encryption.' }),
    ),
    username: Type.Optional(
      Type.String({ description: 'The username for the replication connection.' }),
    ),
    verifyServerCertificate: Type.Optional(
      Type.Boolean({
        description:
          "Whether or not to check the primary instance's Common Name value in the certificate that it sends during the SSL handshake.",
      }),
    ),
  },
  {
    ref: 'MySqlReplicaConfiguration',
    description: 'Read-replica configuration specific to MySQL databases.',
  },
)

export type MySqlReplicaConfiguration = Static<typeof MySqlReplicaConfigurationSchema>

export const ReplicaConfigurationSchema = Type.Object(
  {
    cascadableReplica: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Specifies if a SQL Server replica is a cascadable replica. A cascadable replica is a SQL Server cross region replica that supports replica(s) under it.',
      }),
    ),
    failoverTarget: Type.Optional(
      Type.Boolean({
        description:
          'Specifies if the replica is the failover target. If the field is set to `true`, the replica will be designated as a failover replica. In case the primary instance fails, the replica instance will be promoted as the new primary instance. Only one replica can be specified as failover target, and the replica has to be in different zone with the primary instance.',
      }),
    ),
    kind: Type.Optional(Type.String({ description: 'This is always `sql#replicaConfiguration`.' })),
    mysqlReplicaConfiguration: Type.Optional(MySqlReplicaConfigurationSchema),
  },
  {
    ref: 'ReplicaConfiguration',
    description: 'Read-replica configuration for connecting to the primary instance.',
  },
)

export type ReplicaConfiguration = Static<typeof ReplicaConfigurationSchema>

export const SqlScheduledMaintenanceSchema = Type.Object(
  {
    canDefer: Type.Optional(Type.Boolean({ deprecated: true })),
    canReschedule: Type.Optional(
      Type.Boolean({ description: 'If the scheduled maintenance can be rescheduled.' }),
    ),
    scheduleDeadlineTime: Type.Optional(
      Type.String({
        description: 'Maintenance cannot be rescheduled to start beyond this deadline.',
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description: 'The start time of any upcoming scheduled maintenance for this instance.',
      }),
    ),
  },
  { ref: 'SqlScheduledMaintenance', description: 'Any scheduled maintenance for this instance.' },
)

export type SqlScheduledMaintenance = Static<typeof SqlScheduledMaintenanceSchema>

export const SqlActiveDirectoryConfigSchema = Type.Object(
  {
    domain: Type.Optional(
      Type.String({ description: 'The name of the domain (e.g., mydomain.com).' }),
    ),
    kind: Type.Optional(Type.String({ description: 'This is always sql#activeDirectoryConfig.' })),
  },
  {
    ref: 'SqlActiveDirectoryConfig',
    description: 'Active Directory configuration, relevant only for Cloud SQL for SQL Server.',
  },
)

export type SqlActiveDirectoryConfig = Static<typeof SqlActiveDirectoryConfigSchema>

export const DenyMaintenancePeriodSchema = Type.Object(
  {
    endDate: Type.Optional(
      Type.String({
        description:
          '"deny maintenance period" end date. If the year of the end date is empty, the year of the start date also must be empty. In this case, it means the no maintenance interval recurs every year. The date is in format yyyy-mm-dd i.e., 2020-11-01, or mm-dd, i.e., 11-01',
      }),
    ),
    startDate: Type.Optional(
      Type.String({
        description:
          '"deny maintenance period" start date. If the year of the start date is empty, the year of the end date also must be empty. In this case, it means the deny maintenance period recurs every year. The date is in format yyyy-mm-dd i.e., 2020-11-01, or mm-dd, i.e., 11-01',
      }),
    ),
    time: Type.Optional(
      Type.String({
        description:
          'Time in UTC when the "deny maintenance period" starts on start_date and ends on end_date. The time is in format: HH:mm:SS, i.e., 00:00:00',
      }),
    ),
  },
  {
    ref: 'DenyMaintenancePeriod',
    description:
      'Deny maintenance Periods. This specifies a date range during when all CSA rollout will be denied.',
  },
)

export type DenyMaintenancePeriod = Static<typeof DenyMaintenancePeriodSchema>

export const InsightsConfigSchema = Type.Object(
  {
    queryInsightsEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether Query Insights feature is enabled.' }),
    ),
    queryPlansPerMinute: Type.Optional(
      Type.Integer({
        description:
          'Number of query execution plans captured by Insights per minute for all queries combined. Default is 5.',
      }),
    ),
    queryStringLength: Type.Optional(
      Type.Integer({
        description:
          'Maximum query length stored in bytes. Default value: 1024 bytes. Range: 256-4500 bytes. Query length more than this field value will be truncated to this value. When unset, query length will be the default value. Changing query length will restart the database.',
      }),
    ),
    recordApplicationTags: Type.Optional(
      Type.Boolean({
        description: 'Whether Query Insights will record application tags from query when enabled.',
      }),
    ),
    recordClientAddress: Type.Optional(
      Type.Boolean({
        description: 'Whether Query Insights will record client address when enabled.',
      }),
    ),
  },
  {
    ref: 'InsightsConfig',
    description:
      'Insights configuration. This specifies when Cloud SQL Insights feature is enabled and optional configuration.',
  },
)

export type InsightsConfig = Static<typeof InsightsConfigSchema>

export const PscConfigSchema = Type.Object(
  {
    allowedConsumerProjects: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The list of consumer projects that are allow-listed for PSC connections to this instance. This instance can be connected to with PSC from any network in these projects. Each consumer project in this list may be represented by a project number (numeric) or by a project id (alphanumeric).',
      }),
    ),
    pscEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether PSC connectivity is enabled for this instance.' }),
    ),
  },
  { ref: 'PscConfig', description: 'PSC settings for a Cloud SQL instance.' },
)

export type PscConfig = Static<typeof PscConfigSchema>

export const IpConfigurationSchema = Type.Object(
  {
    allocatedIpRange: Type.Optional(
      Type.String({
        description:
          'The name of the allocated ip range for the private ip Cloud SQL instance. For example: "google-managed-services-default". If set, the instance ip will be created in the allocated range. The range name must comply with [RFC 1035](https://tools.ietf.org/html/rfc1035). Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?.`',
      }),
    ),
    authorizedNetworks: Type.Optional(
      Type.Array(AclEntrySchema, {
        description:
          "The list of external networks that are allowed to connect to the instance using the IP. In 'CIDR' notation, also known as 'slash' notation (for example: `157.197.200.0/24`).",
      }),
    ),
    enablePrivatePathForGoogleCloudServices: Type.Optional(
      Type.Boolean({
        description:
          'Controls connectivity to private IP instances from Google services, such as BigQuery.',
      }),
    ),
    ipv4Enabled: Type.Optional(
      Type.Boolean({ description: 'Whether the instance is assigned a public IP address or not.' }),
    ),
    privateNetwork: Type.Optional(
      Type.String({
        description:
          'The resource link for the VPC network from which the Cloud SQL instance is accessible for private IP. For example, `/projects/myProject/global/networks/default`. This setting can be updated, but it cannot be removed after it is set.',
      }),
    ),
    pscConfig: Type.Optional(PscConfigSchema),
    requireSsl: Type.Optional(
      Type.Boolean({
        description:
          "Use `ssl_mode` instead for MySQL and PostgreSQL. SQL Server uses this flag. Whether SSL/TLS connections over IP are enforced. If set to false, then allow both non-SSL/non-TLS and SSL/TLS connections. For SSL/TLS connections, the client certificate won't be verified. If set to true, then only allow connections encrypted with SSL/TLS and with valid client certificates. If you want to enforce SSL/TLS without enforcing the requirement for valid client certificates, then use the `ssl_mode` flag instead of the `require_ssl` flag.",
      }),
    ),
    sslMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('SSL_MODE_UNSPECIFIED'),
          Type.Literal('ALLOW_UNENCRYPTED_AND_ENCRYPTED'),
          Type.Literal('ENCRYPTED_ONLY'),
          Type.Literal('TRUSTED_CLIENT_CERTIFICATE_REQUIRED'),
        ],
        {
          description:
            'Specify how SSL/TLS is enforced in database connections. MySQL and PostgreSQL use the `ssl_mode` flag. If you must use the `require_ssl` flag for backward compatibility, then only the following value pairs are valid: * `ssl_mode=ALLOW_UNENCRYPTED_AND_ENCRYPTED` and `require_ssl=false` * `ssl_mode=ENCRYPTED_ONLY` and `require_ssl=false` * `ssl_mode=TRUSTED_CLIENT_CERTIFICATE_REQUIRED` and `require_ssl=true` The value of `ssl_mode` gets priority over the value of `require_ssl`. For example, for the pair `ssl_mode=ENCRYPTED_ONLY` and `require_ssl=false`, the `ssl_mode=ENCRYPTED_ONLY` means only accept SSL connections, while the `require_ssl=false` means accept both non-SSL and SSL connections. MySQL and PostgreSQL databases respect `ssl_mode` in this case and accept only SSL connections. SQL Server uses the `require_ssl` flag. You can set the value for this flag to `true` or `false`.',
        },
      ),
    ),
  },
  { ref: 'IpConfiguration', description: 'IP Management configuration.' },
)

export type IpConfiguration = Static<typeof IpConfigurationSchema>

export const LocationPreferenceSchema = Type.Object(
  {
    followGaeApplication: Type.Optional(
      Type.String({
        description:
          'The App Engine application to follow, it must be in the same region as the Cloud SQL instance. WARNING: Changing this might restart the instance.',
        deprecated: true,
      }),
    ),
    kind: Type.Optional(Type.String({ description: 'This is always `sql#locationPreference`.' })),
    secondaryZone: Type.Optional(
      Type.String({
        description:
          "The preferred Compute Engine zone for the secondary/failover (for example: us-central1-a, us-central1-b, etc.). To disable this field, set it to 'no_secondary_zone'.",
      }),
    ),
    zone: Type.Optional(
      Type.String({
        description:
          'The preferred Compute Engine zone (for example: us-central1-a, us-central1-b, etc.). WARNING: Changing this might restart the instance.',
      }),
    ),
  },
  {
    ref: 'LocationPreference',
    description:
      'Preferred location. This specifies where a Cloud SQL instance is located. Note that if the preferred location is not available, the instance will be located as close as possible within the region. Only one location may be specified.',
  },
)

export type LocationPreference = Static<typeof LocationPreferenceSchema>

export const MaintenanceWindowSchema = Type.Object(
  {
    day: Type.Optional(Type.Integer({ description: 'day of week (1-7), starting on Monday.' })),
    hour: Type.Optional(Type.Integer({ description: 'hour of day - 0 to 23.' })),
    kind: Type.Optional(Type.String({ description: 'This is always `sql#maintenanceWindow`.' })),
    updateTrack: Type.Optional(
      Type.Union(
        [
          Type.Literal('SQL_UPDATE_TRACK_UNSPECIFIED'),
          Type.Literal('canary'),
          Type.Literal('stable'),
          Type.Literal('week5'),
        ],
        {
          description:
            'Maintenance timing setting: `canary` (Earlier) or `stable` (Later). [Learn more](https://cloud.google.com/sql/docs/mysql/instance-settings#maintenance-timing-2ndgen).',
        },
      ),
    ),
  },
  {
    ref: 'MaintenanceWindow',
    description:
      'Maintenance window. This specifies when a Cloud SQL instance is restarted for system maintenance purposes.',
  },
)

export type MaintenanceWindow = Static<typeof MaintenanceWindowSchema>

export const PasswordValidationPolicySchema = Type.Object(
  {
    complexity: Type.Optional(
      Type.Union([Type.Literal('COMPLEXITY_UNSPECIFIED'), Type.Literal('COMPLEXITY_DEFAULT')], {
        description: 'The complexity of the password.',
      }),
    ),
    disallowCompromisedCredentials: Type.Optional(
      Type.Boolean({
        description: 'This field is deprecated and will be removed in a future version of the API.',
        deprecated: true,
      }),
    ),
    disallowUsernameSubstring: Type.Optional(
      Type.Boolean({ description: 'Disallow username as a part of the password.' }),
    ),
    enablePasswordPolicy: Type.Optional(
      Type.Boolean({ description: 'Whether the password policy is enabled or not.' }),
    ),
    minLength: Type.Optional(
      Type.Integer({ description: 'Minimum number of characters allowed.' }),
    ),
    passwordChangeInterval: Type.Optional(
      Type.String({
        description:
          'Minimum interval after which the password can be changed. This flag is only supported for PostgreSQL.',
      }),
    ),
    reuseInterval: Type.Optional(
      Type.Integer({ description: 'Number of previous passwords that cannot be reused.' }),
    ),
  },
  {
    ref: 'PasswordValidationPolicy',
    description: 'Database instance local user password validation policy',
  },
)

export type PasswordValidationPolicy = Static<typeof PasswordValidationPolicySchema>

export const SqlServerAuditConfigSchema = Type.Object(
  {
    bucket: Type.Optional(
      Type.String({ description: 'The name of the destination bucket (e.g., gs://mybucket).' }),
    ),
    kind: Type.Optional(Type.String({ description: 'This is always sql#sqlServerAuditConfig' })),
    retentionInterval: Type.Optional(
      Type.String({ description: 'How long to keep generated audit files.' }),
    ),
    uploadInterval: Type.Optional(
      Type.String({ description: 'How often to upload generated audit files.' }),
    ),
  },
  { ref: 'SqlServerAuditConfig', description: 'SQL Server specific audit configuration.' },
)

export type SqlServerAuditConfig = Static<typeof SqlServerAuditConfigSchema>

export const SettingsSchema = Type.Object(
  {
    activationPolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('SQL_ACTIVATION_POLICY_UNSPECIFIED'),
          Type.Literal('ALWAYS'),
          Type.Literal('NEVER'),
          Type.Literal('ON_DEMAND'),
        ],
        {
          description:
            'The activation policy specifies when the instance is activated; it is applicable only when the instance state is RUNNABLE. Valid values: * `ALWAYS`: The instance is on, and remains so even in the absence of connection requests. * `NEVER`: The instance is off; it is not activated, even if a connection request arrives.',
        },
      ),
    ),
    activeDirectoryConfig: Type.Optional(SqlActiveDirectoryConfigSchema),
    advancedMachineFeatures: Type.Optional(AdvancedMachineFeaturesSchema),
    authorizedGaeApplications: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The App Engine app IDs that can access this instance. (Deprecated) Applied to First Generation instances only.',
        deprecated: true,
      }),
    ),
    availabilityType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SQL_AVAILABILITY_TYPE_UNSPECIFIED'),
          Type.Literal('ZONAL'),
          Type.Literal('REGIONAL'),
        ],
        {
          description:
            'Availability type. Potential values: * `ZONAL`: The instance serves data from only one zone. Outages in that zone affect data accessibility. * `REGIONAL`: The instance can serve data from more than one zone in a region (it is highly available)./ For more information, see [Overview of the High Availability Configuration](https://cloud.google.com/sql/docs/mysql/high-availability).',
        },
      ),
    ),
    backupConfiguration: Type.Optional(BackupConfigurationSchema),
    collation: Type.Optional(
      Type.String({ description: 'The name of server Instance collation.' }),
    ),
    connectorEnforcement: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONNECTOR_ENFORCEMENT_UNSPECIFIED'),
          Type.Literal('NOT_REQUIRED'),
          Type.Literal('REQUIRED'),
        ],
        {
          description:
            'Specifies if connections must use Cloud SQL connectors. Option values include the following: `NOT_REQUIRED` (Cloud SQL instances can be connected without Cloud SQL Connectors) and `REQUIRED` (Only allow connections that use Cloud SQL Connectors). Note that using REQUIRED disables all existing authorized networks. If this field is not specified when creating a new instance, NOT_REQUIRED is used. If this field is not specified when patching or updating an existing instance, it is left unchanged in the instance.',
        },
      ),
    ),
    crashSafeReplicationEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Configuration specific to read replica instances. Indicates whether database flags for crash-safe replication are enabled. This property was only applicable to First Generation instances.',
        deprecated: true,
      }),
    ),
    dataCacheConfig: Type.Optional(DataCacheConfigSchema),
    dataDiskSizeGb: Type.Optional(
      Type.String({
        description: 'The size of data disk, in GB. The data disk size minimum is 10GB.',
      }),
    ),
    dataDiskType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SQL_DATA_DISK_TYPE_UNSPECIFIED'),
          Type.Literal('PD_SSD'),
          Type.Literal('PD_HDD'),
          Type.Literal('OBSOLETE_LOCAL_SSD'),
        ],
        {
          description:
            'The type of data disk: `PD_SSD` (default) or `PD_HDD`. Not used for First Generation instances.',
        },
      ),
    ),
    databaseFlags: Type.Optional(
      Type.Array(DatabaseFlagsSchema, {
        description: 'The database flags passed to the instance at startup.',
      }),
    ),
    databaseReplicationEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Configuration specific to read replica instances. Indicates whether replication is enabled or not. WARNING: Changing this restarts the instance.',
      }),
    ),
    deletionProtectionEnabled: Type.Optional(
      Type.Boolean({
        description: 'Configuration to protect against accidental instance deletion.',
      }),
    ),
    denyMaintenancePeriods: Type.Optional(
      Type.Array(DenyMaintenancePeriodSchema, { description: 'Deny maintenance periods' }),
    ),
    edition: Type.Optional(
      Type.Union(
        [
          Type.Literal('EDITION_UNSPECIFIED'),
          Type.Literal('ENTERPRISE'),
          Type.Literal('ENTERPRISE_PLUS'),
        ],
        { description: 'Optional. The edition of the instance.' },
      ),
    ),
    insightsConfig: Type.Optional(InsightsConfigSchema),
    ipConfiguration: Type.Optional(IpConfigurationSchema),
    kind: Type.Optional(Type.String({ description: 'This is always `sql#settings`.' })),
    locationPreference: Type.Optional(LocationPreferenceSchema),
    maintenanceWindow: Type.Optional(MaintenanceWindowSchema),
    passwordValidationPolicy: Type.Optional(PasswordValidationPolicySchema),
    pricingPlan: Type.Optional(
      Type.Union(
        [
          Type.Literal('SQL_PRICING_PLAN_UNSPECIFIED'),
          Type.Literal('PACKAGE'),
          Type.Literal('PER_USE'),
        ],
        {
          description:
            'The pricing plan for this instance. This can be either `PER_USE` or `PACKAGE`. Only `PER_USE` is supported for Second Generation instances.',
        },
      ),
    ),
    replicationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SQL_REPLICATION_TYPE_UNSPECIFIED'),
          Type.Literal('SYNCHRONOUS'),
          Type.Literal('ASYNCHRONOUS'),
        ],
        {
          description:
            'The type of replication this instance uses. This can be either `ASYNCHRONOUS` or `SYNCHRONOUS`. (Deprecated) This property was only applicable to First Generation instances.',
          deprecated: true,
        },
      ),
    ),
    settingsVersion: Type.Optional(
      Type.String({
        description:
          'The version of instance settings. This is a required field for update method to make sure concurrent updates are handled properly. During update, use the most recent settingsVersion value for this instance and do not try to update this value.',
      }),
    ),
    sqlServerAuditConfig: Type.Optional(SqlServerAuditConfigSchema),
    storageAutoResize: Type.Optional(
      Type.Boolean({
        description:
          'Configuration to increase storage size automatically. The default value is true.',
      }),
    ),
    storageAutoResizeLimit: Type.Optional(
      Type.String({
        description:
          'The maximum size to which storage capacity can be automatically increased. The default value is 0, which specifies that there is no limit.',
      }),
    ),
    tier: Type.Optional(
      Type.String({
        description:
          'The tier (or machine type) for this instance, for example `db-custom-1-3840`. WARNING: Changing this restarts the instance.',
      }),
    ),
    timeZone: Type.Optional(
      Type.String({ description: 'Server timezone, relevant only for Cloud SQL for SQL Server.' }),
    ),
    userLabels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'User-provided labels, represented as a dictionary where each label is a single key value pair.',
      }),
    ),
  },
  { ref: 'Settings', description: 'Database instance settings.' },
)

export type Settings = Static<typeof SettingsSchema>

export const DatabaseInstanceSchema = Type.Object(
  {
    availableMaintenanceVersions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. List all maintenance versions applicable on the instance',
        readOnly: true,
      }),
    ),
    backendType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SQL_BACKEND_TYPE_UNSPECIFIED'),
          Type.Literal('FIRST_GEN'),
          Type.Literal('SECOND_GEN'),
          Type.Literal('EXTERNAL'),
        ],
        {
          description:
            'The backend type. `SECOND_GEN`: Cloud SQL database instance. `EXTERNAL`: A database server that is not managed by Google. This property is read-only; use the `tier` property in the `settings` object to determine the database type.',
        },
      ),
    ),
    connectionName: Type.Optional(
      Type.String({
        description: 'Connection name of the Cloud SQL instance used in connection strings.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time when the instance was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
        readOnly: true,
      }),
    ),
    currentDiskSize: Type.Optional(
      Type.String({
        description:
          'The current disk usage of the instance in bytes. This property has been deprecated. Use the "cloudsql.googleapis.com/database/disk/bytes_used" metric in Cloud Monitoring API instead. Please see [this announcement](https://groups.google.com/d/msg/google-cloud-sql-announce/I_7-F9EBhT0/BtvFtdFeAgAJ) for details.',
        deprecated: true,
      }),
    ),
    databaseInstalledVersion: Type.Optional(
      Type.String({
        description:
          'Output only. Stores the current database version running on the instance including minor version such as `MYSQL_8_0_18`.',
        readOnly: true,
      }),
    ),
    databaseVersion: Type.Optional(
      Type.Union(
        [
          Type.Literal('SQL_DATABASE_VERSION_UNSPECIFIED'),
          Type.Literal('MYSQL_5_1'),
          Type.Literal('MYSQL_5_5'),
          Type.Literal('MYSQL_5_6'),
          Type.Literal('MYSQL_5_7'),
          Type.Literal('SQLSERVER_2017_STANDARD'),
          Type.Literal('SQLSERVER_2017_ENTERPRISE'),
          Type.Literal('SQLSERVER_2017_EXPRESS'),
          Type.Literal('SQLSERVER_2017_WEB'),
          Type.Literal('POSTGRES_9_6'),
          Type.Literal('POSTGRES_10'),
          Type.Literal('POSTGRES_11'),
          Type.Literal('POSTGRES_12'),
          Type.Literal('POSTGRES_13'),
          Type.Literal('POSTGRES_14'),
          Type.Literal('POSTGRES_15'),
          Type.Literal('MYSQL_8_0'),
          Type.Literal('MYSQL_8_0_18'),
          Type.Literal('MYSQL_8_0_26'),
          Type.Literal('MYSQL_8_0_27'),
          Type.Literal('MYSQL_8_0_28'),
          Type.Literal('MYSQL_8_0_29'),
          Type.Literal('MYSQL_8_0_30'),
          Type.Literal('MYSQL_8_0_31'),
          Type.Literal('MYSQL_8_0_32'),
          Type.Literal('MYSQL_8_0_33'),
          Type.Literal('MYSQL_8_0_34'),
          Type.Literal('MYSQL_8_0_35'),
          Type.Literal('MYSQL_8_0_36'),
          Type.Literal('SQLSERVER_2019_STANDARD'),
          Type.Literal('SQLSERVER_2019_ENTERPRISE'),
          Type.Literal('SQLSERVER_2019_EXPRESS'),
          Type.Literal('SQLSERVER_2019_WEB'),
          Type.Literal('SQLSERVER_2022_STANDARD'),
          Type.Literal('SQLSERVER_2022_ENTERPRISE'),
          Type.Literal('SQLSERVER_2022_EXPRESS'),
          Type.Literal('SQLSERVER_2022_WEB'),
        ],
        {
          description:
            'The database engine type and version. The `databaseVersion` field cannot be changed after instance creation.',
        },
      ),
    ),
    diskEncryptionConfiguration: Type.Optional(DiskEncryptionConfigurationSchema),
    diskEncryptionStatus: Type.Optional(DiskEncryptionStatusSchema),
    dnsName: Type.Optional(
      Type.String({ description: 'Output only. The dns name of the instance.', readOnly: true }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'This field is deprecated and will be removed from a future version of the API. Use the `settings.settingsVersion` field instead.',
      }),
    ),
    failoverReplica: Type.Optional(
      Type.Object(
        {
          available: Type.Optional(
            Type.Boolean({
              description:
                'The availability status of the failover replica. A false status indicates that the failover replica is out of sync. The primary instance can only failover to the failover replica when the status is true.',
            }),
          ),
          name: Type.Optional(
            Type.String({
              description:
                "The name of the failover replica. If specified at instance creation, a failover replica is created for the instance. The name doesn't include the project ID.",
            }),
          ),
        },
        { description: 'The name and status of the failover replica.' },
      ),
    ),
    gceZone: Type.Optional(
      Type.String({
        description:
          'The Compute Engine zone that the instance is currently serving from. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary zone. WARNING: Changing this might restart the instance.',
      }),
    ),
    instanceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SQL_INSTANCE_TYPE_UNSPECIFIED'),
          Type.Literal('CLOUD_SQL_INSTANCE'),
          Type.Literal('ON_PREMISES_INSTANCE'),
          Type.Literal('READ_REPLICA_INSTANCE'),
        ],
        { description: 'The instance type.' },
      ),
    ),
    ipAddresses: Type.Optional(
      Type.Array(IpMappingSchema, { description: 'The assigned IP addresses for the instance.' }),
    ),
    ipv6Address: Type.Optional(
      Type.String({
        description:
          'The IPv6 address assigned to the instance. (Deprecated) This property was applicable only to First Generation instances.',
        deprecated: true,
      }),
    ),
    kind: Type.Optional(Type.String({ description: 'This is always `sql#instance`.' })),
    maintenanceVersion: Type.Optional(
      Type.String({ description: 'The current software version on the instance.' }),
    ),
    masterInstanceName: Type.Optional(
      Type.String({
        description: 'The name of the instance which will act as primary in the replication setup.',
      }),
    ),
    maxDiskSize: Type.Optional(
      Type.String({
        description: 'The maximum disk size of the instance in bytes.',
        deprecated: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Name of the Cloud SQL instance. This does not include the project ID.',
      }),
    ),
    onPremisesConfiguration: Type.Optional(OnPremisesConfigurationSchema),
    outOfDiskReport: Type.Optional(SqlOutOfDiskReportSchema),
    primaryDnsName: Type.Optional(
      Type.String({
        description: 'Output only. DEPRECATED: please use write_endpoint instead.',
        deprecated: true,
        readOnly: true,
      }),
    ),
    project: Type.Optional(
      Type.String({
        description:
          'The project ID of the project containing the Cloud SQL instance. The Google apps domain is prefixed if applicable.',
      }),
    ),
    pscServiceAttachmentLink: Type.Optional(
      Type.String({
        description: 'Output only. The link to service attachment of PSC instance.',
        readOnly: true,
      }),
    ),
    region: Type.Optional(
      Type.String({
        description:
          'The geographical region of the Cloud SQL instance. It can be one of the [regions](https://cloud.google.com/sql/docs/mysql/locations#location-r) where Cloud SQL operates: For example, `asia-east1`, `europe-west1`, and `us-central1`. The default value is `us-central1`.',
      }),
    ),
    replicaConfiguration: Type.Optional(ReplicaConfigurationSchema),
    replicaNames: Type.Optional(
      Type.Array(Type.String(), { description: 'The replicas of the instance.' }),
    ),
    rootPassword: Type.Optional(
      Type.String({
        description:
          'Initial root password. Use only on creation. You must set root passwords before you can connect to PostgreSQL instances.',
      }),
    ),
    satisfiesPzs: Type.Optional(
      Type.Boolean({
        description: 'The status indicating if instance satisfiesPzs. Reserved for future use.',
      }),
    ),
    scheduledMaintenance: Type.Optional(SqlScheduledMaintenanceSchema),
    secondaryGceZone: Type.Optional(
      Type.String({
        description:
          'The Compute Engine zone that the failover instance is currently serving from for a regional instance. This value could be different from the zone that was specified when the instance was created if the instance has failed over to its secondary/failover zone.',
      }),
    ),
    selfLink: Type.Optional(Type.String({ description: 'The URI of this resource.' })),
    serverCaCert: Type.Optional(SslCertSchema),
    serviceAccountEmailAddress: Type.Optional(
      Type.String({
        description:
          'The service account email address assigned to the instance.\\This property is read-only.',
      }),
    ),
    settings: Type.Optional(SettingsSchema),
    sqlNetworkArchitecture: Type.Optional(
      Type.Union([
        Type.Literal('SQL_NETWORK_ARCHITECTURE_UNSPECIFIED'),
        Type.Literal('NEW_NETWORK_ARCHITECTURE'),
        Type.Literal('OLD_NETWORK_ARCHITECTURE'),
      ]),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('SQL_INSTANCE_STATE_UNSPECIFIED'),
          Type.Literal('RUNNABLE'),
          Type.Literal('SUSPENDED'),
          Type.Literal('PENDING_DELETE'),
          Type.Literal('PENDING_CREATE'),
          Type.Literal('MAINTENANCE'),
          Type.Literal('FAILED'),
          Type.Literal('ONLINE_MAINTENANCE'),
        ],
        { description: 'The current serving state of the Cloud SQL instance.' },
      ),
    ),
    suspensionReason: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('SQL_SUSPENSION_REASON_UNSPECIFIED'),
          Type.Literal('BILLING_ISSUE'),
          Type.Literal('LEGAL_ISSUE'),
          Type.Literal('OPERATIONAL_ISSUE'),
          Type.Literal('KMS_KEY_ISSUE'),
        ]),
        { description: 'If the instance state is SUSPENDED, the reason for the suspension.' },
      ),
    ),
    writeEndpoint: Type.Optional(
      Type.String({
        description: 'Output only. The dns name of the primary instance in a replication group.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'DatabaseInstance', description: 'A Cloud SQL instance resource.' },
)

export type DatabaseInstance = Static<typeof DatabaseInstanceSchema>

export const DatabasesListResponseSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(DatabaseSchema, { description: 'List of database resources in the instance.' }),
    ),
    kind: Type.Optional(Type.String({ description: 'This is always `sql#databasesList`.' })),
  },
  { ref: 'DatabasesListResponse', description: 'Database list response.' },
)

export type DatabasesListResponse = Static<typeof DatabasesListResponseSchema>

export const DemoteContextSchema = Type.Object(
  {
    kind: Type.Optional(Type.String({ description: 'This is always `sql#demoteContext`.' })),
    sourceRepresentativeInstanceName: Type.Optional(
      Type.String({
        description:
          'Required. The name of the instance which acts as the on-premises primary instance in the replication setup.',
      }),
    ),
  },
  {
    ref: 'DemoteContext',
    description:
      'This context is used to demote an existing standalone instance to be a Cloud SQL read replica for an external database server.',
  },
)

export type DemoteContext = Static<typeof DemoteContextSchema>

export const DemoteMasterMySqlReplicaConfigurationSchema = Type.Object(
  {
    caCertificate: Type.Optional(
      Type.String({ description: "PEM representation of the trusted CA's x509 certificate." }),
    ),
    clientCertificate: Type.Optional(
      Type.String({ description: "PEM representation of the replica's x509 certificate." }),
    ),
    clientKey: Type.Optional(
      Type.String({
        description:
          "PEM representation of the replica's private key. The corresponsing public key is encoded in the client's certificate. The format of the replica's private key can be either PKCS #1 or PKCS #8.",
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'This is always `sql#demoteMasterMysqlReplicaConfiguration`.' }),
    ),
    password: Type.Optional(
      Type.String({ description: 'The password for the replication connection.' }),
    ),
    username: Type.Optional(
      Type.String({ description: 'The username for the replication connection.' }),
    ),
  },
  {
    ref: 'DemoteMasterMySqlReplicaConfiguration',
    description: 'Read-replica configuration specific to MySQL databases.',
  },
)

export type DemoteMasterMySqlReplicaConfiguration = Static<
  typeof DemoteMasterMySqlReplicaConfigurationSchema
>

export const DemoteMasterConfigurationSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({ description: 'This is always `sql#demoteMasterConfiguration`.' }),
    ),
    mysqlReplicaConfiguration: Type.Optional(DemoteMasterMySqlReplicaConfigurationSchema),
  },
  {
    ref: 'DemoteMasterConfiguration',
    description: 'Read-replica configuration for connecting to the on-premises primary instance.',
  },
)

export type DemoteMasterConfiguration = Static<typeof DemoteMasterConfigurationSchema>

export const DemoteMasterContextSchema = Type.Object(
  {
    kind: Type.Optional(Type.String({ description: 'This is always `sql#demoteMasterContext`.' })),
    masterInstanceName: Type.Optional(
      Type.String({
        description:
          'The name of the instance which will act as on-premises primary instance in the replication setup.',
      }),
    ),
    replicaConfiguration: Type.Optional(DemoteMasterConfigurationSchema),
    skipReplicationSetup: Type.Optional(
      Type.Boolean({ description: 'Flag to skip replication setup on the instance.' }),
    ),
    verifyGtidConsistency: Type.Optional(
      Type.Boolean({
        description:
          'Verify the GTID consistency for demote operation. Default value: `True`. Setting this flag to `false` enables you to bypass the GTID consistency check between on-premises primary instance and Cloud SQL instance during the demotion operation but also exposes you to the risk of future replication failures. Change the value only if you know the reason for the GTID divergence and are confident that doing so will not cause any replication issues.',
      }),
    ),
  },
  { ref: 'DemoteMasterContext', description: 'Database instance demote primary instance context.' },
)

export type DemoteMasterContext = Static<typeof DemoteMasterContextSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const ExportContextSchema = Type.Object(
  {
    bakExportOptions: Type.Optional(
      Type.Object(
        {
          bakType: Type.Optional(
            Type.Union(
              [
                Type.Literal('BAK_TYPE_UNSPECIFIED'),
                Type.Literal('FULL'),
                Type.Literal('DIFF'),
                Type.Literal('TLOG'),
              ],
              {
                description: 'Type of this bak file will be export, FULL or DIFF, SQL Server only',
              },
            ),
          ),
          copyOnly: Type.Optional(
            Type.Boolean({
              description: 'Deprecated: copy_only is deprecated. Use differential_base instead',
              deprecated: true,
            }),
          ),
          differentialBase: Type.Optional(
            Type.Boolean({
              description:
                'Whether or not the backup can be used as a differential base copy_only backup can not be served as differential base',
            }),
          ),
          stripeCount: Type.Optional(
            Type.Integer({
              description:
                'Option for specifying how many stripes to use for the export. If blank, and the value of the striped field is true, the number of stripes is automatically chosen.',
            }),
          ),
          striped: Type.Optional(
            Type.Boolean({ description: 'Whether or not the export should be striped.' }),
          ),
        },
        { description: 'Options for exporting BAK files (SQL Server-only)' },
      ),
    ),
    csvExportOptions: Type.Optional(
      Type.Object(
        {
          escapeCharacter: Type.Optional(
            Type.String({
              description:
                'Specifies the character that should appear before a data character that needs to be escaped.',
            }),
          ),
          fieldsTerminatedBy: Type.Optional(
            Type.String({
              description:
                'Specifies the character that separates columns within each row (line) of the file.',
            }),
          ),
          linesTerminatedBy: Type.Optional(
            Type.String({
              description:
                'This is used to separate lines. If a line does not contain all fields, the rest of the columns are set to their default values.',
            }),
          ),
          quoteCharacter: Type.Optional(
            Type.String({
              description:
                'Specifies the quoting character to be used when a data value is quoted.',
            }),
          ),
          selectQuery: Type.Optional(
            Type.String({ description: 'The select query used to extract the data.' }),
          ),
        },
        {
          description:
            'Options for exporting data as CSV. `MySQL` and `PostgreSQL` instances only.',
        },
      ),
    ),
    databases: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Databases to be exported. `MySQL instances:` If `fileType` is `SQL` and no database is specified, all databases are exported, except for the `mysql` system database. If `fileType` is `CSV`, you can specify one database, either by using this property or by using the `csvExportOptions.selectQuery` property, which takes precedence over this property. `PostgreSQL instances:` You must specify one database to be exported. If `fileType` is `CSV`, this database must match the one specified in the `csvExportOptions.selectQuery` property. `SQL Server instances:` You must specify one database to be exported, and the `fileType` must be `BAK`.',
      }),
    ),
    fileType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SQL_FILE_TYPE_UNSPECIFIED'),
          Type.Literal('SQL'),
          Type.Literal('CSV'),
          Type.Literal('BAK'),
        ],
        { description: 'The file type for the specified uri.' },
      ),
    ),
    kind: Type.Optional(Type.String({ description: 'This is always `sql#exportContext`.' })),
    offload: Type.Optional(Type.Boolean({ description: 'Option for export offload.' })),
    sqlExportOptions: Type.Optional(
      Type.Object(
        {
          mysqlExportOptions: Type.Optional(
            Type.Object(
              {
                masterData: Type.Optional(
                  Type.Integer({
                    description:
                      'Option to include SQL statement required to set up replication. If set to `1`, the dump file includes a CHANGE MASTER TO statement with the binary log coordinates, and --set-gtid-purged is set to ON. If set to `2`, the CHANGE MASTER TO statement is written as a SQL comment and has no effect. If set to any value other than `1`, --set-gtid-purged is set to OFF.',
                  }),
                ),
              },
              { description: 'Options for exporting from MySQL.' },
            ),
          ),
          parallel: Type.Optional(
            Type.Boolean({
              description: 'Optional. Whether or not the export should be parallel.',
            }),
          ),
          schemaOnly: Type.Optional(Type.Boolean({ description: 'Export only schemas.' })),
          tables: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Tables to export, or that were exported, from the specified database. If you specify tables, specify one and only one database. For PostgreSQL instances, you can specify only one table.',
            }),
          ),
          threads: Type.Optional(
            Type.Integer({
              description: 'Optional. The number of threads to use for parallel export.',
            }),
          ),
        },
        { description: 'Options for exporting data as SQL statements.' },
      ),
    ),
    uri: Type.Optional(
      Type.String({
        description:
          'The path to the file in Google Cloud Storage where the export will be stored. The URI is in the form `gs://bucketName/fileName`. If the file already exists, the request succeeds, but the operation fails. If `fileType` is `SQL` and the filename ends with .gz, the contents are compressed.',
      }),
    ),
  },
  { ref: 'ExportContext', description: 'Database instance export context.' },
)

export type ExportContext = Static<typeof ExportContextSchema>

export const FailoverContextSchema = Type.Object(
  {
    kind: Type.Optional(Type.String({ description: 'This is always `sql#failoverContext`.' })),
    settingsVersion: Type.Optional(
      Type.String({
        description:
          "The current settings version of this instance. Request will be rejected if this version doesn't match the current settings version.",
      }),
    ),
  },
  { ref: 'FailoverContext', description: 'Database instance failover context.' },
)

export type FailoverContext = Static<typeof FailoverContextSchema>

export const FlagSchema = Type.Object(
  {
    allowedIntValues: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Use this field if only certain integers are accepted. Can be combined with min_value and max_value to add additional values.',
      }),
    ),
    allowedStringValues: Type.Optional(
      Type.Array(Type.String(), {
        description: 'For `STRING` flags, a list of strings that the value can be set to.',
      }),
    ),
    appliesTo: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('SQL_DATABASE_VERSION_UNSPECIFIED'),
          Type.Literal('MYSQL_5_1'),
          Type.Literal('MYSQL_5_5'),
          Type.Literal('MYSQL_5_6'),
          Type.Literal('MYSQL_5_7'),
          Type.Literal('SQLSERVER_2017_STANDARD'),
          Type.Literal('SQLSERVER_2017_ENTERPRISE'),
          Type.Literal('SQLSERVER_2017_EXPRESS'),
          Type.Literal('SQLSERVER_2017_WEB'),
          Type.Literal('POSTGRES_9_6'),
          Type.Literal('POSTGRES_10'),
          Type.Literal('POSTGRES_11'),
          Type.Literal('POSTGRES_12'),
          Type.Literal('POSTGRES_13'),
          Type.Literal('POSTGRES_14'),
          Type.Literal('POSTGRES_15'),
          Type.Literal('MYSQL_8_0'),
          Type.Literal('MYSQL_8_0_18'),
          Type.Literal('MYSQL_8_0_26'),
          Type.Literal('MYSQL_8_0_27'),
          Type.Literal('MYSQL_8_0_28'),
          Type.Literal('MYSQL_8_0_29'),
          Type.Literal('MYSQL_8_0_30'),
          Type.Literal('MYSQL_8_0_31'),
          Type.Literal('MYSQL_8_0_32'),
          Type.Literal('MYSQL_8_0_33'),
          Type.Literal('MYSQL_8_0_34'),
          Type.Literal('MYSQL_8_0_35'),
          Type.Literal('MYSQL_8_0_36'),
          Type.Literal('SQLSERVER_2019_STANDARD'),
          Type.Literal('SQLSERVER_2019_ENTERPRISE'),
          Type.Literal('SQLSERVER_2019_EXPRESS'),
          Type.Literal('SQLSERVER_2019_WEB'),
          Type.Literal('SQLSERVER_2022_STANDARD'),
          Type.Literal('SQLSERVER_2022_ENTERPRISE'),
          Type.Literal('SQLSERVER_2022_EXPRESS'),
          Type.Literal('SQLSERVER_2022_WEB'),
        ]),
        {
          description:
            'The database version this flag applies to. Can be MySQL instances: `MYSQL_8_0`, `MYSQL_8_0_18`, `MYSQL_8_0_26`, `MYSQL_5_7`, or `MYSQL_5_6`. PostgreSQL instances: `POSTGRES_9_6`, `POSTGRES_10`, `POSTGRES_11` or `POSTGRES_12`. SQL Server instances: `SQLSERVER_2017_STANDARD`, `SQLSERVER_2017_ENTERPRISE`, `SQLSERVER_2017_EXPRESS`, `SQLSERVER_2017_WEB`, `SQLSERVER_2019_STANDARD`, `SQLSERVER_2019_ENTERPRISE`, `SQLSERVER_2019_EXPRESS`, or `SQLSERVER_2019_WEB`. See [the complete list](/sql/docs/mysql/admin-api/rest/v1/SqlDatabaseVersion).',
        },
      ),
    ),
    inBeta: Type.Optional(
      Type.Boolean({ description: 'Whether or not the flag is considered in beta.' }),
    ),
    kind: Type.Optional(Type.String({ description: 'This is always `sql#flag`.' })),
    maxValue: Type.Optional(
      Type.String({ description: 'For `INTEGER` flags, the maximum allowed value.' }),
    ),
    minValue: Type.Optional(
      Type.String({ description: 'For `INTEGER` flags, the minimum allowed value.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'This is the name of the flag. Flag names always use underscores, not hyphens, for example: `max_allowed_packet`',
      }),
    ),
    requiresRestart: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether changing this flag will trigger a database restart. Only applicable to Second Generation instances.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('SQL_FLAG_TYPE_UNSPECIFIED'),
          Type.Literal('BOOLEAN'),
          Type.Literal('STRING'),
          Type.Literal('INTEGER'),
          Type.Literal('NONE'),
          Type.Literal('MYSQL_TIMEZONE_OFFSET'),
          Type.Literal('FLOAT'),
          Type.Literal('REPEATED_STRING'),
        ],
        {
          description:
            'The type of the flag. Flags are typed to being `BOOLEAN`, `STRING`, `INTEGER` or `NONE`. `NONE` is used for flags that do not take a value, such as `skip_grant_tables`.',
        },
      ),
    ),
  },
  { ref: 'Flag', description: 'A flag resource.' },
)

export type Flag = Static<typeof FlagSchema>

export const FlagsListResponseSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(FlagSchema, { description: 'List of flags.' })),
    kind: Type.Optional(Type.String({ description: 'This is always `sql#flagsList`.' })),
  },
  { ref: 'FlagsListResponse', description: 'Flags list response.' },
)

export type FlagsListResponse = Static<typeof FlagsListResponseSchema>

export const GenerateEphemeralCertRequestSchema = Type.Object(
  {
    access_token: Type.Optional(
      Type.String({ description: 'Optional. Access token to include in the signed certificate.' }),
    ),
    public_key: Type.Optional(
      Type.String({ description: 'PEM encoded public key to include in the signed certificate.' }),
    ),
    readTime: Type.Optional(
      Type.String({
        description:
          'Optional. Optional snapshot read timestamp to trade freshness for performance.',
      }),
    ),
    validDuration: Type.Optional(
      Type.String({ description: 'Optional. If set, it will contain the cert valid duration.' }),
    ),
  },
  { ref: 'GenerateEphemeralCertRequest', description: 'Ephemeral certificate creation request.' },
)

export type GenerateEphemeralCertRequest = Static<typeof GenerateEphemeralCertRequestSchema>

export const GenerateEphemeralCertResponseSchema = Type.Object(
  { ephemeralCert: Type.Optional(SslCertSchema) },
  { ref: 'GenerateEphemeralCertResponse', description: 'Ephemeral certificate creation request.' },
)

export type GenerateEphemeralCertResponse = Static<typeof GenerateEphemeralCertResponseSchema>

export const ImportContextSchema = Type.Object(
  {
    bakImportOptions: Type.Optional(
      Type.Object(
        {
          bakType: Type.Optional(
            Type.Union(
              [
                Type.Literal('BAK_TYPE_UNSPECIFIED'),
                Type.Literal('FULL'),
                Type.Literal('DIFF'),
                Type.Literal('TLOG'),
              ],
              { description: 'Type of the bak content, FULL or DIFF' },
            ),
          ),
          encryptionOptions: Type.Optional(
            Type.Object({
              certPath: Type.Optional(
                Type.String({
                  description:
                    'Path to the Certificate (.cer) in Cloud Storage, in the form `gs://bucketName/fileName`. The instance must have write permissions to the bucket and read access to the file.',
                }),
              ),
              pvkPassword: Type.Optional(
                Type.String({ description: 'Password that encrypts the private key' }),
              ),
              pvkPath: Type.Optional(
                Type.String({
                  description:
                    'Path to the Certificate Private Key (.pvk) in Cloud Storage, in the form `gs://bucketName/fileName`. The instance must have write permissions to the bucket and read access to the file.',
                }),
              ),
            }),
          ),
          noRecovery: Type.Optional(
            Type.Boolean({
              description:
                'Whether or not the backup importing will restore database with NORECOVERY option Applies only to Cloud SQL for SQL Server.',
            }),
          ),
          recoveryOnly: Type.Optional(
            Type.Boolean({
              description:
                'Whether or not the backup importing request will just bring database online without downloading Bak content only one of "no_recovery" and "recovery_only" can be true otherwise error will return. Applies only to Cloud SQL for SQL Server.',
            }),
          ),
          stopAt: Type.Optional(
            Type.String({
              description:
                'Optional. The timestamp when the import should stop. This timestamp is in the [RFC 3339](https://tools.ietf.org/html/rfc3339) format (for example, `2023-10-01T16:19:00.094`). This field is equivalent to the STOPAT keyword and applies to Cloud SQL for SQL Server only.',
            }),
          ),
          stopAtMark: Type.Optional(
            Type.String({
              description:
                'Optional. The marked transaction where the import should stop. This field is equivalent to the STOPATMARK keyword and applies to Cloud SQL for SQL Server only.',
            }),
          ),
          striped: Type.Optional(
            Type.Boolean({
              description:
                'Whether or not the backup set being restored is striped. Applies only to Cloud SQL for SQL Server.',
            }),
          ),
        },
        { description: 'Import parameters specific to SQL Server .BAK files' },
      ),
    ),
    csvImportOptions: Type.Optional(
      Type.Object(
        {
          columns: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'The columns to which CSV data is imported. If not specified, all columns of the database table are loaded with CSV data.',
            }),
          ),
          escapeCharacter: Type.Optional(
            Type.String({
              description:
                'Specifies the character that should appear before a data character that needs to be escaped.',
            }),
          ),
          fieldsTerminatedBy: Type.Optional(
            Type.String({
              description:
                'Specifies the character that separates columns within each row (line) of the file.',
            }),
          ),
          linesTerminatedBy: Type.Optional(
            Type.String({
              description:
                'This is used to separate lines. If a line does not contain all fields, the rest of the columns are set to their default values.',
            }),
          ),
          quoteCharacter: Type.Optional(
            Type.String({
              description:
                'Specifies the quoting character to be used when a data value is quoted.',
            }),
          ),
          table: Type.Optional(
            Type.String({ description: 'The table to which CSV data is imported.' }),
          ),
        },
        { description: 'Options for importing data as CSV.' },
      ),
    ),
    database: Type.Optional(
      Type.String({
        description:
          'The target database for the import. If `fileType` is `SQL`, this field is required only if the import file does not specify a database, and is overridden by any database specification in the import file. If `fileType` is `CSV`, one database must be specified.',
      }),
    ),
    fileType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SQL_FILE_TYPE_UNSPECIFIED'),
          Type.Literal('SQL'),
          Type.Literal('CSV'),
          Type.Literal('BAK'),
        ],
        {
          description:
            'The file type for the specified uri.\\`SQL`: The file contains SQL statements. \\`CSV`: The file contains CSV data.',
        },
      ),
    ),
    importUser: Type.Optional(
      Type.String({
        description: 'The PostgreSQL user for this import operation. PostgreSQL instances only.',
      }),
    ),
    kind: Type.Optional(Type.String({ description: 'This is always `sql#importContext`.' })),
    uri: Type.Optional(
      Type.String({
        description:
          'Path to the import file in Cloud Storage, in the form `gs://bucketName/fileName`. Compressed gzip files (.gz) are supported when `fileType` is `SQL`. The instance must have write permissions to the bucket and read access to the file.',
      }),
    ),
  },
  { ref: 'ImportContext', description: 'Database instance import context.' },
)

export type ImportContext = Static<typeof ImportContextSchema>

export const InstancesCloneRequestSchema = Type.Object(
  { cloneContext: Type.Optional(CloneContextSchema) },
  { ref: 'InstancesCloneRequest', description: 'Database instance clone request.' },
)

export type InstancesCloneRequest = Static<typeof InstancesCloneRequestSchema>

export const InstancesDemoteMasterRequestSchema = Type.Object(
  { demoteMasterContext: Type.Optional(DemoteMasterContextSchema) },
  { ref: 'InstancesDemoteMasterRequest', description: 'Database demote primary instance request.' },
)

export type InstancesDemoteMasterRequest = Static<typeof InstancesDemoteMasterRequestSchema>

export const InstancesDemoteRequestSchema = Type.Object(
  { demoteContext: Type.Optional(DemoteContextSchema) },
  {
    ref: 'InstancesDemoteRequest',
    description:
      'This request is used to demote an existing standalone instance to be a Cloud SQL read replica for an external database server.',
  },
)

export type InstancesDemoteRequest = Static<typeof InstancesDemoteRequestSchema>

export const InstancesExportRequestSchema = Type.Object(
  { exportContext: Type.Optional(ExportContextSchema) },
  { ref: 'InstancesExportRequest', description: 'Database instance export request.' },
)

export type InstancesExportRequest = Static<typeof InstancesExportRequestSchema>

export const InstancesFailoverRequestSchema = Type.Object(
  { failoverContext: Type.Optional(FailoverContextSchema) },
  { ref: 'InstancesFailoverRequest', description: 'Instance failover request.' },
)

export type InstancesFailoverRequest = Static<typeof InstancesFailoverRequestSchema>

export const InstancesImportRequestSchema = Type.Object(
  { importContext: Type.Optional(ImportContextSchema) },
  { ref: 'InstancesImportRequest', description: 'Database instance import request.' },
)

export type InstancesImportRequest = Static<typeof InstancesImportRequestSchema>

export const InstancesListResponseSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(DatabaseInstanceSchema, { description: 'List of database instance resources.' }),
    ),
    kind: Type.Optional(Type.String({ description: 'This is always `sql#instancesList`.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      }),
    ),
    warnings: Type.Optional(
      Type.Array(ApiWarningSchema, {
        description: 'List of warnings that occurred while handling the request.',
      }),
    ),
  },
  { ref: 'InstancesListResponse', description: 'Database instances list response.' },
)

export type InstancesListResponse = Static<typeof InstancesListResponseSchema>

export const InstancesListServerCasResponseSchema = Type.Object(
  {
    activeVersion: Type.Optional(Type.String()),
    certs: Type.Optional(
      Type.Array(SslCertSchema, {
        description: 'List of server CA certificates for the instance.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'This is always `sql#instancesListServerCas`.' }),
    ),
  },
  { ref: 'InstancesListServerCasResponse', description: 'Instances ListServerCas response.' },
)

export type InstancesListServerCasResponse = Static<typeof InstancesListServerCasResponseSchema>

export const InstancesReencryptRequestSchema = Type.Object(
  { backupReencryptionConfig: Type.Optional(BackupReencryptionConfigSchema) },
  { ref: 'InstancesReencryptRequest', description: 'Database Instance reencrypt request.' },
)

export type InstancesReencryptRequest = Static<typeof InstancesReencryptRequestSchema>

export const RestoreBackupContextSchema = Type.Object(
  {
    backupRunId: Type.Optional(
      Type.String({ description: 'The ID of the backup run to restore from.' }),
    ),
    instanceId: Type.Optional(
      Type.String({ description: 'The ID of the instance that the backup was taken from.' }),
    ),
    kind: Type.Optional(Type.String({ description: 'This is always `sql#restoreBackupContext`.' })),
    project: Type.Optional(
      Type.String({ description: 'The full project ID of the source instance.' }),
    ),
  },
  {
    ref: 'RestoreBackupContext',
    description:
      'Database instance restore from backup context. Backup context contains source instance id and project id.',
  },
)

export type RestoreBackupContext = Static<typeof RestoreBackupContextSchema>

export const InstancesRestoreBackupRequestSchema = Type.Object(
  { restoreBackupContext: Type.Optional(RestoreBackupContextSchema) },
  {
    ref: 'InstancesRestoreBackupRequest',
    description: 'Database instance restore backup request.',
  },
)

export type InstancesRestoreBackupRequest = Static<typeof InstancesRestoreBackupRequestSchema>

export const RotateServerCaContextSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({ description: 'This is always `sql#rotateServerCaContext`.' }),
    ),
    nextVersion: Type.Optional(
      Type.String({
        description:
          'The fingerprint of the next version to be rotated to. If left unspecified, will be rotated to the most recently added server CA version.',
      }),
    ),
  },
  { ref: 'RotateServerCaContext', description: 'Instance rotate server CA context.' },
)

export type RotateServerCaContext = Static<typeof RotateServerCaContextSchema>

export const InstancesRotateServerCaRequestSchema = Type.Object(
  { rotateServerCaContext: Type.Optional(RotateServerCaContextSchema) },
  { ref: 'InstancesRotateServerCaRequest', description: 'Rotate server CA request.' },
)

export type InstancesRotateServerCaRequest = Static<typeof InstancesRotateServerCaRequestSchema>

export const TruncateLogContextSchema = Type.Object(
  {
    kind: Type.Optional(Type.String({ description: 'This is always `sql#truncateLogContext`.' })),
    logType: Type.Optional(
      Type.String({
        description:
          'The type of log to truncate. Valid values are `MYSQL_GENERAL_TABLE` and `MYSQL_SLOW_TABLE`.',
      }),
    ),
  },
  { ref: 'TruncateLogContext', description: 'Database Instance truncate log context.' },
)

export type TruncateLogContext = Static<typeof TruncateLogContextSchema>

export const InstancesTruncateLogRequestSchema = Type.Object(
  { truncateLogContext: Type.Optional(TruncateLogContextSchema) },
  { ref: 'InstancesTruncateLogRequest', description: 'Instance truncate log request.' },
)

export type InstancesTruncateLogRequest = Static<typeof InstancesTruncateLogRequestSchema>

export const SyncFlagsSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The name of the flag.' })),
    value: Type.Optional(
      Type.String({
        description:
          "The value of the flag. This field must be omitted if the flag doesn't take a value.",
      }),
    ),
  },
  {
    ref: 'SyncFlags',
    description:
      'Initial sync flags for certain Cloud SQL APIs. Currently used for the MySQL external server initial dump.',
  },
)

export type SyncFlags = Static<typeof SyncFlagsSchema>

export const MySqlSyncConfigSchema = Type.Object(
  {
    initialSyncFlags: Type.Optional(
      Type.Array(SyncFlagsSchema, { description: 'Flags to use for the initial dump.' }),
    ),
  },
  { ref: 'MySqlSyncConfig', description: 'MySQL-specific external server sync settings.' },
)

export type MySqlSyncConfig = Static<typeof MySqlSyncConfigSchema>

export const OperationErrorsSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(OperationErrorSchema, {
        description: 'The list of errors encountered while processing this operation.',
      }),
    ),
    kind: Type.Optional(Type.String({ description: 'This is always `sql#operationErrors`.' })),
  },
  { ref: 'OperationErrors', description: 'Database instance operation errors list wrapper.' },
)

export type OperationErrors = Static<typeof OperationErrorsSchema>

export const OperationSchema = Type.Object(
  {
    apiWarning: Type.Optional(ApiWarningSchema),
    backupContext: Type.Optional(BackupContextSchema),
    endTime: Type.Optional(
      Type.String({
        description:
          'The time this operation finished in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      }),
    ),
    error: Type.Optional(OperationErrorsSchema),
    exportContext: Type.Optional(ExportContextSchema),
    importContext: Type.Optional(ImportContextSchema),
    insertTime: Type.Optional(
      Type.String({
        description:
          'The time this operation was enqueued in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      }),
    ),
    kind: Type.Optional(Type.String({ description: 'This is always `sql#operation`.' })),
    name: Type.Optional(
      Type.String({
        description:
          'An identifier that uniquely identifies the operation. You can use this identifier to retrieve the Operations resource that has information about the operation.',
      }),
    ),
    operationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SQL_OPERATION_TYPE_UNSPECIFIED'),
          Type.Literal('IMPORT'),
          Type.Literal('EXPORT'),
          Type.Literal('CREATE'),
          Type.Literal('UPDATE'),
          Type.Literal('DELETE'),
          Type.Literal('RESTART'),
          Type.Literal('BACKUP'),
          Type.Literal('SNAPSHOT'),
          Type.Literal('BACKUP_VOLUME'),
          Type.Literal('DELETE_VOLUME'),
          Type.Literal('RESTORE_VOLUME'),
          Type.Literal('INJECT_USER'),
          Type.Literal('CLONE'),
          Type.Literal('STOP_REPLICA'),
          Type.Literal('START_REPLICA'),
          Type.Literal('PROMOTE_REPLICA'),
          Type.Literal('CREATE_REPLICA'),
          Type.Literal('CREATE_USER'),
          Type.Literal('DELETE_USER'),
          Type.Literal('UPDATE_USER'),
          Type.Literal('CREATE_DATABASE'),
          Type.Literal('DELETE_DATABASE'),
          Type.Literal('UPDATE_DATABASE'),
          Type.Literal('FAILOVER'),
          Type.Literal('DELETE_BACKUP'),
          Type.Literal('RECREATE_REPLICA'),
          Type.Literal('TRUNCATE_LOG'),
          Type.Literal('DEMOTE_MASTER'),
          Type.Literal('MAINTENANCE'),
          Type.Literal('ENABLE_PRIVATE_IP'),
          Type.Literal('DEFER_MAINTENANCE'),
          Type.Literal('CREATE_CLONE'),
          Type.Literal('RESCHEDULE_MAINTENANCE'),
          Type.Literal('START_EXTERNAL_SYNC'),
          Type.Literal('LOG_CLEANUP'),
          Type.Literal('AUTO_RESTART'),
          Type.Literal('REENCRYPT'),
          Type.Literal('SWITCHOVER'),
        ],
        {
          description:
            'The type of the operation. Valid values are: * `CREATE` * `DELETE` * `UPDATE` * `RESTART` * `IMPORT` * `EXPORT` * `BACKUP_VOLUME` * `RESTORE_VOLUME` * `CREATE_USER` * `DELETE_USER` * `CREATE_DATABASE` * `DELETE_DATABASE`',
        },
      ),
    ),
    selfLink: Type.Optional(Type.String({ description: 'The URI of this resource.' })),
    startTime: Type.Optional(
      Type.String({
        description:
          'The time this operation actually started in UTC timezone in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('SQL_OPERATION_STATUS_UNSPECIFIED'),
          Type.Literal('PENDING'),
          Type.Literal('RUNNING'),
          Type.Literal('DONE'),
        ],
        { description: 'The status of an operation.' },
      ),
    ),
    targetId: Type.Optional(
      Type.String({ description: 'Name of the database instance related to this operation.' }),
    ),
    targetLink: Type.Optional(Type.String()),
    targetProject: Type.Optional(
      Type.String({
        description: 'The project ID of the target instance related to this operation.',
      }),
    ),
    user: Type.Optional(
      Type.String({ description: 'The email address of the user who initiated this operation.' }),
    ),
  },
  {
    ref: 'Operation',
    description:
      'An Operation resource. For successful operations that return an Operation resource, only the fields relevant to the operation are populated in the resource.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const OperationMetadataSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      }),
    ),
    cancelRequested: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    statusDetail: Type.Optional(
      Type.String({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      }),
    ),
    target: Type.Optional(
      Type.String({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      }),
    ),
    verb: Type.Optional(
      Type.String({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'OperationMetadata',
    description: 'Represents the metadata of the long-running operation.',
  },
)

export type OperationMetadata = Static<typeof OperationMetadataSchema>

export const OperationsListResponseSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(OperationSchema, { description: 'List of operation resources.' }),
    ),
    kind: Type.Optional(Type.String({ description: 'This is always `sql#operationsList`.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'The continuation token, used to page through large result sets. Provide this value in a subsequent request to return the next page of results.',
      }),
    ),
  },
  { ref: 'OperationsListResponse', description: 'Operations list response.' },
)

export type OperationsListResponse = Static<typeof OperationsListResponseSchema>

export const PasswordStatusSchema = Type.Object(
  {
    locked: Type.Optional(
      Type.Boolean({ description: 'If true, user does not have login privileges.' }),
    ),
    passwordExpirationTime: Type.Optional(
      Type.String({ description: 'The expiration time of the current password.' }),
    ),
  },
  { ref: 'PasswordStatus', description: 'Read-only password status.' },
)

export type PasswordStatus = Static<typeof PasswordStatusSchema>

export const PerformDiskShrinkContextSchema = Type.Object(
  {
    targetSizeGb: Type.Optional(
      Type.String({ description: 'The target disk shrink size in GigaBytes.' }),
    ),
  },
  { ref: 'PerformDiskShrinkContext', description: 'Perform disk shrink context.' },
)

export type PerformDiskShrinkContext = Static<typeof PerformDiskShrinkContextSchema>

export const RescheduleSchema = Type.Object(
  {
    rescheduleType: Type.Optional(
      Type.Union(
        [
          Type.Literal('RESCHEDULE_TYPE_UNSPECIFIED'),
          Type.Literal('IMMEDIATE'),
          Type.Literal('NEXT_AVAILABLE_WINDOW'),
          Type.Literal('SPECIFIC_TIME'),
        ],
        { description: 'Required. The type of the reschedule.' },
      ),
    ),
    scheduleTime: Type.Optional(
      Type.String({
        description:
          'Optional. Timestamp when the maintenance shall be rescheduled to if reschedule_type=SPECIFIC_TIME, in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2012-11-15T16:19:00.094Z`.',
      }),
    ),
  },
  { ref: 'Reschedule' },
)

export type Reschedule = Static<typeof RescheduleSchema>

export const SqlExternalSyncSettingErrorSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({ description: 'Additional information about the error encountered.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Can be `sql#externalSyncSettingError` or `sql#externalSyncSettingWarning`.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('SQL_EXTERNAL_SYNC_SETTING_ERROR_TYPE_UNSPECIFIED'),
          Type.Literal('CONNECTION_FAILURE'),
          Type.Literal('BINLOG_NOT_ENABLED'),
          Type.Literal('INCOMPATIBLE_DATABASE_VERSION'),
          Type.Literal('REPLICA_ALREADY_SETUP'),
          Type.Literal('INSUFFICIENT_PRIVILEGE'),
          Type.Literal('UNSUPPORTED_MIGRATION_TYPE'),
          Type.Literal('NO_PGLOGICAL_INSTALLED'),
          Type.Literal('PGLOGICAL_NODE_ALREADY_EXISTS'),
          Type.Literal('INVALID_WAL_LEVEL'),
          Type.Literal('INVALID_SHARED_PRELOAD_LIBRARY'),
          Type.Literal('INSUFFICIENT_MAX_REPLICATION_SLOTS'),
          Type.Literal('INSUFFICIENT_MAX_WAL_SENDERS'),
          Type.Literal('INSUFFICIENT_MAX_WORKER_PROCESSES'),
          Type.Literal('UNSUPPORTED_EXTENSIONS'),
          Type.Literal('INVALID_RDS_LOGICAL_REPLICATION'),
          Type.Literal('INVALID_LOGGING_SETUP'),
          Type.Literal('INVALID_DB_PARAM'),
          Type.Literal('UNSUPPORTED_GTID_MODE'),
          Type.Literal('SQLSERVER_AGENT_NOT_RUNNING'),
          Type.Literal('UNSUPPORTED_TABLE_DEFINITION'),
          Type.Literal('UNSUPPORTED_DEFINER'),
          Type.Literal('SQLSERVER_SERVERNAME_MISMATCH'),
          Type.Literal('PRIMARY_ALREADY_SETUP'),
          Type.Literal('UNSUPPORTED_BINLOG_FORMAT'),
          Type.Literal('BINLOG_RETENTION_SETTING'),
          Type.Literal('UNSUPPORTED_STORAGE_ENGINE'),
          Type.Literal('LIMITED_SUPPORT_TABLES'),
          Type.Literal('EXISTING_DATA_IN_REPLICA'),
          Type.Literal('MISSING_OPTIONAL_PRIVILEGES'),
          Type.Literal('RISKY_BACKUP_ADMIN_PRIVILEGE'),
          Type.Literal('INSUFFICIENT_GCS_PERMISSIONS'),
          Type.Literal('INVALID_FILE_INFO'),
          Type.Literal('UNSUPPORTED_DATABASE_SETTINGS'),
          Type.Literal('MYSQL_PARALLEL_IMPORT_INSUFFICIENT_PRIVILEGE'),
          Type.Literal('LOCAL_INFILE_OFF'),
          Type.Literal('TURN_ON_PITR_AFTER_PROMOTE'),
          Type.Literal('INCOMPATIBLE_DATABASE_MINOR_VERSION'),
          Type.Literal('SOURCE_MAX_SUBSCRIPTIONS'),
          Type.Literal('UNABLE_TO_VERIFY_DEFINERS'),
          Type.Literal('SUBSCRIPTION_CALCULATION_STATUS'),
          Type.Literal('PG_SUBSCRIPTION_COUNT'),
          Type.Literal('PG_SYNC_PARALLEL_LEVEL'),
          Type.Literal('INSUFFICIENT_DISK_SIZE'),
          Type.Literal('INSUFFICIENT_MACHINE_TIER'),
        ],
        { description: 'Identifies the specific error that occurred.' },
      ),
    ),
  },
  {
    ref: 'SqlExternalSyncSettingError',
    description: 'External primary instance migration setting error/warning.',
  },
)

export type SqlExternalSyncSettingError = Static<typeof SqlExternalSyncSettingErrorSchema>

export const SqlInstancesGetDiskShrinkConfigResponseSchema = Type.Object(
  {
    kind: Type.Optional(Type.String({ description: 'This is always `sql#getDiskShrinkConfig`.' })),
    message: Type.Optional(Type.String({ description: 'Additional message to customers.' })),
    minimalTargetSizeGb: Type.Optional(
      Type.String({ description: 'The minimum size to which a disk can be shrunk in GigaBytes.' }),
    ),
  },
  {
    ref: 'SqlInstancesGetDiskShrinkConfigResponse',
    description: 'Instance get disk shrink config response.',
  },
)

export type SqlInstancesGetDiskShrinkConfigResponse = Static<
  typeof SqlInstancesGetDiskShrinkConfigResponseSchema
>

export const SqlInstancesGetLatestRecoveryTimeResponseSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({ description: 'This is always `sql#getLatestRecoveryTime`.' }),
    ),
    latestRecoveryTime: Type.Optional(
      Type.String({
        description: 'Timestamp, identifies the latest recovery time of the source instance.',
      }),
    ),
  },
  {
    ref: 'SqlInstancesGetLatestRecoveryTimeResponse',
    description: 'Instance get latest recovery time response.',
  },
)

export type SqlInstancesGetLatestRecoveryTimeResponse = Static<
  typeof SqlInstancesGetLatestRecoveryTimeResponseSchema
>

export const SqlInstancesRescheduleMaintenanceRequestBodySchema = Type.Object(
  { reschedule: Type.Optional(RescheduleSchema) },
  {
    ref: 'SqlInstancesRescheduleMaintenanceRequestBody',
    description: 'Reschedule options for maintenance windows.',
  },
)

export type SqlInstancesRescheduleMaintenanceRequestBody = Static<
  typeof SqlInstancesRescheduleMaintenanceRequestBodySchema
>

export const SqlInstancesResetReplicaSizeRequestSchema = Type.Object(
  {},
  {
    ref: 'SqlInstancesResetReplicaSizeRequest',
    description: 'Instance reset replica size request.',
  },
)

export type SqlInstancesResetReplicaSizeRequest = Static<
  typeof SqlInstancesResetReplicaSizeRequestSchema
>

export const SqlInstancesStartExternalSyncRequestSchema = Type.Object(
  {
    mysqlSyncConfig: Type.Optional(MySqlSyncConfigSchema),
    skipVerification: Type.Optional(
      Type.Boolean({ description: 'Whether to skip the verification step (VESS).' }),
    ),
    syncMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXTERNAL_SYNC_MODE_UNSPECIFIED'),
          Type.Literal('ONLINE'),
          Type.Literal('OFFLINE'),
        ],
        { description: 'External sync mode.' },
      ),
    ),
    syncParallelLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXTERNAL_SYNC_PARALLEL_LEVEL_UNSPECIFIED'),
          Type.Literal('MIN'),
          Type.Literal('OPTIMAL'),
          Type.Literal('MAX'),
        ],
        {
          description:
            'Optional. Parallel level for initial data sync. Currently only applicable for MySQL.',
        },
      ),
    ),
  },
  {
    ref: 'SqlInstancesStartExternalSyncRequest',
    description: 'Instance start external sync request.',
  },
)

export type SqlInstancesStartExternalSyncRequest = Static<
  typeof SqlInstancesStartExternalSyncRequestSchema
>

export const SqlInstancesVerifyExternalSyncSettingsRequestSchema = Type.Object(
  {
    mysqlSyncConfig: Type.Optional(MySqlSyncConfigSchema),
    syncMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('EXTERNAL_SYNC_MODE_UNSPECIFIED'),
          Type.Literal('ONLINE'),
          Type.Literal('OFFLINE'),
        ],
        { description: 'External sync mode' },
      ),
    ),
    verifyConnectionOnly: Type.Optional(
      Type.Boolean({ description: 'Flag to enable verifying connection only' }),
    ),
    verifyReplicationOnly: Type.Optional(
      Type.Boolean({
        description: 'Optional. Flag to verify settings required by replication setup only',
      }),
    ),
  },
  {
    ref: 'SqlInstancesVerifyExternalSyncSettingsRequest',
    description: 'Instance verify external sync settings request.',
  },
)

export type SqlInstancesVerifyExternalSyncSettingsRequest = Static<
  typeof SqlInstancesVerifyExternalSyncSettingsRequestSchema
>

export const SqlInstancesVerifyExternalSyncSettingsResponseSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(SqlExternalSyncSettingErrorSchema, {
        description: 'List of migration violations.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'This is always `sql#migrationSettingErrorList`.' }),
    ),
    warnings: Type.Optional(
      Type.Array(SqlExternalSyncSettingErrorSchema, { description: 'List of migration warnings.' }),
    ),
  },
  {
    ref: 'SqlInstancesVerifyExternalSyncSettingsResponse',
    description: 'Instance verify external sync settings response.',
  },
)

export type SqlInstancesVerifyExternalSyncSettingsResponse = Static<
  typeof SqlInstancesVerifyExternalSyncSettingsResponseSchema
>

export const SqlServerUserDetailsSchema = Type.Object(
  {
    disabled: Type.Optional(Type.Boolean({ description: 'If the user has been disabled' })),
    serverRoles: Type.Optional(
      Type.Array(Type.String(), { description: 'The server roles for this user' }),
    ),
  },
  {
    ref: 'SqlServerUserDetails',
    description: 'Represents a Sql Server user on the Cloud SQL instance.',
  },
)

export type SqlServerUserDetails = Static<typeof SqlServerUserDetailsSchema>

export const SslCertDetailSchema = Type.Object(
  {
    certInfo: Type.Optional(SslCertSchema),
    certPrivateKey: Type.Optional(
      Type.String({
        description:
          'The private key for the client cert, in pem format. Keep private in order to protect your security.',
      }),
    ),
  },
  { ref: 'SslCertDetail', description: 'SslCertDetail.' },
)

export type SslCertDetail = Static<typeof SslCertDetailSchema>

export const SslCertsCreateEphemeralRequestSchema = Type.Object(
  {
    access_token: Type.Optional(
      Type.String({ description: 'Access token to include in the signed certificate.' }),
    ),
    public_key: Type.Optional(
      Type.String({ description: 'PEM encoded public key to include in the signed certificate.' }),
    ),
  },
  {
    ref: 'SslCertsCreateEphemeralRequest',
    description: 'SslCerts create ephemeral certificate request.',
  },
)

export type SslCertsCreateEphemeralRequest = Static<typeof SslCertsCreateEphemeralRequestSchema>

export const SslCertsInsertRequestSchema = Type.Object(
  {
    commonName: Type.Optional(
      Type.String({
        description:
          'User supplied name. Must be a distinct name from the other certificates for this instance.',
      }),
    ),
  },
  { ref: 'SslCertsInsertRequest', description: 'SslCerts insert request.' },
)

export type SslCertsInsertRequest = Static<typeof SslCertsInsertRequestSchema>

export const SslCertsInsertResponseSchema = Type.Object(
  {
    clientCert: Type.Optional(SslCertDetailSchema),
    kind: Type.Optional(Type.String({ description: 'This is always `sql#sslCertsInsert`.' })),
    operation: Type.Optional(OperationSchema),
    serverCaCert: Type.Optional(SslCertSchema),
  },
  { ref: 'SslCertsInsertResponse', description: 'SslCert insert response.' },
)

export type SslCertsInsertResponse = Static<typeof SslCertsInsertResponseSchema>

export const SslCertsListResponseSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(SslCertSchema, { description: 'List of client certificates for the instance.' }),
    ),
    kind: Type.Optional(Type.String({ description: 'This is always `sql#sslCertsList`.' })),
  },
  { ref: 'SslCertsListResponse', description: 'SslCerts list response.' },
)

export type SslCertsListResponse = Static<typeof SslCertsListResponseSchema>

export const TierSchema = Type.Object(
  {
    DiskQuota: Type.Optional(
      Type.String({ description: 'The maximum disk size of this tier in bytes.' }),
    ),
    RAM: Type.Optional(
      Type.String({ description: 'The maximum RAM usage of this tier in bytes.' }),
    ),
    kind: Type.Optional(Type.String({ description: 'This is always `sql#tier`.' })),
    region: Type.Optional(
      Type.Array(Type.String(), { description: 'The applicable regions for this tier.' }),
    ),
    tier: Type.Optional(
      Type.String({
        description:
          'An identifier for the machine type, for example, `db-custom-1-3840`. For related information, see [Pricing](/sql/pricing).',
      }),
    ),
  },
  { ref: 'Tier', description: 'A Google Cloud SQL service tier resource.' },
)

export type Tier = Static<typeof TierSchema>

export const TiersListResponseSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(TierSchema, { description: 'List of tiers.' })),
    kind: Type.Optional(Type.String({ description: 'This is always `sql#tiersList`.' })),
  },
  { ref: 'TiersListResponse', description: 'Tiers list response.' },
)

export type TiersListResponse = Static<typeof TiersListResponseSchema>

export const UserPasswordValidationPolicySchema = Type.Object(
  {
    allowedFailedAttempts: Type.Optional(
      Type.Integer({
        description: 'Number of failed login attempts allowed before user get locked.',
      }),
    ),
    enableFailedAttemptsCheck: Type.Optional(
      Type.Boolean({ description: 'If true, failed login attempts check will be enabled.' }),
    ),
    enablePasswordVerification: Type.Optional(
      Type.Boolean({
        description:
          'If true, the user must specify the current password before changing the password. This flag is supported only for MySQL.',
      }),
    ),
    passwordExpirationDuration: Type.Optional(
      Type.String({ description: 'Expiration duration after password is updated.' }),
    ),
    status: Type.Optional(PasswordStatusSchema),
  },
  { ref: 'UserPasswordValidationPolicy', description: 'User level password validation policy.' },
)

export type UserPasswordValidationPolicy = Static<typeof UserPasswordValidationPolicySchema>

export const UserSchema = Type.Object(
  {
    dualPasswordType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DUAL_PASSWORD_TYPE_UNSPECIFIED'),
          Type.Literal('NO_MODIFY_DUAL_PASSWORD'),
          Type.Literal('NO_DUAL_PASSWORD'),
          Type.Literal('DUAL_PASSWORD'),
        ],
        { description: 'Dual password status for the user.' },
      ),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'This field is deprecated and will be removed from a future version of the API.',
      }),
    ),
    host: Type.Optional(
      Type.String({
        description:
          "Optional. The host from which the user can connect. For `insert` operations, host defaults to an empty string. For `update` operations, host is specified as part of the request URL. The host name cannot be updated after insertion. For a MySQL instance, it's required; for a PostgreSQL or SQL Server instance, it's optional.",
      }),
    ),
    instance: Type.Optional(
      Type.String({
        description:
          'The name of the Cloud SQL instance. This does not include the project ID. Can be omitted for `update` because it is already specified on the URL.',
      }),
    ),
    kind: Type.Optional(Type.String({ description: 'This is always `sql#user`.' })),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the user in the Cloud SQL instance. Can be omitted for `update` because it is already specified in the URL.',
      }),
    ),
    password: Type.Optional(Type.String({ description: 'The password for the user.' })),
    passwordPolicy: Type.Optional(UserPasswordValidationPolicySchema),
    project: Type.Optional(
      Type.String({
        description:
          'The project ID of the project containing the Cloud SQL database. The Google apps domain is prefixed if applicable. Can be omitted for `update` because it is already specified on the URL.',
      }),
    ),
    sqlserverUserDetails: Type.Optional(SqlServerUserDetailsSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('BUILT_IN'),
          Type.Literal('CLOUD_IAM_USER'),
          Type.Literal('CLOUD_IAM_SERVICE_ACCOUNT'),
          Type.Literal('CLOUD_IAM_GROUP'),
          Type.Literal('CLOUD_IAM_GROUP_USER'),
          Type.Literal('CLOUD_IAM_GROUP_SERVICE_ACCOUNT'),
        ],
        {
          description:
            "The user type. It determines the method to authenticate the user during login. The default is the database's built-in user type.",
        },
      ),
    ),
  },
  { ref: 'User', description: 'A Cloud SQL user resource.' },
)

export type User = Static<typeof UserSchema>

export const UsersListResponseSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(UserSchema, { description: 'List of user resources in the instance.' }),
    ),
    kind: Type.Optional(Type.String({ description: 'This is always `sql#usersList`.' })),
    nextPageToken: Type.Optional(Type.String({ description: 'Unused.', deprecated: true })),
  },
  { ref: 'UsersListResponse', description: 'User list response.' },
)

export type UsersListResponse = Static<typeof UsersListResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
