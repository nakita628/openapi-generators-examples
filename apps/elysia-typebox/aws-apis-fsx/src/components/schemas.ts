import { t } from 'elysia'

export const AlternateDNSNameSchema = t.String({
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{4,253}$',
  minLength: 4,
  maxLength: 253,
})

export const AliasLifecycleSchema = t.UnionEnum(
  ['AVAILABLE', 'CREATING', 'DELETING', 'CREATE_FAILED', 'DELETE_FAILED'],
  { default: undefined },
)

export const AliasSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([AlternateDNSNameSchema, t.Unknown()])),
    Lifecycle: t.Optional(t.Intersect([AliasLifecycleSchema, t.Unknown()])),
  },
  {
    description:
      'A DNS alias that is associated with the file system. You can use a DNS alias to access a file system using user-defined DNS names, in addition to the default DNS name that Amazon FSx assigns to the file system. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-dns-aliases.html">DNS aliases</a> in the <i>FSx for Windows File Server User Guide</i>.',
  },
)

export const AliasesSchema = t.Array(AliasSchema, {
  maxItems: 50,
  description:
    'An array of one or more DNS aliases that are currently associated with the Amazon FSx file system. Aliases allow you to use existing DNS names to access the data in your Amazon FSx file system. You can associate up to 50 aliases with a file system at any time. You can associate additional DNS aliases after you create the file system using the AssociateFileSystemAliases operation. You can remove DNS aliases from the file system after it is created using the DisassociateFileSystemAliases operation. You only need to specify the alias name in the request payload. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-dns-aliases.html">DNS aliases</a>.',
})

export const AssociateFileSystemAliasesResponseSchema = t.Object(
  { Aliases: t.Optional(t.Intersect([AliasesSchema, t.Unknown()])) },
  {
    description:
      'The system generated response showing the DNS aliases that Amazon FSx is attempting to associate with the file system. Use the API operation to monitor the status of the aliases Amazon FSx is associating with the file system. It can take up to 2.5 minutes for the alias status to change from <code>CREATING</code> to <code>AVAILABLE</code>. ',
  },
)

export const ClientRequestTokenSchema = t.String({
  pattern: '[A-za-z0-9_.-]{0,63}$',
  minLength: 1,
  maxLength: 63,
  description:
    '(Optional) An idempotency token for resource creation, in a string of up to 63 ASCII characters. This token is automatically filled on your behalf when you use the Command Line Interface (CLI) or an Amazon Web Services SDK.',
})

export const FileSystemIdSchema = t.String({
  pattern: '^(fs-[0-9a-f]{8,})$',
  minLength: 11,
  maxLength: 21,
  description: 'The globally unique ID of the file system, assigned by Amazon FSx.',
})

export const AlternateDNSNamesSchema = t.Array(AlternateDNSNameSchema, { maxItems: 50 })

export const AssociateFileSystemAliasesRequestSchema = t.Object(
  {
    ClientRequestToken: t.Optional(ClientRequestTokenSchema),
    FileSystemId: t.Intersect([FileSystemIdSchema, t.Unknown()]),
    Aliases: t.Intersect([AlternateDNSNamesSchema, t.Unknown()]),
  },
  {
    title: 'AssociateFileSystemAliasesRequest',
    description:
      'The request object specifying one or more DNS alias names to associate with an Amazon FSx for Windows File Server file system.',
  },
)

export const BadRequestSchema = t.Unknown()

export const FileSystemNotFoundSchema = t.Unknown()

export const InternalServerErrorSchema = t.Unknown()

export const DataRepositoryTaskLifecycleSchema = t.UnionEnum(
  ['PENDING', 'EXECUTING', 'FAILED', 'SUCCEEDED', 'CANCELED', 'CANCELING'],
  { default: undefined },
)

export const TaskIdSchema = t.String({
  pattern: '^(task-[0-9a-f]{17,})$',
  minLength: 12,
  maxLength: 128,
})

export const CancelDataRepositoryTaskResponseSchema = t.Object({
  Lifecycle: t.Optional(t.Intersect([DataRepositoryTaskLifecycleSchema, t.Unknown()])),
  TaskId: t.Optional(t.Intersect([TaskIdSchema, t.Unknown()])),
})

export const CancelDataRepositoryTaskRequestSchema = t.Object(
  { TaskId: t.Intersect([TaskIdSchema, t.Unknown()]) },
  { title: 'CancelDataRepositoryTaskRequest', description: 'Cancels a data repository task.' },
)

export const UnsupportedOperationSchema = t.Unknown()

export const DataRepositoryTaskNotFoundSchema = t.Unknown()

export const DataRepositoryTaskEndedSchema = t.Unknown()

export const BackupIdSchema = t.String({
  pattern: '^(backup-[0-9a-f]{8,})$',
  minLength: 12,
  maxLength: 128,
  description: 'The ID of the source backup. Specifies the backup that you are copying.',
})

export const BackupLifecycleSchema = t.UnionEnum(
  ['AVAILABLE', 'CREATING', 'TRANSFERRING', 'DELETED', 'FAILED', 'PENDING', 'COPYING'],
  {
    description:
      "<p>The lifecycle status of the backup.</p> <ul> <li> <p> <code>AVAILABLE</code> - The backup is fully available.</p> </li> <li> <p> <code>PENDING</code> - For user-initiated backups on Lustre file systems only; Amazon FSx hasn't started creating the backup.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the new user-initiated backup.</p> </li> <li> <p> <code>TRANSFERRING</code> - For user-initiated backups on Lustre file systems only; Amazon FSx is backing up the file system.</p> </li> <li> <p> <code>COPYING</code> - Amazon FSx is copying the backup.</p> </li> <li> <p> <code>DELETED</code> - Amazon FSx deleted the backup and it's no longer available.</p> </li> <li> <p> <code>FAILED</code> - Amazon FSx couldn't finish the backup.</p> </li> </ul>",
    default: undefined,
  },
)

export const ErrorMessageSchema = t.String({
  minLength: 1,
  maxLength: 256,
  description: 'A detailed error message.',
})

export const BackupFailureDetailsSchema = t.Object(
  { Message: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])) },
  { description: 'If backup creation fails, this structure contains the details of that failure.' },
)

export const BackupTypeSchema = t.UnionEnum(['AUTOMATIC', 'USER_INITIATED', 'AWS_BACKUP'], {
  description: 'The type of the backup.',
  default: undefined,
})

export const ProgressPercentSchema = t.Integer({
  minimum: 0,
  maximum: 100,
  description: 'The current percent of progress of an asynchronous task.',
})

export const CreationTimeSchema = t.Date({
  description:
    'The time that the resource was created, in seconds (since 1970-01-01T00:00:00Z), also known as Unix time.',
})

export const KmsKeyIdSchema = t.String({
  pattern: '^.{1,2048}$',
  minLength: 1,
  maxLength: 2048,
  description:
    '<p>Specifies the ID of the Key Management Service (KMS) key to use for encrypting data on Amazon FSx file systems, as follows:</p> <ul> <li> <p>Amazon FSx for Lustre <code>PERSISTENT_1</code> and <code>PERSISTENT_2</code> deployment types only.</p> <p> <code>SCRATCH_1</code> and <code>SCRATCH_2</code> types are encrypted using the Amazon FSx service KMS key for your account.</p> </li> <li> <p>Amazon FSx for NetApp ONTAP</p> </li> <li> <p>Amazon FSx for OpenZFS</p> </li> <li> <p>Amazon FSx for Windows File Server</p> </li> </ul> <p>If a <code>KmsKeyId</code> isn\'t specified, the Amazon FSx-managed KMS key for your account is used. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_Encrypt.html">Encrypt</a> in the <i>Key Management Service API Reference</i>.</p>',
})

export const ResourceARNSchema = t.String({
  pattern:
    '^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!/).{0,1024}$',
  minLength: 8,
  maxLength: 512,
  description:
    'The Amazon Resource Name (ARN) for a given resource. ARNs uniquely identify Amazon Web Services resources. We require an ARN when you need to specify a resource unambiguously across all of Amazon Web Services. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
})

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
  description:
    'A string of 1 to 128 characters that specifies the key for a tag. Tag keys must be unique for the resource to which they are attached.',
})

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
  description:
    "A string of 0 to 256 characters that specifies the value for a tag. Tag values can be null and don't have to be unique in a tag set.",
})

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  { description: 'Specifies a key-value pair for a resource tag.' },
)

export const TagsSchema = t.Array(TagSchema, {
  minItems: 1,
  maxItems: 50,
  description: 'A list of <code>Tag</code> values, with a maximum of 50 elements.',
})

export const AWSAccountIdSchema = t.String({
  pattern: '^\\d{12}$',
  minLength: 12,
  maxLength: 12,
  description:
    'An Amazon Web Services account ID. This ID is a 12-digit number that you use to construct Amazon Resource Names (ARNs) for resources.',
})

export const FileSystemTypeSchema = t.UnionEnum(['WINDOWS', 'LUSTRE', 'ONTAP', 'OPENZFS'], {
  description: 'The type of file system.',
  default: undefined,
})

export const FileSystemLifecycleSchema = t.UnionEnum(
  [
    'AVAILABLE',
    'CREATING',
    'FAILED',
    'DELETING',
    'MISCONFIGURED',
    'UPDATING',
    'MISCONFIGURED_UNAVAILABLE',
  ],
  { description: 'The lifecycle status of the file system.', default: undefined },
)

export const FileSystemFailureDetailsSchema = t.Object(
  { Message: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])) },
  { description: 'A structure providing details of any failures that occurred.' },
)

export const StorageCapacitySchema = t.Integer({
  minimum: 0,
  maximum: 2147483647,
  description: 'The storage capacity for your Amazon FSx file system, in gibibytes.',
})

export const StorageTypeSchema = t.UnionEnum(['SSD', 'HDD'], {
  description: 'The storage type for your Amazon FSx file system.',
  default: undefined,
})

export const VpcIdSchema = t.String({
  pattern: '^(vpc-[0-9a-f]{8,})$',
  minLength: 12,
  maxLength: 21,
  description:
    'The ID of your virtual private cloud (VPC). For more information, see <a href="https://docs.aws.amazon.com/AmazonVPC/latest/UserGuide/VPC_Subnets.html">VPC and subnets</a> in the <i>Amazon VPC User Guide</i>.',
})

export const SubnetIdSchema = t.String({
  pattern: '^(subnet-[0-9a-f]{8,})$',
  minLength: 15,
  maxLength: 24,
  description:
    'The ID for a subnet. A <i>subnet</i> is a range of IP addresses in your virtual private cloud (VPC). For more information, see <a href="https://docs.aws.amazon.com/AmazonVPC/latest/UserGuide/VPC_Subnets.html">VPC and subnets</a> in the <i>Amazon VPC User Guide.</i> ',
})

export const SubnetIdsSchema = t.Array(SubnetIdSchema, {
  maxItems: 50,
  description:
    'A list of subnet IDs that the cache will be accessible from. You can specify only one subnet ID in a call to the <code>CreateFileCache</code> operation.',
})

export const NetworkInterfaceIdSchema = t.String({
  pattern: '^(eni-[0-9a-f]{8,})$',
  minLength: 12,
  maxLength: 21,
  description:
    'An elastic network interface ID. An elastic network interface is a logical networking component in a virtual private cloud (VPC) that represents a virtual network card. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html">Elastic Network Interfaces</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
})

export const NetworkInterfaceIdsSchema = t.Array(NetworkInterfaceIdSchema, {
  maxItems: 50,
  description: 'A list of network interface IDs.',
})

export const DNSNameSchema = t.String({
  pattern: '^((fs|fc)i?-[0-9a-f]{8,}\\..{4,253})$',
  minLength: 16,
  maxLength: 275,
  description:
    'The Domain Name Service (DNS) name for the file system. You can mount your file system using its DNS name.',
})

export const DirectoryIdSchema = t.String({
  pattern: '^d-[0-9a-f]{10}$',
  minLength: 12,
  maxLength: 12,
})

export const ActiveDirectoryFullyQualifiedNameSchema = t.String({
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,255}$',
  minLength: 1,
  maxLength: 255,
})

export const OrganizationalUnitDistinguishedNameSchema = t.String({
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,2000}$',
  minLength: 1,
  maxLength: 2000,
})

export const FileSystemAdministratorsGroupNameSchema = t.String({
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,256}$',
  minLength: 1,
  maxLength: 256,
})

export const DirectoryUserNameSchema = t.String({
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,256}$',
  minLength: 1,
  maxLength: 256,
})

export const IpAddressSchema = t.String({
  pattern:
    '^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$',
  minLength: 7,
  maxLength: 15,
})

export const DnsIpsSchema = t.Array(IpAddressSchema, { minItems: 1, maxItems: 3 })

export const SelfManagedActiveDirectoryAttributesSchema = t.Object(
  {
    DomainName: t.Optional(t.Intersect([ActiveDirectoryFullyQualifiedNameSchema, t.Unknown()])),
    OrganizationalUnitDistinguishedName: t.Optional(
      t.Intersect([OrganizationalUnitDistinguishedNameSchema, t.Unknown()]),
    ),
    FileSystemAdministratorsGroup: t.Optional(
      t.Intersect([FileSystemAdministratorsGroupNameSchema, t.Unknown()]),
    ),
    UserName: t.Optional(t.Intersect([DirectoryUserNameSchema, t.Unknown()])),
    DnsIps: t.Optional(t.Intersect([DnsIpsSchema, t.Unknown()])),
  },
  {
    description:
      'The configuration of the self-managed Microsoft Active Directory (AD) directory to which the Windows File Server or ONTAP storage virtual machine (SVM) instance is joined.',
  },
)

export const WindowsDeploymentTypeSchema = t.UnionEnum(
  ['MULTI_AZ_1', 'SINGLE_AZ_1', 'SINGLE_AZ_2'],
  { default: undefined },
)

export const MegabytesPerSecondSchema = t.Integer({
  minimum: 8,
  maximum: 100000,
  description:
    'The sustained throughput of an Amazon FSx file system in Megabytes per second (MBps).',
})

export const FileSystemMaintenanceOperationSchema = t.UnionEnum(['PATCHING', 'BACKING_UP'], {
  description: 'An enumeration specifying the currently ongoing maintenance operation.',
  default: undefined,
})

export const FileSystemMaintenanceOperationsSchema = t.Array(FileSystemMaintenanceOperationSchema, {
  maxItems: 20,
  description: 'A list of maintenance operations.',
})

export const WeeklyTimeSchema = t.String({
  pattern: '^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$',
  minLength: 7,
  maxLength: 7,
  description:
    '<p>A recurring weekly time, in the format <code>D:HH:MM</code>. </p> <p> <code>D</code> is the day of the week, for which 1 represents Monday and 7 represents Sunday. For further details, see <a href="https://en.wikipedia.org/wiki/ISO_week_date">the ISO-8601 spec as described on Wikipedia</a>.</p> <p> <code>HH</code> is the zero-padded hour of the day (0-23), and <code>MM</code> is the zero-padded minute of the hour. </p> <p>For example, <code>1:05:00</code> specifies maintenance at 5 AM Monday.</p>',
})

export const DailyTimeSchema = t.String({
  pattern: '^([01]\\d|2[0-3]):?([0-5]\\d)$',
  minLength: 5,
  maxLength: 5,
  description:
    'A recurring daily time, in the format <code>HH:MM</code>. <code>HH</code> is the zero-padded hour of the day (0-23), and <code>MM</code> is the zero-padded minute of the hour. For example, <code>05:00</code> specifies 5 AM daily. ',
})

export const AutomaticBackupRetentionDaysSchema = t.Integer({
  minimum: 0,
  maximum: 90,
  description:
    'The number of days to retain automatic backups. Setting this property to <code>0</code> disables automatic backups. You can retain automatic backups for a maximum of 90 days. The default is <code>0</code>.',
})

export const FlagSchema = t.Boolean()

export const WindowsAccessAuditLogLevelSchema = t.UnionEnum(
  ['DISABLED', 'SUCCESS_ONLY', 'FAILURE_ONLY', 'SUCCESS_AND_FAILURE'],
  { default: undefined },
)

export const GeneralARNSchema = t.String({
  pattern: '^arn:[^:]{1,63}:[^:]{0,63}:[^:]{0,63}:(?:|\\d{12}):[^/].{0,1023}$',
  minLength: 8,
  maxLength: 1024,
})

export const WindowsAuditLogConfigurationSchema = t.Object(
  {
    FileAccessAuditLogLevel: t.Intersect([WindowsAccessAuditLogLevelSchema, t.Unknown()]),
    FileShareAccessAuditLogLevel: t.Intersect([WindowsAccessAuditLogLevelSchema, t.Unknown()]),
    AuditLogDestination: t.Optional(t.Intersect([GeneralARNSchema, t.Unknown()])),
  },
  {
    description:
      'The configuration that Amazon FSx for Windows File Server uses to audit and log user accesses of files, folders, and file shares on the Amazon FSx for Windows File Server file system. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/file-access-auditing.html"> File access auditing</a>.',
  },
)

