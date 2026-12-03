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

export const ClientTokenSchema = Type.String({
  ref: 'ClientToken',
  pattern: '.+',
  minLength: 1,
  maxLength: 64,
})

export type ClientToken = Static<typeof ClientTokenSchema>

export const NameSchema = Type.String({ ref: 'Name' })

export type Name = Static<typeof NameSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^(?![aA]{1}[wW]{1}[sS]{1}:)([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description: "The tag key (String). The key can't start with <code>aws:</code>.",
      }),
    ]),
    Value: Type.Intersect([TagValueSchema, Type.Any({ description: 'The value of the tag key.' })]),
  },
  {
    ref: 'Tag',
    description:
      'A tag is a key-value pair. Allowed characters are letters, white space, and numbers that can be represented in UTF-8, and the following characters:<code> + - = . _ : /</code>.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagsSchema = Type.Array(TagSchema, { ref: 'Tags' })

export type Tags = Static<typeof TagsSchema>

export const AccessPointIdSchema = Type.String({
  ref: 'AccessPointId',
  pattern:
    '^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point/fsap-[0-9a-f]{8,40}|fsap-[0-9a-f]{8,40})$',
  maxLength: 128,
})

export type AccessPointId = Static<typeof AccessPointIdSchema>

export const AccessPointArnSchema = Type.String({
  ref: 'AccessPointArn',
  pattern: '^arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point/fsap-[0-9a-f]{8,40}$',
  maxLength: 128,
})

export type AccessPointArn = Static<typeof AccessPointArnSchema>

export const FileSystemIdSchema = Type.String({
  ref: 'FileSystemId',
  pattern:
    '^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$',
  maxLength: 128,
})

export type FileSystemId = Static<typeof FileSystemIdSchema>

export const UidSchema = Type.Integer({ ref: 'Uid', minimum: 0, maximum: 4294967295 })

export type Uid = Static<typeof UidSchema>

export const GidSchema = Type.Integer({ ref: 'Gid', minimum: 0, maximum: 4294967295 })

export type Gid = Static<typeof GidSchema>

export const SecondaryGidsSchema = Type.Array(GidSchema, {
  ref: 'SecondaryGids',
  minItems: 0,
  maxItems: 16,
})

export type SecondaryGids = Static<typeof SecondaryGidsSchema>

export const PosixUserSchema = Type.Object(
  {
    Uid: Type.Intersect([
      UidSchema,
      Type.Any({
        description:
          'The POSIX user ID used for all file system operations using this access point.',
      }),
    ]),
    Gid: Type.Intersect([
      GidSchema,
      Type.Any({
        description:
          'The POSIX group ID used for all file system operations using this access point.',
      }),
    ]),
    SecondaryGids: Type.Optional(
      Type.Intersect([
        SecondaryGidsSchema,
        Type.Any({
          description:
            'Secondary POSIX group IDs used for all file system operations using this access point.',
        }),
      ]),
    ),
  },
  {
    ref: 'PosixUser',
    description:
      'The full POSIX identity, including the user ID, group ID, and any secondary group IDs, on the access point that is used for all file system operations performed by NFS clients using the access point.',
  },
)

export type PosixUser = Static<typeof PosixUserSchema>

export const PathSchema = Type.String({
  ref: 'Path',
  pattern: '^(\\/|(\\/(?!\\.)+[^$#<>;`|&?{}^*/\\n]+){1,4})$',
  minLength: 1,
  maxLength: 100,
})

export type Path = Static<typeof PathSchema>

export const OwnerUidSchema = Type.Integer({ ref: 'OwnerUid', minimum: 0, maximum: 4294967295 })

export type OwnerUid = Static<typeof OwnerUidSchema>

export const OwnerGidSchema = Type.Integer({ ref: 'OwnerGid', minimum: 0, maximum: 4294967295 })

export type OwnerGid = Static<typeof OwnerGidSchema>

export const PermissionsSchema = Type.String({
  ref: 'Permissions',
  pattern: '^[0-7]{3,4}$',
  minLength: 3,
  maxLength: 4,
})

export type Permissions = Static<typeof PermissionsSchema>

export const CreationInfoSchema = Type.Object(
  {
    OwnerUid: Type.Intersect([
      OwnerUidSchema,
      Type.Any({
        description:
          'Specifies the POSIX user ID to apply to the <code>RootDirectory</code>. Accepts values from 0 to 2^32 (4294967295).',
      }),
    ]),
    OwnerGid: Type.Intersect([
      OwnerGidSchema,
      Type.Any({
        description:
          'Specifies the POSIX group ID to apply to the <code>RootDirectory</code>. Accepts values from 0 to 2^32 (4294967295).',
      }),
    ]),
    Permissions: Type.Intersect([
      PermissionsSchema,
      Type.Any({
        description:
          "Specifies the POSIX permissions to apply to the <code>RootDirectory</code>, in the format of an octal number representing the file's mode bits.",
      }),
    ]),
  },
  {
    ref: 'CreationInfo',
    description:
      "<p>Required if the <code>RootDirectory</code> &gt; <code>Path</code> specified does not exist. Specifies the POSIX IDs and permissions to apply to the access point's <code>RootDirectory</code> &gt; <code>Path</code>. If the access point root directory does not exist, EFS creates it with these settings when a client connects to the access point. When specifying <code>CreationInfo</code>, you must include values for all properties. </p> <p>Amazon EFS creates a root directory only if you have provided the CreationInfo: OwnUid, OwnGID, and permissions for the directory. If you do not provide this information, Amazon EFS does not create the root directory. If the root directory does not exist, attempts to mount using the access point will fail.</p> <important> <p>If you do not provide <code>CreationInfo</code> and the specified <code>RootDirectory</code> does not exist, attempts to mount the file system using the access point will fail.</p> </important>",
  },
)

export type CreationInfo = Static<typeof CreationInfoSchema>

export const RootDirectorySchema = Type.Object(
  {
    Path: Type.Optional(
      Type.Intersect([
        PathSchema,
        Type.Any({
          description:
            'Specifies the path on the EFS file system to expose as the root directory to NFS clients using the access point to access the EFS file system. A path can have up to four subdirectories. If the specified path does not exist, you are required to provide the <code>CreationInfo</code>.',
        }),
      ]),
    ),
    CreationInfo: Type.Optional(
      Type.Intersect([
        CreationInfoSchema,
        Type.Any({
          description:
            "<p>(Optional) Specifies the POSIX IDs and permissions to apply to the access point's <code>RootDirectory</code>. If the <code>RootDirectory</code> &gt; <code>Path</code> specified does not exist, EFS creates the root directory using the <code>CreationInfo</code> settings when a client connects to an access point. When specifying the <code>CreationInfo</code>, you must provide values for all properties. </p> <important> <p>If you do not provide <code>CreationInfo</code> and the specified <code>RootDirectory</code> &gt; <code>Path</code> does not exist, attempts to mount the file system using the access point will fail.</p> </important>",
        }),
      ]),
    ),
  },
  {
    ref: 'RootDirectory',
    description:
      "Specifies the directory on the Amazon EFS file system that the access point provides access to. The access point exposes the specified file system path as the root directory of your file system to applications using the access point. NFS clients using the access point can only access data in the access point's <code>RootDirectory</code> and it's subdirectories.",
  },
)

export type RootDirectory = Static<typeof RootDirectorySchema>

export const AwsAccountIdSchema = Type.String({
  ref: 'AwsAccountId',
  pattern: '^(\\d{12})|(\\d{4}-\\d{4}-\\d{4})$',
  maxLength: 14,
})

export type AwsAccountId = Static<typeof AwsAccountIdSchema>

export const LifeCycleStateSchema = Type.Union(
  [
    Type.Literal('creating'),
    Type.Literal('available'),
    Type.Literal('updating'),
    Type.Literal('deleting'),
    Type.Literal('deleted'),
    Type.Literal('error'),
  ],
  { ref: 'LifeCycleState' },
)

export type LifeCycleState = Static<typeof LifeCycleStateSchema>

export const AccessPointDescriptionSchema = Type.Object(
  {
    ClientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description: 'The opaque string specified in the request to ensure idempotent creation.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            'The name of the access point. This is the value of the <code>Name</code> tag.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'The tags associated with the access point, presented as an array of Tag objects.',
        }),
      ]),
    ),
    AccessPointId: Type.Optional(
      Type.Intersect([
        AccessPointIdSchema,
        Type.Any({ description: 'The ID of the access point, assigned by Amazon EFS.' }),
      ]),
    ),
    AccessPointArn: Type.Optional(
      Type.Intersect([
        AccessPointArnSchema,
        Type.Any({
          description: 'The unique Amazon Resource Name (ARN) associated with the access point.',
        }),
      ]),
    ),
    FileSystemId: Type.Optional(
      Type.Intersect([
        FileSystemIdSchema,
        Type.Any({
          description: 'The ID of the EFS file system that the access point applies to.',
        }),
      ]),
    ),
    PosixUser: Type.Optional(
      Type.Intersect([
        PosixUserSchema,
        Type.Any({
          description:
            'The full POSIX identity, including the user ID, group ID, and secondary group IDs on the access point that is used for all file operations by NFS clients using the access point.',
        }),
      ]),
    ),
    RootDirectory: Type.Optional(
      Type.Intersect([
        RootDirectorySchema,
        Type.Any({
          description:
            'The directory on the Amazon EFS file system that the access point exposes as the root directory to NFS clients using the access point.',
        }),
      ]),
    ),
    OwnerId: Type.Optional(
      Type.Intersect([
        AwsAccountIdSchema,
        Type.Any({
          description:
            'Identifies the Amazon Web Services account that owns the access point resource.',
        }),
      ]),
    ),
    LifeCycleState: Type.Optional(
      Type.Intersect([
        LifeCycleStateSchema,
        Type.Any({ description: 'Identifies the lifecycle phase of the access point.' }),
      ]),
    ),
  },
  {
    ref: 'AccessPointDescription',
    description: 'Provides a description of an EFS file system access point.',
  },
)

