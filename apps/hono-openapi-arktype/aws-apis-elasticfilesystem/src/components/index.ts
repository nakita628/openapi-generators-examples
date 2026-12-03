import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ClientTokenSchema = type('string')
  .and(/.+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'ClientToken' })

export type ClientToken = typeof ClientTokenSchema.infer

export const NameSchema = type('string').configure({ ref: 'Name' })

export type Name = typeof NameSchema.infer

export const TagKeySchema = type('string')
  .and(/^(?![aA]{1}[wW]{1}[sS]{1}:)([\p{L}\p{Z}\p{N}_.:\/=+\-@]+)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe("The tag key (String). The key can't start with <code>aws:</code>."),
  ),
  Value: type(TagValueSchema).and(type('unknown').describe('The value of the tag key.')),
})
  .describe(
    'A tag is a key-value pair. Allowed characters are letters, white space, and numbers that can be represented in UTF-8, and the following characters:<code> + - = . _ : /</code>.',
  )
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const TagsSchema = type(TagSchema).array().configure({ ref: 'Tags' })

export type Tags = typeof TagsSchema.infer

export const AccessPointIdSchema = type('string')
  .and(
    /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\/fsap-[0-9a-f]{8,40}|fsap-[0-9a-f]{8,40})$/,
  )
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'AccessPointId' })

export type AccessPointId = typeof AccessPointIdSchema.infer

export const AccessPointArnSchema = type('string')
  .and(/^arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\/fsap-[0-9a-f]{8,40}$/)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'AccessPointArn' })

export type AccessPointArn = typeof AccessPointArnSchema.infer

export const FileSystemIdSchema = type('string')
  .and(
    /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$/,
  )
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'FileSystemId' })

export type FileSystemId = typeof FileSystemIdSchema.infer

export const UidSchema = type('number.integer >= 0 & number.integer <= 4294967295').configure({
  ref: 'Uid',
})

export type Uid = typeof UidSchema.infer

export const GidSchema = type('number.integer >= 0 & number.integer <= 4294967295').configure({
  ref: 'Gid',
})

export type Gid = typeof GidSchema.infer

export const SecondaryGidsSchema = type(type(GidSchema).array())
  .and(type('0 <= unknown[] <= 16'))
  .configure({ ref: 'SecondaryGids' })

export type SecondaryGids = typeof SecondaryGidsSchema.infer

export const PosixUserSchema = type({
  Uid: type(UidSchema).and(
    type('unknown').describe(
      'The POSIX user ID used for all file system operations using this access point.',
    ),
  ),
  Gid: type(GidSchema).and(
    type('unknown').describe(
      'The POSIX group ID used for all file system operations using this access point.',
    ),
  ),
  'SecondaryGids?': type(SecondaryGidsSchema).and(
    type('unknown').describe(
      'Secondary POSIX group IDs used for all file system operations using this access point.',
    ),
  ),
})
  .describe(
    'The full POSIX identity, including the user ID, group ID, and any secondary group IDs, on the access point that is used for all file system operations performed by NFS clients using the access point.',
  )
  .configure({ ref: 'PosixUser' })

export type PosixUser = typeof PosixUserSchema.infer

