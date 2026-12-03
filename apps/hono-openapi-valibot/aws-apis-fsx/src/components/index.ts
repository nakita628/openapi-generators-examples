import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AlternateDNSNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[^\u0000\u0085\u2028\u2029\r\n]{4,253}$/),
    v.minCodePoints(4),
    v.maxCodePoints(253),
  ),
  v.metadata({ ref: 'AlternateDNSName' }),
)

export type AlternateDNSName = v.InferOutput<typeof AlternateDNSNameSchema>

export const AliasLifecycleSchema = v.pipe(
  v.picklist(['AVAILABLE', 'CREATING', 'DELETING', 'CREATE_FAILED', 'DELETE_FAILED']),
  v.metadata({ ref: 'AliasLifecycle' }),
)

export type AliasLifecycle = v.InferOutput<typeof AliasLifecycleSchema>

export const AliasSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          AlternateDNSNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The name of the DNS alias. The alias name has to meet the following requirements:</p> <ul> <li> <p>Formatted as a fully-qualified domain name (FQDN), <code>hostname.domain</code>, for example, <code>accounting.example.com</code>.</p> </li> <li> <p>Can contain alphanumeric characters, the underscore (_), and the hyphen (-).</p> </li> <li> <p>Cannot start or end with a hyphen.</p> </li> <li> <p>Can start with a numeric.</p> </li> </ul> <p>For DNS names, Amazon FSx stores alphabetic characters as lowercase letters (a-z), regardless of how you specify them: as uppercase letters, lowercase letters, or the corresponding letters in escape codes.</p>',
            ),
          ),
        ]),
        Lifecycle: v.intersect([
          AliasLifecycleSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Describes the state of the DNS alias.</p> <ul> <li> <p>AVAILABLE - The DNS alias is associated with an Amazon FSx file system.</p> </li> <li> <p>CREATING - Amazon FSx is creating the DNS alias and associating it with the file system.</p> </li> <li> <p>CREATE_FAILED - Amazon FSx was unable to associate the DNS alias with the file system.</p> </li> <li> <p>DELETING - Amazon FSx is disassociating the DNS alias from the file system and deleting it.</p> </li> <li> <p>DELETE_FAILED - Amazon FSx was unable to disassociate the DNS alias from the file system.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A DNS alias that is associated with the file system. You can use a DNS alias to access a file system using user-defined DNS names, in addition to the default DNS name that Amazon FSx assigns to the file system. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-dns-aliases.html">DNS aliases</a> in the <i>FSx for Windows File Server User Guide</i>.',
    ),
  ),
  v.metadata({ ref: 'Alias' }),
)

export type Alias = v.InferOutput<typeof AliasSchema>

export const AliasesSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(AliasSchema), v.maxLength(50)),
    v.description(
      'An array of one or more DNS aliases that are currently associated with the Amazon FSx file system. Aliases allow you to use existing DNS names to access the data in your Amazon FSx file system. You can associate up to 50 aliases with a file system at any time. You can associate additional DNS aliases after you create the file system using the AssociateFileSystemAliases operation. You can remove DNS aliases from the file system after it is created using the DisassociateFileSystemAliases operation. You only need to specify the alias name in the request payload. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-dns-aliases.html">DNS aliases</a>.',
    ),
  ),
  v.metadata({ ref: 'Aliases' }),
)

export type Aliases = v.InferOutput<typeof AliasesSchema>

export const AssociateFileSystemAliasesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Aliases: v.intersect([
          AliasesSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of the DNS aliases that Amazon FSx is associating with the file system.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The system generated response showing the DNS aliases that Amazon FSx is attempting to associate with the file system. Use the API operation to monitor the status of the aliases Amazon FSx is associating with the file system. It can take up to 2.5 minutes for the alias status to change from <code>CREATING</code> to <code>AVAILABLE</code>. ',
    ),
  ),
  v.metadata({ ref: 'AssociateFileSystemAliasesResponse' }),
)

export type AssociateFileSystemAliasesResponse = v.InferOutput<
  typeof AssociateFileSystemAliasesResponseSchema
>

export const ClientRequestTokenSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/[A-za-z0-9_.-]{0,63}$/), v.minCodePoints(1), v.maxCodePoints(63)),
    v.description(
      '(Optional) An idempotency token for resource creation, in a string of up to 63 ASCII characters. This token is automatically filled on your behalf when you use the Command Line Interface (CLI) or an Amazon Web Services SDK.',
    ),
  ),
  v.metadata({ ref: 'ClientRequestToken' }),
)

export type ClientRequestToken = v.InferOutput<typeof ClientRequestTokenSchema>

export const FileSystemIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^(fs-[0-9a-f]{8,})$/), v.minCodePoints(11), v.maxCodePoints(21)),
    v.description('The globally unique ID of the file system, assigned by Amazon FSx.'),
  ),
  v.metadata({ ref: 'FileSystemId' }),
)

export type FileSystemId = v.InferOutput<typeof FileSystemIdSchema>

export const AlternateDNSNamesSchema = v.pipe(
  v.pipe(v.array(AlternateDNSNameSchema), v.maxLength(50)),
  v.metadata({ ref: 'AlternateDNSNames' }),
)

export type AlternateDNSNames = v.InferOutput<typeof AlternateDNSNamesSchema>

export const AssociateFileSystemAliasesRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ClientRequestToken: v.optional(ClientRequestTokenSchema),
      FileSystemId: v.intersect([
        FileSystemIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the file system with which you want to associate one or more DNS aliases.',
          ),
        ),
      ]),
      Aliases: v.intersect([
        AlternateDNSNamesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of one or more DNS alias names to associate with the file system. The alias name has to comply with the following formatting requirements:</p> <ul> <li> <p>Formatted as a fully-qualified domain name (FQDN), <i> <code>hostname.domain</code> </i>, for example, <code>accounting.corp.example.com</code>.</p> </li> <li> <p>Can contain alphanumeric characters and the hyphen (-).</p> </li> <li> <p>Cannot start or end with a hyphen.</p> </li> <li> <p>Can start with a numeric.</p> </li> </ul> <p>For DNS alias names, Amazon FSx stores alphabetic characters as lowercase letters (a-z), regardless of how you specify them: as uppercase letters, lowercase letters, or the corresponding letters in escape codes.</p>',
          ),
        ),
      ]),
    }),
    v.description(
      'The request object specifying one or more DNS alias names to associate with an Amazon FSx for Windows File Server file system.',
    ),
  ),
  v.metadata({ ref: 'AssociateFileSystemAliasesRequest' }),
)

export type AssociateFileSystemAliasesRequest = v.InferOutput<
  typeof AssociateFileSystemAliasesRequestSchema
>

export const BadRequestSchema = v.pipe(v.any(), v.metadata({ ref: 'BadRequest' }))

export type BadRequest = v.InferOutput<typeof BadRequestSchema>

export const FileSystemNotFoundSchema = v.pipe(v.any(), v.metadata({ ref: 'FileSystemNotFound' }))

export type FileSystemNotFound = v.InferOutput<typeof FileSystemNotFoundSchema>

export const InternalServerErrorSchema = v.pipe(v.any(), v.metadata({ ref: 'InternalServerError' }))

export type InternalServerError = v.InferOutput<typeof InternalServerErrorSchema>

export const DataRepositoryTaskLifecycleSchema = v.pipe(
  v.picklist(['PENDING', 'EXECUTING', 'FAILED', 'SUCCEEDED', 'CANCELED', 'CANCELING']),
  v.metadata({ ref: 'DataRepositoryTaskLifecycle' }),
)

export type DataRepositoryTaskLifecycle = v.InferOutput<typeof DataRepositoryTaskLifecycleSchema>

export const TaskIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(task-[0-9a-f]{17,})$/), v.minCodePoints(12), v.maxCodePoints(128)),
  v.metadata({ ref: 'TaskId' }),
)

export type TaskId = v.InferOutput<typeof TaskIdSchema>

export const CancelDataRepositoryTaskResponseSchema = v.pipe(
  v.partial(
    v.object({
      Lifecycle: v.intersect([
        DataRepositoryTaskLifecycleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The lifecycle status of the data repository task, as follows:</p> <ul> <li> <p> <code>PENDING</code> - Amazon FSx has not started the task.</p> </li> <li> <p> <code>EXECUTING</code> - Amazon FSx is processing the task.</p> </li> <li> <p> <code>FAILED</code> - Amazon FSx was not able to complete the task. For example, there may be files the task failed to process. The <a>DataRepositoryTaskFailureDetails</a> property provides more information about task failures.</p> </li> <li> <p> <code>SUCCEEDED</code> - FSx completed the task successfully.</p> </li> <li> <p> <code>CANCELED</code> - Amazon FSx canceled the task and it did not complete.</p> </li> <li> <p> <code>CANCELING</code> - FSx is in process of canceling the task.</p> </li> </ul>',
          ),
        ),
      ]),
      TaskId: v.intersect([
        TaskIdSchema,
        v.pipe(v.any(), v.description('The ID of the task being canceled.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CancelDataRepositoryTaskResponse' }),
)

export type CancelDataRepositoryTaskResponse = v.InferOutput<
  typeof CancelDataRepositoryTaskResponseSchema
>

export const CancelDataRepositoryTaskRequestSchema = v.pipe(
  v.pipe(
    v.object({
      TaskId: v.intersect([
        TaskIdSchema,
        v.pipe(v.any(), v.description('Specifies the data repository task to cancel.')),
      ]),
    }),
    v.description('Cancels a data repository task.'),
  ),
  v.metadata({ ref: 'CancelDataRepositoryTaskRequest' }),
)

export type CancelDataRepositoryTaskRequest = v.InferOutput<
  typeof CancelDataRepositoryTaskRequestSchema
>

export const UnsupportedOperationSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnsupportedOperation' }),
)

export type UnsupportedOperation = v.InferOutput<typeof UnsupportedOperationSchema>

export const DataRepositoryTaskNotFoundSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DataRepositoryTaskNotFound' }),
)

export type DataRepositoryTaskNotFound = v.InferOutput<typeof DataRepositoryTaskNotFoundSchema>

export const DataRepositoryTaskEndedSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DataRepositoryTaskEnded' }),
)

export type DataRepositoryTaskEnded = v.InferOutput<typeof DataRepositoryTaskEndedSchema>

export const BackupIdSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^(backup-[0-9a-f]{8,})$/),
      v.minCodePoints(12),
      v.maxCodePoints(128),
    ),
    v.description('The ID of the source backup. Specifies the backup that you are copying.'),
  ),
  v.metadata({ ref: 'BackupId' }),
)

export type BackupId = v.InferOutput<typeof BackupIdSchema>

export const BackupLifecycleSchema = v.pipe(
  v.pipe(
    v.picklist([
      'AVAILABLE',
      'CREATING',
      'TRANSFERRING',
      'DELETED',
      'FAILED',
      'PENDING',
      'COPYING',
    ]),
    v.description(
      "<p>The lifecycle status of the backup.</p> <ul> <li> <p> <code>AVAILABLE</code> - The backup is fully available.</p> </li> <li> <p> <code>PENDING</code> - For user-initiated backups on Lustre file systems only; Amazon FSx hasn't started creating the backup.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the new user-initiated backup.</p> </li> <li> <p> <code>TRANSFERRING</code> - For user-initiated backups on Lustre file systems only; Amazon FSx is backing up the file system.</p> </li> <li> <p> <code>COPYING</code> - Amazon FSx is copying the backup.</p> </li> <li> <p> <code>DELETED</code> - Amazon FSx deleted the backup and it's no longer available.</p> </li> <li> <p> <code>FAILED</code> - Amazon FSx couldn't finish the backup.</p> </li> </ul>",
    ),
  ),
  v.metadata({ ref: 'BackupLifecycle' }),
)

export type BackupLifecycle = v.InferOutput<typeof BackupLifecycleSchema>

export const ErrorMessageSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
    v.description('A detailed error message.'),
  ),
  v.metadata({ ref: 'ErrorMessage' }),
)

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const BackupFailureDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Message: v.intersect([
          ErrorMessageSchema,
          v.pipe(v.any(), v.description('A message describing the backup-creation failure.')),
        ]),
      }),
    ),
    v.description('If backup creation fails, this structure contains the details of that failure.'),
  ),
  v.metadata({ ref: 'BackupFailureDetails' }),
)

export type BackupFailureDetails = v.InferOutput<typeof BackupFailureDetailsSchema>

export const BackupTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['AUTOMATIC', 'USER_INITIATED', 'AWS_BACKUP']),
    v.description('The type of the backup.'),
  ),
  v.metadata({ ref: 'BackupType' }),
)

export type BackupType = v.InferOutput<typeof BackupTypeSchema>

export const ProgressPercentSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
    v.description('The current percent of progress of an asynchronous task.'),
  ),
  v.metadata({ ref: 'ProgressPercent' }),
)

export type ProgressPercent = v.InferOutput<typeof ProgressPercentSchema>

export const CreationTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The time that the resource was created, in seconds (since 1970-01-01T00:00:00Z), also known as Unix time.',
    ),
  ),
  v.metadata({ ref: 'CreationTime' }),
)

export type CreationTime = v.InferOutput<typeof CreationTimeSchema>

export const KmsKeyIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^.{1,2048}$/), v.minCodePoints(1), v.maxCodePoints(2048)),
    v.description(
      '<p>Specifies the ID of the Key Management Service (KMS) key to use for encrypting data on Amazon FSx file systems, as follows:</p> <ul> <li> <p>Amazon FSx for Lustre <code>PERSISTENT_1</code> and <code>PERSISTENT_2</code> deployment types only.</p> <p> <code>SCRATCH_1</code> and <code>SCRATCH_2</code> types are encrypted using the Amazon FSx service KMS key for your account.</p> </li> <li> <p>Amazon FSx for NetApp ONTAP</p> </li> <li> <p>Amazon FSx for OpenZFS</p> </li> <li> <p>Amazon FSx for Windows File Server</p> </li> </ul> <p>If a <code>KmsKeyId</code> isn\'t specified, the Amazon FSx-managed KMS key for your account is used. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_Encrypt.html">Encrypt</a> in the <i>Key Management Service API Reference</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'KmsKeyId' }),
)

export type KmsKeyId = v.InferOutput<typeof KmsKeyIdSchema>

export const ResourceARNSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^arn:(?=[^:]+:fsx:[^:]+:\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\d{1,3}(\.\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\.)(?![^:]*\.-)[a-z0-9].*(?<!-)):){4}(?!\/).{0,1024}$/,
      ),
      v.minCodePoints(8),
      v.maxCodePoints(512),
    ),
    v.description(
      'The Amazon Resource Name (ARN) for a given resource. ARNs uniquely identify Amazon Web Services resources. We require an ARN when you need to specify a resource unambiguously across all of Amazon Web Services. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
    ),
  ),
  v.metadata({ ref: 'ResourceARN' }),
)

export type ResourceARN = v.InferOutput<typeof ResourceARNSchema>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    v.description(
      'A string of 1 to 128 characters that specifies the key for a tag. Tag keys must be unique for the resource to which they are attached.',
    ),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
      v.minCodePoints(0),
      v.maxCodePoints(256),
    ),
    v.description(
      "A string of 0 to 256 characters that specifies the value for a tag. Tag values can be null and don't have to be unique in a tag set.",
    ),
  ),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([
        TagKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that specifies the <code>TagKey</code>, the name of the tag. Tag keys must be unique for the resource to which they are attached.',
          ),
        ),
      ]),
      Value: v.intersect([
        TagValueSchema,
        v.pipe(
          v.any(),
          v.description(
            "A value that specifies the <code>TagValue</code>, the value assigned to the corresponding tag key. Tag values can be null and don't have to be unique in a tag set. For example, you can have a key-value pair in a tag set of <code>finances : April</code> and also of <code>payroll : April</code>.",
          ),
        ),
      ]),
    }),
    v.description('Specifies a key-value pair for a resource tag.'),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagsSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
    v.description('A list of <code>Tag</code> values, with a maximum of 50 elements.'),
  ),
  v.metadata({ ref: 'Tags' }),
)

export type Tags = v.InferOutput<typeof TagsSchema>

export const AWSAccountIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^\d{12}$/), v.codePoints(12)),
    v.description(
      'An Amazon Web Services account ID. This ID is a 12-digit number that you use to construct Amazon Resource Names (ARNs) for resources.',
    ),
  ),
  v.metadata({ ref: 'AWSAccountId' }),
)

export type AWSAccountId = v.InferOutput<typeof AWSAccountIdSchema>

export const FileSystemTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['WINDOWS', 'LUSTRE', 'ONTAP', 'OPENZFS']),
    v.description('The type of file system.'),
  ),
  v.metadata({ ref: 'FileSystemType' }),
)

export type FileSystemType = v.InferOutput<typeof FileSystemTypeSchema>

export const FileSystemLifecycleSchema = v.pipe(
  v.pipe(
    v.picklist([
      'AVAILABLE',
      'CREATING',
      'FAILED',
      'DELETING',
      'MISCONFIGURED',
      'UPDATING',
      'MISCONFIGURED_UNAVAILABLE',
    ]),
    v.description('The lifecycle status of the file system.'),
  ),
  v.metadata({ ref: 'FileSystemLifecycle' }),
)

export type FileSystemLifecycle = v.InferOutput<typeof FileSystemLifecycleSchema>

export const FileSystemFailureDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Message: v.intersect([
          ErrorMessageSchema,
          v.pipe(v.any(), v.description('A message describing any failures that occurred.')),
        ]),
      }),
    ),
    v.description('A structure providing details of any failures that occurred.'),
  ),
  v.metadata({ ref: 'FileSystemFailureDetails' }),
)

export type FileSystemFailureDetails = v.InferOutput<typeof FileSystemFailureDetailsSchema>

export const StorageCapacitySchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
    v.description('The storage capacity for your Amazon FSx file system, in gibibytes.'),
  ),
  v.metadata({ ref: 'StorageCapacity' }),
)

export type StorageCapacity = v.InferOutput<typeof StorageCapacitySchema>

export const StorageTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['SSD', 'HDD']),
    v.description('The storage type for your Amazon FSx file system.'),
  ),
  v.metadata({ ref: 'StorageType' }),
)

export type StorageType = v.InferOutput<typeof StorageTypeSchema>

export const VpcIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^(vpc-[0-9a-f]{8,})$/), v.minCodePoints(12), v.maxCodePoints(21)),
    v.description(
      'The ID of your virtual private cloud (VPC). For more information, see <a href="https://docs.aws.amazon.com/AmazonVPC/latest/UserGuide/VPC_Subnets.html">VPC and subnets</a> in the <i>Amazon VPC User Guide</i>.',
    ),
  ),
  v.metadata({ ref: 'VpcId' }),
)

export type VpcId = v.InferOutput<typeof VpcIdSchema>

export const SubnetIdSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^(subnet-[0-9a-f]{8,})$/),
      v.minCodePoints(15),
      v.maxCodePoints(24),
    ),
    v.description(
      'The ID for a subnet. A <i>subnet</i> is a range of IP addresses in your virtual private cloud (VPC). For more information, see <a href="https://docs.aws.amazon.com/AmazonVPC/latest/UserGuide/VPC_Subnets.html">VPC and subnets</a> in the <i>Amazon VPC User Guide.</i> ',
    ),
  ),
  v.metadata({ ref: 'SubnetId' }),
)

export type SubnetId = v.InferOutput<typeof SubnetIdSchema>

export const SubnetIdsSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(SubnetIdSchema), v.maxLength(50)),
    v.description(
      'A list of subnet IDs that the cache will be accessible from. You can specify only one subnet ID in a call to the <code>CreateFileCache</code> operation.',
    ),
  ),
  v.metadata({ ref: 'SubnetIds' }),
)

export type SubnetIds = v.InferOutput<typeof SubnetIdsSchema>

export const NetworkInterfaceIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^(eni-[0-9a-f]{8,})$/), v.minCodePoints(12), v.maxCodePoints(21)),
    v.description(
      'An elastic network interface ID. An elastic network interface is a logical networking component in a virtual private cloud (VPC) that represents a virtual network card. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html">Elastic Network Interfaces</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
    ),
  ),
  v.metadata({ ref: 'NetworkInterfaceId' }),
)

export type NetworkInterfaceId = v.InferOutput<typeof NetworkInterfaceIdSchema>

export const NetworkInterfaceIdsSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(NetworkInterfaceIdSchema), v.maxLength(50)),
    v.description('A list of network interface IDs.'),
  ),
  v.metadata({ ref: 'NetworkInterfaceIds' }),
)

export type NetworkInterfaceIds = v.InferOutput<typeof NetworkInterfaceIdsSchema>

export const DNSNameSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^((fs|fc)i?-[0-9a-f]{8,}\..{4,253})$/),
      v.minCodePoints(16),
      v.maxCodePoints(275),
    ),
    v.description(
      'The Domain Name Service (DNS) name for the file system. You can mount your file system using its DNS name.',
    ),
  ),
  v.metadata({ ref: 'DNSName' }),
)

export type DNSName = v.InferOutput<typeof DNSNameSchema>

export const DirectoryIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^d-[0-9a-f]{10}$/), v.codePoints(12)),
  v.metadata({ ref: 'DirectoryId' }),
)

export type DirectoryId = v.InferOutput<typeof DirectoryIdSchema>

export const ActiveDirectoryFullyQualifiedNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[^\u0000\u0085\u2028\u2029\r\n]{1,255}$/),
    v.minCodePoints(1),
    v.maxCodePoints(255),
  ),
  v.metadata({ ref: 'ActiveDirectoryFullyQualifiedName' }),
)

export type ActiveDirectoryFullyQualifiedName = v.InferOutput<
  typeof ActiveDirectoryFullyQualifiedNameSchema
>

export const OrganizationalUnitDistinguishedNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[^\u0000\u0085\u2028\u2029\r\n]{1,2000}$/),
    v.minCodePoints(1),
    v.maxCodePoints(2000),
  ),
  v.metadata({ ref: 'OrganizationalUnitDistinguishedName' }),
)

export type OrganizationalUnitDistinguishedName = v.InferOutput<
  typeof OrganizationalUnitDistinguishedNameSchema
>

export const FileSystemAdministratorsGroupNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[^\u0000\u0085\u2028\u2029\r\n]{1,256}$/),
    v.minCodePoints(1),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'FileSystemAdministratorsGroupName' }),
)

export type FileSystemAdministratorsGroupName = v.InferOutput<
  typeof FileSystemAdministratorsGroupNameSchema
>

export const DirectoryUserNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[^\u0000\u0085\u2028\u2029\r\n]{1,256}$/),
    v.minCodePoints(1),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'DirectoryUserName' }),
)

export type DirectoryUserName = v.InferOutput<typeof DirectoryUserNameSchema>

export const IpAddressSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$/,
    ),
    v.minCodePoints(7),
    v.maxCodePoints(15),
  ),
  v.metadata({ ref: 'IpAddress' }),
)

export type IpAddress = v.InferOutput<typeof IpAddressSchema>

export const DnsIpsSchema = v.pipe(
  v.pipe(v.array(IpAddressSchema), v.minLength(1), v.maxLength(3)),
  v.metadata({ ref: 'DnsIps' }),
)

export type DnsIps = v.InferOutput<typeof DnsIpsSchema>

export const SelfManagedActiveDirectoryAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DomainName: v.intersect([
          ActiveDirectoryFullyQualifiedNameSchema,
          v.pipe(
            v.any(),
            v.description('The fully qualified domain name of the self-managed AD directory.'),
          ),
        ]),
        OrganizationalUnitDistinguishedName: v.intersect([
          OrganizationalUnitDistinguishedNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The fully qualified distinguished name of the organizational unit within the self-managed AD directory to which the Windows File Server or ONTAP storage virtual machine (SVM) instance is joined.',
            ),
          ),
        ]),
        FileSystemAdministratorsGroup: v.intersect([
          FileSystemAdministratorsGroupNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the domain group whose members have administrative privileges for the FSx file system.',
            ),
          ),
        ]),
        UserName: v.intersect([
          DirectoryUserNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The user name for the service account on your self-managed AD domain that FSx uses to join to your AD domain.',
            ),
          ),
        ]),
        DnsIps: v.intersect([
          DnsIpsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of up to three IP addresses of DNS servers or domain controllers in the self-managed AD directory.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The configuration of the self-managed Microsoft Active Directory (AD) directory to which the Windows File Server or ONTAP storage virtual machine (SVM) instance is joined.',
    ),
  ),
  v.metadata({ ref: 'SelfManagedActiveDirectoryAttributes' }),
)

export type SelfManagedActiveDirectoryAttributes = v.InferOutput<
  typeof SelfManagedActiveDirectoryAttributesSchema
>

export const WindowsDeploymentTypeSchema = v.pipe(
  v.picklist(['MULTI_AZ_1', 'SINGLE_AZ_1', 'SINGLE_AZ_2']),
  v.metadata({ ref: 'WindowsDeploymentType' }),
)

export type WindowsDeploymentType = v.InferOutput<typeof WindowsDeploymentTypeSchema>

export const MegabytesPerSecondSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(8), v.maxValue(100000)),
    v.description(
      'The sustained throughput of an Amazon FSx file system in Megabytes per second (MBps).',
    ),
  ),
  v.metadata({ ref: 'MegabytesPerSecond' }),
)

export type MegabytesPerSecond = v.InferOutput<typeof MegabytesPerSecondSchema>

export const FileSystemMaintenanceOperationSchema = v.pipe(
  v.pipe(
    v.picklist(['PATCHING', 'BACKING_UP']),
    v.description('An enumeration specifying the currently ongoing maintenance operation.'),
  ),
  v.metadata({ ref: 'FileSystemMaintenanceOperation' }),
)

export type FileSystemMaintenanceOperation = v.InferOutput<
  typeof FileSystemMaintenanceOperationSchema
>

export const FileSystemMaintenanceOperationsSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(FileSystemMaintenanceOperationSchema), v.maxLength(20)),
    v.description('A list of maintenance operations.'),
  ),
  v.metadata({ ref: 'FileSystemMaintenanceOperations' }),
)

export type FileSystemMaintenanceOperations = v.InferOutput<
  typeof FileSystemMaintenanceOperationsSchema
>

export const WeeklyTimeSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[1-7]:([01]\d|2[0-3]):?([0-5]\d)$/), v.codePoints(7)),
    v.description(
      '<p>A recurring weekly time, in the format <code>D:HH:MM</code>. </p> <p> <code>D</code> is the day of the week, for which 1 represents Monday and 7 represents Sunday. For further details, see <a href="https://en.wikipedia.org/wiki/ISO_week_date">the ISO-8601 spec as described on Wikipedia</a>.</p> <p> <code>HH</code> is the zero-padded hour of the day (0-23), and <code>MM</code> is the zero-padded minute of the hour. </p> <p>For example, <code>1:05:00</code> specifies maintenance at 5 AM Monday.</p>',
    ),
  ),
  v.metadata({ ref: 'WeeklyTime' }),
)

export type WeeklyTime = v.InferOutput<typeof WeeklyTimeSchema>

export const DailyTimeSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^([01]\d|2[0-3]):?([0-5]\d)$/), v.codePoints(5)),
    v.description(
      'A recurring daily time, in the format <code>HH:MM</code>. <code>HH</code> is the zero-padded hour of the day (0-23), and <code>MM</code> is the zero-padded minute of the hour. For example, <code>05:00</code> specifies 5 AM daily. ',
    ),
  ),
  v.metadata({ ref: 'DailyTime' }),
)

export type DailyTime = v.InferOutput<typeof DailyTimeSchema>

export const AutomaticBackupRetentionDaysSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(90)),
    v.description(
      'The number of days to retain automatic backups. Setting this property to <code>0</code> disables automatic backups. You can retain automatic backups for a maximum of 90 days. The default is <code>0</code>.',
    ),
  ),
  v.metadata({ ref: 'AutomaticBackupRetentionDays' }),
)

export type AutomaticBackupRetentionDays = v.InferOutput<typeof AutomaticBackupRetentionDaysSchema>

export const FlagSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Flag' }))

export type Flag = v.InferOutput<typeof FlagSchema>

export const WindowsAccessAuditLogLevelSchema = v.pipe(
  v.picklist(['DISABLED', 'SUCCESS_ONLY', 'FAILURE_ONLY', 'SUCCESS_AND_FAILURE']),
  v.metadata({ ref: 'WindowsAccessAuditLogLevel' }),
)

export type WindowsAccessAuditLogLevel = v.InferOutput<typeof WindowsAccessAuditLogLevelSchema>

export const GeneralARNSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^arn:[^:]{1,63}:[^:]{0,63}:[^:]{0,63}:(?:|\d{12}):[^\/].{0,1023}$/),
    v.minCodePoints(8),
    v.maxCodePoints(1024),
  ),
  v.metadata({ ref: 'GeneralARN' }),
)

export type GeneralARN = v.InferOutput<typeof GeneralARNSchema>

export const WindowsAuditLogConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      FileAccessAuditLogLevel: v.intersect([
        WindowsAccessAuditLogLevelSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Sets which attempt type is logged by Amazon FSx for file and folder accesses.</p> <ul> <li> <p> <code>SUCCESS_ONLY</code> - only successful attempts to access files or folders are logged.</p> </li> <li> <p> <code>FAILURE_ONLY</code> - only failed attempts to access files or folders are logged.</p> </li> <li> <p> <code>SUCCESS_AND_FAILURE</code> - both successful attempts and failed attempts to access files or folders are logged.</p> </li> <li> <p> <code>DISABLED</code> - access auditing of files and folders is turned off.</p> </li> </ul>',
          ),
        ),
      ]),
      FileShareAccessAuditLogLevel: v.intersect([
        WindowsAccessAuditLogLevelSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Sets which attempt type is logged by Amazon FSx for file share accesses.</p> <ul> <li> <p> <code>SUCCESS_ONLY</code> - only successful attempts to access file shares are logged.</p> </li> <li> <p> <code>FAILURE_ONLY</code> - only failed attempts to access file shares are logged.</p> </li> <li> <p> <code>SUCCESS_AND_FAILURE</code> - both successful attempts and failed attempts to access file shares are logged.</p> </li> <li> <p> <code>DISABLED</code> - access auditing of file shares is turned off.</p> </li> </ul>',
          ),
        ),
      ]),
      AuditLogDestination: v.optional(
        v.intersect([
          GeneralARNSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon Resource Name (ARN) for the destination of the audit logs. The destination can be any Amazon CloudWatch Logs log group ARN or Amazon Kinesis Data Firehose delivery stream ARN.</p> <p>The name of the Amazon CloudWatch Logs log group must begin with the <code>/aws/fsx</code> prefix. The name of the Amazon Kinesis Data Firehouse delivery stream must begin with the <code>aws-fsx</code> prefix.</p> <p>The destination ARN (either CloudWatch Logs log group or Kinesis Data Firehose delivery stream) must be in the same Amazon Web Services partition, Amazon Web Services Region, and Amazon Web Services account as your Amazon FSx file system.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'The configuration that Amazon FSx for Windows File Server uses to audit and log user accesses of files, folders, and file shares on the Amazon FSx for Windows File Server file system. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/file-access-auditing.html"> File access auditing</a>.',
    ),
  ),
  v.metadata({ ref: 'WindowsAuditLogConfiguration' }),
)

export type WindowsAuditLogConfiguration = v.InferOutput<typeof WindowsAuditLogConfigurationSchema>

export const WindowsFileSystemConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ActiveDirectoryId: v.intersect([
          DirectoryIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID for an existing Amazon Web Services Managed Microsoft Active Directory instance that the file system is joined to.',
            ),
          ),
        ]),
        SelfManagedActiveDirectoryConfiguration: SelfManagedActiveDirectoryAttributesSchema,
        DeploymentType: v.intersect([
          WindowsDeploymentTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the file system deployment type, valid values are the following:</p> <ul> <li> <p> <code>MULTI_AZ_1</code> - Specifies a high availability file system that is configured for Multi-AZ redundancy to tolerate temporary Availability Zone (AZ) unavailability, and supports SSD and HDD storage.</p> </li> <li> <p> <code>SINGLE_AZ_1</code> - (Default) Specifies a file system that is configured for single AZ redundancy, only supports SSD storage.</p> </li> <li> <p> <code>SINGLE_AZ_2</code> - Latest generation Single AZ file system. Specifies a file system that is configured for single AZ redundancy and supports SSD and HDD storage.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/high-availability-multiAZ.html">Single-AZ and Multi-AZ File Systems</a>.</p>',
            ),
          ),
        ]),
        RemoteAdministrationEndpoint: v.intersect([
          DNSNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>For <code>MULTI_AZ_1</code> deployment types, use this endpoint when performing administrative tasks on the file system using Amazon FSx Remote PowerShell.</p> <p>For <code>SINGLE_AZ_1</code> and <code>SINGLE_AZ_2</code> deployment types, this is the DNS name of the file system.</p> <p>This endpoint is temporarily unavailable when the file system is undergoing maintenance.</p>',
            ),
          ),
        ]),
        PreferredSubnetId: v.intersect([
          SubnetIdSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>For <code>MULTI_AZ_1</code> deployment types, it specifies the ID of the subnet where the preferred file server is located. Must be one of the two subnet IDs specified in <code>SubnetIds</code> property. Amazon FSx serves traffic from this subnet except in the event of a failover to the secondary file server.</p> <p>For <code>SINGLE_AZ_1</code> and <code>SINGLE_AZ_2</code> deployment types, this value is the same as that for <code>SubnetIDs</code>. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/high-availability-multiAZ.html#single-multi-az-resources">Availability and durability: Single-AZ and Multi-AZ file systems</a>.</p>',
            ),
          ),
        ]),
        PreferredFileServerIp: v.intersect([
          IpAddressSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>For <code>MULTI_AZ_1</code> deployment types, the IP address of the primary, or preferred, file server.</p> <p>Use this IP address when mounting the file system on Linux SMB clients or Windows SMB clients that are not joined to a Microsoft Active Directory. Applicable for all Windows file system deployment types. This IP address is temporarily unavailable when the file system is undergoing maintenance. For Linux and Windows SMB clients that are joined to an Active Directory, use the file system\'s DNSName instead. For more information on mapping and mounting file shares, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/accessing-file-shares.html">Accessing File Shares</a>.</p>',
            ),
          ),
        ]),
        ThroughputCapacity: v.intersect([
          MegabytesPerSecondSchema,
          v.pipe(
            v.any(),
            v.description(
              'The throughput of the Amazon FSx file system, measured in megabytes per second.',
            ),
          ),
        ]),
        MaintenanceOperationsInProgress: v.intersect([
          FileSystemMaintenanceOperationsSchema,
          v.pipe(
            v.any(),
            v.description('The list of maintenance operations in progress for this file system.'),
          ),
        ]),
        WeeklyMaintenanceStartTime: v.intersect([
          WeeklyTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The preferred start time to perform weekly maintenance, formatted d:HH:MM in the UTC time zone. d is the weekday number, from 1 through 7, beginning with Monday and ending with Sunday.',
            ),
          ),
        ]),
        DailyAutomaticBackupStartTime: v.intersect([
          DailyTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The preferred time to take daily automatic backups, in the UTC time zone.',
            ),
          ),
        ]),
        AutomaticBackupRetentionDays: v.intersect([
          AutomaticBackupRetentionDaysSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of days to retain automatic backups. Setting this to 0 disables automatic backups. You can retain automatic backups for a maximum of 90 days.',
            ),
          ),
        ]),
        CopyTagsToBackups: v.intersect([
          FlagSchema,
          v.pipe(
            v.any(),
            v.description(
              "A boolean flag indicating whether tags on the file system should be copied to backups. This value defaults to false. If it's set to true, all tags on the file system are copied to all automatic backups and any user-initiated backups where the user doesn't specify any tags. If this value is true, and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the file system, regardless of this value.",
            ),
          ),
        ]),
        Aliases: AliasesSchema,
        AuditLogConfiguration: v.intersect([
          WindowsAuditLogConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The configuration that Amazon FSx for Windows File Server uses to audit and log user accesses of files, folders, and file shares on the Amazon FSx for Windows File Server file system.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The configuration for this Microsoft Windows file system.'),
  ),
  v.metadata({ ref: 'WindowsFileSystemConfiguration' }),
)

export type WindowsFileSystemConfiguration = v.InferOutput<
  typeof WindowsFileSystemConfigurationSchema
>

export const DataRepositoryLifecycleSchema = v.pipe(
  v.picklist(['CREATING', 'AVAILABLE', 'MISCONFIGURED', 'UPDATING', 'DELETING', 'FAILED']),
  v.metadata({ ref: 'DataRepositoryLifecycle' }),
)

export type DataRepositoryLifecycle = v.InferOutput<typeof DataRepositoryLifecycleSchema>

export const ArchivePathSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[^\u0000\u0085\u2028\u2029\r\n]{3,4357}$/),
    v.minCodePoints(3),
    v.maxCodePoints(4357),
  ),
  v.metadata({ ref: 'ArchivePath' }),
)

export type ArchivePath = v.InferOutput<typeof ArchivePathSchema>

export const MegabytesSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(512000)),
  v.metadata({ ref: 'Megabytes' }),
)

export type Megabytes = v.InferOutput<typeof MegabytesSchema>

export const AutoImportPolicyTypeSchema = v.pipe(
  v.picklist(['NONE', 'NEW', 'NEW_CHANGED', 'NEW_CHANGED_DELETED']),
  v.metadata({ ref: 'AutoImportPolicyType' }),
)

export type AutoImportPolicyType = v.InferOutput<typeof AutoImportPolicyTypeSchema>

export const DataRepositoryFailureDetailsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ Message: ErrorMessageSchema })),
    v.description(
      'Provides detailed information about the data repository if its <code>Lifecycle</code> is set to <code>MISCONFIGURED</code> or <code>FAILED</code>.',
    ),
  ),
  v.metadata({ ref: 'DataRepositoryFailureDetails' }),
)

export type DataRepositoryFailureDetails = v.InferOutput<typeof DataRepositoryFailureDetailsSchema>

export const DataRepositoryConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Lifecycle: v.intersect([
          DataRepositoryLifecycleSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Describes the state of the file system\'s S3 durable data repository, if it is configured with an S3 repository. The lifecycle can have the following values:</p> <ul> <li> <p> <code>CREATING</code> - The data repository configuration between the FSx file system and the linked S3 data repository is being created. The data repository is unavailable.</p> </li> <li> <p> <code>AVAILABLE</code> - The data repository is available for use.</p> </li> <li> <p> <code>MISCONFIGURED</code> - Amazon FSx cannot automatically import updates from the S3 bucket until the data repository configuration is corrected. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/troubleshooting.html#troubleshooting-misconfigured-data-repository">Troubleshooting a Misconfigured linked S3 bucket</a>. </p> </li> <li> <p> <code>UPDATING</code> - The data repository is undergoing a customer initiated update and availability may be impacted.</p> </li> <li> <p> <code>FAILED</code> - The data repository is in a terminal state that cannot be recovered.</p> </li> </ul>',
            ),
          ),
        ]),
        ImportPath: v.intersect([
          ArchivePathSchema,
          v.pipe(
            v.any(),
            v.description(
              "The import path to the Amazon S3 bucket (and optional prefix) that you're using as the data repository for your FSx for Lustre file system, for example <code>s3://import-bucket/optional-prefix</code>. If a prefix is specified after the Amazon S3 bucket name, only object keys with that prefix are loaded into the file system.",
            ),
          ),
        ]),
        ExportPath: v.intersect([
          ArchivePathSchema,
          v.pipe(
            v.any(),
            v.description(
              'The export path to the Amazon S3 bucket (and prefix) that you are using to store new and changed Lustre file system files in S3.',
            ),
          ),
        ]),
        ImportedFileChunkSize: v.intersect([
          MegabytesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>For files imported from a data repository, this value determines the stripe count and maximum amount of data per file (in MiB) stored on a single physical disk. The maximum number of disks that a single file can be striped across is limited by the total number of disks that make up the file system.</p> <p>The default chunk size is 1,024 MiB (1 GiB) and can go as high as 512,000 MiB (500 GiB). Amazon S3 objects have a maximum size of 5 TB.</p>',
            ),
          ),
        ]),
        AutoImportPolicy: v.intersect([
          AutoImportPolicyTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Describes the file system's linked S3 data repository's <code>AutoImportPolicy</code>. The AutoImportPolicy configures how Amazon FSx keeps your file and directory listings up to date as you add or modify objects in your linked S3 bucket. <code>AutoImportPolicy</code> can have the following values:</p> <ul> <li> <p> <code>NONE</code> - (Default) AutoImport is off. Amazon FSx only updates file and directory listings from the linked S3 bucket when the file system is created. FSx does not update file and directory listings for any new or changed objects after choosing this option.</p> </li> <li> <p> <code>NEW</code> - AutoImport is on. Amazon FSx automatically imports directory listings of any new objects added to the linked S3 bucket that do not currently exist in the FSx file system. </p> </li> <li> <p> <code>NEW_CHANGED</code> - AutoImport is on. Amazon FSx automatically imports file and directory listings of any new objects added to the S3 bucket and any existing objects that are changed in the S3 bucket after you choose this option.</p> </li> <li> <p> <code>NEW_CHANGED_DELETED</code> - AutoImport is on. Amazon FSx automatically imports file and directory listings of any new objects added to the S3 bucket, any existing objects that are changed in the S3 bucket, and any objects that were deleted in the S3 bucket.</p> </li> </ul>",
            ),
          ),
        ]),
        FailureDetails: DataRepositoryFailureDetailsSchema,
      }),
    ),
    v.description(
      '<p>The data repository configuration object for Lustre file systems returned in the response of the <code>CreateFileSystem</code> operation.</p> <p>This data type is not supported on file systems with a data repository association. For file systems with a data repository association, see .</p>',
    ),
  ),
  v.metadata({ ref: 'DataRepositoryConfiguration' }),
)

export type DataRepositoryConfiguration = v.InferOutput<typeof DataRepositoryConfigurationSchema>

export const LustreDeploymentTypeSchema = v.pipe(
  v.picklist(['SCRATCH_1', 'SCRATCH_2', 'PERSISTENT_1', 'PERSISTENT_2']),
  v.metadata({ ref: 'LustreDeploymentType' }),
)

export type LustreDeploymentType = v.InferOutput<typeof LustreDeploymentTypeSchema>

export const PerUnitStorageThroughputSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(12), v.maxValue(1000)),
  v.metadata({ ref: 'PerUnitStorageThroughput' }),
)

export type PerUnitStorageThroughput = v.InferOutput<typeof PerUnitStorageThroughputSchema>

export const LustreFileSystemMountNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^([A-Za-z0-9_-]{1,8})$/), v.minCodePoints(1), v.maxCodePoints(8)),
  v.metadata({ ref: 'LustreFileSystemMountName' }),
)

export type LustreFileSystemMountName = v.InferOutput<typeof LustreFileSystemMountNameSchema>

export const DriveCacheTypeSchema = v.pipe(
  v.picklist(['NONE', 'READ']),
  v.metadata({ ref: 'DriveCacheType' }),
)

export type DriveCacheType = v.InferOutput<typeof DriveCacheTypeSchema>

export const DataCompressionTypeSchema = v.pipe(
  v.picklist(['NONE', 'LZ4']),
  v.metadata({ ref: 'DataCompressionType' }),
)

export type DataCompressionType = v.InferOutput<typeof DataCompressionTypeSchema>

export const LustreAccessAuditLogLevelSchema = v.pipe(
  v.picklist(['DISABLED', 'WARN_ONLY', 'ERROR_ONLY', 'WARN_ERROR']),
  v.metadata({ ref: 'LustreAccessAuditLogLevel' }),
)

export type LustreAccessAuditLogLevel = v.InferOutput<typeof LustreAccessAuditLogLevelSchema>

export const LustreLogConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      Level: v.intersect([
        LustreAccessAuditLogLevelSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The data repository events that are logged by Amazon FSx.</p> <ul> <li> <p> <code>WARN_ONLY</code> - only warning events are logged.</p> </li> <li> <p> <code>ERROR_ONLY</code> - only error events are logged.</p> </li> <li> <p> <code>WARN_ERROR</code> - both warning events and error events are logged.</p> </li> <li> <p> <code>DISABLED</code> - logging of data repository events is turned off.</p> </li> </ul> <p>Note that Amazon File Cache uses a default setting of <code>WARN_ERROR</code>, which can't be changed.</p>",
          ),
        ),
      ]),
      Destination: v.optional(
        v.intersect([
          GeneralARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) that specifies the destination of the logs. The destination can be any Amazon CloudWatch Logs log group ARN. The destination ARN must be in the same Amazon Web Services partition, Amazon Web Services Region, and Amazon Web Services account as your Amazon FSx file system.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'The configuration for Lustre logging used to write the enabled logging events for your Amazon FSx for Lustre file system or Amazon File Cache resource to Amazon CloudWatch Logs.',
    ),
  ),
  v.metadata({ ref: 'LustreLogConfiguration' }),
)

export type LustreLogConfiguration = v.InferOutput<typeof LustreLogConfigurationSchema>

export const LustreRootSquashSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([0-9]{1,10}):([0-9]{1,10})$/),
    v.minCodePoints(3),
    v.maxCodePoints(21),
  ),
  v.metadata({ ref: 'LustreRootSquash' }),
)

export type LustreRootSquash = v.InferOutput<typeof LustreRootSquashSchema>

export const LustreNoSquashNidSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([0-9\[\]\-]*\.){3}([0-9\[\]\-]*)@tcp$/),
    v.minCodePoints(11),
    v.maxCodePoints(43),
  ),
  v.metadata({ ref: 'LustreNoSquashNid' }),
)

export type LustreNoSquashNid = v.InferOutput<typeof LustreNoSquashNidSchema>

export const LustreNoSquashNidsSchema = v.pipe(
  v.pipe(v.array(LustreNoSquashNidSchema), v.maxLength(64)),
  v.metadata({ ref: 'LustreNoSquashNids' }),
)

export type LustreNoSquashNids = v.InferOutput<typeof LustreNoSquashNidsSchema>

export const LustreRootSquashConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RootSquash: v.intersect([
          LustreRootSquashSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>You enable root squash by setting a user ID (UID) and group ID (GID) for the file system in the format <code>UID:GID</code> (for example, <code>365534:65534</code>). The UID and GID values can range from <code>0</code> to <code>4294967294</code>:</p> <ul> <li> <p>A non-zero value for UID and GID enables root squash. The UID and GID values can be different, but each must be a non-zero value.</p> </li> <li> <p>A value of <code>0</code> (zero) for UID and GID indicates root, and therefore disables root squash.</p> </li> </ul> <p>When root squash is enabled, the user ID and group ID of a root user accessing the file system are re-mapped to the UID and GID you provide.</p>',
            ),
          ),
        ]),
        NoSquashNids: v.intersect([
          LustreNoSquashNidsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>When root squash is enabled, you can optionally specify an array of NIDs of clients for which root squash does not apply. A client NID is a Lustre Network Identifier used to uniquely identify a client. You can specify the NID as either a single address or a range of addresses:</p> <ul> <li> <p>A single address is described in standard Lustre NID format by specifying the client’s IP address followed by the Lustre network ID (for example, <code>10.0.1.6@tcp</code>).</p> </li> <li> <p>An address range is described using a dash to separate the range (for example, <code>10.0.[2-10].[1-255]@tcp</code>).</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The configuration for Lustre root squash used to restrict root-level access from clients that try to access your FSx for Lustre file system as root. Use the <code>RootSquash</code> parameter to enable root squash. To learn more about Lustre root squash, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/root-squash.html">Lustre root squash</a>.</p> <p>You can also use the <code>NoSquashNids</code> parameter to provide an array of clients who are not affected by the root squash setting. These clients will access the file system as root, with unrestricted privileges.</p>',
    ),
  ),
  v.metadata({ ref: 'LustreRootSquashConfiguration' }),
)

export type LustreRootSquashConfiguration = v.InferOutput<
  typeof LustreRootSquashConfigurationSchema
>

export const LustreFileSystemConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WeeklyMaintenanceStartTime: v.intersect([
          WeeklyTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The preferred start time to perform weekly maintenance, formatted d:HH:MM in the UTC time zone. Here, <code>d</code> is the weekday number, from 1 through 7, beginning with Monday and ending with Sunday.',
            ),
          ),
        ]),
        DataRepositoryConfiguration: DataRepositoryConfigurationSchema,
        DeploymentType: v.intersect([
          LustreDeploymentTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The deployment type of the FSx for Lustre file system. <i>Scratch deployment type</i> is designed for temporary storage and shorter-term processing of data.</p> <p> <code>SCRATCH_1</code> and <code>SCRATCH_2</code> deployment types are best suited for when you need temporary storage and shorter-term processing of data. The <code>SCRATCH_2</code> deployment type provides in-transit encryption of data and higher burst throughput capacity than <code>SCRATCH_1</code>.</p> <p>The <code>PERSISTENT_1</code> and <code>PERSISTENT_2</code> deployment type is used for longer-term storage and workloads and encryption of data in transit. <code>PERSISTENT_2</code> is built on Lustre v2.12 and offers higher <code>PerUnitStorageThroughput</code> (up to 1000 MB/s/TiB) along with a lower minimum storage capacity requirement (600 GiB). To learn more about FSx for Lustre deployment types, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/lustre-deployment-types.html"> FSx for Lustre deployment options</a>.</p> <p>The default is <code>SCRATCH_1</code>.</p>',
            ),
          ),
        ]),
        PerUnitStorageThroughput: v.intersect([
          PerUnitStorageThroughputSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Per unit storage throughput represents the megabytes per second of read or write throughput per 1 tebibyte of storage provisioned. File system throughput capacity is equal to Storage capacity (TiB) * PerUnitStorageThroughput (MB/s/TiB). This option is only valid for <code>PERSISTENT_1</code> and <code>PERSISTENT_2</code> deployment types. </p> <p>Valid values:</p> <ul> <li> <p>For <code>PERSISTENT_1</code> SSD storage: 50, 100, 200.</p> </li> <li> <p>For <code>PERSISTENT_1</code> HDD storage: 12, 40.</p> </li> <li> <p>For <code>PERSISTENT_2</code> SSD storage: 125, 250, 500, 1000.</p> </li> </ul>',
            ),
          ),
        ]),
        MountName: v.intersect([
          LustreFileSystemMountNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>You use the <code>MountName</code> value when mounting the file system.</p> <p>For the <code>SCRATCH_1</code> deployment type, this value is always "<code>fsx</code>". For <code>SCRATCH_2</code>, <code>PERSISTENT_1</code>, and <code>PERSISTENT_2</code> deployment types, this value is a string that is unique within an Amazon Web Services Region. </p>',
            ),
          ),
        ]),
        DailyAutomaticBackupStartTime: DailyTimeSchema,
        AutomaticBackupRetentionDays: AutomaticBackupRetentionDaysSchema,
        CopyTagsToBackups: v.intersect([
          FlagSchema,
          v.pipe(
            v.any(),
            v.description(
              "A boolean flag indicating whether tags on the file system are copied to backups. If it's set to true, all tags on the file system are copied to all automatic backups and any user-initiated backups where the user doesn't specify any tags. If this value is true, and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the file system, regardless of this value. (Default = false)",
            ),
          ),
        ]),
        DriveCacheType: v.intersect([
          DriveCacheTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The type of drive cache used by <code>PERSISTENT_1</code> file systems that are provisioned with HDD storage devices. This parameter is required when <code>StorageType</code> is HDD. When set to <code>READ</code> the file system has an SSD storage cache that is sized to 20% of the file system's storage capacity. This improves the performance for frequently accessed files by caching up to 20% of the total storage capacity.</p> <p>This parameter is required when <code>StorageType</code> is set to HDD.</p>",
            ),
          ),
        ]),
        DataCompressionType: v.intersect([
          DataCompressionTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The data compression configuration for the file system. <code>DataCompressionType</code> can have the following values:</p> <ul> <li> <p> <code>NONE</code> - Data compression is turned off for the file system.</p> </li> <li> <p> <code>LZ4</code> - Data compression is turned on with the LZ4 algorithm.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/data-compression.html">Lustre data compression</a>.</p>',
            ),
          ),
        ]),
        LogConfiguration: v.intersect([
          LustreLogConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Lustre logging configuration. Lustre logging writes the enabled log events for your file system to Amazon CloudWatch Logs.',
            ),
          ),
        ]),
        RootSquashConfiguration: v.intersect([
          LustreRootSquashConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Lustre root squash configuration for an Amazon FSx for Lustre file system. When enabled, root squash restricts root-level access from clients that try to access your file system as a root user.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The configuration for the Amazon FSx for Lustre file system.'),
  ),
  v.metadata({ ref: 'LustreFileSystemConfiguration' }),
)

export type LustreFileSystemConfiguration = v.InferOutput<
  typeof LustreFileSystemConfigurationSchema
>

export const AdministrativeActionTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
      'FILE_SYSTEM_UPDATE',
      'STORAGE_OPTIMIZATION',
      'FILE_SYSTEM_ALIAS_ASSOCIATION',
      'FILE_SYSTEM_ALIAS_DISASSOCIATION',
      'VOLUME_UPDATE',
      'SNAPSHOT_UPDATE',
      'RELEASE_NFS_V3_LOCKS',
      'VOLUME_RESTORE',
    ]),
    v.description(
      '<p>Describes the type of administrative action, as follows:</p> <ul> <li> <p> <code>FILE_SYSTEM_UPDATE</code> - A file system update administrative action initiated from the Amazon FSx console, API (<code>UpdateFileSystem</code>), or CLI (<code>update-file-system</code>).</p> </li> <li> <p> <code>STORAGE_OPTIMIZATION</code> - After the <code>FILE_SYSTEM_UPDATE</code> task to increase a file system\'s storage capacity has been completed successfully, a <code>STORAGE_OPTIMIZATION</code> task starts. </p> <ul> <li> <p>For Windows and ONTAP, storage optimization is the process of migrating the file system data to newer larger disks.</p> </li> <li> <p>For Lustre, storage optimization consists of rebalancing the data across the existing and newly added file servers.</p> </li> </ul> <p>You can track the storage-optimization progress using the <code>ProgressPercent</code> property. When <code>STORAGE_OPTIMIZATION</code> has been completed successfully, the parent <code>FILE_SYSTEM_UPDATE</code> action status changes to <code>COMPLETED</code>. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-storage-capacity.html">Managing storage capacity</a> in the <i>Amazon FSx for Windows File Server User Guide</i>, <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/managing-storage-capacity.html">Managing storage and throughput capacity</a> in the <i>Amazon FSx for Lustre User Guide</i>, and <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/managing-storage-capacity.html">Managing storage capacity and provisioned IOPS</a> in the <i>Amazon FSx for NetApp ONTAP User Guide</i>.</p> </li> <li> <p> <code>FILE_SYSTEM_ALIAS_ASSOCIATION</code> - A file system update to associate a new Domain Name System (DNS) alias with the file system. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/APIReference/API_AssociateFileSystemAliases.html"> AssociateFileSystemAliases</a>.</p> </li> <li> <p> <code>FILE_SYSTEM_ALIAS_DISASSOCIATION</code> - A file system update to disassociate a DNS alias from the file system. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/APIReference/API_DisassociateFileSystemAliases.html">DisassociateFileSystemAliases</a>.</p> </li> <li> <p> <code>VOLUME_UPDATE</code> - A volume update to an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volume initiated from the Amazon FSx console, API (<code>UpdateVolume</code>), or CLI (<code>update-volume</code>).</p> </li> <li> <p> <code>VOLUME_RESTORE</code> - An Amazon FSx for OpenZFS volume is returned to the state saved by the specified snapshot, initiated from an API (<code>RestoreVolumeFromSnapshot</code>) or CLI (<code>restore-volume-from-snapshot</code>).</p> </li> <li> <p> <code>SNAPSHOT_UPDATE</code> - A snapshot update to an Amazon FSx for OpenZFS volume initiated from the Amazon FSx console, API (<code>UpdateSnapshot</code>), or CLI (<code>update-snapshot</code>).</p> </li> <li> <p> <code>RELEASE_NFS_V3_LOCKS</code> - Tracks the release of Network File System (NFS) V3 locks on an Amazon FSx for OpenZFS file system.</p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'AdministrativeActionType' }),
)

export type AdministrativeActionType = v.InferOutput<typeof AdministrativeActionTypeSchema>

export const RequestTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'RequestTime' }),
)

export type RequestTime = v.InferOutput<typeof RequestTimeSchema>

export const StatusSchema = v.pipe(
  v.picklist(['FAILED', 'IN_PROGRESS', 'PENDING', 'COMPLETED', 'UPDATED_OPTIMIZING']),
  v.metadata({ ref: 'Status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const AdministrativeActionFailureDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Message: v.intersect([
          ErrorMessageSchema,
          v.pipe(
            v.any(),
            v.description(
              'Error message providing details about the failed administrative action.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Provides information about a failed administrative action.'),
  ),
  v.metadata({ ref: 'AdministrativeActionFailureDetails' }),
)

export type AdministrativeActionFailureDetails = v.InferOutput<
  typeof AdministrativeActionFailureDetailsSchema
>

export const VolumeLifecycleSchema = v.pipe(
  v.picklist([
    'CREATING',
    'CREATED',
    'DELETING',
    'FAILED',
    'MISCONFIGURED',
    'PENDING',
    'AVAILABLE',
  ]),
  v.metadata({ ref: 'VolumeLifecycle' }),
)

export type VolumeLifecycle = v.InferOutput<typeof VolumeLifecycleSchema>

export const VolumeNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[^\u0000\u0085\u2028\u2029\r\n]{1,203}$/),
    v.minCodePoints(1),
    v.maxCodePoints(203),
  ),
  v.metadata({ ref: 'VolumeName' }),
)

export type VolumeName = v.InferOutput<typeof VolumeNameSchema>

export const FlexCacheEndpointTypeSchema = v.pipe(
  v.picklist(['NONE', 'ORIGIN', 'CACHE']),
  v.metadata({ ref: 'FlexCacheEndpointType' }),
)

export type FlexCacheEndpointType = v.InferOutput<typeof FlexCacheEndpointTypeSchema>

export const JunctionPathSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[^\u0000\u0085\u2028\u2029\r\n]{1,255}$/),
    v.minCodePoints(1),
    v.maxCodePoints(255),
  ),
  v.metadata({ ref: 'JunctionPath' }),
)

export type JunctionPath = v.InferOutput<typeof JunctionPathSchema>

export const SecurityStyleSchema = v.pipe(
  v.picklist(['UNIX', 'NTFS', 'MIXED']),
  v.metadata({ ref: 'SecurityStyle' }),
)

export type SecurityStyle = v.InferOutput<typeof SecurityStyleSchema>

export const VolumeCapacitySchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
  v.metadata({ ref: 'VolumeCapacity' }),
)

export type VolumeCapacity = v.InferOutput<typeof VolumeCapacitySchema>

export const StorageVirtualMachineIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(svm-[0-9a-f]{17,})$/), v.codePoints(21)),
  v.metadata({ ref: 'StorageVirtualMachineId' }),
)

export type StorageVirtualMachineId = v.InferOutput<typeof StorageVirtualMachineIdSchema>

export const CoolingPeriodSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(183)),
  v.metadata({ ref: 'CoolingPeriod' }),
)

export type CoolingPeriod = v.InferOutput<typeof CoolingPeriodSchema>

export const TieringPolicyNameSchema = v.pipe(
  v.picklist(['SNAPSHOT_ONLY', 'AUTO', 'ALL', 'NONE']),
  v.metadata({ ref: 'TieringPolicyName' }),
)

export type TieringPolicyName = v.InferOutput<typeof TieringPolicyNameSchema>

export const TieringPolicySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CoolingPeriod: v.intersect([
          CoolingPeriodSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the number of days that user data in a volume must remain inactive before it is considered "cold" and moved to the capacity pool. Used with the <code>AUTO</code> and <code>SNAPSHOT_ONLY</code> tiering policies. Enter a whole number between 2 and 183. Default values are 31 days for <code>AUTO</code> and 2 days for <code>SNAPSHOT_ONLY</code>.',
            ),
          ),
        ]),
        Name: v.intersect([
          TieringPolicyNameSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Specifies the tiering policy used to transition data. Default value is <code>SNAPSHOT_ONLY</code>.</p> <ul> <li> <p> <code>SNAPSHOT_ONLY</code> - moves cold snapshots to the capacity pool storage tier.</p> </li> <li> <p> <code>AUTO</code> - moves cold user data and snapshots to the capacity pool storage tier based on your access patterns.</p> </li> <li> <p> <code>ALL</code> - moves all user data blocks in both the active file system and Snapshot copies to the storage pool tier.</p> </li> <li> <p> <code>NONE</code> - keeps a volume's data in the primary storage tier, preventing it from being moved to the capacity pool tier.</p> </li> </ul>",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "<p>Describes the data tiering policy for an ONTAP volume. When enabled, Amazon FSx for ONTAP's intelligent tiering automatically transitions a volume's data between the file system's primary storage and capacity pool storage based on your access patterns.</p> <p>Valid tiering policies are the following:</p> <ul> <li> <p> <code>SNAPSHOT_ONLY</code> - (Default value) moves cold snapshots to the capacity pool storage tier.</p> </li> </ul> <ul> <li> <p> <code>AUTO</code> - moves cold user data and snapshots to the capacity pool storage tier based on your access patterns.</p> </li> </ul> <ul> <li> <p> <code>ALL</code> - moves all user data blocks in both the active file system and Snapshot copies to the storage pool tier.</p> </li> </ul> <ul> <li> <p> <code>NONE</code> - keeps a volume's data in the primary storage tier, preventing it from being moved to the capacity pool tier.</p> </li> </ul>",
    ),
  ),
  v.metadata({ ref: 'TieringPolicy' }),
)

export type TieringPolicy = v.InferOutput<typeof TieringPolicySchema>

export const UUIDSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[^\u0000\u0085\u2028\u2029\r\n]{1,36}$/), v.maxCodePoints(36)),
  v.metadata({ ref: 'UUID' }),
)

export type UUID = v.InferOutput<typeof UUIDSchema>

export const OntapVolumeTypeSchema = v.pipe(
  v.picklist(['RW', 'DP', 'LS']),
  v.metadata({ ref: 'OntapVolumeType' }),
)

export type OntapVolumeType = v.InferOutput<typeof OntapVolumeTypeSchema>

export const SnapshotPolicySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'SnapshotPolicy' }),
)

export type SnapshotPolicy = v.InferOutput<typeof SnapshotPolicySchema>

export const OntapVolumeConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FlexCacheEndpointType: v.intersect([
          FlexCacheEndpointTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Specifies the FlexCache endpoint type of the volume. Valid values are the following:</p> <ul> <li> <p> <code>NONE</code> specifies that the volume doesn't have a FlexCache configuration. <code>NONE</code> is the default.</p> </li> <li> <p> <code>ORIGIN</code> specifies that the volume is the origin volume for a FlexCache volume.</p> </li> <li> <p> <code>CACHE</code> specifies that the volume is a FlexCache volume.</p> </li> </ul>",
            ),
          ),
        ]),
        JunctionPath: v.intersect([
          JunctionPathSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the directory that network-attached storage (NAS) clients use to mount the volume, along with the storage virtual machine (SVM) Domain Name System (DNS) name or IP address. You can create a <code>JunctionPath</code> directly below a parent volume junction or on a directory within a volume. A <code>JunctionPath</code> for a volume named <code>vol3</code> might be <code>/vol1/vol2/vol3</code>, or <code>/vol1/dir2/vol3</code>, or even <code>/dir1/dir2/vol3</code>.',
            ),
          ),
        ]),
        SecurityStyle: v.intersect([
          SecurityStyleSchema,
          v.pipe(
            v.any(),
            v.description(
              'The security style for the volume, which can be <code>UNIX</code>, <code>NTFS</code>, or <code>MIXED</code>.',
            ),
          ),
        ]),
        SizeInMegabytes: v.intersect([
          VolumeCapacitySchema,
          v.pipe(v.any(), v.description('The configured size of the volume, in megabytes (MBs).')),
        ]),
        StorageEfficiencyEnabled: v.intersect([
          FlagSchema,
          v.pipe(v.any(), v.description("The volume's storage efficiency setting.")),
        ]),
        StorageVirtualMachineId: v.intersect([
          StorageVirtualMachineIdSchema,
          v.pipe(v.any(), v.description("The ID of the volume's storage virtual machine.")),
        ]),
        StorageVirtualMachineRoot: v.intersect([
          FlagSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>A Boolean flag indicating whether this volume is the root volume for its storage virtual machine (SVM). Only one volume on an SVM can be the root volume. This value defaults to <code>false</code>. If this value is <code>true</code>, then this is the SVM root volume.</p> <p>This flag is useful when you're deleting an SVM, because you must first delete all non-root volumes. This flag, when set to <code>false</code>, helps you identify which volumes to delete before you can delete the SVM.</p>",
            ),
          ),
        ]),
        TieringPolicy: v.intersect([
          TieringPolicySchema,
          v.pipe(v.any(), v.description("The volume's <code>TieringPolicy</code> setting.")),
        ]),
        UUID: v.intersect([
          UUIDSchema,
          v.pipe(v.any(), v.description("The volume's universally unique identifier (UUID).")),
        ]),
        OntapVolumeType: v.intersect([
          OntapVolumeTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the type of volume. Valid values are the following:</p> <ul> <li> <p> <code>RW</code> specifies a read/write volume. <code>RW</code> is the default.</p> </li> <li> <p> <code>DP</code> specifies a data-protection volume. You can protect data by replicating it to data-protection mirror copies. If a disaster occurs, you can use these data-protection mirror copies to recover data.</p> </li> <li> <p> <code>LS</code> specifies a load-sharing mirror volume. A load-sharing mirror reduces the network traffic to a FlexVol volume by providing additional read-only access to clients.</p> </li> </ul>',
            ),
          ),
        ]),
        SnapshotPolicy: v.intersect([
          SnapshotPolicySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the snapshot policy for the volume. There are three built-in snapshot policies:</p> <ul> <li> <p> <code>default</code>: This is the default policy. A maximum of six hourly snapshots taken five minutes past the hour. A maximum of two daily snapshots taken Monday through Saturday at 10 minutes after midnight. A maximum of two weekly snapshots taken every Sunday at 15 minutes after midnight.</p> </li> <li> <p> <code>default-1weekly</code>: This policy is the same as the <code>default</code> policy except that it only retains one snapshot from the weekly schedule.</p> </li> <li> <p> <code>none</code>: This policy does not take any snapshots. This policy can be assigned to volumes to prevent automatic snapshots from being taken.</p> </li> </ul> <p>You can also provide the name of a custom policy that you created with the ONTAP CLI or REST API.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/snapshots-ontap.html#snapshot-policies">Snapshot policies</a> in the <i>Amazon FSx for NetApp ONTAP User Guide</i>.</p>',
            ),
          ),
        ]),
        CopyTagsToBackups: v.intersect([
          FlagSchema,
          v.pipe(
            v.any(),
            v.description(
              "A boolean flag indicating whether tags for the volume should be copied to backups. This value defaults to false. If it's set to true, all tags for the volume are copied to all automatic and user-initiated backups where the user doesn't specify tags. If this value is true, and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the volume, regardless of this value.",
            ),
          ),
        ]),
      }),
    ),
    v.description('The configuration of an Amazon FSx for NetApp ONTAP volume.'),
  ),
  v.metadata({ ref: 'OntapVolumeConfiguration' }),
)

export type OntapVolumeConfiguration = v.InferOutput<typeof OntapVolumeConfigurationSchema>

export const VolumeIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(fsvol-[0-9a-f]{17,})$/), v.codePoints(23)),
  v.metadata({ ref: 'VolumeId' }),
)

export type VolumeId = v.InferOutput<typeof VolumeIdSchema>

export const VolumeTypeSchema = v.pipe(
  v.picklist(['ONTAP', 'OPENZFS']),
  v.metadata({ ref: 'VolumeType' }),
)

export type VolumeType = v.InferOutput<typeof VolumeTypeSchema>

export const LifecycleTransitionReasonSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ Message: ErrorMessageSchema })),
    v.description('Describes why a resource lifecycle state changed.'),
  ),
  v.metadata({ ref: 'LifecycleTransitionReason' }),
)

export type LifecycleTransitionReason = v.InferOutput<typeof LifecycleTransitionReasonSchema>

export const VolumePathSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[A-za-z0-9\_\.\:\-\/]*$/),
    v.minCodePoints(1),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'VolumePath' }),
)

export type VolumePath = v.InferOutput<typeof VolumePathSchema>

export const IntegerNoMaxSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
  v.metadata({ ref: 'IntegerNoMax' }),
)

export type IntegerNoMax = v.InferOutput<typeof IntegerNoMaxSchema>

export const IntegerRecordSizeKiBSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(4), v.maxValue(1024)),
  v.metadata({ ref: 'IntegerRecordSizeKiB' }),
)

export type IntegerRecordSizeKiB = v.InferOutput<typeof IntegerRecordSizeKiBSchema>

export const OpenZFSDataCompressionTypeSchema = v.pipe(
  v.picklist(['NONE', 'ZSTD', 'LZ4']),
  v.metadata({ ref: 'OpenZFSDataCompressionType' }),
)

export type OpenZFSDataCompressionType = v.InferOutput<typeof OpenZFSDataCompressionTypeSchema>

export const OpenZFSCopyStrategySchema = v.pipe(
  v.picklist(['CLONE', 'FULL_COPY']),
  v.metadata({ ref: 'OpenZFSCopyStrategy' }),
)

export type OpenZFSCopyStrategy = v.InferOutput<typeof OpenZFSCopyStrategySchema>

export const OpenZFSOriginSnapshotConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SnapshotARN: ResourceARNSchema,
        CopyStrategy: v.intersect([
          OpenZFSCopyStrategySchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The strategy used when copying data from the snapshot to the new volume. </p> <ul> <li> <p> <code>CLONE</code> - The new volume references the data in the origin snapshot. Cloning a snapshot is faster than copying the data from a snapshot to a new volume and doesn't consume disk throughput. However, the origin snapshot can't be deleted if there is a volume using its copied data. </p> </li> <li> <p> <code>FULL_COPY</code> - Copies all data from the snapshot to the new volume. </p> </li> </ul>",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The snapshot configuration to use when creating an OpenZFS volume from a snapshot.',
    ),
  ),
  v.metadata({ ref: 'OpenZFSOriginSnapshotConfiguration' }),
)

export type OpenZFSOriginSnapshotConfiguration = v.InferOutput<
  typeof OpenZFSOriginSnapshotConfigurationSchema
>

export const ReadOnlySchema = v.pipe(v.boolean(), v.metadata({ ref: 'ReadOnly' }))

export type ReadOnly = v.InferOutput<typeof ReadOnlySchema>

export const OpenZFSClientsSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[ -~]{1,128}$/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'OpenZFSClients' }),
)

export type OpenZFSClients = v.InferOutput<typeof OpenZFSClientsSchema>

export const OpenZFSNfsExportOptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[ -~]{1,128}$/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'OpenZFSNfsExportOption' }),
)

export type OpenZFSNfsExportOption = v.InferOutput<typeof OpenZFSNfsExportOptionSchema>

export const OpenZFSNfsExportOptionsSchema = v.pipe(
  v.pipe(v.array(OpenZFSNfsExportOptionSchema), v.minLength(1), v.maxLength(20)),
  v.metadata({ ref: 'OpenZFSNfsExportOptions' }),
)

export type OpenZFSNfsExportOptions = v.InferOutput<typeof OpenZFSNfsExportOptionsSchema>

export const OpenZFSClientConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      Clients: v.intersect([
        OpenZFSClientsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that specifies who can mount the file system. You can provide a wildcard character (<code>*</code>), an IP address (<code>0.0.0.0</code>), or a CIDR address (<code>192.0.2.0/24</code>). By default, Amazon FSx uses the wildcard character when specifying the client. ',
          ),
        ),
      ]),
      Options: v.intersect([
        OpenZFSNfsExportOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The options to use when mounting the file system. For a list of options that you can use with Network File System (NFS), see the <a href=\"https://linux.die.net/man/5/exports\">exports(5) - Linux man page</a>. When choosing your options, consider the following:</p> <ul> <li> <p> <code>crossmnt</code> is used by default. If you don't specify <code>crossmnt</code> when changing the client configuration, you won't be able to see or access snapshots in your file system's snapshot directory.</p> </li> <li> <p> <code>sync</code> is used by default. If you instead specify <code>async</code>, the system acknowledges writes before writing to disk. If the system crashes before the writes are finished, you lose the unwritten data. </p> </li> </ul>",
          ),
        ),
      ]),
    }),
    v.description(
      'Specifies who can mount an OpenZFS file system and the options available while mounting the file system.',
    ),
  ),
  v.metadata({ ref: 'OpenZFSClientConfiguration' }),
)

export type OpenZFSClientConfiguration = v.InferOutput<typeof OpenZFSClientConfigurationSchema>

export const OpenZFSClientConfigurationsSchema = v.pipe(
  v.pipe(v.array(OpenZFSClientConfigurationSchema), v.maxLength(25)),
  v.metadata({ ref: 'OpenZFSClientConfigurations' }),
)

export type OpenZFSClientConfigurations = v.InferOutput<typeof OpenZFSClientConfigurationsSchema>

export const OpenZFSNfsExportSchema = v.pipe(
  v.pipe(
    v.object({
      ClientConfigurations: v.intersect([
        OpenZFSClientConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of configuration objects that contain the client and options for mounting the OpenZFS file system. ',
          ),
        ),
      ]),
    }),
    v.description(
      'The Network File System (NFS) configurations for mounting an Amazon FSx for OpenZFS file system. ',
    ),
  ),
  v.metadata({ ref: 'OpenZFSNfsExport' }),
)

export type OpenZFSNfsExport = v.InferOutput<typeof OpenZFSNfsExportSchema>

export const OpenZFSNfsExportsSchema = v.pipe(
  v.pipe(v.array(OpenZFSNfsExportSchema), v.maxLength(1)),
  v.metadata({ ref: 'OpenZFSNfsExports' }),
)

export type OpenZFSNfsExports = v.InferOutput<typeof OpenZFSNfsExportsSchema>

export const OpenZFSQuotaTypeSchema = v.pipe(
  v.picklist(['USER', 'GROUP']),
  v.metadata({ ref: 'OpenZFSQuotaType' }),
)

export type OpenZFSQuotaType = v.InferOutput<typeof OpenZFSQuotaTypeSchema>

export const OpenZFSUserOrGroupQuotaSchema = v.pipe(
  v.pipe(
    v.object({
      Type: v.intersect([
        OpenZFSQuotaTypeSchema,
        v.pipe(
          v.any(),
          v.description('A value that specifies whether the quota applies to a user or group.'),
        ),
      ]),
      Id: v.intersect([
        IntegerNoMaxSchema,
        v.pipe(v.any(), v.description('The ID of the user or group.')),
      ]),
      StorageCapacityQuotaGiB: v.intersect([
        IntegerNoMaxSchema,
        v.pipe(
          v.any(),
          v.description('The amount of storage that the user or group can use in gibibytes (GiB).'),
        ),
      ]),
    }),
    v.description('The configuration for how much storage a user or group can use on the volume. '),
  ),
  v.metadata({ ref: 'OpenZFSUserOrGroupQuota' }),
)

export type OpenZFSUserOrGroupQuota = v.InferOutput<typeof OpenZFSUserOrGroupQuotaSchema>

export const OpenZFSUserAndGroupQuotasSchema = v.pipe(
  v.pipe(v.array(OpenZFSUserOrGroupQuotaSchema), v.maxLength(500)),
  v.metadata({ ref: 'OpenZFSUserAndGroupQuotas' }),
)

export type OpenZFSUserAndGroupQuotas = v.InferOutput<typeof OpenZFSUserAndGroupQuotasSchema>

export const SnapshotIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^((fs)?volsnap-[0-9a-f]{8,})$/),
    v.minCodePoints(11),
    v.maxCodePoints(28),
  ),
  v.metadata({ ref: 'SnapshotId' }),
)

export type SnapshotId = v.InferOutput<typeof SnapshotIdSchema>

export const OpenZFSVolumeConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ParentVolumeId: v.intersect([
          VolumeIdSchema,
          v.pipe(v.any(), v.description('The ID of the parent volume.')),
        ]),
        VolumePath: v.intersect([
          VolumePathSchema,
          v.pipe(
            v.any(),
            v.description(
              'The path to the volume from the root volume. For example, <code>fsx/parentVolume/volume1</code>.',
            ),
          ),
        ]),
        StorageCapacityReservationGiB: v.intersect([
          IntegerNoMaxSchema,
          v.pipe(
            v.any(),
            v.description(
              "The amount of storage in gibibytes (GiB) to reserve from the parent volume. You can't reserve more storage than the parent volume has reserved.",
            ),
          ),
        ]),
        StorageCapacityQuotaGiB: v.intersect([
          IntegerNoMaxSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum amount of storage in gibibtyes (GiB) that the volume can use from its parent. You can specify a quota larger than the storage on the parent volume.',
            ),
          ),
        ]),
        RecordSizeKiB: v.intersect([
          IntegerRecordSizeKiBSchema,
          v.pipe(
            v.any(),
            v.description(
              'The record size of an OpenZFS volume, in kibibytes (KiB). Valid values are 4, 8, 16, 32, 64, 128, 256, 512, or 1024 KiB. The default is 128 KiB. Most workloads should use the default record size. For guidance on when to set a custom record size, see the <i>Amazon FSx for OpenZFS User Guide</i>.',
            ),
          ),
        ]),
        DataCompressionType: v.intersect([
          OpenZFSDataCompressionTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Specifies the method used to compress the data on the volume. The compression type is <code>NONE</code> by default.</p> <ul> <li> <p> <code>NONE</code> - Doesn't compress the data on the volume. <code>NONE</code> is the default.</p> </li> <li> <p> <code>ZSTD</code> - Compresses the data in the volume using the Zstandard (ZSTD) compression algorithm. Compared to LZ4, Z-Standard provides a better compression ratio to minimize on-disk storage utilization.</p> </li> <li> <p> <code>LZ4</code> - Compresses the data in the volume using the LZ4 compression algorithm. Compared to Z-Standard, LZ4 is less compute-intensive and delivers higher write throughput speeds.</p> </li> </ul>",
            ),
          ),
        ]),
        CopyTagsToSnapshots: v.intersect([
          FlagSchema,
          v.pipe(
            v.any(),
            v.description(
              "A Boolean value indicating whether tags for the volume should be copied to snapshots. This value defaults to <code>false</code>. If it's set to <code>true</code>, all tags for the volume are copied to snapshots where the user doesn't specify tags. If this value is <code>true</code> and you specify one or more tags, only the specified tags are copied to snapshots. If you specify one or more tags when creating the snapshot, no tags are copied from the volume, regardless of this value.",
            ),
          ),
        ]),
        OriginSnapshot: v.intersect([
          OpenZFSOriginSnapshotConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The configuration object that specifies the snapshot to use as the origin of the data for the volume.',
            ),
          ),
        ]),
        ReadOnly: v.intersect([
          ReadOnlySchema,
          v.pipe(
            v.any(),
            v.description('A Boolean value indicating whether the volume is read-only.'),
          ),
        ]),
        NfsExports: v.intersect([
          OpenZFSNfsExportsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The configuration object for mounting a Network File System (NFS) file system.',
            ),
          ),
        ]),
        UserAndGroupQuotas: v.intersect([
          OpenZFSUserAndGroupQuotasSchema,
          v.pipe(
            v.any(),
            v.description(
              'An object specifying how much storage users or groups can use on the volume.',
            ),
          ),
        ]),
        RestoreToSnapshot: v.intersect([
          SnapshotIdSchema,
          v.pipe(
            v.any(),
            v.description('Specifies the ID of the snapshot to which the volume was restored.'),
          ),
        ]),
        DeleteIntermediateSnaphots: v.intersect([
          FlagSchema,
          v.pipe(
            v.any(),
            v.description(
              'A Boolean value indicating whether snapshots between the current state and the specified snapshot should be deleted when a volume is restored from snapshot.',
            ),
          ),
        ]),
        DeleteClonedVolumes: v.intersect([
          FlagSchema,
          v.pipe(
            v.any(),
            v.description(
              'A Boolean value indicating whether dependent clone volumes created from intermediate snapshots should be deleted when a volume is restored from snapshot.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The configuration of an Amazon FSx for OpenZFS volume.'),
  ),
  v.metadata({ ref: 'OpenZFSVolumeConfiguration' }),
)

export type OpenZFSVolumeConfiguration = v.InferOutput<typeof OpenZFSVolumeConfigurationSchema>

export const SnapshotNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_:.-]{1,203}$/), v.minCodePoints(1), v.maxCodePoints(203)),
  v.metadata({ ref: 'SnapshotName' }),
)

export type SnapshotName = v.InferOutput<typeof SnapshotNameSchema>

export const SnapshotLifecycleSchema = v.pipe(
  v.picklist(['PENDING', 'CREATING', 'DELETING', 'AVAILABLE']),
  v.metadata({ ref: 'SnapshotLifecycle' }),
)

export type SnapshotLifecycle = v.InferOutput<typeof SnapshotLifecycleSchema>

export const OntapDeploymentTypeSchema = v.pipe(
  v.picklist(['MULTI_AZ_1', 'SINGLE_AZ_1']),
  v.metadata({ ref: 'OntapDeploymentType' }),
)

export type OntapDeploymentType = v.InferOutput<typeof OntapDeploymentTypeSchema>

export const IpAddressRangeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[^\u0000\u0085\u2028\u2029\r\n]{9,17}$/),
    v.minCodePoints(9),
    v.maxCodePoints(17),
  ),
  v.metadata({ ref: 'IpAddressRange' }),
)

export type IpAddressRange = v.InferOutput<typeof IpAddressRangeSchema>

export const OntapEndpointIpAddressesSchema = v.pipe(
  v.pipe(v.array(IpAddressSchema), v.minLength(1), v.maxLength(2)),
  v.metadata({ ref: 'OntapEndpointIpAddresses' }),
)

export type OntapEndpointIpAddresses = v.InferOutput<typeof OntapEndpointIpAddressesSchema>

export const FileSystemEndpointSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DNSName: DNSNameSchema,
        IpAddresses: v.intersect([
          OntapEndpointIpAddressesSchema,
          v.pipe(v.any(), v.description('IP addresses of the file system endpoint.')),
        ]),
      }),
    ),
    v.description(
      'An Amazon FSx for NetApp ONTAP file system has two endpoints that are used to access data or to manage the file system using the NetApp ONTAP CLI, REST API, or NetApp SnapMirror. They are the <code>Management</code> and <code>Intercluster</code> endpoints.',
    ),
  ),
  v.metadata({ ref: 'FileSystemEndpoint' }),
)

export type FileSystemEndpoint = v.InferOutput<typeof FileSystemEndpointSchema>

export const FileSystemEndpointsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Intercluster: v.intersect([
          FileSystemEndpointSchema,
          v.pipe(
            v.any(),
            v.description(
              'An endpoint for managing your file system by setting up NetApp SnapMirror with other ONTAP systems.',
            ),
          ),
        ]),
        Management: v.intersect([
          FileSystemEndpointSchema,
          v.pipe(
            v.any(),
            v.description(
              'An endpoint for managing your file system using the NetApp ONTAP CLI and NetApp ONTAP API.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'An Amazon FSx for NetApp ONTAP file system has the following endpoints that are used to access data or to manage the file system using the NetApp ONTAP CLI, REST API, or NetApp SnapMirror.',
    ),
  ),
  v.metadata({ ref: 'FileSystemEndpoints' }),
)

export type FileSystemEndpoints = v.InferOutput<typeof FileSystemEndpointsSchema>

export const DiskIopsConfigurationModeSchema = v.pipe(
  v.picklist(['AUTOMATIC', 'USER_PROVISIONED']),
  v.metadata({ ref: 'DiskIopsConfigurationMode' }),
)

export type DiskIopsConfigurationMode = v.InferOutput<typeof DiskIopsConfigurationModeSchema>

export const IopsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000000)),
  v.metadata({ ref: 'Iops' }),
)

export type Iops = v.InferOutput<typeof IopsSchema>

export const DiskIopsConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Mode: v.intersect([
          DiskIopsConfigurationModeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether the number of IOPS for the file system is using the system default (<code>AUTOMATIC</code>) or was provisioned by the customer (<code>USER_PROVISIONED</code>).',
            ),
          ),
        ]),
        Iops: v.intersect([
          IopsSchema,
          v.pipe(
            v.any(),
            v.description('The total number of SSD IOPS provisioned for the file system.'),
          ),
        ]),
      }),
    ),
    v.description(
      'The SSD IOPS (input/output operations per second) configuration for an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS file system. The default is 3 IOPS per GB of storage capacity, but you can provision additional IOPS per GB of storage. The configuration consists of the total number of provisioned SSD IOPS and how the amount was provisioned (by the customer or by the system).',
    ),
  ),
  v.metadata({ ref: 'DiskIopsConfiguration' }),
)

export type DiskIopsConfiguration = v.InferOutput<typeof DiskIopsConfigurationSchema>

export const RouteTableIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(rtb-[0-9a-f]{8,})$/), v.minCodePoints(12), v.maxCodePoints(21)),
  v.metadata({ ref: 'RouteTableId' }),
)

export type RouteTableId = v.InferOutput<typeof RouteTableIdSchema>

export const RouteTableIdsSchema = v.pipe(
  v.pipe(v.array(RouteTableIdSchema), v.maxLength(50)),
  v.metadata({ ref: 'RouteTableIds' }),
)

export type RouteTableIds = v.InferOutput<typeof RouteTableIdsSchema>

export const OntapFileSystemConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AutomaticBackupRetentionDays: AutomaticBackupRetentionDaysSchema,
        DailyAutomaticBackupStartTime: DailyTimeSchema,
        DeploymentType: v.intersect([
          OntapDeploymentTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the FSx for ONTAP file system deployment type in use in the file system. </p> <ul> <li> <p> <code>MULTI_AZ_1</code> - (Default) A high availability file system configured for Multi-AZ redundancy to tolerate temporary Availability Zone (AZ) unavailability. </p> </li> <li> <p> <code>SINGLE_AZ_1</code> - A file system configured for Single-AZ redundancy.</p> </li> </ul> <p>For information about the use cases for Multi-AZ and Single-AZ deployments, refer to <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/high-availability-multiAZ.html">Choosing Multi-AZ or Single-AZ file system deployment</a>. </p>',
            ),
          ),
        ]),
        EndpointIpAddressRange: v.intersect([
          IpAddressRangeSchema,
          v.pipe(
            v.any(),
            v.description(
              '(Multi-AZ only) Specifies the IP address range in which the endpoints to access your file system will be created. By default in the Amazon FSx API, Amazon FSx selects an unused IP address range for you from the 198.19.* range. By default in the Amazon FSx console, Amazon FSx chooses the last 64 IP addresses from the VPC’s primary CIDR range to use as the endpoint IP address range for the file system. You can have overlapping endpoint IP addresses for file systems deployed in the same VPC/route tables.',
            ),
          ),
        ]),
        Endpoints: v.intersect([
          FileSystemEndpointsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>Management</code> and <code>Intercluster</code> endpoints that are used to access data or to manage the file system using the NetApp ONTAP CLI, REST API, or NetApp SnapMirror.',
            ),
          ),
        ]),
        DiskIopsConfiguration: v.intersect([
          DiskIopsConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The SSD IOPS configuration for the ONTAP file system, specifying the number of provisioned IOPS and the provision mode.',
            ),
          ),
        ]),
        PreferredSubnetId: SubnetIdSchema,
        RouteTableIds: v.intersect([
          RouteTableIdsSchema,
          v.pipe(
            v.any(),
            v.description(
              "(Multi-AZ only) The VPC route tables in which your file system's endpoints are created.",
            ),
          ),
        ]),
        ThroughputCapacity: MegabytesPerSecondSchema,
        WeeklyMaintenanceStartTime: WeeklyTimeSchema,
      }),
    ),
    v.description('Configuration for the FSx for NetApp ONTAP file system.'),
  ),
  v.metadata({ ref: 'OntapFileSystemConfiguration' }),
)

export type OntapFileSystemConfiguration = v.InferOutput<typeof OntapFileSystemConfigurationSchema>

export const FileSystemTypeVersionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9](.[0-9]*)*$/), v.minCodePoints(1), v.maxCodePoints(20)),
  v.metadata({ ref: 'FileSystemTypeVersion' }),
)

export type FileSystemTypeVersion = v.InferOutput<typeof FileSystemTypeVersionSchema>

export const OpenZFSDeploymentTypeSchema = v.pipe(
  v.picklist(['SINGLE_AZ_1', 'SINGLE_AZ_2']),
  v.metadata({ ref: 'OpenZFSDeploymentType' }),
)

export type OpenZFSDeploymentType = v.InferOutput<typeof OpenZFSDeploymentTypeSchema>

export const OpenZFSFileSystemConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AutomaticBackupRetentionDays: AutomaticBackupRetentionDaysSchema,
        CopyTagsToBackups: v.intersect([
          FlagSchema,
          v.pipe(
            v.any(),
            v.description(
              "A Boolean value indicating whether tags on the file system should be copied to backups. If it's set to <code>true</code>, all tags on the file system are copied to all automatic backups and any user-initiated backups where the user doesn't specify any tags. If this value is <code>true</code> and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the file system, regardless of this value. ",
            ),
          ),
        ]),
        CopyTagsToVolumes: v.intersect([
          FlagSchema,
          v.pipe(
            v.any(),
            v.description(
              "A Boolean value indicating whether tags for the volume should be copied to snapshots. This value defaults to <code>false</code>. If it's set to <code>true</code>, all tags for the volume are copied to snapshots where the user doesn't specify tags. If this value is <code>true</code> and you specify one or more tags, only the specified tags are copied to snapshots. If you specify one or more tags when creating the snapshot, no tags are copied from the volume, regardless of this value. ",
            ),
          ),
        ]),
        DailyAutomaticBackupStartTime: DailyTimeSchema,
        DeploymentType: v.intersect([
          OpenZFSDeploymentTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the file-system deployment type. Amazon FSx for OpenZFS supports&#x2028; <code>SINGLE_AZ_1</code> and <code>SINGLE_AZ_2</code>.',
            ),
          ),
        ]),
        ThroughputCapacity: v.intersect([
          MegabytesPerSecondSchema,
          v.pipe(
            v.any(),
            v.description(
              'The throughput of an Amazon FSx file system, measured in megabytes per second (MBps).',
            ),
          ),
        ]),
        WeeklyMaintenanceStartTime: WeeklyTimeSchema,
        DiskIopsConfiguration: DiskIopsConfigurationSchema,
        RootVolumeId: v.intersect([
          VolumeIdSchema,
          v.pipe(v.any(), v.description('The ID of the root volume of the OpenZFS file system. ')),
        ]),
      }),
    ),
    v.description('The configuration for the Amazon FSx for OpenZFS file system. '),
  ),
  v.metadata({ ref: 'OpenZFSFileSystemConfiguration' }),
)

export type OpenZFSFileSystemConfiguration = v.InferOutput<
  typeof OpenZFSFileSystemConfigurationSchema
>

type FileSystemType2 = {
  OwnerId?: (v.InferOutput<typeof AWSAccountIdSchema> & { [key: string]: unknown }) | undefined
  CreationTime?: (v.InferOutput<typeof CreationTimeSchema> & { [key: string]: unknown }) | undefined
  FileSystemId?: (v.InferOutput<typeof FileSystemIdSchema> & { [key: string]: unknown }) | undefined
  FileSystemType?:
    | (v.InferOutput<typeof FileSystemTypeSchema> & { [key: string]: unknown })
    | undefined
  Lifecycle?:
    | (v.InferOutput<typeof FileSystemLifecycleSchema> & { [key: string]: unknown })
    | undefined
  FailureDetails?: v.InferOutput<typeof FileSystemFailureDetailsSchema> | undefined
  StorageCapacity?:
    | (v.InferOutput<typeof StorageCapacitySchema> & { [key: string]: unknown })
    | undefined
  StorageType?: (v.InferOutput<typeof StorageTypeSchema> & { [key: string]: unknown }) | undefined
  VpcId?: (v.InferOutput<typeof VpcIdSchema> & { [key: string]: unknown }) | undefined
  SubnetIds?: (v.InferOutput<typeof SubnetIdsSchema> & { [key: string]: unknown }) | undefined
  NetworkInterfaceIds?:
    | (v.InferOutput<typeof NetworkInterfaceIdsSchema> & { [key: string]: unknown })
    | undefined
  DNSName?: (v.InferOutput<typeof DNSNameSchema> & { [key: string]: unknown }) | undefined
  KmsKeyId?: (v.InferOutput<typeof KmsKeyIdSchema> & { [key: string]: unknown }) | undefined
  ResourceARN?: (v.InferOutput<typeof ResourceARNSchema> & { [key: string]: unknown }) | undefined
  Tags?: (v.InferOutput<typeof TagsSchema> & { [key: string]: unknown }) | undefined
  WindowsConfiguration?:
    | (v.InferOutput<typeof WindowsFileSystemConfigurationSchema> & { [key: string]: unknown })
    | undefined
  LustreConfiguration?: v.InferOutput<typeof LustreFileSystemConfigurationSchema> | undefined
  AdministrativeActions?:
    | (v.InferOutput<typeof AdministrativeActionsSchema> & { [key: string]: unknown })
    | undefined
  OntapConfiguration?:
    | (v.InferOutput<typeof OntapFileSystemConfigurationSchema> & { [key: string]: unknown })
    | undefined
  FileSystemTypeVersion?:
    | (v.InferOutput<typeof FileSystemTypeVersionSchema> & { [key: string]: unknown })
    | undefined
  OpenZFSConfiguration?:
    | (v.InferOutput<typeof OpenZFSFileSystemConfigurationSchema> & { [key: string]: unknown })
    | undefined
}

export const FileSystemSchema: v.GenericSchema<FileSystemType2> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OwnerId: v.intersect([
          AWSAccountIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Web Services account that created the file system. If the file system was created by a user in IAM Identity Center, the Amazon Web Services account to which the IAM user belongs is the owner.',
            ),
          ),
        ]),
        CreationTime: v.intersect([
          CreationTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time that the file system was created, in seconds (since 1970-01-01T00:00:00Z), also known as Unix time.',
            ),
          ),
        ]),
        FileSystemId: v.intersect([
          FileSystemIdSchema,
          v.pipe(
            v.any(),
            v.description('The system-generated, unique 17-digit ID of the file system.'),
          ),
        ]),
        FileSystemType: v.intersect([
          FileSystemTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of Amazon FSx file system, which can be <code>LUSTRE</code>, <code>WINDOWS</code>, <code>ONTAP</code>, or <code>OPENZFS</code>.',
            ),
          ),
        ]),
        Lifecycle: v.intersect([
          FileSystemLifecycleSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The lifecycle status of the file system. The following are the possible values and what they mean:</p> <ul> <li> <p> <code>AVAILABLE</code> - The file system is in a healthy state, and is reachable and available for use.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the new file system.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting an existing file system.</p> </li> <li> <p> <code>FAILED</code> - An existing file system has experienced an unrecoverable failure. When creating a new file system, Amazon FSx was unable to create the file system.</p> </li> <li> <p> <code>MISCONFIGURED</code> - The file system is in a failed but recoverable state.</p> </li> <li> <p> <code>MISCONFIGURED_UNAVAILABLE</code> - (Amazon FSx for Windows File Server only) The file system is currently unavailable due to a change in your Active Directory configuration.</p> </li> <li> <p> <code>UPDATING</code> - The file system is undergoing a customer-initiated update.</p> </li> </ul>',
            ),
          ),
        ]),
        FailureDetails: FileSystemFailureDetailsSchema,
        StorageCapacity: v.intersect([
          StorageCapacitySchema,
          v.pipe(
            v.any(),
            v.description('The storage capacity of the file system in gibibytes (GiB).'),
          ),
        ]),
        StorageType: v.intersect([
          StorageTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of storage the file system is using. If set to <code>SSD</code>, the file system uses solid state drive storage. If set to <code>HDD</code>, the file system uses hard disk drive storage. ',
            ),
          ),
        ]),
        VpcId: v.intersect([
          VpcIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the primary virtual private cloud (VPC) for the file system.'),
          ),
        ]),
        SubnetIds: v.intersect([
          SubnetIdsSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Specifies the IDs of the subnets that the file system is accessible from. For the Amazon FSx Windows and ONTAP <code>MULTI_AZ_1</code> file system deployment type, there are two subnet IDs, one for the preferred file server and one for the standby file server. The preferred file server subnet identified in the <code>PreferredSubnetID</code> property. All other file systems have only one subnet ID.</p> <p>For FSx for Lustre file systems, and Single-AZ Windows file systems, this is the ID of the subnet that contains the file system's endpoint. For <code>MULTI_AZ_1</code> Windows and ONTAP file systems, the file system endpoint is available in the <code>PreferredSubnetID</code>.</p>",
            ),
          ),
        ]),
        NetworkInterfaceIds: v.intersect([
          NetworkInterfaceIdsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The IDs of the elastic network interfaces from which a specific file system is accessible. The elastic network interface is automatically created in the same virtual private cloud (VPC) that the Amazon FSx file system was created in. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html">Elastic Network Interfaces</a> in the <i>Amazon EC2 User Guide.</i> </p> <p>For an Amazon FSx for Windows File Server file system, you can have one network interface ID. For an Amazon FSx for Lustre file system, you can have more than one.</p>',
            ),
          ),
        ]),
        DNSName: v.intersect([
          DNSNameSchema,
          v.pipe(v.any(), v.description('The Domain Name System (DNS) name for the file system.')),
        ]),
        KmsKeyId: v.intersect([
          KmsKeyIdSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The ID of the Key Management Service (KMS) key used to encrypt Amazon FSx file system data. Used as follows with Amazon FSx file system types:</p> <ul> <li> <p>Amazon FSx for Lustre <code>PERSISTENT_1</code> and <code>PERSISTENT_2</code> deployment types only.</p> <p> <code>SCRATCH_1</code> and <code>SCRATCH_2</code> types are encrypted using the Amazon FSx service KMS key for your account.</p> </li> <li> <p>Amazon FSx for NetApp ONTAP</p> </li> <li> <p>Amazon FSx for OpenZFS</p> </li> <li> <p>Amazon FSx for Windows File Server</p> </li> </ul>',
            ),
          ),
        ]),
        ResourceARN: v.intersect([
          ResourceARNSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the file system resource.'),
          ),
        ]),
        Tags: v.intersect([
          TagsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The tags to associate with the file system. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html">Tagging your Amazon EC2 resources</a> in the <i>Amazon EC2 User Guide</i>.',
            ),
          ),
        ]),
        WindowsConfiguration: v.intersect([
          WindowsFileSystemConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The configuration for this Amazon FSx for Windows File Server file system.',
            ),
          ),
        ]),
        LustreConfiguration: LustreFileSystemConfigurationSchema,
        AdministrativeActions: v.intersect([
          v.lazy(() => AdministrativeActionsSchema),
          v.pipe(
            v.any(),
            v.description(
              'A list of administrative actions for the file system that are in process or waiting to be processed. Administrative actions describe changes to the Amazon FSx system that you have initiated using the <code>UpdateFileSystem</code> operation.',
            ),
          ),
        ]),
        OntapConfiguration: v.intersect([
          OntapFileSystemConfigurationSchema,
          v.pipe(
            v.any(),
            v.description('The configuration for this Amazon FSx for NetApp ONTAP file system.'),
          ),
        ]),
        FileSystemTypeVersion: v.intersect([
          FileSystemTypeVersionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Lustre version of the Amazon FSx for Lustre file system, either <code>2.10</code> or <code>2.12</code>.',
            ),
          ),
        ]),
        OpenZFSConfiguration: v.intersect([
          OpenZFSFileSystemConfigurationSchema,
          v.pipe(
            v.any(),
            v.description('The configuration for this Amazon FSx for OpenZFS file system.'),
          ),
        ]),
      }),
    ),
    v.description('A description of a specific Amazon FSx file system.'),
  ),
  v.metadata({ ref: 'FileSystem' }),
)

export type FileSystem = v.InferOutput<typeof FileSystemSchema>

type AdministrativeActionsType = v.InferOutput<typeof AdministrativeActionSchema>[]

export const AdministrativeActionsSchema: v.GenericSchema<AdministrativeActionsType> = v.pipe(
  v.pipe(v.array(v.lazy(() => AdministrativeActionSchema)), v.maxLength(50)),
  v.metadata({ ref: 'AdministrativeActions' }),
)

export type AdministrativeActions = v.InferOutput<typeof AdministrativeActionsSchema>

type AdministrativeActionType2 = {
  AdministrativeActionType?: v.InferOutput<typeof AdministrativeActionTypeSchema> | undefined
  ProgressPercent?:
    | (v.InferOutput<typeof ProgressPercentSchema> & { [key: string]: unknown })
    | undefined
  RequestTime?: (v.InferOutput<typeof RequestTimeSchema> & { [key: string]: unknown }) | undefined
  Status?: (v.InferOutput<typeof StatusSchema> & { [key: string]: unknown }) | undefined
  TargetFileSystemValues?:
    | (v.InferOutput<typeof FileSystemSchema> & { [key: string]: unknown })
    | undefined
  FailureDetails?: v.InferOutput<typeof AdministrativeActionFailureDetailsSchema> | undefined
  TargetVolumeValues?: v.InferOutput<typeof VolumeSchema> | undefined
  TargetSnapshotValues?: v.InferOutput<typeof SnapshotSchema> | undefined
}

export const AdministrativeActionSchema: v.GenericSchema<AdministrativeActionType2> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AdministrativeActionType: AdministrativeActionTypeSchema,
        ProgressPercent: v.intersect([
          ProgressPercentSchema,
          v.pipe(
            v.any(),
            v.description(
              'The percentage-complete status of a <code>STORAGE_OPTIMIZATION</code> administrative action. Does not apply to any other administrative action type.',
            ),
          ),
        ]),
        RequestTime: v.intersect([
          RequestTimeSchema,
          v.pipe(
            v.any(),
            v.description('The time that the administrative action request was received.'),
          ),
        ]),
        Status: v.intersect([
          StatusSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Describes the status of the administrative action, as follows:</p> <ul> <li> <p> <code>FAILED</code> - Amazon FSx failed to process the administrative action successfully.</p> </li> <li> <p> <code>IN_PROGRESS</code> - Amazon FSx is processing the administrative action.</p> </li> <li> <p> <code>PENDING</code> - Amazon FSx is waiting to process the administrative action.</p> </li> <li> <p> <code>COMPLETED</code> - Amazon FSx has finished processing the administrative task.</p> </li> <li> <p> <code>UPDATED_OPTIMIZING</code> - For a storage-capacity increase update, Amazon FSx has updated the file system with the new storage capacity, and is now performing the storage-optimization process. </p> </li> </ul>',
            ),
          ),
        ]),
        TargetFileSystemValues: v.intersect([
          v.lazy(() => FileSystemSchema),
          v.pipe(
            v.any(),
            v.description(
              'Describes the target value for the administration action, provided in the <code>UpdateFileSystem</code> operation. Returned for <code>FILE_SYSTEM_UPDATE</code> administrative actions. ',
            ),
          ),
        ]),
        FailureDetails: AdministrativeActionFailureDetailsSchema,
        TargetVolumeValues: v.lazy(() => VolumeSchema),
        TargetSnapshotValues: v.lazy(() => SnapshotSchema),
      }),
    ),
    v.description(
      'Describes a specific Amazon FSx administrative action for the current Windows, Lustre, or OpenZFS file system.',
    ),
  ),
  v.metadata({ ref: 'AdministrativeAction' }),
)

export type AdministrativeAction = v.InferOutput<typeof AdministrativeActionSchema>

type VolumeType2 = {
  CreationTime?: v.InferOutput<typeof CreationTimeSchema> | undefined
  FileSystemId?: v.InferOutput<typeof FileSystemIdSchema> | undefined
  Lifecycle?: (v.InferOutput<typeof VolumeLifecycleSchema> & { [key: string]: unknown }) | undefined
  Name?: (v.InferOutput<typeof VolumeNameSchema> & { [key: string]: unknown }) | undefined
  OntapConfiguration?: v.InferOutput<typeof OntapVolumeConfigurationSchema> | undefined
  ResourceARN?: v.InferOutput<typeof ResourceARNSchema> | undefined
  Tags?: v.InferOutput<typeof TagsSchema> | undefined
  VolumeId?: (v.InferOutput<typeof VolumeIdSchema> & { [key: string]: unknown }) | undefined
  VolumeType?: (v.InferOutput<typeof VolumeTypeSchema> & { [key: string]: unknown }) | undefined
  LifecycleTransitionReason?:
    | (v.InferOutput<typeof LifecycleTransitionReasonSchema> & { [key: string]: unknown })
    | undefined
  AdministrativeActions?:
    | (v.InferOutput<typeof AdministrativeActionsSchema> & { [key: string]: unknown })
    | undefined
  OpenZFSConfiguration?:
    | (v.InferOutput<typeof OpenZFSVolumeConfigurationSchema> & { [key: string]: unknown })
    | undefined
}

export const VolumeSchema: v.GenericSchema<VolumeType2> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CreationTime: CreationTimeSchema,
        FileSystemId: FileSystemIdSchema,
        Lifecycle: v.intersect([
          VolumeLifecycleSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The lifecycle status of the volume.</p> <ul> <li> <p> <code>AVAILABLE</code> - The volume is fully available for use.</p> </li> <li> <p> <code>CREATED</code> - The volume has been created.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the new volume.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting an existing volume.</p> </li> <li> <p> <code>FAILED</code> - Amazon FSx was unable to create the volume.</p> </li> <li> <p> <code>MISCONFIGURED</code> - The volume is in a failed but recoverable state.</p> </li> <li> <p> <code>PENDING</code> - Amazon FSx hasn't started creating the volume.</p> </li> </ul>",
            ),
          ),
        ]),
        Name: v.intersect([
          VolumeNameSchema,
          v.pipe(v.any(), v.description('The name of the volume.')),
        ]),
        OntapConfiguration: OntapVolumeConfigurationSchema,
        ResourceARN: ResourceARNSchema,
        Tags: TagsSchema,
        VolumeId: v.intersect([
          VolumeIdSchema,
          v.pipe(v.any(), v.description('The system-generated, unique ID of the volume.')),
        ]),
        VolumeType: v.intersect([
          VolumeTypeSchema,
          v.pipe(v.any(), v.description('The type of the volume.')),
        ]),
        LifecycleTransitionReason: v.intersect([
          LifecycleTransitionReasonSchema,
          v.pipe(v.any(), v.description('The reason why the volume lifecycle status changed.')),
        ]),
        AdministrativeActions: v.intersect([
          v.lazy(() => AdministrativeActionsSchema),
          v.pipe(
            v.any(),
            v.description(
              'A list of administrative actions for the volume that are in process or waiting to be processed. Administrative actions describe changes to the volume that you have initiated using the <code>UpdateVolume</code> action.',
            ),
          ),
        ]),
        OpenZFSConfiguration: v.intersect([
          OpenZFSVolumeConfigurationSchema,
          v.pipe(v.any(), v.description('The configuration of an Amazon FSx for OpenZFS volume.')),
        ]),
      }),
    ),
    v.description('Describes an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volume.'),
  ),
  v.metadata({ ref: 'Volume' }),
)

export type Volume = v.InferOutput<typeof VolumeSchema>

type SnapshotType = {
  ResourceARN?: v.InferOutput<typeof ResourceARNSchema> | undefined
  SnapshotId?: (v.InferOutput<typeof SnapshotIdSchema> & { [key: string]: unknown }) | undefined
  Name?: (v.InferOutput<typeof SnapshotNameSchema> & { [key: string]: unknown }) | undefined
  VolumeId?: (v.InferOutput<typeof VolumeIdSchema> & { [key: string]: unknown }) | undefined
  CreationTime?: v.InferOutput<typeof CreationTimeSchema> | undefined
  Lifecycle?:
    | (v.InferOutput<typeof SnapshotLifecycleSchema> & { [key: string]: unknown })
    | undefined
  LifecycleTransitionReason?: v.InferOutput<typeof LifecycleTransitionReasonSchema> | undefined
  Tags?: v.InferOutput<typeof TagsSchema> | undefined
  AdministrativeActions?:
    | (v.InferOutput<typeof AdministrativeActionsSchema> & { [key: string]: unknown })
    | undefined
}

export const SnapshotSchema: v.GenericSchema<SnapshotType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceARN: ResourceARNSchema,
        SnapshotId: v.intersect([
          SnapshotIdSchema,
          v.pipe(v.any(), v.description('The ID of the snapshot.')),
        ]),
        Name: v.intersect([
          SnapshotNameSchema,
          v.pipe(v.any(), v.description('The name of the snapshot.')),
        ]),
        VolumeId: v.intersect([
          VolumeIdSchema,
          v.pipe(v.any(), v.description('The ID of the volume that the snapshot is of.')),
        ]),
        CreationTime: CreationTimeSchema,
        Lifecycle: v.intersect([
          SnapshotLifecycleSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The lifecycle status of the snapshot.</p> <ul> <li> <p> <code>PENDING</code> - Amazon FSx hasn't started creating the snapshot.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the snapshot.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting the snapshot.</p> </li> <li> <p> <code>AVAILABLE</code> - The snapshot is fully available.</p> </li> </ul>",
            ),
          ),
        ]),
        LifecycleTransitionReason: LifecycleTransitionReasonSchema,
        Tags: TagsSchema,
        AdministrativeActions: v.intersect([
          v.lazy(() => AdministrativeActionsSchema),
          v.pipe(
            v.any(),
            v.description(
              'A list of administrative actions for the file system that are in process or waiting to be processed. Administrative actions describe changes to the Amazon FSx system.',
            ),
          ),
        ]),
      }),
    ),
    v.description('A snapshot of an Amazon FSx for OpenZFS volume.'),
  ),
  v.metadata({ ref: 'Snapshot' }),
)

export type Snapshot = v.InferOutput<typeof SnapshotSchema>

export const ActiveDirectoryBackupAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DomainName: v.intersect([
          ActiveDirectoryFullyQualifiedNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The fully qualified domain name of the self-managed Active Directory directory.',
            ),
          ),
        ]),
        ActiveDirectoryId: v.intersect([
          DirectoryIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the Amazon Web Services Managed Microsoft Active Directory instance to which the file system is joined.',
            ),
          ),
        ]),
        ResourceARN: ResourceARNSchema,
      }),
    ),
    v.description(
      'The Microsoft Active Directory attributes of the Amazon FSx for Windows File Server file system.',
    ),
  ),
  v.metadata({ ref: 'ActiveDirectoryBackupAttributes' }),
)

export type ActiveDirectoryBackupAttributes = v.InferOutput<
  typeof ActiveDirectoryBackupAttributesSchema
>

export const RegionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,20}$/), v.minCodePoints(1), v.maxCodePoints(20)),
  v.metadata({ ref: 'Region' }),
)

export type Region = v.InferOutput<typeof RegionSchema>

export const ResourceTypeSchema = v.pipe(
  v.picklist(['FILE_SYSTEM', 'VOLUME']),
  v.metadata({ ref: 'ResourceType' }),
)

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const BackupSchema = v.pipe(
  v.pipe(
    v.object({
      BackupId: v.intersect([
        BackupIdSchema,
        v.pipe(v.any(), v.description('The ID of the backup.')),
      ]),
      Lifecycle: v.intersect([
        BackupLifecycleSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The lifecycle status of the backup.</p> <ul> <li> <p> <code>AVAILABLE</code> - The backup is fully available.</p> </li> <li> <p> <code>PENDING</code> - For user-initiated backups on Lustre file systems only; Amazon FSx hasn't started creating the backup.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the backup.</p> </li> <li> <p> <code>TRANSFERRING</code> - For user-initiated backups on Lustre file systems only; Amazon FSx is transferring the backup to Amazon S3.</p> </li> <li> <p> <code>COPYING</code> - Amazon FSx is copying the backup.</p> </li> <li> <p> <code>DELETED</code> - Amazon FSx deleted the backup and it's no longer available.</p> </li> <li> <p> <code>FAILED</code> - Amazon FSx couldn't finish the backup.</p> </li> </ul>",
          ),
        ),
      ]),
      FailureDetails: v.optional(
        v.intersect([
          BackupFailureDetailsSchema,
          v.pipe(
            v.any(),
            v.description('Details explaining any failures that occurred when creating a backup.'),
          ),
        ]),
      ),
      Type: v.intersect([
        BackupTypeSchema,
        v.pipe(v.any(), v.description('The type of the file-system backup.')),
      ]),
      ProgressPercent: v.optional(ProgressPercentSchema),
      CreationTime: v.intersect([
        CreationTimeSchema,
        v.pipe(v.any(), v.description('The time when a particular backup was created.')),
      ]),
      KmsKeyId: v.optional(
        v.intersect([
          KmsKeyIdSchema,
          v.pipe(
            v.any(),
            v.description(
              "The ID of the Key Management Service (KMS) key used to encrypt the backup of the Amazon FSx file system's data at rest. ",
            ),
          ),
        ]),
      ),
      ResourceARN: v.optional(
        v.intersect([
          ResourceARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the backup resource.')),
        ]),
      ),
      Tags: v.optional(
        v.intersect([
          TagsSchema,
          v.pipe(v.any(), v.description('The tags associated with a particular file system.')),
        ]),
      ),
      FileSystem: v.intersect([
        FileSystemSchema,
        v.pipe(
          v.any(),
          v.description(
            'The metadata of the file system associated with the backup. This metadata is persisted even if the file system is deleted.',
          ),
        ),
      ]),
      DirectoryInformation: v.optional(
        v.intersect([
          ActiveDirectoryBackupAttributesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The configuration of the self-managed Microsoft Active Directory directory to which the Windows File Server instance is joined.',
            ),
          ),
        ]),
      ),
      OwnerId: v.optional(AWSAccountIdSchema),
      SourceBackupId: v.optional(BackupIdSchema),
      SourceBackupRegion: v.optional(
        v.intersect([
          RegionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The source Region of the backup. Specifies the Region from where this backup is copied.',
            ),
          ),
        ]),
      ),
      ResourceType: v.optional(
        v.intersect([
          ResourceTypeSchema,
          v.pipe(v.any(), v.description("Specifies the resource type that's backed up.")),
        ]),
      ),
      Volume: v.optional(VolumeSchema),
    }),
    v.description(
      'A backup of an Amazon FSx for Windows File Server, Amazon FSx for Lustre file system, Amazon FSx for NetApp ONTAP volume, or Amazon FSx for OpenZFS file system.',
    ),
  ),
  v.metadata({ ref: 'Backup' }),
)

export type Backup = v.InferOutput<typeof BackupSchema>

export const CopyBackupResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ Backup: BackupSchema })),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'CopyBackupResponse' }),
)

export type CopyBackupResponse = v.InferOutput<typeof CopyBackupResponseSchema>

export const SourceBackupIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(backup-[0-9a-f]{8,})$/), v.minCodePoints(12), v.maxCodePoints(128)),
  v.metadata({ ref: 'SourceBackupId' }),
)

export type SourceBackupId = v.InferOutput<typeof SourceBackupIdSchema>

export const CopyBackupRequestSchema = v.pipe(
  v.object({
    ClientRequestToken: v.optional(ClientRequestTokenSchema),
    SourceBackupId: v.intersect([
      SourceBackupIdSchema,
      v.pipe(
        v.any(),
        v.description(
          "The ID of the source backup. Specifies the ID of the backup that's being copied.",
        ),
      ),
    ]),
    SourceRegion: v.optional(
      v.intersect([
        RegionSchema,
        v.pipe(
          v.any(),
          v.description(
            "The source Amazon Web Services Region of the backup. Specifies the Amazon Web Services Region from which the backup is being copied. The source and destination Regions must be in the same Amazon Web Services partition. If you don't specify a Region, <code>SourceRegion</code> defaults to the Region where the request is sent from (in-Region copy).",
          ),
        ),
      ]),
    ),
    KmsKeyId: v.optional(KmsKeyIdSchema),
    CopyTags: v.optional(
      v.intersect([
        FlagSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A Boolean flag indicating whether tags from the source backup should be copied to the backup copy. This value defaults to <code>false</code>.</p> <p>If you set <code>CopyTags</code> to <code>true</code> and the source backup has existing tags, you can use the <code>Tags</code> parameter to create new tags, provided that the sum of the source backup tags and the new tags doesn't exceed 50. Both sets of tags are merged. If there are tag conflicts (for example, two tags with the same key but different values), the tags created with the <code>Tags</code> parameter take precedence.</p>",
          ),
        ),
      ]),
    ),
    Tags: v.optional(TagsSchema),
  }),
  v.metadata({ ref: 'CopyBackupRequest' }),
)

export type CopyBackupRequest = v.InferOutput<typeof CopyBackupRequestSchema>

export const BackupNotFoundSchema = v.pipe(v.any(), v.metadata({ ref: 'BackupNotFound' }))

export type BackupNotFound = v.InferOutput<typeof BackupNotFoundSchema>

export const ServiceLimitExceededSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceLimitExceeded' }),
)

export type ServiceLimitExceeded = v.InferOutput<typeof ServiceLimitExceededSchema>

export const IncompatibleParameterErrorSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'IncompatibleParameterError' }),
)

export type IncompatibleParameterError = v.InferOutput<typeof IncompatibleParameterErrorSchema>

export const InvalidSourceKmsKeySchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidSourceKmsKey' }))

export type InvalidSourceKmsKey = v.InferOutput<typeof InvalidSourceKmsKeySchema>

export const InvalidDestinationKmsKeySchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidDestinationKmsKey' }),
)

export type InvalidDestinationKmsKey = v.InferOutput<typeof InvalidDestinationKmsKeySchema>

export const InvalidRegionSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidRegion' }))

export type InvalidRegion = v.InferOutput<typeof InvalidRegionSchema>

export const SourceBackupUnavailableSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'SourceBackupUnavailable' }),
)

export type SourceBackupUnavailable = v.InferOutput<typeof SourceBackupUnavailableSchema>

export const IncompatibleRegionForMultiAZSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'IncompatibleRegionForMultiAZ' }),
)

export type IncompatibleRegionForMultiAZ = v.InferOutput<typeof IncompatibleRegionForMultiAZSchema>

export const CreateBackupResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Backup: v.intersect([
          BackupSchema,
          v.pipe(v.any(), v.description('A description of the backup.')),
        ]),
      }),
    ),
    v.description('The response object for the <code>CreateBackup</code> operation.'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'CreateBackupResponse' }),
)

export type CreateBackupResponse = v.InferOutput<typeof CreateBackupResponseSchema>

export const CreateBackupRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FileSystemId: v.intersect([
          FileSystemIdSchema,
          v.pipe(v.any(), v.description('The ID of the file system to back up.')),
        ]),
        ClientRequestToken: v.intersect([
          ClientRequestTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              '(Optional) A string of up to 63 ASCII characters that Amazon FSx uses to ensure idempotent creation. This string is automatically filled on your behalf when you use the Command Line Interface (CLI) or an Amazon Web Services SDK.',
            ),
          ),
        ]),
        Tags: v.intersect([
          TagsSchema,
          v.pipe(
            v.any(),
            v.description(
              '(Optional) The tags to apply to the backup at backup creation. The key value of the <code>Name</code> tag appears in the console as the backup name. If you have set <code>CopyTagsToBackups</code> to <code>true</code>, and you specify one or more tags using the <code>CreateBackup</code> operation, no existing file system tags are copied from the file system to the backup.',
            ),
          ),
        ]),
        VolumeId: v.intersect([
          VolumeIdSchema,
          v.pipe(
            v.any(),
            v.description('(Optional) The ID of the FSx for ONTAP volume to back up.'),
          ),
        ]),
      }),
    ),
    v.description('The request object for the <code>CreateBackup</code> operation.'),
  ),
  v.metadata({ ref: 'CreateBackupRequest' }),
)

export type CreateBackupRequest = v.InferOutput<typeof CreateBackupRequestSchema>

export const VolumeNotFoundSchema = v.pipe(v.any(), v.metadata({ ref: 'VolumeNotFound' }))

export type VolumeNotFound = v.InferOutput<typeof VolumeNotFoundSchema>

export const BackupInProgressSchema = v.pipe(v.any(), v.metadata({ ref: 'BackupInProgress' }))

export type BackupInProgress = v.InferOutput<typeof BackupInProgressSchema>

export const DataRepositoryAssociationIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(dra-[0-9a-f]{8,})$/), v.minCodePoints(13), v.maxCodePoints(23)),
  v.metadata({ ref: 'DataRepositoryAssociationId' }),
)

export type DataRepositoryAssociationId = v.InferOutput<typeof DataRepositoryAssociationIdSchema>

export const NamespaceSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[^\u0000\u0085\u2028\u2029\r\n]{1,4096}$/),
    v.minCodePoints(1),
    v.maxCodePoints(4096),
  ),
  v.metadata({ ref: 'Namespace' }),
)

export type Namespace = v.InferOutput<typeof NamespaceSchema>

export const BatchImportMetaDataOnCreateSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'BatchImportMetaDataOnCreate' }),
)

export type BatchImportMetaDataOnCreate = v.InferOutput<typeof BatchImportMetaDataOnCreateSchema>

export const EventTypeSchema = v.pipe(
  v.picklist(['NEW', 'CHANGED', 'DELETED']),
  v.metadata({ ref: 'EventType' }),
)

export type EventType = v.InferOutput<typeof EventTypeSchema>

export const EventTypesSchema = v.pipe(
  v.pipe(v.array(EventTypeSchema), v.maxLength(3)),
  v.metadata({ ref: 'EventTypes' }),
)

export type EventTypes = v.InferOutput<typeof EventTypesSchema>

export const AutoImportPolicySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Events: v.intersect([
          EventTypesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The <code>AutoImportPolicy</code> can have the following event values:</p> <ul> <li> <p> <code>NEW</code> - Amazon FSx automatically imports metadata of files added to the linked S3 bucket that do not currently exist in the FSx file system.</p> </li> <li> <p> <code>CHANGED</code> - Amazon FSx automatically updates file metadata and invalidates existing file content on the file system as files change in the data repository.</p> </li> <li> <p> <code>DELETED</code> - Amazon FSx automatically deletes files on the file system as corresponding files are deleted in the data repository.</p> </li> </ul> <p>You can define any combination of event types for your <code>AutoImportPolicy</code>.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "<p>Describes the data repository association's automatic import policy. The AutoImportPolicy defines how Amazon FSx keeps your file metadata and directory listings up to date by importing changes to your Amazon FSx for Lustre file system as you modify objects in a linked S3 bucket.</p> <p>The <code>AutoImportPolicy</code> is only supported on Amazon FSx for Lustre file systems with a data repository association.</p>",
    ),
  ),
  v.metadata({ ref: 'AutoImportPolicy' }),
)

export type AutoImportPolicy = v.InferOutput<typeof AutoImportPolicySchema>

export const AutoExportPolicySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Events: v.intersect([
          EventTypesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The <code>AutoExportPolicy</code> can have the following event values:</p> <ul> <li> <p> <code>NEW</code> - New files and directories are automatically exported to the data repository as they are added to the file system.</p> </li> <li> <p> <code>CHANGED</code> - Changes to files and directories on the file system are automatically exported to the data repository.</p> </li> <li> <p> <code>DELETED</code> - Files and directories are automatically deleted on the data repository when they are deleted on the file system.</p> </li> </ul> <p>You can define any combination of event types for your <code>AutoExportPolicy</code>.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "<p>Describes a data repository association's automatic export policy. The <code>AutoExportPolicy</code> defines the types of updated objects on the file system that will be automatically exported to the data repository. As you create, modify, or delete files, Amazon FSx for Lustre automatically exports the defined changes asynchronously once your application finishes modifying the file.</p> <p>The <code>AutoExportPolicy</code> is only supported on Amazon FSx for Lustre file systems with a data repository association.</p>",
    ),
  ),
  v.metadata({ ref: 'AutoExportPolicy' }),
)

export type AutoExportPolicy = v.InferOutput<typeof AutoExportPolicySchema>

export const S3DataRepositoryConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AutoImportPolicy: v.intersect([
          AutoImportPolicySchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the type of updated objects (new, changed, deleted) that will be automatically imported from the linked S3 bucket to your file system.',
            ),
          ),
        ]),
        AutoExportPolicy: v.intersect([
          AutoExportPolicySchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the type of updated objects (new, changed, deleted) that will be automatically exported from your file system to the linked S3 bucket.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "<p>The configuration for an Amazon S3 data repository linked to an Amazon FSx for Lustre file system with a data repository association. The configuration consists of an <code>AutoImportPolicy</code> that defines which file events on the data repository are automatically imported to the file system and an <code>AutoExportPolicy</code> that defines which file events on the file system are automatically exported to the data repository. File events are when files or directories are added, changed, or deleted on the file system or the data repository.</p> <note> <p>Data repository associations on Amazon File Cache don't use <code>S3DataRepositoryConfiguration</code> because they don't support automatic import or automatic export.</p> </note>",
    ),
  ),
  v.metadata({ ref: 'S3DataRepositoryConfiguration' }),
)

export type S3DataRepositoryConfiguration = v.InferOutput<
  typeof S3DataRepositoryConfigurationSchema
>

export const FileCacheIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(fc-[0-9a-f]{8,})$/), v.minCodePoints(11), v.maxCodePoints(21)),
  v.metadata({ ref: 'FileCacheId' }),
)

export type FileCacheId = v.InferOutput<typeof FileCacheIdSchema>

export const SubDirectoriesPathsSchema = v.pipe(
  v.pipe(v.array(NamespaceSchema), v.maxLength(500)),
  v.metadata({ ref: 'SubDirectoriesPaths' }),
)

export type SubDirectoriesPaths = v.InferOutput<typeof SubDirectoriesPathsSchema>

export const NfsVersionSchema = v.pipe(v.literal('NFS3'), v.metadata({ ref: 'NfsVersion' }))

export type NfsVersion = v.InferOutput<typeof NfsVersionSchema>

export const RepositoryDnsIpsSchema = v.pipe(
  v.pipe(v.array(IpAddressSchema), v.maxLength(10)),
  v.metadata({ ref: 'RepositoryDnsIps' }),
)

export type RepositoryDnsIps = v.InferOutput<typeof RepositoryDnsIpsSchema>

export const NFSDataRepositoryConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      Version: v.intersect([
        NfsVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the NFS (Network File System) protocol of the NFS data repository. Currently, the only supported value is <code>NFS3</code>, which indicates that the data repository must support the NFSv3 protocol.',
          ),
        ),
      ]),
      DnsIps: v.optional(
        v.intersect([
          RepositoryDnsIpsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of up to 2 IP addresses of DNS servers used to resolve the NFS file system domain name. The provided IP addresses can either be the IP addresses of a DNS forwarder or resolver that the customer manages and runs inside the customer VPC, or the IP addresses of the on-premises DNS servers.',
            ),
          ),
        ]),
      ),
      AutoExportPolicy: v.optional(
        v.intersect([
          AutoExportPolicySchema,
          v.pipe(v.any(), v.description('This parameter is not supported for Amazon File Cache.')),
        ]),
      ),
    }),
    v.description(
      'The configuration for a data repository association that links an Amazon File Cache resource to an NFS data repository.',
    ),
  ),
  v.metadata({ ref: 'NFSDataRepositoryConfiguration' }),
)

export type NFSDataRepositoryConfiguration = v.InferOutput<
  typeof NFSDataRepositoryConfigurationSchema
>

export const DataRepositoryAssociationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AssociationId: v.intersect([
          DataRepositoryAssociationIdSchema,
          v.pipe(
            v.any(),
            v.description('The system-generated, unique ID of the data repository association.'),
          ),
        ]),
        ResourceARN: ResourceARNSchema,
        FileSystemId: FileSystemIdSchema,
        Lifecycle: v.intersect([
          DataRepositoryLifecycleSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Describes the state of a data repository association. The lifecycle can have the following values:</p> <ul> <li> <p> <code>CREATING</code> - The data repository association between the file system or cache and the data repository is being created. The data repository is unavailable.</p> </li> <li> <p> <code>AVAILABLE</code> - The data repository association is available for use.</p> </li> <li> <p> <code>MISCONFIGURED</code> - The data repository association is misconfigured. Until the configuration is corrected, automatic import and automatic export will not work (only for Amazon FSx for Lustre).</p> </li> <li> <p> <code>UPDATING</code> - The data repository association is undergoing a customer initiated update that might affect its availability.</p> </li> <li> <p> <code>DELETING</code> - The data repository association is undergoing a customer initiated deletion.</p> </li> <li> <p> <code>FAILED</code> - The data repository association is in a terminal state that cannot be recovered.</p> </li> </ul>',
            ),
          ),
        ]),
        FailureDetails: DataRepositoryFailureDetailsSchema,
        FileSystemPath: v.intersect([
          NamespaceSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A path on the Amazon FSx for Lustre file system that points to a high-level directory (such as <code>/ns1/</code>) or subdirectory (such as <code>/ns1/subdir/</code>) that will be mapped 1-1 with <code>DataRepositoryPath</code>. The leading forward slash in the name is required. Two data repository associations cannot have overlapping file system paths. For example, if a data repository is associated with file system path <code>/ns1/</code>, then you cannot link another data repository with file system path <code>/ns1/ns2</code>.</p> <p>This path specifies where in your file system files will be exported from or imported to. This file system directory can be linked to only one Amazon S3 bucket, and no other S3 bucket can be linked to the directory.</p> <note> <p>If you specify only a forward slash (<code>/</code>) as the file system path, you can link only one data repository to the file system. You can only specify "/" as the file system path for the first data repository associated with a file system.</p> </note>',
            ),
          ),
        ]),
        DataRepositoryPath: v.intersect([
          ArchivePathSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The path to the data repository that will be linked to the cache or file system.</p> <ul> <li> <p>For Amazon File Cache, the path can be an NFS data repository that will be linked to the cache. The path can be in one of two formats:</p> <ul> <li> <p>If you are not using the <code>DataRepositorySubdirectories</code> parameter, the path is to an NFS Export directory (or one of its subdirectories) in the format <code>nsf://nfs-domain-name/exportpath</code>. You can therefore link a single NFS Export to a single data repository association.</p> </li> <li> <p>If you are using the <code>DataRepositorySubdirectories</code> parameter, the path is the domain name of the NFS file system in the format <code>nfs://filer-domain-name</code>, which indicates the root of the subdirectories specified with the <code>DataRepositorySubdirectories</code> parameter.</p> </li> </ul> </li> <li> <p>For Amazon File Cache, the path can be an S3 bucket or prefix in the format <code>s3://myBucket/myPrefix/</code>.</p> </li> <li> <p>For Amazon FSx for Lustre, the path can be an S3 bucket or prefix in the format <code>s3://myBucket/myPrefix/</code>.</p> </li> </ul>',
            ),
          ),
        ]),
        BatchImportMetaDataOnCreate: v.intersect([
          BatchImportMetaDataOnCreateSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A boolean flag indicating whether an import data repository task to import metadata should run after the data repository association is created. The task runs if this flag is set to <code>true</code>.</p> <note> <p> <code>BatchImportMetaDataOnCreate</code> is not supported for data repositories linked to an Amazon File Cache resource.</p> </note>',
            ),
          ),
        ]),
        ImportedFileChunkSize: v.intersect([
          MegabytesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>For files imported from a data repository, this value determines the stripe count and maximum amount of data per file (in MiB) stored on a single physical disk. The maximum number of disks that a single file can be striped across is limited by the total number of disks that make up the file system or cache.</p> <p>The default chunk size is 1,024 MiB (1 GiB) and can go as high as 512,000 MiB (500 GiB). Amazon S3 objects have a maximum size of 5 TB.</p>',
            ),
          ),
        ]),
        S3: v.intersect([
          S3DataRepositoryConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The configuration for an Amazon S3 data repository linked to an Amazon FSx for Lustre file system with a data repository association.',
            ),
          ),
        ]),
        Tags: TagsSchema,
        CreationTime: CreationTimeSchema,
        FileCacheId: v.intersect([
          FileCacheIdSchema,
          v.pipe(
            v.any(),
            v.description('The globally unique ID of the Amazon File Cache resource.'),
          ),
        ]),
        FileCachePath: v.intersect([
          NamespaceSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A path on the Amazon File Cache that points to a high-level directory (such as <code>/ns1/</code>) or subdirectory (such as <code>/ns1/subdir/</code>) that will be mapped 1-1 with <code>DataRepositoryPath</code>. The leading forward slash in the path is required. Two data repository associations cannot have overlapping cache paths. For example, if a data repository is associated with cache path <code>/ns1/</code>, then you cannot link another data repository with cache path <code>/ns1/ns2</code>.</p> <p>This path specifies the directory in your cache where files will be exported from. This cache directory can be linked to only one data repository (S3 or NFS) and no other data repository can be linked to the directory.</p> <note> <p>The cache path can only be set to root (/) on an NFS DRA when <code>DataRepositorySubdirectories</code> is specified. If you specify root (/) as the cache path, you can create only one DRA on the cache.</p> <p>The cache path cannot be set to root (/) for an S3 DRA.</p> </note>',
            ),
          ),
        ]),
        DataRepositorySubdirectories: v.intersect([
          SubDirectoriesPathsSchema,
          v.pipe(
            v.any(),
            v.description(
              'For Amazon File Cache, a list of NFS Exports that will be linked with an NFS data repository association. All the subdirectories must be on a single NFS file system. The Export paths are in the format <code>/exportpath1</code>. To use this parameter, you must configure <code>DataRepositoryPath</code> as the domain name of the NFS file system. The NFS file system domain name in effect is the root of the subdirectories. Note that <code>DataRepositorySubdirectories</code> is not supported for S3 data repositories.',
            ),
          ),
        ]),
        NFS: v.intersect([
          NFSDataRepositoryConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The configuration for an NFS data repository linked to an Amazon File Cache resource with a data repository association.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The configuration of a data repository association that links an Amazon FSx for Lustre file system to an Amazon S3 bucket or an Amazon File Cache resource to an Amazon S3 bucket or an NFS file system. The data repository association configuration object is returned in the response of the following operations:</p> <ul> <li> <p> <code>CreateDataRepositoryAssociation</code> </p> </li> <li> <p> <code>UpdateDataRepositoryAssociation</code> </p> </li> <li> <p> <code>DescribeDataRepositoryAssociations</code> </p> </li> </ul> <p>Data repository associations are supported on Amazon File Cache resources and all Amazon FSx for Lustre file systems excluding <code>Scratch_1</code> deployment types.</p>',
    ),
  ),
  v.metadata({ ref: 'DataRepositoryAssociation' }),
)

export type DataRepositoryAssociation = v.InferOutput<typeof DataRepositoryAssociationSchema>

export const CreateDataRepositoryAssociationResponseSchema = v.pipe(
  v.partial(
    v.object({
      Association: v.intersect([
        DataRepositoryAssociationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The response object returned after the data repository association is created.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateDataRepositoryAssociationResponse' }),
)

export type CreateDataRepositoryAssociationResponse = v.InferOutput<
  typeof CreateDataRepositoryAssociationResponseSchema
>

export const CreateDataRepositoryAssociationRequestSchema = v.pipe(
  v.object({
    FileSystemId: FileSystemIdSchema,
    FileSystemPath: v.optional(
      v.intersect([
        NamespaceSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A path on the file system that points to a high-level directory (such as <code>/ns1/</code>) or subdirectory (such as <code>/ns1/subdir/</code>) that will be mapped 1-1 with <code>DataRepositoryPath</code>. The leading forward slash in the name is required. Two data repository associations cannot have overlapping file system paths. For example, if a data repository is associated with file system path <code>/ns1/</code>, then you cannot link another data repository with file system path <code>/ns1/ns2</code>.</p> <p>This path specifies where in your file system files will be exported from or imported to. This file system directory can be linked to only one Amazon S3 bucket, and no other S3 bucket can be linked to the directory.</p> <note> <p>If you specify only a forward slash (<code>/</code>) as the file system path, you can link only one data repository to the file system. You can only specify "/" as the file system path for the first data repository associated with a file system.</p> </note>',
          ),
        ),
      ]),
    ),
    DataRepositoryPath: v.intersect([
      ArchivePathSchema,
      v.pipe(
        v.any(),
        v.description(
          'The path to the Amazon S3 data repository that will be linked to the file system. The path can be an S3 bucket or prefix in the format <code>s3://myBucket/myPrefix/</code>. This path specifies where in the S3 data repository files will be imported from or exported to.',
        ),
      ),
    ]),
    BatchImportMetaDataOnCreate: v.optional(
      v.intersect([
        BatchImportMetaDataOnCreateSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set to <code>true</code> to run an import data repository task to import metadata from the data repository to the file system after the data repository association is created. Default is <code>false</code>.',
          ),
        ),
      ]),
    ),
    ImportedFileChunkSize: v.optional(
      v.intersect([
        MegabytesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For files imported from a data repository, this value determines the stripe count and maximum amount of data per file (in MiB) stored on a single physical disk. The maximum number of disks that a single file can be striped across is limited by the total number of disks that make up the file system.</p> <p>The default chunk size is 1,024 MiB (1 GiB) and can go as high as 512,000 MiB (500 GiB). Amazon S3 objects have a maximum size of 5 TB.</p>',
          ),
        ),
      ]),
    ),
    S3: v.optional(
      v.intersect([
        S3DataRepositoryConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration for an Amazon S3 data repository linked to an Amazon FSx Lustre file system with a data repository association. The configuration defines which file events (new, changed, or deleted files or directories) are automatically imported from the linked data repository to the file system or automatically exported from the file system to the data repository.',
          ),
        ),
      ]),
    ),
    ClientRequestToken: v.optional(ClientRequestTokenSchema),
    Tags: v.optional(TagsSchema),
  }),
  v.metadata({ ref: 'CreateDataRepositoryAssociationRequest' }),
)

export type CreateDataRepositoryAssociationRequest = v.InferOutput<
  typeof CreateDataRepositoryAssociationRequestSchema
>

export const DataRepositoryTaskTypeSchema = v.pipe(
  v.picklist([
    'EXPORT_TO_REPOSITORY',
    'IMPORT_METADATA_FROM_REPOSITORY',
    'RELEASE_DATA_FROM_FILESYSTEM',
    'AUTO_RELEASE_DATA',
  ]),
  v.metadata({ ref: 'DataRepositoryTaskType' }),
)

export type DataRepositoryTaskType = v.InferOutput<typeof DataRepositoryTaskTypeSchema>

export const StartTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'StartTime' }),
)

export type StartTime = v.InferOutput<typeof StartTimeSchema>

export const EndTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'EndTime' }),
)

export type EndTime = v.InferOutput<typeof EndTimeSchema>

export const DataRepositoryTaskPathSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[^\u0000\u0085\u2028\u2029\r\n]{0,4096}$/),
    v.minCodePoints(0),
    v.maxCodePoints(4096),
  ),
  v.metadata({ ref: 'DataRepositoryTaskPath' }),
)

export type DataRepositoryTaskPath = v.InferOutput<typeof DataRepositoryTaskPathSchema>

export const DataRepositoryTaskPathsSchema = v.pipe(
  v.pipe(v.array(DataRepositoryTaskPathSchema), v.maxLength(100)),
  v.metadata({ ref: 'DataRepositoryTaskPaths' }),
)

export type DataRepositoryTaskPaths = v.InferOutput<typeof DataRepositoryTaskPathsSchema>

export const DataRepositoryTaskFailureDetailsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ Message: ErrorMessageSchema })),
    v.description(
      'Provides information about why a data repository task failed. Only populated when the task <code>Lifecycle</code> is set to <code>FAILED</code>.',
    ),
  ),
  v.metadata({ ref: 'DataRepositoryTaskFailureDetails' }),
)

export type DataRepositoryTaskFailureDetails = v.InferOutput<
  typeof DataRepositoryTaskFailureDetailsSchema
>

export const TotalCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'TotalCount' }),
)

export type TotalCount = v.InferOutput<typeof TotalCountSchema>

export const SucceededCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'SucceededCount' }),
)

export type SucceededCount = v.InferOutput<typeof SucceededCountSchema>

export const FailedCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'FailedCount' }),
)

export type FailedCount = v.InferOutput<typeof FailedCountSchema>

export const LastUpdatedTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'LastUpdatedTime' }),
)

export type LastUpdatedTime = v.InferOutput<typeof LastUpdatedTimeSchema>

export const ReleasedCapacitySchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'ReleasedCapacity' }),
)

export type ReleasedCapacity = v.InferOutput<typeof ReleasedCapacitySchema>

export const DataRepositoryTaskStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TotalCount: v.intersect([
          TotalCountSchema,
          v.pipe(
            v.any(),
            v.description(
              'The total number of files that the task will process. While a task is executing, the sum of <code>SucceededCount</code> plus <code>FailedCount</code> may not equal <code>TotalCount</code>. When the task is complete, <code>TotalCount</code> equals the sum of <code>SucceededCount</code> plus <code>FailedCount</code>.',
            ),
          ),
        ]),
        SucceededCount: v.intersect([
          SucceededCountSchema,
          v.pipe(
            v.any(),
            v.description(
              'A running total of the number of files that the task has successfully processed.',
            ),
          ),
        ]),
        FailedCount: v.intersect([
          FailedCountSchema,
          v.pipe(
            v.any(),
            v.description(
              'A running total of the number of files that the task failed to process.',
            ),
          ),
        ]),
        LastUpdatedTime: v.intersect([
          LastUpdatedTimeSchema,
          v.pipe(v.any(), v.description('The time at which the task status was last updated.')),
        ]),
        ReleasedCapacity: v.intersect([
          ReleasedCapacitySchema,
          v.pipe(
            v.any(),
            v.description(
              'The total amount of data, in GiB, released by an Amazon File Cache AUTO_RELEASE_DATA task that automatically releases files from the cache.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides the task status showing a running total of the total number of files to be processed, the number successfully processed, and the number of files the task failed to process.',
    ),
  ),
  v.metadata({ ref: 'DataRepositoryTaskStatus' }),
)

export type DataRepositoryTaskStatus = v.InferOutput<typeof DataRepositoryTaskStatusSchema>

export const ReportFormatSchema = v.pipe(
  v.literal('REPORT_CSV_20191124'),
  v.metadata({ ref: 'ReportFormat' }),
)

export type ReportFormat = v.InferOutput<typeof ReportFormatSchema>

export const ReportScopeSchema = v.pipe(
  v.literal('FAILED_FILES_ONLY'),
  v.metadata({ ref: 'ReportScope' }),
)

export type ReportScope = v.InferOutput<typeof ReportScopeSchema>

export const CompletionReportSchema = v.pipe(
  v.pipe(
    v.object({
      Enabled: v.intersect([
        FlagSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set <code>Enabled</code> to <code>True</code> to generate a <code>CompletionReport</code> when the task completes. If set to <code>true</code>, then you need to provide a report <code>Scope</code>, <code>Path</code>, and <code>Format</code>. Set <code>Enabled</code> to <code>False</code> if you do not want a <code>CompletionReport</code> generated when the task completes.',
          ),
        ),
      ]),
      Path: v.optional(
        v.intersect([
          ArchivePathSchema,
          v.pipe(
            v.any(),
            v.description(
              'Required if <code>Enabled</code> is set to <code>true</code>. Specifies the location of the report on the file system\'s linked S3 data repository. An absolute path that defines where the completion report will be stored in the destination location. The <code>Path</code> you provide must be located within the file system’s ExportPath. An example <code>Path</code> value is "s3://myBucket/myExportPath/optionalPrefix". The report provides the following information for each file in the report: FilePath, FileStatus, and ErrorCode.',
            ),
          ),
        ]),
      ),
      Format: v.optional(
        v.intersect([
          ReportFormatSchema,
          v.pipe(
            v.any(),
            v.description(
              'Required if <code>Enabled</code> is set to <code>true</code>. Specifies the format of the <code>CompletionReport</code>. <code>REPORT_CSV_20191124</code> is the only format currently supported. When <code>Format</code> is set to <code>REPORT_CSV_20191124</code>, the <code>CompletionReport</code> is provided in CSV format, and is delivered to <code>{path}/task-{id}/failures.csv</code>. ',
            ),
          ),
        ]),
      ),
      Scope: v.optional(
        v.intersect([
          ReportScopeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Required if <code>Enabled</code> is set to <code>true</code>. Specifies the scope of the <code>CompletionReport</code>; <code>FAILED_FILES_ONLY</code> is the only scope currently supported. When <code>Scope</code> is set to <code>FAILED_FILES_ONLY</code>, the <code>CompletionReport</code> only contains information about files that the data repository task failed to process.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      "Provides a report detailing the data repository task results of the files processed that match the criteria specified in the report <code>Scope</code> parameter. FSx delivers the report to the file system's linked data repository in Amazon S3, using the path specified in the report <code>Path</code> parameter. You can specify whether or not a report gets generated for a task using the <code>Enabled</code> parameter.",
    ),
  ),
  v.metadata({ ref: 'CompletionReport' }),
)

export type CompletionReport = v.InferOutput<typeof CompletionReportSchema>

export const CapacityToReleaseSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
  v.metadata({ ref: 'CapacityToRelease' }),
)

export type CapacityToRelease = v.InferOutput<typeof CapacityToReleaseSchema>

export const DataRepositoryTaskSchema = v.pipe(
  v.pipe(
    v.object({
      TaskId: v.intersect([
        TaskIdSchema,
        v.pipe(
          v.any(),
          v.description('The system-generated, unique 17-digit ID of the data repository task.'),
        ),
      ]),
      Lifecycle: v.intersect([
        DataRepositoryTaskLifecycleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The lifecycle status of the data repository task, as follows:</p> <ul> <li> <p> <code>PENDING</code> - The task has not started.</p> </li> <li> <p> <code>EXECUTING</code> - The task is in process.</p> </li> <li> <p> <code>FAILED</code> - The task was not able to be completed. For example, there may be files the task failed to process. The <a>DataRepositoryTaskFailureDetails</a> property provides more information about task failures.</p> </li> <li> <p> <code>SUCCEEDED</code> - The task has completed successfully.</p> </li> <li> <p> <code>CANCELED</code> - The task was canceled and it did not complete.</p> </li> <li> <p> <code>CANCELING</code> - The task is in process of being canceled.</p> </li> </ul> <note> <p>You cannot delete an FSx for Lustre file system if there are data repository tasks for the file system in the <code>PENDING</code> or <code>EXECUTING</code> states. Please retry when the data repository task is finished (with a status of <code>CANCELED</code>, <code>SUCCEEDED</code>, or <code>FAILED</code>). You can use the DescribeDataRepositoryTask action to monitor the task status. Contact the FSx team if you need to delete your file system immediately.</p> </note>',
          ),
        ),
      ]),
      Type: v.intersect([
        DataRepositoryTaskTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of data repository task.</p> <ul> <li> <p> <code>EXPORT_TO_REPOSITORY</code> tasks export from your Amazon FSx for Lustre file system to a linked data repository.</p> </li> <li> <p> <code>IMPORT_METADATA_FROM_REPOSITORY</code> tasks import metadata changes from a linked S3 bucket to your Amazon FSx for Lustre file system.</p> </li> <li> <p> <code>AUTO_RELEASE_DATA</code> tasks automatically release files from an Amazon File Cache resource.</p> </li> <li> <p> <code>RELEASE_DATA_FROM_FILESYSTEM</code> tasks are not supported.</p> </li> </ul>',
          ),
        ),
      ]),
      CreationTime: CreationTimeSchema,
      StartTime: v.optional(
        v.intersect([
          StartTimeSchema,
          v.pipe(v.any(), v.description('The time the system began processing the task.')),
        ]),
      ),
      EndTime: v.optional(
        v.intersect([
          EndTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time the system completed processing the task, populated after the task is complete.',
            ),
          ),
        ]),
      ),
      ResourceARN: v.optional(ResourceARNSchema),
      Tags: v.optional(TagsSchema),
      FileSystemId: v.optional(
        v.intersect([
          FileSystemIdSchema,
          v.pipe(v.any(), v.description('The globally unique ID of the file system.')),
        ]),
      ),
      Paths: v.optional(
        v.intersect([
          DataRepositoryTaskPathsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An array of paths that specify the data for the data repository task to process. For example, in an EXPORT_TO_REPOSITORY task, the paths specify which data to export to the linked data repository.</p> <p>(Default) If <code>Paths</code> is not specified, Amazon FSx uses the file system root directory.</p>',
            ),
          ),
        ]),
      ),
      FailureDetails: v.optional(
        v.intersect([
          DataRepositoryTaskFailureDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Failure message describing why the task failed, it is populated only when <code>Lifecycle</code> is set to <code>FAILED</code>.',
            ),
          ),
        ]),
      ),
      Status: v.optional(
        v.intersect([
          DataRepositoryTaskStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides the status of the number of files that the task has processed successfully and failed to process.',
            ),
          ),
        ]),
      ),
      Report: v.optional(CompletionReportSchema),
      CapacityToRelease: v.optional(
        v.intersect([
          CapacityToReleaseSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the amount of data to release, in GiB, by an Amazon File Cache AUTO_RELEASE_DATA task that automatically releases files from the cache.',
            ),
          ),
        ]),
      ),
      FileCacheId: v.optional(
        v.intersect([
          FileCacheIdSchema,
          v.pipe(v.any(), v.description('The system-generated, unique ID of the cache.')),
        ]),
      ),
    }),
    v.description(
      'A description of the data repository task. You use data repository tasks to perform bulk transfer operations between an Amazon FSx for Lustre file system and a linked data repository. An Amazon File Cache resource uses a task to automatically release files from the cache.',
    ),
  ),
  v.metadata({ ref: 'DataRepositoryTask' }),
)

export type DataRepositoryTask = v.InferOutput<typeof DataRepositoryTaskSchema>

export const CreateDataRepositoryTaskResponseSchema = v.pipe(
  v.partial(
    v.object({
      DataRepositoryTask: v.intersect([
        DataRepositoryTaskSchema,
        v.pipe(
          v.any(),
          v.description('The description of the data repository task that you just created.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateDataRepositoryTaskResponse' }),
)

export type CreateDataRepositoryTaskResponse = v.InferOutput<
  typeof CreateDataRepositoryTaskResponseSchema
>

export const CreateDataRepositoryTaskRequestSchema = v.pipe(
  v.object({
    Type: v.intersect([
      DataRepositoryTaskTypeSchema,
      v.pipe(v.any(), v.description('Specifies the type of data repository task to create.')),
    ]),
    Paths: v.optional(
      v.intersect([
        DataRepositoryTaskPathsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A list of paths for the data repository task to use when the task is processed. If a path that you provide isn't valid, the task fails.</p> <ul> <li> <p>For export tasks, the list contains paths on the Amazon FSx file system from which the files are exported to the Amazon S3 bucket. The default path is the file system root directory. The paths you provide need to be relative to the mount point of the file system. If the mount point is <code>/mnt/fsx</code> and <code>/mnt/fsx/path1</code> is a directory or file on the file system you want to export, then the path to provide is <code>path1</code>.</p> </li> <li> <p>For import tasks, the list contains paths in the Amazon S3 bucket from which POSIX metadata changes are imported to the Amazon FSx file system. The path can be an S3 bucket or prefix in the format <code>s3://myBucket/myPrefix</code> (where <code>myPrefix</code> is optional).</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    FileSystemId: FileSystemIdSchema,
    Report: v.intersect([
      CompletionReportSchema,
      v.pipe(
        v.any(),
        v.description(
          'Defines whether or not Amazon FSx provides a CompletionReport once the task has completed. A CompletionReport provides a detailed report on the files that Amazon FSx processed that meet the criteria specified by the <code>Scope</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/task-completion-report.html">Working with Task Completion Reports</a>.',
        ),
      ),
    ]),
    ClientRequestToken: v.optional(ClientRequestTokenSchema),
    Tags: v.optional(TagsSchema),
    CapacityToRelease: v.optional(
      v.intersect([
        CapacityToReleaseSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the amount of data to release, in GiB, by an Amazon File Cache <code>AUTO_RELEASE_DATA</code> task that automatically releases files from the cache.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateDataRepositoryTaskRequest' }),
)

export type CreateDataRepositoryTaskRequest = v.InferOutput<
  typeof CreateDataRepositoryTaskRequestSchema
>

export const DataRepositoryTaskExecutingSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DataRepositoryTaskExecuting' }),
)

export type DataRepositoryTaskExecuting = v.InferOutput<typeof DataRepositoryTaskExecutingSchema>

export const FileCacheTypeSchema = v.pipe(v.literal('LUSTRE'), v.metadata({ ref: 'FileCacheType' }))

export type FileCacheType = v.InferOutput<typeof FileCacheTypeSchema>

export const FileCacheLifecycleSchema = v.pipe(
  v.picklist(['AVAILABLE', 'CREATING', 'DELETING', 'UPDATING', 'FAILED']),
  v.metadata({ ref: 'FileCacheLifecycle' }),
)

export type FileCacheLifecycle = v.InferOutput<typeof FileCacheLifecycleSchema>

export const FileCacheFailureDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Message: v.intersect([
          ErrorMessageSchema,
          v.pipe(v.any(), v.description('A message describing any failures that occurred.')),
        ]),
      }),
    ),
    v.description('A structure providing details of any failures that occurred.'),
  ),
  v.metadata({ ref: 'FileCacheFailureDetails' }),
)

export type FileCacheFailureDetails = v.InferOutput<typeof FileCacheFailureDetailsSchema>

export const CopyTagsToDataRepositoryAssociationsSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'CopyTagsToDataRepositoryAssociations' }),
)

export type CopyTagsToDataRepositoryAssociations = v.InferOutput<
  typeof CopyTagsToDataRepositoryAssociationsSchema
>

export const FileCacheLustreDeploymentTypeSchema = v.pipe(
  v.literal('CACHE_1'),
  v.metadata({ ref: 'FileCacheLustreDeploymentType' }),
)

export type FileCacheLustreDeploymentType = v.InferOutput<
  typeof FileCacheLustreDeploymentTypeSchema
>

export const MetadataStorageCapacitySchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
  v.metadata({ ref: 'MetadataStorageCapacity' }),
)

export type MetadataStorageCapacity = v.InferOutput<typeof MetadataStorageCapacitySchema>

export const FileCacheLustreMetadataConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      StorageCapacity: v.intersect([
        MetadataStorageCapacitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The storage capacity of the Lustre MDT (Metadata Target) storage volume in gibibytes (GiB). The only supported value is <code>2400</code> GiB.',
          ),
        ),
      ]),
    }),
    v.description(
      'The configuration for a Lustre MDT (Metadata Target) storage volume. The metadata on Amazon File Cache is managed by a Lustre Metadata Server (MDS) while the actual metadata is persisted on an MDT.',
    ),
  ),
  v.metadata({ ref: 'FileCacheLustreMetadataConfiguration' }),
)

export type FileCacheLustreMetadataConfiguration = v.InferOutput<
  typeof FileCacheLustreMetadataConfigurationSchema
>

export const FileCacheLustreConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PerUnitStorageThroughput: v.intersect([
          PerUnitStorageThroughputSchema,
          v.pipe(
            v.any(),
            v.description(
              'Per unit storage throughput represents the megabytes per second of read or write throughput per 1 tebibyte of storage provisioned. Cache throughput capacity is equal to Storage capacity (TiB) * PerUnitStorageThroughput (MB/s/TiB). The only supported value is <code>1000</code>.',
            ),
          ),
        ]),
        DeploymentType: v.intersect([
          FileCacheLustreDeploymentTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The deployment type of the Amazon File Cache resource, which must be <code>CACHE_1</code>.',
            ),
          ),
        ]),
        MountName: v.intersect([
          LustreFileSystemMountNameSchema,
          v.pipe(
            v.any(),
            v.description(
              "You use the <code>MountName</code> value when mounting the cache. If you pass a cache ID to the <code>DescribeFileCaches</code> operation, it returns the the <code>MountName</code> value as part of the cache's description.",
            ),
          ),
        ]),
        WeeklyMaintenanceStartTime: WeeklyTimeSchema,
        MetadataConfiguration: v.intersect([
          FileCacheLustreMetadataConfigurationSchema,
          v.pipe(
            v.any(),
            v.description('The configuration for a Lustre MDT (Metadata Target) storage volume.'),
          ),
        ]),
        LogConfiguration: v.intersect([
          LustreLogConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The configuration for Lustre logging used to write the enabled logging events for your Amazon File Cache resource to Amazon CloudWatch Logs.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The configuration for the Amazon File Cache resource.'),
  ),
  v.metadata({ ref: 'FileCacheLustreConfiguration' }),
)

export type FileCacheLustreConfiguration = v.InferOutput<typeof FileCacheLustreConfigurationSchema>

export const DataRepositoryAssociationIdsSchema = v.pipe(
  v.pipe(v.array(DataRepositoryAssociationIdSchema), v.maxLength(50)),
  v.metadata({ ref: 'DataRepositoryAssociationIds' }),
)

export type DataRepositoryAssociationIds = v.InferOutput<typeof DataRepositoryAssociationIdsSchema>

export const FileCacheCreatingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OwnerId: AWSAccountIdSchema,
        CreationTime: CreationTimeSchema,
        FileCacheId: v.intersect([
          FileCacheIdSchema,
          v.pipe(v.any(), v.description('The system-generated, unique ID of the cache.')),
        ]),
        FileCacheType: v.intersect([
          FileCacheTypeSchema,
          v.pipe(v.any(), v.description('The type of cache, which must be <code>LUSTRE</code>.')),
        ]),
        FileCacheTypeVersion: v.intersect([
          FileSystemTypeVersionSchema,
          v.pipe(
            v.any(),
            v.description('The Lustre version of the cache, which must be <code>2.12</code>.'),
          ),
        ]),
        Lifecycle: v.intersect([
          FileCacheLifecycleSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The lifecycle status of the cache. The following are the possible values and what they mean:</p> <ul> <li> <p> <code>AVAILABLE</code> - The cache is in a healthy state, and is reachable and available for use.</p> </li> <li> <p> <code>CREATING</code> - The new cache is being created.</p> </li> <li> <p> <code>DELETING</code> - An existing cache is being deleted.</p> </li> <li> <p> <code>UPDATING</code> - The cache is undergoing a customer-initiated update.</p> </li> <li> <p> <code>FAILED</code> - An existing cache has experienced an unrecoverable failure. When creating a new cache, the cache was unable to be created.</p> </li> </ul>',
            ),
          ),
        ]),
        FailureDetails: v.intersect([
          FileCacheFailureDetailsSchema,
          v.pipe(
            v.any(),
            v.description('A structure providing details of any failures that occurred.'),
          ),
        ]),
        StorageCapacity: v.intersect([
          StorageCapacitySchema,
          v.pipe(v.any(), v.description('The storage capacity of the cache in gibibytes (GiB).')),
        ]),
        VpcId: VpcIdSchema,
        SubnetIds: SubnetIdsSchema,
        NetworkInterfaceIds: NetworkInterfaceIdsSchema,
        DNSName: v.intersect([
          DNSNameSchema,
          v.pipe(v.any(), v.description('The Domain Name System (DNS) name for the cache.')),
        ]),
        KmsKeyId: v.intersect([
          KmsKeyIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the ID of the Key Management Service (KMS) key to use for encrypting data on an Amazon File Cache. If a <code>KmsKeyId</code> isn\'t specified, the Amazon FSx-managed KMS key for your account is used. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_Encrypt.html">Encrypt</a> in the <i>Key Management Service API Reference</i>.',
            ),
          ),
        ]),
        ResourceARN: ResourceARNSchema,
        Tags: TagsSchema,
        CopyTagsToDataRepositoryAssociations: v.intersect([
          CopyTagsToDataRepositoryAssociationsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A boolean flag indicating whether tags for the cache should be copied to data repository associations.',
            ),
          ),
        ]),
        LustreConfiguration: v.intersect([
          FileCacheLustreConfigurationSchema,
          v.pipe(v.any(), v.description('The configuration for the Amazon File Cache resource.')),
        ]),
        DataRepositoryAssociationIds: v.intersect([
          DataRepositoryAssociationIdsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of IDs of data repository associations that are associated with this cache.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The response object for the Amazon File Cache resource being created in the <code>CreateFileCache</code> operation.',
    ),
  ),
  v.metadata({ ref: 'FileCacheCreating' }),
)

export type FileCacheCreating = v.InferOutput<typeof FileCacheCreatingSchema>

export const CreateFileCacheResponseSchema = v.pipe(
  v.partial(
    v.object({
      FileCache: v.intersect([
        FileCacheCreatingSchema,
        v.pipe(v.any(), v.description('A description of the cache that was created.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateFileCacheResponse' }),
)

export type CreateFileCacheResponse = v.InferOutput<typeof CreateFileCacheResponseSchema>

export const SecurityGroupIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^(sg-[0-9a-f]{8,})$/), v.minCodePoints(11), v.maxCodePoints(20)),
    v.description(
      'The ID of your Amazon EC2 security group. This ID is used to control network access to the endpoint that Amazon FSx creates on your behalf in each subnet. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-network-security.html">Amazon EC2 Security groups for Linux instances</a> in the <i>Amazon EC2 User Guide</i>.',
    ),
  ),
  v.metadata({ ref: 'SecurityGroupId' }),
)

export type SecurityGroupId = v.InferOutput<typeof SecurityGroupIdSchema>

export const SecurityGroupIdsSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(SecurityGroupIdSchema), v.maxLength(50)),
    v.description(
      "A list of IDs specifying the security groups to apply to all network interfaces created for file system access. This list isn't returned in later requests to describe the file system.",
    ),
  ),
  v.metadata({ ref: 'SecurityGroupIds' }),
)

export type SecurityGroupIds = v.InferOutput<typeof SecurityGroupIdsSchema>

export const CreateFileCacheLustreConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      PerUnitStorageThroughput: v.intersect([
        PerUnitStorageThroughputSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provisions the amount of read and write throughput for each 1 tebibyte (TiB) of cache storage capacity, in MB/s/TiB. The only supported value is <code>1000</code>.',
          ),
        ),
      ]),
      DeploymentType: v.intersect([
        FileCacheLustreDeploymentTypeSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the cache deployment type, which must be <code>CACHE_1</code>.'),
        ),
      ]),
      WeeklyMaintenanceStartTime: v.optional(WeeklyTimeSchema),
      MetadataConfiguration: v.intersect([
        FileCacheLustreMetadataConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The configuration for a Lustre MDT (Metadata Target) storage volume.'),
        ),
      ]),
    }),
    v.description('The Amazon File Cache configuration for the cache that you are creating.'),
  ),
  v.metadata({ ref: 'CreateFileCacheLustreConfiguration' }),
)

export type CreateFileCacheLustreConfiguration = v.InferOutput<
  typeof CreateFileCacheLustreConfigurationSchema
>

export const FileCacheNFSConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      Version: v.intersect([
        NfsVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the NFS (Network File System) protocol of the NFS data repository. The only supported value is <code>NFS3</code>, which indicates that the data repository must support the NFSv3 protocol.',
          ),
        ),
      ]),
      DnsIps: v.optional(
        v.intersect([
          RepositoryDnsIpsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of up to 2 IP addresses of DNS servers used to resolve the NFS file system domain name. The provided IP addresses can either be the IP addresses of a DNS forwarder or resolver that the customer manages and runs inside the customer VPC, or the IP addresses of the on-premises DNS servers.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'The configuration for an NFS data repository association (DRA) created during the creation of the Amazon File Cache resource.',
    ),
  ),
  v.metadata({ ref: 'FileCacheNFSConfiguration' }),
)

export type FileCacheNFSConfiguration = v.InferOutput<typeof FileCacheNFSConfigurationSchema>

export const FileCacheDataRepositoryAssociationSchema = v.pipe(
  v.pipe(
    v.object({
      FileCachePath: v.intersect([
        NamespaceSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A path on the cache that points to a high-level directory (such as <code>/ns1/</code>) or subdirectory (such as <code>/ns1/subdir/</code>) that will be mapped 1-1 with <code>DataRepositoryPath</code>. The leading forward slash in the name is required. Two data repository associations cannot have overlapping cache paths. For example, if a data repository is associated with cache path <code>/ns1/</code>, then you cannot link another data repository with cache path <code>/ns1/ns2</code>.</p> <p>This path specifies where in your cache files will be exported from. This cache directory can be linked to only one data repository, and no data repository other can be linked to the directory.</p> <note> <p>The cache path can only be set to root (/) on an NFS DRA when <code>DataRepositorySubdirectories</code> is specified. If you specify root (/) as the cache path, you can create only one DRA on the cache.</p> <p>The cache path cannot be set to root (/) for an S3 DRA.</p> </note>',
          ),
        ),
      ]),
      DataRepositoryPath: v.intersect([
        ArchivePathSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The path to the S3 or NFS data repository that links to the cache. You must provide one of the following paths:</p> <ul> <li> <p>The path can be an NFS data repository that links to the cache. The path can be in one of two formats:</p> <ul> <li> <p>If you are not using the <code>DataRepositorySubdirectories</code> parameter, the path is to an NFS Export directory (or one of its subdirectories) in the format <code>nsf://nfs-domain-name/exportpath</code>. You can therefore link a single NFS Export to a single data repository association.</p> </li> <li> <p>If you are using the <code>DataRepositorySubdirectories</code> parameter, the path is the domain name of the NFS file system in the format <code>nfs://filer-domain-name</code>, which indicates the root of the subdirectories specified with the <code>DataRepositorySubdirectories</code> parameter.</p> </li> </ul> </li> <li> <p>The path can be an S3 bucket or prefix in the format <code>s3://myBucket/myPrefix/</code>.</p> </li> </ul>',
          ),
        ),
      ]),
      DataRepositorySubdirectories: v.optional(
        v.intersect([
          SubDirectoriesPathsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of NFS Exports that will be linked with this data repository association. The Export paths are in the format <code>/exportpath1</code>. To use this parameter, you must configure <code>DataRepositoryPath</code> as the domain name of the NFS file system. The NFS file system domain name in effect is the root of the subdirectories. Note that <code>DataRepositorySubdirectories</code> is not supported for S3 data repositories.',
            ),
          ),
        ]),
      ),
      NFS: v.optional(
        v.intersect([
          FileCacheNFSConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The configuration for a data repository association that links an Amazon File Cache resource to an NFS data repository.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>The configuration for a data repository association (DRA) to be created during the Amazon File Cache resource creation. The DRA links the cache to either an Amazon S3 bucket or prefix, or a Network File System (NFS) data repository that supports the NFSv3 protocol.</p> <p>The DRA does not support automatic import or automatic export.</p>',
    ),
  ),
  v.metadata({ ref: 'FileCacheDataRepositoryAssociation' }),
)

export type FileCacheDataRepositoryAssociation = v.InferOutput<
  typeof FileCacheDataRepositoryAssociationSchema
>

export const CreateFileCacheDataRepositoryAssociationsSchema = v.pipe(
  v.pipe(v.array(FileCacheDataRepositoryAssociationSchema), v.maxLength(8)),
  v.metadata({ ref: 'CreateFileCacheDataRepositoryAssociations' }),
)

export type CreateFileCacheDataRepositoryAssociations = v.InferOutput<
  typeof CreateFileCacheDataRepositoryAssociationsSchema
>

export const CreateFileCacheRequestSchema = v.pipe(
  v.object({
    ClientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An idempotency token for resource creation, in a string of up to 63 ASCII characters. This token is automatically filled on your behalf when you use the Command Line Interface (CLI) or an Amazon Web Services SDK.</p> <p>By using the idempotent operation, you can retry a <code>CreateFileCache</code> operation without the risk of creating an extra cache. This approach can be useful when an initial call fails in a way that makes it unclear whether a cache was created. Examples are if a transport level timeout occurred, or your connection was reset. If you use the same client request token and the initial call created a cache, the client receives success as long as the parameters are the same.</p>',
          ),
        ),
      ]),
    ),
    FileCacheType: v.intersect([
      FileCacheTypeSchema,
      v.pipe(
        v.any(),
        v.description("The type of cache that you're creating, which must be <code>LUSTRE</code>."),
      ),
    ]),
    FileCacheTypeVersion: v.intersect([
      FileSystemTypeVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          "Sets the Lustre version for the cache that you're creating, which must be <code>2.12</code>.",
        ),
      ),
    ]),
    StorageCapacity: v.intersect([
      StorageCapacitySchema,
      v.pipe(
        v.any(),
        v.description(
          'The storage capacity of the cache in gibibytes (GiB). Valid values are 1200 GiB, 2400 GiB, and increments of 2400 GiB.',
        ),
      ),
    ]),
    SubnetIds: SubnetIdsSchema,
    SecurityGroupIds: v.optional(
      v.intersect([
        SecurityGroupIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            "A list of IDs specifying the security groups to apply to all network interfaces created for Amazon File Cache access. This list isn't returned in later requests to describe the cache.",
          ),
        ),
      ]),
    ),
    Tags: v.optional(TagsSchema),
    CopyTagsToDataRepositoryAssociations: v.optional(
      v.intersect([
        CopyTagsToDataRepositoryAssociationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A boolean flag indicating whether tags for the cache should be copied to data repository associations. This value defaults to false.',
          ),
        ),
      ]),
    ),
    KmsKeyId: v.optional(
      v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the ID of the Key Management Service (KMS) key to use for encrypting data on an Amazon File Cache. If a <code>KmsKeyId</code> isn\'t specified, the Amazon FSx-managed KMS key for your account is used. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_Encrypt.html">Encrypt</a> in the <i>Key Management Service API Reference</i>.',
          ),
        ),
      ]),
    ),
    LustreConfiguration: v.optional(
      v.intersect([
        CreateFileCacheLustreConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The configuration for the Amazon File Cache resource being created.'),
        ),
      ]),
    ),
    DataRepositoryAssociations: v.optional(
      v.intersect([
        CreateFileCacheDataRepositoryAssociationsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A list of up to 8 configurations for data repository associations (DRAs) to be created during the cache creation. The DRAs link the cache to either an Amazon S3 data repository or a Network File System (NFS) data repository that supports the NFSv3 protocol.</p> <p>The DRA configurations must meet the following requirements:</p> <ul> <li> <p>All configurations on the list must be of the same data repository type, either all S3 or all NFS. A cache can't link to different data repository types at the same time.</p> </li> <li> <p>An NFS DRA must link to an NFS file system that supports the NFSv3 protocol.</p> </li> </ul> <p>DRA automatic import and automatic export is not supported.</p>",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateFileCacheRequest' }),
)

export type CreateFileCacheRequest = v.InferOutput<typeof CreateFileCacheRequestSchema>

export const InvalidNetworkSettingsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidNetworkSettings' }),
)

export type InvalidNetworkSettings = v.InferOutput<typeof InvalidNetworkSettingsSchema>

export const InvalidPerUnitStorageThroughputSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidPerUnitStorageThroughput' }),
)

export type InvalidPerUnitStorageThroughput = v.InferOutput<
  typeof InvalidPerUnitStorageThroughputSchema
>

export const MissingFileCacheConfigurationSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MissingFileCacheConfiguration' }),
)

export type MissingFileCacheConfiguration = v.InferOutput<
  typeof MissingFileCacheConfigurationSchema
>

export const CreateFileSystemResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FileSystem: v.intersect([
          FileSystemSchema,
          v.pipe(v.any(), v.description('The configuration of the file system that was created.')),
        ]),
      }),
    ),
    v.description('The response object returned after the file system is created.'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'CreateFileSystemResponse' }),
)

export type CreateFileSystemResponse = v.InferOutput<typeof CreateFileSystemResponseSchema>

export const DirectoryPasswordSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^.{1,256}$/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'DirectoryPassword' }),
)

export type DirectoryPassword = v.InferOutput<typeof DirectoryPasswordSchema>

export const SelfManagedActiveDirectoryConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      DomainName: v.intersect([
        ActiveDirectoryFullyQualifiedNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The fully qualified domain name of the self-managed AD directory, such as <code>corp.example.com</code>.',
          ),
        ),
      ]),
      OrganizationalUnitDistinguishedName: v.optional(
        v.intersect([
          OrganizationalUnitDistinguishedNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>(Optional) The fully qualified distinguished name of the organizational unit within your self-managed AD directory. Amazon FSx only accepts OU as the direct parent of the file system. An example is <code>OU=FSx,DC=yourdomain,DC=corp,DC=com</code>. To learn more, see <a href="https://tools.ietf.org/html/rfc2253">RFC 2253</a>. If none is provided, the FSx file system is created in the default location of your self-managed AD directory. </p> <important> <p>Only Organizational Unit (OU) objects can be the direct parent of the file system that you\'re creating.</p> </important>',
            ),
          ),
        ]),
      ),
      FileSystemAdministratorsGroup: v.optional(
        v.intersect([
          FileSystemAdministratorsGroupNameSchema,
          v.pipe(
            v.any(),
            v.description(
              "(Optional) The name of the domain group whose members are granted administrative privileges for the file system. Administrative privileges include taking ownership of files and folders, setting audit controls (audit ACLs) on files and folders, and administering the file system remotely by using the FSx Remote PowerShell. The group that you specify must already exist in your domain. If you don't provide one, your AD domain's Domain Admins group is used.",
            ),
          ),
        ]),
      ),
      UserName: v.intersect([
        DirectoryUserNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The user name for the service account on your self-managed AD domain that Amazon FSx will use to join to your AD domain. This account must have the permission to join computers to the domain in the organizational unit provided in <code>OrganizationalUnitDistinguishedName</code>, or in the default location of your AD domain.',
          ),
        ),
      ]),
      Password: v.intersect([
        DirectoryPasswordSchema,
        v.pipe(
          v.any(),
          v.description(
            'The password for the service account on your self-managed AD domain that Amazon FSx will use to join to your AD domain.',
          ),
        ),
      ]),
      DnsIps: v.intersect([
        DnsIpsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of up to three IP addresses of DNS servers or domain controllers in the self-managed AD directory. ',
          ),
        ),
      ]),
    }),
    v.description(
      'The configuration that Amazon FSx uses to join a FSx for Windows File Server file system or an ONTAP storage virtual machine (SVM) to a self-managed (including on-premises) Microsoft Active Directory (AD) directory. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/self-managed-AD.html"> Using Amazon FSx with your self-managed Microsoft Active Directory</a> or <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/managing-svms.html">Managing SVMs</a>.',
    ),
  ),
  v.metadata({ ref: 'SelfManagedActiveDirectoryConfiguration' }),
)

export type SelfManagedActiveDirectoryConfiguration = v.InferOutput<
  typeof SelfManagedActiveDirectoryConfigurationSchema
>

export const WindowsAuditLogCreateConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      FileAccessAuditLogLevel: v.intersect([
        WindowsAccessAuditLogLevelSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Sets which attempt type is logged by Amazon FSx for file and folder accesses.</p> <ul> <li> <p> <code>SUCCESS_ONLY</code> - only successful attempts to access files or folders are logged.</p> </li> <li> <p> <code>FAILURE_ONLY</code> - only failed attempts to access files or folders are logged.</p> </li> <li> <p> <code>SUCCESS_AND_FAILURE</code> - both successful attempts and failed attempts to access files or folders are logged.</p> </li> <li> <p> <code>DISABLED</code> - access auditing of files and folders is turned off.</p> </li> </ul>',
          ),
        ),
      ]),
      FileShareAccessAuditLogLevel: v.intersect([
        WindowsAccessAuditLogLevelSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Sets which attempt type is logged by Amazon FSx for file share accesses.</p> <ul> <li> <p> <code>SUCCESS_ONLY</code> - only successful attempts to access file shares are logged.</p> </li> <li> <p> <code>FAILURE_ONLY</code> - only failed attempts to access file shares are logged.</p> </li> <li> <p> <code>SUCCESS_AND_FAILURE</code> - both successful attempts and failed attempts to access file shares are logged.</p> </li> <li> <p> <code>DISABLED</code> - access auditing of file shares is turned off.</p> </li> </ul>',
          ),
        ),
      ]),
      AuditLogDestination: v.optional(
        v.intersect([
          GeneralARNSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon Resource Name (ARN) that specifies the destination of the audit logs.</p> <p>The destination can be any Amazon CloudWatch Logs log group ARN or Amazon Kinesis Data Firehose delivery stream ARN, with the following requirements:</p> <ul> <li> <p>The destination ARN that you provide (either CloudWatch Logs log group or Kinesis Data Firehose delivery stream) must be in the same Amazon Web Services partition, Amazon Web Services Region, and Amazon Web Services account as your Amazon FSx file system.</p> </li> <li> <p>The name of the Amazon CloudWatch Logs log group must begin with the <code>/aws/fsx</code> prefix. The name of the Amazon Kinesis Data Firehouse delivery stream must begin with the <code>aws-fsx</code> prefix.</p> </li> <li> <p>If you do not provide a destination in <code>AuditLogDestination</code>, Amazon FSx will create and use a log stream in the CloudWatch Logs <code>/aws/fsx/windows</code> log group.</p> </li> <li> <p>If <code>AuditLogDestination</code> is provided and the resource does not exist, the request will fail with a <code>BadRequest</code> error.</p> </li> <li> <p>If <code>FileAccessAuditLogLevel</code> and <code>FileShareAccessAuditLogLevel</code> are both set to <code>DISABLED</code>, you cannot specify a destination in <code>AuditLogDestination</code>.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'The Windows file access auditing configuration used when creating or updating an Amazon FSx for Windows File Server file system.',
    ),
  ),
  v.metadata({ ref: 'WindowsAuditLogCreateConfiguration' }),
)

export type WindowsAuditLogCreateConfiguration = v.InferOutput<
  typeof WindowsAuditLogCreateConfigurationSchema
>

export const CreateFileSystemWindowsConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      ActiveDirectoryId: v.optional(
        v.intersect([
          DirectoryIdSchema,
          v.pipe(
            v.any(),
            v.description(
              "The ID for an existing Amazon Web Services Managed Microsoft Active Directory (AD) instance that the file system should join when it's created.",
            ),
          ),
        ]),
      ),
      SelfManagedActiveDirectoryConfiguration: v.optional(
        SelfManagedActiveDirectoryConfigurationSchema,
      ),
      DeploymentType: v.optional(
        v.intersect([
          WindowsDeploymentTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the file system deployment type, valid values are the following:</p> <ul> <li> <p> <code>MULTI_AZ_1</code> - Deploys a high availability file system that is configured for Multi-AZ redundancy to tolerate temporary Availability Zone (AZ) unavailability. You can only deploy a Multi-AZ file system in Amazon Web Services Regions that have a minimum of three Availability Zones. Also supports HDD storage type</p> </li> <li> <p> <code>SINGLE_AZ_1</code> - (Default) Choose to deploy a file system that is configured for single AZ redundancy.</p> </li> <li> <p> <code>SINGLE_AZ_2</code> - The latest generation Single AZ file system. Specifies a file system that is configured for single AZ redundancy and supports HDD storage type.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/high-availability-multiAZ.html"> Availability and Durability: Single-AZ and Multi-AZ File Systems</a>.</p>',
            ),
          ),
        ]),
      ),
      PreferredSubnetId: v.optional(
        v.intersect([
          SubnetIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'Required when <code>DeploymentType</code> is set to <code>MULTI_AZ_1</code>. This specifies the subnet in which you want the preferred file server to be located. For in-Amazon Web Services applications, we recommend that you launch your clients in the same Availability Zone (AZ) as your preferred file server to reduce cross-AZ data transfer costs and minimize latency. ',
            ),
          ),
        ]),
      ),
      ThroughputCapacity: v.intersect([
        MegabytesPerSecondSchema,
        v.pipe(
          v.any(),
          v.description(
            'Sets the throughput capacity of an Amazon FSx file system, measured in megabytes per second (MB/s), in 2 to the <i>n</i>th increments, between 2^3 (8) and 2^11 (2048).',
          ),
        ),
      ]),
      WeeklyMaintenanceStartTime: v.optional(
        v.intersect([
          WeeklyTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The preferred start time to perform weekly maintenance, formatted d:HH:MM in the UTC time zone, where d is the weekday number, from 1 through 7, beginning with Monday and ending with Sunday.',
            ),
          ),
        ]),
      ),
      DailyAutomaticBackupStartTime: v.optional(
        v.intersect([
          DailyTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The preferred time to take daily automatic backups, formatted HH:MM in the UTC time zone.',
            ),
          ),
        ]),
      ),
      AutomaticBackupRetentionDays: v.optional(
        v.intersect([
          AutomaticBackupRetentionDaysSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of days to retain automatic backups. The default is to retain backups for 7 days. Setting this value to 0 disables the creation of automatic backups. The maximum retention period for backups is 90 days.',
            ),
          ),
        ]),
      ),
      CopyTagsToBackups: v.optional(
        v.intersect([
          FlagSchema,
          v.pipe(
            v.any(),
            v.description(
              "A boolean flag indicating whether tags for the file system should be copied to backups. This value defaults to false. If it's set to true, all tags for the file system are copied to all automatic and user-initiated backups where the user doesn't specify tags. If this value is true, and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the file system, regardless of this value.",
            ),
          ),
        ]),
      ),
      Aliases: v.optional(
        v.intersect([
          AlternateDNSNamesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An array of one or more DNS alias names that you want to associate with the Amazon FSx file system. Aliases allow you to use existing DNS names to access the data in your Amazon FSx file system. You can associate up to 50 aliases with a file system at any time. You can associate additional DNS aliases after you create the file system using the AssociateFileSystemAliases operation. You can remove DNS aliases from the file system after it is created using the DisassociateFileSystemAliases operation. You only need to specify the alias name in the request payload.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-dns-aliases.html">Working with DNS Aliases</a> and <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/walkthrough05-file-system-custom-CNAME.html">Walkthrough 5: Using DNS aliases to access your file system</a>, including additional steps you must take to be able to access your file system using a DNS alias.</p> <p>An alias name has to meet the following requirements:</p> <ul> <li> <p>Formatted as a fully-qualified domain name (FQDN), <code>hostname.domain</code>, for example, <code>accounting.example.com</code>.</p> </li> <li> <p>Can contain alphanumeric characters, the underscore (_), and the hyphen (-).</p> </li> <li> <p>Cannot start or end with a hyphen.</p> </li> <li> <p>Can start with a numeric.</p> </li> </ul> <p>For DNS alias names, Amazon FSx stores alphabetic characters as lowercase letters (a-z), regardless of how you specify them: as uppercase letters, lowercase letters, or the corresponding letters in escape codes.</p>',
            ),
          ),
        ]),
      ),
      AuditLogConfiguration: v.optional(
        v.intersect([
          WindowsAuditLogCreateConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The configuration that Amazon FSx for Windows File Server uses to audit and log user accesses of files, folders, and file shares on the Amazon FSx for Windows File Server file system.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'The configuration object for the Microsoft Windows file system used in <code>CreateFileSystem</code> and <code>CreateFileSystemFromBackup</code> operations.',
    ),
  ),
  v.metadata({ ref: 'CreateFileSystemWindowsConfiguration' }),
)

export type CreateFileSystemWindowsConfiguration = v.InferOutput<
  typeof CreateFileSystemWindowsConfigurationSchema
>

export const LustreLogCreateConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      Level: v.intersect([
        LustreAccessAuditLogLevelSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Sets which data repository events are logged by Amazon FSx.</p> <ul> <li> <p> <code>WARN_ONLY</code> - only warning events are logged.</p> </li> <li> <p> <code>ERROR_ONLY</code> - only error events are logged.</p> </li> <li> <p> <code>WARN_ERROR</code> - both warning events and error events are logged.</p> </li> <li> <p> <code>DISABLED</code> - logging of data repository events is turned off.</p> </li> </ul>',
          ),
        ),
      ]),
      Destination: v.optional(
        v.intersect([
          GeneralARNSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon Resource Name (ARN) that specifies the destination of the logs.</p> <p>The destination can be any Amazon CloudWatch Logs log group ARN, with the following requirements:</p> <ul> <li> <p>The destination ARN that you provide must be in the same Amazon Web Services partition, Amazon Web Services Region, and Amazon Web Services account as your Amazon FSx file system.</p> </li> <li> <p>The name of the Amazon CloudWatch Logs log group must begin with the <code>/aws/fsx</code> prefix.</p> </li> <li> <p>If you do not provide a destination, Amazon FSx will create and use a log stream in the CloudWatch Logs <code>/aws/fsx/lustre</code> log group (for Amazon FSx for Lustre) or <code>/aws/fsx/filecache</code> (for Amazon File Cache).</p> </li> <li> <p>If <code>Destination</code> is provided and the resource does not exist, the request will fail with a <code>BadRequest</code> error.</p> </li> <li> <p>If <code>Level</code> is set to <code>DISABLED</code>, you cannot specify a destination in <code>Destination</code>.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      "<p>The Lustre logging configuration used when creating or updating an Amazon FSx for Lustre file system. An Amazon File Cache is created with Lustre logging enabled by default, with a setting of <code>WARN_ERROR</code> for the logging events. which can't be changed.</p> <p>Lustre logging writes the enabled logging events for your file system or cache to Amazon CloudWatch Logs.</p>",
    ),
  ),
  v.metadata({ ref: 'LustreLogCreateConfiguration' }),
)

export type LustreLogCreateConfiguration = v.InferOutput<typeof LustreLogCreateConfigurationSchema>

export const CreateFileSystemLustreConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WeeklyMaintenanceStartTime: v.intersect([
          WeeklyTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              '(Optional) The preferred start time to perform weekly maintenance, formatted d:HH:MM in the UTC time zone, where d is the weekday number, from 1 through 7, beginning with Monday and ending with Sunday.',
            ),
          ),
        ]),
        ImportPath: v.intersect([
          ArchivePathSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>(Optional) The path to the Amazon S3 bucket (including the optional prefix) that you're using as the data repository for your Amazon FSx for Lustre file system. The root of your FSx for Lustre file system will be mapped to the root of the Amazon S3 bucket you select. An example is <code>s3://import-bucket/optional-prefix</code>. If you specify a prefix after the Amazon S3 bucket name, only object keys with that prefix are loaded into the file system.</p> <note> <p>This parameter is not supported for file systems with a data repository association.</p> </note>",
            ),
          ),
        ]),
        ExportPath: v.intersect([
          ArchivePathSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>(Optional) Specifies the path in the Amazon S3 bucket where the root of your Amazon FSx file system is exported. The path must use the same Amazon S3 bucket as specified in ImportPath. You can provide an optional prefix to which new and changed data is to be exported from your Amazon FSx for Lustre file system. If an <code>ExportPath</code> value is not provided, Amazon FSx sets a default export path, <code>s3://import-bucket/FSxLustre[creation-timestamp]</code>. The timestamp is in UTC format, for example <code>s3://import-bucket/FSxLustre20181105T222312Z</code>.</p> <p>The Amazon S3 export bucket must be the same as the import bucket specified by <code>ImportPath</code>. If you specify only a bucket name, such as <code>s3://import-bucket</code>, you get a 1:1 mapping of file system objects to S3 bucket objects. This mapping means that the input data in S3 is overwritten on export. If you provide a custom prefix in the export path, such as <code>s3://import-bucket/[custom-optional-prefix]</code>, Amazon FSx exports the contents of your file system to that export prefix in the Amazon S3 bucket.</p> <note> <p>This parameter is not supported for file systems with a data repository association.</p> </note>',
            ),
          ),
        ]),
        ImportedFileChunkSize: v.intersect([
          MegabytesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>(Optional) For files imported from a data repository, this value determines the stripe count and maximum amount of data per file (in MiB) stored on a single physical disk. The maximum number of disks that a single file can be striped across is limited by the total number of disks that make up the file system.</p> <p>The default chunk size is 1,024 MiB (1 GiB) and can go as high as 512,000 MiB (500 GiB). Amazon S3 objects have a maximum size of 5 TB.</p> <note> <p>This parameter is not supported for file systems with a data repository association.</p> </note>',
            ),
          ),
        ]),
        DeploymentType: v.intersect([
          LustreDeploymentTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>(Optional) Choose <code>SCRATCH_1</code> and <code>SCRATCH_2</code> deployment types when you need temporary storage and shorter-term processing of data. The <code>SCRATCH_2</code> deployment type provides in-transit encryption of data and higher burst throughput capacity than <code>SCRATCH_1</code>.</p> <p>Choose <code>PERSISTENT_1</code> for longer-term storage and for throughput-focused workloads that aren’t latency-sensitive. <code>PERSISTENT_1</code> supports encryption of data in transit, and is available in all Amazon Web Services Regions in which FSx for Lustre is available.</p> <p>Choose <code>PERSISTENT_2</code> for longer-term storage and for latency-sensitive workloads that require the highest levels of IOPS/throughput. <code>PERSISTENT_2</code> supports SSD storage, and offers higher <code>PerUnitStorageThroughput</code> (up to 1000 MB/s/TiB). <code>PERSISTENT_2</code> is available in a limited number of Amazon Web Services Regions. For more information, and an up-to-date list of Amazon Web Services Regions in which <code>PERSISTENT_2</code> is available, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/using-fsx-lustre.html#lustre-deployment-types">File system deployment options for FSx for Lustre</a> in the <i>Amazon FSx for Lustre User Guide</i>.</p> <note> <p>If you choose <code>PERSISTENT_2</code>, and you set <code>FileSystemTypeVersion</code> to <code>2.10</code>, the <code>CreateFileSystem</code> operation fails.</p> </note> <p>Encryption of data in transit is automatically turned on when you access <code>SCRATCH_2</code>, <code>PERSISTENT_1</code> and <code>PERSISTENT_2</code> file systems from Amazon EC2 instances that support automatic encryption in the Amazon Web Services Regions where they are available. For more information about encryption in transit for FSx for Lustre file systems, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/encryption-in-transit-fsxl.html">Encrypting data in transit</a> in the <i>Amazon FSx for Lustre User Guide</i>. </p> <p>(Default = <code>SCRATCH_1</code>)</p>',
            ),
          ),
        ]),
        AutoImportPolicy: v.intersect([
          AutoImportPolicyTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> (Optional) When you create your file system, your existing S3 objects appear as file and directory listings. Use this parameter to choose how Amazon FSx keeps your file and directory listings up to date as you add or modify objects in your linked S3 bucket. <code>AutoImportPolicy</code> can have the following values:</p> <ul> <li> <p> <code>NONE</code> - (Default) AutoImport is off. Amazon FSx only updates file and directory listings from the linked S3 bucket when the file system is created. FSx does not update file and directory listings for any new or changed objects after choosing this option.</p> </li> <li> <p> <code>NEW</code> - AutoImport is on. Amazon FSx automatically imports directory listings of any new objects added to the linked S3 bucket that do not currently exist in the FSx file system. </p> </li> <li> <p> <code>NEW_CHANGED</code> - AutoImport is on. Amazon FSx automatically imports file and directory listings of any new objects added to the S3 bucket and any existing objects that are changed in the S3 bucket after you choose this option.</p> </li> <li> <p> <code>NEW_CHANGED_DELETED</code> - AutoImport is on. Amazon FSx automatically imports file and directory listings of any new objects added to the S3 bucket, any existing objects that are changed in the S3 bucket, and any objects that were deleted in the S3 bucket.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/older-deployment-types.html#legacy-auto-import-from-s3"> Automatically import updates from your S3 bucket</a>.</p> <note> <p>This parameter is not supported for file systems with a data repository association.</p> </note>',
            ),
          ),
        ]),
        PerUnitStorageThroughput: v.intersect([
          PerUnitStorageThroughputSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Required with <code>PERSISTENT_1</code> and <code>PERSISTENT_2</code> deployment types, provisions the amount of read and write throughput for each 1 tebibyte (TiB) of file system storage capacity, in MB/s/TiB. File system throughput capacity is calculated by multiplying ﬁle system storage capacity (TiB) by the <code>PerUnitStorageThroughput</code> (MB/s/TiB). For a 2.4-TiB ﬁle system, provisioning 50 MB/s/TiB of <code>PerUnitStorageThroughput</code> yields 120 MB/s of ﬁle system throughput. You pay for the amount of throughput that you provision. </p> <p>Valid values:</p> <ul> <li> <p>For <code>PERSISTENT_1</code> SSD storage: 50, 100, 200 MB/s/TiB.</p> </li> <li> <p>For <code>PERSISTENT_1</code> HDD storage: 12, 40 MB/s/TiB.</p> </li> <li> <p>For <code>PERSISTENT_2</code> SSD storage: 125, 250, 500, 1000 MB/s/TiB.</p> </li> </ul>',
            ),
          ),
        ]),
        DailyAutomaticBackupStartTime: DailyTimeSchema,
        AutomaticBackupRetentionDays: AutomaticBackupRetentionDaysSchema,
        CopyTagsToBackups: v.intersect([
          FlagSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>(Optional) Not available for use with file systems that are linked to a data repository. A boolean flag indicating whether tags for the file system should be copied to backups. The default value is false. If <code>CopyTagsToBackups</code> is set to true, all file system tags are copied to all automatic and user-initiated backups when the user doesn\'t specify any backup-specific tags. If <code>CopyTagsToBackups</code> is set to true and you specify one or more backup tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the file system, regardless of this value.</p> <p>(Default = <code>false</code>)</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/using-backups-fsx.html"> Working with backups</a> in the <i>Amazon FSx for Lustre User Guide</i>.</p>',
            ),
          ),
        ]),
        DriveCacheType: v.intersect([
          DriveCacheTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The type of drive cache used by <code>PERSISTENT_1</code> file systems that are provisioned with HDD storage devices. This parameter is required when storage type is HDD. Set this property to <code>READ</code> to improve the performance for frequently accessed files by caching up to 20% of the total storage capacity of the file system.</p> <p>This parameter is required when <code>StorageType</code> is set to <code>HDD</code>.</p>',
            ),
          ),
        ]),
        DataCompressionType: v.intersect([
          DataCompressionTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Sets the data compression configuration for the file system. <code>DataCompressionType</code> can have the following values:</p> <ul> <li> <p> <code>NONE</code> - (Default) Data compression is turned off when the file system is created.</p> </li> <li> <p> <code>LZ4</code> - Data compression is turned on with the LZ4 algorithm.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/data-compression.html">Lustre data compression</a> in the <i>Amazon FSx for Lustre User Guide</i>.</p>',
            ),
          ),
        ]),
        LogConfiguration: v.intersect([
          LustreLogCreateConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Lustre logging configuration used when creating an Amazon FSx for Lustre file system. When logging is enabled, Lustre logs error and warning events for data repositories associated with your file system to Amazon CloudWatch Logs.',
            ),
          ),
        ]),
        RootSquashConfiguration: v.intersect([
          LustreRootSquashConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Lustre root squash configuration used when creating an Amazon FSx for Lustre file system. When enabled, root squash restricts root-level access from clients that try to access your file system as a root user.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>The Lustre configuration for the file system being created.</p> <note> <p>The following parameters are not supported for file systems with a data repository association created with .</p> <ul> <li> <p> <code>AutoImportPolicy</code> </p> </li> <li> <p> <code>ExportPath</code> </p> </li> <li> <p> <code>ImportedChunkSize</code> </p> </li> <li> <p> <code>ImportPath</code> </p> </li> </ul> </note>',
    ),
  ),
  v.metadata({ ref: 'CreateFileSystemLustreConfiguration' }),
)

export type CreateFileSystemLustreConfiguration = v.InferOutput<
  typeof CreateFileSystemLustreConfigurationSchema
>

export const AdminPasswordSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[^\u0000\u0085\u2028\u2029\r\n]{8,50}$/),
    v.minCodePoints(8),
    v.maxCodePoints(50),
  ),
  v.metadata({ ref: 'AdminPassword' }),
)

export type AdminPassword = v.InferOutput<typeof AdminPasswordSchema>

export const CreateFileSystemOntapConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      AutomaticBackupRetentionDays: v.optional(AutomaticBackupRetentionDaysSchema),
      DailyAutomaticBackupStartTime: v.optional(DailyTimeSchema),
      DeploymentType: v.intersect([
        OntapDeploymentTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the FSx for ONTAP file system deployment type to use in creating the file system. </p> <ul> <li> <p> <code>MULTI_AZ_1</code> - (Default) A high availability file system configured for Multi-AZ redundancy to tolerate temporary Availability Zone (AZ) unavailability. </p> </li> <li> <p> <code>SINGLE_AZ_1</code> - A file system configured for Single-AZ redundancy.</p> </li> </ul> <p>For information about the use cases for Multi-AZ and Single-AZ deployments, refer to <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/high-availability-AZ.html">Choosing a file system deployment type</a>. </p>',
          ),
        ),
      ]),
      EndpointIpAddressRange: v.optional(
        v.intersect([
          IpAddressRangeSchema,
          v.pipe(
            v.any(),
            v.description(
              "(Multi-AZ only) Specifies the IP address range in which the endpoints to access your file system will be created. By default in the Amazon FSx API, Amazon FSx selects an unused IP address range for you from the 198.19.* range. By default in the Amazon FSx console, Amazon FSx chooses the last 64 IP addresses from the VPC’s primary CIDR range to use as the endpoint IP address range for the file system. You can have overlapping endpoint IP addresses for file systems deployed in the same VPC/route tables, as long as they don't overlap with any subnet.",
            ),
          ),
        ]),
      ),
      FsxAdminPassword: v.optional(
        v.intersect([
          AdminPasswordSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ONTAP administrative password for the <code>fsxadmin</code> user with which you administer your file system using the NetApp ONTAP CLI and REST API.',
            ),
          ),
        ]),
      ),
      DiskIopsConfiguration: v.optional(
        v.intersect([
          DiskIopsConfigurationSchema,
          v.pipe(
            v.any(),
            v.description('The SSD IOPS configuration for the FSx for ONTAP file system.'),
          ),
        ]),
      ),
      PreferredSubnetId: v.optional(
        v.intersect([
          SubnetIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'Required when <code>DeploymentType</code> is set to <code>MULTI_AZ_1</code>. This specifies the subnet in which you want the preferred file server to be located.',
            ),
          ),
        ]),
      ),
      RouteTableIds: v.optional(
        v.intersect([
          RouteTableIdsSchema,
          v.pipe(
            v.any(),
            v.description(
              "(Multi-AZ only) Specifies the virtual private cloud (VPC) route tables in which your file system's endpoints will be created. You should specify all VPC route tables associated with the subnets in which your clients are located. By default, Amazon FSx selects your VPC's default route table.",
            ),
          ),
        ]),
      ),
      ThroughputCapacity: v.intersect([
        MegabytesPerSecondSchema,
        v.pipe(
          v.any(),
          v.description(
            "Sets the throughput capacity for the file system that you're creating. Valid values are 128, 256, 512, 1024, 2048, and 4096 MBps.",
          ),
        ),
      ]),
      WeeklyMaintenanceStartTime: v.optional(WeeklyTimeSchema),
    }),
    v.description(
      'The ONTAP configuration properties of the FSx for ONTAP file system that you are creating.',
    ),
  ),
  v.metadata({ ref: 'CreateFileSystemOntapConfiguration' }),
)

export type CreateFileSystemOntapConfiguration = v.InferOutput<
  typeof CreateFileSystemOntapConfigurationSchema
>

export const OpenZFSCreateRootVolumeConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RecordSizeKiB: v.intersect([
          IntegerRecordSizeKiBSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the record size of an OpenZFS root volume, in kibibytes (KiB). Valid values are 4, 8, 16, 32, 64, 128, 256, 512, or 1024 KiB. The default is 128 KiB. Most workloads should use the default record size. Database workflows can benefit from a smaller record size, while streaming workflows can benefit from a larger record size. For additional guidance on setting a custom record size, see <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/performance.html#performance-tips-zfs"> Tips for maximizing performance</a> in the <i>Amazon FSx for OpenZFS User Guide</i>.',
            ),
          ),
        ]),
        DataCompressionType: v.intersect([
          OpenZFSDataCompressionTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Specifies the method used to compress the data on the volume. The compression type is <code>NONE</code> by default.</p> <ul> <li> <p> <code>NONE</code> - Doesn't compress the data on the volume. <code>NONE</code> is the default.</p> </li> <li> <p> <code>ZSTD</code> - Compresses the data in the volume using the Zstandard (ZSTD) compression algorithm. Compared to LZ4, Z-Standard provides a better compression ratio to minimize on-disk storage utilization.</p> </li> <li> <p> <code>LZ4</code> - Compresses the data in the volume using the LZ4 compression algorithm. Compared to Z-Standard, LZ4 is less compute-intensive and delivers higher write throughput speeds.</p> </li> </ul>",
            ),
          ),
        ]),
        NfsExports: v.intersect([
          OpenZFSNfsExportsSchema,
          v.pipe(v.any(), v.description('The configuration object for mounting a file system.')),
        ]),
        UserAndGroupQuotas: v.intersect([
          OpenZFSUserAndGroupQuotasSchema,
          v.pipe(
            v.any(),
            v.description(
              'An object specifying how much storage users or groups can use on the volume.',
            ),
          ),
        ]),
        CopyTagsToSnapshots: v.intersect([
          FlagSchema,
          v.pipe(
            v.any(),
            v.description(
              "A Boolean value indicating whether tags for the volume should be copied to snapshots of the volume. This value defaults to <code>false</code>. If it's set to <code>true</code>, all tags for the volume are copied to snapshots where the user doesn't specify tags. If this value is <code>true</code> and you specify one or more tags, only the specified tags are copied to snapshots. If you specify one or more tags when creating the snapshot, no tags are copied from the volume, regardless of this value. ",
            ),
          ),
        ]),
        ReadOnly: v.intersect([
          ReadOnlySchema,
          v.pipe(
            v.any(),
            v.description(
              'A Boolean value indicating whether the volume is read-only. Setting this value to <code>true</code> can be useful after you have completed changes to a volume and no longer want changes to occur. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('The configuration of an Amazon FSx for OpenZFS root volume.'),
  ),
  v.metadata({ ref: 'OpenZFSCreateRootVolumeConfiguration' }),
)

export type OpenZFSCreateRootVolumeConfiguration = v.InferOutput<
  typeof OpenZFSCreateRootVolumeConfigurationSchema
>

export const CreateFileSystemOpenZFSConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      AutomaticBackupRetentionDays: v.optional(AutomaticBackupRetentionDaysSchema),
      CopyTagsToBackups: v.optional(
        v.intersect([
          FlagSchema,
          v.pipe(
            v.any(),
            v.description(
              "A Boolean value indicating whether tags for the file system should be copied to backups. This value defaults to <code>false</code>. If it's set to <code>true</code>, all tags for the file system are copied to all automatic and user-initiated backups where the user doesn't specify tags. If this value is <code>true</code>, and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the file system, regardless of this value.",
            ),
          ),
        ]),
      ),
      CopyTagsToVolumes: v.optional(
        v.intersect([
          FlagSchema,
          v.pipe(
            v.any(),
            v.description(
              "A Boolean value indicating whether tags for the file system should be copied to volumes. This value defaults to <code>false</code>. If it's set to <code>true</code>, all tags for the file system are copied to volumes where the user doesn't specify tags. If this value is <code>true</code>, and you specify one or more tags, only the specified tags are copied to volumes. If you specify one or more tags when creating the volume, no tags are copied from the file system, regardless of this value.",
            ),
          ),
        ]),
      ),
      DailyAutomaticBackupStartTime: v.optional(DailyTimeSchema),
      DeploymentType: v.intersect([
        OpenZFSDeploymentTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the file system deployment type. Single AZ deployment types are configured for redundancy within a single Availability Zone in an Amazon Web Services Region . Valid values are the following:</p> <ul> <li> <p> <code>SINGLE_AZ_1</code>- (Default) Creates file systems with throughput capacities of 64 - 4,096 MB/s. <code>Single_AZ_1</code> is available in all Amazon Web Services Regions where Amazon FSx for OpenZFS is available, except US West (Oregon).</p> </li> <li> <p> <code>SINGLE_AZ_2</code>- Creates file systems with throughput capacities of 160 - 10,240 MB/s using an NVMe L2ARC cache. <code>Single_AZ_2</code> is available only in the US East (N. Virginia), US East (Ohio), US West (Oregon), and Europe (Ireland) Amazon Web Services Regions.</p> </li> </ul> <p>For more information, see: <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/availability-durability.html#available-aws-regions">Deployment type availability</a> and <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/performance.html#zfs-fs-performance">File system performance</a> in the <i>Amazon FSx for OpenZFS User Guide</i>.</p>',
          ),
        ),
      ]),
      ThroughputCapacity: v.intersect([
        MegabytesPerSecondSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the throughput of an Amazon FSx for OpenZFS file system, measured in megabytes per second (MB/s). Valid values depend on the DeploymentType you choose, as follows:</p> <ul> <li> <p>For <code>SINGLE_AZ_1</code>, valid values are 64, 128, 256, 512, 1024, 2048, 3072, or 4096 MB/s.</p> </li> <li> <p>For <code>SINGLE_AZ_2</code>, valid values are 160, 320, 640, 1280, 2560, 3840, 5120, 7680, or 10240 MB/s.</p> </li> </ul> <p>You pay for additional throughput capacity that you provision.</p>',
          ),
        ),
      ]),
      WeeklyMaintenanceStartTime: v.optional(WeeklyTimeSchema),
      DiskIopsConfiguration: v.optional(DiskIopsConfigurationSchema),
      RootVolumeConfiguration: v.optional(
        v.intersect([
          OpenZFSCreateRootVolumeConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The configuration Amazon FSx uses when creating the root value of the Amazon FSx for OpenZFS file system. All volumes are children of the root volume. ',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'The Amazon FSx for OpenZFS configuration properties for the file system that you are creating.',
    ),
  ),
  v.metadata({ ref: 'CreateFileSystemOpenZFSConfiguration' }),
)

export type CreateFileSystemOpenZFSConfiguration = v.InferOutput<
  typeof CreateFileSystemOpenZFSConfigurationSchema
>

export const CreateFileSystemRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ClientRequestToken: v.optional(
        v.intersect([
          ClientRequestTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'A string of up to 63 ASCII characters that Amazon FSx uses to ensure idempotent creation. This string is automatically filled on your behalf when you use the Command Line Interface (CLI) or an Amazon Web Services SDK.',
            ),
          ),
        ]),
      ),
      FileSystemType: v.intersect([
        FileSystemTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of Amazon FSx file system to create. Valid values are <code>WINDOWS</code>, <code>LUSTRE</code>, <code>ONTAP</code>, and <code>OPENZFS</code>.',
          ),
        ),
      ]),
      StorageCapacity: v.intersect([
        StorageCapacitySchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Sets the storage capacity of the file system that you're creating, in gibibytes (GiB).</p> <p> <b>FSx for Lustre file systems</b> - The amount of storage capacity that you can configure depends on the value that you set for <code>StorageType</code> and the Lustre <code>DeploymentType</code>, as follows:</p> <ul> <li> <p>For <code>SCRATCH_2</code>, <code>PERSISTENT_2</code> and <code>PERSISTENT_1</code> deployment types using SSD storage type, the valid values are 1200 GiB, 2400 GiB, and increments of 2400 GiB.</p> </li> <li> <p>For <code>PERSISTENT_1</code> HDD file systems, valid values are increments of 6000 GiB for 12 MB/s/TiB file systems and increments of 1800 GiB for 40 MB/s/TiB file systems.</p> </li> <li> <p>For <code>SCRATCH_1</code> deployment type, valid values are 1200 GiB, 2400 GiB, and increments of 3600 GiB.</p> </li> </ul> <p> <b>FSx for ONTAP file systems</b> - The amount of storage capacity that you can configure is from 1024 GiB up to 196,608 GiB (192 TiB).</p> <p> <b>FSx for OpenZFS file systems</b> - The amount of storage capacity that you can configure is from 64 GiB up to 524,288 GiB (512 TiB).</p> <p> <b>FSx for Windows File Server file systems</b> - The amount of storage capacity that you can configure depends on the value that you set for <code>StorageType</code> as follows:</p> <ul> <li> <p>For SSD storage, valid values are 32 GiB-65,536 GiB (64 TiB).</p> </li> <li> <p>For HDD storage, valid values are 2000 GiB-65,536 GiB (64 TiB).</p> </li> </ul>",
          ),
        ),
      ]),
      StorageType: v.optional(
        v.intersect([
          StorageTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Sets the storage type for the file system that you\'re creating. Valid values are <code>SSD</code> and <code>HDD</code>.</p> <ul> <li> <p>Set to <code>SSD</code> to use solid state drive storage. SSD is supported on all Windows, Lustre, ONTAP, and OpenZFS deployment types.</p> </li> <li> <p>Set to <code>HDD</code> to use hard disk drive storage. HDD is supported on <code>SINGLE_AZ_2</code> and <code>MULTI_AZ_1</code> Windows file system deployment types, and on <code>PERSISTENT_1</code> Lustre file system deployment types. </p> </li> </ul> <p>Default value is <code>SSD</code>. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/optimize-fsx-costs.html#storage-type-options"> Storage type options</a> in the <i>FSx for Windows File Server User Guide</i> and <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/what-is.html#storage-options">Multiple storage options</a> in the <i>FSx for Lustre User Guide</i>. </p>',
            ),
          ),
        ]),
      ),
      SubnetIds: v.intersect([
        SubnetIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the IDs of the subnets that the file system will be accessible from. For Windows and ONTAP <code>MULTI_AZ_1</code> deployment types,provide exactly two subnet IDs, one for the preferred file server and one for the standby file server. You specify one of these subnets as the preferred subnet using the <code>WindowsConfiguration &gt; PreferredSubnetID</code> or <code>OntapConfiguration &gt; PreferredSubnetID</code> properties. For more information about Multi-AZ file system configuration, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/high-availability-multiAZ.html"> Availability and durability: Single-AZ and Multi-AZ file systems</a> in the <i>Amazon FSx for Windows User Guide</i> and <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/high-availability-multiAZ.html"> Availability and durability</a> in the <i>Amazon FSx for ONTAP User Guide</i>.</p> <p>For Windows <code>SINGLE_AZ_1</code> and <code>SINGLE_AZ_2</code> and all Lustre deployment types, provide exactly one subnet ID. The file server is launched in that subnet\'s Availability Zone.</p>',
          ),
        ),
      ]),
      SecurityGroupIds: v.optional(
        v.intersect([
          SecurityGroupIdsSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of IDs specifying the security groups to apply to all network interfaces created for file system access. This list isn't returned in later requests to describe the file system.",
            ),
          ),
        ]),
      ),
      Tags: v.optional(
        v.intersect([
          TagsSchema,
          v.pipe(
            v.any(),
            v.description(
              "The tags to apply to the file system that's being created. The key value of the <code>Name</code> tag appears in the console as the file system name.",
            ),
          ),
        ]),
      ),
      KmsKeyId: v.optional(KmsKeyIdSchema),
      WindowsConfiguration: v.optional(
        v.intersect([
          CreateFileSystemWindowsConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              "The Microsoft Windows configuration for the file system that's being created. ",
            ),
          ),
        ]),
      ),
      LustreConfiguration: v.optional(CreateFileSystemLustreConfigurationSchema),
      OntapConfiguration: v.optional(CreateFileSystemOntapConfigurationSchema),
      FileSystemTypeVersion: v.optional(
        v.intersect([
          FileSystemTypeVersionSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>(Optional) For FSx for Lustre file systems, sets the Lustre version for the file system that you're creating. Valid values are <code>2.10</code> and <code>2.12</code>:</p> <ul> <li> <p>2.10 is supported by the Scratch and Persistent_1 Lustre deployment types.</p> </li> <li> <p>2.12 is supported by all Lustre deployment types. <code>2.12</code> is required when setting FSx for Lustre <code>DeploymentType</code> to <code>PERSISTENT_2</code>.</p> </li> </ul> <p>Default value = <code>2.10</code>, except when <code>DeploymentType</code> is set to <code>PERSISTENT_2</code>, then the default is <code>2.12</code>.</p> <note> <p>If you set <code>FileSystemTypeVersion</code> to <code>2.10</code> for a <code>PERSISTENT_2</code> Lustre deployment type, the <code>CreateFileSystem</code> operation fails.</p> </note>",
            ),
          ),
        ]),
      ),
      OpenZFSConfiguration: v.optional(
        v.intersect([
          CreateFileSystemOpenZFSConfigurationSchema,
          v.pipe(
            v.any(),
            v.description("The OpenZFS configuration for the file system that's being created."),
          ),
        ]),
      ),
    }),
    v.description('The request object used to create a new Amazon FSx file system.'),
  ),
  v.metadata({ ref: 'CreateFileSystemRequest' }),
)

export type CreateFileSystemRequest = v.InferOutput<typeof CreateFileSystemRequestSchema>

export const ActiveDirectoryErrorSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ActiveDirectoryError' }),
)

export type ActiveDirectoryError = v.InferOutput<typeof ActiveDirectoryErrorSchema>

export const InvalidImportPathSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidImportPath' }))

export type InvalidImportPath = v.InferOutput<typeof InvalidImportPathSchema>

export const InvalidExportPathSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidExportPath' }))

export type InvalidExportPath = v.InferOutput<typeof InvalidExportPathSchema>

export const MissingFileSystemConfigurationSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MissingFileSystemConfiguration' }),
)

export type MissingFileSystemConfiguration = v.InferOutput<
  typeof MissingFileSystemConfigurationSchema
>

export const CreateFileSystemFromBackupResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FileSystem: v.intersect([
          FileSystemSchema,
          v.pipe(v.any(), v.description('A description of the file system.')),
        ]),
      }),
    ),
    v.description('The response object for the <code>CreateFileSystemFromBackup</code> operation.'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'CreateFileSystemFromBackupResponse' }),
)

export type CreateFileSystemFromBackupResponse = v.InferOutput<
  typeof CreateFileSystemFromBackupResponseSchema
>

export const CreateFileSystemFromBackupRequestSchema = v.pipe(
  v.pipe(
    v.object({
      BackupId: BackupIdSchema,
      ClientRequestToken: v.optional(
        v.intersect([
          ClientRequestTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'A string of up to 63 ASCII characters that Amazon FSx uses to ensure idempotent creation. This string is automatically filled on your behalf when you use the Command Line Interface (CLI) or an Amazon Web Services SDK.',
            ),
          ),
        ]),
      ),
      SubnetIds: v.intersect([
        SubnetIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies the IDs of the subnets that the file system will be accessible from. For Windows <code>MULTI_AZ_1</code> file system deployment types, provide exactly two subnet IDs, one for the preferred file server and one for the standby file server. You specify one of these subnets as the preferred subnet using the <code>WindowsConfiguration &gt; PreferredSubnetID</code> property.</p> <p>Windows <code>SINGLE_AZ_1</code> and <code>SINGLE_AZ_2</code> file system deployment types, Lustre file systems, and OpenZFS file systems provide exactly one subnet ID. The file server is launched in that subnet's Availability Zone.</p>",
          ),
        ),
      ]),
      SecurityGroupIds: v.optional(
        v.intersect([
          SecurityGroupIdsSchema,
          v.pipe(
            v.any(),
            v.description(
              "A list of IDs for the security groups that apply to the specified network interfaces created for file system access. These security groups apply to all network interfaces. This value isn't returned in later <code>DescribeFileSystem</code> requests.",
            ),
          ),
        ]),
      ),
      Tags: v.optional(
        v.intersect([
          TagsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The tags to be applied to the file system at file system creation. The key value of the <code>Name</code> tag appears in the console as the file system name.',
            ),
          ),
        ]),
      ),
      WindowsConfiguration: v.optional(
        v.intersect([
          CreateFileSystemWindowsConfigurationSchema,
          v.pipe(
            v.any(),
            v.description('The configuration for this Microsoft Windows file system.'),
          ),
        ]),
      ),
      LustreConfiguration: v.optional(CreateFileSystemLustreConfigurationSchema),
      StorageType: v.optional(
        v.intersect([
          StorageTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Sets the storage type for the Windows or OpenZFS file system that you're creating from a backup. Valid values are <code>SSD</code> and <code>HDD</code>.</p> <ul> <li> <p>Set to <code>SSD</code> to use solid state drive storage. SSD is supported on all Windows and OpenZFS deployment types.</p> </li> <li> <p>Set to <code>HDD</code> to use hard disk drive storage. HDD is supported on <code>SINGLE_AZ_2</code> and <code>MULTI_AZ_1</code> FSx for Windows File Server file system deployment types.</p> </li> </ul> <p> The default value is <code>SSD</code>. </p> <note> <p>HDD and SSD storage types have different minimum storage capacity requirements. A restored file system's storage capacity is tied to the file system that was backed up. You can create a file system that uses HDD storage from a backup of a file system that used SSD storage if the original SSD file system had a storage capacity of at least 2000 GiB.</p> </note>",
            ),
          ),
        ]),
      ),
      KmsKeyId: v.optional(KmsKeyIdSchema),
      FileSystemTypeVersion: v.optional(
        v.intersect([
          FileSystemTypeVersionSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Sets the version for the Amazon FSx for Lustre file system that you're creating from a backup. Valid values are <code>2.10</code> and <code>2.12</code>.</p> <p>You don't need to specify <code>FileSystemTypeVersion</code> because it will be applied using the backup's <code>FileSystemTypeVersion</code> setting. If you choose to specify <code>FileSystemTypeVersion</code> when creating from backup, the value must match the backup's <code>FileSystemTypeVersion</code> setting.</p>",
            ),
          ),
        ]),
      ),
      OpenZFSConfiguration: v.optional(
        v.intersect([
          CreateFileSystemOpenZFSConfigurationSchema,
          v.pipe(
            v.any(),
            v.description("The OpenZFS configuration for the file system that's being created. "),
          ),
        ]),
      ),
      StorageCapacity: v.optional(
        v.intersect([
          StorageCapacitySchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Sets the storage capacity of the OpenZFS file system that you're creating from a backup, in gibibytes (GiB). Valid values are from 64 GiB up to 524,288 GiB (512 TiB). However, the value that you specify must be equal to or greater than the backup's storage capacity value. If you don't use the <code>StorageCapacity</code> parameter, the default is the backup's <code>StorageCapacity</code> value.</p> <p>If used to create a file system other than OpenZFS, you must provide a value that matches the backup's <code>StorageCapacity</code> value. If you provide any other value, Amazon FSx responds with a 400 Bad Request. </p>",
            ),
          ),
        ]),
      ),
    }),
    v.description('The request object for the <code>CreateFileSystemFromBackup</code> operation.'),
  ),
  v.metadata({ ref: 'CreateFileSystemFromBackupRequest' }),
)

export type CreateFileSystemFromBackupRequest = v.InferOutput<
  typeof CreateFileSystemFromBackupRequestSchema
>

export const CreateSnapshotResponseSchema = v.pipe(
  v.partial(
    v.object({
      Snapshot: v.intersect([
        SnapshotSchema,
        v.pipe(v.any(), v.description('A description of the snapshot.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateSnapshotResponse' }),
)

export type CreateSnapshotResponse = v.InferOutput<typeof CreateSnapshotResponseSchema>

export const CreateSnapshotRequestSchema = v.pipe(
  v.object({
    ClientRequestToken: v.optional(ClientRequestTokenSchema),
    Name: v.intersect([
      SnapshotNameSchema,
      v.pipe(v.any(), v.description('The name of the snapshot. ')),
    ]),
    VolumeId: v.intersect([
      VolumeIdSchema,
      v.pipe(v.any(), v.description('The ID of the volume that you are taking a snapshot of.')),
    ]),
    Tags: v.optional(TagsSchema),
  }),
  v.metadata({ ref: 'CreateSnapshotRequest' }),
)

export type CreateSnapshotRequest = v.InferOutput<typeof CreateSnapshotRequestSchema>

export const NetBiosAliasSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[^\u0000\u0085\u2028\u2029\r\n]{1,255}$/),
    v.minCodePoints(1),
    v.maxCodePoints(15),
  ),
  v.metadata({ ref: 'NetBiosAlias' }),
)

export type NetBiosAlias = v.InferOutput<typeof NetBiosAliasSchema>

export const SvmActiveDirectoryConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        NetBiosName: v.intersect([
          NetBiosAliasSchema,
          v.pipe(
            v.any(),
            v.description(
              'The NetBIOS name of the Active Directory computer object that is joined to your SVM.',
            ),
          ),
        ]),
        SelfManagedActiveDirectoryConfiguration: SelfManagedActiveDirectoryAttributesSchema,
      }),
    ),
    v.description(
      'Describes the configuration of the Microsoft Active Directory (AD) directory to which the Amazon FSx for ONTAP storage virtual machine (SVM) is joined. Pleae note, account credentials are not returned in the response payload.',
    ),
  ),
  v.metadata({ ref: 'SvmActiveDirectoryConfiguration' }),
)

export type SvmActiveDirectoryConfiguration = v.InferOutput<
  typeof SvmActiveDirectoryConfigurationSchema
>

export const SvmEndpointSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DNSName: DNSNameSchema,
        IpAddresses: v.intersect([
          OntapEndpointIpAddressesSchema,
          v.pipe(v.any(), v.description("The SVM endpoint's IP addresses.")),
        ]),
      }),
    ),
    v.description(
      'An Amazon FSx for NetApp ONTAP storage virtual machine (SVM) has four endpoints that are used to access data or to manage the SVM using the NetApp ONTAP CLI, REST API, or NetApp CloudManager. They are the <code>Iscsi</code>, <code>Management</code>, <code>Nfs</code>, and <code>Smb</code> endpoints.',
    ),
  ),
  v.metadata({ ref: 'SvmEndpoint' }),
)

export type SvmEndpoint = v.InferOutput<typeof SvmEndpointSchema>

export const SvmEndpointsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Iscsi: v.intersect([
          SvmEndpointSchema,
          v.pipe(
            v.any(),
            v.description(
              'An endpoint for connecting using the Internet Small Computer Systems Interface (iSCSI) protocol.',
            ),
          ),
        ]),
        Management: v.intersect([
          SvmEndpointSchema,
          v.pipe(
            v.any(),
            v.description(
              'An endpoint for managing SVMs using the NetApp ONTAP CLI, NetApp ONTAP API, or NetApp CloudManager.',
            ),
          ),
        ]),
        Nfs: v.intersect([
          SvmEndpointSchema,
          v.pipe(
            v.any(),
            v.description(
              'An endpoint for connecting using the Network File System (NFS) protocol.',
            ),
          ),
        ]),
        Smb: v.intersect([
          SvmEndpointSchema,
          v.pipe(
            v.any(),
            v.description(
              'An endpoint for connecting using the Server Message Block (SMB) protocol.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'An Amazon FSx for NetApp ONTAP storage virtual machine (SVM) has the following endpoints that are used to access data or to manage the SVM using the NetApp ONTAP CLI, REST API, or NetApp CloudManager.',
    ),
  ),
  v.metadata({ ref: 'SvmEndpoints' }),
)

export type SvmEndpoints = v.InferOutput<typeof SvmEndpointsSchema>

export const StorageVirtualMachineLifecycleSchema = v.pipe(
  v.picklist(['CREATED', 'CREATING', 'DELETING', 'FAILED', 'MISCONFIGURED', 'PENDING']),
  v.metadata({ ref: 'StorageVirtualMachineLifecycle' }),
)

export type StorageVirtualMachineLifecycle = v.InferOutput<
  typeof StorageVirtualMachineLifecycleSchema
>

export const StorageVirtualMachineNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[^\u0000\u0085\u2028\u2029\r\n]{1,47}$/),
    v.minCodePoints(1),
    v.maxCodePoints(47),
  ),
  v.metadata({ ref: 'StorageVirtualMachineName' }),
)

export type StorageVirtualMachineName = v.InferOutput<typeof StorageVirtualMachineNameSchema>

export const StorageVirtualMachineSubtypeSchema = v.pipe(
  v.picklist(['DEFAULT', 'DP_DESTINATION', 'SYNC_DESTINATION', 'SYNC_SOURCE']),
  v.metadata({ ref: 'StorageVirtualMachineSubtype' }),
)

export type StorageVirtualMachineSubtype = v.InferOutput<typeof StorageVirtualMachineSubtypeSchema>

export const StorageVirtualMachineRootVolumeSecurityStyleSchema = v.pipe(
  v.picklist(['UNIX', 'NTFS', 'MIXED']),
  v.metadata({ ref: 'StorageVirtualMachineRootVolumeSecurityStyle' }),
)

export type StorageVirtualMachineRootVolumeSecurityStyle = v.InferOutput<
  typeof StorageVirtualMachineRootVolumeSecurityStyleSchema
>

export const StorageVirtualMachineSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ActiveDirectoryConfiguration: v.intersect([
          SvmActiveDirectoryConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the Microsoft Active Directory configuration to which the SVM is joined, if applicable.',
            ),
          ),
        ]),
        CreationTime: CreationTimeSchema,
        Endpoints: v.intersect([
          SvmEndpointsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The endpoints that are used to access data or to manage the SVM using the NetApp ONTAP CLI, REST API, or NetApp CloudManager. They are the <code>Iscsi</code>, <code>Management</code>, <code>Nfs</code>, and <code>Smb</code> endpoints.',
            ),
          ),
        ]),
        FileSystemId: FileSystemIdSchema,
        Lifecycle: v.intersect([
          StorageVirtualMachineLifecycleSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Describes the SVM's lifecycle status.</p> <ul> <li> <p> <code>CREATED</code> - The SVM is fully available for use.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the new SVM.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting an existing SVM.</p> </li> <li> <p> <code>FAILED</code> - Amazon FSx was unable to create the SVM.</p> </li> <li> <p> <code>MISCONFIGURED</code> - The SVM is in a failed but recoverable state.</p> </li> <li> <p> <code>PENDING</code> - Amazon FSx has not started creating the SVM.</p> </li> </ul>",
            ),
          ),
        ]),
        Name: v.intersect([
          StorageVirtualMachineNameSchema,
          v.pipe(v.any(), v.description('The name of the SVM, if provisioned.')),
        ]),
        ResourceARN: ResourceARNSchema,
        StorageVirtualMachineId: v.intersect([
          StorageVirtualMachineIdSchema,
          v.pipe(v.any(), v.description("The SVM's system generated unique ID.")),
        ]),
        Subtype: v.intersect([
          StorageVirtualMachineSubtypeSchema,
          v.pipe(v.any(), v.description("Describes the SVM's subtype.")),
        ]),
        UUID: v.intersect([
          UUIDSchema,
          v.pipe(v.any(), v.description("The SVM's UUID (universally unique identifier).")),
        ]),
        Tags: TagsSchema,
        LifecycleTransitionReason: v.intersect([
          LifecycleTransitionReasonSchema,
          v.pipe(v.any(), v.description('Describes why the SVM lifecycle state changed.')),
        ]),
        RootVolumeSecurityStyle: v.intersect([
          StorageVirtualMachineRootVolumeSecurityStyleSchema,
          v.pipe(v.any(), v.description('The security style of the root volume of the SVM.')),
        ]),
      }),
    ),
    v.description(
      'Describes the Amazon FSx for NetApp ONTAP storage virtual machine (SVM) configuration.',
    ),
  ),
  v.metadata({ ref: 'StorageVirtualMachine' }),
)

export type StorageVirtualMachine = v.InferOutput<typeof StorageVirtualMachineSchema>

export const CreateStorageVirtualMachineResponseSchema = v.pipe(
  v.partial(
    v.object({
      StorageVirtualMachine: v.intersect([
        StorageVirtualMachineSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returned after a successful <code>CreateStorageVirtualMachine</code> operation; describes the SVM just created.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateStorageVirtualMachineResponse' }),
)

export type CreateStorageVirtualMachineResponse = v.InferOutput<
  typeof CreateStorageVirtualMachineResponseSchema
>

export const CreateSvmActiveDirectoryConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      NetBiosName: v.intersect([
        NetBiosAliasSchema,
        v.pipe(
          v.any(),
          v.description(
            'The NetBIOS name of the Active Directory computer object that will be created for your SVM.',
          ),
        ),
      ]),
      SelfManagedActiveDirectoryConfiguration: v.optional(
        SelfManagedActiveDirectoryConfigurationSchema,
      ),
    }),
    v.description(
      'The configuration that Amazon FSx uses to join the ONTAP storage virtual machine (SVM) to your self-managed (including on-premises) Microsoft Active Directory (AD) directory.',
    ),
  ),
  v.metadata({ ref: 'CreateSvmActiveDirectoryConfiguration' }),
)

export type CreateSvmActiveDirectoryConfiguration = v.InferOutput<
  typeof CreateSvmActiveDirectoryConfigurationSchema
>

export const CreateStorageVirtualMachineRequestSchema = v.pipe(
  v.object({
    ActiveDirectoryConfiguration: v.optional(
      v.intersect([
        CreateSvmActiveDirectoryConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the self-managed Microsoft Active Directory to which you want to join the SVM. Joining an Active Directory provides user authentication and access control for SMB clients, including Microsoft Windows and macOS client accessing the file system.',
          ),
        ),
      ]),
    ),
    ClientRequestToken: v.optional(ClientRequestTokenSchema),
    FileSystemId: FileSystemIdSchema,
    Name: v.intersect([
      StorageVirtualMachineNameSchema,
      v.pipe(v.any(), v.description('The name of the SVM.')),
    ]),
    SvmAdminPassword: v.optional(
      v.intersect([
        AdminPasswordSchema,
        v.pipe(
          v.any(),
          v.description(
            "The password to use when managing the SVM using the NetApp ONTAP CLI or REST API. If you do not specify a password, you can still use the file system's <code>fsxadmin</code> user to manage the SVM.",
          ),
        ),
      ]),
    ),
    Tags: v.optional(TagsSchema),
    RootVolumeSecurityStyle: v.optional(
      v.intersect([
        StorageVirtualMachineRootVolumeSecurityStyleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The security style of the root volume of the SVM. Specify one of the following values:</p> <ul> <li> <p> <code>UNIX</code> if the file system is managed by a UNIX administrator, the majority of users are NFS clients, and an application accessing the data uses a UNIX user as the service account.</p> </li> <li> <p> <code>NTFS</code> if the file system is managed by a Windows administrator, the majority of users are SMB clients, and an application accessing the data uses a Windows user as the service account.</p> </li> <li> <p> <code>MIXED</code> if the file system is managed by both UNIX and Windows administrators and users consist of both NFS and SMB clients.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateStorageVirtualMachineRequest' }),
)

export type CreateStorageVirtualMachineRequest = v.InferOutput<
  typeof CreateStorageVirtualMachineRequestSchema
>

export const CreateVolumeResponseSchema = v.pipe(
  v.partial(
    v.object({
      Volume: v.intersect([
        VolumeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returned after a successful <code>CreateVolume</code> API operation, describing the volume just created.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateVolumeResponse' }),
)

export type CreateVolumeResponse = v.InferOutput<typeof CreateVolumeResponseSchema>

export const InputOntapVolumeTypeSchema = v.pipe(
  v.picklist(['RW', 'DP']),
  v.metadata({ ref: 'InputOntapVolumeType' }),
)

export type InputOntapVolumeType = v.InferOutput<typeof InputOntapVolumeTypeSchema>

export const CreateOntapVolumeConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      JunctionPath: v.optional(
        v.intersect([
          JunctionPathSchema,
          v.pipe(
            v.any(),
            v.description(
              "Specifies the location in the SVM's namespace where the volume is mounted. This parameter is required. The <code>JunctionPath</code> must have a leading forward slash, such as <code>/vol3</code>.",
            ),
          ),
        ]),
      ),
      SecurityStyle: v.optional(
        v.intersect([
          SecurityStyleSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the security style for the volume. If a volume\'s security style is not specified, it is automatically set to the root volume\'s security style. The security style determines the type of permissions that FSx for ONTAP uses to control data access. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/managing-volumes.html#volume-security-style">Volume security style</a> in the <i>Amazon FSx for NetApp ONTAP User Guide</i>. Specify one of the following values:</p> <ul> <li> <p> <code>UNIX</code> if the file system is managed by a UNIX administrator, the majority of users are NFS clients, and an application accessing the data uses a UNIX user as the service account. </p> </li> <li> <p> <code>NTFS</code> if the file system is managed by a Windows administrator, the majority of users are SMB clients, and an application accessing the data uses a Windows user as the service account.</p> </li> <li> <p> <code>MIXED</code> if the file system is managed by both UNIX and Windows administrators and users consist of both NFS and SMB clients.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
      SizeInMegabytes: v.intersect([
        VolumeCapacitySchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the size of the volume, in megabytes (MB), that you are creating. Provide any whole number in the range of 20–104857600 to specify the size of the volume.',
          ),
        ),
      ]),
      StorageEfficiencyEnabled: v.optional(
        v.intersect([
          FlagSchema,
          v.pipe(
            v.any(),
            v.description(
              'Set to true to enable deduplication, compression, and compaction storage efficiency features on the volume, or set to false to disable them. This parameter is required.',
            ),
          ),
        ]),
      ),
      StorageVirtualMachineId: v.intersect([
        StorageVirtualMachineIdSchema,
        v.pipe(v.any(), v.description('Specifies the ONTAP SVM in which to create the volume.')),
      ]),
      TieringPolicy: v.optional(TieringPolicySchema),
      OntapVolumeType: v.optional(
        v.intersect([
          InputOntapVolumeTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the type of volume you are creating. Valid values are the following:</p> <ul> <li> <p> <code>RW</code> specifies a read/write volume. <code>RW</code> is the default.</p> </li> <li> <p> <code>DP</code> specifies a data-protection volume. A <code>DP</code> volume is read-only and can be used as the destination of a NetApp SnapMirror relationship.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/volume-types">Volume types</a> in the <i>Amazon FSx for NetApp ONTAP User Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      SnapshotPolicy: v.optional(
        v.intersect([
          SnapshotPolicySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the snapshot policy for the volume. There are three built-in snapshot policies:</p> <ul> <li> <p> <code>default</code>: This is the default policy. A maximum of six hourly snapshots taken five minutes past the hour. A maximum of two daily snapshots taken Monday through Saturday at 10 minutes after midnight. A maximum of two weekly snapshots taken every Sunday at 15 minutes after midnight.</p> </li> <li> <p> <code>default-1weekly</code>: This policy is the same as the <code>default</code> policy except that it only retains one snapshot from the weekly schedule.</p> </li> <li> <p> <code>none</code>: This policy does not take any snapshots. This policy can be assigned to volumes to prevent automatic snapshots from being taken.</p> </li> </ul> <p>You can also provide the name of a custom policy that you created with the ONTAP CLI or REST API.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/snapshots-ontap.html#snapshot-policies">Snapshot policies</a> in the <i>Amazon FSx for NetApp ONTAP User Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      CopyTagsToBackups: v.optional(
        v.intersect([
          FlagSchema,
          v.pipe(
            v.any(),
            v.description(
              "A boolean flag indicating whether tags for the volume should be copied to backups. This value defaults to false. If it's set to true, all tags for the volume are copied to all automatic and user-initiated backups where the user doesn't specify tags. If this value is true, and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the volume, regardless of this value.",
            ),
          ),
        ]),
      ),
    }),
    v.description('Specifies the configuration of the ONTAP volume that you are creating.'),
  ),
  v.metadata({ ref: 'CreateOntapVolumeConfiguration' }),
)

export type CreateOntapVolumeConfiguration = v.InferOutput<
  typeof CreateOntapVolumeConfigurationSchema
>

export const IntegerNoMaxFromNegativeOneSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(2147483647)),
  v.metadata({ ref: 'IntegerNoMaxFromNegativeOne' }),
)

export type IntegerNoMaxFromNegativeOne = v.InferOutput<typeof IntegerNoMaxFromNegativeOneSchema>

export const CreateOpenZFSOriginSnapshotConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      SnapshotARN: ResourceARNSchema,
      CopyStrategy: v.intersect([
        OpenZFSCopyStrategySchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The strategy used when copying data from the snapshot to the new volume. </p> <ul> <li> <p> <code>CLONE</code> - The new volume references the data in the origin snapshot. Cloning a snapshot is faster than copying data from the snapshot to a new volume and doesn't consume disk throughput. However, the origin snapshot can't be deleted if there is a volume using its copied data. </p> </li> <li> <p> <code>FULL_COPY</code> - Copies all data from the snapshot to the new volume. </p> </li> </ul>",
          ),
        ),
      ]),
    }),
    v.description(
      'The snapshot configuration to use when creating an OpenZFS volume from a snapshot. ',
    ),
  ),
  v.metadata({ ref: 'CreateOpenZFSOriginSnapshotConfiguration' }),
)

export type CreateOpenZFSOriginSnapshotConfiguration = v.InferOutput<
  typeof CreateOpenZFSOriginSnapshotConfigurationSchema
>

export const CreateOpenZFSVolumeConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      ParentVolumeId: v.intersect([
        VolumeIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the volume to use as the parent volume of the volume that you are creating.',
          ),
        ),
      ]),
      StorageCapacityReservationGiB: v.optional(
        v.intersect([
          IntegerNoMaxFromNegativeOneSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the amount of storage in gibibytes (GiB) to reserve from the parent volume. Setting <code>StorageCapacityReservationGiB</code> guarantees that the specified amount of storage space on the parent volume will always be available for the volume. You can\'t reserve more storage than the parent volume has. To <i>not</i> specify a storage capacity reservation, set this to <code>0</code> or <code>-1</code>. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/managing-volumes.html#volume-properties">Volume properties</a> in the <i>Amazon FSx for OpenZFS User Guide</i>.',
            ),
          ),
        ]),
      ),
      StorageCapacityQuotaGiB: v.optional(
        v.intersect([
          IntegerNoMaxFromNegativeOneSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Sets the maximum storage size in gibibytes (GiB) for the volume. You can specify a quota that is larger than the storage on the parent volume. A volume quota limits the amount of storage that the volume can consume to the configured amount, but does not guarantee the space will be available on the parent volume. To guarantee quota space, you must also set <code>StorageCapacityReservationGiB</code>. To <i>not</i> specify a storage capacity quota, set this to <code>-1</code>. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/managing-volumes.html#volume-properties">Volume properties</a> in the <i>Amazon FSx for OpenZFS User Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      RecordSizeKiB: v.optional(
        v.intersect([
          IntegerRecordSizeKiBSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the suggested block size for a volume in a ZFS dataset, in kibibytes (KiB). Valid values are 4, 8, 16, 32, 64, 128, 256, 512, or 1024 KiB. The default is 128 KiB. We recommend using the default setting for the majority of use cases. Generally, workloads that write in fixed small or large record sizes may benefit from setting a custom record size, like database workloads (small record size) or media streaming workloads (large record size). For additional guidance on when to set a custom record size, see <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/performance.html#record-size-performance"> ZFS Record size</a> in the <i>Amazon FSx for OpenZFS User Guide</i>.',
            ),
          ),
        ]),
      ),
      DataCompressionType: v.optional(
        v.intersect([
          OpenZFSDataCompressionTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the method used to compress the data on the volume. The compression type is <code>NONE</code> by default.</p> <ul> <li> <p> <code>NONE</code> - Doesn\'t compress the data on the volume. <code>NONE</code> is the default.</p> </li> <li> <p> <code>ZSTD</code> - Compresses the data in the volume using the Zstandard (ZSTD) compression algorithm. ZSTD compression provides a higher level of data compression and higher read throughput performance than LZ4 compression.</p> </li> <li> <p> <code>LZ4</code> - Compresses the data in the volume using the LZ4 compression algorithm. LZ4 compression provides a lower level of compression and higher write throughput performance than ZSTD compression.</p> </li> </ul> <p>For more information about volume compression types and the performance of your Amazon FSx for OpenZFS file system, see <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/performance.html#performance-tips-zfs"> Tips for maximizing performance</a> File system and volume settings in the <i>Amazon FSx for OpenZFS User Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      CopyTagsToSnapshots: v.optional(
        v.intersect([
          FlagSchema,
          v.pipe(
            v.any(),
            v.description(
              "A Boolean value indicating whether tags for the volume should be copied to snapshots. This value defaults to <code>false</code>. If it's set to <code>true</code>, all tags for the volume are copied to snapshots where the user doesn't specify tags. If this value is <code>true</code>, and you specify one or more tags, only the specified tags are copied to snapshots. If you specify one or more tags when creating the snapshot, no tags are copied from the volume, regardless of this value.",
            ),
          ),
        ]),
      ),
      OriginSnapshot: v.optional(
        v.intersect([
          CreateOpenZFSOriginSnapshotConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The configuration object that specifies the snapshot to use as the origin of the data for the volume.',
            ),
          ),
        ]),
      ),
      ReadOnly: v.optional(
        v.intersect([
          ReadOnlySchema,
          v.pipe(
            v.any(),
            v.description('A Boolean value indicating whether the volume is read-only.'),
          ),
        ]),
      ),
      NfsExports: v.optional(
        v.intersect([
          OpenZFSNfsExportsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The configuration object for mounting a Network File System (NFS) file system.',
            ),
          ),
        ]),
      ),
      UserAndGroupQuotas: v.optional(
        v.intersect([
          OpenZFSUserAndGroupQuotasSchema,
          v.pipe(
            v.any(),
            v.description(
              'An object specifying how much storage users or groups can use on the volume.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Specifies the configuration of the Amazon FSx for OpenZFS volume that you are creating.',
    ),
  ),
  v.metadata({ ref: 'CreateOpenZFSVolumeConfiguration' }),
)

export type CreateOpenZFSVolumeConfiguration = v.InferOutput<
  typeof CreateOpenZFSVolumeConfigurationSchema
>

export const CreateVolumeRequestSchema = v.pipe(
  v.object({
    ClientRequestToken: v.optional(ClientRequestTokenSchema),
    VolumeType: v.intersect([
      VolumeTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the type of volume to create; <code>ONTAP</code> and <code>OPENZFS</code> are the only valid volume types.',
        ),
      ),
    ]),
    Name: v.intersect([
      VolumeNameSchema,
      v.pipe(v.any(), v.description("Specifies the name of the volume that you're creating.")),
    ]),
    OntapConfiguration: v.optional(
      v.intersect([
        CreateOntapVolumeConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the configuration to use when creating the ONTAP volume.'),
        ),
      ]),
    ),
    Tags: v.optional(TagsSchema),
    OpenZFSConfiguration: v.optional(
      v.intersect([
        CreateOpenZFSVolumeConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the configuration to use when creating the OpenZFS volume.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateVolumeRequest' }),
)

export type CreateVolumeRequest = v.InferOutput<typeof CreateVolumeRequestSchema>

export const MissingVolumeConfigurationSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MissingVolumeConfiguration' }),
)

export type MissingVolumeConfiguration = v.InferOutput<typeof MissingVolumeConfigurationSchema>

export const StorageVirtualMachineNotFoundSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'StorageVirtualMachineNotFound' }),
)

export type StorageVirtualMachineNotFound = v.InferOutput<
  typeof StorageVirtualMachineNotFoundSchema
>

export const CreateVolumeFromBackupResponseSchema = v.pipe(
  v.partial(
    v.object({
      Volume: v.intersect([
        VolumeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returned after a successful <code>CreateVolumeFromBackup</code> API operation, describing the volume just created.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateVolumeFromBackupResponse' }),
)

export type CreateVolumeFromBackupResponse = v.InferOutput<
  typeof CreateVolumeFromBackupResponseSchema
>

export const CreateVolumeFromBackupRequestSchema = v.pipe(
  v.object({
    BackupId: BackupIdSchema,
    ClientRequestToken: v.optional(ClientRequestTokenSchema),
    Name: v.intersect([
      VolumeNameSchema,
      v.pipe(v.any(), v.description("The name of the new volume you're creating.")),
    ]),
    OntapConfiguration: v.optional(
      v.intersect([
        CreateOntapVolumeConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the configuration of the ONTAP volume that you are creating.'),
        ),
      ]),
    ),
    Tags: v.optional(TagsSchema),
  }),
  v.metadata({ ref: 'CreateVolumeFromBackupRequest' }),
)

export type CreateVolumeFromBackupRequest = v.InferOutput<
  typeof CreateVolumeFromBackupRequestSchema
>

export const DeleteBackupResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BackupId: v.intersect([
          BackupIdSchema,
          v.pipe(v.any(), v.description('The ID of the backup that was deleted.')),
        ]),
        Lifecycle: v.intersect([
          BackupLifecycleSchema,
          v.pipe(
            v.any(),
            v.description(
              'The lifecycle status of the backup. If the <code>DeleteBackup</code> operation is successful, the status is <code>DELETED</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The response object for the <code>DeleteBackup</code> operation.'),
    v.metadata({ examples: [{ BackupId: 'backup-03e3c82e0183b7b6b', Lifecycle: 'DELETED' }] }),
  ),
  v.metadata({ ref: 'DeleteBackupResponse' }),
)

export type DeleteBackupResponse = v.InferOutput<typeof DeleteBackupResponseSchema>

export const DeleteBackupRequestSchema = v.pipe(
  v.pipe(
    v.object({
      BackupId: v.intersect([
        BackupIdSchema,
        v.pipe(v.any(), v.description('The ID of the backup that you want to delete.')),
      ]),
      ClientRequestToken: v.optional(
        v.intersect([
          ClientRequestTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'A string of up to 63 ASCII characters that Amazon FSx uses to ensure idempotent deletion. This parameter is automatically filled on your behalf when using the CLI or SDK.',
            ),
          ),
        ]),
      ),
    }),
    v.description('The request object for the <code>DeleteBackup</code> operation.'),
  ),
  v.metadata({ ref: 'DeleteBackupRequest' }),
)

export type DeleteBackupRequest = v.InferOutput<typeof DeleteBackupRequestSchema>

export const BackupRestoringSchema = v.pipe(v.any(), v.metadata({ ref: 'BackupRestoring' }))

export type BackupRestoring = v.InferOutput<typeof BackupRestoringSchema>

export const BackupBeingCopiedSchema = v.pipe(v.any(), v.metadata({ ref: 'BackupBeingCopied' }))

export type BackupBeingCopied = v.InferOutput<typeof BackupBeingCopiedSchema>

export const DeleteDataInFileSystemSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'DeleteDataInFileSystem' }),
)

export type DeleteDataInFileSystem = v.InferOutput<typeof DeleteDataInFileSystemSchema>

export const DeleteDataRepositoryAssociationResponseSchema = v.pipe(
  v.partial(
    v.object({
      AssociationId: v.intersect([
        DataRepositoryAssociationIdSchema,
        v.pipe(v.any(), v.description('The ID of the data repository association being deleted.')),
      ]),
      Lifecycle: v.intersect([
        DataRepositoryLifecycleSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the lifecycle state of the data repository association being deleted.',
          ),
        ),
      ]),
      DeleteDataInFileSystem: v.intersect([
        DeleteDataInFileSystemSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether data in the file system that corresponds to the data repository association is being deleted. Default is <code>false</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteDataRepositoryAssociationResponse' }),
)

export type DeleteDataRepositoryAssociationResponse = v.InferOutput<
  typeof DeleteDataRepositoryAssociationResponseSchema
>

export const DeleteDataRepositoryAssociationRequestSchema = v.pipe(
  v.object({
    AssociationId: v.intersect([
      DataRepositoryAssociationIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the data repository association that you want to delete.'),
      ),
    ]),
    ClientRequestToken: v.optional(ClientRequestTokenSchema),
    DeleteDataInFileSystem: v.optional(
      v.intersect([
        DeleteDataInFileSystemSchema,
        v.pipe(
          v.any(),
          v.description(
            'Set to <code>true</code> to delete the data in the file system that corresponds to the data repository association.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DeleteDataRepositoryAssociationRequest' }),
)

export type DeleteDataRepositoryAssociationRequest = v.InferOutput<
  typeof DeleteDataRepositoryAssociationRequestSchema
>

export const DataRepositoryAssociationNotFoundSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DataRepositoryAssociationNotFound' }),
)

export type DataRepositoryAssociationNotFound = v.InferOutput<
  typeof DataRepositoryAssociationNotFoundSchema
>

export const DeleteFileCacheResponseSchema = v.pipe(
  v.partial(
    v.object({
      FileCacheId: v.intersect([
        FileCacheIdSchema,
        v.pipe(v.any(), v.description("The ID of the cache that's being deleted.")),
      ]),
      Lifecycle: v.intersect([
        FileCacheLifecycleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The cache lifecycle for the deletion request. If the <code>DeleteFileCache</code> operation is successful, this status is <code>DELETING</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteFileCacheResponse' }),
)

export type DeleteFileCacheResponse = v.InferOutput<typeof DeleteFileCacheResponseSchema>

export const DeleteFileCacheRequestSchema = v.pipe(
  v.object({
    FileCacheId: v.intersect([
      FileCacheIdSchema,
      v.pipe(v.any(), v.description("The ID of the cache that's being deleted.")),
    ]),
    ClientRequestToken: v.optional(ClientRequestTokenSchema),
  }),
  v.metadata({ ref: 'DeleteFileCacheRequest' }),
)

export type DeleteFileCacheRequest = v.InferOutput<typeof DeleteFileCacheRequestSchema>

export const FileCacheNotFoundSchema = v.pipe(v.any(), v.metadata({ ref: 'FileCacheNotFound' }))

export type FileCacheNotFound = v.InferOutput<typeof FileCacheNotFoundSchema>

export const DeleteFileSystemWindowsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FinalBackupId: v.intersect([
          BackupIdSchema,
          v.pipe(v.any(), v.description('The ID of the final backup for this file system.')),
        ]),
        FinalBackupTags: v.intersect([
          TagsSchema,
          v.pipe(v.any(), v.description('The set of tags applied to the final backup.')),
        ]),
      }),
    ),
    v.description(
      'The response object for the Microsoft Windows file system used in the <code>DeleteFileSystem</code> operation.',
    ),
  ),
  v.metadata({ ref: 'DeleteFileSystemWindowsResponse' }),
)

export type DeleteFileSystemWindowsResponse = v.InferOutput<
  typeof DeleteFileSystemWindowsResponseSchema
>

export const DeleteFileSystemLustreResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FinalBackupId: v.intersect([
          BackupIdSchema,
          v.pipe(v.any(), v.description('The ID of the final backup for this file system.')),
        ]),
        FinalBackupTags: v.intersect([
          TagsSchema,
          v.pipe(v.any(), v.description('The set of tags applied to the final backup.')),
        ]),
      }),
    ),
    v.description(
      'The response object for the Amazon FSx for Lustre file system being deleted in the <code>DeleteFileSystem</code> operation.',
    ),
  ),
  v.metadata({ ref: 'DeleteFileSystemLustreResponse' }),
)

export type DeleteFileSystemLustreResponse = v.InferOutput<
  typeof DeleteFileSystemLustreResponseSchema
>

export const DeleteFileSystemOpenZFSResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ FinalBackupId: BackupIdSchema, FinalBackupTags: TagsSchema })),
    v.description(
      "The response object for the Amazon FSx for OpenZFS file system that's being deleted in the <code>DeleteFileSystem</code> operation.",
    ),
  ),
  v.metadata({ ref: 'DeleteFileSystemOpenZFSResponse' }),
)

export type DeleteFileSystemOpenZFSResponse = v.InferOutput<
  typeof DeleteFileSystemOpenZFSResponseSchema
>

export const DeleteFileSystemResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FileSystemId: v.intersect([
          FileSystemIdSchema,
          v.pipe(v.any(), v.description("The ID of the file system that's being deleted.")),
        ]),
        Lifecycle: v.intersect([
          FileSystemLifecycleSchema,
          v.pipe(
            v.any(),
            v.description(
              'The file system lifecycle for the deletion request. If the <code>DeleteFileSystem</code> operation is successful, this status is <code>DELETING</code>.',
            ),
          ),
        ]),
        WindowsResponse: DeleteFileSystemWindowsResponseSchema,
        LustreResponse: DeleteFileSystemLustreResponseSchema,
        OpenZFSResponse: v.intersect([
          DeleteFileSystemOpenZFSResponseSchema,
          v.pipe(
            v.any(),
            v.description(
              "The response object for the OpenZFS file system that's being deleted in the <code>DeleteFileSystem</code> operation.",
            ),
          ),
        ]),
      }),
    ),
    v.description('The response object for the <code>DeleteFileSystem</code> operation.'),
    v.metadata({ examples: [{ FileSystemId: 'fs-0498eed5fe91001ec', Lifecycle: 'DELETING' }] }),
  ),
  v.metadata({ ref: 'DeleteFileSystemResponse' }),
)

export type DeleteFileSystemResponse = v.InferOutput<typeof DeleteFileSystemResponseSchema>

export const DeleteFileSystemWindowsConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SkipFinalBackup: v.intersect([
          FlagSchema,
          v.pipe(
            v.any(),
            v.description(
              'By default, Amazon FSx for Windows takes a final backup on your behalf when the <code>DeleteFileSystem</code> operation is invoked. Doing this helps protect you from data loss, and we highly recommend taking the final backup. If you want to skip this backup, use this flag to do so.',
            ),
          ),
        ]),
        FinalBackupTags: v.intersect([
          TagsSchema,
          v.pipe(v.any(), v.description('A set of tags for your final backup.')),
        ]),
      }),
    ),
    v.description(
      'The configuration object for the Microsoft Windows file system used in the <code>DeleteFileSystem</code> operation.',
    ),
  ),
  v.metadata({ ref: 'DeleteFileSystemWindowsConfiguration' }),
)

export type DeleteFileSystemWindowsConfiguration = v.InferOutput<
  typeof DeleteFileSystemWindowsConfigurationSchema
>

export const DeleteFileSystemLustreConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SkipFinalBackup: v.intersect([
          FlagSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Set <code>SkipFinalBackup</code> to false if you want to take a final backup of the file system you are deleting. By default, Amazon FSx will not take a final backup on your behalf when the <code>DeleteFileSystem</code> operation is invoked. (Default = true)</p> <note> <p>The <code>fsx:CreateBackup</code> permission is required if you set <code>SkipFinalBackup</code> to <code>false</code> in order to delete the file system and take a final backup.</p> </note>',
            ),
          ),
        ]),
        FinalBackupTags: v.intersect([
          TagsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Use if <code>SkipFinalBackup</code> is set to <code>false</code>, and you want to apply an array of tags to the final backup. If you have set the file system property <code>CopyTagsToBackups</code> to true, and you specify one or more <code>FinalBackupTags</code> when deleting a file system, Amazon FSx will not copy any existing file system tags to the backup.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The configuration object for the Amazon FSx for Lustre file system being deleted in the <code>DeleteFileSystem</code> operation.',
    ),
  ),
  v.metadata({ ref: 'DeleteFileSystemLustreConfiguration' }),
)

export type DeleteFileSystemLustreConfiguration = v.InferOutput<
  typeof DeleteFileSystemLustreConfigurationSchema
>

export const DeleteFileSystemOpenZFSOptionSchema = v.pipe(
  v.literal('DELETE_CHILD_VOLUMES_AND_SNAPSHOTS'),
  v.metadata({ ref: 'DeleteFileSystemOpenZFSOption' }),
)

export type DeleteFileSystemOpenZFSOption = v.InferOutput<
  typeof DeleteFileSystemOpenZFSOptionSchema
>

export const DeleteFileSystemOpenZFSOptionsSchema = v.pipe(
  v.pipe(v.array(DeleteFileSystemOpenZFSOptionSchema), v.maxLength(1)),
  v.metadata({ ref: 'DeleteFileSystemOpenZFSOptions' }),
)

export type DeleteFileSystemOpenZFSOptions = v.InferOutput<
  typeof DeleteFileSystemOpenZFSOptionsSchema
>

export const DeleteFileSystemOpenZFSConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SkipFinalBackup: v.intersect([
          FlagSchema,
          v.pipe(
            v.any(),
            v.description(
              'By default, Amazon FSx for OpenZFS takes a final backup on your behalf when the <code>DeleteFileSystem</code> operation is invoked. Doing this helps protect you from data loss, and we highly recommend taking the final backup. If you want to skip taking a final backup, set this value to <code>true</code>.',
            ),
          ),
        ]),
        FinalBackupTags: v.intersect([
          TagsSchema,
          v.pipe(
            v.any(),
            v.description("A list of tags to apply to the file system's final backup."),
          ),
        ]),
        Options: v.intersect([
          DeleteFileSystemOpenZFSOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              "To delete a file system if there are child volumes present below the root volume, use the string <code>DELETE_CHILD_VOLUMES_AND_SNAPSHOTS</code>. If your file system has child volumes and you don't use this option, the delete request will fail.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The configuration object for the Amazon FSx for OpenZFS file system used in the <code>DeleteFileSystem</code> operation.',
    ),
  ),
  v.metadata({ ref: 'DeleteFileSystemOpenZFSConfiguration' }),
)

export type DeleteFileSystemOpenZFSConfiguration = v.InferOutput<
  typeof DeleteFileSystemOpenZFSConfigurationSchema
>

export const DeleteFileSystemRequestSchema = v.pipe(
  v.pipe(
    v.object({
      FileSystemId: v.intersect([
        FileSystemIdSchema,
        v.pipe(v.any(), v.description('The ID of the file system that you want to delete.')),
      ]),
      ClientRequestToken: v.optional(
        v.intersect([
          ClientRequestTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'A string of up to 63 ASCII characters that Amazon FSx uses to ensure idempotent deletion. This token is automatically filled on your behalf when using the Command Line Interface (CLI) or an Amazon Web Services SDK.',
            ),
          ),
        ]),
      ),
      WindowsConfiguration: v.optional(DeleteFileSystemWindowsConfigurationSchema),
      LustreConfiguration: v.optional(DeleteFileSystemLustreConfigurationSchema),
      OpenZFSConfiguration: v.optional(
        v.intersect([
          DeleteFileSystemOpenZFSConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The configuration object for the OpenZFS file system used in the <code>DeleteFileSystem</code> operation.',
            ),
          ),
        ]),
      ),
    }),
    v.description('The request object for <code>DeleteFileSystem</code> operation.'),
  ),
  v.metadata({ ref: 'DeleteFileSystemRequest' }),
)

export type DeleteFileSystemRequest = v.InferOutput<typeof DeleteFileSystemRequestSchema>

export const DeleteSnapshotResponseSchema = v.pipe(
  v.partial(
    v.object({
      SnapshotId: v.intersect([
        SnapshotIdSchema,
        v.pipe(v.any(), v.description('The ID of the deleted snapshot.')),
      ]),
      Lifecycle: v.intersect([
        SnapshotLifecycleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The lifecycle status of the snapshot. If the <code>DeleteSnapshot</code> operation is successful, this status is <code>DELETING</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteSnapshotResponse' }),
)

export type DeleteSnapshotResponse = v.InferOutput<typeof DeleteSnapshotResponseSchema>

export const DeleteSnapshotRequestSchema = v.pipe(
  v.object({
    ClientRequestToken: v.optional(ClientRequestTokenSchema),
    SnapshotId: v.intersect([
      SnapshotIdSchema,
      v.pipe(v.any(), v.description('The ID of the snapshot that you want to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteSnapshotRequest' }),
)

export type DeleteSnapshotRequest = v.InferOutput<typeof DeleteSnapshotRequestSchema>

export const SnapshotNotFoundSchema = v.pipe(v.any(), v.metadata({ ref: 'SnapshotNotFound' }))

export type SnapshotNotFound = v.InferOutput<typeof SnapshotNotFoundSchema>

export const DeleteStorageVirtualMachineResponseSchema = v.pipe(
  v.partial(
    v.object({
      StorageVirtualMachineId: v.intersect([
        StorageVirtualMachineIdSchema,
        v.pipe(v.any(), v.description('The ID of the SVM Amazon FSx is deleting.')),
      ]),
      Lifecycle: v.intersect([
        StorageVirtualMachineLifecycleSchema,
        v.pipe(v.any(), v.description('Describes the lifecycle state of the SVM being deleted.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteStorageVirtualMachineResponse' }),
)

export type DeleteStorageVirtualMachineResponse = v.InferOutput<
  typeof DeleteStorageVirtualMachineResponseSchema
>

export const DeleteStorageVirtualMachineRequestSchema = v.pipe(
  v.object({
    ClientRequestToken: v.optional(ClientRequestTokenSchema),
    StorageVirtualMachineId: v.intersect([
      StorageVirtualMachineIdSchema,
      v.pipe(v.any(), v.description('The ID of the SVM that you want to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteStorageVirtualMachineRequest' }),
)

export type DeleteStorageVirtualMachineRequest = v.InferOutput<
  typeof DeleteStorageVirtualMachineRequestSchema
>

export const DeleteVolumeOntapResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ FinalBackupId: BackupIdSchema, FinalBackupTags: TagsSchema })),
    v.description(
      'The response object for the Amazon FSx for NetApp ONTAP volume being deleted in the <code>DeleteVolume</code> operation.',
    ),
  ),
  v.metadata({ ref: 'DeleteVolumeOntapResponse' }),
)

export type DeleteVolumeOntapResponse = v.InferOutput<typeof DeleteVolumeOntapResponseSchema>

export const DeleteVolumeResponseSchema = v.pipe(
  v.partial(
    v.object({
      VolumeId: v.intersect([
        VolumeIdSchema,
        v.pipe(v.any(), v.description("The ID of the volume that's being deleted.")),
      ]),
      Lifecycle: v.intersect([
        VolumeLifecycleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The lifecycle state of the volume being deleted. If the <code>DeleteVolume</code> operation is successful, this value is <code>DELETING</code>.',
          ),
        ),
      ]),
      OntapResponse: v.intersect([
        DeleteVolumeOntapResponseSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returned after a <code>DeleteVolume</code> request, showing the status of the delete request.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteVolumeResponse' }),
)

export type DeleteVolumeResponse = v.InferOutput<typeof DeleteVolumeResponseSchema>

export const DeleteVolumeOntapConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SkipFinalBackup: v.intersect([
          FlagSchema,
          v.pipe(
            v.any(),
            v.description(
              'Set to true if you want to skip taking a final backup of the volume you are deleting.',
            ),
          ),
        ]),
        FinalBackupTags: TagsSchema,
      }),
    ),
    v.description('Use to specify skipping a final backup, or to add tags to a final backup.'),
  ),
  v.metadata({ ref: 'DeleteVolumeOntapConfiguration' }),
)

export type DeleteVolumeOntapConfiguration = v.InferOutput<
  typeof DeleteVolumeOntapConfigurationSchema
>

export const DeleteOpenZFSVolumeOptionSchema = v.pipe(
  v.literal('DELETE_CHILD_VOLUMES_AND_SNAPSHOTS'),
  v.metadata({ ref: 'DeleteOpenZFSVolumeOption' }),
)

export type DeleteOpenZFSVolumeOption = v.InferOutput<typeof DeleteOpenZFSVolumeOptionSchema>

export const DeleteOpenZFSVolumeOptionsSchema = v.pipe(
  v.pipe(v.array(DeleteOpenZFSVolumeOptionSchema), v.maxLength(1)),
  v.metadata({ ref: 'DeleteOpenZFSVolumeOptions' }),
)

export type DeleteOpenZFSVolumeOptions = v.InferOutput<typeof DeleteOpenZFSVolumeOptionsSchema>

export const DeleteVolumeOpenZFSConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Options: v.intersect([
          DeleteOpenZFSVolumeOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              "To delete the volume's child volumes, snapshots, and clones, use the string <code>DELETE_CHILD_VOLUMES_AND_SNAPSHOTS</code>.",
            ),
          ),
        ]),
      }),
    ),
    v.description('A value that specifies whether to delete all child volumes and snapshots. '),
  ),
  v.metadata({ ref: 'DeleteVolumeOpenZFSConfiguration' }),
)

export type DeleteVolumeOpenZFSConfiguration = v.InferOutput<
  typeof DeleteVolumeOpenZFSConfigurationSchema
>

export const DeleteVolumeRequestSchema = v.pipe(
  v.object({
    ClientRequestToken: v.optional(ClientRequestTokenSchema),
    VolumeId: v.intersect([
      VolumeIdSchema,
      v.pipe(v.any(), v.description('The ID of the volume that you are deleting.')),
    ]),
    OntapConfiguration: v.optional(
      v.intersect([
        DeleteVolumeOntapConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'For Amazon FSx for ONTAP volumes, specify whether to take a final backup of the volume and apply tags to the backup. To apply tags to the backup, you must have the <code>fsx:TagResource</code> permission.',
          ),
        ),
      ]),
    ),
    OpenZFSConfiguration: v.optional(
      v.intersect([
        DeleteVolumeOpenZFSConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'For Amazon FSx for OpenZFS volumes, specify whether to delete all child volumes and snapshots.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DeleteVolumeRequest' }),
)

export type DeleteVolumeRequest = v.InferOutput<typeof DeleteVolumeRequestSchema>

export const BackupsSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(BackupSchema), v.maxLength(50)),
    v.description('A list of file system backups.'),
  ),
  v.metadata({ ref: 'Backups' }),
)

export type Backups = v.InferOutput<typeof BackupsSchema>

export const NextTokenSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/),
      v.minCodePoints(1),
      v.maxCodePoints(255),
    ),
    v.description(
      '(Optional) Opaque pagination token returned from a previous operation (String). If present, this token indicates from what point you can continue processing the request, where the previous <code>NextToken</code> value left off.',
    ),
  ),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const DescribeBackupsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Backups: v.intersect([
          BackupsSchema,
          v.pipe(v.any(), v.description('An array of backups.')),
        ]),
        NextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'A <code>NextToken</code> value is present if there are more backups than returned in the response. You can use the <code>NextToken</code> value in the subsequent request to fetch the backups. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('Response object for the <code>DescribeBackups</code> operation.'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'DescribeBackupsResponse' }),
)

export type DescribeBackupsResponse = v.InferOutput<typeof DescribeBackupsResponseSchema>

export const BackupIdsSchema = v.pipe(
  v.pipe(v.pipe(v.array(BackupIdSchema), v.maxLength(50)), v.description('A list of backup IDs.')),
  v.metadata({ ref: 'BackupIds' }),
)

export type BackupIds = v.InferOutput<typeof BackupIdsSchema>

export const FilterNameSchema = v.pipe(
  v.pipe(
    v.picklist([
      'file-system-id',
      'backup-type',
      'file-system-type',
      'volume-id',
      'data-repository-type',
      'file-cache-id',
      'file-cache-type',
    ]),
    v.description('The name for a filter.'),
  ),
  v.metadata({ ref: 'FilterName' }),
)

export type FilterName = v.InferOutput<typeof FilterNameSchema>

export const FilterValueSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^[0-9a-zA-Z\*\.\\/\?\-\_]*$/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    v.description('The value for a filter.'),
  ),
  v.metadata({ ref: 'FilterValue' }),
)

export type FilterValue = v.InferOutput<typeof FilterValueSchema>

export const FilterValuesSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(FilterValueSchema), v.maxLength(20)),
    v.description('A list of filter values.'),
  ),
  v.metadata({ ref: 'FilterValues' }),
)

export type FilterValues = v.InferOutput<typeof FilterValuesSchema>

export const FilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          FilterNameSchema,
          v.pipe(v.any(), v.description('The name for this filter.')),
        ]),
        Values: v.intersect([
          FilterValuesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The values of the filter. These are all the values for any of the applied filters.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A filter used to restrict the results of describe calls. You can use multiple filters to return results that meet all applied filter requirements.',
    ),
  ),
  v.metadata({ ref: 'Filter' }),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const FiltersSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(FilterSchema), v.maxLength(10)),
    v.description('A list of <code>Filter</code> elements.'),
  ),
  v.metadata({ ref: 'Filters' }),
)

export type Filters = v.InferOutput<typeof FiltersSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
    v.description(
      'The maximum number of resources to return in the response. This value must be an integer greater than zero.',
    ),
  ),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const DescribeBackupsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BackupIds: v.intersect([
          BackupIdsSchema,
          v.pipe(
            v.any(),
            v.description(
              "The IDs of the backups that you want to retrieve. This parameter value overrides any filters. If any IDs aren't found, a <code>BackupNotFound</code> error occurs.",
            ),
          ),
        ]),
        Filters: v.intersect([
          FiltersSchema,
          v.pipe(
            v.any(),
            v.description(
              'The filters structure. The supported names are <code>file-system-id</code>, <code>backup-type</code>, <code>file-system-type</code>, and <code>volume-id</code>.',
            ),
          ),
        ]),
        MaxResults: v.intersect([
          MaxResultsSchema,
          v.pipe(
            v.any(),
            v.description(
              "Maximum number of backups to return in the response. This parameter value must be greater than 0. The number of items that Amazon FSx returns is the minimum of the <code>MaxResults</code> parameter specified in the request and the service's internal maximum number of items per page.",
            ),
          ),
        ]),
        NextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'An opaque pagination token returned from a previous <code>DescribeBackups</code> operation. If a token is present, the operation continues the list from where the returning call left off.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The request object for the <code>DescribeBackups</code> operation.'),
  ),
  v.metadata({ ref: 'DescribeBackupsRequest' }),
)

export type DescribeBackupsRequest = v.InferOutput<typeof DescribeBackupsRequestSchema>

export const DataRepositoryAssociationsSchema = v.pipe(
  v.pipe(v.array(DataRepositoryAssociationSchema), v.maxLength(100)),
  v.metadata({ ref: 'DataRepositoryAssociations' }),
)

export type DataRepositoryAssociations = v.InferOutput<typeof DataRepositoryAssociationsSchema>

export const DescribeDataRepositoryAssociationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Associations: v.intersect([
        DataRepositoryAssociationsSchema,
        v.pipe(
          v.any(),
          v.description('An array of one or more data repository association descriptions.'),
        ),
      ]),
      NextToken: NextTokenSchema,
    }),
  ),
  v.metadata({ ref: 'DescribeDataRepositoryAssociationsResponse' }),
)

export type DescribeDataRepositoryAssociationsResponse = v.InferOutput<
  typeof DescribeDataRepositoryAssociationsResponseSchema
>

export const LimitedMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)),
  v.metadata({ ref: 'LimitedMaxResults' }),
)

export type LimitedMaxResults = v.InferOutput<typeof LimitedMaxResultsSchema>

export const DescribeDataRepositoryAssociationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      AssociationIds: v.intersect([
        DataRepositoryAssociationIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            'IDs of the data repository associations whose descriptions you want to retrieve (String).',
          ),
        ),
      ]),
      Filters: FiltersSchema,
      MaxResults: v.intersect([
        LimitedMaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of resources to return in the response. This value must be an integer greater than zero.',
          ),
        ),
      ]),
      NextToken: NextTokenSchema,
    }),
  ),
  v.metadata({ ref: 'DescribeDataRepositoryAssociationsRequest' }),
)

export type DescribeDataRepositoryAssociationsRequest = v.InferOutput<
  typeof DescribeDataRepositoryAssociationsRequestSchema
>

export const InvalidDataRepositoryTypeSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidDataRepositoryType' }),
)

export type InvalidDataRepositoryType = v.InferOutput<typeof InvalidDataRepositoryTypeSchema>

export const DataRepositoryTasksSchema = v.pipe(
  v.pipe(v.array(DataRepositoryTaskSchema), v.maxLength(50)),
  v.metadata({ ref: 'DataRepositoryTasks' }),
)

export type DataRepositoryTasks = v.InferOutput<typeof DataRepositoryTasksSchema>

export const DescribeDataRepositoryTasksResponseSchema = v.pipe(
  v.partial(
    v.object({
      DataRepositoryTasks: v.intersect([
        DataRepositoryTasksSchema,
        v.pipe(
          v.any(),
          v.description('The collection of data repository task descriptions returned.'),
        ),
      ]),
      NextToken: NextTokenSchema,
    }),
  ),
  v.metadata({ ref: 'DescribeDataRepositoryTasksResponse' }),
)

export type DescribeDataRepositoryTasksResponse = v.InferOutput<
  typeof DescribeDataRepositoryTasksResponseSchema
>

export const TaskIdsSchema = v.pipe(
  v.pipe(v.array(TaskIdSchema), v.maxLength(50)),
  v.metadata({ ref: 'TaskIds' }),
)

export type TaskIds = v.InferOutput<typeof TaskIdsSchema>

export const DataRepositoryTaskFilterNameSchema = v.pipe(
  v.picklist([
    'file-system-id',
    'task-lifecycle',
    'data-repository-association-id',
    'file-cache-id',
  ]),
  v.metadata({ ref: 'DataRepositoryTaskFilterName' }),
)

export type DataRepositoryTaskFilterName = v.InferOutput<typeof DataRepositoryTaskFilterNameSchema>

export const DataRepositoryTaskFilterValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[0-9a-zA-Z\*\.\\/\?\-\_]*$/),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'DataRepositoryTaskFilterValue' }),
)

export type DataRepositoryTaskFilterValue = v.InferOutput<
  typeof DataRepositoryTaskFilterValueSchema
>

export const DataRepositoryTaskFilterValuesSchema = v.pipe(
  v.pipe(v.array(DataRepositoryTaskFilterValueSchema), v.maxLength(20)),
  v.metadata({ ref: 'DataRepositoryTaskFilterValues' }),
)

export type DataRepositoryTaskFilterValues = v.InferOutput<
  typeof DataRepositoryTaskFilterValuesSchema
>

export const DataRepositoryTaskFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          DataRepositoryTaskFilterNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Name of the task property to use in filtering the tasks returned in the response.</p> <ul> <li> <p>Use <code>file-system-id</code> to retrieve data repository tasks for specific file systems.</p> </li> <li> <p>Use <code>task-lifecycle</code> to retrieve data repository tasks with one or more specific lifecycle states, as follows: CANCELED, EXECUTING, FAILED, PENDING, and SUCCEEDED.</p> </li> </ul>',
            ),
          ),
        ]),
        Values: v.intersect([
          DataRepositoryTaskFilterValuesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Use Values to include the specific file system IDs and task lifecycle states for the filters you are using.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '(Optional) An array of filter objects you can use to filter the response of data repository tasks you will see in the the response. You can filter the tasks returned in the response by one or more file system IDs, task lifecycles, and by task type. A filter object consists of a filter <code>Name</code>, and one or more <code>Values</code> for the filter.',
    ),
  ),
  v.metadata({ ref: 'DataRepositoryTaskFilter' }),
)

export type DataRepositoryTaskFilter = v.InferOutput<typeof DataRepositoryTaskFilterSchema>

export const DataRepositoryTaskFiltersSchema = v.pipe(
  v.pipe(v.array(DataRepositoryTaskFilterSchema), v.maxLength(3)),
  v.metadata({ ref: 'DataRepositoryTaskFilters' }),
)

export type DataRepositoryTaskFilters = v.InferOutput<typeof DataRepositoryTaskFiltersSchema>

export const DescribeDataRepositoryTasksRequestSchema = v.pipe(
  v.partial(
    v.object({
      TaskIds: v.intersect([
        TaskIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Optional) IDs of the tasks whose descriptions you want to retrieve (String).',
          ),
        ),
      ]),
      Filters: v.intersect([
        DataRepositoryTaskFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Optional) You can use filters to narrow the <code>DescribeDataRepositoryTasks</code> response to include just tasks for specific file systems, or tasks in a specific lifecycle state.',
          ),
        ),
      ]),
      MaxResults: MaxResultsSchema,
      NextToken: NextTokenSchema,
    }),
  ),
  v.metadata({ ref: 'DescribeDataRepositoryTasksRequest' }),
)

export type DescribeDataRepositoryTasksRequest = v.InferOutput<
  typeof DescribeDataRepositoryTasksRequestSchema
>

export const FileCacheSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OwnerId: AWSAccountIdSchema,
        CreationTime: CreationTimeSchema,
        FileCacheId: v.intersect([
          FileCacheIdSchema,
          v.pipe(v.any(), v.description('The system-generated, unique ID of the cache.')),
        ]),
        FileCacheType: v.intersect([
          FileCacheTypeSchema,
          v.pipe(v.any(), v.description('The type of cache, which must be <code>LUSTRE</code>.')),
        ]),
        FileCacheTypeVersion: v.intersect([
          FileSystemTypeVersionSchema,
          v.pipe(
            v.any(),
            v.description('The Lustre version of the cache, which must be <code>2.12</code>.'),
          ),
        ]),
        Lifecycle: v.intersect([
          FileCacheLifecycleSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The lifecycle status of the cache. The following are the possible values and what they mean:</p> <ul> <li> <p> <code>AVAILABLE</code> - The cache is in a healthy state, and is reachable and available for use.</p> </li> <li> <p> <code>CREATING</code> - The new cache is being created.</p> </li> <li> <p> <code>DELETING</code> - An existing cache is being deleted.</p> </li> <li> <p> <code>UPDATING</code> - The cache is undergoing a customer-initiated update.</p> </li> <li> <p> <code>FAILED</code> - An existing cache has experienced an unrecoverable failure. When creating a new cache, the cache was unable to be created.</p> </li> </ul>',
            ),
          ),
        ]),
        FailureDetails: v.intersect([
          FileCacheFailureDetailsSchema,
          v.pipe(
            v.any(),
            v.description('A structure providing details of any failures that occurred.'),
          ),
        ]),
        StorageCapacity: v.intersect([
          StorageCapacitySchema,
          v.pipe(v.any(), v.description('The storage capacity of the cache in gibibytes (GiB).')),
        ]),
        VpcId: VpcIdSchema,
        SubnetIds: SubnetIdsSchema,
        NetworkInterfaceIds: NetworkInterfaceIdsSchema,
        DNSName: v.intersect([
          DNSNameSchema,
          v.pipe(v.any(), v.description('The Domain Name System (DNS) name for the cache.')),
        ]),
        KmsKeyId: v.intersect([
          KmsKeyIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the ID of the Key Management Service (KMS) key to use for encrypting data on an Amazon File Cache. If a <code>KmsKeyId</code> isn\'t specified, the Amazon FSx-managed KMS key for your account is used. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_Encrypt.html">Encrypt</a> in the <i>Key Management Service API Reference</i>.',
            ),
          ),
        ]),
        ResourceARN: ResourceARNSchema,
        LustreConfiguration: v.intersect([
          FileCacheLustreConfigurationSchema,
          v.pipe(v.any(), v.description('The configuration for the Amazon File Cache resource.')),
        ]),
        DataRepositoryAssociationIds: v.intersect([
          DataRepositoryAssociationIdsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of IDs of data repository associations that are associated with this cache.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A description of a specific Amazon File Cache resource, which is a response object from the <code>DescribeFileCaches</code> operation.',
    ),
  ),
  v.metadata({ ref: 'FileCache' }),
)

export type FileCache = v.InferOutput<typeof FileCacheSchema>

export const FileCachesSchema = v.pipe(
  v.pipe(v.array(FileCacheSchema), v.maxLength(50)),
  v.metadata({ ref: 'FileCaches' }),
)

export type FileCaches = v.InferOutput<typeof FileCachesSchema>

export const DescribeFileCachesResponseSchema = v.pipe(
  v.partial(
    v.object({
      FileCaches: v.intersect([
        FileCachesSchema,
        v.pipe(
          v.any(),
          v.description('The response object for the <code>DescribeFileCaches</code> operation.'),
        ),
      ]),
      NextToken: NextTokenSchema,
    }),
  ),
  v.metadata({ ref: 'DescribeFileCachesResponse' }),
)

export type DescribeFileCachesResponse = v.InferOutput<typeof DescribeFileCachesResponseSchema>

export const FileCacheIdsSchema = v.pipe(
  v.pipe(v.array(FileCacheIdSchema), v.maxLength(50)),
  v.metadata({ ref: 'FileCacheIds' }),
)

export type FileCacheIds = v.InferOutput<typeof FileCacheIdsSchema>

export const DescribeFileCachesRequestSchema = v.pipe(
  v.partial(
    v.object({
      FileCacheIds: v.intersect([
        FileCacheIdsSchema,
        v.pipe(
          v.any(),
          v.description('IDs of the caches whose descriptions you want to retrieve (String).'),
        ),
      ]),
      MaxResults: MaxResultsSchema,
      NextToken: NextTokenSchema,
    }),
  ),
  v.metadata({ ref: 'DescribeFileCachesRequest' }),
)

export type DescribeFileCachesRequest = v.InferOutput<typeof DescribeFileCachesRequestSchema>

export const DescribeFileSystemAliasesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Aliases: v.intersect([
          AliasesSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of one or more DNS aliases currently associated with the specified file system.',
            ),
          ),
        ]),
        NextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'Present if there are more DNS aliases than returned in the response (String). You can use the <code>NextToken</code> value in a later request to fetch additional descriptions. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('The response object for <code>DescribeFileSystemAliases</code> operation.'),
  ),
  v.metadata({ ref: 'DescribeFileSystemAliasesResponse' }),
)

export type DescribeFileSystemAliasesResponse = v.InferOutput<
  typeof DescribeFileSystemAliasesResponseSchema
>

export const DescribeFileSystemAliasesRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ClientRequestToken: v.optional(ClientRequestTokenSchema),
      FileSystemId: v.intersect([
        FileSystemIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the file system to return the associated DNS aliases for (String).',
          ),
        ),
      ]),
      MaxResults: v.optional(
        v.intersect([
          MaxResultsSchema,
          v.pipe(
            v.any(),
            v.description(
              "Maximum number of DNS aliases to return in the response (integer). This parameter value must be greater than 0. The number of items that Amazon FSx returns is the minimum of the <code>MaxResults</code> parameter specified in the request and the service's internal maximum number of items per page.",
            ),
          ),
        ]),
      ),
      NextToken: v.optional(
        v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'Opaque pagination token returned from a previous <code>DescribeFileSystemAliases</code> operation (String). If a token is included in the request, the action continues the list from where the previous returning call left off.',
            ),
          ),
        ]),
      ),
    }),
    v.description('The request object for <code>DescribeFileSystemAliases</code> operation.'),
  ),
  v.metadata({ ref: 'DescribeFileSystemAliasesRequest' }),
)

export type DescribeFileSystemAliasesRequest = v.InferOutput<
  typeof DescribeFileSystemAliasesRequestSchema
>

export const FileSystemsSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(FileSystemSchema), v.maxLength(50)),
    v.description('A list of file system resource descriptions.'),
  ),
  v.metadata({ ref: 'FileSystems' }),
)

export type FileSystems = v.InferOutput<typeof FileSystemsSchema>

export const DescribeFileSystemsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FileSystems: v.intersect([
          FileSystemsSchema,
          v.pipe(v.any(), v.description('An array of file system descriptions.')),
        ]),
        NextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'Present if there are more file systems than returned in the response (String). You can use the <code>NextToken</code> value in the later request to fetch the descriptions. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('The response object for <code>DescribeFileSystems</code> operation.'),
    v.metadata({
      examples: [
        {
          FileSystems: [
            {
              CreationTime: '1481841524.0',
              DNSName: 'fs-0498eed5fe91001ec.fsx.com',
              FileSystemId: 'fs-0498eed5fe91001ec',
              KmsKeyId:
                'arn:aws:kms:us-east-1:012345678912:key/0ff3ea8d-130e-4133-877f-93908b6fdbd6',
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
    }),
  ),
  v.metadata({ ref: 'DescribeFileSystemsResponse' }),
)

export type DescribeFileSystemsResponse = v.InferOutput<typeof DescribeFileSystemsResponseSchema>

export const FileSystemIdsSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(FileSystemIdSchema), v.maxLength(50)),
    v.description('A list of file system IDs.'),
  ),
  v.metadata({ ref: 'FileSystemIds' }),
)

export type FileSystemIds = v.InferOutput<typeof FileSystemIdsSchema>

export const DescribeFileSystemsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FileSystemIds: v.intersect([
          FileSystemIdsSchema,
          v.pipe(
            v.any(),
            v.description(
              'IDs of the file systems whose descriptions you want to retrieve (String).',
            ),
          ),
        ]),
        MaxResults: v.intersect([
          MaxResultsSchema,
          v.pipe(
            v.any(),
            v.description(
              "Maximum number of file systems to return in the response (integer). This parameter value must be greater than 0. The number of items that Amazon FSx returns is the minimum of the <code>MaxResults</code> parameter specified in the request and the service's internal maximum number of items per page.",
            ),
          ),
        ]),
        NextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'Opaque pagination token returned from a previous <code>DescribeFileSystems</code> operation (String). If a token present, the operation continues the list from where the returning call left off.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The request object for <code>DescribeFileSystems</code> operation.'),
  ),
  v.metadata({ ref: 'DescribeFileSystemsRequest' }),
)

export type DescribeFileSystemsRequest = v.InferOutput<typeof DescribeFileSystemsRequestSchema>

export const SnapshotsSchema = v.pipe(
  v.pipe(v.array(SnapshotSchema), v.maxLength(50)),
  v.metadata({ ref: 'Snapshots' }),
)

export type Snapshots = v.InferOutput<typeof SnapshotsSchema>

export const DescribeSnapshotsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Snapshots: v.intersect([
        SnapshotsSchema,
        v.pipe(v.any(), v.description('An array of snapshots.')),
      ]),
      NextToken: NextTokenSchema,
    }),
  ),
  v.metadata({ ref: 'DescribeSnapshotsResponse' }),
)

export type DescribeSnapshotsResponse = v.InferOutput<typeof DescribeSnapshotsResponseSchema>

export const SnapshotIdsSchema = v.pipe(
  v.pipe(v.array(SnapshotIdSchema), v.maxLength(50)),
  v.metadata({ ref: 'SnapshotIds' }),
)

export type SnapshotIds = v.InferOutput<typeof SnapshotIdsSchema>

export const SnapshotFilterNameSchema = v.pipe(
  v.picklist(['file-system-id', 'volume-id']),
  v.metadata({ ref: 'SnapshotFilterName' }),
)

export type SnapshotFilterName = v.InferOutput<typeof SnapshotFilterNameSchema>

export const SnapshotFilterValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[0-9a-zA-Z\*\.\\/\?\-\_]*$/),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'SnapshotFilterValue' }),
)

export type SnapshotFilterValue = v.InferOutput<typeof SnapshotFilterValueSchema>

export const SnapshotFilterValuesSchema = v.pipe(
  v.pipe(v.array(SnapshotFilterValueSchema), v.maxLength(20)),
  v.metadata({ ref: 'SnapshotFilterValues' }),
)

export type SnapshotFilterValues = v.InferOutput<typeof SnapshotFilterValuesSchema>

export const SnapshotFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          SnapshotFilterNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the filter to use. You can filter by the <code>file-system-id</code> or by <code>volume-id</code>.',
            ),
          ),
        ]),
        Values: v.intersect([
          SnapshotFilterValuesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <code>file-system-id</code> or <code>volume-id</code> that you are filtering for.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A filter used to restrict the results of <code>DescribeSnapshots</code> calls. You can use multiple filters to return results that meet all applied filter requirements.',
    ),
  ),
  v.metadata({ ref: 'SnapshotFilter' }),
)

export type SnapshotFilter = v.InferOutput<typeof SnapshotFilterSchema>

export const SnapshotFiltersSchema = v.pipe(
  v.pipe(v.array(SnapshotFilterSchema), v.maxLength(2)),
  v.metadata({ ref: 'SnapshotFilters' }),
)

export type SnapshotFilters = v.InferOutput<typeof SnapshotFiltersSchema>

export const DescribeSnapshotsRequestSchema = v.pipe(
  v.partial(
    v.object({
      SnapshotIds: v.intersect([
        SnapshotIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The IDs of the snapshots that you want to retrieve. This parameter value overrides any filters. If any IDs aren't found, a <code>SnapshotNotFound</code> error occurs.",
          ),
        ),
      ]),
      Filters: v.intersect([
        SnapshotFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The filters structure. The supported names are <code>file-system-id</code> or <code>volume-id</code>.',
          ),
        ),
      ]),
      MaxResults: MaxResultsSchema,
      NextToken: NextTokenSchema,
    }),
  ),
  v.metadata({ ref: 'DescribeSnapshotsRequest' }),
)

export type DescribeSnapshotsRequest = v.InferOutput<typeof DescribeSnapshotsRequestSchema>

export const StorageVirtualMachinesSchema = v.pipe(
  v.pipe(v.array(StorageVirtualMachineSchema), v.maxLength(50)),
  v.metadata({ ref: 'StorageVirtualMachines' }),
)

export type StorageVirtualMachines = v.InferOutput<typeof StorageVirtualMachinesSchema>

export const DescribeStorageVirtualMachinesResponseSchema = v.pipe(
  v.partial(
    v.object({
      StorageVirtualMachines: v.intersect([
        StorageVirtualMachinesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returned after a successful <code>DescribeStorageVirtualMachines</code> operation, describing each SVM.',
          ),
        ),
      ]),
      NextToken: NextTokenSchema,
    }),
  ),
  v.metadata({ ref: 'DescribeStorageVirtualMachinesResponse' }),
)

export type DescribeStorageVirtualMachinesResponse = v.InferOutput<
  typeof DescribeStorageVirtualMachinesResponseSchema
>

export const StorageVirtualMachineIdsSchema = v.pipe(
  v.pipe(v.array(StorageVirtualMachineIdSchema), v.maxLength(50)),
  v.metadata({ ref: 'StorageVirtualMachineIds' }),
)

export type StorageVirtualMachineIds = v.InferOutput<typeof StorageVirtualMachineIdsSchema>

export const StorageVirtualMachineFilterNameSchema = v.pipe(
  v.literal('file-system-id'),
  v.metadata({ ref: 'StorageVirtualMachineFilterName' }),
)

export type StorageVirtualMachineFilterName = v.InferOutput<
  typeof StorageVirtualMachineFilterNameSchema
>

export const StorageVirtualMachineFilterValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[0-9a-zA-Z\*\.\\/\?\-\_]*$/),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'StorageVirtualMachineFilterValue' }),
)

export type StorageVirtualMachineFilterValue = v.InferOutput<
  typeof StorageVirtualMachineFilterValueSchema
>

export const StorageVirtualMachineFilterValuesSchema = v.pipe(
  v.pipe(v.array(StorageVirtualMachineFilterValueSchema), v.maxLength(20)),
  v.metadata({ ref: 'StorageVirtualMachineFilterValues' }),
)

export type StorageVirtualMachineFilterValues = v.InferOutput<
  typeof StorageVirtualMachineFilterValuesSchema
>

export const StorageVirtualMachineFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          StorageVirtualMachineFilterNameSchema,
          v.pipe(v.any(), v.description('The name for this filter.')),
        ]),
        Values: v.intersect([
          StorageVirtualMachineFilterValuesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The values of the filter. These are all the values for any of the applied filters.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A filter used to restrict the results of describe calls for Amazon FSx for NetApp ONTAP storage virtual machines (SVMs). You can use multiple filters to return results that meet all applied filter requirements.',
    ),
  ),
  v.metadata({ ref: 'StorageVirtualMachineFilter' }),
)

export type StorageVirtualMachineFilter = v.InferOutput<typeof StorageVirtualMachineFilterSchema>

export const StorageVirtualMachineFiltersSchema = v.pipe(
  v.pipe(v.array(StorageVirtualMachineFilterSchema), v.maxLength(1)),
  v.metadata({ ref: 'StorageVirtualMachineFilters' }),
)

export type StorageVirtualMachineFilters = v.InferOutput<typeof StorageVirtualMachineFiltersSchema>

export const DescribeStorageVirtualMachinesRequestSchema = v.pipe(
  v.partial(
    v.object({
      StorageVirtualMachineIds: v.intersect([
        StorageVirtualMachineIdsSchema,
        v.pipe(v.any(), v.description('Enter the ID of one or more SVMs that you want to view.')),
      ]),
      Filters: v.intersect([
        StorageVirtualMachineFiltersSchema,
        v.pipe(
          v.any(),
          v.description('Enter a filter name:value pair to view a select set of SVMs.'),
        ),
      ]),
      MaxResults: MaxResultsSchema,
      NextToken: NextTokenSchema,
    }),
  ),
  v.metadata({ ref: 'DescribeStorageVirtualMachinesRequest' }),
)

export type DescribeStorageVirtualMachinesRequest = v.InferOutput<
  typeof DescribeStorageVirtualMachinesRequestSchema
>

export const VolumesSchema = v.pipe(
  v.pipe(v.array(VolumeSchema), v.maxLength(50)),
  v.metadata({ ref: 'Volumes' }),
)

export type Volumes = v.InferOutput<typeof VolumesSchema>

export const DescribeVolumesResponseSchema = v.pipe(
  v.partial(
    v.object({
      Volumes: v.intersect([
        VolumesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returned after a successful <code>DescribeVolumes</code> operation, describing each volume.',
          ),
        ),
      ]),
      NextToken: NextTokenSchema,
    }),
  ),
  v.metadata({ ref: 'DescribeVolumesResponse' }),
)

export type DescribeVolumesResponse = v.InferOutput<typeof DescribeVolumesResponseSchema>

export const VolumeIdsSchema = v.pipe(
  v.pipe(v.array(VolumeIdSchema), v.maxLength(50)),
  v.metadata({ ref: 'VolumeIds' }),
)

export type VolumeIds = v.InferOutput<typeof VolumeIdsSchema>

export const VolumeFilterNameSchema = v.pipe(
  v.picklist(['file-system-id', 'storage-virtual-machine-id']),
  v.metadata({ ref: 'VolumeFilterName' }),
)

export type VolumeFilterName = v.InferOutput<typeof VolumeFilterNameSchema>

export const VolumeFilterValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[0-9a-zA-Z\*\.\\/\?\-\_]*$/),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'VolumeFilterValue' }),
)

export type VolumeFilterValue = v.InferOutput<typeof VolumeFilterValueSchema>

export const VolumeFilterValuesSchema = v.pipe(
  v.pipe(v.array(VolumeFilterValueSchema), v.maxLength(20)),
  v.metadata({ ref: 'VolumeFilterValues' }),
)

export type VolumeFilterValues = v.InferOutput<typeof VolumeFilterValuesSchema>

export const VolumeFilterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.intersect([
          VolumeFilterNameSchema,
          v.pipe(v.any(), v.description('The name for this filter.')),
        ]),
        Values: v.intersect([
          VolumeFilterValuesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The values of the filter. These are all the values for any of the applied filters.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A filter used to restrict the results of describe calls for Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volumes. You can use multiple filters to return results that meet all applied filter requirements.',
    ),
  ),
  v.metadata({ ref: 'VolumeFilter' }),
)

export type VolumeFilter = v.InferOutput<typeof VolumeFilterSchema>

export const VolumeFiltersSchema = v.pipe(
  v.pipe(v.array(VolumeFilterSchema), v.maxLength(2)),
  v.metadata({ ref: 'VolumeFilters' }),
)

export type VolumeFilters = v.InferOutput<typeof VolumeFiltersSchema>

export const DescribeVolumesRequestSchema = v.pipe(
  v.partial(
    v.object({
      VolumeIds: v.intersect([
        VolumeIdsSchema,
        v.pipe(
          v.any(),
          v.description('The IDs of the volumes whose descriptions you want to retrieve.'),
        ),
      ]),
      Filters: v.intersect([
        VolumeFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Enter a filter <code>Name</code> and <code>Values</code> pair to view a select set of volumes.',
          ),
        ),
      ]),
      MaxResults: MaxResultsSchema,
      NextToken: NextTokenSchema,
    }),
  ),
  v.metadata({ ref: 'DescribeVolumesRequest' }),
)

export type DescribeVolumesRequest = v.InferOutput<typeof DescribeVolumesRequestSchema>

export const DisassociateFileSystemAliasesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Aliases: v.intersect([
          AliasesSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of one or more DNS aliases that Amazon FSx is attempting to disassociate from the file system.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The system generated response showing the DNS aliases that Amazon FSx is attempting to disassociate from the file system. Use the API operation to monitor the status of the aliases Amazon FSx is removing from the file system.',
    ),
  ),
  v.metadata({ ref: 'DisassociateFileSystemAliasesResponse' }),
)

export type DisassociateFileSystemAliasesResponse = v.InferOutput<
  typeof DisassociateFileSystemAliasesResponseSchema
>

export const DisassociateFileSystemAliasesRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ClientRequestToken: v.optional(ClientRequestTokenSchema),
      FileSystemId: v.intersect([
        FileSystemIdSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the file system from which to disassociate the DNS aliases.'),
        ),
      ]),
      Aliases: v.intersect([
        AlternateDNSNamesSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of one or more DNS alias names to disassociate, or remove, from the file system.',
          ),
        ),
      ]),
    }),
    v.description(
      'The request object of DNS aliases to disassociate from an Amazon FSx for Windows File Server file system.',
    ),
  ),
  v.metadata({ ref: 'DisassociateFileSystemAliasesRequest' }),
)

export type DisassociateFileSystemAliasesRequest = v.InferOutput<
  typeof DisassociateFileSystemAliasesRequestSchema
>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Tags: v.intersect([
          TagsSchema,
          v.pipe(v.any(), v.description('A list of tags on the resource.')),
        ]),
        NextToken: v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is present if there are more tags than returned in the response (String). You can use the <code>NextToken</code> value in the later request to fetch the tags. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('The response object for <code>ListTagsForResource</code> operation.'),
    v.metadata({ examples: [{ Tags: [{ Key: 'Name', Value: 'MyFileSystem' }] }] }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceARN: v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the Amazon FSx resource that will have its tags listed.'),
        ),
      ]),
      MaxResults: v.optional(
        v.intersect([
          MaxResultsSchema,
          v.pipe(
            v.any(),
            v.description(
              "Maximum number of tags to return in the response (integer). This parameter value must be greater than 0. The number of items that Amazon FSx returns is the minimum of the <code>MaxResults</code> parameter specified in the request and the service's internal maximum number of items per page.",
            ),
          ),
        ]),
      ),
      NextToken: v.optional(
        v.intersect([
          NextTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'Opaque pagination token returned from a previous <code>ListTagsForResource</code> operation (String). If a token present, the action continues the list from where the returning call left off.',
            ),
          ),
        ]),
      ),
    }),
    v.description('The request object for <code>ListTagsForResource</code> operation.'),
  ),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ResourceNotFoundSchema = v.pipe(v.any(), v.metadata({ ref: 'ResourceNotFound' }))

export type ResourceNotFound = v.InferOutput<typeof ResourceNotFoundSchema>

export const NotServiceResourceErrorSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NotServiceResourceError' }),
)

export type NotServiceResourceError = v.InferOutput<typeof NotServiceResourceErrorSchema>

export const ResourceDoesNotSupportTaggingSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceDoesNotSupportTagging' }),
)

export type ResourceDoesNotSupportTagging = v.InferOutput<
  typeof ResourceDoesNotSupportTaggingSchema
>

export const ReleaseFileSystemNfsV3LocksResponseSchema = v.pipe(
  v.partial(v.object({ FileSystem: FileSystemSchema })),
  v.metadata({ ref: 'ReleaseFileSystemNfsV3LocksResponse' }),
)

export type ReleaseFileSystemNfsV3LocksResponse = v.InferOutput<
  typeof ReleaseFileSystemNfsV3LocksResponseSchema
>

export const ReleaseFileSystemNfsV3LocksRequestSchema = v.pipe(
  v.object({
    FileSystemId: FileSystemIdSchema,
    ClientRequestToken: v.optional(ClientRequestTokenSchema),
  }),
  v.metadata({ ref: 'ReleaseFileSystemNfsV3LocksRequest' }),
)

export type ReleaseFileSystemNfsV3LocksRequest = v.InferOutput<
  typeof ReleaseFileSystemNfsV3LocksRequestSchema
>

export const RestoreVolumeFromSnapshotResponseSchema = v.pipe(
  v.partial(
    v.object({
      VolumeId: v.intersect([
        VolumeIdSchema,
        v.pipe(v.any(), v.description('The ID of the volume that you restored.')),
      ]),
      Lifecycle: v.intersect([
        VolumeLifecycleSchema,
        v.pipe(v.any(), v.description('The lifecycle state of the volume being restored.')),
      ]),
      AdministrativeActions: v.intersect([
        AdministrativeActionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of administrative actions for the file system that are in process or waiting to be processed. Administrative actions describe changes to the Amazon FSx system.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'RestoreVolumeFromSnapshotResponse' }),
)

export type RestoreVolumeFromSnapshotResponse = v.InferOutput<
  typeof RestoreVolumeFromSnapshotResponseSchema
>

export const RestoreOpenZFSVolumeOptionSchema = v.pipe(
  v.picklist(['DELETE_INTERMEDIATE_SNAPSHOTS', 'DELETE_CLONED_VOLUMES']),
  v.metadata({ ref: 'RestoreOpenZFSVolumeOption' }),
)

export type RestoreOpenZFSVolumeOption = v.InferOutput<typeof RestoreOpenZFSVolumeOptionSchema>

export const RestoreOpenZFSVolumeOptionsSchema = v.pipe(
  v.pipe(v.array(RestoreOpenZFSVolumeOptionSchema), v.maxLength(2)),
  v.metadata({ ref: 'RestoreOpenZFSVolumeOptions' }),
)

export type RestoreOpenZFSVolumeOptions = v.InferOutput<typeof RestoreOpenZFSVolumeOptionsSchema>

export const RestoreVolumeFromSnapshotRequestSchema = v.pipe(
  v.object({
    ClientRequestToken: v.optional(ClientRequestTokenSchema),
    VolumeId: v.intersect([
      VolumeIdSchema,
      v.pipe(v.any(), v.description('The ID of the volume that you are restoring.')),
    ]),
    SnapshotId: v.intersect([
      SnapshotIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the source snapshot. Specifies the snapshot that you are restoring from.',
        ),
      ),
    ]),
    Options: v.optional(
      v.intersect([
        RestoreOpenZFSVolumeOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The settings used when restoring the specified volume from snapshot.</p> <ul> <li> <p> <code>DELETE_INTERMEDIATE_SNAPSHOTS</code> - Deletes snapshots between the current state and the specified snapshot. If there are intermediate snapshots and this option isn't used, <code>RestoreVolumeFromSnapshot</code> fails.</p> </li> <li> <p> <code>DELETE_CLONED_VOLUMES</code> - Deletes any dependent clone volumes created from intermediate snapshots. If there are any dependent clone volumes and this option isn't used, <code>RestoreVolumeFromSnapshot</code> fails.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'RestoreVolumeFromSnapshotRequest' }),
)

export type RestoreVolumeFromSnapshotRequest = v.InferOutput<
  typeof RestoreVolumeFromSnapshotRequestSchema
>

export const TagResourceResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The response object for the <code>TagResource</code> operation.'),
  ),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceARN: v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Amazon FSx resource that you want to tag.',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tags for the resource. If a tag with a given key already exists, the value is replaced by the one specified in this parameter.',
          ),
        ),
      ]),
    }),
    v.description('The request object for the <code>TagResource</code> operation.'),
  ),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The response object for <code>UntagResource</code> action.'),
  ),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeysSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
    v.description('A list of <code>TagKey</code> values, with a maximum of 50 elements.'),
  ),
  v.metadata({ ref: 'TagKeys' }),
)

export type TagKeys = v.InferOutput<typeof TagKeysSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceARN: v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description('The ARN of the Amazon FSx resource to untag.')),
      ]),
      TagKeys: v.intersect([
        TagKeysSchema,
        v.pipe(
          v.any(),
          v.description(
            "A list of keys of tags on the resource to untag. In case the tag key doesn't exist, the call will still succeed to be idempotent.",
          ),
        ),
      ]),
    }),
    v.description('The request object for <code>UntagResource</code> action.'),
  ),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateDataRepositoryAssociationResponseSchema = v.pipe(
  v.partial(
    v.object({
      Association: v.intersect([
        DataRepositoryAssociationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The response object returned after the data repository association is updated.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateDataRepositoryAssociationResponse' }),
)

export type UpdateDataRepositoryAssociationResponse = v.InferOutput<
  typeof UpdateDataRepositoryAssociationResponseSchema
>

export const UpdateDataRepositoryAssociationRequestSchema = v.pipe(
  v.object({
    AssociationId: v.intersect([
      DataRepositoryAssociationIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the data repository association that you are updating.'),
      ),
    ]),
    ClientRequestToken: v.optional(ClientRequestTokenSchema),
    ImportedFileChunkSize: v.optional(
      v.intersect([
        MegabytesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For files imported from a data repository, this value determines the stripe count and maximum amount of data per file (in MiB) stored on a single physical disk. The maximum number of disks that a single file can be striped across is limited by the total number of disks that make up the file system.</p> <p>The default chunk size is 1,024 MiB (1 GiB) and can go as high as 512,000 MiB (500 GiB). Amazon S3 objects have a maximum size of 5 TB.</p>',
          ),
        ),
      ]),
    ),
    S3: v.optional(
      v.intersect([
        S3DataRepositoryConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration for an Amazon S3 data repository linked to an Amazon FSx Lustre file system with a data repository association. The configuration defines which file events (new, changed, or deleted files or directories) are automatically imported from the linked data repository to the file system or automatically exported from the file system to the data repository.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateDataRepositoryAssociationRequest' }),
)

export type UpdateDataRepositoryAssociationRequest = v.InferOutput<
  typeof UpdateDataRepositoryAssociationRequestSchema
>

export const UpdateFileCacheResponseSchema = v.pipe(
  v.partial(
    v.object({
      FileCache: v.intersect([
        FileCacheSchema,
        v.pipe(v.any(), v.description('A description of the cache that was updated.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateFileCacheResponse' }),
)

export type UpdateFileCacheResponse = v.InferOutput<typeof UpdateFileCacheResponseSchema>

export const UpdateFileCacheLustreConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ WeeklyMaintenanceStartTime: WeeklyTimeSchema })),
    v.description('The configuration update for an Amazon File Cache resource.'),
  ),
  v.metadata({ ref: 'UpdateFileCacheLustreConfiguration' }),
)

export type UpdateFileCacheLustreConfiguration = v.InferOutput<
  typeof UpdateFileCacheLustreConfigurationSchema
>

export const UpdateFileCacheRequestSchema = v.pipe(
  v.object({
    FileCacheId: v.intersect([
      FileCacheIdSchema,
      v.pipe(v.any(), v.description('The ID of the cache that you are updating.')),
    ]),
    ClientRequestToken: v.optional(ClientRequestTokenSchema),
    LustreConfiguration: v.optional(
      v.intersect([
        UpdateFileCacheLustreConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The configuration updates for an Amazon File Cache resource.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateFileCacheRequest' }),
)

export type UpdateFileCacheRequest = v.InferOutput<typeof UpdateFileCacheRequestSchema>

export const UpdateFileSystemResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FileSystem: v.intersect([
          FileSystemSchema,
          v.pipe(v.any(), v.description('A description of the file system that was updated.')),
        ]),
      }),
    ),
    v.description('The response object for the <code>UpdateFileSystem</code> operation.'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'UpdateFileSystemResponse' }),
)

export type UpdateFileSystemResponse = v.InferOutput<typeof UpdateFileSystemResponseSchema>

export const SelfManagedActiveDirectoryConfigurationUpdatesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        UserName: v.intersect([
          DirectoryUserNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The user name for the service account on your self-managed AD domain that Amazon FSx will use to join to your AD domain. This account must have the permission to join computers to the domain in the organizational unit provided in <code>OrganizationalUnitDistinguishedName</code>.',
            ),
          ),
        ]),
        Password: v.intersect([
          DirectoryPasswordSchema,
          v.pipe(
            v.any(),
            v.description(
              'The password for the service account on your self-managed AD domain that Amazon FSx will use to join to your AD domain.',
            ),
          ),
        ]),
        DnsIps: v.intersect([
          DnsIpsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of up to three IP addresses of DNS servers or domain controllers in the self-managed AD directory.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The configuration that Amazon FSx uses to join the Windows File Server instance to a self-managed Microsoft Active Directory (AD) directory.',
    ),
  ),
  v.metadata({ ref: 'SelfManagedActiveDirectoryConfigurationUpdates' }),
)

export type SelfManagedActiveDirectoryConfigurationUpdates = v.InferOutput<
  typeof SelfManagedActiveDirectoryConfigurationUpdatesSchema
>

export const UpdateFileSystemWindowsConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WeeklyMaintenanceStartTime: v.intersect([
          WeeklyTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The preferred start time to perform weekly maintenance, formatted d:HH:MM in the UTC time zone. Where d is the weekday number, from 1 through 7, with 1 = Monday and 7 = Sunday.',
            ),
          ),
        ]),
        DailyAutomaticBackupStartTime: v.intersect([
          DailyTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The preferred time to start the daily automatic backup, in the UTC time zone, for example, <code>02:00</code> ',
            ),
          ),
        ]),
        AutomaticBackupRetentionDays: v.intersect([
          AutomaticBackupRetentionDaysSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of days to retain automatic daily backups. Setting this to zero (0) disables automatic daily backups. You can retain automatic daily backups for a maximum of 90 days. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/using-backups.html#automatic-backups">Working with Automatic Daily Backups</a>.',
            ),
          ),
        ]),
        ThroughputCapacity: v.intersect([
          MegabytesPerSecondSchema,
          v.pipe(
            v.any(),
            v.description(
              'Sets the target value for a file system\'s throughput capacity, in MB/s, that you are updating the file system to. Valid values are 8, 16, 32, 64, 128, 256, 512, 1024, 2048. You cannot make a throughput capacity update request if there is an existing throughput capacity update request in progress. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-throughput-capacity.html">Managing Throughput Capacity</a>.',
            ),
          ),
        ]),
        SelfManagedActiveDirectoryConfiguration: v.intersect([
          SelfManagedActiveDirectoryConfigurationUpdatesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The configuration Amazon FSx uses to join the Windows File Server instance to the self-managed Microsoft AD directory. You cannot make a self-managed Microsoft AD update request if there is an existing self-managed Microsoft AD update request in progress.',
            ),
          ),
        ]),
        AuditLogConfiguration: v.intersect([
          WindowsAuditLogCreateConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The configuration that Amazon FSx for Windows File Server uses to audit and log user accesses of files, folders, and file shares on the Amazon FSx for Windows File Server file system..',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Updates the configuration for an existing Amazon FSx for Windows File Server file system. Amazon FSx only overwrites existing properties with non-null values provided in the request.',
    ),
  ),
  v.metadata({ ref: 'UpdateFileSystemWindowsConfiguration' }),
)

export type UpdateFileSystemWindowsConfiguration = v.InferOutput<
  typeof UpdateFileSystemWindowsConfigurationSchema
>

export const UpdateFileSystemLustreConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        WeeklyMaintenanceStartTime: v.intersect([
          WeeklyTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              '(Optional) The preferred start time to perform weekly maintenance, formatted d:HH:MM in the UTC time zone. d is the weekday number, from 1 through 7, beginning with Monday and ending with Sunday.',
            ),
          ),
        ]),
        DailyAutomaticBackupStartTime: DailyTimeSchema,
        AutomaticBackupRetentionDays: AutomaticBackupRetentionDaysSchema,
        AutoImportPolicy: v.intersect([
          AutoImportPolicyTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> (Optional) When you create your file system, your existing S3 objects appear as file and directory listings. Use this property to choose how Amazon FSx keeps your file and directory listing up to date as you add or modify objects in your linked S3 bucket. <code>AutoImportPolicy</code> can have the following values:</p> <ul> <li> <p> <code>NONE</code> - (Default) AutoImport is off. Amazon FSx only updates file and directory listings from the linked S3 bucket when the file system is created. FSx does not update the file and directory listing for any new or changed objects after choosing this option.</p> </li> <li> <p> <code>NEW</code> - AutoImport is on. Amazon FSx automatically imports directory listings of any new objects added to the linked S3 bucket that do not currently exist in the FSx file system. </p> </li> <li> <p> <code>NEW_CHANGED</code> - AutoImport is on. Amazon FSx automatically imports file and directory listings of any new objects added to the S3 bucket and any existing objects that are changed in the S3 bucket after you choose this option.</p> </li> <li> <p> <code>NEW_CHANGED_DELETED</code> - AutoImport is on. Amazon FSx automatically imports file and directory listings of any new objects added to the S3 bucket, any existing objects that are changed in the S3 bucket, and any objects that were deleted in the S3 bucket.</p> </li> </ul> <p>This parameter is not supported for file systems with a data repository association.</p>',
            ),
          ),
        ]),
        DataCompressionType: v.intersect([
          DataCompressionTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Sets the data compression configuration for the file system. <code>DataCompressionType</code> can have the following values:</p> <ul> <li> <p> <code>NONE</code> - Data compression is turned off for the file system.</p> </li> <li> <p> <code>LZ4</code> - Data compression is turned on with the LZ4 algorithm.</p> </li> </ul> <p>If you don\'t use <code>DataCompressionType</code>, the file system retains its current data compression configuration.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/data-compression.html">Lustre data compression</a>.</p>',
            ),
          ),
        ]),
        LogConfiguration: v.intersect([
          LustreLogCreateConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Lustre logging configuration used when updating an Amazon FSx for Lustre file system. When logging is enabled, Lustre logs error and warning events for data repositories associated with your file system to Amazon CloudWatch Logs.',
            ),
          ),
        ]),
        RootSquashConfiguration: v.intersect([
          LustreRootSquashConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Lustre root squash configuration used when updating an Amazon FSx for Lustre file system. When enabled, root squash restricts root-level access from clients that try to access your file system as a root user.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The configuration object for Amazon FSx for Lustre file systems used in the <code>UpdateFileSystem</code> operation.',
    ),
  ),
  v.metadata({ ref: 'UpdateFileSystemLustreConfiguration' }),
)

export type UpdateFileSystemLustreConfiguration = v.InferOutput<
  typeof UpdateFileSystemLustreConfigurationSchema
>

export const UpdateFileSystemOntapConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AutomaticBackupRetentionDays: AutomaticBackupRetentionDaysSchema,
        DailyAutomaticBackupStartTime: DailyTimeSchema,
        FsxAdminPassword: v.intersect([
          AdminPasswordSchema,
          v.pipe(
            v.any(),
            v.description('The ONTAP administrative password for the <code>fsxadmin</code> user.'),
          ),
        ]),
        WeeklyMaintenanceStartTime: WeeklyTimeSchema,
        DiskIopsConfiguration: v.intersect([
          DiskIopsConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The SSD IOPS (input/output operations per second) configuration for an Amazon FSx for NetApp ONTAP file system. The default is 3 IOPS per GB of storage capacity, but you can provision additional IOPS per GB of storage. The configuration consists of an IOPS mode (<code>AUTOMATIC</code> or <code>USER_PROVISIONED</code>), and in the case of <code>USER_PROVISIONED</code> IOPS, the total number of SSD IOPS provisioned.',
            ),
          ),
        ]),
        ThroughputCapacity: v.intersect([
          MegabytesPerSecondSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the throughput of an FSx for NetApp ONTAP file system, measured in megabytes per second (MBps). Valid values are 128, 256, 512, 1024, 2048, and 4096 MBps.',
            ),
          ),
        ]),
        AddRouteTableIds: v.intersect([
          RouteTableIdsSchema,
          v.pipe(
            v.any(),
            v.description(
              '(Multi-AZ only) A list of IDs of new virtual private cloud (VPC) route tables to associate (add) with your Amazon FSx for NetApp ONTAP file system.',
            ),
          ),
        ]),
        RemoveRouteTableIds: v.intersect([
          RouteTableIdsSchema,
          v.pipe(
            v.any(),
            v.description(
              '(Multi-AZ only) A list of IDs of existing virtual private cloud (VPC) route tables to disassociate (remove) from your Amazon FSx for NetApp ONTAP file system. You can use the API operation to retrieve the list of VPC route table IDs for a file system.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The configuration updates for an Amazon FSx for NetApp ONTAP file system.'),
  ),
  v.metadata({ ref: 'UpdateFileSystemOntapConfiguration' }),
)

export type UpdateFileSystemOntapConfiguration = v.InferOutput<
  typeof UpdateFileSystemOntapConfigurationSchema
>

export const UpdateFileSystemOpenZFSConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AutomaticBackupRetentionDays: AutomaticBackupRetentionDaysSchema,
        CopyTagsToBackups: v.intersect([
          FlagSchema,
          v.pipe(
            v.any(),
            v.description(
              "A Boolean value indicating whether tags for the file system should be copied to backups. This value defaults to <code>false</code>. If it's set to <code>true</code>, all tags for the file system are copied to all automatic and user-initiated backups where the user doesn't specify tags. If this value is <code>true</code> and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the file system, regardless of this value.",
            ),
          ),
        ]),
        CopyTagsToVolumes: v.intersect([
          FlagSchema,
          v.pipe(
            v.any(),
            v.description(
              "A Boolean value indicating whether tags for the volume should be copied to snapshots. This value defaults to <code>false</code>. If it's set to <code>true</code>, all tags for the volume are copied to snapshots where the user doesn't specify tags. If this value is <code>true</code> and you specify one or more tags, only the specified tags are copied to snapshots. If you specify one or more tags when creating the snapshot, no tags are copied from the volume, regardless of this value.",
            ),
          ),
        ]),
        DailyAutomaticBackupStartTime: DailyTimeSchema,
        ThroughputCapacity: v.intersect([
          MegabytesPerSecondSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The throughput of an Amazon FSx for OpenZFS file system, measured in megabytes per second&#x2028; (MB/s). Valid values depend on the DeploymentType you choose, as follows:</p> <ul> <li> <p>For <code>SINGLE_AZ_1</code>, valid values are 64, 128, 256, 512, 1024, 2048, 3072, or 4096 MB/s.</p> </li> <li> <p>For <code>SINGLE_AZ_2</code>, valid values are 160, 320, 640, 1280, 2560, 3840, 5120, 7680, or 10240 MB/s.</p> </li> </ul>',
            ),
          ),
        ]),
        WeeklyMaintenanceStartTime: WeeklyTimeSchema,
        DiskIopsConfiguration: DiskIopsConfigurationSchema,
      }),
    ),
    v.description('The configuration updates for an Amazon FSx for OpenZFS file system.'),
  ),
  v.metadata({ ref: 'UpdateFileSystemOpenZFSConfiguration' }),
)

export type UpdateFileSystemOpenZFSConfiguration = v.InferOutput<
  typeof UpdateFileSystemOpenZFSConfigurationSchema
>

export const UpdateFileSystemRequestSchema = v.pipe(
  v.pipe(
    v.object({
      FileSystemId: v.intersect([
        FileSystemIdSchema,
        v.pipe(v.any(), v.description('The ID of the file system that you are updating.')),
      ]),
      ClientRequestToken: v.optional(
        v.intersect([
          ClientRequestTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'A string of up to 63 ASCII characters that Amazon FSx uses to ensure idempotent updates. This string is automatically filled on your behalf when you use the Command Line Interface (CLI) or an Amazon Web Services SDK.',
            ),
          ),
        ]),
      ),
      StorageCapacity: v.optional(
        v.intersect([
          StorageCapacitySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Use this parameter to increase the storage capacity of an FSx for Windows File Server, FSx for Lustre, FSx for OpenZFS, or FSx for ONTAP file system. Specifies the storage capacity target value, in GiB, to increase the storage capacity for the file system that you\'re updating. </p> <note> <p>You can\'t make a storage capacity increase request if there is an existing storage capacity increase request in progress.</p> </note> <p>For Lustre file systems, the storage capacity target value can be the following:</p> <ul> <li> <p>For <code>SCRATCH_2</code>, <code>PERSISTENT_1</code>, and <code>PERSISTENT_2 SSD</code> deployment types, valid values are in multiples of 2400 GiB. The value must be greater than the current storage capacity.</p> </li> <li> <p>For <code>PERSISTENT HDD</code> file systems, valid values are multiples of 6000 GiB for 12-MBps throughput per TiB file systems and multiples of 1800 GiB for 40-MBps throughput per TiB file systems. The values must be greater than the current storage capacity.</p> </li> <li> <p>For <code>SCRATCH_1</code> file systems, you can\'t increase the storage capacity.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/managing-storage-capacity.html">Managing storage and throughput capacity</a> in the <i>FSx for Lustre User Guide</i>.</p> <p>For FSx for OpenZFS file systems, the storage capacity target value must be at least 10 percent greater than the current storage capacity value. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/managing-storage-capacity.html">Managing storage capacity</a> in the <i>FSx for OpenZFS User Guide</i>.</p> <p>For Windows file systems, the storage capacity target value must be at least 10 percent greater than the current storage capacity value. To increase storage capacity, the file system must have at least 16 MBps of throughput capacity. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-storage-capacity.html">Managing storage capacity</a> in the <i>Amazon FSx for Windows File Server User Guide</i>.</p> <p>For ONTAP file systems, the storage capacity target value must be at least 10 percent greater than the current storage capacity value. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/managing-storage-capacity.html">Managing storage capacity and provisioned IOPS</a> in the <i>Amazon FSx for NetApp ONTAP User Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      WindowsConfiguration: v.optional(
        v.intersect([
          UpdateFileSystemWindowsConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The configuration updates for an Amazon FSx for Windows File Server file system.',
            ),
          ),
        ]),
      ),
      LustreConfiguration: v.optional(UpdateFileSystemLustreConfigurationSchema),
      OntapConfiguration: v.optional(UpdateFileSystemOntapConfigurationSchema),
      OpenZFSConfiguration: v.optional(
        v.intersect([
          UpdateFileSystemOpenZFSConfigurationSchema,
          v.pipe(
            v.any(),
            v.description('The configuration updates for an Amazon FSx for OpenZFS file system.'),
          ),
        ]),
      ),
    }),
    v.description('The request object for the <code>UpdateFileSystem</code> operation.'),
  ),
  v.metadata({ ref: 'UpdateFileSystemRequest' }),
)

export type UpdateFileSystemRequest = v.InferOutput<typeof UpdateFileSystemRequestSchema>

export const UpdateSnapshotResponseSchema = v.pipe(
  v.partial(
    v.object({
      Snapshot: v.intersect([
        SnapshotSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returned after a successful <code>UpdateSnapshot</code> operation, describing the snapshot that you updated.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateSnapshotResponse' }),
)

export type UpdateSnapshotResponse = v.InferOutput<typeof UpdateSnapshotResponseSchema>

export const UpdateSnapshotRequestSchema = v.pipe(
  v.object({
    ClientRequestToken: v.optional(ClientRequestTokenSchema),
    Name: v.intersect([
      SnapshotNameSchema,
      v.pipe(v.any(), v.description('The name of the snapshot to update.')),
    ]),
    SnapshotId: v.intersect([
      SnapshotIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the snapshot that you want to update, in the format <code>fsvolsnap-0123456789abcdef0</code>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateSnapshotRequest' }),
)

export type UpdateSnapshotRequest = v.InferOutput<typeof UpdateSnapshotRequestSchema>

export const UpdateStorageVirtualMachineResponseSchema = v.pipe(
  v.partial(v.object({ StorageVirtualMachine: StorageVirtualMachineSchema })),
  v.metadata({ ref: 'UpdateStorageVirtualMachineResponse' }),
)

export type UpdateStorageVirtualMachineResponse = v.InferOutput<
  typeof UpdateStorageVirtualMachineResponseSchema
>

export const UpdateSvmActiveDirectoryConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SelfManagedActiveDirectoryConfiguration:
          SelfManagedActiveDirectoryConfigurationUpdatesSchema,
      }),
    ),
    v.description(
      'Updates the Microsoft Active Directory (AD) configuration of an SVM joined to an AD. Please note, account credentials are not returned in the response payload.',
    ),
  ),
  v.metadata({ ref: 'UpdateSvmActiveDirectoryConfiguration' }),
)

export type UpdateSvmActiveDirectoryConfiguration = v.InferOutput<
  typeof UpdateSvmActiveDirectoryConfigurationSchema
>

export const UpdateStorageVirtualMachineRequestSchema = v.pipe(
  v.object({
    ActiveDirectoryConfiguration: v.optional(
      v.intersect([
        UpdateSvmActiveDirectoryConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Updates the Microsoft Active Directory (AD) configuration for an SVM that is joined to an AD.',
          ),
        ),
      ]),
    ),
    ClientRequestToken: v.optional(ClientRequestTokenSchema),
    StorageVirtualMachineId: v.intersect([
      StorageVirtualMachineIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the SVM that you want to update, in the format <code>svm-0123456789abcdef0</code>.',
        ),
      ),
    ]),
    SvmAdminPassword: v.optional(
      v.intersect([
        AdminPasswordSchema,
        v.pipe(v.any(), v.description('Enter a new SvmAdminPassword if you are updating it.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateStorageVirtualMachineRequest' }),
)

export type UpdateStorageVirtualMachineRequest = v.InferOutput<
  typeof UpdateStorageVirtualMachineRequestSchema
>

export const UpdateVolumeResponseSchema = v.pipe(
  v.partial(
    v.object({
      Volume: v.intersect([
        VolumeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of the volume just updated. Returned after a successful <code>UpdateVolume</code> API operation.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateVolumeResponse' }),
)

export type UpdateVolumeResponse = v.InferOutput<typeof UpdateVolumeResponseSchema>

export const UpdateOntapVolumeConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        JunctionPath: v.intersect([
          JunctionPathSchema,
          v.pipe(
            v.any(),
            v.description(
              "Specifies the location in the SVM's namespace where the volume is mounted. The <code>JunctionPath</code> must have a leading forward slash, such as <code>/vol3</code>.",
            ),
          ),
        ]),
        SecurityStyle: v.intersect([
          SecurityStyleSchema,
          v.pipe(
            v.any(),
            v.description(
              'The security style for the volume, which can be <code>UNIX</code>. <code>NTFS</code>, or <code>MIXED</code>.',
            ),
          ),
        ]),
        SizeInMegabytes: v.intersect([
          VolumeCapacitySchema,
          v.pipe(v.any(), v.description('Specifies the size of the volume in megabytes.')),
        ]),
        StorageEfficiencyEnabled: v.intersect([
          FlagSchema,
          v.pipe(
            v.any(),
            v.description(
              'Default is <code>false</code>. Set to true to enable the deduplication, compression, and compaction storage efficiency features on the volume.',
            ),
          ),
        ]),
        TieringPolicy: v.intersect([
          TieringPolicySchema,
          v.pipe(v.any(), v.description("Update the volume's data tiering policy.")),
        ]),
        SnapshotPolicy: v.intersect([
          SnapshotPolicySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the snapshot policy for the volume. There are three built-in snapshot policies:</p> <ul> <li> <p> <code>default</code>: This is the default policy. A maximum of six hourly snapshots taken five minutes past the hour. A maximum of two daily snapshots taken Monday through Saturday at 10 minutes after midnight. A maximum of two weekly snapshots taken every Sunday at 15 minutes after midnight.</p> </li> <li> <p> <code>default-1weekly</code>: This policy is the same as the <code>default</code> policy except that it only retains one snapshot from the weekly schedule.</p> </li> <li> <p> <code>none</code>: This policy does not take any snapshots. This policy can be assigned to volumes to prevent automatic snapshots from being taken.</p> </li> </ul> <p>You can also provide the name of a custom policy that you created with the ONTAP CLI or REST API.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/snapshots-ontap.html#snapshot-policies">Snapshot policies</a> in the <i>Amazon FSx for NetApp ONTAP User Guide</i>.</p>',
            ),
          ),
        ]),
        CopyTagsToBackups: v.intersect([
          FlagSchema,
          v.pipe(
            v.any(),
            v.description(
              "A boolean flag indicating whether tags for the volume should be copied to backups. This value defaults to false. If it's set to true, all tags for the volume are copied to all automatic and user-initiated backups where the user doesn't specify tags. If this value is true, and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the volume, regardless of this value.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Used to specify changes to the ONTAP configuration for the volume you are updating.',
    ),
  ),
  v.metadata({ ref: 'UpdateOntapVolumeConfiguration' }),
)

export type UpdateOntapVolumeConfiguration = v.InferOutput<
  typeof UpdateOntapVolumeConfigurationSchema
>

export const UpdateOpenZFSVolumeConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StorageCapacityReservationGiB: v.intersect([
          IntegerNoMaxFromNegativeOneSchema,
          v.pipe(
            v.any(),
            v.description(
              "The amount of storage in gibibytes (GiB) to reserve from the parent volume. You can't reserve more storage than the parent volume has reserved. You can specify a value of <code>-1</code> to unset a volume's storage capacity reservation.",
            ),
          ),
        ]),
        StorageCapacityQuotaGiB: v.intersect([
          IntegerNoMaxFromNegativeOneSchema,
          v.pipe(
            v.any(),
            v.description(
              "The maximum amount of storage in gibibytes (GiB) that the volume can use from its parent. You can specify a quota larger than the storage on the parent volume. You can specify a value of <code>-1</code> to unset a volume's storage capacity quota.",
            ),
          ),
        ]),
        RecordSizeKiB: v.intersect([
          IntegerRecordSizeKiBSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the record size of an OpenZFS volume, in kibibytes (KiB). Valid values are 4, 8, 16, 32, 64, 128, 256, 512, or 1024 KiB. The default is 128 KiB. Most workloads should use the default record size. Database workflows can benefit from a smaller record size, while streaming workflows can benefit from a larger record size. For additional guidance on when to set a custom record size, see <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/performance.html#performance-tips-zfs"> Tips for maximizing performance</a> in the <i>Amazon FSx for OpenZFS User Guide</i>.',
            ),
          ),
        ]),
        DataCompressionType: v.intersect([
          OpenZFSDataCompressionTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Specifies the method used to compress the data on the volume. The compression type is <code>NONE</code> by default.</p> <ul> <li> <p> <code>NONE</code> - Doesn't compress the data on the volume. <code>NONE</code> is the default.</p> </li> <li> <p> <code>ZSTD</code> - Compresses the data in the volume using the Zstandard (ZSTD) compression algorithm. Compared to LZ4, Z-Standard provides a better compression ratio to minimize on-disk storage utilization.</p> </li> <li> <p> <code>LZ4</code> - Compresses the data in the volume using the LZ4 compression algorithm. Compared to Z-Standard, LZ4 is less compute-intensive and delivers higher write throughput speeds.</p> </li> </ul>",
            ),
          ),
        ]),
        NfsExports: v.intersect([
          OpenZFSNfsExportsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The configuration object for mounting a Network File System (NFS) file system.',
            ),
          ),
        ]),
        UserAndGroupQuotas: v.intersect([
          OpenZFSUserAndGroupQuotasSchema,
          v.pipe(
            v.any(),
            v.description(
              'An object specifying how much storage users or groups can use on the volume.',
            ),
          ),
        ]),
        ReadOnly: v.intersect([
          ReadOnlySchema,
          v.pipe(
            v.any(),
            v.description('A Boolean value indicating whether the volume is read-only.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Used to specify changes to the OpenZFS configuration for the volume that you are updating.',
    ),
  ),
  v.metadata({ ref: 'UpdateOpenZFSVolumeConfiguration' }),
)

export type UpdateOpenZFSVolumeConfiguration = v.InferOutput<
  typeof UpdateOpenZFSVolumeConfigurationSchema
>

export const UpdateVolumeRequestSchema = v.pipe(
  v.object({
    ClientRequestToken: v.optional(ClientRequestTokenSchema),
    VolumeId: v.intersect([
      VolumeIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the volume that you want to update, in the format <code>fsvol-0123456789abcdef0</code>.',
        ),
      ),
    ]),
    OntapConfiguration: v.optional(
      v.intersect([
        UpdateOntapVolumeConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The configuration of the ONTAP volume that you are updating.'),
        ),
      ]),
    ),
    Name: v.optional(
      v.intersect([
        VolumeNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of the OpenZFS volume. OpenZFS root volumes are automatically named <code>FSX</code>. Child volume names must be unique among their parent volume's children. The name of the volume is part of the mount string for the OpenZFS volume. ",
          ),
        ),
      ]),
    ),
    OpenZFSConfiguration: v.optional(
      v.intersect([
        UpdateOpenZFSVolumeConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The configuration of the OpenZFS volume that you are updating.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateVolumeRequest' }),
)

export type UpdateVolumeRequest = v.InferOutput<typeof UpdateVolumeRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