export type AccessPointDescription = Static<typeof AccessPointDescriptionSchema>

export const BadRequestSchema = Type.Any({ ref: 'BadRequest' })

export type BadRequest = Static<typeof BadRequestSchema>

export const AccessPointAlreadyExistsSchema = Type.Any({ ref: 'AccessPointAlreadyExists' })

export type AccessPointAlreadyExists = Static<typeof AccessPointAlreadyExistsSchema>

export const IncorrectFileSystemLifeCycleStateSchema = Type.Any({
  ref: 'IncorrectFileSystemLifeCycleState',
})

export type IncorrectFileSystemLifeCycleState = Static<
  typeof IncorrectFileSystemLifeCycleStateSchema
>

export const InternalServerErrorSchema = Type.Any({ ref: 'InternalServerError' })

export type InternalServerError = Static<typeof InternalServerErrorSchema>

export const FileSystemNotFoundSchema = Type.Any({ ref: 'FileSystemNotFound' })

export type FileSystemNotFound = Static<typeof FileSystemNotFoundSchema>

export const AccessPointLimitExceededSchema = Type.Any({ ref: 'AccessPointLimitExceeded' })

export type AccessPointLimitExceeded = Static<typeof AccessPointLimitExceededSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const CreationTokenSchema = Type.String({
  ref: 'CreationToken',
  pattern: '.+',
  minLength: 1,
  maxLength: 64,
})

export type CreationToken = Static<typeof CreationTokenSchema>

export const FileSystemArnSchema = Type.String({ ref: 'FileSystemArn' })

export type FileSystemArn = Static<typeof FileSystemArnSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const MountTargetCountSchema = Type.Integer({ ref: 'MountTargetCount', minimum: 0 })

export type MountTargetCount = Static<typeof MountTargetCountSchema>

export const FileSystemSizeValueSchema = Type.Integer({ ref: 'FileSystemSizeValue', minimum: 0 })

export type FileSystemSizeValue = Static<typeof FileSystemSizeValueSchema>

export const FileSystemNullableSizeValueSchema = Type.Integer({
  ref: 'FileSystemNullableSizeValue',
  minimum: 0,
})

export type FileSystemNullableSizeValue = Static<typeof FileSystemNullableSizeValueSchema>

export const FileSystemSizeSchema = Type.Object(
  {
    Value: Type.Intersect([
      FileSystemSizeValueSchema,
      Type.Any({
        description: 'The latest known metered size (in bytes) of data stored in the file system.',
      }),
    ]),
    Timestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time at which the size of data, returned in the <code>Value</code> field, was determined. The value is the integer number of seconds since 1970-01-01T00:00:00Z.',
        }),
      ]),
    ),
    ValueInIA: Type.Optional(
      Type.Intersect([
        FileSystemNullableSizeValueSchema,
        Type.Any({
          description:
            'The latest known metered size (in bytes) of data stored in the Infrequent Access storage class.',
        }),
      ]),
    ),
    ValueInStandard: Type.Optional(
      Type.Intersect([
        FileSystemNullableSizeValueSchema,
        Type.Any({
          description:
            'The latest known metered size (in bytes) of data stored in the Standard storage class.',
        }),
      ]),
    ),
  },
  {
    ref: 'FileSystemSize',
    description:
      "The latest known metered size (in bytes) of data stored in the file system, in its <code>Value</code> field, and the time at which that size was determined in its <code>Timestamp</code> field. The value doesn't represent the size of a consistent snapshot of the file system, but it is eventually consistent when there are no writes to the file system. That is, the value represents the actual size only if the file system is not modified for a period longer than a couple of hours. Otherwise, the value is not necessarily the exact size the file system was at any instant in time.",
  },
)

export type FileSystemSize = Static<typeof FileSystemSizeSchema>

export const PerformanceModeSchema = Type.Union(
  [Type.Literal('generalPurpose'), Type.Literal('maxIO')],
  { ref: 'PerformanceMode' },
)

export type PerformanceMode = Static<typeof PerformanceModeSchema>

export const EncryptedSchema = Type.Boolean({ ref: 'Encrypted' })

export type Encrypted = Static<typeof EncryptedSchema>

export const KmsKeyIdSchema = Type.String({
  ref: 'KmsKeyId',
  pattern:
    '^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|mrk-[0-9a-f]{32}|alias/[a-zA-Z0-9/_-]+|(arn:aws[-a-z]*:kms:[a-z0-9-]+:\\d{12}:((key/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})|(key/mrk-[0-9a-f]{32})|(alias/[a-zA-Z0-9/_-]+))))$',
  maxLength: 2048,
})

export type KmsKeyId = Static<typeof KmsKeyIdSchema>

export const ThroughputModeSchema = Type.Union(
  [Type.Literal('bursting'), Type.Literal('provisioned'), Type.Literal('elastic')],
  { ref: 'ThroughputMode' },
)

export type ThroughputMode = Static<typeof ThroughputModeSchema>

export const ProvisionedThroughputInMibpsSchema = Type.Number({
  ref: 'ProvisionedThroughputInMibps',
  minimum: 1,
})

export type ProvisionedThroughputInMibps = Static<typeof ProvisionedThroughputInMibpsSchema>

export const AvailabilityZoneNameSchema = Type.String({
  ref: 'AvailabilityZoneName',
  pattern: '.+',
  minLength: 1,
  maxLength: 64,
})

export type AvailabilityZoneName = Static<typeof AvailabilityZoneNameSchema>

export const AvailabilityZoneIdSchema = Type.String({ ref: 'AvailabilityZoneId' })

export type AvailabilityZoneId = Static<typeof AvailabilityZoneIdSchema>