export const PathSchema = type('string')
  .and(/^(\/|(\/(?!\.)+[^$#<>;`|&?{}^*\/\n]+){1,4})$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .configure({ ref: 'Path' })

export type Path = typeof PathSchema.infer

export const OwnerUidSchema = type('number.integer >= 0 & number.integer <= 4294967295').configure({
  ref: 'OwnerUid',
})

export type OwnerUid = typeof OwnerUidSchema.infer

export const OwnerGidSchema = type('number.integer >= 0 & number.integer <= 4294967295').configure({
  ref: 'OwnerGid',
})

export type OwnerGid = typeof OwnerGidSchema.infer

export const PermissionsSchema = type('string')
  .and(/^[0-7]{3,4}$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
  .configure({ ref: 'Permissions' })

export type Permissions = typeof PermissionsSchema.infer

export const CreationInfoSchema = type({
  OwnerUid: type(OwnerUidSchema).and(
    type('unknown').describe(
      'Specifies the POSIX user ID to apply to the <code>RootDirectory</code>. Accepts values from 0 to 2^32 (4294967295).',
    ),
  ),
  OwnerGid: type(OwnerGidSchema).and(
    type('unknown').describe(
      'Specifies the POSIX group ID to apply to the <code>RootDirectory</code>. Accepts values from 0 to 2^32 (4294967295).',
    ),
  ),
  Permissions: type(PermissionsSchema).and(
    type('unknown').describe(
      "Specifies the POSIX permissions to apply to the <code>RootDirectory</code>, in the format of an octal number representing the file's mode bits.",
    ),
  ),
})
  .describe(
    "<p>Required if the <code>RootDirectory</code> &gt; <code>Path</code> specified does not exist. Specifies the POSIX IDs and permissions to apply to the access point's <code>RootDirectory</code> &gt; <code>Path</code>. If the access point root directory does not exist, EFS creates it with these settings when a client connects to the access point. When specifying <code>CreationInfo</code>, you must include values for all properties. </p> <p>Amazon EFS creates a root directory only if you have provided the CreationInfo: OwnUid, OwnGID, and permissions for the directory. If you do not provide this information, Amazon EFS does not create the root directory. If the root directory does not exist, attempts to mount using the access point will fail.</p> <important> <p>If you do not provide <code>CreationInfo</code> and the specified <code>RootDirectory</code> does not exist, attempts to mount the file system using the access point will fail.</p> </important>",
  )
  .configure({ ref: 'CreationInfo' })

export type CreationInfo = typeof CreationInfoSchema.infer

export const RootDirectorySchema = type({
  'Path?': type(PathSchema).and(
    type('unknown').describe(
      'Specifies the path on the EFS file system to expose as the root directory to NFS clients using the access point to access the EFS file system. A path can have up to four subdirectories. If the specified path does not exist, you are required to provide the <code>CreationInfo</code>.',
    ),
  ),
  'CreationInfo?': type(CreationInfoSchema).and(
    type('unknown').describe(
      "<p>(Optional) Specifies the POSIX IDs and permissions to apply to the access point's <code>RootDirectory</code>. If the <code>RootDirectory</code> &gt; <code>Path</code> specified does not exist, EFS creates the root directory using the <code>CreationInfo</code> settings when a client connects to an access point. When specifying the <code>CreationInfo</code>, you must provide values for all properties. </p> <important> <p>If you do not provide <code>CreationInfo</code> and the specified <code>RootDirectory</code> &gt; <code>Path</code> does not exist, attempts to mount the file system using the access point will fail.</p> </important>",
    ),
  ),
})
  .describe(
    "Specifies the directory on the Amazon EFS file system that the access point provides access to. The access point exposes the specified file system path as the root directory of your file system to applications using the access point. NFS clients using the access point can only access data in the access point's <code>RootDirectory</code> and it's subdirectories.",
  )
  .configure({ ref: 'RootDirectory' })

export type RootDirectory = typeof RootDirectorySchema.infer

export const AwsAccountIdSchema = type('string')
  .and(/^(\d{12})|(\d{4}-\d{4}-\d{4})$/)
  .narrow((data, ctx) => [...data].length <= 14 || ctx.mustBe('at most 14 characters'))
  .configure({ ref: 'AwsAccountId' })

export type AwsAccountId = typeof AwsAccountIdSchema.infer

export const LifeCycleStateSchema = type(
  "'creating' | 'available' | 'updating' | 'deleting' | 'deleted' | 'error'",
).configure({ ref: 'LifeCycleState' })

export type LifeCycleState = typeof LifeCycleStateSchema.infer

export const AccessPointDescriptionSchema = type({
  'ClientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'The opaque string specified in the request to ensure idempotent creation.',
    ),
  ),
  'Name?': type(NameSchema).and(
    type('unknown').describe(
      'The name of the access point. This is the value of the <code>Name</code> tag.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'The tags associated with the access point, presented as an array of Tag objects.',
    ),
  ),
  'AccessPointId?': type(AccessPointIdSchema).and(
    type('unknown').describe('The ID of the access point, assigned by Amazon EFS.'),
  ),
  'AccessPointArn?': type(AccessPointArnSchema).and(
    type('unknown').describe(
      'The unique Amazon Resource Name (ARN) associated with the access point.',
    ),
  ),
  'FileSystemId?': type(FileSystemIdSchema).and(
    type('unknown').describe('The ID of the EFS file system that the access point applies to.'),
  ),
  'PosixUser?': type(PosixUserSchema).and(
    type('unknown').describe(
      'The full POSIX identity, including the user ID, group ID, and secondary group IDs on the access point that is used for all file operations by NFS clients using the access point.',
    ),
  ),
  'RootDirectory?': type(RootDirectorySchema).and(
    type('unknown').describe(
      'The directory on the Amazon EFS file system that the access point exposes as the root directory to NFS clients using the access point.',
    ),
  ),
  'OwnerId?': type(AwsAccountIdSchema).and(
    type('unknown').describe(
      'Identifies the Amazon Web Services account that owns the access point resource.',
    ),
  ),
  'LifeCycleState?': type(LifeCycleStateSchema).and(
    type('unknown').describe('Identifies the lifecycle phase of the access point.'),
  ),
})
  .describe('Provides a description of an EFS file system access point.')
  .configure({ ref: 'AccessPointDescription' })

export type AccessPointDescription = typeof AccessPointDescriptionSchema.infer

export const BadRequestSchema = type('unknown').configure({ ref: 'BadRequest' })

export type BadRequest = typeof BadRequestSchema.infer

export const AccessPointAlreadyExistsSchema = type('unknown').configure({
  ref: 'AccessPointAlreadyExists',
})

export type AccessPointAlreadyExists = typeof AccessPointAlreadyExistsSchema.infer

export const IncorrectFileSystemLifeCycleStateSchema = type('unknown').configure({
  ref: 'IncorrectFileSystemLifeCycleState',
})

export type IncorrectFileSystemLifeCycleState = typeof IncorrectFileSystemLifeCycleStateSchema.infer

export const InternalServerErrorSchema = type('unknown').configure({ ref: 'InternalServerError' })

export type InternalServerError = typeof InternalServerErrorSchema.infer

export const FileSystemNotFoundSchema = type('unknown').configure({ ref: 'FileSystemNotFound' })

export type FileSystemNotFound = typeof FileSystemNotFoundSchema.infer

export const AccessPointLimitExceededSchema = type('unknown').configure({
  ref: 'AccessPointLimitExceeded',
})

export type AccessPointLimitExceeded = typeof AccessPointLimitExceededSchema.infer

export const ThrottlingExceptionSchema = type('unknown').configure({ ref: 'ThrottlingException' })

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const CreationTokenSchema = type('string')
  .and(/.+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'CreationToken' })

export type CreationToken = typeof CreationTokenSchema.infer

export const FileSystemArnSchema = type('string').configure({ ref: 'FileSystemArn' })

export type FileSystemArn = typeof FileSystemArnSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Timestamp' })

export type Timestamp = typeof TimestampSchema.infer

export const MountTargetCountSchema = type('number.integer >= 0').configure({
  ref: 'MountTargetCount',
})

export type MountTargetCount = typeof MountTargetCountSchema.infer

export const FileSystemSizeValueSchema = type('number.integer >= 0').configure({
  ref: 'FileSystemSizeValue',
})

export type FileSystemSizeValue = typeof FileSystemSizeValueSchema.infer

export const FileSystemNullableSizeValueSchema = type('number.integer >= 0').configure({
  ref: 'FileSystemNullableSizeValue',
})

export type FileSystemNullableSizeValue = typeof FileSystemNullableSizeValueSchema.infer

export const FileSystemSizeSchema = type({
  Value: type(FileSystemSizeValueSchema).and(
    type('unknown').describe(
      'The latest known metered size (in bytes) of data stored in the file system.',
    ),
  ),
  'Timestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time at which the size of data, returned in the <code>Value</code> field, was determined. The value is the integer number of seconds since 1970-01-01T00:00:00Z.',
    ),
  ),
  'ValueInIA?': type(FileSystemNullableSizeValueSchema).and(
    type('unknown').describe(
      'The latest known metered size (in bytes) of data stored in the Infrequent Access storage class.',
    ),
  ),
  'ValueInStandard?': type(FileSystemNullableSizeValueSchema).and(
    type('unknown').describe(
      'The latest known metered size (in bytes) of data stored in the Standard storage class.',
    ),
  ),
})
  .describe(
    "The latest known metered size (in bytes) of data stored in the file system, in its <code>Value</code> field, and the time at which that size was determined in its <code>Timestamp</code> field. The value doesn't represent the size of a consistent snapshot of the file system, but it is eventually consistent when there are no writes to the file system. That is, the value represents the actual size only if the file system is not modified for a period longer than a couple of hours. Otherwise, the value is not necessarily the exact size the file system was at any instant in time.",
  )
  .configure({ ref: 'FileSystemSize' })

export type FileSystemSize = typeof FileSystemSizeSchema.infer

export const PerformanceModeSchema = type("'generalPurpose' | 'maxIO'").configure({
  ref: 'PerformanceMode',
})

export type PerformanceMode = typeof PerformanceModeSchema.infer

export const EncryptedSchema = type('boolean').configure({ ref: 'Encrypted' })

export type Encrypted = typeof EncryptedSchema.infer

export const KmsKeyIdSchema = type('string')
  .and(
    /^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|mrk-[0-9a-f]{32}|alias\/[a-zA-Z0-9\/_-]+|(arn:aws[-a-z]*:kms:[a-z0-9-]+:\d{12}:((key\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})|(key\/mrk-[0-9a-f]{32})|(alias\/[a-zA-Z0-9\/_-]+))))$/,
  )
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'KmsKeyId' })

export type KmsKeyId = typeof KmsKeyIdSchema.infer

export const ThroughputModeSchema = type("'bursting' | 'provisioned' | 'elastic'").configure({
  ref: 'ThroughputMode',
})

export type ThroughputMode = typeof ThroughputModeSchema.infer

export const ProvisionedThroughputInMibpsSchema = type('number >= 1').configure({
  ref: 'ProvisionedThroughputInMibps',
})

export type ProvisionedThroughputInMibps = typeof ProvisionedThroughputInMibpsSchema.infer

export const AvailabilityZoneNameSchema = type('string')
  .and(/.+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'AvailabilityZoneName' })

export type AvailabilityZoneName = typeof AvailabilityZoneNameSchema.infer

export const AvailabilityZoneIdSchema = type('string').configure({ ref: 'AvailabilityZoneId' })

export type AvailabilityZoneId = typeof AvailabilityZoneIdSchema.infer