export const WindowsFileSystemConfigurationSchema = t.Object(
  {
    ActiveDirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
    SelfManagedActiveDirectoryConfiguration: t.Optional(SelfManagedActiveDirectoryAttributesSchema),
    DeploymentType: t.Optional(t.Intersect([WindowsDeploymentTypeSchema, t.Unknown()])),
    RemoteAdministrationEndpoint: t.Optional(t.Intersect([DNSNameSchema, t.Unknown()])),
    PreferredSubnetId: t.Optional(t.Intersect([SubnetIdSchema, t.Unknown()])),
    PreferredFileServerIp: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
    ThroughputCapacity: t.Optional(t.Intersect([MegabytesPerSecondSchema, t.Unknown()])),
    MaintenanceOperationsInProgress: t.Optional(
      t.Intersect([FileSystemMaintenanceOperationsSchema, t.Unknown()]),
    ),
    WeeklyMaintenanceStartTime: t.Optional(t.Intersect([WeeklyTimeSchema, t.Unknown()])),
    DailyAutomaticBackupStartTime: t.Optional(t.Intersect([DailyTimeSchema, t.Unknown()])),
    AutomaticBackupRetentionDays: t.Optional(
      t.Intersect([AutomaticBackupRetentionDaysSchema, t.Unknown()]),
    ),
    CopyTagsToBackups: t.Optional(t.Intersect([FlagSchema, t.Unknown()])),
    Aliases: t.Optional(AliasesSchema),
    AuditLogConfiguration: t.Optional(
      t.Intersect([WindowsAuditLogConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'The configuration for this Microsoft Windows file system.' },
)

export const DataRepositoryLifecycleSchema = t.UnionEnum(
  ['CREATING', 'AVAILABLE', 'MISCONFIGURED', 'UPDATING', 'DELETING', 'FAILED'],
  { default: undefined },
)

export const ArchivePathSchema = t.String({
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{3,4357}$',
  minLength: 3,
  maxLength: 4357,
})

export const MegabytesSchema = t.Integer({ minimum: 1, maximum: 512000 })

export const AutoImportPolicyTypeSchema = t.UnionEnum(
  ['NONE', 'NEW', 'NEW_CHANGED', 'NEW_CHANGED_DELETED'],
  { default: undefined },
)

export const DataRepositoryFailureDetailsSchema = t.Object(
  { Message: t.Optional(ErrorMessageSchema) },
  {
    description:
      'Provides detailed information about the data repository if its <code>Lifecycle</code> is set to <code>MISCONFIGURED</code> or <code>FAILED</code>.',
  },
)

export const DataRepositoryConfigurationSchema = t.Object(
  {
    Lifecycle: t.Optional(t.Intersect([DataRepositoryLifecycleSchema, t.Unknown()])),
    ImportPath: t.Optional(t.Intersect([ArchivePathSchema, t.Unknown()])),
    ExportPath: t.Optional(t.Intersect([ArchivePathSchema, t.Unknown()])),
    ImportedFileChunkSize: t.Optional(t.Intersect([MegabytesSchema, t.Unknown()])),
    AutoImportPolicy: t.Optional(t.Intersect([AutoImportPolicyTypeSchema, t.Unknown()])),
    FailureDetails: t.Optional(DataRepositoryFailureDetailsSchema),
  },
  {
    description:
      '<p>The data repository configuration object for Lustre file systems returned in the response of the <code>CreateFileSystem</code> operation.</p> <p>This data type is not supported on file systems with a data repository association. For file systems with a data repository association, see .</p>',
  },
)

export const LustreDeploymentTypeSchema = t.UnionEnum(
  ['SCRATCH_1', 'SCRATCH_2', 'PERSISTENT_1', 'PERSISTENT_2'],
  { default: undefined },
)

export const PerUnitStorageThroughputSchema = t.Integer({ minimum: 12, maximum: 1000 })

export const LustreFileSystemMountNameSchema = t.String({
  pattern: '^([A-Za-z0-9_-]{1,8})$',
  minLength: 1,
  maxLength: 8,
})

export const DriveCacheTypeSchema = t.UnionEnum(['NONE', 'READ'], { default: undefined })

export const DataCompressionTypeSchema = t.UnionEnum(['NONE', 'LZ4'], { default: undefined })

export const LustreAccessAuditLogLevelSchema = t.UnionEnum(
  ['DISABLED', 'WARN_ONLY', 'ERROR_ONLY', 'WARN_ERROR'],
  { default: undefined },
)

export const LustreLogConfigurationSchema = t.Object(
  {
    Level: t.Intersect([LustreAccessAuditLogLevelSchema, t.Unknown()]),
    Destination: t.Optional(t.Intersect([GeneralARNSchema, t.Unknown()])),
  },
  {
    description:
      'The configuration for Lustre logging used to write the enabled logging events for your Amazon FSx for Lustre file system or Amazon File Cache resource to Amazon CloudWatch Logs.',
  },
)

export const LustreRootSquashSchema = t.String({
  pattern: '^([0-9]{1,10}):([0-9]{1,10})$',
  minLength: 3,
  maxLength: 21,
})

export const LustreNoSquashNidSchema = t.String({
  pattern: '^([0-9\\[\\]\\-]*\\.){3}([0-9\\[\\]\\-]*)@tcp$',
  minLength: 11,
  maxLength: 43,
})

export const LustreNoSquashNidsSchema = t.Array(LustreNoSquashNidSchema, { maxItems: 64 })

export const LustreRootSquashConfigurationSchema = t.Object(
  {
    RootSquash: t.Optional(t.Intersect([LustreRootSquashSchema, t.Unknown()])),
    NoSquashNids: t.Optional(t.Intersect([LustreNoSquashNidsSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The configuration for Lustre root squash used to restrict root-level access from clients that try to access your FSx for Lustre file system as root. Use the <code>RootSquash</code> parameter to enable root squash. To learn more about Lustre root squash, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/root-squash.html">Lustre root squash</a>.</p> <p>You can also use the <code>NoSquashNids</code> parameter to provide an array of clients who are not affected by the root squash setting. These clients will access the file system as root, with unrestricted privileges.</p>',
  },
)

export const LustreFileSystemConfigurationSchema = t.Object(
  {
    WeeklyMaintenanceStartTime: t.Optional(t.Intersect([WeeklyTimeSchema, t.Unknown()])),
    DataRepositoryConfiguration: t.Optional(DataRepositoryConfigurationSchema),
    DeploymentType: t.Optional(t.Intersect([LustreDeploymentTypeSchema, t.Unknown()])),
    PerUnitStorageThroughput: t.Optional(
      t.Intersect([PerUnitStorageThroughputSchema, t.Unknown()]),
    ),
    MountName: t.Optional(t.Intersect([LustreFileSystemMountNameSchema, t.Unknown()])),
    DailyAutomaticBackupStartTime: t.Optional(DailyTimeSchema),
    AutomaticBackupRetentionDays: t.Optional(AutomaticBackupRetentionDaysSchema),
    CopyTagsToBackups: t.Optional(t.Intersect([FlagSchema, t.Unknown()])),
    DriveCacheType: t.Optional(t.Intersect([DriveCacheTypeSchema, t.Unknown()])),
    DataCompressionType: t.Optional(t.Intersect([DataCompressionTypeSchema, t.Unknown()])),
    LogConfiguration: t.Optional(t.Intersect([LustreLogConfigurationSchema, t.Unknown()])),
    RootSquashConfiguration: t.Optional(
      t.Intersect([LustreRootSquashConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'The configuration for the Amazon FSx for Lustre file system.' },
)

export const AdministrativeActionTypeSchema = t.UnionEnum(
  [
    'FILE_SYSTEM_UPDATE',
    'STORAGE_OPTIMIZATION',
    'FILE_SYSTEM_ALIAS_ASSOCIATION',
    'FILE_SYSTEM_ALIAS_DISASSOCIATION',
    'VOLUME_UPDATE',
    'SNAPSHOT_UPDATE',
    'RELEASE_NFS_V3_LOCKS',
    'VOLUME_RESTORE',
  ],
  {
    description:
      '<p>Describes the type of administrative action, as follows:</p> <ul> <li> <p> <code>FILE_SYSTEM_UPDATE</code> - A file system update administrative action initiated from the Amazon FSx console, API (<code>UpdateFileSystem</code>), or CLI (<code>update-file-system</code>).</p> </li> <li> <p> <code>STORAGE_OPTIMIZATION</code> - After the <code>FILE_SYSTEM_UPDATE</code> task to increase a file system\'s storage capacity has been completed successfully, a <code>STORAGE_OPTIMIZATION</code> task starts. </p> <ul> <li> <p>For Windows and ONTAP, storage optimization is the process of migrating the file system data to newer larger disks.</p> </li> <li> <p>For Lustre, storage optimization consists of rebalancing the data across the existing and newly added file servers.</p> </li> </ul> <p>You can track the storage-optimization progress using the <code>ProgressPercent</code> property. When <code>STORAGE_OPTIMIZATION</code> has been completed successfully, the parent <code>FILE_SYSTEM_UPDATE</code> action status changes to <code>COMPLETED</code>. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-storage-capacity.html">Managing storage capacity</a> in the <i>Amazon FSx for Windows File Server User Guide</i>, <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/managing-storage-capacity.html">Managing storage and throughput capacity</a> in the <i>Amazon FSx for Lustre User Guide</i>, and <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/managing-storage-capacity.html">Managing storage capacity and provisioned IOPS</a> in the <i>Amazon FSx for NetApp ONTAP User Guide</i>.</p> </li> <li> <p> <code>FILE_SYSTEM_ALIAS_ASSOCIATION</code> - A file system update to associate a new Domain Name System (DNS) alias with the file system. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/APIReference/API_AssociateFileSystemAliases.html"> AssociateFileSystemAliases</a>.</p> </li> <li> <p> <code>FILE_SYSTEM_ALIAS_DISASSOCIATION</code> - A file system update to disassociate a DNS alias from the file system. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/APIReference/API_DisassociateFileSystemAliases.html">DisassociateFileSystemAliases</a>.</p> </li> <li> <p> <code>VOLUME_UPDATE</code> - A volume update to an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volume initiated from the Amazon FSx console, API (<code>UpdateVolume</code>), or CLI (<code>update-volume</code>).</p> </li> <li> <p> <code>VOLUME_RESTORE</code> - An Amazon FSx for OpenZFS volume is returned to the state saved by the specified snapshot, initiated from an API (<code>RestoreVolumeFromSnapshot</code>) or CLI (<code>restore-volume-from-snapshot</code>).</p> </li> <li> <p> <code>SNAPSHOT_UPDATE</code> - A snapshot update to an Amazon FSx for OpenZFS volume initiated from the Amazon FSx console, API (<code>UpdateSnapshot</code>), or CLI (<code>update-snapshot</code>).</p> </li> <li> <p> <code>RELEASE_NFS_V3_LOCKS</code> - Tracks the release of Network File System (NFS) V3 locks on an Amazon FSx for OpenZFS file system.</p> </li> </ul>',
    default: undefined,
  },
)

export const RequestTimeSchema = t.Date()

export const StatusSchema = t.UnionEnum(
  ['FAILED', 'IN_PROGRESS', 'PENDING', 'COMPLETED', 'UPDATED_OPTIMIZING'],
  { default: undefined },
)

export const AdministrativeActionFailureDetailsSchema = t.Object(
  { Message: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])) },
  { description: 'Provides information about a failed administrative action.' },
)

export const VolumeLifecycleSchema = t.UnionEnum(
  ['CREATING', 'CREATED', 'DELETING', 'FAILED', 'MISCONFIGURED', 'PENDING', 'AVAILABLE'],
  { default: undefined },
)

export const VolumeNameSchema = t.String({
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,203}$',
  minLength: 1,
  maxLength: 203,
})

export const FlexCacheEndpointTypeSchema = t.UnionEnum(['NONE', 'ORIGIN', 'CACHE'], {
  default: undefined,
})

export const JunctionPathSchema = t.String({
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,255}$',
  minLength: 1,
  maxLength: 255,
})

export const SecurityStyleSchema = t.UnionEnum(['UNIX', 'NTFS', 'MIXED'], { default: undefined })

export const VolumeCapacitySchema = t.Integer({ minimum: 0, maximum: 2147483647 })

export const StorageVirtualMachineIdSchema = t.String({
  pattern: '^(svm-[0-9a-f]{17,})$',
  minLength: 21,
  maxLength: 21,
})

export const CoolingPeriodSchema = t.Integer({ minimum: 2, maximum: 183 })

export const TieringPolicyNameSchema = t.UnionEnum(['SNAPSHOT_ONLY', 'AUTO', 'ALL', 'NONE'], {
  default: undefined,
})

export const TieringPolicySchema = t.Object(
  {
    CoolingPeriod: t.Optional(t.Intersect([CoolingPeriodSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([TieringPolicyNameSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Describes the data tiering policy for an ONTAP volume. When enabled, Amazon FSx for ONTAP's intelligent tiering automatically transitions a volume's data between the file system's primary storage and capacity pool storage based on your access patterns.</p> <p>Valid tiering policies are the following:</p> <ul> <li> <p> <code>SNAPSHOT_ONLY</code> - (Default value) moves cold snapshots to the capacity pool storage tier.</p> </li> </ul> <ul> <li> <p> <code>AUTO</code> - moves cold user data and snapshots to the capacity pool storage tier based on your access patterns.</p> </li> </ul> <ul> <li> <p> <code>ALL</code> - moves all user data blocks in both the active file system and Snapshot copies to the storage pool tier.</p> </li> </ul> <ul> <li> <p> <code>NONE</code> - keeps a volume's data in the primary storage tier, preventing it from being moved to the capacity pool tier.</p> </li> </ul>",
  },
)

export const UUIDSchema = t.String({
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,36}$',
  maxLength: 36,
})

export const OntapVolumeTypeSchema = t.UnionEnum(['RW', 'DP', 'LS'], { default: undefined })

export const SnapshotPolicySchema = t.String({ minLength: 1, maxLength: 255 })

export const OntapVolumeConfigurationSchema = t.Object(
  {
    FlexCacheEndpointType: t.Optional(t.Intersect([FlexCacheEndpointTypeSchema, t.Unknown()])),
    JunctionPath: t.Optional(t.Intersect([JunctionPathSchema, t.Unknown()])),
    SecurityStyle: t.Optional(t.Intersect([SecurityStyleSchema, t.Unknown()])),
    SizeInMegabytes: t.Optional(t.Intersect([VolumeCapacitySchema, t.Unknown()])),
    StorageEfficiencyEnabled: t.Optional(t.Intersect([FlagSchema, t.Unknown()])),
    StorageVirtualMachineId: t.Optional(t.Intersect([StorageVirtualMachineIdSchema, t.Unknown()])),
    StorageVirtualMachineRoot: t.Optional(t.Intersect([FlagSchema, t.Unknown()])),
    TieringPolicy: t.Optional(t.Intersect([TieringPolicySchema, t.Unknown()])),
    UUID: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    OntapVolumeType: t.Optional(t.Intersect([OntapVolumeTypeSchema, t.Unknown()])),
    SnapshotPolicy: t.Optional(t.Intersect([SnapshotPolicySchema, t.Unknown()])),
    CopyTagsToBackups: t.Optional(t.Intersect([FlagSchema, t.Unknown()])),
  },
  { description: 'The configuration of an Amazon FSx for NetApp ONTAP volume.' },
)

export const VolumeIdSchema = t.String({
  pattern: '^(fsvol-[0-9a-f]{17,})$',
  minLength: 23,
  maxLength: 23,
})

export const VolumeTypeSchema = t.UnionEnum(['ONTAP', 'OPENZFS'], { default: undefined })

export const LifecycleTransitionReasonSchema = t.Object(
  { Message: t.Optional(ErrorMessageSchema) },
  { description: 'Describes why a resource lifecycle state changed.' },
)

export const VolumePathSchema = t.String({
  pattern: '^[A-za-z0-9\\_\\.\\:\\-\\/]*$',
  minLength: 1,
  maxLength: 2048,
})

export const IntegerNoMaxSchema = t.Integer({ minimum: 0, maximum: 2147483647 })

export const IntegerRecordSizeKiBSchema = t.Integer({ minimum: 4, maximum: 1024 })

export const OpenZFSDataCompressionTypeSchema = t.UnionEnum(['NONE', 'ZSTD', 'LZ4'], {
  default: undefined,
})

export const OpenZFSCopyStrategySchema = t.UnionEnum(['CLONE', 'FULL_COPY'], { default: undefined })

export const OpenZFSOriginSnapshotConfigurationSchema = t.Object(
  {
    SnapshotARN: t.Optional(ResourceARNSchema),
    CopyStrategy: t.Optional(t.Intersect([OpenZFSCopyStrategySchema, t.Unknown()])),
  },
  {
    description:
      'The snapshot configuration to use when creating an OpenZFS volume from a snapshot.',
  },
)

export const ReadOnlySchema = t.Boolean()

export const OpenZFSClientsSchema = t.String({
  pattern: '^[ -~]{1,128}$',
  minLength: 1,
  maxLength: 128,
})

export const OpenZFSNfsExportOptionSchema = t.String({
  pattern: '^[ -~]{1,128}$',
  minLength: 1,
  maxLength: 128,
})

export const OpenZFSNfsExportOptionsSchema = t.Array(OpenZFSNfsExportOptionSchema, {
  minItems: 1,
  maxItems: 20,
})

export const OpenZFSClientConfigurationSchema = t.Object(
  {
    Clients: t.Intersect([OpenZFSClientsSchema, t.Unknown()]),
    Options: t.Intersect([OpenZFSNfsExportOptionsSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies who can mount an OpenZFS file system and the options available while mounting the file system.',
  },
)

export const OpenZFSClientConfigurationsSchema = t.Array(OpenZFSClientConfigurationSchema, {
  maxItems: 25,
})

export const OpenZFSNfsExportSchema = t.Object(
  { ClientConfigurations: t.Intersect([OpenZFSClientConfigurationsSchema, t.Unknown()]) },
  {
    description:
      'The Network File System (NFS) configurations for mounting an Amazon FSx for OpenZFS file system. ',
  },
)

export const OpenZFSNfsExportsSchema = t.Array(OpenZFSNfsExportSchema, { maxItems: 1 })

export const OpenZFSQuotaTypeSchema = t.UnionEnum(['USER', 'GROUP'], { default: undefined })

export const OpenZFSUserOrGroupQuotaSchema = t.Object(
  {
    Type: t.Intersect([OpenZFSQuotaTypeSchema, t.Unknown()]),
    Id: t.Intersect([IntegerNoMaxSchema, t.Unknown()]),
    StorageCapacityQuotaGiB: t.Intersect([IntegerNoMaxSchema, t.Unknown()]),
  },
  { description: 'The configuration for how much storage a user or group can use on the volume. ' },
)

export const OpenZFSUserAndGroupQuotasSchema = t.Array(OpenZFSUserOrGroupQuotaSchema, {
  maxItems: 500,
})

export const SnapshotIdSchema = t.String({
  pattern: '^((fs)?volsnap-[0-9a-f]{8,})$',
  minLength: 11,
  maxLength: 28,
})

export const OpenZFSVolumeConfigurationSchema = t.Object(
  {
    ParentVolumeId: t.Optional(t.Intersect([VolumeIdSchema, t.Unknown()])),
    VolumePath: t.Optional(t.Intersect([VolumePathSchema, t.Unknown()])),
    StorageCapacityReservationGiB: t.Optional(t.Intersect([IntegerNoMaxSchema, t.Unknown()])),
    StorageCapacityQuotaGiB: t.Optional(t.Intersect([IntegerNoMaxSchema, t.Unknown()])),
    RecordSizeKiB: t.Optional(t.Intersect([IntegerRecordSizeKiBSchema, t.Unknown()])),
    DataCompressionType: t.Optional(t.Intersect([OpenZFSDataCompressionTypeSchema, t.Unknown()])),
    CopyTagsToSnapshots: t.Optional(t.Intersect([FlagSchema, t.Unknown()])),
    OriginSnapshot: t.Optional(
      t.Intersect([OpenZFSOriginSnapshotConfigurationSchema, t.Unknown()]),
    ),
    ReadOnly: t.Optional(t.Intersect([ReadOnlySchema, t.Unknown()])),
    NfsExports: t.Optional(t.Intersect([OpenZFSNfsExportsSchema, t.Unknown()])),
    UserAndGroupQuotas: t.Optional(t.Intersect([OpenZFSUserAndGroupQuotasSchema, t.Unknown()])),
    RestoreToSnapshot: t.Optional(t.Intersect([SnapshotIdSchema, t.Unknown()])),
    DeleteIntermediateSnaphots: t.Optional(t.Intersect([FlagSchema, t.Unknown()])),
    DeleteClonedVolumes: t.Optional(t.Intersect([FlagSchema, t.Unknown()])),
  },
  { description: 'The configuration of an Amazon FSx for OpenZFS volume.' },
)

export const SnapshotNameSchema = t.String({
  pattern: '^[a-zA-Z0-9_:.-]{1,203}$',
  minLength: 1,
  maxLength: 203,
})

export const SnapshotLifecycleSchema = t.UnionEnum(
  ['PENDING', 'CREATING', 'DELETING', 'AVAILABLE'],
  { default: undefined },
)

export const OntapDeploymentTypeSchema = t.UnionEnum(['MULTI_AZ_1', 'SINGLE_AZ_1'], {
  default: undefined,
})

export const IpAddressRangeSchema = t.String({
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{9,17}$',
  minLength: 9,
  maxLength: 17,
})

export const OntapEndpointIpAddressesSchema = t.Array(IpAddressSchema, { minItems: 1, maxItems: 2 })

export const FileSystemEndpointSchema = t.Object(
  {
    DNSName: t.Optional(DNSNameSchema),
    IpAddresses: t.Optional(t.Intersect([OntapEndpointIpAddressesSchema, t.Unknown()])),
  },
  {
    description:
      'An Amazon FSx for NetApp ONTAP file system has two endpoints that are used to access data or to manage the file system using the NetApp ONTAP CLI, REST API, or NetApp SnapMirror. They are the <code>Management</code> and <code>Intercluster</code> endpoints.',
  },
)

export const FileSystemEndpointsSchema = t.Object(
  {
    Intercluster: t.Optional(t.Intersect([FileSystemEndpointSchema, t.Unknown()])),
    Management: t.Optional(t.Intersect([FileSystemEndpointSchema, t.Unknown()])),
  },
  {
    description:
      'An Amazon FSx for NetApp ONTAP file system has the following endpoints that are used to access data or to manage the file system using the NetApp ONTAP CLI, REST API, or NetApp SnapMirror.',
  },
)

export const DiskIopsConfigurationModeSchema = t.UnionEnum(['AUTOMATIC', 'USER_PROVISIONED'], {
  default: undefined,
})

export const IopsSchema = t.Integer({ minimum: 0, maximum: 1000000 })

export const DiskIopsConfigurationSchema = t.Object(
  {
    Mode: t.Optional(t.Intersect([DiskIopsConfigurationModeSchema, t.Unknown()])),
    Iops: t.Optional(t.Intersect([IopsSchema, t.Unknown()])),
  },
  {
    description:
      'The SSD IOPS (input/output operations per second) configuration for an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS file system. The default is 3 IOPS per GB of storage capacity, but you can provision additional IOPS per GB of storage. The configuration consists of the total number of provisioned SSD IOPS and how the amount was provisioned (by the customer or by the system).',
  },
)

export const RouteTableIdSchema = t.String({
  pattern: '^(rtb-[0-9a-f]{8,})$',
  minLength: 12,
  maxLength: 21,
})

export const RouteTableIdsSchema = t.Array(RouteTableIdSchema, { maxItems: 50 })

export const OntapFileSystemConfigurationSchema = t.Object(
  {
    AutomaticBackupRetentionDays: t.Optional(AutomaticBackupRetentionDaysSchema),
    DailyAutomaticBackupStartTime: t.Optional(DailyTimeSchema),
    DeploymentType: t.Optional(t.Intersect([OntapDeploymentTypeSchema, t.Unknown()])),
    EndpointIpAddressRange: t.Optional(t.Intersect([IpAddressRangeSchema, t.Unknown()])),
    Endpoints: t.Optional(t.Intersect([FileSystemEndpointsSchema, t.Unknown()])),
    DiskIopsConfiguration: t.Optional(t.Intersect([DiskIopsConfigurationSchema, t.Unknown()])),
    PreferredSubnetId: t.Optional(SubnetIdSchema),
    RouteTableIds: t.Optional(t.Intersect([RouteTableIdsSchema, t.Unknown()])),
    ThroughputCapacity: t.Optional(MegabytesPerSecondSchema),
    WeeklyMaintenanceStartTime: t.Optional(WeeklyTimeSchema),
  },
  { description: 'Configuration for the FSx for NetApp ONTAP file system.' },
)

export const FileSystemTypeVersionSchema = t.String({
  pattern: '^[0-9](.[0-9]*)*$',
  minLength: 1,
  maxLength: 20,
})

export const OpenZFSDeploymentTypeSchema = t.UnionEnum(['SINGLE_AZ_1', 'SINGLE_AZ_2'], {
  default: undefined,
})

export const OpenZFSFileSystemConfigurationSchema = t.Object(
  {
    AutomaticBackupRetentionDays: t.Optional(AutomaticBackupRetentionDaysSchema),
    CopyTagsToBackups: t.Optional(t.Intersect([FlagSchema, t.Unknown()])),
    CopyTagsToVolumes: t.Optional(t.Intersect([FlagSchema, t.Unknown()])),
    DailyAutomaticBackupStartTime: t.Optional(DailyTimeSchema),
    DeploymentType: t.Optional(t.Intersect([OpenZFSDeploymentTypeSchema, t.Unknown()])),
    ThroughputCapacity: t.Optional(t.Intersect([MegabytesPerSecondSchema, t.Unknown()])),
    WeeklyMaintenanceStartTime: t.Optional(WeeklyTimeSchema),
    DiskIopsConfiguration: t.Optional(DiskIopsConfigurationSchema),
    RootVolumeId: t.Optional(t.Intersect([VolumeIdSchema, t.Unknown()])),
  },
  { description: 'The configuration for the Amazon FSx for OpenZFS file system. ' },
)

const SnapshotModule = t.Module({
  Snapshot: t.Object(
    {
      ResourceARN: t.Optional(ResourceARNSchema),
      SnapshotId: t.Optional(t.Intersect([SnapshotIdSchema, t.Unknown()])),
      Name: t.Optional(t.Intersect([SnapshotNameSchema, t.Unknown()])),
      VolumeId: t.Optional(t.Intersect([VolumeIdSchema, t.Unknown()])),
      CreationTime: t.Optional(CreationTimeSchema),
      Lifecycle: t.Optional(t.Intersect([SnapshotLifecycleSchema, t.Unknown()])),
      LifecycleTransitionReason: t.Optional(LifecycleTransitionReasonSchema),
      Tags: t.Optional(TagsSchema),
      AdministrativeActions: t.Optional(t.Intersect([t.Ref('AdministrativeActions'), t.Unknown()])),
    },
    { description: 'A snapshot of an Amazon FSx for OpenZFS volume.' },
  ),
  Volume: t.Object(
    {
      CreationTime: t.Optional(CreationTimeSchema),
      FileSystemId: t.Optional(FileSystemIdSchema),
      Lifecycle: t.Optional(t.Intersect([VolumeLifecycleSchema, t.Unknown()])),
      Name: t.Optional(t.Intersect([VolumeNameSchema, t.Unknown()])),
      OntapConfiguration: t.Optional(OntapVolumeConfigurationSchema),
      ResourceARN: t.Optional(ResourceARNSchema),
      Tags: t.Optional(TagsSchema),
      VolumeId: t.Optional(t.Intersect([VolumeIdSchema, t.Unknown()])),
      VolumeType: t.Optional(t.Intersect([VolumeTypeSchema, t.Unknown()])),
      LifecycleTransitionReason: t.Optional(
        t.Intersect([LifecycleTransitionReasonSchema, t.Unknown()]),
      ),
      AdministrativeActions: t.Optional(t.Intersect([t.Ref('AdministrativeActions'), t.Unknown()])),
      OpenZFSConfiguration: t.Optional(
        t.Intersect([OpenZFSVolumeConfigurationSchema, t.Unknown()]),
      ),
    },
    { description: 'Describes an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volume.' },
  ),
  AdministrativeAction: t.Object(
    {
      AdministrativeActionType: t.Optional(AdministrativeActionTypeSchema),
      ProgressPercent: t.Optional(t.Intersect([ProgressPercentSchema, t.Unknown()])),
      RequestTime: t.Optional(t.Intersect([RequestTimeSchema, t.Unknown()])),
      Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
      TargetFileSystemValues: t.Optional(t.Intersect([t.Ref('FileSystem'), t.Unknown()])),
      FailureDetails: t.Optional(AdministrativeActionFailureDetailsSchema),
      TargetVolumeValues: t.Optional(t.Ref('Volume')),
      TargetSnapshotValues: t.Optional(t.Ref('Snapshot')),
    },
    {
      description:
        'Describes a specific Amazon FSx administrative action for the current Windows, Lustre, or OpenZFS file system.',
    },
  ),
  AdministrativeActions: t.Array(t.Ref('AdministrativeAction'), { maxItems: 50 }),
  FileSystem: t.Object(
    {
      OwnerId: t.Optional(t.Intersect([AWSAccountIdSchema, t.Unknown()])),
      CreationTime: t.Optional(t.Intersect([CreationTimeSchema, t.Unknown()])),
      FileSystemId: t.Optional(t.Intersect([FileSystemIdSchema, t.Unknown()])),
      FileSystemType: t.Optional(t.Intersect([FileSystemTypeSchema, t.Unknown()])),
      Lifecycle: t.Optional(t.Intersect([FileSystemLifecycleSchema, t.Unknown()])),
      FailureDetails: t.Optional(FileSystemFailureDetailsSchema),
      StorageCapacity: t.Optional(t.Intersect([StorageCapacitySchema, t.Unknown()])),
      StorageType: t.Optional(t.Intersect([StorageTypeSchema, t.Unknown()])),
      VpcId: t.Optional(t.Intersect([VpcIdSchema, t.Unknown()])),
      SubnetIds: t.Optional(t.Intersect([SubnetIdsSchema, t.Unknown()])),
      NetworkInterfaceIds: t.Optional(t.Intersect([NetworkInterfaceIdsSchema, t.Unknown()])),
      DNSName: t.Optional(t.Intersect([DNSNameSchema, t.Unknown()])),
      KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
      ResourceARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
      Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
      WindowsConfiguration: t.Optional(
        t.Intersect([WindowsFileSystemConfigurationSchema, t.Unknown()]),
      ),
      LustreConfiguration: t.Optional(LustreFileSystemConfigurationSchema),
      AdministrativeActions: t.Optional(t.Intersect([t.Ref('AdministrativeActions'), t.Unknown()])),
      OntapConfiguration: t.Optional(
        t.Intersect([OntapFileSystemConfigurationSchema, t.Unknown()]),
      ),
      FileSystemTypeVersion: t.Optional(t.Intersect([FileSystemTypeVersionSchema, t.Unknown()])),
      OpenZFSConfiguration: t.Optional(
        t.Intersect([OpenZFSFileSystemConfigurationSchema, t.Unknown()]),
      ),
    },
    { description: 'A description of a specific Amazon FSx file system.' },
  ),
})

export const SnapshotSchema = SnapshotModule.Import('Snapshot')

export const VolumeSchema = SnapshotModule.Import('Volume')

export const AdministrativeActionSchema = SnapshotModule.Import('AdministrativeAction')

export const AdministrativeActionsSchema = SnapshotModule.Import('AdministrativeActions')

export const FileSystemSchema = SnapshotModule.Import('FileSystem')

export const ActiveDirectoryBackupAttributesSchema = t.Object(
  {
    DomainName: t.Optional(t.Intersect([ActiveDirectoryFullyQualifiedNameSchema, t.Unknown()])),
    ActiveDirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
    ResourceARN: t.Optional(ResourceARNSchema),
  },
  {
    description:
      'The Microsoft Active Directory attributes of the Amazon FSx for Windows File Server file system.',
  },
)

export const RegionSchema = t.String({ pattern: '^[a-z0-9-]{1,20}$', minLength: 1, maxLength: 20 })

export const ResourceTypeSchema = t.UnionEnum(['FILE_SYSTEM', 'VOLUME'], { default: undefined })

export const BackupSchema = t.Object(
  {
    BackupId: t.Intersect([BackupIdSchema, t.Unknown()]),
    Lifecycle: t.Intersect([BackupLifecycleSchema, t.Unknown()]),
    FailureDetails: t.Optional(t.Intersect([BackupFailureDetailsSchema, t.Unknown()])),
    Type: t.Intersect([BackupTypeSchema, t.Unknown()]),
    ProgressPercent: t.Optional(ProgressPercentSchema),
    CreationTime: t.Intersect([CreationTimeSchema, t.Unknown()]),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    ResourceARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    FileSystem: t.Intersect([FileSystemSchema, t.Unknown()]),
    DirectoryInformation: t.Optional(
      t.Intersect([ActiveDirectoryBackupAttributesSchema, t.Unknown()]),
    ),
    OwnerId: t.Optional(AWSAccountIdSchema),
    SourceBackupId: t.Optional(BackupIdSchema),
    SourceBackupRegion: t.Optional(t.Intersect([RegionSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    Volume: t.Optional(VolumeSchema),
  },
  {
    description:
      'A backup of an Amazon FSx for Windows File Server, Amazon FSx for Lustre file system, Amazon FSx for NetApp ONTAP volume, or Amazon FSx for OpenZFS file system.',
  },
)

export const CopyBackupResponseSchema = t.Object(
  { Backup: t.Optional(BackupSchema) },
  {
    example: {
      Backup: {
        BackupId: 'backup-0a3364eded1014b28',
        CreationTime: 1617954808.068,
        FileSystem: {
          FileSystemId: 'fs-0498eed5fe91001ec',
          FileSystemType: 'LUSTRE',
          LustreConfiguration: {
            AutomaticBackupRetentionDays: 0,
            DeploymentType: 'PERSISTENT_1',
            PerUnitStorageThroughput: 50,
            WeeklyMaintenanceStartTime: '1:05:00',
          },
          ResourceARN: 'arn:aws:fsx:us-east-1:012345678912:file-system/fs-0f5179e395f597e66',
          StorageCapacity: 2400,
          StorageType: 'SSD',
        },
        KmsKeyId: 'arn:aws:fsx:us-east-1:012345678912:key/d1234e22-543a-12b7-a98f-e12c2b54001a',
        Lifecycle: 'COPYING',
        OwnerId: '123456789012',
        ResourceARN: 'arn:aws:fsx:us-east-1:012345678912:backup/backup-0a3364eded1014b28',
        Tags: [{ Key: 'Name', Value: 'MyBackup' }],
        Type: 'USER_INITIATED',
      },
    },
  },
)

export const SourceBackupIdSchema = t.String({
  pattern: '^(backup-[0-9a-f]{8,})$',
  minLength: 12,
  maxLength: 128,
})

export const CopyBackupRequestSchema = t.Object(
  {
    ClientRequestToken: t.Optional(ClientRequestTokenSchema),
    SourceBackupId: t.Intersect([SourceBackupIdSchema, t.Unknown()]),
    SourceRegion: t.Optional(t.Intersect([RegionSchema, t.Unknown()])),
    KmsKeyId: t.Optional(KmsKeyIdSchema),
    CopyTags: t.Optional(t.Intersect([FlagSchema, t.Unknown()])),
    Tags: t.Optional(TagsSchema),
  },
  { title: 'CopyBackupRequest' },
)

export const BackupNotFoundSchema = t.Unknown()

export const ServiceLimitExceededSchema = t.Unknown()

export const IncompatibleParameterErrorSchema = t.Unknown()

export const InvalidSourceKmsKeySchema = t.Unknown()

export const InvalidDestinationKmsKeySchema = t.Unknown()

export const InvalidRegionSchema = t.Unknown()

export const SourceBackupUnavailableSchema = t.Unknown()

export const IncompatibleRegionForMultiAZSchema = t.Unknown()

export const CreateBackupResponseSchema = t.Object(
  { Backup: t.Optional(t.Intersect([BackupSchema, t.Unknown()])) },
  {
    example: {
      Backup: {
        BackupId: 'backup-03e3c82e0183b7b6b',
        CreationTime: '1481841524.0',
        FileSystem: {
          FileSystemId: 'fs-0498eed5fe91001ec',
          OwnerId: 12345678912,
          StorageCapacity: 300,
          WindowsConfiguration: {
            ActiveDirectoryId: 'd-1234abcd12',
            AutomaticBackupRetentionDays: 30,
            DailyAutomaticBackupStartTime: '05:00',
            WeeklyMaintenanceStartTime: '1:05:00',
          },
        },
        Lifecycle: 'CREATING',
        ProgressPercent: 0,
        ResourceARN: 'arn:aws:fsx:us-east-1:012345678912:backup/backup-03e3c82e0183b7b6b',
        Tags: [{ Key: 'Name', Value: 'MyBackup' }],
        Type: 'USER_INITIATED',
      },
    },
    description: 'The response object for the <code>CreateBackup</code> operation.',
  },
)

export const CreateBackupRequestSchema = t.Object(
  {
    FileSystemId: t.Optional(t.Intersect([FileSystemIdSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    VolumeId: t.Optional(t.Intersect([VolumeIdSchema, t.Unknown()])),
  },
  {
    title: 'CreateBackupRequest',
    description: 'The request object for the <code>CreateBackup</code> operation.',
  },
)

export const VolumeNotFoundSchema = t.Unknown()

export const BackupInProgressSchema = t.Unknown()

export const DataRepositoryAssociationIdSchema = t.String({
  pattern: '^(dra-[0-9a-f]{8,})$',
  minLength: 13,
  maxLength: 23,
})

export const NamespaceSchema = t.String({
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,4096}$',
  minLength: 1,
  maxLength: 4096,
})

export const BatchImportMetaDataOnCreateSchema = t.Boolean()

export const EventTypeSchema = t.UnionEnum(['NEW', 'CHANGED', 'DELETED'], { default: undefined })

export const EventTypesSchema = t.Array(EventTypeSchema, { maxItems: 3 })

export const AutoImportPolicySchema = t.Object(
  { Events: t.Optional(t.Intersect([EventTypesSchema, t.Unknown()])) },
  {
    description:
      "<p>Describes the data repository association's automatic import policy. The AutoImportPolicy defines how Amazon FSx keeps your file metadata and directory listings up to date by importing changes to your Amazon FSx for Lustre file system as you modify objects in a linked S3 bucket.</p> <p>The <code>AutoImportPolicy</code> is only supported on Amazon FSx for Lustre file systems with a data repository association.</p>",
  },
)

export const AutoExportPolicySchema = t.Object(
  { Events: t.Optional(t.Intersect([EventTypesSchema, t.Unknown()])) },
  {
    description:
      "<p>Describes a data repository association's automatic export policy. The <code>AutoExportPolicy</code> defines the types of updated objects on the file system that will be automatically exported to the data repository. As you create, modify, or delete files, Amazon FSx for Lustre automatically exports the defined changes asynchronously once your application finishes modifying the file.</p> <p>The <code>AutoExportPolicy</code> is only supported on Amazon FSx for Lustre file systems with a data repository association.</p>",
  },
)

export const S3DataRepositoryConfigurationSchema = t.Object(
  {
    AutoImportPolicy: t.Optional(t.Intersect([AutoImportPolicySchema, t.Unknown()])),
    AutoExportPolicy: t.Optional(t.Intersect([AutoExportPolicySchema, t.Unknown()])),
  },
  {
    description:
      "<p>The configuration for an Amazon S3 data repository linked to an Amazon FSx for Lustre file system with a data repository association. The configuration consists of an <code>AutoImportPolicy</code> that defines which file events on the data repository are automatically imported to the file system and an <code>AutoExportPolicy</code> that defines which file events on the file system are automatically exported to the data repository. File events are when files or directories are added, changed, or deleted on the file system or the data repository.</p> <note> <p>Data repository associations on Amazon File Cache don't use <code>S3DataRepositoryConfiguration</code> because they don't support automatic import or automatic export.</p> </note>",
  },
)

export const FileCacheIdSchema = t.String({
  pattern: '^(fc-[0-9a-f]{8,})$',
  minLength: 11,
  maxLength: 21,
})

export const SubDirectoriesPathsSchema = t.Array(NamespaceSchema, { maxItems: 500 })

export const NfsVersionSchema = t.Literal('NFS3')

export const RepositoryDnsIpsSchema = t.Array(IpAddressSchema, { maxItems: 10 })

export const NFSDataRepositoryConfigurationSchema = t.Object(
  {
    Version: t.Intersect([NfsVersionSchema, t.Unknown()]),
    DnsIps: t.Optional(t.Intersect([RepositoryDnsIpsSchema, t.Unknown()])),
    AutoExportPolicy: t.Optional(t.Intersect([AutoExportPolicySchema, t.Unknown()])),
  },
  {
    description:
      'The configuration for a data repository association that links an Amazon File Cache resource to an NFS data repository.',
  },
)

export const DataRepositoryAssociationSchema = t.Object(
  {
    AssociationId: t.Optional(t.Intersect([DataRepositoryAssociationIdSchema, t.Unknown()])),
    ResourceARN: t.Optional(ResourceARNSchema),
    FileSystemId: t.Optional(FileSystemIdSchema),
    Lifecycle: t.Optional(t.Intersect([DataRepositoryLifecycleSchema, t.Unknown()])),
    FailureDetails: t.Optional(DataRepositoryFailureDetailsSchema),
    FileSystemPath: t.Optional(t.Intersect([NamespaceSchema, t.Unknown()])),
    DataRepositoryPath: t.Optional(t.Intersect([ArchivePathSchema, t.Unknown()])),
    BatchImportMetaDataOnCreate: t.Optional(
      t.Intersect([BatchImportMetaDataOnCreateSchema, t.Unknown()]),
    ),
    ImportedFileChunkSize: t.Optional(t.Intersect([MegabytesSchema, t.Unknown()])),
    S3: t.Optional(t.Intersect([S3DataRepositoryConfigurationSchema, t.Unknown()])),
    Tags: t.Optional(TagsSchema),
    CreationTime: t.Optional(CreationTimeSchema),
    FileCacheId: t.Optional(t.Intersect([FileCacheIdSchema, t.Unknown()])),
    FileCachePath: t.Optional(t.Intersect([NamespaceSchema, t.Unknown()])),
    DataRepositorySubdirectories: t.Optional(t.Intersect([SubDirectoriesPathsSchema, t.Unknown()])),
    NFS: t.Optional(t.Intersect([NFSDataRepositoryConfigurationSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The configuration of a data repository association that links an Amazon FSx for Lustre file system to an Amazon S3 bucket or an Amazon File Cache resource to an Amazon S3 bucket or an NFS file system. The data repository association configuration object is returned in the response of the following operations:</p> <ul> <li> <p> <code>CreateDataRepositoryAssociation</code> </p> </li> <li> <p> <code>UpdateDataRepositoryAssociation</code> </p> </li> <li> <p> <code>DescribeDataRepositoryAssociations</code> </p> </li> </ul> <p>Data repository associations are supported on Amazon File Cache resources and all Amazon FSx for Lustre file systems excluding <code>Scratch_1</code> deployment types.</p>',
  },
)

export const CreateDataRepositoryAssociationResponseSchema = t.Object({
  Association: t.Optional(t.Intersect([DataRepositoryAssociationSchema, t.Unknown()])),
})

export const CreateDataRepositoryAssociationRequestSchema = t.Object(
  {
    FileSystemId: FileSystemIdSchema,
    FileSystemPath: t.Optional(t.Intersect([NamespaceSchema, t.Unknown()])),
    DataRepositoryPath: t.Intersect([ArchivePathSchema, t.Unknown()]),
    BatchImportMetaDataOnCreate: t.Optional(
      t.Intersect([BatchImportMetaDataOnCreateSchema, t.Unknown()]),
    ),
    ImportedFileChunkSize: t.Optional(t.Intersect([MegabytesSchema, t.Unknown()])),
    S3: t.Optional(t.Intersect([S3DataRepositoryConfigurationSchema, t.Unknown()])),
    ClientRequestToken: t.Optional(ClientRequestTokenSchema),
    Tags: t.Optional(TagsSchema),
  },
  { title: 'CreateDataRepositoryAssociationRequest' },
)

export const DataRepositoryTaskTypeSchema = t.UnionEnum(
  [
    'EXPORT_TO_REPOSITORY',
    'IMPORT_METADATA_FROM_REPOSITORY',
    'RELEASE_DATA_FROM_FILESYSTEM',
    'AUTO_RELEASE_DATA',
  ],
  { default: undefined },
)

export const StartTimeSchema = t.Date()

export const EndTimeSchema = t.Date()

export const DataRepositoryTaskPathSchema = t.String({
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{0,4096}$',
  minLength: 0,
  maxLength: 4096,
})

export const DataRepositoryTaskPathsSchema = t.Array(DataRepositoryTaskPathSchema, {
  maxItems: 100,
})

export const DataRepositoryTaskFailureDetailsSchema = t.Object(
  { Message: t.Optional(ErrorMessageSchema) },
  {
    description:
      'Provides information about why a data repository task failed. Only populated when the task <code>Lifecycle</code> is set to <code>FAILED</code>.',
  },
)

export const TotalCountSchema = t.Integer({ maximum: 9007199254740991 })

export const SucceededCountSchema = t.Integer({ maximum: 9007199254740991 })

export const FailedCountSchema = t.Integer({ maximum: 9007199254740991 })

export const LastUpdatedTimeSchema = t.Date()

export const ReleasedCapacitySchema = t.Integer({ maximum: 9007199254740991 })

export const DataRepositoryTaskStatusSchema = t.Object(
  {
    TotalCount: t.Optional(t.Intersect([TotalCountSchema, t.Unknown()])),
    SucceededCount: t.Optional(t.Intersect([SucceededCountSchema, t.Unknown()])),
    FailedCount: t.Optional(t.Intersect([FailedCountSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([LastUpdatedTimeSchema, t.Unknown()])),
    ReleasedCapacity: t.Optional(t.Intersect([ReleasedCapacitySchema, t.Unknown()])),
  },
  {
    description:
      'Provides the task status showing a running total of the total number of files to be processed, the number successfully processed, and the number of files the task failed to process.',
  },
)

export const ReportFormatSchema = t.Literal('REPORT_CSV_20191124')

export const ReportScopeSchema = t.Literal('FAILED_FILES_ONLY')

export const CompletionReportSchema = t.Object(
  {
    Enabled: t.Intersect([FlagSchema, t.Unknown()]),
    Path: t.Optional(t.Intersect([ArchivePathSchema, t.Unknown()])),
    Format: t.Optional(t.Intersect([ReportFormatSchema, t.Unknown()])),
    Scope: t.Optional(t.Intersect([ReportScopeSchema, t.Unknown()])),
  },
  {
    description:
      "Provides a report detailing the data repository task results of the files processed that match the criteria specified in the report <code>Scope</code> parameter. FSx delivers the report to the file system's linked data repository in Amazon S3, using the path specified in the report <code>Path</code> parameter. You can specify whether or not a report gets generated for a task using the <code>Enabled</code> parameter.",
  },
)

export const CapacityToReleaseSchema = t.Integer({ minimum: 1, maximum: 2147483647 })

export const DataRepositoryTaskSchema = t.Object(
  {
    TaskId: t.Intersect([TaskIdSchema, t.Unknown()]),
    Lifecycle: t.Intersect([DataRepositoryTaskLifecycleSchema, t.Unknown()]),
    Type: t.Intersect([DataRepositoryTaskTypeSchema, t.Unknown()]),
    CreationTime: CreationTimeSchema,
    StartTime: t.Optional(t.Intersect([StartTimeSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([EndTimeSchema, t.Unknown()])),
    ResourceARN: t.Optional(ResourceARNSchema),
    Tags: t.Optional(TagsSchema),
    FileSystemId: t.Optional(t.Intersect([FileSystemIdSchema, t.Unknown()])),
    Paths: t.Optional(t.Intersect([DataRepositoryTaskPathsSchema, t.Unknown()])),
    FailureDetails: t.Optional(t.Intersect([DataRepositoryTaskFailureDetailsSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([DataRepositoryTaskStatusSchema, t.Unknown()])),
    Report: t.Optional(CompletionReportSchema),
    CapacityToRelease: t.Optional(t.Intersect([CapacityToReleaseSchema, t.Unknown()])),
    FileCacheId: t.Optional(t.Intersect([FileCacheIdSchema, t.Unknown()])),
  },
  {
    description:
      'A description of the data repository task. You use data repository tasks to perform bulk transfer operations between an Amazon FSx for Lustre file system and a linked data repository. An Amazon File Cache resource uses a task to automatically release files from the cache.',
  },
)

export const CreateDataRepositoryTaskResponseSchema = t.Object({
  DataRepositoryTask: t.Optional(t.Intersect([DataRepositoryTaskSchema, t.Unknown()])),
})

export const CreateDataRepositoryTaskRequestSchema = t.Object(
  {
    Type: t.Intersect([DataRepositoryTaskTypeSchema, t.Unknown()]),
    Paths: t.Optional(t.Intersect([DataRepositoryTaskPathsSchema, t.Unknown()])),
    FileSystemId: FileSystemIdSchema,
    Report: t.Intersect([CompletionReportSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(ClientRequestTokenSchema),
    Tags: t.Optional(TagsSchema),
    CapacityToRelease: t.Optional(t.Intersect([CapacityToReleaseSchema, t.Unknown()])),
  },
  { title: 'CreateDataRepositoryTaskRequest' },
)

export const DataRepositoryTaskExecutingSchema = t.Unknown()

export const FileCacheTypeSchema = t.Literal('LUSTRE')

export const FileCacheLifecycleSchema = t.UnionEnum(
  ['AVAILABLE', 'CREATING', 'DELETING', 'UPDATING', 'FAILED'],
  { default: undefined },
)

export const FileCacheFailureDetailsSchema = t.Object(
  { Message: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])) },
  { description: 'A structure providing details of any failures that occurred.' },
)

export const CopyTagsToDataRepositoryAssociationsSchema = t.Boolean()

export const FileCacheLustreDeploymentTypeSchema = t.Literal('CACHE_1')

export const MetadataStorageCapacitySchema = t.Integer({ minimum: 0, maximum: 2147483647 })

export const FileCacheLustreMetadataConfigurationSchema = t.Object(
  { StorageCapacity: t.Intersect([MetadataStorageCapacitySchema, t.Unknown()]) },
  {
    description:
      'The configuration for a Lustre MDT (Metadata Target) storage volume. The metadata on Amazon File Cache is managed by a Lustre Metadata Server (MDS) while the actual metadata is persisted on an MDT.',
  },
)

export const FileCacheLustreConfigurationSchema = t.Object(
  {
    PerUnitStorageThroughput: t.Optional(
      t.Intersect([PerUnitStorageThroughputSchema, t.Unknown()]),
    ),
    DeploymentType: t.Optional(t.Intersect([FileCacheLustreDeploymentTypeSchema, t.Unknown()])),
    MountName: t.Optional(t.Intersect([LustreFileSystemMountNameSchema, t.Unknown()])),
    WeeklyMaintenanceStartTime: t.Optional(WeeklyTimeSchema),
    MetadataConfiguration: t.Optional(
      t.Intersect([FileCacheLustreMetadataConfigurationSchema, t.Unknown()]),
    ),
    LogConfiguration: t.Optional(t.Intersect([LustreLogConfigurationSchema, t.Unknown()])),
  },
  { description: 'The configuration for the Amazon File Cache resource.' },
)

export const DataRepositoryAssociationIdsSchema = t.Array(DataRepositoryAssociationIdSchema, {
  maxItems: 50,
})

export const FileCacheCreatingSchema = t.Object(
  {
    OwnerId: t.Optional(AWSAccountIdSchema),
    CreationTime: t.Optional(CreationTimeSchema),
    FileCacheId: t.Optional(t.Intersect([FileCacheIdSchema, t.Unknown()])),
    FileCacheType: t.Optional(t.Intersect([FileCacheTypeSchema, t.Unknown()])),
    FileCacheTypeVersion: t.Optional(t.Intersect([FileSystemTypeVersionSchema, t.Unknown()])),
    Lifecycle: t.Optional(t.Intersect([FileCacheLifecycleSchema, t.Unknown()])),
    FailureDetails: t.Optional(t.Intersect([FileCacheFailureDetailsSchema, t.Unknown()])),
    StorageCapacity: t.Optional(t.Intersect([StorageCapacitySchema, t.Unknown()])),
    VpcId: t.Optional(VpcIdSchema),
    SubnetIds: t.Optional(SubnetIdsSchema),
    NetworkInterfaceIds: t.Optional(NetworkInterfaceIdsSchema),
    DNSName: t.Optional(t.Intersect([DNSNameSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    ResourceARN: t.Optional(ResourceARNSchema),
    Tags: t.Optional(TagsSchema),
    CopyTagsToDataRepositoryAssociations: t.Optional(
      t.Intersect([CopyTagsToDataRepositoryAssociationsSchema, t.Unknown()]),
    ),
    LustreConfiguration: t.Optional(t.Intersect([FileCacheLustreConfigurationSchema, t.Unknown()])),
    DataRepositoryAssociationIds: t.Optional(
      t.Intersect([DataRepositoryAssociationIdsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The response object for the Amazon File Cache resource being created in the <code>CreateFileCache</code> operation.',
  },
)

export const CreateFileCacheResponseSchema = t.Object({
  FileCache: t.Optional(t.Intersect([FileCacheCreatingSchema, t.Unknown()])),
})

export const SecurityGroupIdSchema = t.String({
  pattern: '^(sg-[0-9a-f]{8,})$',
  minLength: 11,
  maxLength: 20,
  description:
    'The ID of your Amazon EC2 security group. This ID is used to control network access to the endpoint that Amazon FSx creates on your behalf in each subnet. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-network-security.html">Amazon EC2 Security groups for Linux instances</a> in the <i>Amazon EC2 User Guide</i>.',
})

export const SecurityGroupIdsSchema = t.Array(SecurityGroupIdSchema, {
  maxItems: 50,
  description:
    "A list of IDs specifying the security groups to apply to all network interfaces created for file system access. This list isn't returned in later requests to describe the file system.",
})

export const CreateFileCacheLustreConfigurationSchema = t.Object(
  {
    PerUnitStorageThroughput: t.Intersect([PerUnitStorageThroughputSchema, t.Unknown()]),
    DeploymentType: t.Intersect([FileCacheLustreDeploymentTypeSchema, t.Unknown()]),
    WeeklyMaintenanceStartTime: t.Optional(WeeklyTimeSchema),
    MetadataConfiguration: t.Intersect([FileCacheLustreMetadataConfigurationSchema, t.Unknown()]),
  },
  { description: 'The Amazon File Cache configuration for the cache that you are creating.' },
)

export const FileCacheNFSConfigurationSchema = t.Object(
  {
    Version: t.Intersect([NfsVersionSchema, t.Unknown()]),
    DnsIps: t.Optional(t.Intersect([RepositoryDnsIpsSchema, t.Unknown()])),
  },
  {
    description:
      'The configuration for an NFS data repository association (DRA) created during the creation of the Amazon File Cache resource.',
  },
)

export const FileCacheDataRepositoryAssociationSchema = t.Object(
  {
    FileCachePath: t.Intersect([NamespaceSchema, t.Unknown()]),
    DataRepositoryPath: t.Intersect([ArchivePathSchema, t.Unknown()]),
    DataRepositorySubdirectories: t.Optional(t.Intersect([SubDirectoriesPathsSchema, t.Unknown()])),
    NFS: t.Optional(t.Intersect([FileCacheNFSConfigurationSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The configuration for a data repository association (DRA) to be created during the Amazon File Cache resource creation. The DRA links the cache to either an Amazon S3 bucket or prefix, or a Network File System (NFS) data repository that supports the NFSv3 protocol.</p> <p>The DRA does not support automatic import or automatic export.</p>',
  },
)

export const CreateFileCacheDataRepositoryAssociationsSchema = t.Array(
  FileCacheDataRepositoryAssociationSchema,
  { maxItems: 8 },
)

export const CreateFileCacheRequestSchema = t.Object(
  {
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    FileCacheType: t.Intersect([FileCacheTypeSchema, t.Unknown()]),
    FileCacheTypeVersion: t.Intersect([FileSystemTypeVersionSchema, t.Unknown()]),
    StorageCapacity: t.Intersect([StorageCapacitySchema, t.Unknown()]),
    SubnetIds: SubnetIdsSchema,
    SecurityGroupIds: t.Optional(t.Intersect([SecurityGroupIdsSchema, t.Unknown()])),
    Tags: t.Optional(TagsSchema),
    CopyTagsToDataRepositoryAssociations: t.Optional(
      t.Intersect([CopyTagsToDataRepositoryAssociationsSchema, t.Unknown()]),
    ),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    LustreConfiguration: t.Optional(
      t.Intersect([CreateFileCacheLustreConfigurationSchema, t.Unknown()]),
    ),
    DataRepositoryAssociations: t.Optional(
      t.Intersect([CreateFileCacheDataRepositoryAssociationsSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateFileCacheRequest' },
)

export const InvalidNetworkSettingsSchema = t.Unknown()

export const InvalidPerUnitStorageThroughputSchema = t.Unknown()

export const MissingFileCacheConfigurationSchema = t.Unknown()

export const CreateFileSystemResponseSchema = t.Object(
  { FileSystem: t.Optional(t.Intersect([FileSystemSchema, t.Unknown()])) },
  {
    example: {
      FileSystem: {
        CreationTime: '1481841524.0',
        DNSName: 'fs-0123456789abcdef0.fsx.com',
        FileSystemId: 'fs-0123456789abcdef0',
        KmsKeyId: 'arn:aws:kms:us-east-1:012345678912:key/1111abcd-2222-3333-4444-55556666eeff',
        Lifecycle: 'CREATING',
        OwnerId: 12345678912,
        ResourceARN: 'arn:aws:fsx:us-east-1:012345678912:file-system/fs-0123456789abcdef0',
        StorageCapacity: 3200,
        StorageType: 'HDD',
        SubnetIds: ['subnet-1234abcd'],
        Tags: [{ Key: 'Name', Value: 'MyFileSystem' }],
        VpcId: 'vpc-ab1234cd',
        WindowsConfiguration: {
          ActiveDirectoryId: 'd-1234abcd12',
          Aliases: [{ Lifecycle: 'CREATING', Name: 'accounting.corp.example.com' }],
          AutomaticBackupRetentionDays: 30,
          DailyAutomaticBackupStartTime: '05:00',
          ThroughputCapacity: 32,
          WeeklyMaintenanceStartTime: '1:05:00',
        },
      },
    },
    description: 'The response object returned after the file system is created.',
  },
)

export const DirectoryPasswordSchema = t.String({
  pattern: '^.{1,256}$',
  minLength: 1,
  maxLength: 256,
})

export const SelfManagedActiveDirectoryConfigurationSchema = t.Object(
  {
    DomainName: t.Intersect([ActiveDirectoryFullyQualifiedNameSchema, t.Unknown()]),
    OrganizationalUnitDistinguishedName: t.Optional(
      t.Intersect([OrganizationalUnitDistinguishedNameSchema, t.Unknown()]),
    ),
    FileSystemAdministratorsGroup: t.Optional(
      t.Intersect([FileSystemAdministratorsGroupNameSchema, t.Unknown()]),
    ),
    UserName: t.Intersect([DirectoryUserNameSchema, t.Unknown()]),
    Password: t.Intersect([DirectoryPasswordSchema, t.Unknown()]),
    DnsIps: t.Intersect([DnsIpsSchema, t.Unknown()]),
  },
  {
    description:
      'The configuration that Amazon FSx uses to join a FSx for Windows File Server file system or an ONTAP storage virtual machine (SVM) to a self-managed (including on-premises) Microsoft Active Directory (AD) directory. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/self-managed-AD.html"> Using Amazon FSx with your self-managed Microsoft Active Directory</a> or <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/managing-svms.html">Managing SVMs</a>.',
  },
)

export const WindowsAuditLogCreateConfigurationSchema = t.Object(
  {
    FileAccessAuditLogLevel: t.Intersect([WindowsAccessAuditLogLevelSchema, t.Unknown()]),
    FileShareAccessAuditLogLevel: t.Intersect([WindowsAccessAuditLogLevelSchema, t.Unknown()]),
    AuditLogDestination: t.Optional(t.Intersect([GeneralARNSchema, t.Unknown()])),
  },
  {
    description:
      'The Windows file access auditing configuration used when creating or updating an Amazon FSx for Windows File Server file system.',
  },
)

export const CreateFileSystemWindowsConfigurationSchema = t.Object(
  {
    ActiveDirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
    SelfManagedActiveDirectoryConfiguration: t.Optional(
      SelfManagedActiveDirectoryConfigurationSchema,
    ),
    DeploymentType: t.Optional(t.Intersect([WindowsDeploymentTypeSchema, t.Unknown()])),
    PreferredSubnetId: t.Optional(t.Intersect([SubnetIdSchema, t.Unknown()])),
    ThroughputCapacity: t.Intersect([MegabytesPerSecondSchema, t.Unknown()]),
    WeeklyMaintenanceStartTime: t.Optional(t.Intersect([WeeklyTimeSchema, t.Unknown()])),
    DailyAutomaticBackupStartTime: t.Optional(t.Intersect([DailyTimeSchema, t.Unknown()])),
    AutomaticBackupRetentionDays: t.Optional(
      t.Intersect([AutomaticBackupRetentionDaysSchema, t.Unknown()]),
    ),
    CopyTagsToBackups: t.Optional(t.Intersect([FlagSchema, t.Unknown()])),
    Aliases: t.Optional(t.Intersect([AlternateDNSNamesSchema, t.Unknown()])),
    AuditLogConfiguration: t.Optional(
      t.Intersect([WindowsAuditLogCreateConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The configuration object for the Microsoft Windows file system used in <code>CreateFileSystem</code> and <code>CreateFileSystemFromBackup</code> operations.',
  },
)

export const LustreLogCreateConfigurationSchema = t.Object(
  {
    Level: t.Intersect([LustreAccessAuditLogLevelSchema, t.Unknown()]),
    Destination: t.Optional(t.Intersect([GeneralARNSchema, t.Unknown()])),
  },
  {
    description:
      "<p>The Lustre logging configuration used when creating or updating an Amazon FSx for Lustre file system. An Amazon File Cache is created with Lustre logging enabled by default, with a setting of <code>WARN_ERROR</code> for the logging events. which can't be changed.</p> <p>Lustre logging writes the enabled logging events for your file system or cache to Amazon CloudWatch Logs.</p>",
  },
)

export const CreateFileSystemLustreConfigurationSchema = t.Object(
  {
    WeeklyMaintenanceStartTime: t.Optional(t.Intersect([WeeklyTimeSchema, t.Unknown()])),
    ImportPath: t.Optional(t.Intersect([ArchivePathSchema, t.Unknown()])),
    ExportPath: t.Optional(t.Intersect([ArchivePathSchema, t.Unknown()])),
    ImportedFileChunkSize: t.Optional(t.Intersect([MegabytesSchema, t.Unknown()])),
    DeploymentType: t.Optional(t.Intersect([LustreDeploymentTypeSchema, t.Unknown()])),
    AutoImportPolicy: t.Optional(t.Intersect([AutoImportPolicyTypeSchema, t.Unknown()])),
    PerUnitStorageThroughput: t.Optional(
      t.Intersect([PerUnitStorageThroughputSchema, t.Unknown()]),
    ),
    DailyAutomaticBackupStartTime: t.Optional(DailyTimeSchema),
    AutomaticBackupRetentionDays: t.Optional(AutomaticBackupRetentionDaysSchema),
    CopyTagsToBackups: t.Optional(t.Intersect([FlagSchema, t.Unknown()])),
    DriveCacheType: t.Optional(t.Intersect([DriveCacheTypeSchema, t.Unknown()])),
    DataCompressionType: t.Optional(t.Intersect([DataCompressionTypeSchema, t.Unknown()])),
    LogConfiguration: t.Optional(t.Intersect([LustreLogCreateConfigurationSchema, t.Unknown()])),
    RootSquashConfiguration: t.Optional(
      t.Intersect([LustreRootSquashConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The Lustre configuration for the file system being created.</p> <note> <p>The following parameters are not supported for file systems with a data repository association created with .</p> <ul> <li> <p> <code>AutoImportPolicy</code> </p> </li> <li> <p> <code>ExportPath</code> </p> </li> <li> <p> <code>ImportedChunkSize</code> </p> </li> <li> <p> <code>ImportPath</code> </p> </li> </ul> </note>',
  },
)

export const AdminPasswordSchema = t.String({
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{8,50}$',
  minLength: 8,
  maxLength: 50,
})

export const CreateFileSystemOntapConfigurationSchema = t.Object(
  {
    AutomaticBackupRetentionDays: t.Optional(AutomaticBackupRetentionDaysSchema),
    DailyAutomaticBackupStartTime: t.Optional(DailyTimeSchema),
    DeploymentType: t.Intersect([OntapDeploymentTypeSchema, t.Unknown()]),
    EndpointIpAddressRange: t.Optional(t.Intersect([IpAddressRangeSchema, t.Unknown()])),
    FsxAdminPassword: t.Optional(t.Intersect([AdminPasswordSchema, t.Unknown()])),
    DiskIopsConfiguration: t.Optional(t.Intersect([DiskIopsConfigurationSchema, t.Unknown()])),
    PreferredSubnetId: t.Optional(t.Intersect([SubnetIdSchema, t.Unknown()])),
    RouteTableIds: t.Optional(t.Intersect([RouteTableIdsSchema, t.Unknown()])),
    ThroughputCapacity: t.Intersect([MegabytesPerSecondSchema, t.Unknown()]),
    WeeklyMaintenanceStartTime: t.Optional(WeeklyTimeSchema),
  },
  {
    description:
      'The ONTAP configuration properties of the FSx for ONTAP file system that you are creating.',
  },
)

export const OpenZFSCreateRootVolumeConfigurationSchema = t.Object(
  {
    RecordSizeKiB: t.Optional(t.Intersect([IntegerRecordSizeKiBSchema, t.Unknown()])),
    DataCompressionType: t.Optional(t.Intersect([OpenZFSDataCompressionTypeSchema, t.Unknown()])),
    NfsExports: t.Optional(t.Intersect([OpenZFSNfsExportsSchema, t.Unknown()])),
    UserAndGroupQuotas: t.Optional(t.Intersect([OpenZFSUserAndGroupQuotasSchema, t.Unknown()])),
    CopyTagsToSnapshots: t.Optional(t.Intersect([FlagSchema, t.Unknown()])),
    ReadOnly: t.Optional(t.Intersect([ReadOnlySchema, t.Unknown()])),
  },
  { description: 'The configuration of an Amazon FSx for OpenZFS root volume.' },
)

export const CreateFileSystemOpenZFSConfigurationSchema = t.Object(
  {
    AutomaticBackupRetentionDays: t.Optional(AutomaticBackupRetentionDaysSchema),
    CopyTagsToBackups: t.Optional(t.Intersect([FlagSchema, t.Unknown()])),
    CopyTagsToVolumes: t.Optional(t.Intersect([FlagSchema, t.Unknown()])),
    DailyAutomaticBackupStartTime: t.Optional(DailyTimeSchema),
    DeploymentType: t.Intersect([OpenZFSDeploymentTypeSchema, t.Unknown()]),
    ThroughputCapacity: t.Intersect([MegabytesPerSecondSchema, t.Unknown()]),
    WeeklyMaintenanceStartTime: t.Optional(WeeklyTimeSchema),
    DiskIopsConfiguration: t.Optional(DiskIopsConfigurationSchema),
    RootVolumeConfiguration: t.Optional(
      t.Intersect([OpenZFSCreateRootVolumeConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The Amazon FSx for OpenZFS configuration properties for the file system that you are creating.',
  },
)

export const CreateFileSystemRequestSchema = t.Object(
  {
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    FileSystemType: t.Intersect([FileSystemTypeSchema, t.Unknown()]),
    StorageCapacity: t.Intersect([StorageCapacitySchema, t.Unknown()]),
    StorageType: t.Optional(t.Intersect([StorageTypeSchema, t.Unknown()])),
    SubnetIds: t.Intersect([SubnetIdsSchema, t.Unknown()]),
    SecurityGroupIds: t.Optional(t.Intersect([SecurityGroupIdsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    KmsKeyId: t.Optional(KmsKeyIdSchema),
    WindowsConfiguration: t.Optional(
      t.Intersect([CreateFileSystemWindowsConfigurationSchema, t.Unknown()]),
    ),
    LustreConfiguration: t.Optional(CreateFileSystemLustreConfigurationSchema),
    OntapConfiguration: t.Optional(CreateFileSystemOntapConfigurationSchema),
    FileSystemTypeVersion: t.Optional(t.Intersect([FileSystemTypeVersionSchema, t.Unknown()])),
    OpenZFSConfiguration: t.Optional(
      t.Intersect([CreateFileSystemOpenZFSConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    title: 'CreateFileSystemRequest',
    description: 'The request object used to create a new Amazon FSx file system.',
  },
)

export const ActiveDirectoryErrorSchema = t.Unknown()

export const InvalidImportPathSchema = t.Unknown()

export const InvalidExportPathSchema = t.Unknown()

export const MissingFileSystemConfigurationSchema = t.Unknown()

export const CreateFileSystemFromBackupResponseSchema = t.Object(
  { FileSystem: t.Optional(t.Intersect([FileSystemSchema, t.Unknown()])) },
  {
    example: {
      FileSystem: {
        CreationTime: '1481841524.0',
        DNSName: 'fs-0498eed5fe91001ec.fsx.com',
        FileSystemId: 'fs-0498eed5fe91001ec',
        KmsKeyId: 'arn:aws:kms:us-east-1:012345678912:key/0ff3ea8d-130e-4133-877f-93908b6fdbd6',
        Lifecycle: 'CREATING',
        OwnerId: 12345678912,
        ResourceARN: 'arn:aws:fsx:us-east-1:012345678912:file-system/fs-0498eed5fe91001ec',
        StorageCapacity: 300,
        SubnetIds: ['subnet-1234abcd'],
        Tags: [{ Key: 'Name', Value: 'MyFileSystem' }],
        VpcId: 'vpc-ab1234cd',
        WindowsConfiguration: {
          ActiveDirectoryId: 'd-1234abcd12',
          AutomaticBackupRetentionDays: 30,
          DailyAutomaticBackupStartTime: '05:00',
          ThroughputCapacity: 8,
          WeeklyMaintenanceStartTime: '1:05:00',
        },
      },
    },
    description: 'The response object for the <code>CreateFileSystemFromBackup</code> operation.',
  },
)

export const CreateFileSystemFromBackupRequestSchema = t.Object(
  {
    BackupId: BackupIdSchema,
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    SubnetIds: t.Intersect([SubnetIdsSchema, t.Unknown()]),
    SecurityGroupIds: t.Optional(t.Intersect([SecurityGroupIdsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    WindowsConfiguration: t.Optional(
      t.Intersect([CreateFileSystemWindowsConfigurationSchema, t.Unknown()]),
    ),
    LustreConfiguration: t.Optional(CreateFileSystemLustreConfigurationSchema),
    StorageType: t.Optional(t.Intersect([StorageTypeSchema, t.Unknown()])),
    KmsKeyId: t.Optional(KmsKeyIdSchema),
    FileSystemTypeVersion: t.Optional(t.Intersect([FileSystemTypeVersionSchema, t.Unknown()])),
    OpenZFSConfiguration: t.Optional(
      t.Intersect([CreateFileSystemOpenZFSConfigurationSchema, t.Unknown()]),
    ),
    StorageCapacity: t.Optional(t.Intersect([StorageCapacitySchema, t.Unknown()])),
  },
  {
    title: 'CreateFileSystemFromBackupRequest',
    description: 'The request object for the <code>CreateFileSystemFromBackup</code> operation.',
  },
)

export const CreateSnapshotResponseSchema = t.Object({
  Snapshot: t.Optional(t.Intersect([SnapshotSchema, t.Unknown()])),
})

export const CreateSnapshotRequestSchema = t.Object(
  {
    ClientRequestToken: t.Optional(ClientRequestTokenSchema),
    Name: t.Intersect([SnapshotNameSchema, t.Unknown()]),
    VolumeId: t.Intersect([VolumeIdSchema, t.Unknown()]),
    Tags: t.Optional(TagsSchema),
  },
  { title: 'CreateSnapshotRequest' },
)

export const NetBiosAliasSchema = t.String({
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,255}$',
  minLength: 1,
  maxLength: 15,
})

export const SvmActiveDirectoryConfigurationSchema = t.Object(
  {
    NetBiosName: t.Optional(t.Intersect([NetBiosAliasSchema, t.Unknown()])),
    SelfManagedActiveDirectoryConfiguration: t.Optional(SelfManagedActiveDirectoryAttributesSchema),
  },
  {
    description:
      'Describes the configuration of the Microsoft Active Directory (AD) directory to which the Amazon FSx for ONTAP storage virtual machine (SVM) is joined. Pleae note, account credentials are not returned in the response payload.',
  },
)

export const SvmEndpointSchema = t.Object(
  {
    DNSName: t.Optional(DNSNameSchema),
    IpAddresses: t.Optional(t.Intersect([OntapEndpointIpAddressesSchema, t.Unknown()])),
  },
  {
    description:
      'An Amazon FSx for NetApp ONTAP storage virtual machine (SVM) has four endpoints that are used to access data or to manage the SVM using the NetApp ONTAP CLI, REST API, or NetApp CloudManager. They are the <code>Iscsi</code>, <code>Management</code>, <code>Nfs</code>, and <code>Smb</code> endpoints.',
  },
)

export const SvmEndpointsSchema = t.Object(
  {
    Iscsi: t.Optional(t.Intersect([SvmEndpointSchema, t.Unknown()])),
    Management: t.Optional(t.Intersect([SvmEndpointSchema, t.Unknown()])),
    Nfs: t.Optional(t.Intersect([SvmEndpointSchema, t.Unknown()])),
    Smb: t.Optional(t.Intersect([SvmEndpointSchema, t.Unknown()])),
  },
  {
    description:
      'An Amazon FSx for NetApp ONTAP storage virtual machine (SVM) has the following endpoints that are used to access data or to manage the SVM using the NetApp ONTAP CLI, REST API, or NetApp CloudManager.',
  },
)

export const StorageVirtualMachineLifecycleSchema = t.UnionEnum(
  ['CREATED', 'CREATING', 'DELETING', 'FAILED', 'MISCONFIGURED', 'PENDING'],
  { default: undefined },
)

export const StorageVirtualMachineNameSchema = t.String({
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,47}$',
  minLength: 1,
  maxLength: 47,
})

export const StorageVirtualMachineSubtypeSchema = t.UnionEnum(
  ['DEFAULT', 'DP_DESTINATION', 'SYNC_DESTINATION', 'SYNC_SOURCE'],
  { default: undefined },
)

export const StorageVirtualMachineRootVolumeSecurityStyleSchema = t.UnionEnum(
  ['UNIX', 'NTFS', 'MIXED'],
  { default: undefined },
)

export const StorageVirtualMachineSchema = t.Object(
  {
    ActiveDirectoryConfiguration: t.Optional(
      t.Intersect([SvmActiveDirectoryConfigurationSchema, t.Unknown()]),
    ),
    CreationTime: t.Optional(CreationTimeSchema),
    Endpoints: t.Optional(t.Intersect([SvmEndpointsSchema, t.Unknown()])),
    FileSystemId: t.Optional(FileSystemIdSchema),
    Lifecycle: t.Optional(t.Intersect([StorageVirtualMachineLifecycleSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StorageVirtualMachineNameSchema, t.Unknown()])),
    ResourceARN: t.Optional(ResourceARNSchema),
    StorageVirtualMachineId: t.Optional(t.Intersect([StorageVirtualMachineIdSchema, t.Unknown()])),
    Subtype: t.Optional(t.Intersect([StorageVirtualMachineSubtypeSchema, t.Unknown()])),
    UUID: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    Tags: t.Optional(TagsSchema),
    LifecycleTransitionReason: t.Optional(
      t.Intersect([LifecycleTransitionReasonSchema, t.Unknown()]),
    ),
    RootVolumeSecurityStyle: t.Optional(
      t.Intersect([StorageVirtualMachineRootVolumeSecurityStyleSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Describes the Amazon FSx for NetApp ONTAP storage virtual machine (SVM) configuration.',
  },
)

export const CreateStorageVirtualMachineResponseSchema = t.Object({
  StorageVirtualMachine: t.Optional(t.Intersect([StorageVirtualMachineSchema, t.Unknown()])),
})

export const CreateSvmActiveDirectoryConfigurationSchema = t.Object(
  {
    NetBiosName: t.Intersect([NetBiosAliasSchema, t.Unknown()]),
    SelfManagedActiveDirectoryConfiguration: t.Optional(
      SelfManagedActiveDirectoryConfigurationSchema,
    ),
  },
  {
    description:
      'The configuration that Amazon FSx uses to join the ONTAP storage virtual machine (SVM) to your self-managed (including on-premises) Microsoft Active Directory (AD) directory.',
  },
)

export const CreateStorageVirtualMachineRequestSchema = t.Object(
  {
    ActiveDirectoryConfiguration: t.Optional(
      t.Intersect([CreateSvmActiveDirectoryConfigurationSchema, t.Unknown()]),
    ),
    ClientRequestToken: t.Optional(ClientRequestTokenSchema),
    FileSystemId: FileSystemIdSchema,
    Name: t.Intersect([StorageVirtualMachineNameSchema, t.Unknown()]),
    SvmAdminPassword: t.Optional(t.Intersect([AdminPasswordSchema, t.Unknown()])),
    Tags: t.Optional(TagsSchema),
    RootVolumeSecurityStyle: t.Optional(
      t.Intersect([StorageVirtualMachineRootVolumeSecurityStyleSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateStorageVirtualMachineRequest' },
)

export const CreateVolumeResponseSchema = t.Object({
  Volume: t.Optional(t.Intersect([VolumeSchema, t.Unknown()])),
})

export const InputOntapVolumeTypeSchema = t.UnionEnum(['RW', 'DP'], { default: undefined })

export const CreateOntapVolumeConfigurationSchema = t.Object(
  {
    JunctionPath: t.Optional(t.Intersect([JunctionPathSchema, t.Unknown()])),
    SecurityStyle: t.Optional(t.Intersect([SecurityStyleSchema, t.Unknown()])),
    SizeInMegabytes: t.Intersect([VolumeCapacitySchema, t.Unknown()]),
    StorageEfficiencyEnabled: t.Optional(t.Intersect([FlagSchema, t.Unknown()])),
    StorageVirtualMachineId: t.Intersect([StorageVirtualMachineIdSchema, t.Unknown()]),
    TieringPolicy: t.Optional(TieringPolicySchema),
    OntapVolumeType: t.Optional(t.Intersect([InputOntapVolumeTypeSchema, t.Unknown()])),
    SnapshotPolicy: t.Optional(t.Intersect([SnapshotPolicySchema, t.Unknown()])),
    CopyTagsToBackups: t.Optional(t.Intersect([FlagSchema, t.Unknown()])),
  },
  { description: 'Specifies the configuration of the ONTAP volume that you are creating.' },
)

export const IntegerNoMaxFromNegativeOneSchema = t.Integer({ minimum: -1, maximum: 2147483647 })

export const CreateOpenZFSOriginSnapshotConfigurationSchema = t.Object(
  {
    SnapshotARN: ResourceARNSchema,
    CopyStrategy: t.Intersect([OpenZFSCopyStrategySchema, t.Unknown()]),
  },
  {
    description:
      'The snapshot configuration to use when creating an OpenZFS volume from a snapshot. ',
  },
)

export const CreateOpenZFSVolumeConfigurationSchema = t.Object(
  {
    ParentVolumeId: t.Intersect([VolumeIdSchema, t.Unknown()]),
    StorageCapacityReservationGiB: t.Optional(
      t.Intersect([IntegerNoMaxFromNegativeOneSchema, t.Unknown()]),
    ),
    StorageCapacityQuotaGiB: t.Optional(
      t.Intersect([IntegerNoMaxFromNegativeOneSchema, t.Unknown()]),
    ),
    RecordSizeKiB: t.Optional(t.Intersect([IntegerRecordSizeKiBSchema, t.Unknown()])),
    DataCompressionType: t.Optional(t.Intersect([OpenZFSDataCompressionTypeSchema, t.Unknown()])),
    CopyTagsToSnapshots: t.Optional(t.Intersect([FlagSchema, t.Unknown()])),
    OriginSnapshot: t.Optional(
      t.Intersect([CreateOpenZFSOriginSnapshotConfigurationSchema, t.Unknown()]),
    ),
    ReadOnly: t.Optional(t.Intersect([ReadOnlySchema, t.Unknown()])),
    NfsExports: t.Optional(t.Intersect([OpenZFSNfsExportsSchema, t.Unknown()])),
    UserAndGroupQuotas: t.Optional(t.Intersect([OpenZFSUserAndGroupQuotasSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the configuration of the Amazon FSx for OpenZFS volume that you are creating.',
  },
)

export const CreateVolumeRequestSchema = t.Object(
  {
    ClientRequestToken: t.Optional(ClientRequestTokenSchema),
    VolumeType: t.Intersect([VolumeTypeSchema, t.Unknown()]),
    Name: t.Intersect([VolumeNameSchema, t.Unknown()]),
    OntapConfiguration: t.Optional(
      t.Intersect([CreateOntapVolumeConfigurationSchema, t.Unknown()]),
    ),
    Tags: t.Optional(TagsSchema),
    OpenZFSConfiguration: t.Optional(
      t.Intersect([CreateOpenZFSVolumeConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateVolumeRequest' },
)

export const MissingVolumeConfigurationSchema = t.Unknown()

export const StorageVirtualMachineNotFoundSchema = t.Unknown()

export const CreateVolumeFromBackupResponseSchema = t.Object({
  Volume: t.Optional(t.Intersect([VolumeSchema, t.Unknown()])),
})

export const CreateVolumeFromBackupRequestSchema = t.Object(
  {
    BackupId: BackupIdSchema,
    ClientRequestToken: t.Optional(ClientRequestTokenSchema),
    Name: t.Intersect([VolumeNameSchema, t.Unknown()]),
    OntapConfiguration: t.Optional(
      t.Intersect([CreateOntapVolumeConfigurationSchema, t.Unknown()]),
    ),
    Tags: t.Optional(TagsSchema),
  },
  { title: 'CreateVolumeFromBackupRequest' },
)

export const DeleteBackupResponseSchema = t.Object(
  {
    BackupId: t.Optional(t.Intersect([BackupIdSchema, t.Unknown()])),
    Lifecycle: t.Optional(t.Intersect([BackupLifecycleSchema, t.Unknown()])),
  },
  {
    example: { BackupId: 'backup-03e3c82e0183b7b6b', Lifecycle: 'DELETED' },
    description: 'The response object for the <code>DeleteBackup</code> operation.',
  },
)

export const DeleteBackupRequestSchema = t.Object(
  {
    BackupId: t.Intersect([BackupIdSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  },
  {
    title: 'DeleteBackupRequest',
    description: 'The request object for the <code>DeleteBackup</code> operation.',
  },
)

export const BackupRestoringSchema = t.Unknown()

export const BackupBeingCopiedSchema = t.Unknown()

export const DeleteDataInFileSystemSchema = t.Boolean()

export const DeleteDataRepositoryAssociationResponseSchema = t.Object({
  AssociationId: t.Optional(t.Intersect([DataRepositoryAssociationIdSchema, t.Unknown()])),
  Lifecycle: t.Optional(t.Intersect([DataRepositoryLifecycleSchema, t.Unknown()])),
  DeleteDataInFileSystem: t.Optional(t.Intersect([DeleteDataInFileSystemSchema, t.Unknown()])),
})

export const DeleteDataRepositoryAssociationRequestSchema = t.Object(
  {
    AssociationId: t.Intersect([DataRepositoryAssociationIdSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(ClientRequestTokenSchema),
    DeleteDataInFileSystem: t.Optional(t.Intersect([DeleteDataInFileSystemSchema, t.Unknown()])),
  },
  { title: 'DeleteDataRepositoryAssociationRequest' },
)

export const DataRepositoryAssociationNotFoundSchema = t.Unknown()

export const DeleteFileCacheResponseSchema = t.Object({
  FileCacheId: t.Optional(t.Intersect([FileCacheIdSchema, t.Unknown()])),
  Lifecycle: t.Optional(t.Intersect([FileCacheLifecycleSchema, t.Unknown()])),
})

export const DeleteFileCacheRequestSchema = t.Object(
  {
    FileCacheId: t.Intersect([FileCacheIdSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(ClientRequestTokenSchema),
  },
  { title: 'DeleteFileCacheRequest' },
)

export const FileCacheNotFoundSchema = t.Unknown()

export const DeleteFileSystemWindowsResponseSchema = t.Object(
  {
    FinalBackupId: t.Optional(t.Intersect([BackupIdSchema, t.Unknown()])),
    FinalBackupTags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  {
    description:
      'The response object for the Microsoft Windows file system used in the <code>DeleteFileSystem</code> operation.',
  },
)

export const DeleteFileSystemLustreResponseSchema = t.Object(
  {
    FinalBackupId: t.Optional(t.Intersect([BackupIdSchema, t.Unknown()])),
    FinalBackupTags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  {
    description:
      'The response object for the Amazon FSx for Lustre file system being deleted in the <code>DeleteFileSystem</code> operation.',
  },
)

export const DeleteFileSystemOpenZFSResponseSchema = t.Object(
  { FinalBackupId: t.Optional(BackupIdSchema), FinalBackupTags: t.Optional(TagsSchema) },
  {
    description:
      "The response object for the Amazon FSx for OpenZFS file system that's being deleted in the <code>DeleteFileSystem</code> operation.",
  },
)

export const DeleteFileSystemResponseSchema = t.Object(
  {
    FileSystemId: t.Optional(t.Intersect([FileSystemIdSchema, t.Unknown()])),
    Lifecycle: t.Optional(t.Intersect([FileSystemLifecycleSchema, t.Unknown()])),
    WindowsResponse: t.Optional(DeleteFileSystemWindowsResponseSchema),
    LustreResponse: t.Optional(DeleteFileSystemLustreResponseSchema),
    OpenZFSResponse: t.Optional(t.Intersect([DeleteFileSystemOpenZFSResponseSchema, t.Unknown()])),
  },
  {
    example: { FileSystemId: 'fs-0498eed5fe91001ec', Lifecycle: 'DELETING' },
    description: 'The response object for the <code>DeleteFileSystem</code> operation.',
  },
)

export const DeleteFileSystemWindowsConfigurationSchema = t.Object(
  {
    SkipFinalBackup: t.Optional(t.Intersect([FlagSchema, t.Unknown()])),
    FinalBackupTags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  {
    description:
      'The configuration object for the Microsoft Windows file system used in the <code>DeleteFileSystem</code> operation.',
  },
)

export const DeleteFileSystemLustreConfigurationSchema = t.Object(
  {
    SkipFinalBackup: t.Optional(t.Intersect([FlagSchema, t.Unknown()])),
    FinalBackupTags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  {
    description:
      'The configuration object for the Amazon FSx for Lustre file system being deleted in the <code>DeleteFileSystem</code> operation.',
  },
)

export const DeleteFileSystemOpenZFSOptionSchema = t.Literal('DELETE_CHILD_VOLUMES_AND_SNAPSHOTS')

export const DeleteFileSystemOpenZFSOptionsSchema = t.Array(DeleteFileSystemOpenZFSOptionSchema, {
  maxItems: 1,
})

export const DeleteFileSystemOpenZFSConfigurationSchema = t.Object(
  {
    SkipFinalBackup: t.Optional(t.Intersect([FlagSchema, t.Unknown()])),
    FinalBackupTags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    Options: t.Optional(t.Intersect([DeleteFileSystemOpenZFSOptionsSchema, t.Unknown()])),
  },
  {
    description:
      'The configuration object for the Amazon FSx for OpenZFS file system used in the <code>DeleteFileSystem</code> operation.',
  },
)

export const DeleteFileSystemRequestSchema = t.Object(
  {
    FileSystemId: t.Intersect([FileSystemIdSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    WindowsConfiguration: t.Optional(DeleteFileSystemWindowsConfigurationSchema),
    LustreConfiguration: t.Optional(DeleteFileSystemLustreConfigurationSchema),
    OpenZFSConfiguration: t.Optional(
      t.Intersect([DeleteFileSystemOpenZFSConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    title: 'DeleteFileSystemRequest',
    description: 'The request object for <code>DeleteFileSystem</code> operation.',
  },
)

export const DeleteSnapshotResponseSchema = t.Object({
  SnapshotId: t.Optional(t.Intersect([SnapshotIdSchema, t.Unknown()])),
  Lifecycle: t.Optional(t.Intersect([SnapshotLifecycleSchema, t.Unknown()])),
})

export const DeleteSnapshotRequestSchema = t.Object(
  {
    ClientRequestToken: t.Optional(ClientRequestTokenSchema),
    SnapshotId: t.Intersect([SnapshotIdSchema, t.Unknown()]),
  },
  { title: 'DeleteSnapshotRequest' },
)

export const SnapshotNotFoundSchema = t.Unknown()

export const DeleteStorageVirtualMachineResponseSchema = t.Object({
  StorageVirtualMachineId: t.Optional(t.Intersect([StorageVirtualMachineIdSchema, t.Unknown()])),
  Lifecycle: t.Optional(t.Intersect([StorageVirtualMachineLifecycleSchema, t.Unknown()])),
})

export const DeleteStorageVirtualMachineRequestSchema = t.Object(
  {
    ClientRequestToken: t.Optional(ClientRequestTokenSchema),
    StorageVirtualMachineId: t.Intersect([StorageVirtualMachineIdSchema, t.Unknown()]),
  },
  { title: 'DeleteStorageVirtualMachineRequest' },
)

export const DeleteVolumeOntapResponseSchema = t.Object(
  { FinalBackupId: t.Optional(BackupIdSchema), FinalBackupTags: t.Optional(TagsSchema) },
  {
    description:
      'The response object for the Amazon FSx for NetApp ONTAP volume being deleted in the <code>DeleteVolume</code> operation.',
  },
)

export const DeleteVolumeResponseSchema = t.Object({
  VolumeId: t.Optional(t.Intersect([VolumeIdSchema, t.Unknown()])),
  Lifecycle: t.Optional(t.Intersect([VolumeLifecycleSchema, t.Unknown()])),
  OntapResponse: t.Optional(t.Intersect([DeleteVolumeOntapResponseSchema, t.Unknown()])),
})

export const DeleteVolumeOntapConfigurationSchema = t.Object(
  {
    SkipFinalBackup: t.Optional(t.Intersect([FlagSchema, t.Unknown()])),
    FinalBackupTags: t.Optional(TagsSchema),
  },
  { description: 'Use to specify skipping a final backup, or to add tags to a final backup.' },
)

export const DeleteOpenZFSVolumeOptionSchema = t.Literal('DELETE_CHILD_VOLUMES_AND_SNAPSHOTS')

export const DeleteOpenZFSVolumeOptionsSchema = t.Array(DeleteOpenZFSVolumeOptionSchema, {
  maxItems: 1,
})

export const DeleteVolumeOpenZFSConfigurationSchema = t.Object(
  { Options: t.Optional(t.Intersect([DeleteOpenZFSVolumeOptionsSchema, t.Unknown()])) },
  { description: 'A value that specifies whether to delete all child volumes and snapshots. ' },
)

export const DeleteVolumeRequestSchema = t.Object(
  {
    ClientRequestToken: t.Optional(ClientRequestTokenSchema),
    VolumeId: t.Intersect([VolumeIdSchema, t.Unknown()]),
    OntapConfiguration: t.Optional(
      t.Intersect([DeleteVolumeOntapConfigurationSchema, t.Unknown()]),
    ),
    OpenZFSConfiguration: t.Optional(
      t.Intersect([DeleteVolumeOpenZFSConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'DeleteVolumeRequest' },
)

export const BackupsSchema = t.Array(BackupSchema, {
  maxItems: 50,
  description: 'A list of file system backups.',
})

export const NextTokenSchema = t.String({
  pattern: '^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$',
  minLength: 1,
  maxLength: 255,
  description:
    '(Optional) Opaque pagination token returned from a previous operation (String). If present, this token indicates from what point you can continue processing the request, where the previous <code>NextToken</code> value left off.',
})

export const DescribeBackupsResponseSchema = t.Object(
  {
    Backups: t.Optional(t.Intersect([BackupsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      Backups: [
        {
          BackupId: 'backup-03e3c82e0183b7b6b',
          CreationTime: '1481841524.0',
          FileSystem: {
            FileSystemId: 'fs-0498eed5fe91001ec',
            OwnerId: 12345678912,
            StorageCapacity: 300,
            WindowsConfiguration: {
              ActiveDirectoryId: 'd-1234abcd12',
              AutomaticBackupRetentionDays: 30,
              DailyAutomaticBackupStartTime: '05:00',
              WeeklyMaintenanceStartTime: '1:05:00',
            },
          },
          Lifecycle: 'AVAILABLE',
          ResourceARN: 'arn:aws:fsx:us-east-1:012345678912:backup/backup-03e3c82e0183b7b6b',
          Tags: [{ Key: 'Name', Value: 'MyBackup' }],
          Type: 'USER_INITIATED',
        },
      ],
    },
    description: 'Response object for the <code>DescribeBackups</code> operation.',
  },
)

export const BackupIdsSchema = t.Array(BackupIdSchema, {
  maxItems: 50,
  description: 'A list of backup IDs.',
})

export const FilterNameSchema = t.UnionEnum(
  [
    'file-system-id',
    'backup-type',
    'file-system-type',
    'volume-id',
    'data-repository-type',
    'file-cache-id',
    'file-cache-type',
  ],
  { description: 'The name for a filter.', default: undefined },
)

export const FilterValueSchema = t.String({
  pattern: '^[0-9a-zA-Z\\*\\.\\\\/\\?\\-\\_]*$',
  minLength: 1,
  maxLength: 128,
  description: 'The value for a filter.',
})

export const FilterValuesSchema = t.Array(FilterValueSchema, {
  maxItems: 20,
  description: 'A list of filter values.',
})

export const FilterSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([FilterNameSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([FilterValuesSchema, t.Unknown()])),
  },
  {
    description:
      'A filter used to restrict the results of describe calls. You can use multiple filters to return results that meet all applied filter requirements.',
  },
)

export const FiltersSchema = t.Array(FilterSchema, {
  maxItems: 10,
  description: 'A list of <code>Filter</code> elements.',
})

export const MaxResultsSchema = t.Integer({
  minimum: 1,
  maximum: 2147483647,
  description:
    'The maximum number of resources to return in the response. This value must be an integer greater than zero.',
})

export const DescribeBackupsRequestSchema = t.Object(
  {
    BackupIds: t.Optional(t.Intersect([BackupIdsSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    title: 'DescribeBackupsRequest',
    description: 'The request object for the <code>DescribeBackups</code> operation.',
  },
)

export const DataRepositoryAssociationsSchema = t.Array(DataRepositoryAssociationSchema, {
  maxItems: 100,
})

export const DescribeDataRepositoryAssociationsResponseSchema = t.Object({
  Associations: t.Optional(t.Intersect([DataRepositoryAssociationsSchema, t.Unknown()])),
  NextToken: t.Optional(NextTokenSchema),
})

export const LimitedMaxResultsSchema = t.Integer({ minimum: 1, maximum: 25 })

export const DescribeDataRepositoryAssociationsRequestSchema = t.Object(
  {
    AssociationIds: t.Optional(t.Intersect([DataRepositoryAssociationIdsSchema, t.Unknown()])),
    Filters: t.Optional(FiltersSchema),
    MaxResults: t.Optional(t.Intersect([LimitedMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(NextTokenSchema),
  },
  { title: 'DescribeDataRepositoryAssociationsRequest' },
)

export const InvalidDataRepositoryTypeSchema = t.Unknown()

export const DataRepositoryTasksSchema = t.Array(DataRepositoryTaskSchema, { maxItems: 50 })

export const DescribeDataRepositoryTasksResponseSchema = t.Object({
  DataRepositoryTasks: t.Optional(t.Intersect([DataRepositoryTasksSchema, t.Unknown()])),
  NextToken: t.Optional(NextTokenSchema),
})

export const TaskIdsSchema = t.Array(TaskIdSchema, { maxItems: 50 })

export const DataRepositoryTaskFilterNameSchema = t.UnionEnum(
  ['file-system-id', 'task-lifecycle', 'data-repository-association-id', 'file-cache-id'],
  { default: undefined },
)

export const DataRepositoryTaskFilterValueSchema = t.String({
  pattern: '^[0-9a-zA-Z\\*\\.\\\\/\\?\\-\\_]*$',
  minLength: 1,
  maxLength: 128,
})

export const DataRepositoryTaskFilterValuesSchema = t.Array(DataRepositoryTaskFilterValueSchema, {
  maxItems: 20,
})

export const DataRepositoryTaskFilterSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([DataRepositoryTaskFilterNameSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([DataRepositoryTaskFilterValuesSchema, t.Unknown()])),
  },
  {
    description:
      '(Optional) An array of filter objects you can use to filter the response of data repository tasks you will see in the the response. You can filter the tasks returned in the response by one or more file system IDs, task lifecycles, and by task type. A filter object consists of a filter <code>Name</code>, and one or more <code>Values</code> for the filter.',
  },
)

export const DataRepositoryTaskFiltersSchema = t.Array(DataRepositoryTaskFilterSchema, {
  maxItems: 3,
})

export const DescribeDataRepositoryTasksRequestSchema = t.Object(
  {
    TaskIds: t.Optional(t.Intersect([TaskIdsSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([DataRepositoryTaskFiltersSchema, t.Unknown()])),
    MaxResults: t.Optional(MaxResultsSchema),
    NextToken: t.Optional(NextTokenSchema),
  },
  { title: 'DescribeDataRepositoryTasksRequest' },
)

export const FileCacheSchema = t.Object(
  {
    OwnerId: t.Optional(AWSAccountIdSchema),
    CreationTime: t.Optional(CreationTimeSchema),
    FileCacheId: t.Optional(t.Intersect([FileCacheIdSchema, t.Unknown()])),
    FileCacheType: t.Optional(t.Intersect([FileCacheTypeSchema, t.Unknown()])),
    FileCacheTypeVersion: t.Optional(t.Intersect([FileSystemTypeVersionSchema, t.Unknown()])),
    Lifecycle: t.Optional(t.Intersect([FileCacheLifecycleSchema, t.Unknown()])),
    FailureDetails: t.Optional(t.Intersect([FileCacheFailureDetailsSchema, t.Unknown()])),
    StorageCapacity: t.Optional(t.Intersect([StorageCapacitySchema, t.Unknown()])),
    VpcId: t.Optional(VpcIdSchema),
    SubnetIds: t.Optional(SubnetIdsSchema),
    NetworkInterfaceIds: t.Optional(NetworkInterfaceIdsSchema),
    DNSName: t.Optional(t.Intersect([DNSNameSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    ResourceARN: t.Optional(ResourceARNSchema),
    LustreConfiguration: t.Optional(t.Intersect([FileCacheLustreConfigurationSchema, t.Unknown()])),
    DataRepositoryAssociationIds: t.Optional(
      t.Intersect([DataRepositoryAssociationIdsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'A description of a specific Amazon File Cache resource, which is a response object from the <code>DescribeFileCaches</code> operation.',
  },
)

export const FileCachesSchema = t.Array(FileCacheSchema, { maxItems: 50 })

export const DescribeFileCachesResponseSchema = t.Object({
  FileCaches: t.Optional(t.Intersect([FileCachesSchema, t.Unknown()])),
  NextToken: t.Optional(NextTokenSchema),
})

export const FileCacheIdsSchema = t.Array(FileCacheIdSchema, { maxItems: 50 })

export const DescribeFileCachesRequestSchema = t.Object(
  {
    FileCacheIds: t.Optional(t.Intersect([FileCacheIdsSchema, t.Unknown()])),
    MaxResults: t.Optional(MaxResultsSchema),
    NextToken: t.Optional(NextTokenSchema),
  },
  { title: 'DescribeFileCachesRequest' },
)

export const DescribeFileSystemAliasesResponseSchema = t.Object(
  {
    Aliases: t.Optional(t.Intersect([AliasesSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'The response object for <code>DescribeFileSystemAliases</code> operation.' },
)

export const DescribeFileSystemAliasesRequestSchema = t.Object(
  {
    ClientRequestToken: t.Optional(ClientRequestTokenSchema),
    FileSystemId: t.Intersect([FileSystemIdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    title: 'DescribeFileSystemAliasesRequest',
    description: 'The request object for <code>DescribeFileSystemAliases</code> operation.',
  },
)

export const FileSystemsSchema = t.Array(FileSystemSchema, {
  maxItems: 50,
  description: 'A list of file system resource descriptions.',
})

export const DescribeFileSystemsResponseSchema = t.Object(
  {
    FileSystems: t.Optional(t.Intersect([FileSystemsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
      FileSystems: [
        {
          CreationTime: '1481841524.0',
          DNSName: 'fs-0498eed5fe91001ec.fsx.com',
          FileSystemId: 'fs-0498eed5fe91001ec',
          KmsKeyId: 'arn:aws:kms:us-east-1:012345678912:key/0ff3ea8d-130e-4133-877f-93908b6fdbd6',
          Lifecycle: 'AVAILABLE',
          NetworkInterfaceIds: ['eni-abcd1234'],
          OwnerId: 12345678912,
          ResourceARN: 'arn:aws:fsx:us-east-1:012345678912:file-system/fs-0498eed5fe91001ec',
          StorageCapacity: 300,
          SubnetIds: ['subnet-1234abcd'],
          Tags: [{ Key: 'Name', Value: 'MyFileSystem' }],
          VpcId: 'vpc-ab1234cd',
          WindowsConfiguration: {
            ActiveDirectoryId: 'd-1234abcd12',
            AutomaticBackupRetentionDays: 30,
            DailyAutomaticBackupStartTime: '05:00',
            ThroughputCapacity: 8,
            WeeklyMaintenanceStartTime: '1:05:00',
          },
        },
      ],
    },
    description: 'The response object for <code>DescribeFileSystems</code> operation.',
  },
)

export const FileSystemIdsSchema = t.Array(FileSystemIdSchema, {
  maxItems: 50,
  description: 'A list of file system IDs.',
})

export const DescribeFileSystemsRequestSchema = t.Object(
  {
    FileSystemIds: t.Optional(t.Intersect([FileSystemIdsSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    title: 'DescribeFileSystemsRequest',
    description: 'The request object for <code>DescribeFileSystems</code> operation.',
  },
)

export const SnapshotsSchema = t.Array(SnapshotSchema, { maxItems: 50 })

export const DescribeSnapshotsResponseSchema = t.Object({
  Snapshots: t.Optional(t.Intersect([SnapshotsSchema, t.Unknown()])),
  NextToken: t.Optional(NextTokenSchema),
})

export const SnapshotIdsSchema = t.Array(SnapshotIdSchema, { maxItems: 50 })

export const SnapshotFilterNameSchema = t.UnionEnum(['file-system-id', 'volume-id'], {
  default: undefined,
})

export const SnapshotFilterValueSchema = t.String({
  pattern: '^[0-9a-zA-Z\\*\\.\\\\/\\?\\-\\_]*$',
  minLength: 1,
  maxLength: 128,
})

export const SnapshotFilterValuesSchema = t.Array(SnapshotFilterValueSchema, { maxItems: 20 })

export const SnapshotFilterSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([SnapshotFilterNameSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([SnapshotFilterValuesSchema, t.Unknown()])),
  },
  {
    description:
      'A filter used to restrict the results of <code>DescribeSnapshots</code> calls. You can use multiple filters to return results that meet all applied filter requirements.',
  },
)

export const SnapshotFiltersSchema = t.Array(SnapshotFilterSchema, { maxItems: 2 })

export const DescribeSnapshotsRequestSchema = t.Object(
  {
    SnapshotIds: t.Optional(t.Intersect([SnapshotIdsSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([SnapshotFiltersSchema, t.Unknown()])),
    MaxResults: t.Optional(MaxResultsSchema),
    NextToken: t.Optional(NextTokenSchema),
  },
  { title: 'DescribeSnapshotsRequest' },
)

export const StorageVirtualMachinesSchema = t.Array(StorageVirtualMachineSchema, { maxItems: 50 })

export const DescribeStorageVirtualMachinesResponseSchema = t.Object({
  StorageVirtualMachines: t.Optional(t.Intersect([StorageVirtualMachinesSchema, t.Unknown()])),
  NextToken: t.Optional(NextTokenSchema),
})

export const StorageVirtualMachineIdsSchema = t.Array(StorageVirtualMachineIdSchema, {
  maxItems: 50,
})

export const StorageVirtualMachineFilterNameSchema = t.Literal('file-system-id')

export const StorageVirtualMachineFilterValueSchema = t.String({
  pattern: '^[0-9a-zA-Z\\*\\.\\\\/\\?\\-\\_]*$',
  minLength: 1,
  maxLength: 128,
})

export const StorageVirtualMachineFilterValuesSchema = t.Array(
  StorageVirtualMachineFilterValueSchema,
  { maxItems: 20 },
)

export const StorageVirtualMachineFilterSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StorageVirtualMachineFilterNameSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([StorageVirtualMachineFilterValuesSchema, t.Unknown()])),
  },
  {
    description:
      'A filter used to restrict the results of describe calls for Amazon FSx for NetApp ONTAP storage virtual machines (SVMs). You can use multiple filters to return results that meet all applied filter requirements.',
  },
)

export const StorageVirtualMachineFiltersSchema = t.Array(StorageVirtualMachineFilterSchema, {
  maxItems: 1,
})

export const DescribeStorageVirtualMachinesRequestSchema = t.Object(
  {
    StorageVirtualMachineIds: t.Optional(
      t.Intersect([StorageVirtualMachineIdsSchema, t.Unknown()]),
    ),
    Filters: t.Optional(t.Intersect([StorageVirtualMachineFiltersSchema, t.Unknown()])),
    MaxResults: t.Optional(MaxResultsSchema),
    NextToken: t.Optional(NextTokenSchema),
  },
  { title: 'DescribeStorageVirtualMachinesRequest' },
)

export const VolumesSchema = t.Array(VolumeSchema, { maxItems: 50 })

export const DescribeVolumesResponseSchema = t.Object({
  Volumes: t.Optional(t.Intersect([VolumesSchema, t.Unknown()])),
  NextToken: t.Optional(NextTokenSchema),
})

export const VolumeIdsSchema = t.Array(VolumeIdSchema, { maxItems: 50 })

export const VolumeFilterNameSchema = t.UnionEnum(
  ['file-system-id', 'storage-virtual-machine-id'],
  { default: undefined },
)

export const VolumeFilterValueSchema = t.String({
  pattern: '^[0-9a-zA-Z\\*\\.\\\\/\\?\\-\\_]*$',
  minLength: 1,
  maxLength: 128,
})

export const VolumeFilterValuesSchema = t.Array(VolumeFilterValueSchema, { maxItems: 20 })

export const VolumeFilterSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([VolumeFilterNameSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([VolumeFilterValuesSchema, t.Unknown()])),
  },
  {
    description:
      'A filter used to restrict the results of describe calls for Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volumes. You can use multiple filters to return results that meet all applied filter requirements.',
  },
)

export const VolumeFiltersSchema = t.Array(VolumeFilterSchema, { maxItems: 2 })

export const DescribeVolumesRequestSchema = t.Object(
  {
    VolumeIds: t.Optional(t.Intersect([VolumeIdsSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([VolumeFiltersSchema, t.Unknown()])),
    MaxResults: t.Optional(MaxResultsSchema),
    NextToken: t.Optional(NextTokenSchema),
  },
  { title: 'DescribeVolumesRequest' },
)

export const DisassociateFileSystemAliasesResponseSchema = t.Object(
  { Aliases: t.Optional(t.Intersect([AliasesSchema, t.Unknown()])) },
  {
    description:
      'The system generated response showing the DNS aliases that Amazon FSx is attempting to disassociate from the file system. Use the API operation to monitor the status of the aliases Amazon FSx is removing from the file system.',
  },
)

export const DisassociateFileSystemAliasesRequestSchema = t.Object(
  {
    ClientRequestToken: t.Optional(ClientRequestTokenSchema),
    FileSystemId: t.Intersect([FileSystemIdSchema, t.Unknown()]),
    Aliases: t.Intersect([AlternateDNSNamesSchema, t.Unknown()]),
  },
  {
    title: 'DisassociateFileSystemAliasesRequest',
    description:
      'The request object of DNS aliases to disassociate from an Amazon FSx for Windows File Server file system.',
  },
)

export const ListTagsForResourceResponseSchema = t.Object(
  {
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: { Tags: [{ Key: 'Name', Value: 'MyFileSystem' }] },
    description: 'The response object for <code>ListTagsForResource</code> operation.',
  },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([ResourceARNSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    title: 'ListTagsForResourceRequest',
    description: 'The request object for <code>ListTagsForResource</code> operation.',
  },
)

export const ResourceNotFoundSchema = t.Unknown()

export const NotServiceResourceErrorSchema = t.Unknown()

export const ResourceDoesNotSupportTaggingSchema = t.Unknown()

export const ReleaseFileSystemNfsV3LocksResponseSchema = t.Object({
  FileSystem: t.Optional(FileSystemSchema),
})

export const ReleaseFileSystemNfsV3LocksRequestSchema = t.Object(
  { FileSystemId: FileSystemIdSchema, ClientRequestToken: t.Optional(ClientRequestTokenSchema) },
  { title: 'ReleaseFileSystemNfsV3LocksRequest' },
)

export const RestoreVolumeFromSnapshotResponseSchema = t.Object({
  VolumeId: t.Optional(t.Intersect([VolumeIdSchema, t.Unknown()])),
  Lifecycle: t.Optional(t.Intersect([VolumeLifecycleSchema, t.Unknown()])),
  AdministrativeActions: t.Optional(t.Intersect([AdministrativeActionsSchema, t.Unknown()])),
})

export const RestoreOpenZFSVolumeOptionSchema = t.UnionEnum(
  ['DELETE_INTERMEDIATE_SNAPSHOTS', 'DELETE_CLONED_VOLUMES'],
  { default: undefined },
)

export const RestoreOpenZFSVolumeOptionsSchema = t.Array(RestoreOpenZFSVolumeOptionSchema, {
  maxItems: 2,
})

export const RestoreVolumeFromSnapshotRequestSchema = t.Object(
  {
    ClientRequestToken: t.Optional(ClientRequestTokenSchema),
    VolumeId: t.Intersect([VolumeIdSchema, t.Unknown()]),
    SnapshotId: t.Intersect([SnapshotIdSchema, t.Unknown()]),
    Options: t.Optional(t.Intersect([RestoreOpenZFSVolumeOptionsSchema, t.Unknown()])),
  },
  { title: 'RestoreVolumeFromSnapshotRequest' },
)

export const TagResourceResponseSchema = t.Object(
  {},
  { description: 'The response object for the <code>TagResource</code> operation.' },
)

export const TagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([ResourceARNSchema, t.Unknown()]),
    Tags: t.Intersect([TagsSchema, t.Unknown()]),
  },
  {
    title: 'TagResourceRequest',
    description: 'The request object for the <code>TagResource</code> operation.',
  },
)

export const UntagResourceResponseSchema = t.Object(
  {},
  { description: 'The response object for <code>UntagResource</code> action.' },
)

export const TagKeysSchema = t.Array(TagKeySchema, {
  minItems: 1,
  maxItems: 50,
  description: 'A list of <code>TagKey</code> values, with a maximum of 50 elements.',
})

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([ResourceARNSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeysSchema, t.Unknown()]),
  },
  {
    title: 'UntagResourceRequest',
    description: 'The request object for <code>UntagResource</code> action.',
  },
)

export const UpdateDataRepositoryAssociationResponseSchema = t.Object({
  Association: t.Optional(t.Intersect([DataRepositoryAssociationSchema, t.Unknown()])),
})

export const UpdateDataRepositoryAssociationRequestSchema = t.Object(
  {
    AssociationId: t.Intersect([DataRepositoryAssociationIdSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(ClientRequestTokenSchema),
    ImportedFileChunkSize: t.Optional(t.Intersect([MegabytesSchema, t.Unknown()])),
    S3: t.Optional(t.Intersect([S3DataRepositoryConfigurationSchema, t.Unknown()])),
  },
  { title: 'UpdateDataRepositoryAssociationRequest' },
)

export const UpdateFileCacheResponseSchema = t.Object({
  FileCache: t.Optional(t.Intersect([FileCacheSchema, t.Unknown()])),
})

export const UpdateFileCacheLustreConfigurationSchema = t.Object(
  { WeeklyMaintenanceStartTime: t.Optional(WeeklyTimeSchema) },
  { description: 'The configuration update for an Amazon File Cache resource.' },
)

export const UpdateFileCacheRequestSchema = t.Object(
  {
    FileCacheId: t.Intersect([FileCacheIdSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(ClientRequestTokenSchema),
    LustreConfiguration: t.Optional(
      t.Intersect([UpdateFileCacheLustreConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateFileCacheRequest' },
)

export const UpdateFileSystemResponseSchema = t.Object(
  { FileSystem: t.Optional(t.Intersect([FileSystemSchema, t.Unknown()])) },
  {
    example: {
      FileSystem: {
        CreationTime: '1481841524.0',
        DNSName: 'fs-0498eed5fe91001ec.fsx.com',
        FileSystemId: 'fs-0498eed5fe91001ec',
        KmsKeyId: 'arn:aws:kms:us-east-1:012345678912:key/0ff3ea8d-130e-4133-877f-93908b6fdbd6',
        Lifecycle: 'AVAILABLE',
        OwnerId: 12345678912,
        ResourceARN: 'arn:aws:fsx:us-east-1:012345678912:file-system/fs-0498eed5fe91001ec',
        StorageCapacity: 300,
        SubnetIds: ['subnet-1234abcd'],
        Tags: [{ Key: 'Name', Value: 'MyFileSystem' }],
        VpcId: 'vpc-ab1234cd',
        WindowsConfiguration: {
          AutomaticBackupRetentionDays: 10,
          DailyAutomaticBackupStartTime: '06:00',
          ThroughputCapacity: 8,
          WeeklyMaintenanceStartTime: '3:06:00',
        },
      },
    },
    description: 'The response object for the <code>UpdateFileSystem</code> operation.',
  },
)

export const SelfManagedActiveDirectoryConfigurationUpdatesSchema = t.Object(
  {
    UserName: t.Optional(t.Intersect([DirectoryUserNameSchema, t.Unknown()])),
    Password: t.Optional(t.Intersect([DirectoryPasswordSchema, t.Unknown()])),
    DnsIps: t.Optional(t.Intersect([DnsIpsSchema, t.Unknown()])),
  },
  {
    description:
      'The configuration that Amazon FSx uses to join the Windows File Server instance to a self-managed Microsoft Active Directory (AD) directory.',
  },
)

export const UpdateFileSystemWindowsConfigurationSchema = t.Object(
  {
    WeeklyMaintenanceStartTime: t.Optional(t.Intersect([WeeklyTimeSchema, t.Unknown()])),
    DailyAutomaticBackupStartTime: t.Optional(t.Intersect([DailyTimeSchema, t.Unknown()])),
    AutomaticBackupRetentionDays: t.Optional(
      t.Intersect([AutomaticBackupRetentionDaysSchema, t.Unknown()]),
    ),
    ThroughputCapacity: t.Optional(t.Intersect([MegabytesPerSecondSchema, t.Unknown()])),
    SelfManagedActiveDirectoryConfiguration: t.Optional(
      t.Intersect([SelfManagedActiveDirectoryConfigurationUpdatesSchema, t.Unknown()]),
    ),
    AuditLogConfiguration: t.Optional(
      t.Intersect([WindowsAuditLogCreateConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Updates the configuration for an existing Amazon FSx for Windows File Server file system. Amazon FSx only overwrites existing properties with non-null values provided in the request.',
  },
)

export const UpdateFileSystemLustreConfigurationSchema = t.Object(
  {
    WeeklyMaintenanceStartTime: t.Optional(t.Intersect([WeeklyTimeSchema, t.Unknown()])),
    DailyAutomaticBackupStartTime: t.Optional(DailyTimeSchema),
    AutomaticBackupRetentionDays: t.Optional(AutomaticBackupRetentionDaysSchema),
    AutoImportPolicy: t.Optional(t.Intersect([AutoImportPolicyTypeSchema, t.Unknown()])),
    DataCompressionType: t.Optional(t.Intersect([DataCompressionTypeSchema, t.Unknown()])),
    LogConfiguration: t.Optional(t.Intersect([LustreLogCreateConfigurationSchema, t.Unknown()])),
    RootSquashConfiguration: t.Optional(
      t.Intersect([LustreRootSquashConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The configuration object for Amazon FSx for Lustre file systems used in the <code>UpdateFileSystem</code> operation.',
  },
)

export const UpdateFileSystemOntapConfigurationSchema = t.Object(
  {
    AutomaticBackupRetentionDays: t.Optional(AutomaticBackupRetentionDaysSchema),
    DailyAutomaticBackupStartTime: t.Optional(DailyTimeSchema),
    FsxAdminPassword: t.Optional(t.Intersect([AdminPasswordSchema, t.Unknown()])),
    WeeklyMaintenanceStartTime: t.Optional(WeeklyTimeSchema),
    DiskIopsConfiguration: t.Optional(t.Intersect([DiskIopsConfigurationSchema, t.Unknown()])),
    ThroughputCapacity: t.Optional(t.Intersect([MegabytesPerSecondSchema, t.Unknown()])),
    AddRouteTableIds: t.Optional(t.Intersect([RouteTableIdsSchema, t.Unknown()])),
    RemoveRouteTableIds: t.Optional(t.Intersect([RouteTableIdsSchema, t.Unknown()])),
  },
  { description: 'The configuration updates for an Amazon FSx for NetApp ONTAP file system.' },
)

export const UpdateFileSystemOpenZFSConfigurationSchema = t.Object(
  {
    AutomaticBackupRetentionDays: t.Optional(AutomaticBackupRetentionDaysSchema),
    CopyTagsToBackups: t.Optional(t.Intersect([FlagSchema, t.Unknown()])),
    CopyTagsToVolumes: t.Optional(t.Intersect([FlagSchema, t.Unknown()])),
    DailyAutomaticBackupStartTime: t.Optional(DailyTimeSchema),
    ThroughputCapacity: t.Optional(t.Intersect([MegabytesPerSecondSchema, t.Unknown()])),
    WeeklyMaintenanceStartTime: t.Optional(WeeklyTimeSchema),
    DiskIopsConfiguration: t.Optional(DiskIopsConfigurationSchema),
  },
  { description: 'The configuration updates for an Amazon FSx for OpenZFS file system.' },
)

export const UpdateFileSystemRequestSchema = t.Object(
  {
    FileSystemId: t.Intersect([FileSystemIdSchema, t.Unknown()]),
    ClientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
    StorageCapacity: t.Optional(t.Intersect([StorageCapacitySchema, t.Unknown()])),
    WindowsConfiguration: t.Optional(
      t.Intersect([UpdateFileSystemWindowsConfigurationSchema, t.Unknown()]),
    ),
    LustreConfiguration: t.Optional(UpdateFileSystemLustreConfigurationSchema),
    OntapConfiguration: t.Optional(UpdateFileSystemOntapConfigurationSchema),
    OpenZFSConfiguration: t.Optional(
      t.Intersect([UpdateFileSystemOpenZFSConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    title: 'UpdateFileSystemRequest',
    description: 'The request object for the <code>UpdateFileSystem</code> operation.',
  },
)

export const UpdateSnapshotResponseSchema = t.Object({
  Snapshot: t.Optional(t.Intersect([SnapshotSchema, t.Unknown()])),
})

export const UpdateSnapshotRequestSchema = t.Object(
  {
    ClientRequestToken: t.Optional(ClientRequestTokenSchema),
    Name: t.Intersect([SnapshotNameSchema, t.Unknown()]),
    SnapshotId: t.Intersect([SnapshotIdSchema, t.Unknown()]),
  },
  { title: 'UpdateSnapshotRequest' },
)

export const UpdateStorageVirtualMachineResponseSchema = t.Object({
  StorageVirtualMachine: t.Optional(StorageVirtualMachineSchema),
})

export const UpdateSvmActiveDirectoryConfigurationSchema = t.Object(
  {
    SelfManagedActiveDirectoryConfiguration: t.Optional(
      SelfManagedActiveDirectoryConfigurationUpdatesSchema,
    ),
  },
  {
    description:
      'Updates the Microsoft Active Directory (AD) configuration of an SVM joined to an AD. Please note, account credentials are not returned in the response payload.',
  },
)

export const UpdateStorageVirtualMachineRequestSchema = t.Object(
  {
    ActiveDirectoryConfiguration: t.Optional(
      t.Intersect([UpdateSvmActiveDirectoryConfigurationSchema, t.Unknown()]),
    ),
    ClientRequestToken: t.Optional(ClientRequestTokenSchema),
    StorageVirtualMachineId: t.Intersect([StorageVirtualMachineIdSchema, t.Unknown()]),
    SvmAdminPassword: t.Optional(t.Intersect([AdminPasswordSchema, t.Unknown()])),
  },
  { title: 'UpdateStorageVirtualMachineRequest' },
)

export const UpdateVolumeResponseSchema = t.Object({
  Volume: t.Optional(t.Intersect([VolumeSchema, t.Unknown()])),
})

export const UpdateOntapVolumeConfigurationSchema = t.Object(
  {
    JunctionPath: t.Optional(t.Intersect([JunctionPathSchema, t.Unknown()])),
    SecurityStyle: t.Optional(t.Intersect([SecurityStyleSchema, t.Unknown()])),
    SizeInMegabytes: t.Optional(t.Intersect([VolumeCapacitySchema, t.Unknown()])),
    StorageEfficiencyEnabled: t.Optional(t.Intersect([FlagSchema, t.Unknown()])),
    TieringPolicy: t.Optional(t.Intersect([TieringPolicySchema, t.Unknown()])),
    SnapshotPolicy: t.Optional(t.Intersect([SnapshotPolicySchema, t.Unknown()])),
    CopyTagsToBackups: t.Optional(t.Intersect([FlagSchema, t.Unknown()])),
  },
  {
    description:
      'Used to specify changes to the ONTAP configuration for the volume you are updating.',
  },
)

export const UpdateOpenZFSVolumeConfigurationSchema = t.Object(
  {
    StorageCapacityReservationGiB: t.Optional(
      t.Intersect([IntegerNoMaxFromNegativeOneSchema, t.Unknown()]),
    ),
    StorageCapacityQuotaGiB: t.Optional(
      t.Intersect([IntegerNoMaxFromNegativeOneSchema, t.Unknown()]),
    ),
    RecordSizeKiB: t.Optional(t.Intersect([IntegerRecordSizeKiBSchema, t.Unknown()])),
    DataCompressionType: t.Optional(t.Intersect([OpenZFSDataCompressionTypeSchema, t.Unknown()])),
    NfsExports: t.Optional(t.Intersect([OpenZFSNfsExportsSchema, t.Unknown()])),
    UserAndGroupQuotas: t.Optional(t.Intersect([OpenZFSUserAndGroupQuotasSchema, t.Unknown()])),
    ReadOnly: t.Optional(t.Intersect([ReadOnlySchema, t.Unknown()])),
  },
  {
    description:
      'Used to specify changes to the OpenZFS configuration for the volume that you are updating.',
  },
)

export const UpdateVolumeRequestSchema = t.Object(
  {
    ClientRequestToken: t.Optional(ClientRequestTokenSchema),
    VolumeId: t.Intersect([VolumeIdSchema, t.Unknown()]),
    OntapConfiguration: t.Optional(
      t.Intersect([UpdateOntapVolumeConfigurationSchema, t.Unknown()]),
    ),
    Name: t.Optional(t.Intersect([VolumeNameSchema, t.Unknown()])),
    OpenZFSConfiguration: t.Optional(
      t.Intersect([UpdateOpenZFSVolumeConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateVolumeRequest' },
)