export const FileSystemDescriptionSchema = Type.Object(
  {
    OwnerId: Type.Intersect([
      AwsAccountIdSchema,
      Type.Any({ description: 'The Amazon Web Services account that created the file system.' }),
    ]),
    CreationToken: Type.Intersect([
      CreationTokenSchema,
      Type.Any({ description: 'The opaque string specified in the request.' }),
    ]),
    FileSystemId: Type.Intersect([
      FileSystemIdSchema,
      Type.Any({ description: 'The ID of the file system, assigned by Amazon EFS.' }),
    ]),
    FileSystemArn: Type.Optional(
      Type.Intersect([
        FileSystemArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) for the EFS file system, in the format <code>arn:aws:elasticfilesystem:<i>region</i>:<i>account-id</i>:file-system/<i>file-system-id</i> </code>. Example with sample data: <code>arn:aws:elasticfilesystem:us-west-2:1111333322228888:file-system/fs-01234567</code> ',
        }),
      ]),
    ),
    CreationTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The time that the file system was created, in seconds (since 1970-01-01T00:00:00Z).',
      }),
    ]),
    LifeCycleState: Type.Intersect([
      LifeCycleStateSchema,
      Type.Any({ description: 'The lifecycle phase of the file system.' }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({
          description:
            'You can add tags to a file system, including a <code>Name</code> tag. For more information, see <a>CreateFileSystem</a>. If the file system has a <code>Name</code> tag, Amazon EFS returns the value in this field. ',
        }),
      ]),
    ),
    NumberOfMountTargets: Type.Intersect([
      MountTargetCountSchema,
      Type.Any({
        description:
          'The current number of mount targets that the file system has. For more information, see <a>CreateMountTarget</a>.',
      }),
    ]),
    SizeInBytes: Type.Intersect([
      FileSystemSizeSchema,
      Type.Any({
        description:
          "The latest known metered size (in bytes) of data stored in the file system, in its <code>Value</code> field, and the time at which that size was determined in its <code>Timestamp</code> field. The <code>Timestamp</code> value is the integer number of seconds since 1970-01-01T00:00:00Z. The <code>SizeInBytes</code> value doesn't represent the size of a consistent snapshot of the file system, but it is eventually consistent when there are no writes to the file system. That is, <code>SizeInBytes</code> represents actual size only if the file system is not modified for a period longer than a couple of hours. Otherwise, the value is not the exact size that the file system was at any point in time. ",
      }),
    ]),
    PerformanceMode: Type.Intersect([
      PerformanceModeSchema,
      Type.Any({ description: 'The performance mode of the file system.' }),
    ]),
    Encrypted: Type.Optional(
      Type.Intersect([
        EncryptedSchema,
        Type.Any({
          description:
            'A Boolean value that, if true, indicates that the file system is encrypted.',
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description: 'The ID of an KMS key used to protect the encrypted file system.',
        }),
      ]),
    ),
    ThroughputMode: Type.Optional(
      Type.Intersect([
        ThroughputModeSchema,
        Type.Any({
          description:
            'Displays the file system\'s throughput mode. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/performance.html#throughput-modes">Throughput modes</a> in the <i>Amazon EFS User Guide</i>. ',
        }),
      ]),
    ),
    ProvisionedThroughputInMibps: Type.Optional(
      Type.Intersect([
        ProvisionedThroughputInMibpsSchema,
        Type.Any({
          description:
            'The amount of provisioned throughput, measured in MiB/s, for the file system. Valid for file systems using <code>ThroughputMode</code> set to <code>provisioned</code>.',
        }),
      ]),
    ),
    AvailabilityZoneName: Type.Optional(
      Type.Intersect([
        AvailabilityZoneNameSchema,
        Type.Any({
          description:
            'Describes the Amazon Web Services Availability Zone in which the file system is located, and is valid only for file systems using One Zone storage classes. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/storage-classes.html">Using EFS storage classes</a> in the <i>Amazon EFS User Guide</i>.',
        }),
      ]),
    ),
    AvailabilityZoneId: Type.Optional(
      Type.Intersect([
        AvailabilityZoneIdSchema,
        Type.Any({
          description:
            "The unique and consistent identifier of the Availability Zone in which the file system's One Zone storage classes exist. For example, <code>use1-az1</code> is an Availability Zone ID for the us-east-1 Amazon Web Services Region, and it has the same location in every Amazon Web Services account.",
        }),
      ]),
    ),
    Tags: Type.Intersect([
      TagsSchema,
      Type.Any({
        description:
          'The tags associated with the file system, presented as an array of <code>Tag</code> objects.',
      }),
    ]),
  },
  {
    ref: 'FileSystemDescription',
    description: 'A description of the file system.',
    examples: [
      {
        CreationTime: '1481841524.0',
        CreationToken: 'tokenstring',
        Encrypted: true,
        FileSystemId: 'fs-01234567',
        LifeCycleState: 'creating',
        NumberOfMountTargets: 0,
        OwnerId: 12345678912,
        PerformanceMode: 'generalPurpose',
        SizeInBytes: { Value: 0 },
        Tags: [{ Key: 'Name', Value: 'MyFileSystem' }],
      },
    ],
  },
)

export type FileSystemDescription = Static<typeof FileSystemDescriptionSchema>

export const FileSystemAlreadyExistsSchema = Type.Any({ ref: 'FileSystemAlreadyExists' })

export type FileSystemAlreadyExists = Static<typeof FileSystemAlreadyExistsSchema>

export const FileSystemLimitExceededSchema = Type.Any({ ref: 'FileSystemLimitExceeded' })

export type FileSystemLimitExceeded = Static<typeof FileSystemLimitExceededSchema>

export const InsufficientThroughputCapacitySchema = Type.Any({
  ref: 'InsufficientThroughputCapacity',
})

export type InsufficientThroughputCapacity = Static<typeof InsufficientThroughputCapacitySchema>

export const ThroughputLimitExceededSchema = Type.Any({ ref: 'ThroughputLimitExceeded' })

export type ThroughputLimitExceeded = Static<typeof ThroughputLimitExceededSchema>

export const UnsupportedAvailabilityZoneSchema = Type.Any({ ref: 'UnsupportedAvailabilityZone' })

export type UnsupportedAvailabilityZone = Static<typeof UnsupportedAvailabilityZoneSchema>

export const MountTargetIdSchema = Type.String({
  ref: 'MountTargetId',
  pattern: '^fsmt-[0-9a-f]{8,40}$',
  minLength: 13,
  maxLength: 45,
})

export type MountTargetId = Static<typeof MountTargetIdSchema>

export const SubnetIdSchema = Type.String({
  ref: 'SubnetId',
  pattern: '^subnet-[0-9a-f]{8,40}$',
  minLength: 15,
  maxLength: 47,
})

export type SubnetId = Static<typeof SubnetIdSchema>

export const IpAddressSchema = Type.String({
  ref: 'IpAddress',
  pattern: '^[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}$',
  minLength: 7,
  maxLength: 15,
})

export type IpAddress = Static<typeof IpAddressSchema>

export const NetworkInterfaceIdSchema = Type.String({ ref: 'NetworkInterfaceId' })

export type NetworkInterfaceId = Static<typeof NetworkInterfaceIdSchema>

export const VpcIdSchema = Type.String({ ref: 'VpcId' })

export type VpcId = Static<typeof VpcIdSchema>