export const FileSystemDescriptionSchema = type({
  OwnerId: type(AwsAccountIdSchema).and(
    type('unknown').describe('The Amazon Web Services account that created the file system.'),
  ),
  CreationToken: type(CreationTokenSchema).and(
    type('unknown').describe('The opaque string specified in the request.'),
  ),
  FileSystemId: type(FileSystemIdSchema).and(
    type('unknown').describe('The ID of the file system, assigned by Amazon EFS.'),
  ),
  'FileSystemArn?': type(FileSystemArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the EFS file system, in the format <code>arn:aws:elasticfilesystem:<i>region</i>:<i>account-id</i>:file-system/<i>file-system-id</i> </code>. Example with sample data: <code>arn:aws:elasticfilesystem:us-west-2:1111333322228888:file-system/fs-01234567</code> ',
    ),
  ),
  CreationTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The time that the file system was created, in seconds (since 1970-01-01T00:00:00Z).',
    ),
  ),
  LifeCycleState: type(LifeCycleStateSchema).and(
    type('unknown').describe('The lifecycle phase of the file system.'),
  ),
  'Name?': type(TagValueSchema).and(
    type('unknown').describe(
      'You can add tags to a file system, including a <code>Name</code> tag. For more information, see <a>CreateFileSystem</a>. If the file system has a <code>Name</code> tag, Amazon EFS returns the value in this field. ',
    ),
  ),
  NumberOfMountTargets: type(MountTargetCountSchema).and(
    type('unknown').describe(
      'The current number of mount targets that the file system has. For more information, see <a>CreateMountTarget</a>.',
    ),
  ),
  SizeInBytes: type(FileSystemSizeSchema).and(
    type('unknown').describe(
      "The latest known metered size (in bytes) of data stored in the file system, in its <code>Value</code> field, and the time at which that size was determined in its <code>Timestamp</code> field. The <code>Timestamp</code> value is the integer number of seconds since 1970-01-01T00:00:00Z. The <code>SizeInBytes</code> value doesn't represent the size of a consistent snapshot of the file system, but it is eventually consistent when there are no writes to the file system. That is, <code>SizeInBytes</code> represents actual size only if the file system is not modified for a period longer than a couple of hours. Otherwise, the value is not the exact size that the file system was at any point in time. ",
    ),
  ),
  PerformanceMode: type(PerformanceModeSchema).and(
    type('unknown').describe('The performance mode of the file system.'),
  ),
  'Encrypted?': type(EncryptedSchema).and(
    type('unknown').describe(
      'A Boolean value that, if true, indicates that the file system is encrypted.',
    ),
  ),
  'KmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe('The ID of an KMS key used to protect the encrypted file system.'),
  ),
  'ThroughputMode?': type(ThroughputModeSchema).and(
    type('unknown').describe(
      'Displays the file system\'s throughput mode. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/performance.html#throughput-modes">Throughput modes</a> in the <i>Amazon EFS User Guide</i>. ',
    ),
  ),
  'ProvisionedThroughputInMibps?': type(ProvisionedThroughputInMibpsSchema).and(
    type('unknown').describe(
      'The amount of provisioned throughput, measured in MiB/s, for the file system. Valid for file systems using <code>ThroughputMode</code> set to <code>provisioned</code>.',
    ),
  ),
  'AvailabilityZoneName?': type(AvailabilityZoneNameSchema).and(
    type('unknown').describe(
      'Describes the Amazon Web Services Availability Zone in which the file system is located, and is valid only for file systems using One Zone storage classes. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/storage-classes.html">Using EFS storage classes</a> in the <i>Amazon EFS User Guide</i>.',
    ),
  ),
  'AvailabilityZoneId?': type(AvailabilityZoneIdSchema).and(
    type('unknown').describe(
      "The unique and consistent identifier of the Availability Zone in which the file system's One Zone storage classes exist. For example, <code>use1-az1</code> is an Availability Zone ID for the us-east-1 Amazon Web Services Region, and it has the same location in every Amazon Web Services account.",
    ),
  ),
  Tags: type(TagsSchema).and(
    type('unknown').describe(
      'The tags associated with the file system, presented as an array of <code>Tag</code> objects.',
    ),
  ),
})
  .describe('A description of the file system.')
  .configure({ ref: 'FileSystemDescription' })

export type FileSystemDescription = typeof FileSystemDescriptionSchema.infer

export const FileSystemAlreadyExistsSchema = type('unknown').configure({
  ref: 'FileSystemAlreadyExists',
})

export type FileSystemAlreadyExists = typeof FileSystemAlreadyExistsSchema.infer

export const FileSystemLimitExceededSchema = type('unknown').configure({
  ref: 'FileSystemLimitExceeded',
})

export type FileSystemLimitExceeded = typeof FileSystemLimitExceededSchema.infer

export const InsufficientThroughputCapacitySchema = type('unknown').configure({
  ref: 'InsufficientThroughputCapacity',
})

export type InsufficientThroughputCapacity = typeof InsufficientThroughputCapacitySchema.infer

export const ThroughputLimitExceededSchema = type('unknown').configure({
  ref: 'ThroughputLimitExceeded',
})

export type ThroughputLimitExceeded = typeof ThroughputLimitExceededSchema.infer

export const UnsupportedAvailabilityZoneSchema = type('unknown').configure({
  ref: 'UnsupportedAvailabilityZone',
})

export type UnsupportedAvailabilityZone = typeof UnsupportedAvailabilityZoneSchema.infer

export const MountTargetIdSchema = type('string')
  .and(/^fsmt-[0-9a-f]{8,40}$/)
  .narrow((data, ctx) => [...data].length >= 13 || ctx.mustBe('at least 13 characters'))
  .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters'))
  .configure({ ref: 'MountTargetId' })

export type MountTargetId = typeof MountTargetIdSchema.infer

export const SubnetIdSchema = type('string')
  .and(/^subnet-[0-9a-f]{8,40}$/)
  .narrow((data, ctx) => [...data].length >= 15 || ctx.mustBe('at least 15 characters'))
  .narrow((data, ctx) => [...data].length <= 47 || ctx.mustBe('at most 47 characters'))
  .configure({ ref: 'SubnetId' })

export type SubnetId = typeof SubnetIdSchema.infer

export const IpAddressSchema = type('string')
  .and(/^[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}$/)
  .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
  .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
  .configure({ ref: 'IpAddress' })

export type IpAddress = typeof IpAddressSchema.infer

export const NetworkInterfaceIdSchema = type('string').configure({ ref: 'NetworkInterfaceId' })

export type NetworkInterfaceId = typeof NetworkInterfaceIdSchema.infer

export const VpcIdSchema = type('string').configure({ ref: 'VpcId' })

export type VpcId = typeof VpcIdSchema.infer

export const MountTargetDescriptionSchema = type({
  'OwnerId?': type(AwsAccountIdSchema).and(
    type('unknown').describe('Amazon Web Services account ID that owns the resource.'),
  ),
  MountTargetId: type(MountTargetIdSchema).and(
    type('unknown').describe('System-assigned mount target ID.'),
  ),
  FileSystemId: type(FileSystemIdSchema).and(
    type('unknown').describe('The ID of the file system for which the mount target is intended.'),
  ),
  SubnetId: type(SubnetIdSchema).and(
    type('unknown').describe("The ID of the mount target's subnet."),
  ),
  LifeCycleState: type(LifeCycleStateSchema).and(
    type('unknown').describe('Lifecycle state of the mount target.'),
  ),
  'IpAddress?': type(IpAddressSchema).and(
    type('unknown').describe(
      'Address at which the file system can be mounted by using the mount target.',
    ),
  ),
  'NetworkInterfaceId?': type(NetworkInterfaceIdSchema).and(
    type('unknown').describe(
      'The ID of the network interface that Amazon EFS created when it created the mount target.',
    ),
  ),
  'AvailabilityZoneId?': type(AvailabilityZoneIdSchema).and(
    type('unknown').describe(
      'The unique and consistent identifier of the Availability Zone that the mount target resides in. For example, <code>use1-az1</code> is an AZ ID for the us-east-1 Region and it has the same location in every Amazon Web Services account.',
    ),
  ),
  'AvailabilityZoneName?': type(AvailabilityZoneNameSchema).and(
    type('unknown').describe(
      'The name of the Availability Zone in which the mount target is located. Availability Zones are independently mapped to names for each Amazon Web Services account. For example, the Availability Zone <code>us-east-1a</code> for your Amazon Web Services account might not be the same location as <code>us-east-1a</code> for another Amazon Web Services account.',
    ),
  ),
  'VpcId?': type(VpcIdSchema).and(
    type('unknown').describe(
      'The virtual private cloud (VPC) ID that the mount target is configured in.',
    ),
  ),
})
  .describe('Provides a description of a mount target.')
  .configure({ ref: 'MountTargetDescription' })

export type MountTargetDescription = typeof MountTargetDescriptionSchema.infer

export const SecurityGroupSchema = type('string')
  .and(/^sg-[0-9a-f]{8,40}/)
  .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
  .narrow((data, ctx) => [...data].length <= 43 || ctx.mustBe('at most 43 characters'))
  .configure({ ref: 'SecurityGroup' })

export type SecurityGroup = typeof SecurityGroupSchema.infer

export const MountTargetConflictSchema = type('unknown').configure({ ref: 'MountTargetConflict' })

export type MountTargetConflict = typeof MountTargetConflictSchema.infer

