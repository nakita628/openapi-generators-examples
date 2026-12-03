import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AlternateDNSNameSchema = type('string')
  .and(/^[^\u0000\u0085\u2028\u2029\r\n]{4,253}$/)
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))

export type AlternateDNSName = typeof AlternateDNSNameSchema.infer

export const AliasLifecycleSchema = type(
  "'AVAILABLE' | 'CREATING' | 'DELETING' | 'CREATE_FAILED' | 'DELETE_FAILED'",
)

export type AliasLifecycle = typeof AliasLifecycleSchema.infer

export const AliasSchema = type({
  'Name?': type(AlternateDNSNameSchema).and(
    type('unknown').describe(
      '<p>The name of the DNS alias. The alias name has to meet the following requirements:</p> <ul> <li> <p>Formatted as a fully-qualified domain name (FQDN), <code>hostname.domain</code>, for example, <code>accounting.example.com</code>.</p> </li> <li> <p>Can contain alphanumeric characters, the underscore (_), and the hyphen (-).</p> </li> <li> <p>Cannot start or end with a hyphen.</p> </li> <li> <p>Can start with a numeric.</p> </li> </ul> <p>For DNS names, Amazon FSx stores alphabetic characters as lowercase letters (a-z), regardless of how you specify them: as uppercase letters, lowercase letters, or the corresponding letters in escape codes.</p>',
    ),
  ),
  'Lifecycle?': type(AliasLifecycleSchema).and(
    type('unknown').describe(
      '<p>Describes the state of the DNS alias.</p> <ul> <li> <p>AVAILABLE - The DNS alias is associated with an Amazon FSx file system.</p> </li> <li> <p>CREATING - Amazon FSx is creating the DNS alias and associating it with the file system.</p> </li> <li> <p>CREATE_FAILED - Amazon FSx was unable to associate the DNS alias with the file system.</p> </li> <li> <p>DELETING - Amazon FSx is disassociating the DNS alias from the file system and deleting it.</p> </li> <li> <p>DELETE_FAILED - Amazon FSx was unable to disassociate the DNS alias from the file system.</p> </li> </ul>',
    ),
  ),
}).describe(
  'A DNS alias that is associated with the file system. You can use a DNS alias to access a file system using user-defined DNS names, in addition to the default DNS name that Amazon FSx assigns to the file system. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-dns-aliases.html">DNS aliases</a> in the <i>FSx for Windows File Server User Guide</i>.',
)

export type Alias = typeof AliasSchema.infer

export const AliasesSchema = type(type(AliasSchema).array())
  .and(type('unknown[] <= 50'))
  .describe(
    'An array of one or more DNS aliases that are currently associated with the Amazon FSx file system. Aliases allow you to use existing DNS names to access the data in your Amazon FSx file system. You can associate up to 50 aliases with a file system at any time. You can associate additional DNS aliases after you create the file system using the AssociateFileSystemAliases operation. You can remove DNS aliases from the file system after it is created using the DisassociateFileSystemAliases operation. You only need to specify the alias name in the request payload. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-dns-aliases.html">DNS aliases</a>.',
  )

export type Aliases = typeof AliasesSchema.infer

export const AssociateFileSystemAliasesResponseSchema = type({
  'Aliases?': type(AliasesSchema).and(
    type('unknown').describe(
      'An array of the DNS aliases that Amazon FSx is associating with the file system.',
    ),
  ),
}).describe(
  'The system generated response showing the DNS aliases that Amazon FSx is attempting to associate with the file system. Use the API operation to monitor the status of the aliases Amazon FSx is associating with the file system. It can take up to 2.5 minutes for the alias status to change from <code>CREATING</code> to <code>AVAILABLE</code>. ',
)

export type AssociateFileSystemAliasesResponse =
  typeof AssociateFileSystemAliasesResponseSchema.infer

export const ClientRequestTokenSchema = type('string')
  .and(/[A-za-z0-9_.-]{0,63}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
  .describe(
    '(Optional) An idempotency token for resource creation, in a string of up to 63 ASCII characters. This token is automatically filled on your behalf when you use the Command Line Interface (CLI) or an Amazon Web Services SDK.',
  )

export type ClientRequestToken = typeof ClientRequestTokenSchema.infer

export const FileSystemIdSchema = type('string')
  .and(/^(fs-[0-9a-f]{8,})$/)
  .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
  .narrow((data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'))
  .describe('The globally unique ID of the file system, assigned by Amazon FSx.')

export type FileSystemId = typeof FileSystemIdSchema.infer

export const AlternateDNSNamesSchema = type(type(AlternateDNSNameSchema).array()).and(
  type('unknown[] <= 50'),
)

export type AlternateDNSNames = typeof AlternateDNSNamesSchema.infer

export const AssociateFileSystemAliasesRequestSchema = type({
  'ClientRequestToken?': ClientRequestTokenSchema,
  FileSystemId: type(FileSystemIdSchema).and(
    type('unknown').describe(
      'Specifies the file system with which you want to associate one or more DNS aliases.',
    ),
  ),
  Aliases: type(AlternateDNSNamesSchema).and(
    type('unknown').describe(
      '<p>An array of one or more DNS alias names to associate with the file system. The alias name has to comply with the following formatting requirements:</p> <ul> <li> <p>Formatted as a fully-qualified domain name (FQDN), <i> <code>hostname.domain</code> </i>, for example, <code>accounting.corp.example.com</code>.</p> </li> <li> <p>Can contain alphanumeric characters and the hyphen (-).</p> </li> <li> <p>Cannot start or end with a hyphen.</p> </li> <li> <p>Can start with a numeric.</p> </li> </ul> <p>For DNS alias names, Amazon FSx stores alphabetic characters as lowercase letters (a-z), regardless of how you specify them: as uppercase letters, lowercase letters, or the corresponding letters in escape codes.</p>',
    ),
  ),
}).describe(
  'The request object specifying one or more DNS alias names to associate with an Amazon FSx for Windows File Server file system.',
)

export type AssociateFileSystemAliasesRequest = typeof AssociateFileSystemAliasesRequestSchema.infer

export const BadRequestSchema = type('unknown')

export type BadRequest = typeof BadRequestSchema.infer

export const FileSystemNotFoundSchema = type('unknown')

export type FileSystemNotFound = typeof FileSystemNotFoundSchema.infer

export const InternalServerErrorSchema = type('unknown')

export type InternalServerError = typeof InternalServerErrorSchema.infer

export const DataRepositoryTaskLifecycleSchema = type(
  "'PENDING' | 'EXECUTING' | 'FAILED' | 'SUCCEEDED' | 'CANCELED' | 'CANCELING'",
)

export type DataRepositoryTaskLifecycle = typeof DataRepositoryTaskLifecycleSchema.infer

export const TaskIdSchema = type('string')
  .and(/^(task-[0-9a-f]{17,})$/)
  .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TaskId = typeof TaskIdSchema.infer

export const CancelDataRepositoryTaskResponseSchema = type({
  'Lifecycle?': type(DataRepositoryTaskLifecycleSchema).and(
    type('unknown').describe(
      '<p>The lifecycle status of the data repository task, as follows:</p> <ul> <li> <p> <code>PENDING</code> - Amazon FSx has not started the task.</p> </li> <li> <p> <code>EXECUTING</code> - Amazon FSx is processing the task.</p> </li> <li> <p> <code>FAILED</code> - Amazon FSx was not able to complete the task. For example, there may be files the task failed to process. The <a>DataRepositoryTaskFailureDetails</a> property provides more information about task failures.</p> </li> <li> <p> <code>SUCCEEDED</code> - FSx completed the task successfully.</p> </li> <li> <p> <code>CANCELED</code> - Amazon FSx canceled the task and it did not complete.</p> </li> <li> <p> <code>CANCELING</code> - FSx is in process of canceling the task.</p> </li> </ul>',
    ),
  ),
  'TaskId?': type(TaskIdSchema).and(type('unknown').describe('The ID of the task being canceled.')),
})

export type CancelDataRepositoryTaskResponse = typeof CancelDataRepositoryTaskResponseSchema.infer

export const CancelDataRepositoryTaskRequestSchema = type({
  TaskId: type(TaskIdSchema).and(
    type('unknown').describe('Specifies the data repository task to cancel.'),
  ),
}).describe('Cancels a data repository task.')

export type CancelDataRepositoryTaskRequest = typeof CancelDataRepositoryTaskRequestSchema.infer

export const UnsupportedOperationSchema = type('unknown')

export type UnsupportedOperation = typeof UnsupportedOperationSchema.infer

export const DataRepositoryTaskNotFoundSchema = type('unknown')

export type DataRepositoryTaskNotFound = typeof DataRepositoryTaskNotFoundSchema.infer

export const DataRepositoryTaskEndedSchema = type('unknown')

export type DataRepositoryTaskEnded = typeof DataRepositoryTaskEndedSchema.infer

export const BackupIdSchema = type('string')
  .and(/^(backup-[0-9a-f]{8,})$/)
  .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe('The ID of the source backup. Specifies the backup that you are copying.')

export type BackupId = typeof BackupIdSchema.infer

export const BackupLifecycleSchema = type(
  "'AVAILABLE' | 'CREATING' | 'TRANSFERRING' | 'DELETED' | 'FAILED' | 'PENDING' | 'COPYING'",
).describe(
  "<p>The lifecycle status of the backup.</p> <ul> <li> <p> <code>AVAILABLE</code> - The backup is fully available.</p> </li> <li> <p> <code>PENDING</code> - For user-initiated backups on Lustre file systems only; Amazon FSx hasn't started creating the backup.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the new user-initiated backup.</p> </li> <li> <p> <code>TRANSFERRING</code> - For user-initiated backups on Lustre file systems only; Amazon FSx is backing up the file system.</p> </li> <li> <p> <code>COPYING</code> - Amazon FSx is copying the backup.</p> </li> <li> <p> <code>DELETED</code> - Amazon FSx deleted the backup and it's no longer available.</p> </li> <li> <p> <code>FAILED</code> - Amazon FSx couldn't finish the backup.</p> </li> </ul>",
)

export type BackupLifecycle = typeof BackupLifecycleSchema.infer

export const ErrorMessageSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe('A detailed error message.')

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const BackupFailureDetailsSchema = type({
  'Message?': type(ErrorMessageSchema).and(
    type('unknown').describe('A message describing the backup-creation failure.'),
  ),
}).describe('If backup creation fails, this structure contains the details of that failure.')

export type BackupFailureDetails = typeof BackupFailureDetailsSchema.infer

export const BackupTypeSchema = type("'AUTOMATIC' | 'USER_INITIATED' | 'AWS_BACKUP'").describe(
  'The type of the backup.',
)

export type BackupType = typeof BackupTypeSchema.infer

export const ProgressPercentSchema = type('number.integer >= 0 & number.integer <= 100').describe(
  'The current percent of progress of an asynchronous task.',
)

export type ProgressPercent = typeof ProgressPercentSchema.infer

export const CreationTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'The time that the resource was created, in seconds (since 1970-01-01T00:00:00Z), also known as Unix time.',
)

export type CreationTime = typeof CreationTimeSchema.infer

export const KmsKeyIdSchema = type('string')
  .and(/^.{1,2048}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .describe(
    '<p>Specifies the ID of the Key Management Service (KMS) key to use for encrypting data on Amazon FSx file systems, as follows:</p> <ul> <li> <p>Amazon FSx for Lustre <code>PERSISTENT_1</code> and <code>PERSISTENT_2</code> deployment types only.</p> <p> <code>SCRATCH_1</code> and <code>SCRATCH_2</code> types are encrypted using the Amazon FSx service KMS key for your account.</p> </li> <li> <p>Amazon FSx for NetApp ONTAP</p> </li> <li> <p>Amazon FSx for OpenZFS</p> </li> <li> <p>Amazon FSx for Windows File Server</p> </li> </ul> <p>If a <code>KmsKeyId</code> isn\'t specified, the Amazon FSx-managed KMS key for your account is used. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_Encrypt.html">Encrypt</a> in the <i>Key Management Service API Reference</i>.</p>',
  )

export type KmsKeyId = typeof KmsKeyIdSchema.infer

export const ResourceARNSchema = type('string')
  .and(
    /^arn:(?=[^:]+:fsx:[^:]+:\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\d{1,3}(\.\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\.)(?![^:]*\.-)[a-z0-9].*(?<!-)):){4}(?!\/).{0,1024}$/,
  )
  .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .describe(
    'The Amazon Resource Name (ARN) for a given resource. ARNs uniquely identify Amazon Web Services resources. We require an ARN when you need to specify a resource unambiguously across all of Amazon Web Services. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
  )

export type ResourceARN = typeof ResourceARNSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe(
    'A string of 1 to 128 characters that specifies the key for a tag. Tag keys must be unique for the resource to which they are attached.',
  )

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe(
    "A string of 0 to 256 characters that specifies the value for a tag. Tag values can be null and don't have to be unique in a tag set.",
  )

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe(
      'A value that specifies the <code>TagKey</code>, the name of the tag. Tag keys must be unique for the resource to which they are attached.',
    ),
  ),
  Value: type(TagValueSchema).and(
    type('unknown').describe(
      "A value that specifies the <code>TagValue</code>, the value assigned to the corresponding tag key. Tag values can be null and don't have to be unique in a tag set. For example, you can have a key-value pair in a tag set of <code>finances : April</code> and also of <code>payroll : April</code>.",
    ),
  ),
}).describe('Specifies a key-value pair for a resource tag.')

export type Tag = typeof TagSchema.infer

export const TagsSchema = type(type(TagSchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .describe('A list of <code>Tag</code> values, with a maximum of 50 elements.')

export type Tags = typeof TagsSchema.infer

export const AWSAccountIdSchema = type('string')
  .and(/^\d{12}$/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
  .describe(
    'An Amazon Web Services account ID. This ID is a 12-digit number that you use to construct Amazon Resource Names (ARNs) for resources.',
  )

export type AWSAccountId = typeof AWSAccountIdSchema.infer

export const FileSystemTypeSchema = type("'WINDOWS' | 'LUSTRE' | 'ONTAP' | 'OPENZFS'").describe(
  'The type of file system.',
)

export type FileSystemType = typeof FileSystemTypeSchema.infer

export const FileSystemLifecycleSchema = type(
  "'AVAILABLE' | 'CREATING' | 'FAILED' | 'DELETING' | 'MISCONFIGURED' | 'UPDATING' | 'MISCONFIGURED_UNAVAILABLE'",
).describe('The lifecycle status of the file system.')

export type FileSystemLifecycle = typeof FileSystemLifecycleSchema.infer

export const FileSystemFailureDetailsSchema = type({
  'Message?': type(ErrorMessageSchema).and(
    type('unknown').describe('A message describing any failures that occurred.'),
  ),
}).describe('A structure providing details of any failures that occurred.')

export type FileSystemFailureDetails = typeof FileSystemFailureDetailsSchema.infer

export const StorageCapacitySchema = type(
  'number.integer >= 0 & number.integer <= 2147483647',
).describe('The storage capacity for your Amazon FSx file system, in gibibytes.')

export type StorageCapacity = typeof StorageCapacitySchema.infer

export const StorageTypeSchema = type("'SSD' | 'HDD'").describe(
  'The storage type for your Amazon FSx file system.',
)

export type StorageType = typeof StorageTypeSchema.infer

export const VpcIdSchema = type('string')
  .and(/^(vpc-[0-9a-f]{8,})$/)
  .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
  .narrow((data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'))
  .describe(
    'The ID of your virtual private cloud (VPC). For more information, see <a href="https://docs.aws.amazon.com/AmazonVPC/latest/UserGuide/VPC_Subnets.html">VPC and subnets</a> in the <i>Amazon VPC User Guide</i>.',
  )

export type VpcId = typeof VpcIdSchema.infer

export const SubnetIdSchema = type('string')
  .and(/^(subnet-[0-9a-f]{8,})$/)
  .narrow((data, ctx) => [...data].length >= 15 || ctx.mustBe('at least 15 characters'))
  .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))
  .describe(
    'The ID for a subnet. A <i>subnet</i> is a range of IP addresses in your virtual private cloud (VPC). For more information, see <a href="https://docs.aws.amazon.com/AmazonVPC/latest/UserGuide/VPC_Subnets.html">VPC and subnets</a> in the <i>Amazon VPC User Guide.</i> ',
  )

export type SubnetId = typeof SubnetIdSchema.infer

export const SubnetIdsSchema = type(type(SubnetIdSchema).array())
  .and(type('unknown[] <= 50'))
  .describe(
    'A list of subnet IDs that the cache will be accessible from. You can specify only one subnet ID in a call to the <code>CreateFileCache</code> operation.',
  )

export type SubnetIds = typeof SubnetIdsSchema.infer

export const NetworkInterfaceIdSchema = type('string')
  .and(/^(eni-[0-9a-f]{8,})$/)
  .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
  .narrow((data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'))
  .describe(
    'An elastic network interface ID. An elastic network interface is a logical networking component in a virtual private cloud (VPC) that represents a virtual network card. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html">Elastic Network Interfaces</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
  )

export type NetworkInterfaceId = typeof NetworkInterfaceIdSchema.infer

export const NetworkInterfaceIdsSchema = type(type(NetworkInterfaceIdSchema).array())
  .and(type('unknown[] <= 50'))
  .describe('A list of network interface IDs.')

export type NetworkInterfaceIds = typeof NetworkInterfaceIdsSchema.infer

export const DNSNameSchema = type('string')
  .and(/^((fs|fc)i?-[0-9a-f]{8,}\..{4,253})$/)
  .narrow((data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'))
  .narrow((data, ctx) => [...data].length <= 275 || ctx.mustBe('at most 275 characters'))
  .describe(
    'The Domain Name Service (DNS) name for the file system. You can mount your file system using its DNS name.',
  )

export type DNSName = typeof DNSNameSchema.infer

export const DirectoryIdSchema = type('string')
  .and(/^d-[0-9a-f]{10}$/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))

export type DirectoryId = typeof DirectoryIdSchema.infer

export const ActiveDirectoryFullyQualifiedNameSchema = type('string')
  .and(/^[^\u0000\u0085\u2028\u2029\r\n]{1,255}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ActiveDirectoryFullyQualifiedName = typeof ActiveDirectoryFullyQualifiedNameSchema.infer

export const OrganizationalUnitDistinguishedNameSchema = type('string')
  .and(/^[^\u0000\u0085\u2028\u2029\r\n]{1,2000}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))

export type OrganizationalUnitDistinguishedName =
  typeof OrganizationalUnitDistinguishedNameSchema.infer

export const FileSystemAdministratorsGroupNameSchema = type('string')
  .and(/^[^\u0000\u0085\u2028\u2029\r\n]{1,256}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type FileSystemAdministratorsGroupName = typeof FileSystemAdministratorsGroupNameSchema.infer

export const DirectoryUserNameSchema = type('string')
  .and(/^[^\u0000\u0085\u2028\u2029\r\n]{1,256}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DirectoryUserName = typeof DirectoryUserNameSchema.infer

export const IpAddressSchema = type('string')
  .and(
    /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$/,
  )
  .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
  .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))

export type IpAddress = typeof IpAddressSchema.infer

export const DnsIpsSchema = type(type(IpAddressSchema).array()).and(type('1 <= unknown[] <= 3'))

export type DnsIps = typeof DnsIpsSchema.infer

export const SelfManagedActiveDirectoryAttributesSchema = type({
  'DomainName?': type(ActiveDirectoryFullyQualifiedNameSchema).and(
    type('unknown').describe('The fully qualified domain name of the self-managed AD directory.'),
  ),
  'OrganizationalUnitDistinguishedName?': type(OrganizationalUnitDistinguishedNameSchema).and(
    type('unknown').describe(
      'The fully qualified distinguished name of the organizational unit within the self-managed AD directory to which the Windows File Server or ONTAP storage virtual machine (SVM) instance is joined.',
    ),
  ),
  'FileSystemAdministratorsGroup?': type(FileSystemAdministratorsGroupNameSchema).and(
    type('unknown').describe(
      'The name of the domain group whose members have administrative privileges for the FSx file system.',
    ),
  ),
  'UserName?': type(DirectoryUserNameSchema).and(
    type('unknown').describe(
      'The user name for the service account on your self-managed AD domain that FSx uses to join to your AD domain.',
    ),
  ),
  'DnsIps?': type(DnsIpsSchema).and(
    type('unknown').describe(
      'A list of up to three IP addresses of DNS servers or domain controllers in the self-managed AD directory.',
    ),
  ),
}).describe(
  'The configuration of the self-managed Microsoft Active Directory (AD) directory to which the Windows File Server or ONTAP storage virtual machine (SVM) instance is joined.',
)

export type SelfManagedActiveDirectoryAttributes =
  typeof SelfManagedActiveDirectoryAttributesSchema.infer

export const WindowsDeploymentTypeSchema = type("'MULTI_AZ_1' | 'SINGLE_AZ_1' | 'SINGLE_AZ_2'")

export type WindowsDeploymentType = typeof WindowsDeploymentTypeSchema.infer

export const MegabytesPerSecondSchema = type(
  'number.integer >= 8 & number.integer <= 100000',
).describe('The sustained throughput of an Amazon FSx file system in Megabytes per second (MBps).')

export type MegabytesPerSecond = typeof MegabytesPerSecondSchema.infer

export const FileSystemMaintenanceOperationSchema = type("'PATCHING' | 'BACKING_UP'").describe(
  'An enumeration specifying the currently ongoing maintenance operation.',
)

export type FileSystemMaintenanceOperation = typeof FileSystemMaintenanceOperationSchema.infer

export const FileSystemMaintenanceOperationsSchema = type(
  type(FileSystemMaintenanceOperationSchema).array(),
)
  .and(type('unknown[] <= 20'))
  .describe('A list of maintenance operations.')

export type FileSystemMaintenanceOperations = typeof FileSystemMaintenanceOperationsSchema.infer

export const WeeklyTimeSchema = type('string')
  .and(/^[1-7]:([01]\d|2[0-3]):?([0-5]\d)$/)
  .narrow((data, ctx) => [...data].length === 7 || ctx.mustBe('exactly 7 characters'))
  .describe(
    '<p>A recurring weekly time, in the format <code>D:HH:MM</code>. </p> <p> <code>D</code> is the day of the week, for which 1 represents Monday and 7 represents Sunday. For further details, see <a href="https://en.wikipedia.org/wiki/ISO_week_date">the ISO-8601 spec as described on Wikipedia</a>.</p> <p> <code>HH</code> is the zero-padded hour of the day (0-23), and <code>MM</code> is the zero-padded minute of the hour. </p> <p>For example, <code>1:05:00</code> specifies maintenance at 5 AM Monday.</p>',
  )

export type WeeklyTime = typeof WeeklyTimeSchema.infer

export const DailyTimeSchema = type('string')
  .and(/^([01]\d|2[0-3]):?([0-5]\d)$/)
  .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters'))
  .describe(
    'A recurring daily time, in the format <code>HH:MM</code>. <code>HH</code> is the zero-padded hour of the day (0-23), and <code>MM</code> is the zero-padded minute of the hour. For example, <code>05:00</code> specifies 5 AM daily. ',
  )

export type DailyTime = typeof DailyTimeSchema.infer

export const AutomaticBackupRetentionDaysSchema = type(
  'number.integer >= 0 & number.integer <= 90',
).describe(
  'The number of days to retain automatic backups. Setting this property to <code>0</code> disables automatic backups. You can retain automatic backups for a maximum of 90 days. The default is <code>0</code>.',
)

export type AutomaticBackupRetentionDays = typeof AutomaticBackupRetentionDaysSchema.infer

export const FlagSchema = type('boolean')

export type Flag = typeof FlagSchema.infer

export const WindowsAccessAuditLogLevelSchema = type(
  "'DISABLED' | 'SUCCESS_ONLY' | 'FAILURE_ONLY' | 'SUCCESS_AND_FAILURE'",
)

export type WindowsAccessAuditLogLevel = typeof WindowsAccessAuditLogLevelSchema.infer

export const GeneralARNSchema = type('string')
  .and(/^arn:[^:]{1,63}:[^:]{0,63}:[^:]{0,63}:(?:|\d{12}):[^\/].{0,1023}$/)
  .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type GeneralARN = typeof GeneralARNSchema.infer

export const WindowsAuditLogConfigurationSchema = type({
  FileAccessAuditLogLevel: type(WindowsAccessAuditLogLevelSchema).and(
    type('unknown').describe(
      '<p>Sets which attempt type is logged by Amazon FSx for file and folder accesses.</p> <ul> <li> <p> <code>SUCCESS_ONLY</code> - only successful attempts to access files or folders are logged.</p> </li> <li> <p> <code>FAILURE_ONLY</code> - only failed attempts to access files or folders are logged.</p> </li> <li> <p> <code>SUCCESS_AND_FAILURE</code> - both successful attempts and failed attempts to access files or folders are logged.</p> </li> <li> <p> <code>DISABLED</code> - access auditing of files and folders is turned off.</p> </li> </ul>',
    ),
  ),
  FileShareAccessAuditLogLevel: type(WindowsAccessAuditLogLevelSchema).and(
    type('unknown').describe(
      '<p>Sets which attempt type is logged by Amazon FSx for file share accesses.</p> <ul> <li> <p> <code>SUCCESS_ONLY</code> - only successful attempts to access file shares are logged.</p> </li> <li> <p> <code>FAILURE_ONLY</code> - only failed attempts to access file shares are logged.</p> </li> <li> <p> <code>SUCCESS_AND_FAILURE</code> - both successful attempts and failed attempts to access file shares are logged.</p> </li> <li> <p> <code>DISABLED</code> - access auditing of file shares is turned off.</p> </li> </ul>',
    ),
  ),
  'AuditLogDestination?': type(GeneralARNSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) for the destination of the audit logs. The destination can be any Amazon CloudWatch Logs log group ARN or Amazon Kinesis Data Firehose delivery stream ARN.</p> <p>The name of the Amazon CloudWatch Logs log group must begin with the <code>/aws/fsx</code> prefix. The name of the Amazon Kinesis Data Firehouse delivery stream must begin with the <code>aws-fsx</code> prefix.</p> <p>The destination ARN (either CloudWatch Logs log group or Kinesis Data Firehose delivery stream) must be in the same Amazon Web Services partition, Amazon Web Services Region, and Amazon Web Services account as your Amazon FSx file system.</p>',
    ),
  ),
}).describe(
  'The configuration that Amazon FSx for Windows File Server uses to audit and log user accesses of files, folders, and file shares on the Amazon FSx for Windows File Server file system. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/file-access-auditing.html"> File access auditing</a>.',
)

export type WindowsAuditLogConfiguration = typeof WindowsAuditLogConfigurationSchema.infer

export const WindowsFileSystemConfigurationSchema = type({
  'ActiveDirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The ID for an existing Amazon Web Services Managed Microsoft Active Directory instance that the file system is joined to.',
    ),
  ),
  'SelfManagedActiveDirectoryConfiguration?': SelfManagedActiveDirectoryAttributesSchema,
  'DeploymentType?': type(WindowsDeploymentTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies the file system deployment type, valid values are the following:</p> <ul> <li> <p> <code>MULTI_AZ_1</code> - Specifies a high availability file system that is configured for Multi-AZ redundancy to tolerate temporary Availability Zone (AZ) unavailability, and supports SSD and HDD storage.</p> </li> <li> <p> <code>SINGLE_AZ_1</code> - (Default) Specifies a file system that is configured for single AZ redundancy, only supports SSD storage.</p> </li> <li> <p> <code>SINGLE_AZ_2</code> - Latest generation Single AZ file system. Specifies a file system that is configured for single AZ redundancy and supports SSD and HDD storage.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/high-availability-multiAZ.html">Single-AZ and Multi-AZ File Systems</a>.</p>',
    ),
  ),
  'RemoteAdministrationEndpoint?': type(DNSNameSchema).and(
    type('unknown').describe(
      '<p>For <code>MULTI_AZ_1</code> deployment types, use this endpoint when performing administrative tasks on the file system using Amazon FSx Remote PowerShell.</p> <p>For <code>SINGLE_AZ_1</code> and <code>SINGLE_AZ_2</code> deployment types, this is the DNS name of the file system.</p> <p>This endpoint is temporarily unavailable when the file system is undergoing maintenance.</p>',
    ),
  ),
  'PreferredSubnetId?': type(SubnetIdSchema).and(
    type('unknown').describe(
      '<p>For <code>MULTI_AZ_1</code> deployment types, it specifies the ID of the subnet where the preferred file server is located. Must be one of the two subnet IDs specified in <code>SubnetIds</code> property. Amazon FSx serves traffic from this subnet except in the event of a failover to the secondary file server.</p> <p>For <code>SINGLE_AZ_1</code> and <code>SINGLE_AZ_2</code> deployment types, this value is the same as that for <code>SubnetIDs</code>. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/high-availability-multiAZ.html#single-multi-az-resources">Availability and durability: Single-AZ and Multi-AZ file systems</a>.</p>',
    ),
  ),
  'PreferredFileServerIp?': type(IpAddressSchema).and(
    type('unknown').describe(
      '<p>For <code>MULTI_AZ_1</code> deployment types, the IP address of the primary, or preferred, file server.</p> <p>Use this IP address when mounting the file system on Linux SMB clients or Windows SMB clients that are not joined to a Microsoft Active Directory. Applicable for all Windows file system deployment types. This IP address is temporarily unavailable when the file system is undergoing maintenance. For Linux and Windows SMB clients that are joined to an Active Directory, use the file system\'s DNSName instead. For more information on mapping and mounting file shares, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/accessing-file-shares.html">Accessing File Shares</a>.</p>',
    ),
  ),
  'ThroughputCapacity?': type(MegabytesPerSecondSchema).and(
    type('unknown').describe(
      'The throughput of the Amazon FSx file system, measured in megabytes per second.',
    ),
  ),
  'MaintenanceOperationsInProgress?': type(FileSystemMaintenanceOperationsSchema).and(
    type('unknown').describe(
      'The list of maintenance operations in progress for this file system.',
    ),
  ),
  'WeeklyMaintenanceStartTime?': type(WeeklyTimeSchema).and(
    type('unknown').describe(
      'The preferred start time to perform weekly maintenance, formatted d:HH:MM in the UTC time zone. d is the weekday number, from 1 through 7, beginning with Monday and ending with Sunday.',
    ),
  ),
  'DailyAutomaticBackupStartTime?': type(DailyTimeSchema).and(
    type('unknown').describe(
      'The preferred time to take daily automatic backups, in the UTC time zone.',
    ),
  ),
  'AutomaticBackupRetentionDays?': type(AutomaticBackupRetentionDaysSchema).and(
    type('unknown').describe(
      'The number of days to retain automatic backups. Setting this to 0 disables automatic backups. You can retain automatic backups for a maximum of 90 days.',
    ),
  ),
  'CopyTagsToBackups?': type(FlagSchema).and(
    type('unknown').describe(
      "A boolean flag indicating whether tags on the file system should be copied to backups. This value defaults to false. If it's set to true, all tags on the file system are copied to all automatic backups and any user-initiated backups where the user doesn't specify any tags. If this value is true, and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the file system, regardless of this value.",
    ),
  ),
  'Aliases?': AliasesSchema,
  'AuditLogConfiguration?': type(WindowsAuditLogConfigurationSchema).and(
    type('unknown').describe(
      'The configuration that Amazon FSx for Windows File Server uses to audit and log user accesses of files, folders, and file shares on the Amazon FSx for Windows File Server file system.',
    ),
  ),
}).describe('The configuration for this Microsoft Windows file system.')

export type WindowsFileSystemConfiguration = typeof WindowsFileSystemConfigurationSchema.infer

export const DataRepositoryLifecycleSchema = type(
  "'CREATING' | 'AVAILABLE' | 'MISCONFIGURED' | 'UPDATING' | 'DELETING' | 'FAILED'",
)

export type DataRepositoryLifecycle = typeof DataRepositoryLifecycleSchema.infer

export const ArchivePathSchema = type('string')
  .and(/^[^\u0000\u0085\u2028\u2029\r\n]{3,4357}$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 4357 || ctx.mustBe('at most 4357 characters'))

export type ArchivePath = typeof ArchivePathSchema.infer

export const MegabytesSchema = type('number.integer >= 1 & number.integer <= 512000')

export type Megabytes = typeof MegabytesSchema.infer

export const AutoImportPolicyTypeSchema = type(
  "'NONE' | 'NEW' | 'NEW_CHANGED' | 'NEW_CHANGED_DELETED'",
)

export type AutoImportPolicyType = typeof AutoImportPolicyTypeSchema.infer

export const DataRepositoryFailureDetailsSchema = type({ 'Message?': ErrorMessageSchema }).describe(
  'Provides detailed information about the data repository if its <code>Lifecycle</code> is set to <code>MISCONFIGURED</code> or <code>FAILED</code>.',
)

export type DataRepositoryFailureDetails = typeof DataRepositoryFailureDetailsSchema.infer

export const DataRepositoryConfigurationSchema = type({
  'Lifecycle?': type(DataRepositoryLifecycleSchema).and(
    type('unknown').describe(
      '<p>Describes the state of the file system\'s S3 durable data repository, if it is configured with an S3 repository. The lifecycle can have the following values:</p> <ul> <li> <p> <code>CREATING</code> - The data repository configuration between the FSx file system and the linked S3 data repository is being created. The data repository is unavailable.</p> </li> <li> <p> <code>AVAILABLE</code> - The data repository is available for use.</p> </li> <li> <p> <code>MISCONFIGURED</code> - Amazon FSx cannot automatically import updates from the S3 bucket until the data repository configuration is corrected. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/troubleshooting.html#troubleshooting-misconfigured-data-repository">Troubleshooting a Misconfigured linked S3 bucket</a>. </p> </li> <li> <p> <code>UPDATING</code> - The data repository is undergoing a customer initiated update and availability may be impacted.</p> </li> <li> <p> <code>FAILED</code> - The data repository is in a terminal state that cannot be recovered.</p> </li> </ul>',
    ),
  ),
  'ImportPath?': type(ArchivePathSchema).and(
    type('unknown').describe(
      "The import path to the Amazon S3 bucket (and optional prefix) that you're using as the data repository for your FSx for Lustre file system, for example <code>s3://import-bucket/optional-prefix</code>. If a prefix is specified after the Amazon S3 bucket name, only object keys with that prefix are loaded into the file system.",
    ),
  ),
  'ExportPath?': type(ArchivePathSchema).and(
    type('unknown').describe(
      'The export path to the Amazon S3 bucket (and prefix) that you are using to store new and changed Lustre file system files in S3.',
    ),
  ),
  'ImportedFileChunkSize?': type(MegabytesSchema).and(
    type('unknown').describe(
      '<p>For files imported from a data repository, this value determines the stripe count and maximum amount of data per file (in MiB) stored on a single physical disk. The maximum number of disks that a single file can be striped across is limited by the total number of disks that make up the file system.</p> <p>The default chunk size is 1,024 MiB (1 GiB) and can go as high as 512,000 MiB (500 GiB). Amazon S3 objects have a maximum size of 5 TB.</p>',
    ),
  ),
  'AutoImportPolicy?': type(AutoImportPolicyTypeSchema).and(
    type('unknown').describe(
      "<p>Describes the file system's linked S3 data repository's <code>AutoImportPolicy</code>. The AutoImportPolicy configures how Amazon FSx keeps your file and directory listings up to date as you add or modify objects in your linked S3 bucket. <code>AutoImportPolicy</code> can have the following values:</p> <ul> <li> <p> <code>NONE</code> - (Default) AutoImport is off. Amazon FSx only updates file and directory listings from the linked S3 bucket when the file system is created. FSx does not update file and directory listings for any new or changed objects after choosing this option.</p> </li> <li> <p> <code>NEW</code> - AutoImport is on. Amazon FSx automatically imports directory listings of any new objects added to the linked S3 bucket that do not currently exist in the FSx file system. </p> </li> <li> <p> <code>NEW_CHANGED</code> - AutoImport is on. Amazon FSx automatically imports file and directory listings of any new objects added to the S3 bucket and any existing objects that are changed in the S3 bucket after you choose this option.</p> </li> <li> <p> <code>NEW_CHANGED_DELETED</code> - AutoImport is on. Amazon FSx automatically imports file and directory listings of any new objects added to the S3 bucket, any existing objects that are changed in the S3 bucket, and any objects that were deleted in the S3 bucket.</p> </li> </ul>",
    ),
  ),
  'FailureDetails?': DataRepositoryFailureDetailsSchema,
}).describe(
  '<p>The data repository configuration object for Lustre file systems returned in the response of the <code>CreateFileSystem</code> operation.</p> <p>This data type is not supported on file systems with a data repository association. For file systems with a data repository association, see .</p>',
)

export type DataRepositoryConfiguration = typeof DataRepositoryConfigurationSchema.infer

export const LustreDeploymentTypeSchema = type(
  "'SCRATCH_1' | 'SCRATCH_2' | 'PERSISTENT_1' | 'PERSISTENT_2'",
)

export type LustreDeploymentType = typeof LustreDeploymentTypeSchema.infer

export const PerUnitStorageThroughputSchema = type('number.integer >= 12 & number.integer <= 1000')

export type PerUnitStorageThroughput = typeof PerUnitStorageThroughputSchema.infer

export const LustreFileSystemMountNameSchema = type('string')
  .and(/^([A-Za-z0-9_-]{1,8})$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8 || ctx.mustBe('at most 8 characters'))

export type LustreFileSystemMountName = typeof LustreFileSystemMountNameSchema.infer

export const DriveCacheTypeSchema = type("'NONE' | 'READ'")

export type DriveCacheType = typeof DriveCacheTypeSchema.infer

export const DataCompressionTypeSchema = type("'NONE' | 'LZ4'")

export type DataCompressionType = typeof DataCompressionTypeSchema.infer

export const LustreAccessAuditLogLevelSchema = type(
  "'DISABLED' | 'WARN_ONLY' | 'ERROR_ONLY' | 'WARN_ERROR'",
)

export type LustreAccessAuditLogLevel = typeof LustreAccessAuditLogLevelSchema.infer

export const LustreLogConfigurationSchema = type({
  Level: type(LustreAccessAuditLogLevelSchema).and(
    type('unknown').describe(
      "<p>The data repository events that are logged by Amazon FSx.</p> <ul> <li> <p> <code>WARN_ONLY</code> - only warning events are logged.</p> </li> <li> <p> <code>ERROR_ONLY</code> - only error events are logged.</p> </li> <li> <p> <code>WARN_ERROR</code> - both warning events and error events are logged.</p> </li> <li> <p> <code>DISABLED</code> - logging of data repository events is turned off.</p> </li> </ul> <p>Note that Amazon File Cache uses a default setting of <code>WARN_ERROR</code>, which can't be changed.</p>",
    ),
  ),
  'Destination?': type(GeneralARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that specifies the destination of the logs. The destination can be any Amazon CloudWatch Logs log group ARN. The destination ARN must be in the same Amazon Web Services partition, Amazon Web Services Region, and Amazon Web Services account as your Amazon FSx file system.',
    ),
  ),
}).describe(
  'The configuration for Lustre logging used to write the enabled logging events for your Amazon FSx for Lustre file system or Amazon File Cache resource to Amazon CloudWatch Logs.',
)

export type LustreLogConfiguration = typeof LustreLogConfigurationSchema.infer

export const LustreRootSquashSchema = type('string')
  .and(/^([0-9]{1,10}):([0-9]{1,10})$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'))

export type LustreRootSquash = typeof LustreRootSquashSchema.infer

export const LustreNoSquashNidSchema = type('string')
  .and(/^([0-9\[\]\-]*\.){3}([0-9\[\]\-]*)@tcp$/)
  .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
  .narrow((data, ctx) => [...data].length <= 43 || ctx.mustBe('at most 43 characters'))

export type LustreNoSquashNid = typeof LustreNoSquashNidSchema.infer

export const LustreNoSquashNidsSchema = type(type(LustreNoSquashNidSchema).array()).and(
  type('unknown[] <= 64'),
)

export type LustreNoSquashNids = typeof LustreNoSquashNidsSchema.infer

export const LustreRootSquashConfigurationSchema = type({
  'RootSquash?': type(LustreRootSquashSchema).and(
    type('unknown').describe(
      '<p>You enable root squash by setting a user ID (UID) and group ID (GID) for the file system in the format <code>UID:GID</code> (for example, <code>365534:65534</code>). The UID and GID values can range from <code>0</code> to <code>4294967294</code>:</p> <ul> <li> <p>A non-zero value for UID and GID enables root squash. The UID and GID values can be different, but each must be a non-zero value.</p> </li> <li> <p>A value of <code>0</code> (zero) for UID and GID indicates root, and therefore disables root squash.</p> </li> </ul> <p>When root squash is enabled, the user ID and group ID of a root user accessing the file system are re-mapped to the UID and GID you provide.</p>',
    ),
  ),
  'NoSquashNids?': type(LustreNoSquashNidsSchema).and(
    type('unknown').describe(
      '<p>When root squash is enabled, you can optionally specify an array of NIDs of clients for which root squash does not apply. A client NID is a Lustre Network Identifier used to uniquely identify a client. You can specify the NID as either a single address or a range of addresses:</p> <ul> <li> <p>A single address is described in standard Lustre NID format by specifying the client’s IP address followed by the Lustre network ID (for example, <code>10.0.1.6@tcp</code>).</p> </li> <li> <p>An address range is described using a dash to separate the range (for example, <code>10.0.[2-10].[1-255]@tcp</code>).</p> </li> </ul>',
    ),
  ),
}).describe(
  '<p>The configuration for Lustre root squash used to restrict root-level access from clients that try to access your FSx for Lustre file system as root. Use the <code>RootSquash</code> parameter to enable root squash. To learn more about Lustre root squash, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/root-squash.html">Lustre root squash</a>.</p> <p>You can also use the <code>NoSquashNids</code> parameter to provide an array of clients who are not affected by the root squash setting. These clients will access the file system as root, with unrestricted privileges.</p>',
)

export type LustreRootSquashConfiguration = typeof LustreRootSquashConfigurationSchema.infer

export const LustreFileSystemConfigurationSchema = type({
  'WeeklyMaintenanceStartTime?': type(WeeklyTimeSchema).and(
    type('unknown').describe(
      'The preferred start time to perform weekly maintenance, formatted d:HH:MM in the UTC time zone. Here, <code>d</code> is the weekday number, from 1 through 7, beginning with Monday and ending with Sunday.',
    ),
  ),
  'DataRepositoryConfiguration?': DataRepositoryConfigurationSchema,
  'DeploymentType?': type(LustreDeploymentTypeSchema).and(
    type('unknown').describe(
      '<p>The deployment type of the FSx for Lustre file system. <i>Scratch deployment type</i> is designed for temporary storage and shorter-term processing of data.</p> <p> <code>SCRATCH_1</code> and <code>SCRATCH_2</code> deployment types are best suited for when you need temporary storage and shorter-term processing of data. The <code>SCRATCH_2</code> deployment type provides in-transit encryption of data and higher burst throughput capacity than <code>SCRATCH_1</code>.</p> <p>The <code>PERSISTENT_1</code> and <code>PERSISTENT_2</code> deployment type is used for longer-term storage and workloads and encryption of data in transit. <code>PERSISTENT_2</code> is built on Lustre v2.12 and offers higher <code>PerUnitStorageThroughput</code> (up to 1000 MB/s/TiB) along with a lower minimum storage capacity requirement (600 GiB). To learn more about FSx for Lustre deployment types, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/lustre-deployment-types.html"> FSx for Lustre deployment options</a>.</p> <p>The default is <code>SCRATCH_1</code>.</p>',
    ),
  ),
  'PerUnitStorageThroughput?': type(PerUnitStorageThroughputSchema).and(
    type('unknown').describe(
      '<p>Per unit storage throughput represents the megabytes per second of read or write throughput per 1 tebibyte of storage provisioned. File system throughput capacity is equal to Storage capacity (TiB) * PerUnitStorageThroughput (MB/s/TiB). This option is only valid for <code>PERSISTENT_1</code> and <code>PERSISTENT_2</code> deployment types. </p> <p>Valid values:</p> <ul> <li> <p>For <code>PERSISTENT_1</code> SSD storage: 50, 100, 200.</p> </li> <li> <p>For <code>PERSISTENT_1</code> HDD storage: 12, 40.</p> </li> <li> <p>For <code>PERSISTENT_2</code> SSD storage: 125, 250, 500, 1000.</p> </li> </ul>',
    ),
  ),
  'MountName?': type(LustreFileSystemMountNameSchema).and(
    type('unknown').describe(
      '<p>You use the <code>MountName</code> value when mounting the file system.</p> <p>For the <code>SCRATCH_1</code> deployment type, this value is always "<code>fsx</code>". For <code>SCRATCH_2</code>, <code>PERSISTENT_1</code>, and <code>PERSISTENT_2</code> deployment types, this value is a string that is unique within an Amazon Web Services Region. </p>',
    ),
  ),
  'DailyAutomaticBackupStartTime?': DailyTimeSchema,
  'AutomaticBackupRetentionDays?': AutomaticBackupRetentionDaysSchema,
  'CopyTagsToBackups?': type(FlagSchema).and(
    type('unknown').describe(
      "A boolean flag indicating whether tags on the file system are copied to backups. If it's set to true, all tags on the file system are copied to all automatic backups and any user-initiated backups where the user doesn't specify any tags. If this value is true, and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the file system, regardless of this value. (Default = false)",
    ),
  ),
  'DriveCacheType?': type(DriveCacheTypeSchema).and(
    type('unknown').describe(
      "<p>The type of drive cache used by <code>PERSISTENT_1</code> file systems that are provisioned with HDD storage devices. This parameter is required when <code>StorageType</code> is HDD. When set to <code>READ</code> the file system has an SSD storage cache that is sized to 20% of the file system's storage capacity. This improves the performance for frequently accessed files by caching up to 20% of the total storage capacity.</p> <p>This parameter is required when <code>StorageType</code> is set to HDD.</p>",
    ),
  ),
  'DataCompressionType?': type(DataCompressionTypeSchema).and(
    type('unknown').describe(
      '<p>The data compression configuration for the file system. <code>DataCompressionType</code> can have the following values:</p> <ul> <li> <p> <code>NONE</code> - Data compression is turned off for the file system.</p> </li> <li> <p> <code>LZ4</code> - Data compression is turned on with the LZ4 algorithm.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/data-compression.html">Lustre data compression</a>.</p>',
    ),
  ),
  'LogConfiguration?': type(LustreLogConfigurationSchema).and(
    type('unknown').describe(
      'The Lustre logging configuration. Lustre logging writes the enabled log events for your file system to Amazon CloudWatch Logs.',
    ),
  ),
  'RootSquashConfiguration?': type(LustreRootSquashConfigurationSchema).and(
    type('unknown').describe(
      'The Lustre root squash configuration for an Amazon FSx for Lustre file system. When enabled, root squash restricts root-level access from clients that try to access your file system as a root user.',
    ),
  ),
}).describe('The configuration for the Amazon FSx for Lustre file system.')

export type LustreFileSystemConfiguration = typeof LustreFileSystemConfigurationSchema.infer

export const AdministrativeActionTypeSchema = type(
  "'FILE_SYSTEM_UPDATE' | 'STORAGE_OPTIMIZATION' | 'FILE_SYSTEM_ALIAS_ASSOCIATION' | 'FILE_SYSTEM_ALIAS_DISASSOCIATION' | 'VOLUME_UPDATE' | 'SNAPSHOT_UPDATE' | 'RELEASE_NFS_V3_LOCKS' | 'VOLUME_RESTORE'",
).describe(
  '<p>Describes the type of administrative action, as follows:</p> <ul> <li> <p> <code>FILE_SYSTEM_UPDATE</code> - A file system update administrative action initiated from the Amazon FSx console, API (<code>UpdateFileSystem</code>), or CLI (<code>update-file-system</code>).</p> </li> <li> <p> <code>STORAGE_OPTIMIZATION</code> - After the <code>FILE_SYSTEM_UPDATE</code> task to increase a file system\'s storage capacity has been completed successfully, a <code>STORAGE_OPTIMIZATION</code> task starts. </p> <ul> <li> <p>For Windows and ONTAP, storage optimization is the process of migrating the file system data to newer larger disks.</p> </li> <li> <p>For Lustre, storage optimization consists of rebalancing the data across the existing and newly added file servers.</p> </li> </ul> <p>You can track the storage-optimization progress using the <code>ProgressPercent</code> property. When <code>STORAGE_OPTIMIZATION</code> has been completed successfully, the parent <code>FILE_SYSTEM_UPDATE</code> action status changes to <code>COMPLETED</code>. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-storage-capacity.html">Managing storage capacity</a> in the <i>Amazon FSx for Windows File Server User Guide</i>, <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/managing-storage-capacity.html">Managing storage and throughput capacity</a> in the <i>Amazon FSx for Lustre User Guide</i>, and <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/managing-storage-capacity.html">Managing storage capacity and provisioned IOPS</a> in the <i>Amazon FSx for NetApp ONTAP User Guide</i>.</p> </li> <li> <p> <code>FILE_SYSTEM_ALIAS_ASSOCIATION</code> - A file system update to associate a new Domain Name System (DNS) alias with the file system. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/APIReference/API_AssociateFileSystemAliases.html"> AssociateFileSystemAliases</a>.</p> </li> <li> <p> <code>FILE_SYSTEM_ALIAS_DISASSOCIATION</code> - A file system update to disassociate a DNS alias from the file system. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/APIReference/API_DisassociateFileSystemAliases.html">DisassociateFileSystemAliases</a>.</p> </li> <li> <p> <code>VOLUME_UPDATE</code> - A volume update to an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volume initiated from the Amazon FSx console, API (<code>UpdateVolume</code>), or CLI (<code>update-volume</code>).</p> </li> <li> <p> <code>VOLUME_RESTORE</code> - An Amazon FSx for OpenZFS volume is returned to the state saved by the specified snapshot, initiated from an API (<code>RestoreVolumeFromSnapshot</code>) or CLI (<code>restore-volume-from-snapshot</code>).</p> </li> <li> <p> <code>SNAPSHOT_UPDATE</code> - A snapshot update to an Amazon FSx for OpenZFS volume initiated from the Amazon FSx console, API (<code>UpdateSnapshot</code>), or CLI (<code>update-snapshot</code>).</p> </li> <li> <p> <code>RELEASE_NFS_V3_LOCKS</code> - Tracks the release of Network File System (NFS) V3 locks on an Amazon FSx for OpenZFS file system.</p> </li> </ul>',
)

export type AdministrativeActionType = typeof AdministrativeActionTypeSchema.infer

export const RequestTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type RequestTime = typeof RequestTimeSchema.infer

export const StatusSchema = type(
  "'FAILED' | 'IN_PROGRESS' | 'PENDING' | 'COMPLETED' | 'UPDATED_OPTIMIZING'",
)

export type Status = typeof StatusSchema.infer

export const AdministrativeActionFailureDetailsSchema = type({
  'Message?': type(ErrorMessageSchema).and(
    type('unknown').describe(
      'Error message providing details about the failed administrative action.',
    ),
  ),
}).describe('Provides information about a failed administrative action.')

export type AdministrativeActionFailureDetails =
  typeof AdministrativeActionFailureDetailsSchema.infer

export const VolumeLifecycleSchema = type(
  "'CREATING' | 'CREATED' | 'DELETING' | 'FAILED' | 'MISCONFIGURED' | 'PENDING' | 'AVAILABLE'",
)

export type VolumeLifecycle = typeof VolumeLifecycleSchema.infer

export const VolumeNameSchema = type('string')
  .and(/^[^\u0000\u0085\u2028\u2029\r\n]{1,203}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 203 || ctx.mustBe('at most 203 characters'))

export type VolumeName = typeof VolumeNameSchema.infer

export const FlexCacheEndpointTypeSchema = type("'NONE' | 'ORIGIN' | 'CACHE'")

export type FlexCacheEndpointType = typeof FlexCacheEndpointTypeSchema.infer

export const JunctionPathSchema = type('string')
  .and(/^[^\u0000\u0085\u2028\u2029\r\n]{1,255}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type JunctionPath = typeof JunctionPathSchema.infer

export const SecurityStyleSchema = type("'UNIX' | 'NTFS' | 'MIXED'")

export type SecurityStyle = typeof SecurityStyleSchema.infer

export const VolumeCapacitySchema = type('number.integer >= 0 & number.integer <= 2147483647')

export type VolumeCapacity = typeof VolumeCapacitySchema.infer

export const StorageVirtualMachineIdSchema = type('string')
  .and(/^(svm-[0-9a-f]{17,})$/)
  .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))

export type StorageVirtualMachineId = typeof StorageVirtualMachineIdSchema.infer

export const CoolingPeriodSchema = type('number.integer >= 2 & number.integer <= 183')

export type CoolingPeriod = typeof CoolingPeriodSchema.infer

export const TieringPolicyNameSchema = type("'SNAPSHOT_ONLY' | 'AUTO' | 'ALL' | 'NONE'")

export type TieringPolicyName = typeof TieringPolicyNameSchema.infer

export const TieringPolicySchema = type({
  'CoolingPeriod?': type(CoolingPeriodSchema).and(
    type('unknown').describe(
      'Specifies the number of days that user data in a volume must remain inactive before it is considered "cold" and moved to the capacity pool. Used with the <code>AUTO</code> and <code>SNAPSHOT_ONLY</code> tiering policies. Enter a whole number between 2 and 183. Default values are 31 days for <code>AUTO</code> and 2 days for <code>SNAPSHOT_ONLY</code>.',
    ),
  ),
  'Name?': type(TieringPolicyNameSchema).and(
    type('unknown').describe(
      "<p>Specifies the tiering policy used to transition data. Default value is <code>SNAPSHOT_ONLY</code>.</p> <ul> <li> <p> <code>SNAPSHOT_ONLY</code> - moves cold snapshots to the capacity pool storage tier.</p> </li> <li> <p> <code>AUTO</code> - moves cold user data and snapshots to the capacity pool storage tier based on your access patterns.</p> </li> <li> <p> <code>ALL</code> - moves all user data blocks in both the active file system and Snapshot copies to the storage pool tier.</p> </li> <li> <p> <code>NONE</code> - keeps a volume's data in the primary storage tier, preventing it from being moved to the capacity pool tier.</p> </li> </ul>",
    ),
  ),
}).describe(
  "<p>Describes the data tiering policy for an ONTAP volume. When enabled, Amazon FSx for ONTAP's intelligent tiering automatically transitions a volume's data between the file system's primary storage and capacity pool storage based on your access patterns.</p> <p>Valid tiering policies are the following:</p> <ul> <li> <p> <code>SNAPSHOT_ONLY</code> - (Default value) moves cold snapshots to the capacity pool storage tier.</p> </li> </ul> <ul> <li> <p> <code>AUTO</code> - moves cold user data and snapshots to the capacity pool storage tier based on your access patterns.</p> </li> </ul> <ul> <li> <p> <code>ALL</code> - moves all user data blocks in both the active file system and Snapshot copies to the storage pool tier.</p> </li> </ul> <ul> <li> <p> <code>NONE</code> - keeps a volume's data in the primary storage tier, preventing it from being moved to the capacity pool tier.</p> </li> </ul>",
)

export type TieringPolicy = typeof TieringPolicySchema.infer

export const UUIDSchema = type('string')
  .and(/^[^\u0000\u0085\u2028\u2029\r\n]{1,36}$/)
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))

export type UUID = typeof UUIDSchema.infer

export const OntapVolumeTypeSchema = type("'RW' | 'DP' | 'LS'")

export type OntapVolumeType = typeof OntapVolumeTypeSchema.infer

export const SnapshotPolicySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type SnapshotPolicy = typeof SnapshotPolicySchema.infer

export const OntapVolumeConfigurationSchema = type({
  'FlexCacheEndpointType?': type(FlexCacheEndpointTypeSchema).and(
    type('unknown').describe(
      "<p>Specifies the FlexCache endpoint type of the volume. Valid values are the following:</p> <ul> <li> <p> <code>NONE</code> specifies that the volume doesn't have a FlexCache configuration. <code>NONE</code> is the default.</p> </li> <li> <p> <code>ORIGIN</code> specifies that the volume is the origin volume for a FlexCache volume.</p> </li> <li> <p> <code>CACHE</code> specifies that the volume is a FlexCache volume.</p> </li> </ul>",
    ),
  ),
  'JunctionPath?': type(JunctionPathSchema).and(
    type('unknown').describe(
      'Specifies the directory that network-attached storage (NAS) clients use to mount the volume, along with the storage virtual machine (SVM) Domain Name System (DNS) name or IP address. You can create a <code>JunctionPath</code> directly below a parent volume junction or on a directory within a volume. A <code>JunctionPath</code> for a volume named <code>vol3</code> might be <code>/vol1/vol2/vol3</code>, or <code>/vol1/dir2/vol3</code>, or even <code>/dir1/dir2/vol3</code>.',
    ),
  ),
  'SecurityStyle?': type(SecurityStyleSchema).and(
    type('unknown').describe(
      'The security style for the volume, which can be <code>UNIX</code>, <code>NTFS</code>, or <code>MIXED</code>.',
    ),
  ),
  'SizeInMegabytes?': type(VolumeCapacitySchema).and(
    type('unknown').describe('The configured size of the volume, in megabytes (MBs).'),
  ),
  'StorageEfficiencyEnabled?': type(FlagSchema).and(
    type('unknown').describe("The volume's storage efficiency setting."),
  ),
  'StorageVirtualMachineId?': type(StorageVirtualMachineIdSchema).and(
    type('unknown').describe("The ID of the volume's storage virtual machine."),
  ),
  'StorageVirtualMachineRoot?': type(FlagSchema).and(
    type('unknown').describe(
      "<p>A Boolean flag indicating whether this volume is the root volume for its storage virtual machine (SVM). Only one volume on an SVM can be the root volume. This value defaults to <code>false</code>. If this value is <code>true</code>, then this is the SVM root volume.</p> <p>This flag is useful when you're deleting an SVM, because you must first delete all non-root volumes. This flag, when set to <code>false</code>, helps you identify which volumes to delete before you can delete the SVM.</p>",
    ),
  ),
  'TieringPolicy?': type(TieringPolicySchema).and(
    type('unknown').describe("The volume's <code>TieringPolicy</code> setting."),
  ),
  'UUID?': type(UUIDSchema).and(
    type('unknown').describe("The volume's universally unique identifier (UUID)."),
  ),
  'OntapVolumeType?': type(OntapVolumeTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies the type of volume. Valid values are the following:</p> <ul> <li> <p> <code>RW</code> specifies a read/write volume. <code>RW</code> is the default.</p> </li> <li> <p> <code>DP</code> specifies a data-protection volume. You can protect data by replicating it to data-protection mirror copies. If a disaster occurs, you can use these data-protection mirror copies to recover data.</p> </li> <li> <p> <code>LS</code> specifies a load-sharing mirror volume. A load-sharing mirror reduces the network traffic to a FlexVol volume by providing additional read-only access to clients.</p> </li> </ul>',
    ),
  ),
  'SnapshotPolicy?': type(SnapshotPolicySchema).and(
    type('unknown').describe(
      '<p>Specifies the snapshot policy for the volume. There are three built-in snapshot policies:</p> <ul> <li> <p> <code>default</code>: This is the default policy. A maximum of six hourly snapshots taken five minutes past the hour. A maximum of two daily snapshots taken Monday through Saturday at 10 minutes after midnight. A maximum of two weekly snapshots taken every Sunday at 15 minutes after midnight.</p> </li> <li> <p> <code>default-1weekly</code>: This policy is the same as the <code>default</code> policy except that it only retains one snapshot from the weekly schedule.</p> </li> <li> <p> <code>none</code>: This policy does not take any snapshots. This policy can be assigned to volumes to prevent automatic snapshots from being taken.</p> </li> </ul> <p>You can also provide the name of a custom policy that you created with the ONTAP CLI or REST API.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/snapshots-ontap.html#snapshot-policies">Snapshot policies</a> in the <i>Amazon FSx for NetApp ONTAP User Guide</i>.</p>',
    ),
  ),
  'CopyTagsToBackups?': type(FlagSchema).and(
    type('unknown').describe(
      "A boolean flag indicating whether tags for the volume should be copied to backups. This value defaults to false. If it's set to true, all tags for the volume are copied to all automatic and user-initiated backups where the user doesn't specify tags. If this value is true, and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the volume, regardless of this value.",
    ),
  ),
}).describe('The configuration of an Amazon FSx for NetApp ONTAP volume.')

export type OntapVolumeConfiguration = typeof OntapVolumeConfigurationSchema.infer

export const VolumeIdSchema = type('string')
  .and(/^(fsvol-[0-9a-f]{17,})$/)
  .narrow((data, ctx) => [...data].length === 23 || ctx.mustBe('exactly 23 characters'))

export type VolumeId = typeof VolumeIdSchema.infer

export const VolumeTypeSchema = type("'ONTAP' | 'OPENZFS'")

export type VolumeType = typeof VolumeTypeSchema.infer

export const LifecycleTransitionReasonSchema = type({ 'Message?': ErrorMessageSchema }).describe(
  'Describes why a resource lifecycle state changed.',
)

export type LifecycleTransitionReason = typeof LifecycleTransitionReasonSchema.infer

export const VolumePathSchema = type('string')
  .and(/^[A-za-z0-9\_\.\:\-\/]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type VolumePath = typeof VolumePathSchema.infer

export const IntegerNoMaxSchema = type('number.integer >= 0 & number.integer <= 2147483647')

export type IntegerNoMax = typeof IntegerNoMaxSchema.infer

export const IntegerRecordSizeKiBSchema = type('number.integer >= 4 & number.integer <= 1024')

export type IntegerRecordSizeKiB = typeof IntegerRecordSizeKiBSchema.infer

export const OpenZFSDataCompressionTypeSchema = type("'NONE' | 'ZSTD' | 'LZ4'")

export type OpenZFSDataCompressionType = typeof OpenZFSDataCompressionTypeSchema.infer

export const OpenZFSCopyStrategySchema = type("'CLONE' | 'FULL_COPY'")

export type OpenZFSCopyStrategy = typeof OpenZFSCopyStrategySchema.infer

export const OpenZFSOriginSnapshotConfigurationSchema = type({
  'SnapshotARN?': ResourceARNSchema,
  'CopyStrategy?': type(OpenZFSCopyStrategySchema).and(
    type('unknown').describe(
      "<p>The strategy used when copying data from the snapshot to the new volume. </p> <ul> <li> <p> <code>CLONE</code> - The new volume references the data in the origin snapshot. Cloning a snapshot is faster than copying the data from a snapshot to a new volume and doesn't consume disk throughput. However, the origin snapshot can't be deleted if there is a volume using its copied data. </p> </li> <li> <p> <code>FULL_COPY</code> - Copies all data from the snapshot to the new volume. </p> </li> </ul>",
    ),
  ),
}).describe('The snapshot configuration to use when creating an OpenZFS volume from a snapshot.')

export type OpenZFSOriginSnapshotConfiguration =
  typeof OpenZFSOriginSnapshotConfigurationSchema.infer

export const ReadOnlySchema = type('boolean')

export type ReadOnly = typeof ReadOnlySchema.infer

export const OpenZFSClientsSchema = type('string')
  .and(/^[ -~]{1,128}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type OpenZFSClients = typeof OpenZFSClientsSchema.infer

export const OpenZFSNfsExportOptionSchema = type('string')
  .and(/^[ -~]{1,128}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type OpenZFSNfsExportOption = typeof OpenZFSNfsExportOptionSchema.infer

export const OpenZFSNfsExportOptionsSchema = type(type(OpenZFSNfsExportOptionSchema).array()).and(
  type('1 <= unknown[] <= 20'),
)

export type OpenZFSNfsExportOptions = typeof OpenZFSNfsExportOptionsSchema.infer

export const OpenZFSClientConfigurationSchema = type({
  Clients: type(OpenZFSClientsSchema).and(
    type('unknown').describe(
      'A value that specifies who can mount the file system. You can provide a wildcard character (<code>*</code>), an IP address (<code>0.0.0.0</code>), or a CIDR address (<code>192.0.2.0/24</code>). By default, Amazon FSx uses the wildcard character when specifying the client. ',
    ),
  ),
  Options: type(OpenZFSNfsExportOptionsSchema).and(
    type('unknown').describe(
      "<p>The options to use when mounting the file system. For a list of options that you can use with Network File System (NFS), see the <a href=\"https://linux.die.net/man/5/exports\">exports(5) - Linux man page</a>. When choosing your options, consider the following:</p> <ul> <li> <p> <code>crossmnt</code> is used by default. If you don't specify <code>crossmnt</code> when changing the client configuration, you won't be able to see or access snapshots in your file system's snapshot directory.</p> </li> <li> <p> <code>sync</code> is used by default. If you instead specify <code>async</code>, the system acknowledges writes before writing to disk. If the system crashes before the writes are finished, you lose the unwritten data. </p> </li> </ul>",
    ),
  ),
}).describe(
  'Specifies who can mount an OpenZFS file system and the options available while mounting the file system.',
)

export type OpenZFSClientConfiguration = typeof OpenZFSClientConfigurationSchema.infer

export const OpenZFSClientConfigurationsSchema = type(
  type(OpenZFSClientConfigurationSchema).array(),
).and(type('unknown[] <= 25'))

export type OpenZFSClientConfigurations = typeof OpenZFSClientConfigurationsSchema.infer

export const OpenZFSNfsExportSchema = type({
  ClientConfigurations: type(OpenZFSClientConfigurationsSchema).and(
    type('unknown').describe(
      'A list of configuration objects that contain the client and options for mounting the OpenZFS file system. ',
    ),
  ),
}).describe(
  'The Network File System (NFS) configurations for mounting an Amazon FSx for OpenZFS file system. ',
)

export type OpenZFSNfsExport = typeof OpenZFSNfsExportSchema.infer

export const OpenZFSNfsExportsSchema = type(type(OpenZFSNfsExportSchema).array()).and(
  type('unknown[] <= 1'),
)

export type OpenZFSNfsExports = typeof OpenZFSNfsExportsSchema.infer

export const OpenZFSQuotaTypeSchema = type("'USER' | 'GROUP'")

export type OpenZFSQuotaType = typeof OpenZFSQuotaTypeSchema.infer

export const OpenZFSUserOrGroupQuotaSchema = type({
  Type: type(OpenZFSQuotaTypeSchema).and(
    type('unknown').describe(
      'A value that specifies whether the quota applies to a user or group.',
    ),
  ),
  Id: type(IntegerNoMaxSchema).and(type('unknown').describe('The ID of the user or group.')),
  StorageCapacityQuotaGiB: type(IntegerNoMaxSchema).and(
    type('unknown').describe(
      'The amount of storage that the user or group can use in gibibytes (GiB).',
    ),
  ),
}).describe('The configuration for how much storage a user or group can use on the volume. ')

export type OpenZFSUserOrGroupQuota = typeof OpenZFSUserOrGroupQuotaSchema.infer

export const OpenZFSUserAndGroupQuotasSchema = type(
  type(OpenZFSUserOrGroupQuotaSchema).array(),
).and(type('unknown[] <= 500'))

export type OpenZFSUserAndGroupQuotas = typeof OpenZFSUserAndGroupQuotasSchema.infer

export const SnapshotIdSchema = type('string')
  .and(/^((fs)?volsnap-[0-9a-f]{8,})$/)
  .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
  .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))

export type SnapshotId = typeof SnapshotIdSchema.infer

export const OpenZFSVolumeConfigurationSchema = type({
  'ParentVolumeId?': type(VolumeIdSchema).and(
    type('unknown').describe('The ID of the parent volume.'),
  ),
  'VolumePath?': type(VolumePathSchema).and(
    type('unknown').describe(
      'The path to the volume from the root volume. For example, <code>fsx/parentVolume/volume1</code>.',
    ),
  ),
  'StorageCapacityReservationGiB?': type(IntegerNoMaxSchema).and(
    type('unknown').describe(
      "The amount of storage in gibibytes (GiB) to reserve from the parent volume. You can't reserve more storage than the parent volume has reserved.",
    ),
  ),
  'StorageCapacityQuotaGiB?': type(IntegerNoMaxSchema).and(
    type('unknown').describe(
      'The maximum amount of storage in gibibtyes (GiB) that the volume can use from its parent. You can specify a quota larger than the storage on the parent volume.',
    ),
  ),
  'RecordSizeKiB?': type(IntegerRecordSizeKiBSchema).and(
    type('unknown').describe(
      'The record size of an OpenZFS volume, in kibibytes (KiB). Valid values are 4, 8, 16, 32, 64, 128, 256, 512, or 1024 KiB. The default is 128 KiB. Most workloads should use the default record size. For guidance on when to set a custom record size, see the <i>Amazon FSx for OpenZFS User Guide</i>.',
    ),
  ),
  'DataCompressionType?': type(OpenZFSDataCompressionTypeSchema).and(
    type('unknown').describe(
      "<p>Specifies the method used to compress the data on the volume. The compression type is <code>NONE</code> by default.</p> <ul> <li> <p> <code>NONE</code> - Doesn't compress the data on the volume. <code>NONE</code> is the default.</p> </li> <li> <p> <code>ZSTD</code> - Compresses the data in the volume using the Zstandard (ZSTD) compression algorithm. Compared to LZ4, Z-Standard provides a better compression ratio to minimize on-disk storage utilization.</p> </li> <li> <p> <code>LZ4</code> - Compresses the data in the volume using the LZ4 compression algorithm. Compared to Z-Standard, LZ4 is less compute-intensive and delivers higher write throughput speeds.</p> </li> </ul>",
    ),
  ),
  'CopyTagsToSnapshots?': type(FlagSchema).and(
    type('unknown').describe(
      "A Boolean value indicating whether tags for the volume should be copied to snapshots. This value defaults to <code>false</code>. If it's set to <code>true</code>, all tags for the volume are copied to snapshots where the user doesn't specify tags. If this value is <code>true</code> and you specify one or more tags, only the specified tags are copied to snapshots. If you specify one or more tags when creating the snapshot, no tags are copied from the volume, regardless of this value.",
    ),
  ),
  'OriginSnapshot?': type(OpenZFSOriginSnapshotConfigurationSchema).and(
    type('unknown').describe(
      'The configuration object that specifies the snapshot to use as the origin of the data for the volume.',
    ),
  ),
  'ReadOnly?': type(ReadOnlySchema).and(
    type('unknown').describe('A Boolean value indicating whether the volume is read-only.'),
  ),
  'NfsExports?': type(OpenZFSNfsExportsSchema).and(
    type('unknown').describe(
      'The configuration object for mounting a Network File System (NFS) file system.',
    ),
  ),
  'UserAndGroupQuotas?': type(OpenZFSUserAndGroupQuotasSchema).and(
    type('unknown').describe(
      'An object specifying how much storage users or groups can use on the volume.',
    ),
  ),
  'RestoreToSnapshot?': type(SnapshotIdSchema).and(
    type('unknown').describe('Specifies the ID of the snapshot to which the volume was restored.'),
  ),
  'DeleteIntermediateSnaphots?': type(FlagSchema).and(
    type('unknown').describe(
      'A Boolean value indicating whether snapshots between the current state and the specified snapshot should be deleted when a volume is restored from snapshot.',
    ),
  ),
  'DeleteClonedVolumes?': type(FlagSchema).and(
    type('unknown').describe(
      'A Boolean value indicating whether dependent clone volumes created from intermediate snapshots should be deleted when a volume is restored from snapshot.',
    ),
  ),
}).describe('The configuration of an Amazon FSx for OpenZFS volume.')

export type OpenZFSVolumeConfiguration = typeof OpenZFSVolumeConfigurationSchema.infer

export const SnapshotNameSchema = type('string')
  .and(/^[a-zA-Z0-9_:.-]{1,203}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 203 || ctx.mustBe('at most 203 characters'))

export type SnapshotName = typeof SnapshotNameSchema.infer

export const SnapshotLifecycleSchema = type("'PENDING' | 'CREATING' | 'DELETING' | 'AVAILABLE'")

export type SnapshotLifecycle = typeof SnapshotLifecycleSchema.infer

export const OntapDeploymentTypeSchema = type("'MULTI_AZ_1' | 'SINGLE_AZ_1'")

export type OntapDeploymentType = typeof OntapDeploymentTypeSchema.infer

export const IpAddressRangeSchema = type('string')
  .and(/^[^\u0000\u0085\u2028\u2029\r\n]{9,17}$/)
  .narrow((data, ctx) => [...data].length >= 9 || ctx.mustBe('at least 9 characters'))
  .narrow((data, ctx) => [...data].length <= 17 || ctx.mustBe('at most 17 characters'))

export type IpAddressRange = typeof IpAddressRangeSchema.infer

export const OntapEndpointIpAddressesSchema = type(type(IpAddressSchema).array()).and(
  type('1 <= unknown[] <= 2'),
)

export type OntapEndpointIpAddresses = typeof OntapEndpointIpAddressesSchema.infer

export const FileSystemEndpointSchema = type({
  'DNSName?': DNSNameSchema,
  'IpAddresses?': type(OntapEndpointIpAddressesSchema).and(
    type('unknown').describe('IP addresses of the file system endpoint.'),
  ),
}).describe(
  'An Amazon FSx for NetApp ONTAP file system has two endpoints that are used to access data or to manage the file system using the NetApp ONTAP CLI, REST API, or NetApp SnapMirror. They are the <code>Management</code> and <code>Intercluster</code> endpoints.',
)

export type FileSystemEndpoint = typeof FileSystemEndpointSchema.infer

export const FileSystemEndpointsSchema = type({
  'Intercluster?': type(FileSystemEndpointSchema).and(
    type('unknown').describe(
      'An endpoint for managing your file system by setting up NetApp SnapMirror with other ONTAP systems.',
    ),
  ),
  'Management?': type(FileSystemEndpointSchema).and(
    type('unknown').describe(
      'An endpoint for managing your file system using the NetApp ONTAP CLI and NetApp ONTAP API.',
    ),
  ),
}).describe(
  'An Amazon FSx for NetApp ONTAP file system has the following endpoints that are used to access data or to manage the file system using the NetApp ONTAP CLI, REST API, or NetApp SnapMirror.',
)

export type FileSystemEndpoints = typeof FileSystemEndpointsSchema.infer

export const DiskIopsConfigurationModeSchema = type("'AUTOMATIC' | 'USER_PROVISIONED'")

export type DiskIopsConfigurationMode = typeof DiskIopsConfigurationModeSchema.infer

export const IopsSchema = type('number.integer >= 0 & number.integer <= 1000000')

export type Iops = typeof IopsSchema.infer

export const DiskIopsConfigurationSchema = type({
  'Mode?': type(DiskIopsConfigurationModeSchema).and(
    type('unknown').describe(
      'Specifies whether the number of IOPS for the file system is using the system default (<code>AUTOMATIC</code>) or was provisioned by the customer (<code>USER_PROVISIONED</code>).',
    ),
  ),
  'Iops?': type(IopsSchema).and(
    type('unknown').describe('The total number of SSD IOPS provisioned for the file system.'),
  ),
}).describe(
  'The SSD IOPS (input/output operations per second) configuration for an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS file system. The default is 3 IOPS per GB of storage capacity, but you can provision additional IOPS per GB of storage. The configuration consists of the total number of provisioned SSD IOPS and how the amount was provisioned (by the customer or by the system).',
)

export type DiskIopsConfiguration = typeof DiskIopsConfigurationSchema.infer

export const RouteTableIdSchema = type('string')
  .and(/^(rtb-[0-9a-f]{8,})$/)
  .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
  .narrow((data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'))

export type RouteTableId = typeof RouteTableIdSchema.infer

export const RouteTableIdsSchema = type(type(RouteTableIdSchema).array()).and(
  type('unknown[] <= 50'),
)

export type RouteTableIds = typeof RouteTableIdsSchema.infer

export const OntapFileSystemConfigurationSchema = type({
  'AutomaticBackupRetentionDays?': AutomaticBackupRetentionDaysSchema,
  'DailyAutomaticBackupStartTime?': DailyTimeSchema,
  'DeploymentType?': type(OntapDeploymentTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies the FSx for ONTAP file system deployment type in use in the file system. </p> <ul> <li> <p> <code>MULTI_AZ_1</code> - (Default) A high availability file system configured for Multi-AZ redundancy to tolerate temporary Availability Zone (AZ) unavailability. </p> </li> <li> <p> <code>SINGLE_AZ_1</code> - A file system configured for Single-AZ redundancy.</p> </li> </ul> <p>For information about the use cases for Multi-AZ and Single-AZ deployments, refer to <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/high-availability-multiAZ.html">Choosing Multi-AZ or Single-AZ file system deployment</a>. </p>',
    ),
  ),
  'EndpointIpAddressRange?': type(IpAddressRangeSchema).and(
    type('unknown').describe(
      '(Multi-AZ only) Specifies the IP address range in which the endpoints to access your file system will be created. By default in the Amazon FSx API, Amazon FSx selects an unused IP address range for you from the 198.19.* range. By default in the Amazon FSx console, Amazon FSx chooses the last 64 IP addresses from the VPC’s primary CIDR range to use as the endpoint IP address range for the file system. You can have overlapping endpoint IP addresses for file systems deployed in the same VPC/route tables.',
    ),
  ),
  'Endpoints?': type(FileSystemEndpointsSchema).and(
    type('unknown').describe(
      'The <code>Management</code> and <code>Intercluster</code> endpoints that are used to access data or to manage the file system using the NetApp ONTAP CLI, REST API, or NetApp SnapMirror.',
    ),
  ),
  'DiskIopsConfiguration?': type(DiskIopsConfigurationSchema).and(
    type('unknown').describe(
      'The SSD IOPS configuration for the ONTAP file system, specifying the number of provisioned IOPS and the provision mode.',
    ),
  ),
  'PreferredSubnetId?': SubnetIdSchema,
  'RouteTableIds?': type(RouteTableIdsSchema).and(
    type('unknown').describe(
      "(Multi-AZ only) The VPC route tables in which your file system's endpoints are created.",
    ),
  ),
  'ThroughputCapacity?': MegabytesPerSecondSchema,
  'WeeklyMaintenanceStartTime?': WeeklyTimeSchema,
}).describe('Configuration for the FSx for NetApp ONTAP file system.')

export type OntapFileSystemConfiguration = typeof OntapFileSystemConfigurationSchema.infer

export const FileSystemTypeVersionSchema = type('string')
  .and(/^[0-9](.[0-9]*)*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))

export type FileSystemTypeVersion = typeof FileSystemTypeVersionSchema.infer

export const OpenZFSDeploymentTypeSchema = type("'SINGLE_AZ_1' | 'SINGLE_AZ_2'")

export type OpenZFSDeploymentType = typeof OpenZFSDeploymentTypeSchema.infer

export const OpenZFSFileSystemConfigurationSchema = type({
  'AutomaticBackupRetentionDays?': AutomaticBackupRetentionDaysSchema,
  'CopyTagsToBackups?': type(FlagSchema).and(
    type('unknown').describe(
      "A Boolean value indicating whether tags on the file system should be copied to backups. If it's set to <code>true</code>, all tags on the file system are copied to all automatic backups and any user-initiated backups where the user doesn't specify any tags. If this value is <code>true</code> and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the file system, regardless of this value. ",
    ),
  ),
  'CopyTagsToVolumes?': type(FlagSchema).and(
    type('unknown').describe(
      "A Boolean value indicating whether tags for the volume should be copied to snapshots. This value defaults to <code>false</code>. If it's set to <code>true</code>, all tags for the volume are copied to snapshots where the user doesn't specify tags. If this value is <code>true</code> and you specify one or more tags, only the specified tags are copied to snapshots. If you specify one or more tags when creating the snapshot, no tags are copied from the volume, regardless of this value. ",
    ),
  ),
  'DailyAutomaticBackupStartTime?': DailyTimeSchema,
  'DeploymentType?': type(OpenZFSDeploymentTypeSchema).and(
    type('unknown').describe(
      'Specifies the file-system deployment type. Amazon FSx for OpenZFS supports&#x2028; <code>SINGLE_AZ_1</code> and <code>SINGLE_AZ_2</code>.',
    ),
  ),
  'ThroughputCapacity?': type(MegabytesPerSecondSchema).and(
    type('unknown').describe(
      'The throughput of an Amazon FSx file system, measured in megabytes per second (MBps).',
    ),
  ),
  'WeeklyMaintenanceStartTime?': WeeklyTimeSchema,
  'DiskIopsConfiguration?': DiskIopsConfigurationSchema,
  'RootVolumeId?': type(VolumeIdSchema).and(
    type('unknown').describe('The ID of the root volume of the OpenZFS file system. '),
  ),
}).describe('The configuration for the Amazon FSx for OpenZFS file system. ')

export type OpenZFSFileSystemConfiguration = typeof OpenZFSFileSystemConfigurationSchema.infer

export const FileSystemSchema = scope({
  AWSAccountIdSchema: AWSAccountIdSchema,
  CreationTimeSchema: CreationTimeSchema,
  FileSystemIdSchema: FileSystemIdSchema,
  FileSystemTypeSchema: FileSystemTypeSchema,
  FileSystemLifecycleSchema: FileSystemLifecycleSchema,
  FileSystemFailureDetailsSchema: FileSystemFailureDetailsSchema,
  StorageCapacitySchema: StorageCapacitySchema,
  StorageTypeSchema: StorageTypeSchema,
  VpcIdSchema: VpcIdSchema,
  SubnetIdsSchema: SubnetIdsSchema,
  NetworkInterfaceIdsSchema: NetworkInterfaceIdsSchema,
  DNSNameSchema: DNSNameSchema,
  KmsKeyIdSchema: KmsKeyIdSchema,
  ResourceARNSchema: ResourceARNSchema,
  TagsSchema: TagsSchema,
  WindowsFileSystemConfigurationSchema: WindowsFileSystemConfigurationSchema,
  LustreFileSystemConfigurationSchema: LustreFileSystemConfigurationSchema,
  OntapFileSystemConfigurationSchema: OntapFileSystemConfigurationSchema,
  FileSystemTypeVersionSchema: FileSystemTypeVersionSchema,
  OpenZFSFileSystemConfigurationSchema: OpenZFSFileSystemConfigurationSchema,
  AdministrativeActionTypeSchema: AdministrativeActionTypeSchema,
  ProgressPercentSchema: ProgressPercentSchema,
  RequestTimeSchema: RequestTimeSchema,
  StatusSchema: StatusSchema,
  AdministrativeActionFailureDetailsSchema: AdministrativeActionFailureDetailsSchema,
  VolumeLifecycleSchema: VolumeLifecycleSchema,
  VolumeNameSchema: VolumeNameSchema,
  OntapVolumeConfigurationSchema: OntapVolumeConfigurationSchema,
  VolumeIdSchema: VolumeIdSchema,
  VolumeTypeSchema: VolumeTypeSchema,
  LifecycleTransitionReasonSchema: LifecycleTransitionReasonSchema,
  OpenZFSVolumeConfigurationSchema: OpenZFSVolumeConfigurationSchema,
  SnapshotIdSchema: SnapshotIdSchema,
  SnapshotNameSchema: SnapshotNameSchema,
  SnapshotLifecycleSchema: SnapshotLifecycleSchema,
  AdministrativeActionsSchema: ['AdministrativeActionSchema[]', '&', 'unknown[] <= 50'],
  FileSystemSchema: [
    {
      'OwnerId?': [
        'AWSAccountIdSchema',
        '&',
        [
          'unknown',
          '@',
          'The Amazon Web Services account that created the file system. If the file system was created by a user in IAM Identity Center, the Amazon Web Services account to which the IAM user belongs is the owner.',
        ],
      ],
      'CreationTime?': [
        'CreationTimeSchema',
        '&',
        [
          'unknown',
          '@',
          'The time that the file system was created, in seconds (since 1970-01-01T00:00:00Z), also known as Unix time.',
        ],
      ],
      'FileSystemId?': [
        'FileSystemIdSchema',
        '&',
        ['unknown', '@', 'The system-generated, unique 17-digit ID of the file system.'],
      ],
      'FileSystemType?': [
        'FileSystemTypeSchema',
        '&',
        [
          'unknown',
          '@',
          'The type of Amazon FSx file system, which can be <code>LUSTRE</code>, <code>WINDOWS</code>, <code>ONTAP</code>, or <code>OPENZFS</code>.',
        ],
      ],
      'Lifecycle?': [
        'FileSystemLifecycleSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>The lifecycle status of the file system. The following are the possible values and what they mean:</p> <ul> <li> <p> <code>AVAILABLE</code> - The file system is in a healthy state, and is reachable and available for use.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the new file system.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting an existing file system.</p> </li> <li> <p> <code>FAILED</code> - An existing file system has experienced an unrecoverable failure. When creating a new file system, Amazon FSx was unable to create the file system.</p> </li> <li> <p> <code>MISCONFIGURED</code> - The file system is in a failed but recoverable state.</p> </li> <li> <p> <code>MISCONFIGURED_UNAVAILABLE</code> - (Amazon FSx for Windows File Server only) The file system is currently unavailable due to a change in your Active Directory configuration.</p> </li> <li> <p> <code>UPDATING</code> - The file system is undergoing a customer-initiated update.</p> </li> </ul>',
        ],
      ],
      'FailureDetails?': 'FileSystemFailureDetailsSchema',
      'StorageCapacity?': [
        'StorageCapacitySchema',
        '&',
        ['unknown', '@', 'The storage capacity of the file system in gibibytes (GiB).'],
      ],
      'StorageType?': [
        'StorageTypeSchema',
        '&',
        [
          'unknown',
          '@',
          'The type of storage the file system is using. If set to <code>SSD</code>, the file system uses solid state drive storage. If set to <code>HDD</code>, the file system uses hard disk drive storage. ',
        ],
      ],
      'VpcId?': [
        'VpcIdSchema',
        '&',
        ['unknown', '@', 'The ID of the primary virtual private cloud (VPC) for the file system.'],
      ],
      'SubnetIds?': [
        'SubnetIdsSchema',
        '&',
        [
          'unknown',
          '@',
          "<p>Specifies the IDs of the subnets that the file system is accessible from. For the Amazon FSx Windows and ONTAP <code>MULTI_AZ_1</code> file system deployment type, there are two subnet IDs, one for the preferred file server and one for the standby file server. The preferred file server subnet identified in the <code>PreferredSubnetID</code> property. All other file systems have only one subnet ID.</p> <p>For FSx for Lustre file systems, and Single-AZ Windows file systems, this is the ID of the subnet that contains the file system's endpoint. For <code>MULTI_AZ_1</code> Windows and ONTAP file systems, the file system endpoint is available in the <code>PreferredSubnetID</code>.</p>",
        ],
      ],
      'NetworkInterfaceIds?': [
        'NetworkInterfaceIdsSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>The IDs of the elastic network interfaces from which a specific file system is accessible. The elastic network interface is automatically created in the same virtual private cloud (VPC) that the Amazon FSx file system was created in. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html">Elastic Network Interfaces</a> in the <i>Amazon EC2 User Guide.</i> </p> <p>For an Amazon FSx for Windows File Server file system, you can have one network interface ID. For an Amazon FSx for Lustre file system, you can have more than one.</p>',
        ],
      ],
      'DNSName?': [
        'DNSNameSchema',
        '&',
        ['unknown', '@', 'The Domain Name System (DNS) name for the file system.'],
      ],
      'KmsKeyId?': [
        'KmsKeyIdSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>The ID of the Key Management Service (KMS) key used to encrypt Amazon FSx file system data. Used as follows with Amazon FSx file system types:</p> <ul> <li> <p>Amazon FSx for Lustre <code>PERSISTENT_1</code> and <code>PERSISTENT_2</code> deployment types only.</p> <p> <code>SCRATCH_1</code> and <code>SCRATCH_2</code> types are encrypted using the Amazon FSx service KMS key for your account.</p> </li> <li> <p>Amazon FSx for NetApp ONTAP</p> </li> <li> <p>Amazon FSx for OpenZFS</p> </li> <li> <p>Amazon FSx for Windows File Server</p> </li> </ul>',
        ],
      ],
      'ResourceARN?': [
        'ResourceARNSchema',
        '&',
        ['unknown', '@', 'The Amazon Resource Name (ARN) of the file system resource.'],
      ],
      'Tags?': [
        'TagsSchema',
        '&',
        [
          'unknown',
          '@',
          'The tags to associate with the file system. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html">Tagging your Amazon EC2 resources</a> in the <i>Amazon EC2 User Guide</i>.',
        ],
      ],
      'WindowsConfiguration?': [
        'WindowsFileSystemConfigurationSchema',
        '&',
        [
          'unknown',
          '@',
          'The configuration for this Amazon FSx for Windows File Server file system.',
        ],
      ],
      'LustreConfiguration?': 'LustreFileSystemConfigurationSchema',
      'AdministrativeActions?': [
        'AdministrativeActionsSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of administrative actions for the file system that are in process or waiting to be processed. Administrative actions describe changes to the Amazon FSx system that you have initiated using the <code>UpdateFileSystem</code> operation.',
        ],
      ],
      'OntapConfiguration?': [
        'OntapFileSystemConfigurationSchema',
        '&',
        ['unknown', '@', 'The configuration for this Amazon FSx for NetApp ONTAP file system.'],
      ],
      'FileSystemTypeVersion?': [
        'FileSystemTypeVersionSchema',
        '&',
        [
          'unknown',
          '@',
          'The Lustre version of the Amazon FSx for Lustre file system, either <code>2.10</code> or <code>2.12</code>.',
        ],
      ],
      'OpenZFSConfiguration?': [
        'OpenZFSFileSystemConfigurationSchema',
        '&',
        ['unknown', '@', 'The configuration for this Amazon FSx for OpenZFS file system.'],
      ],
    },
    '@',
    'A description of a specific Amazon FSx file system.',
  ],
  SnapshotSchema: [
    {
      'ResourceARN?': 'ResourceARNSchema',
      'SnapshotId?': ['SnapshotIdSchema', '&', ['unknown', '@', 'The ID of the snapshot.']],
      'Name?': ['SnapshotNameSchema', '&', ['unknown', '@', 'The name of the snapshot.']],
      'VolumeId?': [
        'VolumeIdSchema',
        '&',
        ['unknown', '@', 'The ID of the volume that the snapshot is of.'],
      ],
      'CreationTime?': 'CreationTimeSchema',
      'Lifecycle?': [
        'SnapshotLifecycleSchema',
        '&',
        [
          'unknown',
          '@',
          "<p>The lifecycle status of the snapshot.</p> <ul> <li> <p> <code>PENDING</code> - Amazon FSx hasn't started creating the snapshot.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the snapshot.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting the snapshot.</p> </li> <li> <p> <code>AVAILABLE</code> - The snapshot is fully available.</p> </li> </ul>",
        ],
      ],
      'LifecycleTransitionReason?': 'LifecycleTransitionReasonSchema',
      'Tags?': 'TagsSchema',
      'AdministrativeActions?': [
        'AdministrativeActionsSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of administrative actions for the file system that are in process or waiting to be processed. Administrative actions describe changes to the Amazon FSx system.',
        ],
      ],
    },
    '@',
    'A snapshot of an Amazon FSx for OpenZFS volume.',
  ],
  VolumeSchema: [
    {
      'CreationTime?': 'CreationTimeSchema',
      'FileSystemId?': 'FileSystemIdSchema',
      'Lifecycle?': [
        'VolumeLifecycleSchema',
        '&',
        [
          'unknown',
          '@',
          "<p>The lifecycle status of the volume.</p> <ul> <li> <p> <code>AVAILABLE</code> - The volume is fully available for use.</p> </li> <li> <p> <code>CREATED</code> - The volume has been created.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the new volume.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting an existing volume.</p> </li> <li> <p> <code>FAILED</code> - Amazon FSx was unable to create the volume.</p> </li> <li> <p> <code>MISCONFIGURED</code> - The volume is in a failed but recoverable state.</p> </li> <li> <p> <code>PENDING</code> - Amazon FSx hasn't started creating the volume.</p> </li> </ul>",
        ],
      ],
      'Name?': ['VolumeNameSchema', '&', ['unknown', '@', 'The name of the volume.']],
      'OntapConfiguration?': 'OntapVolumeConfigurationSchema',
      'ResourceARN?': 'ResourceARNSchema',
      'Tags?': 'TagsSchema',
      'VolumeId?': [
        'VolumeIdSchema',
        '&',
        ['unknown', '@', 'The system-generated, unique ID of the volume.'],
      ],
      'VolumeType?': ['VolumeTypeSchema', '&', ['unknown', '@', 'The type of the volume.']],
      'LifecycleTransitionReason?': [
        'LifecycleTransitionReasonSchema',
        '&',
        ['unknown', '@', 'The reason why the volume lifecycle status changed.'],
      ],
      'AdministrativeActions?': [
        'AdministrativeActionsSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of administrative actions for the volume that are in process or waiting to be processed. Administrative actions describe changes to the volume that you have initiated using the <code>UpdateVolume</code> action.',
        ],
      ],
      'OpenZFSConfiguration?': [
        'OpenZFSVolumeConfigurationSchema',
        '&',
        ['unknown', '@', 'The configuration of an Amazon FSx for OpenZFS volume.'],
      ],
    },
    '@',
    'Describes an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volume.',
  ],
  AdministrativeActionSchema: [
    {
      'AdministrativeActionType?': 'AdministrativeActionTypeSchema',
      'ProgressPercent?': [
        'ProgressPercentSchema',
        '&',
        [
          'unknown',
          '@',
          'The percentage-complete status of a <code>STORAGE_OPTIMIZATION</code> administrative action. Does not apply to any other administrative action type.',
        ],
      ],
      'RequestTime?': [
        'RequestTimeSchema',
        '&',
        ['unknown', '@', 'The time that the administrative action request was received.'],
      ],
      'Status?': [
        'StatusSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>Describes the status of the administrative action, as follows:</p> <ul> <li> <p> <code>FAILED</code> - Amazon FSx failed to process the administrative action successfully.</p> </li> <li> <p> <code>IN_PROGRESS</code> - Amazon FSx is processing the administrative action.</p> </li> <li> <p> <code>PENDING</code> - Amazon FSx is waiting to process the administrative action.</p> </li> <li> <p> <code>COMPLETED</code> - Amazon FSx has finished processing the administrative task.</p> </li> <li> <p> <code>UPDATED_OPTIMIZING</code> - For a storage-capacity increase update, Amazon FSx has updated the file system with the new storage capacity, and is now performing the storage-optimization process. </p> </li> </ul>',
        ],
      ],
      'TargetFileSystemValues?': [
        'FileSystemSchema',
        '&',
        [
          'unknown',
          '@',
          'Describes the target value for the administration action, provided in the <code>UpdateFileSystem</code> operation. Returned for <code>FILE_SYSTEM_UPDATE</code> administrative actions. ',
        ],
      ],
      'FailureDetails?': 'AdministrativeActionFailureDetailsSchema',
      'TargetVolumeValues?': 'VolumeSchema',
      'TargetSnapshotValues?': 'SnapshotSchema',
    },
    '@',
    'Describes a specific Amazon FSx administrative action for the current Windows, Lustre, or OpenZFS file system.',
  ],
}).export().FileSystemSchema

export type FileSystem = typeof FileSystemSchema.infer

export const AdministrativeActionsSchema = scope({
  AWSAccountIdSchema: AWSAccountIdSchema,
  CreationTimeSchema: CreationTimeSchema,
  FileSystemIdSchema: FileSystemIdSchema,
  FileSystemTypeSchema: FileSystemTypeSchema,
  FileSystemLifecycleSchema: FileSystemLifecycleSchema,
  FileSystemFailureDetailsSchema: FileSystemFailureDetailsSchema,
  StorageCapacitySchema: StorageCapacitySchema,
  StorageTypeSchema: StorageTypeSchema,
  VpcIdSchema: VpcIdSchema,
  SubnetIdsSchema: SubnetIdsSchema,
  NetworkInterfaceIdsSchema: NetworkInterfaceIdsSchema,
  DNSNameSchema: DNSNameSchema,
  KmsKeyIdSchema: KmsKeyIdSchema,
  ResourceARNSchema: ResourceARNSchema,
  TagsSchema: TagsSchema,
  WindowsFileSystemConfigurationSchema: WindowsFileSystemConfigurationSchema,
  LustreFileSystemConfigurationSchema: LustreFileSystemConfigurationSchema,
  OntapFileSystemConfigurationSchema: OntapFileSystemConfigurationSchema,
  FileSystemTypeVersionSchema: FileSystemTypeVersionSchema,
  OpenZFSFileSystemConfigurationSchema: OpenZFSFileSystemConfigurationSchema,
  AdministrativeActionTypeSchema: AdministrativeActionTypeSchema,
  ProgressPercentSchema: ProgressPercentSchema,
  RequestTimeSchema: RequestTimeSchema,
  StatusSchema: StatusSchema,
  AdministrativeActionFailureDetailsSchema: AdministrativeActionFailureDetailsSchema,
  VolumeLifecycleSchema: VolumeLifecycleSchema,
  VolumeNameSchema: VolumeNameSchema,
  OntapVolumeConfigurationSchema: OntapVolumeConfigurationSchema,
  VolumeIdSchema: VolumeIdSchema,
  VolumeTypeSchema: VolumeTypeSchema,
  LifecycleTransitionReasonSchema: LifecycleTransitionReasonSchema,
  OpenZFSVolumeConfigurationSchema: OpenZFSVolumeConfigurationSchema,
  SnapshotIdSchema: SnapshotIdSchema,
  SnapshotNameSchema: SnapshotNameSchema,
  SnapshotLifecycleSchema: SnapshotLifecycleSchema,
  AdministrativeActionsSchema: ['AdministrativeActionSchema[]', '&', 'unknown[] <= 50'],
  FileSystemSchema: [
    {
      'OwnerId?': [
        'AWSAccountIdSchema',
        '&',
        [
          'unknown',
          '@',
          'The Amazon Web Services account that created the file system. If the file system was created by a user in IAM Identity Center, the Amazon Web Services account to which the IAM user belongs is the owner.',
        ],
      ],
      'CreationTime?': [
        'CreationTimeSchema',
        '&',
        [
          'unknown',
          '@',
          'The time that the file system was created, in seconds (since 1970-01-01T00:00:00Z), also known as Unix time.',
        ],
      ],
      'FileSystemId?': [
        'FileSystemIdSchema',
        '&',
        ['unknown', '@', 'The system-generated, unique 17-digit ID of the file system.'],
      ],
      'FileSystemType?': [
        'FileSystemTypeSchema',
        '&',
        [
          'unknown',
          '@',
          'The type of Amazon FSx file system, which can be <code>LUSTRE</code>, <code>WINDOWS</code>, <code>ONTAP</code>, or <code>OPENZFS</code>.',
        ],
      ],
      'Lifecycle?': [
        'FileSystemLifecycleSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>The lifecycle status of the file system. The following are the possible values and what they mean:</p> <ul> <li> <p> <code>AVAILABLE</code> - The file system is in a healthy state, and is reachable and available for use.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the new file system.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting an existing file system.</p> </li> <li> <p> <code>FAILED</code> - An existing file system has experienced an unrecoverable failure. When creating a new file system, Amazon FSx was unable to create the file system.</p> </li> <li> <p> <code>MISCONFIGURED</code> - The file system is in a failed but recoverable state.</p> </li> <li> <p> <code>MISCONFIGURED_UNAVAILABLE</code> - (Amazon FSx for Windows File Server only) The file system is currently unavailable due to a change in your Active Directory configuration.</p> </li> <li> <p> <code>UPDATING</code> - The file system is undergoing a customer-initiated update.</p> </li> </ul>',
        ],
      ],
      'FailureDetails?': 'FileSystemFailureDetailsSchema',
      'StorageCapacity?': [
        'StorageCapacitySchema',
        '&',
        ['unknown', '@', 'The storage capacity of the file system in gibibytes (GiB).'],
      ],
      'StorageType?': [
        'StorageTypeSchema',
        '&',
        [
          'unknown',
          '@',
          'The type of storage the file system is using. If set to <code>SSD</code>, the file system uses solid state drive storage. If set to <code>HDD</code>, the file system uses hard disk drive storage. ',
        ],
      ],
      'VpcId?': [
        'VpcIdSchema',
        '&',
        ['unknown', '@', 'The ID of the primary virtual private cloud (VPC) for the file system.'],
      ],
      'SubnetIds?': [
        'SubnetIdsSchema',
        '&',
        [
          'unknown',
          '@',
          "<p>Specifies the IDs of the subnets that the file system is accessible from. For the Amazon FSx Windows and ONTAP <code>MULTI_AZ_1</code> file system deployment type, there are two subnet IDs, one for the preferred file server and one for the standby file server. The preferred file server subnet identified in the <code>PreferredSubnetID</code> property. All other file systems have only one subnet ID.</p> <p>For FSx for Lustre file systems, and Single-AZ Windows file systems, this is the ID of the subnet that contains the file system's endpoint. For <code>MULTI_AZ_1</code> Windows and ONTAP file systems, the file system endpoint is available in the <code>PreferredSubnetID</code>.</p>",
        ],
      ],
      'NetworkInterfaceIds?': [
        'NetworkInterfaceIdsSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>The IDs of the elastic network interfaces from which a specific file system is accessible. The elastic network interface is automatically created in the same virtual private cloud (VPC) that the Amazon FSx file system was created in. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html">Elastic Network Interfaces</a> in the <i>Amazon EC2 User Guide.</i> </p> <p>For an Amazon FSx for Windows File Server file system, you can have one network interface ID. For an Amazon FSx for Lustre file system, you can have more than one.</p>',
        ],
      ],
      'DNSName?': [
        'DNSNameSchema',
        '&',
        ['unknown', '@', 'The Domain Name System (DNS) name for the file system.'],
      ],
      'KmsKeyId?': [
        'KmsKeyIdSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>The ID of the Key Management Service (KMS) key used to encrypt Amazon FSx file system data. Used as follows with Amazon FSx file system types:</p> <ul> <li> <p>Amazon FSx for Lustre <code>PERSISTENT_1</code> and <code>PERSISTENT_2</code> deployment types only.</p> <p> <code>SCRATCH_1</code> and <code>SCRATCH_2</code> types are encrypted using the Amazon FSx service KMS key for your account.</p> </li> <li> <p>Amazon FSx for NetApp ONTAP</p> </li> <li> <p>Amazon FSx for OpenZFS</p> </li> <li> <p>Amazon FSx for Windows File Server</p> </li> </ul>',
        ],
      ],
      'ResourceARN?': [
        'ResourceARNSchema',
        '&',
        ['unknown', '@', 'The Amazon Resource Name (ARN) of the file system resource.'],
      ],
      'Tags?': [
        'TagsSchema',
        '&',
        [
          'unknown',
          '@',
          'The tags to associate with the file system. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html">Tagging your Amazon EC2 resources</a> in the <i>Amazon EC2 User Guide</i>.',
        ],
      ],
      'WindowsConfiguration?': [
        'WindowsFileSystemConfigurationSchema',
        '&',
        [
          'unknown',
          '@',
          'The configuration for this Amazon FSx for Windows File Server file system.',
        ],
      ],
      'LustreConfiguration?': 'LustreFileSystemConfigurationSchema',
      'AdministrativeActions?': [
        'AdministrativeActionsSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of administrative actions for the file system that are in process or waiting to be processed. Administrative actions describe changes to the Amazon FSx system that you have initiated using the <code>UpdateFileSystem</code> operation.',
        ],
      ],
      'OntapConfiguration?': [
        'OntapFileSystemConfigurationSchema',
        '&',
        ['unknown', '@', 'The configuration for this Amazon FSx for NetApp ONTAP file system.'],
      ],
      'FileSystemTypeVersion?': [
        'FileSystemTypeVersionSchema',
        '&',
        [
          'unknown',
          '@',
          'The Lustre version of the Amazon FSx for Lustre file system, either <code>2.10</code> or <code>2.12</code>.',
        ],
      ],
      'OpenZFSConfiguration?': [
        'OpenZFSFileSystemConfigurationSchema',
        '&',
        ['unknown', '@', 'The configuration for this Amazon FSx for OpenZFS file system.'],
      ],
    },
    '@',
    'A description of a specific Amazon FSx file system.',
  ],
  SnapshotSchema: [
    {
      'ResourceARN?': 'ResourceARNSchema',
      'SnapshotId?': ['SnapshotIdSchema', '&', ['unknown', '@', 'The ID of the snapshot.']],
      'Name?': ['SnapshotNameSchema', '&', ['unknown', '@', 'The name of the snapshot.']],
      'VolumeId?': [
        'VolumeIdSchema',
        '&',
        ['unknown', '@', 'The ID of the volume that the snapshot is of.'],
      ],
      'CreationTime?': 'CreationTimeSchema',
      'Lifecycle?': [
        'SnapshotLifecycleSchema',
        '&',
        [
          'unknown',
          '@',
          "<p>The lifecycle status of the snapshot.</p> <ul> <li> <p> <code>PENDING</code> - Amazon FSx hasn't started creating the snapshot.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the snapshot.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting the snapshot.</p> </li> <li> <p> <code>AVAILABLE</code> - The snapshot is fully available.</p> </li> </ul>",
        ],
      ],
      'LifecycleTransitionReason?': 'LifecycleTransitionReasonSchema',
      'Tags?': 'TagsSchema',
      'AdministrativeActions?': [
        'AdministrativeActionsSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of administrative actions for the file system that are in process or waiting to be processed. Administrative actions describe changes to the Amazon FSx system.',
        ],
      ],
    },
    '@',
    'A snapshot of an Amazon FSx for OpenZFS volume.',
  ],
  VolumeSchema: [
    {
      'CreationTime?': 'CreationTimeSchema',
      'FileSystemId?': 'FileSystemIdSchema',
      'Lifecycle?': [
        'VolumeLifecycleSchema',
        '&',
        [
          'unknown',
          '@',
          "<p>The lifecycle status of the volume.</p> <ul> <li> <p> <code>AVAILABLE</code> - The volume is fully available for use.</p> </li> <li> <p> <code>CREATED</code> - The volume has been created.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the new volume.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting an existing volume.</p> </li> <li> <p> <code>FAILED</code> - Amazon FSx was unable to create the volume.</p> </li> <li> <p> <code>MISCONFIGURED</code> - The volume is in a failed but recoverable state.</p> </li> <li> <p> <code>PENDING</code> - Amazon FSx hasn't started creating the volume.</p> </li> </ul>",
        ],
      ],
      'Name?': ['VolumeNameSchema', '&', ['unknown', '@', 'The name of the volume.']],
      'OntapConfiguration?': 'OntapVolumeConfigurationSchema',
      'ResourceARN?': 'ResourceARNSchema',
      'Tags?': 'TagsSchema',
      'VolumeId?': [
        'VolumeIdSchema',
        '&',
        ['unknown', '@', 'The system-generated, unique ID of the volume.'],
      ],
      'VolumeType?': ['VolumeTypeSchema', '&', ['unknown', '@', 'The type of the volume.']],
      'LifecycleTransitionReason?': [
        'LifecycleTransitionReasonSchema',
        '&',
        ['unknown', '@', 'The reason why the volume lifecycle status changed.'],
      ],
      'AdministrativeActions?': [
        'AdministrativeActionsSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of administrative actions for the volume that are in process or waiting to be processed. Administrative actions describe changes to the volume that you have initiated using the <code>UpdateVolume</code> action.',
        ],
      ],
      'OpenZFSConfiguration?': [
        'OpenZFSVolumeConfigurationSchema',
        '&',
        ['unknown', '@', 'The configuration of an Amazon FSx for OpenZFS volume.'],
      ],
    },
    '@',
    'Describes an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volume.',
  ],
  AdministrativeActionSchema: [
    {
      'AdministrativeActionType?': 'AdministrativeActionTypeSchema',
      'ProgressPercent?': [
        'ProgressPercentSchema',
        '&',
        [
          'unknown',
          '@',
          'The percentage-complete status of a <code>STORAGE_OPTIMIZATION</code> administrative action. Does not apply to any other administrative action type.',
        ],
      ],
      'RequestTime?': [
        'RequestTimeSchema',
        '&',
        ['unknown', '@', 'The time that the administrative action request was received.'],
      ],
      'Status?': [
        'StatusSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>Describes the status of the administrative action, as follows:</p> <ul> <li> <p> <code>FAILED</code> - Amazon FSx failed to process the administrative action successfully.</p> </li> <li> <p> <code>IN_PROGRESS</code> - Amazon FSx is processing the administrative action.</p> </li> <li> <p> <code>PENDING</code> - Amazon FSx is waiting to process the administrative action.</p> </li> <li> <p> <code>COMPLETED</code> - Amazon FSx has finished processing the administrative task.</p> </li> <li> <p> <code>UPDATED_OPTIMIZING</code> - For a storage-capacity increase update, Amazon FSx has updated the file system with the new storage capacity, and is now performing the storage-optimization process. </p> </li> </ul>',
        ],
      ],
      'TargetFileSystemValues?': [
        'FileSystemSchema',
        '&',
        [
          'unknown',
          '@',
          'Describes the target value for the administration action, provided in the <code>UpdateFileSystem</code> operation. Returned for <code>FILE_SYSTEM_UPDATE</code> administrative actions. ',
        ],
      ],
      'FailureDetails?': 'AdministrativeActionFailureDetailsSchema',
      'TargetVolumeValues?': 'VolumeSchema',
      'TargetSnapshotValues?': 'SnapshotSchema',
    },
    '@',
    'Describes a specific Amazon FSx administrative action for the current Windows, Lustre, or OpenZFS file system.',
  ],
}).export().AdministrativeActionsSchema

export type AdministrativeActions = typeof AdministrativeActionsSchema.infer

export const AdministrativeActionSchema = scope({
  AWSAccountIdSchema: AWSAccountIdSchema,
  CreationTimeSchema: CreationTimeSchema,
  FileSystemIdSchema: FileSystemIdSchema,
  FileSystemTypeSchema: FileSystemTypeSchema,
  FileSystemLifecycleSchema: FileSystemLifecycleSchema,
  FileSystemFailureDetailsSchema: FileSystemFailureDetailsSchema,
  StorageCapacitySchema: StorageCapacitySchema,
  StorageTypeSchema: StorageTypeSchema,
  VpcIdSchema: VpcIdSchema,
  SubnetIdsSchema: SubnetIdsSchema,
  NetworkInterfaceIdsSchema: NetworkInterfaceIdsSchema,
  DNSNameSchema: DNSNameSchema,
  KmsKeyIdSchema: KmsKeyIdSchema,
  ResourceARNSchema: ResourceARNSchema,
  TagsSchema: TagsSchema,
  WindowsFileSystemConfigurationSchema: WindowsFileSystemConfigurationSchema,
  LustreFileSystemConfigurationSchema: LustreFileSystemConfigurationSchema,
  OntapFileSystemConfigurationSchema: OntapFileSystemConfigurationSchema,
  FileSystemTypeVersionSchema: FileSystemTypeVersionSchema,
  OpenZFSFileSystemConfigurationSchema: OpenZFSFileSystemConfigurationSchema,
  AdministrativeActionTypeSchema: AdministrativeActionTypeSchema,
  ProgressPercentSchema: ProgressPercentSchema,
  RequestTimeSchema: RequestTimeSchema,
  StatusSchema: StatusSchema,
  AdministrativeActionFailureDetailsSchema: AdministrativeActionFailureDetailsSchema,
  VolumeLifecycleSchema: VolumeLifecycleSchema,
  VolumeNameSchema: VolumeNameSchema,
  OntapVolumeConfigurationSchema: OntapVolumeConfigurationSchema,
  VolumeIdSchema: VolumeIdSchema,
  VolumeTypeSchema: VolumeTypeSchema,
  LifecycleTransitionReasonSchema: LifecycleTransitionReasonSchema,
  OpenZFSVolumeConfigurationSchema: OpenZFSVolumeConfigurationSchema,
  SnapshotIdSchema: SnapshotIdSchema,
  SnapshotNameSchema: SnapshotNameSchema,
  SnapshotLifecycleSchema: SnapshotLifecycleSchema,
  AdministrativeActionsSchema: ['AdministrativeActionSchema[]', '&', 'unknown[] <= 50'],
  FileSystemSchema: [
    {
      'OwnerId?': [
        'AWSAccountIdSchema',
        '&',
        [
          'unknown',
          '@',
          'The Amazon Web Services account that created the file system. If the file system was created by a user in IAM Identity Center, the Amazon Web Services account to which the IAM user belongs is the owner.',
        ],
      ],
      'CreationTime?': [
        'CreationTimeSchema',
        '&',
        [
          'unknown',
          '@',
          'The time that the file system was created, in seconds (since 1970-01-01T00:00:00Z), also known as Unix time.',
        ],
      ],
      'FileSystemId?': [
        'FileSystemIdSchema',
        '&',
        ['unknown', '@', 'The system-generated, unique 17-digit ID of the file system.'],
      ],
      'FileSystemType?': [
        'FileSystemTypeSchema',
        '&',
        [
          'unknown',
          '@',
          'The type of Amazon FSx file system, which can be <code>LUSTRE</code>, <code>WINDOWS</code>, <code>ONTAP</code>, or <code>OPENZFS</code>.',
        ],
      ],
      'Lifecycle?': [
        'FileSystemLifecycleSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>The lifecycle status of the file system. The following are the possible values and what they mean:</p> <ul> <li> <p> <code>AVAILABLE</code> - The file system is in a healthy state, and is reachable and available for use.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the new file system.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting an existing file system.</p> </li> <li> <p> <code>FAILED</code> - An existing file system has experienced an unrecoverable failure. When creating a new file system, Amazon FSx was unable to create the file system.</p> </li> <li> <p> <code>MISCONFIGURED</code> - The file system is in a failed but recoverable state.</p> </li> <li> <p> <code>MISCONFIGURED_UNAVAILABLE</code> - (Amazon FSx for Windows File Server only) The file system is currently unavailable due to a change in your Active Directory configuration.</p> </li> <li> <p> <code>UPDATING</code> - The file system is undergoing a customer-initiated update.</p> </li> </ul>',
        ],
      ],
      'FailureDetails?': 'FileSystemFailureDetailsSchema',
      'StorageCapacity?': [
        'StorageCapacitySchema',
        '&',
        ['unknown', '@', 'The storage capacity of the file system in gibibytes (GiB).'],
      ],
      'StorageType?': [
        'StorageTypeSchema',
        '&',
        [
          'unknown',
          '@',
          'The type of storage the file system is using. If set to <code>SSD</code>, the file system uses solid state drive storage. If set to <code>HDD</code>, the file system uses hard disk drive storage. ',
        ],
      ],
      'VpcId?': [
        'VpcIdSchema',
        '&',
        ['unknown', '@', 'The ID of the primary virtual private cloud (VPC) for the file system.'],
      ],
      'SubnetIds?': [
        'SubnetIdsSchema',
        '&',
        [
          'unknown',
          '@',
          "<p>Specifies the IDs of the subnets that the file system is accessible from. For the Amazon FSx Windows and ONTAP <code>MULTI_AZ_1</code> file system deployment type, there are two subnet IDs, one for the preferred file server and one for the standby file server. The preferred file server subnet identified in the <code>PreferredSubnetID</code> property. All other file systems have only one subnet ID.</p> <p>For FSx for Lustre file systems, and Single-AZ Windows file systems, this is the ID of the subnet that contains the file system's endpoint. For <code>MULTI_AZ_1</code> Windows and ONTAP file systems, the file system endpoint is available in the <code>PreferredSubnetID</code>.</p>",
        ],
      ],
      'NetworkInterfaceIds?': [
        'NetworkInterfaceIdsSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>The IDs of the elastic network interfaces from which a specific file system is accessible. The elastic network interface is automatically created in the same virtual private cloud (VPC) that the Amazon FSx file system was created in. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html">Elastic Network Interfaces</a> in the <i>Amazon EC2 User Guide.</i> </p> <p>For an Amazon FSx for Windows File Server file system, you can have one network interface ID. For an Amazon FSx for Lustre file system, you can have more than one.</p>',
        ],
      ],
      'DNSName?': [
        'DNSNameSchema',
        '&',
        ['unknown', '@', 'The Domain Name System (DNS) name for the file system.'],
      ],
      'KmsKeyId?': [
        'KmsKeyIdSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>The ID of the Key Management Service (KMS) key used to encrypt Amazon FSx file system data. Used as follows with Amazon FSx file system types:</p> <ul> <li> <p>Amazon FSx for Lustre <code>PERSISTENT_1</code> and <code>PERSISTENT_2</code> deployment types only.</p> <p> <code>SCRATCH_1</code> and <code>SCRATCH_2</code> types are encrypted using the Amazon FSx service KMS key for your account.</p> </li> <li> <p>Amazon FSx for NetApp ONTAP</p> </li> <li> <p>Amazon FSx for OpenZFS</p> </li> <li> <p>Amazon FSx for Windows File Server</p> </li> </ul>',
        ],
      ],
      'ResourceARN?': [
        'ResourceARNSchema',
        '&',
        ['unknown', '@', 'The Amazon Resource Name (ARN) of the file system resource.'],
      ],
      'Tags?': [
        'TagsSchema',
        '&',
        [
          'unknown',
          '@',
          'The tags to associate with the file system. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html">Tagging your Amazon EC2 resources</a> in the <i>Amazon EC2 User Guide</i>.',
        ],
      ],
      'WindowsConfiguration?': [
        'WindowsFileSystemConfigurationSchema',
        '&',
        [
          'unknown',
          '@',
          'The configuration for this Amazon FSx for Windows File Server file system.',
        ],
      ],
      'LustreConfiguration?': 'LustreFileSystemConfigurationSchema',
      'AdministrativeActions?': [
        'AdministrativeActionsSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of administrative actions for the file system that are in process or waiting to be processed. Administrative actions describe changes to the Amazon FSx system that you have initiated using the <code>UpdateFileSystem</code> operation.',
        ],
      ],
      'OntapConfiguration?': [
        'OntapFileSystemConfigurationSchema',
        '&',
        ['unknown', '@', 'The configuration for this Amazon FSx for NetApp ONTAP file system.'],
      ],
      'FileSystemTypeVersion?': [
        'FileSystemTypeVersionSchema',
        '&',
        [
          'unknown',
          '@',
          'The Lustre version of the Amazon FSx for Lustre file system, either <code>2.10</code> or <code>2.12</code>.',
        ],
      ],
      'OpenZFSConfiguration?': [
        'OpenZFSFileSystemConfigurationSchema',
        '&',
        ['unknown', '@', 'The configuration for this Amazon FSx for OpenZFS file system.'],
      ],
    },
    '@',
    'A description of a specific Amazon FSx file system.',
  ],
  SnapshotSchema: [
    {
      'ResourceARN?': 'ResourceARNSchema',
      'SnapshotId?': ['SnapshotIdSchema', '&', ['unknown', '@', 'The ID of the snapshot.']],
      'Name?': ['SnapshotNameSchema', '&', ['unknown', '@', 'The name of the snapshot.']],
      'VolumeId?': [
        'VolumeIdSchema',
        '&',
        ['unknown', '@', 'The ID of the volume that the snapshot is of.'],
      ],
      'CreationTime?': 'CreationTimeSchema',
      'Lifecycle?': [
        'SnapshotLifecycleSchema',
        '&',
        [
          'unknown',
          '@',
          "<p>The lifecycle status of the snapshot.</p> <ul> <li> <p> <code>PENDING</code> - Amazon FSx hasn't started creating the snapshot.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the snapshot.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting the snapshot.</p> </li> <li> <p> <code>AVAILABLE</code> - The snapshot is fully available.</p> </li> </ul>",
        ],
      ],
      'LifecycleTransitionReason?': 'LifecycleTransitionReasonSchema',
      'Tags?': 'TagsSchema',
      'AdministrativeActions?': [
        'AdministrativeActionsSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of administrative actions for the file system that are in process or waiting to be processed. Administrative actions describe changes to the Amazon FSx system.',
        ],
      ],
    },
    '@',
    'A snapshot of an Amazon FSx for OpenZFS volume.',
  ],
  VolumeSchema: [
    {
      'CreationTime?': 'CreationTimeSchema',
      'FileSystemId?': 'FileSystemIdSchema',
      'Lifecycle?': [
        'VolumeLifecycleSchema',
        '&',
        [
          'unknown',
          '@',
          "<p>The lifecycle status of the volume.</p> <ul> <li> <p> <code>AVAILABLE</code> - The volume is fully available for use.</p> </li> <li> <p> <code>CREATED</code> - The volume has been created.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the new volume.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting an existing volume.</p> </li> <li> <p> <code>FAILED</code> - Amazon FSx was unable to create the volume.</p> </li> <li> <p> <code>MISCONFIGURED</code> - The volume is in a failed but recoverable state.</p> </li> <li> <p> <code>PENDING</code> - Amazon FSx hasn't started creating the volume.</p> </li> </ul>",
        ],
      ],
      'Name?': ['VolumeNameSchema', '&', ['unknown', '@', 'The name of the volume.']],
      'OntapConfiguration?': 'OntapVolumeConfigurationSchema',
      'ResourceARN?': 'ResourceARNSchema',
      'Tags?': 'TagsSchema',
      'VolumeId?': [
        'VolumeIdSchema',
        '&',
        ['unknown', '@', 'The system-generated, unique ID of the volume.'],
      ],
      'VolumeType?': ['VolumeTypeSchema', '&', ['unknown', '@', 'The type of the volume.']],
      'LifecycleTransitionReason?': [
        'LifecycleTransitionReasonSchema',
        '&',
        ['unknown', '@', 'The reason why the volume lifecycle status changed.'],
      ],
      'AdministrativeActions?': [
        'AdministrativeActionsSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of administrative actions for the volume that are in process or waiting to be processed. Administrative actions describe changes to the volume that you have initiated using the <code>UpdateVolume</code> action.',
        ],
      ],
      'OpenZFSConfiguration?': [
        'OpenZFSVolumeConfigurationSchema',
        '&',
        ['unknown', '@', 'The configuration of an Amazon FSx for OpenZFS volume.'],
      ],
    },
    '@',
    'Describes an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volume.',
  ],
  AdministrativeActionSchema: [
    {
      'AdministrativeActionType?': 'AdministrativeActionTypeSchema',
      'ProgressPercent?': [
        'ProgressPercentSchema',
        '&',
        [
          'unknown',
          '@',
          'The percentage-complete status of a <code>STORAGE_OPTIMIZATION</code> administrative action. Does not apply to any other administrative action type.',
        ],
      ],
      'RequestTime?': [
        'RequestTimeSchema',
        '&',
        ['unknown', '@', 'The time that the administrative action request was received.'],
      ],
      'Status?': [
        'StatusSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>Describes the status of the administrative action, as follows:</p> <ul> <li> <p> <code>FAILED</code> - Amazon FSx failed to process the administrative action successfully.</p> </li> <li> <p> <code>IN_PROGRESS</code> - Amazon FSx is processing the administrative action.</p> </li> <li> <p> <code>PENDING</code> - Amazon FSx is waiting to process the administrative action.</p> </li> <li> <p> <code>COMPLETED</code> - Amazon FSx has finished processing the administrative task.</p> </li> <li> <p> <code>UPDATED_OPTIMIZING</code> - For a storage-capacity increase update, Amazon FSx has updated the file system with the new storage capacity, and is now performing the storage-optimization process. </p> </li> </ul>',
        ],
      ],
      'TargetFileSystemValues?': [
        'FileSystemSchema',
        '&',
        [
          'unknown',
          '@',
          'Describes the target value for the administration action, provided in the <code>UpdateFileSystem</code> operation. Returned for <code>FILE_SYSTEM_UPDATE</code> administrative actions. ',
        ],
      ],
      'FailureDetails?': 'AdministrativeActionFailureDetailsSchema',
      'TargetVolumeValues?': 'VolumeSchema',
      'TargetSnapshotValues?': 'SnapshotSchema',
    },
    '@',
    'Describes a specific Amazon FSx administrative action for the current Windows, Lustre, or OpenZFS file system.',
  ],
}).export().AdministrativeActionSchema

export type AdministrativeAction = typeof AdministrativeActionSchema.infer

export const VolumeSchema = scope({
  AWSAccountIdSchema: AWSAccountIdSchema,
  CreationTimeSchema: CreationTimeSchema,
  FileSystemIdSchema: FileSystemIdSchema,
  FileSystemTypeSchema: FileSystemTypeSchema,
  FileSystemLifecycleSchema: FileSystemLifecycleSchema,
  FileSystemFailureDetailsSchema: FileSystemFailureDetailsSchema,
  StorageCapacitySchema: StorageCapacitySchema,
  StorageTypeSchema: StorageTypeSchema,
  VpcIdSchema: VpcIdSchema,
  SubnetIdsSchema: SubnetIdsSchema,
  NetworkInterfaceIdsSchema: NetworkInterfaceIdsSchema,
  DNSNameSchema: DNSNameSchema,
  KmsKeyIdSchema: KmsKeyIdSchema,
  ResourceARNSchema: ResourceARNSchema,
  TagsSchema: TagsSchema,
  WindowsFileSystemConfigurationSchema: WindowsFileSystemConfigurationSchema,
  LustreFileSystemConfigurationSchema: LustreFileSystemConfigurationSchema,
  OntapFileSystemConfigurationSchema: OntapFileSystemConfigurationSchema,
  FileSystemTypeVersionSchema: FileSystemTypeVersionSchema,
  OpenZFSFileSystemConfigurationSchema: OpenZFSFileSystemConfigurationSchema,
  AdministrativeActionTypeSchema: AdministrativeActionTypeSchema,
  ProgressPercentSchema: ProgressPercentSchema,
  RequestTimeSchema: RequestTimeSchema,
  StatusSchema: StatusSchema,
  AdministrativeActionFailureDetailsSchema: AdministrativeActionFailureDetailsSchema,
  VolumeLifecycleSchema: VolumeLifecycleSchema,
  VolumeNameSchema: VolumeNameSchema,
  OntapVolumeConfigurationSchema: OntapVolumeConfigurationSchema,
  VolumeIdSchema: VolumeIdSchema,
  VolumeTypeSchema: VolumeTypeSchema,
  LifecycleTransitionReasonSchema: LifecycleTransitionReasonSchema,
  OpenZFSVolumeConfigurationSchema: OpenZFSVolumeConfigurationSchema,
  SnapshotIdSchema: SnapshotIdSchema,
  SnapshotNameSchema: SnapshotNameSchema,
  SnapshotLifecycleSchema: SnapshotLifecycleSchema,
  AdministrativeActionsSchema: ['AdministrativeActionSchema[]', '&', 'unknown[] <= 50'],
  FileSystemSchema: [
    {
      'OwnerId?': [
        'AWSAccountIdSchema',
        '&',
        [
          'unknown',
          '@',
          'The Amazon Web Services account that created the file system. If the file system was created by a user in IAM Identity Center, the Amazon Web Services account to which the IAM user belongs is the owner.',
        ],
      ],
      'CreationTime?': [
        'CreationTimeSchema',
        '&',
        [
          'unknown',
          '@',
          'The time that the file system was created, in seconds (since 1970-01-01T00:00:00Z), also known as Unix time.',
        ],
      ],
      'FileSystemId?': [
        'FileSystemIdSchema',
        '&',
        ['unknown', '@', 'The system-generated, unique 17-digit ID of the file system.'],
      ],
      'FileSystemType?': [
        'FileSystemTypeSchema',
        '&',
        [
          'unknown',
          '@',
          'The type of Amazon FSx file system, which can be <code>LUSTRE</code>, <code>WINDOWS</code>, <code>ONTAP</code>, or <code>OPENZFS</code>.',
        ],
      ],
      'Lifecycle?': [
        'FileSystemLifecycleSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>The lifecycle status of the file system. The following are the possible values and what they mean:</p> <ul> <li> <p> <code>AVAILABLE</code> - The file system is in a healthy state, and is reachable and available for use.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the new file system.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting an existing file system.</p> </li> <li> <p> <code>FAILED</code> - An existing file system has experienced an unrecoverable failure. When creating a new file system, Amazon FSx was unable to create the file system.</p> </li> <li> <p> <code>MISCONFIGURED</code> - The file system is in a failed but recoverable state.</p> </li> <li> <p> <code>MISCONFIGURED_UNAVAILABLE</code> - (Amazon FSx for Windows File Server only) The file system is currently unavailable due to a change in your Active Directory configuration.</p> </li> <li> <p> <code>UPDATING</code> - The file system is undergoing a customer-initiated update.</p> </li> </ul>',
        ],
      ],
      'FailureDetails?': 'FileSystemFailureDetailsSchema',
      'StorageCapacity?': [
        'StorageCapacitySchema',
        '&',
        ['unknown', '@', 'The storage capacity of the file system in gibibytes (GiB).'],
      ],
      'StorageType?': [
        'StorageTypeSchema',
        '&',
        [
          'unknown',
          '@',
          'The type of storage the file system is using. If set to <code>SSD</code>, the file system uses solid state drive storage. If set to <code>HDD</code>, the file system uses hard disk drive storage. ',
        ],
      ],
      'VpcId?': [
        'VpcIdSchema',
        '&',
        ['unknown', '@', 'The ID of the primary virtual private cloud (VPC) for the file system.'],
      ],
      'SubnetIds?': [
        'SubnetIdsSchema',
        '&',
        [
          'unknown',
          '@',
          "<p>Specifies the IDs of the subnets that the file system is accessible from. For the Amazon FSx Windows and ONTAP <code>MULTI_AZ_1</code> file system deployment type, there are two subnet IDs, one for the preferred file server and one for the standby file server. The preferred file server subnet identified in the <code>PreferredSubnetID</code> property. All other file systems have only one subnet ID.</p> <p>For FSx for Lustre file systems, and Single-AZ Windows file systems, this is the ID of the subnet that contains the file system's endpoint. For <code>MULTI_AZ_1</code> Windows and ONTAP file systems, the file system endpoint is available in the <code>PreferredSubnetID</code>.</p>",
        ],
      ],
      'NetworkInterfaceIds?': [
        'NetworkInterfaceIdsSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>The IDs of the elastic network interfaces from which a specific file system is accessible. The elastic network interface is automatically created in the same virtual private cloud (VPC) that the Amazon FSx file system was created in. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html">Elastic Network Interfaces</a> in the <i>Amazon EC2 User Guide.</i> </p> <p>For an Amazon FSx for Windows File Server file system, you can have one network interface ID. For an Amazon FSx for Lustre file system, you can have more than one.</p>',
        ],
      ],
      'DNSName?': [
        'DNSNameSchema',
        '&',
        ['unknown', '@', 'The Domain Name System (DNS) name for the file system.'],
      ],
      'KmsKeyId?': [
        'KmsKeyIdSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>The ID of the Key Management Service (KMS) key used to encrypt Amazon FSx file system data. Used as follows with Amazon FSx file system types:</p> <ul> <li> <p>Amazon FSx for Lustre <code>PERSISTENT_1</code> and <code>PERSISTENT_2</code> deployment types only.</p> <p> <code>SCRATCH_1</code> and <code>SCRATCH_2</code> types are encrypted using the Amazon FSx service KMS key for your account.</p> </li> <li> <p>Amazon FSx for NetApp ONTAP</p> </li> <li> <p>Amazon FSx for OpenZFS</p> </li> <li> <p>Amazon FSx for Windows File Server</p> </li> </ul>',
        ],
      ],
      'ResourceARN?': [
        'ResourceARNSchema',
        '&',
        ['unknown', '@', 'The Amazon Resource Name (ARN) of the file system resource.'],
      ],
      'Tags?': [
        'TagsSchema',
        '&',
        [
          'unknown',
          '@',
          'The tags to associate with the file system. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html">Tagging your Amazon EC2 resources</a> in the <i>Amazon EC2 User Guide</i>.',
        ],
      ],
      'WindowsConfiguration?': [
        'WindowsFileSystemConfigurationSchema',
        '&',
        [
          'unknown',
          '@',
          'The configuration for this Amazon FSx for Windows File Server file system.',
        ],
      ],
      'LustreConfiguration?': 'LustreFileSystemConfigurationSchema',
      'AdministrativeActions?': [
        'AdministrativeActionsSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of administrative actions for the file system that are in process or waiting to be processed. Administrative actions describe changes to the Amazon FSx system that you have initiated using the <code>UpdateFileSystem</code> operation.',
        ],
      ],
      'OntapConfiguration?': [
        'OntapFileSystemConfigurationSchema',
        '&',
        ['unknown', '@', 'The configuration for this Amazon FSx for NetApp ONTAP file system.'],
      ],
      'FileSystemTypeVersion?': [
        'FileSystemTypeVersionSchema',
        '&',
        [
          'unknown',
          '@',
          'The Lustre version of the Amazon FSx for Lustre file system, either <code>2.10</code> or <code>2.12</code>.',
        ],
      ],
      'OpenZFSConfiguration?': [
        'OpenZFSFileSystemConfigurationSchema',
        '&',
        ['unknown', '@', 'The configuration for this Amazon FSx for OpenZFS file system.'],
      ],
    },
    '@',
    'A description of a specific Amazon FSx file system.',
  ],
  SnapshotSchema: [
    {
      'ResourceARN?': 'ResourceARNSchema',
      'SnapshotId?': ['SnapshotIdSchema', '&', ['unknown', '@', 'The ID of the snapshot.']],
      'Name?': ['SnapshotNameSchema', '&', ['unknown', '@', 'The name of the snapshot.']],
      'VolumeId?': [
        'VolumeIdSchema',
        '&',
        ['unknown', '@', 'The ID of the volume that the snapshot is of.'],
      ],
      'CreationTime?': 'CreationTimeSchema',
      'Lifecycle?': [
        'SnapshotLifecycleSchema',
        '&',
        [
          'unknown',
          '@',
          "<p>The lifecycle status of the snapshot.</p> <ul> <li> <p> <code>PENDING</code> - Amazon FSx hasn't started creating the snapshot.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the snapshot.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting the snapshot.</p> </li> <li> <p> <code>AVAILABLE</code> - The snapshot is fully available.</p> </li> </ul>",
        ],
      ],
      'LifecycleTransitionReason?': 'LifecycleTransitionReasonSchema',
      'Tags?': 'TagsSchema',
      'AdministrativeActions?': [
        'AdministrativeActionsSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of administrative actions for the file system that are in process or waiting to be processed. Administrative actions describe changes to the Amazon FSx system.',
        ],
      ],
    },
    '@',
    'A snapshot of an Amazon FSx for OpenZFS volume.',
  ],
  VolumeSchema: [
    {
      'CreationTime?': 'CreationTimeSchema',
      'FileSystemId?': 'FileSystemIdSchema',
      'Lifecycle?': [
        'VolumeLifecycleSchema',
        '&',
        [
          'unknown',
          '@',
          "<p>The lifecycle status of the volume.</p> <ul> <li> <p> <code>AVAILABLE</code> - The volume is fully available for use.</p> </li> <li> <p> <code>CREATED</code> - The volume has been created.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the new volume.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting an existing volume.</p> </li> <li> <p> <code>FAILED</code> - Amazon FSx was unable to create the volume.</p> </li> <li> <p> <code>MISCONFIGURED</code> - The volume is in a failed but recoverable state.</p> </li> <li> <p> <code>PENDING</code> - Amazon FSx hasn't started creating the volume.</p> </li> </ul>",
        ],
      ],
      'Name?': ['VolumeNameSchema', '&', ['unknown', '@', 'The name of the volume.']],
      'OntapConfiguration?': 'OntapVolumeConfigurationSchema',
      'ResourceARN?': 'ResourceARNSchema',
      'Tags?': 'TagsSchema',
      'VolumeId?': [
        'VolumeIdSchema',
        '&',
        ['unknown', '@', 'The system-generated, unique ID of the volume.'],
      ],
      'VolumeType?': ['VolumeTypeSchema', '&', ['unknown', '@', 'The type of the volume.']],
      'LifecycleTransitionReason?': [
        'LifecycleTransitionReasonSchema',
        '&',
        ['unknown', '@', 'The reason why the volume lifecycle status changed.'],
      ],
      'AdministrativeActions?': [
        'AdministrativeActionsSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of administrative actions for the volume that are in process or waiting to be processed. Administrative actions describe changes to the volume that you have initiated using the <code>UpdateVolume</code> action.',
        ],
      ],
      'OpenZFSConfiguration?': [
        'OpenZFSVolumeConfigurationSchema',
        '&',
        ['unknown', '@', 'The configuration of an Amazon FSx for OpenZFS volume.'],
      ],
    },
    '@',
    'Describes an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volume.',
  ],
  AdministrativeActionSchema: [
    {
      'AdministrativeActionType?': 'AdministrativeActionTypeSchema',
      'ProgressPercent?': [
        'ProgressPercentSchema',
        '&',
        [
          'unknown',
          '@',
          'The percentage-complete status of a <code>STORAGE_OPTIMIZATION</code> administrative action. Does not apply to any other administrative action type.',
        ],
      ],
      'RequestTime?': [
        'RequestTimeSchema',
        '&',
        ['unknown', '@', 'The time that the administrative action request was received.'],
      ],
      'Status?': [
        'StatusSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>Describes the status of the administrative action, as follows:</p> <ul> <li> <p> <code>FAILED</code> - Amazon FSx failed to process the administrative action successfully.</p> </li> <li> <p> <code>IN_PROGRESS</code> - Amazon FSx is processing the administrative action.</p> </li> <li> <p> <code>PENDING</code> - Amazon FSx is waiting to process the administrative action.</p> </li> <li> <p> <code>COMPLETED</code> - Amazon FSx has finished processing the administrative task.</p> </li> <li> <p> <code>UPDATED_OPTIMIZING</code> - For a storage-capacity increase update, Amazon FSx has updated the file system with the new storage capacity, and is now performing the storage-optimization process. </p> </li> </ul>',
        ],
      ],
      'TargetFileSystemValues?': [
        'FileSystemSchema',
        '&',
        [
          'unknown',
          '@',
          'Describes the target value for the administration action, provided in the <code>UpdateFileSystem</code> operation. Returned for <code>FILE_SYSTEM_UPDATE</code> administrative actions. ',
        ],
      ],
      'FailureDetails?': 'AdministrativeActionFailureDetailsSchema',
      'TargetVolumeValues?': 'VolumeSchema',
      'TargetSnapshotValues?': 'SnapshotSchema',
    },
    '@',
    'Describes a specific Amazon FSx administrative action for the current Windows, Lustre, or OpenZFS file system.',
  ],
}).export().VolumeSchema

export type Volume = typeof VolumeSchema.infer

export const SnapshotSchema = scope({
  AWSAccountIdSchema: AWSAccountIdSchema,
  CreationTimeSchema: CreationTimeSchema,
  FileSystemIdSchema: FileSystemIdSchema,
  FileSystemTypeSchema: FileSystemTypeSchema,
  FileSystemLifecycleSchema: FileSystemLifecycleSchema,
  FileSystemFailureDetailsSchema: FileSystemFailureDetailsSchema,
  StorageCapacitySchema: StorageCapacitySchema,
  StorageTypeSchema: StorageTypeSchema,
  VpcIdSchema: VpcIdSchema,
  SubnetIdsSchema: SubnetIdsSchema,
  NetworkInterfaceIdsSchema: NetworkInterfaceIdsSchema,
  DNSNameSchema: DNSNameSchema,
  KmsKeyIdSchema: KmsKeyIdSchema,
  ResourceARNSchema: ResourceARNSchema,
  TagsSchema: TagsSchema,
  WindowsFileSystemConfigurationSchema: WindowsFileSystemConfigurationSchema,
  LustreFileSystemConfigurationSchema: LustreFileSystemConfigurationSchema,
  OntapFileSystemConfigurationSchema: OntapFileSystemConfigurationSchema,
  FileSystemTypeVersionSchema: FileSystemTypeVersionSchema,
  OpenZFSFileSystemConfigurationSchema: OpenZFSFileSystemConfigurationSchema,
  AdministrativeActionTypeSchema: AdministrativeActionTypeSchema,
  ProgressPercentSchema: ProgressPercentSchema,
  RequestTimeSchema: RequestTimeSchema,
  StatusSchema: StatusSchema,
  AdministrativeActionFailureDetailsSchema: AdministrativeActionFailureDetailsSchema,
  VolumeLifecycleSchema: VolumeLifecycleSchema,
  VolumeNameSchema: VolumeNameSchema,
  OntapVolumeConfigurationSchema: OntapVolumeConfigurationSchema,
  VolumeIdSchema: VolumeIdSchema,
  VolumeTypeSchema: VolumeTypeSchema,
  LifecycleTransitionReasonSchema: LifecycleTransitionReasonSchema,
  OpenZFSVolumeConfigurationSchema: OpenZFSVolumeConfigurationSchema,
  SnapshotIdSchema: SnapshotIdSchema,
  SnapshotNameSchema: SnapshotNameSchema,
  SnapshotLifecycleSchema: SnapshotLifecycleSchema,
  AdministrativeActionsSchema: ['AdministrativeActionSchema[]', '&', 'unknown[] <= 50'],
  FileSystemSchema: [
    {
      'OwnerId?': [
        'AWSAccountIdSchema',
        '&',
        [
          'unknown',
          '@',
          'The Amazon Web Services account that created the file system. If the file system was created by a user in IAM Identity Center, the Amazon Web Services account to which the IAM user belongs is the owner.',
        ],
      ],
      'CreationTime?': [
        'CreationTimeSchema',
        '&',
        [
          'unknown',
          '@',
          'The time that the file system was created, in seconds (since 1970-01-01T00:00:00Z), also known as Unix time.',
        ],
      ],
      'FileSystemId?': [
        'FileSystemIdSchema',
        '&',
        ['unknown', '@', 'The system-generated, unique 17-digit ID of the file system.'],
      ],
      'FileSystemType?': [
        'FileSystemTypeSchema',
        '&',
        [
          'unknown',
          '@',
          'The type of Amazon FSx file system, which can be <code>LUSTRE</code>, <code>WINDOWS</code>, <code>ONTAP</code>, or <code>OPENZFS</code>.',
        ],
      ],
      'Lifecycle?': [
        'FileSystemLifecycleSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>The lifecycle status of the file system. The following are the possible values and what they mean:</p> <ul> <li> <p> <code>AVAILABLE</code> - The file system is in a healthy state, and is reachable and available for use.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the new file system.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting an existing file system.</p> </li> <li> <p> <code>FAILED</code> - An existing file system has experienced an unrecoverable failure. When creating a new file system, Amazon FSx was unable to create the file system.</p> </li> <li> <p> <code>MISCONFIGURED</code> - The file system is in a failed but recoverable state.</p> </li> <li> <p> <code>MISCONFIGURED_UNAVAILABLE</code> - (Amazon FSx for Windows File Server only) The file system is currently unavailable due to a change in your Active Directory configuration.</p> </li> <li> <p> <code>UPDATING</code> - The file system is undergoing a customer-initiated update.</p> </li> </ul>',
        ],
      ],
      'FailureDetails?': 'FileSystemFailureDetailsSchema',
      'StorageCapacity?': [
        'StorageCapacitySchema',
        '&',
        ['unknown', '@', 'The storage capacity of the file system in gibibytes (GiB).'],
      ],
      'StorageType?': [
        'StorageTypeSchema',
        '&',
        [
          'unknown',
          '@',
          'The type of storage the file system is using. If set to <code>SSD</code>, the file system uses solid state drive storage. If set to <code>HDD</code>, the file system uses hard disk drive storage. ',
        ],
      ],
      'VpcId?': [
        'VpcIdSchema',
        '&',
        ['unknown', '@', 'The ID of the primary virtual private cloud (VPC) for the file system.'],
      ],
      'SubnetIds?': [
        'SubnetIdsSchema',
        '&',
        [
          'unknown',
          '@',
          "<p>Specifies the IDs of the subnets that the file system is accessible from. For the Amazon FSx Windows and ONTAP <code>MULTI_AZ_1</code> file system deployment type, there are two subnet IDs, one for the preferred file server and one for the standby file server. The preferred file server subnet identified in the <code>PreferredSubnetID</code> property. All other file systems have only one subnet ID.</p> <p>For FSx for Lustre file systems, and Single-AZ Windows file systems, this is the ID of the subnet that contains the file system's endpoint. For <code>MULTI_AZ_1</code> Windows and ONTAP file systems, the file system endpoint is available in the <code>PreferredSubnetID</code>.</p>",
        ],
      ],
      'NetworkInterfaceIds?': [
        'NetworkInterfaceIdsSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>The IDs of the elastic network interfaces from which a specific file system is accessible. The elastic network interface is automatically created in the same virtual private cloud (VPC) that the Amazon FSx file system was created in. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html">Elastic Network Interfaces</a> in the <i>Amazon EC2 User Guide.</i> </p> <p>For an Amazon FSx for Windows File Server file system, you can have one network interface ID. For an Amazon FSx for Lustre file system, you can have more than one.</p>',
        ],
      ],
      'DNSName?': [
        'DNSNameSchema',
        '&',
        ['unknown', '@', 'The Domain Name System (DNS) name for the file system.'],
      ],
      'KmsKeyId?': [
        'KmsKeyIdSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>The ID of the Key Management Service (KMS) key used to encrypt Amazon FSx file system data. Used as follows with Amazon FSx file system types:</p> <ul> <li> <p>Amazon FSx for Lustre <code>PERSISTENT_1</code> and <code>PERSISTENT_2</code> deployment types only.</p> <p> <code>SCRATCH_1</code> and <code>SCRATCH_2</code> types are encrypted using the Amazon FSx service KMS key for your account.</p> </li> <li> <p>Amazon FSx for NetApp ONTAP</p> </li> <li> <p>Amazon FSx for OpenZFS</p> </li> <li> <p>Amazon FSx for Windows File Server</p> </li> </ul>',
        ],
      ],
      'ResourceARN?': [
        'ResourceARNSchema',
        '&',
        ['unknown', '@', 'The Amazon Resource Name (ARN) of the file system resource.'],
      ],
      'Tags?': [
        'TagsSchema',
        '&',
        [
          'unknown',
          '@',
          'The tags to associate with the file system. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html">Tagging your Amazon EC2 resources</a> in the <i>Amazon EC2 User Guide</i>.',
        ],
      ],
      'WindowsConfiguration?': [
        'WindowsFileSystemConfigurationSchema',
        '&',
        [
          'unknown',
          '@',
          'The configuration for this Amazon FSx for Windows File Server file system.',
        ],
      ],
      'LustreConfiguration?': 'LustreFileSystemConfigurationSchema',
      'AdministrativeActions?': [
        'AdministrativeActionsSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of administrative actions for the file system that are in process or waiting to be processed. Administrative actions describe changes to the Amazon FSx system that you have initiated using the <code>UpdateFileSystem</code> operation.',
        ],
      ],
      'OntapConfiguration?': [
        'OntapFileSystemConfigurationSchema',
        '&',
        ['unknown', '@', 'The configuration for this Amazon FSx for NetApp ONTAP file system.'],
      ],
      'FileSystemTypeVersion?': [
        'FileSystemTypeVersionSchema',
        '&',
        [
          'unknown',
          '@',
          'The Lustre version of the Amazon FSx for Lustre file system, either <code>2.10</code> or <code>2.12</code>.',
        ],
      ],
      'OpenZFSConfiguration?': [
        'OpenZFSFileSystemConfigurationSchema',
        '&',
        ['unknown', '@', 'The configuration for this Amazon FSx for OpenZFS file system.'],
      ],
    },
    '@',
    'A description of a specific Amazon FSx file system.',
  ],
  SnapshotSchema: [
    {
      'ResourceARN?': 'ResourceARNSchema',
      'SnapshotId?': ['SnapshotIdSchema', '&', ['unknown', '@', 'The ID of the snapshot.']],
      'Name?': ['SnapshotNameSchema', '&', ['unknown', '@', 'The name of the snapshot.']],
      'VolumeId?': [
        'VolumeIdSchema',
        '&',
        ['unknown', '@', 'The ID of the volume that the snapshot is of.'],
      ],
      'CreationTime?': 'CreationTimeSchema',
      'Lifecycle?': [
        'SnapshotLifecycleSchema',
        '&',
        [
          'unknown',
          '@',
          "<p>The lifecycle status of the snapshot.</p> <ul> <li> <p> <code>PENDING</code> - Amazon FSx hasn't started creating the snapshot.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the snapshot.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting the snapshot.</p> </li> <li> <p> <code>AVAILABLE</code> - The snapshot is fully available.</p> </li> </ul>",
        ],
      ],
      'LifecycleTransitionReason?': 'LifecycleTransitionReasonSchema',
      'Tags?': 'TagsSchema',
      'AdministrativeActions?': [
        'AdministrativeActionsSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of administrative actions for the file system that are in process or waiting to be processed. Administrative actions describe changes to the Amazon FSx system.',
        ],
      ],
    },
    '@',
    'A snapshot of an Amazon FSx for OpenZFS volume.',
  ],
  VolumeSchema: [
    {
      'CreationTime?': 'CreationTimeSchema',
      'FileSystemId?': 'FileSystemIdSchema',
      'Lifecycle?': [
        'VolumeLifecycleSchema',
        '&',
        [
          'unknown',
          '@',
          "<p>The lifecycle status of the volume.</p> <ul> <li> <p> <code>AVAILABLE</code> - The volume is fully available for use.</p> </li> <li> <p> <code>CREATED</code> - The volume has been created.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the new volume.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting an existing volume.</p> </li> <li> <p> <code>FAILED</code> - Amazon FSx was unable to create the volume.</p> </li> <li> <p> <code>MISCONFIGURED</code> - The volume is in a failed but recoverable state.</p> </li> <li> <p> <code>PENDING</code> - Amazon FSx hasn't started creating the volume.</p> </li> </ul>",
        ],
      ],
      'Name?': ['VolumeNameSchema', '&', ['unknown', '@', 'The name of the volume.']],
      'OntapConfiguration?': 'OntapVolumeConfigurationSchema',
      'ResourceARN?': 'ResourceARNSchema',
      'Tags?': 'TagsSchema',
      'VolumeId?': [
        'VolumeIdSchema',
        '&',
        ['unknown', '@', 'The system-generated, unique ID of the volume.'],
      ],
      'VolumeType?': ['VolumeTypeSchema', '&', ['unknown', '@', 'The type of the volume.']],
      'LifecycleTransitionReason?': [
        'LifecycleTransitionReasonSchema',
        '&',
        ['unknown', '@', 'The reason why the volume lifecycle status changed.'],
      ],
      'AdministrativeActions?': [
        'AdministrativeActionsSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of administrative actions for the volume that are in process or waiting to be processed. Administrative actions describe changes to the volume that you have initiated using the <code>UpdateVolume</code> action.',
        ],
      ],
      'OpenZFSConfiguration?': [
        'OpenZFSVolumeConfigurationSchema',
        '&',
        ['unknown', '@', 'The configuration of an Amazon FSx for OpenZFS volume.'],
      ],
    },
    '@',
    'Describes an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volume.',
  ],
  AdministrativeActionSchema: [
    {
      'AdministrativeActionType?': 'AdministrativeActionTypeSchema',
      'ProgressPercent?': [
        'ProgressPercentSchema',
        '&',
        [
          'unknown',
          '@',
          'The percentage-complete status of a <code>STORAGE_OPTIMIZATION</code> administrative action. Does not apply to any other administrative action type.',
        ],
      ],
      'RequestTime?': [
        'RequestTimeSchema',
        '&',
        ['unknown', '@', 'The time that the administrative action request was received.'],
      ],
      'Status?': [
        'StatusSchema',
        '&',
        [
          'unknown',
          '@',
          '<p>Describes the status of the administrative action, as follows:</p> <ul> <li> <p> <code>FAILED</code> - Amazon FSx failed to process the administrative action successfully.</p> </li> <li> <p> <code>IN_PROGRESS</code> - Amazon FSx is processing the administrative action.</p> </li> <li> <p> <code>PENDING</code> - Amazon FSx is waiting to process the administrative action.</p> </li> <li> <p> <code>COMPLETED</code> - Amazon FSx has finished processing the administrative task.</p> </li> <li> <p> <code>UPDATED_OPTIMIZING</code> - For a storage-capacity increase update, Amazon FSx has updated the file system with the new storage capacity, and is now performing the storage-optimization process. </p> </li> </ul>',
        ],
      ],
      'TargetFileSystemValues?': [
        'FileSystemSchema',
        '&',
        [
          'unknown',
          '@',
          'Describes the target value for the administration action, provided in the <code>UpdateFileSystem</code> operation. Returned for <code>FILE_SYSTEM_UPDATE</code> administrative actions. ',
        ],
      ],
      'FailureDetails?': 'AdministrativeActionFailureDetailsSchema',
      'TargetVolumeValues?': 'VolumeSchema',
      'TargetSnapshotValues?': 'SnapshotSchema',
    },
    '@',
    'Describes a specific Amazon FSx administrative action for the current Windows, Lustre, or OpenZFS file system.',
  ],
}).export().SnapshotSchema

export type Snapshot = typeof SnapshotSchema.infer

export const ActiveDirectoryBackupAttributesSchema = type({
  'DomainName?': type(ActiveDirectoryFullyQualifiedNameSchema).and(
    type('unknown').describe(
      'The fully qualified domain name of the self-managed Active Directory directory.',
    ),
  ),
  'ActiveDirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Web Services Managed Microsoft Active Directory instance to which the file system is joined.',
    ),
  ),
  'ResourceARN?': ResourceARNSchema,
}).describe(
  'The Microsoft Active Directory attributes of the Amazon FSx for Windows File Server file system.',
)

export type ActiveDirectoryBackupAttributes = typeof ActiveDirectoryBackupAttributesSchema.infer

export const RegionSchema = type('string')
  .and(/^[a-z0-9-]{1,20}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))

export type Region = typeof RegionSchema.infer

export const ResourceTypeSchema = type("'FILE_SYSTEM' | 'VOLUME'")

export type ResourceType = typeof ResourceTypeSchema.infer

export const BackupSchema = type({
  BackupId: type(BackupIdSchema).and(type('unknown').describe('The ID of the backup.')),
  Lifecycle: type(BackupLifecycleSchema).and(
    type('unknown').describe(
      "<p>The lifecycle status of the backup.</p> <ul> <li> <p> <code>AVAILABLE</code> - The backup is fully available.</p> </li> <li> <p> <code>PENDING</code> - For user-initiated backups on Lustre file systems only; Amazon FSx hasn't started creating the backup.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the backup.</p> </li> <li> <p> <code>TRANSFERRING</code> - For user-initiated backups on Lustre file systems only; Amazon FSx is transferring the backup to Amazon S3.</p> </li> <li> <p> <code>COPYING</code> - Amazon FSx is copying the backup.</p> </li> <li> <p> <code>DELETED</code> - Amazon FSx deleted the backup and it's no longer available.</p> </li> <li> <p> <code>FAILED</code> - Amazon FSx couldn't finish the backup.</p> </li> </ul>",
    ),
  ),
  'FailureDetails?': type(BackupFailureDetailsSchema).and(
    type('unknown').describe(
      'Details explaining any failures that occurred when creating a backup.',
    ),
  ),
  Type: type(BackupTypeSchema).and(type('unknown').describe('The type of the file-system backup.')),
  'ProgressPercent?': ProgressPercentSchema,
  CreationTime: type(CreationTimeSchema).and(
    type('unknown').describe('The time when a particular backup was created.'),
  ),
  'KmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      "The ID of the Key Management Service (KMS) key used to encrypt the backup of the Amazon FSx file system's data at rest. ",
    ),
  ),
  'ResourceARN?': type(ResourceARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the backup resource.'),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('The tags associated with a particular file system.'),
  ),
  FileSystem: type(FileSystemSchema).and(
    type('unknown').describe(
      'The metadata of the file system associated with the backup. This metadata is persisted even if the file system is deleted.',
    ),
  ),
  'DirectoryInformation?': type(ActiveDirectoryBackupAttributesSchema).and(
    type('unknown').describe(
      'The configuration of the self-managed Microsoft Active Directory directory to which the Windows File Server instance is joined.',
    ),
  ),
  'OwnerId?': AWSAccountIdSchema,
  'SourceBackupId?': BackupIdSchema,
  'SourceBackupRegion?': type(RegionSchema).and(
    type('unknown').describe(
      'The source Region of the backup. Specifies the Region from where this backup is copied.',
    ),
  ),
  'ResourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe("Specifies the resource type that's backed up."),
  ),
  'Volume?': VolumeSchema,
}).describe(
  'A backup of an Amazon FSx for Windows File Server, Amazon FSx for Lustre file system, Amazon FSx for NetApp ONTAP volume, or Amazon FSx for OpenZFS file system.',
)

export type Backup = typeof BackupSchema.infer

export const CopyBackupResponseSchema = type({ 'Backup?': BackupSchema })

export type CopyBackupResponse = typeof CopyBackupResponseSchema.infer

export const SourceBackupIdSchema = type('string')
  .and(/^(backup-[0-9a-f]{8,})$/)
  .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type SourceBackupId = typeof SourceBackupIdSchema.infer

export const CopyBackupRequestSchema = type({
  'ClientRequestToken?': ClientRequestTokenSchema,
  SourceBackupId: type(SourceBackupIdSchema).and(
    type('unknown').describe(
      "The ID of the source backup. Specifies the ID of the backup that's being copied.",
    ),
  ),
  'SourceRegion?': type(RegionSchema).and(
    type('unknown').describe(
      "The source Amazon Web Services Region of the backup. Specifies the Amazon Web Services Region from which the backup is being copied. The source and destination Regions must be in the same Amazon Web Services partition. If you don't specify a Region, <code>SourceRegion</code> defaults to the Region where the request is sent from (in-Region copy).",
    ),
  ),
  'KmsKeyId?': KmsKeyIdSchema,
  'CopyTags?': type(FlagSchema).and(
    type('unknown').describe(
      "<p>A Boolean flag indicating whether tags from the source backup should be copied to the backup copy. This value defaults to <code>false</code>.</p> <p>If you set <code>CopyTags</code> to <code>true</code> and the source backup has existing tags, you can use the <code>Tags</code> parameter to create new tags, provided that the sum of the source backup tags and the new tags doesn't exceed 50. Both sets of tags are merged. If there are tag conflicts (for example, two tags with the same key but different values), the tags created with the <code>Tags</code> parameter take precedence.</p>",
    ),
  ),
  'Tags?': TagsSchema,
})

export type CopyBackupRequest = typeof CopyBackupRequestSchema.infer

export const BackupNotFoundSchema = type('unknown')

export type BackupNotFound = typeof BackupNotFoundSchema.infer

export const ServiceLimitExceededSchema = type('unknown')

export type ServiceLimitExceeded = typeof ServiceLimitExceededSchema.infer

export const IncompatibleParameterErrorSchema = type('unknown')

export type IncompatibleParameterError = typeof IncompatibleParameterErrorSchema.infer

export const InvalidSourceKmsKeySchema = type('unknown')

export type InvalidSourceKmsKey = typeof InvalidSourceKmsKeySchema.infer

export const InvalidDestinationKmsKeySchema = type('unknown')

export type InvalidDestinationKmsKey = typeof InvalidDestinationKmsKeySchema.infer

export const InvalidRegionSchema = type('unknown')

export type InvalidRegion = typeof InvalidRegionSchema.infer

export const SourceBackupUnavailableSchema = type('unknown')

export type SourceBackupUnavailable = typeof SourceBackupUnavailableSchema.infer

export const IncompatibleRegionForMultiAZSchema = type('unknown')

export type IncompatibleRegionForMultiAZ = typeof IncompatibleRegionForMultiAZSchema.infer

export const CreateBackupResponseSchema = type({
  'Backup?': type(BackupSchema).and(type('unknown').describe('A description of the backup.')),
}).describe('The response object for the <code>CreateBackup</code> operation.')

export type CreateBackupResponse = typeof CreateBackupResponseSchema.infer

export const CreateBackupRequestSchema = type({
  'FileSystemId?': type(FileSystemIdSchema).and(
    type('unknown').describe('The ID of the file system to back up.'),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      '(Optional) A string of up to 63 ASCII characters that Amazon FSx uses to ensure idempotent creation. This string is automatically filled on your behalf when you use the Command Line Interface (CLI) or an Amazon Web Services SDK.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      '(Optional) The tags to apply to the backup at backup creation. The key value of the <code>Name</code> tag appears in the console as the backup name. If you have set <code>CopyTagsToBackups</code> to <code>true</code>, and you specify one or more tags using the <code>CreateBackup</code> operation, no existing file system tags are copied from the file system to the backup.',
    ),
  ),
  'VolumeId?': type(VolumeIdSchema).and(
    type('unknown').describe('(Optional) The ID of the FSx for ONTAP volume to back up.'),
  ),
}).describe('The request object for the <code>CreateBackup</code> operation.')

export type CreateBackupRequest = typeof CreateBackupRequestSchema.infer

export const VolumeNotFoundSchema = type('unknown')

export type VolumeNotFound = typeof VolumeNotFoundSchema.infer

export const BackupInProgressSchema = type('unknown')

export type BackupInProgress = typeof BackupInProgressSchema.infer

export const DataRepositoryAssociationIdSchema = type('string')
  .and(/^(dra-[0-9a-f]{8,})$/)
  .narrow((data, ctx) => [...data].length >= 13 || ctx.mustBe('at least 13 characters'))
  .narrow((data, ctx) => [...data].length <= 23 || ctx.mustBe('at most 23 characters'))

export type DataRepositoryAssociationId = typeof DataRepositoryAssociationIdSchema.infer

export const NamespaceSchema = type('string')
  .and(/^[^\u0000\u0085\u2028\u2029\r\n]{1,4096}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type Namespace = typeof NamespaceSchema.infer

export const BatchImportMetaDataOnCreateSchema = type('boolean')

export type BatchImportMetaDataOnCreate = typeof BatchImportMetaDataOnCreateSchema.infer

export const EventTypeSchema = type("'NEW' | 'CHANGED' | 'DELETED'")

export type EventType = typeof EventTypeSchema.infer

export const EventTypesSchema = type(type(EventTypeSchema).array()).and(type('unknown[] <= 3'))

export type EventTypes = typeof EventTypesSchema.infer

export const AutoImportPolicySchema = type({
  'Events?': type(EventTypesSchema).and(
    type('unknown').describe(
      '<p>The <code>AutoImportPolicy</code> can have the following event values:</p> <ul> <li> <p> <code>NEW</code> - Amazon FSx automatically imports metadata of files added to the linked S3 bucket that do not currently exist in the FSx file system.</p> </li> <li> <p> <code>CHANGED</code> - Amazon FSx automatically updates file metadata and invalidates existing file content on the file system as files change in the data repository.</p> </li> <li> <p> <code>DELETED</code> - Amazon FSx automatically deletes files on the file system as corresponding files are deleted in the data repository.</p> </li> </ul> <p>You can define any combination of event types for your <code>AutoImportPolicy</code>.</p>',
    ),
  ),
}).describe(
  "<p>Describes the data repository association's automatic import policy. The AutoImportPolicy defines how Amazon FSx keeps your file metadata and directory listings up to date by importing changes to your Amazon FSx for Lustre file system as you modify objects in a linked S3 bucket.</p> <p>The <code>AutoImportPolicy</code> is only supported on Amazon FSx for Lustre file systems with a data repository association.</p>",
)

export type AutoImportPolicy = typeof AutoImportPolicySchema.infer

export const AutoExportPolicySchema = type({
  'Events?': type(EventTypesSchema).and(
    type('unknown').describe(
      '<p>The <code>AutoExportPolicy</code> can have the following event values:</p> <ul> <li> <p> <code>NEW</code> - New files and directories are automatically exported to the data repository as they are added to the file system.</p> </li> <li> <p> <code>CHANGED</code> - Changes to files and directories on the file system are automatically exported to the data repository.</p> </li> <li> <p> <code>DELETED</code> - Files and directories are automatically deleted on the data repository when they are deleted on the file system.</p> </li> </ul> <p>You can define any combination of event types for your <code>AutoExportPolicy</code>.</p>',
    ),
  ),
}).describe(
  "<p>Describes a data repository association's automatic export policy. The <code>AutoExportPolicy</code> defines the types of updated objects on the file system that will be automatically exported to the data repository. As you create, modify, or delete files, Amazon FSx for Lustre automatically exports the defined changes asynchronously once your application finishes modifying the file.</p> <p>The <code>AutoExportPolicy</code> is only supported on Amazon FSx for Lustre file systems with a data repository association.</p>",
)

export type AutoExportPolicy = typeof AutoExportPolicySchema.infer

export const S3DataRepositoryConfigurationSchema = type({
  'AutoImportPolicy?': type(AutoImportPolicySchema).and(
    type('unknown').describe(
      'Specifies the type of updated objects (new, changed, deleted) that will be automatically imported from the linked S3 bucket to your file system.',
    ),
  ),
  'AutoExportPolicy?': type(AutoExportPolicySchema).and(
    type('unknown').describe(
      'Specifies the type of updated objects (new, changed, deleted) that will be automatically exported from your file system to the linked S3 bucket.',
    ),
  ),
}).describe(
  "<p>The configuration for an Amazon S3 data repository linked to an Amazon FSx for Lustre file system with a data repository association. The configuration consists of an <code>AutoImportPolicy</code> that defines which file events on the data repository are automatically imported to the file system and an <code>AutoExportPolicy</code> that defines which file events on the file system are automatically exported to the data repository. File events are when files or directories are added, changed, or deleted on the file system or the data repository.</p> <note> <p>Data repository associations on Amazon File Cache don't use <code>S3DataRepositoryConfiguration</code> because they don't support automatic import or automatic export.</p> </note>",
)

export type S3DataRepositoryConfiguration = typeof S3DataRepositoryConfigurationSchema.infer

export const FileCacheIdSchema = type('string')
  .and(/^(fc-[0-9a-f]{8,})$/)
  .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
  .narrow((data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'))

export type FileCacheId = typeof FileCacheIdSchema.infer

export const SubDirectoriesPathsSchema = type(type(NamespaceSchema).array()).and(
  type('unknown[] <= 500'),
)

export type SubDirectoriesPaths = typeof SubDirectoriesPathsSchema.infer

export const NfsVersionSchema = type("'NFS3'")

export type NfsVersion = typeof NfsVersionSchema.infer

export const RepositoryDnsIpsSchema = type(type(IpAddressSchema).array()).and(
  type('unknown[] <= 10'),
)

export type RepositoryDnsIps = typeof RepositoryDnsIpsSchema.infer

export const NFSDataRepositoryConfigurationSchema = type({
  Version: type(NfsVersionSchema).and(
    type('unknown').describe(
      'The version of the NFS (Network File System) protocol of the NFS data repository. Currently, the only supported value is <code>NFS3</code>, which indicates that the data repository must support the NFSv3 protocol.',
    ),
  ),
  'DnsIps?': type(RepositoryDnsIpsSchema).and(
    type('unknown').describe(
      'A list of up to 2 IP addresses of DNS servers used to resolve the NFS file system domain name. The provided IP addresses can either be the IP addresses of a DNS forwarder or resolver that the customer manages and runs inside the customer VPC, or the IP addresses of the on-premises DNS servers.',
    ),
  ),
  'AutoExportPolicy?': type(AutoExportPolicySchema).and(
    type('unknown').describe('This parameter is not supported for Amazon File Cache.'),
  ),
}).describe(
  'The configuration for a data repository association that links an Amazon File Cache resource to an NFS data repository.',
)

export type NFSDataRepositoryConfiguration = typeof NFSDataRepositoryConfigurationSchema.infer

export const DataRepositoryAssociationSchema = type({
  'AssociationId?': type(DataRepositoryAssociationIdSchema).and(
    type('unknown').describe('The system-generated, unique ID of the data repository association.'),
  ),
  'ResourceARN?': ResourceARNSchema,
  'FileSystemId?': FileSystemIdSchema,
  'Lifecycle?': type(DataRepositoryLifecycleSchema).and(
    type('unknown').describe(
      '<p>Describes the state of a data repository association. The lifecycle can have the following values:</p> <ul> <li> <p> <code>CREATING</code> - The data repository association between the file system or cache and the data repository is being created. The data repository is unavailable.</p> </li> <li> <p> <code>AVAILABLE</code> - The data repository association is available for use.</p> </li> <li> <p> <code>MISCONFIGURED</code> - The data repository association is misconfigured. Until the configuration is corrected, automatic import and automatic export will not work (only for Amazon FSx for Lustre).</p> </li> <li> <p> <code>UPDATING</code> - The data repository association is undergoing a customer initiated update that might affect its availability.</p> </li> <li> <p> <code>DELETING</code> - The data repository association is undergoing a customer initiated deletion.</p> </li> <li> <p> <code>FAILED</code> - The data repository association is in a terminal state that cannot be recovered.</p> </li> </ul>',
    ),
  ),
  'FailureDetails?': DataRepositoryFailureDetailsSchema,
  'FileSystemPath?': type(NamespaceSchema).and(
    type('unknown').describe(
      '<p>A path on the Amazon FSx for Lustre file system that points to a high-level directory (such as <code>/ns1/</code>) or subdirectory (such as <code>/ns1/subdir/</code>) that will be mapped 1-1 with <code>DataRepositoryPath</code>. The leading forward slash in the name is required. Two data repository associations cannot have overlapping file system paths. For example, if a data repository is associated with file system path <code>/ns1/</code>, then you cannot link another data repository with file system path <code>/ns1/ns2</code>.</p> <p>This path specifies where in your file system files will be exported from or imported to. This file system directory can be linked to only one Amazon S3 bucket, and no other S3 bucket can be linked to the directory.</p> <note> <p>If you specify only a forward slash (<code>/</code>) as the file system path, you can link only one data repository to the file system. You can only specify "/" as the file system path for the first data repository associated with a file system.</p> </note>',
    ),
  ),
  'DataRepositoryPath?': type(ArchivePathSchema).and(
    type('unknown').describe(
      '<p>The path to the data repository that will be linked to the cache or file system.</p> <ul> <li> <p>For Amazon File Cache, the path can be an NFS data repository that will be linked to the cache. The path can be in one of two formats:</p> <ul> <li> <p>If you are not using the <code>DataRepositorySubdirectories</code> parameter, the path is to an NFS Export directory (or one of its subdirectories) in the format <code>nsf://nfs-domain-name/exportpath</code>. You can therefore link a single NFS Export to a single data repository association.</p> </li> <li> <p>If you are using the <code>DataRepositorySubdirectories</code> parameter, the path is the domain name of the NFS file system in the format <code>nfs://filer-domain-name</code>, which indicates the root of the subdirectories specified with the <code>DataRepositorySubdirectories</code> parameter.</p> </li> </ul> </li> <li> <p>For Amazon File Cache, the path can be an S3 bucket or prefix in the format <code>s3://myBucket/myPrefix/</code>.</p> </li> <li> <p>For Amazon FSx for Lustre, the path can be an S3 bucket or prefix in the format <code>s3://myBucket/myPrefix/</code>.</p> </li> </ul>',
    ),
  ),
  'BatchImportMetaDataOnCreate?': type(BatchImportMetaDataOnCreateSchema).and(
    type('unknown').describe(
      '<p>A boolean flag indicating whether an import data repository task to import metadata should run after the data repository association is created. The task runs if this flag is set to <code>true</code>.</p> <note> <p> <code>BatchImportMetaDataOnCreate</code> is not supported for data repositories linked to an Amazon File Cache resource.</p> </note>',
    ),
  ),
  'ImportedFileChunkSize?': type(MegabytesSchema).and(
    type('unknown').describe(
      '<p>For files imported from a data repository, this value determines the stripe count and maximum amount of data per file (in MiB) stored on a single physical disk. The maximum number of disks that a single file can be striped across is limited by the total number of disks that make up the file system or cache.</p> <p>The default chunk size is 1,024 MiB (1 GiB) and can go as high as 512,000 MiB (500 GiB). Amazon S3 objects have a maximum size of 5 TB.</p>',
    ),
  ),
  'S3?': type(S3DataRepositoryConfigurationSchema).and(
    type('unknown').describe(
      'The configuration for an Amazon S3 data repository linked to an Amazon FSx for Lustre file system with a data repository association.',
    ),
  ),
  'Tags?': TagsSchema,
  'CreationTime?': CreationTimeSchema,
  'FileCacheId?': type(FileCacheIdSchema).and(
    type('unknown').describe('The globally unique ID of the Amazon File Cache resource.'),
  ),
  'FileCachePath?': type(NamespaceSchema).and(
    type('unknown').describe(
      '<p>A path on the Amazon File Cache that points to a high-level directory (such as <code>/ns1/</code>) or subdirectory (such as <code>/ns1/subdir/</code>) that will be mapped 1-1 with <code>DataRepositoryPath</code>. The leading forward slash in the path is required. Two data repository associations cannot have overlapping cache paths. For example, if a data repository is associated with cache path <code>/ns1/</code>, then you cannot link another data repository with cache path <code>/ns1/ns2</code>.</p> <p>This path specifies the directory in your cache where files will be exported from. This cache directory can be linked to only one data repository (S3 or NFS) and no other data repository can be linked to the directory.</p> <note> <p>The cache path can only be set to root (/) on an NFS DRA when <code>DataRepositorySubdirectories</code> is specified. If you specify root (/) as the cache path, you can create only one DRA on the cache.</p> <p>The cache path cannot be set to root (/) for an S3 DRA.</p> </note>',
    ),
  ),
  'DataRepositorySubdirectories?': type(SubDirectoriesPathsSchema).and(
    type('unknown').describe(
      'For Amazon File Cache, a list of NFS Exports that will be linked with an NFS data repository association. All the subdirectories must be on a single NFS file system. The Export paths are in the format <code>/exportpath1</code>. To use this parameter, you must configure <code>DataRepositoryPath</code> as the domain name of the NFS file system. The NFS file system domain name in effect is the root of the subdirectories. Note that <code>DataRepositorySubdirectories</code> is not supported for S3 data repositories.',
    ),
  ),
  'NFS?': type(NFSDataRepositoryConfigurationSchema).and(
    type('unknown').describe(
      'The configuration for an NFS data repository linked to an Amazon File Cache resource with a data repository association.',
    ),
  ),
}).describe(
  '<p>The configuration of a data repository association that links an Amazon FSx for Lustre file system to an Amazon S3 bucket or an Amazon File Cache resource to an Amazon S3 bucket or an NFS file system. The data repository association configuration object is returned in the response of the following operations:</p> <ul> <li> <p> <code>CreateDataRepositoryAssociation</code> </p> </li> <li> <p> <code>UpdateDataRepositoryAssociation</code> </p> </li> <li> <p> <code>DescribeDataRepositoryAssociations</code> </p> </li> </ul> <p>Data repository associations are supported on Amazon File Cache resources and all Amazon FSx for Lustre file systems excluding <code>Scratch_1</code> deployment types.</p>',
)

export type DataRepositoryAssociation = typeof DataRepositoryAssociationSchema.infer

export const CreateDataRepositoryAssociationResponseSchema = type({
  'Association?': type(DataRepositoryAssociationSchema).and(
    type('unknown').describe(
      'The response object returned after the data repository association is created.',
    ),
  ),
})

export type CreateDataRepositoryAssociationResponse =
  typeof CreateDataRepositoryAssociationResponseSchema.infer

export const CreateDataRepositoryAssociationRequestSchema = type({
  FileSystemId: FileSystemIdSchema,
  'FileSystemPath?': type(NamespaceSchema).and(
    type('unknown').describe(
      '<p>A path on the file system that points to a high-level directory (such as <code>/ns1/</code>) or subdirectory (such as <code>/ns1/subdir/</code>) that will be mapped 1-1 with <code>DataRepositoryPath</code>. The leading forward slash in the name is required. Two data repository associations cannot have overlapping file system paths. For example, if a data repository is associated with file system path <code>/ns1/</code>, then you cannot link another data repository with file system path <code>/ns1/ns2</code>.</p> <p>This path specifies where in your file system files will be exported from or imported to. This file system directory can be linked to only one Amazon S3 bucket, and no other S3 bucket can be linked to the directory.</p> <note> <p>If you specify only a forward slash (<code>/</code>) as the file system path, you can link only one data repository to the file system. You can only specify "/" as the file system path for the first data repository associated with a file system.</p> </note>',
    ),
  ),
  DataRepositoryPath: type(ArchivePathSchema).and(
    type('unknown').describe(
      'The path to the Amazon S3 data repository that will be linked to the file system. The path can be an S3 bucket or prefix in the format <code>s3://myBucket/myPrefix/</code>. This path specifies where in the S3 data repository files will be imported from or exported to.',
    ),
  ),
  'BatchImportMetaDataOnCreate?': type(BatchImportMetaDataOnCreateSchema).and(
    type('unknown').describe(
      'Set to <code>true</code> to run an import data repository task to import metadata from the data repository to the file system after the data repository association is created. Default is <code>false</code>.',
    ),
  ),
  'ImportedFileChunkSize?': type(MegabytesSchema).and(
    type('unknown').describe(
      '<p>For files imported from a data repository, this value determines the stripe count and maximum amount of data per file (in MiB) stored on a single physical disk. The maximum number of disks that a single file can be striped across is limited by the total number of disks that make up the file system.</p> <p>The default chunk size is 1,024 MiB (1 GiB) and can go as high as 512,000 MiB (500 GiB). Amazon S3 objects have a maximum size of 5 TB.</p>',
    ),
  ),
  'S3?': type(S3DataRepositoryConfigurationSchema).and(
    type('unknown').describe(
      'The configuration for an Amazon S3 data repository linked to an Amazon FSx Lustre file system with a data repository association. The configuration defines which file events (new, changed, or deleted files or directories) are automatically imported from the linked data repository to the file system or automatically exported from the file system to the data repository.',
    ),
  ),
  'ClientRequestToken?': ClientRequestTokenSchema,
  'Tags?': TagsSchema,
})

export type CreateDataRepositoryAssociationRequest =
  typeof CreateDataRepositoryAssociationRequestSchema.infer

export const DataRepositoryTaskTypeSchema = type(
  "'EXPORT_TO_REPOSITORY' | 'IMPORT_METADATA_FROM_REPOSITORY' | 'RELEASE_DATA_FROM_FILESYSTEM' | 'AUTO_RELEASE_DATA'",
)

export type DataRepositoryTaskType = typeof DataRepositoryTaskTypeSchema.infer

export const StartTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type StartTime = typeof StartTimeSchema.infer

export const EndTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type EndTime = typeof EndTimeSchema.infer

export const DataRepositoryTaskPathSchema = type('string')
  .and(/^[^\u0000\u0085\u2028\u2029\r\n]{0,4096}$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type DataRepositoryTaskPath = typeof DataRepositoryTaskPathSchema.infer

export const DataRepositoryTaskPathsSchema = type(type(DataRepositoryTaskPathSchema).array()).and(
  type('unknown[] <= 100'),
)

export type DataRepositoryTaskPaths = typeof DataRepositoryTaskPathsSchema.infer

export const DataRepositoryTaskFailureDetailsSchema = type({
  'Message?': ErrorMessageSchema,
}).describe(
  'Provides information about why a data repository task failed. Only populated when the task <code>Lifecycle</code> is set to <code>FAILED</code>.',
)

export type DataRepositoryTaskFailureDetails = typeof DataRepositoryTaskFailureDetailsSchema.infer

export const TotalCountSchema = type('number.integer')

export type TotalCount = typeof TotalCountSchema.infer

export const SucceededCountSchema = type('number.integer')

export type SucceededCount = typeof SucceededCountSchema.infer

export const FailedCountSchema = type('number.integer')

export type FailedCount = typeof FailedCountSchema.infer

export const LastUpdatedTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LastUpdatedTime = typeof LastUpdatedTimeSchema.infer

export const ReleasedCapacitySchema = type('number.integer')

export type ReleasedCapacity = typeof ReleasedCapacitySchema.infer

export const DataRepositoryTaskStatusSchema = type({
  'TotalCount?': type(TotalCountSchema).and(
    type('unknown').describe(
      'The total number of files that the task will process. While a task is executing, the sum of <code>SucceededCount</code> plus <code>FailedCount</code> may not equal <code>TotalCount</code>. When the task is complete, <code>TotalCount</code> equals the sum of <code>SucceededCount</code> plus <code>FailedCount</code>.',
    ),
  ),
  'SucceededCount?': type(SucceededCountSchema).and(
    type('unknown').describe(
      'A running total of the number of files that the task has successfully processed.',
    ),
  ),
  'FailedCount?': type(FailedCountSchema).and(
    type('unknown').describe(
      'A running total of the number of files that the task failed to process.',
    ),
  ),
  'LastUpdatedTime?': type(LastUpdatedTimeSchema).and(
    type('unknown').describe('The time at which the task status was last updated.'),
  ),
  'ReleasedCapacity?': type(ReleasedCapacitySchema).and(
    type('unknown').describe(
      'The total amount of data, in GiB, released by an Amazon File Cache AUTO_RELEASE_DATA task that automatically releases files from the cache.',
    ),
  ),
}).describe(
  'Provides the task status showing a running total of the total number of files to be processed, the number successfully processed, and the number of files the task failed to process.',
)

export type DataRepositoryTaskStatus = typeof DataRepositoryTaskStatusSchema.infer

export const ReportFormatSchema = type("'REPORT_CSV_20191124'")

export type ReportFormat = typeof ReportFormatSchema.infer

export const ReportScopeSchema = type("'FAILED_FILES_ONLY'")

export type ReportScope = typeof ReportScopeSchema.infer

export const CompletionReportSchema = type({
  Enabled: type(FlagSchema).and(
    type('unknown').describe(
      'Set <code>Enabled</code> to <code>True</code> to generate a <code>CompletionReport</code> when the task completes. If set to <code>true</code>, then you need to provide a report <code>Scope</code>, <code>Path</code>, and <code>Format</code>. Set <code>Enabled</code> to <code>False</code> if you do not want a <code>CompletionReport</code> generated when the task completes.',
    ),
  ),
  'Path?': type(ArchivePathSchema).and(
    type('unknown').describe(
      'Required if <code>Enabled</code> is set to <code>true</code>. Specifies the location of the report on the file system\'s linked S3 data repository. An absolute path that defines where the completion report will be stored in the destination location. The <code>Path</code> you provide must be located within the file system’s ExportPath. An example <code>Path</code> value is "s3://myBucket/myExportPath/optionalPrefix". The report provides the following information for each file in the report: FilePath, FileStatus, and ErrorCode.',
    ),
  ),
  'Format?': type(ReportFormatSchema).and(
    type('unknown').describe(
      'Required if <code>Enabled</code> is set to <code>true</code>. Specifies the format of the <code>CompletionReport</code>. <code>REPORT_CSV_20191124</code> is the only format currently supported. When <code>Format</code> is set to <code>REPORT_CSV_20191124</code>, the <code>CompletionReport</code> is provided in CSV format, and is delivered to <code>{path}/task-{id}/failures.csv</code>. ',
    ),
  ),
  'Scope?': type(ReportScopeSchema).and(
    type('unknown').describe(
      'Required if <code>Enabled</code> is set to <code>true</code>. Specifies the scope of the <code>CompletionReport</code>; <code>FAILED_FILES_ONLY</code> is the only scope currently supported. When <code>Scope</code> is set to <code>FAILED_FILES_ONLY</code>, the <code>CompletionReport</code> only contains information about files that the data repository task failed to process.',
    ),
  ),
}).describe(
  "Provides a report detailing the data repository task results of the files processed that match the criteria specified in the report <code>Scope</code> parameter. FSx delivers the report to the file system's linked data repository in Amazon S3, using the path specified in the report <code>Path</code> parameter. You can specify whether or not a report gets generated for a task using the <code>Enabled</code> parameter.",
)

export type CompletionReport = typeof CompletionReportSchema.infer

export const CapacityToReleaseSchema = type('number.integer >= 1 & number.integer <= 2147483647')

export type CapacityToRelease = typeof CapacityToReleaseSchema.infer

export const DataRepositoryTaskSchema = type({
  TaskId: type(TaskIdSchema).and(
    type('unknown').describe(
      'The system-generated, unique 17-digit ID of the data repository task.',
    ),
  ),
  Lifecycle: type(DataRepositoryTaskLifecycleSchema).and(
    type('unknown').describe(
      '<p>The lifecycle status of the data repository task, as follows:</p> <ul> <li> <p> <code>PENDING</code> - The task has not started.</p> </li> <li> <p> <code>EXECUTING</code> - The task is in process.</p> </li> <li> <p> <code>FAILED</code> - The task was not able to be completed. For example, there may be files the task failed to process. The <a>DataRepositoryTaskFailureDetails</a> property provides more information about task failures.</p> </li> <li> <p> <code>SUCCEEDED</code> - The task has completed successfully.</p> </li> <li> <p> <code>CANCELED</code> - The task was canceled and it did not complete.</p> </li> <li> <p> <code>CANCELING</code> - The task is in process of being canceled.</p> </li> </ul> <note> <p>You cannot delete an FSx for Lustre file system if there are data repository tasks for the file system in the <code>PENDING</code> or <code>EXECUTING</code> states. Please retry when the data repository task is finished (with a status of <code>CANCELED</code>, <code>SUCCEEDED</code>, or <code>FAILED</code>). You can use the DescribeDataRepositoryTask action to monitor the task status. Contact the FSx team if you need to delete your file system immediately.</p> </note>',
    ),
  ),
  Type: type(DataRepositoryTaskTypeSchema).and(
    type('unknown').describe(
      '<p>The type of data repository task.</p> <ul> <li> <p> <code>EXPORT_TO_REPOSITORY</code> tasks export from your Amazon FSx for Lustre file system to a linked data repository.</p> </li> <li> <p> <code>IMPORT_METADATA_FROM_REPOSITORY</code> tasks import metadata changes from a linked S3 bucket to your Amazon FSx for Lustre file system.</p> </li> <li> <p> <code>AUTO_RELEASE_DATA</code> tasks automatically release files from an Amazon File Cache resource.</p> </li> <li> <p> <code>RELEASE_DATA_FROM_FILESYSTEM</code> tasks are not supported.</p> </li> </ul>',
    ),
  ),
  CreationTime: CreationTimeSchema,
  'StartTime?': type(StartTimeSchema).and(
    type('unknown').describe('The time the system began processing the task.'),
  ),
  'EndTime?': type(EndTimeSchema).and(
    type('unknown').describe(
      'The time the system completed processing the task, populated after the task is complete.',
    ),
  ),
  'ResourceARN?': ResourceARNSchema,
  'Tags?': TagsSchema,
  'FileSystemId?': type(FileSystemIdSchema).and(
    type('unknown').describe('The globally unique ID of the file system.'),
  ),
  'Paths?': type(DataRepositoryTaskPathsSchema).and(
    type('unknown').describe(
      '<p>An array of paths that specify the data for the data repository task to process. For example, in an EXPORT_TO_REPOSITORY task, the paths specify which data to export to the linked data repository.</p> <p>(Default) If <code>Paths</code> is not specified, Amazon FSx uses the file system root directory.</p>',
    ),
  ),
  'FailureDetails?': type(DataRepositoryTaskFailureDetailsSchema).and(
    type('unknown').describe(
      'Failure message describing why the task failed, it is populated only when <code>Lifecycle</code> is set to <code>FAILED</code>.',
    ),
  ),
  'Status?': type(DataRepositoryTaskStatusSchema).and(
    type('unknown').describe(
      'Provides the status of the number of files that the task has processed successfully and failed to process.',
    ),
  ),
  'Report?': CompletionReportSchema,
  'CapacityToRelease?': type(CapacityToReleaseSchema).and(
    type('unknown').describe(
      'Specifies the amount of data to release, in GiB, by an Amazon File Cache AUTO_RELEASE_DATA task that automatically releases files from the cache.',
    ),
  ),
  'FileCacheId?': type(FileCacheIdSchema).and(
    type('unknown').describe('The system-generated, unique ID of the cache.'),
  ),
}).describe(
  'A description of the data repository task. You use data repository tasks to perform bulk transfer operations between an Amazon FSx for Lustre file system and a linked data repository. An Amazon File Cache resource uses a task to automatically release files from the cache.',
)

export type DataRepositoryTask = typeof DataRepositoryTaskSchema.infer

export const CreateDataRepositoryTaskResponseSchema = type({
  'DataRepositoryTask?': type(DataRepositoryTaskSchema).and(
    type('unknown').describe('The description of the data repository task that you just created.'),
  ),
})

export type CreateDataRepositoryTaskResponse = typeof CreateDataRepositoryTaskResponseSchema.infer

export const CreateDataRepositoryTaskRequestSchema = type({
  Type: type(DataRepositoryTaskTypeSchema).and(
    type('unknown').describe('Specifies the type of data repository task to create.'),
  ),
  'Paths?': type(DataRepositoryTaskPathsSchema).and(
    type('unknown').describe(
      "<p>A list of paths for the data repository task to use when the task is processed. If a path that you provide isn't valid, the task fails.</p> <ul> <li> <p>For export tasks, the list contains paths on the Amazon FSx file system from which the files are exported to the Amazon S3 bucket. The default path is the file system root directory. The paths you provide need to be relative to the mount point of the file system. If the mount point is <code>/mnt/fsx</code> and <code>/mnt/fsx/path1</code> is a directory or file on the file system you want to export, then the path to provide is <code>path1</code>.</p> </li> <li> <p>For import tasks, the list contains paths in the Amazon S3 bucket from which POSIX metadata changes are imported to the Amazon FSx file system. The path can be an S3 bucket or prefix in the format <code>s3://myBucket/myPrefix</code> (where <code>myPrefix</code> is optional).</p> </li> </ul>",
    ),
  ),
  FileSystemId: FileSystemIdSchema,
  Report: type(CompletionReportSchema).and(
    type('unknown').describe(
      'Defines whether or not Amazon FSx provides a CompletionReport once the task has completed. A CompletionReport provides a detailed report on the files that Amazon FSx processed that meet the criteria specified by the <code>Scope</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/task-completion-report.html">Working with Task Completion Reports</a>.',
    ),
  ),
  'ClientRequestToken?': ClientRequestTokenSchema,
  'Tags?': TagsSchema,
  'CapacityToRelease?': type(CapacityToReleaseSchema).and(
    type('unknown').describe(
      'Specifies the amount of data to release, in GiB, by an Amazon File Cache <code>AUTO_RELEASE_DATA</code> task that automatically releases files from the cache.',
    ),
  ),
})

export type CreateDataRepositoryTaskRequest = typeof CreateDataRepositoryTaskRequestSchema.infer

export const DataRepositoryTaskExecutingSchema = type('unknown')

export type DataRepositoryTaskExecuting = typeof DataRepositoryTaskExecutingSchema.infer

export const FileCacheTypeSchema = type("'LUSTRE'")

export type FileCacheType = typeof FileCacheTypeSchema.infer

export const FileCacheLifecycleSchema = type(
  "'AVAILABLE' | 'CREATING' | 'DELETING' | 'UPDATING' | 'FAILED'",
)

export type FileCacheLifecycle = typeof FileCacheLifecycleSchema.infer

export const FileCacheFailureDetailsSchema = type({
  'Message?': type(ErrorMessageSchema).and(
    type('unknown').describe('A message describing any failures that occurred.'),
  ),
}).describe('A structure providing details of any failures that occurred.')

export type FileCacheFailureDetails = typeof FileCacheFailureDetailsSchema.infer

export const CopyTagsToDataRepositoryAssociationsSchema = type('boolean')

export type CopyTagsToDataRepositoryAssociations =
  typeof CopyTagsToDataRepositoryAssociationsSchema.infer

export const FileCacheLustreDeploymentTypeSchema = type("'CACHE_1'")

export type FileCacheLustreDeploymentType = typeof FileCacheLustreDeploymentTypeSchema.infer

export const MetadataStorageCapacitySchema = type(
  'number.integer >= 0 & number.integer <= 2147483647',
)

export type MetadataStorageCapacity = typeof MetadataStorageCapacitySchema.infer

export const FileCacheLustreMetadataConfigurationSchema = type({
  StorageCapacity: type(MetadataStorageCapacitySchema).and(
    type('unknown').describe(
      'The storage capacity of the Lustre MDT (Metadata Target) storage volume in gibibytes (GiB). The only supported value is <code>2400</code> GiB.',
    ),
  ),
}).describe(
  'The configuration for a Lustre MDT (Metadata Target) storage volume. The metadata on Amazon File Cache is managed by a Lustre Metadata Server (MDS) while the actual metadata is persisted on an MDT.',
)

export type FileCacheLustreMetadataConfiguration =
  typeof FileCacheLustreMetadataConfigurationSchema.infer

export const FileCacheLustreConfigurationSchema = type({
  'PerUnitStorageThroughput?': type(PerUnitStorageThroughputSchema).and(
    type('unknown').describe(
      'Per unit storage throughput represents the megabytes per second of read or write throughput per 1 tebibyte of storage provisioned. Cache throughput capacity is equal to Storage capacity (TiB) * PerUnitStorageThroughput (MB/s/TiB). The only supported value is <code>1000</code>.',
    ),
  ),
  'DeploymentType?': type(FileCacheLustreDeploymentTypeSchema).and(
    type('unknown').describe(
      'The deployment type of the Amazon File Cache resource, which must be <code>CACHE_1</code>.',
    ),
  ),
  'MountName?': type(LustreFileSystemMountNameSchema).and(
    type('unknown').describe(
      "You use the <code>MountName</code> value when mounting the cache. If you pass a cache ID to the <code>DescribeFileCaches</code> operation, it returns the the <code>MountName</code> value as part of the cache's description.",
    ),
  ),
  'WeeklyMaintenanceStartTime?': WeeklyTimeSchema,
  'MetadataConfiguration?': type(FileCacheLustreMetadataConfigurationSchema).and(
    type('unknown').describe(
      'The configuration for a Lustre MDT (Metadata Target) storage volume.',
    ),
  ),
  'LogConfiguration?': type(LustreLogConfigurationSchema).and(
    type('unknown').describe(
      'The configuration for Lustre logging used to write the enabled logging events for your Amazon File Cache resource to Amazon CloudWatch Logs.',
    ),
  ),
}).describe('The configuration for the Amazon File Cache resource.')

export type FileCacheLustreConfiguration = typeof FileCacheLustreConfigurationSchema.infer

export const DataRepositoryAssociationIdsSchema = type(
  type(DataRepositoryAssociationIdSchema).array(),
).and(type('unknown[] <= 50'))

export type DataRepositoryAssociationIds = typeof DataRepositoryAssociationIdsSchema.infer

export const FileCacheCreatingSchema = type({
  'OwnerId?': AWSAccountIdSchema,
  'CreationTime?': CreationTimeSchema,
  'FileCacheId?': type(FileCacheIdSchema).and(
    type('unknown').describe('The system-generated, unique ID of the cache.'),
  ),
  'FileCacheType?': type(FileCacheTypeSchema).and(
    type('unknown').describe('The type of cache, which must be <code>LUSTRE</code>.'),
  ),
  'FileCacheTypeVersion?': type(FileSystemTypeVersionSchema).and(
    type('unknown').describe('The Lustre version of the cache, which must be <code>2.12</code>.'),
  ),
  'Lifecycle?': type(FileCacheLifecycleSchema).and(
    type('unknown').describe(
      '<p>The lifecycle status of the cache. The following are the possible values and what they mean:</p> <ul> <li> <p> <code>AVAILABLE</code> - The cache is in a healthy state, and is reachable and available for use.</p> </li> <li> <p> <code>CREATING</code> - The new cache is being created.</p> </li> <li> <p> <code>DELETING</code> - An existing cache is being deleted.</p> </li> <li> <p> <code>UPDATING</code> - The cache is undergoing a customer-initiated update.</p> </li> <li> <p> <code>FAILED</code> - An existing cache has experienced an unrecoverable failure. When creating a new cache, the cache was unable to be created.</p> </li> </ul>',
    ),
  ),
  'FailureDetails?': type(FileCacheFailureDetailsSchema).and(
    type('unknown').describe('A structure providing details of any failures that occurred.'),
  ),
  'StorageCapacity?': type(StorageCapacitySchema).and(
    type('unknown').describe('The storage capacity of the cache in gibibytes (GiB).'),
  ),
  'VpcId?': VpcIdSchema,
  'SubnetIds?': SubnetIdsSchema,
  'NetworkInterfaceIds?': NetworkInterfaceIdsSchema,
  'DNSName?': type(DNSNameSchema).and(
    type('unknown').describe('The Domain Name System (DNS) name for the cache.'),
  ),
  'KmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      'Specifies the ID of the Key Management Service (KMS) key to use for encrypting data on an Amazon File Cache. If a <code>KmsKeyId</code> isn\'t specified, the Amazon FSx-managed KMS key for your account is used. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_Encrypt.html">Encrypt</a> in the <i>Key Management Service API Reference</i>.',
    ),
  ),
  'ResourceARN?': ResourceARNSchema,
  'Tags?': TagsSchema,
  'CopyTagsToDataRepositoryAssociations?': type(CopyTagsToDataRepositoryAssociationsSchema).and(
    type('unknown').describe(
      'A boolean flag indicating whether tags for the cache should be copied to data repository associations.',
    ),
  ),
  'LustreConfiguration?': type(FileCacheLustreConfigurationSchema).and(
    type('unknown').describe('The configuration for the Amazon File Cache resource.'),
  ),
  'DataRepositoryAssociationIds?': type(DataRepositoryAssociationIdsSchema).and(
    type('unknown').describe(
      'A list of IDs of data repository associations that are associated with this cache.',
    ),
  ),
}).describe(
  'The response object for the Amazon File Cache resource being created in the <code>CreateFileCache</code> operation.',
)

export type FileCacheCreating = typeof FileCacheCreatingSchema.infer

export const CreateFileCacheResponseSchema = type({
  'FileCache?': type(FileCacheCreatingSchema).and(
    type('unknown').describe('A description of the cache that was created.'),
  ),
})

export type CreateFileCacheResponse = typeof CreateFileCacheResponseSchema.infer

export const SecurityGroupIdSchema = type('string')
  .and(/^(sg-[0-9a-f]{8,})$/)
  .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
  .describe(
    'The ID of your Amazon EC2 security group. This ID is used to control network access to the endpoint that Amazon FSx creates on your behalf in each subnet. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-network-security.html">Amazon EC2 Security groups for Linux instances</a> in the <i>Amazon EC2 User Guide</i>.',
  )

export type SecurityGroupId = typeof SecurityGroupIdSchema.infer

export const SecurityGroupIdsSchema = type(type(SecurityGroupIdSchema).array())
  .and(type('unknown[] <= 50'))
  .describe(
    "A list of IDs specifying the security groups to apply to all network interfaces created for file system access. This list isn't returned in later requests to describe the file system.",
  )

export type SecurityGroupIds = typeof SecurityGroupIdsSchema.infer

export const CreateFileCacheLustreConfigurationSchema = type({
  PerUnitStorageThroughput: type(PerUnitStorageThroughputSchema).and(
    type('unknown').describe(
      'Provisions the amount of read and write throughput for each 1 tebibyte (TiB) of cache storage capacity, in MB/s/TiB. The only supported value is <code>1000</code>.',
    ),
  ),
  DeploymentType: type(FileCacheLustreDeploymentTypeSchema).and(
    type('unknown').describe(
      'Specifies the cache deployment type, which must be <code>CACHE_1</code>.',
    ),
  ),
  'WeeklyMaintenanceStartTime?': WeeklyTimeSchema,
  MetadataConfiguration: type(FileCacheLustreMetadataConfigurationSchema).and(
    type('unknown').describe(
      'The configuration for a Lustre MDT (Metadata Target) storage volume.',
    ),
  ),
}).describe('The Amazon File Cache configuration for the cache that you are creating.')

export type CreateFileCacheLustreConfiguration =
  typeof CreateFileCacheLustreConfigurationSchema.infer

export const FileCacheNFSConfigurationSchema = type({
  Version: type(NfsVersionSchema).and(
    type('unknown').describe(
      'The version of the NFS (Network File System) protocol of the NFS data repository. The only supported value is <code>NFS3</code>, which indicates that the data repository must support the NFSv3 protocol.',
    ),
  ),
  'DnsIps?': type(RepositoryDnsIpsSchema).and(
    type('unknown').describe(
      'A list of up to 2 IP addresses of DNS servers used to resolve the NFS file system domain name. The provided IP addresses can either be the IP addresses of a DNS forwarder or resolver that the customer manages and runs inside the customer VPC, or the IP addresses of the on-premises DNS servers.',
    ),
  ),
}).describe(
  'The configuration for an NFS data repository association (DRA) created during the creation of the Amazon File Cache resource.',
)

export type FileCacheNFSConfiguration = typeof FileCacheNFSConfigurationSchema.infer

export const FileCacheDataRepositoryAssociationSchema = type({
  FileCachePath: type(NamespaceSchema).and(
    type('unknown').describe(
      '<p>A path on the cache that points to a high-level directory (such as <code>/ns1/</code>) or subdirectory (such as <code>/ns1/subdir/</code>) that will be mapped 1-1 with <code>DataRepositoryPath</code>. The leading forward slash in the name is required. Two data repository associations cannot have overlapping cache paths. For example, if a data repository is associated with cache path <code>/ns1/</code>, then you cannot link another data repository with cache path <code>/ns1/ns2</code>.</p> <p>This path specifies where in your cache files will be exported from. This cache directory can be linked to only one data repository, and no data repository other can be linked to the directory.</p> <note> <p>The cache path can only be set to root (/) on an NFS DRA when <code>DataRepositorySubdirectories</code> is specified. If you specify root (/) as the cache path, you can create only one DRA on the cache.</p> <p>The cache path cannot be set to root (/) for an S3 DRA.</p> </note>',
    ),
  ),
  DataRepositoryPath: type(ArchivePathSchema).and(
    type('unknown').describe(
      '<p>The path to the S3 or NFS data repository that links to the cache. You must provide one of the following paths:</p> <ul> <li> <p>The path can be an NFS data repository that links to the cache. The path can be in one of two formats:</p> <ul> <li> <p>If you are not using the <code>DataRepositorySubdirectories</code> parameter, the path is to an NFS Export directory (or one of its subdirectories) in the format <code>nsf://nfs-domain-name/exportpath</code>. You can therefore link a single NFS Export to a single data repository association.</p> </li> <li> <p>If you are using the <code>DataRepositorySubdirectories</code> parameter, the path is the domain name of the NFS file system in the format <code>nfs://filer-domain-name</code>, which indicates the root of the subdirectories specified with the <code>DataRepositorySubdirectories</code> parameter.</p> </li> </ul> </li> <li> <p>The path can be an S3 bucket or prefix in the format <code>s3://myBucket/myPrefix/</code>.</p> </li> </ul>',
    ),
  ),
  'DataRepositorySubdirectories?': type(SubDirectoriesPathsSchema).and(
    type('unknown').describe(
      'A list of NFS Exports that will be linked with this data repository association. The Export paths are in the format <code>/exportpath1</code>. To use this parameter, you must configure <code>DataRepositoryPath</code> as the domain name of the NFS file system. The NFS file system domain name in effect is the root of the subdirectories. Note that <code>DataRepositorySubdirectories</code> is not supported for S3 data repositories.',
    ),
  ),
  'NFS?': type(FileCacheNFSConfigurationSchema).and(
    type('unknown').describe(
      'The configuration for a data repository association that links an Amazon File Cache resource to an NFS data repository.',
    ),
  ),
}).describe(
  '<p>The configuration for a data repository association (DRA) to be created during the Amazon File Cache resource creation. The DRA links the cache to either an Amazon S3 bucket or prefix, or a Network File System (NFS) data repository that supports the NFSv3 protocol.</p> <p>The DRA does not support automatic import or automatic export.</p>',
)

export type FileCacheDataRepositoryAssociation =
  typeof FileCacheDataRepositoryAssociationSchema.infer

export const CreateFileCacheDataRepositoryAssociationsSchema = type(
  type(FileCacheDataRepositoryAssociationSchema).array(),
).and(type('unknown[] <= 8'))

export type CreateFileCacheDataRepositoryAssociations =
  typeof CreateFileCacheDataRepositoryAssociationsSchema.infer

export const CreateFileCacheRequestSchema = type({
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      '<p>An idempotency token for resource creation, in a string of up to 63 ASCII characters. This token is automatically filled on your behalf when you use the Command Line Interface (CLI) or an Amazon Web Services SDK.</p> <p>By using the idempotent operation, you can retry a <code>CreateFileCache</code> operation without the risk of creating an extra cache. This approach can be useful when an initial call fails in a way that makes it unclear whether a cache was created. Examples are if a transport level timeout occurred, or your connection was reset. If you use the same client request token and the initial call created a cache, the client receives success as long as the parameters are the same.</p>',
    ),
  ),
  FileCacheType: type(FileCacheTypeSchema).and(
    type('unknown').describe(
      "The type of cache that you're creating, which must be <code>LUSTRE</code>.",
    ),
  ),
  FileCacheTypeVersion: type(FileSystemTypeVersionSchema).and(
    type('unknown').describe(
      "Sets the Lustre version for the cache that you're creating, which must be <code>2.12</code>.",
    ),
  ),
  StorageCapacity: type(StorageCapacitySchema).and(
    type('unknown').describe(
      'The storage capacity of the cache in gibibytes (GiB). Valid values are 1200 GiB, 2400 GiB, and increments of 2400 GiB.',
    ),
  ),
  SubnetIds: SubnetIdsSchema,
  'SecurityGroupIds?': type(SecurityGroupIdsSchema).and(
    type('unknown').describe(
      "A list of IDs specifying the security groups to apply to all network interfaces created for Amazon File Cache access. This list isn't returned in later requests to describe the cache.",
    ),
  ),
  'Tags?': TagsSchema,
  'CopyTagsToDataRepositoryAssociations?': type(CopyTagsToDataRepositoryAssociationsSchema).and(
    type('unknown').describe(
      'A boolean flag indicating whether tags for the cache should be copied to data repository associations. This value defaults to false.',
    ),
  ),
  'KmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      'Specifies the ID of the Key Management Service (KMS) key to use for encrypting data on an Amazon File Cache. If a <code>KmsKeyId</code> isn\'t specified, the Amazon FSx-managed KMS key for your account is used. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_Encrypt.html">Encrypt</a> in the <i>Key Management Service API Reference</i>.',
    ),
  ),
  'LustreConfiguration?': type(CreateFileCacheLustreConfigurationSchema).and(
    type('unknown').describe('The configuration for the Amazon File Cache resource being created.'),
  ),
  'DataRepositoryAssociations?': type(CreateFileCacheDataRepositoryAssociationsSchema).and(
    type('unknown').describe(
      "<p>A list of up to 8 configurations for data repository associations (DRAs) to be created during the cache creation. The DRAs link the cache to either an Amazon S3 data repository or a Network File System (NFS) data repository that supports the NFSv3 protocol.</p> <p>The DRA configurations must meet the following requirements:</p> <ul> <li> <p>All configurations on the list must be of the same data repository type, either all S3 or all NFS. A cache can't link to different data repository types at the same time.</p> </li> <li> <p>An NFS DRA must link to an NFS file system that supports the NFSv3 protocol.</p> </li> </ul> <p>DRA automatic import and automatic export is not supported.</p>",
    ),
  ),
})

export type CreateFileCacheRequest = typeof CreateFileCacheRequestSchema.infer

export const InvalidNetworkSettingsSchema = type('unknown')

export type InvalidNetworkSettings = typeof InvalidNetworkSettingsSchema.infer

export const InvalidPerUnitStorageThroughputSchema = type('unknown')

export type InvalidPerUnitStorageThroughput = typeof InvalidPerUnitStorageThroughputSchema.infer

export const MissingFileCacheConfigurationSchema = type('unknown')

export type MissingFileCacheConfiguration = typeof MissingFileCacheConfigurationSchema.infer

export const CreateFileSystemResponseSchema = type({
  'FileSystem?': type(FileSystemSchema).and(
    type('unknown').describe('The configuration of the file system that was created.'),
  ),
}).describe('The response object returned after the file system is created.')

export type CreateFileSystemResponse = typeof CreateFileSystemResponseSchema.infer

export const DirectoryPasswordSchema = type('string')
  .and(/^.{1,256}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DirectoryPassword = typeof DirectoryPasswordSchema.infer

export const SelfManagedActiveDirectoryConfigurationSchema = type({
  DomainName: type(ActiveDirectoryFullyQualifiedNameSchema).and(
    type('unknown').describe(
      'The fully qualified domain name of the self-managed AD directory, such as <code>corp.example.com</code>.',
    ),
  ),
  'OrganizationalUnitDistinguishedName?': type(OrganizationalUnitDistinguishedNameSchema).and(
    type('unknown').describe(
      '<p>(Optional) The fully qualified distinguished name of the organizational unit within your self-managed AD directory. Amazon FSx only accepts OU as the direct parent of the file system. An example is <code>OU=FSx,DC=yourdomain,DC=corp,DC=com</code>. To learn more, see <a href="https://tools.ietf.org/html/rfc2253">RFC 2253</a>. If none is provided, the FSx file system is created in the default location of your self-managed AD directory. </p> <important> <p>Only Organizational Unit (OU) objects can be the direct parent of the file system that you\'re creating.</p> </important>',
    ),
  ),
  'FileSystemAdministratorsGroup?': type(FileSystemAdministratorsGroupNameSchema).and(
    type('unknown').describe(
      "(Optional) The name of the domain group whose members are granted administrative privileges for the file system. Administrative privileges include taking ownership of files and folders, setting audit controls (audit ACLs) on files and folders, and administering the file system remotely by using the FSx Remote PowerShell. The group that you specify must already exist in your domain. If you don't provide one, your AD domain's Domain Admins group is used.",
    ),
  ),
  UserName: type(DirectoryUserNameSchema).and(
    type('unknown').describe(
      'The user name for the service account on your self-managed AD domain that Amazon FSx will use to join to your AD domain. This account must have the permission to join computers to the domain in the organizational unit provided in <code>OrganizationalUnitDistinguishedName</code>, or in the default location of your AD domain.',
    ),
  ),
  Password: type(DirectoryPasswordSchema).and(
    type('unknown').describe(
      'The password for the service account on your self-managed AD domain that Amazon FSx will use to join to your AD domain.',
    ),
  ),
  DnsIps: type(DnsIpsSchema).and(
    type('unknown').describe(
      'A list of up to three IP addresses of DNS servers or domain controllers in the self-managed AD directory. ',
    ),
  ),
}).describe(
  'The configuration that Amazon FSx uses to join a FSx for Windows File Server file system or an ONTAP storage virtual machine (SVM) to a self-managed (including on-premises) Microsoft Active Directory (AD) directory. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/self-managed-AD.html"> Using Amazon FSx with your self-managed Microsoft Active Directory</a> or <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/managing-svms.html">Managing SVMs</a>.',
)

export type SelfManagedActiveDirectoryConfiguration =
  typeof SelfManagedActiveDirectoryConfigurationSchema.infer

export const WindowsAuditLogCreateConfigurationSchema = type({
  FileAccessAuditLogLevel: type(WindowsAccessAuditLogLevelSchema).and(
    type('unknown').describe(
      '<p>Sets which attempt type is logged by Amazon FSx for file and folder accesses.</p> <ul> <li> <p> <code>SUCCESS_ONLY</code> - only successful attempts to access files or folders are logged.</p> </li> <li> <p> <code>FAILURE_ONLY</code> - only failed attempts to access files or folders are logged.</p> </li> <li> <p> <code>SUCCESS_AND_FAILURE</code> - both successful attempts and failed attempts to access files or folders are logged.</p> </li> <li> <p> <code>DISABLED</code> - access auditing of files and folders is turned off.</p> </li> </ul>',
    ),
  ),
  FileShareAccessAuditLogLevel: type(WindowsAccessAuditLogLevelSchema).and(
    type('unknown').describe(
      '<p>Sets which attempt type is logged by Amazon FSx for file share accesses.</p> <ul> <li> <p> <code>SUCCESS_ONLY</code> - only successful attempts to access file shares are logged.</p> </li> <li> <p> <code>FAILURE_ONLY</code> - only failed attempts to access file shares are logged.</p> </li> <li> <p> <code>SUCCESS_AND_FAILURE</code> - both successful attempts and failed attempts to access file shares are logged.</p> </li> <li> <p> <code>DISABLED</code> - access auditing of file shares is turned off.</p> </li> </ul>',
    ),
  ),
  'AuditLogDestination?': type(GeneralARNSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) that specifies the destination of the audit logs.</p> <p>The destination can be any Amazon CloudWatch Logs log group ARN or Amazon Kinesis Data Firehose delivery stream ARN, with the following requirements:</p> <ul> <li> <p>The destination ARN that you provide (either CloudWatch Logs log group or Kinesis Data Firehose delivery stream) must be in the same Amazon Web Services partition, Amazon Web Services Region, and Amazon Web Services account as your Amazon FSx file system.</p> </li> <li> <p>The name of the Amazon CloudWatch Logs log group must begin with the <code>/aws/fsx</code> prefix. The name of the Amazon Kinesis Data Firehouse delivery stream must begin with the <code>aws-fsx</code> prefix.</p> </li> <li> <p>If you do not provide a destination in <code>AuditLogDestination</code>, Amazon FSx will create and use a log stream in the CloudWatch Logs <code>/aws/fsx/windows</code> log group.</p> </li> <li> <p>If <code>AuditLogDestination</code> is provided and the resource does not exist, the request will fail with a <code>BadRequest</code> error.</p> </li> <li> <p>If <code>FileAccessAuditLogLevel</code> and <code>FileShareAccessAuditLogLevel</code> are both set to <code>DISABLED</code>, you cannot specify a destination in <code>AuditLogDestination</code>.</p> </li> </ul>',
    ),
  ),
}).describe(
  'The Windows file access auditing configuration used when creating or updating an Amazon FSx for Windows File Server file system.',
)

export type WindowsAuditLogCreateConfiguration =
  typeof WindowsAuditLogCreateConfigurationSchema.infer

export const CreateFileSystemWindowsConfigurationSchema = type({
  'ActiveDirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe(
      "The ID for an existing Amazon Web Services Managed Microsoft Active Directory (AD) instance that the file system should join when it's created.",
    ),
  ),
  'SelfManagedActiveDirectoryConfiguration?': SelfManagedActiveDirectoryConfigurationSchema,
  'DeploymentType?': type(WindowsDeploymentTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies the file system deployment type, valid values are the following:</p> <ul> <li> <p> <code>MULTI_AZ_1</code> - Deploys a high availability file system that is configured for Multi-AZ redundancy to tolerate temporary Availability Zone (AZ) unavailability. You can only deploy a Multi-AZ file system in Amazon Web Services Regions that have a minimum of three Availability Zones. Also supports HDD storage type</p> </li> <li> <p> <code>SINGLE_AZ_1</code> - (Default) Choose to deploy a file system that is configured for single AZ redundancy.</p> </li> <li> <p> <code>SINGLE_AZ_2</code> - The latest generation Single AZ file system. Specifies a file system that is configured for single AZ redundancy and supports HDD storage type.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/high-availability-multiAZ.html"> Availability and Durability: Single-AZ and Multi-AZ File Systems</a>.</p>',
    ),
  ),
  'PreferredSubnetId?': type(SubnetIdSchema).and(
    type('unknown').describe(
      'Required when <code>DeploymentType</code> is set to <code>MULTI_AZ_1</code>. This specifies the subnet in which you want the preferred file server to be located. For in-Amazon Web Services applications, we recommend that you launch your clients in the same Availability Zone (AZ) as your preferred file server to reduce cross-AZ data transfer costs and minimize latency. ',
    ),
  ),
  ThroughputCapacity: type(MegabytesPerSecondSchema).and(
    type('unknown').describe(
      'Sets the throughput capacity of an Amazon FSx file system, measured in megabytes per second (MB/s), in 2 to the <i>n</i>th increments, between 2^3 (8) and 2^11 (2048).',
    ),
  ),
  'WeeklyMaintenanceStartTime?': type(WeeklyTimeSchema).and(
    type('unknown').describe(
      'The preferred start time to perform weekly maintenance, formatted d:HH:MM in the UTC time zone, where d is the weekday number, from 1 through 7, beginning with Monday and ending with Sunday.',
    ),
  ),
  'DailyAutomaticBackupStartTime?': type(DailyTimeSchema).and(
    type('unknown').describe(
      'The preferred time to take daily automatic backups, formatted HH:MM in the UTC time zone.',
    ),
  ),
  'AutomaticBackupRetentionDays?': type(AutomaticBackupRetentionDaysSchema).and(
    type('unknown').describe(
      'The number of days to retain automatic backups. The default is to retain backups for 7 days. Setting this value to 0 disables the creation of automatic backups. The maximum retention period for backups is 90 days.',
    ),
  ),
  'CopyTagsToBackups?': type(FlagSchema).and(
    type('unknown').describe(
      "A boolean flag indicating whether tags for the file system should be copied to backups. This value defaults to false. If it's set to true, all tags for the file system are copied to all automatic and user-initiated backups where the user doesn't specify tags. If this value is true, and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the file system, regardless of this value.",
    ),
  ),
  'Aliases?': type(AlternateDNSNamesSchema).and(
    type('unknown').describe(
      '<p>An array of one or more DNS alias names that you want to associate with the Amazon FSx file system. Aliases allow you to use existing DNS names to access the data in your Amazon FSx file system. You can associate up to 50 aliases with a file system at any time. You can associate additional DNS aliases after you create the file system using the AssociateFileSystemAliases operation. You can remove DNS aliases from the file system after it is created using the DisassociateFileSystemAliases operation. You only need to specify the alias name in the request payload.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-dns-aliases.html">Working with DNS Aliases</a> and <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/walkthrough05-file-system-custom-CNAME.html">Walkthrough 5: Using DNS aliases to access your file system</a>, including additional steps you must take to be able to access your file system using a DNS alias.</p> <p>An alias name has to meet the following requirements:</p> <ul> <li> <p>Formatted as a fully-qualified domain name (FQDN), <code>hostname.domain</code>, for example, <code>accounting.example.com</code>.</p> </li> <li> <p>Can contain alphanumeric characters, the underscore (_), and the hyphen (-).</p> </li> <li> <p>Cannot start or end with a hyphen.</p> </li> <li> <p>Can start with a numeric.</p> </li> </ul> <p>For DNS alias names, Amazon FSx stores alphabetic characters as lowercase letters (a-z), regardless of how you specify them: as uppercase letters, lowercase letters, or the corresponding letters in escape codes.</p>',
    ),
  ),
  'AuditLogConfiguration?': type(WindowsAuditLogCreateConfigurationSchema).and(
    type('unknown').describe(
      'The configuration that Amazon FSx for Windows File Server uses to audit and log user accesses of files, folders, and file shares on the Amazon FSx for Windows File Server file system.',
    ),
  ),
}).describe(
  'The configuration object for the Microsoft Windows file system used in <code>CreateFileSystem</code> and <code>CreateFileSystemFromBackup</code> operations.',
)

export type CreateFileSystemWindowsConfiguration =
  typeof CreateFileSystemWindowsConfigurationSchema.infer

export const LustreLogCreateConfigurationSchema = type({
  Level: type(LustreAccessAuditLogLevelSchema).and(
    type('unknown').describe(
      '<p>Sets which data repository events are logged by Amazon FSx.</p> <ul> <li> <p> <code>WARN_ONLY</code> - only warning events are logged.</p> </li> <li> <p> <code>ERROR_ONLY</code> - only error events are logged.</p> </li> <li> <p> <code>WARN_ERROR</code> - both warning events and error events are logged.</p> </li> <li> <p> <code>DISABLED</code> - logging of data repository events is turned off.</p> </li> </ul>',
    ),
  ),
  'Destination?': type(GeneralARNSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) that specifies the destination of the logs.</p> <p>The destination can be any Amazon CloudWatch Logs log group ARN, with the following requirements:</p> <ul> <li> <p>The destination ARN that you provide must be in the same Amazon Web Services partition, Amazon Web Services Region, and Amazon Web Services account as your Amazon FSx file system.</p> </li> <li> <p>The name of the Amazon CloudWatch Logs log group must begin with the <code>/aws/fsx</code> prefix.</p> </li> <li> <p>If you do not provide a destination, Amazon FSx will create and use a log stream in the CloudWatch Logs <code>/aws/fsx/lustre</code> log group (for Amazon FSx for Lustre) or <code>/aws/fsx/filecache</code> (for Amazon File Cache).</p> </li> <li> <p>If <code>Destination</code> is provided and the resource does not exist, the request will fail with a <code>BadRequest</code> error.</p> </li> <li> <p>If <code>Level</code> is set to <code>DISABLED</code>, you cannot specify a destination in <code>Destination</code>.</p> </li> </ul>',
    ),
  ),
}).describe(
  "<p>The Lustre logging configuration used when creating or updating an Amazon FSx for Lustre file system. An Amazon File Cache is created with Lustre logging enabled by default, with a setting of <code>WARN_ERROR</code> for the logging events. which can't be changed.</p> <p>Lustre logging writes the enabled logging events for your file system or cache to Amazon CloudWatch Logs.</p>",
)

export type LustreLogCreateConfiguration = typeof LustreLogCreateConfigurationSchema.infer

export const CreateFileSystemLustreConfigurationSchema = type({
  'WeeklyMaintenanceStartTime?': type(WeeklyTimeSchema).and(
    type('unknown').describe(
      '(Optional) The preferred start time to perform weekly maintenance, formatted d:HH:MM in the UTC time zone, where d is the weekday number, from 1 through 7, beginning with Monday and ending with Sunday.',
    ),
  ),
  'ImportPath?': type(ArchivePathSchema).and(
    type('unknown').describe(
      "<p>(Optional) The path to the Amazon S3 bucket (including the optional prefix) that you're using as the data repository for your Amazon FSx for Lustre file system. The root of your FSx for Lustre file system will be mapped to the root of the Amazon S3 bucket you select. An example is <code>s3://import-bucket/optional-prefix</code>. If you specify a prefix after the Amazon S3 bucket name, only object keys with that prefix are loaded into the file system.</p> <note> <p>This parameter is not supported for file systems with a data repository association.</p> </note>",
    ),
  ),
  'ExportPath?': type(ArchivePathSchema).and(
    type('unknown').describe(
      '<p>(Optional) Specifies the path in the Amazon S3 bucket where the root of your Amazon FSx file system is exported. The path must use the same Amazon S3 bucket as specified in ImportPath. You can provide an optional prefix to which new and changed data is to be exported from your Amazon FSx for Lustre file system. If an <code>ExportPath</code> value is not provided, Amazon FSx sets a default export path, <code>s3://import-bucket/FSxLustre[creation-timestamp]</code>. The timestamp is in UTC format, for example <code>s3://import-bucket/FSxLustre20181105T222312Z</code>.</p> <p>The Amazon S3 export bucket must be the same as the import bucket specified by <code>ImportPath</code>. If you specify only a bucket name, such as <code>s3://import-bucket</code>, you get a 1:1 mapping of file system objects to S3 bucket objects. This mapping means that the input data in S3 is overwritten on export. If you provide a custom prefix in the export path, such as <code>s3://import-bucket/[custom-optional-prefix]</code>, Amazon FSx exports the contents of your file system to that export prefix in the Amazon S3 bucket.</p> <note> <p>This parameter is not supported for file systems with a data repository association.</p> </note>',
    ),
  ),
  'ImportedFileChunkSize?': type(MegabytesSchema).and(
    type('unknown').describe(
      '<p>(Optional) For files imported from a data repository, this value determines the stripe count and maximum amount of data per file (in MiB) stored on a single physical disk. The maximum number of disks that a single file can be striped across is limited by the total number of disks that make up the file system.</p> <p>The default chunk size is 1,024 MiB (1 GiB) and can go as high as 512,000 MiB (500 GiB). Amazon S3 objects have a maximum size of 5 TB.</p> <note> <p>This parameter is not supported for file systems with a data repository association.</p> </note>',
    ),
  ),
  'DeploymentType?': type(LustreDeploymentTypeSchema).and(
    type('unknown').describe(
      '<p>(Optional) Choose <code>SCRATCH_1</code> and <code>SCRATCH_2</code> deployment types when you need temporary storage and shorter-term processing of data. The <code>SCRATCH_2</code> deployment type provides in-transit encryption of data and higher burst throughput capacity than <code>SCRATCH_1</code>.</p> <p>Choose <code>PERSISTENT_1</code> for longer-term storage and for throughput-focused workloads that aren’t latency-sensitive. <code>PERSISTENT_1</code> supports encryption of data in transit, and is available in all Amazon Web Services Regions in which FSx for Lustre is available.</p> <p>Choose <code>PERSISTENT_2</code> for longer-term storage and for latency-sensitive workloads that require the highest levels of IOPS/throughput. <code>PERSISTENT_2</code> supports SSD storage, and offers higher <code>PerUnitStorageThroughput</code> (up to 1000 MB/s/TiB). <code>PERSISTENT_2</code> is available in a limited number of Amazon Web Services Regions. For more information, and an up-to-date list of Amazon Web Services Regions in which <code>PERSISTENT_2</code> is available, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/using-fsx-lustre.html#lustre-deployment-types">File system deployment options for FSx for Lustre</a> in the <i>Amazon FSx for Lustre User Guide</i>.</p> <note> <p>If you choose <code>PERSISTENT_2</code>, and you set <code>FileSystemTypeVersion</code> to <code>2.10</code>, the <code>CreateFileSystem</code> operation fails.</p> </note> <p>Encryption of data in transit is automatically turned on when you access <code>SCRATCH_2</code>, <code>PERSISTENT_1</code> and <code>PERSISTENT_2</code> file systems from Amazon EC2 instances that support automatic encryption in the Amazon Web Services Regions where they are available. For more information about encryption in transit for FSx for Lustre file systems, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/encryption-in-transit-fsxl.html">Encrypting data in transit</a> in the <i>Amazon FSx for Lustre User Guide</i>. </p> <p>(Default = <code>SCRATCH_1</code>)</p>',
    ),
  ),
  'AutoImportPolicy?': type(AutoImportPolicyTypeSchema).and(
    type('unknown').describe(
      '<p> (Optional) When you create your file system, your existing S3 objects appear as file and directory listings. Use this parameter to choose how Amazon FSx keeps your file and directory listings up to date as you add or modify objects in your linked S3 bucket. <code>AutoImportPolicy</code> can have the following values:</p> <ul> <li> <p> <code>NONE</code> - (Default) AutoImport is off. Amazon FSx only updates file and directory listings from the linked S3 bucket when the file system is created. FSx does not update file and directory listings for any new or changed objects after choosing this option.</p> </li> <li> <p> <code>NEW</code> - AutoImport is on. Amazon FSx automatically imports directory listings of any new objects added to the linked S3 bucket that do not currently exist in the FSx file system. </p> </li> <li> <p> <code>NEW_CHANGED</code> - AutoImport is on. Amazon FSx automatically imports file and directory listings of any new objects added to the S3 bucket and any existing objects that are changed in the S3 bucket after you choose this option.</p> </li> <li> <p> <code>NEW_CHANGED_DELETED</code> - AutoImport is on. Amazon FSx automatically imports file and directory listings of any new objects added to the S3 bucket, any existing objects that are changed in the S3 bucket, and any objects that were deleted in the S3 bucket.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/older-deployment-types.html#legacy-auto-import-from-s3"> Automatically import updates from your S3 bucket</a>.</p> <note> <p>This parameter is not supported for file systems with a data repository association.</p> </note>',
    ),
  ),
  'PerUnitStorageThroughput?': type(PerUnitStorageThroughputSchema).and(
    type('unknown').describe(
      '<p>Required with <code>PERSISTENT_1</code> and <code>PERSISTENT_2</code> deployment types, provisions the amount of read and write throughput for each 1 tebibyte (TiB) of file system storage capacity, in MB/s/TiB. File system throughput capacity is calculated by multiplying ﬁle system storage capacity (TiB) by the <code>PerUnitStorageThroughput</code> (MB/s/TiB). For a 2.4-TiB ﬁle system, provisioning 50 MB/s/TiB of <code>PerUnitStorageThroughput</code> yields 120 MB/s of ﬁle system throughput. You pay for the amount of throughput that you provision. </p> <p>Valid values:</p> <ul> <li> <p>For <code>PERSISTENT_1</code> SSD storage: 50, 100, 200 MB/s/TiB.</p> </li> <li> <p>For <code>PERSISTENT_1</code> HDD storage: 12, 40 MB/s/TiB.</p> </li> <li> <p>For <code>PERSISTENT_2</code> SSD storage: 125, 250, 500, 1000 MB/s/TiB.</p> </li> </ul>',
    ),
  ),
  'DailyAutomaticBackupStartTime?': DailyTimeSchema,
  'AutomaticBackupRetentionDays?': AutomaticBackupRetentionDaysSchema,
  'CopyTagsToBackups?': type(FlagSchema).and(
    type('unknown').describe(
      '<p>(Optional) Not available for use with file systems that are linked to a data repository. A boolean flag indicating whether tags for the file system should be copied to backups. The default value is false. If <code>CopyTagsToBackups</code> is set to true, all file system tags are copied to all automatic and user-initiated backups when the user doesn\'t specify any backup-specific tags. If <code>CopyTagsToBackups</code> is set to true and you specify one or more backup tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the file system, regardless of this value.</p> <p>(Default = <code>false</code>)</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/using-backups-fsx.html"> Working with backups</a> in the <i>Amazon FSx for Lustre User Guide</i>.</p>',
    ),
  ),
  'DriveCacheType?': type(DriveCacheTypeSchema).and(
    type('unknown').describe(
      '<p>The type of drive cache used by <code>PERSISTENT_1</code> file systems that are provisioned with HDD storage devices. This parameter is required when storage type is HDD. Set this property to <code>READ</code> to improve the performance for frequently accessed files by caching up to 20% of the total storage capacity of the file system.</p> <p>This parameter is required when <code>StorageType</code> is set to <code>HDD</code>.</p>',
    ),
  ),
  'DataCompressionType?': type(DataCompressionTypeSchema).and(
    type('unknown').describe(
      '<p>Sets the data compression configuration for the file system. <code>DataCompressionType</code> can have the following values:</p> <ul> <li> <p> <code>NONE</code> - (Default) Data compression is turned off when the file system is created.</p> </li> <li> <p> <code>LZ4</code> - Data compression is turned on with the LZ4 algorithm.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/data-compression.html">Lustre data compression</a> in the <i>Amazon FSx for Lustre User Guide</i>.</p>',
    ),
  ),
  'LogConfiguration?': type(LustreLogCreateConfigurationSchema).and(
    type('unknown').describe(
      'The Lustre logging configuration used when creating an Amazon FSx for Lustre file system. When logging is enabled, Lustre logs error and warning events for data repositories associated with your file system to Amazon CloudWatch Logs.',
    ),
  ),
  'RootSquashConfiguration?': type(LustreRootSquashConfigurationSchema).and(
    type('unknown').describe(
      'The Lustre root squash configuration used when creating an Amazon FSx for Lustre file system. When enabled, root squash restricts root-level access from clients that try to access your file system as a root user.',
    ),
  ),
}).describe(
  '<p>The Lustre configuration for the file system being created.</p> <note> <p>The following parameters are not supported for file systems with a data repository association created with .</p> <ul> <li> <p> <code>AutoImportPolicy</code> </p> </li> <li> <p> <code>ExportPath</code> </p> </li> <li> <p> <code>ImportedChunkSize</code> </p> </li> <li> <p> <code>ImportPath</code> </p> </li> </ul> </note>',
)

export type CreateFileSystemLustreConfiguration =
  typeof CreateFileSystemLustreConfigurationSchema.infer

export const AdminPasswordSchema = type('string')
  .and(/^[^\u0000\u0085\u2028\u2029\r\n]{8,50}$/)
  .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type AdminPassword = typeof AdminPasswordSchema.infer

export const CreateFileSystemOntapConfigurationSchema = type({
  'AutomaticBackupRetentionDays?': AutomaticBackupRetentionDaysSchema,
  'DailyAutomaticBackupStartTime?': DailyTimeSchema,
  DeploymentType: type(OntapDeploymentTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies the FSx for ONTAP file system deployment type to use in creating the file system. </p> <ul> <li> <p> <code>MULTI_AZ_1</code> - (Default) A high availability file system configured for Multi-AZ redundancy to tolerate temporary Availability Zone (AZ) unavailability. </p> </li> <li> <p> <code>SINGLE_AZ_1</code> - A file system configured for Single-AZ redundancy.</p> </li> </ul> <p>For information about the use cases for Multi-AZ and Single-AZ deployments, refer to <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/high-availability-AZ.html">Choosing a file system deployment type</a>. </p>',
    ),
  ),
  'EndpointIpAddressRange?': type(IpAddressRangeSchema).and(
    type('unknown').describe(
      "(Multi-AZ only) Specifies the IP address range in which the endpoints to access your file system will be created. By default in the Amazon FSx API, Amazon FSx selects an unused IP address range for you from the 198.19.* range. By default in the Amazon FSx console, Amazon FSx chooses the last 64 IP addresses from the VPC’s primary CIDR range to use as the endpoint IP address range for the file system. You can have overlapping endpoint IP addresses for file systems deployed in the same VPC/route tables, as long as they don't overlap with any subnet.",
    ),
  ),
  'FsxAdminPassword?': type(AdminPasswordSchema).and(
    type('unknown').describe(
      'The ONTAP administrative password for the <code>fsxadmin</code> user with which you administer your file system using the NetApp ONTAP CLI and REST API.',
    ),
  ),
  'DiskIopsConfiguration?': type(DiskIopsConfigurationSchema).and(
    type('unknown').describe('The SSD IOPS configuration for the FSx for ONTAP file system.'),
  ),
  'PreferredSubnetId?': type(SubnetIdSchema).and(
    type('unknown').describe(
      'Required when <code>DeploymentType</code> is set to <code>MULTI_AZ_1</code>. This specifies the subnet in which you want the preferred file server to be located.',
    ),
  ),
  'RouteTableIds?': type(RouteTableIdsSchema).and(
    type('unknown').describe(
      "(Multi-AZ only) Specifies the virtual private cloud (VPC) route tables in which your file system's endpoints will be created. You should specify all VPC route tables associated with the subnets in which your clients are located. By default, Amazon FSx selects your VPC's default route table.",
    ),
  ),
  ThroughputCapacity: type(MegabytesPerSecondSchema).and(
    type('unknown').describe(
      "Sets the throughput capacity for the file system that you're creating. Valid values are 128, 256, 512, 1024, 2048, and 4096 MBps.",
    ),
  ),
  'WeeklyMaintenanceStartTime?': WeeklyTimeSchema,
}).describe(
  'The ONTAP configuration properties of the FSx for ONTAP file system that you are creating.',
)

export type CreateFileSystemOntapConfiguration =
  typeof CreateFileSystemOntapConfigurationSchema.infer

export const OpenZFSCreateRootVolumeConfigurationSchema = type({
  'RecordSizeKiB?': type(IntegerRecordSizeKiBSchema).and(
    type('unknown').describe(
      'Specifies the record size of an OpenZFS root volume, in kibibytes (KiB). Valid values are 4, 8, 16, 32, 64, 128, 256, 512, or 1024 KiB. The default is 128 KiB. Most workloads should use the default record size. Database workflows can benefit from a smaller record size, while streaming workflows can benefit from a larger record size. For additional guidance on setting a custom record size, see <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/performance.html#performance-tips-zfs"> Tips for maximizing performance</a> in the <i>Amazon FSx for OpenZFS User Guide</i>.',
    ),
  ),
  'DataCompressionType?': type(OpenZFSDataCompressionTypeSchema).and(
    type('unknown').describe(
      "<p>Specifies the method used to compress the data on the volume. The compression type is <code>NONE</code> by default.</p> <ul> <li> <p> <code>NONE</code> - Doesn't compress the data on the volume. <code>NONE</code> is the default.</p> </li> <li> <p> <code>ZSTD</code> - Compresses the data in the volume using the Zstandard (ZSTD) compression algorithm. Compared to LZ4, Z-Standard provides a better compression ratio to minimize on-disk storage utilization.</p> </li> <li> <p> <code>LZ4</code> - Compresses the data in the volume using the LZ4 compression algorithm. Compared to Z-Standard, LZ4 is less compute-intensive and delivers higher write throughput speeds.</p> </li> </ul>",
    ),
  ),
  'NfsExports?': type(OpenZFSNfsExportsSchema).and(
    type('unknown').describe('The configuration object for mounting a file system.'),
  ),
  'UserAndGroupQuotas?': type(OpenZFSUserAndGroupQuotasSchema).and(
    type('unknown').describe(
      'An object specifying how much storage users or groups can use on the volume.',
    ),
  ),
  'CopyTagsToSnapshots?': type(FlagSchema).and(
    type('unknown').describe(
      "A Boolean value indicating whether tags for the volume should be copied to snapshots of the volume. This value defaults to <code>false</code>. If it's set to <code>true</code>, all tags for the volume are copied to snapshots where the user doesn't specify tags. If this value is <code>true</code> and you specify one or more tags, only the specified tags are copied to snapshots. If you specify one or more tags when creating the snapshot, no tags are copied from the volume, regardless of this value. ",
    ),
  ),
  'ReadOnly?': type(ReadOnlySchema).and(
    type('unknown').describe(
      'A Boolean value indicating whether the volume is read-only. Setting this value to <code>true</code> can be useful after you have completed changes to a volume and no longer want changes to occur. ',
    ),
  ),
}).describe('The configuration of an Amazon FSx for OpenZFS root volume.')

export type OpenZFSCreateRootVolumeConfiguration =
  typeof OpenZFSCreateRootVolumeConfigurationSchema.infer

export const CreateFileSystemOpenZFSConfigurationSchema = type({
  'AutomaticBackupRetentionDays?': AutomaticBackupRetentionDaysSchema,
  'CopyTagsToBackups?': type(FlagSchema).and(
    type('unknown').describe(
      "A Boolean value indicating whether tags for the file system should be copied to backups. This value defaults to <code>false</code>. If it's set to <code>true</code>, all tags for the file system are copied to all automatic and user-initiated backups where the user doesn't specify tags. If this value is <code>true</code>, and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the file system, regardless of this value.",
    ),
  ),
  'CopyTagsToVolumes?': type(FlagSchema).and(
    type('unknown').describe(
      "A Boolean value indicating whether tags for the file system should be copied to volumes. This value defaults to <code>false</code>. If it's set to <code>true</code>, all tags for the file system are copied to volumes where the user doesn't specify tags. If this value is <code>true</code>, and you specify one or more tags, only the specified tags are copied to volumes. If you specify one or more tags when creating the volume, no tags are copied from the file system, regardless of this value.",
    ),
  ),
  'DailyAutomaticBackupStartTime?': DailyTimeSchema,
  DeploymentType: type(OpenZFSDeploymentTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies the file system deployment type. Single AZ deployment types are configured for redundancy within a single Availability Zone in an Amazon Web Services Region . Valid values are the following:</p> <ul> <li> <p> <code>SINGLE_AZ_1</code>- (Default) Creates file systems with throughput capacities of 64 - 4,096 MB/s. <code>Single_AZ_1</code> is available in all Amazon Web Services Regions where Amazon FSx for OpenZFS is available, except US West (Oregon).</p> </li> <li> <p> <code>SINGLE_AZ_2</code>- Creates file systems with throughput capacities of 160 - 10,240 MB/s using an NVMe L2ARC cache. <code>Single_AZ_2</code> is available only in the US East (N. Virginia), US East (Ohio), US West (Oregon), and Europe (Ireland) Amazon Web Services Regions.</p> </li> </ul> <p>For more information, see: <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/availability-durability.html#available-aws-regions">Deployment type availability</a> and <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/performance.html#zfs-fs-performance">File system performance</a> in the <i>Amazon FSx for OpenZFS User Guide</i>.</p>',
    ),
  ),
  ThroughputCapacity: type(MegabytesPerSecondSchema).and(
    type('unknown').describe(
      '<p>Specifies the throughput of an Amazon FSx for OpenZFS file system, measured in megabytes per second (MB/s). Valid values depend on the DeploymentType you choose, as follows:</p> <ul> <li> <p>For <code>SINGLE_AZ_1</code>, valid values are 64, 128, 256, 512, 1024, 2048, 3072, or 4096 MB/s.</p> </li> <li> <p>For <code>SINGLE_AZ_2</code>, valid values are 160, 320, 640, 1280, 2560, 3840, 5120, 7680, or 10240 MB/s.</p> </li> </ul> <p>You pay for additional throughput capacity that you provision.</p>',
    ),
  ),
  'WeeklyMaintenanceStartTime?': WeeklyTimeSchema,
  'DiskIopsConfiguration?': DiskIopsConfigurationSchema,
  'RootVolumeConfiguration?': type(OpenZFSCreateRootVolumeConfigurationSchema).and(
    type('unknown').describe(
      'The configuration Amazon FSx uses when creating the root value of the Amazon FSx for OpenZFS file system. All volumes are children of the root volume. ',
    ),
  ),
}).describe(
  'The Amazon FSx for OpenZFS configuration properties for the file system that you are creating.',
)

export type CreateFileSystemOpenZFSConfiguration =
  typeof CreateFileSystemOpenZFSConfigurationSchema.infer

export const CreateFileSystemRequestSchema = type({
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'A string of up to 63 ASCII characters that Amazon FSx uses to ensure idempotent creation. This string is automatically filled on your behalf when you use the Command Line Interface (CLI) or an Amazon Web Services SDK.',
    ),
  ),
  FileSystemType: type(FileSystemTypeSchema).and(
    type('unknown').describe(
      'The type of Amazon FSx file system to create. Valid values are <code>WINDOWS</code>, <code>LUSTRE</code>, <code>ONTAP</code>, and <code>OPENZFS</code>.',
    ),
  ),
  StorageCapacity: type(StorageCapacitySchema).and(
    type('unknown').describe(
      "<p>Sets the storage capacity of the file system that you're creating, in gibibytes (GiB).</p> <p> <b>FSx for Lustre file systems</b> - The amount of storage capacity that you can configure depends on the value that you set for <code>StorageType</code> and the Lustre <code>DeploymentType</code>, as follows:</p> <ul> <li> <p>For <code>SCRATCH_2</code>, <code>PERSISTENT_2</code> and <code>PERSISTENT_1</code> deployment types using SSD storage type, the valid values are 1200 GiB, 2400 GiB, and increments of 2400 GiB.</p> </li> <li> <p>For <code>PERSISTENT_1</code> HDD file systems, valid values are increments of 6000 GiB for 12 MB/s/TiB file systems and increments of 1800 GiB for 40 MB/s/TiB file systems.</p> </li> <li> <p>For <code>SCRATCH_1</code> deployment type, valid values are 1200 GiB, 2400 GiB, and increments of 3600 GiB.</p> </li> </ul> <p> <b>FSx for ONTAP file systems</b> - The amount of storage capacity that you can configure is from 1024 GiB up to 196,608 GiB (192 TiB).</p> <p> <b>FSx for OpenZFS file systems</b> - The amount of storage capacity that you can configure is from 64 GiB up to 524,288 GiB (512 TiB).</p> <p> <b>FSx for Windows File Server file systems</b> - The amount of storage capacity that you can configure depends on the value that you set for <code>StorageType</code> as follows:</p> <ul> <li> <p>For SSD storage, valid values are 32 GiB-65,536 GiB (64 TiB).</p> </li> <li> <p>For HDD storage, valid values are 2000 GiB-65,536 GiB (64 TiB).</p> </li> </ul>",
    ),
  ),
  'StorageType?': type(StorageTypeSchema).and(
    type('unknown').describe(
      '<p>Sets the storage type for the file system that you\'re creating. Valid values are <code>SSD</code> and <code>HDD</code>.</p> <ul> <li> <p>Set to <code>SSD</code> to use solid state drive storage. SSD is supported on all Windows, Lustre, ONTAP, and OpenZFS deployment types.</p> </li> <li> <p>Set to <code>HDD</code> to use hard disk drive storage. HDD is supported on <code>SINGLE_AZ_2</code> and <code>MULTI_AZ_1</code> Windows file system deployment types, and on <code>PERSISTENT_1</code> Lustre file system deployment types. </p> </li> </ul> <p>Default value is <code>SSD</code>. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/optimize-fsx-costs.html#storage-type-options"> Storage type options</a> in the <i>FSx for Windows File Server User Guide</i> and <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/what-is.html#storage-options">Multiple storage options</a> in the <i>FSx for Lustre User Guide</i>. </p>',
    ),
  ),
  SubnetIds: type(SubnetIdsSchema).and(
    type('unknown').describe(
      '<p>Specifies the IDs of the subnets that the file system will be accessible from. For Windows and ONTAP <code>MULTI_AZ_1</code> deployment types,provide exactly two subnet IDs, one for the preferred file server and one for the standby file server. You specify one of these subnets as the preferred subnet using the <code>WindowsConfiguration &gt; PreferredSubnetID</code> or <code>OntapConfiguration &gt; PreferredSubnetID</code> properties. For more information about Multi-AZ file system configuration, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/high-availability-multiAZ.html"> Availability and durability: Single-AZ and Multi-AZ file systems</a> in the <i>Amazon FSx for Windows User Guide</i> and <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/high-availability-multiAZ.html"> Availability and durability</a> in the <i>Amazon FSx for ONTAP User Guide</i>.</p> <p>For Windows <code>SINGLE_AZ_1</code> and <code>SINGLE_AZ_2</code> and all Lustre deployment types, provide exactly one subnet ID. The file server is launched in that subnet\'s Availability Zone.</p>',
    ),
  ),
  'SecurityGroupIds?': type(SecurityGroupIdsSchema).and(
    type('unknown').describe(
      "A list of IDs specifying the security groups to apply to all network interfaces created for file system access. This list isn't returned in later requests to describe the file system.",
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      "The tags to apply to the file system that's being created. The key value of the <code>Name</code> tag appears in the console as the file system name.",
    ),
  ),
  'KmsKeyId?': KmsKeyIdSchema,
  'WindowsConfiguration?': type(CreateFileSystemWindowsConfigurationSchema).and(
    type('unknown').describe(
      "The Microsoft Windows configuration for the file system that's being created. ",
    ),
  ),
  'LustreConfiguration?': CreateFileSystemLustreConfigurationSchema,
  'OntapConfiguration?': CreateFileSystemOntapConfigurationSchema,
  'FileSystemTypeVersion?': type(FileSystemTypeVersionSchema).and(
    type('unknown').describe(
      "<p>(Optional) For FSx for Lustre file systems, sets the Lustre version for the file system that you're creating. Valid values are <code>2.10</code> and <code>2.12</code>:</p> <ul> <li> <p>2.10 is supported by the Scratch and Persistent_1 Lustre deployment types.</p> </li> <li> <p>2.12 is supported by all Lustre deployment types. <code>2.12</code> is required when setting FSx for Lustre <code>DeploymentType</code> to <code>PERSISTENT_2</code>.</p> </li> </ul> <p>Default value = <code>2.10</code>, except when <code>DeploymentType</code> is set to <code>PERSISTENT_2</code>, then the default is <code>2.12</code>.</p> <note> <p>If you set <code>FileSystemTypeVersion</code> to <code>2.10</code> for a <code>PERSISTENT_2</code> Lustre deployment type, the <code>CreateFileSystem</code> operation fails.</p> </note>",
    ),
  ),
  'OpenZFSConfiguration?': type(CreateFileSystemOpenZFSConfigurationSchema).and(
    type('unknown').describe("The OpenZFS configuration for the file system that's being created."),
  ),
}).describe('The request object used to create a new Amazon FSx file system.')

export type CreateFileSystemRequest = typeof CreateFileSystemRequestSchema.infer

export const ActiveDirectoryErrorSchema = type('unknown')

export type ActiveDirectoryError = typeof ActiveDirectoryErrorSchema.infer

export const InvalidImportPathSchema = type('unknown')

export type InvalidImportPath = typeof InvalidImportPathSchema.infer

export const InvalidExportPathSchema = type('unknown')

export type InvalidExportPath = typeof InvalidExportPathSchema.infer

export const MissingFileSystemConfigurationSchema = type('unknown')

export type MissingFileSystemConfiguration = typeof MissingFileSystemConfigurationSchema.infer

export const CreateFileSystemFromBackupResponseSchema = type({
  'FileSystem?': type(FileSystemSchema).and(
    type('unknown').describe('A description of the file system.'),
  ),
}).describe('The response object for the <code>CreateFileSystemFromBackup</code> operation.')

export type CreateFileSystemFromBackupResponse =
  typeof CreateFileSystemFromBackupResponseSchema.infer

export const CreateFileSystemFromBackupRequestSchema = type({
  BackupId: BackupIdSchema,
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'A string of up to 63 ASCII characters that Amazon FSx uses to ensure idempotent creation. This string is automatically filled on your behalf when you use the Command Line Interface (CLI) or an Amazon Web Services SDK.',
    ),
  ),
  SubnetIds: type(SubnetIdsSchema).and(
    type('unknown').describe(
      "<p>Specifies the IDs of the subnets that the file system will be accessible from. For Windows <code>MULTI_AZ_1</code> file system deployment types, provide exactly two subnet IDs, one for the preferred file server and one for the standby file server. You specify one of these subnets as the preferred subnet using the <code>WindowsConfiguration &gt; PreferredSubnetID</code> property.</p> <p>Windows <code>SINGLE_AZ_1</code> and <code>SINGLE_AZ_2</code> file system deployment types, Lustre file systems, and OpenZFS file systems provide exactly one subnet ID. The file server is launched in that subnet's Availability Zone.</p>",
    ),
  ),
  'SecurityGroupIds?': type(SecurityGroupIdsSchema).and(
    type('unknown').describe(
      "A list of IDs for the security groups that apply to the specified network interfaces created for file system access. These security groups apply to all network interfaces. This value isn't returned in later <code>DescribeFileSystem</code> requests.",
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'The tags to be applied to the file system at file system creation. The key value of the <code>Name</code> tag appears in the console as the file system name.',
    ),
  ),
  'WindowsConfiguration?': type(CreateFileSystemWindowsConfigurationSchema).and(
    type('unknown').describe('The configuration for this Microsoft Windows file system.'),
  ),
  'LustreConfiguration?': CreateFileSystemLustreConfigurationSchema,
  'StorageType?': type(StorageTypeSchema).and(
    type('unknown').describe(
      "<p>Sets the storage type for the Windows or OpenZFS file system that you're creating from a backup. Valid values are <code>SSD</code> and <code>HDD</code>.</p> <ul> <li> <p>Set to <code>SSD</code> to use solid state drive storage. SSD is supported on all Windows and OpenZFS deployment types.</p> </li> <li> <p>Set to <code>HDD</code> to use hard disk drive storage. HDD is supported on <code>SINGLE_AZ_2</code> and <code>MULTI_AZ_1</code> FSx for Windows File Server file system deployment types.</p> </li> </ul> <p> The default value is <code>SSD</code>. </p> <note> <p>HDD and SSD storage types have different minimum storage capacity requirements. A restored file system's storage capacity is tied to the file system that was backed up. You can create a file system that uses HDD storage from a backup of a file system that used SSD storage if the original SSD file system had a storage capacity of at least 2000 GiB.</p> </note>",
    ),
  ),
  'KmsKeyId?': KmsKeyIdSchema,
  'FileSystemTypeVersion?': type(FileSystemTypeVersionSchema).and(
    type('unknown').describe(
      "<p>Sets the version for the Amazon FSx for Lustre file system that you're creating from a backup. Valid values are <code>2.10</code> and <code>2.12</code>.</p> <p>You don't need to specify <code>FileSystemTypeVersion</code> because it will be applied using the backup's <code>FileSystemTypeVersion</code> setting. If you choose to specify <code>FileSystemTypeVersion</code> when creating from backup, the value must match the backup's <code>FileSystemTypeVersion</code> setting.</p>",
    ),
  ),
  'OpenZFSConfiguration?': type(CreateFileSystemOpenZFSConfigurationSchema).and(
    type('unknown').describe(
      "The OpenZFS configuration for the file system that's being created. ",
    ),
  ),
  'StorageCapacity?': type(StorageCapacitySchema).and(
    type('unknown').describe(
      "<p>Sets the storage capacity of the OpenZFS file system that you're creating from a backup, in gibibytes (GiB). Valid values are from 64 GiB up to 524,288 GiB (512 TiB). However, the value that you specify must be equal to or greater than the backup's storage capacity value. If you don't use the <code>StorageCapacity</code> parameter, the default is the backup's <code>StorageCapacity</code> value.</p> <p>If used to create a file system other than OpenZFS, you must provide a value that matches the backup's <code>StorageCapacity</code> value. If you provide any other value, Amazon FSx responds with a 400 Bad Request. </p>",
    ),
  ),
}).describe('The request object for the <code>CreateFileSystemFromBackup</code> operation.')

export type CreateFileSystemFromBackupRequest = typeof CreateFileSystemFromBackupRequestSchema.infer

export const CreateSnapshotResponseSchema = type({
  'Snapshot?': type(SnapshotSchema).and(type('unknown').describe('A description of the snapshot.')),
})

export type CreateSnapshotResponse = typeof CreateSnapshotResponseSchema.infer

export const CreateSnapshotRequestSchema = type({
  'ClientRequestToken?': ClientRequestTokenSchema,
  Name: type(SnapshotNameSchema).and(type('unknown').describe('The name of the snapshot. ')),
  VolumeId: type(VolumeIdSchema).and(
    type('unknown').describe('The ID of the volume that you are taking a snapshot of.'),
  ),
  'Tags?': TagsSchema,
})

export type CreateSnapshotRequest = typeof CreateSnapshotRequestSchema.infer

export const NetBiosAliasSchema = type('string')
  .and(/^[^\u0000\u0085\u2028\u2029\r\n]{1,255}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))

export type NetBiosAlias = typeof NetBiosAliasSchema.infer

export const SvmActiveDirectoryConfigurationSchema = type({
  'NetBiosName?': type(NetBiosAliasSchema).and(
    type('unknown').describe(
      'The NetBIOS name of the Active Directory computer object that is joined to your SVM.',
    ),
  ),
  'SelfManagedActiveDirectoryConfiguration?': SelfManagedActiveDirectoryAttributesSchema,
}).describe(
  'Describes the configuration of the Microsoft Active Directory (AD) directory to which the Amazon FSx for ONTAP storage virtual machine (SVM) is joined. Pleae note, account credentials are not returned in the response payload.',
)

export type SvmActiveDirectoryConfiguration = typeof SvmActiveDirectoryConfigurationSchema.infer

export const SvmEndpointSchema = type({
  'DNSName?': DNSNameSchema,
  'IpAddresses?': type(OntapEndpointIpAddressesSchema).and(
    type('unknown').describe("The SVM endpoint's IP addresses."),
  ),
}).describe(
  'An Amazon FSx for NetApp ONTAP storage virtual machine (SVM) has four endpoints that are used to access data or to manage the SVM using the NetApp ONTAP CLI, REST API, or NetApp CloudManager. They are the <code>Iscsi</code>, <code>Management</code>, <code>Nfs</code>, and <code>Smb</code> endpoints.',
)

export type SvmEndpoint = typeof SvmEndpointSchema.infer

export const SvmEndpointsSchema = type({
  'Iscsi?': type(SvmEndpointSchema).and(
    type('unknown').describe(
      'An endpoint for connecting using the Internet Small Computer Systems Interface (iSCSI) protocol.',
    ),
  ),
  'Management?': type(SvmEndpointSchema).and(
    type('unknown').describe(
      'An endpoint for managing SVMs using the NetApp ONTAP CLI, NetApp ONTAP API, or NetApp CloudManager.',
    ),
  ),
  'Nfs?': type(SvmEndpointSchema).and(
    type('unknown').describe(
      'An endpoint for connecting using the Network File System (NFS) protocol.',
    ),
  ),
  'Smb?': type(SvmEndpointSchema).and(
    type('unknown').describe(
      'An endpoint for connecting using the Server Message Block (SMB) protocol.',
    ),
  ),
}).describe(
  'An Amazon FSx for NetApp ONTAP storage virtual machine (SVM) has the following endpoints that are used to access data or to manage the SVM using the NetApp ONTAP CLI, REST API, or NetApp CloudManager.',
)

export type SvmEndpoints = typeof SvmEndpointsSchema.infer

export const StorageVirtualMachineLifecycleSchema = type(
  "'CREATED' | 'CREATING' | 'DELETING' | 'FAILED' | 'MISCONFIGURED' | 'PENDING'",
)

export type StorageVirtualMachineLifecycle = typeof StorageVirtualMachineLifecycleSchema.infer

export const StorageVirtualMachineNameSchema = type('string')
  .and(/^[^\u0000\u0085\u2028\u2029\r\n]{1,47}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 47 || ctx.mustBe('at most 47 characters'))

export type StorageVirtualMachineName = typeof StorageVirtualMachineNameSchema.infer

export const StorageVirtualMachineSubtypeSchema = type(
  "'DEFAULT' | 'DP_DESTINATION' | 'SYNC_DESTINATION' | 'SYNC_SOURCE'",
)

export type StorageVirtualMachineSubtype = typeof StorageVirtualMachineSubtypeSchema.infer

export const StorageVirtualMachineRootVolumeSecurityStyleSchema = type("'UNIX' | 'NTFS' | 'MIXED'")

export type StorageVirtualMachineRootVolumeSecurityStyle =
  typeof StorageVirtualMachineRootVolumeSecurityStyleSchema.infer

export const StorageVirtualMachineSchema = type({
  'ActiveDirectoryConfiguration?': type(SvmActiveDirectoryConfigurationSchema).and(
    type('unknown').describe(
      'Describes the Microsoft Active Directory configuration to which the SVM is joined, if applicable.',
    ),
  ),
  'CreationTime?': CreationTimeSchema,
  'Endpoints?': type(SvmEndpointsSchema).and(
    type('unknown').describe(
      'The endpoints that are used to access data or to manage the SVM using the NetApp ONTAP CLI, REST API, or NetApp CloudManager. They are the <code>Iscsi</code>, <code>Management</code>, <code>Nfs</code>, and <code>Smb</code> endpoints.',
    ),
  ),
  'FileSystemId?': FileSystemIdSchema,
  'Lifecycle?': type(StorageVirtualMachineLifecycleSchema).and(
    type('unknown').describe(
      "<p>Describes the SVM's lifecycle status.</p> <ul> <li> <p> <code>CREATED</code> - The SVM is fully available for use.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the new SVM.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting an existing SVM.</p> </li> <li> <p> <code>FAILED</code> - Amazon FSx was unable to create the SVM.</p> </li> <li> <p> <code>MISCONFIGURED</code> - The SVM is in a failed but recoverable state.</p> </li> <li> <p> <code>PENDING</code> - Amazon FSx has not started creating the SVM.</p> </li> </ul>",
    ),
  ),
  'Name?': type(StorageVirtualMachineNameSchema).and(
    type('unknown').describe('The name of the SVM, if provisioned.'),
  ),
  'ResourceARN?': ResourceARNSchema,
  'StorageVirtualMachineId?': type(StorageVirtualMachineIdSchema).and(
    type('unknown').describe("The SVM's system generated unique ID."),
  ),
  'Subtype?': type(StorageVirtualMachineSubtypeSchema).and(
    type('unknown').describe("Describes the SVM's subtype."),
  ),
  'UUID?': type(UUIDSchema).and(
    type('unknown').describe("The SVM's UUID (universally unique identifier)."),
  ),
  'Tags?': TagsSchema,
  'LifecycleTransitionReason?': type(LifecycleTransitionReasonSchema).and(
    type('unknown').describe('Describes why the SVM lifecycle state changed.'),
  ),
  'RootVolumeSecurityStyle?': type(StorageVirtualMachineRootVolumeSecurityStyleSchema).and(
    type('unknown').describe('The security style of the root volume of the SVM.'),
  ),
}).describe(
  'Describes the Amazon FSx for NetApp ONTAP storage virtual machine (SVM) configuration.',
)

export type StorageVirtualMachine = typeof StorageVirtualMachineSchema.infer

export const CreateStorageVirtualMachineResponseSchema = type({
  'StorageVirtualMachine?': type(StorageVirtualMachineSchema).and(
    type('unknown').describe(
      'Returned after a successful <code>CreateStorageVirtualMachine</code> operation; describes the SVM just created.',
    ),
  ),
})

export type CreateStorageVirtualMachineResponse =
  typeof CreateStorageVirtualMachineResponseSchema.infer

export const CreateSvmActiveDirectoryConfigurationSchema = type({
  NetBiosName: type(NetBiosAliasSchema).and(
    type('unknown').describe(
      'The NetBIOS name of the Active Directory computer object that will be created for your SVM.',
    ),
  ),
  'SelfManagedActiveDirectoryConfiguration?': SelfManagedActiveDirectoryConfigurationSchema,
}).describe(
  'The configuration that Amazon FSx uses to join the ONTAP storage virtual machine (SVM) to your self-managed (including on-premises) Microsoft Active Directory (AD) directory.',
)

export type CreateSvmActiveDirectoryConfiguration =
  typeof CreateSvmActiveDirectoryConfigurationSchema.infer

export const CreateStorageVirtualMachineRequestSchema = type({
  'ActiveDirectoryConfiguration?': type(CreateSvmActiveDirectoryConfigurationSchema).and(
    type('unknown').describe(
      'Describes the self-managed Microsoft Active Directory to which you want to join the SVM. Joining an Active Directory provides user authentication and access control for SMB clients, including Microsoft Windows and macOS client accessing the file system.',
    ),
  ),
  'ClientRequestToken?': ClientRequestTokenSchema,
  FileSystemId: FileSystemIdSchema,
  Name: type(StorageVirtualMachineNameSchema).and(type('unknown').describe('The name of the SVM.')),
  'SvmAdminPassword?': type(AdminPasswordSchema).and(
    type('unknown').describe(
      "The password to use when managing the SVM using the NetApp ONTAP CLI or REST API. If you do not specify a password, you can still use the file system's <code>fsxadmin</code> user to manage the SVM.",
    ),
  ),
  'Tags?': TagsSchema,
  'RootVolumeSecurityStyle?': type(StorageVirtualMachineRootVolumeSecurityStyleSchema).and(
    type('unknown').describe(
      '<p>The security style of the root volume of the SVM. Specify one of the following values:</p> <ul> <li> <p> <code>UNIX</code> if the file system is managed by a UNIX administrator, the majority of users are NFS clients, and an application accessing the data uses a UNIX user as the service account.</p> </li> <li> <p> <code>NTFS</code> if the file system is managed by a Windows administrator, the majority of users are SMB clients, and an application accessing the data uses a Windows user as the service account.</p> </li> <li> <p> <code>MIXED</code> if the file system is managed by both UNIX and Windows administrators and users consist of both NFS and SMB clients.</p> </li> </ul>',
    ),
  ),
})

export type CreateStorageVirtualMachineRequest =
  typeof CreateStorageVirtualMachineRequestSchema.infer

export const CreateVolumeResponseSchema = type({
  'Volume?': type(VolumeSchema).and(
    type('unknown').describe(
      'Returned after a successful <code>CreateVolume</code> API operation, describing the volume just created.',
    ),
  ),
})

export type CreateVolumeResponse = typeof CreateVolumeResponseSchema.infer

export const InputOntapVolumeTypeSchema = type("'RW' | 'DP'")

export type InputOntapVolumeType = typeof InputOntapVolumeTypeSchema.infer

export const CreateOntapVolumeConfigurationSchema = type({
  'JunctionPath?': type(JunctionPathSchema).and(
    type('unknown').describe(
      "Specifies the location in the SVM's namespace where the volume is mounted. This parameter is required. The <code>JunctionPath</code> must have a leading forward slash, such as <code>/vol3</code>.",
    ),
  ),
  'SecurityStyle?': type(SecurityStyleSchema).and(
    type('unknown').describe(
      '<p>Specifies the security style for the volume. If a volume\'s security style is not specified, it is automatically set to the root volume\'s security style. The security style determines the type of permissions that FSx for ONTAP uses to control data access. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/managing-volumes.html#volume-security-style">Volume security style</a> in the <i>Amazon FSx for NetApp ONTAP User Guide</i>. Specify one of the following values:</p> <ul> <li> <p> <code>UNIX</code> if the file system is managed by a UNIX administrator, the majority of users are NFS clients, and an application accessing the data uses a UNIX user as the service account. </p> </li> <li> <p> <code>NTFS</code> if the file system is managed by a Windows administrator, the majority of users are SMB clients, and an application accessing the data uses a Windows user as the service account.</p> </li> <li> <p> <code>MIXED</code> if the file system is managed by both UNIX and Windows administrators and users consist of both NFS and SMB clients.</p> </li> </ul>',
    ),
  ),
  SizeInMegabytes: type(VolumeCapacitySchema).and(
    type('unknown').describe(
      'Specifies the size of the volume, in megabytes (MB), that you are creating. Provide any whole number in the range of 20–104857600 to specify the size of the volume.',
    ),
  ),
  'StorageEfficiencyEnabled?': type(FlagSchema).and(
    type('unknown').describe(
      'Set to true to enable deduplication, compression, and compaction storage efficiency features on the volume, or set to false to disable them. This parameter is required.',
    ),
  ),
  StorageVirtualMachineId: type(StorageVirtualMachineIdSchema).and(
    type('unknown').describe('Specifies the ONTAP SVM in which to create the volume.'),
  ),
  'TieringPolicy?': TieringPolicySchema,
  'OntapVolumeType?': type(InputOntapVolumeTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies the type of volume you are creating. Valid values are the following:</p> <ul> <li> <p> <code>RW</code> specifies a read/write volume. <code>RW</code> is the default.</p> </li> <li> <p> <code>DP</code> specifies a data-protection volume. A <code>DP</code> volume is read-only and can be used as the destination of a NetApp SnapMirror relationship.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/volume-types">Volume types</a> in the <i>Amazon FSx for NetApp ONTAP User Guide</i>.</p>',
    ),
  ),
  'SnapshotPolicy?': type(SnapshotPolicySchema).and(
    type('unknown').describe(
      '<p>Specifies the snapshot policy for the volume. There are three built-in snapshot policies:</p> <ul> <li> <p> <code>default</code>: This is the default policy. A maximum of six hourly snapshots taken five minutes past the hour. A maximum of two daily snapshots taken Monday through Saturday at 10 minutes after midnight. A maximum of two weekly snapshots taken every Sunday at 15 minutes after midnight.</p> </li> <li> <p> <code>default-1weekly</code>: This policy is the same as the <code>default</code> policy except that it only retains one snapshot from the weekly schedule.</p> </li> <li> <p> <code>none</code>: This policy does not take any snapshots. This policy can be assigned to volumes to prevent automatic snapshots from being taken.</p> </li> </ul> <p>You can also provide the name of a custom policy that you created with the ONTAP CLI or REST API.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/snapshots-ontap.html#snapshot-policies">Snapshot policies</a> in the <i>Amazon FSx for NetApp ONTAP User Guide</i>.</p>',
    ),
  ),
  'CopyTagsToBackups?': type(FlagSchema).and(
    type('unknown').describe(
      "A boolean flag indicating whether tags for the volume should be copied to backups. This value defaults to false. If it's set to true, all tags for the volume are copied to all automatic and user-initiated backups where the user doesn't specify tags. If this value is true, and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the volume, regardless of this value.",
    ),
  ),
}).describe('Specifies the configuration of the ONTAP volume that you are creating.')

export type CreateOntapVolumeConfiguration = typeof CreateOntapVolumeConfigurationSchema.infer

export const IntegerNoMaxFromNegativeOneSchema = type(
  'number.integer >= -1 & number.integer <= 2147483647',
)

export type IntegerNoMaxFromNegativeOne = typeof IntegerNoMaxFromNegativeOneSchema.infer

export const CreateOpenZFSOriginSnapshotConfigurationSchema = type({
  SnapshotARN: ResourceARNSchema,
  CopyStrategy: type(OpenZFSCopyStrategySchema).and(
    type('unknown').describe(
      "<p>The strategy used when copying data from the snapshot to the new volume. </p> <ul> <li> <p> <code>CLONE</code> - The new volume references the data in the origin snapshot. Cloning a snapshot is faster than copying data from the snapshot to a new volume and doesn't consume disk throughput. However, the origin snapshot can't be deleted if there is a volume using its copied data. </p> </li> <li> <p> <code>FULL_COPY</code> - Copies all data from the snapshot to the new volume. </p> </li> </ul>",
    ),
  ),
}).describe('The snapshot configuration to use when creating an OpenZFS volume from a snapshot. ')

export type CreateOpenZFSOriginSnapshotConfiguration =
  typeof CreateOpenZFSOriginSnapshotConfigurationSchema.infer

export const CreateOpenZFSVolumeConfigurationSchema = type({
  ParentVolumeId: type(VolumeIdSchema).and(
    type('unknown').describe(
      'The ID of the volume to use as the parent volume of the volume that you are creating.',
    ),
  ),
  'StorageCapacityReservationGiB?': type(IntegerNoMaxFromNegativeOneSchema).and(
    type('unknown').describe(
      'Specifies the amount of storage in gibibytes (GiB) to reserve from the parent volume. Setting <code>StorageCapacityReservationGiB</code> guarantees that the specified amount of storage space on the parent volume will always be available for the volume. You can\'t reserve more storage than the parent volume has. To <i>not</i> specify a storage capacity reservation, set this to <code>0</code> or <code>-1</code>. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/managing-volumes.html#volume-properties">Volume properties</a> in the <i>Amazon FSx for OpenZFS User Guide</i>.',
    ),
  ),
  'StorageCapacityQuotaGiB?': type(IntegerNoMaxFromNegativeOneSchema).and(
    type('unknown').describe(
      '<p>Sets the maximum storage size in gibibytes (GiB) for the volume. You can specify a quota that is larger than the storage on the parent volume. A volume quota limits the amount of storage that the volume can consume to the configured amount, but does not guarantee the space will be available on the parent volume. To guarantee quota space, you must also set <code>StorageCapacityReservationGiB</code>. To <i>not</i> specify a storage capacity quota, set this to <code>-1</code>. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/managing-volumes.html#volume-properties">Volume properties</a> in the <i>Amazon FSx for OpenZFS User Guide</i>.</p>',
    ),
  ),
  'RecordSizeKiB?': type(IntegerRecordSizeKiBSchema).and(
    type('unknown').describe(
      'Specifies the suggested block size for a volume in a ZFS dataset, in kibibytes (KiB). Valid values are 4, 8, 16, 32, 64, 128, 256, 512, or 1024 KiB. The default is 128 KiB. We recommend using the default setting for the majority of use cases. Generally, workloads that write in fixed small or large record sizes may benefit from setting a custom record size, like database workloads (small record size) or media streaming workloads (large record size). For additional guidance on when to set a custom record size, see <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/performance.html#record-size-performance"> ZFS Record size</a> in the <i>Amazon FSx for OpenZFS User Guide</i>.',
    ),
  ),
  'DataCompressionType?': type(OpenZFSDataCompressionTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies the method used to compress the data on the volume. The compression type is <code>NONE</code> by default.</p> <ul> <li> <p> <code>NONE</code> - Doesn\'t compress the data on the volume. <code>NONE</code> is the default.</p> </li> <li> <p> <code>ZSTD</code> - Compresses the data in the volume using the Zstandard (ZSTD) compression algorithm. ZSTD compression provides a higher level of data compression and higher read throughput performance than LZ4 compression.</p> </li> <li> <p> <code>LZ4</code> - Compresses the data in the volume using the LZ4 compression algorithm. LZ4 compression provides a lower level of compression and higher write throughput performance than ZSTD compression.</p> </li> </ul> <p>For more information about volume compression types and the performance of your Amazon FSx for OpenZFS file system, see <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/performance.html#performance-tips-zfs"> Tips for maximizing performance</a> File system and volume settings in the <i>Amazon FSx for OpenZFS User Guide</i>.</p>',
    ),
  ),
  'CopyTagsToSnapshots?': type(FlagSchema).and(
    type('unknown').describe(
      "A Boolean value indicating whether tags for the volume should be copied to snapshots. This value defaults to <code>false</code>. If it's set to <code>true</code>, all tags for the volume are copied to snapshots where the user doesn't specify tags. If this value is <code>true</code>, and you specify one or more tags, only the specified tags are copied to snapshots. If you specify one or more tags when creating the snapshot, no tags are copied from the volume, regardless of this value.",
    ),
  ),
  'OriginSnapshot?': type(CreateOpenZFSOriginSnapshotConfigurationSchema).and(
    type('unknown').describe(
      'The configuration object that specifies the snapshot to use as the origin of the data for the volume.',
    ),
  ),
  'ReadOnly?': type(ReadOnlySchema).and(
    type('unknown').describe('A Boolean value indicating whether the volume is read-only.'),
  ),
  'NfsExports?': type(OpenZFSNfsExportsSchema).and(
    type('unknown').describe(
      'The configuration object for mounting a Network File System (NFS) file system.',
    ),
  ),
  'UserAndGroupQuotas?': type(OpenZFSUserAndGroupQuotasSchema).and(
    type('unknown').describe(
      'An object specifying how much storage users or groups can use on the volume.',
    ),
  ),
}).describe(
  'Specifies the configuration of the Amazon FSx for OpenZFS volume that you are creating.',
)

export type CreateOpenZFSVolumeConfiguration = typeof CreateOpenZFSVolumeConfigurationSchema.infer

export const CreateVolumeRequestSchema = type({
  'ClientRequestToken?': ClientRequestTokenSchema,
  VolumeType: type(VolumeTypeSchema).and(
    type('unknown').describe(
      'Specifies the type of volume to create; <code>ONTAP</code> and <code>OPENZFS</code> are the only valid volume types.',
    ),
  ),
  Name: type(VolumeNameSchema).and(
    type('unknown').describe("Specifies the name of the volume that you're creating."),
  ),
  'OntapConfiguration?': type(CreateOntapVolumeConfigurationSchema).and(
    type('unknown').describe('Specifies the configuration to use when creating the ONTAP volume.'),
  ),
  'Tags?': TagsSchema,
  'OpenZFSConfiguration?': type(CreateOpenZFSVolumeConfigurationSchema).and(
    type('unknown').describe(
      'Specifies the configuration to use when creating the OpenZFS volume.',
    ),
  ),
})

export type CreateVolumeRequest = typeof CreateVolumeRequestSchema.infer

export const MissingVolumeConfigurationSchema = type('unknown')

export type MissingVolumeConfiguration = typeof MissingVolumeConfigurationSchema.infer

export const StorageVirtualMachineNotFoundSchema = type('unknown')

export type StorageVirtualMachineNotFound = typeof StorageVirtualMachineNotFoundSchema.infer

export const CreateVolumeFromBackupResponseSchema = type({
  'Volume?': type(VolumeSchema).and(
    type('unknown').describe(
      'Returned after a successful <code>CreateVolumeFromBackup</code> API operation, describing the volume just created.',
    ),
  ),
})

export type CreateVolumeFromBackupResponse = typeof CreateVolumeFromBackupResponseSchema.infer

export const CreateVolumeFromBackupRequestSchema = type({
  BackupId: BackupIdSchema,
  'ClientRequestToken?': ClientRequestTokenSchema,
  Name: type(VolumeNameSchema).and(
    type('unknown').describe("The name of the new volume you're creating."),
  ),
  'OntapConfiguration?': type(CreateOntapVolumeConfigurationSchema).and(
    type('unknown').describe(
      'Specifies the configuration of the ONTAP volume that you are creating.',
    ),
  ),
  'Tags?': TagsSchema,
})

export type CreateVolumeFromBackupRequest = typeof CreateVolumeFromBackupRequestSchema.infer

export const DeleteBackupResponseSchema = type({
  'BackupId?': type(BackupIdSchema).and(
    type('unknown').describe('The ID of the backup that was deleted.'),
  ),
  'Lifecycle?': type(BackupLifecycleSchema).and(
    type('unknown').describe(
      'The lifecycle status of the backup. If the <code>DeleteBackup</code> operation is successful, the status is <code>DELETED</code>.',
    ),
  ),
}).describe('The response object for the <code>DeleteBackup</code> operation.')

export type DeleteBackupResponse = typeof DeleteBackupResponseSchema.infer

export const DeleteBackupRequestSchema = type({
  BackupId: type(BackupIdSchema).and(
    type('unknown').describe('The ID of the backup that you want to delete.'),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'A string of up to 63 ASCII characters that Amazon FSx uses to ensure idempotent deletion. This parameter is automatically filled on your behalf when using the CLI or SDK.',
    ),
  ),
}).describe('The request object for the <code>DeleteBackup</code> operation.')

export type DeleteBackupRequest = typeof DeleteBackupRequestSchema.infer

export const BackupRestoringSchema = type('unknown')

export type BackupRestoring = typeof BackupRestoringSchema.infer

export const BackupBeingCopiedSchema = type('unknown')

export type BackupBeingCopied = typeof BackupBeingCopiedSchema.infer

export const DeleteDataInFileSystemSchema = type('boolean')

export type DeleteDataInFileSystem = typeof DeleteDataInFileSystemSchema.infer

export const DeleteDataRepositoryAssociationResponseSchema = type({
  'AssociationId?': type(DataRepositoryAssociationIdSchema).and(
    type('unknown').describe('The ID of the data repository association being deleted.'),
  ),
  'Lifecycle?': type(DataRepositoryLifecycleSchema).and(
    type('unknown').describe(
      'Describes the lifecycle state of the data repository association being deleted.',
    ),
  ),
  'DeleteDataInFileSystem?': type(DeleteDataInFileSystemSchema).and(
    type('unknown').describe(
      'Indicates whether data in the file system that corresponds to the data repository association is being deleted. Default is <code>false</code>.',
    ),
  ),
})

export type DeleteDataRepositoryAssociationResponse =
  typeof DeleteDataRepositoryAssociationResponseSchema.infer

export const DeleteDataRepositoryAssociationRequestSchema = type({
  AssociationId: type(DataRepositoryAssociationIdSchema).and(
    type('unknown').describe('The ID of the data repository association that you want to delete.'),
  ),
  'ClientRequestToken?': ClientRequestTokenSchema,
  'DeleteDataInFileSystem?': type(DeleteDataInFileSystemSchema).and(
    type('unknown').describe(
      'Set to <code>true</code> to delete the data in the file system that corresponds to the data repository association.',
    ),
  ),
})

export type DeleteDataRepositoryAssociationRequest =
  typeof DeleteDataRepositoryAssociationRequestSchema.infer

export const DataRepositoryAssociationNotFoundSchema = type('unknown')

export type DataRepositoryAssociationNotFound = typeof DataRepositoryAssociationNotFoundSchema.infer

export const DeleteFileCacheResponseSchema = type({
  'FileCacheId?': type(FileCacheIdSchema).and(
    type('unknown').describe("The ID of the cache that's being deleted."),
  ),
  'Lifecycle?': type(FileCacheLifecycleSchema).and(
    type('unknown').describe(
      'The cache lifecycle for the deletion request. If the <code>DeleteFileCache</code> operation is successful, this status is <code>DELETING</code>.',
    ),
  ),
})

export type DeleteFileCacheResponse = typeof DeleteFileCacheResponseSchema.infer

export const DeleteFileCacheRequestSchema = type({
  FileCacheId: type(FileCacheIdSchema).and(
    type('unknown').describe("The ID of the cache that's being deleted."),
  ),
  'ClientRequestToken?': ClientRequestTokenSchema,
})

export type DeleteFileCacheRequest = typeof DeleteFileCacheRequestSchema.infer

export const FileCacheNotFoundSchema = type('unknown')

export type FileCacheNotFound = typeof FileCacheNotFoundSchema.infer

export const DeleteFileSystemWindowsResponseSchema = type({
  'FinalBackupId?': type(BackupIdSchema).and(
    type('unknown').describe('The ID of the final backup for this file system.'),
  ),
  'FinalBackupTags?': type(TagsSchema).and(
    type('unknown').describe('The set of tags applied to the final backup.'),
  ),
}).describe(
  'The response object for the Microsoft Windows file system used in the <code>DeleteFileSystem</code> operation.',
)

export type DeleteFileSystemWindowsResponse = typeof DeleteFileSystemWindowsResponseSchema.infer

export const DeleteFileSystemLustreResponseSchema = type({
  'FinalBackupId?': type(BackupIdSchema).and(
    type('unknown').describe('The ID of the final backup for this file system.'),
  ),
  'FinalBackupTags?': type(TagsSchema).and(
    type('unknown').describe('The set of tags applied to the final backup.'),
  ),
}).describe(
  'The response object for the Amazon FSx for Lustre file system being deleted in the <code>DeleteFileSystem</code> operation.',
)

export type DeleteFileSystemLustreResponse = typeof DeleteFileSystemLustreResponseSchema.infer

export const DeleteFileSystemOpenZFSResponseSchema = type({
  'FinalBackupId?': BackupIdSchema,
  'FinalBackupTags?': TagsSchema,
}).describe(
  "The response object for the Amazon FSx for OpenZFS file system that's being deleted in the <code>DeleteFileSystem</code> operation.",
)

export type DeleteFileSystemOpenZFSResponse = typeof DeleteFileSystemOpenZFSResponseSchema.infer

export const DeleteFileSystemResponseSchema = type({
  'FileSystemId?': type(FileSystemIdSchema).and(
    type('unknown').describe("The ID of the file system that's being deleted."),
  ),
  'Lifecycle?': type(FileSystemLifecycleSchema).and(
    type('unknown').describe(
      'The file system lifecycle for the deletion request. If the <code>DeleteFileSystem</code> operation is successful, this status is <code>DELETING</code>.',
    ),
  ),
  'WindowsResponse?': DeleteFileSystemWindowsResponseSchema,
  'LustreResponse?': DeleteFileSystemLustreResponseSchema,
  'OpenZFSResponse?': type(DeleteFileSystemOpenZFSResponseSchema).and(
    type('unknown').describe(
      "The response object for the OpenZFS file system that's being deleted in the <code>DeleteFileSystem</code> operation.",
    ),
  ),
}).describe('The response object for the <code>DeleteFileSystem</code> operation.')

export type DeleteFileSystemResponse = typeof DeleteFileSystemResponseSchema.infer

export const DeleteFileSystemWindowsConfigurationSchema = type({
  'SkipFinalBackup?': type(FlagSchema).and(
    type('unknown').describe(
      'By default, Amazon FSx for Windows takes a final backup on your behalf when the <code>DeleteFileSystem</code> operation is invoked. Doing this helps protect you from data loss, and we highly recommend taking the final backup. If you want to skip this backup, use this flag to do so.',
    ),
  ),
  'FinalBackupTags?': type(TagsSchema).and(
    type('unknown').describe('A set of tags for your final backup.'),
  ),
}).describe(
  'The configuration object for the Microsoft Windows file system used in the <code>DeleteFileSystem</code> operation.',
)

export type DeleteFileSystemWindowsConfiguration =
  typeof DeleteFileSystemWindowsConfigurationSchema.infer

export const DeleteFileSystemLustreConfigurationSchema = type({
  'SkipFinalBackup?': type(FlagSchema).and(
    type('unknown').describe(
      '<p>Set <code>SkipFinalBackup</code> to false if you want to take a final backup of the file system you are deleting. By default, Amazon FSx will not take a final backup on your behalf when the <code>DeleteFileSystem</code> operation is invoked. (Default = true)</p> <note> <p>The <code>fsx:CreateBackup</code> permission is required if you set <code>SkipFinalBackup</code> to <code>false</code> in order to delete the file system and take a final backup.</p> </note>',
    ),
  ),
  'FinalBackupTags?': type(TagsSchema).and(
    type('unknown').describe(
      'Use if <code>SkipFinalBackup</code> is set to <code>false</code>, and you want to apply an array of tags to the final backup. If you have set the file system property <code>CopyTagsToBackups</code> to true, and you specify one or more <code>FinalBackupTags</code> when deleting a file system, Amazon FSx will not copy any existing file system tags to the backup.',
    ),
  ),
}).describe(
  'The configuration object for the Amazon FSx for Lustre file system being deleted in the <code>DeleteFileSystem</code> operation.',
)

export type DeleteFileSystemLustreConfiguration =
  typeof DeleteFileSystemLustreConfigurationSchema.infer

export const DeleteFileSystemOpenZFSOptionSchema = type("'DELETE_CHILD_VOLUMES_AND_SNAPSHOTS'")

export type DeleteFileSystemOpenZFSOption = typeof DeleteFileSystemOpenZFSOptionSchema.infer

export const DeleteFileSystemOpenZFSOptionsSchema = type(
  type(DeleteFileSystemOpenZFSOptionSchema).array(),
).and(type('unknown[] <= 1'))

export type DeleteFileSystemOpenZFSOptions = typeof DeleteFileSystemOpenZFSOptionsSchema.infer

export const DeleteFileSystemOpenZFSConfigurationSchema = type({
  'SkipFinalBackup?': type(FlagSchema).and(
    type('unknown').describe(
      'By default, Amazon FSx for OpenZFS takes a final backup on your behalf when the <code>DeleteFileSystem</code> operation is invoked. Doing this helps protect you from data loss, and we highly recommend taking the final backup. If you want to skip taking a final backup, set this value to <code>true</code>.',
    ),
  ),
  'FinalBackupTags?': type(TagsSchema).and(
    type('unknown').describe("A list of tags to apply to the file system's final backup."),
  ),
  'Options?': type(DeleteFileSystemOpenZFSOptionsSchema).and(
    type('unknown').describe(
      "To delete a file system if there are child volumes present below the root volume, use the string <code>DELETE_CHILD_VOLUMES_AND_SNAPSHOTS</code>. If your file system has child volumes and you don't use this option, the delete request will fail.",
    ),
  ),
}).describe(
  'The configuration object for the Amazon FSx for OpenZFS file system used in the <code>DeleteFileSystem</code> operation.',
)

export type DeleteFileSystemOpenZFSConfiguration =
  typeof DeleteFileSystemOpenZFSConfigurationSchema.infer

export const DeleteFileSystemRequestSchema = type({
  FileSystemId: type(FileSystemIdSchema).and(
    type('unknown').describe('The ID of the file system that you want to delete.'),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'A string of up to 63 ASCII characters that Amazon FSx uses to ensure idempotent deletion. This token is automatically filled on your behalf when using the Command Line Interface (CLI) or an Amazon Web Services SDK.',
    ),
  ),
  'WindowsConfiguration?': DeleteFileSystemWindowsConfigurationSchema,
  'LustreConfiguration?': DeleteFileSystemLustreConfigurationSchema,
  'OpenZFSConfiguration?': type(DeleteFileSystemOpenZFSConfigurationSchema).and(
    type('unknown').describe(
      'The configuration object for the OpenZFS file system used in the <code>DeleteFileSystem</code> operation.',
    ),
  ),
}).describe('The request object for <code>DeleteFileSystem</code> operation.')

export type DeleteFileSystemRequest = typeof DeleteFileSystemRequestSchema.infer

export const DeleteSnapshotResponseSchema = type({
  'SnapshotId?': type(SnapshotIdSchema).and(
    type('unknown').describe('The ID of the deleted snapshot.'),
  ),
  'Lifecycle?': type(SnapshotLifecycleSchema).and(
    type('unknown').describe(
      'The lifecycle status of the snapshot. If the <code>DeleteSnapshot</code> operation is successful, this status is <code>DELETING</code>.',
    ),
  ),
})

export type DeleteSnapshotResponse = typeof DeleteSnapshotResponseSchema.infer

export const DeleteSnapshotRequestSchema = type({
  'ClientRequestToken?': ClientRequestTokenSchema,
  SnapshotId: type(SnapshotIdSchema).and(
    type('unknown').describe('The ID of the snapshot that you want to delete.'),
  ),
})

export type DeleteSnapshotRequest = typeof DeleteSnapshotRequestSchema.infer

export const SnapshotNotFoundSchema = type('unknown')

export type SnapshotNotFound = typeof SnapshotNotFoundSchema.infer

export const DeleteStorageVirtualMachineResponseSchema = type({
  'StorageVirtualMachineId?': type(StorageVirtualMachineIdSchema).and(
    type('unknown').describe('The ID of the SVM Amazon FSx is deleting.'),
  ),
  'Lifecycle?': type(StorageVirtualMachineLifecycleSchema).and(
    type('unknown').describe('Describes the lifecycle state of the SVM being deleted.'),
  ),
})

export type DeleteStorageVirtualMachineResponse =
  typeof DeleteStorageVirtualMachineResponseSchema.infer

export const DeleteStorageVirtualMachineRequestSchema = type({
  'ClientRequestToken?': ClientRequestTokenSchema,
  StorageVirtualMachineId: type(StorageVirtualMachineIdSchema).and(
    type('unknown').describe('The ID of the SVM that you want to delete.'),
  ),
})

export type DeleteStorageVirtualMachineRequest =
  typeof DeleteStorageVirtualMachineRequestSchema.infer

export const DeleteVolumeOntapResponseSchema = type({
  'FinalBackupId?': BackupIdSchema,
  'FinalBackupTags?': TagsSchema,
}).describe(
  'The response object for the Amazon FSx for NetApp ONTAP volume being deleted in the <code>DeleteVolume</code> operation.',
)

export type DeleteVolumeOntapResponse = typeof DeleteVolumeOntapResponseSchema.infer

export const DeleteVolumeResponseSchema = type({
  'VolumeId?': type(VolumeIdSchema).and(
    type('unknown').describe("The ID of the volume that's being deleted."),
  ),
  'Lifecycle?': type(VolumeLifecycleSchema).and(
    type('unknown').describe(
      'The lifecycle state of the volume being deleted. If the <code>DeleteVolume</code> operation is successful, this value is <code>DELETING</code>.',
    ),
  ),
  'OntapResponse?': type(DeleteVolumeOntapResponseSchema).and(
    type('unknown').describe(
      'Returned after a <code>DeleteVolume</code> request, showing the status of the delete request.',
    ),
  ),
})

export type DeleteVolumeResponse = typeof DeleteVolumeResponseSchema.infer

export const DeleteVolumeOntapConfigurationSchema = type({
  'SkipFinalBackup?': type(FlagSchema).and(
    type('unknown').describe(
      'Set to true if you want to skip taking a final backup of the volume you are deleting.',
    ),
  ),
  'FinalBackupTags?': TagsSchema,
}).describe('Use to specify skipping a final backup, or to add tags to a final backup.')

export type DeleteVolumeOntapConfiguration = typeof DeleteVolumeOntapConfigurationSchema.infer

export const DeleteOpenZFSVolumeOptionSchema = type("'DELETE_CHILD_VOLUMES_AND_SNAPSHOTS'")

export type DeleteOpenZFSVolumeOption = typeof DeleteOpenZFSVolumeOptionSchema.infer

export const DeleteOpenZFSVolumeOptionsSchema = type(
  type(DeleteOpenZFSVolumeOptionSchema).array(),
).and(type('unknown[] <= 1'))

export type DeleteOpenZFSVolumeOptions = typeof DeleteOpenZFSVolumeOptionsSchema.infer

export const DeleteVolumeOpenZFSConfigurationSchema = type({
  'Options?': type(DeleteOpenZFSVolumeOptionsSchema).and(
    type('unknown').describe(
      "To delete the volume's child volumes, snapshots, and clones, use the string <code>DELETE_CHILD_VOLUMES_AND_SNAPSHOTS</code>.",
    ),
  ),
}).describe('A value that specifies whether to delete all child volumes and snapshots. ')

export type DeleteVolumeOpenZFSConfiguration = typeof DeleteVolumeOpenZFSConfigurationSchema.infer

export const DeleteVolumeRequestSchema = type({
  'ClientRequestToken?': ClientRequestTokenSchema,
  VolumeId: type(VolumeIdSchema).and(
    type('unknown').describe('The ID of the volume that you are deleting.'),
  ),
  'OntapConfiguration?': type(DeleteVolumeOntapConfigurationSchema).and(
    type('unknown').describe(
      'For Amazon FSx for ONTAP volumes, specify whether to take a final backup of the volume and apply tags to the backup. To apply tags to the backup, you must have the <code>fsx:TagResource</code> permission.',
    ),
  ),
  'OpenZFSConfiguration?': type(DeleteVolumeOpenZFSConfigurationSchema).and(
    type('unknown').describe(
      'For Amazon FSx for OpenZFS volumes, specify whether to delete all child volumes and snapshots.',
    ),
  ),
})

export type DeleteVolumeRequest = typeof DeleteVolumeRequestSchema.infer

export const BackupsSchema = type(type(BackupSchema).array())
  .and(type('unknown[] <= 50'))
  .describe('A list of file system backups.')

export type Backups = typeof BackupsSchema.infer

export const NextTokenSchema = type('string')
  .and(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .describe(
    '(Optional) Opaque pagination token returned from a previous operation (String). If present, this token indicates from what point you can continue processing the request, where the previous <code>NextToken</code> value left off.',
  )

export type NextToken = typeof NextTokenSchema.infer

export const DescribeBackupsResponseSchema = type({
  'Backups?': type(BackupsSchema).and(type('unknown').describe('An array of backups.')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A <code>NextToken</code> value is present if there are more backups than returned in the response. You can use the <code>NextToken</code> value in the subsequent request to fetch the backups. ',
    ),
  ),
}).describe('Response object for the <code>DescribeBackups</code> operation.')

export type DescribeBackupsResponse = typeof DescribeBackupsResponseSchema.infer

export const BackupIdsSchema = type(type(BackupIdSchema).array())
  .and(type('unknown[] <= 50'))
  .describe('A list of backup IDs.')

export type BackupIds = typeof BackupIdsSchema.infer

export const FilterNameSchema = type(
  "'file-system-id' | 'backup-type' | 'file-system-type' | 'volume-id' | 'data-repository-type' | 'file-cache-id' | 'file-cache-type'",
).describe('The name for a filter.')

export type FilterName = typeof FilterNameSchema.infer

export const FilterValueSchema = type('string')
  .and(/^[0-9a-zA-Z\*\.\\/\?\-\_]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe('The value for a filter.')

export type FilterValue = typeof FilterValueSchema.infer

export const FilterValuesSchema = type(type(FilterValueSchema).array())
  .and(type('unknown[] <= 20'))
  .describe('A list of filter values.')

export type FilterValues = typeof FilterValuesSchema.infer

export const FilterSchema = type({
  'Name?': type(FilterNameSchema).and(type('unknown').describe('The name for this filter.')),
  'Values?': type(FilterValuesSchema).and(
    type('unknown').describe(
      'The values of the filter. These are all the values for any of the applied filters.',
    ),
  ),
}).describe(
  'A filter used to restrict the results of describe calls. You can use multiple filters to return results that meet all applied filter requirements.',
)

export type Filter = typeof FilterSchema.infer

export const FiltersSchema = type(type(FilterSchema).array())
  .and(type('unknown[] <= 10'))
  .describe('A list of <code>Filter</code> elements.')

export type Filters = typeof FiltersSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 2147483647').describe(
  'The maximum number of resources to return in the response. This value must be an integer greater than zero.',
)

export type MaxResults = typeof MaxResultsSchema.infer

export const DescribeBackupsRequestSchema = type({
  'BackupIds?': type(BackupIdsSchema).and(
    type('unknown').describe(
      "The IDs of the backups that you want to retrieve. This parameter value overrides any filters. If any IDs aren't found, a <code>BackupNotFound</code> error occurs.",
    ),
  ),
  'Filters?': type(FiltersSchema).and(
    type('unknown').describe(
      'The filters structure. The supported names are <code>file-system-id</code>, <code>backup-type</code>, <code>file-system-type</code>, and <code>volume-id</code>.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "Maximum number of backups to return in the response. This parameter value must be greater than 0. The number of items that Amazon FSx returns is the minimum of the <code>MaxResults</code> parameter specified in the request and the service's internal maximum number of items per page.",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An opaque pagination token returned from a previous <code>DescribeBackups</code> operation. If a token is present, the operation continues the list from where the returning call left off.',
    ),
  ),
}).describe('The request object for the <code>DescribeBackups</code> operation.')

export type DescribeBackupsRequest = typeof DescribeBackupsRequestSchema.infer

export const DataRepositoryAssociationsSchema = type(
  type(DataRepositoryAssociationSchema).array(),
).and(type('unknown[] <= 100'))

export type DataRepositoryAssociations = typeof DataRepositoryAssociationsSchema.infer

export const DescribeDataRepositoryAssociationsResponseSchema = type({
  'Associations?': type(DataRepositoryAssociationsSchema).and(
    type('unknown').describe('An array of one or more data repository association descriptions.'),
  ),
  'NextToken?': NextTokenSchema,
})

export type DescribeDataRepositoryAssociationsResponse =
  typeof DescribeDataRepositoryAssociationsResponseSchema.infer

export const LimitedMaxResultsSchema = type('number.integer >= 1 & number.integer <= 25')

export type LimitedMaxResults = typeof LimitedMaxResultsSchema.infer

export const DescribeDataRepositoryAssociationsRequestSchema = type({
  'AssociationIds?': type(DataRepositoryAssociationIdsSchema).and(
    type('unknown').describe(
      'IDs of the data repository associations whose descriptions you want to retrieve (String).',
    ),
  ),
  'Filters?': FiltersSchema,
  'MaxResults?': type(LimitedMaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of resources to return in the response. This value must be an integer greater than zero.',
    ),
  ),
  'NextToken?': NextTokenSchema,
})

export type DescribeDataRepositoryAssociationsRequest =
  typeof DescribeDataRepositoryAssociationsRequestSchema.infer

export const InvalidDataRepositoryTypeSchema = type('unknown')

export type InvalidDataRepositoryType = typeof InvalidDataRepositoryTypeSchema.infer

export const DataRepositoryTasksSchema = type(type(DataRepositoryTaskSchema).array()).and(
  type('unknown[] <= 50'),
)

export type DataRepositoryTasks = typeof DataRepositoryTasksSchema.infer

export const DescribeDataRepositoryTasksResponseSchema = type({
  'DataRepositoryTasks?': type(DataRepositoryTasksSchema).and(
    type('unknown').describe('The collection of data repository task descriptions returned.'),
  ),
  'NextToken?': NextTokenSchema,
})

export type DescribeDataRepositoryTasksResponse =
  typeof DescribeDataRepositoryTasksResponseSchema.infer

export const TaskIdsSchema = type(type(TaskIdSchema).array()).and(type('unknown[] <= 50'))

export type TaskIds = typeof TaskIdsSchema.infer

export const DataRepositoryTaskFilterNameSchema = type(
  "'file-system-id' | 'task-lifecycle' | 'data-repository-association-id' | 'file-cache-id'",
)

export type DataRepositoryTaskFilterName = typeof DataRepositoryTaskFilterNameSchema.infer

export const DataRepositoryTaskFilterValueSchema = type('string')
  .and(/^[0-9a-zA-Z\*\.\\/\?\-\_]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type DataRepositoryTaskFilterValue = typeof DataRepositoryTaskFilterValueSchema.infer

export const DataRepositoryTaskFilterValuesSchema = type(
  type(DataRepositoryTaskFilterValueSchema).array(),
).and(type('unknown[] <= 20'))

export type DataRepositoryTaskFilterValues = typeof DataRepositoryTaskFilterValuesSchema.infer

export const DataRepositoryTaskFilterSchema = type({
  'Name?': type(DataRepositoryTaskFilterNameSchema).and(
    type('unknown').describe(
      '<p>Name of the task property to use in filtering the tasks returned in the response.</p> <ul> <li> <p>Use <code>file-system-id</code> to retrieve data repository tasks for specific file systems.</p> </li> <li> <p>Use <code>task-lifecycle</code> to retrieve data repository tasks with one or more specific lifecycle states, as follows: CANCELED, EXECUTING, FAILED, PENDING, and SUCCEEDED.</p> </li> </ul>',
    ),
  ),
  'Values?': type(DataRepositoryTaskFilterValuesSchema).and(
    type('unknown').describe(
      'Use Values to include the specific file system IDs and task lifecycle states for the filters you are using.',
    ),
  ),
}).describe(
  '(Optional) An array of filter objects you can use to filter the response of data repository tasks you will see in the the response. You can filter the tasks returned in the response by one or more file system IDs, task lifecycles, and by task type. A filter object consists of a filter <code>Name</code>, and one or more <code>Values</code> for the filter.',
)

export type DataRepositoryTaskFilter = typeof DataRepositoryTaskFilterSchema.infer

export const DataRepositoryTaskFiltersSchema = type(
  type(DataRepositoryTaskFilterSchema).array(),
).and(type('unknown[] <= 3'))

export type DataRepositoryTaskFilters = typeof DataRepositoryTaskFiltersSchema.infer

export const DescribeDataRepositoryTasksRequestSchema = type({
  'TaskIds?': type(TaskIdsSchema).and(
    type('unknown').describe(
      '(Optional) IDs of the tasks whose descriptions you want to retrieve (String).',
    ),
  ),
  'Filters?': type(DataRepositoryTaskFiltersSchema).and(
    type('unknown').describe(
      '(Optional) You can use filters to narrow the <code>DescribeDataRepositoryTasks</code> response to include just tasks for specific file systems, or tasks in a specific lifecycle state.',
    ),
  ),
  'MaxResults?': MaxResultsSchema,
  'NextToken?': NextTokenSchema,
})

export type DescribeDataRepositoryTasksRequest =
  typeof DescribeDataRepositoryTasksRequestSchema.infer

export const FileCacheSchema = type({
  'OwnerId?': AWSAccountIdSchema,
  'CreationTime?': CreationTimeSchema,
  'FileCacheId?': type(FileCacheIdSchema).and(
    type('unknown').describe('The system-generated, unique ID of the cache.'),
  ),
  'FileCacheType?': type(FileCacheTypeSchema).and(
    type('unknown').describe('The type of cache, which must be <code>LUSTRE</code>.'),
  ),
  'FileCacheTypeVersion?': type(FileSystemTypeVersionSchema).and(
    type('unknown').describe('The Lustre version of the cache, which must be <code>2.12</code>.'),
  ),
  'Lifecycle?': type(FileCacheLifecycleSchema).and(
    type('unknown').describe(
      '<p>The lifecycle status of the cache. The following are the possible values and what they mean:</p> <ul> <li> <p> <code>AVAILABLE</code> - The cache is in a healthy state, and is reachable and available for use.</p> </li> <li> <p> <code>CREATING</code> - The new cache is being created.</p> </li> <li> <p> <code>DELETING</code> - An existing cache is being deleted.</p> </li> <li> <p> <code>UPDATING</code> - The cache is undergoing a customer-initiated update.</p> </li> <li> <p> <code>FAILED</code> - An existing cache has experienced an unrecoverable failure. When creating a new cache, the cache was unable to be created.</p> </li> </ul>',
    ),
  ),
  'FailureDetails?': type(FileCacheFailureDetailsSchema).and(
    type('unknown').describe('A structure providing details of any failures that occurred.'),
  ),
  'StorageCapacity?': type(StorageCapacitySchema).and(
    type('unknown').describe('The storage capacity of the cache in gibibytes (GiB).'),
  ),
  'VpcId?': VpcIdSchema,
  'SubnetIds?': SubnetIdsSchema,
  'NetworkInterfaceIds?': NetworkInterfaceIdsSchema,
  'DNSName?': type(DNSNameSchema).and(
    type('unknown').describe('The Domain Name System (DNS) name for the cache.'),
  ),
  'KmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      'Specifies the ID of the Key Management Service (KMS) key to use for encrypting data on an Amazon File Cache. If a <code>KmsKeyId</code> isn\'t specified, the Amazon FSx-managed KMS key for your account is used. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_Encrypt.html">Encrypt</a> in the <i>Key Management Service API Reference</i>.',
    ),
  ),
  'ResourceARN?': ResourceARNSchema,
  'LustreConfiguration?': type(FileCacheLustreConfigurationSchema).and(
    type('unknown').describe('The configuration for the Amazon File Cache resource.'),
  ),
  'DataRepositoryAssociationIds?': type(DataRepositoryAssociationIdsSchema).and(
    type('unknown').describe(
      'A list of IDs of data repository associations that are associated with this cache.',
    ),
  ),
}).describe(
  'A description of a specific Amazon File Cache resource, which is a response object from the <code>DescribeFileCaches</code> operation.',
)

export type FileCache = typeof FileCacheSchema.infer

export const FileCachesSchema = type(type(FileCacheSchema).array()).and(type('unknown[] <= 50'))

export type FileCaches = typeof FileCachesSchema.infer

export const DescribeFileCachesResponseSchema = type({
  'FileCaches?': type(FileCachesSchema).and(
    type('unknown').describe(
      'The response object for the <code>DescribeFileCaches</code> operation.',
    ),
  ),
  'NextToken?': NextTokenSchema,
})

export type DescribeFileCachesResponse = typeof DescribeFileCachesResponseSchema.infer

export const FileCacheIdsSchema = type(type(FileCacheIdSchema).array()).and(type('unknown[] <= 50'))

export type FileCacheIds = typeof FileCacheIdsSchema.infer

export const DescribeFileCachesRequestSchema = type({
  'FileCacheIds?': type(FileCacheIdsSchema).and(
    type('unknown').describe('IDs of the caches whose descriptions you want to retrieve (String).'),
  ),
  'MaxResults?': MaxResultsSchema,
  'NextToken?': NextTokenSchema,
})

export type DescribeFileCachesRequest = typeof DescribeFileCachesRequestSchema.infer

export const DescribeFileSystemAliasesResponseSchema = type({
  'Aliases?': type(AliasesSchema).and(
    type('unknown').describe(
      'An array of one or more DNS aliases currently associated with the specified file system.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Present if there are more DNS aliases than returned in the response (String). You can use the <code>NextToken</code> value in a later request to fetch additional descriptions. ',
    ),
  ),
}).describe('The response object for <code>DescribeFileSystemAliases</code> operation.')

export type DescribeFileSystemAliasesResponse = typeof DescribeFileSystemAliasesResponseSchema.infer

export const DescribeFileSystemAliasesRequestSchema = type({
  'ClientRequestToken?': ClientRequestTokenSchema,
  FileSystemId: type(FileSystemIdSchema).and(
    type('unknown').describe(
      'The ID of the file system to return the associated DNS aliases for (String).',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "Maximum number of DNS aliases to return in the response (integer). This parameter value must be greater than 0. The number of items that Amazon FSx returns is the minimum of the <code>MaxResults</code> parameter specified in the request and the service's internal maximum number of items per page.",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Opaque pagination token returned from a previous <code>DescribeFileSystemAliases</code> operation (String). If a token is included in the request, the action continues the list from where the previous returning call left off.',
    ),
  ),
}).describe('The request object for <code>DescribeFileSystemAliases</code> operation.')

export type DescribeFileSystemAliasesRequest = typeof DescribeFileSystemAliasesRequestSchema.infer

export const FileSystemsSchema = type(type(FileSystemSchema).array())
  .and(type('unknown[] <= 50'))
  .describe('A list of file system resource descriptions.')

export type FileSystems = typeof FileSystemsSchema.infer

export const DescribeFileSystemsResponseSchema = type({
  'FileSystems?': type(FileSystemsSchema).and(
    type('unknown').describe('An array of file system descriptions.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Present if there are more file systems than returned in the response (String). You can use the <code>NextToken</code> value in the later request to fetch the descriptions. ',
    ),
  ),
}).describe('The response object for <code>DescribeFileSystems</code> operation.')

export type DescribeFileSystemsResponse = typeof DescribeFileSystemsResponseSchema.infer

export const FileSystemIdsSchema = type(type(FileSystemIdSchema).array())
  .and(type('unknown[] <= 50'))
  .describe('A list of file system IDs.')

export type FileSystemIds = typeof FileSystemIdsSchema.infer

export const DescribeFileSystemsRequestSchema = type({
  'FileSystemIds?': type(FileSystemIdsSchema).and(
    type('unknown').describe(
      'IDs of the file systems whose descriptions you want to retrieve (String).',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "Maximum number of file systems to return in the response (integer). This parameter value must be greater than 0. The number of items that Amazon FSx returns is the minimum of the <code>MaxResults</code> parameter specified in the request and the service's internal maximum number of items per page.",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Opaque pagination token returned from a previous <code>DescribeFileSystems</code> operation (String). If a token present, the operation continues the list from where the returning call left off.',
    ),
  ),
}).describe('The request object for <code>DescribeFileSystems</code> operation.')

export type DescribeFileSystemsRequest = typeof DescribeFileSystemsRequestSchema.infer

export const SnapshotsSchema = type(type(SnapshotSchema).array()).and(type('unknown[] <= 50'))

export type Snapshots = typeof SnapshotsSchema.infer

export const DescribeSnapshotsResponseSchema = type({
  'Snapshots?': type(SnapshotsSchema).and(type('unknown').describe('An array of snapshots.')),
  'NextToken?': NextTokenSchema,
})

export type DescribeSnapshotsResponse = typeof DescribeSnapshotsResponseSchema.infer

export const SnapshotIdsSchema = type(type(SnapshotIdSchema).array()).and(type('unknown[] <= 50'))

export type SnapshotIds = typeof SnapshotIdsSchema.infer

export const SnapshotFilterNameSchema = type("'file-system-id' | 'volume-id'")

export type SnapshotFilterName = typeof SnapshotFilterNameSchema.infer

export const SnapshotFilterValueSchema = type('string')
  .and(/^[0-9a-zA-Z\*\.\\/\?\-\_]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type SnapshotFilterValue = typeof SnapshotFilterValueSchema.infer

export const SnapshotFilterValuesSchema = type(type(SnapshotFilterValueSchema).array()).and(
  type('unknown[] <= 20'),
)

export type SnapshotFilterValues = typeof SnapshotFilterValuesSchema.infer

export const SnapshotFilterSchema = type({
  'Name?': type(SnapshotFilterNameSchema).and(
    type('unknown').describe(
      'The name of the filter to use. You can filter by the <code>file-system-id</code> or by <code>volume-id</code>.',
    ),
  ),
  'Values?': type(SnapshotFilterValuesSchema).and(
    type('unknown').describe(
      'The <code>file-system-id</code> or <code>volume-id</code> that you are filtering for.',
    ),
  ),
}).describe(
  'A filter used to restrict the results of <code>DescribeSnapshots</code> calls. You can use multiple filters to return results that meet all applied filter requirements.',
)

export type SnapshotFilter = typeof SnapshotFilterSchema.infer

export const SnapshotFiltersSchema = type(type(SnapshotFilterSchema).array()).and(
  type('unknown[] <= 2'),
)

export type SnapshotFilters = typeof SnapshotFiltersSchema.infer

export const DescribeSnapshotsRequestSchema = type({
  'SnapshotIds?': type(SnapshotIdsSchema).and(
    type('unknown').describe(
      "The IDs of the snapshots that you want to retrieve. This parameter value overrides any filters. If any IDs aren't found, a <code>SnapshotNotFound</code> error occurs.",
    ),
  ),
  'Filters?': type(SnapshotFiltersSchema).and(
    type('unknown').describe(
      'The filters structure. The supported names are <code>file-system-id</code> or <code>volume-id</code>.',
    ),
  ),
  'MaxResults?': MaxResultsSchema,
  'NextToken?': NextTokenSchema,
})

export type DescribeSnapshotsRequest = typeof DescribeSnapshotsRequestSchema.infer

export const StorageVirtualMachinesSchema = type(type(StorageVirtualMachineSchema).array()).and(
  type('unknown[] <= 50'),
)

export type StorageVirtualMachines = typeof StorageVirtualMachinesSchema.infer

export const DescribeStorageVirtualMachinesResponseSchema = type({
  'StorageVirtualMachines?': type(StorageVirtualMachinesSchema).and(
    type('unknown').describe(
      'Returned after a successful <code>DescribeStorageVirtualMachines</code> operation, describing each SVM.',
    ),
  ),
  'NextToken?': NextTokenSchema,
})

export type DescribeStorageVirtualMachinesResponse =
  typeof DescribeStorageVirtualMachinesResponseSchema.infer

export const StorageVirtualMachineIdsSchema = type(type(StorageVirtualMachineIdSchema).array()).and(
  type('unknown[] <= 50'),
)

export type StorageVirtualMachineIds = typeof StorageVirtualMachineIdsSchema.infer

export const StorageVirtualMachineFilterNameSchema = type("'file-system-id'")

export type StorageVirtualMachineFilterName = typeof StorageVirtualMachineFilterNameSchema.infer

export const StorageVirtualMachineFilterValueSchema = type('string')
  .and(/^[0-9a-zA-Z\*\.\\/\?\-\_]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type StorageVirtualMachineFilterValue = typeof StorageVirtualMachineFilterValueSchema.infer

export const StorageVirtualMachineFilterValuesSchema = type(
  type(StorageVirtualMachineFilterValueSchema).array(),
).and(type('unknown[] <= 20'))

export type StorageVirtualMachineFilterValues = typeof StorageVirtualMachineFilterValuesSchema.infer

export const StorageVirtualMachineFilterSchema = type({
  'Name?': type(StorageVirtualMachineFilterNameSchema).and(
    type('unknown').describe('The name for this filter.'),
  ),
  'Values?': type(StorageVirtualMachineFilterValuesSchema).and(
    type('unknown').describe(
      'The values of the filter. These are all the values for any of the applied filters.',
    ),
  ),
}).describe(
  'A filter used to restrict the results of describe calls for Amazon FSx for NetApp ONTAP storage virtual machines (SVMs). You can use multiple filters to return results that meet all applied filter requirements.',
)

export type StorageVirtualMachineFilter = typeof StorageVirtualMachineFilterSchema.infer

export const StorageVirtualMachineFiltersSchema = type(
  type(StorageVirtualMachineFilterSchema).array(),
).and(type('unknown[] <= 1'))

export type StorageVirtualMachineFilters = typeof StorageVirtualMachineFiltersSchema.infer

export const DescribeStorageVirtualMachinesRequestSchema = type({
  'StorageVirtualMachineIds?': type(StorageVirtualMachineIdsSchema).and(
    type('unknown').describe('Enter the ID of one or more SVMs that you want to view.'),
  ),
  'Filters?': type(StorageVirtualMachineFiltersSchema).and(
    type('unknown').describe('Enter a filter name:value pair to view a select set of SVMs.'),
  ),
  'MaxResults?': MaxResultsSchema,
  'NextToken?': NextTokenSchema,
})

export type DescribeStorageVirtualMachinesRequest =
  typeof DescribeStorageVirtualMachinesRequestSchema.infer

export const VolumesSchema = type(type(VolumeSchema).array()).and(type('unknown[] <= 50'))

export type Volumes = typeof VolumesSchema.infer

export const DescribeVolumesResponseSchema = type({
  'Volumes?': type(VolumesSchema).and(
    type('unknown').describe(
      'Returned after a successful <code>DescribeVolumes</code> operation, describing each volume.',
    ),
  ),
  'NextToken?': NextTokenSchema,
})

export type DescribeVolumesResponse = typeof DescribeVolumesResponseSchema.infer

export const VolumeIdsSchema = type(type(VolumeIdSchema).array()).and(type('unknown[] <= 50'))

export type VolumeIds = typeof VolumeIdsSchema.infer

export const VolumeFilterNameSchema = type("'file-system-id' | 'storage-virtual-machine-id'")

export type VolumeFilterName = typeof VolumeFilterNameSchema.infer

export const VolumeFilterValueSchema = type('string')
  .and(/^[0-9a-zA-Z\*\.\\/\?\-\_]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type VolumeFilterValue = typeof VolumeFilterValueSchema.infer

export const VolumeFilterValuesSchema = type(type(VolumeFilterValueSchema).array()).and(
  type('unknown[] <= 20'),
)

export type VolumeFilterValues = typeof VolumeFilterValuesSchema.infer

export const VolumeFilterSchema = type({
  'Name?': type(VolumeFilterNameSchema).and(type('unknown').describe('The name for this filter.')),
  'Values?': type(VolumeFilterValuesSchema).and(
    type('unknown').describe(
      'The values of the filter. These are all the values for any of the applied filters.',
    ),
  ),
}).describe(
  'A filter used to restrict the results of describe calls for Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volumes. You can use multiple filters to return results that meet all applied filter requirements.',
)

export type VolumeFilter = typeof VolumeFilterSchema.infer

export const VolumeFiltersSchema = type(type(VolumeFilterSchema).array()).and(
  type('unknown[] <= 2'),
)

export type VolumeFilters = typeof VolumeFiltersSchema.infer

export const DescribeVolumesRequestSchema = type({
  'VolumeIds?': type(VolumeIdsSchema).and(
    type('unknown').describe('The IDs of the volumes whose descriptions you want to retrieve.'),
  ),
  'Filters?': type(VolumeFiltersSchema).and(
    type('unknown').describe(
      'Enter a filter <code>Name</code> and <code>Values</code> pair to view a select set of volumes.',
    ),
  ),
  'MaxResults?': MaxResultsSchema,
  'NextToken?': NextTokenSchema,
})

export type DescribeVolumesRequest = typeof DescribeVolumesRequestSchema.infer

export const DisassociateFileSystemAliasesResponseSchema = type({
  'Aliases?': type(AliasesSchema).and(
    type('unknown').describe(
      'An array of one or more DNS aliases that Amazon FSx is attempting to disassociate from the file system.',
    ),
  ),
}).describe(
  'The system generated response showing the DNS aliases that Amazon FSx is attempting to disassociate from the file system. Use the API operation to monitor the status of the aliases Amazon FSx is removing from the file system.',
)

export type DisassociateFileSystemAliasesResponse =
  typeof DisassociateFileSystemAliasesResponseSchema.infer

export const DisassociateFileSystemAliasesRequestSchema = type({
  'ClientRequestToken?': ClientRequestTokenSchema,
  FileSystemId: type(FileSystemIdSchema).and(
    type('unknown').describe(
      'Specifies the file system from which to disassociate the DNS aliases.',
    ),
  ),
  Aliases: type(AlternateDNSNamesSchema).and(
    type('unknown').describe(
      'An array of one or more DNS alias names to disassociate, or remove, from the file system.',
    ),
  ),
}).describe(
  'The request object of DNS aliases to disassociate from an Amazon FSx for Windows File Server file system.',
)

export type DisassociateFileSystemAliasesRequest =
  typeof DisassociateFileSystemAliasesRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagsSchema).and(type('unknown').describe('A list of tags on the resource.')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'This is present if there are more tags than returned in the response (String). You can use the <code>NextToken</code> value in the later request to fetch the tags. ',
    ),
  ),
}).describe('The response object for <code>ListTagsForResource</code> operation.')

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceARN: type(ResourceARNSchema).and(
    type('unknown').describe('The ARN of the Amazon FSx resource that will have its tags listed.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "Maximum number of tags to return in the response (integer). This parameter value must be greater than 0. The number of items that Amazon FSx returns is the minimum of the <code>MaxResults</code> parameter specified in the request and the service's internal maximum number of items per page.",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Opaque pagination token returned from a previous <code>ListTagsForResource</code> operation (String). If a token present, the action continues the list from where the returning call left off.',
    ),
  ),
}).describe('The request object for <code>ListTagsForResource</code> operation.')

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ResourceNotFoundSchema = type('unknown')

export type ResourceNotFound = typeof ResourceNotFoundSchema.infer

export const NotServiceResourceErrorSchema = type('unknown')

export type NotServiceResourceError = typeof NotServiceResourceErrorSchema.infer

export const ResourceDoesNotSupportTaggingSchema = type('unknown')

export type ResourceDoesNotSupportTagging = typeof ResourceDoesNotSupportTaggingSchema.infer

export const ReleaseFileSystemNfsV3LocksResponseSchema = type({ 'FileSystem?': FileSystemSchema })

export type ReleaseFileSystemNfsV3LocksResponse =
  typeof ReleaseFileSystemNfsV3LocksResponseSchema.infer

export const ReleaseFileSystemNfsV3LocksRequestSchema = type({
  FileSystemId: FileSystemIdSchema,
  'ClientRequestToken?': ClientRequestTokenSchema,
})

export type ReleaseFileSystemNfsV3LocksRequest =
  typeof ReleaseFileSystemNfsV3LocksRequestSchema.infer

export const RestoreVolumeFromSnapshotResponseSchema = type({
  'VolumeId?': type(VolumeIdSchema).and(
    type('unknown').describe('The ID of the volume that you restored.'),
  ),
  'Lifecycle?': type(VolumeLifecycleSchema).and(
    type('unknown').describe('The lifecycle state of the volume being restored.'),
  ),
  'AdministrativeActions?': type(AdministrativeActionsSchema).and(
    type('unknown').describe(
      'A list of administrative actions for the file system that are in process or waiting to be processed. Administrative actions describe changes to the Amazon FSx system.',
    ),
  ),
})

export type RestoreVolumeFromSnapshotResponse = typeof RestoreVolumeFromSnapshotResponseSchema.infer

export const RestoreOpenZFSVolumeOptionSchema = type(
  "'DELETE_INTERMEDIATE_SNAPSHOTS' | 'DELETE_CLONED_VOLUMES'",
)

export type RestoreOpenZFSVolumeOption = typeof RestoreOpenZFSVolumeOptionSchema.infer

export const RestoreOpenZFSVolumeOptionsSchema = type(
  type(RestoreOpenZFSVolumeOptionSchema).array(),
).and(type('unknown[] <= 2'))

export type RestoreOpenZFSVolumeOptions = typeof RestoreOpenZFSVolumeOptionsSchema.infer

export const RestoreVolumeFromSnapshotRequestSchema = type({
  'ClientRequestToken?': ClientRequestTokenSchema,
  VolumeId: type(VolumeIdSchema).and(
    type('unknown').describe('The ID of the volume that you are restoring.'),
  ),
  SnapshotId: type(SnapshotIdSchema).and(
    type('unknown').describe(
      'The ID of the source snapshot. Specifies the snapshot that you are restoring from.',
    ),
  ),
  'Options?': type(RestoreOpenZFSVolumeOptionsSchema).and(
    type('unknown').describe(
      "<p>The settings used when restoring the specified volume from snapshot.</p> <ul> <li> <p> <code>DELETE_INTERMEDIATE_SNAPSHOTS</code> - Deletes snapshots between the current state and the specified snapshot. If there are intermediate snapshots and this option isn't used, <code>RestoreVolumeFromSnapshot</code> fails.</p> </li> <li> <p> <code>DELETE_CLONED_VOLUMES</code> - Deletes any dependent clone volumes created from intermediate snapshots. If there are any dependent clone volumes and this option isn't used, <code>RestoreVolumeFromSnapshot</code> fails.</p> </li> </ul>",
    ),
  ),
})

export type RestoreVolumeFromSnapshotRequest = typeof RestoreVolumeFromSnapshotRequestSchema.infer

export const TagResourceResponseSchema = type({}).describe(
  'The response object for the <code>TagResource</code> operation.',
)

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceARN: type(ResourceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon FSx resource that you want to tag.',
    ),
  ),
  Tags: type(TagsSchema).and(
    type('unknown').describe(
      'A list of tags for the resource. If a tag with a given key already exists, the value is replaced by the one specified in this parameter.',
    ),
  ),
}).describe('The request object for the <code>TagResource</code> operation.')

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({}).describe(
  'The response object for <code>UntagResource</code> action.',
)

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeysSchema = type(type(TagKeySchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .describe('A list of <code>TagKey</code> values, with a maximum of 50 elements.')

export type TagKeys = typeof TagKeysSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceARN: type(ResourceARNSchema).and(
    type('unknown').describe('The ARN of the Amazon FSx resource to untag.'),
  ),
  TagKeys: type(TagKeysSchema).and(
    type('unknown').describe(
      "A list of keys of tags on the resource to untag. In case the tag key doesn't exist, the call will still succeed to be idempotent.",
    ),
  ),
}).describe('The request object for <code>UntagResource</code> action.')

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateDataRepositoryAssociationResponseSchema = type({
  'Association?': type(DataRepositoryAssociationSchema).and(
    type('unknown').describe(
      'The response object returned after the data repository association is updated.',
    ),
  ),
})

export type UpdateDataRepositoryAssociationResponse =
  typeof UpdateDataRepositoryAssociationResponseSchema.infer

export const UpdateDataRepositoryAssociationRequestSchema = type({
  AssociationId: type(DataRepositoryAssociationIdSchema).and(
    type('unknown').describe('The ID of the data repository association that you are updating.'),
  ),
  'ClientRequestToken?': ClientRequestTokenSchema,
  'ImportedFileChunkSize?': type(MegabytesSchema).and(
    type('unknown').describe(
      '<p>For files imported from a data repository, this value determines the stripe count and maximum amount of data per file (in MiB) stored on a single physical disk. The maximum number of disks that a single file can be striped across is limited by the total number of disks that make up the file system.</p> <p>The default chunk size is 1,024 MiB (1 GiB) and can go as high as 512,000 MiB (500 GiB). Amazon S3 objects have a maximum size of 5 TB.</p>',
    ),
  ),
  'S3?': type(S3DataRepositoryConfigurationSchema).and(
    type('unknown').describe(
      'The configuration for an Amazon S3 data repository linked to an Amazon FSx Lustre file system with a data repository association. The configuration defines which file events (new, changed, or deleted files or directories) are automatically imported from the linked data repository to the file system or automatically exported from the file system to the data repository.',
    ),
  ),
})

export type UpdateDataRepositoryAssociationRequest =
  typeof UpdateDataRepositoryAssociationRequestSchema.infer

export const UpdateFileCacheResponseSchema = type({
  'FileCache?': type(FileCacheSchema).and(
    type('unknown').describe('A description of the cache that was updated.'),
  ),
})

export type UpdateFileCacheResponse = typeof UpdateFileCacheResponseSchema.infer

export const UpdateFileCacheLustreConfigurationSchema = type({
  'WeeklyMaintenanceStartTime?': WeeklyTimeSchema,
}).describe('The configuration update for an Amazon File Cache resource.')

export type UpdateFileCacheLustreConfiguration =
  typeof UpdateFileCacheLustreConfigurationSchema.infer

export const UpdateFileCacheRequestSchema = type({
  FileCacheId: type(FileCacheIdSchema).and(
    type('unknown').describe('The ID of the cache that you are updating.'),
  ),
  'ClientRequestToken?': ClientRequestTokenSchema,
  'LustreConfiguration?': type(UpdateFileCacheLustreConfigurationSchema).and(
    type('unknown').describe('The configuration updates for an Amazon File Cache resource.'),
  ),
})

export type UpdateFileCacheRequest = typeof UpdateFileCacheRequestSchema.infer

export const UpdateFileSystemResponseSchema = type({
  'FileSystem?': type(FileSystemSchema).and(
    type('unknown').describe('A description of the file system that was updated.'),
  ),
}).describe('The response object for the <code>UpdateFileSystem</code> operation.')

export type UpdateFileSystemResponse = typeof UpdateFileSystemResponseSchema.infer

export const SelfManagedActiveDirectoryConfigurationUpdatesSchema = type({
  'UserName?': type(DirectoryUserNameSchema).and(
    type('unknown').describe(
      'The user name for the service account on your self-managed AD domain that Amazon FSx will use to join to your AD domain. This account must have the permission to join computers to the domain in the organizational unit provided in <code>OrganizationalUnitDistinguishedName</code>.',
    ),
  ),
  'Password?': type(DirectoryPasswordSchema).and(
    type('unknown').describe(
      'The password for the service account on your self-managed AD domain that Amazon FSx will use to join to your AD domain.',
    ),
  ),
  'DnsIps?': type(DnsIpsSchema).and(
    type('unknown').describe(
      'A list of up to three IP addresses of DNS servers or domain controllers in the self-managed AD directory.',
    ),
  ),
}).describe(
  'The configuration that Amazon FSx uses to join the Windows File Server instance to a self-managed Microsoft Active Directory (AD) directory.',
)

export type SelfManagedActiveDirectoryConfigurationUpdates =
  typeof SelfManagedActiveDirectoryConfigurationUpdatesSchema.infer

export const UpdateFileSystemWindowsConfigurationSchema = type({
  'WeeklyMaintenanceStartTime?': type(WeeklyTimeSchema).and(
    type('unknown').describe(
      'The preferred start time to perform weekly maintenance, formatted d:HH:MM in the UTC time zone. Where d is the weekday number, from 1 through 7, with 1 = Monday and 7 = Sunday.',
    ),
  ),
  'DailyAutomaticBackupStartTime?': type(DailyTimeSchema).and(
    type('unknown').describe(
      'The preferred time to start the daily automatic backup, in the UTC time zone, for example, <code>02:00</code> ',
    ),
  ),
  'AutomaticBackupRetentionDays?': type(AutomaticBackupRetentionDaysSchema).and(
    type('unknown').describe(
      'The number of days to retain automatic daily backups. Setting this to zero (0) disables automatic daily backups. You can retain automatic daily backups for a maximum of 90 days. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/using-backups.html#automatic-backups">Working with Automatic Daily Backups</a>.',
    ),
  ),
  'ThroughputCapacity?': type(MegabytesPerSecondSchema).and(
    type('unknown').describe(
      'Sets the target value for a file system\'s throughput capacity, in MB/s, that you are updating the file system to. Valid values are 8, 16, 32, 64, 128, 256, 512, 1024, 2048. You cannot make a throughput capacity update request if there is an existing throughput capacity update request in progress. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-throughput-capacity.html">Managing Throughput Capacity</a>.',
    ),
  ),
  'SelfManagedActiveDirectoryConfiguration?': type(
    SelfManagedActiveDirectoryConfigurationUpdatesSchema,
  ).and(
    type('unknown').describe(
      'The configuration Amazon FSx uses to join the Windows File Server instance to the self-managed Microsoft AD directory. You cannot make a self-managed Microsoft AD update request if there is an existing self-managed Microsoft AD update request in progress.',
    ),
  ),
  'AuditLogConfiguration?': type(WindowsAuditLogCreateConfigurationSchema).and(
    type('unknown').describe(
      'The configuration that Amazon FSx for Windows File Server uses to audit and log user accesses of files, folders, and file shares on the Amazon FSx for Windows File Server file system..',
    ),
  ),
}).describe(
  'Updates the configuration for an existing Amazon FSx for Windows File Server file system. Amazon FSx only overwrites existing properties with non-null values provided in the request.',
)

export type UpdateFileSystemWindowsConfiguration =
  typeof UpdateFileSystemWindowsConfigurationSchema.infer

export const UpdateFileSystemLustreConfigurationSchema = type({
  'WeeklyMaintenanceStartTime?': type(WeeklyTimeSchema).and(
    type('unknown').describe(
      '(Optional) The preferred start time to perform weekly maintenance, formatted d:HH:MM in the UTC time zone. d is the weekday number, from 1 through 7, beginning with Monday and ending with Sunday.',
    ),
  ),
  'DailyAutomaticBackupStartTime?': DailyTimeSchema,
  'AutomaticBackupRetentionDays?': AutomaticBackupRetentionDaysSchema,
  'AutoImportPolicy?': type(AutoImportPolicyTypeSchema).and(
    type('unknown').describe(
      '<p> (Optional) When you create your file system, your existing S3 objects appear as file and directory listings. Use this property to choose how Amazon FSx keeps your file and directory listing up to date as you add or modify objects in your linked S3 bucket. <code>AutoImportPolicy</code> can have the following values:</p> <ul> <li> <p> <code>NONE</code> - (Default) AutoImport is off. Amazon FSx only updates file and directory listings from the linked S3 bucket when the file system is created. FSx does not update the file and directory listing for any new or changed objects after choosing this option.</p> </li> <li> <p> <code>NEW</code> - AutoImport is on. Amazon FSx automatically imports directory listings of any new objects added to the linked S3 bucket that do not currently exist in the FSx file system. </p> </li> <li> <p> <code>NEW_CHANGED</code> - AutoImport is on. Amazon FSx automatically imports file and directory listings of any new objects added to the S3 bucket and any existing objects that are changed in the S3 bucket after you choose this option.</p> </li> <li> <p> <code>NEW_CHANGED_DELETED</code> - AutoImport is on. Amazon FSx automatically imports file and directory listings of any new objects added to the S3 bucket, any existing objects that are changed in the S3 bucket, and any objects that were deleted in the S3 bucket.</p> </li> </ul> <p>This parameter is not supported for file systems with a data repository association.</p>',
    ),
  ),
  'DataCompressionType?': type(DataCompressionTypeSchema).and(
    type('unknown').describe(
      '<p>Sets the data compression configuration for the file system. <code>DataCompressionType</code> can have the following values:</p> <ul> <li> <p> <code>NONE</code> - Data compression is turned off for the file system.</p> </li> <li> <p> <code>LZ4</code> - Data compression is turned on with the LZ4 algorithm.</p> </li> </ul> <p>If you don\'t use <code>DataCompressionType</code>, the file system retains its current data compression configuration.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/data-compression.html">Lustre data compression</a>.</p>',
    ),
  ),
  'LogConfiguration?': type(LustreLogCreateConfigurationSchema).and(
    type('unknown').describe(
      'The Lustre logging configuration used when updating an Amazon FSx for Lustre file system. When logging is enabled, Lustre logs error and warning events for data repositories associated with your file system to Amazon CloudWatch Logs.',
    ),
  ),
  'RootSquashConfiguration?': type(LustreRootSquashConfigurationSchema).and(
    type('unknown').describe(
      'The Lustre root squash configuration used when updating an Amazon FSx for Lustre file system. When enabled, root squash restricts root-level access from clients that try to access your file system as a root user.',
    ),
  ),
}).describe(
  'The configuration object for Amazon FSx for Lustre file systems used in the <code>UpdateFileSystem</code> operation.',
)

export type UpdateFileSystemLustreConfiguration =
  typeof UpdateFileSystemLustreConfigurationSchema.infer

export const UpdateFileSystemOntapConfigurationSchema = type({
  'AutomaticBackupRetentionDays?': AutomaticBackupRetentionDaysSchema,
  'DailyAutomaticBackupStartTime?': DailyTimeSchema,
  'FsxAdminPassword?': type(AdminPasswordSchema).and(
    type('unknown').describe(
      'The ONTAP administrative password for the <code>fsxadmin</code> user.',
    ),
  ),
  'WeeklyMaintenanceStartTime?': WeeklyTimeSchema,
  'DiskIopsConfiguration?': type(DiskIopsConfigurationSchema).and(
    type('unknown').describe(
      'The SSD IOPS (input/output operations per second) configuration for an Amazon FSx for NetApp ONTAP file system. The default is 3 IOPS per GB of storage capacity, but you can provision additional IOPS per GB of storage. The configuration consists of an IOPS mode (<code>AUTOMATIC</code> or <code>USER_PROVISIONED</code>), and in the case of <code>USER_PROVISIONED</code> IOPS, the total number of SSD IOPS provisioned.',
    ),
  ),
  'ThroughputCapacity?': type(MegabytesPerSecondSchema).and(
    type('unknown').describe(
      'Specifies the throughput of an FSx for NetApp ONTAP file system, measured in megabytes per second (MBps). Valid values are 128, 256, 512, 1024, 2048, and 4096 MBps.',
    ),
  ),
  'AddRouteTableIds?': type(RouteTableIdsSchema).and(
    type('unknown').describe(
      '(Multi-AZ only) A list of IDs of new virtual private cloud (VPC) route tables to associate (add) with your Amazon FSx for NetApp ONTAP file system.',
    ),
  ),
  'RemoveRouteTableIds?': type(RouteTableIdsSchema).and(
    type('unknown').describe(
      '(Multi-AZ only) A list of IDs of existing virtual private cloud (VPC) route tables to disassociate (remove) from your Amazon FSx for NetApp ONTAP file system. You can use the API operation to retrieve the list of VPC route table IDs for a file system.',
    ),
  ),
}).describe('The configuration updates for an Amazon FSx for NetApp ONTAP file system.')

export type UpdateFileSystemOntapConfiguration =
  typeof UpdateFileSystemOntapConfigurationSchema.infer

export const UpdateFileSystemOpenZFSConfigurationSchema = type({
  'AutomaticBackupRetentionDays?': AutomaticBackupRetentionDaysSchema,
  'CopyTagsToBackups?': type(FlagSchema).and(
    type('unknown').describe(
      "A Boolean value indicating whether tags for the file system should be copied to backups. This value defaults to <code>false</code>. If it's set to <code>true</code>, all tags for the file system are copied to all automatic and user-initiated backups where the user doesn't specify tags. If this value is <code>true</code> and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the file system, regardless of this value.",
    ),
  ),
  'CopyTagsToVolumes?': type(FlagSchema).and(
    type('unknown').describe(
      "A Boolean value indicating whether tags for the volume should be copied to snapshots. This value defaults to <code>false</code>. If it's set to <code>true</code>, all tags for the volume are copied to snapshots where the user doesn't specify tags. If this value is <code>true</code> and you specify one or more tags, only the specified tags are copied to snapshots. If you specify one or more tags when creating the snapshot, no tags are copied from the volume, regardless of this value.",
    ),
  ),
  'DailyAutomaticBackupStartTime?': DailyTimeSchema,
  'ThroughputCapacity?': type(MegabytesPerSecondSchema).and(
    type('unknown').describe(
      '<p>The throughput of an Amazon FSx for OpenZFS file system, measured in megabytes per second&#x2028; (MB/s). Valid values depend on the DeploymentType you choose, as follows:</p> <ul> <li> <p>For <code>SINGLE_AZ_1</code>, valid values are 64, 128, 256, 512, 1024, 2048, 3072, or 4096 MB/s.</p> </li> <li> <p>For <code>SINGLE_AZ_2</code>, valid values are 160, 320, 640, 1280, 2560, 3840, 5120, 7680, or 10240 MB/s.</p> </li> </ul>',
    ),
  ),
  'WeeklyMaintenanceStartTime?': WeeklyTimeSchema,
  'DiskIopsConfiguration?': DiskIopsConfigurationSchema,
}).describe('The configuration updates for an Amazon FSx for OpenZFS file system.')

export type UpdateFileSystemOpenZFSConfiguration =
  typeof UpdateFileSystemOpenZFSConfigurationSchema.infer

export const UpdateFileSystemRequestSchema = type({
  FileSystemId: type(FileSystemIdSchema).and(
    type('unknown').describe('The ID of the file system that you are updating.'),
  ),
  'ClientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'A string of up to 63 ASCII characters that Amazon FSx uses to ensure idempotent updates. This string is automatically filled on your behalf when you use the Command Line Interface (CLI) or an Amazon Web Services SDK.',
    ),
  ),
  'StorageCapacity?': type(StorageCapacitySchema).and(
    type('unknown').describe(
      '<p>Use this parameter to increase the storage capacity of an FSx for Windows File Server, FSx for Lustre, FSx for OpenZFS, or FSx for ONTAP file system. Specifies the storage capacity target value, in GiB, to increase the storage capacity for the file system that you\'re updating. </p> <note> <p>You can\'t make a storage capacity increase request if there is an existing storage capacity increase request in progress.</p> </note> <p>For Lustre file systems, the storage capacity target value can be the following:</p> <ul> <li> <p>For <code>SCRATCH_2</code>, <code>PERSISTENT_1</code>, and <code>PERSISTENT_2 SSD</code> deployment types, valid values are in multiples of 2400 GiB. The value must be greater than the current storage capacity.</p> </li> <li> <p>For <code>PERSISTENT HDD</code> file systems, valid values are multiples of 6000 GiB for 12-MBps throughput per TiB file systems and multiples of 1800 GiB for 40-MBps throughput per TiB file systems. The values must be greater than the current storage capacity.</p> </li> <li> <p>For <code>SCRATCH_1</code> file systems, you can\'t increase the storage capacity.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/managing-storage-capacity.html">Managing storage and throughput capacity</a> in the <i>FSx for Lustre User Guide</i>.</p> <p>For FSx for OpenZFS file systems, the storage capacity target value must be at least 10 percent greater than the current storage capacity value. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/managing-storage-capacity.html">Managing storage capacity</a> in the <i>FSx for OpenZFS User Guide</i>.</p> <p>For Windows file systems, the storage capacity target value must be at least 10 percent greater than the current storage capacity value. To increase storage capacity, the file system must have at least 16 MBps of throughput capacity. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-storage-capacity.html">Managing storage capacity</a> in the <i>Amazon FSx for Windows File Server User Guide</i>.</p> <p>For ONTAP file systems, the storage capacity target value must be at least 10 percent greater than the current storage capacity value. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/managing-storage-capacity.html">Managing storage capacity and provisioned IOPS</a> in the <i>Amazon FSx for NetApp ONTAP User Guide</i>.</p>',
    ),
  ),
  'WindowsConfiguration?': type(UpdateFileSystemWindowsConfigurationSchema).and(
    type('unknown').describe(
      'The configuration updates for an Amazon FSx for Windows File Server file system.',
    ),
  ),
  'LustreConfiguration?': UpdateFileSystemLustreConfigurationSchema,
  'OntapConfiguration?': UpdateFileSystemOntapConfigurationSchema,
  'OpenZFSConfiguration?': type(UpdateFileSystemOpenZFSConfigurationSchema).and(
    type('unknown').describe(
      'The configuration updates for an Amazon FSx for OpenZFS file system.',
    ),
  ),
}).describe('The request object for the <code>UpdateFileSystem</code> operation.')

export type UpdateFileSystemRequest = typeof UpdateFileSystemRequestSchema.infer

export const UpdateSnapshotResponseSchema = type({
  'Snapshot?': type(SnapshotSchema).and(
    type('unknown').describe(
      'Returned after a successful <code>UpdateSnapshot</code> operation, describing the snapshot that you updated.',
    ),
  ),
})

export type UpdateSnapshotResponse = typeof UpdateSnapshotResponseSchema.infer

export const UpdateSnapshotRequestSchema = type({
  'ClientRequestToken?': ClientRequestTokenSchema,
  Name: type(SnapshotNameSchema).and(
    type('unknown').describe('The name of the snapshot to update.'),
  ),
  SnapshotId: type(SnapshotIdSchema).and(
    type('unknown').describe(
      'The ID of the snapshot that you want to update, in the format <code>fsvolsnap-0123456789abcdef0</code>.',
    ),
  ),
})

export type UpdateSnapshotRequest = typeof UpdateSnapshotRequestSchema.infer

export const UpdateStorageVirtualMachineResponseSchema = type({
  'StorageVirtualMachine?': StorageVirtualMachineSchema,
})

export type UpdateStorageVirtualMachineResponse =
  typeof UpdateStorageVirtualMachineResponseSchema.infer

export const UpdateSvmActiveDirectoryConfigurationSchema = type({
  'SelfManagedActiveDirectoryConfiguration?': SelfManagedActiveDirectoryConfigurationUpdatesSchema,
}).describe(
  'Updates the Microsoft Active Directory (AD) configuration of an SVM joined to an AD. Please note, account credentials are not returned in the response payload.',
)

export type UpdateSvmActiveDirectoryConfiguration =
  typeof UpdateSvmActiveDirectoryConfigurationSchema.infer

export const UpdateStorageVirtualMachineRequestSchema = type({
  'ActiveDirectoryConfiguration?': type(UpdateSvmActiveDirectoryConfigurationSchema).and(
    type('unknown').describe(
      'Updates the Microsoft Active Directory (AD) configuration for an SVM that is joined to an AD.',
    ),
  ),
  'ClientRequestToken?': ClientRequestTokenSchema,
  StorageVirtualMachineId: type(StorageVirtualMachineIdSchema).and(
    type('unknown').describe(
      'The ID of the SVM that you want to update, in the format <code>svm-0123456789abcdef0</code>.',
    ),
  ),
  'SvmAdminPassword?': type(AdminPasswordSchema).and(
    type('unknown').describe('Enter a new SvmAdminPassword if you are updating it.'),
  ),
})

export type UpdateStorageVirtualMachineRequest =
  typeof UpdateStorageVirtualMachineRequestSchema.infer

export const UpdateVolumeResponseSchema = type({
  'Volume?': type(VolumeSchema).and(
    type('unknown').describe(
      'A description of the volume just updated. Returned after a successful <code>UpdateVolume</code> API operation.',
    ),
  ),
})

export type UpdateVolumeResponse = typeof UpdateVolumeResponseSchema.infer

export const UpdateOntapVolumeConfigurationSchema = type({
  'JunctionPath?': type(JunctionPathSchema).and(
    type('unknown').describe(
      "Specifies the location in the SVM's namespace where the volume is mounted. The <code>JunctionPath</code> must have a leading forward slash, such as <code>/vol3</code>.",
    ),
  ),
  'SecurityStyle?': type(SecurityStyleSchema).and(
    type('unknown').describe(
      'The security style for the volume, which can be <code>UNIX</code>. <code>NTFS</code>, or <code>MIXED</code>.',
    ),
  ),
  'SizeInMegabytes?': type(VolumeCapacitySchema).and(
    type('unknown').describe('Specifies the size of the volume in megabytes.'),
  ),
  'StorageEfficiencyEnabled?': type(FlagSchema).and(
    type('unknown').describe(
      'Default is <code>false</code>. Set to true to enable the deduplication, compression, and compaction storage efficiency features on the volume.',
    ),
  ),
  'TieringPolicy?': type(TieringPolicySchema).and(
    type('unknown').describe("Update the volume's data tiering policy."),
  ),
  'SnapshotPolicy?': type(SnapshotPolicySchema).and(
    type('unknown').describe(
      '<p>Specifies the snapshot policy for the volume. There are three built-in snapshot policies:</p> <ul> <li> <p> <code>default</code>: This is the default policy. A maximum of six hourly snapshots taken five minutes past the hour. A maximum of two daily snapshots taken Monday through Saturday at 10 minutes after midnight. A maximum of two weekly snapshots taken every Sunday at 15 minutes after midnight.</p> </li> <li> <p> <code>default-1weekly</code>: This policy is the same as the <code>default</code> policy except that it only retains one snapshot from the weekly schedule.</p> </li> <li> <p> <code>none</code>: This policy does not take any snapshots. This policy can be assigned to volumes to prevent automatic snapshots from being taken.</p> </li> </ul> <p>You can also provide the name of a custom policy that you created with the ONTAP CLI or REST API.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/snapshots-ontap.html#snapshot-policies">Snapshot policies</a> in the <i>Amazon FSx for NetApp ONTAP User Guide</i>.</p>',
    ),
  ),
  'CopyTagsToBackups?': type(FlagSchema).and(
    type('unknown').describe(
      "A boolean flag indicating whether tags for the volume should be copied to backups. This value defaults to false. If it's set to true, all tags for the volume are copied to all automatic and user-initiated backups where the user doesn't specify tags. If this value is true, and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the volume, regardless of this value.",
    ),
  ),
}).describe('Used to specify changes to the ONTAP configuration for the volume you are updating.')

export type UpdateOntapVolumeConfiguration = typeof UpdateOntapVolumeConfigurationSchema.infer

export const UpdateOpenZFSVolumeConfigurationSchema = type({
  'StorageCapacityReservationGiB?': type(IntegerNoMaxFromNegativeOneSchema).and(
    type('unknown').describe(
      "The amount of storage in gibibytes (GiB) to reserve from the parent volume. You can't reserve more storage than the parent volume has reserved. You can specify a value of <code>-1</code> to unset a volume's storage capacity reservation.",
    ),
  ),
  'StorageCapacityQuotaGiB?': type(IntegerNoMaxFromNegativeOneSchema).and(
    type('unknown').describe(
      "The maximum amount of storage in gibibytes (GiB) that the volume can use from its parent. You can specify a quota larger than the storage on the parent volume. You can specify a value of <code>-1</code> to unset a volume's storage capacity quota.",
    ),
  ),
  'RecordSizeKiB?': type(IntegerRecordSizeKiBSchema).and(
    type('unknown').describe(
      'Specifies the record size of an OpenZFS volume, in kibibytes (KiB). Valid values are 4, 8, 16, 32, 64, 128, 256, 512, or 1024 KiB. The default is 128 KiB. Most workloads should use the default record size. Database workflows can benefit from a smaller record size, while streaming workflows can benefit from a larger record size. For additional guidance on when to set a custom record size, see <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/performance.html#performance-tips-zfs"> Tips for maximizing performance</a> in the <i>Amazon FSx for OpenZFS User Guide</i>.',
    ),
  ),
  'DataCompressionType?': type(OpenZFSDataCompressionTypeSchema).and(
    type('unknown').describe(
      "<p>Specifies the method used to compress the data on the volume. The compression type is <code>NONE</code> by default.</p> <ul> <li> <p> <code>NONE</code> - Doesn't compress the data on the volume. <code>NONE</code> is the default.</p> </li> <li> <p> <code>ZSTD</code> - Compresses the data in the volume using the Zstandard (ZSTD) compression algorithm. Compared to LZ4, Z-Standard provides a better compression ratio to minimize on-disk storage utilization.</p> </li> <li> <p> <code>LZ4</code> - Compresses the data in the volume using the LZ4 compression algorithm. Compared to Z-Standard, LZ4 is less compute-intensive and delivers higher write throughput speeds.</p> </li> </ul>",
    ),
  ),
  'NfsExports?': type(OpenZFSNfsExportsSchema).and(
    type('unknown').describe(
      'The configuration object for mounting a Network File System (NFS) file system.',
    ),
  ),
  'UserAndGroupQuotas?': type(OpenZFSUserAndGroupQuotasSchema).and(
    type('unknown').describe(
      'An object specifying how much storage users or groups can use on the volume.',
    ),
  ),
  'ReadOnly?': type(ReadOnlySchema).and(
    type('unknown').describe('A Boolean value indicating whether the volume is read-only.'),
  ),
}).describe(
  'Used to specify changes to the OpenZFS configuration for the volume that you are updating.',
)

export type UpdateOpenZFSVolumeConfiguration = typeof UpdateOpenZFSVolumeConfigurationSchema.infer

export const UpdateVolumeRequestSchema = type({
  'ClientRequestToken?': ClientRequestTokenSchema,
  VolumeId: type(VolumeIdSchema).and(
    type('unknown').describe(
      'The ID of the volume that you want to update, in the format <code>fsvol-0123456789abcdef0</code>.',
    ),
  ),
  'OntapConfiguration?': type(UpdateOntapVolumeConfigurationSchema).and(
    type('unknown').describe('The configuration of the ONTAP volume that you are updating.'),
  ),
  'Name?': type(VolumeNameSchema).and(
    type('unknown').describe(
      "The name of the OpenZFS volume. OpenZFS root volumes are automatically named <code>FSX</code>. Child volume names must be unique among their parent volume's children. The name of the volume is part of the mount string for the OpenZFS volume. ",
    ),
  ),
  'OpenZFSConfiguration?': type(UpdateOpenZFSVolumeConfigurationSchema).and(
    type('unknown').describe('The configuration of the OpenZFS volume that you are updating.'),
  ),
})

export type UpdateVolumeRequest = typeof UpdateVolumeRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSSimbaAPIServiceV20180301AssociateFileSystemAliasesHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSSimbaAPIService_v20180301.AssociateFileSystemAliases'",
      })['~standard'],
    },
    json: { '~standard': AssociateFileSystemAliasesRequestSchema['~standard'] },
    response: { '~standard': AssociateFileSystemAliasesResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301CancelDataRepositoryTaskHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSSimbaAPIService_v20180301.CancelDataRepositoryTask'",
      })['~standard'],
    },
    json: { '~standard': CancelDataRepositoryTaskRequestSchema['~standard'] },
    response: { '~standard': CancelDataRepositoryTaskResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301CopyBackupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSSimbaAPIService_v20180301.CopyBackup'",
    })['~standard'],
  },
  json: { '~standard': CopyBackupRequestSchema['~standard'] },
  response: { '~standard': CopyBackupResponseSchema['~standard'] },
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301CreateBackupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSSimbaAPIService_v20180301.CreateBackup'",
    })['~standard'],
  },
  json: { '~standard': CreateBackupRequestSchema['~standard'] },
  response: { '~standard': CreateBackupResponseSchema['~standard'] },
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301CreateDataRepositoryAssociationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSSimbaAPIService_v20180301.CreateDataRepositoryAssociation'",
      })['~standard'],
    },
    json: { '~standard': CreateDataRepositoryAssociationRequestSchema['~standard'] },
    response: { '~standard': CreateDataRepositoryAssociationResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301CreateDataRepositoryTaskHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSSimbaAPIService_v20180301.CreateDataRepositoryTask'",
      })['~standard'],
    },
    json: { '~standard': CreateDataRepositoryTaskRequestSchema['~standard'] },
    response: { '~standard': CreateDataRepositoryTaskResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301CreateFileCacheHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSSimbaAPIService_v20180301.CreateFileCache'",
    })['~standard'],
  },
  json: { '~standard': CreateFileCacheRequestSchema['~standard'] },
  response: { '~standard': CreateFileCacheResponseSchema['~standard'] },
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301CreateFileSystemHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSSimbaAPIService_v20180301.CreateFileSystem'",
    })['~standard'],
  },
  json: { '~standard': CreateFileSystemRequestSchema['~standard'] },
  response: { '~standard': CreateFileSystemResponseSchema['~standard'] },
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301CreateFileSystemFromBackupHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSSimbaAPIService_v20180301.CreateFileSystemFromBackup'",
      })['~standard'],
    },
    json: { '~standard': CreateFileSystemFromBackupRequestSchema['~standard'] },
    response: { '~standard': CreateFileSystemFromBackupResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301CreateSnapshotHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSSimbaAPIService_v20180301.CreateSnapshot'",
    })['~standard'],
  },
  json: { '~standard': CreateSnapshotRequestSchema['~standard'] },
  response: { '~standard': CreateSnapshotResponseSchema['~standard'] },
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301CreateStorageVirtualMachineHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSSimbaAPIService_v20180301.CreateStorageVirtualMachine'",
      })['~standard'],
    },
    json: { '~standard': CreateStorageVirtualMachineRequestSchema['~standard'] },
    response: { '~standard': CreateStorageVirtualMachineResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301CreateVolumeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSSimbaAPIService_v20180301.CreateVolume'",
    })['~standard'],
  },
  json: { '~standard': CreateVolumeRequestSchema['~standard'] },
  response: { '~standard': CreateVolumeResponseSchema['~standard'] },
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301CreateVolumeFromBackupHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSSimbaAPIService_v20180301.CreateVolumeFromBackup'",
      })['~standard'],
    },
    json: { '~standard': CreateVolumeFromBackupRequestSchema['~standard'] },
    response: { '~standard': CreateVolumeFromBackupResponseSchema['~standard'] },
  },
)

export const postXAmzTargetAWSSimbaAPIServiceV20180301DeleteBackupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSSimbaAPIService_v20180301.DeleteBackup'",
    })['~standard'],
  },
  json: { '~standard': DeleteBackupRequestSchema['~standard'] },
  response: { '~standard': DeleteBackupResponseSchema['~standard'] },
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301DeleteDataRepositoryAssociationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSSimbaAPIService_v20180301.DeleteDataRepositoryAssociation'",
      })['~standard'],
    },
    json: { '~standard': DeleteDataRepositoryAssociationRequestSchema['~standard'] },
    response: { '~standard': DeleteDataRepositoryAssociationResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301DeleteFileCacheHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSSimbaAPIService_v20180301.DeleteFileCache'",
    })['~standard'],
  },
  json: { '~standard': DeleteFileCacheRequestSchema['~standard'] },
  response: { '~standard': DeleteFileCacheResponseSchema['~standard'] },
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301DeleteFileSystemHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSSimbaAPIService_v20180301.DeleteFileSystem'",
    })['~standard'],
  },
  json: { '~standard': DeleteFileSystemRequestSchema['~standard'] },
  response: { '~standard': DeleteFileSystemResponseSchema['~standard'] },
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301DeleteSnapshotHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSSimbaAPIService_v20180301.DeleteSnapshot'",
    })['~standard'],
  },
  json: { '~standard': DeleteSnapshotRequestSchema['~standard'] },
  response: { '~standard': DeleteSnapshotResponseSchema['~standard'] },
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301DeleteStorageVirtualMachineHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSSimbaAPIService_v20180301.DeleteStorageVirtualMachine'",
      })['~standard'],
    },
    json: { '~standard': DeleteStorageVirtualMachineRequestSchema['~standard'] },
    response: { '~standard': DeleteStorageVirtualMachineResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301DeleteVolumeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSSimbaAPIService_v20180301.DeleteVolume'",
    })['~standard'],
  },
  json: { '~standard': DeleteVolumeRequestSchema['~standard'] },
  response: { '~standard': DeleteVolumeResponseSchema['~standard'] },
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301DescribeBackupsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSSimbaAPIService_v20180301.DescribeBackups'",
    })['~standard'],
  },
  json: { '~standard': DescribeBackupsRequestSchema['~standard'] },
  response: { '~standard': DescribeBackupsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301DescribeDataRepositoryAssociationsHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSSimbaAPIService_v20180301.DescribeDataRepositoryAssociations'",
      })['~standard'],
    },
    json: { '~standard': DescribeDataRepositoryAssociationsRequestSchema['~standard'] },
    response: { '~standard': DescribeDataRepositoryAssociationsResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301DescribeDataRepositoryTasksHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSSimbaAPIService_v20180301.DescribeDataRepositoryTasks'",
      })['~standard'],
    },
    json: { '~standard': DescribeDataRepositoryTasksRequestSchema['~standard'] },
    response: { '~standard': DescribeDataRepositoryTasksResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301DescribeFileCachesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSSimbaAPIService_v20180301.DescribeFileCaches'",
    })['~standard'],
  },
  json: { '~standard': DescribeFileCachesRequestSchema['~standard'] },
  response: { '~standard': DescribeFileCachesResponseSchema['~standard'] },
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301DescribeFileSystemAliasesHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSSimbaAPIService_v20180301.DescribeFileSystemAliases'",
      })['~standard'],
    },
    json: { '~standard': DescribeFileSystemAliasesRequestSchema['~standard'] },
    response: { '~standard': DescribeFileSystemAliasesResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301DescribeFileSystemsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSSimbaAPIService_v20180301.DescribeFileSystems'",
    })['~standard'],
  },
  json: { '~standard': DescribeFileSystemsRequestSchema['~standard'] },
  response: { '~standard': DescribeFileSystemsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301DescribeSnapshotsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSSimbaAPIService_v20180301.DescribeSnapshots'",
    })['~standard'],
  },
  json: { '~standard': DescribeSnapshotsRequestSchema['~standard'] },
  response: { '~standard': DescribeSnapshotsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301DescribeStorageVirtualMachinesHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSSimbaAPIService_v20180301.DescribeStorageVirtualMachines'",
      })['~standard'],
    },
    json: { '~standard': DescribeStorageVirtualMachinesRequestSchema['~standard'] },
    response: { '~standard': DescribeStorageVirtualMachinesResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301DescribeVolumesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSSimbaAPIService_v20180301.DescribeVolumes'",
    })['~standard'],
  },
  json: { '~standard': DescribeVolumesRequestSchema['~standard'] },
  response: { '~standard': DescribeVolumesResponseSchema['~standard'] },
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301DisassociateFileSystemAliasesHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSSimbaAPIService_v20180301.DisassociateFileSystemAliases'",
      })['~standard'],
    },
    json: { '~standard': DisassociateFileSystemAliasesRequestSchema['~standard'] },
    response: { '~standard': DisassociateFileSystemAliasesResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301ListTagsForResourceHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSSimbaAPIService_v20180301.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301ReleaseFileSystemNfsV3LocksHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSSimbaAPIService_v20180301.ReleaseFileSystemNfsV3Locks'",
      })['~standard'],
    },
    json: { '~standard': ReleaseFileSystemNfsV3LocksRequestSchema['~standard'] },
    response: { '~standard': ReleaseFileSystemNfsV3LocksResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301RestoreVolumeFromSnapshotHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSSimbaAPIService_v20180301.RestoreVolumeFromSnapshot'",
      })['~standard'],
    },
    json: { '~standard': RestoreVolumeFromSnapshotRequestSchema['~standard'] },
    response: { '~standard': RestoreVolumeFromSnapshotResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301TagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSSimbaAPIService_v20180301.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301UntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSSimbaAPIService_v20180301.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301UpdateDataRepositoryAssociationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSSimbaAPIService_v20180301.UpdateDataRepositoryAssociation'",
      })['~standard'],
    },
    json: { '~standard': UpdateDataRepositoryAssociationRequestSchema['~standard'] },
    response: { '~standard': UpdateDataRepositoryAssociationResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301UpdateFileCacheHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSSimbaAPIService_v20180301.UpdateFileCache'",
    })['~standard'],
  },
  json: { '~standard': UpdateFileCacheRequestSchema['~standard'] },
  response: { '~standard': UpdateFileCacheResponseSchema['~standard'] },
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301UpdateFileSystemHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSSimbaAPIService_v20180301.UpdateFileSystem'",
    })['~standard'],
  },
  json: { '~standard': UpdateFileSystemRequestSchema['~standard'] },
  response: { '~standard': UpdateFileSystemResponseSchema['~standard'] },
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301UpdateSnapshotHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSSimbaAPIService_v20180301.UpdateSnapshot'",
    })['~standard'],
  },
  json: { '~standard': UpdateSnapshotRequestSchema['~standard'] },
  response: { '~standard': UpdateSnapshotResponseSchema['~standard'] },
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301UpdateStorageVirtualMachineHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSSimbaAPIService_v20180301.UpdateStorageVirtualMachine'",
      })['~standard'],
    },
    json: { '~standard': UpdateStorageVirtualMachineRequestSchema['~standard'] },
    response: { '~standard': UpdateStorageVirtualMachineResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301UpdateVolumeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSSimbaAPIService_v20180301.UpdateVolume'",
    })['~standard'],
  },
  json: { '~standard': UpdateVolumeRequestSchema['~standard'] },
  response: { '~standard': UpdateVolumeResponseSchema['~standard'] },
})