export const MountTargetDescriptionSchema = Type.Object(
  {
    OwnerId: Type.Optional(
      Type.Intersect([
        AwsAccountIdSchema,
        Type.Any({ description: 'Amazon Web Services account ID that owns the resource.' }),
      ]),
    ),
    MountTargetId: Type.Intersect([
      MountTargetIdSchema,
      Type.Any({ description: 'System-assigned mount target ID.' }),
    ]),
    FileSystemId: Type.Intersect([
      FileSystemIdSchema,
      Type.Any({
        description: 'The ID of the file system for which the mount target is intended.',
      }),
    ]),
    SubnetId: Type.Intersect([
      SubnetIdSchema,
      Type.Any({ description: "The ID of the mount target's subnet." }),
    ]),
    LifeCycleState: Type.Intersect([
      LifeCycleStateSchema,
      Type.Any({ description: 'Lifecycle state of the mount target.' }),
    ]),
    IpAddress: Type.Optional(
      Type.Intersect([
        IpAddressSchema,
        Type.Any({
          description: 'Address at which the file system can be mounted by using the mount target.',
        }),
      ]),
    ),
    NetworkInterfaceId: Type.Optional(
      Type.Intersect([
        NetworkInterfaceIdSchema,
        Type.Any({
          description:
            'The ID of the network interface that Amazon EFS created when it created the mount target.',
        }),
      ]),
    ),
    AvailabilityZoneId: Type.Optional(
      Type.Intersect([
        AvailabilityZoneIdSchema,
        Type.Any({
          description:
            'The unique and consistent identifier of the Availability Zone that the mount target resides in. For example, <code>use1-az1</code> is an AZ ID for the us-east-1 Region and it has the same location in every Amazon Web Services account.',
        }),
      ]),
    ),
    AvailabilityZoneName: Type.Optional(
      Type.Intersect([
        AvailabilityZoneNameSchema,
        Type.Any({
          description:
            'The name of the Availability Zone in which the mount target is located. Availability Zones are independently mapped to names for each Amazon Web Services account. For example, the Availability Zone <code>us-east-1a</code> for your Amazon Web Services account might not be the same location as <code>us-east-1a</code> for another Amazon Web Services account.',
        }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        VpcIdSchema,
        Type.Any({
          description: 'The virtual private cloud (VPC) ID that the mount target is configured in.',
        }),
      ]),
    ),
  },
  {
    ref: 'MountTargetDescription',
    description: 'Provides a description of a mount target.',
    examples: [
      {
        FileSystemId: 'fs-01234567',
        IpAddress: '192.0.0.2',
        LifeCycleState: 'creating',
        MountTargetId: 'fsmt-12340abc',
        NetworkInterfaceId: 'eni-cedf6789',
        OwnerId: 12345678912,
        SubnetId: 'subnet-1234abcd',
      },
    ],
  },
)

export type MountTargetDescription = Static<typeof MountTargetDescriptionSchema>

export const SecurityGroupSchema = Type.String({
  ref: 'SecurityGroup',
  pattern: '^sg-[0-9a-f]{8,40}',
  minLength: 11,
  maxLength: 43,
})

export type SecurityGroup = Static<typeof SecurityGroupSchema>

export const MountTargetConflictSchema = Type.Any({ ref: 'MountTargetConflict' })

export type MountTargetConflict = Static<typeof MountTargetConflictSchema>

export const SubnetNotFoundSchema = Type.Any({ ref: 'SubnetNotFound' })

export type SubnetNotFound = Static<typeof SubnetNotFoundSchema>

export const NoFreeAddressesInSubnetSchema = Type.Any({ ref: 'NoFreeAddressesInSubnet' })

export type NoFreeAddressesInSubnet = Static<typeof NoFreeAddressesInSubnetSchema>

export const IpAddressInUseSchema = Type.Any({ ref: 'IpAddressInUse' })

export type IpAddressInUse = Static<typeof IpAddressInUseSchema>

export const NetworkInterfaceLimitExceededSchema = Type.Any({
  ref: 'NetworkInterfaceLimitExceeded',
})

export type NetworkInterfaceLimitExceeded = Static<typeof NetworkInterfaceLimitExceededSchema>

export const SecurityGroupLimitExceededSchema = Type.Any({ ref: 'SecurityGroupLimitExceeded' })

export type SecurityGroupLimitExceeded = Static<typeof SecurityGroupLimitExceededSchema>

export const SecurityGroupNotFoundSchema = Type.Any({ ref: 'SecurityGroupNotFound' })

export type SecurityGroupNotFound = Static<typeof SecurityGroupNotFoundSchema>

export const AvailabilityZonesMismatchSchema = Type.Any({ ref: 'AvailabilityZonesMismatch' })

export type AvailabilityZonesMismatch = Static<typeof AvailabilityZonesMismatchSchema>

export const RegionNameSchema = Type.String({
  ref: 'RegionName',
  pattern: '^[a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-{0,1}[0-9]{0,1}$',
  minLength: 1,
  maxLength: 64,
})

export type RegionName = Static<typeof RegionNameSchema>

export const ReplicationStatusSchema = Type.Union(
  [
    Type.Literal('ENABLED'),
    Type.Literal('ENABLING'),
    Type.Literal('DELETING'),
    Type.Literal('ERROR'),
  ],
  { ref: 'ReplicationStatus' },
)

export type ReplicationStatus = Static<typeof ReplicationStatusSchema>

export const DestinationSchema = Type.Object(
  {
    Status: Type.Intersect([
      ReplicationStatusSchema,
      Type.Any({
        description:
          'Describes the status of the destination Amazon EFS file system. If the status is <code>ERROR</code>, the destination file system in the replication configuration is in a failed state and is unrecoverable. To access the file system data, restore a backup of the failed file system to a new file system.',
      }),
    ]),
    FileSystemId: Type.Intersect([
      FileSystemIdSchema,
      Type.Any({ description: 'The ID of the destination Amazon EFS file system.' }),
    ]),
    Region: Type.Intersect([
      RegionNameSchema,
      Type.Any({
        description:
          'The Amazon Web Services Region in which the destination file system is located.',
      }),
    ]),
    LastReplicatedTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time when the most recent sync was successfully completed on the destination file system. Any changes to data on the source file system that occurred before this time have been successfully replicated to the destination file system. Any changes that occurred after this time might not be fully replicated.',
        }),
      ]),
    ),
  },
  {
    ref: 'Destination',
    description: 'Describes the destination file system in the replication configuration.',
  },
)

export type Destination = Static<typeof DestinationSchema>

export const DestinationsSchema = Type.Array(DestinationSchema, { ref: 'Destinations' })

export type Destinations = Static<typeof DestinationsSchema>

export const ReplicationConfigurationDescriptionSchema = Type.Object(
  {
    SourceFileSystemId: Type.Intersect([
      FileSystemIdSchema,
      Type.Any({
        description: 'The ID of the source Amazon EFS file system that is being replicated.',
      }),
    ]),
    SourceFileSystemRegion: Type.Intersect([
      RegionNameSchema,
      Type.Any({
        description:
          'The Amazon Web Services Region in which the source Amazon EFS file system is located.',
      }),
    ]),
    SourceFileSystemArn: Type.Intersect([
      FileSystemArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the current source file system in the replication configuration.',
      }),
    ]),
    OriginalSourceFileSystemArn: Type.Intersect([
      FileSystemArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the original source Amazon EFS file system in the replication configuration.',
      }),
    ]),
    CreationTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'Describes when the replication configuration was created.' }),
    ]),
    Destinations: Type.Intersect([
      DestinationsSchema,
      Type.Any({
        description: 'An array of destination objects. Only one destination object is supported.',
      }),
    ]),
  },
  { ref: 'ReplicationConfigurationDescription' },
)

export type ReplicationConfigurationDescription = Static<
  typeof ReplicationConfigurationDescriptionSchema
>