export const SubnetNotFoundSchema = type('unknown').configure({ ref: 'SubnetNotFound' })

export type SubnetNotFound = typeof SubnetNotFoundSchema.infer

export const NoFreeAddressesInSubnetSchema = type('unknown').configure({
  ref: 'NoFreeAddressesInSubnet',
})

export type NoFreeAddressesInSubnet = typeof NoFreeAddressesInSubnetSchema.infer

export const IpAddressInUseSchema = type('unknown').configure({ ref: 'IpAddressInUse' })

export type IpAddressInUse = typeof IpAddressInUseSchema.infer

export const NetworkInterfaceLimitExceededSchema = type('unknown').configure({
  ref: 'NetworkInterfaceLimitExceeded',
})

export type NetworkInterfaceLimitExceeded = typeof NetworkInterfaceLimitExceededSchema.infer

export const SecurityGroupLimitExceededSchema = type('unknown').configure({
  ref: 'SecurityGroupLimitExceeded',
})

export type SecurityGroupLimitExceeded = typeof SecurityGroupLimitExceededSchema.infer

export const SecurityGroupNotFoundSchema = type('unknown').configure({
  ref: 'SecurityGroupNotFound',
})

export type SecurityGroupNotFound = typeof SecurityGroupNotFoundSchema.infer

export const AvailabilityZonesMismatchSchema = type('unknown').configure({
  ref: 'AvailabilityZonesMismatch',
})

export type AvailabilityZonesMismatch = typeof AvailabilityZonesMismatchSchema.infer

export const RegionNameSchema = type('string')
  .and(/^[a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-{0,1}[0-9]{0,1}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'RegionName' })

export type RegionName = typeof RegionNameSchema.infer

export const ReplicationStatusSchema = type(
  "'ENABLED' | 'ENABLING' | 'DELETING' | 'ERROR'",
).configure({ ref: 'ReplicationStatus' })

export type ReplicationStatus = typeof ReplicationStatusSchema.infer

export const DestinationSchema = type({
  Status: type(ReplicationStatusSchema).and(
    type('unknown').describe(
      'Describes the status of the destination Amazon EFS file system. If the status is <code>ERROR</code>, the destination file system in the replication configuration is in a failed state and is unrecoverable. To access the file system data, restore a backup of the failed file system to a new file system.',
    ),
  ),
  FileSystemId: type(FileSystemIdSchema).and(
    type('unknown').describe('The ID of the destination Amazon EFS file system.'),
  ),
  Region: type(RegionNameSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Region in which the destination file system is located.',
    ),
  ),
  'LastReplicatedTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time when the most recent sync was successfully completed on the destination file system. Any changes to data on the source file system that occurred before this time have been successfully replicated to the destination file system. Any changes that occurred after this time might not be fully replicated.',
    ),
  ),
})
  .describe('Describes the destination file system in the replication configuration.')
  .configure({ ref: 'Destination' })

export type Destination = typeof DestinationSchema.infer

export const DestinationsSchema = type(DestinationSchema).array().configure({ ref: 'Destinations' })

export type Destinations = typeof DestinationsSchema.infer

export const ReplicationConfigurationDescriptionSchema = type({
  SourceFileSystemId: type(FileSystemIdSchema).and(
    type('unknown').describe(
      'The ID of the source Amazon EFS file system that is being replicated.',
    ),
  ),
  SourceFileSystemRegion: type(RegionNameSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Region in which the source Amazon EFS file system is located.',
    ),
  ),
  SourceFileSystemArn: type(FileSystemArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the current source file system in the replication configuration.',
    ),
  ),
  OriginalSourceFileSystemArn: type(FileSystemArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the original source Amazon EFS file system in the replication configuration.',
    ),
  ),
  CreationTime: type(TimestampSchema).and(
    type('unknown').describe('Describes when the replication configuration was created.'),
  ),
  Destinations: type(DestinationsSchema).and(
    type('unknown').describe(
      'An array of destination objects. Only one destination object is supported.',
    ),
  ),
}).configure({ ref: 'ReplicationConfigurationDescription' })

export type ReplicationConfigurationDescription =
  typeof ReplicationConfigurationDescriptionSchema.infer

export const DestinationToCreateSchema = type({
  'Region?': type(RegionNameSchema).and(
    type('unknown').describe(
      'To create a file system that uses Regional storage, specify the Amazon Web Services Region in which to create the destination file system.',
    ),
  ),
  'AvailabilityZoneName?': type(AvailabilityZoneNameSchema).and(
    type('unknown').describe(
      'To create a file system that uses EFS One Zone storage, specify the name of the Availability Zone in which to create the destination file system.',
    ),
  ),
  'KmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>Specifies the Key Management Service (KMS) key that you want to use to encrypt the destination file system. If you do not specify a KMS key, Amazon EFS uses your default KMS key for Amazon EFS, <code>/aws/elasticfilesystem</code>. This ID can be in one of the following formats:</p> <ul> <li> <p>Key ID - The unique identifier of the key, for example <code>1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>ARN - The Amazon Resource Name (ARN) for the key, for example <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>Key alias - A previously created display name for a key, for example <code>alias/projectKey1</code>.</p> </li> <li> <p>Key alias ARN - The ARN for a key alias, for example <code>arn:aws:kms:us-west-2:444455556666:alias/projectKey1</code>.</p> </li> </ul>',
    ),
  ),
})
  .describe('Describes the destination file system to create in the replication configuration.')
  .configure({ ref: 'DestinationToCreate' })

export type DestinationToCreate = typeof DestinationToCreateSchema.infer

export const ValidationExceptionSchema = type('unknown').configure({ ref: 'ValidationException' })

export type ValidationException = typeof ValidationExceptionSchema.infer

export const ReplicationNotFoundSchema = type('unknown').configure({ ref: 'ReplicationNotFound' })

export type ReplicationNotFound = typeof ReplicationNotFoundSchema.infer

export const AccessPointNotFoundSchema = type('unknown').configure({ ref: 'AccessPointNotFound' })

export type AccessPointNotFound = typeof AccessPointNotFoundSchema.infer

export const FileSystemInUseSchema = type('unknown').configure({ ref: 'FileSystemInUse' })

export type FileSystemInUse = typeof FileSystemInUseSchema.infer

export const DependencyTimeoutSchema = type('unknown').configure({ ref: 'DependencyTimeout' })

export type DependencyTimeout = typeof DependencyTimeoutSchema.infer

export const MountTargetNotFoundSchema = type('unknown').configure({ ref: 'MountTargetNotFound' })

export type MountTargetNotFound = typeof MountTargetNotFoundSchema.infer

export const AccessPointDescriptionsSchema = type(AccessPointDescriptionSchema)
  .array()
  .configure({ ref: 'AccessPointDescriptions' })

export type AccessPointDescriptions = typeof AccessPointDescriptionsSchema.infer

