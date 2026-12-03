import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AlternateDNSNameSchema = z
  .string()
  .regex(/^[^\u0000\u0085\u2028\u2029\r\n]{4,253}$/)
  .min(4)
  .max(253)

export type AlternateDNSName = z.infer<typeof AlternateDNSNameSchema>

export const AliasLifecycleSchema = z.enum([
  'AVAILABLE',
  'CREATING',
  'DELETING',
  'CREATE_FAILED',
  'DELETE_FAILED',
])

export type AliasLifecycle = z.infer<typeof AliasLifecycleSchema>

export const AliasSchema = z
  .object({
    Name: z
      .intersection(
        AlternateDNSNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the DNS alias. The alias name has to meet the following requirements:</p> <ul> <li> <p>Formatted as a fully-qualified domain name (FQDN), <code>hostname.domain</code>, for example, <code>accounting.example.com</code>.</p> </li> <li> <p>Can contain alphanumeric characters, the underscore (_), and the hyphen (-).</p> </li> <li> <p>Cannot start or end with a hyphen.</p> </li> <li> <p>Can start with a numeric.</p> </li> </ul> <p>For DNS names, Amazon FSx stores alphabetic characters as lowercase letters (a-z), regardless of how you specify them: as uppercase letters, lowercase letters, or the corresponding letters in escape codes.</p>',
          }),
      )
      .exactOptional(),
    Lifecycle: z
      .intersection(
        AliasLifecycleSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes the state of the DNS alias.</p> <ul> <li> <p>AVAILABLE - The DNS alias is associated with an Amazon FSx file system.</p> </li> <li> <p>CREATING - Amazon FSx is creating the DNS alias and associating it with the file system.</p> </li> <li> <p>CREATE_FAILED - Amazon FSx was unable to associate the DNS alias with the file system.</p> </li> <li> <p>DELETING - Amazon FSx is disassociating the DNS alias from the file system and deleting it.</p> </li> <li> <p>DELETE_FAILED - Amazon FSx was unable to disassociate the DNS alias from the file system.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A DNS alias that is associated with the file system. You can use a DNS alias to access a file system using user-defined DNS names, in addition to the default DNS name that Amazon FSx assigns to the file system. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-dns-aliases.html">DNS aliases</a> in the <i>FSx for Windows File Server User Guide</i>.',
  })

export type Alias = z.infer<typeof AliasSchema>

export const AliasesSchema = z
  .array(AliasSchema)
  .max(50)
  .meta({
    description:
      'An array of one or more DNS aliases that are currently associated with the Amazon FSx file system. Aliases allow you to use existing DNS names to access the data in your Amazon FSx file system. You can associate up to 50 aliases with a file system at any time. You can associate additional DNS aliases after you create the file system using the AssociateFileSystemAliases operation. You can remove DNS aliases from the file system after it is created using the DisassociateFileSystemAliases operation. You only need to specify the alias name in the request payload. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-dns-aliases.html">DNS aliases</a>.',
  })

export type Aliases = z.infer<typeof AliasesSchema>

export const AssociateFileSystemAliasesResponseSchema = z
  .object({
    Aliases: z
      .intersection(
        AliasesSchema,
        z
          .any()
          .meta({
            description:
              'An array of the DNS aliases that Amazon FSx is associating with the file system.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The system generated response showing the DNS aliases that Amazon FSx is attempting to associate with the file system. Use the API operation to monitor the status of the aliases Amazon FSx is associating with the file system. It can take up to 2.5 minutes for the alias status to change from <code>CREATING</code> to <code>AVAILABLE</code>. ',
  })

export type AssociateFileSystemAliasesResponse = z.infer<
  typeof AssociateFileSystemAliasesResponseSchema
>

export const ClientRequestTokenSchema = z
  .string()
  .regex(/[A-za-z0-9_.-]{0,63}$/)
  .min(1)
  .max(63)
  .meta({
    description:
      '(Optional) An idempotency token for resource creation, in a string of up to 63 ASCII characters. This token is automatically filled on your behalf when you use the Command Line Interface (CLI) or an Amazon Web Services SDK.',
  })

export type ClientRequestToken = z.infer<typeof ClientRequestTokenSchema>

export const FileSystemIdSchema = z
  .string()
  .regex(/^(fs-[0-9a-f]{8,})$/)
  .min(11)
  .max(21)
  .meta({ description: 'The globally unique ID of the file system, assigned by Amazon FSx.' })

export type FileSystemId = z.infer<typeof FileSystemIdSchema>

export const AlternateDNSNamesSchema = z.array(AlternateDNSNameSchema).max(50)

export type AlternateDNSNames = z.infer<typeof AlternateDNSNamesSchema>

export const AssociateFileSystemAliasesRequestSchema = z
  .object({
    ClientRequestToken: ClientRequestTokenSchema.exactOptional(),
    FileSystemId: z.intersection(
      FileSystemIdSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the file system with which you want to associate one or more DNS aliases.',
        }),
    ),
    Aliases: z.intersection(
      AlternateDNSNamesSchema,
      z
        .any()
        .meta({
          description:
            '<p>An array of one or more DNS alias names to associate with the file system. The alias name has to comply with the following formatting requirements:</p> <ul> <li> <p>Formatted as a fully-qualified domain name (FQDN), <i> <code>hostname.domain</code> </i>, for example, <code>accounting.corp.example.com</code>.</p> </li> <li> <p>Can contain alphanumeric characters and the hyphen (-).</p> </li> <li> <p>Cannot start or end with a hyphen.</p> </li> <li> <p>Can start with a numeric.</p> </li> </ul> <p>For DNS alias names, Amazon FSx stores alphabetic characters as lowercase letters (a-z), regardless of how you specify them: as uppercase letters, lowercase letters, or the corresponding letters in escape codes.</p>',
        }),
    ),
  })
  .meta({
    description:
      'The request object specifying one or more DNS alias names to associate with an Amazon FSx for Windows File Server file system.',
  })

export type AssociateFileSystemAliasesRequest = z.infer<
  typeof AssociateFileSystemAliasesRequestSchema
>

export const BadRequestSchema = z.any()

export type BadRequest = z.infer<typeof BadRequestSchema>

export const FileSystemNotFoundSchema = z.any()

export type FileSystemNotFound = z.infer<typeof FileSystemNotFoundSchema>

export const InternalServerErrorSchema = z.any()

export type InternalServerError = z.infer<typeof InternalServerErrorSchema>

export const DataRepositoryTaskLifecycleSchema = z.enum([
  'PENDING',
  'EXECUTING',
  'FAILED',
  'SUCCEEDED',
  'CANCELED',
  'CANCELING',
])

export type DataRepositoryTaskLifecycle = z.infer<typeof DataRepositoryTaskLifecycleSchema>

export const TaskIdSchema = z
  .string()
  .regex(/^(task-[0-9a-f]{17,})$/)
  .min(12)
  .max(128)

export type TaskId = z.infer<typeof TaskIdSchema>

export const CancelDataRepositoryTaskResponseSchema = z.object({
  Lifecycle: z
    .intersection(
      DataRepositoryTaskLifecycleSchema,
      z
        .any()
        .meta({
          description:
            '<p>The lifecycle status of the data repository task, as follows:</p> <ul> <li> <p> <code>PENDING</code> - Amazon FSx has not started the task.</p> </li> <li> <p> <code>EXECUTING</code> - Amazon FSx is processing the task.</p> </li> <li> <p> <code>FAILED</code> - Amazon FSx was not able to complete the task. For example, there may be files the task failed to process. The <a>DataRepositoryTaskFailureDetails</a> property provides more information about task failures.</p> </li> <li> <p> <code>SUCCEEDED</code> - FSx completed the task successfully.</p> </li> <li> <p> <code>CANCELED</code> - Amazon FSx canceled the task and it did not complete.</p> </li> <li> <p> <code>CANCELING</code> - FSx is in process of canceling the task.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  TaskId: z
    .intersection(TaskIdSchema, z.any().meta({ description: 'The ID of the task being canceled.' }))
    .exactOptional(),
})

export type CancelDataRepositoryTaskResponse = z.infer<
  typeof CancelDataRepositoryTaskResponseSchema
>

export const CancelDataRepositoryTaskRequestSchema = z
  .object({
    TaskId: z.intersection(
      TaskIdSchema,
      z.any().meta({ description: 'Specifies the data repository task to cancel.' }),
    ),
  })
  .meta({ description: 'Cancels a data repository task.' })

export type CancelDataRepositoryTaskRequest = z.infer<typeof CancelDataRepositoryTaskRequestSchema>

export const UnsupportedOperationSchema = z.any()

export type UnsupportedOperation = z.infer<typeof UnsupportedOperationSchema>

export const DataRepositoryTaskNotFoundSchema = z.any()

export type DataRepositoryTaskNotFound = z.infer<typeof DataRepositoryTaskNotFoundSchema>

export const DataRepositoryTaskEndedSchema = z.any()

export type DataRepositoryTaskEnded = z.infer<typeof DataRepositoryTaskEndedSchema>

export const BackupIdSchema = z
  .string()
  .regex(/^(backup-[0-9a-f]{8,})$/)
  .min(12)
  .max(128)
  .meta({ description: 'The ID of the source backup. Specifies the backup that you are copying.' })

export type BackupId = z.infer<typeof BackupIdSchema>

export const BackupLifecycleSchema = z
  .enum(['AVAILABLE', 'CREATING', 'TRANSFERRING', 'DELETED', 'FAILED', 'PENDING', 'COPYING'])
  .meta({
    description:
      "<p>The lifecycle status of the backup.</p> <ul> <li> <p> <code>AVAILABLE</code> - The backup is fully available.</p> </li> <li> <p> <code>PENDING</code> - For user-initiated backups on Lustre file systems only; Amazon FSx hasn't started creating the backup.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the new user-initiated backup.</p> </li> <li> <p> <code>TRANSFERRING</code> - For user-initiated backups on Lustre file systems only; Amazon FSx is backing up the file system.</p> </li> <li> <p> <code>COPYING</code> - Amazon FSx is copying the backup.</p> </li> <li> <p> <code>DELETED</code> - Amazon FSx deleted the backup and it's no longer available.</p> </li> <li> <p> <code>FAILED</code> - Amazon FSx couldn't finish the backup.</p> </li> </ul>",
  })

export type BackupLifecycle = z.infer<typeof BackupLifecycleSchema>

export const ErrorMessageSchema = z
  .string()
  .min(1)
  .max(256)
  .meta({ description: 'A detailed error message.' })

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const BackupFailureDetailsSchema = z
  .object({
    Message: z
      .intersection(
        ErrorMessageSchema,
        z.any().meta({ description: 'A message describing the backup-creation failure.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'If backup creation fails, this structure contains the details of that failure.',
  })

export type BackupFailureDetails = z.infer<typeof BackupFailureDetailsSchema>

export const BackupTypeSchema = z
  .enum(['AUTOMATIC', 'USER_INITIATED', 'AWS_BACKUP'])
  .meta({ description: 'The type of the backup.' })

export type BackupType = z.infer<typeof BackupTypeSchema>

export const ProgressPercentSchema = z
  .int()
  .min(0)
  .max(100)
  .meta({ description: 'The current percent of progress of an asynchronous task.' })

export type ProgressPercent = z.infer<typeof ProgressPercentSchema>

export const CreationTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'The time that the resource was created, in seconds (since 1970-01-01T00:00:00Z), also known as Unix time.',
  })

export type CreationTime = z.infer<typeof CreationTimeSchema>

export const KmsKeyIdSchema = z
  .string()
  .regex(/^.{1,2048}$/)
  .min(1)
  .max(2048)
  .meta({
    description:
      '<p>Specifies the ID of the Key Management Service (KMS) key to use for encrypting data on Amazon FSx file systems, as follows:</p> <ul> <li> <p>Amazon FSx for Lustre <code>PERSISTENT_1</code> and <code>PERSISTENT_2</code> deployment types only.</p> <p> <code>SCRATCH_1</code> and <code>SCRATCH_2</code> types are encrypted using the Amazon FSx service KMS key for your account.</p> </li> <li> <p>Amazon FSx for NetApp ONTAP</p> </li> <li> <p>Amazon FSx for OpenZFS</p> </li> <li> <p>Amazon FSx for Windows File Server</p> </li> </ul> <p>If a <code>KmsKeyId</code> isn\'t specified, the Amazon FSx-managed KMS key for your account is used. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_Encrypt.html">Encrypt</a> in the <i>Key Management Service API Reference</i>.</p>',
  })

export type KmsKeyId = z.infer<typeof KmsKeyIdSchema>

export const ResourceARNSchema = z
  .string()
  .regex(
    /^arn:(?=[^:]+:fsx:[^:]+:\d{12}:)((|(?=[a-z0-9-.]{1,63})(?!\d{1,3}(\.\d{1,3}){3})(?![^:]*-{2})(?![^:]*-\.)(?![^:]*\.-)[a-z0-9].*(?<!-)):){4}(?!\/).{0,1024}$/,
  )
  .min(8)
  .max(512)
  .meta({
    description:
      'The Amazon Resource Name (ARN) for a given resource. ARNs uniquely identify Amazon Web Services resources. We require an ARN when you need to specify a resource unambiguously across all of Amazon Web Services. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.',
  })

export type ResourceARN = z.infer<typeof ResourceARNSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)
  .meta({
    description:
      'A string of 1 to 128 characters that specifies the key for a tag. Tag keys must be unique for the resource to which they are attached.',
  })

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(0)
  .max(256)
  .meta({
    description:
      "A string of 0 to 256 characters that specifies the value for a tag. Tag values can be null and don't have to be unique in a tag set.",
  })

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            'A value that specifies the <code>TagKey</code>, the name of the tag. Tag keys must be unique for the resource to which they are attached.',
        }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({
          description:
            "A value that specifies the <code>TagValue</code>, the value assigned to the corresponding tag key. Tag values can be null and don't have to be unique in a tag set. For example, you can have a key-value pair in a tag set of <code>finances : April</code> and also of <code>payroll : April</code>.",
        }),
    ),
  })
  .meta({ description: 'Specifies a key-value pair for a resource tag.' })

export type Tag = z.infer<typeof TagSchema>

export const TagsSchema = z
  .array(TagSchema)
  .min(1)
  .max(50)
  .meta({ description: 'A list of <code>Tag</code> values, with a maximum of 50 elements.' })

export type Tags = z.infer<typeof TagsSchema>

export const AWSAccountIdSchema = z
  .string()
  .regex(/^\d{12}$/)
  .length(12)
  .meta({
    description:
      'An Amazon Web Services account ID. This ID is a 12-digit number that you use to construct Amazon Resource Names (ARNs) for resources.',
  })

export type AWSAccountId = z.infer<typeof AWSAccountIdSchema>

export const FileSystemTypeSchema = z
  .enum(['WINDOWS', 'LUSTRE', 'ONTAP', 'OPENZFS'])
  .meta({ description: 'The type of file system.' })

export type FileSystemType = z.infer<typeof FileSystemTypeSchema>

export const FileSystemLifecycleSchema = z
  .enum([
    'AVAILABLE',
    'CREATING',
    'FAILED',
    'DELETING',
    'MISCONFIGURED',
    'UPDATING',
    'MISCONFIGURED_UNAVAILABLE',
  ])
  .meta({ description: 'The lifecycle status of the file system.' })

export type FileSystemLifecycle = z.infer<typeof FileSystemLifecycleSchema>

export const FileSystemFailureDetailsSchema = z
  .object({
    Message: z
      .intersection(
        ErrorMessageSchema,
        z.any().meta({ description: 'A message describing any failures that occurred.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure providing details of any failures that occurred.' })

export type FileSystemFailureDetails = z.infer<typeof FileSystemFailureDetailsSchema>

export const StorageCapacitySchema = z
  .int()
  .min(0)
  .max(2147483647)
  .meta({ description: 'The storage capacity for your Amazon FSx file system, in gibibytes.' })

export type StorageCapacity = z.infer<typeof StorageCapacitySchema>

export const StorageTypeSchema = z
  .enum(['SSD', 'HDD'])
  .meta({ description: 'The storage type for your Amazon FSx file system.' })

export type StorageType = z.infer<typeof StorageTypeSchema>

export const VpcIdSchema = z
  .string()
  .regex(/^(vpc-[0-9a-f]{8,})$/)
  .min(12)
  .max(21)
  .meta({
    description:
      'The ID of your virtual private cloud (VPC). For more information, see <a href="https://docs.aws.amazon.com/AmazonVPC/latest/UserGuide/VPC_Subnets.html">VPC and subnets</a> in the <i>Amazon VPC User Guide</i>.',
  })

export type VpcId = z.infer<typeof VpcIdSchema>

export const SubnetIdSchema = z
  .string()
  .regex(/^(subnet-[0-9a-f]{8,})$/)
  .min(15)
  .max(24)
  .meta({
    description:
      'The ID for a subnet. A <i>subnet</i> is a range of IP addresses in your virtual private cloud (VPC). For more information, see <a href="https://docs.aws.amazon.com/AmazonVPC/latest/UserGuide/VPC_Subnets.html">VPC and subnets</a> in the <i>Amazon VPC User Guide.</i> ',
  })

export type SubnetId = z.infer<typeof SubnetIdSchema>

export const SubnetIdsSchema = z
  .array(SubnetIdSchema)
  .max(50)
  .meta({
    description:
      'A list of subnet IDs that the cache will be accessible from. You can specify only one subnet ID in a call to the <code>CreateFileCache</code> operation.',
  })

export type SubnetIds = z.infer<typeof SubnetIdsSchema>

export const NetworkInterfaceIdSchema = z
  .string()
  .regex(/^(eni-[0-9a-f]{8,})$/)
  .min(12)
  .max(21)
  .meta({
    description:
      'An elastic network interface ID. An elastic network interface is a logical networking component in a virtual private cloud (VPC) that represents a virtual network card. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html">Elastic Network Interfaces</a> in the <i>Amazon EC2 User Guide for Linux Instances</i>.',
  })

export type NetworkInterfaceId = z.infer<typeof NetworkInterfaceIdSchema>

export const NetworkInterfaceIdsSchema = z
  .array(NetworkInterfaceIdSchema)
  .max(50)
  .meta({ description: 'A list of network interface IDs.' })

export type NetworkInterfaceIds = z.infer<typeof NetworkInterfaceIdsSchema>

export const DNSNameSchema = z
  .string()
  .regex(/^((fs|fc)i?-[0-9a-f]{8,}\..{4,253})$/)
  .min(16)
  .max(275)
  .meta({
    description:
      'The Domain Name Service (DNS) name for the file system. You can mount your file system using its DNS name.',
  })

export type DNSName = z.infer<typeof DNSNameSchema>

export const DirectoryIdSchema = z
  .string()
  .regex(/^d-[0-9a-f]{10}$/)
  .length(12)

export type DirectoryId = z.infer<typeof DirectoryIdSchema>

export const ActiveDirectoryFullyQualifiedNameSchema = z
  .string()
  .regex(/^[^\u0000\u0085\u2028\u2029\r\n]{1,255}$/)
  .min(1)
  .max(255)

export type ActiveDirectoryFullyQualifiedName = z.infer<
  typeof ActiveDirectoryFullyQualifiedNameSchema
>

export const OrganizationalUnitDistinguishedNameSchema = z
  .string()
  .regex(/^[^\u0000\u0085\u2028\u2029\r\n]{1,2000}$/)
  .min(1)
  .max(2000)

export type OrganizationalUnitDistinguishedName = z.infer<
  typeof OrganizationalUnitDistinguishedNameSchema
>

export const FileSystemAdministratorsGroupNameSchema = z
  .string()
  .regex(/^[^\u0000\u0085\u2028\u2029\r\n]{1,256}$/)
  .min(1)
  .max(256)

export type FileSystemAdministratorsGroupName = z.infer<
  typeof FileSystemAdministratorsGroupNameSchema
>

export const DirectoryUserNameSchema = z
  .string()
  .regex(/^[^\u0000\u0085\u2028\u2029\r\n]{1,256}$/)
  .min(1)
  .max(256)

export type DirectoryUserName = z.infer<typeof DirectoryUserNameSchema>

export const IpAddressSchema = z
  .string()
  .regex(
    /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$/,
  )
  .min(7)
  .max(15)

export type IpAddress = z.infer<typeof IpAddressSchema>

export const DnsIpsSchema = z.array(IpAddressSchema).min(1).max(3)

export type DnsIps = z.infer<typeof DnsIpsSchema>

export const SelfManagedActiveDirectoryAttributesSchema = z
  .object({
    DomainName: z
      .intersection(
        ActiveDirectoryFullyQualifiedNameSchema,
        z
          .any()
          .meta({
            description: 'The fully qualified domain name of the self-managed AD directory.',
          }),
      )
      .exactOptional(),
    OrganizationalUnitDistinguishedName: z
      .intersection(
        OrganizationalUnitDistinguishedNameSchema,
        z
          .any()
          .meta({
            description:
              'The fully qualified distinguished name of the organizational unit within the self-managed AD directory to which the Windows File Server or ONTAP storage virtual machine (SVM) instance is joined.',
          }),
      )
      .exactOptional(),
    FileSystemAdministratorsGroup: z
      .intersection(
        FileSystemAdministratorsGroupNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the domain group whose members have administrative privileges for the FSx file system.',
          }),
      )
      .exactOptional(),
    UserName: z
      .intersection(
        DirectoryUserNameSchema,
        z
          .any()
          .meta({
            description:
              'The user name for the service account on your self-managed AD domain that FSx uses to join to your AD domain.',
          }),
      )
      .exactOptional(),
    DnsIps: z
      .intersection(
        DnsIpsSchema,
        z
          .any()
          .meta({
            description:
              'A list of up to three IP addresses of DNS servers or domain controllers in the self-managed AD directory.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration of the self-managed Microsoft Active Directory (AD) directory to which the Windows File Server or ONTAP storage virtual machine (SVM) instance is joined.',
  })

export type SelfManagedActiveDirectoryAttributes = z.infer<
  typeof SelfManagedActiveDirectoryAttributesSchema
>

export const WindowsDeploymentTypeSchema = z.enum(['MULTI_AZ_1', 'SINGLE_AZ_1', 'SINGLE_AZ_2'])

export type WindowsDeploymentType = z.infer<typeof WindowsDeploymentTypeSchema>

export const MegabytesPerSecondSchema = z
  .int()
  .min(8)
  .max(100000)
  .meta({
    description:
      'The sustained throughput of an Amazon FSx file system in Megabytes per second (MBps).',
  })

export type MegabytesPerSecond = z.infer<typeof MegabytesPerSecondSchema>

export const FileSystemMaintenanceOperationSchema = z
  .enum(['PATCHING', 'BACKING_UP'])
  .meta({ description: 'An enumeration specifying the currently ongoing maintenance operation.' })

export type FileSystemMaintenanceOperation = z.infer<typeof FileSystemMaintenanceOperationSchema>

export const FileSystemMaintenanceOperationsSchema = z
  .array(FileSystemMaintenanceOperationSchema)
  .max(20)
  .meta({ description: 'A list of maintenance operations.' })

export type FileSystemMaintenanceOperations = z.infer<typeof FileSystemMaintenanceOperationsSchema>

export const WeeklyTimeSchema = z
  .string()
  .regex(/^[1-7]:([01]\d|2[0-3]):?([0-5]\d)$/)
  .length(7)
  .meta({
    description:
      '<p>A recurring weekly time, in the format <code>D:HH:MM</code>. </p> <p> <code>D</code> is the day of the week, for which 1 represents Monday and 7 represents Sunday. For further details, see <a href="https://en.wikipedia.org/wiki/ISO_week_date">the ISO-8601 spec as described on Wikipedia</a>.</p> <p> <code>HH</code> is the zero-padded hour of the day (0-23), and <code>MM</code> is the zero-padded minute of the hour. </p> <p>For example, <code>1:05:00</code> specifies maintenance at 5 AM Monday.</p>',
  })

export type WeeklyTime = z.infer<typeof WeeklyTimeSchema>

export const DailyTimeSchema = z
  .string()
  .regex(/^([01]\d|2[0-3]):?([0-5]\d)$/)
  .length(5)
  .meta({
    description:
      'A recurring daily time, in the format <code>HH:MM</code>. <code>HH</code> is the zero-padded hour of the day (0-23), and <code>MM</code> is the zero-padded minute of the hour. For example, <code>05:00</code> specifies 5 AM daily. ',
  })

export type DailyTime = z.infer<typeof DailyTimeSchema>

export const AutomaticBackupRetentionDaysSchema = z
  .int()
  .min(0)
  .max(90)
  .meta({
    description:
      'The number of days to retain automatic backups. Setting this property to <code>0</code> disables automatic backups. You can retain automatic backups for a maximum of 90 days. The default is <code>0</code>.',
  })

export type AutomaticBackupRetentionDays = z.infer<typeof AutomaticBackupRetentionDaysSchema>

export const FlagSchema = z.boolean()

export type Flag = z.infer<typeof FlagSchema>

export const WindowsAccessAuditLogLevelSchema = z.enum([
  'DISABLED',
  'SUCCESS_ONLY',
  'FAILURE_ONLY',
  'SUCCESS_AND_FAILURE',
])

export type WindowsAccessAuditLogLevel = z.infer<typeof WindowsAccessAuditLogLevelSchema>

export const GeneralARNSchema = z
  .string()
  .regex(/^arn:[^:]{1,63}:[^:]{0,63}:[^:]{0,63}:(?:|\d{12}):[^\/].{0,1023}$/)
  .min(8)
  .max(1024)

export type GeneralARN = z.infer<typeof GeneralARNSchema>

export const WindowsAuditLogConfigurationSchema = z
  .object({
    FileAccessAuditLogLevel: z.intersection(
      WindowsAccessAuditLogLevelSchema,
      z
        .any()
        .meta({
          description:
            '<p>Sets which attempt type is logged by Amazon FSx for file and folder accesses.</p> <ul> <li> <p> <code>SUCCESS_ONLY</code> - only successful attempts to access files or folders are logged.</p> </li> <li> <p> <code>FAILURE_ONLY</code> - only failed attempts to access files or folders are logged.</p> </li> <li> <p> <code>SUCCESS_AND_FAILURE</code> - both successful attempts and failed attempts to access files or folders are logged.</p> </li> <li> <p> <code>DISABLED</code> - access auditing of files and folders is turned off.</p> </li> </ul>',
        }),
    ),
    FileShareAccessAuditLogLevel: z.intersection(
      WindowsAccessAuditLogLevelSchema,
      z
        .any()
        .meta({
          description:
            '<p>Sets which attempt type is logged by Amazon FSx for file share accesses.</p> <ul> <li> <p> <code>SUCCESS_ONLY</code> - only successful attempts to access file shares are logged.</p> </li> <li> <p> <code>FAILURE_ONLY</code> - only failed attempts to access file shares are logged.</p> </li> <li> <p> <code>SUCCESS_AND_FAILURE</code> - both successful attempts and failed attempts to access file shares are logged.</p> </li> <li> <p> <code>DISABLED</code> - access auditing of file shares is turned off.</p> </li> </ul>',
        }),
    ),
    AuditLogDestination: z
      .intersection(
        GeneralARNSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) for the destination of the audit logs. The destination can be any Amazon CloudWatch Logs log group ARN or Amazon Kinesis Data Firehose delivery stream ARN.</p> <p>The name of the Amazon CloudWatch Logs log group must begin with the <code>/aws/fsx</code> prefix. The name of the Amazon Kinesis Data Firehouse delivery stream must begin with the <code>aws-fsx</code> prefix.</p> <p>The destination ARN (either CloudWatch Logs log group or Kinesis Data Firehose delivery stream) must be in the same Amazon Web Services partition, Amazon Web Services Region, and Amazon Web Services account as your Amazon FSx file system.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration that Amazon FSx for Windows File Server uses to audit and log user accesses of files, folders, and file shares on the Amazon FSx for Windows File Server file system. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/file-access-auditing.html"> File access auditing</a>.',
  })

export type WindowsAuditLogConfiguration = z.infer<typeof WindowsAuditLogConfigurationSchema>

export const WindowsFileSystemConfigurationSchema = z
  .object({
    ActiveDirectoryId: z
      .intersection(
        DirectoryIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID for an existing Amazon Web Services Managed Microsoft Active Directory instance that the file system is joined to.',
          }),
      )
      .exactOptional(),
    SelfManagedActiveDirectoryConfiguration:
      SelfManagedActiveDirectoryAttributesSchema.exactOptional(),
    DeploymentType: z
      .intersection(
        WindowsDeploymentTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the file system deployment type, valid values are the following:</p> <ul> <li> <p> <code>MULTI_AZ_1</code> - Specifies a high availability file system that is configured for Multi-AZ redundancy to tolerate temporary Availability Zone (AZ) unavailability, and supports SSD and HDD storage.</p> </li> <li> <p> <code>SINGLE_AZ_1</code> - (Default) Specifies a file system that is configured for single AZ redundancy, only supports SSD storage.</p> </li> <li> <p> <code>SINGLE_AZ_2</code> - Latest generation Single AZ file system. Specifies a file system that is configured for single AZ redundancy and supports SSD and HDD storage.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/high-availability-multiAZ.html">Single-AZ and Multi-AZ File Systems</a>.</p>',
          }),
      )
      .exactOptional(),
    RemoteAdministrationEndpoint: z
      .intersection(
        DNSNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>For <code>MULTI_AZ_1</code> deployment types, use this endpoint when performing administrative tasks on the file system using Amazon FSx Remote PowerShell.</p> <p>For <code>SINGLE_AZ_1</code> and <code>SINGLE_AZ_2</code> deployment types, this is the DNS name of the file system.</p> <p>This endpoint is temporarily unavailable when the file system is undergoing maintenance.</p>',
          }),
      )
      .exactOptional(),
    PreferredSubnetId: z
      .intersection(
        SubnetIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>For <code>MULTI_AZ_1</code> deployment types, it specifies the ID of the subnet where the preferred file server is located. Must be one of the two subnet IDs specified in <code>SubnetIds</code> property. Amazon FSx serves traffic from this subnet except in the event of a failover to the secondary file server.</p> <p>For <code>SINGLE_AZ_1</code> and <code>SINGLE_AZ_2</code> deployment types, this value is the same as that for <code>SubnetIDs</code>. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/high-availability-multiAZ.html#single-multi-az-resources">Availability and durability: Single-AZ and Multi-AZ file systems</a>.</p>',
          }),
      )
      .exactOptional(),
    PreferredFileServerIp: z
      .intersection(
        IpAddressSchema,
        z
          .any()
          .meta({
            description:
              '<p>For <code>MULTI_AZ_1</code> deployment types, the IP address of the primary, or preferred, file server.</p> <p>Use this IP address when mounting the file system on Linux SMB clients or Windows SMB clients that are not joined to a Microsoft Active Directory. Applicable for all Windows file system deployment types. This IP address is temporarily unavailable when the file system is undergoing maintenance. For Linux and Windows SMB clients that are joined to an Active Directory, use the file system\'s DNSName instead. For more information on mapping and mounting file shares, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/accessing-file-shares.html">Accessing File Shares</a>.</p>',
          }),
      )
      .exactOptional(),
    ThroughputCapacity: z
      .intersection(
        MegabytesPerSecondSchema,
        z
          .any()
          .meta({
            description:
              'The throughput of the Amazon FSx file system, measured in megabytes per second.',
          }),
      )
      .exactOptional(),
    MaintenanceOperationsInProgress: z
      .intersection(
        FileSystemMaintenanceOperationsSchema,
        z
          .any()
          .meta({
            description: 'The list of maintenance operations in progress for this file system.',
          }),
      )
      .exactOptional(),
    WeeklyMaintenanceStartTime: z
      .intersection(
        WeeklyTimeSchema,
        z
          .any()
          .meta({
            description:
              'The preferred start time to perform weekly maintenance, formatted d:HH:MM in the UTC time zone. d is the weekday number, from 1 through 7, beginning with Monday and ending with Sunday.',
          }),
      )
      .exactOptional(),
    DailyAutomaticBackupStartTime: z
      .intersection(
        DailyTimeSchema,
        z
          .any()
          .meta({
            description:
              'The preferred time to take daily automatic backups, in the UTC time zone.',
          }),
      )
      .exactOptional(),
    AutomaticBackupRetentionDays: z
      .intersection(
        AutomaticBackupRetentionDaysSchema,
        z
          .any()
          .meta({
            description:
              'The number of days to retain automatic backups. Setting this to 0 disables automatic backups. You can retain automatic backups for a maximum of 90 days.',
          }),
      )
      .exactOptional(),
    CopyTagsToBackups: z
      .intersection(
        FlagSchema,
        z
          .any()
          .meta({
            description:
              "A boolean flag indicating whether tags on the file system should be copied to backups. This value defaults to false. If it's set to true, all tags on the file system are copied to all automatic backups and any user-initiated backups where the user doesn't specify any tags. If this value is true, and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the file system, regardless of this value.",
          }),
      )
      .exactOptional(),
    Aliases: AliasesSchema.exactOptional(),
    AuditLogConfiguration: z
      .intersection(
        WindowsAuditLogConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration that Amazon FSx for Windows File Server uses to audit and log user accesses of files, folders, and file shares on the Amazon FSx for Windows File Server file system.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration for this Microsoft Windows file system.' })

export type WindowsFileSystemConfiguration = z.infer<typeof WindowsFileSystemConfigurationSchema>

export const DataRepositoryLifecycleSchema = z.enum([
  'CREATING',
  'AVAILABLE',
  'MISCONFIGURED',
  'UPDATING',
  'DELETING',
  'FAILED',
])

export type DataRepositoryLifecycle = z.infer<typeof DataRepositoryLifecycleSchema>

export const ArchivePathSchema = z
  .string()
  .regex(/^[^\u0000\u0085\u2028\u2029\r\n]{3,4357}$/)
  .min(3)
  .max(4357)

export type ArchivePath = z.infer<typeof ArchivePathSchema>

export const MegabytesSchema = z.int().min(1).max(512000)

export type Megabytes = z.infer<typeof MegabytesSchema>

export const AutoImportPolicyTypeSchema = z.enum([
  'NONE',
  'NEW',
  'NEW_CHANGED',
  'NEW_CHANGED_DELETED',
])

export type AutoImportPolicyType = z.infer<typeof AutoImportPolicyTypeSchema>

export const DataRepositoryFailureDetailsSchema = z
  .object({ Message: ErrorMessageSchema.exactOptional() })
  .meta({
    description:
      'Provides detailed information about the data repository if its <code>Lifecycle</code> is set to <code>MISCONFIGURED</code> or <code>FAILED</code>.',
  })

export type DataRepositoryFailureDetails = z.infer<typeof DataRepositoryFailureDetailsSchema>

export const DataRepositoryConfigurationSchema = z
  .object({
    Lifecycle: z
      .intersection(
        DataRepositoryLifecycleSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes the state of the file system\'s S3 durable data repository, if it is configured with an S3 repository. The lifecycle can have the following values:</p> <ul> <li> <p> <code>CREATING</code> - The data repository configuration between the FSx file system and the linked S3 data repository is being created. The data repository is unavailable.</p> </li> <li> <p> <code>AVAILABLE</code> - The data repository is available for use.</p> </li> <li> <p> <code>MISCONFIGURED</code> - Amazon FSx cannot automatically import updates from the S3 bucket until the data repository configuration is corrected. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/troubleshooting.html#troubleshooting-misconfigured-data-repository">Troubleshooting a Misconfigured linked S3 bucket</a>. </p> </li> <li> <p> <code>UPDATING</code> - The data repository is undergoing a customer initiated update and availability may be impacted.</p> </li> <li> <p> <code>FAILED</code> - The data repository is in a terminal state that cannot be recovered.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ImportPath: z
      .intersection(
        ArchivePathSchema,
        z
          .any()
          .meta({
            description:
              "The import path to the Amazon S3 bucket (and optional prefix) that you're using as the data repository for your FSx for Lustre file system, for example <code>s3://import-bucket/optional-prefix</code>. If a prefix is specified after the Amazon S3 bucket name, only object keys with that prefix are loaded into the file system.",
          }),
      )
      .exactOptional(),
    ExportPath: z
      .intersection(
        ArchivePathSchema,
        z
          .any()
          .meta({
            description:
              'The export path to the Amazon S3 bucket (and prefix) that you are using to store new and changed Lustre file system files in S3.',
          }),
      )
      .exactOptional(),
    ImportedFileChunkSize: z
      .intersection(
        MegabytesSchema,
        z
          .any()
          .meta({
            description:
              '<p>For files imported from a data repository, this value determines the stripe count and maximum amount of data per file (in MiB) stored on a single physical disk. The maximum number of disks that a single file can be striped across is limited by the total number of disks that make up the file system.</p> <p>The default chunk size is 1,024 MiB (1 GiB) and can go as high as 512,000 MiB (500 GiB). Amazon S3 objects have a maximum size of 5 TB.</p>',
          }),
      )
      .exactOptional(),
    AutoImportPolicy: z
      .intersection(
        AutoImportPolicyTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>Describes the file system's linked S3 data repository's <code>AutoImportPolicy</code>. The AutoImportPolicy configures how Amazon FSx keeps your file and directory listings up to date as you add or modify objects in your linked S3 bucket. <code>AutoImportPolicy</code> can have the following values:</p> <ul> <li> <p> <code>NONE</code> - (Default) AutoImport is off. Amazon FSx only updates file and directory listings from the linked S3 bucket when the file system is created. FSx does not update file and directory listings for any new or changed objects after choosing this option.</p> </li> <li> <p> <code>NEW</code> - AutoImport is on. Amazon FSx automatically imports directory listings of any new objects added to the linked S3 bucket that do not currently exist in the FSx file system. </p> </li> <li> <p> <code>NEW_CHANGED</code> - AutoImport is on. Amazon FSx automatically imports file and directory listings of any new objects added to the S3 bucket and any existing objects that are changed in the S3 bucket after you choose this option.</p> </li> <li> <p> <code>NEW_CHANGED_DELETED</code> - AutoImport is on. Amazon FSx automatically imports file and directory listings of any new objects added to the S3 bucket, any existing objects that are changed in the S3 bucket, and any objects that were deleted in the S3 bucket.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    FailureDetails: DataRepositoryFailureDetailsSchema.exactOptional(),
  })
  .meta({
    description:
      '<p>The data repository configuration object for Lustre file systems returned in the response of the <code>CreateFileSystem</code> operation.</p> <p>This data type is not supported on file systems with a data repository association. For file systems with a data repository association, see .</p>',
  })

export type DataRepositoryConfiguration = z.infer<typeof DataRepositoryConfigurationSchema>

export const LustreDeploymentTypeSchema = z.enum([
  'SCRATCH_1',
  'SCRATCH_2',
  'PERSISTENT_1',
  'PERSISTENT_2',
])

export type LustreDeploymentType = z.infer<typeof LustreDeploymentTypeSchema>

export const PerUnitStorageThroughputSchema = z.int().min(12).max(1000)

export type PerUnitStorageThroughput = z.infer<typeof PerUnitStorageThroughputSchema>

export const LustreFileSystemMountNameSchema = z
  .string()
  .regex(/^([A-Za-z0-9_-]{1,8})$/)
  .min(1)
  .max(8)

export type LustreFileSystemMountName = z.infer<typeof LustreFileSystemMountNameSchema>

export const DriveCacheTypeSchema = z.enum(['NONE', 'READ'])

export type DriveCacheType = z.infer<typeof DriveCacheTypeSchema>

export const DataCompressionTypeSchema = z.enum(['NONE', 'LZ4'])

export type DataCompressionType = z.infer<typeof DataCompressionTypeSchema>

export const LustreAccessAuditLogLevelSchema = z.enum([
  'DISABLED',
  'WARN_ONLY',
  'ERROR_ONLY',
  'WARN_ERROR',
])

export type LustreAccessAuditLogLevel = z.infer<typeof LustreAccessAuditLogLevelSchema>

export const LustreLogConfigurationSchema = z
  .object({
    Level: z.intersection(
      LustreAccessAuditLogLevelSchema,
      z
        .any()
        .meta({
          description:
            "<p>The data repository events that are logged by Amazon FSx.</p> <ul> <li> <p> <code>WARN_ONLY</code> - only warning events are logged.</p> </li> <li> <p> <code>ERROR_ONLY</code> - only error events are logged.</p> </li> <li> <p> <code>WARN_ERROR</code> - both warning events and error events are logged.</p> </li> <li> <p> <code>DISABLED</code> - logging of data repository events is turned off.</p> </li> </ul> <p>Note that Amazon File Cache uses a default setting of <code>WARN_ERROR</code>, which can't be changed.</p>",
        }),
    ),
    Destination: z
      .intersection(
        GeneralARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) that specifies the destination of the logs. The destination can be any Amazon CloudWatch Logs log group ARN. The destination ARN must be in the same Amazon Web Services partition, Amazon Web Services Region, and Amazon Web Services account as your Amazon FSx file system.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration for Lustre logging used to write the enabled logging events for your Amazon FSx for Lustre file system or Amazon File Cache resource to Amazon CloudWatch Logs.',
  })

export type LustreLogConfiguration = z.infer<typeof LustreLogConfigurationSchema>

export const LustreRootSquashSchema = z
  .string()
  .regex(/^([0-9]{1,10}):([0-9]{1,10})$/)
  .min(3)
  .max(21)

export type LustreRootSquash = z.infer<typeof LustreRootSquashSchema>

export const LustreNoSquashNidSchema = z
  .string()
  .regex(/^([0-9\[\]\-]*\.){3}([0-9\[\]\-]*)@tcp$/)
  .min(11)
  .max(43)

export type LustreNoSquashNid = z.infer<typeof LustreNoSquashNidSchema>

export const LustreNoSquashNidsSchema = z.array(LustreNoSquashNidSchema).max(64)

export type LustreNoSquashNids = z.infer<typeof LustreNoSquashNidsSchema>

export const LustreRootSquashConfigurationSchema = z
  .object({
    RootSquash: z
      .intersection(
        LustreRootSquashSchema,
        z
          .any()
          .meta({
            description:
              '<p>You enable root squash by setting a user ID (UID) and group ID (GID) for the file system in the format <code>UID:GID</code> (for example, <code>365534:65534</code>). The UID and GID values can range from <code>0</code> to <code>4294967294</code>:</p> <ul> <li> <p>A non-zero value for UID and GID enables root squash. The UID and GID values can be different, but each must be a non-zero value.</p> </li> <li> <p>A value of <code>0</code> (zero) for UID and GID indicates root, and therefore disables root squash.</p> </li> </ul> <p>When root squash is enabled, the user ID and group ID of a root user accessing the file system are re-mapped to the UID and GID you provide.</p>',
          }),
      )
      .exactOptional(),
    NoSquashNids: z
      .intersection(
        LustreNoSquashNidsSchema,
        z
          .any()
          .meta({
            description:
              '<p>When root squash is enabled, you can optionally specify an array of NIDs of clients for which root squash does not apply. A client NID is a Lustre Network Identifier used to uniquely identify a client. You can specify the NID as either a single address or a range of addresses:</p> <ul> <li> <p>A single address is described in standard Lustre NID format by specifying the client’s IP address followed by the Lustre network ID (for example, <code>10.0.1.6@tcp</code>).</p> </li> <li> <p>An address range is described using a dash to separate the range (for example, <code>10.0.[2-10].[1-255]@tcp</code>).</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The configuration for Lustre root squash used to restrict root-level access from clients that try to access your FSx for Lustre file system as root. Use the <code>RootSquash</code> parameter to enable root squash. To learn more about Lustre root squash, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/root-squash.html">Lustre root squash</a>.</p> <p>You can also use the <code>NoSquashNids</code> parameter to provide an array of clients who are not affected by the root squash setting. These clients will access the file system as root, with unrestricted privileges.</p>',
  })

export type LustreRootSquashConfiguration = z.infer<typeof LustreRootSquashConfigurationSchema>

export const LustreFileSystemConfigurationSchema = z
  .object({
    WeeklyMaintenanceStartTime: z
      .intersection(
        WeeklyTimeSchema,
        z
          .any()
          .meta({
            description:
              'The preferred start time to perform weekly maintenance, formatted d:HH:MM in the UTC time zone. Here, <code>d</code> is the weekday number, from 1 through 7, beginning with Monday and ending with Sunday.',
          }),
      )
      .exactOptional(),
    DataRepositoryConfiguration: DataRepositoryConfigurationSchema.exactOptional(),
    DeploymentType: z
      .intersection(
        LustreDeploymentTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The deployment type of the FSx for Lustre file system. <i>Scratch deployment type</i> is designed for temporary storage and shorter-term processing of data.</p> <p> <code>SCRATCH_1</code> and <code>SCRATCH_2</code> deployment types are best suited for when you need temporary storage and shorter-term processing of data. The <code>SCRATCH_2</code> deployment type provides in-transit encryption of data and higher burst throughput capacity than <code>SCRATCH_1</code>.</p> <p>The <code>PERSISTENT_1</code> and <code>PERSISTENT_2</code> deployment type is used for longer-term storage and workloads and encryption of data in transit. <code>PERSISTENT_2</code> is built on Lustre v2.12 and offers higher <code>PerUnitStorageThroughput</code> (up to 1000 MB/s/TiB) along with a lower minimum storage capacity requirement (600 GiB). To learn more about FSx for Lustre deployment types, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/lustre-deployment-types.html"> FSx for Lustre deployment options</a>.</p> <p>The default is <code>SCRATCH_1</code>.</p>',
          }),
      )
      .exactOptional(),
    PerUnitStorageThroughput: z
      .intersection(
        PerUnitStorageThroughputSchema,
        z
          .any()
          .meta({
            description:
              '<p>Per unit storage throughput represents the megabytes per second of read or write throughput per 1 tebibyte of storage provisioned. File system throughput capacity is equal to Storage capacity (TiB) * PerUnitStorageThroughput (MB/s/TiB). This option is only valid for <code>PERSISTENT_1</code> and <code>PERSISTENT_2</code> deployment types. </p> <p>Valid values:</p> <ul> <li> <p>For <code>PERSISTENT_1</code> SSD storage: 50, 100, 200.</p> </li> <li> <p>For <code>PERSISTENT_1</code> HDD storage: 12, 40.</p> </li> <li> <p>For <code>PERSISTENT_2</code> SSD storage: 125, 250, 500, 1000.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    MountName: z
      .intersection(
        LustreFileSystemMountNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>You use the <code>MountName</code> value when mounting the file system.</p> <p>For the <code>SCRATCH_1</code> deployment type, this value is always "<code>fsx</code>". For <code>SCRATCH_2</code>, <code>PERSISTENT_1</code>, and <code>PERSISTENT_2</code> deployment types, this value is a string that is unique within an Amazon Web Services Region. </p>',
          }),
      )
      .exactOptional(),
    DailyAutomaticBackupStartTime: DailyTimeSchema.exactOptional(),
    AutomaticBackupRetentionDays: AutomaticBackupRetentionDaysSchema.exactOptional(),
    CopyTagsToBackups: z
      .intersection(
        FlagSchema,
        z
          .any()
          .meta({
            description:
              "A boolean flag indicating whether tags on the file system are copied to backups. If it's set to true, all tags on the file system are copied to all automatic backups and any user-initiated backups where the user doesn't specify any tags. If this value is true, and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the file system, regardless of this value. (Default = false)",
          }),
      )
      .exactOptional(),
    DriveCacheType: z
      .intersection(
        DriveCacheTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The type of drive cache used by <code>PERSISTENT_1</code> file systems that are provisioned with HDD storage devices. This parameter is required when <code>StorageType</code> is HDD. When set to <code>READ</code> the file system has an SSD storage cache that is sized to 20% of the file system's storage capacity. This improves the performance for frequently accessed files by caching up to 20% of the total storage capacity.</p> <p>This parameter is required when <code>StorageType</code> is set to HDD.</p>",
          }),
      )
      .exactOptional(),
    DataCompressionType: z
      .intersection(
        DataCompressionTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The data compression configuration for the file system. <code>DataCompressionType</code> can have the following values:</p> <ul> <li> <p> <code>NONE</code> - Data compression is turned off for the file system.</p> </li> <li> <p> <code>LZ4</code> - Data compression is turned on with the LZ4 algorithm.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/data-compression.html">Lustre data compression</a>.</p>',
          }),
      )
      .exactOptional(),
    LogConfiguration: z
      .intersection(
        LustreLogConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The Lustre logging configuration. Lustre logging writes the enabled log events for your file system to Amazon CloudWatch Logs.',
          }),
      )
      .exactOptional(),
    RootSquashConfiguration: z
      .intersection(
        LustreRootSquashConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The Lustre root squash configuration for an Amazon FSx for Lustre file system. When enabled, root squash restricts root-level access from clients that try to access your file system as a root user.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration for the Amazon FSx for Lustre file system.' })

export type LustreFileSystemConfiguration = z.infer<typeof LustreFileSystemConfigurationSchema>

export const AdministrativeActionTypeSchema = z
  .enum([
    'FILE_SYSTEM_UPDATE',
    'STORAGE_OPTIMIZATION',
    'FILE_SYSTEM_ALIAS_ASSOCIATION',
    'FILE_SYSTEM_ALIAS_DISASSOCIATION',
    'VOLUME_UPDATE',
    'SNAPSHOT_UPDATE',
    'RELEASE_NFS_V3_LOCKS',
    'VOLUME_RESTORE',
  ])
  .meta({
    description:
      '<p>Describes the type of administrative action, as follows:</p> <ul> <li> <p> <code>FILE_SYSTEM_UPDATE</code> - A file system update administrative action initiated from the Amazon FSx console, API (<code>UpdateFileSystem</code>), or CLI (<code>update-file-system</code>).</p> </li> <li> <p> <code>STORAGE_OPTIMIZATION</code> - After the <code>FILE_SYSTEM_UPDATE</code> task to increase a file system\'s storage capacity has been completed successfully, a <code>STORAGE_OPTIMIZATION</code> task starts. </p> <ul> <li> <p>For Windows and ONTAP, storage optimization is the process of migrating the file system data to newer larger disks.</p> </li> <li> <p>For Lustre, storage optimization consists of rebalancing the data across the existing and newly added file servers.</p> </li> </ul> <p>You can track the storage-optimization progress using the <code>ProgressPercent</code> property. When <code>STORAGE_OPTIMIZATION</code> has been completed successfully, the parent <code>FILE_SYSTEM_UPDATE</code> action status changes to <code>COMPLETED</code>. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-storage-capacity.html">Managing storage capacity</a> in the <i>Amazon FSx for Windows File Server User Guide</i>, <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/managing-storage-capacity.html">Managing storage and throughput capacity</a> in the <i>Amazon FSx for Lustre User Guide</i>, and <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/managing-storage-capacity.html">Managing storage capacity and provisioned IOPS</a> in the <i>Amazon FSx for NetApp ONTAP User Guide</i>.</p> </li> <li> <p> <code>FILE_SYSTEM_ALIAS_ASSOCIATION</code> - A file system update to associate a new Domain Name System (DNS) alias with the file system. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/APIReference/API_AssociateFileSystemAliases.html"> AssociateFileSystemAliases</a>.</p> </li> <li> <p> <code>FILE_SYSTEM_ALIAS_DISASSOCIATION</code> - A file system update to disassociate a DNS alias from the file system. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/APIReference/API_DisassociateFileSystemAliases.html">DisassociateFileSystemAliases</a>.</p> </li> <li> <p> <code>VOLUME_UPDATE</code> - A volume update to an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volume initiated from the Amazon FSx console, API (<code>UpdateVolume</code>), or CLI (<code>update-volume</code>).</p> </li> <li> <p> <code>VOLUME_RESTORE</code> - An Amazon FSx for OpenZFS volume is returned to the state saved by the specified snapshot, initiated from an API (<code>RestoreVolumeFromSnapshot</code>) or CLI (<code>restore-volume-from-snapshot</code>).</p> </li> <li> <p> <code>SNAPSHOT_UPDATE</code> - A snapshot update to an Amazon FSx for OpenZFS volume initiated from the Amazon FSx console, API (<code>UpdateSnapshot</code>), or CLI (<code>update-snapshot</code>).</p> </li> <li> <p> <code>RELEASE_NFS_V3_LOCKS</code> - Tracks the release of Network File System (NFS) V3 locks on an Amazon FSx for OpenZFS file system.</p> </li> </ul>',
  })

export type AdministrativeActionType = z.infer<typeof AdministrativeActionTypeSchema>

export const RequestTimeSchema = z.iso.datetime({ offset: true })

export type RequestTime = z.infer<typeof RequestTimeSchema>

export const StatusSchema = z.enum([
  'FAILED',
  'IN_PROGRESS',
  'PENDING',
  'COMPLETED',
  'UPDATED_OPTIMIZING',
])

export type Status = z.infer<typeof StatusSchema>

export const AdministrativeActionFailureDetailsSchema = z
  .object({
    Message: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({
            description: 'Error message providing details about the failed administrative action.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about a failed administrative action.' })

export type AdministrativeActionFailureDetails = z.infer<
  typeof AdministrativeActionFailureDetailsSchema
>

export const VolumeLifecycleSchema = z.enum([
  'CREATING',
  'CREATED',
  'DELETING',
  'FAILED',
  'MISCONFIGURED',
  'PENDING',
  'AVAILABLE',
])

export type VolumeLifecycle = z.infer<typeof VolumeLifecycleSchema>

export const VolumeNameSchema = z
  .string()
  .regex(/^[^\u0000\u0085\u2028\u2029\r\n]{1,203}$/)
  .min(1)
  .max(203)

export type VolumeName = z.infer<typeof VolumeNameSchema>

export const FlexCacheEndpointTypeSchema = z.enum(['NONE', 'ORIGIN', 'CACHE'])

export type FlexCacheEndpointType = z.infer<typeof FlexCacheEndpointTypeSchema>

export const JunctionPathSchema = z
  .string()
  .regex(/^[^\u0000\u0085\u2028\u2029\r\n]{1,255}$/)
  .min(1)
  .max(255)

export type JunctionPath = z.infer<typeof JunctionPathSchema>

export const SecurityStyleSchema = z.enum(['UNIX', 'NTFS', 'MIXED'])

export type SecurityStyle = z.infer<typeof SecurityStyleSchema>

export const VolumeCapacitySchema = z.int().min(0).max(2147483647)

export type VolumeCapacity = z.infer<typeof VolumeCapacitySchema>

export const StorageVirtualMachineIdSchema = z
  .string()
  .regex(/^(svm-[0-9a-f]{17,})$/)
  .length(21)

export type StorageVirtualMachineId = z.infer<typeof StorageVirtualMachineIdSchema>

export const CoolingPeriodSchema = z.int().min(2).max(183)

export type CoolingPeriod = z.infer<typeof CoolingPeriodSchema>

export const TieringPolicyNameSchema = z.enum(['SNAPSHOT_ONLY', 'AUTO', 'ALL', 'NONE'])

export type TieringPolicyName = z.infer<typeof TieringPolicyNameSchema>

export const TieringPolicySchema = z
  .object({
    CoolingPeriod: z
      .intersection(
        CoolingPeriodSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the number of days that user data in a volume must remain inactive before it is considered "cold" and moved to the capacity pool. Used with the <code>AUTO</code> and <code>SNAPSHOT_ONLY</code> tiering policies. Enter a whole number between 2 and 183. Default values are 31 days for <code>AUTO</code> and 2 days for <code>SNAPSHOT_ONLY</code>.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        TieringPolicyNameSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies the tiering policy used to transition data. Default value is <code>SNAPSHOT_ONLY</code>.</p> <ul> <li> <p> <code>SNAPSHOT_ONLY</code> - moves cold snapshots to the capacity pool storage tier.</p> </li> <li> <p> <code>AUTO</code> - moves cold user data and snapshots to the capacity pool storage tier based on your access patterns.</p> </li> <li> <p> <code>ALL</code> - moves all user data blocks in both the active file system and Snapshot copies to the storage pool tier.</p> </li> <li> <p> <code>NONE</code> - keeps a volume's data in the primary storage tier, preventing it from being moved to the capacity pool tier.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Describes the data tiering policy for an ONTAP volume. When enabled, Amazon FSx for ONTAP's intelligent tiering automatically transitions a volume's data between the file system's primary storage and capacity pool storage based on your access patterns.</p> <p>Valid tiering policies are the following:</p> <ul> <li> <p> <code>SNAPSHOT_ONLY</code> - (Default value) moves cold snapshots to the capacity pool storage tier.</p> </li> </ul> <ul> <li> <p> <code>AUTO</code> - moves cold user data and snapshots to the capacity pool storage tier based on your access patterns.</p> </li> </ul> <ul> <li> <p> <code>ALL</code> - moves all user data blocks in both the active file system and Snapshot copies to the storage pool tier.</p> </li> </ul> <ul> <li> <p> <code>NONE</code> - keeps a volume's data in the primary storage tier, preventing it from being moved to the capacity pool tier.</p> </li> </ul>",
  })

export type TieringPolicy = z.infer<typeof TieringPolicySchema>

export const UUIDSchema = z
  .string()
  .regex(/^[^\u0000\u0085\u2028\u2029\r\n]{1,36}$/)
  .max(36)

export type UUID = z.infer<typeof UUIDSchema>

export const OntapVolumeTypeSchema = z.enum(['RW', 'DP', 'LS'])

export type OntapVolumeType = z.infer<typeof OntapVolumeTypeSchema>

export const SnapshotPolicySchema = z.string().min(1).max(255)

export type SnapshotPolicy = z.infer<typeof SnapshotPolicySchema>

export const OntapVolumeConfigurationSchema = z
  .object({
    FlexCacheEndpointType: z
      .intersection(
        FlexCacheEndpointTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies the FlexCache endpoint type of the volume. Valid values are the following:</p> <ul> <li> <p> <code>NONE</code> specifies that the volume doesn't have a FlexCache configuration. <code>NONE</code> is the default.</p> </li> <li> <p> <code>ORIGIN</code> specifies that the volume is the origin volume for a FlexCache volume.</p> </li> <li> <p> <code>CACHE</code> specifies that the volume is a FlexCache volume.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    JunctionPath: z
      .intersection(
        JunctionPathSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the directory that network-attached storage (NAS) clients use to mount the volume, along with the storage virtual machine (SVM) Domain Name System (DNS) name or IP address. You can create a <code>JunctionPath</code> directly below a parent volume junction or on a directory within a volume. A <code>JunctionPath</code> for a volume named <code>vol3</code> might be <code>/vol1/vol2/vol3</code>, or <code>/vol1/dir2/vol3</code>, or even <code>/dir1/dir2/vol3</code>.',
          }),
      )
      .exactOptional(),
    SecurityStyle: z
      .intersection(
        SecurityStyleSchema,
        z
          .any()
          .meta({
            description:
              'The security style for the volume, which can be <code>UNIX</code>, <code>NTFS</code>, or <code>MIXED</code>.',
          }),
      )
      .exactOptional(),
    SizeInMegabytes: z
      .intersection(
        VolumeCapacitySchema,
        z.any().meta({ description: 'The configured size of the volume, in megabytes (MBs).' }),
      )
      .exactOptional(),
    StorageEfficiencyEnabled: z
      .intersection(
        FlagSchema,
        z.any().meta({ description: "The volume's storage efficiency setting." }),
      )
      .exactOptional(),
    StorageVirtualMachineId: z
      .intersection(
        StorageVirtualMachineIdSchema,
        z.any().meta({ description: "The ID of the volume's storage virtual machine." }),
      )
      .exactOptional(),
    StorageVirtualMachineRoot: z
      .intersection(
        FlagSchema,
        z
          .any()
          .meta({
            description:
              "<p>A Boolean flag indicating whether this volume is the root volume for its storage virtual machine (SVM). Only one volume on an SVM can be the root volume. This value defaults to <code>false</code>. If this value is <code>true</code>, then this is the SVM root volume.</p> <p>This flag is useful when you're deleting an SVM, because you must first delete all non-root volumes. This flag, when set to <code>false</code>, helps you identify which volumes to delete before you can delete the SVM.</p>",
          }),
      )
      .exactOptional(),
    TieringPolicy: z
      .intersection(
        TieringPolicySchema,
        z.any().meta({ description: "The volume's <code>TieringPolicy</code> setting." }),
      )
      .exactOptional(),
    UUID: z
      .intersection(
        UUIDSchema,
        z.any().meta({ description: "The volume's universally unique identifier (UUID)." }),
      )
      .exactOptional(),
    OntapVolumeType: z
      .intersection(
        OntapVolumeTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the type of volume. Valid values are the following:</p> <ul> <li> <p> <code>RW</code> specifies a read/write volume. <code>RW</code> is the default.</p> </li> <li> <p> <code>DP</code> specifies a data-protection volume. You can protect data by replicating it to data-protection mirror copies. If a disaster occurs, you can use these data-protection mirror copies to recover data.</p> </li> <li> <p> <code>LS</code> specifies a load-sharing mirror volume. A load-sharing mirror reduces the network traffic to a FlexVol volume by providing additional read-only access to clients.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    SnapshotPolicy: z
      .intersection(
        SnapshotPolicySchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the snapshot policy for the volume. There are three built-in snapshot policies:</p> <ul> <li> <p> <code>default</code>: This is the default policy. A maximum of six hourly snapshots taken five minutes past the hour. A maximum of two daily snapshots taken Monday through Saturday at 10 minutes after midnight. A maximum of two weekly snapshots taken every Sunday at 15 minutes after midnight.</p> </li> <li> <p> <code>default-1weekly</code>: This policy is the same as the <code>default</code> policy except that it only retains one snapshot from the weekly schedule.</p> </li> <li> <p> <code>none</code>: This policy does not take any snapshots. This policy can be assigned to volumes to prevent automatic snapshots from being taken.</p> </li> </ul> <p>You can also provide the name of a custom policy that you created with the ONTAP CLI or REST API.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/snapshots-ontap.html#snapshot-policies">Snapshot policies</a> in the <i>Amazon FSx for NetApp ONTAP User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    CopyTagsToBackups: z
      .intersection(
        FlagSchema,
        z
          .any()
          .meta({
            description:
              "A boolean flag indicating whether tags for the volume should be copied to backups. This value defaults to false. If it's set to true, all tags for the volume are copied to all automatic and user-initiated backups where the user doesn't specify tags. If this value is true, and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the volume, regardless of this value.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of an Amazon FSx for NetApp ONTAP volume.' })

export type OntapVolumeConfiguration = z.infer<typeof OntapVolumeConfigurationSchema>

export const VolumeIdSchema = z
  .string()
  .regex(/^(fsvol-[0-9a-f]{17,})$/)
  .length(23)

export type VolumeId = z.infer<typeof VolumeIdSchema>

export const VolumeTypeSchema = z.enum(['ONTAP', 'OPENZFS'])

export type VolumeType = z.infer<typeof VolumeTypeSchema>

export const LifecycleTransitionReasonSchema = z
  .object({ Message: ErrorMessageSchema.exactOptional() })
  .meta({ description: 'Describes why a resource lifecycle state changed.' })

export type LifecycleTransitionReason = z.infer<typeof LifecycleTransitionReasonSchema>

export const VolumePathSchema = z
  .string()
  .regex(/^[A-za-z0-9\_\.\:\-\/]*$/)
  .min(1)
  .max(2048)

export type VolumePath = z.infer<typeof VolumePathSchema>

export const IntegerNoMaxSchema = z.int().min(0).max(2147483647)

export type IntegerNoMax = z.infer<typeof IntegerNoMaxSchema>

export const IntegerRecordSizeKiBSchema = z.int().min(4).max(1024)

export type IntegerRecordSizeKiB = z.infer<typeof IntegerRecordSizeKiBSchema>

export const OpenZFSDataCompressionTypeSchema = z.enum(['NONE', 'ZSTD', 'LZ4'])

export type OpenZFSDataCompressionType = z.infer<typeof OpenZFSDataCompressionTypeSchema>

export const OpenZFSCopyStrategySchema = z.enum(['CLONE', 'FULL_COPY'])

export type OpenZFSCopyStrategy = z.infer<typeof OpenZFSCopyStrategySchema>

export const OpenZFSOriginSnapshotConfigurationSchema = z
  .object({
    SnapshotARN: ResourceARNSchema.exactOptional(),
    CopyStrategy: z
      .intersection(
        OpenZFSCopyStrategySchema,
        z
          .any()
          .meta({
            description:
              "<p>The strategy used when copying data from the snapshot to the new volume. </p> <ul> <li> <p> <code>CLONE</code> - The new volume references the data in the origin snapshot. Cloning a snapshot is faster than copying the data from a snapshot to a new volume and doesn't consume disk throughput. However, the origin snapshot can't be deleted if there is a volume using its copied data. </p> </li> <li> <p> <code>FULL_COPY</code> - Copies all data from the snapshot to the new volume. </p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The snapshot configuration to use when creating an OpenZFS volume from a snapshot.',
  })

export type OpenZFSOriginSnapshotConfiguration = z.infer<
  typeof OpenZFSOriginSnapshotConfigurationSchema
>

export const ReadOnlySchema = z.boolean()

export type ReadOnly = z.infer<typeof ReadOnlySchema>

export const OpenZFSClientsSchema = z
  .string()
  .regex(/^[ -~]{1,128}$/)
  .min(1)
  .max(128)

export type OpenZFSClients = z.infer<typeof OpenZFSClientsSchema>

export const OpenZFSNfsExportOptionSchema = z
  .string()
  .regex(/^[ -~]{1,128}$/)
  .min(1)
  .max(128)

export type OpenZFSNfsExportOption = z.infer<typeof OpenZFSNfsExportOptionSchema>

export const OpenZFSNfsExportOptionsSchema = z.array(OpenZFSNfsExportOptionSchema).min(1).max(20)

export type OpenZFSNfsExportOptions = z.infer<typeof OpenZFSNfsExportOptionsSchema>

export const OpenZFSClientConfigurationSchema = z
  .object({
    Clients: z.intersection(
      OpenZFSClientsSchema,
      z
        .any()
        .meta({
          description:
            'A value that specifies who can mount the file system. You can provide a wildcard character (<code>*</code>), an IP address (<code>0.0.0.0</code>), or a CIDR address (<code>192.0.2.0/24</code>). By default, Amazon FSx uses the wildcard character when specifying the client. ',
        }),
    ),
    Options: z.intersection(
      OpenZFSNfsExportOptionsSchema,
      z
        .any()
        .meta({
          description:
            "<p>The options to use when mounting the file system. For a list of options that you can use with Network File System (NFS), see the <a href=\"https://linux.die.net/man/5/exports\">exports(5) - Linux man page</a>. When choosing your options, consider the following:</p> <ul> <li> <p> <code>crossmnt</code> is used by default. If you don't specify <code>crossmnt</code> when changing the client configuration, you won't be able to see or access snapshots in your file system's snapshot directory.</p> </li> <li> <p> <code>sync</code> is used by default. If you instead specify <code>async</code>, the system acknowledges writes before writing to disk. If the system crashes before the writes are finished, you lose the unwritten data. </p> </li> </ul>",
        }),
    ),
  })
  .meta({
    description:
      'Specifies who can mount an OpenZFS file system and the options available while mounting the file system.',
  })

export type OpenZFSClientConfiguration = z.infer<typeof OpenZFSClientConfigurationSchema>

export const OpenZFSClientConfigurationsSchema = z.array(OpenZFSClientConfigurationSchema).max(25)

export type OpenZFSClientConfigurations = z.infer<typeof OpenZFSClientConfigurationsSchema>

export const OpenZFSNfsExportSchema = z
  .object({
    ClientConfigurations: z.intersection(
      OpenZFSClientConfigurationsSchema,
      z
        .any()
        .meta({
          description:
            'A list of configuration objects that contain the client and options for mounting the OpenZFS file system. ',
        }),
    ),
  })
  .meta({
    description:
      'The Network File System (NFS) configurations for mounting an Amazon FSx for OpenZFS file system. ',
  })

export type OpenZFSNfsExport = z.infer<typeof OpenZFSNfsExportSchema>

export const OpenZFSNfsExportsSchema = z.array(OpenZFSNfsExportSchema).max(1)

export type OpenZFSNfsExports = z.infer<typeof OpenZFSNfsExportsSchema>

export const OpenZFSQuotaTypeSchema = z.enum(['USER', 'GROUP'])

export type OpenZFSQuotaType = z.infer<typeof OpenZFSQuotaTypeSchema>

export const OpenZFSUserOrGroupQuotaSchema = z
  .object({
    Type: z.intersection(
      OpenZFSQuotaTypeSchema,
      z
        .any()
        .meta({
          description: 'A value that specifies whether the quota applies to a user or group.',
        }),
    ),
    Id: z.intersection(
      IntegerNoMaxSchema,
      z.any().meta({ description: 'The ID of the user or group.' }),
    ),
    StorageCapacityQuotaGiB: z.intersection(
      IntegerNoMaxSchema,
      z
        .any()
        .meta({
          description: 'The amount of storage that the user or group can use in gibibytes (GiB).',
        }),
    ),
  })
  .meta({
    description: 'The configuration for how much storage a user or group can use on the volume. ',
  })

export type OpenZFSUserOrGroupQuota = z.infer<typeof OpenZFSUserOrGroupQuotaSchema>

export const OpenZFSUserAndGroupQuotasSchema = z.array(OpenZFSUserOrGroupQuotaSchema).max(500)

export type OpenZFSUserAndGroupQuotas = z.infer<typeof OpenZFSUserAndGroupQuotasSchema>

export const SnapshotIdSchema = z
  .string()
  .regex(/^((fs)?volsnap-[0-9a-f]{8,})$/)
  .min(11)
  .max(28)

export type SnapshotId = z.infer<typeof SnapshotIdSchema>

export const OpenZFSVolumeConfigurationSchema = z
  .object({
    ParentVolumeId: z
      .intersection(VolumeIdSchema, z.any().meta({ description: 'The ID of the parent volume.' }))
      .exactOptional(),
    VolumePath: z
      .intersection(
        VolumePathSchema,
        z
          .any()
          .meta({
            description:
              'The path to the volume from the root volume. For example, <code>fsx/parentVolume/volume1</code>.',
          }),
      )
      .exactOptional(),
    StorageCapacityReservationGiB: z
      .intersection(
        IntegerNoMaxSchema,
        z
          .any()
          .meta({
            description:
              "The amount of storage in gibibytes (GiB) to reserve from the parent volume. You can't reserve more storage than the parent volume has reserved.",
          }),
      )
      .exactOptional(),
    StorageCapacityQuotaGiB: z
      .intersection(
        IntegerNoMaxSchema,
        z
          .any()
          .meta({
            description:
              'The maximum amount of storage in gibibtyes (GiB) that the volume can use from its parent. You can specify a quota larger than the storage on the parent volume.',
          }),
      )
      .exactOptional(),
    RecordSizeKiB: z
      .intersection(
        IntegerRecordSizeKiBSchema,
        z
          .any()
          .meta({
            description:
              'The record size of an OpenZFS volume, in kibibytes (KiB). Valid values are 4, 8, 16, 32, 64, 128, 256, 512, or 1024 KiB. The default is 128 KiB. Most workloads should use the default record size. For guidance on when to set a custom record size, see the <i>Amazon FSx for OpenZFS User Guide</i>.',
          }),
      )
      .exactOptional(),
    DataCompressionType: z
      .intersection(
        OpenZFSDataCompressionTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies the method used to compress the data on the volume. The compression type is <code>NONE</code> by default.</p> <ul> <li> <p> <code>NONE</code> - Doesn't compress the data on the volume. <code>NONE</code> is the default.</p> </li> <li> <p> <code>ZSTD</code> - Compresses the data in the volume using the Zstandard (ZSTD) compression algorithm. Compared to LZ4, Z-Standard provides a better compression ratio to minimize on-disk storage utilization.</p> </li> <li> <p> <code>LZ4</code> - Compresses the data in the volume using the LZ4 compression algorithm. Compared to Z-Standard, LZ4 is less compute-intensive and delivers higher write throughput speeds.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    CopyTagsToSnapshots: z
      .intersection(
        FlagSchema,
        z
          .any()
          .meta({
            description:
              "A Boolean value indicating whether tags for the volume should be copied to snapshots. This value defaults to <code>false</code>. If it's set to <code>true</code>, all tags for the volume are copied to snapshots where the user doesn't specify tags. If this value is <code>true</code> and you specify one or more tags, only the specified tags are copied to snapshots. If you specify one or more tags when creating the snapshot, no tags are copied from the volume, regardless of this value.",
          }),
      )
      .exactOptional(),
    OriginSnapshot: z
      .intersection(
        OpenZFSOriginSnapshotConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration object that specifies the snapshot to use as the origin of the data for the volume.',
          }),
      )
      .exactOptional(),
    ReadOnly: z
      .intersection(
        ReadOnlySchema,
        z
          .any()
          .meta({ description: 'A Boolean value indicating whether the volume is read-only.' }),
      )
      .exactOptional(),
    NfsExports: z
      .intersection(
        OpenZFSNfsExportsSchema,
        z
          .any()
          .meta({
            description:
              'The configuration object for mounting a Network File System (NFS) file system.',
          }),
      )
      .exactOptional(),
    UserAndGroupQuotas: z
      .intersection(
        OpenZFSUserAndGroupQuotasSchema,
        z
          .any()
          .meta({
            description:
              'An object specifying how much storage users or groups can use on the volume.',
          }),
      )
      .exactOptional(),
    RestoreToSnapshot: z
      .intersection(
        SnapshotIdSchema,
        z
          .any()
          .meta({
            description: 'Specifies the ID of the snapshot to which the volume was restored.',
          }),
      )
      .exactOptional(),
    DeleteIntermediateSnaphots: z
      .intersection(
        FlagSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value indicating whether snapshots between the current state and the specified snapshot should be deleted when a volume is restored from snapshot.',
          }),
      )
      .exactOptional(),
    DeleteClonedVolumes: z
      .intersection(
        FlagSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value indicating whether dependent clone volumes created from intermediate snapshots should be deleted when a volume is restored from snapshot.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of an Amazon FSx for OpenZFS volume.' })

export type OpenZFSVolumeConfiguration = z.infer<typeof OpenZFSVolumeConfigurationSchema>

export const SnapshotNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_:.-]{1,203}$/)
  .min(1)
  .max(203)

export type SnapshotName = z.infer<typeof SnapshotNameSchema>

export const SnapshotLifecycleSchema = z.enum(['PENDING', 'CREATING', 'DELETING', 'AVAILABLE'])

export type SnapshotLifecycle = z.infer<typeof SnapshotLifecycleSchema>

export const OntapDeploymentTypeSchema = z.enum(['MULTI_AZ_1', 'SINGLE_AZ_1'])

export type OntapDeploymentType = z.infer<typeof OntapDeploymentTypeSchema>

export const IpAddressRangeSchema = z
  .string()
  .regex(/^[^\u0000\u0085\u2028\u2029\r\n]{9,17}$/)
  .min(9)
  .max(17)

export type IpAddressRange = z.infer<typeof IpAddressRangeSchema>

export const OntapEndpointIpAddressesSchema = z.array(IpAddressSchema).min(1).max(2)

export type OntapEndpointIpAddresses = z.infer<typeof OntapEndpointIpAddressesSchema>

export const FileSystemEndpointSchema = z
  .object({
    DNSName: DNSNameSchema.exactOptional(),
    IpAddresses: z
      .intersection(
        OntapEndpointIpAddressesSchema,
        z.any().meta({ description: 'IP addresses of the file system endpoint.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An Amazon FSx for NetApp ONTAP file system has two endpoints that are used to access data or to manage the file system using the NetApp ONTAP CLI, REST API, or NetApp SnapMirror. They are the <code>Management</code> and <code>Intercluster</code> endpoints.',
  })

export type FileSystemEndpoint = z.infer<typeof FileSystemEndpointSchema>

export const FileSystemEndpointsSchema = z
  .object({
    Intercluster: z
      .intersection(
        FileSystemEndpointSchema,
        z
          .any()
          .meta({
            description:
              'An endpoint for managing your file system by setting up NetApp SnapMirror with other ONTAP systems.',
          }),
      )
      .exactOptional(),
    Management: z
      .intersection(
        FileSystemEndpointSchema,
        z
          .any()
          .meta({
            description:
              'An endpoint for managing your file system using the NetApp ONTAP CLI and NetApp ONTAP API.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An Amazon FSx for NetApp ONTAP file system has the following endpoints that are used to access data or to manage the file system using the NetApp ONTAP CLI, REST API, or NetApp SnapMirror.',
  })

export type FileSystemEndpoints = z.infer<typeof FileSystemEndpointsSchema>

export const DiskIopsConfigurationModeSchema = z.enum(['AUTOMATIC', 'USER_PROVISIONED'])

export type DiskIopsConfigurationMode = z.infer<typeof DiskIopsConfigurationModeSchema>

export const IopsSchema = z.int().min(0).max(1000000)

export type Iops = z.infer<typeof IopsSchema>

export const DiskIopsConfigurationSchema = z
  .object({
    Mode: z
      .intersection(
        DiskIopsConfigurationModeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the number of IOPS for the file system is using the system default (<code>AUTOMATIC</code>) or was provisioned by the customer (<code>USER_PROVISIONED</code>).',
          }),
      )
      .exactOptional(),
    Iops: z
      .intersection(
        IopsSchema,
        z
          .any()
          .meta({ description: 'The total number of SSD IOPS provisioned for the file system.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The SSD IOPS (input/output operations per second) configuration for an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS file system. The default is 3 IOPS per GB of storage capacity, but you can provision additional IOPS per GB of storage. The configuration consists of the total number of provisioned SSD IOPS and how the amount was provisioned (by the customer or by the system).',
  })

export type DiskIopsConfiguration = z.infer<typeof DiskIopsConfigurationSchema>

export const RouteTableIdSchema = z
  .string()
  .regex(/^(rtb-[0-9a-f]{8,})$/)
  .min(12)
  .max(21)

export type RouteTableId = z.infer<typeof RouteTableIdSchema>

export const RouteTableIdsSchema = z.array(RouteTableIdSchema).max(50)

export type RouteTableIds = z.infer<typeof RouteTableIdsSchema>

export const OntapFileSystemConfigurationSchema = z
  .object({
    AutomaticBackupRetentionDays: AutomaticBackupRetentionDaysSchema.exactOptional(),
    DailyAutomaticBackupStartTime: DailyTimeSchema.exactOptional(),
    DeploymentType: z
      .intersection(
        OntapDeploymentTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the FSx for ONTAP file system deployment type in use in the file system. </p> <ul> <li> <p> <code>MULTI_AZ_1</code> - (Default) A high availability file system configured for Multi-AZ redundancy to tolerate temporary Availability Zone (AZ) unavailability. </p> </li> <li> <p> <code>SINGLE_AZ_1</code> - A file system configured for Single-AZ redundancy.</p> </li> </ul> <p>For information about the use cases for Multi-AZ and Single-AZ deployments, refer to <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/high-availability-multiAZ.html">Choosing Multi-AZ or Single-AZ file system deployment</a>. </p>',
          }),
      )
      .exactOptional(),
    EndpointIpAddressRange: z
      .intersection(
        IpAddressRangeSchema,
        z
          .any()
          .meta({
            description:
              '(Multi-AZ only) Specifies the IP address range in which the endpoints to access your file system will be created. By default in the Amazon FSx API, Amazon FSx selects an unused IP address range for you from the 198.19.* range. By default in the Amazon FSx console, Amazon FSx chooses the last 64 IP addresses from the VPC’s primary CIDR range to use as the endpoint IP address range for the file system. You can have overlapping endpoint IP addresses for file systems deployed in the same VPC/route tables.',
          }),
      )
      .exactOptional(),
    Endpoints: z
      .intersection(
        FileSystemEndpointsSchema,
        z
          .any()
          .meta({
            description:
              'The <code>Management</code> and <code>Intercluster</code> endpoints that are used to access data or to manage the file system using the NetApp ONTAP CLI, REST API, or NetApp SnapMirror.',
          }),
      )
      .exactOptional(),
    DiskIopsConfiguration: z
      .intersection(
        DiskIopsConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The SSD IOPS configuration for the ONTAP file system, specifying the number of provisioned IOPS and the provision mode.',
          }),
      )
      .exactOptional(),
    PreferredSubnetId: SubnetIdSchema.exactOptional(),
    RouteTableIds: z
      .intersection(
        RouteTableIdsSchema,
        z
          .any()
          .meta({
            description:
              "(Multi-AZ only) The VPC route tables in which your file system's endpoints are created.",
          }),
      )
      .exactOptional(),
    ThroughputCapacity: MegabytesPerSecondSchema.exactOptional(),
    WeeklyMaintenanceStartTime: WeeklyTimeSchema.exactOptional(),
  })
  .meta({ description: 'Configuration for the FSx for NetApp ONTAP file system.' })

export type OntapFileSystemConfiguration = z.infer<typeof OntapFileSystemConfigurationSchema>

export const FileSystemTypeVersionSchema = z
  .string()
  .regex(/^[0-9](.[0-9]*)*$/)
  .min(1)
  .max(20)

export type FileSystemTypeVersion = z.infer<typeof FileSystemTypeVersionSchema>

export const OpenZFSDeploymentTypeSchema = z.enum(['SINGLE_AZ_1', 'SINGLE_AZ_2'])

export type OpenZFSDeploymentType = z.infer<typeof OpenZFSDeploymentTypeSchema>

export const OpenZFSFileSystemConfigurationSchema = z
  .object({
    AutomaticBackupRetentionDays: AutomaticBackupRetentionDaysSchema.exactOptional(),
    CopyTagsToBackups: z
      .intersection(
        FlagSchema,
        z
          .any()
          .meta({
            description:
              "A Boolean value indicating whether tags on the file system should be copied to backups. If it's set to <code>true</code>, all tags on the file system are copied to all automatic backups and any user-initiated backups where the user doesn't specify any tags. If this value is <code>true</code> and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the file system, regardless of this value. ",
          }),
      )
      .exactOptional(),
    CopyTagsToVolumes: z
      .intersection(
        FlagSchema,
        z
          .any()
          .meta({
            description:
              "A Boolean value indicating whether tags for the volume should be copied to snapshots. This value defaults to <code>false</code>. If it's set to <code>true</code>, all tags for the volume are copied to snapshots where the user doesn't specify tags. If this value is <code>true</code> and you specify one or more tags, only the specified tags are copied to snapshots. If you specify one or more tags when creating the snapshot, no tags are copied from the volume, regardless of this value. ",
          }),
      )
      .exactOptional(),
    DailyAutomaticBackupStartTime: DailyTimeSchema.exactOptional(),
    DeploymentType: z
      .intersection(
        OpenZFSDeploymentTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the file-system deployment type. Amazon FSx for OpenZFS supports&#x2028; <code>SINGLE_AZ_1</code> and <code>SINGLE_AZ_2</code>.',
          }),
      )
      .exactOptional(),
    ThroughputCapacity: z
      .intersection(
        MegabytesPerSecondSchema,
        z
          .any()
          .meta({
            description:
              'The throughput of an Amazon FSx file system, measured in megabytes per second (MBps).',
          }),
      )
      .exactOptional(),
    WeeklyMaintenanceStartTime: WeeklyTimeSchema.exactOptional(),
    DiskIopsConfiguration: DiskIopsConfigurationSchema.exactOptional(),
    RootVolumeId: z
      .intersection(
        VolumeIdSchema,
        z.any().meta({ description: 'The ID of the root volume of the OpenZFS file system. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration for the Amazon FSx for OpenZFS file system. ' })

export type OpenZFSFileSystemConfiguration = z.infer<typeof OpenZFSFileSystemConfigurationSchema>

type FileSystemType2 = {
  OwnerId?: z.infer<typeof AWSAccountIdSchema> & { [key: string]: unknown }
  CreationTime?: z.infer<typeof CreationTimeSchema> & { [key: string]: unknown }
  FileSystemId?: z.infer<typeof FileSystemIdSchema> & { [key: string]: unknown }
  FileSystemType?: z.infer<typeof FileSystemTypeSchema> & { [key: string]: unknown }
  Lifecycle?: z.infer<typeof FileSystemLifecycleSchema> & { [key: string]: unknown }
  FailureDetails?: z.infer<typeof FileSystemFailureDetailsSchema>
  StorageCapacity?: z.infer<typeof StorageCapacitySchema> & { [key: string]: unknown }
  StorageType?: z.infer<typeof StorageTypeSchema> & { [key: string]: unknown }
  VpcId?: z.infer<typeof VpcIdSchema> & { [key: string]: unknown }
  SubnetIds?: z.infer<typeof SubnetIdsSchema> & { [key: string]: unknown }
  NetworkInterfaceIds?: z.infer<typeof NetworkInterfaceIdsSchema> & { [key: string]: unknown }
  DNSName?: z.infer<typeof DNSNameSchema> & { [key: string]: unknown }
  KmsKeyId?: z.infer<typeof KmsKeyIdSchema> & { [key: string]: unknown }
  ResourceARN?: z.infer<typeof ResourceARNSchema> & { [key: string]: unknown }
  Tags?: z.infer<typeof TagsSchema> & { [key: string]: unknown }
  WindowsConfiguration?: z.infer<typeof WindowsFileSystemConfigurationSchema> & {
    [key: string]: unknown
  }
  LustreConfiguration?: z.infer<typeof LustreFileSystemConfigurationSchema>
  AdministrativeActions?: z.infer<typeof AdministrativeActionsSchema> & { [key: string]: unknown }
  OntapConfiguration?: z.infer<typeof OntapFileSystemConfigurationSchema> & {
    [key: string]: unknown
  }
  FileSystemTypeVersion?: z.infer<typeof FileSystemTypeVersionSchema> & { [key: string]: unknown }
  OpenZFSConfiguration?: z.infer<typeof OpenZFSFileSystemConfigurationSchema> & {
    [key: string]: unknown
  }
}

export const FileSystemSchema: z.ZodType<FileSystemType2> = z
  .object({
    OwnerId: z
      .intersection(
        AWSAccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services account that created the file system. If the file system was created by a user in IAM Identity Center, the Amazon Web Services account to which the IAM user belongs is the owner.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        CreationTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time that the file system was created, in seconds (since 1970-01-01T00:00:00Z), also known as Unix time.',
          }),
      )
      .exactOptional(),
    FileSystemId: z
      .intersection(
        FileSystemIdSchema,
        z
          .any()
          .meta({ description: 'The system-generated, unique 17-digit ID of the file system.' }),
      )
      .exactOptional(),
    FileSystemType: z
      .intersection(
        FileSystemTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of Amazon FSx file system, which can be <code>LUSTRE</code>, <code>WINDOWS</code>, <code>ONTAP</code>, or <code>OPENZFS</code>.',
          }),
      )
      .exactOptional(),
    Lifecycle: z
      .intersection(
        FileSystemLifecycleSchema,
        z
          .any()
          .meta({
            description:
              '<p>The lifecycle status of the file system. The following are the possible values and what they mean:</p> <ul> <li> <p> <code>AVAILABLE</code> - The file system is in a healthy state, and is reachable and available for use.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the new file system.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting an existing file system.</p> </li> <li> <p> <code>FAILED</code> - An existing file system has experienced an unrecoverable failure. When creating a new file system, Amazon FSx was unable to create the file system.</p> </li> <li> <p> <code>MISCONFIGURED</code> - The file system is in a failed but recoverable state.</p> </li> <li> <p> <code>MISCONFIGURED_UNAVAILABLE</code> - (Amazon FSx for Windows File Server only) The file system is currently unavailable due to a change in your Active Directory configuration.</p> </li> <li> <p> <code>UPDATING</code> - The file system is undergoing a customer-initiated update.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    FailureDetails: FileSystemFailureDetailsSchema.exactOptional(),
    StorageCapacity: z
      .intersection(
        StorageCapacitySchema,
        z
          .any()
          .meta({ description: 'The storage capacity of the file system in gibibytes (GiB).' }),
      )
      .exactOptional(),
    StorageType: z
      .intersection(
        StorageTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of storage the file system is using. If set to <code>SSD</code>, the file system uses solid state drive storage. If set to <code>HDD</code>, the file system uses hard disk drive storage. ',
          }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        VpcIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of the primary virtual private cloud (VPC) for the file system.',
          }),
      )
      .exactOptional(),
    SubnetIds: z
      .intersection(
        SubnetIdsSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies the IDs of the subnets that the file system is accessible from. For the Amazon FSx Windows and ONTAP <code>MULTI_AZ_1</code> file system deployment type, there are two subnet IDs, one for the preferred file server and one for the standby file server. The preferred file server subnet identified in the <code>PreferredSubnetID</code> property. All other file systems have only one subnet ID.</p> <p>For FSx for Lustre file systems, and Single-AZ Windows file systems, this is the ID of the subnet that contains the file system's endpoint. For <code>MULTI_AZ_1</code> Windows and ONTAP file systems, the file system endpoint is available in the <code>PreferredSubnetID</code>.</p>",
          }),
      )
      .exactOptional(),
    NetworkInterfaceIds: z
      .intersection(
        NetworkInterfaceIdsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The IDs of the elastic network interfaces from which a specific file system is accessible. The elastic network interface is automatically created in the same virtual private cloud (VPC) that the Amazon FSx file system was created in. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html">Elastic Network Interfaces</a> in the <i>Amazon EC2 User Guide.</i> </p> <p>For an Amazon FSx for Windows File Server file system, you can have one network interface ID. For an Amazon FSx for Lustre file system, you can have more than one.</p>',
          }),
      )
      .exactOptional(),
    DNSName: z
      .intersection(
        DNSNameSchema,
        z.any().meta({ description: 'The Domain Name System (DNS) name for the file system.' }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ID of the Key Management Service (KMS) key used to encrypt Amazon FSx file system data. Used as follows with Amazon FSx file system types:</p> <ul> <li> <p>Amazon FSx for Lustre <code>PERSISTENT_1</code> and <code>PERSISTENT_2</code> deployment types only.</p> <p> <code>SCRATCH_1</code> and <code>SCRATCH_2</code> types are encrypted using the Amazon FSx service KMS key for your account.</p> </li> <li> <p>Amazon FSx for NetApp ONTAP</p> </li> <li> <p>Amazon FSx for OpenZFS</p> </li> <li> <p>Amazon FSx for Windows File Server</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ResourceARN: z
      .intersection(
        ResourceARNSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the file system resource.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'The tags to associate with the file system. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html">Tagging your Amazon EC2 resources</a> in the <i>Amazon EC2 User Guide</i>.',
          }),
      )
      .exactOptional(),
    WindowsConfiguration: z
      .intersection(
        WindowsFileSystemConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration for this Amazon FSx for Windows File Server file system.',
          }),
      )
      .exactOptional(),
    LustreConfiguration: LustreFileSystemConfigurationSchema.exactOptional(),
    AdministrativeActions: z
      .intersection(
        z.lazy(() => AdministrativeActionsSchema),
        z
          .any()
          .meta({
            description:
              'A list of administrative actions for the file system that are in process or waiting to be processed. Administrative actions describe changes to the Amazon FSx system that you have initiated using the <code>UpdateFileSystem</code> operation.',
          }),
      )
      .exactOptional(),
    OntapConfiguration: z
      .intersection(
        OntapFileSystemConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The configuration for this Amazon FSx for NetApp ONTAP file system.',
          }),
      )
      .exactOptional(),
    FileSystemTypeVersion: z
      .intersection(
        FileSystemTypeVersionSchema,
        z
          .any()
          .meta({
            description:
              'The Lustre version of the Amazon FSx for Lustre file system, either <code>2.10</code> or <code>2.12</code>.',
          }),
      )
      .exactOptional(),
    OpenZFSConfiguration: z
      .intersection(
        OpenZFSFileSystemConfigurationSchema,
        z
          .any()
          .meta({ description: 'The configuration for this Amazon FSx for OpenZFS file system.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A description of a specific Amazon FSx file system.' })

export type FileSystem = z.infer<typeof FileSystemSchema>

type AdministrativeActionsType = z.infer<typeof AdministrativeActionSchema>[]

export const AdministrativeActionsSchema: z.ZodType<AdministrativeActionsType> = z
  .array(z.lazy(() => AdministrativeActionSchema))
  .max(50)

export type AdministrativeActions = z.infer<typeof AdministrativeActionsSchema>

type AdministrativeActionType2 = {
  AdministrativeActionType?: z.infer<typeof AdministrativeActionTypeSchema>
  ProgressPercent?: z.infer<typeof ProgressPercentSchema> & { [key: string]: unknown }
  RequestTime?: z.infer<typeof RequestTimeSchema> & { [key: string]: unknown }
  Status?: z.infer<typeof StatusSchema> & { [key: string]: unknown }
  TargetFileSystemValues?: z.infer<typeof FileSystemSchema> & { [key: string]: unknown }
  FailureDetails?: z.infer<typeof AdministrativeActionFailureDetailsSchema>
  TargetVolumeValues?: z.infer<typeof VolumeSchema>
  TargetSnapshotValues?: z.infer<typeof SnapshotSchema>
}

export const AdministrativeActionSchema: z.ZodType<AdministrativeActionType2> = z
  .object({
    AdministrativeActionType: AdministrativeActionTypeSchema.exactOptional(),
    ProgressPercent: z
      .intersection(
        ProgressPercentSchema,
        z
          .any()
          .meta({
            description:
              'The percentage-complete status of a <code>STORAGE_OPTIMIZATION</code> administrative action. Does not apply to any other administrative action type.',
          }),
      )
      .exactOptional(),
    RequestTime: z
      .intersection(
        RequestTimeSchema,
        z
          .any()
          .meta({ description: 'The time that the administrative action request was received.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes the status of the administrative action, as follows:</p> <ul> <li> <p> <code>FAILED</code> - Amazon FSx failed to process the administrative action successfully.</p> </li> <li> <p> <code>IN_PROGRESS</code> - Amazon FSx is processing the administrative action.</p> </li> <li> <p> <code>PENDING</code> - Amazon FSx is waiting to process the administrative action.</p> </li> <li> <p> <code>COMPLETED</code> - Amazon FSx has finished processing the administrative task.</p> </li> <li> <p> <code>UPDATED_OPTIMIZING</code> - For a storage-capacity increase update, Amazon FSx has updated the file system with the new storage capacity, and is now performing the storage-optimization process. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    TargetFileSystemValues: z
      .intersection(
        z.lazy(() => FileSystemSchema),
        z
          .any()
          .meta({
            description:
              'Describes the target value for the administration action, provided in the <code>UpdateFileSystem</code> operation. Returned for <code>FILE_SYSTEM_UPDATE</code> administrative actions. ',
          }),
      )
      .exactOptional(),
    FailureDetails: AdministrativeActionFailureDetailsSchema.exactOptional(),
    TargetVolumeValues: z.lazy(() => VolumeSchema).exactOptional(),
    TargetSnapshotValues: z.lazy(() => SnapshotSchema).exactOptional(),
  })
  .meta({
    description:
      'Describes a specific Amazon FSx administrative action for the current Windows, Lustre, or OpenZFS file system.',
  })

export type AdministrativeAction = z.infer<typeof AdministrativeActionSchema>

type VolumeType2 = {
  CreationTime?: z.infer<typeof CreationTimeSchema>
  FileSystemId?: z.infer<typeof FileSystemIdSchema>
  Lifecycle?: z.infer<typeof VolumeLifecycleSchema> & { [key: string]: unknown }
  Name?: z.infer<typeof VolumeNameSchema> & { [key: string]: unknown }
  OntapConfiguration?: z.infer<typeof OntapVolumeConfigurationSchema>
  ResourceARN?: z.infer<typeof ResourceARNSchema>
  Tags?: z.infer<typeof TagsSchema>
  VolumeId?: z.infer<typeof VolumeIdSchema> & { [key: string]: unknown }
  VolumeType?: z.infer<typeof VolumeTypeSchema> & { [key: string]: unknown }
  LifecycleTransitionReason?: z.infer<typeof LifecycleTransitionReasonSchema> & {
    [key: string]: unknown
  }
  AdministrativeActions?: z.infer<typeof AdministrativeActionsSchema> & { [key: string]: unknown }
  OpenZFSConfiguration?: z.infer<typeof OpenZFSVolumeConfigurationSchema> & {
    [key: string]: unknown
  }
}

export const VolumeSchema: z.ZodType<VolumeType2> = z
  .object({
    CreationTime: CreationTimeSchema.exactOptional(),
    FileSystemId: FileSystemIdSchema.exactOptional(),
    Lifecycle: z
      .intersection(
        VolumeLifecycleSchema,
        z
          .any()
          .meta({
            description:
              "<p>The lifecycle status of the volume.</p> <ul> <li> <p> <code>AVAILABLE</code> - The volume is fully available for use.</p> </li> <li> <p> <code>CREATED</code> - The volume has been created.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the new volume.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting an existing volume.</p> </li> <li> <p> <code>FAILED</code> - Amazon FSx was unable to create the volume.</p> </li> <li> <p> <code>MISCONFIGURED</code> - The volume is in a failed but recoverable state.</p> </li> <li> <p> <code>PENDING</code> - Amazon FSx hasn't started creating the volume.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(VolumeNameSchema, z.any().meta({ description: 'The name of the volume.' }))
      .exactOptional(),
    OntapConfiguration: OntapVolumeConfigurationSchema.exactOptional(),
    ResourceARN: ResourceARNSchema.exactOptional(),
    Tags: TagsSchema.exactOptional(),
    VolumeId: z
      .intersection(
        VolumeIdSchema,
        z.any().meta({ description: 'The system-generated, unique ID of the volume.' }),
      )
      .exactOptional(),
    VolumeType: z
      .intersection(VolumeTypeSchema, z.any().meta({ description: 'The type of the volume.' }))
      .exactOptional(),
    LifecycleTransitionReason: z
      .intersection(
        LifecycleTransitionReasonSchema,
        z.any().meta({ description: 'The reason why the volume lifecycle status changed.' }),
      )
      .exactOptional(),
    AdministrativeActions: z
      .intersection(
        z.lazy(() => AdministrativeActionsSchema),
        z
          .any()
          .meta({
            description:
              'A list of administrative actions for the volume that are in process or waiting to be processed. Administrative actions describe changes to the volume that you have initiated using the <code>UpdateVolume</code> action.',
          }),
      )
      .exactOptional(),
    OpenZFSConfiguration: z
      .intersection(
        OpenZFSVolumeConfigurationSchema,
        z.any().meta({ description: 'The configuration of an Amazon FSx for OpenZFS volume.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volume.',
  })

export type Volume = z.infer<typeof VolumeSchema>

type SnapshotType = {
  ResourceARN?: z.infer<typeof ResourceARNSchema>
  SnapshotId?: z.infer<typeof SnapshotIdSchema> & { [key: string]: unknown }
  Name?: z.infer<typeof SnapshotNameSchema> & { [key: string]: unknown }
  VolumeId?: z.infer<typeof VolumeIdSchema> & { [key: string]: unknown }
  CreationTime?: z.infer<typeof CreationTimeSchema>
  Lifecycle?: z.infer<typeof SnapshotLifecycleSchema> & { [key: string]: unknown }
  LifecycleTransitionReason?: z.infer<typeof LifecycleTransitionReasonSchema>
  Tags?: z.infer<typeof TagsSchema>
  AdministrativeActions?: z.infer<typeof AdministrativeActionsSchema> & { [key: string]: unknown }
}

export const SnapshotSchema: z.ZodType<SnapshotType> = z
  .object({
    ResourceARN: ResourceARNSchema.exactOptional(),
    SnapshotId: z
      .intersection(SnapshotIdSchema, z.any().meta({ description: 'The ID of the snapshot.' }))
      .exactOptional(),
    Name: z
      .intersection(SnapshotNameSchema, z.any().meta({ description: 'The name of the snapshot.' }))
      .exactOptional(),
    VolumeId: z
      .intersection(
        VolumeIdSchema,
        z.any().meta({ description: 'The ID of the volume that the snapshot is of.' }),
      )
      .exactOptional(),
    CreationTime: CreationTimeSchema.exactOptional(),
    Lifecycle: z
      .intersection(
        SnapshotLifecycleSchema,
        z
          .any()
          .meta({
            description:
              "<p>The lifecycle status of the snapshot.</p> <ul> <li> <p> <code>PENDING</code> - Amazon FSx hasn't started creating the snapshot.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the snapshot.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting the snapshot.</p> </li> <li> <p> <code>AVAILABLE</code> - The snapshot is fully available.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    LifecycleTransitionReason: LifecycleTransitionReasonSchema.exactOptional(),
    Tags: TagsSchema.exactOptional(),
    AdministrativeActions: z
      .intersection(
        z.lazy(() => AdministrativeActionsSchema),
        z
          .any()
          .meta({
            description:
              'A list of administrative actions for the file system that are in process or waiting to be processed. Administrative actions describe changes to the Amazon FSx system.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A snapshot of an Amazon FSx for OpenZFS volume.' })

export type Snapshot = z.infer<typeof SnapshotSchema>

export const ActiveDirectoryBackupAttributesSchema = z
  .object({
    DomainName: z
      .intersection(
        ActiveDirectoryFullyQualifiedNameSchema,
        z
          .any()
          .meta({
            description:
              'The fully qualified domain name of the self-managed Active Directory directory.',
          }),
      )
      .exactOptional(),
    ActiveDirectoryId: z
      .intersection(
        DirectoryIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the Amazon Web Services Managed Microsoft Active Directory instance to which the file system is joined.',
          }),
      )
      .exactOptional(),
    ResourceARN: ResourceARNSchema.exactOptional(),
  })
  .meta({
    description:
      'The Microsoft Active Directory attributes of the Amazon FSx for Windows File Server file system.',
  })

export type ActiveDirectoryBackupAttributes = z.infer<typeof ActiveDirectoryBackupAttributesSchema>

export const RegionSchema = z
  .string()
  .regex(/^[a-z0-9-]{1,20}$/)
  .min(1)
  .max(20)

export type Region = z.infer<typeof RegionSchema>

export const ResourceTypeSchema = z.enum(['FILE_SYSTEM', 'VOLUME'])

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const BackupSchema = z
  .object({
    BackupId: z.intersection(
      BackupIdSchema,
      z.any().meta({ description: 'The ID of the backup.' }),
    ),
    Lifecycle: z.intersection(
      BackupLifecycleSchema,
      z
        .any()
        .meta({
          description:
            "<p>The lifecycle status of the backup.</p> <ul> <li> <p> <code>AVAILABLE</code> - The backup is fully available.</p> </li> <li> <p> <code>PENDING</code> - For user-initiated backups on Lustre file systems only; Amazon FSx hasn't started creating the backup.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the backup.</p> </li> <li> <p> <code>TRANSFERRING</code> - For user-initiated backups on Lustre file systems only; Amazon FSx is transferring the backup to Amazon S3.</p> </li> <li> <p> <code>COPYING</code> - Amazon FSx is copying the backup.</p> </li> <li> <p> <code>DELETED</code> - Amazon FSx deleted the backup and it's no longer available.</p> </li> <li> <p> <code>FAILED</code> - Amazon FSx couldn't finish the backup.</p> </li> </ul>",
        }),
    ),
    FailureDetails: z
      .intersection(
        BackupFailureDetailsSchema,
        z
          .any()
          .meta({
            description: 'Details explaining any failures that occurred when creating a backup.',
          }),
      )
      .exactOptional(),
    Type: z.intersection(
      BackupTypeSchema,
      z.any().meta({ description: 'The type of the file-system backup.' }),
    ),
    ProgressPercent: ProgressPercentSchema.exactOptional(),
    CreationTime: z.intersection(
      CreationTimeSchema,
      z.any().meta({ description: 'The time when a particular backup was created.' }),
    ),
    KmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({
            description:
              "The ID of the Key Management Service (KMS) key used to encrypt the backup of the Amazon FSx file system's data at rest. ",
          }),
      )
      .exactOptional(),
    ResourceARN: z
      .intersection(
        ResourceARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the backup resource.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'The tags associated with a particular file system.' }),
      )
      .exactOptional(),
    FileSystem: z.intersection(
      FileSystemSchema,
      z
        .any()
        .meta({
          description:
            'The metadata of the file system associated with the backup. This metadata is persisted even if the file system is deleted.',
        }),
    ),
    DirectoryInformation: z
      .intersection(
        ActiveDirectoryBackupAttributesSchema,
        z
          .any()
          .meta({
            description:
              'The configuration of the self-managed Microsoft Active Directory directory to which the Windows File Server instance is joined.',
          }),
      )
      .exactOptional(),
    OwnerId: AWSAccountIdSchema.exactOptional(),
    SourceBackupId: BackupIdSchema.exactOptional(),
    SourceBackupRegion: z
      .intersection(
        RegionSchema,
        z
          .any()
          .meta({
            description:
              'The source Region of the backup. Specifies the Region from where this backup is copied.',
          }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(
        ResourceTypeSchema,
        z.any().meta({ description: "Specifies the resource type that's backed up." }),
      )
      .exactOptional(),
    Volume: VolumeSchema.exactOptional(),
  })
  .meta({
    description:
      'A backup of an Amazon FSx for Windows File Server, Amazon FSx for Lustre file system, Amazon FSx for NetApp ONTAP volume, or Amazon FSx for OpenZFS file system.',
  })

export type Backup = z.infer<typeof BackupSchema>

export const CopyBackupResponseSchema = z
  .object({ Backup: BackupSchema.exactOptional() })
  .meta({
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
  })

export type CopyBackupResponse = z.infer<typeof CopyBackupResponseSchema>

export const SourceBackupIdSchema = z
  .string()
  .regex(/^(backup-[0-9a-f]{8,})$/)
  .min(12)
  .max(128)

export type SourceBackupId = z.infer<typeof SourceBackupIdSchema>

export const CopyBackupRequestSchema = z.object({
  ClientRequestToken: ClientRequestTokenSchema.exactOptional(),
  SourceBackupId: z.intersection(
    SourceBackupIdSchema,
    z
      .any()
      .meta({
        description:
          "The ID of the source backup. Specifies the ID of the backup that's being copied.",
      }),
  ),
  SourceRegion: z
    .intersection(
      RegionSchema,
      z
        .any()
        .meta({
          description:
            "The source Amazon Web Services Region of the backup. Specifies the Amazon Web Services Region from which the backup is being copied. The source and destination Regions must be in the same Amazon Web Services partition. If you don't specify a Region, <code>SourceRegion</code> defaults to the Region where the request is sent from (in-Region copy).",
        }),
    )
    .exactOptional(),
  KmsKeyId: KmsKeyIdSchema.exactOptional(),
  CopyTags: z
    .intersection(
      FlagSchema,
      z
        .any()
        .meta({
          description:
            "<p>A Boolean flag indicating whether tags from the source backup should be copied to the backup copy. This value defaults to <code>false</code>.</p> <p>If you set <code>CopyTags</code> to <code>true</code> and the source backup has existing tags, you can use the <code>Tags</code> parameter to create new tags, provided that the sum of the source backup tags and the new tags doesn't exceed 50. Both sets of tags are merged. If there are tag conflicts (for example, two tags with the same key but different values), the tags created with the <code>Tags</code> parameter take precedence.</p>",
        }),
    )
    .exactOptional(),
  Tags: TagsSchema.exactOptional(),
})

export type CopyBackupRequest = z.infer<typeof CopyBackupRequestSchema>

export const BackupNotFoundSchema = z.any()

export type BackupNotFound = z.infer<typeof BackupNotFoundSchema>

export const ServiceLimitExceededSchema = z.any()

export type ServiceLimitExceeded = z.infer<typeof ServiceLimitExceededSchema>

export const IncompatibleParameterErrorSchema = z.any()

export type IncompatibleParameterError = z.infer<typeof IncompatibleParameterErrorSchema>

export const InvalidSourceKmsKeySchema = z.any()

export type InvalidSourceKmsKey = z.infer<typeof InvalidSourceKmsKeySchema>

export const InvalidDestinationKmsKeySchema = z.any()

export type InvalidDestinationKmsKey = z.infer<typeof InvalidDestinationKmsKeySchema>

export const InvalidRegionSchema = z.any()

export type InvalidRegion = z.infer<typeof InvalidRegionSchema>

export const SourceBackupUnavailableSchema = z.any()

export type SourceBackupUnavailable = z.infer<typeof SourceBackupUnavailableSchema>

export const IncompatibleRegionForMultiAZSchema = z.any()

export type IncompatibleRegionForMultiAZ = z.infer<typeof IncompatibleRegionForMultiAZSchema>

export const CreateBackupResponseSchema = z
  .object({
    Backup: z
      .intersection(BackupSchema, z.any().meta({ description: 'A description of the backup.' }))
      .exactOptional(),
  })
  .meta({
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
  })

export type CreateBackupResponse = z.infer<typeof CreateBackupResponseSchema>

export const CreateBackupRequestSchema = z
  .object({
    FileSystemId: z
      .intersection(
        FileSystemIdSchema,
        z.any().meta({ description: 'The ID of the file system to back up.' }),
      )
      .exactOptional(),
    ClientRequestToken: z
      .intersection(
        ClientRequestTokenSchema,
        z
          .any()
          .meta({
            description:
              '(Optional) A string of up to 63 ASCII characters that Amazon FSx uses to ensure idempotent creation. This string is automatically filled on your behalf when you use the Command Line Interface (CLI) or an Amazon Web Services SDK.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              '(Optional) The tags to apply to the backup at backup creation. The key value of the <code>Name</code> tag appears in the console as the backup name. If you have set <code>CopyTagsToBackups</code> to <code>true</code>, and you specify one or more tags using the <code>CreateBackup</code> operation, no existing file system tags are copied from the file system to the backup.',
          }),
      )
      .exactOptional(),
    VolumeId: z
      .intersection(
        VolumeIdSchema,
        z.any().meta({ description: '(Optional) The ID of the FSx for ONTAP volume to back up.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The request object for the <code>CreateBackup</code> operation.' })

export type CreateBackupRequest = z.infer<typeof CreateBackupRequestSchema>

export const VolumeNotFoundSchema = z.any()

export type VolumeNotFound = z.infer<typeof VolumeNotFoundSchema>

export const BackupInProgressSchema = z.any()

export type BackupInProgress = z.infer<typeof BackupInProgressSchema>

export const DataRepositoryAssociationIdSchema = z
  .string()
  .regex(/^(dra-[0-9a-f]{8,})$/)
  .min(13)
  .max(23)

export type DataRepositoryAssociationId = z.infer<typeof DataRepositoryAssociationIdSchema>

export const NamespaceSchema = z
  .string()
  .regex(/^[^\u0000\u0085\u2028\u2029\r\n]{1,4096}$/)
  .min(1)
  .max(4096)

export type Namespace = z.infer<typeof NamespaceSchema>

export const BatchImportMetaDataOnCreateSchema = z.boolean()

export type BatchImportMetaDataOnCreate = z.infer<typeof BatchImportMetaDataOnCreateSchema>

export const EventTypeSchema = z.enum(['NEW', 'CHANGED', 'DELETED'])

export type EventType = z.infer<typeof EventTypeSchema>

export const EventTypesSchema = z.array(EventTypeSchema).max(3)

export type EventTypes = z.infer<typeof EventTypesSchema>

export const AutoImportPolicySchema = z
  .object({
    Events: z
      .intersection(
        EventTypesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The <code>AutoImportPolicy</code> can have the following event values:</p> <ul> <li> <p> <code>NEW</code> - Amazon FSx automatically imports metadata of files added to the linked S3 bucket that do not currently exist in the FSx file system.</p> </li> <li> <p> <code>CHANGED</code> - Amazon FSx automatically updates file metadata and invalidates existing file content on the file system as files change in the data repository.</p> </li> <li> <p> <code>DELETED</code> - Amazon FSx automatically deletes files on the file system as corresponding files are deleted in the data repository.</p> </li> </ul> <p>You can define any combination of event types for your <code>AutoImportPolicy</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Describes the data repository association's automatic import policy. The AutoImportPolicy defines how Amazon FSx keeps your file metadata and directory listings up to date by importing changes to your Amazon FSx for Lustre file system as you modify objects in a linked S3 bucket.</p> <p>The <code>AutoImportPolicy</code> is only supported on Amazon FSx for Lustre file systems with a data repository association.</p>",
  })

export type AutoImportPolicy = z.infer<typeof AutoImportPolicySchema>

export const AutoExportPolicySchema = z
  .object({
    Events: z
      .intersection(
        EventTypesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The <code>AutoExportPolicy</code> can have the following event values:</p> <ul> <li> <p> <code>NEW</code> - New files and directories are automatically exported to the data repository as they are added to the file system.</p> </li> <li> <p> <code>CHANGED</code> - Changes to files and directories on the file system are automatically exported to the data repository.</p> </li> <li> <p> <code>DELETED</code> - Files and directories are automatically deleted on the data repository when they are deleted on the file system.</p> </li> </ul> <p>You can define any combination of event types for your <code>AutoExportPolicy</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Describes a data repository association's automatic export policy. The <code>AutoExportPolicy</code> defines the types of updated objects on the file system that will be automatically exported to the data repository. As you create, modify, or delete files, Amazon FSx for Lustre automatically exports the defined changes asynchronously once your application finishes modifying the file.</p> <p>The <code>AutoExportPolicy</code> is only supported on Amazon FSx for Lustre file systems with a data repository association.</p>",
  })

export type AutoExportPolicy = z.infer<typeof AutoExportPolicySchema>

export const S3DataRepositoryConfigurationSchema = z
  .object({
    AutoImportPolicy: z
      .intersection(
        AutoImportPolicySchema,
        z
          .any()
          .meta({
            description:
              'Specifies the type of updated objects (new, changed, deleted) that will be automatically imported from the linked S3 bucket to your file system.',
          }),
      )
      .exactOptional(),
    AutoExportPolicy: z
      .intersection(
        AutoExportPolicySchema,
        z
          .any()
          .meta({
            description:
              'Specifies the type of updated objects (new, changed, deleted) that will be automatically exported from your file system to the linked S3 bucket.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>The configuration for an Amazon S3 data repository linked to an Amazon FSx for Lustre file system with a data repository association. The configuration consists of an <code>AutoImportPolicy</code> that defines which file events on the data repository are automatically imported to the file system and an <code>AutoExportPolicy</code> that defines which file events on the file system are automatically exported to the data repository. File events are when files or directories are added, changed, or deleted on the file system or the data repository.</p> <note> <p>Data repository associations on Amazon File Cache don't use <code>S3DataRepositoryConfiguration</code> because they don't support automatic import or automatic export.</p> </note>",
  })

export type S3DataRepositoryConfiguration = z.infer<typeof S3DataRepositoryConfigurationSchema>

export const FileCacheIdSchema = z
  .string()
  .regex(/^(fc-[0-9a-f]{8,})$/)
  .min(11)
  .max(21)

export type FileCacheId = z.infer<typeof FileCacheIdSchema>

export const SubDirectoriesPathsSchema = z.array(NamespaceSchema).max(500)

export type SubDirectoriesPaths = z.infer<typeof SubDirectoriesPathsSchema>

export const NfsVersionSchema = z.literal('NFS3')

export type NfsVersion = z.infer<typeof NfsVersionSchema>

export const RepositoryDnsIpsSchema = z.array(IpAddressSchema).max(10)

export type RepositoryDnsIps = z.infer<typeof RepositoryDnsIpsSchema>

export const NFSDataRepositoryConfigurationSchema = z
  .object({
    Version: z.intersection(
      NfsVersionSchema,
      z
        .any()
        .meta({
          description:
            'The version of the NFS (Network File System) protocol of the NFS data repository. Currently, the only supported value is <code>NFS3</code>, which indicates that the data repository must support the NFSv3 protocol.',
        }),
    ),
    DnsIps: z
      .intersection(
        RepositoryDnsIpsSchema,
        z
          .any()
          .meta({
            description:
              'A list of up to 2 IP addresses of DNS servers used to resolve the NFS file system domain name. The provided IP addresses can either be the IP addresses of a DNS forwarder or resolver that the customer manages and runs inside the customer VPC, or the IP addresses of the on-premises DNS servers.',
          }),
      )
      .exactOptional(),
    AutoExportPolicy: z
      .intersection(
        AutoExportPolicySchema,
        z.any().meta({ description: 'This parameter is not supported for Amazon File Cache.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration for a data repository association that links an Amazon File Cache resource to an NFS data repository.',
  })

export type NFSDataRepositoryConfiguration = z.infer<typeof NFSDataRepositoryConfigurationSchema>

export const DataRepositoryAssociationSchema = z
  .object({
    AssociationId: z
      .intersection(
        DataRepositoryAssociationIdSchema,
        z
          .any()
          .meta({
            description: 'The system-generated, unique ID of the data repository association.',
          }),
      )
      .exactOptional(),
    ResourceARN: ResourceARNSchema.exactOptional(),
    FileSystemId: FileSystemIdSchema.exactOptional(),
    Lifecycle: z
      .intersection(
        DataRepositoryLifecycleSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes the state of a data repository association. The lifecycle can have the following values:</p> <ul> <li> <p> <code>CREATING</code> - The data repository association between the file system or cache and the data repository is being created. The data repository is unavailable.</p> </li> <li> <p> <code>AVAILABLE</code> - The data repository association is available for use.</p> </li> <li> <p> <code>MISCONFIGURED</code> - The data repository association is misconfigured. Until the configuration is corrected, automatic import and automatic export will not work (only for Amazon FSx for Lustre).</p> </li> <li> <p> <code>UPDATING</code> - The data repository association is undergoing a customer initiated update that might affect its availability.</p> </li> <li> <p> <code>DELETING</code> - The data repository association is undergoing a customer initiated deletion.</p> </li> <li> <p> <code>FAILED</code> - The data repository association is in a terminal state that cannot be recovered.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    FailureDetails: DataRepositoryFailureDetailsSchema.exactOptional(),
    FileSystemPath: z
      .intersection(
        NamespaceSchema,
        z
          .any()
          .meta({
            description:
              '<p>A path on the Amazon FSx for Lustre file system that points to a high-level directory (such as <code>/ns1/</code>) or subdirectory (such as <code>/ns1/subdir/</code>) that will be mapped 1-1 with <code>DataRepositoryPath</code>. The leading forward slash in the name is required. Two data repository associations cannot have overlapping file system paths. For example, if a data repository is associated with file system path <code>/ns1/</code>, then you cannot link another data repository with file system path <code>/ns1/ns2</code>.</p> <p>This path specifies where in your file system files will be exported from or imported to. This file system directory can be linked to only one Amazon S3 bucket, and no other S3 bucket can be linked to the directory.</p> <note> <p>If you specify only a forward slash (<code>/</code>) as the file system path, you can link only one data repository to the file system. You can only specify "/" as the file system path for the first data repository associated with a file system.</p> </note>',
          }),
      )
      .exactOptional(),
    DataRepositoryPath: z
      .intersection(
        ArchivePathSchema,
        z
          .any()
          .meta({
            description:
              '<p>The path to the data repository that will be linked to the cache or file system.</p> <ul> <li> <p>For Amazon File Cache, the path can be an NFS data repository that will be linked to the cache. The path can be in one of two formats:</p> <ul> <li> <p>If you are not using the <code>DataRepositorySubdirectories</code> parameter, the path is to an NFS Export directory (or one of its subdirectories) in the format <code>nsf://nfs-domain-name/exportpath</code>. You can therefore link a single NFS Export to a single data repository association.</p> </li> <li> <p>If you are using the <code>DataRepositorySubdirectories</code> parameter, the path is the domain name of the NFS file system in the format <code>nfs://filer-domain-name</code>, which indicates the root of the subdirectories specified with the <code>DataRepositorySubdirectories</code> parameter.</p> </li> </ul> </li> <li> <p>For Amazon File Cache, the path can be an S3 bucket or prefix in the format <code>s3://myBucket/myPrefix/</code>.</p> </li> <li> <p>For Amazon FSx for Lustre, the path can be an S3 bucket or prefix in the format <code>s3://myBucket/myPrefix/</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    BatchImportMetaDataOnCreate: z
      .intersection(
        BatchImportMetaDataOnCreateSchema,
        z
          .any()
          .meta({
            description:
              '<p>A boolean flag indicating whether an import data repository task to import metadata should run after the data repository association is created. The task runs if this flag is set to <code>true</code>.</p> <note> <p> <code>BatchImportMetaDataOnCreate</code> is not supported for data repositories linked to an Amazon File Cache resource.</p> </note>',
          }),
      )
      .exactOptional(),
    ImportedFileChunkSize: z
      .intersection(
        MegabytesSchema,
        z
          .any()
          .meta({
            description:
              '<p>For files imported from a data repository, this value determines the stripe count and maximum amount of data per file (in MiB) stored on a single physical disk. The maximum number of disks that a single file can be striped across is limited by the total number of disks that make up the file system or cache.</p> <p>The default chunk size is 1,024 MiB (1 GiB) and can go as high as 512,000 MiB (500 GiB). Amazon S3 objects have a maximum size of 5 TB.</p>',
          }),
      )
      .exactOptional(),
    S3: z
      .intersection(
        S3DataRepositoryConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration for an Amazon S3 data repository linked to an Amazon FSx for Lustre file system with a data repository association.',
          }),
      )
      .exactOptional(),
    Tags: TagsSchema.exactOptional(),
    CreationTime: CreationTimeSchema.exactOptional(),
    FileCacheId: z
      .intersection(
        FileCacheIdSchema,
        z.any().meta({ description: 'The globally unique ID of the Amazon File Cache resource.' }),
      )
      .exactOptional(),
    FileCachePath: z
      .intersection(
        NamespaceSchema,
        z
          .any()
          .meta({
            description:
              '<p>A path on the Amazon File Cache that points to a high-level directory (such as <code>/ns1/</code>) or subdirectory (such as <code>/ns1/subdir/</code>) that will be mapped 1-1 with <code>DataRepositoryPath</code>. The leading forward slash in the path is required. Two data repository associations cannot have overlapping cache paths. For example, if a data repository is associated with cache path <code>/ns1/</code>, then you cannot link another data repository with cache path <code>/ns1/ns2</code>.</p> <p>This path specifies the directory in your cache where files will be exported from. This cache directory can be linked to only one data repository (S3 or NFS) and no other data repository can be linked to the directory.</p> <note> <p>The cache path can only be set to root (/) on an NFS DRA when <code>DataRepositorySubdirectories</code> is specified. If you specify root (/) as the cache path, you can create only one DRA on the cache.</p> <p>The cache path cannot be set to root (/) for an S3 DRA.</p> </note>',
          }),
      )
      .exactOptional(),
    DataRepositorySubdirectories: z
      .intersection(
        SubDirectoriesPathsSchema,
        z
          .any()
          .meta({
            description:
              'For Amazon File Cache, a list of NFS Exports that will be linked with an NFS data repository association. All the subdirectories must be on a single NFS file system. The Export paths are in the format <code>/exportpath1</code>. To use this parameter, you must configure <code>DataRepositoryPath</code> as the domain name of the NFS file system. The NFS file system domain name in effect is the root of the subdirectories. Note that <code>DataRepositorySubdirectories</code> is not supported for S3 data repositories.',
          }),
      )
      .exactOptional(),
    NFS: z
      .intersection(
        NFSDataRepositoryConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration for an NFS data repository linked to an Amazon File Cache resource with a data repository association.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The configuration of a data repository association that links an Amazon FSx for Lustre file system to an Amazon S3 bucket or an Amazon File Cache resource to an Amazon S3 bucket or an NFS file system. The data repository association configuration object is returned in the response of the following operations:</p> <ul> <li> <p> <code>CreateDataRepositoryAssociation</code> </p> </li> <li> <p> <code>UpdateDataRepositoryAssociation</code> </p> </li> <li> <p> <code>DescribeDataRepositoryAssociations</code> </p> </li> </ul> <p>Data repository associations are supported on Amazon File Cache resources and all Amazon FSx for Lustre file systems excluding <code>Scratch_1</code> deployment types.</p>',
  })

export type DataRepositoryAssociation = z.infer<typeof DataRepositoryAssociationSchema>

export const CreateDataRepositoryAssociationResponseSchema = z.object({
  Association: z
    .intersection(
      DataRepositoryAssociationSchema,
      z
        .any()
        .meta({
          description:
            'The response object returned after the data repository association is created.',
        }),
    )
    .exactOptional(),
})

export type CreateDataRepositoryAssociationResponse = z.infer<
  typeof CreateDataRepositoryAssociationResponseSchema
>

export const CreateDataRepositoryAssociationRequestSchema = z.object({
  FileSystemId: FileSystemIdSchema,
  FileSystemPath: z
    .intersection(
      NamespaceSchema,
      z
        .any()
        .meta({
          description:
            '<p>A path on the file system that points to a high-level directory (such as <code>/ns1/</code>) or subdirectory (such as <code>/ns1/subdir/</code>) that will be mapped 1-1 with <code>DataRepositoryPath</code>. The leading forward slash in the name is required. Two data repository associations cannot have overlapping file system paths. For example, if a data repository is associated with file system path <code>/ns1/</code>, then you cannot link another data repository with file system path <code>/ns1/ns2</code>.</p> <p>This path specifies where in your file system files will be exported from or imported to. This file system directory can be linked to only one Amazon S3 bucket, and no other S3 bucket can be linked to the directory.</p> <note> <p>If you specify only a forward slash (<code>/</code>) as the file system path, you can link only one data repository to the file system. You can only specify "/" as the file system path for the first data repository associated with a file system.</p> </note>',
        }),
    )
    .exactOptional(),
  DataRepositoryPath: z.intersection(
    ArchivePathSchema,
    z
      .any()
      .meta({
        description:
          'The path to the Amazon S3 data repository that will be linked to the file system. The path can be an S3 bucket or prefix in the format <code>s3://myBucket/myPrefix/</code>. This path specifies where in the S3 data repository files will be imported from or exported to.',
      }),
  ),
  BatchImportMetaDataOnCreate: z
    .intersection(
      BatchImportMetaDataOnCreateSchema,
      z
        .any()
        .meta({
          description:
            'Set to <code>true</code> to run an import data repository task to import metadata from the data repository to the file system after the data repository association is created. Default is <code>false</code>.',
        }),
    )
    .exactOptional(),
  ImportedFileChunkSize: z
    .intersection(
      MegabytesSchema,
      z
        .any()
        .meta({
          description:
            '<p>For files imported from a data repository, this value determines the stripe count and maximum amount of data per file (in MiB) stored on a single physical disk. The maximum number of disks that a single file can be striped across is limited by the total number of disks that make up the file system.</p> <p>The default chunk size is 1,024 MiB (1 GiB) and can go as high as 512,000 MiB (500 GiB). Amazon S3 objects have a maximum size of 5 TB.</p>',
        }),
    )
    .exactOptional(),
  S3: z
    .intersection(
      S3DataRepositoryConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The configuration for an Amazon S3 data repository linked to an Amazon FSx Lustre file system with a data repository association. The configuration defines which file events (new, changed, or deleted files or directories) are automatically imported from the linked data repository to the file system or automatically exported from the file system to the data repository.',
        }),
    )
    .exactOptional(),
  ClientRequestToken: ClientRequestTokenSchema.exactOptional(),
  Tags: TagsSchema.exactOptional(),
})

export type CreateDataRepositoryAssociationRequest = z.infer<
  typeof CreateDataRepositoryAssociationRequestSchema
>

export const DataRepositoryTaskTypeSchema = z.enum([
  'EXPORT_TO_REPOSITORY',
  'IMPORT_METADATA_FROM_REPOSITORY',
  'RELEASE_DATA_FROM_FILESYSTEM',
  'AUTO_RELEASE_DATA',
])

export type DataRepositoryTaskType = z.infer<typeof DataRepositoryTaskTypeSchema>

export const StartTimeSchema = z.iso.datetime({ offset: true })

export type StartTime = z.infer<typeof StartTimeSchema>

export const EndTimeSchema = z.iso.datetime({ offset: true })

export type EndTime = z.infer<typeof EndTimeSchema>

export const DataRepositoryTaskPathSchema = z
  .string()
  .regex(/^[^\u0000\u0085\u2028\u2029\r\n]{0,4096}$/)
  .min(0)
  .max(4096)

export type DataRepositoryTaskPath = z.infer<typeof DataRepositoryTaskPathSchema>

export const DataRepositoryTaskPathsSchema = z.array(DataRepositoryTaskPathSchema).max(100)

export type DataRepositoryTaskPaths = z.infer<typeof DataRepositoryTaskPathsSchema>

export const DataRepositoryTaskFailureDetailsSchema = z
  .object({ Message: ErrorMessageSchema.exactOptional() })
  .meta({
    description:
      'Provides information about why a data repository task failed. Only populated when the task <code>Lifecycle</code> is set to <code>FAILED</code>.',
  })

export type DataRepositoryTaskFailureDetails = z.infer<
  typeof DataRepositoryTaskFailureDetailsSchema
>

export const TotalCountSchema = z.int()

export type TotalCount = z.infer<typeof TotalCountSchema>

export const SucceededCountSchema = z.int()

export type SucceededCount = z.infer<typeof SucceededCountSchema>

export const FailedCountSchema = z.int()

export type FailedCount = z.infer<typeof FailedCountSchema>

export const LastUpdatedTimeSchema = z.iso.datetime({ offset: true })

export type LastUpdatedTime = z.infer<typeof LastUpdatedTimeSchema>

export const ReleasedCapacitySchema = z.int()

export type ReleasedCapacity = z.infer<typeof ReleasedCapacitySchema>

export const DataRepositoryTaskStatusSchema = z
  .object({
    TotalCount: z
      .intersection(
        TotalCountSchema,
        z
          .any()
          .meta({
            description:
              'The total number of files that the task will process. While a task is executing, the sum of <code>SucceededCount</code> plus <code>FailedCount</code> may not equal <code>TotalCount</code>. When the task is complete, <code>TotalCount</code> equals the sum of <code>SucceededCount</code> plus <code>FailedCount</code>.',
          }),
      )
      .exactOptional(),
    SucceededCount: z
      .intersection(
        SucceededCountSchema,
        z
          .any()
          .meta({
            description:
              'A running total of the number of files that the task has successfully processed.',
          }),
      )
      .exactOptional(),
    FailedCount: z
      .intersection(
        FailedCountSchema,
        z
          .any()
          .meta({
            description: 'A running total of the number of files that the task failed to process.',
          }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        LastUpdatedTimeSchema,
        z.any().meta({ description: 'The time at which the task status was last updated.' }),
      )
      .exactOptional(),
    ReleasedCapacity: z
      .intersection(
        ReleasedCapacitySchema,
        z
          .any()
          .meta({
            description:
              'The total amount of data, in GiB, released by an Amazon File Cache AUTO_RELEASE_DATA task that automatically releases files from the cache.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the task status showing a running total of the total number of files to be processed, the number successfully processed, and the number of files the task failed to process.',
  })

export type DataRepositoryTaskStatus = z.infer<typeof DataRepositoryTaskStatusSchema>

export const ReportFormatSchema = z.literal('REPORT_CSV_20191124')

export type ReportFormat = z.infer<typeof ReportFormatSchema>

export const ReportScopeSchema = z.literal('FAILED_FILES_ONLY')

export type ReportScope = z.infer<typeof ReportScopeSchema>

export const CompletionReportSchema = z
  .object({
    Enabled: z.intersection(
      FlagSchema,
      z
        .any()
        .meta({
          description:
            'Set <code>Enabled</code> to <code>True</code> to generate a <code>CompletionReport</code> when the task completes. If set to <code>true</code>, then you need to provide a report <code>Scope</code>, <code>Path</code>, and <code>Format</code>. Set <code>Enabled</code> to <code>False</code> if you do not want a <code>CompletionReport</code> generated when the task completes.',
        }),
    ),
    Path: z
      .intersection(
        ArchivePathSchema,
        z
          .any()
          .meta({
            description:
              'Required if <code>Enabled</code> is set to <code>true</code>. Specifies the location of the report on the file system\'s linked S3 data repository. An absolute path that defines where the completion report will be stored in the destination location. The <code>Path</code> you provide must be located within the file system’s ExportPath. An example <code>Path</code> value is "s3://myBucket/myExportPath/optionalPrefix". The report provides the following information for each file in the report: FilePath, FileStatus, and ErrorCode.',
          }),
      )
      .exactOptional(),
    Format: z
      .intersection(
        ReportFormatSchema,
        z
          .any()
          .meta({
            description:
              'Required if <code>Enabled</code> is set to <code>true</code>. Specifies the format of the <code>CompletionReport</code>. <code>REPORT_CSV_20191124</code> is the only format currently supported. When <code>Format</code> is set to <code>REPORT_CSV_20191124</code>, the <code>CompletionReport</code> is provided in CSV format, and is delivered to <code>{path}/task-{id}/failures.csv</code>. ',
          }),
      )
      .exactOptional(),
    Scope: z
      .intersection(
        ReportScopeSchema,
        z
          .any()
          .meta({
            description:
              'Required if <code>Enabled</code> is set to <code>true</code>. Specifies the scope of the <code>CompletionReport</code>; <code>FAILED_FILES_ONLY</code> is the only scope currently supported. When <code>Scope</code> is set to <code>FAILED_FILES_ONLY</code>, the <code>CompletionReport</code> only contains information about files that the data repository task failed to process.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Provides a report detailing the data repository task results of the files processed that match the criteria specified in the report <code>Scope</code> parameter. FSx delivers the report to the file system's linked data repository in Amazon S3, using the path specified in the report <code>Path</code> parameter. You can specify whether or not a report gets generated for a task using the <code>Enabled</code> parameter.",
  })

export type CompletionReport = z.infer<typeof CompletionReportSchema>

export const CapacityToReleaseSchema = z.int().min(1).max(2147483647)

export type CapacityToRelease = z.infer<typeof CapacityToReleaseSchema>

export const DataRepositoryTaskSchema = z
  .object({
    TaskId: z.intersection(
      TaskIdSchema,
      z
        .any()
        .meta({
          description: 'The system-generated, unique 17-digit ID of the data repository task.',
        }),
    ),
    Lifecycle: z.intersection(
      DataRepositoryTaskLifecycleSchema,
      z
        .any()
        .meta({
          description:
            '<p>The lifecycle status of the data repository task, as follows:</p> <ul> <li> <p> <code>PENDING</code> - The task has not started.</p> </li> <li> <p> <code>EXECUTING</code> - The task is in process.</p> </li> <li> <p> <code>FAILED</code> - The task was not able to be completed. For example, there may be files the task failed to process. The <a>DataRepositoryTaskFailureDetails</a> property provides more information about task failures.</p> </li> <li> <p> <code>SUCCEEDED</code> - The task has completed successfully.</p> </li> <li> <p> <code>CANCELED</code> - The task was canceled and it did not complete.</p> </li> <li> <p> <code>CANCELING</code> - The task is in process of being canceled.</p> </li> </ul> <note> <p>You cannot delete an FSx for Lustre file system if there are data repository tasks for the file system in the <code>PENDING</code> or <code>EXECUTING</code> states. Please retry when the data repository task is finished (with a status of <code>CANCELED</code>, <code>SUCCEEDED</code>, or <code>FAILED</code>). You can use the DescribeDataRepositoryTask action to monitor the task status. Contact the FSx team if you need to delete your file system immediately.</p> </note>',
        }),
    ),
    Type: z.intersection(
      DataRepositoryTaskTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of data repository task.</p> <ul> <li> <p> <code>EXPORT_TO_REPOSITORY</code> tasks export from your Amazon FSx for Lustre file system to a linked data repository.</p> </li> <li> <p> <code>IMPORT_METADATA_FROM_REPOSITORY</code> tasks import metadata changes from a linked S3 bucket to your Amazon FSx for Lustre file system.</p> </li> <li> <p> <code>AUTO_RELEASE_DATA</code> tasks automatically release files from an Amazon File Cache resource.</p> </li> <li> <p> <code>RELEASE_DATA_FROM_FILESYSTEM</code> tasks are not supported.</p> </li> </ul>',
        }),
    ),
    CreationTime: CreationTimeSchema,
    StartTime: z
      .intersection(
        StartTimeSchema,
        z.any().meta({ description: 'The time the system began processing the task.' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        EndTimeSchema,
        z
          .any()
          .meta({
            description:
              'The time the system completed processing the task, populated after the task is complete.',
          }),
      )
      .exactOptional(),
    ResourceARN: ResourceARNSchema.exactOptional(),
    Tags: TagsSchema.exactOptional(),
    FileSystemId: z
      .intersection(
        FileSystemIdSchema,
        z.any().meta({ description: 'The globally unique ID of the file system.' }),
      )
      .exactOptional(),
    Paths: z
      .intersection(
        DataRepositoryTaskPathsSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array of paths that specify the data for the data repository task to process. For example, in an EXPORT_TO_REPOSITORY task, the paths specify which data to export to the linked data repository.</p> <p>(Default) If <code>Paths</code> is not specified, Amazon FSx uses the file system root directory.</p>',
          }),
      )
      .exactOptional(),
    FailureDetails: z
      .intersection(
        DataRepositoryTaskFailureDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Failure message describing why the task failed, it is populated only when <code>Lifecycle</code> is set to <code>FAILED</code>.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        DataRepositoryTaskStatusSchema,
        z
          .any()
          .meta({
            description:
              'Provides the status of the number of files that the task has processed successfully and failed to process.',
          }),
      )
      .exactOptional(),
    Report: CompletionReportSchema.exactOptional(),
    CapacityToRelease: z
      .intersection(
        CapacityToReleaseSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the amount of data to release, in GiB, by an Amazon File Cache AUTO_RELEASE_DATA task that automatically releases files from the cache.',
          }),
      )
      .exactOptional(),
    FileCacheId: z
      .intersection(
        FileCacheIdSchema,
        z.any().meta({ description: 'The system-generated, unique ID of the cache.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A description of the data repository task. You use data repository tasks to perform bulk transfer operations between an Amazon FSx for Lustre file system and a linked data repository. An Amazon File Cache resource uses a task to automatically release files from the cache.',
  })

export type DataRepositoryTask = z.infer<typeof DataRepositoryTaskSchema>

export const CreateDataRepositoryTaskResponseSchema = z.object({
  DataRepositoryTask: z
    .intersection(
      DataRepositoryTaskSchema,
      z
        .any()
        .meta({
          description: 'The description of the data repository task that you just created.',
        }),
    )
    .exactOptional(),
})

export type CreateDataRepositoryTaskResponse = z.infer<
  typeof CreateDataRepositoryTaskResponseSchema
>

export const CreateDataRepositoryTaskRequestSchema = z.object({
  Type: z.intersection(
    DataRepositoryTaskTypeSchema,
    z.any().meta({ description: 'Specifies the type of data repository task to create.' }),
  ),
  Paths: z
    .intersection(
      DataRepositoryTaskPathsSchema,
      z
        .any()
        .meta({
          description:
            "<p>A list of paths for the data repository task to use when the task is processed. If a path that you provide isn't valid, the task fails.</p> <ul> <li> <p>For export tasks, the list contains paths on the Amazon FSx file system from which the files are exported to the Amazon S3 bucket. The default path is the file system root directory. The paths you provide need to be relative to the mount point of the file system. If the mount point is <code>/mnt/fsx</code> and <code>/mnt/fsx/path1</code> is a directory or file on the file system you want to export, then the path to provide is <code>path1</code>.</p> </li> <li> <p>For import tasks, the list contains paths in the Amazon S3 bucket from which POSIX metadata changes are imported to the Amazon FSx file system. The path can be an S3 bucket or prefix in the format <code>s3://myBucket/myPrefix</code> (where <code>myPrefix</code> is optional).</p> </li> </ul>",
        }),
    )
    .exactOptional(),
  FileSystemId: FileSystemIdSchema,
  Report: z.intersection(
    CompletionReportSchema,
    z
      .any()
      .meta({
        description:
          'Defines whether or not Amazon FSx provides a CompletionReport once the task has completed. A CompletionReport provides a detailed report on the files that Amazon FSx processed that meet the criteria specified by the <code>Scope</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/task-completion-report.html">Working with Task Completion Reports</a>.',
      }),
  ),
  ClientRequestToken: ClientRequestTokenSchema.exactOptional(),
  Tags: TagsSchema.exactOptional(),
  CapacityToRelease: z
    .intersection(
      CapacityToReleaseSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the amount of data to release, in GiB, by an Amazon File Cache <code>AUTO_RELEASE_DATA</code> task that automatically releases files from the cache.',
        }),
    )
    .exactOptional(),
})

export type CreateDataRepositoryTaskRequest = z.infer<typeof CreateDataRepositoryTaskRequestSchema>

export const DataRepositoryTaskExecutingSchema = z.any()

export type DataRepositoryTaskExecuting = z.infer<typeof DataRepositoryTaskExecutingSchema>

export const FileCacheTypeSchema = z.literal('LUSTRE')

export type FileCacheType = z.infer<typeof FileCacheTypeSchema>

export const FileCacheLifecycleSchema = z.enum([
  'AVAILABLE',
  'CREATING',
  'DELETING',
  'UPDATING',
  'FAILED',
])

export type FileCacheLifecycle = z.infer<typeof FileCacheLifecycleSchema>

export const FileCacheFailureDetailsSchema = z
  .object({
    Message: z
      .intersection(
        ErrorMessageSchema,
        z.any().meta({ description: 'A message describing any failures that occurred.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A structure providing details of any failures that occurred.' })

export type FileCacheFailureDetails = z.infer<typeof FileCacheFailureDetailsSchema>

export const CopyTagsToDataRepositoryAssociationsSchema = z.boolean()

export type CopyTagsToDataRepositoryAssociations = z.infer<
  typeof CopyTagsToDataRepositoryAssociationsSchema
>

export const FileCacheLustreDeploymentTypeSchema = z.literal('CACHE_1')

export type FileCacheLustreDeploymentType = z.infer<typeof FileCacheLustreDeploymentTypeSchema>

export const MetadataStorageCapacitySchema = z.int().min(0).max(2147483647)

export type MetadataStorageCapacity = z.infer<typeof MetadataStorageCapacitySchema>

export const FileCacheLustreMetadataConfigurationSchema = z
  .object({
    StorageCapacity: z.intersection(
      MetadataStorageCapacitySchema,
      z
        .any()
        .meta({
          description:
            'The storage capacity of the Lustre MDT (Metadata Target) storage volume in gibibytes (GiB). The only supported value is <code>2400</code> GiB.',
        }),
    ),
  })
  .meta({
    description:
      'The configuration for a Lustre MDT (Metadata Target) storage volume. The metadata on Amazon File Cache is managed by a Lustre Metadata Server (MDS) while the actual metadata is persisted on an MDT.',
  })

export type FileCacheLustreMetadataConfiguration = z.infer<
  typeof FileCacheLustreMetadataConfigurationSchema
>

export const FileCacheLustreConfigurationSchema = z
  .object({
    PerUnitStorageThroughput: z
      .intersection(
        PerUnitStorageThroughputSchema,
        z
          .any()
          .meta({
            description:
              'Per unit storage throughput represents the megabytes per second of read or write throughput per 1 tebibyte of storage provisioned. Cache throughput capacity is equal to Storage capacity (TiB) * PerUnitStorageThroughput (MB/s/TiB). The only supported value is <code>1000</code>.',
          }),
      )
      .exactOptional(),
    DeploymentType: z
      .intersection(
        FileCacheLustreDeploymentTypeSchema,
        z
          .any()
          .meta({
            description:
              'The deployment type of the Amazon File Cache resource, which must be <code>CACHE_1</code>.',
          }),
      )
      .exactOptional(),
    MountName: z
      .intersection(
        LustreFileSystemMountNameSchema,
        z
          .any()
          .meta({
            description:
              "You use the <code>MountName</code> value when mounting the cache. If you pass a cache ID to the <code>DescribeFileCaches</code> operation, it returns the the <code>MountName</code> value as part of the cache's description.",
          }),
      )
      .exactOptional(),
    WeeklyMaintenanceStartTime: WeeklyTimeSchema.exactOptional(),
    MetadataConfiguration: z
      .intersection(
        FileCacheLustreMetadataConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The configuration for a Lustre MDT (Metadata Target) storage volume.',
          }),
      )
      .exactOptional(),
    LogConfiguration: z
      .intersection(
        LustreLogConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration for Lustre logging used to write the enabled logging events for your Amazon File Cache resource to Amazon CloudWatch Logs.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration for the Amazon File Cache resource.' })

export type FileCacheLustreConfiguration = z.infer<typeof FileCacheLustreConfigurationSchema>

export const DataRepositoryAssociationIdsSchema = z.array(DataRepositoryAssociationIdSchema).max(50)

export type DataRepositoryAssociationIds = z.infer<typeof DataRepositoryAssociationIdsSchema>

export const FileCacheCreatingSchema = z
  .object({
    OwnerId: AWSAccountIdSchema.exactOptional(),
    CreationTime: CreationTimeSchema.exactOptional(),
    FileCacheId: z
      .intersection(
        FileCacheIdSchema,
        z.any().meta({ description: 'The system-generated, unique ID of the cache.' }),
      )
      .exactOptional(),
    FileCacheType: z
      .intersection(
        FileCacheTypeSchema,
        z.any().meta({ description: 'The type of cache, which must be <code>LUSTRE</code>.' }),
      )
      .exactOptional(),
    FileCacheTypeVersion: z
      .intersection(
        FileSystemTypeVersionSchema,
        z
          .any()
          .meta({
            description: 'The Lustre version of the cache, which must be <code>2.12</code>.',
          }),
      )
      .exactOptional(),
    Lifecycle: z
      .intersection(
        FileCacheLifecycleSchema,
        z
          .any()
          .meta({
            description:
              '<p>The lifecycle status of the cache. The following are the possible values and what they mean:</p> <ul> <li> <p> <code>AVAILABLE</code> - The cache is in a healthy state, and is reachable and available for use.</p> </li> <li> <p> <code>CREATING</code> - The new cache is being created.</p> </li> <li> <p> <code>DELETING</code> - An existing cache is being deleted.</p> </li> <li> <p> <code>UPDATING</code> - The cache is undergoing a customer-initiated update.</p> </li> <li> <p> <code>FAILED</code> - An existing cache has experienced an unrecoverable failure. When creating a new cache, the cache was unable to be created.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    FailureDetails: z
      .intersection(
        FileCacheFailureDetailsSchema,
        z
          .any()
          .meta({ description: 'A structure providing details of any failures that occurred.' }),
      )
      .exactOptional(),
    StorageCapacity: z
      .intersection(
        StorageCapacitySchema,
        z.any().meta({ description: 'The storage capacity of the cache in gibibytes (GiB).' }),
      )
      .exactOptional(),
    VpcId: VpcIdSchema.exactOptional(),
    SubnetIds: SubnetIdsSchema.exactOptional(),
    NetworkInterfaceIds: NetworkInterfaceIdsSchema.exactOptional(),
    DNSName: z
      .intersection(
        DNSNameSchema,
        z.any().meta({ description: 'The Domain Name System (DNS) name for the cache.' }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the ID of the Key Management Service (KMS) key to use for encrypting data on an Amazon File Cache. If a <code>KmsKeyId</code> isn\'t specified, the Amazon FSx-managed KMS key for your account is used. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_Encrypt.html">Encrypt</a> in the <i>Key Management Service API Reference</i>.',
          }),
      )
      .exactOptional(),
    ResourceARN: ResourceARNSchema.exactOptional(),
    Tags: TagsSchema.exactOptional(),
    CopyTagsToDataRepositoryAssociations: z
      .intersection(
        CopyTagsToDataRepositoryAssociationsSchema,
        z
          .any()
          .meta({
            description:
              'A boolean flag indicating whether tags for the cache should be copied to data repository associations.',
          }),
      )
      .exactOptional(),
    LustreConfiguration: z
      .intersection(
        FileCacheLustreConfigurationSchema,
        z.any().meta({ description: 'The configuration for the Amazon File Cache resource.' }),
      )
      .exactOptional(),
    DataRepositoryAssociationIds: z
      .intersection(
        DataRepositoryAssociationIdsSchema,
        z
          .any()
          .meta({
            description:
              'A list of IDs of data repository associations that are associated with this cache.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The response object for the Amazon File Cache resource being created in the <code>CreateFileCache</code> operation.',
  })

export type FileCacheCreating = z.infer<typeof FileCacheCreatingSchema>

export const CreateFileCacheResponseSchema = z.object({
  FileCache: z
    .intersection(
      FileCacheCreatingSchema,
      z.any().meta({ description: 'A description of the cache that was created.' }),
    )
    .exactOptional(),
})

export type CreateFileCacheResponse = z.infer<typeof CreateFileCacheResponseSchema>

export const SecurityGroupIdSchema = z
  .string()
  .regex(/^(sg-[0-9a-f]{8,})$/)
  .min(11)
  .max(20)
  .meta({
    description:
      'The ID of your Amazon EC2 security group. This ID is used to control network access to the endpoint that Amazon FSx creates on your behalf in each subnet. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-network-security.html">Amazon EC2 Security groups for Linux instances</a> in the <i>Amazon EC2 User Guide</i>.',
  })

export type SecurityGroupId = z.infer<typeof SecurityGroupIdSchema>

export const SecurityGroupIdsSchema = z
  .array(SecurityGroupIdSchema)
  .max(50)
  .meta({
    description:
      "A list of IDs specifying the security groups to apply to all network interfaces created for file system access. This list isn't returned in later requests to describe the file system.",
  })

export type SecurityGroupIds = z.infer<typeof SecurityGroupIdsSchema>

export const CreateFileCacheLustreConfigurationSchema = z
  .object({
    PerUnitStorageThroughput: z.intersection(
      PerUnitStorageThroughputSchema,
      z
        .any()
        .meta({
          description:
            'Provisions the amount of read and write throughput for each 1 tebibyte (TiB) of cache storage capacity, in MB/s/TiB. The only supported value is <code>1000</code>.',
        }),
    ),
    DeploymentType: z.intersection(
      FileCacheLustreDeploymentTypeSchema,
      z
        .any()
        .meta({
          description: 'Specifies the cache deployment type, which must be <code>CACHE_1</code>.',
        }),
    ),
    WeeklyMaintenanceStartTime: WeeklyTimeSchema.exactOptional(),
    MetadataConfiguration: z.intersection(
      FileCacheLustreMetadataConfigurationSchema,
      z
        .any()
        .meta({
          description: 'The configuration for a Lustre MDT (Metadata Target) storage volume.',
        }),
    ),
  })
  .meta({ description: 'The Amazon File Cache configuration for the cache that you are creating.' })

export type CreateFileCacheLustreConfiguration = z.infer<
  typeof CreateFileCacheLustreConfigurationSchema
>

export const FileCacheNFSConfigurationSchema = z
  .object({
    Version: z.intersection(
      NfsVersionSchema,
      z
        .any()
        .meta({
          description:
            'The version of the NFS (Network File System) protocol of the NFS data repository. The only supported value is <code>NFS3</code>, which indicates that the data repository must support the NFSv3 protocol.',
        }),
    ),
    DnsIps: z
      .intersection(
        RepositoryDnsIpsSchema,
        z
          .any()
          .meta({
            description:
              'A list of up to 2 IP addresses of DNS servers used to resolve the NFS file system domain name. The provided IP addresses can either be the IP addresses of a DNS forwarder or resolver that the customer manages and runs inside the customer VPC, or the IP addresses of the on-premises DNS servers.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration for an NFS data repository association (DRA) created during the creation of the Amazon File Cache resource.',
  })

export type FileCacheNFSConfiguration = z.infer<typeof FileCacheNFSConfigurationSchema>

export const FileCacheDataRepositoryAssociationSchema = z
  .object({
    FileCachePath: z.intersection(
      NamespaceSchema,
      z
        .any()
        .meta({
          description:
            '<p>A path on the cache that points to a high-level directory (such as <code>/ns1/</code>) or subdirectory (such as <code>/ns1/subdir/</code>) that will be mapped 1-1 with <code>DataRepositoryPath</code>. The leading forward slash in the name is required. Two data repository associations cannot have overlapping cache paths. For example, if a data repository is associated with cache path <code>/ns1/</code>, then you cannot link another data repository with cache path <code>/ns1/ns2</code>.</p> <p>This path specifies where in your cache files will be exported from. This cache directory can be linked to only one data repository, and no data repository other can be linked to the directory.</p> <note> <p>The cache path can only be set to root (/) on an NFS DRA when <code>DataRepositorySubdirectories</code> is specified. If you specify root (/) as the cache path, you can create only one DRA on the cache.</p> <p>The cache path cannot be set to root (/) for an S3 DRA.</p> </note>',
        }),
    ),
    DataRepositoryPath: z.intersection(
      ArchivePathSchema,
      z
        .any()
        .meta({
          description:
            '<p>The path to the S3 or NFS data repository that links to the cache. You must provide one of the following paths:</p> <ul> <li> <p>The path can be an NFS data repository that links to the cache. The path can be in one of two formats:</p> <ul> <li> <p>If you are not using the <code>DataRepositorySubdirectories</code> parameter, the path is to an NFS Export directory (or one of its subdirectories) in the format <code>nsf://nfs-domain-name/exportpath</code>. You can therefore link a single NFS Export to a single data repository association.</p> </li> <li> <p>If you are using the <code>DataRepositorySubdirectories</code> parameter, the path is the domain name of the NFS file system in the format <code>nfs://filer-domain-name</code>, which indicates the root of the subdirectories specified with the <code>DataRepositorySubdirectories</code> parameter.</p> </li> </ul> </li> <li> <p>The path can be an S3 bucket or prefix in the format <code>s3://myBucket/myPrefix/</code>.</p> </li> </ul>',
        }),
    ),
    DataRepositorySubdirectories: z
      .intersection(
        SubDirectoriesPathsSchema,
        z
          .any()
          .meta({
            description:
              'A list of NFS Exports that will be linked with this data repository association. The Export paths are in the format <code>/exportpath1</code>. To use this parameter, you must configure <code>DataRepositoryPath</code> as the domain name of the NFS file system. The NFS file system domain name in effect is the root of the subdirectories. Note that <code>DataRepositorySubdirectories</code> is not supported for S3 data repositories.',
          }),
      )
      .exactOptional(),
    NFS: z
      .intersection(
        FileCacheNFSConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration for a data repository association that links an Amazon File Cache resource to an NFS data repository.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The configuration for a data repository association (DRA) to be created during the Amazon File Cache resource creation. The DRA links the cache to either an Amazon S3 bucket or prefix, or a Network File System (NFS) data repository that supports the NFSv3 protocol.</p> <p>The DRA does not support automatic import or automatic export.</p>',
  })

export type FileCacheDataRepositoryAssociation = z.infer<
  typeof FileCacheDataRepositoryAssociationSchema
>

export const CreateFileCacheDataRepositoryAssociationsSchema = z
  .array(FileCacheDataRepositoryAssociationSchema)
  .max(8)

export type CreateFileCacheDataRepositoryAssociations = z.infer<
  typeof CreateFileCacheDataRepositoryAssociationsSchema
>

export const CreateFileCacheRequestSchema = z.object({
  ClientRequestToken: z
    .intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>An idempotency token for resource creation, in a string of up to 63 ASCII characters. This token is automatically filled on your behalf when you use the Command Line Interface (CLI) or an Amazon Web Services SDK.</p> <p>By using the idempotent operation, you can retry a <code>CreateFileCache</code> operation without the risk of creating an extra cache. This approach can be useful when an initial call fails in a way that makes it unclear whether a cache was created. Examples are if a transport level timeout occurred, or your connection was reset. If you use the same client request token and the initial call created a cache, the client receives success as long as the parameters are the same.</p>',
        }),
    )
    .exactOptional(),
  FileCacheType: z.intersection(
    FileCacheTypeSchema,
    z
      .any()
      .meta({
        description: "The type of cache that you're creating, which must be <code>LUSTRE</code>.",
      }),
  ),
  FileCacheTypeVersion: z.intersection(
    FileSystemTypeVersionSchema,
    z
      .any()
      .meta({
        description:
          "Sets the Lustre version for the cache that you're creating, which must be <code>2.12</code>.",
      }),
  ),
  StorageCapacity: z.intersection(
    StorageCapacitySchema,
    z
      .any()
      .meta({
        description:
          'The storage capacity of the cache in gibibytes (GiB). Valid values are 1200 GiB, 2400 GiB, and increments of 2400 GiB.',
      }),
  ),
  SubnetIds: SubnetIdsSchema,
  SecurityGroupIds: z
    .intersection(
      SecurityGroupIdsSchema,
      z
        .any()
        .meta({
          description:
            "A list of IDs specifying the security groups to apply to all network interfaces created for Amazon File Cache access. This list isn't returned in later requests to describe the cache.",
        }),
    )
    .exactOptional(),
  Tags: TagsSchema.exactOptional(),
  CopyTagsToDataRepositoryAssociations: z
    .intersection(
      CopyTagsToDataRepositoryAssociationsSchema,
      z
        .any()
        .meta({
          description:
            'A boolean flag indicating whether tags for the cache should be copied to data repository associations. This value defaults to false.',
        }),
    )
    .exactOptional(),
  KmsKeyId: z
    .intersection(
      KmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the ID of the Key Management Service (KMS) key to use for encrypting data on an Amazon File Cache. If a <code>KmsKeyId</code> isn\'t specified, the Amazon FSx-managed KMS key for your account is used. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_Encrypt.html">Encrypt</a> in the <i>Key Management Service API Reference</i>.',
        }),
    )
    .exactOptional(),
  LustreConfiguration: z
    .intersection(
      CreateFileCacheLustreConfigurationSchema,
      z
        .any()
        .meta({
          description: 'The configuration for the Amazon File Cache resource being created.',
        }),
    )
    .exactOptional(),
  DataRepositoryAssociations: z
    .intersection(
      CreateFileCacheDataRepositoryAssociationsSchema,
      z
        .any()
        .meta({
          description:
            "<p>A list of up to 8 configurations for data repository associations (DRAs) to be created during the cache creation. The DRAs link the cache to either an Amazon S3 data repository or a Network File System (NFS) data repository that supports the NFSv3 protocol.</p> <p>The DRA configurations must meet the following requirements:</p> <ul> <li> <p>All configurations on the list must be of the same data repository type, either all S3 or all NFS. A cache can't link to different data repository types at the same time.</p> </li> <li> <p>An NFS DRA must link to an NFS file system that supports the NFSv3 protocol.</p> </li> </ul> <p>DRA automatic import and automatic export is not supported.</p>",
        }),
    )
    .exactOptional(),
})

export type CreateFileCacheRequest = z.infer<typeof CreateFileCacheRequestSchema>

export const InvalidNetworkSettingsSchema = z.any()

export type InvalidNetworkSettings = z.infer<typeof InvalidNetworkSettingsSchema>

export const InvalidPerUnitStorageThroughputSchema = z.any()

export type InvalidPerUnitStorageThroughput = z.infer<typeof InvalidPerUnitStorageThroughputSchema>

export const MissingFileCacheConfigurationSchema = z.any()

export type MissingFileCacheConfiguration = z.infer<typeof MissingFileCacheConfigurationSchema>

export const CreateFileSystemResponseSchema = z
  .object({
    FileSystem: z
      .intersection(
        FileSystemSchema,
        z.any().meta({ description: 'The configuration of the file system that was created.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type CreateFileSystemResponse = z.infer<typeof CreateFileSystemResponseSchema>

export const DirectoryPasswordSchema = z
  .string()
  .regex(/^.{1,256}$/)
  .min(1)
  .max(256)

export type DirectoryPassword = z.infer<typeof DirectoryPasswordSchema>

export const SelfManagedActiveDirectoryConfigurationSchema = z
  .object({
    DomainName: z.intersection(
      ActiveDirectoryFullyQualifiedNameSchema,
      z
        .any()
        .meta({
          description:
            'The fully qualified domain name of the self-managed AD directory, such as <code>corp.example.com</code>.',
        }),
    ),
    OrganizationalUnitDistinguishedName: z
      .intersection(
        OrganizationalUnitDistinguishedNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>(Optional) The fully qualified distinguished name of the organizational unit within your self-managed AD directory. Amazon FSx only accepts OU as the direct parent of the file system. An example is <code>OU=FSx,DC=yourdomain,DC=corp,DC=com</code>. To learn more, see <a href="https://tools.ietf.org/html/rfc2253">RFC 2253</a>. If none is provided, the FSx file system is created in the default location of your self-managed AD directory. </p> <important> <p>Only Organizational Unit (OU) objects can be the direct parent of the file system that you\'re creating.</p> </important>',
          }),
      )
      .exactOptional(),
    FileSystemAdministratorsGroup: z
      .intersection(
        FileSystemAdministratorsGroupNameSchema,
        z
          .any()
          .meta({
            description:
              "(Optional) The name of the domain group whose members are granted administrative privileges for the file system. Administrative privileges include taking ownership of files and folders, setting audit controls (audit ACLs) on files and folders, and administering the file system remotely by using the FSx Remote PowerShell. The group that you specify must already exist in your domain. If you don't provide one, your AD domain's Domain Admins group is used.",
          }),
      )
      .exactOptional(),
    UserName: z.intersection(
      DirectoryUserNameSchema,
      z
        .any()
        .meta({
          description:
            'The user name for the service account on your self-managed AD domain that Amazon FSx will use to join to your AD domain. This account must have the permission to join computers to the domain in the organizational unit provided in <code>OrganizationalUnitDistinguishedName</code>, or in the default location of your AD domain.',
        }),
    ),
    Password: z.intersection(
      DirectoryPasswordSchema,
      z
        .any()
        .meta({
          description:
            'The password for the service account on your self-managed AD domain that Amazon FSx will use to join to your AD domain.',
        }),
    ),
    DnsIps: z.intersection(
      DnsIpsSchema,
      z
        .any()
        .meta({
          description:
            'A list of up to three IP addresses of DNS servers or domain controllers in the self-managed AD directory. ',
        }),
    ),
  })
  .meta({
    description:
      'The configuration that Amazon FSx uses to join a FSx for Windows File Server file system or an ONTAP storage virtual machine (SVM) to a self-managed (including on-premises) Microsoft Active Directory (AD) directory. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/self-managed-AD.html"> Using Amazon FSx with your self-managed Microsoft Active Directory</a> or <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/managing-svms.html">Managing SVMs</a>.',
  })

export type SelfManagedActiveDirectoryConfiguration = z.infer<
  typeof SelfManagedActiveDirectoryConfigurationSchema
>

export const WindowsAuditLogCreateConfigurationSchema = z
  .object({
    FileAccessAuditLogLevel: z.intersection(
      WindowsAccessAuditLogLevelSchema,
      z
        .any()
        .meta({
          description:
            '<p>Sets which attempt type is logged by Amazon FSx for file and folder accesses.</p> <ul> <li> <p> <code>SUCCESS_ONLY</code> - only successful attempts to access files or folders are logged.</p> </li> <li> <p> <code>FAILURE_ONLY</code> - only failed attempts to access files or folders are logged.</p> </li> <li> <p> <code>SUCCESS_AND_FAILURE</code> - both successful attempts and failed attempts to access files or folders are logged.</p> </li> <li> <p> <code>DISABLED</code> - access auditing of files and folders is turned off.</p> </li> </ul>',
        }),
    ),
    FileShareAccessAuditLogLevel: z.intersection(
      WindowsAccessAuditLogLevelSchema,
      z
        .any()
        .meta({
          description:
            '<p>Sets which attempt type is logged by Amazon FSx for file share accesses.</p> <ul> <li> <p> <code>SUCCESS_ONLY</code> - only successful attempts to access file shares are logged.</p> </li> <li> <p> <code>FAILURE_ONLY</code> - only failed attempts to access file shares are logged.</p> </li> <li> <p> <code>SUCCESS_AND_FAILURE</code> - both successful attempts and failed attempts to access file shares are logged.</p> </li> <li> <p> <code>DISABLED</code> - access auditing of file shares is turned off.</p> </li> </ul>',
        }),
    ),
    AuditLogDestination: z
      .intersection(
        GeneralARNSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) that specifies the destination of the audit logs.</p> <p>The destination can be any Amazon CloudWatch Logs log group ARN or Amazon Kinesis Data Firehose delivery stream ARN, with the following requirements:</p> <ul> <li> <p>The destination ARN that you provide (either CloudWatch Logs log group or Kinesis Data Firehose delivery stream) must be in the same Amazon Web Services partition, Amazon Web Services Region, and Amazon Web Services account as your Amazon FSx file system.</p> </li> <li> <p>The name of the Amazon CloudWatch Logs log group must begin with the <code>/aws/fsx</code> prefix. The name of the Amazon Kinesis Data Firehouse delivery stream must begin with the <code>aws-fsx</code> prefix.</p> </li> <li> <p>If you do not provide a destination in <code>AuditLogDestination</code>, Amazon FSx will create and use a log stream in the CloudWatch Logs <code>/aws/fsx/windows</code> log group.</p> </li> <li> <p>If <code>AuditLogDestination</code> is provided and the resource does not exist, the request will fail with a <code>BadRequest</code> error.</p> </li> <li> <p>If <code>FileAccessAuditLogLevel</code> and <code>FileShareAccessAuditLogLevel</code> are both set to <code>DISABLED</code>, you cannot specify a destination in <code>AuditLogDestination</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The Windows file access auditing configuration used when creating or updating an Amazon FSx for Windows File Server file system.',
  })

export type WindowsAuditLogCreateConfiguration = z.infer<
  typeof WindowsAuditLogCreateConfigurationSchema
>

export const CreateFileSystemWindowsConfigurationSchema = z
  .object({
    ActiveDirectoryId: z
      .intersection(
        DirectoryIdSchema,
        z
          .any()
          .meta({
            description:
              "The ID for an existing Amazon Web Services Managed Microsoft Active Directory (AD) instance that the file system should join when it's created.",
          }),
      )
      .exactOptional(),
    SelfManagedActiveDirectoryConfiguration:
      SelfManagedActiveDirectoryConfigurationSchema.exactOptional(),
    DeploymentType: z
      .intersection(
        WindowsDeploymentTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the file system deployment type, valid values are the following:</p> <ul> <li> <p> <code>MULTI_AZ_1</code> - Deploys a high availability file system that is configured for Multi-AZ redundancy to tolerate temporary Availability Zone (AZ) unavailability. You can only deploy a Multi-AZ file system in Amazon Web Services Regions that have a minimum of three Availability Zones. Also supports HDD storage type</p> </li> <li> <p> <code>SINGLE_AZ_1</code> - (Default) Choose to deploy a file system that is configured for single AZ redundancy.</p> </li> <li> <p> <code>SINGLE_AZ_2</code> - The latest generation Single AZ file system. Specifies a file system that is configured for single AZ redundancy and supports HDD storage type.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/high-availability-multiAZ.html"> Availability and Durability: Single-AZ and Multi-AZ File Systems</a>.</p>',
          }),
      )
      .exactOptional(),
    PreferredSubnetId: z
      .intersection(
        SubnetIdSchema,
        z
          .any()
          .meta({
            description:
              'Required when <code>DeploymentType</code> is set to <code>MULTI_AZ_1</code>. This specifies the subnet in which you want the preferred file server to be located. For in-Amazon Web Services applications, we recommend that you launch your clients in the same Availability Zone (AZ) as your preferred file server to reduce cross-AZ data transfer costs and minimize latency. ',
          }),
      )
      .exactOptional(),
    ThroughputCapacity: z.intersection(
      MegabytesPerSecondSchema,
      z
        .any()
        .meta({
          description:
            'Sets the throughput capacity of an Amazon FSx file system, measured in megabytes per second (MB/s), in 2 to the <i>n</i>th increments, between 2^3 (8) and 2^11 (2048).',
        }),
    ),
    WeeklyMaintenanceStartTime: z
      .intersection(
        WeeklyTimeSchema,
        z
          .any()
          .meta({
            description:
              'The preferred start time to perform weekly maintenance, formatted d:HH:MM in the UTC time zone, where d is the weekday number, from 1 through 7, beginning with Monday and ending with Sunday.',
          }),
      )
      .exactOptional(),
    DailyAutomaticBackupStartTime: z
      .intersection(
        DailyTimeSchema,
        z
          .any()
          .meta({
            description:
              'The preferred time to take daily automatic backups, formatted HH:MM in the UTC time zone.',
          }),
      )
      .exactOptional(),
    AutomaticBackupRetentionDays: z
      .intersection(
        AutomaticBackupRetentionDaysSchema,
        z
          .any()
          .meta({
            description:
              'The number of days to retain automatic backups. The default is to retain backups for 7 days. Setting this value to 0 disables the creation of automatic backups. The maximum retention period for backups is 90 days.',
          }),
      )
      .exactOptional(),
    CopyTagsToBackups: z
      .intersection(
        FlagSchema,
        z
          .any()
          .meta({
            description:
              "A boolean flag indicating whether tags for the file system should be copied to backups. This value defaults to false. If it's set to true, all tags for the file system are copied to all automatic and user-initiated backups where the user doesn't specify tags. If this value is true, and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the file system, regardless of this value.",
          }),
      )
      .exactOptional(),
    Aliases: z
      .intersection(
        AlternateDNSNamesSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array of one or more DNS alias names that you want to associate with the Amazon FSx file system. Aliases allow you to use existing DNS names to access the data in your Amazon FSx file system. You can associate up to 50 aliases with a file system at any time. You can associate additional DNS aliases after you create the file system using the AssociateFileSystemAliases operation. You can remove DNS aliases from the file system after it is created using the DisassociateFileSystemAliases operation. You only need to specify the alias name in the request payload.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-dns-aliases.html">Working with DNS Aliases</a> and <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/walkthrough05-file-system-custom-CNAME.html">Walkthrough 5: Using DNS aliases to access your file system</a>, including additional steps you must take to be able to access your file system using a DNS alias.</p> <p>An alias name has to meet the following requirements:</p> <ul> <li> <p>Formatted as a fully-qualified domain name (FQDN), <code>hostname.domain</code>, for example, <code>accounting.example.com</code>.</p> </li> <li> <p>Can contain alphanumeric characters, the underscore (_), and the hyphen (-).</p> </li> <li> <p>Cannot start or end with a hyphen.</p> </li> <li> <p>Can start with a numeric.</p> </li> </ul> <p>For DNS alias names, Amazon FSx stores alphabetic characters as lowercase letters (a-z), regardless of how you specify them: as uppercase letters, lowercase letters, or the corresponding letters in escape codes.</p>',
          }),
      )
      .exactOptional(),
    AuditLogConfiguration: z
      .intersection(
        WindowsAuditLogCreateConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration that Amazon FSx for Windows File Server uses to audit and log user accesses of files, folders, and file shares on the Amazon FSx for Windows File Server file system.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration object for the Microsoft Windows file system used in <code>CreateFileSystem</code> and <code>CreateFileSystemFromBackup</code> operations.',
  })

export type CreateFileSystemWindowsConfiguration = z.infer<
  typeof CreateFileSystemWindowsConfigurationSchema
>

export const LustreLogCreateConfigurationSchema = z
  .object({
    Level: z.intersection(
      LustreAccessAuditLogLevelSchema,
      z
        .any()
        .meta({
          description:
            '<p>Sets which data repository events are logged by Amazon FSx.</p> <ul> <li> <p> <code>WARN_ONLY</code> - only warning events are logged.</p> </li> <li> <p> <code>ERROR_ONLY</code> - only error events are logged.</p> </li> <li> <p> <code>WARN_ERROR</code> - both warning events and error events are logged.</p> </li> <li> <p> <code>DISABLED</code> - logging of data repository events is turned off.</p> </li> </ul>',
        }),
    ),
    Destination: z
      .intersection(
        GeneralARNSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) that specifies the destination of the logs.</p> <p>The destination can be any Amazon CloudWatch Logs log group ARN, with the following requirements:</p> <ul> <li> <p>The destination ARN that you provide must be in the same Amazon Web Services partition, Amazon Web Services Region, and Amazon Web Services account as your Amazon FSx file system.</p> </li> <li> <p>The name of the Amazon CloudWatch Logs log group must begin with the <code>/aws/fsx</code> prefix.</p> </li> <li> <p>If you do not provide a destination, Amazon FSx will create and use a log stream in the CloudWatch Logs <code>/aws/fsx/lustre</code> log group (for Amazon FSx for Lustre) or <code>/aws/fsx/filecache</code> (for Amazon File Cache).</p> </li> <li> <p>If <code>Destination</code> is provided and the resource does not exist, the request will fail with a <code>BadRequest</code> error.</p> </li> <li> <p>If <code>Level</code> is set to <code>DISABLED</code>, you cannot specify a destination in <code>Destination</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>The Lustre logging configuration used when creating or updating an Amazon FSx for Lustre file system. An Amazon File Cache is created with Lustre logging enabled by default, with a setting of <code>WARN_ERROR</code> for the logging events. which can't be changed.</p> <p>Lustre logging writes the enabled logging events for your file system or cache to Amazon CloudWatch Logs.</p>",
  })

export type LustreLogCreateConfiguration = z.infer<typeof LustreLogCreateConfigurationSchema>

export const CreateFileSystemLustreConfigurationSchema = z
  .object({
    WeeklyMaintenanceStartTime: z
      .intersection(
        WeeklyTimeSchema,
        z
          .any()
          .meta({
            description:
              '(Optional) The preferred start time to perform weekly maintenance, formatted d:HH:MM in the UTC time zone, where d is the weekday number, from 1 through 7, beginning with Monday and ending with Sunday.',
          }),
      )
      .exactOptional(),
    ImportPath: z
      .intersection(
        ArchivePathSchema,
        z
          .any()
          .meta({
            description:
              "<p>(Optional) The path to the Amazon S3 bucket (including the optional prefix) that you're using as the data repository for your Amazon FSx for Lustre file system. The root of your FSx for Lustre file system will be mapped to the root of the Amazon S3 bucket you select. An example is <code>s3://import-bucket/optional-prefix</code>. If you specify a prefix after the Amazon S3 bucket name, only object keys with that prefix are loaded into the file system.</p> <note> <p>This parameter is not supported for file systems with a data repository association.</p> </note>",
          }),
      )
      .exactOptional(),
    ExportPath: z
      .intersection(
        ArchivePathSchema,
        z
          .any()
          .meta({
            description:
              '<p>(Optional) Specifies the path in the Amazon S3 bucket where the root of your Amazon FSx file system is exported. The path must use the same Amazon S3 bucket as specified in ImportPath. You can provide an optional prefix to which new and changed data is to be exported from your Amazon FSx for Lustre file system. If an <code>ExportPath</code> value is not provided, Amazon FSx sets a default export path, <code>s3://import-bucket/FSxLustre[creation-timestamp]</code>. The timestamp is in UTC format, for example <code>s3://import-bucket/FSxLustre20181105T222312Z</code>.</p> <p>The Amazon S3 export bucket must be the same as the import bucket specified by <code>ImportPath</code>. If you specify only a bucket name, such as <code>s3://import-bucket</code>, you get a 1:1 mapping of file system objects to S3 bucket objects. This mapping means that the input data in S3 is overwritten on export. If you provide a custom prefix in the export path, such as <code>s3://import-bucket/[custom-optional-prefix]</code>, Amazon FSx exports the contents of your file system to that export prefix in the Amazon S3 bucket.</p> <note> <p>This parameter is not supported for file systems with a data repository association.</p> </note>',
          }),
      )
      .exactOptional(),
    ImportedFileChunkSize: z
      .intersection(
        MegabytesSchema,
        z
          .any()
          .meta({
            description:
              '<p>(Optional) For files imported from a data repository, this value determines the stripe count and maximum amount of data per file (in MiB) stored on a single physical disk. The maximum number of disks that a single file can be striped across is limited by the total number of disks that make up the file system.</p> <p>The default chunk size is 1,024 MiB (1 GiB) and can go as high as 512,000 MiB (500 GiB). Amazon S3 objects have a maximum size of 5 TB.</p> <note> <p>This parameter is not supported for file systems with a data repository association.</p> </note>',
          }),
      )
      .exactOptional(),
    DeploymentType: z
      .intersection(
        LustreDeploymentTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>(Optional) Choose <code>SCRATCH_1</code> and <code>SCRATCH_2</code> deployment types when you need temporary storage and shorter-term processing of data. The <code>SCRATCH_2</code> deployment type provides in-transit encryption of data and higher burst throughput capacity than <code>SCRATCH_1</code>.</p> <p>Choose <code>PERSISTENT_1</code> for longer-term storage and for throughput-focused workloads that aren’t latency-sensitive. <code>PERSISTENT_1</code> supports encryption of data in transit, and is available in all Amazon Web Services Regions in which FSx for Lustre is available.</p> <p>Choose <code>PERSISTENT_2</code> for longer-term storage and for latency-sensitive workloads that require the highest levels of IOPS/throughput. <code>PERSISTENT_2</code> supports SSD storage, and offers higher <code>PerUnitStorageThroughput</code> (up to 1000 MB/s/TiB). <code>PERSISTENT_2</code> is available in a limited number of Amazon Web Services Regions. For more information, and an up-to-date list of Amazon Web Services Regions in which <code>PERSISTENT_2</code> is available, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/using-fsx-lustre.html#lustre-deployment-types">File system deployment options for FSx for Lustre</a> in the <i>Amazon FSx for Lustre User Guide</i>.</p> <note> <p>If you choose <code>PERSISTENT_2</code>, and you set <code>FileSystemTypeVersion</code> to <code>2.10</code>, the <code>CreateFileSystem</code> operation fails.</p> </note> <p>Encryption of data in transit is automatically turned on when you access <code>SCRATCH_2</code>, <code>PERSISTENT_1</code> and <code>PERSISTENT_2</code> file systems from Amazon EC2 instances that support automatic encryption in the Amazon Web Services Regions where they are available. For more information about encryption in transit for FSx for Lustre file systems, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/encryption-in-transit-fsxl.html">Encrypting data in transit</a> in the <i>Amazon FSx for Lustre User Guide</i>. </p> <p>(Default = <code>SCRATCH_1</code>)</p>',
          }),
      )
      .exactOptional(),
    AutoImportPolicy: z
      .intersection(
        AutoImportPolicyTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p> (Optional) When you create your file system, your existing S3 objects appear as file and directory listings. Use this parameter to choose how Amazon FSx keeps your file and directory listings up to date as you add or modify objects in your linked S3 bucket. <code>AutoImportPolicy</code> can have the following values:</p> <ul> <li> <p> <code>NONE</code> - (Default) AutoImport is off. Amazon FSx only updates file and directory listings from the linked S3 bucket when the file system is created. FSx does not update file and directory listings for any new or changed objects after choosing this option.</p> </li> <li> <p> <code>NEW</code> - AutoImport is on. Amazon FSx automatically imports directory listings of any new objects added to the linked S3 bucket that do not currently exist in the FSx file system. </p> </li> <li> <p> <code>NEW_CHANGED</code> - AutoImport is on. Amazon FSx automatically imports file and directory listings of any new objects added to the S3 bucket and any existing objects that are changed in the S3 bucket after you choose this option.</p> </li> <li> <p> <code>NEW_CHANGED_DELETED</code> - AutoImport is on. Amazon FSx automatically imports file and directory listings of any new objects added to the S3 bucket, any existing objects that are changed in the S3 bucket, and any objects that were deleted in the S3 bucket.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/older-deployment-types.html#legacy-auto-import-from-s3"> Automatically import updates from your S3 bucket</a>.</p> <note> <p>This parameter is not supported for file systems with a data repository association.</p> </note>',
          }),
      )
      .exactOptional(),
    PerUnitStorageThroughput: z
      .intersection(
        PerUnitStorageThroughputSchema,
        z
          .any()
          .meta({
            description:
              '<p>Required with <code>PERSISTENT_1</code> and <code>PERSISTENT_2</code> deployment types, provisions the amount of read and write throughput for each 1 tebibyte (TiB) of file system storage capacity, in MB/s/TiB. File system throughput capacity is calculated by multiplying ﬁle system storage capacity (TiB) by the <code>PerUnitStorageThroughput</code> (MB/s/TiB). For a 2.4-TiB ﬁle system, provisioning 50 MB/s/TiB of <code>PerUnitStorageThroughput</code> yields 120 MB/s of ﬁle system throughput. You pay for the amount of throughput that you provision. </p> <p>Valid values:</p> <ul> <li> <p>For <code>PERSISTENT_1</code> SSD storage: 50, 100, 200 MB/s/TiB.</p> </li> <li> <p>For <code>PERSISTENT_1</code> HDD storage: 12, 40 MB/s/TiB.</p> </li> <li> <p>For <code>PERSISTENT_2</code> SSD storage: 125, 250, 500, 1000 MB/s/TiB.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    DailyAutomaticBackupStartTime: DailyTimeSchema.exactOptional(),
    AutomaticBackupRetentionDays: AutomaticBackupRetentionDaysSchema.exactOptional(),
    CopyTagsToBackups: z
      .intersection(
        FlagSchema,
        z
          .any()
          .meta({
            description:
              '<p>(Optional) Not available for use with file systems that are linked to a data repository. A boolean flag indicating whether tags for the file system should be copied to backups. The default value is false. If <code>CopyTagsToBackups</code> is set to true, all file system tags are copied to all automatic and user-initiated backups when the user doesn\'t specify any backup-specific tags. If <code>CopyTagsToBackups</code> is set to true and you specify one or more backup tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the file system, regardless of this value.</p> <p>(Default = <code>false</code>)</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/using-backups-fsx.html"> Working with backups</a> in the <i>Amazon FSx for Lustre User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    DriveCacheType: z
      .intersection(
        DriveCacheTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of drive cache used by <code>PERSISTENT_1</code> file systems that are provisioned with HDD storage devices. This parameter is required when storage type is HDD. Set this property to <code>READ</code> to improve the performance for frequently accessed files by caching up to 20% of the total storage capacity of the file system.</p> <p>This parameter is required when <code>StorageType</code> is set to <code>HDD</code>.</p>',
          }),
      )
      .exactOptional(),
    DataCompressionType: z
      .intersection(
        DataCompressionTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Sets the data compression configuration for the file system. <code>DataCompressionType</code> can have the following values:</p> <ul> <li> <p> <code>NONE</code> - (Default) Data compression is turned off when the file system is created.</p> </li> <li> <p> <code>LZ4</code> - Data compression is turned on with the LZ4 algorithm.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/data-compression.html">Lustre data compression</a> in the <i>Amazon FSx for Lustre User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    LogConfiguration: z
      .intersection(
        LustreLogCreateConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The Lustre logging configuration used when creating an Amazon FSx for Lustre file system. When logging is enabled, Lustre logs error and warning events for data repositories associated with your file system to Amazon CloudWatch Logs.',
          }),
      )
      .exactOptional(),
    RootSquashConfiguration: z
      .intersection(
        LustreRootSquashConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The Lustre root squash configuration used when creating an Amazon FSx for Lustre file system. When enabled, root squash restricts root-level access from clients that try to access your file system as a root user.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The Lustre configuration for the file system being created.</p> <note> <p>The following parameters are not supported for file systems with a data repository association created with .</p> <ul> <li> <p> <code>AutoImportPolicy</code> </p> </li> <li> <p> <code>ExportPath</code> </p> </li> <li> <p> <code>ImportedChunkSize</code> </p> </li> <li> <p> <code>ImportPath</code> </p> </li> </ul> </note>',
  })

export type CreateFileSystemLustreConfiguration = z.infer<
  typeof CreateFileSystemLustreConfigurationSchema
>

export const AdminPasswordSchema = z
  .string()
  .regex(/^[^\u0000\u0085\u2028\u2029\r\n]{8,50}$/)
  .min(8)
  .max(50)

export type AdminPassword = z.infer<typeof AdminPasswordSchema>

export const CreateFileSystemOntapConfigurationSchema = z
  .object({
    AutomaticBackupRetentionDays: AutomaticBackupRetentionDaysSchema.exactOptional(),
    DailyAutomaticBackupStartTime: DailyTimeSchema.exactOptional(),
    DeploymentType: z.intersection(
      OntapDeploymentTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the FSx for ONTAP file system deployment type to use in creating the file system. </p> <ul> <li> <p> <code>MULTI_AZ_1</code> - (Default) A high availability file system configured for Multi-AZ redundancy to tolerate temporary Availability Zone (AZ) unavailability. </p> </li> <li> <p> <code>SINGLE_AZ_1</code> - A file system configured for Single-AZ redundancy.</p> </li> </ul> <p>For information about the use cases for Multi-AZ and Single-AZ deployments, refer to <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/high-availability-AZ.html">Choosing a file system deployment type</a>. </p>',
        }),
    ),
    EndpointIpAddressRange: z
      .intersection(
        IpAddressRangeSchema,
        z
          .any()
          .meta({
            description:
              "(Multi-AZ only) Specifies the IP address range in which the endpoints to access your file system will be created. By default in the Amazon FSx API, Amazon FSx selects an unused IP address range for you from the 198.19.* range. By default in the Amazon FSx console, Amazon FSx chooses the last 64 IP addresses from the VPC’s primary CIDR range to use as the endpoint IP address range for the file system. You can have overlapping endpoint IP addresses for file systems deployed in the same VPC/route tables, as long as they don't overlap with any subnet.",
          }),
      )
      .exactOptional(),
    FsxAdminPassword: z
      .intersection(
        AdminPasswordSchema,
        z
          .any()
          .meta({
            description:
              'The ONTAP administrative password for the <code>fsxadmin</code> user with which you administer your file system using the NetApp ONTAP CLI and REST API.',
          }),
      )
      .exactOptional(),
    DiskIopsConfiguration: z
      .intersection(
        DiskIopsConfigurationSchema,
        z
          .any()
          .meta({ description: 'The SSD IOPS configuration for the FSx for ONTAP file system.' }),
      )
      .exactOptional(),
    PreferredSubnetId: z
      .intersection(
        SubnetIdSchema,
        z
          .any()
          .meta({
            description:
              'Required when <code>DeploymentType</code> is set to <code>MULTI_AZ_1</code>. This specifies the subnet in which you want the preferred file server to be located.',
          }),
      )
      .exactOptional(),
    RouteTableIds: z
      .intersection(
        RouteTableIdsSchema,
        z
          .any()
          .meta({
            description:
              "(Multi-AZ only) Specifies the virtual private cloud (VPC) route tables in which your file system's endpoints will be created. You should specify all VPC route tables associated with the subnets in which your clients are located. By default, Amazon FSx selects your VPC's default route table.",
          }),
      )
      .exactOptional(),
    ThroughputCapacity: z.intersection(
      MegabytesPerSecondSchema,
      z
        .any()
        .meta({
          description:
            "Sets the throughput capacity for the file system that you're creating. Valid values are 128, 256, 512, 1024, 2048, and 4096 MBps.",
        }),
    ),
    WeeklyMaintenanceStartTime: WeeklyTimeSchema.exactOptional(),
  })
  .meta({
    description:
      'The ONTAP configuration properties of the FSx for ONTAP file system that you are creating.',
  })

export type CreateFileSystemOntapConfiguration = z.infer<
  typeof CreateFileSystemOntapConfigurationSchema
>

export const OpenZFSCreateRootVolumeConfigurationSchema = z
  .object({
    RecordSizeKiB: z
      .intersection(
        IntegerRecordSizeKiBSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the record size of an OpenZFS root volume, in kibibytes (KiB). Valid values are 4, 8, 16, 32, 64, 128, 256, 512, or 1024 KiB. The default is 128 KiB. Most workloads should use the default record size. Database workflows can benefit from a smaller record size, while streaming workflows can benefit from a larger record size. For additional guidance on setting a custom record size, see <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/performance.html#performance-tips-zfs"> Tips for maximizing performance</a> in the <i>Amazon FSx for OpenZFS User Guide</i>.',
          }),
      )
      .exactOptional(),
    DataCompressionType: z
      .intersection(
        OpenZFSDataCompressionTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies the method used to compress the data on the volume. The compression type is <code>NONE</code> by default.</p> <ul> <li> <p> <code>NONE</code> - Doesn't compress the data on the volume. <code>NONE</code> is the default.</p> </li> <li> <p> <code>ZSTD</code> - Compresses the data in the volume using the Zstandard (ZSTD) compression algorithm. Compared to LZ4, Z-Standard provides a better compression ratio to minimize on-disk storage utilization.</p> </li> <li> <p> <code>LZ4</code> - Compresses the data in the volume using the LZ4 compression algorithm. Compared to Z-Standard, LZ4 is less compute-intensive and delivers higher write throughput speeds.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    NfsExports: z
      .intersection(
        OpenZFSNfsExportsSchema,
        z.any().meta({ description: 'The configuration object for mounting a file system.' }),
      )
      .exactOptional(),
    UserAndGroupQuotas: z
      .intersection(
        OpenZFSUserAndGroupQuotasSchema,
        z
          .any()
          .meta({
            description:
              'An object specifying how much storage users or groups can use on the volume.',
          }),
      )
      .exactOptional(),
    CopyTagsToSnapshots: z
      .intersection(
        FlagSchema,
        z
          .any()
          .meta({
            description:
              "A Boolean value indicating whether tags for the volume should be copied to snapshots of the volume. This value defaults to <code>false</code>. If it's set to <code>true</code>, all tags for the volume are copied to snapshots where the user doesn't specify tags. If this value is <code>true</code> and you specify one or more tags, only the specified tags are copied to snapshots. If you specify one or more tags when creating the snapshot, no tags are copied from the volume, regardless of this value. ",
          }),
      )
      .exactOptional(),
    ReadOnly: z
      .intersection(
        ReadOnlySchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value indicating whether the volume is read-only. Setting this value to <code>true</code> can be useful after you have completed changes to a volume and no longer want changes to occur. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of an Amazon FSx for OpenZFS root volume.' })

export type OpenZFSCreateRootVolumeConfiguration = z.infer<
  typeof OpenZFSCreateRootVolumeConfigurationSchema
>

export const CreateFileSystemOpenZFSConfigurationSchema = z
  .object({
    AutomaticBackupRetentionDays: AutomaticBackupRetentionDaysSchema.exactOptional(),
    CopyTagsToBackups: z
      .intersection(
        FlagSchema,
        z
          .any()
          .meta({
            description:
              "A Boolean value indicating whether tags for the file system should be copied to backups. This value defaults to <code>false</code>. If it's set to <code>true</code>, all tags for the file system are copied to all automatic and user-initiated backups where the user doesn't specify tags. If this value is <code>true</code>, and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the file system, regardless of this value.",
          }),
      )
      .exactOptional(),
    CopyTagsToVolumes: z
      .intersection(
        FlagSchema,
        z
          .any()
          .meta({
            description:
              "A Boolean value indicating whether tags for the file system should be copied to volumes. This value defaults to <code>false</code>. If it's set to <code>true</code>, all tags for the file system are copied to volumes where the user doesn't specify tags. If this value is <code>true</code>, and you specify one or more tags, only the specified tags are copied to volumes. If you specify one or more tags when creating the volume, no tags are copied from the file system, regardless of this value.",
          }),
      )
      .exactOptional(),
    DailyAutomaticBackupStartTime: DailyTimeSchema.exactOptional(),
    DeploymentType: z.intersection(
      OpenZFSDeploymentTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the file system deployment type. Single AZ deployment types are configured for redundancy within a single Availability Zone in an Amazon Web Services Region . Valid values are the following:</p> <ul> <li> <p> <code>SINGLE_AZ_1</code>- (Default) Creates file systems with throughput capacities of 64 - 4,096 MB/s. <code>Single_AZ_1</code> is available in all Amazon Web Services Regions where Amazon FSx for OpenZFS is available, except US West (Oregon).</p> </li> <li> <p> <code>SINGLE_AZ_2</code>- Creates file systems with throughput capacities of 160 - 10,240 MB/s using an NVMe L2ARC cache. <code>Single_AZ_2</code> is available only in the US East (N. Virginia), US East (Ohio), US West (Oregon), and Europe (Ireland) Amazon Web Services Regions.</p> </li> </ul> <p>For more information, see: <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/availability-durability.html#available-aws-regions">Deployment type availability</a> and <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/performance.html#zfs-fs-performance">File system performance</a> in the <i>Amazon FSx for OpenZFS User Guide</i>.</p>',
        }),
    ),
    ThroughputCapacity: z.intersection(
      MegabytesPerSecondSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the throughput of an Amazon FSx for OpenZFS file system, measured in megabytes per second (MB/s). Valid values depend on the DeploymentType you choose, as follows:</p> <ul> <li> <p>For <code>SINGLE_AZ_1</code>, valid values are 64, 128, 256, 512, 1024, 2048, 3072, or 4096 MB/s.</p> </li> <li> <p>For <code>SINGLE_AZ_2</code>, valid values are 160, 320, 640, 1280, 2560, 3840, 5120, 7680, or 10240 MB/s.</p> </li> </ul> <p>You pay for additional throughput capacity that you provision.</p>',
        }),
    ),
    WeeklyMaintenanceStartTime: WeeklyTimeSchema.exactOptional(),
    DiskIopsConfiguration: DiskIopsConfigurationSchema.exactOptional(),
    RootVolumeConfiguration: z
      .intersection(
        OpenZFSCreateRootVolumeConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration Amazon FSx uses when creating the root value of the Amazon FSx for OpenZFS file system. All volumes are children of the root volume. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The Amazon FSx for OpenZFS configuration properties for the file system that you are creating.',
  })

export type CreateFileSystemOpenZFSConfiguration = z.infer<
  typeof CreateFileSystemOpenZFSConfigurationSchema
>

export const CreateFileSystemRequestSchema = z
  .object({
    ClientRequestToken: z
      .intersection(
        ClientRequestTokenSchema,
        z
          .any()
          .meta({
            description:
              'A string of up to 63 ASCII characters that Amazon FSx uses to ensure idempotent creation. This string is automatically filled on your behalf when you use the Command Line Interface (CLI) or an Amazon Web Services SDK.',
          }),
      )
      .exactOptional(),
    FileSystemType: z.intersection(
      FileSystemTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of Amazon FSx file system to create. Valid values are <code>WINDOWS</code>, <code>LUSTRE</code>, <code>ONTAP</code>, and <code>OPENZFS</code>.',
        }),
    ),
    StorageCapacity: z.intersection(
      StorageCapacitySchema,
      z
        .any()
        .meta({
          description:
            "<p>Sets the storage capacity of the file system that you're creating, in gibibytes (GiB).</p> <p> <b>FSx for Lustre file systems</b> - The amount of storage capacity that you can configure depends on the value that you set for <code>StorageType</code> and the Lustre <code>DeploymentType</code>, as follows:</p> <ul> <li> <p>For <code>SCRATCH_2</code>, <code>PERSISTENT_2</code> and <code>PERSISTENT_1</code> deployment types using SSD storage type, the valid values are 1200 GiB, 2400 GiB, and increments of 2400 GiB.</p> </li> <li> <p>For <code>PERSISTENT_1</code> HDD file systems, valid values are increments of 6000 GiB for 12 MB/s/TiB file systems and increments of 1800 GiB for 40 MB/s/TiB file systems.</p> </li> <li> <p>For <code>SCRATCH_1</code> deployment type, valid values are 1200 GiB, 2400 GiB, and increments of 3600 GiB.</p> </li> </ul> <p> <b>FSx for ONTAP file systems</b> - The amount of storage capacity that you can configure is from 1024 GiB up to 196,608 GiB (192 TiB).</p> <p> <b>FSx for OpenZFS file systems</b> - The amount of storage capacity that you can configure is from 64 GiB up to 524,288 GiB (512 TiB).</p> <p> <b>FSx for Windows File Server file systems</b> - The amount of storage capacity that you can configure depends on the value that you set for <code>StorageType</code> as follows:</p> <ul> <li> <p>For SSD storage, valid values are 32 GiB-65,536 GiB (64 TiB).</p> </li> <li> <p>For HDD storage, valid values are 2000 GiB-65,536 GiB (64 TiB).</p> </li> </ul>",
        }),
    ),
    StorageType: z
      .intersection(
        StorageTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Sets the storage type for the file system that you\'re creating. Valid values are <code>SSD</code> and <code>HDD</code>.</p> <ul> <li> <p>Set to <code>SSD</code> to use solid state drive storage. SSD is supported on all Windows, Lustre, ONTAP, and OpenZFS deployment types.</p> </li> <li> <p>Set to <code>HDD</code> to use hard disk drive storage. HDD is supported on <code>SINGLE_AZ_2</code> and <code>MULTI_AZ_1</code> Windows file system deployment types, and on <code>PERSISTENT_1</code> Lustre file system deployment types. </p> </li> </ul> <p>Default value is <code>SSD</code>. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/optimize-fsx-costs.html#storage-type-options"> Storage type options</a> in the <i>FSx for Windows File Server User Guide</i> and <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/what-is.html#storage-options">Multiple storage options</a> in the <i>FSx for Lustre User Guide</i>. </p>',
          }),
      )
      .exactOptional(),
    SubnetIds: z.intersection(
      SubnetIdsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the IDs of the subnets that the file system will be accessible from. For Windows and ONTAP <code>MULTI_AZ_1</code> deployment types,provide exactly two subnet IDs, one for the preferred file server and one for the standby file server. You specify one of these subnets as the preferred subnet using the <code>WindowsConfiguration &gt; PreferredSubnetID</code> or <code>OntapConfiguration &gt; PreferredSubnetID</code> properties. For more information about Multi-AZ file system configuration, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/high-availability-multiAZ.html"> Availability and durability: Single-AZ and Multi-AZ file systems</a> in the <i>Amazon FSx for Windows User Guide</i> and <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/high-availability-multiAZ.html"> Availability and durability</a> in the <i>Amazon FSx for ONTAP User Guide</i>.</p> <p>For Windows <code>SINGLE_AZ_1</code> and <code>SINGLE_AZ_2</code> and all Lustre deployment types, provide exactly one subnet ID. The file server is launched in that subnet\'s Availability Zone.</p>',
        }),
    ),
    SecurityGroupIds: z
      .intersection(
        SecurityGroupIdsSchema,
        z
          .any()
          .meta({
            description:
              "A list of IDs specifying the security groups to apply to all network interfaces created for file system access. This list isn't returned in later requests to describe the file system.",
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              "The tags to apply to the file system that's being created. The key value of the <code>Name</code> tag appears in the console as the file system name.",
          }),
      )
      .exactOptional(),
    KmsKeyId: KmsKeyIdSchema.exactOptional(),
    WindowsConfiguration: z
      .intersection(
        CreateFileSystemWindowsConfigurationSchema,
        z
          .any()
          .meta({
            description:
              "The Microsoft Windows configuration for the file system that's being created. ",
          }),
      )
      .exactOptional(),
    LustreConfiguration: CreateFileSystemLustreConfigurationSchema.exactOptional(),
    OntapConfiguration: CreateFileSystemOntapConfigurationSchema.exactOptional(),
    FileSystemTypeVersion: z
      .intersection(
        FileSystemTypeVersionSchema,
        z
          .any()
          .meta({
            description:
              "<p>(Optional) For FSx for Lustre file systems, sets the Lustre version for the file system that you're creating. Valid values are <code>2.10</code> and <code>2.12</code>:</p> <ul> <li> <p>2.10 is supported by the Scratch and Persistent_1 Lustre deployment types.</p> </li> <li> <p>2.12 is supported by all Lustre deployment types. <code>2.12</code> is required when setting FSx for Lustre <code>DeploymentType</code> to <code>PERSISTENT_2</code>.</p> </li> </ul> <p>Default value = <code>2.10</code>, except when <code>DeploymentType</code> is set to <code>PERSISTENT_2</code>, then the default is <code>2.12</code>.</p> <note> <p>If you set <code>FileSystemTypeVersion</code> to <code>2.10</code> for a <code>PERSISTENT_2</code> Lustre deployment type, the <code>CreateFileSystem</code> operation fails.</p> </note>",
          }),
      )
      .exactOptional(),
    OpenZFSConfiguration: z
      .intersection(
        CreateFileSystemOpenZFSConfigurationSchema,
        z
          .any()
          .meta({
            description: "The OpenZFS configuration for the file system that's being created.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The request object used to create a new Amazon FSx file system.' })

export type CreateFileSystemRequest = z.infer<typeof CreateFileSystemRequestSchema>

export const ActiveDirectoryErrorSchema = z.any()

export type ActiveDirectoryError = z.infer<typeof ActiveDirectoryErrorSchema>

export const InvalidImportPathSchema = z.any()

export type InvalidImportPath = z.infer<typeof InvalidImportPathSchema>

export const InvalidExportPathSchema = z.any()

export type InvalidExportPath = z.infer<typeof InvalidExportPathSchema>

export const MissingFileSystemConfigurationSchema = z.any()

export type MissingFileSystemConfiguration = z.infer<typeof MissingFileSystemConfigurationSchema>

export const CreateFileSystemFromBackupResponseSchema = z
  .object({
    FileSystem: z
      .intersection(
        FileSystemSchema,
        z.any().meta({ description: 'A description of the file system.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type CreateFileSystemFromBackupResponse = z.infer<
  typeof CreateFileSystemFromBackupResponseSchema
>

export const CreateFileSystemFromBackupRequestSchema = z
  .object({
    BackupId: BackupIdSchema,
    ClientRequestToken: z
      .intersection(
        ClientRequestTokenSchema,
        z
          .any()
          .meta({
            description:
              'A string of up to 63 ASCII characters that Amazon FSx uses to ensure idempotent creation. This string is automatically filled on your behalf when you use the Command Line Interface (CLI) or an Amazon Web Services SDK.',
          }),
      )
      .exactOptional(),
    SubnetIds: z.intersection(
      SubnetIdsSchema,
      z
        .any()
        .meta({
          description:
            "<p>Specifies the IDs of the subnets that the file system will be accessible from. For Windows <code>MULTI_AZ_1</code> file system deployment types, provide exactly two subnet IDs, one for the preferred file server and one for the standby file server. You specify one of these subnets as the preferred subnet using the <code>WindowsConfiguration &gt; PreferredSubnetID</code> property.</p> <p>Windows <code>SINGLE_AZ_1</code> and <code>SINGLE_AZ_2</code> file system deployment types, Lustre file systems, and OpenZFS file systems provide exactly one subnet ID. The file server is launched in that subnet's Availability Zone.</p>",
        }),
    ),
    SecurityGroupIds: z
      .intersection(
        SecurityGroupIdsSchema,
        z
          .any()
          .meta({
            description:
              "A list of IDs for the security groups that apply to the specified network interfaces created for file system access. These security groups apply to all network interfaces. This value isn't returned in later <code>DescribeFileSystem</code> requests.",
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'The tags to be applied to the file system at file system creation. The key value of the <code>Name</code> tag appears in the console as the file system name.',
          }),
      )
      .exactOptional(),
    WindowsConfiguration: z
      .intersection(
        CreateFileSystemWindowsConfigurationSchema,
        z.any().meta({ description: 'The configuration for this Microsoft Windows file system.' }),
      )
      .exactOptional(),
    LustreConfiguration: CreateFileSystemLustreConfigurationSchema.exactOptional(),
    StorageType: z
      .intersection(
        StorageTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>Sets the storage type for the Windows or OpenZFS file system that you're creating from a backup. Valid values are <code>SSD</code> and <code>HDD</code>.</p> <ul> <li> <p>Set to <code>SSD</code> to use solid state drive storage. SSD is supported on all Windows and OpenZFS deployment types.</p> </li> <li> <p>Set to <code>HDD</code> to use hard disk drive storage. HDD is supported on <code>SINGLE_AZ_2</code> and <code>MULTI_AZ_1</code> FSx for Windows File Server file system deployment types.</p> </li> </ul> <p> The default value is <code>SSD</code>. </p> <note> <p>HDD and SSD storage types have different minimum storage capacity requirements. A restored file system's storage capacity is tied to the file system that was backed up. You can create a file system that uses HDD storage from a backup of a file system that used SSD storage if the original SSD file system had a storage capacity of at least 2000 GiB.</p> </note>",
          }),
      )
      .exactOptional(),
    KmsKeyId: KmsKeyIdSchema.exactOptional(),
    FileSystemTypeVersion: z
      .intersection(
        FileSystemTypeVersionSchema,
        z
          .any()
          .meta({
            description:
              "<p>Sets the version for the Amazon FSx for Lustre file system that you're creating from a backup. Valid values are <code>2.10</code> and <code>2.12</code>.</p> <p>You don't need to specify <code>FileSystemTypeVersion</code> because it will be applied using the backup's <code>FileSystemTypeVersion</code> setting. If you choose to specify <code>FileSystemTypeVersion</code> when creating from backup, the value must match the backup's <code>FileSystemTypeVersion</code> setting.</p>",
          }),
      )
      .exactOptional(),
    OpenZFSConfiguration: z
      .intersection(
        CreateFileSystemOpenZFSConfigurationSchema,
        z
          .any()
          .meta({
            description: "The OpenZFS configuration for the file system that's being created. ",
          }),
      )
      .exactOptional(),
    StorageCapacity: z
      .intersection(
        StorageCapacitySchema,
        z
          .any()
          .meta({
            description:
              "<p>Sets the storage capacity of the OpenZFS file system that you're creating from a backup, in gibibytes (GiB). Valid values are from 64 GiB up to 524,288 GiB (512 TiB). However, the value that you specify must be equal to or greater than the backup's storage capacity value. If you don't use the <code>StorageCapacity</code> parameter, the default is the backup's <code>StorageCapacity</code> value.</p> <p>If used to create a file system other than OpenZFS, you must provide a value that matches the backup's <code>StorageCapacity</code> value. If you provide any other value, Amazon FSx responds with a 400 Bad Request. </p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The request object for the <code>CreateFileSystemFromBackup</code> operation.',
  })

export type CreateFileSystemFromBackupRequest = z.infer<
  typeof CreateFileSystemFromBackupRequestSchema
>

export const CreateSnapshotResponseSchema = z.object({
  Snapshot: z
    .intersection(SnapshotSchema, z.any().meta({ description: 'A description of the snapshot.' }))
    .exactOptional(),
})

export type CreateSnapshotResponse = z.infer<typeof CreateSnapshotResponseSchema>

export const CreateSnapshotRequestSchema = z.object({
  ClientRequestToken: ClientRequestTokenSchema.exactOptional(),
  Name: z.intersection(
    SnapshotNameSchema,
    z.any().meta({ description: 'The name of the snapshot. ' }),
  ),
  VolumeId: z.intersection(
    VolumeIdSchema,
    z.any().meta({ description: 'The ID of the volume that you are taking a snapshot of.' }),
  ),
  Tags: TagsSchema.exactOptional(),
})

export type CreateSnapshotRequest = z.infer<typeof CreateSnapshotRequestSchema>

export const NetBiosAliasSchema = z
  .string()
  .regex(/^[^\u0000\u0085\u2028\u2029\r\n]{1,255}$/)
  .min(1)
  .max(15)

export type NetBiosAlias = z.infer<typeof NetBiosAliasSchema>

export const SvmActiveDirectoryConfigurationSchema = z
  .object({
    NetBiosName: z
      .intersection(
        NetBiosAliasSchema,
        z
          .any()
          .meta({
            description:
              'The NetBIOS name of the Active Directory computer object that is joined to your SVM.',
          }),
      )
      .exactOptional(),
    SelfManagedActiveDirectoryConfiguration:
      SelfManagedActiveDirectoryAttributesSchema.exactOptional(),
  })
  .meta({
    description:
      'Describes the configuration of the Microsoft Active Directory (AD) directory to which the Amazon FSx for ONTAP storage virtual machine (SVM) is joined. Pleae note, account credentials are not returned in the response payload.',
  })

export type SvmActiveDirectoryConfiguration = z.infer<typeof SvmActiveDirectoryConfigurationSchema>

export const SvmEndpointSchema = z
  .object({
    DNSName: DNSNameSchema.exactOptional(),
    IpAddresses: z
      .intersection(
        OntapEndpointIpAddressesSchema,
        z.any().meta({ description: "The SVM endpoint's IP addresses." }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An Amazon FSx for NetApp ONTAP storage virtual machine (SVM) has four endpoints that are used to access data or to manage the SVM using the NetApp ONTAP CLI, REST API, or NetApp CloudManager. They are the <code>Iscsi</code>, <code>Management</code>, <code>Nfs</code>, and <code>Smb</code> endpoints.',
  })

export type SvmEndpoint = z.infer<typeof SvmEndpointSchema>

export const SvmEndpointsSchema = z
  .object({
    Iscsi: z
      .intersection(
        SvmEndpointSchema,
        z
          .any()
          .meta({
            description:
              'An endpoint for connecting using the Internet Small Computer Systems Interface (iSCSI) protocol.',
          }),
      )
      .exactOptional(),
    Management: z
      .intersection(
        SvmEndpointSchema,
        z
          .any()
          .meta({
            description:
              'An endpoint for managing SVMs using the NetApp ONTAP CLI, NetApp ONTAP API, or NetApp CloudManager.',
          }),
      )
      .exactOptional(),
    Nfs: z
      .intersection(
        SvmEndpointSchema,
        z
          .any()
          .meta({
            description: 'An endpoint for connecting using the Network File System (NFS) protocol.',
          }),
      )
      .exactOptional(),
    Smb: z
      .intersection(
        SvmEndpointSchema,
        z
          .any()
          .meta({
            description:
              'An endpoint for connecting using the Server Message Block (SMB) protocol.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An Amazon FSx for NetApp ONTAP storage virtual machine (SVM) has the following endpoints that are used to access data or to manage the SVM using the NetApp ONTAP CLI, REST API, or NetApp CloudManager.',
  })

export type SvmEndpoints = z.infer<typeof SvmEndpointsSchema>

export const StorageVirtualMachineLifecycleSchema = z.enum([
  'CREATED',
  'CREATING',
  'DELETING',
  'FAILED',
  'MISCONFIGURED',
  'PENDING',
])

export type StorageVirtualMachineLifecycle = z.infer<typeof StorageVirtualMachineLifecycleSchema>

export const StorageVirtualMachineNameSchema = z
  .string()
  .regex(/^[^\u0000\u0085\u2028\u2029\r\n]{1,47}$/)
  .min(1)
  .max(47)

export type StorageVirtualMachineName = z.infer<typeof StorageVirtualMachineNameSchema>

export const StorageVirtualMachineSubtypeSchema = z.enum([
  'DEFAULT',
  'DP_DESTINATION',
  'SYNC_DESTINATION',
  'SYNC_SOURCE',
])

export type StorageVirtualMachineSubtype = z.infer<typeof StorageVirtualMachineSubtypeSchema>

export const StorageVirtualMachineRootVolumeSecurityStyleSchema = z.enum(['UNIX', 'NTFS', 'MIXED'])

export type StorageVirtualMachineRootVolumeSecurityStyle = z.infer<
  typeof StorageVirtualMachineRootVolumeSecurityStyleSchema
>

export const StorageVirtualMachineSchema = z
  .object({
    ActiveDirectoryConfiguration: z
      .intersection(
        SvmActiveDirectoryConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Describes the Microsoft Active Directory configuration to which the SVM is joined, if applicable.',
          }),
      )
      .exactOptional(),
    CreationTime: CreationTimeSchema.exactOptional(),
    Endpoints: z
      .intersection(
        SvmEndpointsSchema,
        z
          .any()
          .meta({
            description:
              'The endpoints that are used to access data or to manage the SVM using the NetApp ONTAP CLI, REST API, or NetApp CloudManager. They are the <code>Iscsi</code>, <code>Management</code>, <code>Nfs</code>, and <code>Smb</code> endpoints.',
          }),
      )
      .exactOptional(),
    FileSystemId: FileSystemIdSchema.exactOptional(),
    Lifecycle: z
      .intersection(
        StorageVirtualMachineLifecycleSchema,
        z
          .any()
          .meta({
            description:
              "<p>Describes the SVM's lifecycle status.</p> <ul> <li> <p> <code>CREATED</code> - The SVM is fully available for use.</p> </li> <li> <p> <code>CREATING</code> - Amazon FSx is creating the new SVM.</p> </li> <li> <p> <code>DELETING</code> - Amazon FSx is deleting an existing SVM.</p> </li> <li> <p> <code>FAILED</code> - Amazon FSx was unable to create the SVM.</p> </li> <li> <p> <code>MISCONFIGURED</code> - The SVM is in a failed but recoverable state.</p> </li> <li> <p> <code>PENDING</code> - Amazon FSx has not started creating the SVM.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StorageVirtualMachineNameSchema,
        z.any().meta({ description: 'The name of the SVM, if provisioned.' }),
      )
      .exactOptional(),
    ResourceARN: ResourceARNSchema.exactOptional(),
    StorageVirtualMachineId: z
      .intersection(
        StorageVirtualMachineIdSchema,
        z.any().meta({ description: "The SVM's system generated unique ID." }),
      )
      .exactOptional(),
    Subtype: z
      .intersection(
        StorageVirtualMachineSubtypeSchema,
        z.any().meta({ description: "Describes the SVM's subtype." }),
      )
      .exactOptional(),
    UUID: z
      .intersection(
        UUIDSchema,
        z.any().meta({ description: "The SVM's UUID (universally unique identifier)." }),
      )
      .exactOptional(),
    Tags: TagsSchema.exactOptional(),
    LifecycleTransitionReason: z
      .intersection(
        LifecycleTransitionReasonSchema,
        z.any().meta({ description: 'Describes why the SVM lifecycle state changed.' }),
      )
      .exactOptional(),
    RootVolumeSecurityStyle: z
      .intersection(
        StorageVirtualMachineRootVolumeSecurityStyleSchema,
        z.any().meta({ description: 'The security style of the root volume of the SVM.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the Amazon FSx for NetApp ONTAP storage virtual machine (SVM) configuration.',
  })

export type StorageVirtualMachine = z.infer<typeof StorageVirtualMachineSchema>

export const CreateStorageVirtualMachineResponseSchema = z.object({
  StorageVirtualMachine: z
    .intersection(
      StorageVirtualMachineSchema,
      z
        .any()
        .meta({
          description:
            'Returned after a successful <code>CreateStorageVirtualMachine</code> operation; describes the SVM just created.',
        }),
    )
    .exactOptional(),
})

export type CreateStorageVirtualMachineResponse = z.infer<
  typeof CreateStorageVirtualMachineResponseSchema
>

export const CreateSvmActiveDirectoryConfigurationSchema = z
  .object({
    NetBiosName: z.intersection(
      NetBiosAliasSchema,
      z
        .any()
        .meta({
          description:
            'The NetBIOS name of the Active Directory computer object that will be created for your SVM.',
        }),
    ),
    SelfManagedActiveDirectoryConfiguration:
      SelfManagedActiveDirectoryConfigurationSchema.exactOptional(),
  })
  .meta({
    description:
      'The configuration that Amazon FSx uses to join the ONTAP storage virtual machine (SVM) to your self-managed (including on-premises) Microsoft Active Directory (AD) directory.',
  })

export type CreateSvmActiveDirectoryConfiguration = z.infer<
  typeof CreateSvmActiveDirectoryConfigurationSchema
>

export const CreateStorageVirtualMachineRequestSchema = z.object({
  ActiveDirectoryConfiguration: z
    .intersection(
      CreateSvmActiveDirectoryConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Describes the self-managed Microsoft Active Directory to which you want to join the SVM. Joining an Active Directory provides user authentication and access control for SMB clients, including Microsoft Windows and macOS client accessing the file system.',
        }),
    )
    .exactOptional(),
  ClientRequestToken: ClientRequestTokenSchema.exactOptional(),
  FileSystemId: FileSystemIdSchema,
  Name: z.intersection(
    StorageVirtualMachineNameSchema,
    z.any().meta({ description: 'The name of the SVM.' }),
  ),
  SvmAdminPassword: z
    .intersection(
      AdminPasswordSchema,
      z
        .any()
        .meta({
          description:
            "The password to use when managing the SVM using the NetApp ONTAP CLI or REST API. If you do not specify a password, you can still use the file system's <code>fsxadmin</code> user to manage the SVM.",
        }),
    )
    .exactOptional(),
  Tags: TagsSchema.exactOptional(),
  RootVolumeSecurityStyle: z
    .intersection(
      StorageVirtualMachineRootVolumeSecurityStyleSchema,
      z
        .any()
        .meta({
          description:
            '<p>The security style of the root volume of the SVM. Specify one of the following values:</p> <ul> <li> <p> <code>UNIX</code> if the file system is managed by a UNIX administrator, the majority of users are NFS clients, and an application accessing the data uses a UNIX user as the service account.</p> </li> <li> <p> <code>NTFS</code> if the file system is managed by a Windows administrator, the majority of users are SMB clients, and an application accessing the data uses a Windows user as the service account.</p> </li> <li> <p> <code>MIXED</code> if the file system is managed by both UNIX and Windows administrators and users consist of both NFS and SMB clients.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
})

export type CreateStorageVirtualMachineRequest = z.infer<
  typeof CreateStorageVirtualMachineRequestSchema
>

export const CreateVolumeResponseSchema = z.object({
  Volume: z
    .intersection(
      VolumeSchema,
      z
        .any()
        .meta({
          description:
            'Returned after a successful <code>CreateVolume</code> API operation, describing the volume just created.',
        }),
    )
    .exactOptional(),
})

export type CreateVolumeResponse = z.infer<typeof CreateVolumeResponseSchema>

export const InputOntapVolumeTypeSchema = z.enum(['RW', 'DP'])

export type InputOntapVolumeType = z.infer<typeof InputOntapVolumeTypeSchema>

export const CreateOntapVolumeConfigurationSchema = z
  .object({
    JunctionPath: z
      .intersection(
        JunctionPathSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the location in the SVM's namespace where the volume is mounted. This parameter is required. The <code>JunctionPath</code> must have a leading forward slash, such as <code>/vol3</code>.",
          }),
      )
      .exactOptional(),
    SecurityStyle: z
      .intersection(
        SecurityStyleSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the security style for the volume. If a volume\'s security style is not specified, it is automatically set to the root volume\'s security style. The security style determines the type of permissions that FSx for ONTAP uses to control data access. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/managing-volumes.html#volume-security-style">Volume security style</a> in the <i>Amazon FSx for NetApp ONTAP User Guide</i>. Specify one of the following values:</p> <ul> <li> <p> <code>UNIX</code> if the file system is managed by a UNIX administrator, the majority of users are NFS clients, and an application accessing the data uses a UNIX user as the service account. </p> </li> <li> <p> <code>NTFS</code> if the file system is managed by a Windows administrator, the majority of users are SMB clients, and an application accessing the data uses a Windows user as the service account.</p> </li> <li> <p> <code>MIXED</code> if the file system is managed by both UNIX and Windows administrators and users consist of both NFS and SMB clients.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    SizeInMegabytes: z.intersection(
      VolumeCapacitySchema,
      z
        .any()
        .meta({
          description:
            'Specifies the size of the volume, in megabytes (MB), that you are creating. Provide any whole number in the range of 20–104857600 to specify the size of the volume.',
        }),
    ),
    StorageEfficiencyEnabled: z
      .intersection(
        FlagSchema,
        z
          .any()
          .meta({
            description:
              'Set to true to enable deduplication, compression, and compaction storage efficiency features on the volume, or set to false to disable them. This parameter is required.',
          }),
      )
      .exactOptional(),
    StorageVirtualMachineId: z.intersection(
      StorageVirtualMachineIdSchema,
      z.any().meta({ description: 'Specifies the ONTAP SVM in which to create the volume.' }),
    ),
    TieringPolicy: TieringPolicySchema.exactOptional(),
    OntapVolumeType: z
      .intersection(
        InputOntapVolumeTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the type of volume you are creating. Valid values are the following:</p> <ul> <li> <p> <code>RW</code> specifies a read/write volume. <code>RW</code> is the default.</p> </li> <li> <p> <code>DP</code> specifies a data-protection volume. A <code>DP</code> volume is read-only and can be used as the destination of a NetApp SnapMirror relationship.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/volume-types">Volume types</a> in the <i>Amazon FSx for NetApp ONTAP User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    SnapshotPolicy: z
      .intersection(
        SnapshotPolicySchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the snapshot policy for the volume. There are three built-in snapshot policies:</p> <ul> <li> <p> <code>default</code>: This is the default policy. A maximum of six hourly snapshots taken five minutes past the hour. A maximum of two daily snapshots taken Monday through Saturday at 10 minutes after midnight. A maximum of two weekly snapshots taken every Sunday at 15 minutes after midnight.</p> </li> <li> <p> <code>default-1weekly</code>: This policy is the same as the <code>default</code> policy except that it only retains one snapshot from the weekly schedule.</p> </li> <li> <p> <code>none</code>: This policy does not take any snapshots. This policy can be assigned to volumes to prevent automatic snapshots from being taken.</p> </li> </ul> <p>You can also provide the name of a custom policy that you created with the ONTAP CLI or REST API.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/snapshots-ontap.html#snapshot-policies">Snapshot policies</a> in the <i>Amazon FSx for NetApp ONTAP User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    CopyTagsToBackups: z
      .intersection(
        FlagSchema,
        z
          .any()
          .meta({
            description:
              "A boolean flag indicating whether tags for the volume should be copied to backups. This value defaults to false. If it's set to true, all tags for the volume are copied to all automatic and user-initiated backups where the user doesn't specify tags. If this value is true, and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the volume, regardless of this value.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the configuration of the ONTAP volume that you are creating.' })

export type CreateOntapVolumeConfiguration = z.infer<typeof CreateOntapVolumeConfigurationSchema>

export const IntegerNoMaxFromNegativeOneSchema = z.int().min(-1).max(2147483647)

export type IntegerNoMaxFromNegativeOne = z.infer<typeof IntegerNoMaxFromNegativeOneSchema>

export const CreateOpenZFSOriginSnapshotConfigurationSchema = z
  .object({
    SnapshotARN: ResourceARNSchema,
    CopyStrategy: z.intersection(
      OpenZFSCopyStrategySchema,
      z
        .any()
        .meta({
          description:
            "<p>The strategy used when copying data from the snapshot to the new volume. </p> <ul> <li> <p> <code>CLONE</code> - The new volume references the data in the origin snapshot. Cloning a snapshot is faster than copying data from the snapshot to a new volume and doesn't consume disk throughput. However, the origin snapshot can't be deleted if there is a volume using its copied data. </p> </li> <li> <p> <code>FULL_COPY</code> - Copies all data from the snapshot to the new volume. </p> </li> </ul>",
        }),
    ),
  })
  .meta({
    description:
      'The snapshot configuration to use when creating an OpenZFS volume from a snapshot. ',
  })

export type CreateOpenZFSOriginSnapshotConfiguration = z.infer<
  typeof CreateOpenZFSOriginSnapshotConfigurationSchema
>

export const CreateOpenZFSVolumeConfigurationSchema = z
  .object({
    ParentVolumeId: z.intersection(
      VolumeIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the volume to use as the parent volume of the volume that you are creating.',
        }),
    ),
    StorageCapacityReservationGiB: z
      .intersection(
        IntegerNoMaxFromNegativeOneSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the amount of storage in gibibytes (GiB) to reserve from the parent volume. Setting <code>StorageCapacityReservationGiB</code> guarantees that the specified amount of storage space on the parent volume will always be available for the volume. You can\'t reserve more storage than the parent volume has. To <i>not</i> specify a storage capacity reservation, set this to <code>0</code> or <code>-1</code>. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/managing-volumes.html#volume-properties">Volume properties</a> in the <i>Amazon FSx for OpenZFS User Guide</i>.',
          }),
      )
      .exactOptional(),
    StorageCapacityQuotaGiB: z
      .intersection(
        IntegerNoMaxFromNegativeOneSchema,
        z
          .any()
          .meta({
            description:
              '<p>Sets the maximum storage size in gibibytes (GiB) for the volume. You can specify a quota that is larger than the storage on the parent volume. A volume quota limits the amount of storage that the volume can consume to the configured amount, but does not guarantee the space will be available on the parent volume. To guarantee quota space, you must also set <code>StorageCapacityReservationGiB</code>. To <i>not</i> specify a storage capacity quota, set this to <code>-1</code>. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/managing-volumes.html#volume-properties">Volume properties</a> in the <i>Amazon FSx for OpenZFS User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    RecordSizeKiB: z
      .intersection(
        IntegerRecordSizeKiBSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the suggested block size for a volume in a ZFS dataset, in kibibytes (KiB). Valid values are 4, 8, 16, 32, 64, 128, 256, 512, or 1024 KiB. The default is 128 KiB. We recommend using the default setting for the majority of use cases. Generally, workloads that write in fixed small or large record sizes may benefit from setting a custom record size, like database workloads (small record size) or media streaming workloads (large record size). For additional guidance on when to set a custom record size, see <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/performance.html#record-size-performance"> ZFS Record size</a> in the <i>Amazon FSx for OpenZFS User Guide</i>.',
          }),
      )
      .exactOptional(),
    DataCompressionType: z
      .intersection(
        OpenZFSDataCompressionTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the method used to compress the data on the volume. The compression type is <code>NONE</code> by default.</p> <ul> <li> <p> <code>NONE</code> - Doesn\'t compress the data on the volume. <code>NONE</code> is the default.</p> </li> <li> <p> <code>ZSTD</code> - Compresses the data in the volume using the Zstandard (ZSTD) compression algorithm. ZSTD compression provides a higher level of data compression and higher read throughput performance than LZ4 compression.</p> </li> <li> <p> <code>LZ4</code> - Compresses the data in the volume using the LZ4 compression algorithm. LZ4 compression provides a lower level of compression and higher write throughput performance than ZSTD compression.</p> </li> </ul> <p>For more information about volume compression types and the performance of your Amazon FSx for OpenZFS file system, see <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/performance.html#performance-tips-zfs"> Tips for maximizing performance</a> File system and volume settings in the <i>Amazon FSx for OpenZFS User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    CopyTagsToSnapshots: z
      .intersection(
        FlagSchema,
        z
          .any()
          .meta({
            description:
              "A Boolean value indicating whether tags for the volume should be copied to snapshots. This value defaults to <code>false</code>. If it's set to <code>true</code>, all tags for the volume are copied to snapshots where the user doesn't specify tags. If this value is <code>true</code>, and you specify one or more tags, only the specified tags are copied to snapshots. If you specify one or more tags when creating the snapshot, no tags are copied from the volume, regardless of this value.",
          }),
      )
      .exactOptional(),
    OriginSnapshot: z
      .intersection(
        CreateOpenZFSOriginSnapshotConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration object that specifies the snapshot to use as the origin of the data for the volume.',
          }),
      )
      .exactOptional(),
    ReadOnly: z
      .intersection(
        ReadOnlySchema,
        z
          .any()
          .meta({ description: 'A Boolean value indicating whether the volume is read-only.' }),
      )
      .exactOptional(),
    NfsExports: z
      .intersection(
        OpenZFSNfsExportsSchema,
        z
          .any()
          .meta({
            description:
              'The configuration object for mounting a Network File System (NFS) file system.',
          }),
      )
      .exactOptional(),
    UserAndGroupQuotas: z
      .intersection(
        OpenZFSUserAndGroupQuotasSchema,
        z
          .any()
          .meta({
            description:
              'An object specifying how much storage users or groups can use on the volume.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the configuration of the Amazon FSx for OpenZFS volume that you are creating.',
  })

export type CreateOpenZFSVolumeConfiguration = z.infer<
  typeof CreateOpenZFSVolumeConfigurationSchema
>

export const CreateVolumeRequestSchema = z.object({
  ClientRequestToken: ClientRequestTokenSchema.exactOptional(),
  VolumeType: z.intersection(
    VolumeTypeSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the type of volume to create; <code>ONTAP</code> and <code>OPENZFS</code> are the only valid volume types.',
      }),
  ),
  Name: z.intersection(
    VolumeNameSchema,
    z.any().meta({ description: "Specifies the name of the volume that you're creating." }),
  ),
  OntapConfiguration: z
    .intersection(
      CreateOntapVolumeConfigurationSchema,
      z
        .any()
        .meta({
          description: 'Specifies the configuration to use when creating the ONTAP volume.',
        }),
    )
    .exactOptional(),
  Tags: TagsSchema.exactOptional(),
  OpenZFSConfiguration: z
    .intersection(
      CreateOpenZFSVolumeConfigurationSchema,
      z
        .any()
        .meta({
          description: 'Specifies the configuration to use when creating the OpenZFS volume.',
        }),
    )
    .exactOptional(),
})

export type CreateVolumeRequest = z.infer<typeof CreateVolumeRequestSchema>

export const MissingVolumeConfigurationSchema = z.any()

export type MissingVolumeConfiguration = z.infer<typeof MissingVolumeConfigurationSchema>

export const StorageVirtualMachineNotFoundSchema = z.any()

export type StorageVirtualMachineNotFound = z.infer<typeof StorageVirtualMachineNotFoundSchema>

export const CreateVolumeFromBackupResponseSchema = z.object({
  Volume: z
    .intersection(
      VolumeSchema,
      z
        .any()
        .meta({
          description:
            'Returned after a successful <code>CreateVolumeFromBackup</code> API operation, describing the volume just created.',
        }),
    )
    .exactOptional(),
})

export type CreateVolumeFromBackupResponse = z.infer<typeof CreateVolumeFromBackupResponseSchema>

export const CreateVolumeFromBackupRequestSchema = z.object({
  BackupId: BackupIdSchema,
  ClientRequestToken: ClientRequestTokenSchema.exactOptional(),
  Name: z.intersection(
    VolumeNameSchema,
    z.any().meta({ description: "The name of the new volume you're creating." }),
  ),
  OntapConfiguration: z
    .intersection(
      CreateOntapVolumeConfigurationSchema,
      z
        .any()
        .meta({
          description: 'Specifies the configuration of the ONTAP volume that you are creating.',
        }),
    )
    .exactOptional(),
  Tags: TagsSchema.exactOptional(),
})

export type CreateVolumeFromBackupRequest = z.infer<typeof CreateVolumeFromBackupRequestSchema>

export const DeleteBackupResponseSchema = z
  .object({
    BackupId: z
      .intersection(
        BackupIdSchema,
        z.any().meta({ description: 'The ID of the backup that was deleted.' }),
      )
      .exactOptional(),
    Lifecycle: z
      .intersection(
        BackupLifecycleSchema,
        z
          .any()
          .meta({
            description:
              'The lifecycle status of the backup. If the <code>DeleteBackup</code> operation is successful, the status is <code>DELETED</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The response object for the <code>DeleteBackup</code> operation.',
    examples: [{ BackupId: 'backup-03e3c82e0183b7b6b', Lifecycle: 'DELETED' }],
  })

export type DeleteBackupResponse = z.infer<typeof DeleteBackupResponseSchema>

export const DeleteBackupRequestSchema = z
  .object({
    BackupId: z.intersection(
      BackupIdSchema,
      z.any().meta({ description: 'The ID of the backup that you want to delete.' }),
    ),
    ClientRequestToken: z
      .intersection(
        ClientRequestTokenSchema,
        z
          .any()
          .meta({
            description:
              'A string of up to 63 ASCII characters that Amazon FSx uses to ensure idempotent deletion. This parameter is automatically filled on your behalf when using the CLI or SDK.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The request object for the <code>DeleteBackup</code> operation.' })

export type DeleteBackupRequest = z.infer<typeof DeleteBackupRequestSchema>

export const BackupRestoringSchema = z.any()

export type BackupRestoring = z.infer<typeof BackupRestoringSchema>

export const BackupBeingCopiedSchema = z.any()

export type BackupBeingCopied = z.infer<typeof BackupBeingCopiedSchema>

export const DeleteDataInFileSystemSchema = z.boolean()

export type DeleteDataInFileSystem = z.infer<typeof DeleteDataInFileSystemSchema>

export const DeleteDataRepositoryAssociationResponseSchema = z.object({
  AssociationId: z
    .intersection(
      DataRepositoryAssociationIdSchema,
      z.any().meta({ description: 'The ID of the data repository association being deleted.' }),
    )
    .exactOptional(),
  Lifecycle: z
    .intersection(
      DataRepositoryLifecycleSchema,
      z
        .any()
        .meta({
          description:
            'Describes the lifecycle state of the data repository association being deleted.',
        }),
    )
    .exactOptional(),
  DeleteDataInFileSystem: z
    .intersection(
      DeleteDataInFileSystemSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether data in the file system that corresponds to the data repository association is being deleted. Default is <code>false</code>.',
        }),
    )
    .exactOptional(),
})

export type DeleteDataRepositoryAssociationResponse = z.infer<
  typeof DeleteDataRepositoryAssociationResponseSchema
>

export const DeleteDataRepositoryAssociationRequestSchema = z.object({
  AssociationId: z.intersection(
    DataRepositoryAssociationIdSchema,
    z
      .any()
      .meta({ description: 'The ID of the data repository association that you want to delete.' }),
  ),
  ClientRequestToken: ClientRequestTokenSchema.exactOptional(),
  DeleteDataInFileSystem: z
    .intersection(
      DeleteDataInFileSystemSchema,
      z
        .any()
        .meta({
          description:
            'Set to <code>true</code> to delete the data in the file system that corresponds to the data repository association.',
        }),
    )
    .exactOptional(),
})

export type DeleteDataRepositoryAssociationRequest = z.infer<
  typeof DeleteDataRepositoryAssociationRequestSchema
>

export const DataRepositoryAssociationNotFoundSchema = z.any()

export type DataRepositoryAssociationNotFound = z.infer<
  typeof DataRepositoryAssociationNotFoundSchema
>

export const DeleteFileCacheResponseSchema = z.object({
  FileCacheId: z
    .intersection(
      FileCacheIdSchema,
      z.any().meta({ description: "The ID of the cache that's being deleted." }),
    )
    .exactOptional(),
  Lifecycle: z
    .intersection(
      FileCacheLifecycleSchema,
      z
        .any()
        .meta({
          description:
            'The cache lifecycle for the deletion request. If the <code>DeleteFileCache</code> operation is successful, this status is <code>DELETING</code>.',
        }),
    )
    .exactOptional(),
})

export type DeleteFileCacheResponse = z.infer<typeof DeleteFileCacheResponseSchema>

export const DeleteFileCacheRequestSchema = z.object({
  FileCacheId: z.intersection(
    FileCacheIdSchema,
    z.any().meta({ description: "The ID of the cache that's being deleted." }),
  ),
  ClientRequestToken: ClientRequestTokenSchema.exactOptional(),
})

export type DeleteFileCacheRequest = z.infer<typeof DeleteFileCacheRequestSchema>

export const FileCacheNotFoundSchema = z.any()

export type FileCacheNotFound = z.infer<typeof FileCacheNotFoundSchema>

export const DeleteFileSystemWindowsResponseSchema = z
  .object({
    FinalBackupId: z
      .intersection(
        BackupIdSchema,
        z.any().meta({ description: 'The ID of the final backup for this file system.' }),
      )
      .exactOptional(),
    FinalBackupTags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'The set of tags applied to the final backup.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The response object for the Microsoft Windows file system used in the <code>DeleteFileSystem</code> operation.',
  })

export type DeleteFileSystemWindowsResponse = z.infer<typeof DeleteFileSystemWindowsResponseSchema>

export const DeleteFileSystemLustreResponseSchema = z
  .object({
    FinalBackupId: z
      .intersection(
        BackupIdSchema,
        z.any().meta({ description: 'The ID of the final backup for this file system.' }),
      )
      .exactOptional(),
    FinalBackupTags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'The set of tags applied to the final backup.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The response object for the Amazon FSx for Lustre file system being deleted in the <code>DeleteFileSystem</code> operation.',
  })

export type DeleteFileSystemLustreResponse = z.infer<typeof DeleteFileSystemLustreResponseSchema>

export const DeleteFileSystemOpenZFSResponseSchema = z
  .object({
    FinalBackupId: BackupIdSchema.exactOptional(),
    FinalBackupTags: TagsSchema.exactOptional(),
  })
  .meta({
    description:
      "The response object for the Amazon FSx for OpenZFS file system that's being deleted in the <code>DeleteFileSystem</code> operation.",
  })

export type DeleteFileSystemOpenZFSResponse = z.infer<typeof DeleteFileSystemOpenZFSResponseSchema>

export const DeleteFileSystemResponseSchema = z
  .object({
    FileSystemId: z
      .intersection(
        FileSystemIdSchema,
        z.any().meta({ description: "The ID of the file system that's being deleted." }),
      )
      .exactOptional(),
    Lifecycle: z
      .intersection(
        FileSystemLifecycleSchema,
        z
          .any()
          .meta({
            description:
              'The file system lifecycle for the deletion request. If the <code>DeleteFileSystem</code> operation is successful, this status is <code>DELETING</code>.',
          }),
      )
      .exactOptional(),
    WindowsResponse: DeleteFileSystemWindowsResponseSchema.exactOptional(),
    LustreResponse: DeleteFileSystemLustreResponseSchema.exactOptional(),
    OpenZFSResponse: z
      .intersection(
        DeleteFileSystemOpenZFSResponseSchema,
        z
          .any()
          .meta({
            description:
              "The response object for the OpenZFS file system that's being deleted in the <code>DeleteFileSystem</code> operation.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The response object for the <code>DeleteFileSystem</code> operation.',
    examples: [{ FileSystemId: 'fs-0498eed5fe91001ec', Lifecycle: 'DELETING' }],
  })

export type DeleteFileSystemResponse = z.infer<typeof DeleteFileSystemResponseSchema>

export const DeleteFileSystemWindowsConfigurationSchema = z
  .object({
    SkipFinalBackup: z
      .intersection(
        FlagSchema,
        z
          .any()
          .meta({
            description:
              'By default, Amazon FSx for Windows takes a final backup on your behalf when the <code>DeleteFileSystem</code> operation is invoked. Doing this helps protect you from data loss, and we highly recommend taking the final backup. If you want to skip this backup, use this flag to do so.',
          }),
      )
      .exactOptional(),
    FinalBackupTags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'A set of tags for your final backup.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration object for the Microsoft Windows file system used in the <code>DeleteFileSystem</code> operation.',
  })

export type DeleteFileSystemWindowsConfiguration = z.infer<
  typeof DeleteFileSystemWindowsConfigurationSchema
>

export const DeleteFileSystemLustreConfigurationSchema = z
  .object({
    SkipFinalBackup: z
      .intersection(
        FlagSchema,
        z
          .any()
          .meta({
            description:
              '<p>Set <code>SkipFinalBackup</code> to false if you want to take a final backup of the file system you are deleting. By default, Amazon FSx will not take a final backup on your behalf when the <code>DeleteFileSystem</code> operation is invoked. (Default = true)</p> <note> <p>The <code>fsx:CreateBackup</code> permission is required if you set <code>SkipFinalBackup</code> to <code>false</code> in order to delete the file system and take a final backup.</p> </note>',
          }),
      )
      .exactOptional(),
    FinalBackupTags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'Use if <code>SkipFinalBackup</code> is set to <code>false</code>, and you want to apply an array of tags to the final backup. If you have set the file system property <code>CopyTagsToBackups</code> to true, and you specify one or more <code>FinalBackupTags</code> when deleting a file system, Amazon FSx will not copy any existing file system tags to the backup.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration object for the Amazon FSx for Lustre file system being deleted in the <code>DeleteFileSystem</code> operation.',
  })

export type DeleteFileSystemLustreConfiguration = z.infer<
  typeof DeleteFileSystemLustreConfigurationSchema
>

export const DeleteFileSystemOpenZFSOptionSchema = z.literal('DELETE_CHILD_VOLUMES_AND_SNAPSHOTS')

export type DeleteFileSystemOpenZFSOption = z.infer<typeof DeleteFileSystemOpenZFSOptionSchema>

export const DeleteFileSystemOpenZFSOptionsSchema = z
  .array(DeleteFileSystemOpenZFSOptionSchema)
  .max(1)

export type DeleteFileSystemOpenZFSOptions = z.infer<typeof DeleteFileSystemOpenZFSOptionsSchema>

export const DeleteFileSystemOpenZFSConfigurationSchema = z
  .object({
    SkipFinalBackup: z
      .intersection(
        FlagSchema,
        z
          .any()
          .meta({
            description:
              'By default, Amazon FSx for OpenZFS takes a final backup on your behalf when the <code>DeleteFileSystem</code> operation is invoked. Doing this helps protect you from data loss, and we highly recommend taking the final backup. If you want to skip taking a final backup, set this value to <code>true</code>.',
          }),
      )
      .exactOptional(),
    FinalBackupTags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: "A list of tags to apply to the file system's final backup." }),
      )
      .exactOptional(),
    Options: z
      .intersection(
        DeleteFileSystemOpenZFSOptionsSchema,
        z
          .any()
          .meta({
            description:
              "To delete a file system if there are child volumes present below the root volume, use the string <code>DELETE_CHILD_VOLUMES_AND_SNAPSHOTS</code>. If your file system has child volumes and you don't use this option, the delete request will fail.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration object for the Amazon FSx for OpenZFS file system used in the <code>DeleteFileSystem</code> operation.',
  })

export type DeleteFileSystemOpenZFSConfiguration = z.infer<
  typeof DeleteFileSystemOpenZFSConfigurationSchema
>

export const DeleteFileSystemRequestSchema = z
  .object({
    FileSystemId: z.intersection(
      FileSystemIdSchema,
      z.any().meta({ description: 'The ID of the file system that you want to delete.' }),
    ),
    ClientRequestToken: z
      .intersection(
        ClientRequestTokenSchema,
        z
          .any()
          .meta({
            description:
              'A string of up to 63 ASCII characters that Amazon FSx uses to ensure idempotent deletion. This token is automatically filled on your behalf when using the Command Line Interface (CLI) or an Amazon Web Services SDK.',
          }),
      )
      .exactOptional(),
    WindowsConfiguration: DeleteFileSystemWindowsConfigurationSchema.exactOptional(),
    LustreConfiguration: DeleteFileSystemLustreConfigurationSchema.exactOptional(),
    OpenZFSConfiguration: z
      .intersection(
        DeleteFileSystemOpenZFSConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration object for the OpenZFS file system used in the <code>DeleteFileSystem</code> operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The request object for <code>DeleteFileSystem</code> operation.' })

export type DeleteFileSystemRequest = z.infer<typeof DeleteFileSystemRequestSchema>

export const DeleteSnapshotResponseSchema = z.object({
  SnapshotId: z
    .intersection(
      SnapshotIdSchema,
      z.any().meta({ description: 'The ID of the deleted snapshot.' }),
    )
    .exactOptional(),
  Lifecycle: z
    .intersection(
      SnapshotLifecycleSchema,
      z
        .any()
        .meta({
          description:
            'The lifecycle status of the snapshot. If the <code>DeleteSnapshot</code> operation is successful, this status is <code>DELETING</code>.',
        }),
    )
    .exactOptional(),
})

export type DeleteSnapshotResponse = z.infer<typeof DeleteSnapshotResponseSchema>

export const DeleteSnapshotRequestSchema = z.object({
  ClientRequestToken: ClientRequestTokenSchema.exactOptional(),
  SnapshotId: z.intersection(
    SnapshotIdSchema,
    z.any().meta({ description: 'The ID of the snapshot that you want to delete.' }),
  ),
})

export type DeleteSnapshotRequest = z.infer<typeof DeleteSnapshotRequestSchema>

export const SnapshotNotFoundSchema = z.any()

export type SnapshotNotFound = z.infer<typeof SnapshotNotFoundSchema>

export const DeleteStorageVirtualMachineResponseSchema = z.object({
  StorageVirtualMachineId: z
    .intersection(
      StorageVirtualMachineIdSchema,
      z.any().meta({ description: 'The ID of the SVM Amazon FSx is deleting.' }),
    )
    .exactOptional(),
  Lifecycle: z
    .intersection(
      StorageVirtualMachineLifecycleSchema,
      z.any().meta({ description: 'Describes the lifecycle state of the SVM being deleted.' }),
    )
    .exactOptional(),
})

export type DeleteStorageVirtualMachineResponse = z.infer<
  typeof DeleteStorageVirtualMachineResponseSchema
>

export const DeleteStorageVirtualMachineRequestSchema = z.object({
  ClientRequestToken: ClientRequestTokenSchema.exactOptional(),
  StorageVirtualMachineId: z.intersection(
    StorageVirtualMachineIdSchema,
    z.any().meta({ description: 'The ID of the SVM that you want to delete.' }),
  ),
})

export type DeleteStorageVirtualMachineRequest = z.infer<
  typeof DeleteStorageVirtualMachineRequestSchema
>

export const DeleteVolumeOntapResponseSchema = z
  .object({
    FinalBackupId: BackupIdSchema.exactOptional(),
    FinalBackupTags: TagsSchema.exactOptional(),
  })
  .meta({
    description:
      'The response object for the Amazon FSx for NetApp ONTAP volume being deleted in the <code>DeleteVolume</code> operation.',
  })

export type DeleteVolumeOntapResponse = z.infer<typeof DeleteVolumeOntapResponseSchema>

export const DeleteVolumeResponseSchema = z.object({
  VolumeId: z
    .intersection(
      VolumeIdSchema,
      z.any().meta({ description: "The ID of the volume that's being deleted." }),
    )
    .exactOptional(),
  Lifecycle: z
    .intersection(
      VolumeLifecycleSchema,
      z
        .any()
        .meta({
          description:
            'The lifecycle state of the volume being deleted. If the <code>DeleteVolume</code> operation is successful, this value is <code>DELETING</code>.',
        }),
    )
    .exactOptional(),
  OntapResponse: z
    .intersection(
      DeleteVolumeOntapResponseSchema,
      z
        .any()
        .meta({
          description:
            'Returned after a <code>DeleteVolume</code> request, showing the status of the delete request.',
        }),
    )
    .exactOptional(),
})

export type DeleteVolumeResponse = z.infer<typeof DeleteVolumeResponseSchema>

export const DeleteVolumeOntapConfigurationSchema = z
  .object({
    SkipFinalBackup: z
      .intersection(
        FlagSchema,
        z
          .any()
          .meta({
            description:
              'Set to true if you want to skip taking a final backup of the volume you are deleting.',
          }),
      )
      .exactOptional(),
    FinalBackupTags: TagsSchema.exactOptional(),
  })
  .meta({
    description: 'Use to specify skipping a final backup, or to add tags to a final backup.',
  })

export type DeleteVolumeOntapConfiguration = z.infer<typeof DeleteVolumeOntapConfigurationSchema>

export const DeleteOpenZFSVolumeOptionSchema = z.literal('DELETE_CHILD_VOLUMES_AND_SNAPSHOTS')

export type DeleteOpenZFSVolumeOption = z.infer<typeof DeleteOpenZFSVolumeOptionSchema>

export const DeleteOpenZFSVolumeOptionsSchema = z.array(DeleteOpenZFSVolumeOptionSchema).max(1)

export type DeleteOpenZFSVolumeOptions = z.infer<typeof DeleteOpenZFSVolumeOptionsSchema>

export const DeleteVolumeOpenZFSConfigurationSchema = z
  .object({
    Options: z
      .intersection(
        DeleteOpenZFSVolumeOptionsSchema,
        z
          .any()
          .meta({
            description:
              "To delete the volume's child volumes, snapshots, and clones, use the string <code>DELETE_CHILD_VOLUMES_AND_SNAPSHOTS</code>.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A value that specifies whether to delete all child volumes and snapshots. ',
  })

export type DeleteVolumeOpenZFSConfiguration = z.infer<
  typeof DeleteVolumeOpenZFSConfigurationSchema
>

export const DeleteVolumeRequestSchema = z.object({
  ClientRequestToken: ClientRequestTokenSchema.exactOptional(),
  VolumeId: z.intersection(
    VolumeIdSchema,
    z.any().meta({ description: 'The ID of the volume that you are deleting.' }),
  ),
  OntapConfiguration: z
    .intersection(
      DeleteVolumeOntapConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'For Amazon FSx for ONTAP volumes, specify whether to take a final backup of the volume and apply tags to the backup. To apply tags to the backup, you must have the <code>fsx:TagResource</code> permission.',
        }),
    )
    .exactOptional(),
  OpenZFSConfiguration: z
    .intersection(
      DeleteVolumeOpenZFSConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'For Amazon FSx for OpenZFS volumes, specify whether to delete all child volumes and snapshots.',
        }),
    )
    .exactOptional(),
})

export type DeleteVolumeRequest = z.infer<typeof DeleteVolumeRequestSchema>

export const BackupsSchema = z
  .array(BackupSchema)
  .max(50)
  .meta({ description: 'A list of file system backups.' })

export type Backups = z.infer<typeof BackupsSchema>

export const NextTokenSchema = z
  .string()
  .regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
  .min(1)
  .max(255)
  .meta({
    description:
      '(Optional) Opaque pagination token returned from a previous operation (String). If present, this token indicates from what point you can continue processing the request, where the previous <code>NextToken</code> value left off.',
  })

export type NextToken = z.infer<typeof NextTokenSchema>

export const DescribeBackupsResponseSchema = z
  .object({
    Backups: z
      .intersection(BackupsSchema, z.any().meta({ description: 'An array of backups.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A <code>NextToken</code> value is present if there are more backups than returned in the response. You can use the <code>NextToken</code> value in the subsequent request to fetch the backups. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type DescribeBackupsResponse = z.infer<typeof DescribeBackupsResponseSchema>

export const BackupIdsSchema = z
  .array(BackupIdSchema)
  .max(50)
  .meta({ description: 'A list of backup IDs.' })

export type BackupIds = z.infer<typeof BackupIdsSchema>

export const FilterNameSchema = z
  .enum([
    'file-system-id',
    'backup-type',
    'file-system-type',
    'volume-id',
    'data-repository-type',
    'file-cache-id',
    'file-cache-type',
  ])
  .meta({ description: 'The name for a filter.' })

export type FilterName = z.infer<typeof FilterNameSchema>

export const FilterValueSchema = z
  .string()
  .regex(/^[0-9a-zA-Z\*\.\\/\?\-\_]*$/)
  .min(1)
  .max(128)
  .meta({ description: 'The value for a filter.' })

export type FilterValue = z.infer<typeof FilterValueSchema>

export const FilterValuesSchema = z
  .array(FilterValueSchema)
  .max(20)
  .meta({ description: 'A list of filter values.' })

export type FilterValues = z.infer<typeof FilterValuesSchema>

export const FilterSchema = z
  .object({
    Name: z
      .intersection(FilterNameSchema, z.any().meta({ description: 'The name for this filter.' }))
      .exactOptional(),
    Values: z
      .intersection(
        FilterValuesSchema,
        z
          .any()
          .meta({
            description:
              'The values of the filter. These are all the values for any of the applied filters.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A filter used to restrict the results of describe calls. You can use multiple filters to return results that meet all applied filter requirements.',
  })

export type Filter = z.infer<typeof FilterSchema>

export const FiltersSchema = z
  .array(FilterSchema)
  .max(10)
  .meta({ description: 'A list of <code>Filter</code> elements.' })

export type Filters = z.infer<typeof FiltersSchema>

export const MaxResultsSchema = z
  .int()
  .min(1)
  .max(2147483647)
  .meta({
    description:
      'The maximum number of resources to return in the response. This value must be an integer greater than zero.',
  })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const DescribeBackupsRequestSchema = z
  .object({
    BackupIds: z
      .intersection(
        BackupIdsSchema,
        z
          .any()
          .meta({
            description:
              "The IDs of the backups that you want to retrieve. This parameter value overrides any filters. If any IDs aren't found, a <code>BackupNotFound</code> error occurs.",
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FiltersSchema,
        z
          .any()
          .meta({
            description:
              'The filters structure. The supported names are <code>file-system-id</code>, <code>backup-type</code>, <code>file-system-type</code>, and <code>volume-id</code>.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              "Maximum number of backups to return in the response. This parameter value must be greater than 0. The number of items that Amazon FSx returns is the minimum of the <code>MaxResults</code> parameter specified in the request and the service's internal maximum number of items per page.",
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An opaque pagination token returned from a previous <code>DescribeBackups</code> operation. If a token is present, the operation continues the list from where the returning call left off.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The request object for the <code>DescribeBackups</code> operation.' })

export type DescribeBackupsRequest = z.infer<typeof DescribeBackupsRequestSchema>

export const DataRepositoryAssociationsSchema = z.array(DataRepositoryAssociationSchema).max(100)

export type DataRepositoryAssociations = z.infer<typeof DataRepositoryAssociationsSchema>

export const DescribeDataRepositoryAssociationsResponseSchema = z.object({
  Associations: z
    .intersection(
      DataRepositoryAssociationsSchema,
      z
        .any()
        .meta({ description: 'An array of one or more data repository association descriptions.' }),
    )
    .exactOptional(),
  NextToken: NextTokenSchema.exactOptional(),
})

export type DescribeDataRepositoryAssociationsResponse = z.infer<
  typeof DescribeDataRepositoryAssociationsResponseSchema
>

export const LimitedMaxResultsSchema = z.int().min(1).max(25)

export type LimitedMaxResults = z.infer<typeof LimitedMaxResultsSchema>

export const DescribeDataRepositoryAssociationsRequestSchema = z.object({
  AssociationIds: z
    .intersection(
      DataRepositoryAssociationIdsSchema,
      z
        .any()
        .meta({
          description:
            'IDs of the data repository associations whose descriptions you want to retrieve (String).',
        }),
    )
    .exactOptional(),
  Filters: FiltersSchema.exactOptional(),
  MaxResults: z
    .intersection(
      LimitedMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of resources to return in the response. This value must be an integer greater than zero.',
        }),
    )
    .exactOptional(),
  NextToken: NextTokenSchema.exactOptional(),
})

export type DescribeDataRepositoryAssociationsRequest = z.infer<
  typeof DescribeDataRepositoryAssociationsRequestSchema
>

export const InvalidDataRepositoryTypeSchema = z.any()

export type InvalidDataRepositoryType = z.infer<typeof InvalidDataRepositoryTypeSchema>

export const DataRepositoryTasksSchema = z.array(DataRepositoryTaskSchema).max(50)

export type DataRepositoryTasks = z.infer<typeof DataRepositoryTasksSchema>

export const DescribeDataRepositoryTasksResponseSchema = z.object({
  DataRepositoryTasks: z
    .intersection(
      DataRepositoryTasksSchema,
      z
        .any()
        .meta({ description: 'The collection of data repository task descriptions returned.' }),
    )
    .exactOptional(),
  NextToken: NextTokenSchema.exactOptional(),
})

export type DescribeDataRepositoryTasksResponse = z.infer<
  typeof DescribeDataRepositoryTasksResponseSchema
>

export const TaskIdsSchema = z.array(TaskIdSchema).max(50)

export type TaskIds = z.infer<typeof TaskIdsSchema>

export const DataRepositoryTaskFilterNameSchema = z.enum([
  'file-system-id',
  'task-lifecycle',
  'data-repository-association-id',
  'file-cache-id',
])

export type DataRepositoryTaskFilterName = z.infer<typeof DataRepositoryTaskFilterNameSchema>

export const DataRepositoryTaskFilterValueSchema = z
  .string()
  .regex(/^[0-9a-zA-Z\*\.\\/\?\-\_]*$/)
  .min(1)
  .max(128)

export type DataRepositoryTaskFilterValue = z.infer<typeof DataRepositoryTaskFilterValueSchema>

export const DataRepositoryTaskFilterValuesSchema = z
  .array(DataRepositoryTaskFilterValueSchema)
  .max(20)

export type DataRepositoryTaskFilterValues = z.infer<typeof DataRepositoryTaskFilterValuesSchema>

export const DataRepositoryTaskFilterSchema = z
  .object({
    Name: z
      .intersection(
        DataRepositoryTaskFilterNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>Name of the task property to use in filtering the tasks returned in the response.</p> <ul> <li> <p>Use <code>file-system-id</code> to retrieve data repository tasks for specific file systems.</p> </li> <li> <p>Use <code>task-lifecycle</code> to retrieve data repository tasks with one or more specific lifecycle states, as follows: CANCELED, EXECUTING, FAILED, PENDING, and SUCCEEDED.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        DataRepositoryTaskFilterValuesSchema,
        z
          .any()
          .meta({
            description:
              'Use Values to include the specific file system IDs and task lifecycle states for the filters you are using.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '(Optional) An array of filter objects you can use to filter the response of data repository tasks you will see in the the response. You can filter the tasks returned in the response by one or more file system IDs, task lifecycles, and by task type. A filter object consists of a filter <code>Name</code>, and one or more <code>Values</code> for the filter.',
  })

export type DataRepositoryTaskFilter = z.infer<typeof DataRepositoryTaskFilterSchema>

export const DataRepositoryTaskFiltersSchema = z.array(DataRepositoryTaskFilterSchema).max(3)

export type DataRepositoryTaskFilters = z.infer<typeof DataRepositoryTaskFiltersSchema>

export const DescribeDataRepositoryTasksRequestSchema = z.object({
  TaskIds: z
    .intersection(
      TaskIdsSchema,
      z
        .any()
        .meta({
          description:
            '(Optional) IDs of the tasks whose descriptions you want to retrieve (String).',
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      DataRepositoryTaskFiltersSchema,
      z
        .any()
        .meta({
          description:
            '(Optional) You can use filters to narrow the <code>DescribeDataRepositoryTasks</code> response to include just tasks for specific file systems, or tasks in a specific lifecycle state.',
        }),
    )
    .exactOptional(),
  MaxResults: MaxResultsSchema.exactOptional(),
  NextToken: NextTokenSchema.exactOptional(),
})

export type DescribeDataRepositoryTasksRequest = z.infer<
  typeof DescribeDataRepositoryTasksRequestSchema
>

export const FileCacheSchema = z
  .object({
    OwnerId: AWSAccountIdSchema.exactOptional(),
    CreationTime: CreationTimeSchema.exactOptional(),
    FileCacheId: z
      .intersection(
        FileCacheIdSchema,
        z.any().meta({ description: 'The system-generated, unique ID of the cache.' }),
      )
      .exactOptional(),
    FileCacheType: z
      .intersection(
        FileCacheTypeSchema,
        z.any().meta({ description: 'The type of cache, which must be <code>LUSTRE</code>.' }),
      )
      .exactOptional(),
    FileCacheTypeVersion: z
      .intersection(
        FileSystemTypeVersionSchema,
        z
          .any()
          .meta({
            description: 'The Lustre version of the cache, which must be <code>2.12</code>.',
          }),
      )
      .exactOptional(),
    Lifecycle: z
      .intersection(
        FileCacheLifecycleSchema,
        z
          .any()
          .meta({
            description:
              '<p>The lifecycle status of the cache. The following are the possible values and what they mean:</p> <ul> <li> <p> <code>AVAILABLE</code> - The cache is in a healthy state, and is reachable and available for use.</p> </li> <li> <p> <code>CREATING</code> - The new cache is being created.</p> </li> <li> <p> <code>DELETING</code> - An existing cache is being deleted.</p> </li> <li> <p> <code>UPDATING</code> - The cache is undergoing a customer-initiated update.</p> </li> <li> <p> <code>FAILED</code> - An existing cache has experienced an unrecoverable failure. When creating a new cache, the cache was unable to be created.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    FailureDetails: z
      .intersection(
        FileCacheFailureDetailsSchema,
        z
          .any()
          .meta({ description: 'A structure providing details of any failures that occurred.' }),
      )
      .exactOptional(),
    StorageCapacity: z
      .intersection(
        StorageCapacitySchema,
        z.any().meta({ description: 'The storage capacity of the cache in gibibytes (GiB).' }),
      )
      .exactOptional(),
    VpcId: VpcIdSchema.exactOptional(),
    SubnetIds: SubnetIdsSchema.exactOptional(),
    NetworkInterfaceIds: NetworkInterfaceIdsSchema.exactOptional(),
    DNSName: z
      .intersection(
        DNSNameSchema,
        z.any().meta({ description: 'The Domain Name System (DNS) name for the cache.' }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the ID of the Key Management Service (KMS) key to use for encrypting data on an Amazon File Cache. If a <code>KmsKeyId</code> isn\'t specified, the Amazon FSx-managed KMS key for your account is used. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_Encrypt.html">Encrypt</a> in the <i>Key Management Service API Reference</i>.',
          }),
      )
      .exactOptional(),
    ResourceARN: ResourceARNSchema.exactOptional(),
    LustreConfiguration: z
      .intersection(
        FileCacheLustreConfigurationSchema,
        z.any().meta({ description: 'The configuration for the Amazon File Cache resource.' }),
      )
      .exactOptional(),
    DataRepositoryAssociationIds: z
      .intersection(
        DataRepositoryAssociationIdsSchema,
        z
          .any()
          .meta({
            description:
              'A list of IDs of data repository associations that are associated with this cache.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A description of a specific Amazon File Cache resource, which is a response object from the <code>DescribeFileCaches</code> operation.',
  })

export type FileCache = z.infer<typeof FileCacheSchema>

export const FileCachesSchema = z.array(FileCacheSchema).max(50)

export type FileCaches = z.infer<typeof FileCachesSchema>

export const DescribeFileCachesResponseSchema = z.object({
  FileCaches: z
    .intersection(
      FileCachesSchema,
      z
        .any()
        .meta({
          description: 'The response object for the <code>DescribeFileCaches</code> operation.',
        }),
    )
    .exactOptional(),
  NextToken: NextTokenSchema.exactOptional(),
})

export type DescribeFileCachesResponse = z.infer<typeof DescribeFileCachesResponseSchema>

export const FileCacheIdsSchema = z.array(FileCacheIdSchema).max(50)

export type FileCacheIds = z.infer<typeof FileCacheIdsSchema>

export const DescribeFileCachesRequestSchema = z.object({
  FileCacheIds: z
    .intersection(
      FileCacheIdsSchema,
      z
        .any()
        .meta({
          description: 'IDs of the caches whose descriptions you want to retrieve (String).',
        }),
    )
    .exactOptional(),
  MaxResults: MaxResultsSchema.exactOptional(),
  NextToken: NextTokenSchema.exactOptional(),
})

export type DescribeFileCachesRequest = z.infer<typeof DescribeFileCachesRequestSchema>

export const DescribeFileSystemAliasesResponseSchema = z
  .object({
    Aliases: z
      .intersection(
        AliasesSchema,
        z
          .any()
          .meta({
            description:
              'An array of one or more DNS aliases currently associated with the specified file system.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'Present if there are more DNS aliases than returned in the response (String). You can use the <code>NextToken</code> value in a later request to fetch additional descriptions. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The response object for <code>DescribeFileSystemAliases</code> operation.',
  })

export type DescribeFileSystemAliasesResponse = z.infer<
  typeof DescribeFileSystemAliasesResponseSchema
>

export const DescribeFileSystemAliasesRequestSchema = z
  .object({
    ClientRequestToken: ClientRequestTokenSchema.exactOptional(),
    FileSystemId: z.intersection(
      FileSystemIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the file system to return the associated DNS aliases for (String).',
        }),
    ),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              "Maximum number of DNS aliases to return in the response (integer). This parameter value must be greater than 0. The number of items that Amazon FSx returns is the minimum of the <code>MaxResults</code> parameter specified in the request and the service's internal maximum number of items per page.",
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'Opaque pagination token returned from a previous <code>DescribeFileSystemAliases</code> operation (String). If a token is included in the request, the action continues the list from where the previous returning call left off.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The request object for <code>DescribeFileSystemAliases</code> operation.' })

export type DescribeFileSystemAliasesRequest = z.infer<
  typeof DescribeFileSystemAliasesRequestSchema
>

export const FileSystemsSchema = z
  .array(FileSystemSchema)
  .max(50)
  .meta({ description: 'A list of file system resource descriptions.' })

export type FileSystems = z.infer<typeof FileSystemsSchema>

export const DescribeFileSystemsResponseSchema = z
  .object({
    FileSystems: z
      .intersection(
        FileSystemsSchema,
        z.any().meta({ description: 'An array of file system descriptions.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'Present if there are more file systems than returned in the response (String). You can use the <code>NextToken</code> value in the later request to fetch the descriptions. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type DescribeFileSystemsResponse = z.infer<typeof DescribeFileSystemsResponseSchema>

export const FileSystemIdsSchema = z
  .array(FileSystemIdSchema)
  .max(50)
  .meta({ description: 'A list of file system IDs.' })

export type FileSystemIds = z.infer<typeof FileSystemIdsSchema>

export const DescribeFileSystemsRequestSchema = z
  .object({
    FileSystemIds: z
      .intersection(
        FileSystemIdsSchema,
        z
          .any()
          .meta({
            description:
              'IDs of the file systems whose descriptions you want to retrieve (String).',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              "Maximum number of file systems to return in the response (integer). This parameter value must be greater than 0. The number of items that Amazon FSx returns is the minimum of the <code>MaxResults</code> parameter specified in the request and the service's internal maximum number of items per page.",
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'Opaque pagination token returned from a previous <code>DescribeFileSystems</code> operation (String). If a token present, the operation continues the list from where the returning call left off.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The request object for <code>DescribeFileSystems</code> operation.' })

export type DescribeFileSystemsRequest = z.infer<typeof DescribeFileSystemsRequestSchema>

export const SnapshotsSchema = z.array(SnapshotSchema).max(50)

export type Snapshots = z.infer<typeof SnapshotsSchema>

export const DescribeSnapshotsResponseSchema = z.object({
  Snapshots: z
    .intersection(SnapshotsSchema, z.any().meta({ description: 'An array of snapshots.' }))
    .exactOptional(),
  NextToken: NextTokenSchema.exactOptional(),
})

export type DescribeSnapshotsResponse = z.infer<typeof DescribeSnapshotsResponseSchema>

export const SnapshotIdsSchema = z.array(SnapshotIdSchema).max(50)

export type SnapshotIds = z.infer<typeof SnapshotIdsSchema>

export const SnapshotFilterNameSchema = z.enum(['file-system-id', 'volume-id'])

export type SnapshotFilterName = z.infer<typeof SnapshotFilterNameSchema>

export const SnapshotFilterValueSchema = z
  .string()
  .regex(/^[0-9a-zA-Z\*\.\\/\?\-\_]*$/)
  .min(1)
  .max(128)

export type SnapshotFilterValue = z.infer<typeof SnapshotFilterValueSchema>

export const SnapshotFilterValuesSchema = z.array(SnapshotFilterValueSchema).max(20)

export type SnapshotFilterValues = z.infer<typeof SnapshotFilterValuesSchema>

export const SnapshotFilterSchema = z
  .object({
    Name: z
      .intersection(
        SnapshotFilterNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the filter to use. You can filter by the <code>file-system-id</code> or by <code>volume-id</code>.',
          }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        SnapshotFilterValuesSchema,
        z
          .any()
          .meta({
            description:
              'The <code>file-system-id</code> or <code>volume-id</code> that you are filtering for.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A filter used to restrict the results of <code>DescribeSnapshots</code> calls. You can use multiple filters to return results that meet all applied filter requirements.',
  })

export type SnapshotFilter = z.infer<typeof SnapshotFilterSchema>

export const SnapshotFiltersSchema = z.array(SnapshotFilterSchema).max(2)

export type SnapshotFilters = z.infer<typeof SnapshotFiltersSchema>

export const DescribeSnapshotsRequestSchema = z.object({
  SnapshotIds: z
    .intersection(
      SnapshotIdsSchema,
      z
        .any()
        .meta({
          description:
            "The IDs of the snapshots that you want to retrieve. This parameter value overrides any filters. If any IDs aren't found, a <code>SnapshotNotFound</code> error occurs.",
        }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      SnapshotFiltersSchema,
      z
        .any()
        .meta({
          description:
            'The filters structure. The supported names are <code>file-system-id</code> or <code>volume-id</code>.',
        }),
    )
    .exactOptional(),
  MaxResults: MaxResultsSchema.exactOptional(),
  NextToken: NextTokenSchema.exactOptional(),
})

export type DescribeSnapshotsRequest = z.infer<typeof DescribeSnapshotsRequestSchema>

export const StorageVirtualMachinesSchema = z.array(StorageVirtualMachineSchema).max(50)

export type StorageVirtualMachines = z.infer<typeof StorageVirtualMachinesSchema>

export const DescribeStorageVirtualMachinesResponseSchema = z.object({
  StorageVirtualMachines: z
    .intersection(
      StorageVirtualMachinesSchema,
      z
        .any()
        .meta({
          description:
            'Returned after a successful <code>DescribeStorageVirtualMachines</code> operation, describing each SVM.',
        }),
    )
    .exactOptional(),
  NextToken: NextTokenSchema.exactOptional(),
})

export type DescribeStorageVirtualMachinesResponse = z.infer<
  typeof DescribeStorageVirtualMachinesResponseSchema
>

export const StorageVirtualMachineIdsSchema = z.array(StorageVirtualMachineIdSchema).max(50)

export type StorageVirtualMachineIds = z.infer<typeof StorageVirtualMachineIdsSchema>

export const StorageVirtualMachineFilterNameSchema = z.literal('file-system-id')

export type StorageVirtualMachineFilterName = z.infer<typeof StorageVirtualMachineFilterNameSchema>

export const StorageVirtualMachineFilterValueSchema = z
  .string()
  .regex(/^[0-9a-zA-Z\*\.\\/\?\-\_]*$/)
  .min(1)
  .max(128)

export type StorageVirtualMachineFilterValue = z.infer<
  typeof StorageVirtualMachineFilterValueSchema
>

export const StorageVirtualMachineFilterValuesSchema = z
  .array(StorageVirtualMachineFilterValueSchema)
  .max(20)

export type StorageVirtualMachineFilterValues = z.infer<
  typeof StorageVirtualMachineFilterValuesSchema
>

export const StorageVirtualMachineFilterSchema = z
  .object({
    Name: z
      .intersection(
        StorageVirtualMachineFilterNameSchema,
        z.any().meta({ description: 'The name for this filter.' }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        StorageVirtualMachineFilterValuesSchema,
        z
          .any()
          .meta({
            description:
              'The values of the filter. These are all the values for any of the applied filters.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A filter used to restrict the results of describe calls for Amazon FSx for NetApp ONTAP storage virtual machines (SVMs). You can use multiple filters to return results that meet all applied filter requirements.',
  })

export type StorageVirtualMachineFilter = z.infer<typeof StorageVirtualMachineFilterSchema>

export const StorageVirtualMachineFiltersSchema = z.array(StorageVirtualMachineFilterSchema).max(1)

export type StorageVirtualMachineFilters = z.infer<typeof StorageVirtualMachineFiltersSchema>

export const DescribeStorageVirtualMachinesRequestSchema = z.object({
  StorageVirtualMachineIds: z
    .intersection(
      StorageVirtualMachineIdsSchema,
      z.any().meta({ description: 'Enter the ID of one or more SVMs that you want to view.' }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      StorageVirtualMachineFiltersSchema,
      z.any().meta({ description: 'Enter a filter name:value pair to view a select set of SVMs.' }),
    )
    .exactOptional(),
  MaxResults: MaxResultsSchema.exactOptional(),
  NextToken: NextTokenSchema.exactOptional(),
})

export type DescribeStorageVirtualMachinesRequest = z.infer<
  typeof DescribeStorageVirtualMachinesRequestSchema
>

export const VolumesSchema = z.array(VolumeSchema).max(50)

export type Volumes = z.infer<typeof VolumesSchema>

export const DescribeVolumesResponseSchema = z.object({
  Volumes: z
    .intersection(
      VolumesSchema,
      z
        .any()
        .meta({
          description:
            'Returned after a successful <code>DescribeVolumes</code> operation, describing each volume.',
        }),
    )
    .exactOptional(),
  NextToken: NextTokenSchema.exactOptional(),
})

export type DescribeVolumesResponse = z.infer<typeof DescribeVolumesResponseSchema>

export const VolumeIdsSchema = z.array(VolumeIdSchema).max(50)

export type VolumeIds = z.infer<typeof VolumeIdsSchema>

export const VolumeFilterNameSchema = z.enum(['file-system-id', 'storage-virtual-machine-id'])

export type VolumeFilterName = z.infer<typeof VolumeFilterNameSchema>

export const VolumeFilterValueSchema = z
  .string()
  .regex(/^[0-9a-zA-Z\*\.\\/\?\-\_]*$/)
  .min(1)
  .max(128)

export type VolumeFilterValue = z.infer<typeof VolumeFilterValueSchema>

export const VolumeFilterValuesSchema = z.array(VolumeFilterValueSchema).max(20)

export type VolumeFilterValues = z.infer<typeof VolumeFilterValuesSchema>

export const VolumeFilterSchema = z
  .object({
    Name: z
      .intersection(
        VolumeFilterNameSchema,
        z.any().meta({ description: 'The name for this filter.' }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        VolumeFilterValuesSchema,
        z
          .any()
          .meta({
            description:
              'The values of the filter. These are all the values for any of the applied filters.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A filter used to restrict the results of describe calls for Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volumes. You can use multiple filters to return results that meet all applied filter requirements.',
  })

export type VolumeFilter = z.infer<typeof VolumeFilterSchema>

export const VolumeFiltersSchema = z.array(VolumeFilterSchema).max(2)

export type VolumeFilters = z.infer<typeof VolumeFiltersSchema>

export const DescribeVolumesRequestSchema = z.object({
  VolumeIds: z
    .intersection(
      VolumeIdsSchema,
      z
        .any()
        .meta({ description: 'The IDs of the volumes whose descriptions you want to retrieve.' }),
    )
    .exactOptional(),
  Filters: z
    .intersection(
      VolumeFiltersSchema,
      z
        .any()
        .meta({
          description:
            'Enter a filter <code>Name</code> and <code>Values</code> pair to view a select set of volumes.',
        }),
    )
    .exactOptional(),
  MaxResults: MaxResultsSchema.exactOptional(),
  NextToken: NextTokenSchema.exactOptional(),
})

export type DescribeVolumesRequest = z.infer<typeof DescribeVolumesRequestSchema>

export const DisassociateFileSystemAliasesResponseSchema = z
  .object({
    Aliases: z
      .intersection(
        AliasesSchema,
        z
          .any()
          .meta({
            description:
              'An array of one or more DNS aliases that Amazon FSx is attempting to disassociate from the file system.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The system generated response showing the DNS aliases that Amazon FSx is attempting to disassociate from the file system. Use the API operation to monitor the status of the aliases Amazon FSx is removing from the file system.',
  })

export type DisassociateFileSystemAliasesResponse = z.infer<
  typeof DisassociateFileSystemAliasesResponseSchema
>

export const DisassociateFileSystemAliasesRequestSchema = z
  .object({
    ClientRequestToken: ClientRequestTokenSchema.exactOptional(),
    FileSystemId: z.intersection(
      FileSystemIdSchema,
      z
        .any()
        .meta({
          description: 'Specifies the file system from which to disassociate the DNS aliases.',
        }),
    ),
    Aliases: z.intersection(
      AlternateDNSNamesSchema,
      z
        .any()
        .meta({
          description:
            'An array of one or more DNS alias names to disassociate, or remove, from the file system.',
        }),
    ),
  })
  .meta({
    description:
      'The request object of DNS aliases to disassociate from an Amazon FSx for Windows File Server file system.',
  })

export type DisassociateFileSystemAliasesRequest = z.infer<
  typeof DisassociateFileSystemAliasesRequestSchema
>

export const ListTagsForResourceResponseSchema = z
  .object({
    Tags: z
      .intersection(TagsSchema, z.any().meta({ description: 'A list of tags on the resource.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'This is present if there are more tags than returned in the response (String). You can use the <code>NextToken</code> value in the later request to fetch the tags. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The response object for <code>ListTagsForResource</code> operation.',
    examples: [{ Tags: [{ Key: 'Name', Value: 'MyFileSystem' }] }],
  })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = z
  .object({
    ResourceARN: z.intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the Amazon FSx resource that will have its tags listed.',
        }),
    ),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              "Maximum number of tags to return in the response (integer). This parameter value must be greater than 0. The number of items that Amazon FSx returns is the minimum of the <code>MaxResults</code> parameter specified in the request and the service's internal maximum number of items per page.",
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'Opaque pagination token returned from a previous <code>ListTagsForResource</code> operation (String). If a token present, the action continues the list from where the returning call left off.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The request object for <code>ListTagsForResource</code> operation.' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ResourceNotFoundSchema = z.any()

export type ResourceNotFound = z.infer<typeof ResourceNotFoundSchema>

export const NotServiceResourceErrorSchema = z.any()

export type NotServiceResourceError = z.infer<typeof NotServiceResourceErrorSchema>

export const ResourceDoesNotSupportTaggingSchema = z.any()

export type ResourceDoesNotSupportTagging = z.infer<typeof ResourceDoesNotSupportTaggingSchema>

export const ReleaseFileSystemNfsV3LocksResponseSchema = z.object({
  FileSystem: FileSystemSchema.exactOptional(),
})

export type ReleaseFileSystemNfsV3LocksResponse = z.infer<
  typeof ReleaseFileSystemNfsV3LocksResponseSchema
>

export const ReleaseFileSystemNfsV3LocksRequestSchema = z.object({
  FileSystemId: FileSystemIdSchema,
  ClientRequestToken: ClientRequestTokenSchema.exactOptional(),
})

export type ReleaseFileSystemNfsV3LocksRequest = z.infer<
  typeof ReleaseFileSystemNfsV3LocksRequestSchema
>

export const RestoreVolumeFromSnapshotResponseSchema = z.object({
  VolumeId: z
    .intersection(
      VolumeIdSchema,
      z.any().meta({ description: 'The ID of the volume that you restored.' }),
    )
    .exactOptional(),
  Lifecycle: z
    .intersection(
      VolumeLifecycleSchema,
      z.any().meta({ description: 'The lifecycle state of the volume being restored.' }),
    )
    .exactOptional(),
  AdministrativeActions: z
    .intersection(
      AdministrativeActionsSchema,
      z
        .any()
        .meta({
          description:
            'A list of administrative actions for the file system that are in process or waiting to be processed. Administrative actions describe changes to the Amazon FSx system.',
        }),
    )
    .exactOptional(),
})

export type RestoreVolumeFromSnapshotResponse = z.infer<
  typeof RestoreVolumeFromSnapshotResponseSchema
>

export const RestoreOpenZFSVolumeOptionSchema = z.enum([
  'DELETE_INTERMEDIATE_SNAPSHOTS',
  'DELETE_CLONED_VOLUMES',
])

export type RestoreOpenZFSVolumeOption = z.infer<typeof RestoreOpenZFSVolumeOptionSchema>

export const RestoreOpenZFSVolumeOptionsSchema = z.array(RestoreOpenZFSVolumeOptionSchema).max(2)

export type RestoreOpenZFSVolumeOptions = z.infer<typeof RestoreOpenZFSVolumeOptionsSchema>

export const RestoreVolumeFromSnapshotRequestSchema = z.object({
  ClientRequestToken: ClientRequestTokenSchema.exactOptional(),
  VolumeId: z.intersection(
    VolumeIdSchema,
    z.any().meta({ description: 'The ID of the volume that you are restoring.' }),
  ),
  SnapshotId: z.intersection(
    SnapshotIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the source snapshot. Specifies the snapshot that you are restoring from.',
      }),
  ),
  Options: z
    .intersection(
      RestoreOpenZFSVolumeOptionsSchema,
      z
        .any()
        .meta({
          description:
            "<p>The settings used when restoring the specified volume from snapshot.</p> <ul> <li> <p> <code>DELETE_INTERMEDIATE_SNAPSHOTS</code> - Deletes snapshots between the current state and the specified snapshot. If there are intermediate snapshots and this option isn't used, <code>RestoreVolumeFromSnapshot</code> fails.</p> </li> <li> <p> <code>DELETE_CLONED_VOLUMES</code> - Deletes any dependent clone volumes created from intermediate snapshots. If there are any dependent clone volumes and this option isn't used, <code>RestoreVolumeFromSnapshot</code> fails.</p> </li> </ul>",
        }),
    )
    .exactOptional(),
})

export type RestoreVolumeFromSnapshotRequest = z.infer<
  typeof RestoreVolumeFromSnapshotRequestSchema
>

export const TagResourceResponseSchema = z
  .object({})
  .meta({ description: 'The response object for the <code>TagResource</code> operation.' })

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z
  .object({
    ResourceARN: z.intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Amazon FSx resource that you want to tag.',
        }),
    ),
    Tags: z.intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'A list of tags for the resource. If a tag with a given key already exists, the value is replaced by the one specified in this parameter.',
        }),
    ),
  })
  .meta({ description: 'The request object for the <code>TagResource</code> operation.' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z
  .object({})
  .meta({ description: 'The response object for <code>UntagResource</code> action.' })

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeysSchema = z
  .array(TagKeySchema)
  .min(1)
  .max(50)
  .meta({ description: 'A list of <code>TagKey</code> values, with a maximum of 50 elements.' })

export type TagKeys = z.infer<typeof TagKeysSchema>

export const UntagResourceRequestSchema = z
  .object({
    ResourceARN: z.intersection(
      ResourceARNSchema,
      z.any().meta({ description: 'The ARN of the Amazon FSx resource to untag.' }),
    ),
    TagKeys: z.intersection(
      TagKeysSchema,
      z
        .any()
        .meta({
          description:
            "A list of keys of tags on the resource to untag. In case the tag key doesn't exist, the call will still succeed to be idempotent.",
        }),
    ),
  })
  .meta({ description: 'The request object for <code>UntagResource</code> action.' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateDataRepositoryAssociationResponseSchema = z.object({
  Association: z
    .intersection(
      DataRepositoryAssociationSchema,
      z
        .any()
        .meta({
          description:
            'The response object returned after the data repository association is updated.',
        }),
    )
    .exactOptional(),
})

export type UpdateDataRepositoryAssociationResponse = z.infer<
  typeof UpdateDataRepositoryAssociationResponseSchema
>

export const UpdateDataRepositoryAssociationRequestSchema = z.object({
  AssociationId: z.intersection(
    DataRepositoryAssociationIdSchema,
    z
      .any()
      .meta({ description: 'The ID of the data repository association that you are updating.' }),
  ),
  ClientRequestToken: ClientRequestTokenSchema.exactOptional(),
  ImportedFileChunkSize: z
    .intersection(
      MegabytesSchema,
      z
        .any()
        .meta({
          description:
            '<p>For files imported from a data repository, this value determines the stripe count and maximum amount of data per file (in MiB) stored on a single physical disk. The maximum number of disks that a single file can be striped across is limited by the total number of disks that make up the file system.</p> <p>The default chunk size is 1,024 MiB (1 GiB) and can go as high as 512,000 MiB (500 GiB). Amazon S3 objects have a maximum size of 5 TB.</p>',
        }),
    )
    .exactOptional(),
  S3: z
    .intersection(
      S3DataRepositoryConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The configuration for an Amazon S3 data repository linked to an Amazon FSx Lustre file system with a data repository association. The configuration defines which file events (new, changed, or deleted files or directories) are automatically imported from the linked data repository to the file system or automatically exported from the file system to the data repository.',
        }),
    )
    .exactOptional(),
})

export type UpdateDataRepositoryAssociationRequest = z.infer<
  typeof UpdateDataRepositoryAssociationRequestSchema
>

export const UpdateFileCacheResponseSchema = z.object({
  FileCache: z
    .intersection(
      FileCacheSchema,
      z.any().meta({ description: 'A description of the cache that was updated.' }),
    )
    .exactOptional(),
})

export type UpdateFileCacheResponse = z.infer<typeof UpdateFileCacheResponseSchema>

export const UpdateFileCacheLustreConfigurationSchema = z
  .object({ WeeklyMaintenanceStartTime: WeeklyTimeSchema.exactOptional() })
  .meta({ description: 'The configuration update for an Amazon File Cache resource.' })

export type UpdateFileCacheLustreConfiguration = z.infer<
  typeof UpdateFileCacheLustreConfigurationSchema
>

export const UpdateFileCacheRequestSchema = z.object({
  FileCacheId: z.intersection(
    FileCacheIdSchema,
    z.any().meta({ description: 'The ID of the cache that you are updating.' }),
  ),
  ClientRequestToken: ClientRequestTokenSchema.exactOptional(),
  LustreConfiguration: z
    .intersection(
      UpdateFileCacheLustreConfigurationSchema,
      z.any().meta({ description: 'The configuration updates for an Amazon File Cache resource.' }),
    )
    .exactOptional(),
})

export type UpdateFileCacheRequest = z.infer<typeof UpdateFileCacheRequestSchema>

export const UpdateFileSystemResponseSchema = z
  .object({
    FileSystem: z
      .intersection(
        FileSystemSchema,
        z.any().meta({ description: 'A description of the file system that was updated.' }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type UpdateFileSystemResponse = z.infer<typeof UpdateFileSystemResponseSchema>

export const SelfManagedActiveDirectoryConfigurationUpdatesSchema = z
  .object({
    UserName: z
      .intersection(
        DirectoryUserNameSchema,
        z
          .any()
          .meta({
            description:
              'The user name for the service account on your self-managed AD domain that Amazon FSx will use to join to your AD domain. This account must have the permission to join computers to the domain in the organizational unit provided in <code>OrganizationalUnitDistinguishedName</code>.',
          }),
      )
      .exactOptional(),
    Password: z
      .intersection(
        DirectoryPasswordSchema,
        z
          .any()
          .meta({
            description:
              'The password for the service account on your self-managed AD domain that Amazon FSx will use to join to your AD domain.',
          }),
      )
      .exactOptional(),
    DnsIps: z
      .intersection(
        DnsIpsSchema,
        z
          .any()
          .meta({
            description:
              'A list of up to three IP addresses of DNS servers or domain controllers in the self-managed AD directory.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration that Amazon FSx uses to join the Windows File Server instance to a self-managed Microsoft Active Directory (AD) directory.',
  })

export type SelfManagedActiveDirectoryConfigurationUpdates = z.infer<
  typeof SelfManagedActiveDirectoryConfigurationUpdatesSchema
>

export const UpdateFileSystemWindowsConfigurationSchema = z
  .object({
    WeeklyMaintenanceStartTime: z
      .intersection(
        WeeklyTimeSchema,
        z
          .any()
          .meta({
            description:
              'The preferred start time to perform weekly maintenance, formatted d:HH:MM in the UTC time zone. Where d is the weekday number, from 1 through 7, with 1 = Monday and 7 = Sunday.',
          }),
      )
      .exactOptional(),
    DailyAutomaticBackupStartTime: z
      .intersection(
        DailyTimeSchema,
        z
          .any()
          .meta({
            description:
              'The preferred time to start the daily automatic backup, in the UTC time zone, for example, <code>02:00</code> ',
          }),
      )
      .exactOptional(),
    AutomaticBackupRetentionDays: z
      .intersection(
        AutomaticBackupRetentionDaysSchema,
        z
          .any()
          .meta({
            description:
              'The number of days to retain automatic daily backups. Setting this to zero (0) disables automatic daily backups. You can retain automatic daily backups for a maximum of 90 days. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/using-backups.html#automatic-backups">Working with Automatic Daily Backups</a>.',
          }),
      )
      .exactOptional(),
    ThroughputCapacity: z
      .intersection(
        MegabytesPerSecondSchema,
        z
          .any()
          .meta({
            description:
              'Sets the target value for a file system\'s throughput capacity, in MB/s, that you are updating the file system to. Valid values are 8, 16, 32, 64, 128, 256, 512, 1024, 2048. You cannot make a throughput capacity update request if there is an existing throughput capacity update request in progress. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-throughput-capacity.html">Managing Throughput Capacity</a>.',
          }),
      )
      .exactOptional(),
    SelfManagedActiveDirectoryConfiguration: z
      .intersection(
        SelfManagedActiveDirectoryConfigurationUpdatesSchema,
        z
          .any()
          .meta({
            description:
              'The configuration Amazon FSx uses to join the Windows File Server instance to the self-managed Microsoft AD directory. You cannot make a self-managed Microsoft AD update request if there is an existing self-managed Microsoft AD update request in progress.',
          }),
      )
      .exactOptional(),
    AuditLogConfiguration: z
      .intersection(
        WindowsAuditLogCreateConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration that Amazon FSx for Windows File Server uses to audit and log user accesses of files, folders, and file shares on the Amazon FSx for Windows File Server file system..',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Updates the configuration for an existing Amazon FSx for Windows File Server file system. Amazon FSx only overwrites existing properties with non-null values provided in the request.',
  })

export type UpdateFileSystemWindowsConfiguration = z.infer<
  typeof UpdateFileSystemWindowsConfigurationSchema
>

export const UpdateFileSystemLustreConfigurationSchema = z
  .object({
    WeeklyMaintenanceStartTime: z
      .intersection(
        WeeklyTimeSchema,
        z
          .any()
          .meta({
            description:
              '(Optional) The preferred start time to perform weekly maintenance, formatted d:HH:MM in the UTC time zone. d is the weekday number, from 1 through 7, beginning with Monday and ending with Sunday.',
          }),
      )
      .exactOptional(),
    DailyAutomaticBackupStartTime: DailyTimeSchema.exactOptional(),
    AutomaticBackupRetentionDays: AutomaticBackupRetentionDaysSchema.exactOptional(),
    AutoImportPolicy: z
      .intersection(
        AutoImportPolicyTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p> (Optional) When you create your file system, your existing S3 objects appear as file and directory listings. Use this property to choose how Amazon FSx keeps your file and directory listing up to date as you add or modify objects in your linked S3 bucket. <code>AutoImportPolicy</code> can have the following values:</p> <ul> <li> <p> <code>NONE</code> - (Default) AutoImport is off. Amazon FSx only updates file and directory listings from the linked S3 bucket when the file system is created. FSx does not update the file and directory listing for any new or changed objects after choosing this option.</p> </li> <li> <p> <code>NEW</code> - AutoImport is on. Amazon FSx automatically imports directory listings of any new objects added to the linked S3 bucket that do not currently exist in the FSx file system. </p> </li> <li> <p> <code>NEW_CHANGED</code> - AutoImport is on. Amazon FSx automatically imports file and directory listings of any new objects added to the S3 bucket and any existing objects that are changed in the S3 bucket after you choose this option.</p> </li> <li> <p> <code>NEW_CHANGED_DELETED</code> - AutoImport is on. Amazon FSx automatically imports file and directory listings of any new objects added to the S3 bucket, any existing objects that are changed in the S3 bucket, and any objects that were deleted in the S3 bucket.</p> </li> </ul> <p>This parameter is not supported for file systems with a data repository association.</p>',
          }),
      )
      .exactOptional(),
    DataCompressionType: z
      .intersection(
        DataCompressionTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Sets the data compression configuration for the file system. <code>DataCompressionType</code> can have the following values:</p> <ul> <li> <p> <code>NONE</code> - Data compression is turned off for the file system.</p> </li> <li> <p> <code>LZ4</code> - Data compression is turned on with the LZ4 algorithm.</p> </li> </ul> <p>If you don\'t use <code>DataCompressionType</code>, the file system retains its current data compression configuration.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/data-compression.html">Lustre data compression</a>.</p>',
          }),
      )
      .exactOptional(),
    LogConfiguration: z
      .intersection(
        LustreLogCreateConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The Lustre logging configuration used when updating an Amazon FSx for Lustre file system. When logging is enabled, Lustre logs error and warning events for data repositories associated with your file system to Amazon CloudWatch Logs.',
          }),
      )
      .exactOptional(),
    RootSquashConfiguration: z
      .intersection(
        LustreRootSquashConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The Lustre root squash configuration used when updating an Amazon FSx for Lustre file system. When enabled, root squash restricts root-level access from clients that try to access your file system as a root user.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration object for Amazon FSx for Lustre file systems used in the <code>UpdateFileSystem</code> operation.',
  })

export type UpdateFileSystemLustreConfiguration = z.infer<
  typeof UpdateFileSystemLustreConfigurationSchema
>

export const UpdateFileSystemOntapConfigurationSchema = z
  .object({
    AutomaticBackupRetentionDays: AutomaticBackupRetentionDaysSchema.exactOptional(),
    DailyAutomaticBackupStartTime: DailyTimeSchema.exactOptional(),
    FsxAdminPassword: z
      .intersection(
        AdminPasswordSchema,
        z
          .any()
          .meta({
            description: 'The ONTAP administrative password for the <code>fsxadmin</code> user.',
          }),
      )
      .exactOptional(),
    WeeklyMaintenanceStartTime: WeeklyTimeSchema.exactOptional(),
    DiskIopsConfiguration: z
      .intersection(
        DiskIopsConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The SSD IOPS (input/output operations per second) configuration for an Amazon FSx for NetApp ONTAP file system. The default is 3 IOPS per GB of storage capacity, but you can provision additional IOPS per GB of storage. The configuration consists of an IOPS mode (<code>AUTOMATIC</code> or <code>USER_PROVISIONED</code>), and in the case of <code>USER_PROVISIONED</code> IOPS, the total number of SSD IOPS provisioned.',
          }),
      )
      .exactOptional(),
    ThroughputCapacity: z
      .intersection(
        MegabytesPerSecondSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the throughput of an FSx for NetApp ONTAP file system, measured in megabytes per second (MBps). Valid values are 128, 256, 512, 1024, 2048, and 4096 MBps.',
          }),
      )
      .exactOptional(),
    AddRouteTableIds: z
      .intersection(
        RouteTableIdsSchema,
        z
          .any()
          .meta({
            description:
              '(Multi-AZ only) A list of IDs of new virtual private cloud (VPC) route tables to associate (add) with your Amazon FSx for NetApp ONTAP file system.',
          }),
      )
      .exactOptional(),
    RemoveRouteTableIds: z
      .intersection(
        RouteTableIdsSchema,
        z
          .any()
          .meta({
            description:
              '(Multi-AZ only) A list of IDs of existing virtual private cloud (VPC) route tables to disassociate (remove) from your Amazon FSx for NetApp ONTAP file system. You can use the API operation to retrieve the list of VPC route table IDs for a file system.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The configuration updates for an Amazon FSx for NetApp ONTAP file system.',
  })

export type UpdateFileSystemOntapConfiguration = z.infer<
  typeof UpdateFileSystemOntapConfigurationSchema
>

export const UpdateFileSystemOpenZFSConfigurationSchema = z
  .object({
    AutomaticBackupRetentionDays: AutomaticBackupRetentionDaysSchema.exactOptional(),
    CopyTagsToBackups: z
      .intersection(
        FlagSchema,
        z
          .any()
          .meta({
            description:
              "A Boolean value indicating whether tags for the file system should be copied to backups. This value defaults to <code>false</code>. If it's set to <code>true</code>, all tags for the file system are copied to all automatic and user-initiated backups where the user doesn't specify tags. If this value is <code>true</code> and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the file system, regardless of this value.",
          }),
      )
      .exactOptional(),
    CopyTagsToVolumes: z
      .intersection(
        FlagSchema,
        z
          .any()
          .meta({
            description:
              "A Boolean value indicating whether tags for the volume should be copied to snapshots. This value defaults to <code>false</code>. If it's set to <code>true</code>, all tags for the volume are copied to snapshots where the user doesn't specify tags. If this value is <code>true</code> and you specify one or more tags, only the specified tags are copied to snapshots. If you specify one or more tags when creating the snapshot, no tags are copied from the volume, regardless of this value.",
          }),
      )
      .exactOptional(),
    DailyAutomaticBackupStartTime: DailyTimeSchema.exactOptional(),
    ThroughputCapacity: z
      .intersection(
        MegabytesPerSecondSchema,
        z
          .any()
          .meta({
            description:
              '<p>The throughput of an Amazon FSx for OpenZFS file system, measured in megabytes per second&#x2028; (MB/s). Valid values depend on the DeploymentType you choose, as follows:</p> <ul> <li> <p>For <code>SINGLE_AZ_1</code>, valid values are 64, 128, 256, 512, 1024, 2048, 3072, or 4096 MB/s.</p> </li> <li> <p>For <code>SINGLE_AZ_2</code>, valid values are 160, 320, 640, 1280, 2560, 3840, 5120, 7680, or 10240 MB/s.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    WeeklyMaintenanceStartTime: WeeklyTimeSchema.exactOptional(),
    DiskIopsConfiguration: DiskIopsConfigurationSchema.exactOptional(),
  })
  .meta({ description: 'The configuration updates for an Amazon FSx for OpenZFS file system.' })

export type UpdateFileSystemOpenZFSConfiguration = z.infer<
  typeof UpdateFileSystemOpenZFSConfigurationSchema
>

export const UpdateFileSystemRequestSchema = z
  .object({
    FileSystemId: z.intersection(
      FileSystemIdSchema,
      z.any().meta({ description: 'The ID of the file system that you are updating.' }),
    ),
    ClientRequestToken: z
      .intersection(
        ClientRequestTokenSchema,
        z
          .any()
          .meta({
            description:
              'A string of up to 63 ASCII characters that Amazon FSx uses to ensure idempotent updates. This string is automatically filled on your behalf when you use the Command Line Interface (CLI) or an Amazon Web Services SDK.',
          }),
      )
      .exactOptional(),
    StorageCapacity: z
      .intersection(
        StorageCapacitySchema,
        z
          .any()
          .meta({
            description:
              '<p>Use this parameter to increase the storage capacity of an FSx for Windows File Server, FSx for Lustre, FSx for OpenZFS, or FSx for ONTAP file system. Specifies the storage capacity target value, in GiB, to increase the storage capacity for the file system that you\'re updating. </p> <note> <p>You can\'t make a storage capacity increase request if there is an existing storage capacity increase request in progress.</p> </note> <p>For Lustre file systems, the storage capacity target value can be the following:</p> <ul> <li> <p>For <code>SCRATCH_2</code>, <code>PERSISTENT_1</code>, and <code>PERSISTENT_2 SSD</code> deployment types, valid values are in multiples of 2400 GiB. The value must be greater than the current storage capacity.</p> </li> <li> <p>For <code>PERSISTENT HDD</code> file systems, valid values are multiples of 6000 GiB for 12-MBps throughput per TiB file systems and multiples of 1800 GiB for 40-MBps throughput per TiB file systems. The values must be greater than the current storage capacity.</p> </li> <li> <p>For <code>SCRATCH_1</code> file systems, you can\'t increase the storage capacity.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/LustreGuide/managing-storage-capacity.html">Managing storage and throughput capacity</a> in the <i>FSx for Lustre User Guide</i>.</p> <p>For FSx for OpenZFS file systems, the storage capacity target value must be at least 10 percent greater than the current storage capacity value. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/managing-storage-capacity.html">Managing storage capacity</a> in the <i>FSx for OpenZFS User Guide</i>.</p> <p>For Windows file systems, the storage capacity target value must be at least 10 percent greater than the current storage capacity value. To increase storage capacity, the file system must have at least 16 MBps of throughput capacity. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/WindowsGuide/managing-storage-capacity.html">Managing storage capacity</a> in the <i>Amazon FSx for Windows File Server User Guide</i>.</p> <p>For ONTAP file systems, the storage capacity target value must be at least 10 percent greater than the current storage capacity value. For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/managing-storage-capacity.html">Managing storage capacity and provisioned IOPS</a> in the <i>Amazon FSx for NetApp ONTAP User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    WindowsConfiguration: z
      .intersection(
        UpdateFileSystemWindowsConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration updates for an Amazon FSx for Windows File Server file system.',
          }),
      )
      .exactOptional(),
    LustreConfiguration: UpdateFileSystemLustreConfigurationSchema.exactOptional(),
    OntapConfiguration: UpdateFileSystemOntapConfigurationSchema.exactOptional(),
    OpenZFSConfiguration: z
      .intersection(
        UpdateFileSystemOpenZFSConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The configuration updates for an Amazon FSx for OpenZFS file system.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The request object for the <code>UpdateFileSystem</code> operation.' })

export type UpdateFileSystemRequest = z.infer<typeof UpdateFileSystemRequestSchema>

export const UpdateSnapshotResponseSchema = z.object({
  Snapshot: z
    .intersection(
      SnapshotSchema,
      z
        .any()
        .meta({
          description:
            'Returned after a successful <code>UpdateSnapshot</code> operation, describing the snapshot that you updated.',
        }),
    )
    .exactOptional(),
})

export type UpdateSnapshotResponse = z.infer<typeof UpdateSnapshotResponseSchema>

export const UpdateSnapshotRequestSchema = z.object({
  ClientRequestToken: ClientRequestTokenSchema.exactOptional(),
  Name: z.intersection(
    SnapshotNameSchema,
    z.any().meta({ description: 'The name of the snapshot to update.' }),
  ),
  SnapshotId: z.intersection(
    SnapshotIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the snapshot that you want to update, in the format <code>fsvolsnap-0123456789abcdef0</code>.',
      }),
  ),
})

export type UpdateSnapshotRequest = z.infer<typeof UpdateSnapshotRequestSchema>

export const UpdateStorageVirtualMachineResponseSchema = z.object({
  StorageVirtualMachine: StorageVirtualMachineSchema.exactOptional(),
})

export type UpdateStorageVirtualMachineResponse = z.infer<
  typeof UpdateStorageVirtualMachineResponseSchema
>

export const UpdateSvmActiveDirectoryConfigurationSchema = z
  .object({
    SelfManagedActiveDirectoryConfiguration:
      SelfManagedActiveDirectoryConfigurationUpdatesSchema.exactOptional(),
  })
  .meta({
    description:
      'Updates the Microsoft Active Directory (AD) configuration of an SVM joined to an AD. Please note, account credentials are not returned in the response payload.',
  })

export type UpdateSvmActiveDirectoryConfiguration = z.infer<
  typeof UpdateSvmActiveDirectoryConfigurationSchema
>

export const UpdateStorageVirtualMachineRequestSchema = z.object({
  ActiveDirectoryConfiguration: z
    .intersection(
      UpdateSvmActiveDirectoryConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Updates the Microsoft Active Directory (AD) configuration for an SVM that is joined to an AD.',
        }),
    )
    .exactOptional(),
  ClientRequestToken: ClientRequestTokenSchema.exactOptional(),
  StorageVirtualMachineId: z.intersection(
    StorageVirtualMachineIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the SVM that you want to update, in the format <code>svm-0123456789abcdef0</code>.',
      }),
  ),
  SvmAdminPassword: z
    .intersection(
      AdminPasswordSchema,
      z.any().meta({ description: 'Enter a new SvmAdminPassword if you are updating it.' }),
    )
    .exactOptional(),
})

export type UpdateStorageVirtualMachineRequest = z.infer<
  typeof UpdateStorageVirtualMachineRequestSchema
>

export const UpdateVolumeResponseSchema = z.object({
  Volume: z
    .intersection(
      VolumeSchema,
      z
        .any()
        .meta({
          description:
            'A description of the volume just updated. Returned after a successful <code>UpdateVolume</code> API operation.',
        }),
    )
    .exactOptional(),
})

export type UpdateVolumeResponse = z.infer<typeof UpdateVolumeResponseSchema>

export const UpdateOntapVolumeConfigurationSchema = z
  .object({
    JunctionPath: z
      .intersection(
        JunctionPathSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the location in the SVM's namespace where the volume is mounted. The <code>JunctionPath</code> must have a leading forward slash, such as <code>/vol3</code>.",
          }),
      )
      .exactOptional(),
    SecurityStyle: z
      .intersection(
        SecurityStyleSchema,
        z
          .any()
          .meta({
            description:
              'The security style for the volume, which can be <code>UNIX</code>. <code>NTFS</code>, or <code>MIXED</code>.',
          }),
      )
      .exactOptional(),
    SizeInMegabytes: z
      .intersection(
        VolumeCapacitySchema,
        z.any().meta({ description: 'Specifies the size of the volume in megabytes.' }),
      )
      .exactOptional(),
    StorageEfficiencyEnabled: z
      .intersection(
        FlagSchema,
        z
          .any()
          .meta({
            description:
              'Default is <code>false</code>. Set to true to enable the deduplication, compression, and compaction storage efficiency features on the volume.',
          }),
      )
      .exactOptional(),
    TieringPolicy: z
      .intersection(
        TieringPolicySchema,
        z.any().meta({ description: "Update the volume's data tiering policy." }),
      )
      .exactOptional(),
    SnapshotPolicy: z
      .intersection(
        SnapshotPolicySchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the snapshot policy for the volume. There are three built-in snapshot policies:</p> <ul> <li> <p> <code>default</code>: This is the default policy. A maximum of six hourly snapshots taken five minutes past the hour. A maximum of two daily snapshots taken Monday through Saturday at 10 minutes after midnight. A maximum of two weekly snapshots taken every Sunday at 15 minutes after midnight.</p> </li> <li> <p> <code>default-1weekly</code>: This policy is the same as the <code>default</code> policy except that it only retains one snapshot from the weekly schedule.</p> </li> <li> <p> <code>none</code>: This policy does not take any snapshots. This policy can be assigned to volumes to prevent automatic snapshots from being taken.</p> </li> </ul> <p>You can also provide the name of a custom policy that you created with the ONTAP CLI or REST API.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/snapshots-ontap.html#snapshot-policies">Snapshot policies</a> in the <i>Amazon FSx for NetApp ONTAP User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    CopyTagsToBackups: z
      .intersection(
        FlagSchema,
        z
          .any()
          .meta({
            description:
              "A boolean flag indicating whether tags for the volume should be copied to backups. This value defaults to false. If it's set to true, all tags for the volume are copied to all automatic and user-initiated backups where the user doesn't specify tags. If this value is true, and you specify one or more tags, only the specified tags are copied to backups. If you specify one or more tags when creating a user-initiated backup, no tags are copied from the volume, regardless of this value.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Used to specify changes to the ONTAP configuration for the volume you are updating.',
  })

export type UpdateOntapVolumeConfiguration = z.infer<typeof UpdateOntapVolumeConfigurationSchema>

export const UpdateOpenZFSVolumeConfigurationSchema = z
  .object({
    StorageCapacityReservationGiB: z
      .intersection(
        IntegerNoMaxFromNegativeOneSchema,
        z
          .any()
          .meta({
            description:
              "The amount of storage in gibibytes (GiB) to reserve from the parent volume. You can't reserve more storage than the parent volume has reserved. You can specify a value of <code>-1</code> to unset a volume's storage capacity reservation.",
          }),
      )
      .exactOptional(),
    StorageCapacityQuotaGiB: z
      .intersection(
        IntegerNoMaxFromNegativeOneSchema,
        z
          .any()
          .meta({
            description:
              "The maximum amount of storage in gibibytes (GiB) that the volume can use from its parent. You can specify a quota larger than the storage on the parent volume. You can specify a value of <code>-1</code> to unset a volume's storage capacity quota.",
          }),
      )
      .exactOptional(),
    RecordSizeKiB: z
      .intersection(
        IntegerRecordSizeKiBSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the record size of an OpenZFS volume, in kibibytes (KiB). Valid values are 4, 8, 16, 32, 64, 128, 256, 512, or 1024 KiB. The default is 128 KiB. Most workloads should use the default record size. Database workflows can benefit from a smaller record size, while streaming workflows can benefit from a larger record size. For additional guidance on when to set a custom record size, see <a href="https://docs.aws.amazon.com/fsx/latest/OpenZFSGuide/performance.html#performance-tips-zfs"> Tips for maximizing performance</a> in the <i>Amazon FSx for OpenZFS User Guide</i>.',
          }),
      )
      .exactOptional(),
    DataCompressionType: z
      .intersection(
        OpenZFSDataCompressionTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies the method used to compress the data on the volume. The compression type is <code>NONE</code> by default.</p> <ul> <li> <p> <code>NONE</code> - Doesn't compress the data on the volume. <code>NONE</code> is the default.</p> </li> <li> <p> <code>ZSTD</code> - Compresses the data in the volume using the Zstandard (ZSTD) compression algorithm. Compared to LZ4, Z-Standard provides a better compression ratio to minimize on-disk storage utilization.</p> </li> <li> <p> <code>LZ4</code> - Compresses the data in the volume using the LZ4 compression algorithm. Compared to Z-Standard, LZ4 is less compute-intensive and delivers higher write throughput speeds.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    NfsExports: z
      .intersection(
        OpenZFSNfsExportsSchema,
        z
          .any()
          .meta({
            description:
              'The configuration object for mounting a Network File System (NFS) file system.',
          }),
      )
      .exactOptional(),
    UserAndGroupQuotas: z
      .intersection(
        OpenZFSUserAndGroupQuotasSchema,
        z
          .any()
          .meta({
            description:
              'An object specifying how much storage users or groups can use on the volume.',
          }),
      )
      .exactOptional(),
    ReadOnly: z
      .intersection(
        ReadOnlySchema,
        z
          .any()
          .meta({ description: 'A Boolean value indicating whether the volume is read-only.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Used to specify changes to the OpenZFS configuration for the volume that you are updating.',
  })

export type UpdateOpenZFSVolumeConfiguration = z.infer<
  typeof UpdateOpenZFSVolumeConfigurationSchema
>

export const UpdateVolumeRequestSchema = z.object({
  ClientRequestToken: ClientRequestTokenSchema.exactOptional(),
  VolumeId: z.intersection(
    VolumeIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the volume that you want to update, in the format <code>fsvol-0123456789abcdef0</code>.',
      }),
  ),
  OntapConfiguration: z
    .intersection(
      UpdateOntapVolumeConfigurationSchema,
      z.any().meta({ description: 'The configuration of the ONTAP volume that you are updating.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      VolumeNameSchema,
      z
        .any()
        .meta({
          description:
            "The name of the OpenZFS volume. OpenZFS root volumes are automatically named <code>FSX</code>. Child volume names must be unique among their parent volume's children. The name of the volume is part of the mount string for the OpenZFS volume. ",
        }),
    )
    .exactOptional(),
  OpenZFSConfiguration: z
    .intersection(
      UpdateOpenZFSVolumeConfigurationSchema,
      z
        .any()
        .meta({ description: 'The configuration of the OpenZFS volume that you are updating.' }),
    )
    .exactOptional(),
})

export type UpdateVolumeRequest = z.infer<typeof UpdateVolumeRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSSimbaAPIServiceV20180301AssociateFileSystemAliasesHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.AssociateFileSystemAliases'),
    }),
    json: AssociateFileSystemAliasesRequestSchema,
    response: AssociateFileSystemAliasesResponseSchema,
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301CancelDataRepositoryTaskHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.CancelDataRepositoryTask'),
    }),
    json: CancelDataRepositoryTaskRequestSchema,
    response: CancelDataRepositoryTaskResponseSchema,
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301CopyBackupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.CopyBackup'),
  }),
  json: CopyBackupRequestSchema,
  response: CopyBackupResponseSchema,
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301CreateBackupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.CreateBackup'),
  }),
  json: CreateBackupRequestSchema,
  response: CreateBackupResponseSchema,
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301CreateDataRepositoryAssociationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.CreateDataRepositoryAssociation'),
    }),
    json: CreateDataRepositoryAssociationRequestSchema,
    response: CreateDataRepositoryAssociationResponseSchema,
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301CreateDataRepositoryTaskHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.CreateDataRepositoryTask'),
    }),
    json: CreateDataRepositoryTaskRequestSchema,
    response: CreateDataRepositoryTaskResponseSchema,
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301CreateFileCacheHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.CreateFileCache'),
  }),
  json: CreateFileCacheRequestSchema,
  response: CreateFileCacheResponseSchema,
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301CreateFileSystemHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.CreateFileSystem'),
  }),
  json: CreateFileSystemRequestSchema,
  response: CreateFileSystemResponseSchema,
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301CreateFileSystemFromBackupHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.CreateFileSystemFromBackup'),
    }),
    json: CreateFileSystemFromBackupRequestSchema,
    response: CreateFileSystemFromBackupResponseSchema,
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301CreateSnapshotHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.CreateSnapshot'),
  }),
  json: CreateSnapshotRequestSchema,
  response: CreateSnapshotResponseSchema,
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301CreateStorageVirtualMachineHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.CreateStorageVirtualMachine'),
    }),
    json: CreateStorageVirtualMachineRequestSchema,
    response: CreateStorageVirtualMachineResponseSchema,
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301CreateVolumeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.CreateVolume'),
  }),
  json: CreateVolumeRequestSchema,
  response: CreateVolumeResponseSchema,
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301CreateVolumeFromBackupHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.CreateVolumeFromBackup'),
    }),
    json: CreateVolumeFromBackupRequestSchema,
    response: CreateVolumeFromBackupResponseSchema,
  },
)

export const postXAmzTargetAWSSimbaAPIServiceV20180301DeleteBackupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.DeleteBackup'),
  }),
  json: DeleteBackupRequestSchema,
  response: DeleteBackupResponseSchema,
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301DeleteDataRepositoryAssociationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.DeleteDataRepositoryAssociation'),
    }),
    json: DeleteDataRepositoryAssociationRequestSchema,
    response: DeleteDataRepositoryAssociationResponseSchema,
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301DeleteFileCacheHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.DeleteFileCache'),
  }),
  json: DeleteFileCacheRequestSchema,
  response: DeleteFileCacheResponseSchema,
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301DeleteFileSystemHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.DeleteFileSystem'),
  }),
  json: DeleteFileSystemRequestSchema,
  response: DeleteFileSystemResponseSchema,
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301DeleteSnapshotHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.DeleteSnapshot'),
  }),
  json: DeleteSnapshotRequestSchema,
  response: DeleteSnapshotResponseSchema,
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301DeleteStorageVirtualMachineHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.DeleteStorageVirtualMachine'),
    }),
    json: DeleteStorageVirtualMachineRequestSchema,
    response: DeleteStorageVirtualMachineResponseSchema,
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301DeleteVolumeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.DeleteVolume'),
  }),
  json: DeleteVolumeRequestSchema,
  response: DeleteVolumeResponseSchema,
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301DescribeBackupsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.DescribeBackups'),
  }),
  json: DescribeBackupsRequestSchema,
  response: DescribeBackupsResponseSchema,
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301DescribeDataRepositoryAssociationsHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.DescribeDataRepositoryAssociations'),
    }),
    json: DescribeDataRepositoryAssociationsRequestSchema,
    response: DescribeDataRepositoryAssociationsResponseSchema,
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301DescribeDataRepositoryTasksHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.DescribeDataRepositoryTasks'),
    }),
    json: DescribeDataRepositoryTasksRequestSchema,
    response: DescribeDataRepositoryTasksResponseSchema,
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301DescribeFileCachesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.DescribeFileCaches'),
  }),
  json: DescribeFileCachesRequestSchema,
  response: DescribeFileCachesResponseSchema,
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301DescribeFileSystemAliasesHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.DescribeFileSystemAliases'),
    }),
    json: DescribeFileSystemAliasesRequestSchema,
    response: DescribeFileSystemAliasesResponseSchema,
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301DescribeFileSystemsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.DescribeFileSystems'),
  }),
  json: DescribeFileSystemsRequestSchema,
  response: DescribeFileSystemsResponseSchema,
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301DescribeSnapshotsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.DescribeSnapshots'),
  }),
  json: DescribeSnapshotsRequestSchema,
  response: DescribeSnapshotsResponseSchema,
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301DescribeStorageVirtualMachinesHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.DescribeStorageVirtualMachines'),
    }),
    json: DescribeStorageVirtualMachinesRequestSchema,
    response: DescribeStorageVirtualMachinesResponseSchema,
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301DescribeVolumesHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.DescribeVolumes'),
  }),
  json: DescribeVolumesRequestSchema,
  response: DescribeVolumesResponseSchema,
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301DisassociateFileSystemAliasesHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.DisassociateFileSystemAliases'),
    }),
    json: DisassociateFileSystemAliasesRequestSchema,
    response: DisassociateFileSystemAliasesResponseSchema,
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301ListTagsForResourceHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301ReleaseFileSystemNfsV3LocksHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.ReleaseFileSystemNfsV3Locks'),
    }),
    json: ReleaseFileSystemNfsV3LocksRequestSchema,
    response: ReleaseFileSystemNfsV3LocksResponseSchema,
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301RestoreVolumeFromSnapshotHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.RestoreVolumeFromSnapshot'),
    }),
    json: RestoreVolumeFromSnapshotRequestSchema,
    response: RestoreVolumeFromSnapshotResponseSchema,
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301TagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301UntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301UpdateDataRepositoryAssociationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.UpdateDataRepositoryAssociation'),
    }),
    json: UpdateDataRepositoryAssociationRequestSchema,
    response: UpdateDataRepositoryAssociationResponseSchema,
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301UpdateFileCacheHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.UpdateFileCache'),
  }),
  json: UpdateFileCacheRequestSchema,
  response: UpdateFileCacheResponseSchema,
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301UpdateFileSystemHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.UpdateFileSystem'),
  }),
  json: UpdateFileSystemRequestSchema,
  response: UpdateFileSystemResponseSchema,
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301UpdateSnapshotHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.UpdateSnapshot'),
  }),
  json: UpdateSnapshotRequestSchema,
  response: UpdateSnapshotResponseSchema,
})

export const postXAmzTargetAWSSimbaAPIServiceV20180301UpdateStorageVirtualMachineHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.UpdateStorageVirtualMachine'),
    }),
    json: UpdateStorageVirtualMachineRequestSchema,
    response: UpdateStorageVirtualMachineResponseSchema,
  })

export const postXAmzTargetAWSSimbaAPIServiceV20180301UpdateVolumeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSSimbaAPIService_v20180301.UpdateVolume'),
  }),
  json: UpdateVolumeRequestSchema,
  response: UpdateVolumeResponseSchema,
})
