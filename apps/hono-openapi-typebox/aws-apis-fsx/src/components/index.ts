import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const AlternateDNSNameSchema = Type.String({
  ref: 'AlternateDNSName',
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{4,253}$',
  minLength: 4,
  maxLength: 253,
})

export type AlternateDNSName = Static<typeof AlternateDNSNameSchema>

export const AliasLifecycleSchema = Type.Union(
  [
    Type.Literal('AVAILABLE'),
    Type.Literal('CREATING'),
    Type.Literal('DELETING'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('DELETE_FAILED'),
  ],
  { ref: 'AliasLifecycle' },
)

export type AliasLifecycle = Static<typeof AliasLifecycleSchema>

export const AliasSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        AlternateDNSNameSchema,
        Type.Any({
          description:
            '<p>The name of the DNS alias. The alias name has to meet the following requirements:</p> <ul> <li> <p>Formatted as a fully-qualified domain name (FQDN), <code>hostname.domain</code>, for example, <code>accounting.example.com</code>.</p> </li> <li> <p>Can contain alphanumeric characters, the underscore (_), and the hyphen (-).</p> </li> <li> <p>Cannot start or end with a hyphen.</p> </li> <li> <p>Can start with a numeric.</p> </li> </ul> <p>For DNS names, Amazon FSx stores alphabetic characters as lowercase letters (a-z), regardless of how you specify them: as uppercase letters, lowercase letters, or the corresponding letters in escape codes.</p>',
        }),
      ]),
    ),
    Lifecycle: Type.Optional(
      Type.Intersect([
        AliasLifecycleSchema,
        Type.Any({
          description:
            '<p>Describes the state of the DNS alias.</p> <ul> <li> <p>AVAILABLE - The DNS alias is associated with an Amazon FSx file system.</p> </li> <li> <p>CREATING - Amazon FSx is creating the DNS alias and associating it with the file system.</p> </li> <li> <p>CREATE_FAILED - Amazon FSx was unable to associate the DNS alias with the file system.</p> </li> <li> <p>DELETING - Amazon FSx is disassociating the DNS alias from the file system and deleting it.</p> </li> <li> <p>DELETE_FAILED - Amazon FSx was unable to disassociate the DNS alias from the file system.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'Alias',
    description:
      'A DNS alias that is associated with the file system. You can use a DNS alias to access a file system using user-defined DNS names, in addition to the default DNS name that Amazon FSx assigns to the file system. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-dns-aliases.html">DNS aliases</a> in the <i>FSx for Windows File Server User Guide</i>.',
  },
)

export type Alias = Static<typeof AliasSchema>

export const AliasesSchema = Type.Array(AliasSchema, {
  ref: 'Aliases',
  maxItems: 50,
  description:
    'An array of one or more DNS aliases that are currently associated with the Amazon FSx file system. Aliases allow you to use existing DNS names to access the data in your Amazon FSx file system. You can associate up to 50 aliases with a file system at any time. You can associate additional DNS aliases after you create the file system using the AssociateFileSystemAliases operation. You can remove DNS aliases from the file system after it is created using the DisassociateFileSystemAliases operation. You only need to specify the alias name in the request payload. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-dns-aliases.html">DNS aliases</a>.',
})

export type Aliases = Static<typeof AliasesSchema>

export const AssociateFileSystemAliasesResponseSchema = Type.Object(
  {
    Aliases: Type.Optional(
      Type.Intersect([
        AliasesSchema,
        Type.Any({
          description:
            'An array of the DNS aliases that Amazon FSx is associating with the file system.',
        }),
      ]),
    ),
  },
  {
    ref: 'AssociateFileSystemAliasesResponse',
    description:
      'The system generated response showing the DNS aliases that Amazon FSx is attempting to associate with the file system. Use the API operation to monitor the status of the aliases Amazon FSx is associating with the file system. It can take up to 2.5 minutes for the alias status to change from <code>CREATING</code> to <code>AVAILABLE</code>. ',
  },
)

export type AssociateFileSystemAliasesResponse = Static<
  typeof AssociateFileSystemAliasesResponseSchema
>

export const ClientRequestTokenSchema = Type.String({
  ref: 'ClientRequestToken',
  pattern: '[A-za-z0-9_.-]{0,63}$',
  minLength: 1,
  maxLength: 63,
  description:
    '(Optional) An idempotency token for resource creation, in a string of up to 63 ASCII characters. This token is automatically filled on your behalf when you use the Command Line Interface (CLI) or an Amazon Web Services SDK.',
})

export type ClientRequestToken = Static<typeof ClientRequestTokenSchema>

export const FileSystemIdSchema = Type.String({
  ref: 'FileSystemId',
  pattern: '^(fs-[0-9a-f]{8,})$',
  minLength: 11,
  maxLength: 21,
  description: 'The globally unique ID of the file system, assigned by Amazon FSx.',
})

export type FileSystemId = Static<typeof FileSystemIdSchema>

export const AlternateDNSNamesSchema = Type.Array(AlternateDNSNameSchema, {
  ref: 'AlternateDNSNames',
  maxItems: 50,
})

export type AlternateDNSNames = Static<typeof AlternateDNSNamesSchema>

export const AssociateFileSystemAliasesRequestSchema = Type.Object(
  {
    ClientRequestToken: Type.Optional(ClientRequestTokenSchema),
    FileSystemId: Type.Intersect([
      FileSystemIdSchema,
      Type.Any({
        description:
          'Specifies the file system with which you want to associate one or more DNS aliases.',
      }),
    ]),
    Aliases: Type.Intersect([
      AlternateDNSNamesSchema,
      Type.Any({
        description:
          '<p>An array of one or more DNS alias names to associate with the file system. The alias name has to comply with the following formatting requirements:</p> <ul> <li> <p>Formatted as a fully-qualified domain name (FQDN), <i> <code>hostname.domain</code> </i>, for example, <code>accounting.corp.example.com</code>.</p> </li> <li> <p>Can contain alphanumeric characters and the hyphen (-).</p> </li> <li> <p>Cannot start or end with a hyphen.</p> </li> <li> <p>Can start with a numeric.</p> </li> </ul> <p>For DNS alias names, Amazon FSx stores alphabetic characters as lowercase letters (a-z), regardless of how you specify them: as uppercase letters, lowercase letters, or the corresponding letters in escape codes.</p>',
      }),
    ]),
  },
  {
    ref: 'AssociateFileSystemAliasesRequest',
    description:
      'The request object specifying one or more DNS alias names to associate with an Amazon FSx for Windows File Server file system.',
  },
)

export type AssociateFileSystemAliasesRequest = Static<
  typeof AssociateFileSystemAliasesRequestSchema
>

export const BadRequestSchema = Type.Any({ ref: 'BadRequest' })

export type BadRequest = Static<typeof BadRequestSchema>

export const FileSystemNotFoundSchema = Type.Any({ ref: 'FileSystemNotFound' })

export type FileSystemNotFound = Static<typeof FileSystemNotFoundSchema>

export const InternalServerErrorSchema = Type.Any({ ref: 'InternalServerError' })

export type InternalServerError = Static<typeof InternalServerErrorSchema>

export const DataRepositoryTaskLifecycleSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('EXECUTING'),
    Type.Literal('FAILED'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('CANCELED'),
    Type.Literal('CANCELING'),
  ],
  { ref: 'DataRepositoryTaskLifecycle' },
)

export type DataRepositoryTaskLifecycle = Static<typeof DataRepositoryTaskLifecycleSchema>

export const TaskIdSchema = Type.String({
  ref: 'TaskId',
  pattern: '^(task-[0-9a-f]{17,})$',
  minLength: 12,
  maxLength: 128,
})

export type TaskId = Static<typeof TaskIdSchema>

export const CancelDataRepositoryTaskResponseSchema = Type.Object(
  {
    Lifecycle: Type.Optional(
      Type.Intersect([
        DataRepositoryTaskLifecycleSchema,
        Type.Any({
          description:
            '<p>The lifecycle status of the data repository task, as follows:</p> <ul> <li> <p> <code>PENDING</code> - Amazon FSx has not started the task.</p> </li> <li> <p> <code>EXECUTING</code> - Amazon FSx is processing the task.</p> </li> <li> <p> <code>FAILED</code> - Amazon FSx was not able to complete the task. For example, there may be files the task failed to process. The <a>DataRepositoryTaskFailureDetails</a> property provides more information about task failures.</p> </li> <li> <p> <code>SUCCEEDED</code> - FSx completed the task successfully.</p> </li> <li> <p> <code>CANCELED</code> - Amazon FSx canceled the task and it did not complete.</p> </li> <li> <p> <code>CANCELING</code> - FSx is in process of canceling the task.</p> </li> </ul>',
        }),
      ]),
    ),
    TaskId: Type.Optional(
      Type.Intersect([
        TaskIdSchema,
        Type.Any({ description: 'The ID of the task being canceled.' }),
      ]),
    ),
  },
  { ref: 'CancelDataRepositoryTaskResponse' },
)

export type CancelDataRepositoryTaskResponse = Static<typeof CancelDataRepositoryTaskResponseSchema>

export const CancelDataRepositoryTaskRequestSchema = Type.Object(
  {
    TaskId: Type.Intersect([
      TaskIdSchema,
      Type.Any({ description: 'Specifies the data repository task to cancel.' }),
    ]),
  },
  { ref: 'CancelDataRepositoryTaskRequest', description: 'Cancels a data repository task.' },
)

export type CancelDataRepositoryTaskRequest = Static<typeof CancelDataRepositoryTaskRequestSchema>

export const UnsupportedOperationSchema = Type.Any({ ref: 'UnsupportedOperation' })

export type UnsupportedOperation = Static<typeof UnsupportedOperationSchema>

export const DataRepositoryTaskNotFoundSchema = Type.Any({ ref: 'DataRepositoryTaskNotFound' })

export type DataRepositoryTaskNotFound = Static<typeof DataRepositoryTaskNotFoundSchema>

export const DataRepositoryTaskEndedSchema = Type.Any({ ref: 'DataRepositoryTaskEnded' })

export type DataRepositoryTaskEnded = Static<typeof DataRepositoryTaskEndedSchema>

export const BackupIdSchema = Type.String({
  ref: 'BackupId',
  pattern: '^(backup-[0-9a-f]{8,})$',
  minLength: 12,
  maxLength: 128,
  description: 'The ID of the source backup. Specifies the backup that you are copying.',
})

export type BackupId = Static<typeof BackupIdSchema>

export const BackupLifecycleSchema = Type.Union(
  [
    Type.Literal('AVAILABLE'),
    Type.Literal('CREATING'),
    Type.Literal('TRANSFERRING'),
    Type.Literal('DELETED'),
    Type.Literal('FAILED'),
    Type.Literal('PENDING'),
    Type.Literal('COPYING'),
  ],
  {
    ref: 'BackupLifecycle',
    description:
      "<p>The lifecycle status of the backup.</p> <ul> <li> <p> <code>AVAILABLE</code> - The backup is fully available.</p> </li> <li> <p> <code>PENDING</code> - For user-initiated backups on Lustre file systems only; Amazon FSx hasn't started creating the backup.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the new user-initiated backup.</p> </li> <li> <p> <code>TRANSFERRING</code> - For user-initiated backups on Lustre file systems only; Amazon FSx is backing up the file system.</p> </li> <li> <p> <code>COPYING</code> - Amazon FSx is copying the backup.</p> </li> <li> <p> <code>DELETED</code> - Amazon FSx deleted the backup and it's no longer available.</p> </li> <li> <p> <code>FAILED</code> - Amazon FSx couldn't finish the backup.</p> </li> </ul>",
  },
)

export type BackupLifecycle = Static<typeof BackupLifecycleSchema>

export const ErrorMessageSchema = Type.String({
  ref: 'ErrorMessage',
  minLength: 1,
  maxLength: 256,
  description: 'A detailed error message.',
})

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const BackupFailureDetailsSchema = Type.Object(
  {
    Message: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({ description: 'A message describing the backup-creation failure.' }),
      ]),
    ),
  },
  {
    ref: 'BackupFailureDetails',
    description: 'If backup creation fails, this structure contains the details of that failure.',
  },
)

export type BackupFailureDetails = Static<typeof BackupFailureDetailsSchema>

export const BackupTypeSchema = Type.Union(
  [Type.Literal('AUTOMATIC'), Type.Literal('USER_INITIATED'), Type.Literal('AWS_BACKUP')],
  { ref: 'BackupType', description: 'The type of the backup.' },
)

export type BackupType = Static<typeof BackupTypeSchema>

export const ProgressPercentSchema = Type.Integer({
  ref: 'ProgressPercent',
  minimum: 0,
  maximum: 100,
  description: 'The current percent of progress of an asynchronous task.',
})

export type ProgressPercent = Static<typeof ProgressPercentSchema>

export const CreationTimeSchema = Type.String({
  ref: 'CreationTime',
  format: 'date-time',
  description:
    'The time that the resource was created, in seconds (since 1970-01-01T00:00:00Z), also known as Unix time.',
})

export type CreationTime = Static<typeof CreationTimeSchema>

export const KmsKeyIdSchema = Type.String({
  ref: 'KmsKeyId',
  pattern: '^.{1,2048}$',
  minLength: 1,
  maxLength: 2048,
  description:
    '<p>Specifies the ID of the Key Management Service (KMS) key to use for encrypting data on Amazon FSx file systems, as follows:</p> <ul> <li> <p>Amazon FSx for Lustre <code>PERSISTENT_1</code> and <code>PERSISTENT_2</code> deployment types only.</p> <p> <code>SCRATCH_1</code> and <code>SCRATCH_2</code> types are encrypted using the Amazon FSx service KMS key for your account.</p> </li> <li> <p>Amazon FSx for NetApp ONTAP</p> </li> <li> <p>Amazon FSx for OpenZFS</p> </li> <li> <p>Amazon FSx for Windows File Server</p> </li> </ul> <p>If a <code>KmsKeyId</code> isn\'t specified, the Amazon FSx-managed KMS key for your account is used. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_Encrypt.html">Encrypt</a> in the <i>Key Management Service API Reference</i>.</p>',
})

export type KmsKeyId = Static<typeof KmsKeyIdSchema>

export const ResourceARNSchema = Type.String({
  ref: 'ResourceARN',
  pattern:
    '^arn:(?=[^:]+:fsx:[^:]+:\\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\\d{1,3}(\\.\\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\\.)(?![^:]*\\.-)[a-z0-9].*(?<!-)):){4}(?!/).{0,1024}$',
  minLength: 8,
  maxLength: 512,
  description:
    'The Amazon Resource Name (ARN) for a given resource. ARNs uniquely identify Amazon Web Services resources. We require an ARN when you need to specify a resource unambiguously across all of Amazon Web Services. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
})

export type ResourceARN = Static<typeof ResourceARNSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
  description:
    'A string of 1 to 128 characters that specifies the key for a tag. Tag keys must be unique for the resource to which they are attached.',
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
  description:
    "A string of 0 to 256 characters that specifies the value for a tag. Tag values can be null and don't have to be unique in a tag set.",
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description:
          'A value that specifies the <code>TagKey</code>, the name of the tag. Tag keys must be unique for the resource to which they are attached.',
      }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description:
          "A value that specifies the <code>TagValue</code>, the value assigned to the corresponding tag key. Tag values can be null and don't have to be unique in a tag set. For example, you can have a key-value pair in a tag set of <code>finances : April</code> and also of <code>payroll : April</code>.",
      }),
    ]),
  },
  { ref: 'Tag', description: 'Specifies a key-value pair for a resource tag.' },
)

export type Tag = Static<typeof TagSchema>

export const TagsSchema = Type.Array(TagSchema, {
  ref: 'Tags',
  minItems: 1,
  maxItems: 50,
  description: 'A list of <code>Tag</code> values, with a maximum of 50 elements.',
})

export type Tags = Static<typeof TagsSchema>

export const AWSAccountIdSchema = Type.String({
  ref: 'AWSAccountId',
  pattern: '^\\d{12}$',
  minLength: 12,
  maxLength: 12,
  description:
    'An Amazon Web Services account ID. This ID is a 12-digit number that you use to construct Amazon Resource Names (ARNs) for resources.',
})

export type AWSAccountId = Static<typeof AWSAccountIdSchema>

export const FileSystemTypeSchema = Type.Union(
  [Type.Literal('WINDOWS'), Type.Literal('LUSTRE'), Type.Literal('ONTAP'), Type.Literal('OPENZFS')],
  { ref: 'FileSystemType', description: 'The type of file system.' },
)

export type FileSystemType = Static<typeof FileSystemTypeSchema>

export const FileSystemLifecycleSchema = Type.Union(
  [
    Type.Literal('AVAILABLE'),
    Type.Literal('CREATING'),
    Type.Literal('FAILED'),
    Type.Literal('DELETING'),
    Type.Literal('MISCONFIGURED'),
    Type.Literal('UPDATING'),
    Type.Literal('MISCONFIGURED_UNAVAILABLE'),
  ],
  { ref: 'FileSystemLifecycle', description: 'The lifecycle status of the file system.' },
)

export type FileSystemLifecycle = Static<typeof FileSystemLifecycleSchema>

export const FileSystemFailureDetailsSchema = Type.Object(
  {
    Message: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({ description: 'A message describing any failures that occurred.' }),
      ]),
    ),
  },
  {
    ref: 'FileSystemFailureDetails',
    description: 'A structure providing details of any failures that occurred.',
  },
)

export type FileSystemFailureDetails = Static<typeof FileSystemFailureDetailsSchema>

export const StorageCapacitySchema = Type.Integer({
  ref: 'StorageCapacity',
  minimum: 0,
  maximum: 2147483647,
  description: 'The storage capacity for your Amazon FSx file system, in gibibytes.',
})

export type StorageCapacity = Static<typeof StorageCapacitySchema>

export const StorageTypeSchema = Type.Union([Type.Literal('SSD'), Type.Literal('HDD')], {
  ref: 'StorageType',
  description: 'The storage type for your Amazon FSx file system.',
})

export type StorageType = Static<typeof StorageTypeSchema>

export const VpcIdSchema = Type.String({
  ref: 'VpcId',
  pattern: '^(vpc-[0-9a-f]{8,})$',
  minLength: 12,
  maxLength: 21,
  description:
    'The ID of your virtual private cloud (VPC). For more information, see <a href="https://docs.aws.amazon.com/AmazonVPC/latest/UserGuide/VPC_Subnets.html">VPC and subnets</a> in the <i>Amazon VPC User Guide</i>.',
})

export type VpcId = Static<typeof VpcIdSchema>

export const SubnetIdSchema = Type.String({
  ref: 'SubnetId',
  pattern: '^(subnet-[0-9a-f]{8,})$',
  minLength: 15,
  maxLength: 24,
  description:
    'The ID for a subnet. A <i>subnet</i> is a range of IP addresses in your virtual private cloud (VPC). For more information, see <a href="https://docs.aws.amazon.com/AmazonVPC/latest/UserGuide/VPC_Subnets.html">VPC and subnets</a> in the <i>Amazon VPC User Guide.</i> ',
})

export type SubnetId = Static<typeof SubnetIdSchema>

export const SubnetIdsSchema = Type.Array(SubnetIdSchema, {
  ref: 'SubnetIds',
  maxItems: 50,
  description:
    'A list of subnet IDs that the cache will be accessible from. You can specify only one subnet ID in a call to the <code>CreateFileCache</code> operation.',
})

export type SubnetIds = Static<typeof SubnetIdsSchema>

export const NetworkInterfaceIdSchema = Type.String({
  ref: 'NetworkInterfaceId',
  pattern: '^(eni-[0-9a-f]{8,})$',
  minLength: 12,
  maxLength: 21,
  description:
    'An elastic network interface ID. An elastic network interface is a logical networking component in a virtual private cloud (VPC) that represents a virtual network card. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html">Elastic Network Interfaces</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
})

export type NetworkInterfaceId = Static<typeof NetworkInterfaceIdSchema>

export const NetworkInterfaceIdsSchema = Type.Array(NetworkInterfaceIdSchema, {
  ref: 'NetworkInterfaceIds',
  maxItems: 50,
  description: 'A list of network interface IDs.',
})

export type NetworkInterfaceIds = Static<typeof NetworkInterfaceIdsSchema>

export const DNSNameSchema = Type.String({
  ref: 'DNSName',
  pattern: '^((fs|fc)i?-[0-9a-f]{8,}\\..{4,253})$',
  minLength: 16,
  maxLength: 275,
  description:
    'The Domain Name Service (DNS) name for the file system. You can mount your file system using its DNS name.',
})

export type DNSName = Static<typeof DNSNameSchema>

export const DirectoryIdSchema = Type.String({
  ref: 'DirectoryId',
  pattern: '^d-[0-9a-f]{10}$',
  minLength: 12,
  maxLength: 12,
})

export type DirectoryId = Static<typeof DirectoryIdSchema>

export const ActiveDirectoryFullyQualifiedNameSchema = Type.String({
  ref: 'ActiveDirectoryFullyQualifiedName',
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,255}$',
  minLength: 1,
  maxLength: 255,
})

export type ActiveDirectoryFullyQualifiedName = Static<
  typeof ActiveDirectoryFullyQualifiedNameSchema
>

export const OrganizationalUnitDistinguishedNameSchema = Type.String({
  ref: 'OrganizationalUnitDistinguishedName',
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,2000}$',
  minLength: 1,
  maxLength: 2000,
})

export type OrganizationalUnitDistinguishedName = Static<
  typeof OrganizationalUnitDistinguishedNameSchema
>

export const FileSystemAdministratorsGroupNameSchema = Type.String({
  ref: 'FileSystemAdministratorsGroupName',
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,256}$',
  minLength: 1,
  maxLength: 256,
})

export type FileSystemAdministratorsGroupName = Static<
  typeof FileSystemAdministratorsGroupNameSchema
>

export const DirectoryUserNameSchema = Type.String({
  ref: 'DirectoryUserName',
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,256}$',
  minLength: 1,
  maxLength: 256,
})

export type DirectoryUserName = Static<typeof DirectoryUserNameSchema>

export const IpAddressSchema = Type.String({
  ref: 'IpAddress',
  pattern:
    '^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$',
  minLength: 7,
  maxLength: 15,
})

export type IpAddress = Static<typeof IpAddressSchema>

export const DnsIpsSchema = Type.Array(IpAddressSchema, { ref: 'DnsIps', minItems: 1, maxItems: 3 })

export type DnsIps = Static<typeof DnsIpsSchema>

export const SelfManagedActiveDirectoryAttributesSchema = Type.Object(
  {
    DomainName: Type.Optional(
      Type.Intersect([
        ActiveDirectoryFullyQualifiedNameSchema,
        Type.Any({
          description: 'The fully qualified domain name of the self-managed AD directory.',
        }),
      ]),
    ),
    OrganizationalUnitDistinguishedName: Type.Optional(
      Type.Intersect([
        OrganizationalUnitDistinguishedNameSchema,
        Type.Any({
          description:
            'The fully qualified distinguished name of the organizational unit within the self-managed AD directory to which the Windows File Server or ONTAP storage virtual machine (SVM) instance is joined.',
        }),
      ]),
    ),
    FileSystemAdministratorsGroup: Type.Optional(
      Type.Intersect([
        FileSystemAdministratorsGroupNameSchema,
        Type.Any({
          description:
            'The name of the domain group whose members have administrative privileges for the FSx file system.',
        }),
      ]),
    ),
    UserName: Type.Optional(
      Type.Intersect([
        DirectoryUserNameSchema,
        Type.Any({
          description:
            'The user name for the service account on your self-managed AD domain that FSx uses to join to your AD domain.',
        }),
      ]),
    ),
    DnsIps: Type.Optional(
      Type.Intersect([
        DnsIpsSchema,
        Type.Any({
          description:
            'A list of up to three IP addresses of DNS servers or domain controllers in the self-managed AD directory.',
        }),
      ]),
    ),
  },
  {
    ref: 'SelfManagedActiveDirectoryAttributes',
    description:
      'The configuration of the self-managed Microsoft Active Directory (AD) directory to which the Windows File Server or ONTAP storage virtual machine (SVM) instance is joined.',
  },
)

export type SelfManagedActiveDirectoryAttributes = Static<
  typeof SelfManagedActiveDirectoryAttributesSchema
>

export const WindowsDeploymentTypeSchema = Type.Union(
  [Type.Literal('MULTI_AZ_1'), Type.Literal('SINGLE_AZ_1'), Type.Literal('SINGLE_AZ_2')],
  { ref: 'WindowsDeploymentType' },
)

export type WindowsDeploymentType = Static<typeof WindowsDeploymentTypeSchema>

export const MegabytesPerSecondSchema = Type.Integer({
  ref: 'MegabytesPerSecond',
  minimum: 8,
  maximum: 100000,
  description:
    'The sustained throughput of an Amazon FSx file system in Megabytes per second (MBps).',
})

export type MegabytesPerSecond = Static<typeof MegabytesPerSecondSchema>

export const FileSystemMaintenanceOperationSchema = Type.Union(
  [Type.Literal('PATCHING'), Type.Literal('BACKING_UP')],
  {
    ref: 'FileSystemMaintenanceOperation',
    description: 'An enumeration specifying the currently ongoing maintenance operation.',
  },
)

export type FileSystemMaintenanceOperation = Static<typeof FileSystemMaintenanceOperationSchema>

export const FileSystemMaintenanceOperationsSchema = Type.Array(
  FileSystemMaintenanceOperationSchema,
  {
    ref: 'FileSystemMaintenanceOperations',
    maxItems: 20,
    description: 'A list of maintenance operations.',
  },
)

export type FileSystemMaintenanceOperations = Static<typeof FileSystemMaintenanceOperationsSchema>

export const WeeklyTimeSchema = Type.String({
  ref: 'WeeklyTime',
  pattern: '^[1-7]:([01]\\d|2[0-3]):?([0-5]\\d)$',
  minLength: 7,
  maxLength: 7,
  description:
    '<p>A recurring weekly time, in the format <code>D:HH:MM</code>. </p> <p> <code>D</code> is the day of the week, for which 1 represents Monday and 7 represents Sunday. For further details, see <a href="https://en.wikipedia.org/wiki/ISO_week_date">the ISO-8601 spec as described on Wikipedia</a>.</p> <p> <code>HH</code> is the zero-padded hour of the day (0-23), and <code>MM</code> is the zero-padded minute of the hour. </p> <p>For example, <code>1:05:00</code> specifies maintenance at 5 AM Monday.</p>',
})

export type WeeklyTime = Static<typeof WeeklyTimeSchema>

export const DailyTimeSchema = Type.String({
  ref: 'DailyTime',
  pattern: '^([01]\\d|2[0-3]):?([0-5]\\d)$',
  minLength: 5,
  maxLength: 5,
  description:
    'A recurring daily time, in the format <code>HH:MM</code>. <code>HH</code> is the zero-padded hour of the day (0-23), and <code>MM</code> is the zero-padded minute of the hour. For example, <code>05:00</code> specifies 5 AM daily. ',
})

export type DailyTime = Static<typeof DailyTimeSchema>

export const AutomaticBackupRetentionDaysSchema = Type.Integer({
  ref: 'AutomaticBackupRetentionDays',
  minimum: 0,
  maximum: 90,
  description:
    'The number of days to retain automatic backups. Setting this property to <code>0</code> disables automatic backups. You can retain automatic backups for a maximum of 90 days. The default is <code>0</code>.',
})

export type AutomaticBackupRetentionDays = Static<typeof AutomaticBackupRetentionDaysSchema>

export const FlagSchema = Type.Boolean({ ref: 'Flag' })

export type Flag = Static<typeof FlagSchema>

export const WindowsAccessAuditLogLevelSchema = Type.Union(
  [
    Type.Literal('DISABLED'),
    Type.Literal('SUCCESS_ONLY'),
    Type.Literal('FAILURE_ONLY'),
    Type.Literal('SUCCESS_AND_FAILURE'),
  ],
  { ref: 'WindowsAccessAuditLogLevel' },
)

export type WindowsAccessAuditLogLevel = Static<typeof WindowsAccessAuditLogLevelSchema>

export const GeneralARNSchema = Type.String({
  ref: 'GeneralARN',
  pattern: '^arn:[^:]{1,63}:[^:]{0,63}:[^:]{0,63}:(?:|\\d{12}):[^/].{0,1023}$',
  minLength: 8,
  maxLength: 1024,
})

export type GeneralARN = Static<typeof GeneralARNSchema>

export const WindowsAuditLogConfigurationSchema = Type.Object(
  {
    FileAccessAuditLogLevel: Type.Intersect([
      WindowsAccessAuditLogLevelSchema,
      Type.Any({
        description:
          '<p>Sets which attempt type is logged by Amazon FSx for file and folder accesses.</p> <ul> <li> <p> <code>SUCCESS_ONLY</code> - only successful attempts to access files or folders are logged.</p> </li> <li> <p> <code>FAILURE_ONLY</code> - only failed attempts to access files or folders are logged.</p> </li> <li> <p> <code>SUCCESS_AND_FAILURE</code> - both successful attempts and failed attempts to access files or folders are logged.</p> </li> <li> <p> <code>DISABLED</code> - access auditing of files and folders is turned off.</p> </li> </ul>',
      }),
    ]),
    FileShareAccessAuditLogLevel: Type.Intersect([
      WindowsAccessAuditLogLevelSchema,
      Type.Any({
        description:
          '<p>Sets which attempt type is logged by Amazon FSx for file share accesses.</p> <ul> <li> <p> <code>SUCCESS_ONLY</code> - only successful attempts to access file shares are logged.</p> </li> <li> <p> <code>FAILURE_ONLY</code> - only failed attempts to access file shares are logged.</p> </li> <li> <p> <code>SUCCESS_AND_FAILURE</code> - both successful attempts and failed attempts to access file shares are logged.</p> </li> <li> <p> <code>DISABLED</code> - access auditing of file shares is turned off.</p> </li> </ul>',
      }),
    ]),
    AuditLogDestination: Type.Optional(
      Type.Intersect([
        GeneralARNSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) for the destination of the audit logs. The destination can be any Amazon CloudWatch Logs log group ARN or Amazon Kinesis Data Firehose delivery stream ARN.</p> <p>The name of the Amazon CloudWatch Logs log group must begin with the <code>/aws/fsx</code> prefix. The name of the Amazon Kinesis Data Firehouse delivery stream must begin with the <code>aws-fsx</code> prefix.</p> <p>The destination ARN (either CloudWatch Logs log group or Kinesis Data Firehose delivery stream) must be in the same Amazon Web Services partition, Amazon Web Services Region, and Amazon Web Services account as your Amazon FSx file system.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'WindowsAuditLogConfiguration',
    description:
      'The configuration that Amazon FSx for Windows File Server uses to audit and log user accesses of files, folders, and file shares on the Amazon FSx for Windows File Server file system. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/file-access-auditing.html"> File access auditing</a>.',
  },
)

export type WindowsAuditLogConfiguration = Static<typeof WindowsAuditLogConfigurationSchema>

export const WindowsFileSystemConfigurationSchema = Type.Object(
  {
    ActiveDirectoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({
          description:
            'The ID for an existing Amazon Web Services Managed Microsoft Active Directory instance that the file system is joined to.',
        }),
      ]),
    ),
    SelfManagedActiveDirectoryConfiguration: Type.Optional(
      SelfManagedActiveDirectoryAttributesSchema,
    ),
    DeploymentType: Type.Optional(
      Type.Intersect([
        WindowsDeploymentTypeSchema,
        Type.Any({
          description:
            '<p>Specifies the file system deployment type, valid values are the following:</p> <ul> <li> <p> <code>MULTI_AZ_1</code> - Specifies a high availability file system that is configured for Multi-AZ redundancy to tolerate temporary Availability Zone (AZ) unavailability, and supports SSD and HDD storage.</p> </li> <li> <p> <code>SINGLE_AZ_1</code> - (Default) Specifies a file system that is configured for single AZ redundancy, only supports SSD storage.</p> </li> <li> <p> <code>SINGLE_AZ_2</code> - Latest generation Single AZ file system. Specifies a file system that is configured for single AZ redundancy and supports SSD and HDD storage.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/high-availability-multiAZ.html">Single-AZ and Multi-AZ File Systems</a>.</p>',
        }),
      ]),
    ),
    RemoteAdministrationEndpoint: Type.Optional(
      Type.Intersect([
        DNSNameSchema,
        Type.Any({
          description:
            '<p>For <code>MULTI_AZ_1</code> deployment types, use this endpoint when performing administrative tasks on the file system using Amazon FSx Remote PowerShell.</p> <p>For <code>SINGLE_AZ_1</code> and <code>SINGLE_AZ_2</code> deployment types, this is the DNS name of the file system.</p> <p>This endpoint is temporarily unavailable when the file system is undergoing maintenance.</p>',
        }),
      ]),
    ),
    PreferredSubnetId: Type.Optional(
      Type.Intersect([
        SubnetIdSchema,
        Type.Any({
          description:
            '<p>For <code>MULTI_AZ_1</code> deployment types, it specifies the ID of the subnet where the preferred file server is located. Must be one of the two subnet IDs specified in <code>SubnetIds</code> property. Amazon FSx serves traffic from this subnet except in the event of a failover to the secondary file server.</p> <p>For <code>SINGLE_AZ_1</code> and <code>SINGLE_AZ_2</code> deployment types, this value is the same as that for <code>SubnetIDs</code>. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/high-availability-multiAZ.html#single-multi-az-resources">Availability and durability: Single-AZ and Multi-AZ file systems</a>.</p>',
        }),
      ]),
    ),
    PreferredFileServerIp: Type.Optional(
      Type.Intersect([
        IpAddressSchema,
        Type.Any({
          description:
            '<p>For <code>MULTI_AZ_1</code> deployment types, the IP address of the primary, or preferred, file server.</p> <p>Use this IP address when mounting the file system on Linux SMB clients or Windows SMB clients that are not joined to a Microsoft Active Directory. Applicable for all Windows file system deployment types. This IP address is temporarily unavailable when the file system is undergoing maintenance. For Linux and Windows SMB clients that are joined to an Active Directory, use the file system\'s DNSName instead. For more information on mapping and mounting file shares, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/accessing-file-shares.html">Accessing File Shares</a>.</p>',
        }),
      ]),
    ),
    ThroughputCapacity: Type.Optional(
      Type.Intersect([
        MegabytesPerSecondSchema,
        Type.Any({
          description:
            'The throughput of the Amazon FSx file system, measured in megabytes per second.',
        }),
      ]),
    ),
    MaintenanceOperationsInProgress: Type.Optional(
      Type.Intersect([
        FileSystemMaintenanceOperationsSchema,
        Type.Any({
          description: 'The list of maintenance operations in progress for this file system.',
        }),
      ]),
    ),
    WeeklyMaintenanceStartTime: Type.Optional(
      Type.Intersect([
        WeeklyTimeSchema,
        Type.Any({
          description:
            'The preferred start time to perform weekly maintenance, formatted d:HH:MM in the UTC time zone. d is the weekday number, from 1 through 7, beginning with Monday and ending with Sunday.',
        }),
      ]),
    ),
    DailyAutomaticBackupStartTime: Type.Optional(
      Type.Intersect([
        DailyTimeSchema,
        Type.Any({
          description: 'The preferred time to take daily automatic backups, in the UTC time zone.',
        }),
      ]),
    ),
    AutomaticBackupRetentionDays: Type.Optional(
      Type.Intersect([
        AutomaticBackupRetentionDaysSchema,
        Type.Any({
          description:
            'The number of days to retain automatic backups. Setting this to 0 disables automatic backups. You can retain automatic backups for a maximum of 90 days.',
        }),
      ]),
    ),
    CopyTagsToBackups: Type.Optional(
      Type.Intersect([
        FlagSchema,
        Type.Any({
          description:
            "A boolean flag indicating whether tags on the file system should be copied to backups. This value defaults to false. If it's set to true, all tags on the file system are copied to all automatic backups and any user-initiated backups where the user doesn't specify any tags. If this value is true, and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the file system, regardless of this value.",
        }),
      ]),
    ),
    Aliases: Type.Optional(AliasesSchema),
    AuditLogConfiguration: Type.Optional(
      Type.Intersect([
        WindowsAuditLogConfigurationSchema,
        Type.Any({
          description:
            'The configuration that Amazon FSx for Windows File Server uses to audit and log user accesses of files, folders, and file shares on the Amazon FSx for Windows File Server file system.',
        }),
      ]),
    ),
  },
  {
    ref: 'WindowsFileSystemConfiguration',
    description: 'The configuration for this Microsoft Windows file system.',
  },
)

export type WindowsFileSystemConfiguration = Static<typeof WindowsFileSystemConfigurationSchema>

export const DataRepositoryLifecycleSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('AVAILABLE'),
    Type.Literal('MISCONFIGURED'),
    Type.Literal('UPDATING'),
    Type.Literal('DELETING'),
    Type.Literal('FAILED'),
  ],
  { ref: 'DataRepositoryLifecycle' },
)

export type DataRepositoryLifecycle = Static<typeof DataRepositoryLifecycleSchema>

export const ArchivePathSchema = Type.String({
  ref: 'ArchivePath',
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{3,4357}$',
  minLength: 3,
  maxLength: 4357,
})

export type ArchivePath = Static<typeof ArchivePathSchema>

export const MegabytesSchema = Type.Integer({ ref: 'Megabytes', minimum: 1, maximum: 512000 })

export type Megabytes = Static<typeof MegabytesSchema>

export const AutoImportPolicyTypeSchema = Type.Union(
  [
    Type.Literal('NONE'),
    Type.Literal('NEW'),
    Type.Literal('NEW_CHANGED'),
    Type.Literal('NEW_CHANGED_DELETED'),
  ],
  { ref: 'AutoImportPolicyType' },
)

export type AutoImportPolicyType = Static<typeof AutoImportPolicyTypeSchema>

export const DataRepositoryFailureDetailsSchema = Type.Object(
  { Message: Type.Optional(ErrorMessageSchema) },
  {
    ref: 'DataRepositoryFailureDetails',
    description:
      'Provides detailed information about the data repository if its <code>Lifecycle</code> is set to <code>MISCONFIGURED</code> or <code>FAILED</code>.',
  },
)

export type DataRepositoryFailureDetails = Static<typeof DataRepositoryFailureDetailsSchema>

export const DataRepositoryConfigurationSchema = Type.Object(
  {
    Lifecycle: Type.Optional(
      Type.Intersect([
        DataRepositoryLifecycleSchema,
        Type.Any({
          description:
            '<p>Describes the state of the file system\'s S3 durable data repository, if it is configured with an S3 repository. The lifecycle can have the following values:</p> <ul> <li> <p> <code>CREATING</code> - The data repository configuration between the FSx file system and the linked S3 data repository is being created. The data repository is unavailable.</p> </li> <li> <p> <code>AVAILABLE</code> - The data repository is available for use.</p> </li> <li> <p> <code>MISCONFIGURED</code> - Amazon FSx cannot automatically import updates from the S3 bucket until the data repository configuration is corrected. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/troubleshooting.html#troubleshooting-misconfigured-data-repository">Troubleshooting a Misconfigured linked S3 bucket</a>. </p> </li> <li> <p> <code>UPDATING</code> - The data repository is undergoing a customer initiated update and availability may be impacted.</p> </li> <li> <p> <code>FAILED</code> - The data repository is in a terminal state that cannot be recovered.</p> </li> </ul>',
        }),
      ]),
    ),
    ImportPath: Type.Optional(
      Type.Intersect([
        ArchivePathSchema,
        Type.Any({
          description:
            "The import path to the Amazon S3 bucket (and optional prefix) that you're using as the data repository for your FSx for Lustre file system, for example <code>s3://import-bucket/optional-prefix</code>. If a prefix is specified after the Amazon S3 bucket name, only object keys with that prefix are loaded into the file system.",
        }),
      ]),
    ),
    ExportPath: Type.Optional(
      Type.Intersect([
        ArchivePathSchema,
        Type.Any({
          description:
            'The export path to the Amazon S3 bucket (and prefix) that you are using to store new and changed Lustre file system files in S3.',
        }),
      ]),
    ),
    ImportedFileChunkSize: Type.Optional(
      Type.Intersect([
        MegabytesSchema,
        Type.Any({
          description:
            '<p>For files imported from a data repository, this value determines the stripe count and maximum amount of data per file (in MiB) stored on a single physical disk. The maximum number of disks that a single file can be striped across is limited by the total number of disks that make up the file system.</p> <p>The default chunk size is 1,024 MiB (1 GiB) and can go as high as 512,000 MiB (500 GiB). Amazon S3 objects have a maximum size of 5 TB.</p>',
        }),
      ]),
    ),
    AutoImportPolicy: Type.Optional(
      Type.Intersect([
        AutoImportPolicyTypeSchema,
        Type.Any({
          description:
            "<p>Describes the file system's linked S3 data repository's <code>AutoImportPolicy</code>. The AutoImportPolicy configures how Amazon FSx keeps your file and directory listings up to date as you add or modify objects in your linked S3 bucket. <code>AutoImportPolicy</code> can have the following values:</p> <ul> <li> <p> <code>NONE</code> - (Default) AutoImport is off. Amazon FSx only updates file and directory listings from the linked S3 bucket when the file system is created. FSx does not update file and directory listings for any new or changed objects after choosing this option.</p> </li> <li> <p> <code>NEW</code> - AutoImport is on. Amazon FSx automatically imports directory listings of any new objects added to the linked S3 bucket that do not currently exist in the FSx file system. </p> </li> <li> <p> <code>NEW_CHANGED</code> - AutoImport is on. Amazon FSx automatically imports file and directory listings of any new objects added to the S3 bucket and any existing objects that are changed in the S3 bucket after you choose this option.</p> </li> <li> <p> <code>NEW_CHANGED_DELETED</code> - AutoImport is on. Amazon FSx automatically imports file and directory listings of any new objects added to the S3 bucket, any existing objects that are changed in the S3 bucket, and any objects that were deleted in the S3 bucket.</p> </li> </ul>",
        }),
      ]),
    ),
    FailureDetails: Type.Optional(DataRepositoryFailureDetailsSchema),
  },
  {
    ref: 'DataRepositoryConfiguration',
    description:
      '<p>The data repository configuration object for Lustre file systems returned in the response of the <code>CreateFileSystem</code> operation.</p> <p>This data type is not supported on file systems with a data repository association. For file systems with a data repository association, see .</p>',
  },
)

export type DataRepositoryConfiguration = Static<typeof DataRepositoryConfigurationSchema>

export const LustreDeploymentTypeSchema = Type.Union(
  [
    Type.Literal('SCRATCH_1'),
    Type.Literal('SCRATCH_2'),
    Type.Literal('PERSISTENT_1'),
    Type.Literal('PERSISTENT_2'),
  ],
  { ref: 'LustreDeploymentType' },
)

export type LustreDeploymentType = Static<typeof LustreDeploymentTypeSchema>

export const PerUnitStorageThroughputSchema = Type.Integer({
  ref: 'PerUnitStorageThroughput',
  minimum: 12,
  maximum: 1000,
})

export type PerUnitStorageThroughput = Static<typeof PerUnitStorageThroughputSchema>

export const LustreFileSystemMountNameSchema = Type.String({
  ref: 'LustreFileSystemMountName',
  pattern: '^([A-Za-z0-9_-]{1,8})$',
  minLength: 1,
  maxLength: 8,
})

export type LustreFileSystemMountName = Static<typeof LustreFileSystemMountNameSchema>

export const DriveCacheTypeSchema = Type.Union([Type.Literal('NONE'), Type.Literal('READ')], {
  ref: 'DriveCacheType',
})

export type DriveCacheType = Static<typeof DriveCacheTypeSchema>

export const DataCompressionTypeSchema = Type.Union([Type.Literal('NONE'), Type.Literal('LZ4')], {
  ref: 'DataCompressionType',
})

export type DataCompressionType = Static<typeof DataCompressionTypeSchema>

export const LustreAccessAuditLogLevelSchema = Type.Union(
  [
    Type.Literal('DISABLED'),
    Type.Literal('WARN_ONLY'),
    Type.Literal('ERROR_ONLY'),
    Type.Literal('WARN_ERROR'),
  ],
  { ref: 'LustreAccessAuditLogLevel' },
)

export type LustreAccessAuditLogLevel = Static<typeof LustreAccessAuditLogLevelSchema>

export const LustreLogConfigurationSchema = Type.Object(
  {
    Level: Type.Intersect([
      LustreAccessAuditLogLevelSchema,
      Type.Any({
        description:
          "<p>The data repository events that are logged by Amazon FSx.</p> <ul> <li> <p> <code>WARN_ONLY</code> - only warning events are logged.</p> </li> <li> <p> <code>ERROR_ONLY</code> - only error events are logged.</p> </li> <li> <p> <code>WARN_ERROR</code> - both warning events and error events are logged.</p> </li> <li> <p> <code>DISABLED</code> - logging of data repository events is turned off.</p> </li> </ul> <p>Note that Amazon File Cache uses a default setting of <code>WARN_ERROR</code>, which can't be changed.</p>",
      }),
    ]),
    Destination: Type.Optional(
      Type.Intersect([
        GeneralARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) that specifies the destination of the logs. The destination can be any Amazon CloudWatch Logs log group ARN. The destination ARN must be in the same Amazon Web Services partition, Amazon Web Services Region, and Amazon Web Services account as your Amazon FSx file system.',
        }),
      ]),
    ),
  },
  {
    ref: 'LustreLogConfiguration',
    description:
      'The configuration for Lustre logging used to write the enabled logging events for your Amazon FSx for Lustre file system or Amazon File Cache resource to Amazon CloudWatch Logs.',
  },
)

export type LustreLogConfiguration = Static<typeof LustreLogConfigurationSchema>

export const LustreRootSquashSchema = Type.String({
  ref: 'LustreRootSquash',
  pattern: '^([0-9]{1,10}):([0-9]{1,10})$',
  minLength: 3,
  maxLength: 21,
})

export type LustreRootSquash = Static<typeof LustreRootSquashSchema>

export const LustreNoSquashNidSchema = Type.String({
  ref: 'LustreNoSquashNid',
  pattern: '^([0-9\\[\\]\\-]*\\.){3}([0-9\\[\\]\\-]*)@tcp$',
  minLength: 11,
  maxLength: 43,
})

export type LustreNoSquashNid = Static<typeof LustreNoSquashNidSchema>

export const LustreNoSquashNidsSchema = Type.Array(LustreNoSquashNidSchema, {
  ref: 'LustreNoSquashNids',
  maxItems: 64,
})

export type LustreNoSquashNids = Static<typeof LustreNoSquashNidsSchema>

export const LustreRootSquashConfigurationSchema = Type.Object(
  {
    RootSquash: Type.Optional(
      Type.Intersect([
        LustreRootSquashSchema,
        Type.Any({
          description:
            '<p>You enable root squash by setting a user ID (UID) and group ID (GID) for the file system in the format <code>UID:GID</code> (for example, <code>365534:65534</code>). The UID and GID values can range from <code>0</code> to <code>4294967294</code>:</p> <ul> <li> <p>A non-zero value for UID and GID enables root squash. The UID and GID values can be different, but each must be a non-zero value.</p> </li> <li> <p>A value of <code>0</code> (zero) for UID and GID indicates root, and therefore disables root squash.</p> </li> </ul> <p>When root squash is enabled, the user ID and group ID of a root user accessing the file system are re-mapped to the UID and GID you provide.</p>',
        }),
      ]),
    ),
    NoSquashNids: Type.Optional(
      Type.Intersect([
        LustreNoSquashNidsSchema,
        Type.Any({
          description:
            '<p>When root squash is enabled, you can optionally specify an array of NIDs of clients for which root squash does not apply. A client NID is a Lustre Network Identifier used to uniquely identify a client. You can specify the NID as either a single address or a range of addresses:</p> <ul> <li> <p>A single address is described in standard Lustre NID format by specifying the client’s IP address followed by the Lustre network ID (for example, <code>10.0.1.6@tcp</code>).</p> </li> <li> <p>An address range is described using a dash to separate the range (for example, <code>10.0.[2-10].[1-255]@tcp</code>).</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'LustreRootSquashConfiguration',
    description:
      '<p>The configuration for Lustre root squash used to restrict root-level access from clients that try to access your FSx for Lustre file system as root. Use the <code>RootSquash</code> parameter to enable root squash. To learn more about Lustre root squash, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/root-squash.html">Lustre root squash</a>.</p> <p>You can also use the <code>NoSquashNids</code> parameter to provide an array of clients who are not affected by the root squash setting. These clients will access the file system as root, with unrestricted privileges.</p>',
  },
)

export type LustreRootSquashConfiguration = Static<typeof LustreRootSquashConfigurationSchema>

export const LustreFileSystemConfigurationSchema = Type.Object(
  {
    WeeklyMaintenanceStartTime: Type.Optional(
      Type.Intersect([
        WeeklyTimeSchema,
        Type.Any({
          description:
            'The preferred start time to perform weekly maintenance, formatted d:HH:MM in the UTC time zone. Here, <code>d</code> is the weekday number, from 1 through 7, beginning with Monday and ending with Sunday.',
        }),
      ]),
    ),
    DataRepositoryConfiguration: Type.Optional(DataRepositoryConfigurationSchema),
    DeploymentType: Type.Optional(
      Type.Intersect([
        LustreDeploymentTypeSchema,
        Type.Any({
          description:
            '<p>The deployment type of the FSx for Lustre file system. <i>Scratch deployment type</i> is designed for temporary storage and shorter-term processing of data.</p> <p> <code>SCRATCH_1</code> and <code>SCRATCH_2</code> deployment types are best suited for when you need temporary storage and shorter-term processing of data. The <code>SCRATCH_2</code> deployment type provides in-transit encryption of data and higher burst throughput capacity than <code>SCRATCH_1</code>.</p> <p>The <code>PERSISTENT_1</code> and <code>PERSISTENT_2</code> deployment type is used for longer-term storage and workloads and encryption of data in transit. <code>PERSISTENT_2</code> is built on Lustre v2.12 and offers higher <code>PerUnitStorageThroughput</code> (up to 1000 MB/s/TiB) along with a lower minimum storage capacity requirement (600 GiB). To learn more about FSx for Lustre deployment types, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/lustre-deployment-types.html"> FSx for Lustre deployment options</a>.</p> <p>The default is <code>SCRATCH_1</code>.</p>',
        }),
      ]),
    ),
    PerUnitStorageThroughput: Type.Optional(
      Type.Intersect([
        PerUnitStorageThroughputSchema,
        Type.Any({
          description:
            '<p>Per unit storage throughput represents the megabytes per second of read or write throughput per 1 tebibyte of storage provisioned. File system throughput capacity is equal to Storage capacity (TiB) * PerUnitStorageThroughput (MB/s/TiB). This option is only valid for <code>PERSISTENT_1</code> and <code>PERSISTENT_2</code> deployment types. </p> <p>Valid values:</p> <ul> <li> <p>For <code>PERSISTENT_1</code> SSD storage: 50, 100, 200.</p> </li> <li> <p>For <code>PERSISTENT_1</code> HDD storage: 12, 40.</p> </li> <li> <p>For <code>PERSISTENT_2</code> SSD storage: 125, 250, 500, 1000.</p> </li> </ul>',
        }),
      ]),
    ),
    MountName: Type.Optional(
      Type.Intersect([
        LustreFileSystemMountNameSchema,
        Type.Any({
          description:
            '<p>You use the <code>MountName</code> value when mounting the file system.</p> <p>For the <code>SCRATCH_1</code> deployment type, this value is always "<code>fsx</code>". For <code>SCRATCH_2</code>, <code>PERSISTENT_1</code>, and <code>PERSISTENT_2</code> deployment types, this value is a string that is unique within an Amazon Web Services Region. </p>',
        }),
      ]),
    ),
    DailyAutomaticBackupStartTime: Type.Optional(DailyTimeSchema),
    AutomaticBackupRetentionDays: Type.Optional(AutomaticBackupRetentionDaysSchema),
    CopyTagsToBackups: Type.Optional(
      Type.Intersect([
        FlagSchema,
        Type.Any({
          description:
            "A boolean flag indicating whether tags on the file system are copied to backups. If it's set to true, all tags on the file system are copied to all automatic backups and any user-initiated backups where the user doesn't specify any tags. If this value is true, and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the file system, regardless of this value. (Default = false)",
        }),
      ]),
    ),
    DriveCacheType: Type.Optional(
      Type.Intersect([
        DriveCacheTypeSchema,
        Type.Any({
          description:
            "<p>The type of drive cache used by <code>PERSISTENT_1</code> file systems that are provisioned with HDD storage devices. This parameter is required when <code>StorageType</code> is HDD. When set to <code>READ</code> the file system has an SSD storage cache that is sized to 20% of the file system's storage capacity. This improves the performance for frequently accessed files by caching up to 20% of the total storage capacity.</p> <p>This parameter is required when <code>StorageType</code> is set to HDD.</p>",
        }),
      ]),
    ),
    DataCompressionType: Type.Optional(
      Type.Intersect([
        DataCompressionTypeSchema,
        Type.Any({
          description:
            '<p>The data compression configuration for the file system. <code>DataCompressionType</code> can have the following values:</p> <ul> <li> <p> <code>NONE</code> - Data compression is turned off for the file system.</p> </li> <li> <p> <code>LZ4</code> - Data compression is turned on with the LZ4 algorithm.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/data-compression.html">Lustre data compression</a>.</p>',
        }),
      ]),
    ),
    LogConfiguration: Type.Optional(
      Type.Intersect([
        LustreLogConfigurationSchema,
        Type.Any({
          description:
            'The Lustre logging configuration. Lustre logging writes the enabled log events for your file system to Amazon CloudWatch Logs.',
        }),
      ]),
    ),
    RootSquashConfiguration: Type.Optional(
      Type.Intersect([
        LustreRootSquashConfigurationSchema,
        Type.Any({
          description:
            'The Lustre root squash configuration for an Amazon FSx for Lustre file system. When enabled, root squash restricts root-level access from clients that try to access your file system as a root user.',
        }),
      ]),
    ),
  },
  {
    ref: 'LustreFileSystemConfiguration',
    description: 'The configuration for the Amazon FSx for Lustre file system.',
  },
)

export type LustreFileSystemConfiguration = Static<typeof LustreFileSystemConfigurationSchema>

export const AdministrativeActionTypeSchema = Type.Union(
  [
    Type.Literal('FILE_SYSTEM_UPDATE'),
    Type.Literal('STORAGE_OPTIMIZATION'),
    Type.Literal('FILE_SYSTEM_ALIAS_ASSOCIATION'),
    Type.Literal('FILE_SYSTEM_ALIAS_DISASSOCIATION'),
    Type.Literal('VOLUME_UPDATE'),
    Type.Literal('SNAPSHOT_UPDATE'),
    Type.Literal('RELEASE_NFS_V3_LOCKS'),
    Type.Literal('VOLUME_RESTORE'),
  ],
  {
    ref: 'AdministrativeActionType',
    description:
      '<p>Describes the type of administrative action, as follows:</p> <ul> <li> <p> <code>FILE_SYSTEM_UPDATE</code> - A file system update administrative action initiated from the Amazon FSx console, API (<code>UpdateFileSystem</code>), or CLI (<code>update-file-system</code>).</p> </li> <li> <p> <code>STORAGE_OPTIMIZATION</code> - After the <code>FILE_SYSTEM_UPDATE</code> task to increase a file system\'s storage capacity has been completed successfully, a <code>STORAGE_OPTIMIZATION</code> task starts. </p> <ul> <li> <p>For Windows and ONTAP, storage optimization is the process of migrating the file system data to newer larger disks.</p> </li> <li> <p>For Lustre, storage optimization consists of rebalancing the data across the existing and newly added file servers.</p> </li> </ul> <p>You can track the storage-optimization progress using the <code>ProgressPercent</code> property. When <code>STORAGE_OPTIMIZATION</code> has been completed successfully, the parent <code>FILE_SYSTEM_UPDATE</code> action status changes to <code>COMPLETED</code>. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-storage-capacity.html">Managing storage capacity</a> in the <i>Amazon FSx for Windows File Server User Guide</i>, <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/managing-storage-capacity.html">Managing storage and throughput capacity</a> in the <i>Amazon FSx for Lustre User Guide</i>, and <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/managing-storage-capacity.html">Managing storage capacity and provisioned IOPS</a> in the <i>Amazon FSx for NetApp ONTAP User Guide</i>.</p> </li> <li> <p> <code>FILE_SYSTEM_ALIAS_ASSOCIATION</code> - A file system update to associate a new Domain Name System (DNS) alias with the file system. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/APIReference/API_AssociateFileSystemAliases.html"> AssociateFileSystemAliases</a>.</p> </li> <li> <p> <code>FILE_SYSTEM_ALIAS_DISASSOCIATION</code> - A file system update to disassociate a DNS alias from the file system. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/APIReference/API_DisassociateFileSystemAliases.html">DisassociateFileSystemAliases</a>.</p> </li> <li> <p> <code>VOLUME_UPDATE</code> - A volume update to an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volume initiated from the Amazon FSx console, API (<code>UpdateVolume</code>), or CLI (<code>update-volume</code>).</p> </li> <li> <p> <code>VOLUME_RESTORE</code> - An Amazon FSx for OpenZFS volume is returned to the state saved by the specified snapshot, initiated from an API (<code>RestoreVolumeFromSnapshot</code>) or CLI (<code>restore-volume-from-snapshot</code>).</p> </li> <li> <p> <code>SNAPSHOT_UPDATE</code> - A snapshot update to an Amazon FSx for OpenZFS volume initiated from the Amazon FSx console, API (<code>UpdateSnapshot</code>), or CLI (<code>update-snapshot</code>).</p> </li> <li> <p> <code>RELEASE_NFS_V3_LOCKS</code> - Tracks the release of Network File System (NFS) V3 locks on an Amazon FSx for OpenZFS file system.</p> </li> </ul>',
  },
)

export type AdministrativeActionType = Static<typeof AdministrativeActionTypeSchema>

export const RequestTimeSchema = Type.String({ ref: 'RequestTime', format: 'date-time' })

export type RequestTime = Static<typeof RequestTimeSchema>

export const StatusSchema = Type.Union(
  [
    Type.Literal('FAILED'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('PENDING'),
    Type.Literal('COMPLETED'),
    Type.Literal('UPDATED_OPTIMIZING'),
  ],
  { ref: 'Status' },
)

export type Status = Static<typeof StatusSchema>

export const AdministrativeActionFailureDetailsSchema = Type.Object(
  {
    Message: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({
          description: 'Error message providing details about the failed administrative action.',
        }),
      ]),
    ),
  },
  {
    ref: 'AdministrativeActionFailureDetails',
    description: 'Provides information about a failed administrative action.',
  },
)

export type AdministrativeActionFailureDetails = Static<
  typeof AdministrativeActionFailureDetailsSchema
>

export const VolumeLifecycleSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('CREATED'),
    Type.Literal('DELETING'),
    Type.Literal('FAILED'),
    Type.Literal('MISCONFIGURED'),
    Type.Literal('PENDING'),
    Type.Literal('AVAILABLE'),
  ],
  { ref: 'VolumeLifecycle' },
)

export type VolumeLifecycle = Static<typeof VolumeLifecycleSchema>

export const VolumeNameSchema = Type.String({
  ref: 'VolumeName',
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,203}$',
  minLength: 1,
  maxLength: 203,
})

export type VolumeName = Static<typeof VolumeNameSchema>

export const FlexCacheEndpointTypeSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('ORIGIN'), Type.Literal('CACHE')],
  { ref: 'FlexCacheEndpointType' },
)

export type FlexCacheEndpointType = Static<typeof FlexCacheEndpointTypeSchema>

export const JunctionPathSchema = Type.String({
  ref: 'JunctionPath',
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,255}$',
  minLength: 1,
  maxLength: 255,
})

export type JunctionPath = Static<typeof JunctionPathSchema>

export const SecurityStyleSchema = Type.Union(
  [Type.Literal('UNIX'), Type.Literal('NTFS'), Type.Literal('MIXED')],
  { ref: 'SecurityStyle' },
)

export type SecurityStyle = Static<typeof SecurityStyleSchema>

export const VolumeCapacitySchema = Type.Integer({
  ref: 'VolumeCapacity',
  minimum: 0,
  maximum: 2147483647,
})

export type VolumeCapacity = Static<typeof VolumeCapacitySchema>

export const StorageVirtualMachineIdSchema = Type.String({
  ref: 'StorageVirtualMachineId',
  pattern: '^(svm-[0-9a-f]{17,})$',
  minLength: 21,
  maxLength: 21,
})

export type StorageVirtualMachineId = Static<typeof StorageVirtualMachineIdSchema>

export const CoolingPeriodSchema = Type.Integer({ ref: 'CoolingPeriod', minimum: 2, maximum: 183 })

export type CoolingPeriod = Static<typeof CoolingPeriodSchema>

export const TieringPolicyNameSchema = Type.Union(
  [Type.Literal('SNAPSHOT_ONLY'), Type.Literal('AUTO'), Type.Literal('ALL'), Type.Literal('NONE')],
  { ref: 'TieringPolicyName' },
)

export type TieringPolicyName = Static<typeof TieringPolicyNameSchema>

export const TieringPolicySchema = Type.Object(
  {
    CoolingPeriod: Type.Optional(
      Type.Intersect([
        CoolingPeriodSchema,
        Type.Any({
          description:
            'Specifies the number of days that user data in a volume must remain inactive before it is considered "cold" and moved to the capacity pool. Used with the <code>AUTO</code> and <code>SNAPSHOT_ONLY</code> tiering policies. Enter a whole number between 2 and 183. Default values are 31 days for <code>AUTO</code> and 2 days for <code>SNAPSHOT_ONLY</code>.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        TieringPolicyNameSchema,
        Type.Any({
          description:
            "<p>Specifies the tiering policy used to transition data. Default value is <code>SNAPSHOT_ONLY</code>.</p> <ul> <li> <p> <code>SNAPSHOT_ONLY</code> - moves cold snapshots to the capacity pool storage tier.</p> </li> <li> <p> <code>AUTO</code> - moves cold user data and snapshots to the capacity pool storage tier based on your access patterns.</p> </li> <li> <p> <code>ALL</code> - moves all user data blocks in both the active file system and Snapshot copies to the storage pool tier.</p> </li> <li> <p> <code>NONE</code> - keeps a volume's data in the primary storage tier, preventing it from being moved to the capacity pool tier.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  {
    ref: 'TieringPolicy',
    description:
      "<p>Describes the data tiering policy for an ONTAP volume. When enabled, Amazon FSx for ONTAP's intelligent tiering automatically transitions a volume's data between the file system's primary storage and capacity pool storage based on your access patterns.</p> <p>Valid tiering policies are the following:</p> <ul> <li> <p> <code>SNAPSHOT_ONLY</code> - (Default value) moves cold snapshots to the capacity pool storage tier.</p> </li> </ul> <ul> <li> <p> <code>AUTO</code> - moves cold user data and snapshots to the capacity pool storage tier based on your access patterns.</p> </li> </ul> <ul> <li> <p> <code>ALL</code> - moves all user data blocks in both the active file system and Snapshot copies to the storage pool tier.</p> </li> </ul> <ul> <li> <p> <code>NONE</code> - keeps a volume's data in the primary storage tier, preventing it from being moved to the capacity pool tier.</p> </li> </ul>",
  },
)

export type TieringPolicy = Static<typeof TieringPolicySchema>

export const UUIDSchema = Type.String({
  ref: 'UUID',
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,36}$',
  maxLength: 36,
})

export type UUID = Static<typeof UUIDSchema>

export const OntapVolumeTypeSchema = Type.Union(
  [Type.Literal('RW'), Type.Literal('DP'), Type.Literal('LS')],
  { ref: 'OntapVolumeType' },
)

export type OntapVolumeType = Static<typeof OntapVolumeTypeSchema>

export const SnapshotPolicySchema = Type.String({
  ref: 'SnapshotPolicy',
  minLength: 1,
  maxLength: 255,
})

export type SnapshotPolicy = Static<typeof SnapshotPolicySchema>

export const OntapVolumeConfigurationSchema = Type.Object(
  {
    FlexCacheEndpointType: Type.Optional(
      Type.Intersect([
        FlexCacheEndpointTypeSchema,
        Type.Any({
          description:
            "<p>Specifies the FlexCache endpoint type of the volume. Valid values are the following:</p> <ul> <li> <p> <code>NONE</code> specifies that the volume doesn't have a FlexCache configuration. <code>NONE</code> is the default.</p> </li> <li> <p> <code>ORIGIN</code> specifies that the volume is the origin volume for a FlexCache volume.</p> </li> <li> <p> <code>CACHE</code> specifies that the volume is a FlexCache volume.</p> </li> </ul>",
        }),
      ]),
    ),
    JunctionPath: Type.Optional(
      Type.Intersect([
        JunctionPathSchema,
        Type.Any({
          description:
            'Specifies the directory that network-attached storage (NAS) clients use to mount the volume, along with the storage virtual machine (SVM) Domain Name System (DNS) name or IP address. You can create a <code>JunctionPath</code> directly below a parent volume junction or on a directory within a volume. A <code>JunctionPath</code> for a volume named <code>vol3</code> might be <code>/vol1/vol2/vol3</code>, or <code>/vol1/dir2/vol3</code>, or even <code>/dir1/dir2/vol3</code>.',
        }),
      ]),
    ),
    SecurityStyle: Type.Optional(
      Type.Intersect([
        SecurityStyleSchema,
        Type.Any({
          description:
            'The security style for the volume, which can be <code>UNIX</code>, <code>NTFS</code>, or <code>MIXED</code>.',
        }),
      ]),
    ),
    SizeInMegabytes: Type.Optional(
      Type.Intersect([
        VolumeCapacitySchema,
        Type.Any({ description: 'The configured size of the volume, in megabytes (MBs).' }),
      ]),
    ),
    StorageEfficiencyEnabled: Type.Optional(
      Type.Intersect([
        FlagSchema,
        Type.Any({ description: "The volume's storage efficiency setting." }),
      ]),
    ),
    StorageVirtualMachineId: Type.Optional(
      Type.Intersect([
        StorageVirtualMachineIdSchema,
        Type.Any({ description: "The ID of the volume's storage virtual machine." }),
      ]),
    ),
    StorageVirtualMachineRoot: Type.Optional(
      Type.Intersect([
        FlagSchema,
        Type.Any({
          description:
            "<p>A Boolean flag indicating whether this volume is the root volume for its storage virtual machine (SVM). Only one volume on an SVM can be the root volume. This value defaults to <code>false</code>. If this value is <code>true</code>, then this is the SVM root volume.</p> <p>This flag is useful when you're deleting an SVM, because you must first delete all non-root volumes. This flag, when set to <code>false</code>, helps you identify which volumes to delete before you can delete the SVM.</p>",
        }),
      ]),
    ),
    TieringPolicy: Type.Optional(
      Type.Intersect([
        TieringPolicySchema,
        Type.Any({ description: "The volume's <code>TieringPolicy</code> setting." }),
      ]),
    ),
    UUID: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: "The volume's universally unique identifier (UUID)." }),
      ]),
    ),
    OntapVolumeType: Type.Optional(
      Type.Intersect([
        OntapVolumeTypeSchema,
        Type.Any({
          description:
            '<p>Specifies the type of volume. Valid values are the following:</p> <ul> <li> <p> <code>RW</code> specifies a read/write volume. <code>RW</code> is the default.</p> </li> <li> <p> <code>DP</code> specifies a data-protection volume. You can protect data by replicating it to data-protection mirror copies. If a disaster occurs, you can use these data-protection mirror copies to recover data.</p> </li> <li> <p> <code>LS</code> specifies a load-sharing mirror volume. A load-sharing mirror reduces the network traffic to a FlexVol volume by providing additional read-only access to clients.</p> </li> </ul>',
        }),
      ]),
    ),
    SnapshotPolicy: Type.Optional(
      Type.Intersect([
        SnapshotPolicySchema,
        Type.Any({
          description:
            '<p>Specifies the snapshot policy for the volume. There are three built-in snapshot policies:</p> <ul> <li> <p> <code>default</code>: This is the default policy. A maximum of six hourly snapshots taken five minutes past the hour. A maximum of two daily snapshots taken Monday through Saturday at 10 minutes after midnight. A maximum of two weekly snapshots taken every Sunday at 15 minutes after midnight.</p> </li> <li> <p> <code>default-1weekly</code>: This policy is the same as the <code>default</code> policy except that it only retains one snapshot from the weekly schedule.</p> </li> <li> <p> <code>none</code>: This policy does not take any snapshots. This policy can be assigned to volumes to prevent automatic snapshots from being taken.</p> </li> </ul> <p>You can also provide the name of a custom policy that you created with the ONTAP CLI or REST API.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/snapshots-ontap.html#snapshot-policies">Snapshot policies</a> in the <i>Amazon FSx for NetApp ONTAP User Guide</i>.</p>',
        }),
      ]),
    ),
    CopyTagsToBackups: Type.Optional(
      Type.Intersect([
        FlagSchema,
        Type.Any({
          description:
            "A boolean flag indicating whether tags for the volume should be copied to backups. This value defaults to false. If it's set to true, all tags for the volume are copied to all automatic and user-initiated backups where the user doesn't specify tags. If this value is true, and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the volume, regardless of this value.",
        }),
      ]),
    ),
  },
  {
    ref: 'OntapVolumeConfiguration',
    description: 'The configuration of an Amazon FSx for NetApp ONTAP volume.',
  },
)

export type OntapVolumeConfiguration = Static<typeof OntapVolumeConfigurationSchema>

export const VolumeIdSchema = Type.String({
  ref: 'VolumeId',
  pattern: '^(fsvol-[0-9a-f]{17,})$',
  minLength: 23,
  maxLength: 23,
})

export type VolumeId = Static<typeof VolumeIdSchema>

export const VolumeTypeSchema = Type.Union([Type.Literal('ONTAP'), Type.Literal('OPENZFS')], {
  ref: 'VolumeType',
})

export type VolumeType = Static<typeof VolumeTypeSchema>

export const LifecycleTransitionReasonSchema = Type.Object(
  { Message: Type.Optional(ErrorMessageSchema) },
  {
    ref: 'LifecycleTransitionReason',
    description: 'Describes why a resource lifecycle state changed.',
  },
)

export type LifecycleTransitionReason = Static<typeof LifecycleTransitionReasonSchema>

export const VolumePathSchema = Type.String({
  ref: 'VolumePath',
  pattern: '^[A-za-z0-9\\_\\.\\:\\-\\/]*$',
  minLength: 1,
  maxLength: 2048,
})

export type VolumePath = Static<typeof VolumePathSchema>

export const IntegerNoMaxSchema = Type.Integer({
  ref: 'IntegerNoMax',
  minimum: 0,
  maximum: 2147483647,
})

export type IntegerNoMax = Static<typeof IntegerNoMaxSchema>

export const IntegerRecordSizeKiBSchema = Type.Integer({
  ref: 'IntegerRecordSizeKiB',
  minimum: 4,
  maximum: 1024,
})

export type IntegerRecordSizeKiB = Static<typeof IntegerRecordSizeKiBSchema>

export const OpenZFSDataCompressionTypeSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('ZSTD'), Type.Literal('LZ4')],
  { ref: 'OpenZFSDataCompressionType' },
)

export type OpenZFSDataCompressionType = Static<typeof OpenZFSDataCompressionTypeSchema>

export const OpenZFSCopyStrategySchema = Type.Union(
  [Type.Literal('CLONE'), Type.Literal('FULL_COPY')],
  { ref: 'OpenZFSCopyStrategy' },
)

export type OpenZFSCopyStrategy = Static<typeof OpenZFSCopyStrategySchema>

export const OpenZFSOriginSnapshotConfigurationSchema = Type.Object(
  {
    SnapshotARN: Type.Optional(ResourceARNSchema),
    CopyStrategy: Type.Optional(
      Type.Intersect([
        OpenZFSCopyStrategySchema,
        Type.Any({
          description:
            "<p>The strategy used when copying data from the snapshot to the new volume. </p> <ul> <li> <p> <code>CLONE</code> - The new volume references the data in the origin snapshot. Cloning a snapshot is faster than copying the data from a snapshot to a new volume and doesn't consume disk throughput. However, the origin snapshot can't be deleted if there is a volume using its copied data. </p> </li> <li> <p> <code>FULL_COPY</code> - Copies all data from the snapshot to the new volume. </p> </li> </ul>",
        }),
      ]),
    ),
  },
  {
    ref: 'OpenZFSOriginSnapshotConfiguration',
    description:
      'The snapshot configuration to use when creating an OpenZFS volume from a snapshot.',
  },
)

export type OpenZFSOriginSnapshotConfiguration = Static<
  typeof OpenZFSOriginSnapshotConfigurationSchema
>

export const ReadOnlySchema = Type.Boolean({ ref: 'ReadOnly' })

export type ReadOnly = Static<typeof ReadOnlySchema>

export const OpenZFSClientsSchema = Type.String({
  ref: 'OpenZFSClients',
  pattern: '^[ -~]{1,128}$',
  minLength: 1,
  maxLength: 128,
})

export type OpenZFSClients = Static<typeof OpenZFSClientsSchema>

export const OpenZFSNfsExportOptionSchema = Type.String({
  ref: 'OpenZFSNfsExportOption',
  pattern: '^[ -~]{1,128}$',
  minLength: 1,
  maxLength: 128,
})

export type OpenZFSNfsExportOption = Static<typeof OpenZFSNfsExportOptionSchema>

export const OpenZFSNfsExportOptionsSchema = Type.Array(OpenZFSNfsExportOptionSchema, {
  ref: 'OpenZFSNfsExportOptions',
  minItems: 1,
  maxItems: 20,
})

export type OpenZFSNfsExportOptions = Static<typeof OpenZFSNfsExportOptionsSchema>

export const OpenZFSClientConfigurationSchema = Type.Object(
  {
    Clients: Type.Intersect([
      OpenZFSClientsSchema,
      Type.Any({
        description:
          'A value that specifies who can mount the file system. You can provide a wildcard character (<code>*</code>), an IP address (<code>0.0.0.0</code>), or a CIDR address (<code>192.0.2.0/24</code>). By default, Amazon FSx uses the wildcard character when specifying the client. ',
      }),
    ]),
    Options: Type.Intersect([
      OpenZFSNfsExportOptionsSchema,
      Type.Any({
        description:
          "<p>The options to use when mounting the file system. For a list of options that you can use with Network File System (NFS), see the <a href=\"https://linux.die.net/man/5/exports\">exports(5) - Linux man page</a>. When choosing your options, consider the following:</p> <ul> <li> <p> <code>crossmnt</code> is used by default. If you don't specify <code>crossmnt</code> when changing the client configuration, you won't be able to see or access snapshots in your file system's snapshot directory.</p> </li> <li> <p> <code>sync</code> is used by default. If you instead specify <code>async</code>, the system acknowledges writes before writing to disk. If the system crashes before the writes are finished, you lose the unwritten data. </p> </li> </ul>",
      }),
    ]),
  },
  {
    ref: 'OpenZFSClientConfiguration',
    description:
      'Specifies who can mount an OpenZFS file system and the options available while mounting the file system.',
  },
)

export type OpenZFSClientConfiguration = Static<typeof OpenZFSClientConfigurationSchema>

export const OpenZFSClientConfigurationsSchema = Type.Array(OpenZFSClientConfigurationSchema, {
  ref: 'OpenZFSClientConfigurations',
  maxItems: 25,
})

export type OpenZFSClientConfigurations = Static<typeof OpenZFSClientConfigurationsSchema>

export const OpenZFSNfsExportSchema = Type.Object(
  {
    ClientConfigurations: Type.Intersect([
      OpenZFSClientConfigurationsSchema,
      Type.Any({
        description:
          'A list of configuration objects that contain the client and options for mounting the OpenZFS file system. ',
      }),
    ]),
  },
  {
    ref: 'OpenZFSNfsExport',
    description:
      'The Network File System (NFS) configurations for mounting an Amazon FSx for OpenZFS file system. ',
  },
)

export type OpenZFSNfsExport = Static<typeof OpenZFSNfsExportSchema>

export const OpenZFSNfsExportsSchema = Type.Array(OpenZFSNfsExportSchema, {
  ref: 'OpenZFSNfsExports',
  maxItems: 1,
})

export type OpenZFSNfsExports = Static<typeof OpenZFSNfsExportsSchema>

export const OpenZFSQuotaTypeSchema = Type.Union([Type.Literal('USER'), Type.Literal('GROUP')], {
  ref: 'OpenZFSQuotaType',
})

export type OpenZFSQuotaType = Static<typeof OpenZFSQuotaTypeSchema>

export const OpenZFSUserOrGroupQuotaSchema = Type.Object(
  {
    Type: Type.Intersect([
      OpenZFSQuotaTypeSchema,
      Type.Any({
        description: 'A value that specifies whether the quota applies to a user or group.',
      }),
    ]),
    Id: Type.Intersect([
      IntegerNoMaxSchema,
      Type.Any({ description: 'The ID of the user or group.' }),
    ]),
    StorageCapacityQuotaGiB: Type.Intersect([
      IntegerNoMaxSchema,
      Type.Any({
        description: 'The amount of storage that the user or group can use in gibibytes (GiB).',
      }),
    ]),
  },
  {
    ref: 'OpenZFSUserOrGroupQuota',
    description: 'The configuration for how much storage a user or group can use on the volume. ',
  },
)

export type OpenZFSUserOrGroupQuota = Static<typeof OpenZFSUserOrGroupQuotaSchema>

export const OpenZFSUserAndGroupQuotasSchema = Type.Array(OpenZFSUserOrGroupQuotaSchema, {
  ref: 'OpenZFSUserAndGroupQuotas',
  maxItems: 500,
})

export type OpenZFSUserAndGroupQuotas = Static<typeof OpenZFSUserAndGroupQuotasSchema>

export const SnapshotIdSchema = Type.String({
  ref: 'SnapshotId',
  pattern: '^((fs)?volsnap-[0-9a-f]{8,})$',
  minLength: 11,
  maxLength: 28,
})

export type SnapshotId = Static<typeof SnapshotIdSchema>

export const OpenZFSVolumeConfigurationSchema = Type.Object(
  {
    ParentVolumeId: Type.Optional(
      Type.Intersect([VolumeIdSchema, Type.Any({ description: 'The ID of the parent volume.' })]),
    ),
    VolumePath: Type.Optional(
      Type.Intersect([
        VolumePathSchema,
        Type.Any({
          description:
            'The path to the volume from the root volume. For example, <code>fsx/parentVolume/volume1</code>.',
        }),
      ]),
    ),
    StorageCapacityReservationGiB: Type.Optional(
      Type.Intersect([
        IntegerNoMaxSchema,
        Type.Any({
          description:
            "The amount of storage in gibibytes (GiB) to reserve from the parent volume. You can't reserve more storage than the parent volume has reserved.",
        }),
      ]),
    ),
    StorageCapacityQuotaGiB: Type.Optional(
      Type.Intersect([
        IntegerNoMaxSchema,
        Type.Any({
          description:
            'The maximum amount of storage in gibibtyes (GiB) that the volume can use from its parent. You can specify a quota larger than the storage on the parent volume.',
        }),
      ]),
    ),
    RecordSizeKiB: Type.Optional(
      Type.Intersect([
        IntegerRecordSizeKiBSchema,
        Type.Any({
          description:
            'The record size of an OpenZFS volume, in kibibytes (KiB). Valid values are 4, 8, 16, 32, 64, 128, 256, 512, or 1024 KiB. The default is 128 KiB. Most workloads should use the default record size. For guidance on when to set a custom record size, see the <i>Amazon FSx for OpenZFS User Guide</i>.',
        }),
      ]),
    ),
    DataCompressionType: Type.Optional(
      Type.Intersect([
        OpenZFSDataCompressionTypeSchema,
        Type.Any({
          description:
            "<p>Specifies the method used to compress the data on the volume. The compression type is <code>NONE</code> by default.</p> <ul> <li> <p> <code>NONE</code> - Doesn't compress the data on the volume. <code>NONE</code> is the default.</p> </li> <li> <p> <code>ZSTD</code> - Compresses the data in the volume using the Zstandard (ZSTD) compression algorithm. Compared to LZ4, Z-Standard provides a better compression ratio to minimize on-disk storage utilization.</p> </li> <li> <p> <code>LZ4</code> - Compresses the data in the volume using the LZ4 compression algorithm. Compared to Z-Standard, LZ4 is less compute-intensive and delivers higher write throughput speeds.</p> </li> </ul>",
        }),
      ]),
    ),
    CopyTagsToSnapshots: Type.Optional(
      Type.Intersect([
        FlagSchema,
        Type.Any({
          description:
            "A Boolean value indicating whether tags for the volume should be copied to snapshots. This value defaults to <code>false</code>. If it's set to <code>true</code>, all tags for the volume are copied to snapshots where the user doesn't specify tags. If this value is <code>true</code> and you specify one or more tags, only the specified tags are copied to snapshots. If you specify one or more tags when creating the snapshot, no tags are copied from the volume, regardless of this value.",
        }),
      ]),
    ),
    OriginSnapshot: Type.Optional(
      Type.Intersect([
        OpenZFSOriginSnapshotConfigurationSchema,
        Type.Any({
          description:
            'The configuration object that specifies the snapshot to use as the origin of the data for the volume.',
        }),
      ]),
    ),
    ReadOnly: Type.Optional(
      Type.Intersect([
        ReadOnlySchema,
        Type.Any({ description: 'A Boolean value indicating whether the volume is read-only.' }),
      ]),
    ),
    NfsExports: Type.Optional(
      Type.Intersect([
        OpenZFSNfsExportsSchema,
        Type.Any({
          description:
            'The configuration object for mounting a Network File System (NFS) file system.',
        }),
      ]),
    ),
    UserAndGroupQuotas: Type.Optional(
      Type.Intersect([
        OpenZFSUserAndGroupQuotasSchema,
        Type.Any({
          description:
            'An object specifying how much storage users or groups can use on the volume.',
        }),
      ]),
    ),
    RestoreToSnapshot: Type.Optional(
      Type.Intersect([
        SnapshotIdSchema,
        Type.Any({
          description: 'Specifies the ID of the snapshot to which the volume was restored.',
        }),
      ]),
    ),
    DeleteIntermediateSnaphots: Type.Optional(
      Type.Intersect([
        FlagSchema,
        Type.Any({
          description:
            'A Boolean value indicating whether snapshots between the current state and the specified snapshot should be deleted when a volume is restored from snapshot.',
        }),
      ]),
    ),
    DeleteClonedVolumes: Type.Optional(
      Type.Intersect([
        FlagSchema,
        Type.Any({
          description:
            'A Boolean value indicating whether dependent clone volumes created from intermediate snapshots should be deleted when a volume is restored from snapshot.',
        }),
      ]),
    ),
  },
  {
    ref: 'OpenZFSVolumeConfiguration',
    description: 'The configuration of an Amazon FSx for OpenZFS volume.',
  },
)

export type OpenZFSVolumeConfiguration = Static<typeof OpenZFSVolumeConfigurationSchema>

export const SnapshotNameSchema = Type.String({
  ref: 'SnapshotName',
  pattern: '^[a-zA-Z0-9_:.-]{1,203}$',
  minLength: 1,
  maxLength: 203,
})

export type SnapshotName = Static<typeof SnapshotNameSchema>

export const SnapshotLifecycleSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('CREATING'),
    Type.Literal('DELETING'),
    Type.Literal('AVAILABLE'),
  ],
  { ref: 'SnapshotLifecycle' },
)

export type SnapshotLifecycle = Static<typeof SnapshotLifecycleSchema>

export const OntapDeploymentTypeSchema = Type.Union(
  [Type.Literal('MULTI_AZ_1'), Type.Literal('SINGLE_AZ_1')],
  { ref: 'OntapDeploymentType' },
)

export type OntapDeploymentType = Static<typeof OntapDeploymentTypeSchema>

export const IpAddressRangeSchema = Type.String({
  ref: 'IpAddressRange',
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{9,17}$',
  minLength: 9,
  maxLength: 17,
})

export type IpAddressRange = Static<typeof IpAddressRangeSchema>

export const OntapEndpointIpAddressesSchema = Type.Array(IpAddressSchema, {
  ref: 'OntapEndpointIpAddresses',
  minItems: 1,
  maxItems: 2,
})

export type OntapEndpointIpAddresses = Static<typeof OntapEndpointIpAddressesSchema>

export const FileSystemEndpointSchema = Type.Object(
  {
    DNSName: Type.Optional(DNSNameSchema),
    IpAddresses: Type.Optional(
      Type.Intersect([
        OntapEndpointIpAddressesSchema,
        Type.Any({ description: 'IP addresses of the file system endpoint.' }),
      ]),
    ),
  },
  {
    ref: 'FileSystemEndpoint',
    description:
      'An Amazon FSx for NetApp ONTAP file system has two endpoints that are used to access data or to manage the file system using the NetApp ONTAP CLI, REST API, or NetApp SnapMirror. They are the <code>Management</code> and <code>Intercluster</code> endpoints.',
  },
)

export type FileSystemEndpoint = Static<typeof FileSystemEndpointSchema>

export const FileSystemEndpointsSchema = Type.Object(
  {
    Intercluster: Type.Optional(
      Type.Intersect([
        FileSystemEndpointSchema,
        Type.Any({
          description:
            'An endpoint for managing your file system by setting up NetApp SnapMirror with other ONTAP systems.',
        }),
      ]),
    ),
    Management: Type.Optional(
      Type.Intersect([
        FileSystemEndpointSchema,
        Type.Any({
          description:
            'An endpoint for managing your file system using the NetApp ONTAP CLI and NetApp ONTAP API.',
        }),
      ]),
    ),
  },
  {
    ref: 'FileSystemEndpoints',
    description:
      'An Amazon FSx for NetApp ONTAP file system has the following endpoints that are used to access data or to manage the file system using the NetApp ONTAP CLI, REST API, or NetApp SnapMirror.',
  },
)

export type FileSystemEndpoints = Static<typeof FileSystemEndpointsSchema>

export const DiskIopsConfigurationModeSchema = Type.Union(
  [Type.Literal('AUTOMATIC'), Type.Literal('USER_PROVISIONED')],
  { ref: 'DiskIopsConfigurationMode' },
)

export type DiskIopsConfigurationMode = Static<typeof DiskIopsConfigurationModeSchema>

export const IopsSchema = Type.Integer({ ref: 'Iops', minimum: 0, maximum: 1000000 })

export type Iops = Static<typeof IopsSchema>

export const DiskIopsConfigurationSchema = Type.Object(
  {
    Mode: Type.Optional(
      Type.Intersect([
        DiskIopsConfigurationModeSchema,
        Type.Any({
          description:
            'Specifies whether the number of IOPS for the file system is using the system default (<code>AUTOMATIC</code>) or was provisioned by the customer (<code>USER_PROVISIONED</code>).',
        }),
      ]),
    ),
    Iops: Type.Optional(
      Type.Intersect([
        IopsSchema,
        Type.Any({ description: 'The total number of SSD IOPS provisioned for the file system.' }),
      ]),
    ),
  },
  {
    ref: 'DiskIopsConfiguration',
    description:
      'The SSD IOPS (input/output operations per second) configuration for an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS file system. The default is 3 IOPS per GB of storage capacity, but you can provision additional IOPS per GB of storage. The configuration consists of the total number of provisioned SSD IOPS and how the amount was provisioned (by the customer or by the system).',
  },
)

export type DiskIopsConfiguration = Static<typeof DiskIopsConfigurationSchema>

export const RouteTableIdSchema = Type.String({
  ref: 'RouteTableId',
  pattern: '^(rtb-[0-9a-f]{8,})$',
  minLength: 12,
  maxLength: 21,
})

export type RouteTableId = Static<typeof RouteTableIdSchema>

export const RouteTableIdsSchema = Type.Array(RouteTableIdSchema, {
  ref: 'RouteTableIds',
  maxItems: 50,
})

export type RouteTableIds = Static<typeof RouteTableIdsSchema>

export const OntapFileSystemConfigurationSchema = Type.Object(
  {
    AutomaticBackupRetentionDays: Type.Optional(AutomaticBackupRetentionDaysSchema),
    DailyAutomaticBackupStartTime: Type.Optional(DailyTimeSchema),
    DeploymentType: Type.Optional(
      Type.Intersect([
        OntapDeploymentTypeSchema,
        Type.Any({
          description:
            '<p>Specifies the FSx for ONTAP file system deployment type in use in the file system. </p> <ul> <li> <p> <code>MULTI_AZ_1</code> - (Default) A high availability file system configured for Multi-AZ redundancy to tolerate temporary Availability Zone (AZ) unavailability. </p> </li> <li> <p> <code>SINGLE_AZ_1</code> - A file system configured for Single-AZ redundancy.</p> </li> </ul> <p>For information about the use cases for Multi-AZ and Single-AZ deployments, refer to <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/high-availability-multiAZ.html">Choosing Multi-AZ or Single-AZ file system deployment</a>. </p>',
        }),
      ]),
    ),
    EndpointIpAddressRange: Type.Optional(
      Type.Intersect([
        IpAddressRangeSchema,
        Type.Any({
          description:
            '(Multi-AZ only) Specifies the IP address range in which the endpoints to access your file system will be created. By default in the Amazon FSx API, Amazon FSx selects an unused IP address range for you from the 198.19.* range. By default in the Amazon FSx console, Amazon FSx chooses the last 64 IP addresses from the VPC’s primary CIDR range to use as the endpoint IP address range for the file system. You can have overlapping endpoint IP addresses for file systems deployed in the same VPC/route tables.',
        }),
      ]),
    ),
    Endpoints: Type.Optional(
      Type.Intersect([
        FileSystemEndpointsSchema,
        Type.Any({
          description:
            'The <code>Management</code> and <code>Intercluster</code> endpoints that are used to access data or to manage the file system using the NetApp ONTAP CLI, REST API, or NetApp SnapMirror.',
        }),
      ]),
    ),
    DiskIopsConfiguration: Type.Optional(
      Type.Intersect([
        DiskIopsConfigurationSchema,
        Type.Any({
          description:
            'The SSD IOPS configuration for the ONTAP file system, specifying the number of provisioned IOPS and the provision mode.',
        }),
      ]),
    ),
    PreferredSubnetId: Type.Optional(SubnetIdSchema),
    RouteTableIds: Type.Optional(
      Type.Intersect([
        RouteTableIdsSchema,
        Type.Any({
          description:
            "(Multi-AZ only) The VPC route tables in which your file system's endpoints are created.",
        }),
      ]),
    ),
    ThroughputCapacity: Type.Optional(MegabytesPerSecondSchema),
    WeeklyMaintenanceStartTime: Type.Optional(WeeklyTimeSchema),
  },
  {
    ref: 'OntapFileSystemConfiguration',
    description: 'Configuration for the FSx for NetApp ONTAP file system.',
  },
)

export type OntapFileSystemConfiguration = Static<typeof OntapFileSystemConfigurationSchema>

export const FileSystemTypeVersionSchema = Type.String({
  ref: 'FileSystemTypeVersion',
  pattern: '^[0-9](.[0-9]*)*$',
  minLength: 1,
  maxLength: 20,
})

export type FileSystemTypeVersion = Static<typeof FileSystemTypeVersionSchema>

export const OpenZFSDeploymentTypeSchema = Type.Union(
  [Type.Literal('SINGLE_AZ_1'), Type.Literal('SINGLE_AZ_2')],
  { ref: 'OpenZFSDeploymentType' },
)

export type OpenZFSDeploymentType = Static<typeof OpenZFSDeploymentTypeSchema>

export const OpenZFSFileSystemConfigurationSchema = Type.Object(
  {
    AutomaticBackupRetentionDays: Type.Optional(AutomaticBackupRetentionDaysSchema),
    CopyTagsToBackups: Type.Optional(
      Type.Intersect([
        FlagSchema,
        Type.Any({
          description:
            "A Boolean value indicating whether tags on the file system should be copied to backups. If it's set to <code>true</code>, all tags on the file system are copied to all automatic backups and any user-initiated backups where the user doesn't specify any tags. If this value is <code>true</code> and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the file system, regardless of this value. ",
        }),
      ]),
    ),
    CopyTagsToVolumes: Type.Optional(
      Type.Intersect([
        FlagSchema,
        Type.Any({
          description:
            "A Boolean value indicating whether tags for the volume should be copied to snapshots. This value defaults to <code>false</code>. If it's set to <code>true</code>, all tags for the volume are copied to snapshots where the user doesn't specify tags. If this value is <code>true</code> and you specify one or more tags, only the specified tags are copied to snapshots. If you specify one or more tags when creating the snapshot, no tags are copied from the volume, regardless of this value. ",
        }),
      ]),
    ),
    DailyAutomaticBackupStartTime: Type.Optional(DailyTimeSchema),
    DeploymentType: Type.Optional(
      Type.Intersect([
        OpenZFSDeploymentTypeSchema,
        Type.Any({
          description:
            'Specifies the file-system deployment type. Amazon FSx for OpenZFS supports&#x2028; <code>SINGLE_AZ_1</code> and <code>SINGLE_AZ_2</code>.',
        }),
      ]),
    ),
    ThroughputCapacity: Type.Optional(
      Type.Intersect([
        MegabytesPerSecondSchema,
        Type.Any({
          description:
            'The throughput of an Amazon FSx file system, measured in megabytes per second (MBps).',
        }),
      ]),
    ),
    WeeklyMaintenanceStartTime: Type.Optional(WeeklyTimeSchema),
    DiskIopsConfiguration: Type.Optional(DiskIopsConfigurationSchema),
    RootVolumeId: Type.Optional(
      Type.Intersect([
        VolumeIdSchema,
        Type.Any({ description: 'The ID of the root volume of the OpenZFS file system. ' }),
      ]),
    ),
  },
  {
    ref: 'OpenZFSFileSystemConfiguration',
    description: 'The configuration for the Amazon FSx for OpenZFS file system. ',
  },
)

export type OpenZFSFileSystemConfiguration = Static<typeof OpenZFSFileSystemConfigurationSchema>

export const FileSystemSchema = Type.Cyclic(
  {
    AdministrativeActionsSchema: Type.Array(Type.Ref('AdministrativeActionSchema'), {
      maxItems: 50,
    }),
    SnapshotSchema: Type.Object(
      {
        ResourceARN: Type.Optional(ResourceARNSchema),
        SnapshotId: Type.Optional(
          Type.Intersect([SnapshotIdSchema, Type.Any({ description: 'The ID of the snapshot.' })]),
        ),
        Name: Type.Optional(
          Type.Intersect([
            SnapshotNameSchema,
            Type.Any({ description: 'The name of the snapshot.' }),
          ]),
        ),
        VolumeId: Type.Optional(
          Type.Intersect([
            VolumeIdSchema,
            Type.Any({ description: 'The ID of the volume that the snapshot is of.' }),
          ]),
        ),
        CreationTime: Type.Optional(CreationTimeSchema),
        Lifecycle: Type.Optional(
          Type.Intersect([
            SnapshotLifecycleSchema,
            Type.Any({
              description:
                "<p>The lifecycle status of the snapshot.</p> <ul> <li> <p> <code>PENDING</code> - Amazon FSx hasn't started creating the snapshot.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the snapshot.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting the snapshot.</p> </li> <li> <p> <code>AVAILABLE</code> - The snapshot is fully available.</p> </li> </ul>",
            }),
          ]),
        ),
        LifecycleTransitionReason: Type.Optional(LifecycleTransitionReasonSchema),
        Tags: Type.Optional(TagsSchema),
        AdministrativeActions: Type.Optional(
          Type.Intersect([
            Type.Ref('AdministrativeActionsSchema'),
            Type.Any({
              description:
                'A list of administrative actions for the file system that are in process or waiting to be processed. Administrative actions describe changes to the Amazon FSx system.',
            }),
          ]),
        ),
      },
      { description: 'A snapshot of an Amazon FSx for OpenZFS volume.' },
    ),
    VolumeSchema: Type.Object(
      {
        CreationTime: Type.Optional(CreationTimeSchema),
        FileSystemId: Type.Optional(FileSystemIdSchema),
        Lifecycle: Type.Optional(
          Type.Intersect([
            VolumeLifecycleSchema,
            Type.Any({
              description:
                "<p>The lifecycle status of the volume.</p> <ul> <li> <p> <code>AVAILABLE</code> - The volume is fully available for use.</p> </li> <li> <p> <code>CREATED</code> - The volume has been created.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the new volume.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting an existing volume.</p> </li> <li> <p> <code>FAILED</code> - Amazon FSx was unable to create the volume.</p> </li> <li> <p> <code>MISCONFIGURED</code> - The volume is in a failed but recoverable state.</p> </li> <li> <p> <code>PENDING</code> - Amazon FSx hasn't started creating the volume.</p> </li> </ul>",
            }),
          ]),
        ),
        Name: Type.Optional(
          Type.Intersect([VolumeNameSchema, Type.Any({ description: 'The name of the volume.' })]),
        ),
        OntapConfiguration: Type.Optional(OntapVolumeConfigurationSchema),
        ResourceARN: Type.Optional(ResourceARNSchema),
        Tags: Type.Optional(TagsSchema),
        VolumeId: Type.Optional(
          Type.Intersect([
            VolumeIdSchema,
            Type.Any({ description: 'The system-generated, unique ID of the volume.' }),
          ]),
        ),
        VolumeType: Type.Optional(
          Type.Intersect([VolumeTypeSchema, Type.Any({ description: 'The type of the volume.' })]),
        ),
        LifecycleTransitionReason: Type.Optional(
          Type.Intersect([
            LifecycleTransitionReasonSchema,
            Type.Any({ description: 'The reason why the volume lifecycle status changed.' }),
          ]),
        ),
        AdministrativeActions: Type.Optional(
          Type.Intersect([
            Type.Ref('AdministrativeActionsSchema'),
            Type.Any({
              description:
                'A list of administrative actions for the volume that are in process or waiting to be processed. Administrative actions describe changes to the volume that you have initiated using the <code>UpdateVolume</code> action.',
            }),
          ]),
        ),
        OpenZFSConfiguration: Type.Optional(
          Type.Intersect([
            OpenZFSVolumeConfigurationSchema,
            Type.Any({ description: 'The configuration of an Amazon FSx for OpenZFS volume.' }),
          ]),
        ),
      },
      { description: 'Describes an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volume.' },
    ),
    AdministrativeActionSchema: Type.Object(
      {
        AdministrativeActionType: Type.Optional(AdministrativeActionTypeSchema),
        ProgressPercent: Type.Optional(
          Type.Intersect([
            ProgressPercentSchema,
            Type.Any({
              description:
                'The percentage-complete status of a <code>STORAGE_OPTIMIZATION</code> administrative action. Does not apply to any other administrative action type.',
            }),
          ]),
        ),
        RequestTime: Type.Optional(
          Type.Intersect([
            RequestTimeSchema,
            Type.Any({
              description: 'The time that the administrative action request was received.',
            }),
          ]),
        ),
        Status: Type.Optional(
          Type.Intersect([
            StatusSchema,
            Type.Any({
              description:
                '<p>Describes the status of the administrative action, as follows:</p> <ul> <li> <p> <code>FAILED</code> - Amazon FSx failed to process the administrative action successfully.</p> </li> <li> <p> <code>IN_PROGRESS</code> - Amazon FSx is processing the administrative action.</p> </li> <li> <p> <code>PENDING</code> - Amazon FSx is waiting to process the administrative action.</p> </li> <li> <p> <code>COMPLETED</code> - Amazon FSx has finished processing the administrative task.</p> </li> <li> <p> <code>UPDATED_OPTIMIZING</code> - For a storage-capacity increase update, Amazon FSx has updated the file system with the new storage capacity, and is now performing the storage-optimization process. </p> </li> </ul>',
            }),
          ]),
        ),
        TargetFileSystemValues: Type.Optional(
          Type.Intersect([
            Type.Ref('FileSystemSchema'),
            Type.Any({
              description:
                'Describes the target value for the administration action, provided in the <code>UpdateFileSystem</code> operation. Returned for <code>FILE_SYSTEM_UPDATE</code> administrative actions. ',
            }),
          ]),
        ),
        FailureDetails: Type.Optional(AdministrativeActionFailureDetailsSchema),
        TargetVolumeValues: Type.Optional(Type.Ref('VolumeSchema')),
        TargetSnapshotValues: Type.Optional(Type.Ref('SnapshotSchema')),
      },
      {
        description:
          'Describes a specific Amazon FSx administrative action for the current Windows, Lustre, or OpenZFS file system.',
      },
    ),
    FileSystemSchema: Type.Object(
      {
        OwnerId: Type.Optional(
          Type.Intersect([
            AWSAccountIdSchema,
            Type.Any({
              description:
                'The Amazon Web Services account that created the file system. If the file system was created by a user in IAM Identity Center, the Amazon Web Services account to which the IAM user belongs is the owner.',
            }),
          ]),
        ),
        CreationTime: Type.Optional(
          Type.Intersect([
            CreationTimeSchema,
            Type.Any({
              description:
                'The time that the file system was created, in seconds (since 1970-01-01T00:00:00Z), also known as Unix time.',
            }),
          ]),
        ),
        FileSystemId: Type.Optional(
          Type.Intersect([
            FileSystemIdSchema,
            Type.Any({
              description: 'The system-generated, unique 17-digit ID of the file system.',
            }),
          ]),
        ),
        FileSystemType: Type.Optional(
          Type.Intersect([
            FileSystemTypeSchema,
            Type.Any({
              description:
                'The type of Amazon FSx file system, which can be <code>LUSTRE</code>, <code>WINDOWS</code>, <code>ONTAP</code>, or <code>OPENZFS</code>.',
            }),
          ]),
        ),
        Lifecycle: Type.Optional(
          Type.Intersect([
            FileSystemLifecycleSchema,
            Type.Any({
              description:
                '<p>The lifecycle status of the file system. The following are the possible values and what they mean:</p> <ul> <li> <p> <code>AVAILABLE</code> - The file system is in a healthy state, and is reachable and available for use.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the new file system.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting an existing file system.</p> </li> <li> <p> <code>FAILED</code> - An existing file system has experienced an unrecoverable failure. When creating a new file system, Amazon FSx was unable to create the file system.</p> </li> <li> <p> <code>MISCONFIGURED</code> - The file system is in a failed but recoverable state.</p> </li> <li> <p> <code>MISCONFIGURED_UNAVAILABLE</code> - (Amazon FSx for Windows File Server only) The file system is currently unavailable due to a change in your Active Directory configuration.</p> </li> <li> <p> <code>UPDATING</code> - The file system is undergoing a customer-initiated update.</p> </li> </ul>',
            }),
          ]),
        ),
        FailureDetails: Type.Optional(FileSystemFailureDetailsSchema),
        StorageCapacity: Type.Optional(
          Type.Intersect([
            StorageCapacitySchema,
            Type.Any({
              description: 'The storage capacity of the file system in gibibytes (GiB).',
            }),
          ]),
        ),
        StorageType: Type.Optional(
          Type.Intersect([
            StorageTypeSchema,
            Type.Any({
              description:
                'The type of storage the file system is using. If set to <code>SSD</code>, the file system uses solid state drive storage. If set to <code>HDD</code>, the file system uses hard disk drive storage. ',
            }),
          ]),
        ),
        VpcId: Type.Optional(
          Type.Intersect([
            VpcIdSchema,
            Type.Any({
              description: 'The ID of the primary virtual private cloud (VPC) for the file system.',
            }),
          ]),
        ),
        SubnetIds: Type.Optional(
          Type.Intersect([
            SubnetIdsSchema,
            Type.Any({
              description:
                "<p>Specifies the IDs of the subnets that the file system is accessible from. For the Amazon FSx Windows and ONTAP <code>MULTI_AZ_1</code> file system deployment type, there are two subnet IDs, one for the preferred file server and one for the standby file server. The preferred file server subnet identified in the <code>PreferredSubnetID</code> property. All other file systems have only one subnet ID.</p> <p>For FSx for Lustre file systems, and Single-AZ Windows file systems, this is the ID of the subnet that contains the file system's endpoint. For <code>MULTI_AZ_1</code> Windows and ONTAP file systems, the file system endpoint is available in the <code>PreferredSubnetID</code>.</p>",
            }),
          ]),
        ),
        NetworkInterfaceIds: Type.Optional(
          Type.Intersect([
            NetworkInterfaceIdsSchema,
            Type.Any({
              description:
                '<p>The IDs of the elastic network interfaces from which a specific file system is accessible. The elastic network interface is automatically created in the same virtual private cloud (VPC) that the Amazon FSx file system was created in. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html">Elastic Network Interfaces</a> in the <i>Amazon EC2 User Guide.</i> </p> <p>For an Amazon FSx for Windows File Server file system, you can have one network interface ID. For an Amazon FSx for Lustre file system, you can have more than one.</p>',
            }),
          ]),
        ),
        DNSName: Type.Optional(
          Type.Intersect([
            DNSNameSchema,
            Type.Any({ description: 'The Domain Name System (DNS) name for the file system.' }),
          ]),
        ),
        KmsKeyId: Type.Optional(
          Type.Intersect([
            KmsKeyIdSchema,
            Type.Any({
              description:
                '<p>The ID of the Key Management Service (KMS) key used to encrypt Amazon FSx file system data. Used as follows with Amazon FSx file system types:</p> <ul> <li> <p>Amazon FSx for Lustre <code>PERSISTENT_1</code> and <code>PERSISTENT_2</code> deployment types only.</p> <p> <code>SCRATCH_1</code> and <code>SCRATCH_2</code> types are encrypted using the Amazon FSx service KMS key for your account.</p> </li> <li> <p>Amazon FSx for NetApp ONTAP</p> </li> <li> <p>Amazon FSx for OpenZFS</p> </li> <li> <p>Amazon FSx for Windows File Server</p> </li> </ul>',
            }),
          ]),
        ),
        ResourceARN: Type.Optional(
          Type.Intersect([
            ResourceARNSchema,
            Type.Any({
              description: 'The Amazon Resource Name (ARN) of the file system resource.',
            }),
          ]),
        ),
        Tags: Type.Optional(
          Type.Intersect([
            TagsSchema,
            Type.Any({
              description:
                'The tags to associate with the file system. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html">Tagging your Amazon EC2 resources</a> in the <i>Amazon EC2 User Guide</i>.',
            }),
          ]),
        ),
        WindowsConfiguration: Type.Optional(
          Type.Intersect([
            WindowsFileSystemConfigurationSchema,
            Type.Any({
              description:
                'The configuration for this Amazon FSx for Windows File Server file system.',
            }),
          ]),
        ),
        LustreConfiguration: Type.Optional(LustreFileSystemConfigurationSchema),
        AdministrativeActions: Type.Optional(
          Type.Intersect([
            Type.Ref('AdministrativeActionsSchema'),
            Type.Any({
              description:
                'A list of administrative actions for the file system that are in process or waiting to be processed. Administrative actions describe changes to the Amazon FSx system that you have initiated using the <code>UpdateFileSystem</code> operation.',
            }),
          ]),
        ),
        OntapConfiguration: Type.Optional(
          Type.Intersect([
            OntapFileSystemConfigurationSchema,
            Type.Any({
              description: 'The configuration for this Amazon FSx for NetApp ONTAP file system.',
            }),
          ]),
        ),
        FileSystemTypeVersion: Type.Optional(
          Type.Intersect([
            FileSystemTypeVersionSchema,
            Type.Any({
              description:
                'The Lustre version of the Amazon FSx for Lustre file system, either <code>2.10</code> or <code>2.12</code>.',
            }),
          ]),
        ),
        OpenZFSConfiguration: Type.Optional(
          Type.Intersect([
            OpenZFSFileSystemConfigurationSchema,
            Type.Any({
              description: 'The configuration for this Amazon FSx for OpenZFS file system.',
            }),
          ]),
        ),
      },
      { description: 'A description of a specific Amazon FSx file system.' },
    ),
  },
  'FileSystemSchema',
  { ref: 'FileSystem' },
)

export type FileSystem = Static<typeof FileSystemSchema>

export const AdministrativeActionsSchema = Type.Cyclic(
  {
    FileSystemSchema: Type.Object(
      {
        OwnerId: Type.Optional(
          Type.Intersect([
            AWSAccountIdSchema,
            Type.Any({
              description:
                'The Amazon Web Services account that created the file system. If the file system was created by a user in IAM Identity Center, the Amazon Web Services account to which the IAM user belongs is the owner.',
            }),
          ]),
        ),
        CreationTime: Type.Optional(
          Type.Intersect([
            CreationTimeSchema,
            Type.Any({
              description:
                'The time that the file system was created, in seconds (since 1970-01-01T00:00:00Z), also known as Unix time.',
            }),
          ]),
        ),
        FileSystemId: Type.Optional(
          Type.Intersect([
            FileSystemIdSchema,
            Type.Any({
              description: 'The system-generated, unique 17-digit ID of the file system.',
            }),
          ]),
        ),
        FileSystemType: Type.Optional(
          Type.Intersect([
            FileSystemTypeSchema,
            Type.Any({
              description:
                'The type of Amazon FSx file system, which can be <code>LUSTRE</code>, <code>WINDOWS</code>, <code>ONTAP</code>, or <code>OPENZFS</code>.',
            }),
          ]),
        ),
        Lifecycle: Type.Optional(
          Type.Intersect([
            FileSystemLifecycleSchema,
            Type.Any({
              description:
                '<p>The lifecycle status of the file system. The following are the possible values and what they mean:</p> <ul> <li> <p> <code>AVAILABLE</code> - The file system is in a healthy state, and is reachable and available for use.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the new file system.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting an existing file system.</p> </li> <li> <p> <code>FAILED</code> - An existing file system has experienced an unrecoverable failure. When creating a new file system, Amazon FSx was unable to create the file system.</p> </li> <li> <p> <code>MISCONFIGURED</code> - The file system is in a failed but recoverable state.</p> </li> <li> <p> <code>MISCONFIGURED_UNAVAILABLE</code> - (Amazon FSx for Windows File Server only) The file system is currently unavailable due to a change in your Active Directory configuration.</p> </li> <li> <p> <code>UPDATING</code> - The file system is undergoing a customer-initiated update.</p> </li> </ul>',
            }),
          ]),
        ),
        FailureDetails: Type.Optional(FileSystemFailureDetailsSchema),
        StorageCapacity: Type.Optional(
          Type.Intersect([
            StorageCapacitySchema,
            Type.Any({
              description: 'The storage capacity of the file system in gibibytes (GiB).',
            }),
          ]),
        ),
        StorageType: Type.Optional(
          Type.Intersect([
            StorageTypeSchema,
            Type.Any({
              description:
                'The type of storage the file system is using. If set to <code>SSD</code>, the file system uses solid state drive storage. If set to <code>HDD</code>, the file system uses hard disk drive storage. ',
            }),
          ]),
        ),
        VpcId: Type.Optional(
          Type.Intersect([
            VpcIdSchema,
            Type.Any({
              description: 'The ID of the primary virtual private cloud (VPC) for the file system.',
            }),
          ]),
        ),
        SubnetIds: Type.Optional(
          Type.Intersect([
            SubnetIdsSchema,
            Type.Any({
              description:
                "<p>Specifies the IDs of the subnets that the file system is accessible from. For the Amazon FSx Windows and ONTAP <code>MULTI_AZ_1</code> file system deployment type, there are two subnet IDs, one for the preferred file server and one for the standby file server. The preferred file server subnet identified in the <code>PreferredSubnetID</code> property. All other file systems have only one subnet ID.</p> <p>For FSx for Lustre file systems, and Single-AZ Windows file systems, this is the ID of the subnet that contains the file system's endpoint. For <code>MULTI_AZ_1</code> Windows and ONTAP file systems, the file system endpoint is available in the <code>PreferredSubnetID</code>.</p>",
            }),
          ]),
        ),
        NetworkInterfaceIds: Type.Optional(
          Type.Intersect([
            NetworkInterfaceIdsSchema,
            Type.Any({
              description:
                '<p>The IDs of the elastic network interfaces from which a specific file system is accessible. The elastic network interface is automatically created in the same virtual private cloud (VPC) that the Amazon FSx file system was created in. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html">Elastic Network Interfaces</a> in the <i>Amazon EC2 User Guide.</i> </p> <p>For an Amazon FSx for Windows File Server file system, you can have one network interface ID. For an Amazon FSx for Lustre file system, you can have more than one.</p>',
            }),
          ]),
        ),
        DNSName: Type.Optional(
          Type.Intersect([
            DNSNameSchema,
            Type.Any({ description: 'The Domain Name System (DNS) name for the file system.' }),
          ]),
        ),
        KmsKeyId: Type.Optional(
          Type.Intersect([
            KmsKeyIdSchema,
            Type.Any({
              description:
                '<p>The ID of the Key Management Service (KMS) key used to encrypt Amazon FSx file system data. Used as follows with Amazon FSx file system types:</p> <ul> <li> <p>Amazon FSx for Lustre <code>PERSISTENT_1</code> and <code>PERSISTENT_2</code> deployment types only.</p> <p> <code>SCRATCH_1</code> and <code>SCRATCH_2</code> types are encrypted using the Amazon FSx service KMS key for your account.</p> </li> <li> <p>Amazon FSx for NetApp ONTAP</p> </li> <li> <p>Amazon FSx for OpenZFS</p> </li> <li> <p>Amazon FSx for Windows File Server</p> </li> </ul>',
            }),
          ]),
        ),
        ResourceARN: Type.Optional(
          Type.Intersect([
            ResourceARNSchema,
            Type.Any({
              description: 'The Amazon Resource Name (ARN) of the file system resource.',
            }),
          ]),
        ),
        Tags: Type.Optional(
          Type.Intersect([
            TagsSchema,
            Type.Any({
              description:
                'The tags to associate with the file system. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html">Tagging your Amazon EC2 resources</a> in the <i>Amazon EC2 User Guide</i>.',
            }),
          ]),
        ),
        WindowsConfiguration: Type.Optional(
          Type.Intersect([
            WindowsFileSystemConfigurationSchema,
            Type.Any({
              description:
                'The configuration for this Amazon FSx for Windows File Server file system.',
            }),
          ]),
        ),
        LustreConfiguration: Type.Optional(LustreFileSystemConfigurationSchema),
        AdministrativeActions: Type.Optional(
          Type.Intersect([
            Type.Ref('AdministrativeActionsSchema'),
            Type.Any({
              description:
                'A list of administrative actions for the file system that are in process or waiting to be processed. Administrative actions describe changes to the Amazon FSx system that you have initiated using the <code>UpdateFileSystem</code> operation.',
            }),
          ]),
        ),
        OntapConfiguration: Type.Optional(
          Type.Intersect([
            OntapFileSystemConfigurationSchema,
            Type.Any({
              description: 'The configuration for this Amazon FSx for NetApp ONTAP file system.',
            }),
          ]),
        ),
        FileSystemTypeVersion: Type.Optional(
          Type.Intersect([
            FileSystemTypeVersionSchema,
            Type.Any({
              description:
                'The Lustre version of the Amazon FSx for Lustre file system, either <code>2.10</code> or <code>2.12</code>.',
            }),
          ]),
        ),
        OpenZFSConfiguration: Type.Optional(
          Type.Intersect([
            OpenZFSFileSystemConfigurationSchema,
            Type.Any({
              description: 'The configuration for this Amazon FSx for OpenZFS file system.',
            }),
          ]),
        ),
      },
      { description: 'A description of a specific Amazon FSx file system.' },
    ),
    SnapshotSchema: Type.Object(
      {
        ResourceARN: Type.Optional(ResourceARNSchema),
        SnapshotId: Type.Optional(
          Type.Intersect([SnapshotIdSchema, Type.Any({ description: 'The ID of the snapshot.' })]),
        ),
        Name: Type.Optional(
          Type.Intersect([
            SnapshotNameSchema,
            Type.Any({ description: 'The name of the snapshot.' }),
          ]),
        ),
        VolumeId: Type.Optional(
          Type.Intersect([
            VolumeIdSchema,
            Type.Any({ description: 'The ID of the volume that the snapshot is of.' }),
          ]),
        ),
        CreationTime: Type.Optional(CreationTimeSchema),
        Lifecycle: Type.Optional(
          Type.Intersect([
            SnapshotLifecycleSchema,
            Type.Any({
              description:
                "<p>The lifecycle status of the snapshot.</p> <ul> <li> <p> <code>PENDING</code> - Amazon FSx hasn't started creating the snapshot.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the snapshot.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting the snapshot.</p> </li> <li> <p> <code>AVAILABLE</code> - The snapshot is fully available.</p> </li> </ul>",
            }),
          ]),
        ),
        LifecycleTransitionReason: Type.Optional(LifecycleTransitionReasonSchema),
        Tags: Type.Optional(TagsSchema),
        AdministrativeActions: Type.Optional(
          Type.Intersect([
            Type.Ref('AdministrativeActionsSchema'),
            Type.Any({
              description:
                'A list of administrative actions for the file system that are in process or waiting to be processed. Administrative actions describe changes to the Amazon FSx system.',
            }),
          ]),
        ),
      },
      { description: 'A snapshot of an Amazon FSx for OpenZFS volume.' },
    ),
    VolumeSchema: Type.Object(
      {
        CreationTime: Type.Optional(CreationTimeSchema),
        FileSystemId: Type.Optional(FileSystemIdSchema),
        Lifecycle: Type.Optional(
          Type.Intersect([
            VolumeLifecycleSchema,
            Type.Any({
              description:
                "<p>The lifecycle status of the volume.</p> <ul> <li> <p> <code>AVAILABLE</code> - The volume is fully available for use.</p> </li> <li> <p> <code>CREATED</code> - The volume has been created.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the new volume.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting an existing volume.</p> </li> <li> <p> <code>FAILED</code> - Amazon FSx was unable to create the volume.</p> </li> <li> <p> <code>MISCONFIGURED</code> - The volume is in a failed but recoverable state.</p> </li> <li> <p> <code>PENDING</code> - Amazon FSx hasn't started creating the volume.</p> </li> </ul>",
            }),
          ]),
        ),
        Name: Type.Optional(
          Type.Intersect([VolumeNameSchema, Type.Any({ description: 'The name of the volume.' })]),
        ),
        OntapConfiguration: Type.Optional(OntapVolumeConfigurationSchema),
        ResourceARN: Type.Optional(ResourceARNSchema),
        Tags: Type.Optional(TagsSchema),
        VolumeId: Type.Optional(
          Type.Intersect([
            VolumeIdSchema,
            Type.Any({ description: 'The system-generated, unique ID of the volume.' }),
          ]),
        ),
        VolumeType: Type.Optional(
          Type.Intersect([VolumeTypeSchema, Type.Any({ description: 'The type of the volume.' })]),
        ),
        LifecycleTransitionReason: Type.Optional(
          Type.Intersect([
            LifecycleTransitionReasonSchema,
            Type.Any({ description: 'The reason why the volume lifecycle status changed.' }),
          ]),
        ),
        AdministrativeActions: Type.Optional(
          Type.Intersect([
            Type.Ref('AdministrativeActionsSchema'),
            Type.Any({
              description:
                'A list of administrative actions for the volume that are in process or waiting to be processed. Administrative actions describe changes to the volume that you have initiated using the <code>UpdateVolume</code> action.',
            }),
          ]),
        ),
        OpenZFSConfiguration: Type.Optional(
          Type.Intersect([
            OpenZFSVolumeConfigurationSchema,
            Type.Any({ description: 'The configuration of an Amazon FSx for OpenZFS volume.' }),
          ]),
        ),
      },
      { description: 'Describes an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volume.' },
    ),
    AdministrativeActionSchema: Type.Object(
      {
        AdministrativeActionType: Type.Optional(AdministrativeActionTypeSchema),
        ProgressPercent: Type.Optional(
          Type.Intersect([
            ProgressPercentSchema,
            Type.Any({
              description:
                'The percentage-complete status of a <code>STORAGE_OPTIMIZATION</code> administrative action. Does not apply to any other administrative action type.',
            }),
          ]),
        ),
        RequestTime: Type.Optional(
          Type.Intersect([
            RequestTimeSchema,
            Type.Any({
              description: 'The time that the administrative action request was received.',
            }),
          ]),
        ),
        Status: Type.Optional(
          Type.Intersect([
            StatusSchema,
            Type.Any({
              description:
                '<p>Describes the status of the administrative action, as follows:</p> <ul> <li> <p> <code>FAILED</code> - Amazon FSx failed to process the administrative action successfully.</p> </li> <li> <p> <code>IN_PROGRESS</code> - Amazon FSx is processing the administrative action.</p> </li> <li> <p> <code>PENDING</code> - Amazon FSx is waiting to process the administrative action.</p> </li> <li> <p> <code>COMPLETED</code> - Amazon FSx has finished processing the administrative task.</p> </li> <li> <p> <code>UPDATED_OPTIMIZING</code> - For a storage-capacity increase update, Amazon FSx has updated the file system with the new storage capacity, and is now performing the storage-optimization process. </p> </li> </ul>',
            }),
          ]),
        ),
        TargetFileSystemValues: Type.Optional(
          Type.Intersect([
            Type.Ref('FileSystemSchema'),
            Type.Any({
              description:
                'Describes the target value for the administration action, provided in the <code>UpdateFileSystem</code> operation. Returned for <code>FILE_SYSTEM_UPDATE</code> administrative actions. ',
            }),
          ]),
        ),
        FailureDetails: Type.Optional(AdministrativeActionFailureDetailsSchema),
        TargetVolumeValues: Type.Optional(Type.Ref('VolumeSchema')),
        TargetSnapshotValues: Type.Optional(Type.Ref('SnapshotSchema')),
      },
      {
        description:
          'Describes a specific Amazon FSx administrative action for the current Windows, Lustre, or OpenZFS file system.',
      },
    ),
    AdministrativeActionsSchema: Type.Array(Type.Ref('AdministrativeActionSchema'), {
      maxItems: 50,
    }),
  },
  'AdministrativeActionsSchema',
  { ref: 'AdministrativeActions' },
)

export type AdministrativeActions = Static<typeof AdministrativeActionsSchema>

export const AdministrativeActionSchema = Type.Cyclic(
  {
    AdministrativeActionsSchema: Type.Array(Type.Ref('AdministrativeActionSchema'), {
      maxItems: 50,
    }),
    FileSystemSchema: Type.Object(
      {
        OwnerId: Type.Optional(
          Type.Intersect([
            AWSAccountIdSchema,
            Type.Any({
              description:
                'The Amazon Web Services account that created the file system. If the file system was created by a user in IAM Identity Center, the Amazon Web Services account to which the IAM user belongs is the owner.',
            }),
          ]),
        ),
        CreationTime: Type.Optional(
          Type.Intersect([
            CreationTimeSchema,
            Type.Any({
              description:
                'The time that the file system was created, in seconds (since 1970-01-01T00:00:00Z), also known as Unix time.',
            }),
          ]),
        ),
        FileSystemId: Type.Optional(
          Type.Intersect([
            FileSystemIdSchema,
            Type.Any({
              description: 'The system-generated, unique 17-digit ID of the file system.',
            }),
          ]),
        ),
        FileSystemType: Type.Optional(
          Type.Intersect([
            FileSystemTypeSchema,
            Type.Any({
              description:
                'The type of Amazon FSx file system, which can be <code>LUSTRE</code>, <code>WINDOWS</code>, <code>ONTAP</code>, or <code>OPENZFS</code>.',
            }),
          ]),
        ),
        Lifecycle: Type.Optional(
          Type.Intersect([
            FileSystemLifecycleSchema,
            Type.Any({
              description:
                '<p>The lifecycle status of the file system. The following are the possible values and what they mean:</p> <ul> <li> <p> <code>AVAILABLE</code> - The file system is in a healthy state, and is reachable and available for use.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the new file system.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting an existing file system.</p> </li> <li> <p> <code>FAILED</code> - An existing file system has experienced an unrecoverable failure. When creating a new file system, Amazon FSx was unable to create the file system.</p> </li> <li> <p> <code>MISCONFIGURED</code> - The file system is in a failed but recoverable state.</p> </li> <li> <p> <code>MISCONFIGURED_UNAVAILABLE</code> - (Amazon FSx for Windows File Server only) The file system is currently unavailable due to a change in your Active Directory configuration.</p> </li> <li> <p> <code>UPDATING</code> - The file system is undergoing a customer-initiated update.</p> </li> </ul>',
            }),
          ]),
        ),
        FailureDetails: Type.Optional(FileSystemFailureDetailsSchema),
        StorageCapacity: Type.Optional(
          Type.Intersect([
            StorageCapacitySchema,
            Type.Any({
              description: 'The storage capacity of the file system in gibibytes (GiB).',
            }),
          ]),
        ),
        StorageType: Type.Optional(
          Type.Intersect([
            StorageTypeSchema,
            Type.Any({
              description:
                'The type of storage the file system is using. If set to <code>SSD</code>, the file system uses solid state drive storage. If set to <code>HDD</code>, the file system uses hard disk drive storage. ',
            }),
          ]),
        ),
        VpcId: Type.Optional(
          Type.Intersect([
            VpcIdSchema,
            Type.Any({
              description: 'The ID of the primary virtual private cloud (VPC) for the file system.',
            }),
          ]),
        ),
        SubnetIds: Type.Optional(
          Type.Intersect([
            SubnetIdsSchema,
            Type.Any({
              description:
                "<p>Specifies the IDs of the subnets that the file system is accessible from. For the Amazon FSx Windows and ONTAP <code>MULTI_AZ_1</code> file system deployment type, there are two subnet IDs, one for the preferred file server and one for the standby file server. The preferred file server subnet identified in the <code>PreferredSubnetID</code> property. All other file systems have only one subnet ID.</p> <p>For FSx for Lustre file systems, and Single-AZ Windows file systems, this is the ID of the subnet that contains the file system's endpoint. For <code>MULTI_AZ_1</code> Windows and ONTAP file systems, the file system endpoint is available in the <code>PreferredSubnetID</code>.</p>",
            }),
          ]),
        ),
        NetworkInterfaceIds: Type.Optional(
          Type.Intersect([
            NetworkInterfaceIdsSchema,
            Type.Any({
              description:
                '<p>The IDs of the elastic network interfaces from which a specific file system is accessible. The elastic network interface is automatically created in the same virtual private cloud (VPC) that the Amazon FSx file system was created in. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html">Elastic Network Interfaces</a> in the <i>Amazon EC2 User Guide.</i> </p> <p>For an Amazon FSx for Windows File Server file system, you can have one network interface ID. For an Amazon FSx for Lustre file system, you can have more than one.</p>',
            }),
          ]),
        ),
        DNSName: Type.Optional(
          Type.Intersect([
            DNSNameSchema,
            Type.Any({ description: 'The Domain Name System (DNS) name for the file system.' }),
          ]),
        ),
        KmsKeyId: Type.Optional(
          Type.Intersect([
            KmsKeyIdSchema,
            Type.Any({
              description:
                '<p>The ID of the Key Management Service (KMS) key used to encrypt Amazon FSx file system data. Used as follows with Amazon FSx file system types:</p> <ul> <li> <p>Amazon FSx for Lustre <code>PERSISTENT_1</code> and <code>PERSISTENT_2</code> deployment types only.</p> <p> <code>SCRATCH_1</code> and <code>SCRATCH_2</code> types are encrypted using the Amazon FSx service KMS key for your account.</p> </li> <li> <p>Amazon FSx for NetApp ONTAP</p> </li> <li> <p>Amazon FSx for OpenZFS</p> </li> <li> <p>Amazon FSx for Windows File Server</p> </li> </ul>',
            }),
          ]),
        ),
        ResourceARN: Type.Optional(
          Type.Intersect([
            ResourceARNSchema,
            Type.Any({
              description: 'The Amazon Resource Name (ARN) of the file system resource.',
            }),
          ]),
        ),
        Tags: Type.Optional(
          Type.Intersect([
            TagsSchema,
            Type.Any({
              description:
                'The tags to associate with the file system. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html">Tagging your Amazon EC2 resources</a> in the <i>Amazon EC2 User Guide</i>.',
            }),
          ]),
        ),
        WindowsConfiguration: Type.Optional(
          Type.Intersect([
            WindowsFileSystemConfigurationSchema,
            Type.Any({
              description:
                'The configuration for this Amazon FSx for Windows File Server file system.',
            }),
          ]),
        ),
        LustreConfiguration: Type.Optional(LustreFileSystemConfigurationSchema),
        AdministrativeActions: Type.Optional(
          Type.Intersect([
            Type.Ref('AdministrativeActionsSchema'),
            Type.Any({
              description:
                'A list of administrative actions for the file system that are in process or waiting to be processed. Administrative actions describe changes to the Amazon FSx system that you have initiated using the <code>UpdateFileSystem</code> operation.',
            }),
          ]),
        ),
        OntapConfiguration: Type.Optional(
          Type.Intersect([
            OntapFileSystemConfigurationSchema,
            Type.Any({
              description: 'The configuration for this Amazon FSx for NetApp ONTAP file system.',
            }),
          ]),
        ),
        FileSystemTypeVersion: Type.Optional(
          Type.Intersect([
            FileSystemTypeVersionSchema,
            Type.Any({
              description:
                'The Lustre version of the Amazon FSx for Lustre file system, either <code>2.10</code> or <code>2.12</code>.',
            }),
          ]),
        ),
        OpenZFSConfiguration: Type.Optional(
          Type.Intersect([
            OpenZFSFileSystemConfigurationSchema,
            Type.Any({
              description: 'The configuration for this Amazon FSx for OpenZFS file system.',
            }),
          ]),
        ),
      },
      { description: 'A description of a specific Amazon FSx file system.' },
    ),
    SnapshotSchema: Type.Object(
      {
        ResourceARN: Type.Optional(ResourceARNSchema),
        SnapshotId: Type.Optional(
          Type.Intersect([SnapshotIdSchema, Type.Any({ description: 'The ID of the snapshot.' })]),
        ),
        Name: Type.Optional(
          Type.Intersect([
            SnapshotNameSchema,
            Type.Any({ description: 'The name of the snapshot.' }),
          ]),
        ),
        VolumeId: Type.Optional(
          Type.Intersect([
            VolumeIdSchema,
            Type.Any({ description: 'The ID of the volume that the snapshot is of.' }),
          ]),
        ),
        CreationTime: Type.Optional(CreationTimeSchema),
        Lifecycle: Type.Optional(
          Type.Intersect([
            SnapshotLifecycleSchema,
            Type.Any({
              description:
                "<p>The lifecycle status of the snapshot.</p> <ul> <li> <p> <code>PENDING</code> - Amazon FSx hasn't started creating the snapshot.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the snapshot.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting the snapshot.</p> </li> <li> <p> <code>AVAILABLE</code> - The snapshot is fully available.</p> </li> </ul>",
            }),
          ]),
        ),
        LifecycleTransitionReason: Type.Optional(LifecycleTransitionReasonSchema),
        Tags: Type.Optional(TagsSchema),
        AdministrativeActions: Type.Optional(
          Type.Intersect([
            Type.Ref('AdministrativeActionsSchema'),
            Type.Any({
              description:
                'A list of administrative actions for the file system that are in process or waiting to be processed. Administrative actions describe changes to the Amazon FSx system.',
            }),
          ]),
        ),
      },
      { description: 'A snapshot of an Amazon FSx for OpenZFS volume.' },
    ),
    VolumeSchema: Type.Object(
      {
        CreationTime: Type.Optional(CreationTimeSchema),
        FileSystemId: Type.Optional(FileSystemIdSchema),
        Lifecycle: Type.Optional(
          Type.Intersect([
            VolumeLifecycleSchema,
            Type.Any({
              description:
                "<p>The lifecycle status of the volume.</p> <ul> <li> <p> <code>AVAILABLE</code> - The volume is fully available for use.</p> </li> <li> <p> <code>CREATED</code> - The volume has been created.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the new volume.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting an existing volume.</p> </li> <li> <p> <code>FAILED</code> - Amazon FSx was unable to create the volume.</p> </li> <li> <p> <code>MISCONFIGURED</code> - The volume is in a failed but recoverable state.</p> </li> <li> <p> <code>PENDING</code> - Amazon FSx hasn't started creating the volume.</p> </li> </ul>",
            }),
          ]),
        ),
        Name: Type.Optional(
          Type.Intersect([VolumeNameSchema, Type.Any({ description: 'The name of the volume.' })]),
        ),
        OntapConfiguration: Type.Optional(OntapVolumeConfigurationSchema),
        ResourceARN: Type.Optional(ResourceARNSchema),
        Tags: Type.Optional(TagsSchema),
        VolumeId: Type.Optional(
          Type.Intersect([
            VolumeIdSchema,
            Type.Any({ description: 'The system-generated, unique ID of the volume.' }),
          ]),
        ),
        VolumeType: Type.Optional(
          Type.Intersect([VolumeTypeSchema, Type.Any({ description: 'The type of the volume.' })]),
        ),
        LifecycleTransitionReason: Type.Optional(
          Type.Intersect([
            LifecycleTransitionReasonSchema,
            Type.Any({ description: 'The reason why the volume lifecycle status changed.' }),
          ]),
        ),
        AdministrativeActions: Type.Optional(
          Type.Intersect([
            Type.Ref('AdministrativeActionsSchema'),
            Type.Any({
              description:
                'A list of administrative actions for the volume that are in process or waiting to be processed. Administrative actions describe changes to the volume that you have initiated using the <code>UpdateVolume</code> action.',
            }),
          ]),
        ),
        OpenZFSConfiguration: Type.Optional(
          Type.Intersect([
            OpenZFSVolumeConfigurationSchema,
            Type.Any({ description: 'The configuration of an Amazon FSx for OpenZFS volume.' }),
          ]),
        ),
      },
      { description: 'Describes an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volume.' },
    ),
    AdministrativeActionSchema: Type.Object(
      {
        AdministrativeActionType: Type.Optional(AdministrativeActionTypeSchema),
        ProgressPercent: Type.Optional(
          Type.Intersect([
            ProgressPercentSchema,
            Type.Any({
              description:
                'The percentage-complete status of a <code>STORAGE_OPTIMIZATION</code> administrative action. Does not apply to any other administrative action type.',
            }),
          ]),
        ),
        RequestTime: Type.Optional(
          Type.Intersect([
            RequestTimeSchema,
            Type.Any({
              description: 'The time that the administrative action request was received.',
            }),
          ]),
        ),
        Status: Type.Optional(
          Type.Intersect([
            StatusSchema,
            Type.Any({
              description:
                '<p>Describes the status of the administrative action, as follows:</p> <ul> <li> <p> <code>FAILED</code> - Amazon FSx failed to process the administrative action successfully.</p> </li> <li> <p> <code>IN_PROGRESS</code> - Amazon FSx is processing the administrative action.</p> </li> <li> <p> <code>PENDING</code> - Amazon FSx is waiting to process the administrative action.</p> </li> <li> <p> <code>COMPLETED</code> - Amazon FSx has finished processing the administrative task.</p> </li> <li> <p> <code>UPDATED_OPTIMIZING</code> - For a storage-capacity increase update, Amazon FSx has updated the file system with the new storage capacity, and is now performing the storage-optimization process. </p> </li> </ul>',
            }),
          ]),
        ),
        TargetFileSystemValues: Type.Optional(
          Type.Intersect([
            Type.Ref('FileSystemSchema'),
            Type.Any({
              description:
                'Describes the target value for the administration action, provided in the <code>UpdateFileSystem</code> operation. Returned for <code>FILE_SYSTEM_UPDATE</code> administrative actions. ',
            }),
          ]),
        ),
        FailureDetails: Type.Optional(AdministrativeActionFailureDetailsSchema),
        TargetVolumeValues: Type.Optional(Type.Ref('VolumeSchema')),
        TargetSnapshotValues: Type.Optional(Type.Ref('SnapshotSchema')),
      },
      {
        description:
          'Describes a specific Amazon FSx administrative action for the current Windows, Lustre, or OpenZFS file system.',
      },
    ),
  },
  'AdministrativeActionSchema',
  { ref: 'AdministrativeAction' },
)

export type AdministrativeAction = Static<typeof AdministrativeActionSchema>

export const VolumeSchema = Type.Cyclic(
  {
    AdministrativeActionsSchema: Type.Array(Type.Ref('AdministrativeActionSchema'), {
      maxItems: 50,
    }),
    FileSystemSchema: Type.Object(
      {
        OwnerId: Type.Optional(
          Type.Intersect([
            AWSAccountIdSchema,
            Type.Any({
              description:
                'The Amazon Web Services account that created the file system. If the file system was created by a user in IAM Identity Center, the Amazon Web Services account to which the IAM user belongs is the owner.',
            }),
          ]),
        ),
        CreationTime: Type.Optional(
          Type.Intersect([
            CreationTimeSchema,
            Type.Any({
              description:
                'The time that the file system was created, in seconds (since 1970-01-01T00:00:00Z), also known as Unix time.',
            }),
          ]),
        ),
        FileSystemId: Type.Optional(
          Type.Intersect([
            FileSystemIdSchema,
            Type.Any({
              description: 'The system-generated, unique 17-digit ID of the file system.',
            }),
          ]),
        ),
        FileSystemType: Type.Optional(
          Type.Intersect([
            FileSystemTypeSchema,
            Type.Any({
              description:
                'The type of Amazon FSx file system, which can be <code>LUSTRE</code>, <code>WINDOWS</code>, <code>ONTAP</code>, or <code>OPENZFS</code>.',
            }),
          ]),
        ),
        Lifecycle: Type.Optional(
          Type.Intersect([
            FileSystemLifecycleSchema,
            Type.Any({
              description:
                '<p>The lifecycle status of the file system. The following are the possible values and what they mean:</p> <ul> <li> <p> <code>AVAILABLE</code> - The file system is in a healthy state, and is reachable and available for use.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the new file system.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting an existing file system.</p> </li> <li> <p> <code>FAILED</code> - An existing file system has experienced an unrecoverable failure. When creating a new file system, Amazon FSx was unable to create the file system.</p> </li> <li> <p> <code>MISCONFIGURED</code> - The file system is in a failed but recoverable state.</p> </li> <li> <p> <code>MISCONFIGURED_UNAVAILABLE</code> - (Amazon FSx for Windows File Server only) The file system is currently unavailable due to a change in your Active Directory configuration.</p> </li> <li> <p> <code>UPDATING</code> - The file system is undergoing a customer-initiated update.</p> </li> </ul>',
            }),
          ]),
        ),
        FailureDetails: Type.Optional(FileSystemFailureDetailsSchema),
        StorageCapacity: Type.Optional(
          Type.Intersect([
            StorageCapacitySchema,
            Type.Any({
              description: 'The storage capacity of the file system in gibibytes (GiB).',
            }),
          ]),
        ),
        StorageType: Type.Optional(
          Type.Intersect([
            StorageTypeSchema,
            Type.Any({
              description:
                'The type of storage the file system is using. If set to <code>SSD</code>, the file system uses solid state drive storage. If set to <code>HDD</code>, the file system uses hard disk drive storage. ',
            }),
          ]),
        ),
        VpcId: Type.Optional(
          Type.Intersect([
            VpcIdSchema,
            Type.Any({
              description: 'The ID of the primary virtual private cloud (VPC) for the file system.',
            }),
          ]),
        ),
        SubnetIds: Type.Optional(
          Type.Intersect([
            SubnetIdsSchema,
            Type.Any({
              description:
                "<p>Specifies the IDs of the subnets that the file system is accessible from. For the Amazon FSx Windows and ONTAP <code>MULTI_AZ_1</code> file system deployment type, there are two subnet IDs, one for the preferred file server and one for the standby file server. The preferred file server subnet identified in the <code>PreferredSubnetID</code> property. All other file systems have only one subnet ID.</p> <p>For FSx for Lustre file systems, and Single-AZ Windows file systems, this is the ID of the subnet that contains the file system's endpoint. For <code>MULTI_AZ_1</code> Windows and ONTAP file systems, the file system endpoint is available in the <code>PreferredSubnetID</code>.</p>",
            }),
          ]),
        ),
        NetworkInterfaceIds: Type.Optional(
          Type.Intersect([
            NetworkInterfaceIdsSchema,
            Type.Any({
              description:
                '<p>The IDs of the elastic network interfaces from which a specific file system is accessible. The elastic network interface is automatically created in the same virtual private cloud (VPC) that the Amazon FSx file system was created in. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html">Elastic Network Interfaces</a> in the <i>Amazon EC2 User Guide.</i> </p> <p>For an Amazon FSx for Windows File Server file system, you can have one network interface ID. For an Amazon FSx for Lustre file system, you can have more than one.</p>',
            }),
          ]),
        ),
        DNSName: Type.Optional(
          Type.Intersect([
            DNSNameSchema,
            Type.Any({ description: 'The Domain Name System (DNS) name for the file system.' }),
          ]),
        ),
        KmsKeyId: Type.Optional(
          Type.Intersect([
            KmsKeyIdSchema,
            Type.Any({
              description:
                '<p>The ID of the Key Management Service (KMS) key used to encrypt Amazon FSx file system data. Used as follows with Amazon FSx file system types:</p> <ul> <li> <p>Amazon FSx for Lustre <code>PERSISTENT_1</code> and <code>PERSISTENT_2</code> deployment types only.</p> <p> <code>SCRATCH_1</code> and <code>SCRATCH_2</code> types are encrypted using the Amazon FSx service KMS key for your account.</p> </li> <li> <p>Amazon FSx for NetApp ONTAP</p> </li> <li> <p>Amazon FSx for OpenZFS</p> </li> <li> <p>Amazon FSx for Windows File Server</p> </li> </ul>',
            }),
          ]),
        ),
        ResourceARN: Type.Optional(
          Type.Intersect([
            ResourceARNSchema,
            Type.Any({
              description: 'The Amazon Resource Name (ARN) of the file system resource.',
            }),
          ]),
        ),
        Tags: Type.Optional(
          Type.Intersect([
            TagsSchema,
            Type.Any({
              description:
                'The tags to associate with the file system. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html">Tagging your Amazon EC2 resources</a> in the <i>Amazon EC2 User Guide</i>.',
            }),
          ]),
        ),
        WindowsConfiguration: Type.Optional(
          Type.Intersect([
            WindowsFileSystemConfigurationSchema,
            Type.Any({
              description:
                'The configuration for this Amazon FSx for Windows File Server file system.',
            }),
          ]),
        ),
        LustreConfiguration: Type.Optional(LustreFileSystemConfigurationSchema),
        AdministrativeActions: Type.Optional(
          Type.Intersect([
            Type.Ref('AdministrativeActionsSchema'),
            Type.Any({
              description:
                'A list of administrative actions for the file system that are in process or waiting to be processed. Administrative actions describe changes to the Amazon FSx system that you have initiated using the <code>UpdateFileSystem</code> operation.',
            }),
          ]),
        ),
        OntapConfiguration: Type.Optional(
          Type.Intersect([
            OntapFileSystemConfigurationSchema,
            Type.Any({
              description: 'The configuration for this Amazon FSx for NetApp ONTAP file system.',
            }),
          ]),
        ),
        FileSystemTypeVersion: Type.Optional(
          Type.Intersect([
            FileSystemTypeVersionSchema,
            Type.Any({
              description:
                'The Lustre version of the Amazon FSx for Lustre file system, either <code>2.10</code> or <code>2.12</code>.',
            }),
          ]),
        ),
        OpenZFSConfiguration: Type.Optional(
          Type.Intersect([
            OpenZFSFileSystemConfigurationSchema,
            Type.Any({
              description: 'The configuration for this Amazon FSx for OpenZFS file system.',
            }),
          ]),
        ),
      },
      { description: 'A description of a specific Amazon FSx file system.' },
    ),
    SnapshotSchema: Type.Object(
      {
        ResourceARN: Type.Optional(ResourceARNSchema),
        SnapshotId: Type.Optional(
          Type.Intersect([SnapshotIdSchema, Type.Any({ description: 'The ID of the snapshot.' })]),
        ),
        Name: Type.Optional(
          Type.Intersect([
            SnapshotNameSchema,
            Type.Any({ description: 'The name of the snapshot.' }),
          ]),
        ),
        VolumeId: Type.Optional(
          Type.Intersect([
            VolumeIdSchema,
            Type.Any({ description: 'The ID of the volume that the snapshot is of.' }),
          ]),
        ),
        CreationTime: Type.Optional(CreationTimeSchema),
        Lifecycle: Type.Optional(
          Type.Intersect([
            SnapshotLifecycleSchema,
            Type.Any({
              description:
                "<p>The lifecycle status of the snapshot.</p> <ul> <li> <p> <code>PENDING</code> - Amazon FSx hasn't started creating the snapshot.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the snapshot.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting the snapshot.</p> </li> <li> <p> <code>AVAILABLE</code> - The snapshot is fully available.</p> </li> </ul>",
            }),
          ]),
        ),
        LifecycleTransitionReason: Type.Optional(LifecycleTransitionReasonSchema),
        Tags: Type.Optional(TagsSchema),
        AdministrativeActions: Type.Optional(
          Type.Intersect([
            Type.Ref('AdministrativeActionsSchema'),
            Type.Any({
              description:
                'A list of administrative actions for the file system that are in process or waiting to be processed. Administrative actions describe changes to the Amazon FSx system.',
            }),
          ]),
        ),
      },
      { description: 'A snapshot of an Amazon FSx for OpenZFS volume.' },
    ),
    AdministrativeActionSchema: Type.Object(
      {
        AdministrativeActionType: Type.Optional(AdministrativeActionTypeSchema),
        ProgressPercent: Type.Optional(
          Type.Intersect([
            ProgressPercentSchema,
            Type.Any({
              description:
                'The percentage-complete status of a <code>STORAGE_OPTIMIZATION</code> administrative action. Does not apply to any other administrative action type.',
            }),
          ]),
        ),
        RequestTime: Type.Optional(
          Type.Intersect([
            RequestTimeSchema,
            Type.Any({
              description: 'The time that the administrative action request was received.',
            }),
          ]),
        ),
        Status: Type.Optional(
          Type.Intersect([
            StatusSchema,
            Type.Any({
              description:
                '<p>Describes the status of the administrative action, as follows:</p> <ul> <li> <p> <code>FAILED</code> - Amazon FSx failed to process the administrative action successfully.</p> </li> <li> <p> <code>IN_PROGRESS</code> - Amazon FSx is processing the administrative action.</p> </li> <li> <p> <code>PENDING</code> - Amazon FSx is waiting to process the administrative action.</p> </li> <li> <p> <code>COMPLETED</code> - Amazon FSx has finished processing the administrative task.</p> </li> <li> <p> <code>UPDATED_OPTIMIZING</code> - For a storage-capacity increase update, Amazon FSx has updated the file system with the new storage capacity, and is now performing the storage-optimization process. </p> </li> </ul>',
            }),
          ]),
        ),
        TargetFileSystemValues: Type.Optional(
          Type.Intersect([
            Type.Ref('FileSystemSchema'),
            Type.Any({
              description:
                'Describes the target value for the administration action, provided in the <code>UpdateFileSystem</code> operation. Returned for <code>FILE_SYSTEM_UPDATE</code> administrative actions. ',
            }),
          ]),
        ),
        FailureDetails: Type.Optional(AdministrativeActionFailureDetailsSchema),
        TargetVolumeValues: Type.Optional(Type.Ref('VolumeSchema')),
        TargetSnapshotValues: Type.Optional(Type.Ref('SnapshotSchema')),
      },
      {
        description:
          'Describes a specific Amazon FSx administrative action for the current Windows, Lustre, or OpenZFS file system.',
      },
    ),
    VolumeSchema: Type.Object(
      {
        CreationTime: Type.Optional(CreationTimeSchema),
        FileSystemId: Type.Optional(FileSystemIdSchema),
        Lifecycle: Type.Optional(
          Type.Intersect([
            VolumeLifecycleSchema,
            Type.Any({
              description:
                "<p>The lifecycle status of the volume.</p> <ul> <li> <p> <code>AVAILABLE</code> - The volume is fully available for use.</p> </li> <li> <p> <code>CREATED</code> - The volume has been created.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the new volume.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting an existing volume.</p> </li> <li> <p> <code>FAILED</code> - Amazon FSx was unable to create the volume.</p> </li> <li> <p> <code>MISCONFIGURED</code> - The volume is in a failed but recoverable state.</p> </li> <li> <p> <code>PENDING</code> - Amazon FSx hasn't started creating the volume.</p> </li> </ul>",
            }),
          ]),
        ),
        Name: Type.Optional(
          Type.Intersect([VolumeNameSchema, Type.Any({ description: 'The name of the volume.' })]),
        ),
        OntapConfiguration: Type.Optional(OntapVolumeConfigurationSchema),
        ResourceARN: Type.Optional(ResourceARNSchema),
        Tags: Type.Optional(TagsSchema),
        VolumeId: Type.Optional(
          Type.Intersect([
            VolumeIdSchema,
            Type.Any({ description: 'The system-generated, unique ID of the volume.' }),
          ]),
        ),
        VolumeType: Type.Optional(
          Type.Intersect([VolumeTypeSchema, Type.Any({ description: 'The type of the volume.' })]),
        ),
        LifecycleTransitionReason: Type.Optional(
          Type.Intersect([
            LifecycleTransitionReasonSchema,
            Type.Any({ description: 'The reason why the volume lifecycle status changed.' }),
          ]),
        ),
        AdministrativeActions: Type.Optional(
          Type.Intersect([
            Type.Ref('AdministrativeActionsSchema'),
            Type.Any({
              description:
                'A list of administrative actions for the volume that are in process or waiting to be processed. Administrative actions describe changes to the volume that you have initiated using the <code>UpdateVolume</code> action.',
            }),
          ]),
        ),
        OpenZFSConfiguration: Type.Optional(
          Type.Intersect([
            OpenZFSVolumeConfigurationSchema,
            Type.Any({ description: 'The configuration of an Amazon FSx for OpenZFS volume.' }),
          ]),
        ),
      },
      { description: 'Describes an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volume.' },
    ),
  },
  'VolumeSchema',
  { ref: 'Volume' },
)

export type Volume = Static<typeof VolumeSchema>

export const SnapshotSchema = Type.Cyclic(
  {
    AdministrativeActionsSchema: Type.Array(Type.Ref('AdministrativeActionSchema'), {
      maxItems: 50,
    }),
    FileSystemSchema: Type.Object(
      {
        OwnerId: Type.Optional(
          Type.Intersect([
            AWSAccountIdSchema,
            Type.Any({
              description:
                'The Amazon Web Services account that created the file system. If the file system was created by a user in IAM Identity Center, the Amazon Web Services account to which the IAM user belongs is the owner.',
            }),
          ]),
        ),
        CreationTime: Type.Optional(
          Type.Intersect([
            CreationTimeSchema,
            Type.Any({
              description:
                'The time that the file system was created, in seconds (since 1970-01-01T00:00:00Z), also known as Unix time.',
            }),
          ]),
        ),
        FileSystemId: Type.Optional(
          Type.Intersect([
            FileSystemIdSchema,
            Type.Any({
              description: 'The system-generated, unique 17-digit ID of the file system.',
            }),
          ]),
        ),
        FileSystemType: Type.Optional(
          Type.Intersect([
            FileSystemTypeSchema,
            Type.Any({
              description:
                'The type of Amazon FSx file system, which can be <code>LUSTRE</code>, <code>WINDOWS</code>, <code>ONTAP</code>, or <code>OPENZFS</code>.',
            }),
          ]),
        ),
        Lifecycle: Type.Optional(
          Type.Intersect([
            FileSystemLifecycleSchema,
            Type.Any({
              description:
                '<p>The lifecycle status of the file system. The following are the possible values and what they mean:</p> <ul> <li> <p> <code>AVAILABLE</code> - The file system is in a healthy state, and is reachable and available for use.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the new file system.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting an existing file system.</p> </li> <li> <p> <code>FAILED</code> - An existing file system has experienced an unrecoverable failure. When creating a new file system, Amazon FSx was unable to create the file system.</p> </li> <li> <p> <code>MISCONFIGURED</code> - The file system is in a failed but recoverable state.</p> </li> <li> <p> <code>MISCONFIGURED_UNAVAILABLE</code> - (Amazon FSx for Windows File Server only) The file system is currently unavailable due to a change in your Active Directory configuration.</p> </li> <li> <p> <code>UPDATING</code> - The file system is undergoing a customer-initiated update.</p> </li> </ul>',
            }),
          ]),
        ),
        FailureDetails: Type.Optional(FileSystemFailureDetailsSchema),
        StorageCapacity: Type.Optional(
          Type.Intersect([
            StorageCapacitySchema,
            Type.Any({
              description: 'The storage capacity of the file system in gibibytes (GiB).',
            }),
          ]),
        ),
        StorageType: Type.Optional(
          Type.Intersect([
            StorageTypeSchema,
            Type.Any({
              description:
                'The type of storage the file system is using. If set to <code>SSD</code>, the file system uses solid state drive storage. If set to <code>HDD</code>, the file system uses hard disk drive storage. ',
            }),
          ]),
        ),
        VpcId: Type.Optional(
          Type.Intersect([
            VpcIdSchema,
            Type.Any({
              description: 'The ID of the primary virtual private cloud (VPC) for the file system.',
            }),
          ]),
        ),
        SubnetIds: Type.Optional(
          Type.Intersect([
            SubnetIdsSchema,
            Type.Any({
              description:
                "<p>Specifies the IDs of the subnets that the file system is accessible from. For the Amazon FSx Windows and ONTAP <code>MULTI_AZ_1</code> file system deployment type, there are two subnet IDs, one for the preferred file server and one for the standby file server. The preferred file server subnet identified in the <code>PreferredSubnetID</code> property. All other file systems have only one subnet ID.</p> <p>For FSx for Lustre file systems, and Single-AZ Windows file systems, this is the ID of the subnet that contains the file system's endpoint. For <code>MULTI_AZ_1</code> Windows and ONTAP file systems, the file system endpoint is available in the <code>PreferredSubnetID</code>.</p>",
            }),
          ]),
        ),
        NetworkInterfaceIds: Type.Optional(
          Type.Intersect([
            NetworkInterfaceIdsSchema,
            Type.Any({
              description:
                '<p>The IDs of the elastic network interfaces from which a specific file system is accessible. The elastic network interface is automatically created in the same virtual private cloud (VPC) that the Amazon FSx file system was created in. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html">Elastic Network Interfaces</a> in the <i>Amazon EC2 User Guide.</i> </p> <p>For an Amazon FSx for Windows File Server file system, you can have one network interface ID. For an Amazon FSx for Lustre file system, you can have more than one.</p>',
            }),
          ]),
        ),
        DNSName: Type.Optional(
          Type.Intersect([
            DNSNameSchema,
            Type.Any({ description: 'The Domain Name System (DNS) name for the file system.' }),
          ]),
        ),
        KmsKeyId: Type.Optional(
          Type.Intersect([
            KmsKeyIdSchema,
            Type.Any({
              description:
                '<p>The ID of the Key Management Service (KMS) key used to encrypt Amazon FSx file system data. Used as follows with Amazon FSx file system types:</p> <ul> <li> <p>Amazon FSx for Lustre <code>PERSISTENT_1</code> and <code>PERSISTENT_2</code> deployment types only.</p> <p> <code>SCRATCH_1</code> and <code>SCRATCH_2</code> types are encrypted using the Amazon FSx service KMS key for your account.</p> </li> <li> <p>Amazon FSx for NetApp ONTAP</p> </li> <li> <p>Amazon FSx for OpenZFS</p> </li> <li> <p>Amazon FSx for Windows File Server</p> </li> </ul>',
            }),
          ]),
        ),
        ResourceARN: Type.Optional(
          Type.Intersect([
            ResourceARNSchema,
            Type.Any({
              description: 'The Amazon Resource Name (ARN) of the file system resource.',
            }),
          ]),
        ),
        Tags: Type.Optional(
          Type.Intersect([
            TagsSchema,
            Type.Any({
              description:
                'The tags to associate with the file system. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html">Tagging your Amazon EC2 resources</a> in the <i>Amazon EC2 User Guide</i>.',
            }),
          ]),
        ),
        WindowsConfiguration: Type.Optional(
          Type.Intersect([
            WindowsFileSystemConfigurationSchema,
            Type.Any({
              description:
                'The configuration for this Amazon FSx for Windows File Server file system.',
            }),
          ]),
        ),
        LustreConfiguration: Type.Optional(LustreFileSystemConfigurationSchema),
        AdministrativeActions: Type.Optional(
          Type.Intersect([
            Type.Ref('AdministrativeActionsSchema'),
            Type.Any({
              description:
                'A list of administrative actions for the file system that are in process or waiting to be processed. Administrative actions describe changes to the Amazon FSx system that you have initiated using the <code>UpdateFileSystem</code> operation.',
            }),
          ]),
        ),
        OntapConfiguration: Type.Optional(
          Type.Intersect([
            OntapFileSystemConfigurationSchema,
            Type.Any({
              description: 'The configuration for this Amazon FSx for NetApp ONTAP file system.',
            }),
          ]),
        ),
        FileSystemTypeVersion: Type.Optional(
          Type.Intersect([
            FileSystemTypeVersionSchema,
            Type.Any({
              description:
                'The Lustre version of the Amazon FSx for Lustre file system, either <code>2.10</code> or <code>2.12</code>.',
            }),
          ]),
        ),
        OpenZFSConfiguration: Type.Optional(
          Type.Intersect([
            OpenZFSFileSystemConfigurationSchema,
            Type.Any({
              description: 'The configuration for this Amazon FSx for OpenZFS file system.',
            }),
          ]),
        ),
      },
      { description: 'A description of a specific Amazon FSx file system.' },
    ),
    VolumeSchema: Type.Object(
      {
        CreationTime: Type.Optional(CreationTimeSchema),
        FileSystemId: Type.Optional(FileSystemIdSchema),
        Lifecycle: Type.Optional(
          Type.Intersect([
            VolumeLifecycleSchema,
            Type.Any({
              description:
                "<p>The lifecycle status of the volume.</p> <ul> <li> <p> <code>AVAILABLE</code> - The volume is fully available for use.</p> </li> <li> <p> <code>CREATED</code> - The volume has been created.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the new volume.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting an existing volume.</p> </li> <li> <p> <code>FAILED</code> - Amazon FSx was unable to create the volume.</p> </li> <li> <p> <code>MISCONFIGURED</code> - The volume is in a failed but recoverable state.</p> </li> <li> <p> <code>PENDING</code> - Amazon FSx hasn't started creating the volume.</p> </li> </ul>",
            }),
          ]),
        ),
        Name: Type.Optional(
          Type.Intersect([VolumeNameSchema, Type.Any({ description: 'The name of the volume.' })]),
        ),
        OntapConfiguration: Type.Optional(OntapVolumeConfigurationSchema),
        ResourceARN: Type.Optional(ResourceARNSchema),
        Tags: Type.Optional(TagsSchema),
        VolumeId: Type.Optional(
          Type.Intersect([
            VolumeIdSchema,
            Type.Any({ description: 'The system-generated, unique ID of the volume.' }),
          ]),
        ),
        VolumeType: Type.Optional(
          Type.Intersect([VolumeTypeSchema, Type.Any({ description: 'The type of the volume.' })]),
        ),
        LifecycleTransitionReason: Type.Optional(
          Type.Intersect([
            LifecycleTransitionReasonSchema,
            Type.Any({ description: 'The reason why the volume lifecycle status changed.' }),
          ]),
        ),
        AdministrativeActions: Type.Optional(
          Type.Intersect([
            Type.Ref('AdministrativeActionsSchema'),
            Type.Any({
              description:
                'A list of administrative actions for the volume that are in process or waiting to be processed. Administrative actions describe changes to the volume that you have initiated using the <code>UpdateVolume</code> action.',
            }),
          ]),
        ),
        OpenZFSConfiguration: Type.Optional(
          Type.Intersect([
            OpenZFSVolumeConfigurationSchema,
            Type.Any({ description: 'The configuration of an Amazon FSx for OpenZFS volume.' }),
          ]),
        ),
      },
      { description: 'Describes an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volume.' },
    ),
    AdministrativeActionSchema: Type.Object(
      {
        AdministrativeActionType: Type.Optional(AdministrativeActionTypeSchema),
        ProgressPercent: Type.Optional(
          Type.Intersect([
            ProgressPercentSchema,
            Type.Any({
              description:
                'The percentage-complete status of a <code>STORAGE_OPTIMIZATION</code> administrative action. Does not apply to any other administrative action type.',
            }),
          ]),
        ),
        RequestTime: Type.Optional(
          Type.Intersect([
            RequestTimeSchema,
            Type.Any({
              description: 'The time that the administrative action request was received.',
            }),
          ]),
        ),
        Status: Type.Optional(
          Type.Intersect([
            StatusSchema,
            Type.Any({
              description:
                '<p>Describes the status of the administrative action, as follows:</p> <ul> <li> <p> <code>FAILED</code> - Amazon FSx failed to process the administrative action successfully.</p> </li> <li> <p> <code>IN_PROGRESS</code> - Amazon FSx is processing the administrative action.</p> </li> <li> <p> <code>PENDING</code> - Amazon FSx is waiting to process the administrative action.</p> </li> <li> <p> <code>COMPLETED</code> - Amazon FSx has finished processing the administrative task.</p> </li> <li> <p> <code>UPDATED_OPTIMIZING</code> - For a storage-capacity increase update, Amazon FSx has updated the file system with the new storage capacity, and is now performing the storage-optimization process. </p> </li> </ul>',
            }),
          ]),
        ),
        TargetFileSystemValues: Type.Optional(
          Type.Intersect([
            Type.Ref('FileSystemSchema'),
            Type.Any({
              description:
                'Describes the target value for the administration action, provided in the <code>UpdateFileSystem</code> operation. Returned for <code>FILE_SYSTEM_UPDATE</code> administrative actions. ',
            }),
          ]),
        ),
        FailureDetails: Type.Optional(AdministrativeActionFailureDetailsSchema),
        TargetVolumeValues: Type.Optional(Type.Ref('VolumeSchema')),
        TargetSnapshotValues: Type.Optional(Type.Ref('SnapshotSchema')),
      },
      {
        description:
          'Describes a specific Amazon FSx administrative action for the current Windows, Lustre, or OpenZFS file system.',
      },
    ),
    SnapshotSchema: Type.Object(
      {
        ResourceARN: Type.Optional(ResourceARNSchema),
        SnapshotId: Type.Optional(
          Type.Intersect([SnapshotIdSchema, Type.Any({ description: 'The ID of the snapshot.' })]),
        ),
        Name: Type.Optional(
          Type.Intersect([
            SnapshotNameSchema,
            Type.Any({ description: 'The name of the snapshot.' }),
          ]),
        ),
        VolumeId: Type.Optional(
          Type.Intersect([
            VolumeIdSchema,
            Type.Any({ description: 'The ID of the volume that the snapshot is of.' }),
          ]),
        ),
        CreationTime: Type.Optional(CreationTimeSchema),
        Lifecycle: Type.Optional(
          Type.Intersect([
            SnapshotLifecycleSchema,
            Type.Any({
              description:
                "<p>The lifecycle status of the snapshot.</p> <ul> <li> <p> <code>PENDING</code> - Amazon FSx hasn't started creating the snapshot.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the snapshot.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting the snapshot.</p> </li> <li> <p> <code>AVAILABLE</code> - The snapshot is fully available.</p> </li> </ul>",
            }),
          ]),
        ),
        LifecycleTransitionReason: Type.Optional(LifecycleTransitionReasonSchema),
        Tags: Type.Optional(TagsSchema),
        AdministrativeActions: Type.Optional(
          Type.Intersect([
            Type.Ref('AdministrativeActionsSchema'),
            Type.Any({
              description:
                'A list of administrative actions for the file system that are in process or waiting to be processed. Administrative actions describe changes to the Amazon FSx system.',
            }),
          ]),
        ),
      },
      { description: 'A snapshot of an Amazon FSx for OpenZFS volume.' },
    ),
  },
  'SnapshotSchema',
  { ref: 'Snapshot' },
)

export type Snapshot = Static<typeof SnapshotSchema>

export const ActiveDirectoryBackupAttributesSchema = Type.Object(
  {
    DomainName: Type.Optional(
      Type.Intersect([
        ActiveDirectoryFullyQualifiedNameSchema,
        Type.Any({
          description:
            'The fully qualified domain name of the self-managed Active Directory directory.',
        }),
      ]),
    ),
    ActiveDirectoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({
          description:
            'The ID of the Amazon Web Services Managed Microsoft Active Directory instance to which the file system is joined.',
        }),
      ]),
    ),
    ResourceARN: Type.Optional(ResourceARNSchema),
  },
  {
    ref: 'ActiveDirectoryBackupAttributes',
    description:
      'The Microsoft Active Directory attributes of the Amazon FSx for Windows File Server file system.',
  },
)

export type ActiveDirectoryBackupAttributes = Static<typeof ActiveDirectoryBackupAttributesSchema>

export const RegionSchema = Type.String({
  ref: 'Region',
  pattern: '^[a-z0-9-]{1,20}$',
  minLength: 1,
  maxLength: 20,
})

export type Region = Static<typeof RegionSchema>

export const ResourceTypeSchema = Type.Union(
  [Type.Literal('FILE_SYSTEM'), Type.Literal('VOLUME')],
  { ref: 'ResourceType' },
)

export type ResourceType = Static<typeof ResourceTypeSchema>

export const BackupSchema = Type.Object(
  {
    BackupId: Type.Intersect([BackupIdSchema, Type.Any({ description: 'The ID of the backup.' })]),
    Lifecycle: Type.Intersect([
      BackupLifecycleSchema,
      Type.Any({
        description:
          "<p>The lifecycle status of the backup.</p> <ul> <li> <p> <code>AVAILABLE</code> - The backup is fully available.</p> </li> <li> <p> <code>PENDING</code> - For user-initiated backups on Lustre file systems only; Amazon FSx hasn't started creating the backup.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the backup.</p> </li> <li> <p> <code>TRANSFERRING</code> - For user-initiated backups on Lustre file systems only; Amazon FSx is transferring the backup to Amazon S3.</p> </li> <li> <p> <code>COPYING</code> - Amazon FSx is copying the backup.</p> </li> <li> <p> <code>DELETED</code> - Amazon FSx deleted the backup and it's no longer available.</p> </li> <li> <p> <code>FAILED</code> - Amazon FSx couldn't finish the backup.</p> </li> </ul>",
      }),
    ]),
    FailureDetails: Type.Optional(
      Type.Intersect([
        BackupFailureDetailsSchema,
        Type.Any({
          description: 'Details explaining any failures that occurred when creating a backup.',
        }),
      ]),
    ),
    Type: Type.Intersect([
      BackupTypeSchema,
      Type.Any({ description: 'The type of the file-system backup.' }),
    ]),
    ProgressPercent: Type.Optional(ProgressPercentSchema),
    CreationTime: Type.Intersect([
      CreationTimeSchema,
      Type.Any({ description: 'The time when a particular backup was created.' }),
    ]),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            "The ID of the Key Management Service (KMS) key used to encrypt the backup of the Amazon FSx file system's data at rest. ",
        }),
      ]),
    ),
    ResourceARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the backup resource.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'The tags associated with a particular file system.' }),
      ]),
    ),
    FileSystem: Type.Intersect([
      FileSystemSchema,
      Type.Any({
        description:
          'The metadata of the file system associated with the backup. This metadata is persisted even if the file system is deleted.',
      }),
    ]),
    DirectoryInformation: Type.Optional(
      Type.Intersect([
        ActiveDirectoryBackupAttributesSchema,
        Type.Any({
          description:
            'The configuration of the self-managed Microsoft Active Directory directory to which the Windows File Server instance is joined.',
        }),
      ]),
    ),
    OwnerId: Type.Optional(AWSAccountIdSchema),
    SourceBackupId: Type.Optional(BackupIdSchema),
    SourceBackupRegion: Type.Optional(
      Type.Intersect([
        RegionSchema,
        Type.Any({
          description:
            'The source Region of the backup. Specifies the Region from where this backup is copied.',
        }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({ description: "Specifies the resource type that's backed up." }),
      ]),
    ),
    Volume: Type.Optional(VolumeSchema),
  },
  {
    ref: 'Backup',
    description:
      'A backup of an Amazon FSx for Windows File Server, Amazon FSx for Lustre file system, Amazon FSx for NetApp ONTAP volume, or Amazon FSx for OpenZFS file system.',
  },
)

export type Backup = Static<typeof BackupSchema>

export const CopyBackupResponseSchema = Type.Object(
  { Backup: Type.Optional(BackupSchema) },
  {
    ref: 'CopyBackupResponse',
    examples: [
      {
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
    ],
  },
)

export type CopyBackupResponse = Static<typeof CopyBackupResponseSchema>

export const SourceBackupIdSchema = Type.String({
  ref: 'SourceBackupId',
  pattern: '^(backup-[0-9a-f]{8,})$',
  minLength: 12,
  maxLength: 128,
})

export type SourceBackupId = Static<typeof SourceBackupIdSchema>

export const CopyBackupRequestSchema = Type.Object(
  {
    ClientRequestToken: Type.Optional(ClientRequestTokenSchema),
    SourceBackupId: Type.Intersect([
      SourceBackupIdSchema,
      Type.Any({
        description:
          "The ID of the source backup. Specifies the ID of the backup that's being copied.",
      }),
    ]),
    SourceRegion: Type.Optional(
      Type.Intersect([
        RegionSchema,
        Type.Any({
          description:
            "The source Amazon Web Services Region of the backup. Specifies the Amazon Web Services Region from which the backup is being copied. The source and destination Regions must be in the same Amazon Web Services partition. If you don't specify a Region, <code>SourceRegion</code> defaults to the Region where the request is sent from (in-Region copy).",
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(KmsKeyIdSchema),
    CopyTags: Type.Optional(
      Type.Intersect([
        FlagSchema,
        Type.Any({
          description:
            "<p>A Boolean flag indicating whether tags from the source backup should be copied to the backup copy. This value defaults to <code>false</code>.</p> <p>If you set <code>CopyTags</code> to <code>true</code> and the source backup has existing tags, you can use the <code>Tags</code> parameter to create new tags, provided that the sum of the source backup tags and the new tags doesn't exceed 50. Both sets of tags are merged. If there are tag conflicts (for example, two tags with the same key but different values), the tags created with the <code>Tags</code> parameter take precedence.</p>",
        }),
      ]),
    ),
    Tags: Type.Optional(TagsSchema),
  },
  { ref: 'CopyBackupRequest' },
)

export type CopyBackupRequest = Static<typeof CopyBackupRequestSchema>

export const BackupNotFoundSchema = Type.Any({ ref: 'BackupNotFound' })

export type BackupNotFound = Static<typeof BackupNotFoundSchema>

export const ServiceLimitExceededSchema = Type.Any({ ref: 'ServiceLimitExceeded' })

export type ServiceLimitExceeded = Static<typeof ServiceLimitExceededSchema>

export const IncompatibleParameterErrorSchema = Type.Any({ ref: 'IncompatibleParameterError' })

export type IncompatibleParameterError = Static<typeof IncompatibleParameterErrorSchema>

export const InvalidSourceKmsKeySchema = Type.Any({ ref: 'InvalidSourceKmsKey' })

export type InvalidSourceKmsKey = Static<typeof InvalidSourceKmsKeySchema>

export const InvalidDestinationKmsKeySchema = Type.Any({ ref: 'InvalidDestinationKmsKey' })

export type InvalidDestinationKmsKey = Static<typeof InvalidDestinationKmsKeySchema>

export const InvalidRegionSchema = Type.Any({ ref: 'InvalidRegion' })

export type InvalidRegion = Static<typeof InvalidRegionSchema>

export const SourceBackupUnavailableSchema = Type.Any({ ref: 'SourceBackupUnavailable' })

export type SourceBackupUnavailable = Static<typeof SourceBackupUnavailableSchema>

export const IncompatibleRegionForMultiAZSchema = Type.Any({ ref: 'IncompatibleRegionForMultiAZ' })

export type IncompatibleRegionForMultiAZ = Static<typeof IncompatibleRegionForMultiAZSchema>

export const CreateBackupResponseSchema = Type.Object(
  {
    Backup: Type.Optional(
      Type.Intersect([BackupSchema, Type.Any({ description: 'A description of the backup.' })]),
    ),
  },
  {
    ref: 'CreateBackupResponse',
    description: 'The response object for the <code>CreateBackup</code> operation.',
    examples: [
      {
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
    ],
  },
)

export type CreateBackupResponse = Static<typeof CreateBackupResponseSchema>

export const CreateBackupRequestSchema = Type.Object(
  {
    FileSystemId: Type.Optional(
      Type.Intersect([
        FileSystemIdSchema,
        Type.Any({ description: 'The ID of the file system to back up.' }),
      ]),
    ),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            '(Optional) A string of up to 63 ASCII characters that Amazon FSx uses to ensure idempotent creation. This string is automatically filled on your behalf when you use the Command Line Interface (CLI) or an Amazon Web Services SDK.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '(Optional) The tags to apply to the backup at backup creation. The key value of the <code>Name</code> tag appears in the console as the backup name. If you have set <code>CopyTagsToBackups</code> to <code>true</code>, and you specify one or more tags using the <code>CreateBackup</code> operation, no existing file system tags are copied from the file system to the backup.',
        }),
      ]),
    ),
    VolumeId: Type.Optional(
      Type.Intersect([
        VolumeIdSchema,
        Type.Any({ description: '(Optional) The ID of the FSx for ONTAP volume to back up.' }),
      ]),
    ),
  },
  {
    ref: 'CreateBackupRequest',
    description: 'The request object for the <code>CreateBackup</code> operation.',
  },
)

export type CreateBackupRequest = Static<typeof CreateBackupRequestSchema>

export const VolumeNotFoundSchema = Type.Any({ ref: 'VolumeNotFound' })

export type VolumeNotFound = Static<typeof VolumeNotFoundSchema>

export const BackupInProgressSchema = Type.Any({ ref: 'BackupInProgress' })

export type BackupInProgress = Static<typeof BackupInProgressSchema>

export const DataRepositoryAssociationIdSchema = Type.String({
  ref: 'DataRepositoryAssociationId',
  pattern: '^(dra-[0-9a-f]{8,})$',
  minLength: 13,
  maxLength: 23,
})

export type DataRepositoryAssociationId = Static<typeof DataRepositoryAssociationIdSchema>

export const NamespaceSchema = Type.String({
  ref: 'Namespace',
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,4096}$',
  minLength: 1,
  maxLength: 4096,
})

export type Namespace = Static<typeof NamespaceSchema>

export const BatchImportMetaDataOnCreateSchema = Type.Boolean({
  ref: 'BatchImportMetaDataOnCreate',
})

export type BatchImportMetaDataOnCreate = Static<typeof BatchImportMetaDataOnCreateSchema>

export const EventTypeSchema = Type.Union(
  [Type.Literal('NEW'), Type.Literal('CHANGED'), Type.Literal('DELETED')],
  { ref: 'EventType' },
)

export type EventType = Static<typeof EventTypeSchema>

export const EventTypesSchema = Type.Array(EventTypeSchema, { ref: 'EventTypes', maxItems: 3 })

export type EventTypes = Static<typeof EventTypesSchema>

export const AutoImportPolicySchema = Type.Object(
  {
    Events: Type.Optional(
      Type.Intersect([
        EventTypesSchema,
        Type.Any({
          description:
            '<p>The <code>AutoImportPolicy</code> can have the following event values:</p> <ul> <li> <p> <code>NEW</code> - Amazon FSx automatically imports metadata of files added to the linked S3 bucket that do not currently exist in the FSx file system.</p> </li> <li> <p> <code>CHANGED</code> - Amazon FSx automatically updates file metadata and invalidates existing file content on the file system as files change in the data repository.</p> </li> <li> <p> <code>DELETED</code> - Amazon FSx automatically deletes files on the file system as corresponding files are deleted in the data repository.</p> </li> </ul> <p>You can define any combination of event types for your <code>AutoImportPolicy</code>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'AutoImportPolicy',
    description:
      "<p>Describes the data repository association's automatic import policy. The AutoImportPolicy defines how Amazon FSx keeps your file metadata and directory listings up to date by importing changes to your Amazon FSx for Lustre file system as you modify objects in a linked S3 bucket.</p> <p>The <code>AutoImportPolicy</code> is only supported on Amazon FSx for Lustre file systems with a data repository association.</p>",
  },
)

export type AutoImportPolicy = Static<typeof AutoImportPolicySchema>

export const AutoExportPolicySchema = Type.Object(
  {
    Events: Type.Optional(
      Type.Intersect([
        EventTypesSchema,
        Type.Any({
          description:
            '<p>The <code>AutoExportPolicy</code> can have the following event values:</p> <ul> <li> <p> <code>NEW</code> - New files and directories are automatically exported to the data repository as they are added to the file system.</p> </li> <li> <p> <code>CHANGED</code> - Changes to files and directories on the file system are automatically exported to the data repository.</p> </li> <li> <p> <code>DELETED</code> - Files and directories are automatically deleted on the data repository when they are deleted on the file system.</p> </li> </ul> <p>You can define any combination of event types for your <code>AutoExportPolicy</code>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'AutoExportPolicy',
    description:
      "<p>Describes a data repository association's automatic export policy. The <code>AutoExportPolicy</code> defines the types of updated objects on the file system that will be automatically exported to the data repository. As you create, modify, or delete files, Amazon FSx for Lustre automatically exports the defined changes asynchronously once your application finishes modifying the file.</p> <p>The <code>AutoExportPolicy</code> is only supported on Amazon FSx for Lustre file systems with a data repository association.</p>",
  },
)

export type AutoExportPolicy = Static<typeof AutoExportPolicySchema>

export const S3DataRepositoryConfigurationSchema = Type.Object(
  {
    AutoImportPolicy: Type.Optional(
      Type.Intersect([
        AutoImportPolicySchema,
        Type.Any({
          description:
            'Specifies the type of updated objects (new, changed, deleted) that will be automatically imported from the linked S3 bucket to your file system.',
        }),
      ]),
    ),
    AutoExportPolicy: Type.Optional(
      Type.Intersect([
        AutoExportPolicySchema,
        Type.Any({
          description:
            'Specifies the type of updated objects (new, changed, deleted) that will be automatically exported from your file system to the linked S3 bucket.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3DataRepositoryConfiguration',
    description:
      "<p>The configuration for an Amazon S3 data repository linked to an Amazon FSx for Lustre file system with a data repository association. The configuration consists of an <code>AutoImportPolicy</code> that defines which file events on the data repository are automatically imported to the file system and an <code>AutoExportPolicy</code> that defines which file events on the file system are automatically exported to the data repository. File events are when files or directories are added, changed, or deleted on the file system or the data repository.</p> <note> <p>Data repository associations on Amazon File Cache don't use <code>S3DataRepositoryConfiguration</code> because they don't support automatic import or automatic export.</p> </note>",
  },
)

export type S3DataRepositoryConfiguration = Static<typeof S3DataRepositoryConfigurationSchema>

export const FileCacheIdSchema = Type.String({
  ref: 'FileCacheId',
  pattern: '^(fc-[0-9a-f]{8,})$',
  minLength: 11,
  maxLength: 21,
})

export type FileCacheId = Static<typeof FileCacheIdSchema>

export const SubDirectoriesPathsSchema = Type.Array(NamespaceSchema, {
  ref: 'SubDirectoriesPaths',
  maxItems: 500,
})

export type SubDirectoriesPaths = Static<typeof SubDirectoriesPathsSchema>

export const NfsVersionSchema = Type.Literal('NFS3', { ref: 'NfsVersion' })

export type NfsVersion = Static<typeof NfsVersionSchema>

export const RepositoryDnsIpsSchema = Type.Array(IpAddressSchema, {
  ref: 'RepositoryDnsIps',
  maxItems: 10,
})

export type RepositoryDnsIps = Static<typeof RepositoryDnsIpsSchema>

export const NFSDataRepositoryConfigurationSchema = Type.Object(
  {
    Version: Type.Intersect([
      NfsVersionSchema,
      Type.Any({
        description:
          'The version of the NFS (Network File System) protocol of the NFS data repository. Currently, the only supported value is <code>NFS3</code>, which indicates that the data repository must support the NFSv3 protocol.',
      }),
    ]),
    DnsIps: Type.Optional(
      Type.Intersect([
        RepositoryDnsIpsSchema,
        Type.Any({
          description:
            'A list of up to 2 IP addresses of DNS servers used to resolve the NFS file system domain name. The provided IP addresses can either be the IP addresses of a DNS forwarder or resolver that the customer manages and runs inside the customer VPC, or the IP addresses of the on-premises DNS servers.',
        }),
      ]),
    ),
    AutoExportPolicy: Type.Optional(
      Type.Intersect([
        AutoExportPolicySchema,
        Type.Any({ description: 'This parameter is not supported for Amazon File Cache.' }),
      ]),
    ),
  },
  {
    ref: 'NFSDataRepositoryConfiguration',
    description:
      'The configuration for a data repository association that links an Amazon File Cache resource to an NFS data repository.',
  },
)

export type NFSDataRepositoryConfiguration = Static<typeof NFSDataRepositoryConfigurationSchema>

export const DataRepositoryAssociationSchema = Type.Object(
  {
    AssociationId: Type.Optional(
      Type.Intersect([
        DataRepositoryAssociationIdSchema,
        Type.Any({
          description: 'The system-generated, unique ID of the data repository association.',
        }),
      ]),
    ),
    ResourceARN: Type.Optional(ResourceARNSchema),
    FileSystemId: Type.Optional(FileSystemIdSchema),
    Lifecycle: Type.Optional(
      Type.Intersect([
        DataRepositoryLifecycleSchema,
        Type.Any({
          description:
            '<p>Describes the state of a data repository association. The lifecycle can have the following values:</p> <ul> <li> <p> <code>CREATING</code> - The data repository association between the file system or cache and the data repository is being created. The data repository is unavailable.</p> </li> <li> <p> <code>AVAILABLE</code> - The data repository association is available for use.</p> </li> <li> <p> <code>MISCONFIGURED</code> - The data repository association is misconfigured. Until the configuration is corrected, automatic import and automatic export will not work (only for Amazon FSx for Lustre).</p> </li> <li> <p> <code>UPDATING</code> - The data repository association is undergoing a customer initiated update that might affect its availability.</p> </li> <li> <p> <code>DELETING</code> - The data repository association is undergoing a customer initiated deletion.</p> </li> <li> <p> <code>FAILED</code> - The data repository association is in a terminal state that cannot be recovered.</p> </li> </ul>',
        }),
      ]),
    ),
    FailureDetails: Type.Optional(DataRepositoryFailureDetailsSchema),
    FileSystemPath: Type.Optional(
      Type.Intersect([
        NamespaceSchema,
        Type.Any({
          description:
            '<p>A path on the Amazon FSx for Lustre file system that points to a high-level directory (such as <code>/ns1/</code>) or subdirectory (such as <code>/ns1/subdir/</code>) that will be mapped 1-1 with <code>DataRepositoryPath</code>. The leading forward slash in the name is required. Two data repository associations cannot have overlapping file system paths. For example, if a data repository is associated with file system path <code>/ns1/</code>, then you cannot link another data repository with file system path <code>/ns1/ns2</code>.</p> <p>This path specifies where in your file system files will be exported from or imported to. This file system directory can be linked to only one Amazon S3 bucket, and no other S3 bucket can be linked to the directory.</p> <note> <p>If you specify only a forward slash (<code>/</code>) as the file system path, you can link only one data repository to the file system. You can only specify "/" as the file system path for the first data repository associated with a file system.</p> </note>',
        }),
      ]),
    ),
    DataRepositoryPath: Type.Optional(
      Type.Intersect([
        ArchivePathSchema,
        Type.Any({
          description:
            '<p>The path to the data repository that will be linked to the cache or file system.</p> <ul> <li> <p>For Amazon File Cache, the path can be an NFS data repository that will be linked to the cache. The path can be in one of two formats:</p> <ul> <li> <p>If you are not using the <code>DataRepositorySubdirectories</code> parameter, the path is to an NFS Export directory (or one of its subdirectories) in the format <code>nsf://nfs-domain-name/exportpath</code>. You can therefore link a single NFS Export to a single data repository association.</p> </li> <li> <p>If you are using the <code>DataRepositorySubdirectories</code> parameter, the path is the domain name of the NFS file system in the format <code>nfs://filer-domain-name</code>, which indicates the root of the subdirectories specified with the <code>DataRepositorySubdirectories</code> parameter.</p> </li> </ul> </li> <li> <p>For Amazon File Cache, the path can be an S3 bucket or prefix in the format <code>s3://myBucket/myPrefix/</code>.</p> </li> <li> <p>For Amazon FSx for Lustre, the path can be an S3 bucket or prefix in the format <code>s3://myBucket/myPrefix/</code>.</p> </li> </ul>',
        }),
      ]),
    ),
    BatchImportMetaDataOnCreate: Type.Optional(
      Type.Intersect([
        BatchImportMetaDataOnCreateSchema,
        Type.Any({
          description:
            '<p>A boolean flag indicating whether an import data repository task to import metadata should run after the data repository association is created. The task runs if this flag is set to <code>true</code>.</p> <note> <p> <code>BatchImportMetaDataOnCreate</code> is not supported for data repositories linked to an Amazon File Cache resource.</p> </note>',
        }),
      ]),
    ),
    ImportedFileChunkSize: Type.Optional(
      Type.Intersect([
        MegabytesSchema,
        Type.Any({
          description:
            '<p>For files imported from a data repository, this value determines the stripe count and maximum amount of data per file (in MiB) stored on a single physical disk. The maximum number of disks that a single file can be striped across is limited by the total number of disks that make up the file system or cache.</p> <p>The default chunk size is 1,024 MiB (1 GiB) and can go as high as 512,000 MiB (500 GiB). Amazon S3 objects have a maximum size of 5 TB.</p>',
        }),
      ]),
    ),
    S3: Type.Optional(
      Type.Intersect([
        S3DataRepositoryConfigurationSchema,
        Type.Any({
          description:
            'The configuration for an Amazon S3 data repository linked to an Amazon FSx for Lustre file system with a data repository association.',
        }),
      ]),
    ),
    Tags: Type.Optional(TagsSchema),
    CreationTime: Type.Optional(CreationTimeSchema),
    FileCacheId: Type.Optional(
      Type.Intersect([
        FileCacheIdSchema,
        Type.Any({ description: 'The globally unique ID of the Amazon File Cache resource.' }),
      ]),
    ),
    FileCachePath: Type.Optional(
      Type.Intersect([
        NamespaceSchema,
        Type.Any({
          description:
            '<p>A path on the Amazon File Cache that points to a high-level directory (such as <code>/ns1/</code>) or subdirectory (such as <code>/ns1/subdir/</code>) that will be mapped 1-1 with <code>DataRepositoryPath</code>. The leading forward slash in the path is required. Two data repository associations cannot have overlapping cache paths. For example, if a data repository is associated with cache path <code>/ns1/</code>, then you cannot link another data repository with cache path <code>/ns1/ns2</code>.</p> <p>This path specifies the directory in your cache where files will be exported from. This cache directory can be linked to only one data repository (S3 or NFS) and no other data repository can be linked to the directory.</p> <note> <p>The cache path can only be set to root (/) on an NFS DRA when <code>DataRepositorySubdirectories</code> is specified. If you specify root (/) as the cache path, you can create only one DRA on the cache.</p> <p>The cache path cannot be set to root (/) for an S3 DRA.</p> </note>',
        }),
      ]),
    ),
    DataRepositorySubdirectories: Type.Optional(
      Type.Intersect([
        SubDirectoriesPathsSchema,
        Type.Any({
          description:
            'For Amazon File Cache, a list of NFS Exports that will be linked with an NFS data repository association. All the subdirectories must be on a single NFS file system. The Export paths are in the format <code>/exportpath1</code>. To use this parameter, you must configure <code>DataRepositoryPath</code> as the domain name of the NFS file system. The NFS file system domain name in effect is the root of the subdirectories. Note that <code>DataRepositorySubdirectories</code> is not supported for S3 data repositories.',
        }),
      ]),
    ),
    NFS: Type.Optional(
      Type.Intersect([
        NFSDataRepositoryConfigurationSchema,
        Type.Any({
          description:
            'The configuration for an NFS data repository linked to an Amazon File Cache resource with a data repository association.',
        }),
      ]),
    ),
  },
  {
    ref: 'DataRepositoryAssociation',
    description:
      '<p>The configuration of a data repository association that links an Amazon FSx for Lustre file system to an Amazon S3 bucket or an Amazon File Cache resource to an Amazon S3 bucket or an NFS file system. The data repository association configuration object is returned in the response of the following operations:</p> <ul> <li> <p> <code>CreateDataRepositoryAssociation</code> </p> </li> <li> <p> <code>UpdateDataRepositoryAssociation</code> </p> </li> <li> <p> <code>DescribeDataRepositoryAssociations</code> </p> </li> </ul> <p>Data repository associations are supported on Amazon File Cache resources and all Amazon FSx for Lustre file systems excluding <code>Scratch_1</code> deployment types.</p>',
  },
)

export type DataRepositoryAssociation = Static<typeof DataRepositoryAssociationSchema>

export const CreateDataRepositoryAssociationResponseSchema = Type.Object(
  {
    Association: Type.Optional(
      Type.Intersect([
        DataRepositoryAssociationSchema,
        Type.Any({
          description:
            'The response object returned after the data repository association is created.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDataRepositoryAssociationResponse' },
)

export type CreateDataRepositoryAssociationResponse = Static<
  typeof CreateDataRepositoryAssociationResponseSchema
>

export const CreateDataRepositoryAssociationRequestSchema = Type.Object(
  {
    FileSystemId: FileSystemIdSchema,
    FileSystemPath: Type.Optional(
      Type.Intersect([
        NamespaceSchema,
        Type.Any({
          description:
            '<p>A path on the file system that points to a high-level directory (such as <code>/ns1/</code>) or subdirectory (such as <code>/ns1/subdir/</code>) that will be mapped 1-1 with <code>DataRepositoryPath</code>. The leading forward slash in the name is required. Two data repository associations cannot have overlapping file system paths. For example, if a data repository is associated with file system path <code>/ns1/</code>, then you cannot link another data repository with file system path <code>/ns1/ns2</code>.</p> <p>This path specifies where in your file system files will be exported from or imported to. This file system directory can be linked to only one Amazon S3 bucket, and no other S3 bucket can be linked to the directory.</p> <note> <p>If you specify only a forward slash (<code>/</code>) as the file system path, you can link only one data repository to the file system. You can only specify "/" as the file system path for the first data repository associated with a file system.</p> </note>',
        }),
      ]),
    ),
    DataRepositoryPath: Type.Intersect([
      ArchivePathSchema,
      Type.Any({
        description:
          'The path to the Amazon S3 data repository that will be linked to the file system. The path can be an S3 bucket or prefix in the format <code>s3://myBucket/myPrefix/</code>. This path specifies where in the S3 data repository files will be imported from or exported to.',
      }),
    ]),
    BatchImportMetaDataOnCreate: Type.Optional(
      Type.Intersect([
        BatchImportMetaDataOnCreateSchema,
        Type.Any({
          description:
            'Set to <code>true</code> to run an import data repository task to import metadata from the data repository to the file system after the data repository association is created. Default is <code>false</code>.',
        }),
      ]),
    ),
    ImportedFileChunkSize: Type.Optional(
      Type.Intersect([
        MegabytesSchema,
        Type.Any({
          description:
            '<p>For files imported from a data repository, this value determines the stripe count and maximum amount of data per file (in MiB) stored on a single physical disk. The maximum number of disks that a single file can be striped across is limited by the total number of disks that make up the file system.</p> <p>The default chunk size is 1,024 MiB (1 GiB) and can go as high as 512,000 MiB (500 GiB). Amazon S3 objects have a maximum size of 5 TB.</p>',
        }),
      ]),
    ),
    S3: Type.Optional(
      Type.Intersect([
        S3DataRepositoryConfigurationSchema,
        Type.Any({
          description:
            'The configuration for an Amazon S3 data repository linked to an Amazon FSx Lustre file system with a data repository association. The configuration defines which file events (new, changed, or deleted files or directories) are automatically imported from the linked data repository to the file system or automatically exported from the file system to the data repository.',
        }),
      ]),
    ),
    ClientRequestToken: Type.Optional(ClientRequestTokenSchema),
    Tags: Type.Optional(TagsSchema),
  },
  { ref: 'CreateDataRepositoryAssociationRequest' },
)

export type CreateDataRepositoryAssociationRequest = Static<
  typeof CreateDataRepositoryAssociationRequestSchema
>

export const DataRepositoryTaskTypeSchema = Type.Union(
  [
    Type.Literal('EXPORT_TO_REPOSITORY'),
    Type.Literal('IMPORT_METADATA_FROM_REPOSITORY'),
    Type.Literal('RELEASE_DATA_FROM_FILESYSTEM'),
    Type.Literal('AUTO_RELEASE_DATA'),
  ],
  { ref: 'DataRepositoryTaskType' },
)

export type DataRepositoryTaskType = Static<typeof DataRepositoryTaskTypeSchema>

export const StartTimeSchema = Type.String({ ref: 'StartTime', format: 'date-time' })

export type StartTime = Static<typeof StartTimeSchema>

export const EndTimeSchema = Type.String({ ref: 'EndTime', format: 'date-time' })

export type EndTime = Static<typeof EndTimeSchema>

export const DataRepositoryTaskPathSchema = Type.String({
  ref: 'DataRepositoryTaskPath',
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{0,4096}$',
  minLength: 0,
  maxLength: 4096,
})

export type DataRepositoryTaskPath = Static<typeof DataRepositoryTaskPathSchema>

export const DataRepositoryTaskPathsSchema = Type.Array(DataRepositoryTaskPathSchema, {
  ref: 'DataRepositoryTaskPaths',
  maxItems: 100,
})

export type DataRepositoryTaskPaths = Static<typeof DataRepositoryTaskPathsSchema>

export const DataRepositoryTaskFailureDetailsSchema = Type.Object(
  { Message: Type.Optional(ErrorMessageSchema) },
  {
    ref: 'DataRepositoryTaskFailureDetails',
    description:
      'Provides information about why a data repository task failed. Only populated when the task <code>Lifecycle</code> is set to <code>FAILED</code>.',
  },
)

export type DataRepositoryTaskFailureDetails = Static<typeof DataRepositoryTaskFailureDetailsSchema>

export const TotalCountSchema = Type.Integer({ ref: 'TotalCount' })

export type TotalCount = Static<typeof TotalCountSchema>

export const SucceededCountSchema = Type.Integer({ ref: 'SucceededCount' })

export type SucceededCount = Static<typeof SucceededCountSchema>

export const FailedCountSchema = Type.Integer({ ref: 'FailedCount' })

export type FailedCount = Static<typeof FailedCountSchema>

export const LastUpdatedTimeSchema = Type.String({ ref: 'LastUpdatedTime', format: 'date-time' })

export type LastUpdatedTime = Static<typeof LastUpdatedTimeSchema>

export const ReleasedCapacitySchema = Type.Integer({ ref: 'ReleasedCapacity' })

export type ReleasedCapacity = Static<typeof ReleasedCapacitySchema>

export const DataRepositoryTaskStatusSchema = Type.Object(
  {
    TotalCount: Type.Optional(
      Type.Intersect([
        TotalCountSchema,
        Type.Any({
          description:
            'The total number of files that the task will process. While a task is executing, the sum of <code>SucceededCount</code> plus <code>FailedCount</code> may not equal <code>TotalCount</code>. When the task is complete, <code>TotalCount</code> equals the sum of <code>SucceededCount</code> plus <code>FailedCount</code>.',
        }),
      ]),
    ),
    SucceededCount: Type.Optional(
      Type.Intersect([
        SucceededCountSchema,
        Type.Any({
          description:
            'A running total of the number of files that the task has successfully processed.',
        }),
      ]),
    ),
    FailedCount: Type.Optional(
      Type.Intersect([
        FailedCountSchema,
        Type.Any({
          description: 'A running total of the number of files that the task failed to process.',
        }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        LastUpdatedTimeSchema,
        Type.Any({ description: 'The time at which the task status was last updated.' }),
      ]),
    ),
    ReleasedCapacity: Type.Optional(
      Type.Intersect([
        ReleasedCapacitySchema,
        Type.Any({
          description:
            'The total amount of data, in GiB, released by an Amazon File Cache AUTO_RELEASE_DATA task that automatically releases files from the cache.',
        }),
      ]),
    ),
  },
  {
    ref: 'DataRepositoryTaskStatus',
    description:
      'Provides the task status showing a running total of the total number of files to be processed, the number successfully processed, and the number of files the task failed to process.',
  },
)

export type DataRepositoryTaskStatus = Static<typeof DataRepositoryTaskStatusSchema>

export const ReportFormatSchema = Type.Literal('REPORT_CSV_20191124', { ref: 'ReportFormat' })

export type ReportFormat = Static<typeof ReportFormatSchema>

export const ReportScopeSchema = Type.Literal('FAILED_FILES_ONLY', { ref: 'ReportScope' })

export type ReportScope = Static<typeof ReportScopeSchema>

export const CompletionReportSchema = Type.Object(
  {
    Enabled: Type.Intersect([
      FlagSchema,
      Type.Any({
        description:
          'Set <code>Enabled</code> to <code>True</code> to generate a <code>CompletionReport</code> when the task completes. If set to <code>true</code>, then you need to provide a report <code>Scope</code>, <code>Path</code>, and <code>Format</code>. Set <code>Enabled</code> to <code>False</code> if you do not want a <code>CompletionReport</code> generated when the task completes.',
      }),
    ]),
    Path: Type.Optional(
      Type.Intersect([
        ArchivePathSchema,
        Type.Any({
          description:
            'Required if <code>Enabled</code> is set to <code>true</code>. Specifies the location of the report on the file system\'s linked S3 data repository. An absolute path that defines where the completion report will be stored in the destination location. The <code>Path</code> you provide must be located within the file system’s ExportPath. An example <code>Path</code> value is "s3://myBucket/myExportPath/optionalPrefix". The report provides the following information for each file in the report: FilePath, FileStatus, and ErrorCode.',
        }),
      ]),
    ),
    Format: Type.Optional(
      Type.Intersect([
        ReportFormatSchema,
        Type.Any({
          description:
            'Required if <code>Enabled</code> is set to <code>true</code>. Specifies the format of the <code>CompletionReport</code>. <code>REPORT_CSV_20191124</code> is the only format currently supported. When <code>Format</code> is set to <code>REPORT_CSV_20191124</code>, the <code>CompletionReport</code> is provided in CSV format, and is delivered to <code>{path}/task-{id}/failures.csv</code>. ',
        }),
      ]),
    ),
    Scope: Type.Optional(
      Type.Intersect([
        ReportScopeSchema,
        Type.Any({
          description:
            'Required if <code>Enabled</code> is set to <code>true</code>. Specifies the scope of the <code>CompletionReport</code>; <code>FAILED_FILES_ONLY</code> is the only scope currently supported. When <code>Scope</code> is set to <code>FAILED_FILES_ONLY</code>, the <code>CompletionReport</code> only contains information about files that the data repository task failed to process.',
        }),
      ]),
    ),
  },
  {
    ref: 'CompletionReport',
    description:
      "Provides a report detailing the data repository task results of the files processed that match the criteria specified in the report <code>Scope</code> parameter. FSx delivers the report to the file system's linked data repository in Amazon S3, using the path specified in the report <code>Path</code> parameter. You can specify whether or not a report gets generated for a task using the <code>Enabled</code> parameter.",
  },
)

export type CompletionReport = Static<typeof CompletionReportSchema>

export const CapacityToReleaseSchema = Type.Integer({
  ref: 'CapacityToRelease',
  minimum: 1,
  maximum: 2147483647,
})

export type CapacityToRelease = Static<typeof CapacityToReleaseSchema>

export const DataRepositoryTaskSchema = Type.Object(
  {
    TaskId: Type.Intersect([
      TaskIdSchema,
      Type.Any({
        description: 'The system-generated, unique 17-digit ID of the data repository task.',
      }),
    ]),
    Lifecycle: Type.Intersect([
      DataRepositoryTaskLifecycleSchema,
      Type.Any({
        description:
          '<p>The lifecycle status of the data repository task, as follows:</p> <ul> <li> <p> <code>PENDING</code> - The task has not started.</p> </li> <li> <p> <code>EXECUTING</code> - The task is in process.</p> </li> <li> <p> <code>FAILED</code> - The task was not able to be completed. For example, there may be files the task failed to process. The <a>DataRepositoryTaskFailureDetails</a> property provides more information about task failures.</p> </li> <li> <p> <code>SUCCEEDED</code> - The task has completed successfully.</p> </li> <li> <p> <code>CANCELED</code> - The task was canceled and it did not complete.</p> </li> <li> <p> <code>CANCELING</code> - The task is in process of being canceled.</p> </li> </ul> <note> <p>You cannot delete an FSx for Lustre file system if there are data repository tasks for the file system in the <code>PENDING</code> or <code>EXECUTING</code> states. Please retry when the data repository task is finished (with a status of <code>CANCELED</code>, <code>SUCCEEDED</code>, or <code>FAILED</code>). You can use the DescribeDataRepositoryTask action to monitor the task status. Contact the FSx team if you need to delete your file system immediately.</p> </note>',
      }),
    ]),
    Type: Type.Intersect([
      DataRepositoryTaskTypeSchema,
      Type.Any({
        description:
          '<p>The type of data repository task.</p> <ul> <li> <p> <code>EXPORT_TO_REPOSITORY</code> tasks export from your Amazon FSx for Lustre file system to a linked data repository.</p> </li> <li> <p> <code>IMPORT_METADATA_FROM_REPOSITORY</code> tasks import metadata changes from a linked S3 bucket to your Amazon FSx for Lustre file system.</p> </li> <li> <p> <code>AUTO_RELEASE_DATA</code> tasks automatically release files from an Amazon File Cache resource.</p> </li> <li> <p> <code>RELEASE_DATA_FROM_FILESYSTEM</code> tasks are not supported.</p> </li> </ul>',
      }),
    ]),
    CreationTime: CreationTimeSchema,
    StartTime: Type.Optional(
      Type.Intersect([
        StartTimeSchema,
        Type.Any({ description: 'The time the system began processing the task.' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        EndTimeSchema,
        Type.Any({
          description:
            'The time the system completed processing the task, populated after the task is complete.',
        }),
      ]),
    ),
    ResourceARN: Type.Optional(ResourceARNSchema),
    Tags: Type.Optional(TagsSchema),
    FileSystemId: Type.Optional(
      Type.Intersect([
        FileSystemIdSchema,
        Type.Any({ description: 'The globally unique ID of the file system.' }),
      ]),
    ),
    Paths: Type.Optional(
      Type.Intersect([
        DataRepositoryTaskPathsSchema,
        Type.Any({
          description:
            '<p>An array of paths that specify the data for the data repository task to process. For example, in an EXPORT_TO_REPOSITORY task, the paths specify which data to export to the linked data repository.</p> <p>(Default) If <code>Paths</code> is not specified, Amazon FSx uses the file system root directory.</p>',
        }),
      ]),
    ),
    FailureDetails: Type.Optional(
      Type.Intersect([
        DataRepositoryTaskFailureDetailsSchema,
        Type.Any({
          description:
            'Failure message describing why the task failed, it is populated only when <code>Lifecycle</code> is set to <code>FAILED</code>.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        DataRepositoryTaskStatusSchema,
        Type.Any({
          description:
            'Provides the status of the number of files that the task has processed successfully and failed to process.',
        }),
      ]),
    ),
    Report: Type.Optional(CompletionReportSchema),
    CapacityToRelease: Type.Optional(
      Type.Intersect([
        CapacityToReleaseSchema,
        Type.Any({
          description:
            'Specifies the amount of data to release, in GiB, by an Amazon File Cache AUTO_RELEASE_DATA task that automatically releases files from the cache.',
        }),
      ]),
    ),
    FileCacheId: Type.Optional(
      Type.Intersect([
        FileCacheIdSchema,
        Type.Any({ description: 'The system-generated, unique ID of the cache.' }),
      ]),
    ),
  },
  {
    ref: 'DataRepositoryTask',
    description:
      'A description of the data repository task. You use data repository tasks to perform bulk transfer operations between an Amazon FSx for Lustre file system and a linked data repository. An Amazon File Cache resource uses a task to automatically release files from the cache.',
  },
)

export type DataRepositoryTask = Static<typeof DataRepositoryTaskSchema>

export const CreateDataRepositoryTaskResponseSchema = Type.Object(
  {
    DataRepositoryTask: Type.Optional(
      Type.Intersect([
        DataRepositoryTaskSchema,
        Type.Any({
          description: 'The description of the data repository task that you just created.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDataRepositoryTaskResponse' },
)

export type CreateDataRepositoryTaskResponse = Static<typeof CreateDataRepositoryTaskResponseSchema>

export const CreateDataRepositoryTaskRequestSchema = Type.Object(
  {
    Type: Type.Intersect([
      DataRepositoryTaskTypeSchema,
      Type.Any({ description: 'Specifies the type of data repository task to create.' }),
    ]),
    Paths: Type.Optional(
      Type.Intersect([
        DataRepositoryTaskPathsSchema,
        Type.Any({
          description:
            "<p>A list of paths for the data repository task to use when the task is processed. If a path that you provide isn't valid, the task fails.</p> <ul> <li> <p>For export tasks, the list contains paths on the Amazon FSx file system from which the files are exported to the Amazon S3 bucket. The default path is the file system root directory. The paths you provide need to be relative to the mount point of the file system. If the mount point is <code>/mnt/fsx</code> and <code>/mnt/fsx/path1</code> is a directory or file on the file system you want to export, then the path to provide is <code>path1</code>.</p> </li> <li> <p>For import tasks, the list contains paths in the Amazon S3 bucket from which POSIX metadata changes are imported to the Amazon FSx file system. The path can be an S3 bucket or prefix in the format <code>s3://myBucket/myPrefix</code> (where <code>myPrefix</code> is optional).</p> </li> </ul>",
        }),
      ]),
    ),
    FileSystemId: FileSystemIdSchema,
    Report: Type.Intersect([
      CompletionReportSchema,
      Type.Any({
        description:
          'Defines whether or not Amazon FSx provides a CompletionReport once the task has completed. A CompletionReport provides a detailed report on the files that Amazon FSx processed that meet the criteria specified by the <code>Scope</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/task-completion-report.html">Working with Task Completion Reports</a>.',
      }),
    ]),
    ClientRequestToken: Type.Optional(ClientRequestTokenSchema),
    Tags: Type.Optional(TagsSchema),
    CapacityToRelease: Type.Optional(
      Type.Intersect([
        CapacityToReleaseSchema,
        Type.Any({
          description:
            'Specifies the amount of data to release, in GiB, by an Amazon File Cache <code>AUTO_RELEASE_DATA</code> task that automatically releases files from the cache.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDataRepositoryTaskRequest' },
)

export type CreateDataRepositoryTaskRequest = Static<typeof CreateDataRepositoryTaskRequestSchema>

export const DataRepositoryTaskExecutingSchema = Type.Any({ ref: 'DataRepositoryTaskExecuting' })

export type DataRepositoryTaskExecuting = Static<typeof DataRepositoryTaskExecutingSchema>

export const FileCacheTypeSchema = Type.Literal('LUSTRE', { ref: 'FileCacheType' })

export type FileCacheType = Static<typeof FileCacheTypeSchema>

export const FileCacheLifecycleSchema = Type.Union(
  [
    Type.Literal('AVAILABLE'),
    Type.Literal('CREATING'),
    Type.Literal('DELETING'),
    Type.Literal('UPDATING'),
    Type.Literal('FAILED'),
  ],
  { ref: 'FileCacheLifecycle' },
)

export type FileCacheLifecycle = Static<typeof FileCacheLifecycleSchema>

export const FileCacheFailureDetailsSchema = Type.Object(
  {
    Message: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({ description: 'A message describing any failures that occurred.' }),
      ]),
    ),
  },
  {
    ref: 'FileCacheFailureDetails',
    description: 'A structure providing details of any failures that occurred.',
  },
)

export type FileCacheFailureDetails = Static<typeof FileCacheFailureDetailsSchema>

export const CopyTagsToDataRepositoryAssociationsSchema = Type.Boolean({
  ref: 'CopyTagsToDataRepositoryAssociations',
})

export type CopyTagsToDataRepositoryAssociations = Static<
  typeof CopyTagsToDataRepositoryAssociationsSchema
>

export const FileCacheLustreDeploymentTypeSchema = Type.Literal('CACHE_1', {
  ref: 'FileCacheLustreDeploymentType',
})

export type FileCacheLustreDeploymentType = Static<typeof FileCacheLustreDeploymentTypeSchema>

export const MetadataStorageCapacitySchema = Type.Integer({
  ref: 'MetadataStorageCapacity',
  minimum: 0,
  maximum: 2147483647,
})

export type MetadataStorageCapacity = Static<typeof MetadataStorageCapacitySchema>

export const FileCacheLustreMetadataConfigurationSchema = Type.Object(
  {
    StorageCapacity: Type.Intersect([
      MetadataStorageCapacitySchema,
      Type.Any({
        description:
          'The storage capacity of the Lustre MDT (Metadata Target) storage volume in gibibytes (GiB). The only supported value is <code>2400</code> GiB.',
      }),
    ]),
  },
  {
    ref: 'FileCacheLustreMetadataConfiguration',
    description:
      'The configuration for a Lustre MDT (Metadata Target) storage volume. The metadata on Amazon File Cache is managed by a Lustre Metadata Server (MDS) while the actual metadata is persisted on an MDT.',
  },
)

export type FileCacheLustreMetadataConfiguration = Static<
  typeof FileCacheLustreMetadataConfigurationSchema
>

export const FileCacheLustreConfigurationSchema = Type.Object(
  {
    PerUnitStorageThroughput: Type.Optional(
      Type.Intersect([
        PerUnitStorageThroughputSchema,
        Type.Any({
          description:
            'Per unit storage throughput represents the megabytes per second of read or write throughput per 1 tebibyte of storage provisioned. Cache throughput capacity is equal to Storage capacity (TiB) * PerUnitStorageThroughput (MB/s/TiB). The only supported value is <code>1000</code>.',
        }),
      ]),
    ),
    DeploymentType: Type.Optional(
      Type.Intersect([
        FileCacheLustreDeploymentTypeSchema,
        Type.Any({
          description:
            'The deployment type of the Amazon File Cache resource, which must be <code>CACHE_1</code>.',
        }),
      ]),
    ),
    MountName: Type.Optional(
      Type.Intersect([
        LustreFileSystemMountNameSchema,
        Type.Any({
          description:
            "You use the <code>MountName</code> value when mounting the cache. If you pass a cache ID to the <code>DescribeFileCaches</code> operation, it returns the the <code>MountName</code> value as part of the cache's description.",
        }),
      ]),
    ),
    WeeklyMaintenanceStartTime: Type.Optional(WeeklyTimeSchema),
    MetadataConfiguration: Type.Optional(
      Type.Intersect([
        FileCacheLustreMetadataConfigurationSchema,
        Type.Any({
          description: 'The configuration for a Lustre MDT (Metadata Target) storage volume.',
        }),
      ]),
    ),
    LogConfiguration: Type.Optional(
      Type.Intersect([
        LustreLogConfigurationSchema,
        Type.Any({
          description:
            'The configuration for Lustre logging used to write the enabled logging events for your Amazon File Cache resource to Amazon CloudWatch Logs.',
        }),
      ]),
    ),
  },
  {
    ref: 'FileCacheLustreConfiguration',
    description: 'The configuration for the Amazon File Cache resource.',
  },
)

export type FileCacheLustreConfiguration = Static<typeof FileCacheLustreConfigurationSchema>

export const DataRepositoryAssociationIdsSchema = Type.Array(DataRepositoryAssociationIdSchema, {
  ref: 'DataRepositoryAssociationIds',
  maxItems: 50,
})

export type DataRepositoryAssociationIds = Static<typeof DataRepositoryAssociationIdsSchema>

export const FileCacheCreatingSchema = Type.Object(
  {
    OwnerId: Type.Optional(AWSAccountIdSchema),
    CreationTime: Type.Optional(CreationTimeSchema),
    FileCacheId: Type.Optional(
      Type.Intersect([
        FileCacheIdSchema,
        Type.Any({ description: 'The system-generated, unique ID of the cache.' }),
      ]),
    ),
    FileCacheType: Type.Optional(
      Type.Intersect([
        FileCacheTypeSchema,
        Type.Any({ description: 'The type of cache, which must be <code>LUSTRE</code>.' }),
      ]),
    ),
    FileCacheTypeVersion: Type.Optional(
      Type.Intersect([
        FileSystemTypeVersionSchema,
        Type.Any({
          description: 'The Lustre version of the cache, which must be <code>2.12</code>.',
        }),
      ]),
    ),
    Lifecycle: Type.Optional(
      Type.Intersect([
        FileCacheLifecycleSchema,
        Type.Any({
          description:
            '<p>The lifecycle status of the cache. The following are the possible values and what they mean:</p> <ul> <li> <p> <code>AVAILABLE</code> - The cache is in a healthy state, and is reachable and available for use.</p> </li> <li> <p> <code>CREATING</code> - The new cache is being created.</p> </li> <li> <p> <code>DELETING</code> - An existing cache is being deleted.</p> </li> <li> <p> <code>UPDATING</code> - The cache is undergoing a customer-initiated update.</p> </li> <li> <p> <code>FAILED</code> - An existing cache has experienced an unrecoverable failure. When creating a new cache, the cache was unable to be created.</p> </li> </ul>',
        }),
      ]),
    ),
    FailureDetails: Type.Optional(
      Type.Intersect([
        FileCacheFailureDetailsSchema,
        Type.Any({ description: 'A structure providing details of any failures that occurred.' }),
      ]),
    ),
    StorageCapacity: Type.Optional(
      Type.Intersect([
        StorageCapacitySchema,
        Type.Any({ description: 'The storage capacity of the cache in gibibytes (GiB).' }),
      ]),
    ),
    VpcId: Type.Optional(VpcIdSchema),
    SubnetIds: Type.Optional(SubnetIdsSchema),
    NetworkInterfaceIds: Type.Optional(NetworkInterfaceIdsSchema),
    DNSName: Type.Optional(
      Type.Intersect([
        DNSNameSchema,
        Type.Any({ description: 'The Domain Name System (DNS) name for the cache.' }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            'Specifies the ID of the Key Management Service (KMS) key to use for encrypting data on an Amazon File Cache. If a <code>KmsKeyId</code> isn\'t specified, the Amazon FSx-managed KMS key for your account is used. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_Encrypt.html">Encrypt</a> in the <i>Key Management Service API Reference</i>.',
        }),
      ]),
    ),
    ResourceARN: Type.Optional(ResourceARNSchema),
    Tags: Type.Optional(TagsSchema),
    CopyTagsToDataRepositoryAssociations: Type.Optional(
      Type.Intersect([
        CopyTagsToDataRepositoryAssociationsSchema,
        Type.Any({
          description:
            'A boolean flag indicating whether tags for the cache should be copied to data repository associations.',
        }),
      ]),
    ),
    LustreConfiguration: Type.Optional(
      Type.Intersect([
        FileCacheLustreConfigurationSchema,
        Type.Any({ description: 'The configuration for the Amazon File Cache resource.' }),
      ]),
    ),
    DataRepositoryAssociationIds: Type.Optional(
      Type.Intersect([
        DataRepositoryAssociationIdsSchema,
        Type.Any({
          description:
            'A list of IDs of data repository associations that are associated with this cache.',
        }),
      ]),
    ),
  },
  {
    ref: 'FileCacheCreating',
    description:
      'The response object for the Amazon File Cache resource being created in the <code>CreateFileCache</code> operation.',
  },
)

export type FileCacheCreating = Static<typeof FileCacheCreatingSchema>

export const CreateFileCacheResponseSchema = Type.Object(
  {
    FileCache: Type.Optional(
      Type.Intersect([
        FileCacheCreatingSchema,
        Type.Any({ description: 'A description of the cache that was created.' }),
      ]),
    ),
  },
  { ref: 'CreateFileCacheResponse' },
)

export type CreateFileCacheResponse = Static<typeof CreateFileCacheResponseSchema>

export const SecurityGroupIdSchema = Type.String({
  ref: 'SecurityGroupId',
  pattern: '^(sg-[0-9a-f]{8,})$',
  minLength: 11,
  maxLength: 20,
  description:
    'The ID of your Amazon EC2 security group. This ID is used to control network access to the endpoint that Amazon FSx creates on your behalf in each subnet. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-network-security.html">Amazon EC2 Security groups for Linux instances</a> in the <i>Amazon EC2 User Guide</i>.',
})

export type SecurityGroupId = Static<typeof SecurityGroupIdSchema>

export const SecurityGroupIdsSchema = Type.Array(SecurityGroupIdSchema, {
  ref: 'SecurityGroupIds',
  maxItems: 50,
  description:
    "A list of IDs specifying the security groups to apply to all network interfaces created for file system access. This list isn't returned in later requests to describe the file system.",
})

export type SecurityGroupIds = Static<typeof SecurityGroupIdsSchema>

export const CreateFileCacheLustreConfigurationSchema = Type.Object(
  {
    PerUnitStorageThroughput: Type.Intersect([
      PerUnitStorageThroughputSchema,
      Type.Any({
        description:
          'Provisions the amount of read and write throughput for each 1 tebibyte (TiB) of cache storage capacity, in MB/s/TiB. The only supported value is <code>1000</code>.',
      }),
    ]),
    DeploymentType: Type.Intersect([
      FileCacheLustreDeploymentTypeSchema,
      Type.Any({
        description: 'Specifies the cache deployment type, which must be <code>CACHE_1</code>.',
      }),
    ]),
    WeeklyMaintenanceStartTime: Type.Optional(WeeklyTimeSchema),
    MetadataConfiguration: Type.Intersect([
      FileCacheLustreMetadataConfigurationSchema,
      Type.Any({
        description: 'The configuration for a Lustre MDT (Metadata Target) storage volume.',
      }),
    ]),
  },
  {
    ref: 'CreateFileCacheLustreConfiguration',
    description: 'The Amazon File Cache configuration for the cache that you are creating.',
  },
)

export type CreateFileCacheLustreConfiguration = Static<
  typeof CreateFileCacheLustreConfigurationSchema
>

export const FileCacheNFSConfigurationSchema = Type.Object(
  {
    Version: Type.Intersect([
      NfsVersionSchema,
      Type.Any({
        description:
          'The version of the NFS (Network File System) protocol of the NFS data repository. The only supported value is <code>NFS3</code>, which indicates that the data repository must support the NFSv3 protocol.',
      }),
    ]),
    DnsIps: Type.Optional(
      Type.Intersect([
        RepositoryDnsIpsSchema,
        Type.Any({
          description:
            'A list of up to 2 IP addresses of DNS servers used to resolve the NFS file system domain name. The provided IP addresses can either be the IP addresses of a DNS forwarder or resolver that the customer manages and runs inside the customer VPC, or the IP addresses of the on-premises DNS servers.',
        }),
      ]),
    ),
  },
  {
    ref: 'FileCacheNFSConfiguration',
    description:
      'The configuration for an NFS data repository association (DRA) created during the creation of the Amazon File Cache resource.',
  },
)

export type FileCacheNFSConfiguration = Static<typeof FileCacheNFSConfigurationSchema>

export const FileCacheDataRepositoryAssociationSchema = Type.Object(
  {
    FileCachePath: Type.Intersect([
      NamespaceSchema,
      Type.Any({
        description:
          '<p>A path on the cache that points to a high-level directory (such as <code>/ns1/</code>) or subdirectory (such as <code>/ns1/subdir/</code>) that will be mapped 1-1 with <code>DataRepositoryPath</code>. The leading forward slash in the name is required. Two data repository associations cannot have overlapping cache paths. For example, if a data repository is associated with cache path <code>/ns1/</code>, then you cannot link another data repository with cache path <code>/ns1/ns2</code>.</p> <p>This path specifies where in your cache files will be exported from. This cache directory can be linked to only one data repository, and no data repository other can be linked to the directory.</p> <note> <p>The cache path can only be set to root (/) on an NFS DRA when <code>DataRepositorySubdirectories</code> is specified. If you specify root (/) as the cache path, you can create only one DRA on the cache.</p> <p>The cache path cannot be set to root (/) for an S3 DRA.</p> </note>',
      }),
    ]),
    DataRepositoryPath: Type.Intersect([
      ArchivePathSchema,
      Type.Any({
        description:
          '<p>The path to the S3 or NFS data repository that links to the cache. You must provide one of the following paths:</p> <ul> <li> <p>The path can be an NFS data repository that links to the cache. The path can be in one of two formats:</p> <ul> <li> <p>If you are not using the <code>DataRepositorySubdirectories</code> parameter, the path is to an NFS Export directory (or one of its subdirectories) in the format <code>nsf://nfs-domain-name/exportpath</code>. You can therefore link a single NFS Export to a single data repository association.</p> </li> <li> <p>If you are using the <code>DataRepositorySubdirectories</code> parameter, the path is the domain name of the NFS file system in the format <code>nfs://filer-domain-name</code>, which indicates the root of the subdirectories specified with the <code>DataRepositorySubdirectories</code> parameter.</p> </li> </ul> </li> <li> <p>The path can be an S3 bucket or prefix in the format <code>s3://myBucket/myPrefix/</code>.</p> </li> </ul>',
      }),
    ]),
    DataRepositorySubdirectories: Type.Optional(
      Type.Intersect([
        SubDirectoriesPathsSchema,
        Type.Any({
          description:
            'A list of NFS Exports that will be linked with this data repository association. The Export paths are in the format <code>/exportpath1</code>. To use this parameter, you must configure <code>DataRepositoryPath</code> as the domain name of the NFS file system. The NFS file system domain name in effect is the root of the subdirectories. Note that <code>DataRepositorySubdirectories</code> is not supported for S3 data repositories.',
        }),
      ]),
    ),
    NFS: Type.Optional(
      Type.Intersect([
        FileCacheNFSConfigurationSchema,
        Type.Any({
          description:
            'The configuration for a data repository association that links an Amazon File Cache resource to an NFS data repository.',
        }),
      ]),
    ),
  },
  {
    ref: 'FileCacheDataRepositoryAssociation',
    description:
      '<p>The configuration for a data repository association (DRA) to be created during the Amazon File Cache resource creation. The DRA links the cache to either an Amazon S3 bucket or prefix, or a Network File System (NFS) data repository that supports the NFSv3 protocol.</p> <p>The DRA does not support automatic import or automatic export.</p>',
  },
)

export type FileCacheDataRepositoryAssociation = Static<
  typeof FileCacheDataRepositoryAssociationSchema
>

export const CreateFileCacheDataRepositoryAssociationsSchema = Type.Array(
  FileCacheDataRepositoryAssociationSchema,
  { ref: 'CreateFileCacheDataRepositoryAssociations', maxItems: 8 },
)

export type CreateFileCacheDataRepositoryAssociations = Static<
  typeof CreateFileCacheDataRepositoryAssociationsSchema
>

export const CreateFileCacheRequestSchema = Type.Object(
  {
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            '<p>An idempotency token for resource creation, in a string of up to 63 ASCII characters. This token is automatically filled on your behalf when you use the Command Line Interface (CLI) or an Amazon Web Services SDK.</p> <p>By using the idempotent operation, you can retry a <code>CreateFileCache</code> operation without the risk of creating an extra cache. This approach can be useful when an initial call fails in a way that makes it unclear whether a cache was created. Examples are if a transport level timeout occurred, or your connection was reset. If you use the same client request token and the initial call created a cache, the client receives success as long as the parameters are the same.</p>',
        }),
      ]),
    ),
    FileCacheType: Type.Intersect([
      FileCacheTypeSchema,
      Type.Any({
        description: "The type of cache that you're creating, which must be <code>LUSTRE</code>.",
      }),
    ]),
    FileCacheTypeVersion: Type.Intersect([
      FileSystemTypeVersionSchema,
      Type.Any({
        description:
          "Sets the Lustre version for the cache that you're creating, which must be <code>2.12</code>.",
      }),
    ]),
    StorageCapacity: Type.Intersect([
      StorageCapacitySchema,
      Type.Any({
        description:
          'The storage capacity of the cache in gibibytes (GiB). Valid values are 1200 GiB, 2400 GiB, and increments of 2400 GiB.',
      }),
    ]),
    SubnetIds: SubnetIdsSchema,
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        SecurityGroupIdsSchema,
        Type.Any({
          description:
            "A list of IDs specifying the security groups to apply to all network interfaces created for Amazon File Cache access. This list isn't returned in later requests to describe the cache.",
        }),
      ]),
    ),
    Tags: Type.Optional(TagsSchema),
    CopyTagsToDataRepositoryAssociations: Type.Optional(
      Type.Intersect([
        CopyTagsToDataRepositoryAssociationsSchema,
        Type.Any({
          description:
            'A boolean flag indicating whether tags for the cache should be copied to data repository associations. This value defaults to false.',
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            'Specifies the ID of the Key Management Service (KMS) key to use for encrypting data on an Amazon File Cache. If a <code>KmsKeyId</code> isn\'t specified, the Amazon FSx-managed KMS key for your account is used. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_Encrypt.html">Encrypt</a> in the <i>Key Management Service API Reference</i>.',
        }),
      ]),
    ),
    LustreConfiguration: Type.Optional(
      Type.Intersect([
        CreateFileCacheLustreConfigurationSchema,
        Type.Any({
          description: 'The configuration for the Amazon File Cache resource being created.',
        }),
      ]),
    ),
    DataRepositoryAssociations: Type.Optional(
      Type.Intersect([
        CreateFileCacheDataRepositoryAssociationsSchema,
        Type.Any({
          description:
            "<p>A list of up to 8 configurations for data repository associations (DRAs) to be created during the cache creation. The DRAs link the cache to either an Amazon S3 data repository or a Network File System (NFS) data repository that supports the NFSv3 protocol.</p> <p>The DRA configurations must meet the following requirements:</p> <ul> <li> <p>All configurations on the list must be of the same data repository type, either all S3 or all NFS. A cache can't link to different data repository types at the same time.</p> </li> <li> <p>An NFS DRA must link to an NFS file system that supports the NFSv3 protocol.</p> </li> </ul> <p>DRA automatic import and automatic export is not supported.</p>",
        }),
      ]),
    ),
  },
  { ref: 'CreateFileCacheRequest' },
)

export type CreateFileCacheRequest = Static<typeof CreateFileCacheRequestSchema>

export const InvalidNetworkSettingsSchema = Type.Any({ ref: 'InvalidNetworkSettings' })

export type InvalidNetworkSettings = Static<typeof InvalidNetworkSettingsSchema>

export const InvalidPerUnitStorageThroughputSchema = Type.Any({
  ref: 'InvalidPerUnitStorageThroughput',
})

export type InvalidPerUnitStorageThroughput = Static<typeof InvalidPerUnitStorageThroughputSchema>

export const MissingFileCacheConfigurationSchema = Type.Any({
  ref: 'MissingFileCacheConfiguration',
})

export type MissingFileCacheConfiguration = Static<typeof MissingFileCacheConfigurationSchema>

export const CreateFileSystemResponseSchema = Type.Object(
  {
    FileSystem: Type.Optional(
      Type.Intersect([
        FileSystemSchema,
        Type.Any({ description: 'The configuration of the file system that was created.' }),
      ]),
    ),
  },
  {
    ref: 'CreateFileSystemResponse',
    description: 'The response object returned after the file system is created.',
    examples: [
      {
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
    ],
  },
)

export type CreateFileSystemResponse = Static<typeof CreateFileSystemResponseSchema>

export const DirectoryPasswordSchema = Type.String({
  ref: 'DirectoryPassword',
  pattern: '^.{1,256}$',
  minLength: 1,
  maxLength: 256,
})

export type DirectoryPassword = Static<typeof DirectoryPasswordSchema>

export const SelfManagedActiveDirectoryConfigurationSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      ActiveDirectoryFullyQualifiedNameSchema,
      Type.Any({
        description:
          'The fully qualified domain name of the self-managed AD directory, such as <code>corp.example.com</code>.',
      }),
    ]),
    OrganizationalUnitDistinguishedName: Type.Optional(
      Type.Intersect([
        OrganizationalUnitDistinguishedNameSchema,
        Type.Any({
          description:
            '<p>(Optional) The fully qualified distinguished name of the organizational unit within your self-managed AD directory. Amazon FSx only accepts OU as the direct parent of the file system. An example is <code>OU=FSx,DC=yourdomain,DC=corp,DC=com</code>. To learn more, see <a href="https://tools.ietf.org/html/rfc2253">RFC 2253</a>. If none is provided, the FSx file system is created in the default location of your self-managed AD directory. </p> <important> <p>Only Organizational Unit (OU) objects can be the direct parent of the file system that you\'re creating.</p> </important>',
        }),
      ]),
    ),
    FileSystemAdministratorsGroup: Type.Optional(
      Type.Intersect([
        FileSystemAdministratorsGroupNameSchema,
        Type.Any({
          description:
            "(Optional) The name of the domain group whose members are granted administrative privileges for the file system. Administrative privileges include taking ownership of files and folders, setting audit controls (audit ACLs) on files and folders, and administering the file system remotely by using the FSx Remote PowerShell. The group that you specify must already exist in your domain. If you don't provide one, your AD domain's Domain Admins group is used.",
        }),
      ]),
    ),
    UserName: Type.Intersect([
      DirectoryUserNameSchema,
      Type.Any({
        description:
          'The user name for the service account on your self-managed AD domain that Amazon FSx will use to join to your AD domain. This account must have the permission to join computers to the domain in the organizational unit provided in <code>OrganizationalUnitDistinguishedName</code>, or in the default location of your AD domain.',
      }),
    ]),
    Password: Type.Intersect([
      DirectoryPasswordSchema,
      Type.Any({
        description:
          'The password for the service account on your self-managed AD domain that Amazon FSx will use to join to your AD domain.',
      }),
    ]),
    DnsIps: Type.Intersect([
      DnsIpsSchema,
      Type.Any({
        description:
          'A list of up to three IP addresses of DNS servers or domain controllers in the self-managed AD directory. ',
      }),
    ]),
  },
  {
    ref: 'SelfManagedActiveDirectoryConfiguration',
    description:
      'The configuration that Amazon FSx uses to join a FSx for Windows File Server file system or an ONTAP storage virtual machine (SVM) to a self-managed (including on-premises) Microsoft Active Directory (AD) directory. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/self-managed-AD.html"> Using Amazon FSx with your self-managed Microsoft Active Directory</a> or <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/managing-svms.html">Managing SVMs</a>.',
  },
)

export type SelfManagedActiveDirectoryConfiguration = Static<
  typeof SelfManagedActiveDirectoryConfigurationSchema
>

export const WindowsAuditLogCreateConfigurationSchema = Type.Object(
  {
    FileAccessAuditLogLevel: Type.Intersect([
      WindowsAccessAuditLogLevelSchema,
      Type.Any({
        description:
          '<p>Sets which attempt type is logged by Amazon FSx for file and folder accesses.</p> <ul> <li> <p> <code>SUCCESS_ONLY</code> - only successful attempts to access files or folders are logged.</p> </li> <li> <p> <code>FAILURE_ONLY</code> - only failed attempts to access files or folders are logged.</p> </li> <li> <p> <code>SUCCESS_AND_FAILURE</code> - both successful attempts and failed attempts to access files or folders are logged.</p> </li> <li> <p> <code>DISABLED</code> - access auditing of files and folders is turned off.</p> </li> </ul>',
      }),
    ]),
    FileShareAccessAuditLogLevel: Type.Intersect([
      WindowsAccessAuditLogLevelSchema,
      Type.Any({
        description:
          '<p>Sets which attempt type is logged by Amazon FSx for file share accesses.</p> <ul> <li> <p> <code>SUCCESS_ONLY</code> - only successful attempts to access file shares are logged.</p> </li> <li> <p> <code>FAILURE_ONLY</code> - only failed attempts to access file shares are logged.</p> </li> <li> <p> <code>SUCCESS_AND_FAILURE</code> - both successful attempts and failed attempts to access file shares are logged.</p> </li> <li> <p> <code>DISABLED</code> - access auditing of file shares is turned off.</p> </li> </ul>',
      }),
    ]),
    AuditLogDestination: Type.Optional(
      Type.Intersect([
        GeneralARNSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) that specifies the destination of the audit logs.</p> <p>The destination can be any Amazon CloudWatch Logs log group ARN or Amazon Kinesis Data Firehose delivery stream ARN, with the following requirements:</p> <ul> <li> <p>The destination ARN that you provide (either CloudWatch Logs log group or Kinesis Data Firehose delivery stream) must be in the same Amazon Web Services partition, Amazon Web Services Region, and Amazon Web Services account as your Amazon FSx file system.</p> </li> <li> <p>The name of the Amazon CloudWatch Logs log group must begin with the <code>/aws/fsx</code> prefix. The name of the Amazon Kinesis Data Firehouse delivery stream must begin with the <code>aws-fsx</code> prefix.</p> </li> <li> <p>If you do not provide a destination in <code>AuditLogDestination</code>, Amazon FSx will create and use a log stream in the CloudWatch Logs <code>/aws/fsx/windows</code> log group.</p> </li> <li> <p>If <code>AuditLogDestination</code> is provided and the resource does not exist, the request will fail with a <code>BadRequest</code> error.</p> </li> <li> <p>If <code>FileAccessAuditLogLevel</code> and <code>FileShareAccessAuditLogLevel</code> are both set to <code>DISABLED</code>, you cannot specify a destination in <code>AuditLogDestination</code>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'WindowsAuditLogCreateConfiguration',
    description:
      'The Windows file access auditing configuration used when creating or updating an Amazon FSx for Windows File Server file system.',
  },
)

export type WindowsAuditLogCreateConfiguration = Static<
  typeof WindowsAuditLogCreateConfigurationSchema
>

export const CreateFileSystemWindowsConfigurationSchema = Type.Object(
  {
    ActiveDirectoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({
          description:
            "The ID for an existing Amazon Web Services Managed Microsoft Active Directory (AD) instance that the file system should join when it's created.",
        }),
      ]),
    ),
    SelfManagedActiveDirectoryConfiguration: Type.Optional(
      SelfManagedActiveDirectoryConfigurationSchema,
    ),
    DeploymentType: Type.Optional(
      Type.Intersect([
        WindowsDeploymentTypeSchema,
        Type.Any({
          description:
            '<p>Specifies the file system deployment type, valid values are the following:</p> <ul> <li> <p> <code>MULTI_AZ_1</code> - Deploys a high availability file system that is configured for Multi-AZ redundancy to tolerate temporary Availability Zone (AZ) unavailability. You can only deploy a Multi-AZ file system in Amazon Web Services Regions that have a minimum of three Availability Zones. Also supports HDD storage type</p> </li> <li> <p> <code>SINGLE_AZ_1</code> - (Default) Choose to deploy a file system that is configured for single AZ redundancy.</p> </li> <li> <p> <code>SINGLE_AZ_2</code> - The latest generation Single AZ file system. Specifies a file system that is configured for single AZ redundancy and supports HDD storage type.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/high-availability-multiAZ.html"> Availability and Durability: Single-AZ and Multi-AZ File Systems</a>.</p>',
        }),
      ]),
    ),
    PreferredSubnetId: Type.Optional(
      Type.Intersect([
        SubnetIdSchema,
        Type.Any({
          description:
            'Required when <code>DeploymentType</code> is set to <code>MULTI_AZ_1</code>. This specifies the subnet in which you want the preferred file server to be located. For in-Amazon Web Services applications, we recommend that you launch your clients in the same Availability Zone (AZ) as your preferred file server to reduce cross-AZ data transfer costs and minimize latency. ',
        }),
      ]),
    ),
    ThroughputCapacity: Type.Intersect([
      MegabytesPerSecondSchema,
      Type.Any({
        description:
          'Sets the throughput capacity of an Amazon FSx file system, measured in megabytes per second (MB/s), in 2 to the <i>n</i>th increments, between 2^3 (8) and 2^11 (2048).',
      }),
    ]),
    WeeklyMaintenanceStartTime: Type.Optional(
      Type.Intersect([
        WeeklyTimeSchema,
        Type.Any({
          description:
            'The preferred start time to perform weekly maintenance, formatted d:HH:MM in the UTC time zone, where d is the weekday number, from 1 through 7, beginning with Monday and ending with Sunday.',
        }),
      ]),
    ),
    DailyAutomaticBackupStartTime: Type.Optional(
      Type.Intersect([
        DailyTimeSchema,
        Type.Any({
          description:
            'The preferred time to take daily automatic backups, formatted HH:MM in the UTC time zone.',
        }),
      ]),
    ),
    AutomaticBackupRetentionDays: Type.Optional(
      Type.Intersect([
        AutomaticBackupRetentionDaysSchema,
        Type.Any({
          description:
            'The number of days to retain automatic backups. The default is to retain backups for 7 days. Setting this value to 0 disables the creation of automatic backups. The maximum retention period for backups is 90 days.',
        }),
      ]),
    ),
    CopyTagsToBackups: Type.Optional(
      Type.Intersect([
        FlagSchema,
        Type.Any({
          description:
            "A boolean flag indicating whether tags for the file system should be copied to backups. This value defaults to false. If it's set to true, all tags for the file system are copied to all automatic and user-initiated backups where the user doesn't specify tags. If this value is true, and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the file system, regardless of this value.",
        }),
      ]),
    ),
    Aliases: Type.Optional(
      Type.Intersect([
        AlternateDNSNamesSchema,
        Type.Any({
          description:
            '<p>An array of one or more DNS alias names that you want to associate with the Amazon FSx file system. Aliases allow you to use existing DNS names to access the data in your Amazon FSx file system. You can associate up to 50 aliases with a file system at any time. You can associate additional DNS aliases after you create the file system using the AssociateFileSystemAliases operation. You can remove DNS aliases from the file system after it is created using the DisassociateFileSystemAliases operation. You only need to specify the alias name in the request payload.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-dns-aliases.html">Working with DNS Aliases</a> and <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/walkthrough05-file-system-custom-CNAME.html">Walkthrough 5: Using DNS aliases to access your file system</a>, including additional steps you must take to be able to access your file system using a DNS alias.</p> <p>An alias name has to meet the following requirements:</p> <ul> <li> <p>Formatted as a fully-qualified domain name (FQDN), <code>hostname.domain</code>, for example, <code>accounting.example.com</code>.</p> </li> <li> <p>Can contain alphanumeric characters, the underscore (_), and the hyphen (-).</p> </li> <li> <p>Cannot start or end with a hyphen.</p> </li> <li> <p>Can start with a numeric.</p> </li> </ul> <p>For DNS alias names, Amazon FSx stores alphabetic characters as lowercase letters (a-z), regardless of how you specify them: as uppercase letters, lowercase letters, or the corresponding letters in escape codes.</p>',
        }),
      ]),
    ),
    AuditLogConfiguration: Type.Optional(
      Type.Intersect([
        WindowsAuditLogCreateConfigurationSchema,
        Type.Any({
          description:
            'The configuration that Amazon FSx for Windows File Server uses to audit and log user accesses of files, folders, and file shares on the Amazon FSx for Windows File Server file system.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateFileSystemWindowsConfiguration',
    description:
      'The configuration object for the Microsoft Windows file system used in <code>CreateFileSystem</code> and <code>CreateFileSystemFromBackup</code> operations.',
  },
)

export type CreateFileSystemWindowsConfiguration = Static<
  typeof CreateFileSystemWindowsConfigurationSchema
>

export const LustreLogCreateConfigurationSchema = Type.Object(
  {
    Level: Type.Intersect([
      LustreAccessAuditLogLevelSchema,
      Type.Any({
        description:
          '<p>Sets which data repository events are logged by Amazon FSx.</p> <ul> <li> <p> <code>WARN_ONLY</code> - only warning events are logged.</p> </li> <li> <p> <code>ERROR_ONLY</code> - only error events are logged.</p> </li> <li> <p> <code>WARN_ERROR</code> - both warning events and error events are logged.</p> </li> <li> <p> <code>DISABLED</code> - logging of data repository events is turned off.</p> </li> </ul>',
      }),
    ]),
    Destination: Type.Optional(
      Type.Intersect([
        GeneralARNSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) that specifies the destination of the logs.</p> <p>The destination can be any Amazon CloudWatch Logs log group ARN, with the following requirements:</p> <ul> <li> <p>The destination ARN that you provide must be in the same Amazon Web Services partition, Amazon Web Services Region, and Amazon Web Services account as your Amazon FSx file system.</p> </li> <li> <p>The name of the Amazon CloudWatch Logs log group must begin with the <code>/aws/fsx</code> prefix.</p> </li> <li> <p>If you do not provide a destination, Amazon FSx will create and use a log stream in the CloudWatch Logs <code>/aws/fsx/lustre</code> log group (for Amazon FSx for Lustre) or <code>/aws/fsx/filecache</code> (for Amazon File Cache).</p> </li> <li> <p>If <code>Destination</code> is provided and the resource does not exist, the request will fail with a <code>BadRequest</code> error.</p> </li> <li> <p>If <code>Level</code> is set to <code>DISABLED</code>, you cannot specify a destination in <code>Destination</code>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'LustreLogCreateConfiguration',
    description:
      "<p>The Lustre logging configuration used when creating or updating an Amazon FSx for Lustre file system. An Amazon File Cache is created with Lustre logging enabled by default, with a setting of <code>WARN_ERROR</code> for the logging events. which can't be changed.</p> <p>Lustre logging writes the enabled logging events for your file system or cache to Amazon CloudWatch Logs.</p>",
  },
)

export type LustreLogCreateConfiguration = Static<typeof LustreLogCreateConfigurationSchema>

export const CreateFileSystemLustreConfigurationSchema = Type.Object(
  {
    WeeklyMaintenanceStartTime: Type.Optional(
      Type.Intersect([
        WeeklyTimeSchema,
        Type.Any({
          description:
            '(Optional) The preferred start time to perform weekly maintenance, formatted d:HH:MM in the UTC time zone, where d is the weekday number, from 1 through 7, beginning with Monday and ending with Sunday.',
        }),
      ]),
    ),
    ImportPath: Type.Optional(
      Type.Intersect([
        ArchivePathSchema,
        Type.Any({
          description:
            "<p>(Optional) The path to the Amazon S3 bucket (including the optional prefix) that you're using as the data repository for your Amazon FSx for Lustre file system. The root of your FSx for Lustre file system will be mapped to the root of the Amazon S3 bucket you select. An example is <code>s3://import-bucket/optional-prefix</code>. If you specify a prefix after the Amazon S3 bucket name, only object keys with that prefix are loaded into the file system.</p> <note> <p>This parameter is not supported for file systems with a data repository association.</p> </note>",
        }),
      ]),
    ),
    ExportPath: Type.Optional(
      Type.Intersect([
        ArchivePathSchema,
        Type.Any({
          description:
            '<p>(Optional) Specifies the path in the Amazon S3 bucket where the root of your Amazon FSx file system is exported. The path must use the same Amazon S3 bucket as specified in ImportPath. You can provide an optional prefix to which new and changed data is to be exported from your Amazon FSx for Lustre file system. If an <code>ExportPath</code> value is not provided, Amazon FSx sets a default export path, <code>s3://import-bucket/FSxLustre[creation-timestamp]</code>. The timestamp is in UTC format, for example <code>s3://import-bucket/FSxLustre20181105T222312Z</code>.</p> <p>The Amazon S3 export bucket must be the same as the import bucket specified by <code>ImportPath</code>. If you specify only a bucket name, such as <code>s3://import-bucket</code>, you get a 1:1 mapping of file system objects to S3 bucket objects. This mapping means that the input data in S3 is overwritten on export. If you provide a custom prefix in the export path, such as <code>s3://import-bucket/[custom-optional-prefix]</code>, Amazon FSx exports the contents of your file system to that export prefix in the Amazon S3 bucket.</p> <note> <p>This parameter is not supported for file systems with a data repository association.</p> </note>',
        }),
      ]),
    ),
    ImportedFileChunkSize: Type.Optional(
      Type.Intersect([
        MegabytesSchema,
        Type.Any({
          description:
            '<p>(Optional) For files imported from a data repository, this value determines the stripe count and maximum amount of data per file (in MiB) stored on a single physical disk. The maximum number of disks that a single file can be striped across is limited by the total number of disks that make up the file system.</p> <p>The default chunk size is 1,024 MiB (1 GiB) and can go as high as 512,000 MiB (500 GiB). Amazon S3 objects have a maximum size of 5 TB.</p> <note> <p>This parameter is not supported for file systems with a data repository association.</p> </note>',
        }),
      ]),
    ),
    DeploymentType: Type.Optional(
      Type.Intersect([
        LustreDeploymentTypeSchema,
        Type.Any({
          description:
            '<p>(Optional) Choose <code>SCRATCH_1</code> and <code>SCRATCH_2</code> deployment types when you need temporary storage and shorter-term processing of data. The <code>SCRATCH_2</code> deployment type provides in-transit encryption of data and higher burst throughput capacity than <code>SCRATCH_1</code>.</p> <p>Choose <code>PERSISTENT_1</code> for longer-term storage and for throughput-focused workloads that aren’t latency-sensitive. <code>PERSISTENT_1</code> supports encryption of data in transit, and is available in all Amazon Web Services Regions in which FSx for Lustre is available.</p> <p>Choose <code>PERSISTENT_2</code> for longer-term storage and for latency-sensitive workloads that require the highest levels of IOPS/throughput. <code>PERSISTENT_2</code> supports SSD storage, and offers higher <code>PerUnitStorageThroughput</code> (up to 1000 MB/s/TiB). <code>PERSISTENT_2</code> is available in a limited number of Amazon Web Services Regions. For more information, and an up-to-date list of Amazon Web Services Regions in which <code>PERSISTENT_2</code> is available, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/using-fsx-lustre.html#lustre-deployment-types">File system deployment options for FSx for Lustre</a> in the <i>Amazon FSx for Lustre User Guide</i>.</p> <note> <p>If you choose <code>PERSISTENT_2</code>, and you set <code>FileSystemTypeVersion</code> to <code>2.10</code>, the <code>CreateFileSystem</code> operation fails.</p> </note> <p>Encryption of data in transit is automatically turned on when you access <code>SCRATCH_2</code>, <code>PERSISTENT_1</code> and <code>PERSISTENT_2</code> file systems from Amazon EC2 instances that support automatic encryption in the Amazon Web Services Regions where they are available. For more information about encryption in transit for FSx for Lustre file systems, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/encryption-in-transit-fsxl.html">Encrypting data in transit</a> in the <i>Amazon FSx for Lustre User Guide</i>. </p> <p>(Default = <code>SCRATCH_1</code>)</p>',
        }),
      ]),
    ),
    AutoImportPolicy: Type.Optional(
      Type.Intersect([
        AutoImportPolicyTypeSchema,
        Type.Any({
          description:
            '<p> (Optional) When you create your file system, your existing S3 objects appear as file and directory listings. Use this parameter to choose how Amazon FSx keeps your file and directory listings up to date as you add or modify objects in your linked S3 bucket. <code>AutoImportPolicy</code> can have the following values:</p> <ul> <li> <p> <code>NONE</code> - (Default) AutoImport is off. Amazon FSx only updates file and directory listings from the linked S3 bucket when the file system is created. FSx does not update file and directory listings for any new or changed objects after choosing this option.</p> </li> <li> <p> <code>NEW</code> - AutoImport is on. Amazon FSx automatically imports directory listings of any new objects added to the linked S3 bucket that do not currently exist in the FSx file system. </p> </li> <li> <p> <code>NEW_CHANGED</code> - AutoImport is on. Amazon FSx automatically imports file and directory listings of any new objects added to the S3 bucket and any existing objects that are changed in the S3 bucket after you choose this option.</p> </li> <li> <p> <code>NEW_CHANGED_DELETED</code> - AutoImport is on. Amazon FSx automatically imports file and directory listings of any new objects added to the S3 bucket, any existing objects that are changed in the S3 bucket, and any objects that were deleted in the S3 bucket.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/older-deployment-types.html#legacy-auto-import-from-s3"> Automatically import updates from your S3 bucket</a>.</p> <note> <p>This parameter is not supported for file systems with a data repository association.</p> </note>',
        }),
      ]),
    ),
    PerUnitStorageThroughput: Type.Optional(
      Type.Intersect([
        PerUnitStorageThroughputSchema,
        Type.Any({
          description:
            '<p>Required with <code>PERSISTENT_1</code> and <code>PERSISTENT_2</code> deployment types, provisions the amount of read and write throughput for each 1 tebibyte (TiB) of file system storage capacity, in MB/s/TiB. File system throughput capacity is calculated by multiplying ﬁle system storage capacity (TiB) by the <code>PerUnitStorageThroughput</code> (MB/s/TiB). For a 2.4-TiB ﬁle system, provisioning 50 MB/s/TiB of <code>PerUnitStorageThroughput</code> yields 120 MB/s of ﬁle system throughput. You pay for the amount of throughput that you provision. </p> <p>Valid values:</p> <ul> <li> <p>For <code>PERSISTENT_1</code> SSD storage: 50, 100, 200 MB/s/TiB.</p> </li> <li> <p>For <code>PERSISTENT_1</code> HDD storage: 12, 40 MB/s/TiB.</p> </li> <li> <p>For <code>PERSISTENT_2</code> SSD storage: 125, 250, 500, 1000 MB/s/TiB.</p> </li> </ul>',
        }),
      ]),
    ),
    DailyAutomaticBackupStartTime: Type.Optional(DailyTimeSchema),
    AutomaticBackupRetentionDays: Type.Optional(AutomaticBackupRetentionDaysSchema),
    CopyTagsToBackups: Type.Optional(
      Type.Intersect([
        FlagSchema,
        Type.Any({
          description:
            '<p>(Optional) Not available for use with file systems that are linked to a data repository. A boolean flag indicating whether tags for the file system should be copied to backups. The default value is false. If <code>CopyTagsToBackups</code> is set to true, all file system tags are copied to all automatic and user-initiated backups when the user doesn\'t specify any backup-specific tags. If <code>CopyTagsToBackups</code> is set to true and you specify one or more backup tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the file system, regardless of this value.</p> <p>(Default = <code>false</code>)</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/using-backups-fsx.html"> Working with backups</a> in the <i>Amazon FSx for Lustre User Guide</i>.</p>',
        }),
      ]),
    ),
    DriveCacheType: Type.Optional(
      Type.Intersect([
        DriveCacheTypeSchema,
        Type.Any({
          description:
            '<p>The type of drive cache used by <code>PERSISTENT_1</code> file systems that are provisioned with HDD storage devices. This parameter is required when storage type is HDD. Set this property to <code>READ</code> to improve the performance for frequently accessed files by caching up to 20% of the total storage capacity of the file system.</p> <p>This parameter is required when <code>StorageType</code> is set to <code>HDD</code>.</p>',
        }),
      ]),
    ),
    DataCompressionType: Type.Optional(
      Type.Intersect([
        DataCompressionTypeSchema,
        Type.Any({
          description:
            '<p>Sets the data compression configuration for the file system. <code>DataCompressionType</code> can have the following values:</p> <ul> <li> <p> <code>NONE</code> - (Default) Data compression is turned off when the file system is created.</p> </li> <li> <p> <code>LZ4</code> - Data compression is turned on with the LZ4 algorithm.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/data-compression.html">Lustre data compression</a> in the <i>Amazon FSx for Lustre User Guide</i>.</p>',
        }),
      ]),
    ),
    LogConfiguration: Type.Optional(
      Type.Intersect([
        LustreLogCreateConfigurationSchema,
        Type.Any({
          description:
            'The Lustre logging configuration used when creating an Amazon FSx for Lustre file system. When logging is enabled, Lustre logs error and warning events for data repositories associated with your file system to Amazon CloudWatch Logs.',
        }),
      ]),
    ),
    RootSquashConfiguration: Type.Optional(
      Type.Intersect([
        LustreRootSquashConfigurationSchema,
        Type.Any({
          description:
            'The Lustre root squash configuration used when creating an Amazon FSx for Lustre file system. When enabled, root squash restricts root-level access from clients that try to access your file system as a root user.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateFileSystemLustreConfiguration',
    description:
      '<p>The Lustre configuration for the file system being created.</p> <note> <p>The following parameters are not supported for file systems with a data repository association created with .</p> <ul> <li> <p> <code>AutoImportPolicy</code> </p> </li> <li> <p> <code>ExportPath</code> </p> </li> <li> <p> <code>ImportedChunkSize</code> </p> </li> <li> <p> <code>ImportPath</code> </p> </li> </ul> </note>',
  },
)

export type CreateFileSystemLustreConfiguration = Static<
  typeof CreateFileSystemLustreConfigurationSchema
>

export const AdminPasswordSchema = Type.String({
  ref: 'AdminPassword',
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{8,50}$',
  minLength: 8,
  maxLength: 50,
})

export type AdminPassword = Static<typeof AdminPasswordSchema>

export const CreateFileSystemOntapConfigurationSchema = Type.Object(
  {
    AutomaticBackupRetentionDays: Type.Optional(AutomaticBackupRetentionDaysSchema),
    DailyAutomaticBackupStartTime: Type.Optional(DailyTimeSchema),
    DeploymentType: Type.Intersect([
      OntapDeploymentTypeSchema,
      Type.Any({
        description:
          '<p>Specifies the FSx for ONTAP file system deployment type to use in creating the file system. </p> <ul> <li> <p> <code>MULTI_AZ_1</code> - (Default) A high availability file system configured for Multi-AZ redundancy to tolerate temporary Availability Zone (AZ) unavailability. </p> </li> <li> <p> <code>SINGLE_AZ_1</code> - A file system configured for Single-AZ redundancy.</p> </li> </ul> <p>For information about the use cases for Multi-AZ and Single-AZ deployments, refer to <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/high-availability-AZ.html">Choosing a file system deployment type</a>. </p>',
      }),
    ]),
    EndpointIpAddressRange: Type.Optional(
      Type.Intersect([
        IpAddressRangeSchema,
        Type.Any({
          description:
            "(Multi-AZ only) Specifies the IP address range in which the endpoints to access your file system will be created. By default in the Amazon FSx API, Amazon FSx selects an unused IP address range for you from the 198.19.* range. By default in the Amazon FSx console, Amazon FSx chooses the last 64 IP addresses from the VPC’s primary CIDR range to use as the endpoint IP address range for the file system. You can have overlapping endpoint IP addresses for file systems deployed in the same VPC/route tables, as long as they don't overlap with any subnet.",
        }),
      ]),
    ),
    FsxAdminPassword: Type.Optional(
      Type.Intersect([
        AdminPasswordSchema,
        Type.Any({
          description:
            'The ONTAP administrative password for the <code>fsxadmin</code> user with which you administer your file system using the NetApp ONTAP CLI and REST API.',
        }),
      ]),
    ),
    DiskIopsConfiguration: Type.Optional(
      Type.Intersect([
        DiskIopsConfigurationSchema,
        Type.Any({ description: 'The SSD IOPS configuration for the FSx for ONTAP file system.' }),
      ]),
    ),
    PreferredSubnetId: Type.Optional(
      Type.Intersect([
        SubnetIdSchema,
        Type.Any({
          description:
            'Required when <code>DeploymentType</code> is set to <code>MULTI_AZ_1</code>. This specifies the subnet in which you want the preferred file server to be located.',
        }),
      ]),
    ),
    RouteTableIds: Type.Optional(
      Type.Intersect([
        RouteTableIdsSchema,
        Type.Any({
          description:
            "(Multi-AZ only) Specifies the virtual private cloud (VPC) route tables in which your file system's endpoints will be created. You should specify all VPC route tables associated with the subnets in which your clients are located. By default, Amazon FSx selects your VPC's default route table.",
        }),
      ]),
    ),
    ThroughputCapacity: Type.Intersect([
      MegabytesPerSecondSchema,
      Type.Any({
        description:
          "Sets the throughput capacity for the file system that you're creating. Valid values are 128, 256, 512, 1024, 2048, and 4096 MBps.",
      }),
    ]),
    WeeklyMaintenanceStartTime: Type.Optional(WeeklyTimeSchema),
  },
  {
    ref: 'CreateFileSystemOntapConfiguration',
    description:
      'The ONTAP configuration properties of the FSx for ONTAP file system that you are creating.',
  },
)

export type CreateFileSystemOntapConfiguration = Static<
  typeof CreateFileSystemOntapConfigurationSchema
>

export const OpenZFSCreateRootVolumeConfigurationSchema = Type.Object(
  {
    RecordSizeKiB: Type.Optional(
      Type.Intersect([
        IntegerRecordSizeKiBSchema,
        Type.Any({
          description:
            'Specifies the record size of an OpenZFS root volume, in kibibytes (KiB). Valid values are 4, 8, 16, 32, 64, 128, 256, 512, or 1024 KiB. The default is 128 KiB. Most workloads should use the default record size. Database workflows can benefit from a smaller record size, while streaming workflows can benefit from a larger record size. For additional guidance on setting a custom record size, see <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/performance.html#performance-tips-zfs"> Tips for maximizing performance</a> in the <i>Amazon FSx for OpenZFS User Guide</i>.',
        }),
      ]),
    ),
    DataCompressionType: Type.Optional(
      Type.Intersect([
        OpenZFSDataCompressionTypeSchema,
        Type.Any({
          description:
            "<p>Specifies the method used to compress the data on the volume. The compression type is <code>NONE</code> by default.</p> <ul> <li> <p> <code>NONE</code> - Doesn't compress the data on the volume. <code>NONE</code> is the default.</p> </li> <li> <p> <code>ZSTD</code> - Compresses the data in the volume using the Zstandard (ZSTD) compression algorithm. Compared to LZ4, Z-Standard provides a better compression ratio to minimize on-disk storage utilization.</p> </li> <li> <p> <code>LZ4</code> - Compresses the data in the volume using the LZ4 compression algorithm. Compared to Z-Standard, LZ4 is less compute-intensive and delivers higher write throughput speeds.</p> </li> </ul>",
        }),
      ]),
    ),
    NfsExports: Type.Optional(
      Type.Intersect([
        OpenZFSNfsExportsSchema,
        Type.Any({ description: 'The configuration object for mounting a file system.' }),
      ]),
    ),
    UserAndGroupQuotas: Type.Optional(
      Type.Intersect([
        OpenZFSUserAndGroupQuotasSchema,
        Type.Any({
          description:
            'An object specifying how much storage users or groups can use on the volume.',
        }),
      ]),
    ),
    CopyTagsToSnapshots: Type.Optional(
      Type.Intersect([
        FlagSchema,
        Type.Any({
          description:
            "A Boolean value indicating whether tags for the volume should be copied to snapshots of the volume. This value defaults to <code>false</code>. If it's set to <code>true</code>, all tags for the volume are copied to snapshots where the user doesn't specify tags. If this value is <code>true</code> and you specify one or more tags, only the specified tags are copied to snapshots. If you specify one or more tags when creating the snapshot, no tags are copied from the volume, regardless of this value. ",
        }),
      ]),
    ),
    ReadOnly: Type.Optional(
      Type.Intersect([
        ReadOnlySchema,
        Type.Any({
          description:
            'A Boolean value indicating whether the volume is read-only. Setting this value to <code>true</code> can be useful after you have completed changes to a volume and no longer want changes to occur. ',
        }),
      ]),
    ),
  },
  {
    ref: 'OpenZFSCreateRootVolumeConfiguration',
    description: 'The configuration of an Amazon FSx for OpenZFS root volume.',
  },
)

export type OpenZFSCreateRootVolumeConfiguration = Static<
  typeof OpenZFSCreateRootVolumeConfigurationSchema
>

export const CreateFileSystemOpenZFSConfigurationSchema = Type.Object(
  {
    AutomaticBackupRetentionDays: Type.Optional(AutomaticBackupRetentionDaysSchema),
    CopyTagsToBackups: Type.Optional(
      Type.Intersect([
        FlagSchema,
        Type.Any({
          description:
            "A Boolean value indicating whether tags for the file system should be copied to backups. This value defaults to <code>false</code>. If it's set to <code>true</code>, all tags for the file system are copied to all automatic and user-initiated backups where the user doesn't specify tags. If this value is <code>true</code>, and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the file system, regardless of this value.",
        }),
      ]),
    ),
    CopyTagsToVolumes: Type.Optional(
      Type.Intersect([
        FlagSchema,
        Type.Any({
          description:
            "A Boolean value indicating whether tags for the file system should be copied to volumes. This value defaults to <code>false</code>. If it's set to <code>true</code>, all tags for the file system are copied to volumes where the user doesn't specify tags. If this value is <code>true</code>, and you specify one or more tags, only the specified tags are copied to volumes. If you specify one or more tags when creating the volume, no tags are copied from the file system, regardless of this value.",
        }),
      ]),
    ),
    DailyAutomaticBackupStartTime: Type.Optional(DailyTimeSchema),
    DeploymentType: Type.Intersect([
      OpenZFSDeploymentTypeSchema,
      Type.Any({
        description:
          '<p>Specifies the file system deployment type. Single AZ deployment types are configured for redundancy within a single Availability Zone in an Amazon Web Services Region . Valid values are the following:</p> <ul> <li> <p> <code>SINGLE_AZ_1</code>- (Default) Creates file systems with throughput capacities of 64 - 4,096 MB/s. <code>Single_AZ_1</code> is available in all Amazon Web Services Regions where Amazon FSx for OpenZFS is available, except US West (Oregon).</p> </li> <li> <p> <code>SINGLE_AZ_2</code>- Creates file systems with throughput capacities of 160 - 10,240 MB/s using an NVMe L2ARC cache. <code>Single_AZ_2</code> is available only in the US East (N. Virginia), US East (Ohio), US West (Oregon), and Europe (Ireland) Amazon Web Services Regions.</p> </li> </ul> <p>For more information, see: <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/availability-durability.html#available-aws-regions">Deployment type availability</a> and <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/performance.html#zfs-fs-performance">File system performance</a> in the <i>Amazon FSx for OpenZFS User Guide</i>.</p>',
      }),
    ]),
    ThroughputCapacity: Type.Intersect([
      MegabytesPerSecondSchema,
      Type.Any({
        description:
          '<p>Specifies the throughput of an Amazon FSx for OpenZFS file system, measured in megabytes per second (MB/s). Valid values depend on the DeploymentType you choose, as follows:</p> <ul> <li> <p>For <code>SINGLE_AZ_1</code>, valid values are 64, 128, 256, 512, 1024, 2048, 3072, or 4096 MB/s.</p> </li> <li> <p>For <code>SINGLE_AZ_2</code>, valid values are 160, 320, 640, 1280, 2560, 3840, 5120, 7680, or 10240 MB/s.</p> </li> </ul> <p>You pay for additional throughput capacity that you provision.</p>',
      }),
    ]),
    WeeklyMaintenanceStartTime: Type.Optional(WeeklyTimeSchema),
    DiskIopsConfiguration: Type.Optional(DiskIopsConfigurationSchema),
    RootVolumeConfiguration: Type.Optional(
      Type.Intersect([
        OpenZFSCreateRootVolumeConfigurationSchema,
        Type.Any({
          description:
            'The configuration Amazon FSx uses when creating the root value of the Amazon FSx for OpenZFS file system. All volumes are children of the root volume. ',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateFileSystemOpenZFSConfiguration',
    description:
      'The Amazon FSx for OpenZFS configuration properties for the file system that you are creating.',
  },
)

export type CreateFileSystemOpenZFSConfiguration = Static<
  typeof CreateFileSystemOpenZFSConfigurationSchema
>

export const CreateFileSystemRequestSchema = Type.Object(
  {
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'A string of up to 63 ASCII characters that Amazon FSx uses to ensure idempotent creation. This string is automatically filled on your behalf when you use the Command Line Interface (CLI) or an Amazon Web Services SDK.',
        }),
      ]),
    ),
    FileSystemType: Type.Intersect([
      FileSystemTypeSchema,
      Type.Any({
        description:
          'The type of Amazon FSx file system to create. Valid values are <code>WINDOWS</code>, <code>LUSTRE</code>, <code>ONTAP</code>, and <code>OPENZFS</code>.',
      }),
    ]),
    StorageCapacity: Type.Intersect([
      StorageCapacitySchema,
      Type.Any({
        description:
          "<p>Sets the storage capacity of the file system that you're creating, in gibibytes (GiB).</p> <p> <b>FSx for Lustre file systems</b> - The amount of storage capacity that you can configure depends on the value that you set for <code>StorageType</code> and the Lustre <code>DeploymentType</code>, as follows:</p> <ul> <li> <p>For <code>SCRATCH_2</code>, <code>PERSISTENT_2</code> and <code>PERSISTENT_1</code> deployment types using SSD storage type, the valid values are 1200 GiB, 2400 GiB, and increments of 2400 GiB.</p> </li> <li> <p>For <code>PERSISTENT_1</code> HDD file systems, valid values are increments of 6000 GiB for 12 MB/s/TiB file systems and increments of 1800 GiB for 40 MB/s/TiB file systems.</p> </li> <li> <p>For <code>SCRATCH_1</code> deployment type, valid values are 1200 GiB, 2400 GiB, and increments of 3600 GiB.</p> </li> </ul> <p> <b>FSx for ONTAP file systems</b> - The amount of storage capacity that you can configure is from 1024 GiB up to 196,608 GiB (192 TiB).</p> <p> <b>FSx for OpenZFS file systems</b> - The amount of storage capacity that you can configure is from 64 GiB up to 524,288 GiB (512 TiB).</p> <p> <b>FSx for Windows File Server file systems</b> - The amount of storage capacity that you can configure depends on the value that you set for <code>StorageType</code> as follows:</p> <ul> <li> <p>For SSD storage, valid values are 32 GiB-65,536 GiB (64 TiB).</p> </li> <li> <p>For HDD storage, valid values are 2000 GiB-65,536 GiB (64 TiB).</p> </li> </ul>",
      }),
    ]),
    StorageType: Type.Optional(
      Type.Intersect([
        StorageTypeSchema,
        Type.Any({
          description:
            '<p>Sets the storage type for the file system that you\'re creating. Valid values are <code>SSD</code> and <code>HDD</code>.</p> <ul> <li> <p>Set to <code>SSD</code> to use solid state drive storage. SSD is supported on all Windows, Lustre, ONTAP, and OpenZFS deployment types.</p> </li> <li> <p>Set to <code>HDD</code> to use hard disk drive storage. HDD is supported on <code>SINGLE_AZ_2</code> and <code>MULTI_AZ_1</code> Windows file system deployment types, and on <code>PERSISTENT_1</code> Lustre file system deployment types. </p> </li> </ul> <p>Default value is <code>SSD</code>. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/optimize-fsx-costs.html#storage-type-options"> Storage type options</a> in the <i>FSx for Windows File Server User Guide</i> and <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/what-is.html#storage-options">Multiple storage options</a> in the <i>FSx for Lustre User Guide</i>. </p>',
        }),
      ]),
    ),
    SubnetIds: Type.Intersect([
      SubnetIdsSchema,
      Type.Any({
        description:
          '<p>Specifies the IDs of the subnets that the file system will be accessible from. For Windows and ONTAP <code>MULTI_AZ_1</code> deployment types,provide exactly two subnet IDs, one for the preferred file server and one for the standby file server. You specify one of these subnets as the preferred subnet using the <code>WindowsConfiguration &gt; PreferredSubnetID</code> or <code>OntapConfiguration &gt; PreferredSubnetID</code> properties. For more information about Multi-AZ file system configuration, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/high-availability-multiAZ.html"> Availability and durability: Single-AZ and Multi-AZ file systems</a> in the <i>Amazon FSx for Windows User Guide</i> and <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/high-availability-multiAZ.html"> Availability and durability</a> in the <i>Amazon FSx for ONTAP User Guide</i>.</p> <p>For Windows <code>SINGLE_AZ_1</code> and <code>SINGLE_AZ_2</code> and all Lustre deployment types, provide exactly one subnet ID. The file server is launched in that subnet\'s Availability Zone.</p>',
      }),
    ]),
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        SecurityGroupIdsSchema,
        Type.Any({
          description:
            "A list of IDs specifying the security groups to apply to all network interfaces created for file system access. This list isn't returned in later requests to describe the file system.",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            "The tags to apply to the file system that's being created. The key value of the <code>Name</code> tag appears in the console as the file system name.",
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(KmsKeyIdSchema),
    WindowsConfiguration: Type.Optional(
      Type.Intersect([
        CreateFileSystemWindowsConfigurationSchema,
        Type.Any({
          description:
            "The Microsoft Windows configuration for the file system that's being created. ",
        }),
      ]),
    ),
    LustreConfiguration: Type.Optional(CreateFileSystemLustreConfigurationSchema),
    OntapConfiguration: Type.Optional(CreateFileSystemOntapConfigurationSchema),
    FileSystemTypeVersion: Type.Optional(
      Type.Intersect([
        FileSystemTypeVersionSchema,
        Type.Any({
          description:
            "<p>(Optional) For FSx for Lustre file systems, sets the Lustre version for the file system that you're creating. Valid values are <code>2.10</code> and <code>2.12</code>:</p> <ul> <li> <p>2.10 is supported by the Scratch and Persistent_1 Lustre deployment types.</p> </li> <li> <p>2.12 is supported by all Lustre deployment types. <code>2.12</code> is required when setting FSx for Lustre <code>DeploymentType</code> to <code>PERSISTENT_2</code>.</p> </li> </ul> <p>Default value = <code>2.10</code>, except when <code>DeploymentType</code> is set to <code>PERSISTENT_2</code>, then the default is <code>2.12</code>.</p> <note> <p>If you set <code>FileSystemTypeVersion</code> to <code>2.10</code> for a <code>PERSISTENT_2</code> Lustre deployment type, the <code>CreateFileSystem</code> operation fails.</p> </note>",
        }),
      ]),
    ),
    OpenZFSConfiguration: Type.Optional(
      Type.Intersect([
        CreateFileSystemOpenZFSConfigurationSchema,
        Type.Any({
          description: "The OpenZFS configuration for the file system that's being created.",
        }),
      ]),
    ),
  },
  {
    ref: 'CreateFileSystemRequest',
    description: 'The request object used to create a new Amazon FSx file system.',
  },
)

export type CreateFileSystemRequest = Static<typeof CreateFileSystemRequestSchema>

export const ActiveDirectoryErrorSchema = Type.Any({ ref: 'ActiveDirectoryError' })

export type ActiveDirectoryError = Static<typeof ActiveDirectoryErrorSchema>

export const InvalidImportPathSchema = Type.Any({ ref: 'InvalidImportPath' })

export type InvalidImportPath = Static<typeof InvalidImportPathSchema>

export const InvalidExportPathSchema = Type.Any({ ref: 'InvalidExportPath' })

export type InvalidExportPath = Static<typeof InvalidExportPathSchema>

export const MissingFileSystemConfigurationSchema = Type.Any({
  ref: 'MissingFileSystemConfiguration',
})

export type MissingFileSystemConfiguration = Static<typeof MissingFileSystemConfigurationSchema>

export const CreateFileSystemFromBackupResponseSchema = Type.Object(
  {
    FileSystem: Type.Optional(
      Type.Intersect([
        FileSystemSchema,
        Type.Any({ description: 'A description of the file system.' }),
      ]),
    ),
  },
  {
    ref: 'CreateFileSystemFromBackupResponse',
    description: 'The response object for the <code>CreateFileSystemFromBackup</code> operation.',
    examples: [
      {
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
    ],
  },
)

export type CreateFileSystemFromBackupResponse = Static<
  typeof CreateFileSystemFromBackupResponseSchema
>

export const CreateFileSystemFromBackupRequestSchema = Type.Object(
  {
    BackupId: BackupIdSchema,
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'A string of up to 63 ASCII characters that Amazon FSx uses to ensure idempotent creation. This string is automatically filled on your behalf when you use the Command Line Interface (CLI) or an Amazon Web Services SDK.',
        }),
      ]),
    ),
    SubnetIds: Type.Intersect([
      SubnetIdsSchema,
      Type.Any({
        description:
          "<p>Specifies the IDs of the subnets that the file system will be accessible from. For Windows <code>MULTI_AZ_1</code> file system deployment types, provide exactly two subnet IDs, one for the preferred file server and one for the standby file server. You specify one of these subnets as the preferred subnet using the <code>WindowsConfiguration &gt; PreferredSubnetID</code> property.</p> <p>Windows <code>SINGLE_AZ_1</code> and <code>SINGLE_AZ_2</code> file system deployment types, Lustre file systems, and OpenZFS file systems provide exactly one subnet ID. The file server is launched in that subnet's Availability Zone.</p>",
      }),
    ]),
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        SecurityGroupIdsSchema,
        Type.Any({
          description:
            "A list of IDs for the security groups that apply to the specified network interfaces created for file system access. These security groups apply to all network interfaces. This value isn't returned in later <code>DescribeFileSystem</code> requests.",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'The tags to be applied to the file system at file system creation. The key value of the <code>Name</code> tag appears in the console as the file system name.',
        }),
      ]),
    ),
    WindowsConfiguration: Type.Optional(
      Type.Intersect([
        CreateFileSystemWindowsConfigurationSchema,
        Type.Any({ description: 'The configuration for this Microsoft Windows file system.' }),
      ]),
    ),
    LustreConfiguration: Type.Optional(CreateFileSystemLustreConfigurationSchema),
    StorageType: Type.Optional(
      Type.Intersect([
        StorageTypeSchema,
        Type.Any({
          description:
            "<p>Sets the storage type for the Windows or OpenZFS file system that you're creating from a backup. Valid values are <code>SSD</code> and <code>HDD</code>.</p> <ul> <li> <p>Set to <code>SSD</code> to use solid state drive storage. SSD is supported on all Windows and OpenZFS deployment types.</p> </li> <li> <p>Set to <code>HDD</code> to use hard disk drive storage. HDD is supported on <code>SINGLE_AZ_2</code> and <code>MULTI_AZ_1</code> FSx for Windows File Server file system deployment types.</p> </li> </ul> <p> The default value is <code>SSD</code>. </p> <note> <p>HDD and SSD storage types have different minimum storage capacity requirements. A restored file system's storage capacity is tied to the file system that was backed up. You can create a file system that uses HDD storage from a backup of a file system that used SSD storage if the original SSD file system had a storage capacity of at least 2000 GiB.</p> </note>",
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(KmsKeyIdSchema),
    FileSystemTypeVersion: Type.Optional(
      Type.Intersect([
        FileSystemTypeVersionSchema,
        Type.Any({
          description:
            "<p>Sets the version for the Amazon FSx for Lustre file system that you're creating from a backup. Valid values are <code>2.10</code> and <code>2.12</code>.</p> <p>You don't need to specify <code>FileSystemTypeVersion</code> because it will be applied using the backup's <code>FileSystemTypeVersion</code> setting. If you choose to specify <code>FileSystemTypeVersion</code> when creating from backup, the value must match the backup's <code>FileSystemTypeVersion</code> setting.</p>",
        }),
      ]),
    ),
    OpenZFSConfiguration: Type.Optional(
      Type.Intersect([
        CreateFileSystemOpenZFSConfigurationSchema,
        Type.Any({
          description: "The OpenZFS configuration for the file system that's being created. ",
        }),
      ]),
    ),
    StorageCapacity: Type.Optional(
      Type.Intersect([
        StorageCapacitySchema,
        Type.Any({
          description:
            "<p>Sets the storage capacity of the OpenZFS file system that you're creating from a backup, in gibibytes (GiB). Valid values are from 64 GiB up to 524,288 GiB (512 TiB). However, the value that you specify must be equal to or greater than the backup's storage capacity value. If you don't use the <code>StorageCapacity</code> parameter, the default is the backup's <code>StorageCapacity</code> value.</p> <p>If used to create a file system other than OpenZFS, you must provide a value that matches the backup's <code>StorageCapacity</code> value. If you provide any other value, Amazon FSx responds with a 400 Bad Request. </p>",
        }),
      ]),
    ),
  },
  {
    ref: 'CreateFileSystemFromBackupRequest',
    description: 'The request object for the <code>CreateFileSystemFromBackup</code> operation.',
  },
)

export type CreateFileSystemFromBackupRequest = Static<
  typeof CreateFileSystemFromBackupRequestSchema
>

export const CreateSnapshotResponseSchema = Type.Object(
  {
    Snapshot: Type.Optional(
      Type.Intersect([SnapshotSchema, Type.Any({ description: 'A description of the snapshot.' })]),
    ),
  },
  { ref: 'CreateSnapshotResponse' },
)

export type CreateSnapshotResponse = Static<typeof CreateSnapshotResponseSchema>

export const CreateSnapshotRequestSchema = Type.Object(
  {
    ClientRequestToken: Type.Optional(ClientRequestTokenSchema),
    Name: Type.Intersect([
      SnapshotNameSchema,
      Type.Any({ description: 'The name of the snapshot. ' }),
    ]),
    VolumeId: Type.Intersect([
      VolumeIdSchema,
      Type.Any({ description: 'The ID of the volume that you are taking a snapshot of.' }),
    ]),
    Tags: Type.Optional(TagsSchema),
  },
  { ref: 'CreateSnapshotRequest' },
)

export type CreateSnapshotRequest = Static<typeof CreateSnapshotRequestSchema>

export const NetBiosAliasSchema = Type.String({
  ref: 'NetBiosAlias',
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,255}$',
  minLength: 1,
  maxLength: 15,
})

export type NetBiosAlias = Static<typeof NetBiosAliasSchema>

export const SvmActiveDirectoryConfigurationSchema = Type.Object(
  {
    NetBiosName: Type.Optional(
      Type.Intersect([
        NetBiosAliasSchema,
        Type.Any({
          description:
            'The NetBIOS name of the Active Directory computer object that is joined to your SVM.',
        }),
      ]),
    ),
    SelfManagedActiveDirectoryConfiguration: Type.Optional(
      SelfManagedActiveDirectoryAttributesSchema,
    ),
  },
  {
    ref: 'SvmActiveDirectoryConfiguration',
    description:
      'Describes the configuration of the Microsoft Active Directory (AD) directory to which the Amazon FSx for ONTAP storage virtual machine (SVM) is joined. Pleae note, account credentials are not returned in the response payload.',
  },
)

export type SvmActiveDirectoryConfiguration = Static<typeof SvmActiveDirectoryConfigurationSchema>

export const SvmEndpointSchema = Type.Object(
  {
    DNSName: Type.Optional(DNSNameSchema),
    IpAddresses: Type.Optional(
      Type.Intersect([
        OntapEndpointIpAddressesSchema,
        Type.Any({ description: "The SVM endpoint's IP addresses." }),
      ]),
    ),
  },
  {
    ref: 'SvmEndpoint',
    description:
      'An Amazon FSx for NetApp ONTAP storage virtual machine (SVM) has four endpoints that are used to access data or to manage the SVM using the NetApp ONTAP CLI, REST API, or NetApp CloudManager. They are the <code>Iscsi</code>, <code>Management</code>, <code>Nfs</code>, and <code>Smb</code> endpoints.',
  },
)

export type SvmEndpoint = Static<typeof SvmEndpointSchema>

export const SvmEndpointsSchema = Type.Object(
  {
    Iscsi: Type.Optional(
      Type.Intersect([
        SvmEndpointSchema,
        Type.Any({
          description:
            'An endpoint for connecting using the Internet Small Computer Systems Interface (iSCSI) protocol.',
        }),
      ]),
    ),
    Management: Type.Optional(
      Type.Intersect([
        SvmEndpointSchema,
        Type.Any({
          description:
            'An endpoint for managing SVMs using the NetApp ONTAP CLI, NetApp ONTAP API, or NetApp CloudManager.',
        }),
      ]),
    ),
    Nfs: Type.Optional(
      Type.Intersect([
        SvmEndpointSchema,
        Type.Any({
          description: 'An endpoint for connecting using the Network File System (NFS) protocol.',
        }),
      ]),
    ),
    Smb: Type.Optional(
      Type.Intersect([
        SvmEndpointSchema,
        Type.Any({
          description: 'An endpoint for connecting using the Server Message Block (SMB) protocol.',
        }),
      ]),
    ),
  },
  {
    ref: 'SvmEndpoints',
    description:
      'An Amazon FSx for NetApp ONTAP storage virtual machine (SVM) has the following endpoints that are used to access data or to manage the SVM using the NetApp ONTAP CLI, REST API, or NetApp CloudManager.',
  },
)

export type SvmEndpoints = Static<typeof SvmEndpointsSchema>

export const StorageVirtualMachineLifecycleSchema = Type.Union(
  [
    Type.Literal('CREATED'),
    Type.Literal('CREATING'),
    Type.Literal('DELETING'),
    Type.Literal('FAILED'),
    Type.Literal('MISCONFIGURED'),
    Type.Literal('PENDING'),
  ],
  { ref: 'StorageVirtualMachineLifecycle' },
)

export type StorageVirtualMachineLifecycle = Static<typeof StorageVirtualMachineLifecycleSchema>

export const StorageVirtualMachineNameSchema = Type.String({
  ref: 'StorageVirtualMachineName',
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,47}$',
  minLength: 1,
  maxLength: 47,
})

export type StorageVirtualMachineName = Static<typeof StorageVirtualMachineNameSchema>

export const StorageVirtualMachineSubtypeSchema = Type.Union(
  [
    Type.Literal('DEFAULT'),
    Type.Literal('DP_DESTINATION'),
    Type.Literal('SYNC_DESTINATION'),
    Type.Literal('SYNC_SOURCE'),
  ],
  { ref: 'StorageVirtualMachineSubtype' },
)

export type StorageVirtualMachineSubtype = Static<typeof StorageVirtualMachineSubtypeSchema>

export const StorageVirtualMachineRootVolumeSecurityStyleSchema = Type.Union(
  [Type.Literal('UNIX'), Type.Literal('NTFS'), Type.Literal('MIXED')],
  { ref: 'StorageVirtualMachineRootVolumeSecurityStyle' },
)

export type StorageVirtualMachineRootVolumeSecurityStyle = Static<
  typeof StorageVirtualMachineRootVolumeSecurityStyleSchema
>

export const StorageVirtualMachineSchema = Type.Object(
  {
    ActiveDirectoryConfiguration: Type.Optional(
      Type.Intersect([
        SvmActiveDirectoryConfigurationSchema,
        Type.Any({
          description:
            'Describes the Microsoft Active Directory configuration to which the SVM is joined, if applicable.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(CreationTimeSchema),
    Endpoints: Type.Optional(
      Type.Intersect([
        SvmEndpointsSchema,
        Type.Any({
          description:
            'The endpoints that are used to access data or to manage the SVM using the NetApp ONTAP CLI, REST API, or NetApp CloudManager. They are the <code>Iscsi</code>, <code>Management</code>, <code>Nfs</code>, and <code>Smb</code> endpoints.',
        }),
      ]),
    ),
    FileSystemId: Type.Optional(FileSystemIdSchema),
    Lifecycle: Type.Optional(
      Type.Intersect([
        StorageVirtualMachineLifecycleSchema,
        Type.Any({
          description:
            "<p>Describes the SVM's lifecycle status.</p> <ul> <li> <p> <code>CREATED</code> - The SVM is fully available for use.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the new SVM.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting an existing SVM.</p> </li> <li> <p> <code>FAILED</code> - Amazon FSx was unable to create the SVM.</p> </li> <li> <p> <code>MISCONFIGURED</code> - The SVM is in a failed but recoverable state.</p> </li> <li> <p> <code>PENDING</code> - Amazon FSx has not started creating the SVM.</p> </li> </ul>",
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StorageVirtualMachineNameSchema,
        Type.Any({ description: 'The name of the SVM, if provisioned.' }),
      ]),
    ),
    ResourceARN: Type.Optional(ResourceARNSchema),
    StorageVirtualMachineId: Type.Optional(
      Type.Intersect([
        StorageVirtualMachineIdSchema,
        Type.Any({ description: "The SVM's system generated unique ID." }),
      ]),
    ),
    Subtype: Type.Optional(
      Type.Intersect([
        StorageVirtualMachineSubtypeSchema,
        Type.Any({ description: "Describes the SVM's subtype." }),
      ]),
    ),
    UUID: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: "The SVM's UUID (universally unique identifier)." }),
      ]),
    ),
    Tags: Type.Optional(TagsSchema),
    LifecycleTransitionReason: Type.Optional(
      Type.Intersect([
        LifecycleTransitionReasonSchema,
        Type.Any({ description: 'Describes why the SVM lifecycle state changed.' }),
      ]),
    ),
    RootVolumeSecurityStyle: Type.Optional(
      Type.Intersect([
        StorageVirtualMachineRootVolumeSecurityStyleSchema,
        Type.Any({ description: 'The security style of the root volume of the SVM.' }),
      ]),
    ),
  },
  {
    ref: 'StorageVirtualMachine',
    description:
      'Describes the Amazon FSx for NetApp ONTAP storage virtual machine (SVM) configuration.',
  },
)

export type StorageVirtualMachine = Static<typeof StorageVirtualMachineSchema>

export const CreateStorageVirtualMachineResponseSchema = Type.Object(
  {
    StorageVirtualMachine: Type.Optional(
      Type.Intersect([
        StorageVirtualMachineSchema,
        Type.Any({
          description:
            'Returned after a successful <code>CreateStorageVirtualMachine</code> operation; describes the SVM just created.',
        }),
      ]),
    ),
  },
  { ref: 'CreateStorageVirtualMachineResponse' },
)

export type CreateStorageVirtualMachineResponse = Static<
  typeof CreateStorageVirtualMachineResponseSchema
>

export const CreateSvmActiveDirectoryConfigurationSchema = Type.Object(
  {
    NetBiosName: Type.Intersect([
      NetBiosAliasSchema,
      Type.Any({
        description:
          'The NetBIOS name of the Active Directory computer object that will be created for your SVM.',
      }),
    ]),
    SelfManagedActiveDirectoryConfiguration: Type.Optional(
      SelfManagedActiveDirectoryConfigurationSchema,
    ),
  },
  {
    ref: 'CreateSvmActiveDirectoryConfiguration',
    description:
      'The configuration that Amazon FSx uses to join the ONTAP storage virtual machine (SVM) to your self-managed (including on-premises) Microsoft Active Directory (AD) directory.',
  },
)

export type CreateSvmActiveDirectoryConfiguration = Static<
  typeof CreateSvmActiveDirectoryConfigurationSchema
>

export const CreateStorageVirtualMachineRequestSchema = Type.Object(
  {
    ActiveDirectoryConfiguration: Type.Optional(
      Type.Intersect([
        CreateSvmActiveDirectoryConfigurationSchema,
        Type.Any({
          description:
            'Describes the self-managed Microsoft Active Directory to which you want to join the SVM. Joining an Active Directory provides user authentication and access control for SMB clients, including Microsoft Windows and macOS client accessing the file system.',
        }),
      ]),
    ),
    ClientRequestToken: Type.Optional(ClientRequestTokenSchema),
    FileSystemId: FileSystemIdSchema,
    Name: Type.Intersect([
      StorageVirtualMachineNameSchema,
      Type.Any({ description: 'The name of the SVM.' }),
    ]),
    SvmAdminPassword: Type.Optional(
      Type.Intersect([
        AdminPasswordSchema,
        Type.Any({
          description:
            "The password to use when managing the SVM using the NetApp ONTAP CLI or REST API. If you do not specify a password, you can still use the file system's <code>fsxadmin</code> user to manage the SVM.",
        }),
      ]),
    ),
    Tags: Type.Optional(TagsSchema),
    RootVolumeSecurityStyle: Type.Optional(
      Type.Intersect([
        StorageVirtualMachineRootVolumeSecurityStyleSchema,
        Type.Any({
          description:
            '<p>The security style of the root volume of the SVM. Specify one of the following values:</p> <ul> <li> <p> <code>UNIX</code> if the file system is managed by a UNIX administrator, the majority of users are NFS clients, and an application accessing the data uses a UNIX user as the service account.</p> </li> <li> <p> <code>NTFS</code> if the file system is managed by a Windows administrator, the majority of users are SMB clients, and an application accessing the data uses a Windows user as the service account.</p> </li> <li> <p> <code>MIXED</code> if the file system is managed by both UNIX and Windows administrators and users consist of both NFS and SMB clients.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'CreateStorageVirtualMachineRequest' },
)

export type CreateStorageVirtualMachineRequest = Static<
  typeof CreateStorageVirtualMachineRequestSchema
>

export const CreateVolumeResponseSchema = Type.Object(
  {
    Volume: Type.Optional(
      Type.Intersect([
        VolumeSchema,
        Type.Any({
          description:
            'Returned after a successful <code>CreateVolume</code> API operation, describing the volume just created.',
        }),
      ]),
    ),
  },
  { ref: 'CreateVolumeResponse' },
)

export type CreateVolumeResponse = Static<typeof CreateVolumeResponseSchema>

export const InputOntapVolumeTypeSchema = Type.Union([Type.Literal('RW'), Type.Literal('DP')], {
  ref: 'InputOntapVolumeType',
})

export type InputOntapVolumeType = Static<typeof InputOntapVolumeTypeSchema>

export const CreateOntapVolumeConfigurationSchema = Type.Object(
  {
    JunctionPath: Type.Optional(
      Type.Intersect([
        JunctionPathSchema,
        Type.Any({
          description:
            "Specifies the location in the SVM's namespace where the volume is mounted. This parameter is required. The <code>JunctionPath</code> must have a leading forward slash, such as <code>/vol3</code>.",
        }),
      ]),
    ),
    SecurityStyle: Type.Optional(
      Type.Intersect([
        SecurityStyleSchema,
        Type.Any({
          description:
            '<p>Specifies the security style for the volume. If a volume\'s security style is not specified, it is automatically set to the root volume\'s security style. The security style determines the type of permissions that FSx for ONTAP uses to control data access. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/managing-volumes.html#volume-security-style">Volume security style</a> in the <i>Amazon FSx for NetApp ONTAP User Guide</i>. Specify one of the following values:</p> <ul> <li> <p> <code>UNIX</code> if the file system is managed by a UNIX administrator, the majority of users are NFS clients, and an application accessing the data uses a UNIX user as the service account. </p> </li> <li> <p> <code>NTFS</code> if the file system is managed by a Windows administrator, the majority of users are SMB clients, and an application accessing the data uses a Windows user as the service account.</p> </li> <li> <p> <code>MIXED</code> if the file system is managed by both UNIX and Windows administrators and users consist of both NFS and SMB clients.</p> </li> </ul>',
        }),
      ]),
    ),
    SizeInMegabytes: Type.Intersect([
      VolumeCapacitySchema,
      Type.Any({
        description:
          'Specifies the size of the volume, in megabytes (MB), that you are creating. Provide any whole number in the range of 20–104857600 to specify the size of the volume.',
      }),
    ]),
    StorageEfficiencyEnabled: Type.Optional(
      Type.Intersect([
        FlagSchema,
        Type.Any({
          description:
            'Set to true to enable deduplication, compression, and compaction storage efficiency features on the volume, or set to false to disable them. This parameter is required.',
        }),
      ]),
    ),
    StorageVirtualMachineId: Type.Intersect([
      StorageVirtualMachineIdSchema,
      Type.Any({ description: 'Specifies the ONTAP SVM in which to create the volume.' }),
    ]),
    TieringPolicy: Type.Optional(TieringPolicySchema),
    OntapVolumeType: Type.Optional(
      Type.Intersect([
        InputOntapVolumeTypeSchema,
        Type.Any({
          description:
            '<p>Specifies the type of volume you are creating. Valid values are the following:</p> <ul> <li> <p> <code>RW</code> specifies a read/write volume. <code>RW</code> is the default.</p> </li> <li> <p> <code>DP</code> specifies a data-protection volume. A <code>DP</code> volume is read-only and can be used as the destination of a NetApp SnapMirror relationship.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/volume-types">Volume types</a> in the <i>Amazon FSx for NetApp ONTAP User Guide</i>.</p>',
        }),
      ]),
    ),
    SnapshotPolicy: Type.Optional(
      Type.Intersect([
        SnapshotPolicySchema,
        Type.Any({
          description:
            '<p>Specifies the snapshot policy for the volume. There are three built-in snapshot policies:</p> <ul> <li> <p> <code>default</code>: This is the default policy. A maximum of six hourly snapshots taken five minutes past the hour. A maximum of two daily snapshots taken Monday through Saturday at 10 minutes after midnight. A maximum of two weekly snapshots taken every Sunday at 15 minutes after midnight.</p> </li> <li> <p> <code>default-1weekly</code>: This policy is the same as the <code>default</code> policy except that it only retains one snapshot from the weekly schedule.</p> </li> <li> <p> <code>none</code>: This policy does not take any snapshots. This policy can be assigned to volumes to prevent automatic snapshots from being taken.</p> </li> </ul> <p>You can also provide the name of a custom policy that you created with the ONTAP CLI or REST API.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/snapshots-ontap.html#snapshot-policies">Snapshot policies</a> in the <i>Amazon FSx for NetApp ONTAP User Guide</i>.</p>',
        }),
      ]),
    ),
    CopyTagsToBackups: Type.Optional(
      Type.Intersect([
        FlagSchema,
        Type.Any({
          description:
            "A boolean flag indicating whether tags for the volume should be copied to backups. This value defaults to false. If it's set to true, all tags for the volume are copied to all automatic and user-initiated backups where the user doesn't specify tags. If this value is true, and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the volume, regardless of this value.",
        }),
      ]),
    ),
  },
  {
    ref: 'CreateOntapVolumeConfiguration',
    description: 'Specifies the configuration of the ONTAP volume that you are creating.',
  },
)

export type CreateOntapVolumeConfiguration = Static<typeof CreateOntapVolumeConfigurationSchema>

export const IntegerNoMaxFromNegativeOneSchema = Type.Integer({
  ref: 'IntegerNoMaxFromNegativeOne',
  minimum: -1,
  maximum: 2147483647,
})

export type IntegerNoMaxFromNegativeOne = Static<typeof IntegerNoMaxFromNegativeOneSchema>

export const CreateOpenZFSOriginSnapshotConfigurationSchema = Type.Object(
  {
    SnapshotARN: ResourceARNSchema,
    CopyStrategy: Type.Intersect([
      OpenZFSCopyStrategySchema,
      Type.Any({
        description:
          "<p>The strategy used when copying data from the snapshot to the new volume. </p> <ul> <li> <p> <code>CLONE</code> - The new volume references the data in the origin snapshot. Cloning a snapshot is faster than copying data from the snapshot to a new volume and doesn't consume disk throughput. However, the origin snapshot can't be deleted if there is a volume using its copied data. </p> </li> <li> <p> <code>FULL_COPY</code> - Copies all data from the snapshot to the new volume. </p> </li> </ul>",
      }),
    ]),
  },
  {
    ref: 'CreateOpenZFSOriginSnapshotConfiguration',
    description:
      'The snapshot configuration to use when creating an OpenZFS volume from a snapshot. ',
  },
)

export type CreateOpenZFSOriginSnapshotConfiguration = Static<
  typeof CreateOpenZFSOriginSnapshotConfigurationSchema
>

export const CreateOpenZFSVolumeConfigurationSchema = Type.Object(
  {
    ParentVolumeId: Type.Intersect([
      VolumeIdSchema,
      Type.Any({
        description:
          'The ID of the volume to use as the parent volume of the volume that you are creating.',
      }),
    ]),
    StorageCapacityReservationGiB: Type.Optional(
      Type.Intersect([
        IntegerNoMaxFromNegativeOneSchema,
        Type.Any({
          description:
            'Specifies the amount of storage in gibibytes (GiB) to reserve from the parent volume. Setting <code>StorageCapacityReservationGiB</code> guarantees that the specified amount of storage space on the parent volume will always be available for the volume. You can\'t reserve more storage than the parent volume has. To <i>not</i> specify a storage capacity reservation, set this to <code>0</code> or <code>-1</code>. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/managing-volumes.html#volume-properties">Volume properties</a> in the <i>Amazon FSx for OpenZFS User Guide</i>.',
        }),
      ]),
    ),
    StorageCapacityQuotaGiB: Type.Optional(
      Type.Intersect([
        IntegerNoMaxFromNegativeOneSchema,
        Type.Any({
          description:
            '<p>Sets the maximum storage size in gibibytes (GiB) for the volume. You can specify a quota that is larger than the storage on the parent volume. A volume quota limits the amount of storage that the volume can consume to the configured amount, but does not guarantee the space will be available on the parent volume. To guarantee quota space, you must also set <code>StorageCapacityReservationGiB</code>. To <i>not</i> specify a storage capacity quota, set this to <code>-1</code>. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/managing-volumes.html#volume-properties">Volume properties</a> in the <i>Amazon FSx for OpenZFS User Guide</i>.</p>',
        }),
      ]),
    ),
    RecordSizeKiB: Type.Optional(
      Type.Intersect([
        IntegerRecordSizeKiBSchema,
        Type.Any({
          description:
            'Specifies the suggested block size for a volume in a ZFS dataset, in kibibytes (KiB). Valid values are 4, 8, 16, 32, 64, 128, 256, 512, or 1024 KiB. The default is 128 KiB. We recommend using the default setting for the majority of use cases. Generally, workloads that write in fixed small or large record sizes may benefit from setting a custom record size, like database workloads (small record size) or media streaming workloads (large record size). For additional guidance on when to set a custom record size, see <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/performance.html#record-size-performance"> ZFS Record size</a> in the <i>Amazon FSx for OpenZFS User Guide</i>.',
        }),
      ]),
    ),
    DataCompressionType: Type.Optional(
      Type.Intersect([
        OpenZFSDataCompressionTypeSchema,
        Type.Any({
          description:
            '<p>Specifies the method used to compress the data on the volume. The compression type is <code>NONE</code> by default.</p> <ul> <li> <p> <code>NONE</code> - Doesn\'t compress the data on the volume. <code>NONE</code> is the default.</p> </li> <li> <p> <code>ZSTD</code> - Compresses the data in the volume using the Zstandard (ZSTD) compression algorithm. ZSTD compression provides a higher level of data compression and higher read throughput performance than LZ4 compression.</p> </li> <li> <p> <code>LZ4</code> - Compresses the data in the volume using the LZ4 compression algorithm. LZ4 compression provides a lower level of compression and higher write throughput performance than ZSTD compression.</p> </li> </ul> <p>For more information about volume compression types and the performance of your Amazon FSx for OpenZFS file system, see <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/performance.html#performance-tips-zfs"> Tips for maximizing performance</a> File system and volume settings in the <i>Amazon FSx for OpenZFS User Guide</i>.</p>',
        }),
      ]),
    ),
    CopyTagsToSnapshots: Type.Optional(
      Type.Intersect([
        FlagSchema,
        Type.Any({
          description:
            "A Boolean value indicating whether tags for the volume should be copied to snapshots. This value defaults to <code>false</code>. If it's set to <code>true</code>, all tags for the volume are copied to snapshots where the user doesn't specify tags. If this value is <code>true</code>, and you specify one or more tags, only the specified tags are copied to snapshots. If you specify one or more tags when creating the snapshot, no tags are copied from the volume, regardless of this value.",
        }),
      ]),
    ),
    OriginSnapshot: Type.Optional(
      Type.Intersect([
        CreateOpenZFSOriginSnapshotConfigurationSchema,
        Type.Any({
          description:
            'The configuration object that specifies the snapshot to use as the origin of the data for the volume.',
        }),
      ]),
    ),
    ReadOnly: Type.Optional(
      Type.Intersect([
        ReadOnlySchema,
        Type.Any({ description: 'A Boolean value indicating whether the volume is read-only.' }),
      ]),
    ),
    NfsExports: Type.Optional(
      Type.Intersect([
        OpenZFSNfsExportsSchema,
        Type.Any({
          description:
            'The configuration object for mounting a Network File System (NFS) file system.',
        }),
      ]),
    ),
    UserAndGroupQuotas: Type.Optional(
      Type.Intersect([
        OpenZFSUserAndGroupQuotasSchema,
        Type.Any({
          description:
            'An object specifying how much storage users or groups can use on the volume.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateOpenZFSVolumeConfiguration',
    description:
      'Specifies the configuration of the Amazon FSx for OpenZFS volume that you are creating.',
  },
)

export type CreateOpenZFSVolumeConfiguration = Static<typeof CreateOpenZFSVolumeConfigurationSchema>

export const CreateVolumeRequestSchema = Type.Object(
  {
    ClientRequestToken: Type.Optional(ClientRequestTokenSchema),
    VolumeType: Type.Intersect([
      VolumeTypeSchema,
      Type.Any({
        description:
          'Specifies the type of volume to create; <code>ONTAP</code> and <code>OPENZFS</code> are the only valid volume types.',
      }),
    ]),
    Name: Type.Intersect([
      VolumeNameSchema,
      Type.Any({ description: "Specifies the name of the volume that you're creating." }),
    ]),
    OntapConfiguration: Type.Optional(
      Type.Intersect([
        CreateOntapVolumeConfigurationSchema,
        Type.Any({
          description: 'Specifies the configuration to use when creating the ONTAP volume.',
        }),
      ]),
    ),
    Tags: Type.Optional(TagsSchema),
    OpenZFSConfiguration: Type.Optional(
      Type.Intersect([
        CreateOpenZFSVolumeConfigurationSchema,
        Type.Any({
          description: 'Specifies the configuration to use when creating the OpenZFS volume.',
        }),
      ]),
    ),
  },
  { ref: 'CreateVolumeRequest' },
)

export type CreateVolumeRequest = Static<typeof CreateVolumeRequestSchema>

export const MissingVolumeConfigurationSchema = Type.Any({ ref: 'MissingVolumeConfiguration' })

export type MissingVolumeConfiguration = Static<typeof MissingVolumeConfigurationSchema>

export const StorageVirtualMachineNotFoundSchema = Type.Any({
  ref: 'StorageVirtualMachineNotFound',
})

export type StorageVirtualMachineNotFound = Static<typeof StorageVirtualMachineNotFoundSchema>

export const CreateVolumeFromBackupResponseSchema = Type.Object(
  {
    Volume: Type.Optional(
      Type.Intersect([
        VolumeSchema,
        Type.Any({
          description:
            'Returned after a successful <code>CreateVolumeFromBackup</code> API operation, describing the volume just created.',
        }),
      ]),
    ),
  },
  { ref: 'CreateVolumeFromBackupResponse' },
)

export type CreateVolumeFromBackupResponse = Static<typeof CreateVolumeFromBackupResponseSchema>

export const CreateVolumeFromBackupRequestSchema = Type.Object(
  {
    BackupId: BackupIdSchema,
    ClientRequestToken: Type.Optional(ClientRequestTokenSchema),
    Name: Type.Intersect([
      VolumeNameSchema,
      Type.Any({ description: "The name of the new volume you're creating." }),
    ]),
    OntapConfiguration: Type.Optional(
      Type.Intersect([
        CreateOntapVolumeConfigurationSchema,
        Type.Any({
          description: 'Specifies the configuration of the ONTAP volume that you are creating.',
        }),
      ]),
    ),
    Tags: Type.Optional(TagsSchema),
  },
  { ref: 'CreateVolumeFromBackupRequest' },
)

export type CreateVolumeFromBackupRequest = Static<typeof CreateVolumeFromBackupRequestSchema>

export const DeleteBackupResponseSchema = Type.Object(
  {
    BackupId: Type.Optional(
      Type.Intersect([
        BackupIdSchema,
        Type.Any({ description: 'The ID of the backup that was deleted.' }),
      ]),
    ),
    Lifecycle: Type.Optional(
      Type.Intersect([
        BackupLifecycleSchema,
        Type.Any({
          description:
            'The lifecycle status of the backup. If the <code>DeleteBackup</code> operation is successful, the status is <code>DELETED</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeleteBackupResponse',
    description: 'The response object for the <code>DeleteBackup</code> operation.',
    examples: [{ BackupId: 'backup-03e3c82e0183b7b6b', Lifecycle: 'DELETED' }],
  },
)

export type DeleteBackupResponse = Static<typeof DeleteBackupResponseSchema>

export const DeleteBackupRequestSchema = Type.Object(
  {
    BackupId: Type.Intersect([
      BackupIdSchema,
      Type.Any({ description: 'The ID of the backup that you want to delete.' }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'A string of up to 63 ASCII characters that Amazon FSx uses to ensure idempotent deletion. This parameter is automatically filled on your behalf when using the CLI or SDK.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeleteBackupRequest',
    description: 'The request object for the <code>DeleteBackup</code> operation.',
  },
)

export type DeleteBackupRequest = Static<typeof DeleteBackupRequestSchema>

export const BackupRestoringSchema = Type.Any({ ref: 'BackupRestoring' })

export type BackupRestoring = Static<typeof BackupRestoringSchema>

export const BackupBeingCopiedSchema = Type.Any({ ref: 'BackupBeingCopied' })

export type BackupBeingCopied = Static<typeof BackupBeingCopiedSchema>

export const DeleteDataInFileSystemSchema = Type.Boolean({ ref: 'DeleteDataInFileSystem' })

export type DeleteDataInFileSystem = Static<typeof DeleteDataInFileSystemSchema>

export const DeleteDataRepositoryAssociationResponseSchema = Type.Object(
  {
    AssociationId: Type.Optional(
      Type.Intersect([
        DataRepositoryAssociationIdSchema,
        Type.Any({ description: 'The ID of the data repository association being deleted.' }),
      ]),
    ),
    Lifecycle: Type.Optional(
      Type.Intersect([
        DataRepositoryLifecycleSchema,
        Type.Any({
          description:
            'Describes the lifecycle state of the data repository association being deleted.',
        }),
      ]),
    ),
    DeleteDataInFileSystem: Type.Optional(
      Type.Intersect([
        DeleteDataInFileSystemSchema,
        Type.Any({
          description:
            'Indicates whether data in the file system that corresponds to the data repository association is being deleted. Default is <code>false</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteDataRepositoryAssociationResponse' },
)

export type DeleteDataRepositoryAssociationResponse = Static<
  typeof DeleteDataRepositoryAssociationResponseSchema
>

export const DeleteDataRepositoryAssociationRequestSchema = Type.Object(
  {
    AssociationId: Type.Intersect([
      DataRepositoryAssociationIdSchema,
      Type.Any({
        description: 'The ID of the data repository association that you want to delete.',
      }),
    ]),
    ClientRequestToken: Type.Optional(ClientRequestTokenSchema),
    DeleteDataInFileSystem: Type.Optional(
      Type.Intersect([
        DeleteDataInFileSystemSchema,
        Type.Any({
          description:
            'Set to <code>true</code> to delete the data in the file system that corresponds to the data repository association.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteDataRepositoryAssociationRequest' },
)

export type DeleteDataRepositoryAssociationRequest = Static<
  typeof DeleteDataRepositoryAssociationRequestSchema
>

export const DataRepositoryAssociationNotFoundSchema = Type.Any({
  ref: 'DataRepositoryAssociationNotFound',
})

export type DataRepositoryAssociationNotFound = Static<
  typeof DataRepositoryAssociationNotFoundSchema
>

export const DeleteFileCacheResponseSchema = Type.Object(
  {
    FileCacheId: Type.Optional(
      Type.Intersect([
        FileCacheIdSchema,
        Type.Any({ description: "The ID of the cache that's being deleted." }),
      ]),
    ),
    Lifecycle: Type.Optional(
      Type.Intersect([
        FileCacheLifecycleSchema,
        Type.Any({
          description:
            'The cache lifecycle for the deletion request. If the <code>DeleteFileCache</code> operation is successful, this status is <code>DELETING</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteFileCacheResponse' },
)

export type DeleteFileCacheResponse = Static<typeof DeleteFileCacheResponseSchema>

export const DeleteFileCacheRequestSchema = Type.Object(
  {
    FileCacheId: Type.Intersect([
      FileCacheIdSchema,
      Type.Any({ description: "The ID of the cache that's being deleted." }),
    ]),
    ClientRequestToken: Type.Optional(ClientRequestTokenSchema),
  },
  { ref: 'DeleteFileCacheRequest' },
)

export type DeleteFileCacheRequest = Static<typeof DeleteFileCacheRequestSchema>

export const FileCacheNotFoundSchema = Type.Any({ ref: 'FileCacheNotFound' })

export type FileCacheNotFound = Static<typeof FileCacheNotFoundSchema>

export const DeleteFileSystemWindowsResponseSchema = Type.Object(
  {
    FinalBackupId: Type.Optional(
      Type.Intersect([
        BackupIdSchema,
        Type.Any({ description: 'The ID of the final backup for this file system.' }),
      ]),
    ),
    FinalBackupTags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'The set of tags applied to the final backup.' }),
      ]),
    ),
  },
  {
    ref: 'DeleteFileSystemWindowsResponse',
    description:
      'The response object for the Microsoft Windows file system used in the <code>DeleteFileSystem</code> operation.',
  },
)

export type DeleteFileSystemWindowsResponse = Static<typeof DeleteFileSystemWindowsResponseSchema>

export const DeleteFileSystemLustreResponseSchema = Type.Object(
  {
    FinalBackupId: Type.Optional(
      Type.Intersect([
        BackupIdSchema,
        Type.Any({ description: 'The ID of the final backup for this file system.' }),
      ]),
    ),
    FinalBackupTags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'The set of tags applied to the final backup.' }),
      ]),
    ),
  },
  {
    ref: 'DeleteFileSystemLustreResponse',
    description:
      'The response object for the Amazon FSx for Lustre file system being deleted in the <code>DeleteFileSystem</code> operation.',
  },
)

export type DeleteFileSystemLustreResponse = Static<typeof DeleteFileSystemLustreResponseSchema>

export const DeleteFileSystemOpenZFSResponseSchema = Type.Object(
  { FinalBackupId: Type.Optional(BackupIdSchema), FinalBackupTags: Type.Optional(TagsSchema) },
  {
    ref: 'DeleteFileSystemOpenZFSResponse',
    description:
      "The response object for the Amazon FSx for OpenZFS file system that's being deleted in the <code>DeleteFileSystem</code> operation.",
  },
)

export type DeleteFileSystemOpenZFSResponse = Static<typeof DeleteFileSystemOpenZFSResponseSchema>

export const DeleteFileSystemResponseSchema = Type.Object(
  {
    FileSystemId: Type.Optional(
      Type.Intersect([
        FileSystemIdSchema,
        Type.Any({ description: "The ID of the file system that's being deleted." }),
      ]),
    ),
    Lifecycle: Type.Optional(
      Type.Intersect([
        FileSystemLifecycleSchema,
        Type.Any({
          description:
            'The file system lifecycle for the deletion request. If the <code>DeleteFileSystem</code> operation is successful, this status is <code>DELETING</code>.',
        }),
      ]),
    ),
    WindowsResponse: Type.Optional(DeleteFileSystemWindowsResponseSchema),
    LustreResponse: Type.Optional(DeleteFileSystemLustreResponseSchema),
    OpenZFSResponse: Type.Optional(
      Type.Intersect([
        DeleteFileSystemOpenZFSResponseSchema,
        Type.Any({
          description:
            "The response object for the OpenZFS file system that's being deleted in the <code>DeleteFileSystem</code> operation.",
        }),
      ]),
    ),
  },
  {
    ref: 'DeleteFileSystemResponse',
    description: 'The response object for the <code>DeleteFileSystem</code> operation.',
    examples: [{ FileSystemId: 'fs-0498eed5fe91001ec', Lifecycle: 'DELETING' }],
  },
)

export type DeleteFileSystemResponse = Static<typeof DeleteFileSystemResponseSchema>

export const DeleteFileSystemWindowsConfigurationSchema = Type.Object(
  {
    SkipFinalBackup: Type.Optional(
      Type.Intersect([
        FlagSchema,
        Type.Any({
          description:
            'By default, Amazon FSx for Windows takes a final backup on your behalf when the <code>DeleteFileSystem</code> operation is invoked. Doing this helps protect you from data loss, and we highly recommend taking the final backup. If you want to skip this backup, use this flag to do so.',
        }),
      ]),
    ),
    FinalBackupTags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'A set of tags for your final backup.' }),
      ]),
    ),
  },
  {
    ref: 'DeleteFileSystemWindowsConfiguration',
    description:
      'The configuration object for the Microsoft Windows file system used in the <code>DeleteFileSystem</code> operation.',
  },
)

export type DeleteFileSystemWindowsConfiguration = Static<
  typeof DeleteFileSystemWindowsConfigurationSchema
>

export const DeleteFileSystemLustreConfigurationSchema = Type.Object(
  {
    SkipFinalBackup: Type.Optional(
      Type.Intersect([
        FlagSchema,
        Type.Any({
          description:
            '<p>Set <code>SkipFinalBackup</code> to false if you want to take a final backup of the file system you are deleting. By default, Amazon FSx will not take a final backup on your behalf when the <code>DeleteFileSystem</code> operation is invoked. (Default = true)</p> <note> <p>The <code>fsx:CreateBackup</code> permission is required if you set <code>SkipFinalBackup</code> to <code>false</code> in order to delete the file system and take a final backup.</p> </note>',
        }),
      ]),
    ),
    FinalBackupTags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'Use if <code>SkipFinalBackup</code> is set to <code>false</code>, and you want to apply an array of tags to the final backup. If you have set the file system property <code>CopyTagsToBackups</code> to true, and you specify one or more <code>FinalBackupTags</code> when deleting a file system, Amazon FSx will not copy any existing file system tags to the backup.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeleteFileSystemLustreConfiguration',
    description:
      'The configuration object for the Amazon FSx for Lustre file system being deleted in the <code>DeleteFileSystem</code> operation.',
  },
)

export type DeleteFileSystemLustreConfiguration = Static<
  typeof DeleteFileSystemLustreConfigurationSchema
>

export const DeleteFileSystemOpenZFSOptionSchema = Type.Literal(
  'DELETE_CHILD_VOLUMES_AND_SNAPSHOTS',
  { ref: 'DeleteFileSystemOpenZFSOption' },
)

export type DeleteFileSystemOpenZFSOption = Static<typeof DeleteFileSystemOpenZFSOptionSchema>

export const DeleteFileSystemOpenZFSOptionsSchema = Type.Array(
  DeleteFileSystemOpenZFSOptionSchema,
  { ref: 'DeleteFileSystemOpenZFSOptions', maxItems: 1 },
)

export type DeleteFileSystemOpenZFSOptions = Static<typeof DeleteFileSystemOpenZFSOptionsSchema>

export const DeleteFileSystemOpenZFSConfigurationSchema = Type.Object(
  {
    SkipFinalBackup: Type.Optional(
      Type.Intersect([
        FlagSchema,
        Type.Any({
          description:
            'By default, Amazon FSx for OpenZFS takes a final backup on your behalf when the <code>DeleteFileSystem</code> operation is invoked. Doing this helps protect you from data loss, and we highly recommend taking the final backup. If you want to skip taking a final backup, set this value to <code>true</code>.',
        }),
      ]),
    ),
    FinalBackupTags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: "A list of tags to apply to the file system's final backup." }),
      ]),
    ),
    Options: Type.Optional(
      Type.Intersect([
        DeleteFileSystemOpenZFSOptionsSchema,
        Type.Any({
          description:
            "To delete a file system if there are child volumes present below the root volume, use the string <code>DELETE_CHILD_VOLUMES_AND_SNAPSHOTS</code>. If your file system has child volumes and you don't use this option, the delete request will fail.",
        }),
      ]),
    ),
  },
  {
    ref: 'DeleteFileSystemOpenZFSConfiguration',
    description:
      'The configuration object for the Amazon FSx for OpenZFS file system used in the <code>DeleteFileSystem</code> operation.',
  },
)

export type DeleteFileSystemOpenZFSConfiguration = Static<
  typeof DeleteFileSystemOpenZFSConfigurationSchema
>

export const DeleteFileSystemRequestSchema = Type.Object(
  {
    FileSystemId: Type.Intersect([
      FileSystemIdSchema,
      Type.Any({ description: 'The ID of the file system that you want to delete.' }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'A string of up to 63 ASCII characters that Amazon FSx uses to ensure idempotent deletion. This token is automatically filled on your behalf when using the Command Line Interface (CLI) or an Amazon Web Services SDK.',
        }),
      ]),
    ),
    WindowsConfiguration: Type.Optional(DeleteFileSystemWindowsConfigurationSchema),
    LustreConfiguration: Type.Optional(DeleteFileSystemLustreConfigurationSchema),
    OpenZFSConfiguration: Type.Optional(
      Type.Intersect([
        DeleteFileSystemOpenZFSConfigurationSchema,
        Type.Any({
          description:
            'The configuration object for the OpenZFS file system used in the <code>DeleteFileSystem</code> operation.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeleteFileSystemRequest',
    description: 'The request object for <code>DeleteFileSystem</code> operation.',
  },
)

export type DeleteFileSystemRequest = Static<typeof DeleteFileSystemRequestSchema>

export const DeleteSnapshotResponseSchema = Type.Object(
  {
    SnapshotId: Type.Optional(
      Type.Intersect([
        SnapshotIdSchema,
        Type.Any({ description: 'The ID of the deleted snapshot.' }),
      ]),
    ),
    Lifecycle: Type.Optional(
      Type.Intersect([
        SnapshotLifecycleSchema,
        Type.Any({
          description:
            'The lifecycle status of the snapshot. If the <code>DeleteSnapshot</code> operation is successful, this status is <code>DELETING</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteSnapshotResponse' },
)

export type DeleteSnapshotResponse = Static<typeof DeleteSnapshotResponseSchema>

export const DeleteSnapshotRequestSchema = Type.Object(
  {
    ClientRequestToken: Type.Optional(ClientRequestTokenSchema),
    SnapshotId: Type.Intersect([
      SnapshotIdSchema,
      Type.Any({ description: 'The ID of the snapshot that you want to delete.' }),
    ]),
  },
  { ref: 'DeleteSnapshotRequest' },
)

export type DeleteSnapshotRequest = Static<typeof DeleteSnapshotRequestSchema>

export const SnapshotNotFoundSchema = Type.Any({ ref: 'SnapshotNotFound' })

export type SnapshotNotFound = Static<typeof SnapshotNotFoundSchema>

export const DeleteStorageVirtualMachineResponseSchema = Type.Object(
  {
    StorageVirtualMachineId: Type.Optional(
      Type.Intersect([
        StorageVirtualMachineIdSchema,
        Type.Any({ description: 'The ID of the SVM Amazon FSx is deleting.' }),
      ]),
    ),
    Lifecycle: Type.Optional(
      Type.Intersect([
        StorageVirtualMachineLifecycleSchema,
        Type.Any({ description: 'Describes the lifecycle state of the SVM being deleted.' }),
      ]),
    ),
  },
  { ref: 'DeleteStorageVirtualMachineResponse' },
)

export type DeleteStorageVirtualMachineResponse = Static<
  typeof DeleteStorageVirtualMachineResponseSchema
>

export const DeleteStorageVirtualMachineRequestSchema = Type.Object(
  {
    ClientRequestToken: Type.Optional(ClientRequestTokenSchema),
    StorageVirtualMachineId: Type.Intersect([
      StorageVirtualMachineIdSchema,
      Type.Any({ description: 'The ID of the SVM that you want to delete.' }),
    ]),
  },
  { ref: 'DeleteStorageVirtualMachineRequest' },
)

export type DeleteStorageVirtualMachineRequest = Static<
  typeof DeleteStorageVirtualMachineRequestSchema
>

export const DeleteVolumeOntapResponseSchema = Type.Object(
  { FinalBackupId: Type.Optional(BackupIdSchema), FinalBackupTags: Type.Optional(TagsSchema) },
  {
    ref: 'DeleteVolumeOntapResponse',
    description:
      'The response object for the Amazon FSx for NetApp ONTAP volume being deleted in the <code>DeleteVolume</code> operation.',
  },
)

export type DeleteVolumeOntapResponse = Static<typeof DeleteVolumeOntapResponseSchema>

export const DeleteVolumeResponseSchema = Type.Object(
  {
    VolumeId: Type.Optional(
      Type.Intersect([
        VolumeIdSchema,
        Type.Any({ description: "The ID of the volume that's being deleted." }),
      ]),
    ),
    Lifecycle: Type.Optional(
      Type.Intersect([
        VolumeLifecycleSchema,
        Type.Any({
          description:
            'The lifecycle state of the volume being deleted. If the <code>DeleteVolume</code> operation is successful, this value is <code>DELETING</code>.',
        }),
      ]),
    ),
    OntapResponse: Type.Optional(
      Type.Intersect([
        DeleteVolumeOntapResponseSchema,
        Type.Any({
          description:
            'Returned after a <code>DeleteVolume</code> request, showing the status of the delete request.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteVolumeResponse' },
)

export type DeleteVolumeResponse = Static<typeof DeleteVolumeResponseSchema>

export const DeleteVolumeOntapConfigurationSchema = Type.Object(
  {
    SkipFinalBackup: Type.Optional(
      Type.Intersect([
        FlagSchema,
        Type.Any({
          description:
            'Set to true if you want to skip taking a final backup of the volume you are deleting.',
        }),
      ]),
    ),
    FinalBackupTags: Type.Optional(TagsSchema),
  },
  {
    ref: 'DeleteVolumeOntapConfiguration',
    description: 'Use to specify skipping a final backup, or to add tags to a final backup.',
  },
)

export type DeleteVolumeOntapConfiguration = Static<typeof DeleteVolumeOntapConfigurationSchema>

export const DeleteOpenZFSVolumeOptionSchema = Type.Literal('DELETE_CHILD_VOLUMES_AND_SNAPSHOTS', {
  ref: 'DeleteOpenZFSVolumeOption',
})

export type DeleteOpenZFSVolumeOption = Static<typeof DeleteOpenZFSVolumeOptionSchema>

export const DeleteOpenZFSVolumeOptionsSchema = Type.Array(DeleteOpenZFSVolumeOptionSchema, {
  ref: 'DeleteOpenZFSVolumeOptions',
  maxItems: 1,
})

export type DeleteOpenZFSVolumeOptions = Static<typeof DeleteOpenZFSVolumeOptionsSchema>

export const DeleteVolumeOpenZFSConfigurationSchema = Type.Object(
  {
    Options: Type.Optional(
      Type.Intersect([
        DeleteOpenZFSVolumeOptionsSchema,
        Type.Any({
          description:
            "To delete the volume's child volumes, snapshots, and clones, use the string <code>DELETE_CHILD_VOLUMES_AND_SNAPSHOTS</code>.",
        }),
      ]),
    ),
  },
  {
    ref: 'DeleteVolumeOpenZFSConfiguration',
    description: 'A value that specifies whether to delete all child volumes and snapshots. ',
  },
)

export type DeleteVolumeOpenZFSConfiguration = Static<typeof DeleteVolumeOpenZFSConfigurationSchema>

export const DeleteVolumeRequestSchema = Type.Object(
  {
    ClientRequestToken: Type.Optional(ClientRequestTokenSchema),
    VolumeId: Type.Intersect([
      VolumeIdSchema,
      Type.Any({ description: 'The ID of the volume that you are deleting.' }),
    ]),
    OntapConfiguration: Type.Optional(
      Type.Intersect([
        DeleteVolumeOntapConfigurationSchema,
        Type.Any({
          description:
            'For Amazon FSx for ONTAP volumes, specify whether to take a final backup of the volume and apply tags to the backup. To apply tags to the backup, you must have the <code>fsx:TagResource</code> permission.',
        }),
      ]),
    ),
    OpenZFSConfiguration: Type.Optional(
      Type.Intersect([
        DeleteVolumeOpenZFSConfigurationSchema,
        Type.Any({
          description:
            'For Amazon FSx for OpenZFS volumes, specify whether to delete all child volumes and snapshots.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteVolumeRequest' },
)

export type DeleteVolumeRequest = Static<typeof DeleteVolumeRequestSchema>

export const BackupsSchema = Type.Array(BackupSchema, {
  ref: 'Backups',
  maxItems: 50,
  description: 'A list of file system backups.',
})

export type Backups = Static<typeof BackupsSchema>

export const NextTokenSchema = Type.String({
  ref: 'NextToken',
  pattern: '^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$',
  minLength: 1,
  maxLength: 255,
  description:
    '(Optional) Opaque pagination token returned from a previous operation (String). If present, this token indicates from what point you can continue processing the request, where the previous <code>NextToken</code> value left off.',
})

export type NextToken = Static<typeof NextTokenSchema>

export const DescribeBackupsResponseSchema = Type.Object(
  {
    Backups: Type.Optional(
      Type.Intersect([BackupsSchema, Type.Any({ description: 'An array of backups.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A <code>NextToken</code> value is present if there are more backups than returned in the response. You can use the <code>NextToken</code> value in the subsequent request to fetch the backups. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeBackupsResponse',
    description: 'Response object for the <code>DescribeBackups</code> operation.',
    examples: [
      {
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
    ],
  },
)

export type DescribeBackupsResponse = Static<typeof DescribeBackupsResponseSchema>

export const BackupIdsSchema = Type.Array(BackupIdSchema, {
  ref: 'BackupIds',
  maxItems: 50,
  description: 'A list of backup IDs.',
})

export type BackupIds = Static<typeof BackupIdsSchema>

export const FilterNameSchema = Type.Union(
  [
    Type.Literal('file-system-id'),
    Type.Literal('backup-type'),
    Type.Literal('file-system-type'),
    Type.Literal('volume-id'),
    Type.Literal('data-repository-type'),
    Type.Literal('file-cache-id'),
    Type.Literal('file-cache-type'),
  ],
  { ref: 'FilterName', description: 'The name for a filter.' },
)

export type FilterName = Static<typeof FilterNameSchema>

export const FilterValueSchema = Type.String({
  ref: 'FilterValue',
  pattern: '^[0-9a-zA-Z\\*\\.\\\\/\\?\\-\\_]*$',
  minLength: 1,
  maxLength: 128,
  description: 'The value for a filter.',
})

export type FilterValue = Static<typeof FilterValueSchema>

export const FilterValuesSchema = Type.Array(FilterValueSchema, {
  ref: 'FilterValues',
  maxItems: 20,
  description: 'A list of filter values.',
})

export type FilterValues = Static<typeof FilterValuesSchema>

export const FilterSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([FilterNameSchema, Type.Any({ description: 'The name for this filter.' })]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        FilterValuesSchema,
        Type.Any({
          description:
            'The values of the filter. These are all the values for any of the applied filters.',
        }),
      ]),
    ),
  },
  {
    ref: 'Filter',
    description:
      'A filter used to restrict the results of describe calls. You can use multiple filters to return results that meet all applied filter requirements.',
  },
)

export type Filter = Static<typeof FilterSchema>

export const FiltersSchema = Type.Array(FilterSchema, {
  ref: 'Filters',
  maxItems: 10,
  description: 'A list of <code>Filter</code> elements.',
})

export type Filters = Static<typeof FiltersSchema>

export const MaxResultsSchema = Type.Integer({
  ref: 'MaxResults',
  minimum: 1,
  maximum: 2147483647,
  description:
    'The maximum number of resources to return in the response. This value must be an integer greater than zero.',
})

export type MaxResults = Static<typeof MaxResultsSchema>

export const DescribeBackupsRequestSchema = Type.Object(
  {
    BackupIds: Type.Optional(
      Type.Intersect([
        BackupIdsSchema,
        Type.Any({
          description:
            "The IDs of the backups that you want to retrieve. This parameter value overrides any filters. If any IDs aren't found, a <code>BackupNotFound</code> error occurs.",
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            'The filters structure. The supported names are <code>file-system-id</code>, <code>backup-type</code>, <code>file-system-type</code>, and <code>volume-id</code>.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "Maximum number of backups to return in the response. This parameter value must be greater than 0. The number of items that Amazon FSx returns is the minimum of the <code>MaxResults</code> parameter specified in the request and the service's internal maximum number of items per page.",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An opaque pagination token returned from a previous <code>DescribeBackups</code> operation. If a token is present, the operation continues the list from where the returning call left off.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeBackupsRequest',
    description: 'The request object for the <code>DescribeBackups</code> operation.',
  },
)

export type DescribeBackupsRequest = Static<typeof DescribeBackupsRequestSchema>

export const DataRepositoryAssociationsSchema = Type.Array(DataRepositoryAssociationSchema, {
  ref: 'DataRepositoryAssociations',
  maxItems: 100,
})

export type DataRepositoryAssociations = Static<typeof DataRepositoryAssociationsSchema>

export const DescribeDataRepositoryAssociationsResponseSchema = Type.Object(
  {
    Associations: Type.Optional(
      Type.Intersect([
        DataRepositoryAssociationsSchema,
        Type.Any({
          description: 'An array of one or more data repository association descriptions.',
        }),
      ]),
    ),
    NextToken: Type.Optional(NextTokenSchema),
  },
  { ref: 'DescribeDataRepositoryAssociationsResponse' },
)

export type DescribeDataRepositoryAssociationsResponse = Static<
  typeof DescribeDataRepositoryAssociationsResponseSchema
>

export const LimitedMaxResultsSchema = Type.Integer({
  ref: 'LimitedMaxResults',
  minimum: 1,
  maximum: 25,
})

export type LimitedMaxResults = Static<typeof LimitedMaxResultsSchema>

export const DescribeDataRepositoryAssociationsRequestSchema = Type.Object(
  {
    AssociationIds: Type.Optional(
      Type.Intersect([
        DataRepositoryAssociationIdsSchema,
        Type.Any({
          description:
            'IDs of the data repository associations whose descriptions you want to retrieve (String).',
        }),
      ]),
    ),
    Filters: Type.Optional(FiltersSchema),
    MaxResults: Type.Optional(
      Type.Intersect([
        LimitedMaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of resources to return in the response. This value must be an integer greater than zero.',
        }),
      ]),
    ),
    NextToken: Type.Optional(NextTokenSchema),
  },
  { ref: 'DescribeDataRepositoryAssociationsRequest' },
)

export type DescribeDataRepositoryAssociationsRequest = Static<
  typeof DescribeDataRepositoryAssociationsRequestSchema
>

export const InvalidDataRepositoryTypeSchema = Type.Any({ ref: 'InvalidDataRepositoryType' })

export type InvalidDataRepositoryType = Static<typeof InvalidDataRepositoryTypeSchema>

export const DataRepositoryTasksSchema = Type.Array(DataRepositoryTaskSchema, {
  ref: 'DataRepositoryTasks',
  maxItems: 50,
})

export type DataRepositoryTasks = Static<typeof DataRepositoryTasksSchema>

export const DescribeDataRepositoryTasksResponseSchema = Type.Object(
  {
    DataRepositoryTasks: Type.Optional(
      Type.Intersect([
        DataRepositoryTasksSchema,
        Type.Any({ description: 'The collection of data repository task descriptions returned.' }),
      ]),
    ),
    NextToken: Type.Optional(NextTokenSchema),
  },
  { ref: 'DescribeDataRepositoryTasksResponse' },
)

export type DescribeDataRepositoryTasksResponse = Static<
  typeof DescribeDataRepositoryTasksResponseSchema
>

export const TaskIdsSchema = Type.Array(TaskIdSchema, { ref: 'TaskIds', maxItems: 50 })

export type TaskIds = Static<typeof TaskIdsSchema>

export const DataRepositoryTaskFilterNameSchema = Type.Union(
  [
    Type.Literal('file-system-id'),
    Type.Literal('task-lifecycle'),
    Type.Literal('data-repository-association-id'),
    Type.Literal('file-cache-id'),
  ],
  { ref: 'DataRepositoryTaskFilterName' },
)

export type DataRepositoryTaskFilterName = Static<typeof DataRepositoryTaskFilterNameSchema>

export const DataRepositoryTaskFilterValueSchema = Type.String({
  ref: 'DataRepositoryTaskFilterValue',
  pattern: '^[0-9a-zA-Z\\*\\.\\\\/\\?\\-\\_]*$',
  minLength: 1,
  maxLength: 128,
})

export type DataRepositoryTaskFilterValue = Static<typeof DataRepositoryTaskFilterValueSchema>

export const DataRepositoryTaskFilterValuesSchema = Type.Array(
  DataRepositoryTaskFilterValueSchema,
  { ref: 'DataRepositoryTaskFilterValues', maxItems: 20 },
)

export type DataRepositoryTaskFilterValues = Static<typeof DataRepositoryTaskFilterValuesSchema>

export const DataRepositoryTaskFilterSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        DataRepositoryTaskFilterNameSchema,
        Type.Any({
          description:
            '<p>Name of the task property to use in filtering the tasks returned in the response.</p> <ul> <li> <p>Use <code>file-system-id</code> to retrieve data repository tasks for specific file systems.</p> </li> <li> <p>Use <code>task-lifecycle</code> to retrieve data repository tasks with one or more specific lifecycle states, as follows: CANCELED, EXECUTING, FAILED, PENDING, and SUCCEEDED.</p> </li> </ul>',
        }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        DataRepositoryTaskFilterValuesSchema,
        Type.Any({
          description:
            'Use Values to include the specific file system IDs and task lifecycle states for the filters you are using.',
        }),
      ]),
    ),
  },
  {
    ref: 'DataRepositoryTaskFilter',
    description:
      '(Optional) An array of filter objects you can use to filter the response of data repository tasks you will see in the the response. You can filter the tasks returned in the response by one or more file system IDs, task lifecycles, and by task type. A filter object consists of a filter <code>Name</code>, and one or more <code>Values</code> for the filter.',
  },
)

export type DataRepositoryTaskFilter = Static<typeof DataRepositoryTaskFilterSchema>

export const DataRepositoryTaskFiltersSchema = Type.Array(DataRepositoryTaskFilterSchema, {
  ref: 'DataRepositoryTaskFilters',
  maxItems: 3,
})

export type DataRepositoryTaskFilters = Static<typeof DataRepositoryTaskFiltersSchema>

export const DescribeDataRepositoryTasksRequestSchema = Type.Object(
  {
    TaskIds: Type.Optional(
      Type.Intersect([
        TaskIdsSchema,
        Type.Any({
          description:
            '(Optional) IDs of the tasks whose descriptions you want to retrieve (String).',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        DataRepositoryTaskFiltersSchema,
        Type.Any({
          description:
            '(Optional) You can use filters to narrow the <code>DescribeDataRepositoryTasks</code> response to include just tasks for specific file systems, or tasks in a specific lifecycle state.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(MaxResultsSchema),
    NextToken: Type.Optional(NextTokenSchema),
  },
  { ref: 'DescribeDataRepositoryTasksRequest' },
)

export type DescribeDataRepositoryTasksRequest = Static<
  typeof DescribeDataRepositoryTasksRequestSchema
>

export const FileCacheSchema = Type.Object(
  {
    OwnerId: Type.Optional(AWSAccountIdSchema),
    CreationTime: Type.Optional(CreationTimeSchema),
    FileCacheId: Type.Optional(
      Type.Intersect([
        FileCacheIdSchema,
        Type.Any({ description: 'The system-generated, unique ID of the cache.' }),
      ]),
    ),
    FileCacheType: Type.Optional(
      Type.Intersect([
        FileCacheTypeSchema,
        Type.Any({ description: 'The type of cache, which must be <code>LUSTRE</code>.' }),
      ]),
    ),
    FileCacheTypeVersion: Type.Optional(
      Type.Intersect([
        FileSystemTypeVersionSchema,
        Type.Any({
          description: 'The Lustre version of the cache, which must be <code>2.12</code>.',
        }),
      ]),
    ),
    Lifecycle: Type.Optional(
      Type.Intersect([
        FileCacheLifecycleSchema,
        Type.Any({
          description:
            '<p>The lifecycle status of the cache. The following are the possible values and what they mean:</p> <ul> <li> <p> <code>AVAILABLE</code> - The cache is in a healthy state, and is reachable and available for use.</p> </li> <li> <p> <code>CREATING</code> - The new cache is being created.</p> </li> <li> <p> <code>DELETING</code> - An existing cache is being deleted.</p> </li> <li> <p> <code>UPDATING</code> - The cache is undergoing a customer-initiated update.</p> </li> <li> <p> <code>FAILED</code> - An existing cache has experienced an unrecoverable failure. When creating a new cache, the cache was unable to be created.</p> </li> </ul>',
        }),
      ]),
    ),
    FailureDetails: Type.Optional(
      Type.Intersect([
        FileCacheFailureDetailsSchema,
        Type.Any({ description: 'A structure providing details of any failures that occurred.' }),
      ]),
    ),
    StorageCapacity: Type.Optional(
      Type.Intersect([
        StorageCapacitySchema,
        Type.Any({ description: 'The storage capacity of the cache in gibibytes (GiB).' }),
      ]),
    ),
    VpcId: Type.Optional(VpcIdSchema),
    SubnetIds: Type.Optional(SubnetIdsSchema),
    NetworkInterfaceIds: Type.Optional(NetworkInterfaceIdsSchema),
    DNSName: Type.Optional(
      Type.Intersect([
        DNSNameSchema,
        Type.Any({ description: 'The Domain Name System (DNS) name for the cache.' }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            'Specifies the ID of the Key Management Service (KMS) key to use for encrypting data on an Amazon File Cache. If a <code>KmsKeyId</code> isn\'t specified, the Amazon FSx-managed KMS key for your account is used. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_Encrypt.html">Encrypt</a> in the <i>Key Management Service API Reference</i>.',
        }),
      ]),
    ),
    ResourceARN: Type.Optional(ResourceARNSchema),
    LustreConfiguration: Type.Optional(
      Type.Intersect([
        FileCacheLustreConfigurationSchema,
        Type.Any({ description: 'The configuration for the Amazon File Cache resource.' }),
      ]),
    ),
    DataRepositoryAssociationIds: Type.Optional(
      Type.Intersect([
        DataRepositoryAssociationIdsSchema,
        Type.Any({
          description:
            'A list of IDs of data repository associations that are associated with this cache.',
        }),
      ]),
    ),
  },
  {
    ref: 'FileCache',
    description:
      'A description of a specific Amazon File Cache resource, which is a response object from the <code>DescribeFileCaches</code> operation.',
  },
)

export type FileCache = Static<typeof FileCacheSchema>

export const FileCachesSchema = Type.Array(FileCacheSchema, { ref: 'FileCaches', maxItems: 50 })

export type FileCaches = Static<typeof FileCachesSchema>

export const DescribeFileCachesResponseSchema = Type.Object(
  {
    FileCaches: Type.Optional(
      Type.Intersect([
        FileCachesSchema,
        Type.Any({
          description: 'The response object for the <code>DescribeFileCaches</code> operation.',
        }),
      ]),
    ),
    NextToken: Type.Optional(NextTokenSchema),
  },
  { ref: 'DescribeFileCachesResponse' },
)

export type DescribeFileCachesResponse = Static<typeof DescribeFileCachesResponseSchema>

export const FileCacheIdsSchema = Type.Array(FileCacheIdSchema, {
  ref: 'FileCacheIds',
  maxItems: 50,
})

export type FileCacheIds = Static<typeof FileCacheIdsSchema>

export const DescribeFileCachesRequestSchema = Type.Object(
  {
    FileCacheIds: Type.Optional(
      Type.Intersect([
        FileCacheIdsSchema,
        Type.Any({
          description: 'IDs of the caches whose descriptions you want to retrieve (String).',
        }),
      ]),
    ),
    MaxResults: Type.Optional(MaxResultsSchema),
    NextToken: Type.Optional(NextTokenSchema),
  },
  { ref: 'DescribeFileCachesRequest' },
)

export type DescribeFileCachesRequest = Static<typeof DescribeFileCachesRequestSchema>

export const DescribeFileSystemAliasesResponseSchema = Type.Object(
  {
    Aliases: Type.Optional(
      Type.Intersect([
        AliasesSchema,
        Type.Any({
          description:
            'An array of one or more DNS aliases currently associated with the specified file system.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Present if there are more DNS aliases than returned in the response (String). You can use the <code>NextToken</code> value in a later request to fetch additional descriptions. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeFileSystemAliasesResponse',
    description: 'The response object for <code>DescribeFileSystemAliases</code> operation.',
  },
)

export type DescribeFileSystemAliasesResponse = Static<
  typeof DescribeFileSystemAliasesResponseSchema
>

export const DescribeFileSystemAliasesRequestSchema = Type.Object(
  {
    ClientRequestToken: Type.Optional(ClientRequestTokenSchema),
    FileSystemId: Type.Intersect([
      FileSystemIdSchema,
      Type.Any({
        description: 'The ID of the file system to return the associated DNS aliases for (String).',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "Maximum number of DNS aliases to return in the response (integer). This parameter value must be greater than 0. The number of items that Amazon FSx returns is the minimum of the <code>MaxResults</code> parameter specified in the request and the service's internal maximum number of items per page.",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Opaque pagination token returned from a previous <code>DescribeFileSystemAliases</code> operation (String). If a token is included in the request, the action continues the list from where the previous returning call left off.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeFileSystemAliasesRequest',
    description: 'The request object for <code>DescribeFileSystemAliases</code> operation.',
  },
)

export type DescribeFileSystemAliasesRequest = Static<typeof DescribeFileSystemAliasesRequestSchema>

export const FileSystemsSchema = Type.Array(FileSystemSchema, {
  ref: 'FileSystems',
  maxItems: 50,
  description: 'A list of file system resource descriptions.',
})

export type FileSystems = Static<typeof FileSystemsSchema>

export const DescribeFileSystemsResponseSchema = Type.Object(
  {
    FileSystems: Type.Optional(
      Type.Intersect([
        FileSystemsSchema,
        Type.Any({ description: 'An array of file system descriptions.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Present if there are more file systems than returned in the response (String). You can use the <code>NextToken</code> value in the later request to fetch the descriptions. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeFileSystemsResponse',
    description: 'The response object for <code>DescribeFileSystems</code> operation.',
    examples: [
      {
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
    ],
  },
)

export type DescribeFileSystemsResponse = Static<typeof DescribeFileSystemsResponseSchema>

export const FileSystemIdsSchema = Type.Array(FileSystemIdSchema, {
  ref: 'FileSystemIds',
  maxItems: 50,
  description: 'A list of file system IDs.',
})

export type FileSystemIds = Static<typeof FileSystemIdsSchema>

export const DescribeFileSystemsRequestSchema = Type.Object(
  {
    FileSystemIds: Type.Optional(
      Type.Intersect([
        FileSystemIdsSchema,
        Type.Any({
          description: 'IDs of the file systems whose descriptions you want to retrieve (String).',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "Maximum number of file systems to return in the response (integer). This parameter value must be greater than 0. The number of items that Amazon FSx returns is the minimum of the <code>MaxResults</code> parameter specified in the request and the service's internal maximum number of items per page.",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Opaque pagination token returned from a previous <code>DescribeFileSystems</code> operation (String). If a token present, the operation continues the list from where the returning call left off.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeFileSystemsRequest',
    description: 'The request object for <code>DescribeFileSystems</code> operation.',
  },
)

export type DescribeFileSystemsRequest = Static<typeof DescribeFileSystemsRequestSchema>

export const SnapshotsSchema = Type.Array(SnapshotSchema, { ref: 'Snapshots', maxItems: 50 })

export type Snapshots = Static<typeof SnapshotsSchema>

export const DescribeSnapshotsResponseSchema = Type.Object(
  {
    Snapshots: Type.Optional(
      Type.Intersect([SnapshotsSchema, Type.Any({ description: 'An array of snapshots.' })]),
    ),
    NextToken: Type.Optional(NextTokenSchema),
  },
  { ref: 'DescribeSnapshotsResponse' },
)

export type DescribeSnapshotsResponse = Static<typeof DescribeSnapshotsResponseSchema>

export const SnapshotIdsSchema = Type.Array(SnapshotIdSchema, { ref: 'SnapshotIds', maxItems: 50 })

export type SnapshotIds = Static<typeof SnapshotIdsSchema>

export const SnapshotFilterNameSchema = Type.Union(
  [Type.Literal('file-system-id'), Type.Literal('volume-id')],
  { ref: 'SnapshotFilterName' },
)

export type SnapshotFilterName = Static<typeof SnapshotFilterNameSchema>

export const SnapshotFilterValueSchema = Type.String({
  ref: 'SnapshotFilterValue',
  pattern: '^[0-9a-zA-Z\\*\\.\\\\/\\?\\-\\_]*$',
  minLength: 1,
  maxLength: 128,
})

export type SnapshotFilterValue = Static<typeof SnapshotFilterValueSchema>

export const SnapshotFilterValuesSchema = Type.Array(SnapshotFilterValueSchema, {
  ref: 'SnapshotFilterValues',
  maxItems: 20,
})

export type SnapshotFilterValues = Static<typeof SnapshotFilterValuesSchema>

export const SnapshotFilterSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        SnapshotFilterNameSchema,
        Type.Any({
          description:
            'The name of the filter to use. You can filter by the <code>file-system-id</code> or by <code>volume-id</code>.',
        }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        SnapshotFilterValuesSchema,
        Type.Any({
          description:
            'The <code>file-system-id</code> or <code>volume-id</code> that you are filtering for.',
        }),
      ]),
    ),
  },
  {
    ref: 'SnapshotFilter',
    description:
      'A filter used to restrict the results of <code>DescribeSnapshots</code> calls. You can use multiple filters to return results that meet all applied filter requirements.',
  },
)

export type SnapshotFilter = Static<typeof SnapshotFilterSchema>

export const SnapshotFiltersSchema = Type.Array(SnapshotFilterSchema, {
  ref: 'SnapshotFilters',
  maxItems: 2,
})

export type SnapshotFilters = Static<typeof SnapshotFiltersSchema>

export const DescribeSnapshotsRequestSchema = Type.Object(
  {
    SnapshotIds: Type.Optional(
      Type.Intersect([
        SnapshotIdsSchema,
        Type.Any({
          description:
            "The IDs of the snapshots that you want to retrieve. This parameter value overrides any filters. If any IDs aren't found, a <code>SnapshotNotFound</code> error occurs.",
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        SnapshotFiltersSchema,
        Type.Any({
          description:
            'The filters structure. The supported names are <code>file-system-id</code> or <code>volume-id</code>.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(MaxResultsSchema),
    NextToken: Type.Optional(NextTokenSchema),
  },
  { ref: 'DescribeSnapshotsRequest' },
)

export type DescribeSnapshotsRequest = Static<typeof DescribeSnapshotsRequestSchema>

export const StorageVirtualMachinesSchema = Type.Array(StorageVirtualMachineSchema, {
  ref: 'StorageVirtualMachines',
  maxItems: 50,
})

export type StorageVirtualMachines = Static<typeof StorageVirtualMachinesSchema>

export const DescribeStorageVirtualMachinesResponseSchema = Type.Object(
  {
    StorageVirtualMachines: Type.Optional(
      Type.Intersect([
        StorageVirtualMachinesSchema,
        Type.Any({
          description:
            'Returned after a successful <code>DescribeStorageVirtualMachines</code> operation, describing each SVM.',
        }),
      ]),
    ),
    NextToken: Type.Optional(NextTokenSchema),
  },
  { ref: 'DescribeStorageVirtualMachinesResponse' },
)

export type DescribeStorageVirtualMachinesResponse = Static<
  typeof DescribeStorageVirtualMachinesResponseSchema
>

export const StorageVirtualMachineIdsSchema = Type.Array(StorageVirtualMachineIdSchema, {
  ref: 'StorageVirtualMachineIds',
  maxItems: 50,
})

export type StorageVirtualMachineIds = Static<typeof StorageVirtualMachineIdsSchema>

export const StorageVirtualMachineFilterNameSchema = Type.Literal('file-system-id', {
  ref: 'StorageVirtualMachineFilterName',
})

export type StorageVirtualMachineFilterName = Static<typeof StorageVirtualMachineFilterNameSchema>

export const StorageVirtualMachineFilterValueSchema = Type.String({
  ref: 'StorageVirtualMachineFilterValue',
  pattern: '^[0-9a-zA-Z\\*\\.\\\\/\\?\\-\\_]*$',
  minLength: 1,
  maxLength: 128,
})

export type StorageVirtualMachineFilterValue = Static<typeof StorageVirtualMachineFilterValueSchema>

export const StorageVirtualMachineFilterValuesSchema = Type.Array(
  StorageVirtualMachineFilterValueSchema,
  { ref: 'StorageVirtualMachineFilterValues', maxItems: 20 },
)

export type StorageVirtualMachineFilterValues = Static<
  typeof StorageVirtualMachineFilterValuesSchema
>

export const StorageVirtualMachineFilterSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StorageVirtualMachineFilterNameSchema,
        Type.Any({ description: 'The name for this filter.' }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        StorageVirtualMachineFilterValuesSchema,
        Type.Any({
          description:
            'The values of the filter. These are all the values for any of the applied filters.',
        }),
      ]),
    ),
  },
  {
    ref: 'StorageVirtualMachineFilter',
    description:
      'A filter used to restrict the results of describe calls for Amazon FSx for NetApp ONTAP storage virtual machines (SVMs). You can use multiple filters to return results that meet all applied filter requirements.',
  },
)

export type StorageVirtualMachineFilter = Static<typeof StorageVirtualMachineFilterSchema>

export const StorageVirtualMachineFiltersSchema = Type.Array(StorageVirtualMachineFilterSchema, {
  ref: 'StorageVirtualMachineFilters',
  maxItems: 1,
})

export type StorageVirtualMachineFilters = Static<typeof StorageVirtualMachineFiltersSchema>

export const DescribeStorageVirtualMachinesRequestSchema = Type.Object(
  {
    StorageVirtualMachineIds: Type.Optional(
      Type.Intersect([
        StorageVirtualMachineIdsSchema,
        Type.Any({ description: 'Enter the ID of one or more SVMs that you want to view.' }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        StorageVirtualMachineFiltersSchema,
        Type.Any({ description: 'Enter a filter name:value pair to view a select set of SVMs.' }),
      ]),
    ),
    MaxResults: Type.Optional(MaxResultsSchema),
    NextToken: Type.Optional(NextTokenSchema),
  },
  { ref: 'DescribeStorageVirtualMachinesRequest' },
)

export type DescribeStorageVirtualMachinesRequest = Static<
  typeof DescribeStorageVirtualMachinesRequestSchema
>

export const VolumesSchema = Type.Array(VolumeSchema, { ref: 'Volumes', maxItems: 50 })

export type Volumes = Static<typeof VolumesSchema>

export const DescribeVolumesResponseSchema = Type.Object(
  {
    Volumes: Type.Optional(
      Type.Intersect([
        VolumesSchema,
        Type.Any({
          description:
            'Returned after a successful <code>DescribeVolumes</code> operation, describing each volume.',
        }),
      ]),
    ),
    NextToken: Type.Optional(NextTokenSchema),
  },
  { ref: 'DescribeVolumesResponse' },
)

export type DescribeVolumesResponse = Static<typeof DescribeVolumesResponseSchema>

export const VolumeIdsSchema = Type.Array(VolumeIdSchema, { ref: 'VolumeIds', maxItems: 50 })

export type VolumeIds = Static<typeof VolumeIdsSchema>

export const VolumeFilterNameSchema = Type.Union(
  [Type.Literal('file-system-id'), Type.Literal('storage-virtual-machine-id')],
  { ref: 'VolumeFilterName' },
)

export type VolumeFilterName = Static<typeof VolumeFilterNameSchema>

export const VolumeFilterValueSchema = Type.String({
  ref: 'VolumeFilterValue',
  pattern: '^[0-9a-zA-Z\\*\\.\\\\/\\?\\-\\_]*$',
  minLength: 1,
  maxLength: 128,
})

export type VolumeFilterValue = Static<typeof VolumeFilterValueSchema>

export const VolumeFilterValuesSchema = Type.Array(VolumeFilterValueSchema, {
  ref: 'VolumeFilterValues',
  maxItems: 20,
})

export type VolumeFilterValues = Static<typeof VolumeFilterValuesSchema>

export const VolumeFilterSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        VolumeFilterNameSchema,
        Type.Any({ description: 'The name for this filter.' }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        VolumeFilterValuesSchema,
        Type.Any({
          description:
            'The values of the filter. These are all the values for any of the applied filters.',
        }),
      ]),
    ),
  },
  {
    ref: 'VolumeFilter',
    description:
      'A filter used to restrict the results of describe calls for Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volumes. You can use multiple filters to return results that meet all applied filter requirements.',
  },
)

export type VolumeFilter = Static<typeof VolumeFilterSchema>

export const VolumeFiltersSchema = Type.Array(VolumeFilterSchema, {
  ref: 'VolumeFilters',
  maxItems: 2,
})

export type VolumeFilters = Static<typeof VolumeFiltersSchema>

export const DescribeVolumesRequestSchema = Type.Object(
  {
    VolumeIds: Type.Optional(
      Type.Intersect([
        VolumeIdsSchema,
        Type.Any({
          description: 'The IDs of the volumes whose descriptions you want to retrieve.',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        VolumeFiltersSchema,
        Type.Any({
          description:
            'Enter a filter <code>Name</code> and <code>Values</code> pair to view a select set of volumes.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(MaxResultsSchema),
    NextToken: Type.Optional(NextTokenSchema),
  },
  { ref: 'DescribeVolumesRequest' },
)

export type DescribeVolumesRequest = Static<typeof DescribeVolumesRequestSchema>

export const DisassociateFileSystemAliasesResponseSchema = Type.Object(
  {
    Aliases: Type.Optional(
      Type.Intersect([
        AliasesSchema,
        Type.Any({
          description:
            'An array of one or more DNS aliases that Amazon FSx is attempting to disassociate from the file system.',
        }),
      ]),
    ),
  },
  {
    ref: 'DisassociateFileSystemAliasesResponse',
    description:
      'The system generated response showing the DNS aliases that Amazon FSx is attempting to disassociate from the file system. Use the API operation to monitor the status of the aliases Amazon FSx is removing from the file system.',
  },
)

export type DisassociateFileSystemAliasesResponse = Static<
  typeof DisassociateFileSystemAliasesResponseSchema
>

export const DisassociateFileSystemAliasesRequestSchema = Type.Object(
  {
    ClientRequestToken: Type.Optional(ClientRequestTokenSchema),
    FileSystemId: Type.Intersect([
      FileSystemIdSchema,
      Type.Any({
        description: 'Specifies the file system from which to disassociate the DNS aliases.',
      }),
    ]),
    Aliases: Type.Intersect([
      AlternateDNSNamesSchema,
      Type.Any({
        description:
          'An array of one or more DNS alias names to disassociate, or remove, from the file system.',
      }),
    ]),
  },
  {
    ref: 'DisassociateFileSystemAliasesRequest',
    description:
      'The request object of DNS aliases to disassociate from an Amazon FSx for Windows File Server file system.',
  },
)

export type DisassociateFileSystemAliasesRequest = Static<
  typeof DisassociateFileSystemAliasesRequestSchema
>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([TagsSchema, Type.Any({ description: 'A list of tags on the resource.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'This is present if there are more tags than returned in the response (String). You can use the <code>NextToken</code> value in the later request to fetch the tags. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ListTagsForResourceResponse',
    description: 'The response object for <code>ListTagsForResource</code> operation.',
    examples: [{ Tags: [{ Key: 'Name', Value: 'MyFileSystem' }] }],
  },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({
        description: 'The ARN of the Amazon FSx resource that will have its tags listed.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "Maximum number of tags to return in the response (integer). This parameter value must be greater than 0. The number of items that Amazon FSx returns is the minimum of the <code>MaxResults</code> parameter specified in the request and the service's internal maximum number of items per page.",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Opaque pagination token returned from a previous <code>ListTagsForResource</code> operation (String). If a token present, the action continues the list from where the returning call left off.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListTagsForResourceRequest',
    description: 'The request object for <code>ListTagsForResource</code> operation.',
  },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ResourceNotFoundSchema = Type.Any({ ref: 'ResourceNotFound' })

export type ResourceNotFound = Static<typeof ResourceNotFoundSchema>

export const NotServiceResourceErrorSchema = Type.Any({ ref: 'NotServiceResourceError' })

export type NotServiceResourceError = Static<typeof NotServiceResourceErrorSchema>

export const ResourceDoesNotSupportTaggingSchema = Type.Any({
  ref: 'ResourceDoesNotSupportTagging',
})

export type ResourceDoesNotSupportTagging = Static<typeof ResourceDoesNotSupportTaggingSchema>

export const ReleaseFileSystemNfsV3LocksResponseSchema = Type.Object(
  { FileSystem: Type.Optional(FileSystemSchema) },
  { ref: 'ReleaseFileSystemNfsV3LocksResponse' },
)

export type ReleaseFileSystemNfsV3LocksResponse = Static<
  typeof ReleaseFileSystemNfsV3LocksResponseSchema
>

export const ReleaseFileSystemNfsV3LocksRequestSchema = Type.Object(
  { FileSystemId: FileSystemIdSchema, ClientRequestToken: Type.Optional(ClientRequestTokenSchema) },
  { ref: 'ReleaseFileSystemNfsV3LocksRequest' },
)

export type ReleaseFileSystemNfsV3LocksRequest = Static<
  typeof ReleaseFileSystemNfsV3LocksRequestSchema
>

export const RestoreVolumeFromSnapshotResponseSchema = Type.Object(
  {
    VolumeId: Type.Optional(
      Type.Intersect([
        VolumeIdSchema,
        Type.Any({ description: 'The ID of the volume that you restored.' }),
      ]),
    ),
    Lifecycle: Type.Optional(
      Type.Intersect([
        VolumeLifecycleSchema,
        Type.Any({ description: 'The lifecycle state of the volume being restored.' }),
      ]),
    ),
    AdministrativeActions: Type.Optional(
      Type.Intersect([
        AdministrativeActionsSchema,
        Type.Any({
          description:
            'A list of administrative actions for the file system that are in process or waiting to be processed. Administrative actions describe changes to the Amazon FSx system.',
        }),
      ]),
    ),
  },
  { ref: 'RestoreVolumeFromSnapshotResponse' },
)

export type RestoreVolumeFromSnapshotResponse = Static<
  typeof RestoreVolumeFromSnapshotResponseSchema
>

export const RestoreOpenZFSVolumeOptionSchema = Type.Union(
  [Type.Literal('DELETE_INTERMEDIATE_SNAPSHOTS'), Type.Literal('DELETE_CLONED_VOLUMES')],
  { ref: 'RestoreOpenZFSVolumeOption' },
)

export type RestoreOpenZFSVolumeOption = Static<typeof RestoreOpenZFSVolumeOptionSchema>

export const RestoreOpenZFSVolumeOptionsSchema = Type.Array(RestoreOpenZFSVolumeOptionSchema, {
  ref: 'RestoreOpenZFSVolumeOptions',
  maxItems: 2,
})

export type RestoreOpenZFSVolumeOptions = Static<typeof RestoreOpenZFSVolumeOptionsSchema>

export const RestoreVolumeFromSnapshotRequestSchema = Type.Object(
  {
    ClientRequestToken: Type.Optional(ClientRequestTokenSchema),
    VolumeId: Type.Intersect([
      VolumeIdSchema,
      Type.Any({ description: 'The ID of the volume that you are restoring.' }),
    ]),
    SnapshotId: Type.Intersect([
      SnapshotIdSchema,
      Type.Any({
        description:
          'The ID of the source snapshot. Specifies the snapshot that you are restoring from.',
      }),
    ]),
    Options: Type.Optional(
      Type.Intersect([
        RestoreOpenZFSVolumeOptionsSchema,
        Type.Any({
          description:
            "<p>The settings used when restoring the specified volume from snapshot.</p> <ul> <li> <p> <code>DELETE_INTERMEDIATE_SNAPSHOTS</code> - Deletes snapshots between the current state and the specified snapshot. If there are intermediate snapshots and this option isn't used, <code>RestoreVolumeFromSnapshot</code> fails.</p> </li> <li> <p> <code>DELETE_CLONED_VOLUMES</code> - Deletes any dependent clone volumes created from intermediate snapshots. If there are any dependent clone volumes and this option isn't used, <code>RestoreVolumeFromSnapshot</code> fails.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  { ref: 'RestoreVolumeFromSnapshotRequest' },
)

export type RestoreVolumeFromSnapshotRequest = Static<typeof RestoreVolumeFromSnapshotRequestSchema>

export const TagResourceResponseSchema = Type.Object(
  {},
  {
    ref: 'TagResourceResponse',
    description: 'The response object for the <code>TagResource</code> operation.',
  },
)

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Amazon FSx resource that you want to tag.',
      }),
    ]),
    Tags: Type.Intersect([
      TagsSchema,
      Type.Any({
        description:
          'A list of tags for the resource. If a tag with a given key already exists, the value is replaced by the one specified in this parameter.',
      }),
    ]),
  },
  {
    ref: 'TagResourceRequest',
    description: 'The request object for the <code>TagResource</code> operation.',
  },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = Type.Object(
  {},
  {
    ref: 'UntagResourceResponse',
    description: 'The response object for <code>UntagResource</code> action.',
  },
)

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeysSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeys',
  minItems: 1,
  maxItems: 50,
  description: 'A list of <code>TagKey</code> values, with a maximum of 50 elements.',
})

export type TagKeys = Static<typeof TagKeysSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({ description: 'The ARN of the Amazon FSx resource to untag.' }),
    ]),
    TagKeys: Type.Intersect([
      TagKeysSchema,
      Type.Any({
        description:
          "A list of keys of tags on the resource to untag. In case the tag key doesn't exist, the call will still succeed to be idempotent.",
      }),
    ]),
  },
  {
    ref: 'UntagResourceRequest',
    description: 'The request object for <code>UntagResource</code> action.',
  },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateDataRepositoryAssociationResponseSchema = Type.Object(
  {
    Association: Type.Optional(
      Type.Intersect([
        DataRepositoryAssociationSchema,
        Type.Any({
          description:
            'The response object returned after the data repository association is updated.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDataRepositoryAssociationResponse' },
)

export type UpdateDataRepositoryAssociationResponse = Static<
  typeof UpdateDataRepositoryAssociationResponseSchema
>

export const UpdateDataRepositoryAssociationRequestSchema = Type.Object(
  {
    AssociationId: Type.Intersect([
      DataRepositoryAssociationIdSchema,
      Type.Any({ description: 'The ID of the data repository association that you are updating.' }),
    ]),
    ClientRequestToken: Type.Optional(ClientRequestTokenSchema),
    ImportedFileChunkSize: Type.Optional(
      Type.Intersect([
        MegabytesSchema,
        Type.Any({
          description:
            '<p>For files imported from a data repository, this value determines the stripe count and maximum amount of data per file (in MiB) stored on a single physical disk. The maximum number of disks that a single file can be striped across is limited by the total number of disks that make up the file system.</p> <p>The default chunk size is 1,024 MiB (1 GiB) and can go as high as 512,000 MiB (500 GiB). Amazon S3 objects have a maximum size of 5 TB.</p>',
        }),
      ]),
    ),
    S3: Type.Optional(
      Type.Intersect([
        S3DataRepositoryConfigurationSchema,
        Type.Any({
          description:
            'The configuration for an Amazon S3 data repository linked to an Amazon FSx Lustre file system with a data repository association. The configuration defines which file events (new, changed, or deleted files or directories) are automatically imported from the linked data repository to the file system or automatically exported from the file system to the data repository.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDataRepositoryAssociationRequest' },
)

export type UpdateDataRepositoryAssociationRequest = Static<
  typeof UpdateDataRepositoryAssociationRequestSchema
>

export const UpdateFileCacheResponseSchema = Type.Object(
  {
    FileCache: Type.Optional(
      Type.Intersect([
        FileCacheSchema,
        Type.Any({ description: 'A description of the cache that was updated.' }),
      ]),
    ),
  },
  { ref: 'UpdateFileCacheResponse' },
)

export type UpdateFileCacheResponse = Static<typeof UpdateFileCacheResponseSchema>

export const UpdateFileCacheLustreConfigurationSchema = Type.Object(
  { WeeklyMaintenanceStartTime: Type.Optional(WeeklyTimeSchema) },
  {
    ref: 'UpdateFileCacheLustreConfiguration',
    description: 'The configuration update for an Amazon File Cache resource.',
  },
)

export type UpdateFileCacheLustreConfiguration = Static<
  typeof UpdateFileCacheLustreConfigurationSchema
>

export const UpdateFileCacheRequestSchema = Type.Object(
  {
    FileCacheId: Type.Intersect([
      FileCacheIdSchema,
      Type.Any({ description: 'The ID of the cache that you are updating.' }),
    ]),
    ClientRequestToken: Type.Optional(ClientRequestTokenSchema),
    LustreConfiguration: Type.Optional(
      Type.Intersect([
        UpdateFileCacheLustreConfigurationSchema,
        Type.Any({ description: 'The configuration updates for an Amazon File Cache resource.' }),
      ]),
    ),
  },
  { ref: 'UpdateFileCacheRequest' },
)

export type UpdateFileCacheRequest = Static<typeof UpdateFileCacheRequestSchema>

export const UpdateFileSystemResponseSchema = Type.Object(
  {
    FileSystem: Type.Optional(
      Type.Intersect([
        FileSystemSchema,
        Type.Any({ description: 'A description of the file system that was updated.' }),
      ]),
    ),
  },
  {
    ref: 'UpdateFileSystemResponse',
    description: 'The response object for the <code>UpdateFileSystem</code> operation.',
    examples: [
      {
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
    ],
  },
)

export type UpdateFileSystemResponse = Static<typeof UpdateFileSystemResponseSchema>

export const SelfManagedActiveDirectoryConfigurationUpdatesSchema = Type.Object(
  {
    UserName: Type.Optional(
      Type.Intersect([
        DirectoryUserNameSchema,
        Type.Any({
          description:
            'The user name for the service account on your self-managed AD domain that Amazon FSx will use to join to your AD domain. This account must have the permission to join computers to the domain in the organizational unit provided in <code>OrganizationalUnitDistinguishedName</code>.',
        }),
      ]),
    ),
    Password: Type.Optional(
      Type.Intersect([
        DirectoryPasswordSchema,
        Type.Any({
          description:
            'The password for the service account on your self-managed AD domain that Amazon FSx will use to join to your AD domain.',
        }),
      ]),
    ),
    DnsIps: Type.Optional(
      Type.Intersect([
        DnsIpsSchema,
        Type.Any({
          description:
            'A list of up to three IP addresses of DNS servers or domain controllers in the self-managed AD directory.',
        }),
      ]),
    ),
  },
  {
    ref: 'SelfManagedActiveDirectoryConfigurationUpdates',
    description:
      'The configuration that Amazon FSx uses to join the Windows File Server instance to a self-managed Microsoft Active Directory (AD) directory.',
  },
)

export type SelfManagedActiveDirectoryConfigurationUpdates = Static<
  typeof SelfManagedActiveDirectoryConfigurationUpdatesSchema
>

export const UpdateFileSystemWindowsConfigurationSchema = Type.Object(
  {
    WeeklyMaintenanceStartTime: Type.Optional(
      Type.Intersect([
        WeeklyTimeSchema,
        Type.Any({
          description:
            'The preferred start time to perform weekly maintenance, formatted d:HH:MM in the UTC time zone. Where d is the weekday number, from 1 through 7, with 1 = Monday and 7 = Sunday.',
        }),
      ]),
    ),
    DailyAutomaticBackupStartTime: Type.Optional(
      Type.Intersect([
        DailyTimeSchema,
        Type.Any({
          description:
            'The preferred time to start the daily automatic backup, in the UTC time zone, for example, <code>02:00</code> ',
        }),
      ]),
    ),
    AutomaticBackupRetentionDays: Type.Optional(
      Type.Intersect([
        AutomaticBackupRetentionDaysSchema,
        Type.Any({
          description:
            'The number of days to retain automatic daily backups. Setting this to zero (0) disables automatic daily backups. You can retain automatic daily backups for a maximum of 90 days. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/using-backups.html#automatic-backups">Working with Automatic Daily Backups</a>.',
        }),
      ]),
    ),
    ThroughputCapacity: Type.Optional(
      Type.Intersect([
        MegabytesPerSecondSchema,
        Type.Any({
          description:
            'Sets the target value for a file system\'s throughput capacity, in MB/s, that you are updating the file system to. Valid values are 8, 16, 32, 64, 128, 256, 512, 1024, 2048. You cannot make a throughput capacity update request if there is an existing throughput capacity update request in progress. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-throughput-capacity.html">Managing Throughput Capacity</a>.',
        }),
      ]),
    ),
    SelfManagedActiveDirectoryConfiguration: Type.Optional(
      Type.Intersect([
        SelfManagedActiveDirectoryConfigurationUpdatesSchema,
        Type.Any({
          description:
            'The configuration Amazon FSx uses to join the Windows File Server instance to the self-managed Microsoft AD directory. You cannot make a self-managed Microsoft AD update request if there is an existing self-managed Microsoft AD update request in progress.',
        }),
      ]),
    ),
    AuditLogConfiguration: Type.Optional(
      Type.Intersect([
        WindowsAuditLogCreateConfigurationSchema,
        Type.Any({
          description:
            'The configuration that Amazon FSx for Windows File Server uses to audit and log user accesses of files, folders, and file shares on the Amazon FSx for Windows File Server file system..',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateFileSystemWindowsConfiguration',
    description:
      'Updates the configuration for an existing Amazon FSx for Windows File Server file system. Amazon FSx only overwrites existing properties with non-null values provided in the request.',
  },
)

export type UpdateFileSystemWindowsConfiguration = Static<
  typeof UpdateFileSystemWindowsConfigurationSchema
>

export const UpdateFileSystemLustreConfigurationSchema = Type.Object(
  {
    WeeklyMaintenanceStartTime: Type.Optional(
      Type.Intersect([
        WeeklyTimeSchema,
        Type.Any({
          description:
            '(Optional) The preferred start time to perform weekly maintenance, formatted d:HH:MM in the UTC time zone. d is the weekday number, from 1 through 7, beginning with Monday and ending with Sunday.',
        }),
      ]),
    ),
    DailyAutomaticBackupStartTime: Type.Optional(DailyTimeSchema),
    AutomaticBackupRetentionDays: Type.Optional(AutomaticBackupRetentionDaysSchema),
    AutoImportPolicy: Type.Optional(
      Type.Intersect([
        AutoImportPolicyTypeSchema,
        Type.Any({
          description:
            '<p> (Optional) When you create your file system, your existing S3 objects appear as file and directory listings. Use this property to choose how Amazon FSx keeps your file and directory listing up to date as you add or modify objects in your linked S3 bucket. <code>AutoImportPolicy</code> can have the following values:</p> <ul> <li> <p> <code>NONE</code> - (Default) AutoImport is off. Amazon FSx only updates file and directory listings from the linked S3 bucket when the file system is created. FSx does not update the file and directory listing for any new or changed objects after choosing this option.</p> </li> <li> <p> <code>NEW</code> - AutoImport is on. Amazon FSx automatically imports directory listings of any new objects added to the linked S3 bucket that do not currently exist in the FSx file system. </p> </li> <li> <p> <code>NEW_CHANGED</code> - AutoImport is on. Amazon FSx automatically imports file and directory listings of any new objects added to the S3 bucket and any existing objects that are changed in the S3 bucket after you choose this option.</p> </li> <li> <p> <code>NEW_CHANGED_DELETED</code> - AutoImport is on. Amazon FSx automatically imports file and directory listings of any new objects added to the S3 bucket, any existing objects that are changed in the S3 bucket, and any objects that were deleted in the S3 bucket.</p> </li> </ul> <p>This parameter is not supported for file systems with a data repository association.</p>',
        }),
      ]),
    ),
    DataCompressionType: Type.Optional(
      Type.Intersect([
        DataCompressionTypeSchema,
        Type.Any({
          description:
            '<p>Sets the data compression configuration for the file system. <code>DataCompressionType</code> can have the following values:</p> <ul> <li> <p> <code>NONE</code> - Data compression is turned off for the file system.</p> </li> <li> <p> <code>LZ4</code> - Data compression is turned on with the LZ4 algorithm.</p> </li> </ul> <p>If you don\'t use <code>DataCompressionType</code>, the file system retains its current data compression configuration.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/data-compression.html">Lustre data compression</a>.</p>',
        }),
      ]),
    ),
    LogConfiguration: Type.Optional(
      Type.Intersect([
        LustreLogCreateConfigurationSchema,
        Type.Any({
          description:
            'The Lustre logging configuration used when updating an Amazon FSx for Lustre file system. When logging is enabled, Lustre logs error and warning events for data repositories associated with your file system to Amazon CloudWatch Logs.',
        }),
      ]),
    ),
    RootSquashConfiguration: Type.Optional(
      Type.Intersect([
        LustreRootSquashConfigurationSchema,
        Type.Any({
          description:
            'The Lustre root squash configuration used when updating an Amazon FSx for Lustre file system. When enabled, root squash restricts root-level access from clients that try to access your file system as a root user.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateFileSystemLustreConfiguration',
    description:
      'The configuration object for Amazon FSx for Lustre file systems used in the <code>UpdateFileSystem</code> operation.',
  },
)

export type UpdateFileSystemLustreConfiguration = Static<
  typeof UpdateFileSystemLustreConfigurationSchema
>

export const UpdateFileSystemOntapConfigurationSchema = Type.Object(
  {
    AutomaticBackupRetentionDays: Type.Optional(AutomaticBackupRetentionDaysSchema),
    DailyAutomaticBackupStartTime: Type.Optional(DailyTimeSchema),
    FsxAdminPassword: Type.Optional(
      Type.Intersect([
        AdminPasswordSchema,
        Type.Any({
          description: 'The ONTAP administrative password for the <code>fsxadmin</code> user.',
        }),
      ]),
    ),
    WeeklyMaintenanceStartTime: Type.Optional(WeeklyTimeSchema),
    DiskIopsConfiguration: Type.Optional(
      Type.Intersect([
        DiskIopsConfigurationSchema,
        Type.Any({
          description:
            'The SSD IOPS (input/output operations per second) configuration for an Amazon FSx for NetApp ONTAP file system. The default is 3 IOPS per GB of storage capacity, but you can provision additional IOPS per GB of storage. The configuration consists of an IOPS mode (<code>AUTOMATIC</code> or <code>USER_PROVISIONED</code>), and in the case of <code>USER_PROVISIONED</code> IOPS, the total number of SSD IOPS provisioned.',
        }),
      ]),
    ),
    ThroughputCapacity: Type.Optional(
      Type.Intersect([
        MegabytesPerSecondSchema,
        Type.Any({
          description:
            'Specifies the throughput of an FSx for NetApp ONTAP file system, measured in megabytes per second (MBps). Valid values are 128, 256, 512, 1024, 2048, and 4096 MBps.',
        }),
      ]),
    ),
    AddRouteTableIds: Type.Optional(
      Type.Intersect([
        RouteTableIdsSchema,
        Type.Any({
          description:
            '(Multi-AZ only) A list of IDs of new virtual private cloud (VPC) route tables to associate (add) with your Amazon FSx for NetApp ONTAP file system.',
        }),
      ]),
    ),
    RemoveRouteTableIds: Type.Optional(
      Type.Intersect([
        RouteTableIdsSchema,
        Type.Any({
          description:
            '(Multi-AZ only) A list of IDs of existing virtual private cloud (VPC) route tables to disassociate (remove) from your Amazon FSx for NetApp ONTAP file system. You can use the API operation to retrieve the list of VPC route table IDs for a file system.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateFileSystemOntapConfiguration',
    description: 'The configuration updates for an Amazon FSx for NetApp ONTAP file system.',
  },
)

export type UpdateFileSystemOntapConfiguration = Static<
  typeof UpdateFileSystemOntapConfigurationSchema
>

export const UpdateFileSystemOpenZFSConfigurationSchema = Type.Object(
  {
    AutomaticBackupRetentionDays: Type.Optional(AutomaticBackupRetentionDaysSchema),
    CopyTagsToBackups: Type.Optional(
      Type.Intersect([
        FlagSchema,
        Type.Any({
          description:
            "A Boolean value indicating whether tags for the file system should be copied to backups. This value defaults to <code>false</code>. If it's set to <code>true</code>, all tags for the file system are copied to all automatic and user-initiated backups where the user doesn't specify tags. If this value is <code>true</code> and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the file system, regardless of this value.",
        }),
      ]),
    ),
    CopyTagsToVolumes: Type.Optional(
      Type.Intersect([
        FlagSchema,
        Type.Any({
          description:
            "A Boolean value indicating whether tags for the volume should be copied to snapshots. This value defaults to <code>false</code>. If it's set to <code>true</code>, all tags for the volume are copied to snapshots where the user doesn't specify tags. If this value is <code>true</code> and you specify one or more tags, only the specified tags are copied to snapshots. If you specify one or more tags when creating the snapshot, no tags are copied from the volume, regardless of this value.",
        }),
      ]),
    ),
    DailyAutomaticBackupStartTime: Type.Optional(DailyTimeSchema),
    ThroughputCapacity: Type.Optional(
      Type.Intersect([
        MegabytesPerSecondSchema,
        Type.Any({
          description:
            '<p>The throughput of an Amazon FSx for OpenZFS file system, measured in megabytes per second&#x2028; (MB/s). Valid values depend on the DeploymentType you choose, as follows:</p> <ul> <li> <p>For <code>SINGLE_AZ_1</code>, valid values are 64, 128, 256, 512, 1024, 2048, 3072, or 4096 MB/s.</p> </li> <li> <p>For <code>SINGLE_AZ_2</code>, valid values are 160, 320, 640, 1280, 2560, 3840, 5120, 7680, or 10240 MB/s.</p> </li> </ul>',
        }),
      ]),
    ),
    WeeklyMaintenanceStartTime: Type.Optional(WeeklyTimeSchema),
    DiskIopsConfiguration: Type.Optional(DiskIopsConfigurationSchema),
  },
  {
    ref: 'UpdateFileSystemOpenZFSConfiguration',
    description: 'The configuration updates for an Amazon FSx for OpenZFS file system.',
  },
)

export type UpdateFileSystemOpenZFSConfiguration = Static<
  typeof UpdateFileSystemOpenZFSConfigurationSchema
>

export const UpdateFileSystemRequestSchema = Type.Object(
  {
    FileSystemId: Type.Intersect([
      FileSystemIdSchema,
      Type.Any({ description: 'The ID of the file system that you are updating.' }),
    ]),
    ClientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            'A string of up to 63 ASCII characters that Amazon FSx uses to ensure idempotent updates. This string is automatically filled on your behalf when you use the Command Line Interface (CLI) or an Amazon Web Services SDK.',
        }),
      ]),
    ),
    StorageCapacity: Type.Optional(
      Type.Intersect([
        StorageCapacitySchema,
        Type.Any({
          description:
            '<p>Use this parameter to increase the storage capacity of an FSx for Windows File Server, FSx for Lustre, FSx for OpenZFS, or FSx for ONTAP file system. Specifies the storage capacity target value, in GiB, to increase the storage capacity for the file system that you\'re updating. </p> <note> <p>You can\'t make a storage capacity increase request if there is an existing storage capacity increase request in progress.</p> </note> <p>For Lustre file systems, the storage capacity target value can be the following:</p> <ul> <li> <p>For <code>SCRATCH_2</code>, <code>PERSISTENT_1</code>, and <code>PERSISTENT_2 SSD</code> deployment types, valid values are in multiples of 2400 GiB. The value must be greater than the current storage capacity.</p> </li> <li> <p>For <code>PERSISTENT HDD</code> file systems, valid values are multiples of 6000 GiB for 12-MBps throughput per TiB file systems and multiples of 1800 GiB for 40-MBps throughput per TiB file systems. The values must be greater than the current storage capacity.</p> </li> <li> <p>For <code>SCRATCH_1</code> file systems, you can\'t increase the storage capacity.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/managing-storage-capacity.html">Managing storage and throughput capacity</a> in the <i>FSx for Lustre User Guide</i>.</p> <p>For FSx for OpenZFS file systems, the storage capacity target value must be at least 10 percent greater than the current storage capacity value. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/managing-storage-capacity.html">Managing storage capacity</a> in the <i>FSx for OpenZFS User Guide</i>.</p> <p>For Windows file systems, the storage capacity target value must be at least 10 percent greater than the current storage capacity value. To increase storage capacity, the file system must have at least 16 MBps of throughput capacity. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-storage-capacity.html">Managing storage capacity</a> in the <i>Amazon FSx for Windows File Server User Guide</i>.</p> <p>For ONTAP file systems, the storage capacity target value must be at least 10 percent greater than the current storage capacity value. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/managing-storage-capacity.html">Managing storage capacity and provisioned IOPS</a> in the <i>Amazon FSx for NetApp ONTAP User Guide</i>.</p>',
        }),
      ]),
    ),
    WindowsConfiguration: Type.Optional(
      Type.Intersect([
        UpdateFileSystemWindowsConfigurationSchema,
        Type.Any({
          description:
            'The configuration updates for an Amazon FSx for Windows File Server file system.',
        }),
      ]),
    ),
    LustreConfiguration: Type.Optional(UpdateFileSystemLustreConfigurationSchema),
    OntapConfiguration: Type.Optional(UpdateFileSystemOntapConfigurationSchema),
    OpenZFSConfiguration: Type.Optional(
      Type.Intersect([
        UpdateFileSystemOpenZFSConfigurationSchema,
        Type.Any({
          description: 'The configuration updates for an Amazon FSx for OpenZFS file system.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateFileSystemRequest',
    description: 'The request object for the <code>UpdateFileSystem</code> operation.',
  },
)

export type UpdateFileSystemRequest = Static<typeof UpdateFileSystemRequestSchema>

export const UpdateSnapshotResponseSchema = Type.Object(
  {
    Snapshot: Type.Optional(
      Type.Intersect([
        SnapshotSchema,
        Type.Any({
          description:
            'Returned after a successful <code>UpdateSnapshot</code> operation, describing the snapshot that you updated.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateSnapshotResponse' },
)

export type UpdateSnapshotResponse = Static<typeof UpdateSnapshotResponseSchema>

export const UpdateSnapshotRequestSchema = Type.Object(
  {
    ClientRequestToken: Type.Optional(ClientRequestTokenSchema),
    Name: Type.Intersect([
      SnapshotNameSchema,
      Type.Any({ description: 'The name of the snapshot to update.' }),
    ]),
    SnapshotId: Type.Intersect([
      SnapshotIdSchema,
      Type.Any({
        description:
          'The ID of the snapshot that you want to update, in the format <code>fsvolsnap-0123456789abcdef0</code>.',
      }),
    ]),
  },
  { ref: 'UpdateSnapshotRequest' },
)

export type UpdateSnapshotRequest = Static<typeof UpdateSnapshotRequestSchema>

export const UpdateStorageVirtualMachineResponseSchema = Type.Object(
  { StorageVirtualMachine: Type.Optional(StorageVirtualMachineSchema) },
  { ref: 'UpdateStorageVirtualMachineResponse' },
)

export type UpdateStorageVirtualMachineResponse = Static<
  typeof UpdateStorageVirtualMachineResponseSchema
>

export const UpdateSvmActiveDirectoryConfigurationSchema = Type.Object(
  {
    SelfManagedActiveDirectoryConfiguration: Type.Optional(
      SelfManagedActiveDirectoryConfigurationUpdatesSchema,
    ),
  },
  {
    ref: 'UpdateSvmActiveDirectoryConfiguration',
    description:
      'Updates the Microsoft Active Directory (AD) configuration of an SVM joined to an AD. Please note, account credentials are not returned in the response payload.',
  },
)

export type UpdateSvmActiveDirectoryConfiguration = Static<
  typeof UpdateSvmActiveDirectoryConfigurationSchema
>

export const UpdateStorageVirtualMachineRequestSchema = Type.Object(
  {
    ActiveDirectoryConfiguration: Type.Optional(
      Type.Intersect([
        UpdateSvmActiveDirectoryConfigurationSchema,
        Type.Any({
          description:
            'Updates the Microsoft Active Directory (AD) configuration for an SVM that is joined to an AD.',
        }),
      ]),
    ),
    ClientRequestToken: Type.Optional(ClientRequestTokenSchema),
    StorageVirtualMachineId: Type.Intersect([
      StorageVirtualMachineIdSchema,
      Type.Any({
        description:
          'The ID of the SVM that you want to update, in the format <code>svm-0123456789abcdef0</code>.',
      }),
    ]),
    SvmAdminPassword: Type.Optional(
      Type.Intersect([
        AdminPasswordSchema,
        Type.Any({ description: 'Enter a new SvmAdminPassword if you are updating it.' }),
      ]),
    ),
  },
  { ref: 'UpdateStorageVirtualMachineRequest' },
)

export type UpdateStorageVirtualMachineRequest = Static<
  typeof UpdateStorageVirtualMachineRequestSchema
>

export const UpdateVolumeResponseSchema = Type.Object(
  {
    Volume: Type.Optional(
      Type.Intersect([
        VolumeSchema,
        Type.Any({
          description:
            'A description of the volume just updated. Returned after a successful <code>UpdateVolume</code> API operation.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateVolumeResponse' },
)

export type UpdateVolumeResponse = Static<typeof UpdateVolumeResponseSchema>

export const UpdateOntapVolumeConfigurationSchema = Type.Object(
  {
    JunctionPath: Type.Optional(
      Type.Intersect([
        JunctionPathSchema,
        Type.Any({
          description:
            "Specifies the location in the SVM's namespace where the volume is mounted. The <code>JunctionPath</code> must have a leading forward slash, such as <code>/vol3</code>.",
        }),
      ]),
    ),
    SecurityStyle: Type.Optional(
      Type.Intersect([
        SecurityStyleSchema,
        Type.Any({
          description:
            'The security style for the volume, which can be <code>UNIX</code>. <code>NTFS</code>, or <code>MIXED</code>.',
        }),
      ]),
    ),
    SizeInMegabytes: Type.Optional(
      Type.Intersect([
        VolumeCapacitySchema,
        Type.Any({ description: 'Specifies the size of the volume in megabytes.' }),
      ]),
    ),
    StorageEfficiencyEnabled: Type.Optional(
      Type.Intersect([
        FlagSchema,
        Type.Any({
          description:
            'Default is <code>false</code>. Set to true to enable the deduplication, compression, and compaction storage efficiency features on the volume.',
        }),
      ]),
    ),
    TieringPolicy: Type.Optional(
      Type.Intersect([
        TieringPolicySchema,
        Type.Any({ description: "Update the volume's data tiering policy." }),
      ]),
    ),
    SnapshotPolicy: Type.Optional(
      Type.Intersect([
        SnapshotPolicySchema,
        Type.Any({
          description:
            '<p>Specifies the snapshot policy for the volume. There are three built-in snapshot policies:</p> <ul> <li> <p> <code>default</code>: This is the default policy. A maximum of six hourly snapshots taken five minutes past the hour. A maximum of two daily snapshots taken Monday through Saturday at 10 minutes after midnight. A maximum of two weekly snapshots taken every Sunday at 15 minutes after midnight.</p> </li> <li> <p> <code>default-1weekly</code>: This policy is the same as the <code>default</code> policy except that it only retains one snapshot from the weekly schedule.</p> </li> <li> <p> <code>none</code>: This policy does not take any snapshots. This policy can be assigned to volumes to prevent automatic snapshots from being taken.</p> </li> </ul> <p>You can also provide the name of a custom policy that you created with the ONTAP CLI or REST API.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/snapshots-ontap.html#snapshot-policies">Snapshot policies</a> in the <i>Amazon FSx for NetApp ONTAP User Guide</i>.</p>',
        }),
      ]),
    ),
    CopyTagsToBackups: Type.Optional(
      Type.Intersect([
        FlagSchema,
        Type.Any({
          description:
            "A boolean flag indicating whether tags for the volume should be copied to backups. This value defaults to false. If it's set to true, all tags for the volume are copied to all automatic and user-initiated backups where the user doesn't specify tags. If this value is true, and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the volume, regardless of this value.",
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateOntapVolumeConfiguration',
    description:
      'Used to specify changes to the ONTAP configuration for the volume you are updating.',
  },
)

export type UpdateOntapVolumeConfiguration = Static<typeof UpdateOntapVolumeConfigurationSchema>

export const UpdateOpenZFSVolumeConfigurationSchema = Type.Object(
  {
    StorageCapacityReservationGiB: Type.Optional(
      Type.Intersect([
        IntegerNoMaxFromNegativeOneSchema,
        Type.Any({
          description:
            "The amount of storage in gibibytes (GiB) to reserve from the parent volume. You can't reserve more storage than the parent volume has reserved. You can specify a value of <code>-1</code> to unset a volume's storage capacity reservation.",
        }),
      ]),
    ),
    StorageCapacityQuotaGiB: Type.Optional(
      Type.Intersect([
        IntegerNoMaxFromNegativeOneSchema,
        Type.Any({
          description:
            "The maximum amount of storage in gibibytes (GiB) that the volume can use from its parent. You can specify a quota larger than the storage on the parent volume. You can specify a value of <code>-1</code> to unset a volume's storage capacity quota.",
        }),
      ]),
    ),
    RecordSizeKiB: Type.Optional(
      Type.Intersect([
        IntegerRecordSizeKiBSchema,
        Type.Any({
          description:
            'Specifies the record size of an OpenZFS volume, in kibibytes (KiB). Valid values are 4, 8, 16, 32, 64, 128, 256, 512, or 1024 KiB. The default is 128 KiB. Most workloads should use the default record size. Database workflows can benefit from a smaller record size, while streaming workflows can benefit from a larger record size. For additional guidance on when to set a custom record size, see <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/performance.html#performance-tips-zfs"> Tips for maximizing performance</a> in the <i>Amazon FSx for OpenZFS User Guide</i>.',
        }),
      ]),
    ),
    DataCompressionType: Type.Optional(
      Type.Intersect([
        OpenZFSDataCompressionTypeSchema,
        Type.Any({
          description:
            "<p>Specifies the method used to compress the data on the volume. The compression type is <code>NONE</code> by default.</p> <ul> <li> <p> <code>NONE</code> - Doesn't compress the data on the volume. <code>NONE</code> is the default.</p> </li> <li> <p> <code>ZSTD</code> - Compresses the data in the volume using the Zstandard (ZSTD) compression algorithm. Compared to LZ4, Z-Standard provides a better compression ratio to minimize on-disk storage utilization.</p> </li> <li> <p> <code>LZ4</code> - Compresses the data in the volume using the LZ4 compression algorithm. Compared to Z-Standard, LZ4 is less compute-intensive and delivers higher write throughput speeds.</p> </li> </ul>",
        }),
      ]),
    ),
    NfsExports: Type.Optional(
      Type.Intersect([
        OpenZFSNfsExportsSchema,
        Type.Any({
          description:
            'The configuration object for mounting a Network File System (NFS) file system.',
        }),
      ]),
    ),
    UserAndGroupQuotas: Type.Optional(
      Type.Intersect([
        OpenZFSUserAndGroupQuotasSchema,
        Type.Any({
          description:
            'An object specifying how much storage users or groups can use on the volume.',
        }),
      ]),
    ),
    ReadOnly: Type.Optional(
      Type.Intersect([
        ReadOnlySchema,
        Type.Any({ description: 'A Boolean value indicating whether the volume is read-only.' }),
      ]),
    ),
  },
  {
    ref: 'UpdateOpenZFSVolumeConfiguration',
    description:
      'Used to specify changes to the OpenZFS configuration for the volume that you are updating.',
  },
)

export type UpdateOpenZFSVolumeConfiguration = Static<typeof UpdateOpenZFSVolumeConfigurationSchema>

export const UpdateVolumeRequestSchema = Type.Object(
  {
    ClientRequestToken: Type.Optional(ClientRequestTokenSchema),
    VolumeId: Type.Intersect([
      VolumeIdSchema,
      Type.Any({
        description:
          'The ID of the volume that you want to update, in the format <code>fsvol-0123456789abcdef0</code>.',
      }),
    ]),
    OntapConfiguration: Type.Optional(
      Type.Intersect([
        UpdateOntapVolumeConfigurationSchema,
        Type.Any({ description: 'The configuration of the ONTAP volume that you are updating.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        VolumeNameSchema,
        Type.Any({
          description:
            "The name of the OpenZFS volume. OpenZFS root volumes are automatically named <code>FSX</code>. Child volume names must be unique among their parent volume's children. The name of the volume is part of the mount string for the OpenZFS volume. ",
        }),
      ]),
    ),
    OpenZFSConfiguration: Type.Optional(
      Type.Intersect([
        UpdateOpenZFSVolumeConfigurationSchema,
        Type.Any({ description: 'The configuration of the OpenZFS volume that you are updating.' }),
      ]),
    ),
  },
  { ref: 'UpdateVolumeRequest' },
)

export type UpdateVolumeRequest = Static<typeof UpdateVolumeRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