export const TokenSchema = type('string')
  .and(/.+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe('Token used for pagination.')
  .configure({ ref: 'Token' })

export type Token = typeof TokenSchema.infer

export const DescribeAccessPointsResponseSchema = type({
  'AccessPoints?': type(AccessPointDescriptionsSchema).and(
    type('unknown').describe('An array of access point descriptions.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'Present if there are more access points than returned in the response. You can use the NextMarker in the subsequent request to fetch the additional descriptions.',
    ),
  ),
}).configure({ ref: 'DescribeAccessPointsResponse' })

export type DescribeAccessPointsResponse = typeof DescribeAccessPointsResponseSchema.infer

export const ResourceIdTypeSchema = type("'LONG_ID' | 'SHORT_ID'")
  .describe('A preference indicating a choice to use 63bit/32bit IDs for all applicable resources.')
  .configure({ ref: 'ResourceIdType' })

export type ResourceIdType = typeof ResourceIdTypeSchema.infer

export const ResourceSchema = type("'FILE_SYSTEM' | 'MOUNT_TARGET'")
  .describe('An EFS resource, for example a file system or a mount target.')
  .configure({ ref: 'Resource' })

export type Resource = typeof ResourceSchema.infer

export const ResourcesSchema = type(ResourceSchema)
  .array()
  .describe('EFS resources to which a preference applies to.')
  .configure({ ref: 'Resources' })

export type Resources = typeof ResourcesSchema.infer

export const ResourceIdPreferenceSchema = type({
  'ResourceIdType?': type(ResourceIdTypeSchema).and(
    type('unknown').describe(
      'Identifies the EFS resource ID preference, either <code>LONG_ID</code> (17 characters) or <code>SHORT_ID</code> (8 characters).',
    ),
  ),
  'Resources?': type(ResourcesSchema).and(
    type('unknown').describe(
      'Identifies the Amazon EFS resources to which the ID preference setting applies, <code>FILE_SYSTEM</code> and <code>MOUNT_TARGET</code>.',
    ),
  ),
})
  .describe(
    "Describes the resource type and its ID preference for the user's Amazon Web Services account, in the current Amazon Web Services Region.",
  )
  .configure({ ref: 'ResourceIdPreference' })

export type ResourceIdPreference = typeof ResourceIdPreferenceSchema.infer

export const DescribeAccountPreferencesResponseSchema = type({
  'ResourceIdPreference?': type(ResourceIdPreferenceSchema).and(
    type('unknown').describe(
      'Describes the resource ID preference setting for the Amazon Web Services account associated with the user making the request, in the current Amazon Web Services Region.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'Present if there are more records than returned in the response. You can use the <code>NextToken</code> in the subsequent request to fetch the additional descriptions.',
    ),
  ),
}).configure({ ref: 'DescribeAccountPreferencesResponse' })

export type DescribeAccountPreferencesResponse =
  typeof DescribeAccountPreferencesResponseSchema.infer

export const StatusSchema = type("'ENABLED' | 'ENABLING' | 'DISABLED' | 'DISABLING'").configure({
  ref: 'Status',
})

export type Status = typeof StatusSchema.infer

export const BackupPolicySchema = type({
  Status: type(StatusSchema).and(
    type('unknown').describe(
      "<p>Describes the status of the file system's backup policy.</p> <ul> <li> <p> <b> <code>ENABLED</code> </b> - EFS is automatically backing up the file system.</p> </li> <li> <p> <b> <code>ENABLING</code> </b> - EFS is turning on automatic backups for the file system.</p> </li> <li> <p> <b> <code>DISABLED</code> </b> - Automatic back ups are turned off for the file system.</p> </li> <li> <p> <b> <code>DISABLING</code> </b> - EFS is turning off automatic backups for the file system.</p> </li> </ul>",
    ),
  ),
})
  .describe(
    'The backup policy for the file system used to create automatic daily backups. If status has a value of <code>ENABLED</code>, the file system is being automatically backed up. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/awsbackup.html#automatic-backups">Automatic backups</a>.',
  )
  .configure({ ref: 'BackupPolicy' })

export type BackupPolicy = typeof BackupPolicySchema.infer

export const BackupPolicyDescriptionSchema = type({
  'BackupPolicy?': type(BackupPolicySchema).and(
    type('unknown').describe(
      "Describes the file system's backup policy, indicating whether automatic backups are turned on or off.",
    ),
  ),
}).configure({ ref: 'BackupPolicyDescription' })

export type BackupPolicyDescription = typeof BackupPolicyDescriptionSchema.infer

export const PolicyNotFoundSchema = type('unknown').configure({ ref: 'PolicyNotFound' })

export type PolicyNotFound = typeof PolicyNotFoundSchema.infer

export const PolicySchema = type('string')
  .and(/[\s\S]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))
  .configure({ ref: 'Policy' })

export type Policy = typeof PolicySchema.infer

export const FileSystemPolicyDescriptionSchema = type({
  'FileSystemId?': type(FileSystemIdSchema).and(
    type('unknown').describe(
      'Specifies the EFS file system to which the <code>FileSystemPolicy</code> applies.',
    ),
  ),
  'Policy?': type(PolicySchema).and(
    type('unknown').describe(
      'The JSON formatted <code>FileSystemPolicy</code> for the EFS file system.',
    ),
  ),
}).configure({ ref: 'FileSystemPolicyDescription' })

export type FileSystemPolicyDescription = typeof FileSystemPolicyDescriptionSchema.infer

export const MarkerSchema = type('string')
  .and(/.+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'Marker' })

export type Marker = typeof MarkerSchema.infer

export const FileSystemDescriptionsSchema = type(FileSystemDescriptionSchema)
  .array()
  .configure({ ref: 'FileSystemDescriptions' })

export type FileSystemDescriptions = typeof FileSystemDescriptionsSchema.infer

export const DescribeFileSystemsResponseSchema = type({
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe('Present if provided by caller in the request (String).'),
  ),
  'FileSystems?': type(FileSystemDescriptionsSchema).and(
    type('unknown').describe('An array of file system descriptions.'),
  ),
  'NextMarker?': type(MarkerSchema).and(
    type('unknown').describe(
      'Present if there are more file systems than returned in the response (String). You can use the <code>NextMarker</code> in the subsequent request to fetch the descriptions.',
    ),
  ),
}).configure({ ref: 'DescribeFileSystemsResponse' })

export type DescribeFileSystemsResponse = typeof DescribeFileSystemsResponseSchema.infer

export const TransitionToIARulesSchema = type(
  "'AFTER_7_DAYS' | 'AFTER_14_DAYS' | 'AFTER_30_DAYS' | 'AFTER_60_DAYS' | 'AFTER_90_DAYS' | 'AFTER_1_DAY'",
).configure({ ref: 'TransitionToIARules' })

export type TransitionToIARules = typeof TransitionToIARulesSchema.infer

export const TransitionToPrimaryStorageClassRulesSchema = type("'AFTER_1_ACCESS'").configure({
  ref: 'TransitionToPrimaryStorageClassRules',
})

export type TransitionToPrimaryStorageClassRules =
  typeof TransitionToPrimaryStorageClassRulesSchema.infer

export const LifecyclePolicySchema = type({
  'TransitionToIA?': type(TransitionToIARulesSchema).and(
    type('unknown').describe(
      " Describes the period of time that a file is not accessed, after which it transitions to IA storage. Metadata operations such as listing the contents of a directory don't count as file access events.",
    ),
  ),
  'TransitionToPrimaryStorageClass?': type(TransitionToPrimaryStorageClassRulesSchema).and(
    type('unknown').describe(
      "Describes when to transition a file from IA storage to primary storage. Metadata operations such as listing the contents of a directory don't count as file access events.",
    ),
  ),
})
  .describe(
    '<p>Describes a policy used by EFS lifecycle management and EFS Intelligent-Tiering that specifies when to transition files into and out of the file system\'s Infrequent Access (IA) storage class. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/lifecycle-management-efs.html">EFS Intelligent‐Tiering and EFS Lifecycle Management</a>.</p> <note> <p>When using the <code>put-lifecycle-configuration</code> CLI command or the <code>PutLifecycleConfiguration</code> API action, Amazon EFS requires that each <code>LifecyclePolicy</code> object have only a single transition. This means that in a request body, <code>LifecyclePolicies</code> must be structured as an array of <code>LifecyclePolicy</code> objects, one object for each transition, <code>TransitionToIA</code>, <code>TransitionToPrimaryStorageClass</code>. For more information, see the request examples in <a>PutLifecycleConfiguration</a>.</p> </note>',
  )
  .configure({ ref: 'LifecyclePolicy' })

export type LifecyclePolicy = typeof LifecyclePolicySchema.infer

export const LifecyclePoliciesSchema = type(type(LifecyclePolicySchema).array())
  .and(type('unknown[] <= 2'))
  .configure({ ref: 'LifecyclePolicies' })

export type LifecyclePolicies = typeof LifecyclePoliciesSchema.infer

export const LifecycleConfigurationDescriptionSchema = type({
  'LifecyclePolicies?': type(LifecyclePoliciesSchema).and(
    type('unknown').describe(
      'An array of lifecycle management policies. EFS supports a maximum of one policy per file system.',
    ),
  ),
}).configure({ ref: 'LifecycleConfigurationDescription' })