export const DestinationToCreateSchema = Type.Object(
  {
    Region: Type.Optional(
      Type.Intersect([
        RegionNameSchema,
        Type.Any({
          description:
            'To create a file system that uses Regional storage, specify the Amazon Web Services Region in which to create the destination file system.',
        }),
      ]),
    ),
    AvailabilityZoneName: Type.Optional(
      Type.Intersect([
        AvailabilityZoneNameSchema,
        Type.Any({
          description:
            'To create a file system that uses EFS One Zone storage, specify the name of the Availability Zone in which to create the destination file system.',
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            '<p>Specifies the Key Management Service (KMS) key that you want to use to encrypt the destination file system. If you do not specify a KMS key, Amazon EFS uses your default KMS key for Amazon EFS, <code>/aws/elasticfilesystem</code>. This ID can be in one of the following formats:</p> <ul> <li> <p>Key ID - The unique identifier of the key, for example <code>1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>ARN - The Amazon Resource Name (ARN) for the key, for example <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>Key alias - A previously created display name for a key, for example <code>alias/projectKey1</code>.</p> </li> <li> <p>Key alias ARN - The ARN for a key alias, for example <code>arn:aws:kms:us-west-2:444455556666:alias/projectKey1</code>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'DestinationToCreate',
    description:
      'Describes the destination file system to create in the replication configuration.',
  },
)

export type DestinationToCreate = Static<typeof DestinationToCreateSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const ReplicationNotFoundSchema = Type.Any({ ref: 'ReplicationNotFound' })

export type ReplicationNotFound = Static<typeof ReplicationNotFoundSchema>

export const AccessPointNotFoundSchema = Type.Any({ ref: 'AccessPointNotFound' })

export type AccessPointNotFound = Static<typeof AccessPointNotFoundSchema>

export const FileSystemInUseSchema = Type.Any({ ref: 'FileSystemInUse' })

export type FileSystemInUse = Static<typeof FileSystemInUseSchema>

export const DependencyTimeoutSchema = Type.Any({ ref: 'DependencyTimeout' })

export type DependencyTimeout = Static<typeof DependencyTimeoutSchema>

export const MountTargetNotFoundSchema = Type.Any({ ref: 'MountTargetNotFound' })

export type MountTargetNotFound = Static<typeof MountTargetNotFoundSchema>

export const AccessPointDescriptionsSchema = Type.Array(AccessPointDescriptionSchema, {
  ref: 'AccessPointDescriptions',
})

export type AccessPointDescriptions = Static<typeof AccessPointDescriptionsSchema>

export const TokenSchema = Type.String({
  ref: 'Token',
  pattern: '.+',
  minLength: 1,
  maxLength: 128,
  description: 'Token used for pagination.',
})

export type Token = Static<typeof TokenSchema>

export const DescribeAccessPointsResponseSchema = Type.Object(
  {
    AccessPoints: Type.Optional(
      Type.Intersect([
        AccessPointDescriptionsSchema,
        Type.Any({ description: 'An array of access point descriptions.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'Present if there are more access points than returned in the response. You can use the NextMarker in the subsequent request to fetch the additional descriptions.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAccessPointsResponse' },
)

export type DescribeAccessPointsResponse = Static<typeof DescribeAccessPointsResponseSchema>

export const ResourceIdTypeSchema = Type.Union(
  [Type.Literal('LONG_ID'), Type.Literal('SHORT_ID')],
  {
    ref: 'ResourceIdType',
    description:
      'A preference indicating a choice to use 63bit/32bit IDs for all applicable resources.',
  },
)

export type ResourceIdType = Static<typeof ResourceIdTypeSchema>

export const ResourceSchema = Type.Union(
  [Type.Literal('FILE_SYSTEM'), Type.Literal('MOUNT_TARGET')],
  { ref: 'Resource', description: 'An EFS resource, for example a file system or a mount target.' },
)

export type Resource = Static<typeof ResourceSchema>

export const ResourcesSchema = Type.Array(ResourceSchema, {
  ref: 'Resources',
  description: 'EFS resources to which a preference applies to.',
})

export type Resources = Static<typeof ResourcesSchema>

export const ResourceIdPreferenceSchema = Type.Object(
  {
    ResourceIdType: Type.Optional(
      Type.Intersect([
        ResourceIdTypeSchema,
        Type.Any({
          description:
            'Identifies the EFS resource ID preference, either <code>LONG_ID</code> (17 characters) or <code>SHORT_ID</code> (8 characters).',
        }),
      ]),
    ),
    Resources: Type.Optional(
      Type.Intersect([
        ResourcesSchema,
        Type.Any({
          description:
            'Identifies the Amazon EFS resources to which the ID preference setting applies, <code>FILE_SYSTEM</code> and <code>MOUNT_TARGET</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResourceIdPreference',
    description:
      "Describes the resource type and its ID preference for the user's Amazon Web Services account, in the current Amazon Web Services Region.",
  },
)

export type ResourceIdPreference = Static<typeof ResourceIdPreferenceSchema>

export const DescribeAccountPreferencesResponseSchema = Type.Object(
  {
    ResourceIdPreference: Type.Optional(
      Type.Intersect([
        ResourceIdPreferenceSchema,
        Type.Any({
          description:
            'Describes the resource ID preference setting for the Amazon Web Services account associated with the user making the request, in the current Amazon Web Services Region.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'Present if there are more records than returned in the response. You can use the <code>NextToken</code> in the subsequent request to fetch the additional descriptions.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAccountPreferencesResponse' },
)

export type DescribeAccountPreferencesResponse = Static<
  typeof DescribeAccountPreferencesResponseSchema
>

export const StatusSchema = Type.Union(
  [
    Type.Literal('ENABLED'),
    Type.Literal('ENABLING'),
    Type.Literal('DISABLED'),
    Type.Literal('DISABLING'),
  ],
  { ref: 'Status' },
)

export type Status = Static<typeof StatusSchema>

export const BackupPolicySchema = Type.Object(
  {
    Status: Type.Intersect([
      StatusSchema,
      Type.Any({
        description:
          "<p>Describes the status of the file system's backup policy.</p> <ul> <li> <p> <b> <code>ENABLED</code> </b> - EFS is automatically backing up the file system.</p> </li> <li> <p> <b> <code>ENABLING</code> </b> - EFS is turning on automatic backups for the file system.</p> </li> <li> <p> <b> <code>DISABLED</code> </b> - Automatic back ups are turned off for the file system.</p> </li> <li> <p> <b> <code>DISABLING</code> </b> - EFS is turning off automatic backups for the file system.</p> </li> </ul>",
      }),
    ]),
  },
  {
    ref: 'BackupPolicy',
    description:
      'The backup policy for the file system used to create automatic daily backups. If status has a value of <code>ENABLED</code>, the file system is being automatically backed up. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/awsbackup.html#automatic-backups">Automatic backups</a>.',
  },
)

export type BackupPolicy = Static<typeof BackupPolicySchema>

export const BackupPolicyDescriptionSchema = Type.Object(
  {
    BackupPolicy: Type.Optional(
      Type.Intersect([
        BackupPolicySchema,
        Type.Any({
          description:
            "Describes the file system's backup policy, indicating whether automatic backups are turned on or off.",
        }),
      ]),
    ),
  },
  { ref: 'BackupPolicyDescription' },
)

export type BackupPolicyDescription = Static<typeof BackupPolicyDescriptionSchema>

export const PolicyNotFoundSchema = Type.Any({ ref: 'PolicyNotFound' })

export type PolicyNotFound = Static<typeof PolicyNotFoundSchema>

export const PolicySchema = Type.String({
  ref: 'Policy',
  pattern: '[\\s\\S]+',
  minLength: 1,
  maxLength: 20000,
})

export type Policy = Static<typeof PolicySchema>

export const FileSystemPolicyDescriptionSchema = Type.Object(
  {
    FileSystemId: Type.Optional(
      Type.Intersect([
        FileSystemIdSchema,
        Type.Any({
          description:
            'Specifies the EFS file system to which the <code>FileSystemPolicy</code> applies.',
        }),
      ]),
    ),
    Policy: Type.Optional(
      Type.Intersect([
        PolicySchema,
        Type.Any({
          description: 'The JSON formatted <code>FileSystemPolicy</code> for the EFS file system.',
        }),
      ]),
    ),
  },
  { ref: 'FileSystemPolicyDescription' },
)

export type FileSystemPolicyDescription = Static<typeof FileSystemPolicyDescriptionSchema>

export const MarkerSchema = Type.String({
  ref: 'Marker',
  pattern: '.+',
  minLength: 1,
  maxLength: 128,
})

export type Marker = Static<typeof MarkerSchema>

export const FileSystemDescriptionsSchema = Type.Array(FileSystemDescriptionSchema, {
  ref: 'FileSystemDescriptions',
})

export type FileSystemDescriptions = Static<typeof FileSystemDescriptionsSchema>

export const DescribeFileSystemsResponseSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({ description: 'Present if provided by caller in the request (String).' }),
      ]),
    ),
    FileSystems: Type.Optional(
      Type.Intersect([
        FileSystemDescriptionsSchema,
        Type.Any({ description: 'An array of file system descriptions.' }),
      ]),
    ),
    NextMarker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'Present if there are more file systems than returned in the response (String). You can use the <code>NextMarker</code> in the subsequent request to fetch the descriptions.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeFileSystemsResponse',
    examples: [
      {
        FileSystems: [
          {
            CreationTime: '1481841524.0',
            CreationToken: 'tokenstring',
            FileSystemId: 'fs-01234567',
            LifeCycleState: 'available',
            Name: 'MyFileSystem',
            NumberOfMountTargets: 1,
            OwnerId: 12345678912,
            PerformanceMode: 'generalPurpose',
            SizeInBytes: { Value: 6144 },
            Tags: [{ Key: 'Name', Value: 'MyFileSystem' }],
          },
        ],
      },
    ],
  },
)

export type DescribeFileSystemsResponse = Static<typeof DescribeFileSystemsResponseSchema>

export const TransitionToIARulesSchema = Type.Union(
  [
    Type.Literal('AFTER_7_DAYS'),
    Type.Literal('AFTER_14_DAYS'),
    Type.Literal('AFTER_30_DAYS'),
    Type.Literal('AFTER_60_DAYS'),
    Type.Literal('AFTER_90_DAYS'),
    Type.Literal('AFTER_1_DAY'),
  ],
  { ref: 'TransitionToIARules' },
)

export type TransitionToIARules = Static<typeof TransitionToIARulesSchema>

export const TransitionToPrimaryStorageClassRulesSchema = Type.Literal('AFTER_1_ACCESS', {
  ref: 'TransitionToPrimaryStorageClassRules',
})

export type TransitionToPrimaryStorageClassRules = Static<
  typeof TransitionToPrimaryStorageClassRulesSchema
>

export const LifecyclePolicySchema = Type.Object(
  {
    TransitionToIA: Type.Optional(
      Type.Intersect([
        TransitionToIARulesSchema,
        Type.Any({
          description:
            " Describes the period of time that a file is not accessed, after which it transitions to IA storage. Metadata operations such as listing the contents of a directory don't count as file access events.",
        }),
      ]),
    ),
    TransitionToPrimaryStorageClass: Type.Optional(
      Type.Intersect([
        TransitionToPrimaryStorageClassRulesSchema,
        Type.Any({
          description:
            "Describes when to transition a file from IA storage to primary storage. Metadata operations such as listing the contents of a directory don't count as file access events.",
        }),
      ]),
    ),
  },
  {
    ref: 'LifecyclePolicy',
    description:
      '<p>Describes a policy used by EFS lifecycle management and EFS Intelligent-Tiering that specifies when to transition files into and out of the file system\'s Infrequent Access (IA) storage class. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/lifecycle-management-efs.html">EFS Intelligent‐Tiering and EFS Lifecycle Management</a>.</p> <note> <p>When using the <code>put-lifecycle-configuration</code> CLI command or the <code>PutLifecycleConfiguration</code> API action, Amazon EFS requires that each <code>LifecyclePolicy</code> object have only a single transition. This means that in a request body, <code>LifecyclePolicies</code> must be structured as an array of <code>LifecyclePolicy</code> objects, one object for each transition, <code>TransitionToIA</code>, <code>TransitionToPrimaryStorageClass</code>. For more information, see the request examples in <a>PutLifecycleConfiguration</a>.</p> </note>',
  },
)

export type LifecyclePolicy = Static<typeof LifecyclePolicySchema>

export const LifecyclePoliciesSchema = Type.Array(LifecyclePolicySchema, {
  ref: 'LifecyclePolicies',
  maxItems: 2,
})

export type LifecyclePolicies = Static<typeof LifecyclePoliciesSchema>

export const LifecycleConfigurationDescriptionSchema = Type.Object(
  {
    LifecyclePolicies: Type.Optional(
      Type.Intersect([
        LifecyclePoliciesSchema,
        Type.Any({
          description:
            'An array of lifecycle management policies. EFS supports a maximum of one policy per file system.',
        }),
      ]),
    ),
  },
  {
    ref: 'LifecycleConfigurationDescription',
    examples: [{ LifecyclePolicies: [{ TransitionToIA: 'AFTER_30_DAYS' }] }],
  },
)

export type LifecycleConfigurationDescription = Static<
  typeof LifecycleConfigurationDescriptionSchema
>

export const SecurityGroupsSchema = Type.Array(SecurityGroupSchema, {
  ref: 'SecurityGroups',
  maxItems: 100,
})

export type SecurityGroups = Static<typeof SecurityGroupsSchema>

export const DescribeMountTargetSecurityGroupsResponseSchema = Type.Object(
  {
    SecurityGroups: Type.Intersect([
      SecurityGroupsSchema,
      Type.Any({ description: 'An array of security groups.' }),
    ]),
  },
  {
    ref: 'DescribeMountTargetSecurityGroupsResponse',
    examples: [{ SecurityGroups: ['sg-4567abcd'] }],
  },
)

export type DescribeMountTargetSecurityGroupsResponse = Static<
  typeof DescribeMountTargetSecurityGroupsResponseSchema
>

export const IncorrectMountTargetStateSchema = Type.Any({ ref: 'IncorrectMountTargetState' })

export type IncorrectMountTargetState = Static<typeof IncorrectMountTargetStateSchema>

export const MountTargetDescriptionsSchema = Type.Array(MountTargetDescriptionSchema, {
  ref: 'MountTargetDescriptions',
})

export type MountTargetDescriptions = Static<typeof MountTargetDescriptionsSchema>

export const DescribeMountTargetsResponseSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'If the request included the <code>Marker</code>, the response returns that value in this field.',
        }),
      ]),
    ),
    MountTargets: Type.Optional(
      Type.Intersect([
        MountTargetDescriptionsSchema,
        Type.Any({
          description:
            "Returns the file system's mount targets as an array of <code>MountTargetDescription</code> objects.",
        }),
      ]),
    ),
    NextMarker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'If a value is present, there are more mount targets to return. In a subsequent request, you can provide <code>Marker</code> in your request with this value to retrieve the next set of mount targets.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeMountTargetsResponse',
    description: '<p/>',
    examples: [
      {
        MountTargets: [
          {
            FileSystemId: 'fs-01234567',
            IpAddress: '192.0.0.2',
            LifeCycleState: 'available',
            MountTargetId: 'fsmt-12340abc',
            NetworkInterfaceId: 'eni-cedf6789',
            OwnerId: 12345678912,
            SubnetId: 'subnet-1234abcd',
          },
        ],
      },
    ],
  },
)

export type DescribeMountTargetsResponse = Static<typeof DescribeMountTargetsResponseSchema>

export const ReplicationConfigurationDescriptionsSchema = Type.Array(
  ReplicationConfigurationDescriptionSchema,
  { ref: 'ReplicationConfigurationDescriptions' },
)

export type ReplicationConfigurationDescriptions = Static<
  typeof ReplicationConfigurationDescriptionsSchema
>

export const DescribeReplicationConfigurationsResponseSchema = Type.Object(
  {
    Replications: Type.Optional(
      Type.Intersect([
        ReplicationConfigurationDescriptionsSchema,
        Type.Any({ description: 'The collection of replication configurations that is returned.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            'You can use the <code>NextToken</code> from the previous response in a subsequent request to fetch the additional descriptions.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeReplicationConfigurationsResponse' },
)

export type DescribeReplicationConfigurationsResponse = Static<
  typeof DescribeReplicationConfigurationsResponseSchema
>

export const DescribeTagsResponseSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'If the request included a <code>Marker</code>, the response returns that value in this field.',
        }),
      ]),
    ),
    Tags: Type.Intersect([
      TagsSchema,
      Type.Any({
        description:
          'Returns tags associated with the file system as an array of <code>Tag</code> objects. ',
      }),
    ]),
    NextMarker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'If a value is present, there are more tags to return. In a subsequent request, you can provide the value of <code>NextMarker</code> as the value of the <code>Marker</code> parameter in your next request to retrieve the next set of tags.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeTagsResponse',
    description: '<p/>',
    examples: [{ Tags: [{ Key: 'Name', Value: 'MyFileSystem' }] }],
  },
)

export type DescribeTagsResponse = Static<typeof DescribeTagsResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'An array of the tags for the specified EFS resource.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            ' <code>NextToken</code> is present if the response payload is paginated. You can use <code>NextToken</code> in a subsequent request to fetch the next page of access point descriptions.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const PutAccountPreferencesResponseSchema = Type.Object(
  { ResourceIdPreference: Type.Optional(ResourceIdPreferenceSchema) },
  { ref: 'PutAccountPreferencesResponse' },
)

export type PutAccountPreferencesResponse = Static<typeof PutAccountPreferencesResponseSchema>

export const InvalidPolicyExceptionSchema = Type.Any({ ref: 'InvalidPolicyException' })

export type InvalidPolicyException = Static<typeof InvalidPolicyExceptionSchema>

export const TooManyRequestsSchema = Type.Any({ ref: 'TooManyRequests' })

export type TooManyRequests = Static<typeof TooManyRequestsSchema>

export const BackupSchema = Type.Boolean({ ref: 'Backup' })

export type Backup = Static<typeof BackupSchema>

export const BypassPolicyLockoutSafetyCheckSchema = Type.Boolean({
  ref: 'BypassPolicyLockoutSafetyCheck',
})

export type BypassPolicyLockoutSafetyCheck = Static<typeof BypassPolicyLockoutSafetyCheckSchema>

export const CreateAccessPointRequestSchema = Type.Object(
  {
    ClientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({
        description:
          'A string of up to 64 ASCII characters that Amazon EFS uses to ensure idempotent creation.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'Creates tags associated with the access point. Each tag is a key-value pair, each key must be unique. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference Guide</i>.',
        }),
      ]),
    ),
    FileSystemId: Type.Intersect([
      FileSystemIdSchema,
      Type.Any({
        description: 'The ID of the EFS file system that the access point provides access to.',
      }),
    ]),
    PosixUser: Type.Optional(
      Type.Intersect([
        PosixUserSchema,
        Type.Any({
          description:
            'The operating system user and group applied to all file system requests made using the access point.',
        }),
      ]),
    ),
    RootDirectory: Type.Optional(
      Type.Intersect([
        RootDirectorySchema,
        Type.Any({
          description:
            '<p>Specifies the directory on the Amazon EFS file system that the access point exposes as the root directory of your file system to NFS clients using the access point. The clients using the access point can only access the root directory and below. If the <code>RootDirectory</code> &gt; <code>Path</code> specified does not exist, EFS creates it and applies the <code>CreationInfo</code> settings when a client connects to an access point. When specifying a <code>RootDirectory</code>, you must provide the <code>Path</code>, and the <code>CreationInfo</code>.</p> <p>Amazon EFS creates a root directory only if you have provided the CreationInfo: OwnUid, OwnGID, and permissions for the directory. If you do not provide this information, Amazon EFS does not create the root directory. If the root directory does not exist, attempts to mount using the access point will fail.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateAccessPointRequest' },
)

export type CreateAccessPointRequest = Static<typeof CreateAccessPointRequestSchema>

export const CreateFileSystemRequestSchema = Type.Object(
  {
    CreationToken: Type.Intersect([
      CreationTokenSchema,
      Type.Any({
        description:
          'A string of up to 64 ASCII characters. Amazon EFS uses this to ensure idempotent creation.',
      }),
    ]),
    PerformanceMode: Type.Optional(
      Type.Intersect([
        PerformanceModeSchema,
        Type.Any({
          description:
            "<p>The performance mode of the file system. We recommend <code>generalPurpose</code> performance mode for most file systems. File systems using the <code>maxIO</code> performance mode can scale to higher levels of aggregate throughput and operations per second with a tradeoff of slightly higher latencies for most file operations. The performance mode can't be changed after the file system has been created.</p> <note> <p>The <code>maxIO</code> mode is not supported on file systems using One Zone storage classes.</p> </note>",
        }),
      ]),
    ),
    Encrypted: Type.Optional(
      Type.Intersect([
        EncryptedSchema,
        Type.Any({
          description:
            "A Boolean value that, if true, creates an encrypted file system. When creating an encrypted file system, you have the option of specifying an existing Key Management Service key (KMS key). If you don't specify a KMS key, then the default KMS key for Amazon EFS, <code>/aws/elasticfilesystem</code>, is used to protect the encrypted file system. ",
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            '<p>The ID of the KMS key that you want to use to protect the encrypted file system. This parameter is required only if you want to use a non-default KMS key. If this parameter is not specified, the default KMS key for Amazon EFS is used. You can specify a KMS key ID using the following formats:</p> <ul> <li> <p>Key ID - A unique identifier of the key, for example <code>1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>ARN - An Amazon Resource Name (ARN) for the key, for example <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>Key alias - A previously created display name for a key, for example <code>alias/projectKey1</code>.</p> </li> <li> <p>Key alias ARN - An ARN for a key alias, for example <code>arn:aws:kms:us-west-2:444455556666:alias/projectKey1</code>.</p> </li> </ul> <p>If you use <code>KmsKeyId</code>, you must set the <a>CreateFileSystemRequest$Encrypted</a> parameter to true.</p> <important> <p>EFS accepts only symmetric KMS keys. You cannot use asymmetric KMS keys with Amazon EFS file systems.</p> </important>',
        }),
      ]),
    ),
    ThroughputMode: Type.Optional(
      Type.Intersect([
        ThroughputModeSchema,
        Type.Any({
          description:
            '<p>Specifies the throughput mode for the file system. The mode can be <code>bursting</code>, <code>provisioned</code>, or <code>elastic</code>. If you set <code>ThroughputMode</code> to <code>provisioned</code>, you must also set a value for <code>ProvisionedThroughputInMibps</code>. After you create the file system, you can decrease your file system\'s throughput in Provisioned Throughput mode or change between the throughput modes, with certain time restrictions. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/performance.html#provisioned-throughput">Specifying throughput with provisioned mode</a> in the <i>Amazon EFS User Guide</i>. </p> <p>Default is <code>bursting</code>.</p>',
        }),
      ]),
    ),
    ProvisionedThroughputInMibps: Type.Optional(
      Type.Intersect([
        ProvisionedThroughputInMibpsSchema,
        Type.Any({
          description:
            'The throughput, measured in MiB/s, that you want to provision for a file system that you\'re creating. Valid values are 1-1024. Required if <code>ThroughputMode</code> is set to <code>provisioned</code>. The upper limit for throughput is 1024 MiB/s. To increase this limit, contact Amazon Web Services Support. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/limits.html#soft-limits">Amazon EFS quotas that you can increase</a> in the <i>Amazon EFS User Guide</i>.',
        }),
      ]),
    ),
    AvailabilityZoneName: Type.Optional(
      Type.Intersect([
        AvailabilityZoneNameSchema,
        Type.Any({
          description:
            '<p>Used to create a file system that uses One Zone storage classes. It specifies the Amazon Web Services Availability Zone in which to create the file system. Use the format <code>us-east-1a</code> to specify the Availability Zone. For more information about One Zone storage classes, see <a href="https://docs.aws.amazon.com/efs/latest/ug/storage-classes.html">Using EFS storage classes</a> in the <i>Amazon EFS User Guide</i>.</p> <note> <p>One Zone storage classes are not available in all Availability Zones in Amazon Web Services Regions where Amazon EFS is available.</p> </note>',
        }),
      ]),
    ),
    Backup: Type.Optional(
      Type.Intersect([
        BackupSchema,
        Type.Any({
          description:
            '<p>Specifies whether automatic backups are enabled on the file system that you are creating. Set the value to <code>true</code> to enable automatic backups. If you are creating a file system that uses One Zone storage classes, automatic backups are enabled by default. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/awsbackup.html#automatic-backups">Automatic backups</a> in the <i>Amazon EFS User Guide</i>.</p> <p>Default is <code>false</code>. However, if you specify an <code>AvailabilityZoneName</code>, the default is <code>true</code>.</p> <note> <p>Backup is not available in all Amazon Web Services Regions where Amazon EFS is available.</p> </note>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'Use to create one or more tags associated with the file system. Each tag is a user-defined key-value pair. Name your file system on creation by including a <code>"Key":"Name","Value":"{value}"</code> key-value pair. Each key must be unique. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference Guide</i>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateFileSystemRequest' },
)

export type CreateFileSystemRequest = Static<typeof CreateFileSystemRequestSchema>

export const CreateMountTargetRequestSchema = Type.Object(
  {
    FileSystemId: Type.Intersect([
      FileSystemIdSchema,
      Type.Any({ description: 'The ID of the file system for which to create the mount target.' }),
    ]),
    SubnetId: Type.Intersect([
      SubnetIdSchema,
      Type.Any({
        description:
          "The ID of the subnet to add the mount target in. For file systems that use One Zone storage classes, use the subnet that is associated with the file system's Availability Zone.",
      }),
    ]),
    IpAddress: Type.Optional(
      Type.Intersect([
        IpAddressSchema,
        Type.Any({
          description: 'Valid IPv4 address within the address range of the specified subnet.',
        }),
      ]),
    ),
    SecurityGroups: Type.Optional(
      Type.Intersect([
        SecurityGroupsSchema,
        Type.Any({
          description:
            'Up to five VPC security group IDs, of the form <code>sg-xxxxxxxx</code>. These must be for the same VPC as subnet specified.',
        }),
      ]),
    ),
  },
  { ref: 'CreateMountTargetRequest', description: '<p/>' },
)

export type CreateMountTargetRequest = Static<typeof CreateMountTargetRequestSchema>

export const DestinationsToCreateSchema = Type.Array(DestinationToCreateSchema, {
  ref: 'DestinationsToCreate',
})

export type DestinationsToCreate = Static<typeof DestinationsToCreateSchema>

export const CreateReplicationConfigurationRequestSchema = Type.Object(
  {
    Destinations: Type.Intersect([
      DestinationsToCreateSchema,
      Type.Any({
        description:
          'An array of destination configuration objects. Only one destination configuration object is supported.',
      }),
    ]),
  },
  { ref: 'CreateReplicationConfigurationRequest' },
)

export type CreateReplicationConfigurationRequest = Static<
  typeof CreateReplicationConfigurationRequestSchema
>

export const CreateTagsRequestSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagsSchema,
      Type.Any({
        description:
          'An array of <code>Tag</code> objects to add. Each <code>Tag</code> object is a key-value pair. ',
      }),
    ]),
  },
  { ref: 'CreateTagsRequest', description: '<p/>' },
)

export type CreateTagsRequest = Static<typeof CreateTagsRequestSchema>

export const DeleteAccessPointRequestSchema = Type.Object({}, { ref: 'DeleteAccessPointRequest' })

export type DeleteAccessPointRequest = Static<typeof DeleteAccessPointRequestSchema>

export const DeleteFileSystemPolicyRequestSchema = Type.Object(
  {},
  { ref: 'DeleteFileSystemPolicyRequest' },
)

export type DeleteFileSystemPolicyRequest = Static<typeof DeleteFileSystemPolicyRequestSchema>

export const DeleteFileSystemRequestSchema = Type.Object(
  {},
  { ref: 'DeleteFileSystemRequest', description: '<p/>' },
)

export type DeleteFileSystemRequest = Static<typeof DeleteFileSystemRequestSchema>

export const DeleteMountTargetRequestSchema = Type.Object(
  {},
  { ref: 'DeleteMountTargetRequest', description: '<p/>' },
)

export type DeleteMountTargetRequest = Static<typeof DeleteMountTargetRequestSchema>

export const DeleteReplicationConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'DeleteReplicationConfigurationRequest' },
)

export type DeleteReplicationConfigurationRequest = Static<
  typeof DeleteReplicationConfigurationRequestSchema
>

export const TagKeysSchema = Type.Array(TagKeySchema, { ref: 'TagKeys', minItems: 1, maxItems: 50 })

export type TagKeys = Static<typeof TagKeysSchema>

export const DeleteTagsRequestSchema = Type.Object(
  {
    TagKeys: Type.Intersect([
      TagKeysSchema,
      Type.Any({ description: 'A list of tag keys to delete.' }),
    ]),
  },
  { ref: 'DeleteTagsRequest', description: '<p/>' },
)

export type DeleteTagsRequest = Static<typeof DeleteTagsRequestSchema>

export const MaxResultsSchema = Type.Integer({
  ref: 'MaxResults',
  minimum: 1,
  description: 'Max results used for pagination.',
})

export type MaxResults = Static<typeof MaxResultsSchema>

export const DescribeAccessPointsRequestSchema = Type.Object(
  {},
  { ref: 'DescribeAccessPointsRequest' },
)

export type DescribeAccessPointsRequest = Static<typeof DescribeAccessPointsRequestSchema>

export const DescribeAccountPreferencesRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        TokenSchema,
        Type.Any({
          description:
            '(Optional) You can use <code>NextToken</code> in a subsequent request to fetch the next page of Amazon Web Services account preferences if the response payload was paginated.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            '(Optional) When retrieving account preferences, you can optionally specify the <code>MaxItems</code> parameter to limit the number of objects returned in a response. The default value is 100. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAccountPreferencesRequest' },
)

export type DescribeAccountPreferencesRequest = Static<
  typeof DescribeAccountPreferencesRequestSchema
>

export const DescribeBackupPolicyRequestSchema = Type.Object(
  {},
  { ref: 'DescribeBackupPolicyRequest' },
)

export type DescribeBackupPolicyRequest = Static<typeof DescribeBackupPolicyRequestSchema>

export const DescribeFileSystemPolicyRequestSchema = Type.Object(
  {},
  { ref: 'DescribeFileSystemPolicyRequest' },
)

export type DescribeFileSystemPolicyRequest = Static<typeof DescribeFileSystemPolicyRequestSchema>

export const MaxItemsSchema = Type.Integer({ ref: 'MaxItems', minimum: 1 })

export type MaxItems = Static<typeof MaxItemsSchema>

export const DescribeFileSystemsRequestSchema = Type.Object(
  {},
  { ref: 'DescribeFileSystemsRequest', description: '<p/>' },
)

export type DescribeFileSystemsRequest = Static<typeof DescribeFileSystemsRequestSchema>

export const DescribeLifecycleConfigurationRequestSchema = Type.Object(
  {},
  { ref: 'DescribeLifecycleConfigurationRequest' },
)

export type DescribeLifecycleConfigurationRequest = Static<
  typeof DescribeLifecycleConfigurationRequestSchema
>

export const DescribeMountTargetSecurityGroupsRequestSchema = Type.Object(
  {},
  { ref: 'DescribeMountTargetSecurityGroupsRequest', description: '<p/>' },
)

export type DescribeMountTargetSecurityGroupsRequest = Static<
  typeof DescribeMountTargetSecurityGroupsRequestSchema
>

export const DescribeMountTargetsRequestSchema = Type.Object(
  {},
  { ref: 'DescribeMountTargetsRequest', description: '<p/>' },
)

export type DescribeMountTargetsRequest = Static<typeof DescribeMountTargetsRequestSchema>

export const DescribeReplicationConfigurationsRequestSchema = Type.Object(
  {},
  { ref: 'DescribeReplicationConfigurationsRequest' },
)

export type DescribeReplicationConfigurationsRequest = Static<
  typeof DescribeReplicationConfigurationsRequestSchema
>

export const DescribeTagsRequestSchema = Type.Object(
  {},
  { ref: 'DescribeTagsRequest', description: '<p/>' },
)

export type DescribeTagsRequest = Static<typeof DescribeTagsRequestSchema>

export const ResourceIdSchema = Type.String({
  ref: 'ResourceId',
  pattern:
    '^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:(access-point/fsap|file-system/fs)-[0-9a-f]{8,40}|fs(ap)?-[0-9a-f]{8,40})$',
  maxLength: 128,
})

export type ResourceId = Static<typeof ResourceIdSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ModifyMountTargetSecurityGroupsRequestSchema = Type.Object(
  {
    SecurityGroups: Type.Optional(
      Type.Intersect([
        SecurityGroupsSchema,
        Type.Any({ description: 'An array of up to five VPC security group IDs.' }),
      ]),
    ),
  },
  { ref: 'ModifyMountTargetSecurityGroupsRequest', description: '<p/>' },
)

export type ModifyMountTargetSecurityGroupsRequest = Static<
  typeof ModifyMountTargetSecurityGroupsRequestSchema
>

export const PutAccountPreferencesRequestSchema = Type.Object(
  {
    ResourceIdType: Type.Intersect([
      ResourceIdTypeSchema,
      Type.Any({
        description:
          "<p>Specifies the EFS resource ID preference to set for the user's Amazon Web Services account, in the current Amazon Web Services Region, either <code>LONG_ID</code> (17 characters), or <code>SHORT_ID</code> (8 characters).</p> <note> <p>Starting in October, 2021, you will receive an error when setting the account preference to <code>SHORT_ID</code>. Contact Amazon Web Services support if you receive an error and must use short IDs for file system and mount target resources.</p> </note>",
      }),
    ]),
  },
  { ref: 'PutAccountPreferencesRequest' },
)

export type PutAccountPreferencesRequest = Static<typeof PutAccountPreferencesRequestSchema>

export const PutBackupPolicyRequestSchema = Type.Object(
  {
    BackupPolicy: Type.Intersect([
      BackupPolicySchema,
      Type.Any({
        description: 'The backup policy included in the <code>PutBackupPolicy</code> request.',
      }),
    ]),
  },
  { ref: 'PutBackupPolicyRequest' },
)

export type PutBackupPolicyRequest = Static<typeof PutBackupPolicyRequestSchema>

export const PutFileSystemPolicyRequestSchema = Type.Object(
  {
    Policy: Type.Intersect([
      PolicySchema,
      Type.Any({
        description:
          'The <code>FileSystemPolicy</code> that you\'re creating. Accepts a JSON formatted policy definition. EFS file system policies have a 20,000 character limit. To find out more about the elements that make up a file system policy, see <a href="https://docs.aws.amazon.com/efs/latest/ug/access-control-overview.html#access-control-manage-access-intro-resource-policies">EFS Resource-based Policies</a>. ',
      }),
    ]),
    BypassPolicyLockoutSafetyCheck: Type.Optional(
      Type.Intersect([
        BypassPolicyLockoutSafetyCheckSchema,
        Type.Any({
          description:
            '(Optional) A boolean that specifies whether or not to bypass the <code>FileSystemPolicy</code> lockout safety check. The lockout safety check determines whether the policy in the request will lock out, or prevent, the IAM principal that is making the request from making future <code>PutFileSystemPolicy</code> requests on this file system. Set <code>BypassPolicyLockoutSafetyCheck</code> to <code>True</code> only when you intend to prevent the IAM principal that is making the request from making subsequent <code>PutFileSystemPolicy</code> requests on this file system. The default value is <code>False</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'PutFileSystemPolicyRequest' },
)

export type PutFileSystemPolicyRequest = Static<typeof PutFileSystemPolicyRequestSchema>

export const PutLifecycleConfigurationRequestSchema = Type.Object(
  {
    LifecyclePolicies: Type.Intersect([
      LifecyclePoliciesSchema,
      Type.Any({
        description:
          "<p>An array of <code>LifecyclePolicy</code> objects that define the file system's <code>LifecycleConfiguration</code> object. A <code>LifecycleConfiguration</code> object informs EFS lifecycle management and EFS Intelligent-Tiering of the following:</p> <ul> <li> <p>When to move files in the file system from primary storage to the IA storage class.</p> </li> <li> <p>When to move files that are in IA storage to primary storage.</p> </li> </ul> <note> <p>When using the <code>put-lifecycle-configuration</code> CLI command or the <code>PutLifecycleConfiguration</code> API action, Amazon EFS requires that each <code>LifecyclePolicy</code> object have only a single transition. This means that in a request body, <code>LifecyclePolicies</code> must be structured as an array of <code>LifecyclePolicy</code> objects, one object for each transition, <code>TransitionToIA</code>, <code>TransitionToPrimaryStorageClass</code>. See the example requests in the following section for more information.</p> </note>",
      }),
    ]),
  },
  { ref: 'PutLifecycleConfigurationRequest' },
)

export type PutLifecycleConfigurationRequest = Static<typeof PutLifecycleConfigurationRequestSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagsSchema,
      Type.Any({
        description:
          'An array of <code>Tag</code> objects to add. Each <code>Tag</code> object is a key-value pair.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateFileSystemRequestSchema = Type.Object(
  {
    ThroughputMode: Type.Optional(
      Type.Intersect([
        ThroughputModeSchema,
        Type.Any({
          description:
            "(Optional) Updates the file system's throughput mode. If you're not updating your throughput mode, you don't need to provide this value in your request. If you are changing the <code>ThroughputMode</code> to <code>provisioned</code>, you must also set a value for <code>ProvisionedThroughputInMibps</code>.",
        }),
      ]),
    ),
    ProvisionedThroughputInMibps: Type.Optional(
      Type.Intersect([
        ProvisionedThroughputInMibpsSchema,
        Type.Any({
          description:
            '(Optional) Sets the amount of provisioned throughput, in MiB/s, for the file system. Valid values are 1-1024. If you are changing the throughput mode to provisioned, you must also provide the amount of provisioned throughput. Required if <code>ThroughputMode</code> is changed to <code>provisioned</code> on update.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateFileSystemRequest' },
)

export type UpdateFileSystemRequest = Static<typeof UpdateFileSystemRequestSchema>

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