export type LifecycleConfigurationDescription = typeof LifecycleConfigurationDescriptionSchema.infer

export const SecurityGroupsSchema = type(type(SecurityGroupSchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'SecurityGroups' })

export type SecurityGroups = typeof SecurityGroupsSchema.infer

export const DescribeMountTargetSecurityGroupsResponseSchema = type({
  SecurityGroups: type(SecurityGroupsSchema).and(
    type('unknown').describe('An array of security groups.'),
  ),
}).configure({ ref: 'DescribeMountTargetSecurityGroupsResponse' })

export type DescribeMountTargetSecurityGroupsResponse =
  typeof DescribeMountTargetSecurityGroupsResponseSchema.infer

export const IncorrectMountTargetStateSchema = type('unknown').configure({
  ref: 'IncorrectMountTargetState',
})

export type IncorrectMountTargetState = typeof IncorrectMountTargetStateSchema.infer

export const MountTargetDescriptionsSchema = type(MountTargetDescriptionSchema)
  .array()
  .configure({ ref: 'MountTargetDescriptions' })

export type MountTargetDescriptions = typeof MountTargetDescriptionsSchema.infer

export const DescribeMountTargetsResponseSchema = type({
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'If the request included the <code>Marker</code>, the response returns that value in this field.',
    ),
  ),
  'MountTargets?': type(MountTargetDescriptionsSchema).and(
    type('unknown').describe(
      "Returns the file system's mount targets as an array of <code>MountTargetDescription</code> objects.",
    ),
  ),
  'NextMarker?': type(MarkerSchema).and(
    type('unknown').describe(
      'If a value is present, there are more mount targets to return. In a subsequent request, you can provide <code>Marker</code> in your request with this value to retrieve the next set of mount targets.',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'DescribeMountTargetsResponse' })

export type DescribeMountTargetsResponse = typeof DescribeMountTargetsResponseSchema.infer

export const ReplicationConfigurationDescriptionsSchema = type(
  ReplicationConfigurationDescriptionSchema,
)
  .array()
  .configure({ ref: 'ReplicationConfigurationDescriptions' })

export type ReplicationConfigurationDescriptions =
  typeof ReplicationConfigurationDescriptionsSchema.infer

export const DescribeReplicationConfigurationsResponseSchema = type({
  'Replications?': type(ReplicationConfigurationDescriptionsSchema).and(
    type('unknown').describe('The collection of replication configurations that is returned.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'You can use the <code>NextToken</code> from the previous response in a subsequent request to fetch the additional descriptions.',
    ),
  ),
}).configure({ ref: 'DescribeReplicationConfigurationsResponse' })

export type DescribeReplicationConfigurationsResponse =
  typeof DescribeReplicationConfigurationsResponseSchema.infer

export const DescribeTagsResponseSchema = type({
  'Marker?': type(MarkerSchema).and(
    type('unknown').describe(
      'If the request included a <code>Marker</code>, the response returns that value in this field.',
    ),
  ),
  Tags: type(TagsSchema).and(
    type('unknown').describe(
      'Returns tags associated with the file system as an array of <code>Tag</code> objects. ',
    ),
  ),
  'NextMarker?': type(MarkerSchema).and(
    type('unknown').describe(
      'If a value is present, there are more tags to return. In a subsequent request, you can provide the value of <code>NextMarker</code> as the value of the <code>Marker</code> parameter in your next request to retrieve the next set of tags.',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'DescribeTagsResponse' })

export type DescribeTagsResponse = typeof DescribeTagsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('An array of the tags for the specified EFS resource.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      ' <code>NextToken</code> is present if the response payload is paginated. You can use <code>NextToken</code> in a subsequent request to fetch the next page of access point descriptions.',
    ),
  ),
}).configure({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const PutAccountPreferencesResponseSchema = type({
  'ResourceIdPreference?': ResourceIdPreferenceSchema,
}).configure({ ref: 'PutAccountPreferencesResponse' })

export type PutAccountPreferencesResponse = typeof PutAccountPreferencesResponseSchema.infer

export const InvalidPolicyExceptionSchema = type('unknown').configure({
  ref: 'InvalidPolicyException',
})

export type InvalidPolicyException = typeof InvalidPolicyExceptionSchema.infer

export const TooManyRequestsSchema = type('unknown').configure({ ref: 'TooManyRequests' })

export type TooManyRequests = typeof TooManyRequestsSchema.infer

export const BackupSchema = type('boolean').configure({ ref: 'Backup' })

export type Backup = typeof BackupSchema.infer

export const BypassPolicyLockoutSafetyCheckSchema = type('boolean').configure({
  ref: 'BypassPolicyLockoutSafetyCheck',
})

export type BypassPolicyLockoutSafetyCheck = typeof BypassPolicyLockoutSafetyCheckSchema.infer

export const CreateAccessPointRequestSchema = type({
  ClientToken: type(ClientTokenSchema).and(
    type('unknown').describe(
      'A string of up to 64 ASCII characters that Amazon EFS uses to ensure idempotent creation.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'Creates tags associated with the access point. Each tag is a key-value pair, each key must be unique. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference Guide</i>.',
    ),
  ),
  FileSystemId: type(FileSystemIdSchema).and(
    type('unknown').describe(
      'The ID of the EFS file system that the access point provides access to.',
    ),
  ),
  'PosixUser?': type(PosixUserSchema).and(
    type('unknown').describe(
      'The operating system user and group applied to all file system requests made using the access point.',
    ),
  ),
  'RootDirectory?': type(RootDirectorySchema).and(
    type('unknown').describe(
      '<p>Specifies the directory on the Amazon EFS file system that the access point exposes as the root directory of your file system to NFS clients using the access point. The clients using the access point can only access the root directory and below. If the <code>RootDirectory</code> &gt; <code>Path</code> specified does not exist, EFS creates it and applies the <code>CreationInfo</code> settings when a client connects to an access point. When specifying a <code>RootDirectory</code>, you must provide the <code>Path</code>, and the <code>CreationInfo</code>.</p> <p>Amazon EFS creates a root directory only if you have provided the CreationInfo: OwnUid, OwnGID, and permissions for the directory. If you do not provide this information, Amazon EFS does not create the root directory. If the root directory does not exist, attempts to mount using the access point will fail.</p>',
    ),
  ),
}).configure({ ref: 'CreateAccessPointRequest' })

export type CreateAccessPointRequest = typeof CreateAccessPointRequestSchema.infer

export const CreateFileSystemRequestSchema = type({
  CreationToken: type(CreationTokenSchema).and(
    type('unknown').describe(
      'A string of up to 64 ASCII characters. Amazon EFS uses this to ensure idempotent creation.',
    ),
  ),
  'PerformanceMode?': type(PerformanceModeSchema).and(
    type('unknown').describe(
      "<p>The performance mode of the file system. We recommend <code>generalPurpose</code> performance mode for most file systems. File systems using the <code>maxIO</code> performance mode can scale to higher levels of aggregate throughput and operations per second with a tradeoff of slightly higher latencies for most file operations. The performance mode can't be changed after the file system has been created.</p> <note> <p>The <code>maxIO</code> mode is not supported on file systems using One Zone storage classes.</p> </note>",
    ),
  ),
  'Encrypted?': type(EncryptedSchema).and(
    type('unknown').describe(
      "A Boolean value that, if true, creates an encrypted file system. When creating an encrypted file system, you have the option of specifying an existing Key Management Service key (KMS key). If you don't specify a KMS key, then the default KMS key for Amazon EFS, <code>/aws/elasticfilesystem</code>, is used to protect the encrypted file system. ",
    ),
  ),
  'KmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the KMS key that you want to use to protect the encrypted file system. This parameter is required only if you want to use a non-default KMS key. If this parameter is not specified, the default KMS key for Amazon EFS is used. You can specify a KMS key ID using the following formats:</p> <ul> <li> <p>Key ID - A unique identifier of the key, for example <code>1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>ARN - An Amazon Resource Name (ARN) for the key, for example <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>Key alias - A previously created display name for a key, for example <code>alias/projectKey1</code>.</p> </li> <li> <p>Key alias ARN - An ARN for a key alias, for example <code>arn:aws:kms:us-west-2:444455556666:alias/projectKey1</code>.</p> </li> </ul> <p>If you use <code>KmsKeyId</code>, you must set the <a>CreateFileSystemRequest$Encrypted</a> parameter to true.</p> <important> <p>EFS accepts only symmetric KMS keys. You cannot use asymmetric KMS keys with Amazon EFS file systems.</p> </important>',
    ),
  ),
  'ThroughputMode?': type(ThroughputModeSchema).and(
    type('unknown').describe(
      '<p>Specifies the throughput mode for the file system. The mode can be <code>bursting</code>, <code>provisioned</code>, or <code>elastic</code>. If you set <code>ThroughputMode</code> to <code>provisioned</code>, you must also set a value for <code>ProvisionedThroughputInMibps</code>. After you create the file system, you can decrease your file system\'s throughput in Provisioned Throughput mode or change between the throughput modes, with certain time restrictions. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/performance.html#provisioned-throughput">Specifying throughput with provisioned mode</a> in the <i>Amazon EFS User Guide</i>. </p> <p>Default is <code>bursting</code>.</p>',
    ),
  ),
  'ProvisionedThroughputInMibps?': type(ProvisionedThroughputInMibpsSchema).and(
    type('unknown').describe(
      'The throughput, measured in MiB/s, that you want to provision for a file system that you\'re creating. Valid values are 1-1024. Required if <code>ThroughputMode</code> is set to <code>provisioned</code>. The upper limit for throughput is 1024 MiB/s. To increase this limit, contact Amazon Web Services Support. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/limits.html#soft-limits">Amazon EFS quotas that you can increase</a> in the <i>Amazon EFS User Guide</i>.',
    ),
  ),
  'AvailabilityZoneName?': type(AvailabilityZoneNameSchema).and(
    type('unknown').describe(
      '<p>Used to create a file system that uses One Zone storage classes. It specifies the Amazon Web Services Availability Zone in which to create the file system. Use the format <code>us-east-1a</code> to specify the Availability Zone. For more information about One Zone storage classes, see <a href="https://docs.aws.amazon.com/efs/latest/ug/storage-classes.html">Using EFS storage classes</a> in the <i>Amazon EFS User Guide</i>.</p> <note> <p>One Zone storage classes are not available in all Availability Zones in Amazon Web Services Regions where Amazon EFS is available.</p> </note>',
    ),
  ),
  'Backup?': type(BackupSchema).and(
    type('unknown').describe(
      '<p>Specifies whether automatic backups are enabled on the file system that you are creating. Set the value to <code>true</code> to enable automatic backups. If you are creating a file system that uses One Zone storage classes, automatic backups are enabled by default. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/awsbackup.html#automatic-backups">Automatic backups</a> in the <i>Amazon EFS User Guide</i>.</p> <p>Default is <code>false</code>. However, if you specify an <code>AvailabilityZoneName</code>, the default is <code>true</code>.</p> <note> <p>Backup is not available in all Amazon Web Services Regions where Amazon EFS is available.</p> </note>',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'Use to create one or more tags associated with the file system. Each tag is a user-defined key-value pair. Name your file system on creation by including a <code>"Key":"Name","Value":"{value}"</code> key-value pair. Each key must be unique. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference Guide</i>.',
    ),
  ),
}).configure({ ref: 'CreateFileSystemRequest' })

export type CreateFileSystemRequest = typeof CreateFileSystemRequestSchema.infer

export const CreateMountTargetRequestSchema = type({
  FileSystemId: type(FileSystemIdSchema).and(
    type('unknown').describe('The ID of the file system for which to create the mount target.'),
  ),
  SubnetId: type(SubnetIdSchema).and(
    type('unknown').describe(
      "The ID of the subnet to add the mount target in. For file systems that use One Zone storage classes, use the subnet that is associated with the file system's Availability Zone.",
    ),
  ),
  'IpAddress?': type(IpAddressSchema).and(
    type('unknown').describe(
      'Valid IPv4 address within the address range of the specified subnet.',
    ),
  ),
  'SecurityGroups?': type(SecurityGroupsSchema).and(
    type('unknown').describe(
      'Up to five VPC security group IDs, of the form <code>sg-xxxxxxxx</code>. These must be for the same VPC as subnet specified.',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'CreateMountTargetRequest' })

export type CreateMountTargetRequest = typeof CreateMountTargetRequestSchema.infer

export const DestinationsToCreateSchema = type(DestinationToCreateSchema)
  .array()
  .configure({ ref: 'DestinationsToCreate' })

export type DestinationsToCreate = typeof DestinationsToCreateSchema.infer

export const CreateReplicationConfigurationRequestSchema = type({
  Destinations: type(DestinationsToCreateSchema).and(
    type('unknown').describe(
      'An array of destination configuration objects. Only one destination configuration object is supported.',
    ),
  ),
}).configure({ ref: 'CreateReplicationConfigurationRequest' })

export type CreateReplicationConfigurationRequest =
  typeof CreateReplicationConfigurationRequestSchema.infer

export const CreateTagsRequestSchema = type({
  Tags: type(TagsSchema).and(
    type('unknown').describe(
      'An array of <code>Tag</code> objects to add. Each <code>Tag</code> object is a key-value pair. ',
    ),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'CreateTagsRequest' })

export type CreateTagsRequest = typeof CreateTagsRequestSchema.infer

export const DeleteAccessPointRequestSchema = type({}).configure({
  ref: 'DeleteAccessPointRequest',
})

export type DeleteAccessPointRequest = typeof DeleteAccessPointRequestSchema.infer

export const DeleteFileSystemPolicyRequestSchema = type({}).configure({
  ref: 'DeleteFileSystemPolicyRequest',
})

export type DeleteFileSystemPolicyRequest = typeof DeleteFileSystemPolicyRequestSchema.infer

export const DeleteFileSystemRequestSchema = type({})
  .describe('<p/>')
  .configure({ ref: 'DeleteFileSystemRequest' })

export type DeleteFileSystemRequest = typeof DeleteFileSystemRequestSchema.infer

export const DeleteMountTargetRequestSchema = type({})
  .describe('<p/>')
  .configure({ ref: 'DeleteMountTargetRequest' })

export type DeleteMountTargetRequest = typeof DeleteMountTargetRequestSchema.infer

export const DeleteReplicationConfigurationRequestSchema = type({}).configure({
  ref: 'DeleteReplicationConfigurationRequest',
})

export type DeleteReplicationConfigurationRequest =
  typeof DeleteReplicationConfigurationRequestSchema.infer

export const TagKeysSchema = type(type(TagKeySchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'TagKeys' })

export type TagKeys = typeof TagKeysSchema.infer

export const DeleteTagsRequestSchema = type({
  TagKeys: type(TagKeysSchema).and(type('unknown').describe('A list of tag keys to delete.')),
})
  .describe('<p/>')
  .configure({ ref: 'DeleteTagsRequest' })

export type DeleteTagsRequest = typeof DeleteTagsRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1')
  .describe('Max results used for pagination.')
  .configure({ ref: 'MaxResults' })

export type MaxResults = typeof MaxResultsSchema.infer

export const DescribeAccessPointsRequestSchema = type({}).configure({
  ref: 'DescribeAccessPointsRequest',
})

export type DescribeAccessPointsRequest = typeof DescribeAccessPointsRequestSchema.infer

export const DescribeAccountPreferencesRequestSchema = type({
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      '(Optional) You can use <code>NextToken</code> in a subsequent request to fetch the next page of Amazon Web Services account preferences if the response payload was paginated.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      '(Optional) When retrieving account preferences, you can optionally specify the <code>MaxItems</code> parameter to limit the number of objects returned in a response. The default value is 100. ',
    ),
  ),
}).configure({ ref: 'DescribeAccountPreferencesRequest' })

export type DescribeAccountPreferencesRequest = typeof DescribeAccountPreferencesRequestSchema.infer

export const DescribeBackupPolicyRequestSchema = type({}).configure({
  ref: 'DescribeBackupPolicyRequest',
})

export type DescribeBackupPolicyRequest = typeof DescribeBackupPolicyRequestSchema.infer

export const DescribeFileSystemPolicyRequestSchema = type({}).configure({
  ref: 'DescribeFileSystemPolicyRequest',
})

export type DescribeFileSystemPolicyRequest = typeof DescribeFileSystemPolicyRequestSchema.infer

export const MaxItemsSchema = type('number.integer >= 1').configure({ ref: 'MaxItems' })

export type MaxItems = typeof MaxItemsSchema.infer

export const DescribeFileSystemsRequestSchema = type({})
  .describe('<p/>')
  .configure({ ref: 'DescribeFileSystemsRequest' })

export type DescribeFileSystemsRequest = typeof DescribeFileSystemsRequestSchema.infer

export const DescribeLifecycleConfigurationRequestSchema = type({}).configure({
  ref: 'DescribeLifecycleConfigurationRequest',
})

export type DescribeLifecycleConfigurationRequest =
  typeof DescribeLifecycleConfigurationRequestSchema.infer

export const DescribeMountTargetSecurityGroupsRequestSchema = type({})
  .describe('<p/>')
  .configure({ ref: 'DescribeMountTargetSecurityGroupsRequest' })

export type DescribeMountTargetSecurityGroupsRequest =
  typeof DescribeMountTargetSecurityGroupsRequestSchema.infer

export const DescribeMountTargetsRequestSchema = type({})
  .describe('<p/>')
  .configure({ ref: 'DescribeMountTargetsRequest' })

export type DescribeMountTargetsRequest = typeof DescribeMountTargetsRequestSchema.infer

export const DescribeReplicationConfigurationsRequestSchema = type({}).configure({
  ref: 'DescribeReplicationConfigurationsRequest',
})

export type DescribeReplicationConfigurationsRequest =
  typeof DescribeReplicationConfigurationsRequestSchema.infer

export const DescribeTagsRequestSchema = type({})
  .describe('<p/>')
  .configure({ ref: 'DescribeTagsRequest' })

export type DescribeTagsRequest = typeof DescribeTagsRequestSchema.infer

export const ResourceIdSchema = type('string')
  .and(
    /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:(access-point\/fsap|file-system\/fs)-[0-9a-f]{8,40}|fs(ap)?-[0-9a-f]{8,40})$/,
  )
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'ResourceId' })

export type ResourceId = typeof ResourceIdSchema.infer

export const ListTagsForResourceRequestSchema = type({}).configure({
  ref: 'ListTagsForResourceRequest',
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ModifyMountTargetSecurityGroupsRequestSchema = type({
  'SecurityGroups?': type(SecurityGroupsSchema).and(
    type('unknown').describe('An array of up to five VPC security group IDs.'),
  ),
})
  .describe('<p/>')
  .configure({ ref: 'ModifyMountTargetSecurityGroupsRequest' })

export type ModifyMountTargetSecurityGroupsRequest =
  typeof ModifyMountTargetSecurityGroupsRequestSchema.infer

export const PutAccountPreferencesRequestSchema = type({
  ResourceIdType: type(ResourceIdTypeSchema).and(
    type('unknown').describe(
      "<p>Specifies the EFS resource ID preference to set for the user's Amazon Web Services account, in the current Amazon Web Services Region, either <code>LONG_ID</code> (17 characters), or <code>SHORT_ID</code> (8 characters).</p> <note> <p>Starting in October, 2021, you will receive an error when setting the account preference to <code>SHORT_ID</code>. Contact Amazon Web Services support if you receive an error and must use short IDs for file system and mount target resources.</p> </note>",
    ),
  ),
}).configure({ ref: 'PutAccountPreferencesRequest' })

export type PutAccountPreferencesRequest = typeof PutAccountPreferencesRequestSchema.infer

export const PutBackupPolicyRequestSchema = type({
  BackupPolicy: type(BackupPolicySchema).and(
    type('unknown').describe(
      'The backup policy included in the <code>PutBackupPolicy</code> request.',
    ),
  ),
}).configure({ ref: 'PutBackupPolicyRequest' })

export type PutBackupPolicyRequest = typeof PutBackupPolicyRequestSchema.infer

export const PutFileSystemPolicyRequestSchema = type({
  Policy: type(PolicySchema).and(
    type('unknown').describe(
      'The <code>FileSystemPolicy</code> that you\'re creating. Accepts a JSON formatted policy definition. EFS file system policies have a 20,000 character limit. To find out more about the elements that make up a file system policy, see <a href="https://docs.aws.amazon.com/efs/latest/ug/access-control-overview.html#access-control-manage-access-intro-resource-policies">EFS Resource-based Policies</a>. ',
    ),
  ),
  'BypassPolicyLockoutSafetyCheck?': type(BypassPolicyLockoutSafetyCheckSchema).and(
    type('unknown').describe(
      '(Optional) A boolean that specifies whether or not to bypass the <code>FileSystemPolicy</code> lockout safety check. The lockout safety check determines whether the policy in the request will lock out, or prevent, the IAM principal that is making the request from making future <code>PutFileSystemPolicy</code> requests on this file system. Set <code>BypassPolicyLockoutSafetyCheck</code> to <code>True</code> only when you intend to prevent the IAM principal that is making the request from making subsequent <code>PutFileSystemPolicy</code> requests on this file system. The default value is <code>False</code>. ',
    ),
  ),
}).configure({ ref: 'PutFileSystemPolicyRequest' })

export type PutFileSystemPolicyRequest = typeof PutFileSystemPolicyRequestSchema.infer

export const PutLifecycleConfigurationRequestSchema = type({
  LifecyclePolicies: type(LifecyclePoliciesSchema).and(
    type('unknown').describe(
      "<p>An array of <code>LifecyclePolicy</code> objects that define the file system's <code>LifecycleConfiguration</code> object. A <code>LifecycleConfiguration</code> object informs EFS lifecycle management and EFS Intelligent-Tiering of the following:</p> <ul> <li> <p>When to move files in the file system from primary storage to the IA storage class.</p> </li> <li> <p>When to move files that are in IA storage to primary storage.</p> </li> </ul> <note> <p>When using the <code>put-lifecycle-configuration</code> CLI command or the <code>PutLifecycleConfiguration</code> API action, Amazon EFS requires that each <code>LifecyclePolicy</code> object have only a single transition. This means that in a request body, <code>LifecyclePolicies</code> must be structured as an array of <code>LifecyclePolicy</code> objects, one object for each transition, <code>TransitionToIA</code>, <code>TransitionToPrimaryStorageClass</code>. See the example requests in the following section for more information.</p> </note>",
    ),
  ),
}).configure({ ref: 'PutLifecycleConfigurationRequest' })

export type PutLifecycleConfigurationRequest = typeof PutLifecycleConfigurationRequestSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(TagsSchema).and(
    type('unknown').describe(
      'An array of <code>Tag</code> objects to add. Each <code>Tag</code> object is a key-value pair.',
    ),
  ),
}).configure({ ref: 'TagResourceRequest' })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({}).configure({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateFileSystemRequestSchema = type({
  'ThroughputMode?': type(ThroughputModeSchema).and(
    type('unknown').describe(
      "(Optional) Updates the file system's throughput mode. If you're not updating your throughput mode, you don't need to provide this value in your request. If you are changing the <code>ThroughputMode</code> to <code>provisioned</code>, you must also set a value for <code>ProvisionedThroughputInMibps</code>.",
    ),
  ),
  'ProvisionedThroughputInMibps?': type(ProvisionedThroughputInMibpsSchema).and(
    type('unknown').describe(
      '(Optional) Sets the amount of provisioned throughput, in MiB/s, for the file system. Valid values are 1-1024. If you are changing the throughput mode to provisioned, you must also provide the amount of provisioned throughput. Required if <code>ThroughputMode</code> is changed to <code>provisioned</code> on update.',
    ),
  ),
}).configure({ ref: 'UpdateFileSystemRequest' })

export type UpdateFileSystemRequest = typeof UpdateFileSystemRequestSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
