import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ClientTokenSchema = z.string().regex(/.+/).min(1).max(64)

export type ClientToken = z.infer<typeof ClientTokenSchema>

export const NameSchema = z.string()

export type Name = z.infer<typeof NameSchema>

export const TagKeySchema = z
  .string()
  .regex(/^(?![aA]{1}[wW]{1}[sS]{1}:)([\p{L}\p{Z}\p{N}_.:\/=+\-@]+)$/u)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({ description: "The tag key (String). The key can't start with <code>aws:</code>." }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z.any().meta({ description: 'The value of the tag key.' }),
    ),
  })
  .meta({
    description:
      'A tag is a key-value pair. Allowed characters are letters, white space, and numbers that can be represented in UTF-8, and the following characters:<code> + - = . _ : /</code>.',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagsSchema = z.array(TagSchema)

export type Tags = z.infer<typeof TagsSchema>

export const AccessPointIdSchema = z
  .string()
  .regex(
    /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\/fsap-[0-9a-f]{8,40}|fsap-[0-9a-f]{8,40})$/,
  )
  .max(128)

export type AccessPointId = z.infer<typeof AccessPointIdSchema>

export const AccessPointArnSchema = z
  .string()
  .regex(/^arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\/fsap-[0-9a-f]{8,40}$/)
  .max(128)

export type AccessPointArn = z.infer<typeof AccessPointArnSchema>

export const FileSystemIdSchema = z
  .string()
  .regex(
    /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$/,
  )
  .max(128)

export type FileSystemId = z.infer<typeof FileSystemIdSchema>

export const UidSchema = z.int().min(0).max(4294967295)

export type Uid = z.infer<typeof UidSchema>

export const GidSchema = z.int().min(0).max(4294967295)

export type Gid = z.infer<typeof GidSchema>

export const SecondaryGidsSchema = z.array(GidSchema).min(0).max(16)

export type SecondaryGids = z.infer<typeof SecondaryGidsSchema>

export const PosixUserSchema = z
  .object({
    Uid: z.intersection(
      UidSchema,
      z
        .any()
        .meta({
          description:
            'The POSIX user ID used for all file system operations using this access point.',
        }),
    ),
    Gid: z.intersection(
      GidSchema,
      z
        .any()
        .meta({
          description:
            'The POSIX group ID used for all file system operations using this access point.',
        }),
    ),
    SecondaryGids: z
      .intersection(
        SecondaryGidsSchema,
        z
          .any()
          .meta({
            description:
              'Secondary POSIX group IDs used for all file system operations using this access point.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The full POSIX identity, including the user ID, group ID, and any secondary group IDs, on the access point that is used for all file system operations performed by NFS clients using the access point.',
  })

export type PosixUser = z.infer<typeof PosixUserSchema>

export const PathSchema = z
  .string()
  .regex(/^(\/|(\/(?!\.)+[^$#<>;`|&?{}^*\/\n]+){1,4})$/)
  .min(1)
  .max(100)

export type Path = z.infer<typeof PathSchema>

export const OwnerUidSchema = z.int().min(0).max(4294967295)

export type OwnerUid = z.infer<typeof OwnerUidSchema>

export const OwnerGidSchema = z.int().min(0).max(4294967295)

export type OwnerGid = z.infer<typeof OwnerGidSchema>

export const PermissionsSchema = z
  .string()
  .regex(/^[0-7]{3,4}$/)
  .min(3)
  .max(4)

export type Permissions = z.infer<typeof PermissionsSchema>

export const CreationInfoSchema = z
  .object({
    OwnerUid: z.intersection(
      OwnerUidSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the POSIX user ID to apply to the <code>RootDirectory</code>. Accepts values from 0 to 2^32 (4294967295).',
        }),
    ),
    OwnerGid: z.intersection(
      OwnerGidSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the POSIX group ID to apply to the <code>RootDirectory</code>. Accepts values from 0 to 2^32 (4294967295).',
        }),
    ),
    Permissions: z.intersection(
      PermissionsSchema,
      z
        .any()
        .meta({
          description:
            "Specifies the POSIX permissions to apply to the <code>RootDirectory</code>, in the format of an octal number representing the file's mode bits.",
        }),
    ),
  })
  .meta({
    description:
      "<p>Required if the <code>RootDirectory</code> &gt; <code>Path</code> specified does not exist. Specifies the POSIX IDs and permissions to apply to the access point's <code>RootDirectory</code> &gt; <code>Path</code>. If the access point root directory does not exist, EFS creates it with these settings when a client connects to the access point. When specifying <code>CreationInfo</code>, you must include values for all properties. </p> <p>Amazon EFS creates a root directory only if you have provided the CreationInfo: OwnUid, OwnGID, and permissions for the directory. If you do not provide this information, Amazon EFS does not create the root directory. If the root directory does not exist, attempts to mount using the access point will fail.</p> <important> <p>If you do not provide <code>CreationInfo</code> and the specified <code>RootDirectory</code> does not exist, attempts to mount the file system using the access point will fail.</p> </important>",
  })

export type CreationInfo = z.infer<typeof CreationInfoSchema>

export const RootDirectorySchema = z
  .object({
    Path: z
      .intersection(
        PathSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the path on the EFS file system to expose as the root directory to NFS clients using the access point to access the EFS file system. A path can have up to four subdirectories. If the specified path does not exist, you are required to provide the <code>CreationInfo</code>.',
          }),
      )
      .exactOptional(),
    CreationInfo: z
      .intersection(
        CreationInfoSchema,
        z
          .any()
          .meta({
            description:
              "<p>(Optional) Specifies the POSIX IDs and permissions to apply to the access point's <code>RootDirectory</code>. If the <code>RootDirectory</code> &gt; <code>Path</code> specified does not exist, EFS creates the root directory using the <code>CreationInfo</code> settings when a client connects to an access point. When specifying the <code>CreationInfo</code>, you must provide values for all properties. </p> <important> <p>If you do not provide <code>CreationInfo</code> and the specified <code>RootDirectory</code> &gt; <code>Path</code> does not exist, attempts to mount the file system using the access point will fail.</p> </important>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies the directory on the Amazon EFS file system that the access point provides access to. The access point exposes the specified file system path as the root directory of your file system to applications using the access point. NFS clients using the access point can only access data in the access point's <code>RootDirectory</code> and it's subdirectories.",
  })

export type RootDirectory = z.infer<typeof RootDirectorySchema>

export const AwsAccountIdSchema = z
  .string()
  .regex(/^(\d{12})|(\d{4}-\d{4}-\d{4})$/)
  .max(14)

export type AwsAccountId = z.infer<typeof AwsAccountIdSchema>

export const LifeCycleStateSchema = z.enum([
  'creating',
  'available',
  'updating',
  'deleting',
  'deleted',
  'error',
])

export type LifeCycleState = z.infer<typeof LifeCycleStateSchema>

export const AccessPointDescriptionSchema = z
  .object({
    ClientToken: z
      .intersection(
        ClientTokenSchema,
        z
          .any()
          .meta({
            description:
              'The opaque string specified in the request to ensure idempotent creation.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        NameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the access point. This is the value of the <code>Name</code> tag.',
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
              'The tags associated with the access point, presented as an array of Tag objects.',
          }),
      )
      .exactOptional(),
    AccessPointId: z
      .intersection(
        AccessPointIdSchema,
        z.any().meta({ description: 'The ID of the access point, assigned by Amazon EFS.' }),
      )
      .exactOptional(),
    AccessPointArn: z
      .intersection(
        AccessPointArnSchema,
        z
          .any()
          .meta({
            description: 'The unique Amazon Resource Name (ARN) associated with the access point.',
          }),
      )
      .exactOptional(),
    FileSystemId: z
      .intersection(
        FileSystemIdSchema,
        z
          .any()
          .meta({ description: 'The ID of the EFS file system that the access point applies to.' }),
      )
      .exactOptional(),
    PosixUser: z
      .intersection(
        PosixUserSchema,
        z
          .any()
          .meta({
            description:
              'The full POSIX identity, including the user ID, group ID, and secondary group IDs on the access point that is used for all file operations by NFS clients using the access point.',
          }),
      )
      .exactOptional(),
    RootDirectory: z
      .intersection(
        RootDirectorySchema,
        z
          .any()
          .meta({
            description:
              'The directory on the Amazon EFS file system that the access point exposes as the root directory to NFS clients using the access point.',
          }),
      )
      .exactOptional(),
    OwnerId: z
      .intersection(
        AwsAccountIdSchema,
        z
          .any()
          .meta({
            description:
              'Identifies the Amazon Web Services account that owns the access point resource.',
          }),
      )
      .exactOptional(),
    LifeCycleState: z
      .intersection(
        LifeCycleStateSchema,
        z.any().meta({ description: 'Identifies the lifecycle phase of the access point.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides a description of an EFS file system access point.' })

export type AccessPointDescription = z.infer<typeof AccessPointDescriptionSchema>

export const BadRequestSchema = z.any()

export type BadRequest = z.infer<typeof BadRequestSchema>

export const AccessPointAlreadyExistsSchema = z.any()

export type AccessPointAlreadyExists = z.infer<typeof AccessPointAlreadyExistsSchema>

export const IncorrectFileSystemLifeCycleStateSchema = z.any()

export type IncorrectFileSystemLifeCycleState = z.infer<
  typeof IncorrectFileSystemLifeCycleStateSchema
>

export const InternalServerErrorSchema = z.any()

export type InternalServerError = z.infer<typeof InternalServerErrorSchema>

export const FileSystemNotFoundSchema = z.any()

export type FileSystemNotFound = z.infer<typeof FileSystemNotFoundSchema>

export const AccessPointLimitExceededSchema = z.any()

export type AccessPointLimitExceeded = z.infer<typeof AccessPointLimitExceededSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const CreationTokenSchema = z.string().regex(/.+/).min(1).max(64)

export type CreationToken = z.infer<typeof CreationTokenSchema>

export const FileSystemArnSchema = z.string()

export type FileSystemArn = z.infer<typeof FileSystemArnSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const MountTargetCountSchema = z.int().min(0)

export type MountTargetCount = z.infer<typeof MountTargetCountSchema>

export const FileSystemSizeValueSchema = z.int().min(0)

export type FileSystemSizeValue = z.infer<typeof FileSystemSizeValueSchema>

export const FileSystemNullableSizeValueSchema = z.int().min(0)

export type FileSystemNullableSizeValue = z.infer<typeof FileSystemNullableSizeValueSchema>

export const FileSystemSizeSchema = z
  .object({
    Value: z.intersection(
      FileSystemSizeValueSchema,
      z
        .any()
        .meta({
          description:
            'The latest known metered size (in bytes) of data stored in the file system.',
        }),
    ),
    Timestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time at which the size of data, returned in the <code>Value</code> field, was determined. The value is the integer number of seconds since 1970-01-01T00:00:00Z.',
          }),
      )
      .exactOptional(),
    ValueInIA: z
      .intersection(
        FileSystemNullableSizeValueSchema,
        z
          .any()
          .meta({
            description:
              'The latest known metered size (in bytes) of data stored in the Infrequent Access storage class.',
          }),
      )
      .exactOptional(),
    ValueInStandard: z
      .intersection(
        FileSystemNullableSizeValueSchema,
        z
          .any()
          .meta({
            description:
              'The latest known metered size (in bytes) of data stored in the Standard storage class.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "The latest known metered size (in bytes) of data stored in the file system, in its <code>Value</code> field, and the time at which that size was determined in its <code>Timestamp</code> field. The value doesn't represent the size of a consistent snapshot of the file system, but it is eventually consistent when there are no writes to the file system. That is, the value represents the actual size only if the file system is not modified for a period longer than a couple of hours. Otherwise, the value is not necessarily the exact size the file system was at any instant in time.",
  })

export type FileSystemSize = z.infer<typeof FileSystemSizeSchema>

export const PerformanceModeSchema = z.enum(['generalPurpose', 'maxIO'])

export type PerformanceMode = z.infer<typeof PerformanceModeSchema>

export const EncryptedSchema = z.boolean()

export type Encrypted = z.infer<typeof EncryptedSchema>

export const KmsKeyIdSchema = z
  .string()
  .regex(
    /^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|mrk-[0-9a-f]{32}|alias\/[a-zA-Z0-9\/_-]+|(arn:aws[-a-z]*:kms:[a-z0-9-]+:\d{12}:((key\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})|(key\/mrk-[0-9a-f]{32})|(alias\/[a-zA-Z0-9\/_-]+))))$/,
  )
  .max(2048)

export type KmsKeyId = z.infer<typeof KmsKeyIdSchema>

export const ThroughputModeSchema = z.enum(['bursting', 'provisioned', 'elastic'])

export type ThroughputMode = z.infer<typeof ThroughputModeSchema>

export const ProvisionedThroughputInMibpsSchema = z.number().min(1)

export type ProvisionedThroughputInMibps = z.infer<typeof ProvisionedThroughputInMibpsSchema>

export const AvailabilityZoneNameSchema = z.string().regex(/.+/).min(1).max(64)

export type AvailabilityZoneName = z.infer<typeof AvailabilityZoneNameSchema>

export const AvailabilityZoneIdSchema = z.string()

export type AvailabilityZoneId = z.infer<typeof AvailabilityZoneIdSchema>

export const FileSystemDescriptionSchema = z
  .object({
    OwnerId: z.intersection(
      AwsAccountIdSchema,
      z
        .any()
        .meta({ description: 'The Amazon Web Services account that created the file system.' }),
    ),
    CreationToken: z.intersection(
      CreationTokenSchema,
      z.any().meta({ description: 'The opaque string specified in the request.' }),
    ),
    FileSystemId: z.intersection(
      FileSystemIdSchema,
      z.any().meta({ description: 'The ID of the file system, assigned by Amazon EFS.' }),
    ),
    FileSystemArn: z
      .intersection(
        FileSystemArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) for the EFS file system, in the format <code>arn:aws:elasticfilesystem:<i>region</i>:<i>account-id</i>:file-system/<i>file-system-id</i> </code>. Example with sample data: <code>arn:aws:elasticfilesystem:us-west-2:1111333322228888:file-system/fs-01234567</code> ',
          }),
      )
      .exactOptional(),
    CreationTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The time that the file system was created, in seconds (since 1970-01-01T00:00:00Z).',
        }),
    ),
    LifeCycleState: z.intersection(
      LifeCycleStateSchema,
      z.any().meta({ description: 'The lifecycle phase of the file system.' }),
    ),
    Name: z
      .intersection(
        TagValueSchema,
        z
          .any()
          .meta({
            description:
              'You can add tags to a file system, including a <code>Name</code> tag. For more information, see <a>CreateFileSystem</a>. If the file system has a <code>Name</code> tag, Amazon EFS returns the value in this field. ',
          }),
      )
      .exactOptional(),
    NumberOfMountTargets: z.intersection(
      MountTargetCountSchema,
      z
        .any()
        .meta({
          description:
            'The current number of mount targets that the file system has. For more information, see <a>CreateMountTarget</a>.',
        }),
    ),
    SizeInBytes: z.intersection(
      FileSystemSizeSchema,
      z
        .any()
        .meta({
          description:
            "The latest known metered size (in bytes) of data stored in the file system, in its <code>Value</code> field, and the time at which that size was determined in its <code>Timestamp</code> field. The <code>Timestamp</code> value is the integer number of seconds since 1970-01-01T00:00:00Z. The <code>SizeInBytes</code> value doesn't represent the size of a consistent snapshot of the file system, but it is eventually consistent when there are no writes to the file system. That is, <code>SizeInBytes</code> represents actual size only if the file system is not modified for a period longer than a couple of hours. Otherwise, the value is not the exact size that the file system was at any point in time. ",
        }),
    ),
    PerformanceMode: z.intersection(
      PerformanceModeSchema,
      z.any().meta({ description: 'The performance mode of the file system.' }),
    ),
    Encrypted: z
      .intersection(
        EncryptedSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value that, if true, indicates that the file system is encrypted.',
          }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({ description: 'The ID of an KMS key used to protect the encrypted file system.' }),
      )
      .exactOptional(),
    ThroughputMode: z
      .intersection(
        ThroughputModeSchema,
        z
          .any()
          .meta({
            description:
              'Displays the file system\'s throughput mode. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/performance.html#throughput-modes">Throughput modes</a> in the <i>Amazon EFS User Guide</i>. ',
          }),
      )
      .exactOptional(),
    ProvisionedThroughputInMibps: z
      .intersection(
        ProvisionedThroughputInMibpsSchema,
        z
          .any()
          .meta({
            description:
              'The amount of provisioned throughput, measured in MiB/s, for the file system. Valid for file systems using <code>ThroughputMode</code> set to <code>provisioned</code>.',
          }),
      )
      .exactOptional(),
    AvailabilityZoneName: z
      .intersection(
        AvailabilityZoneNameSchema,
        z
          .any()
          .meta({
            description:
              'Describes the Amazon Web Services Availability Zone in which the file system is located, and is valid only for file systems using One Zone storage classes. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/storage-classes.html">Using EFS storage classes</a> in the <i>Amazon EFS User Guide</i>.',
          }),
      )
      .exactOptional(),
    AvailabilityZoneId: z
      .intersection(
        AvailabilityZoneIdSchema,
        z
          .any()
          .meta({
            description:
              "The unique and consistent identifier of the Availability Zone in which the file system's One Zone storage classes exist. For example, <code>use1-az1</code> is an Availability Zone ID for the us-east-1 Amazon Web Services Region, and it has the same location in every Amazon Web Services account.",
          }),
      )
      .exactOptional(),
    Tags: z.intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'The tags associated with the file system, presented as an array of <code>Tag</code> objects.',
        }),
    ),
  })
  .meta({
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
  })

export type FileSystemDescription = z.infer<typeof FileSystemDescriptionSchema>

export const FileSystemAlreadyExistsSchema = z.any()

export type FileSystemAlreadyExists = z.infer<typeof FileSystemAlreadyExistsSchema>

export const FileSystemLimitExceededSchema = z.any()

export type FileSystemLimitExceeded = z.infer<typeof FileSystemLimitExceededSchema>

export const InsufficientThroughputCapacitySchema = z.any()

export type InsufficientThroughputCapacity = z.infer<typeof InsufficientThroughputCapacitySchema>

export const ThroughputLimitExceededSchema = z.any()

export type ThroughputLimitExceeded = z.infer<typeof ThroughputLimitExceededSchema>

export const UnsupportedAvailabilityZoneSchema = z.any()

export type UnsupportedAvailabilityZone = z.infer<typeof UnsupportedAvailabilityZoneSchema>

export const MountTargetIdSchema = z
  .string()
  .regex(/^fsmt-[0-9a-f]{8,40}$/)
  .min(13)
  .max(45)

export type MountTargetId = z.infer<typeof MountTargetIdSchema>

export const SubnetIdSchema = z
  .string()
  .regex(/^subnet-[0-9a-f]{8,40}$/)
  .min(15)
  .max(47)

export type SubnetId = z.infer<typeof SubnetIdSchema>

export const IpAddressSchema = z
  .string()
  .regex(/^[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}$/)
  .min(7)
  .max(15)

export type IpAddress = z.infer<typeof IpAddressSchema>

export const NetworkInterfaceIdSchema = z.string()

export type NetworkInterfaceId = z.infer<typeof NetworkInterfaceIdSchema>

export const VpcIdSchema = z.string()

export type VpcId = z.infer<typeof VpcIdSchema>

export const MountTargetDescriptionSchema = z
  .object({
    OwnerId: z
      .intersection(
        AwsAccountIdSchema,
        z.any().meta({ description: 'Amazon Web Services account ID that owns the resource.' }),
      )
      .exactOptional(),
    MountTargetId: z.intersection(
      MountTargetIdSchema,
      z.any().meta({ description: 'System-assigned mount target ID.' }),
    ),
    FileSystemId: z.intersection(
      FileSystemIdSchema,
      z
        .any()
        .meta({ description: 'The ID of the file system for which the mount target is intended.' }),
    ),
    SubnetId: z.intersection(
      SubnetIdSchema,
      z.any().meta({ description: "The ID of the mount target's subnet." }),
    ),
    LifeCycleState: z.intersection(
      LifeCycleStateSchema,
      z.any().meta({ description: 'Lifecycle state of the mount target.' }),
    ),
    IpAddress: z
      .intersection(
        IpAddressSchema,
        z
          .any()
          .meta({
            description:
              'Address at which the file system can be mounted by using the mount target.',
          }),
      )
      .exactOptional(),
    NetworkInterfaceId: z
      .intersection(
        NetworkInterfaceIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the network interface that Amazon EFS created when it created the mount target.',
          }),
      )
      .exactOptional(),
    AvailabilityZoneId: z
      .intersection(
        AvailabilityZoneIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique and consistent identifier of the Availability Zone that the mount target resides in. For example, <code>use1-az1</code> is an AZ ID for the us-east-1 Region and it has the same location in every Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    AvailabilityZoneName: z
      .intersection(
        AvailabilityZoneNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Availability Zone in which the mount target is located. Availability Zones are independently mapped to names for each Amazon Web Services account. For example, the Availability Zone <code>us-east-1a</code> for your Amazon Web Services account might not be the same location as <code>us-east-1a</code> for another Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        VpcIdSchema,
        z
          .any()
          .meta({
            description:
              'The virtual private cloud (VPC) ID that the mount target is configured in.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type MountTargetDescription = z.infer<typeof MountTargetDescriptionSchema>

export const SecurityGroupSchema = z
  .string()
  .regex(/^sg-[0-9a-f]{8,40}/)
  .min(11)
  .max(43)

export type SecurityGroup = z.infer<typeof SecurityGroupSchema>

export const MountTargetConflictSchema = z.any()

export type MountTargetConflict = z.infer<typeof MountTargetConflictSchema>

export const SubnetNotFoundSchema = z.any()

export type SubnetNotFound = z.infer<typeof SubnetNotFoundSchema>

export const NoFreeAddressesInSubnetSchema = z.any()

export type NoFreeAddressesInSubnet = z.infer<typeof NoFreeAddressesInSubnetSchema>

export const IpAddressInUseSchema = z.any()

export type IpAddressInUse = z.infer<typeof IpAddressInUseSchema>

export const NetworkInterfaceLimitExceededSchema = z.any()

export type NetworkInterfaceLimitExceeded = z.infer<typeof NetworkInterfaceLimitExceededSchema>

export const SecurityGroupLimitExceededSchema = z.any()

export type SecurityGroupLimitExceeded = z.infer<typeof SecurityGroupLimitExceededSchema>

export const SecurityGroupNotFoundSchema = z.any()

export type SecurityGroupNotFound = z.infer<typeof SecurityGroupNotFoundSchema>

export const AvailabilityZonesMismatchSchema = z.any()

export type AvailabilityZonesMismatch = z.infer<typeof AvailabilityZonesMismatchSchema>

export const RegionNameSchema = z
  .string()
  .regex(/^[a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-{0,1}[0-9]{0,1}$/)
  .min(1)
  .max(64)

export type RegionName = z.infer<typeof RegionNameSchema>

export const ReplicationStatusSchema = z.enum(['ENABLED', 'ENABLING', 'DELETING', 'ERROR'])

export type ReplicationStatus = z.infer<typeof ReplicationStatusSchema>

export const DestinationSchema = z
  .object({
    Status: z.intersection(
      ReplicationStatusSchema,
      z
        .any()
        .meta({
          description:
            'Describes the status of the destination Amazon EFS file system. If the status is <code>ERROR</code>, the destination file system in the replication configuration is in a failed state and is unrecoverable. To access the file system data, restore a backup of the failed file system to a new file system.',
        }),
    ),
    FileSystemId: z.intersection(
      FileSystemIdSchema,
      z.any().meta({ description: 'The ID of the destination Amazon EFS file system.' }),
    ),
    Region: z.intersection(
      RegionNameSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services Region in which the destination file system is located.',
        }),
    ),
    LastReplicatedTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time when the most recent sync was successfully completed on the destination file system. Any changes to data on the source file system that occurred before this time have been successfully replicated to the destination file system. Any changes that occurred after this time might not be fully replicated.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the destination file system in the replication configuration.' })

export type Destination = z.infer<typeof DestinationSchema>

export const DestinationsSchema = z.array(DestinationSchema)

export type Destinations = z.infer<typeof DestinationsSchema>

export const ReplicationConfigurationDescriptionSchema = z.object({
  SourceFileSystemId: z.intersection(
    FileSystemIdSchema,
    z
      .any()
      .meta({
        description: 'The ID of the source Amazon EFS file system that is being replicated.',
      }),
  ),
  SourceFileSystemRegion: z.intersection(
    RegionNameSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Web Services Region in which the source Amazon EFS file system is located.',
      }),
  ),
  SourceFileSystemArn: z.intersection(
    FileSystemArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the current source file system in the replication configuration.',
      }),
  ),
  OriginalSourceFileSystemArn: z.intersection(
    FileSystemArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the original source Amazon EFS file system in the replication configuration.',
      }),
  ),
  CreationTime: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'Describes when the replication configuration was created.' }),
  ),
  Destinations: z.intersection(
    DestinationsSchema,
    z
      .any()
      .meta({
        description: 'An array of destination objects. Only one destination object is supported.',
      }),
  ),
})

export type ReplicationConfigurationDescription = z.infer<
  typeof ReplicationConfigurationDescriptionSchema
>

export const DestinationToCreateSchema = z
  .object({
    Region: z
      .intersection(
        RegionNameSchema,
        z
          .any()
          .meta({
            description:
              'To create a file system that uses Regional storage, specify the Amazon Web Services Region in which to create the destination file system.',
          }),
      )
      .exactOptional(),
    AvailabilityZoneName: z
      .intersection(
        AvailabilityZoneNameSchema,
        z
          .any()
          .meta({
            description:
              'To create a file system that uses EFS One Zone storage, specify the name of the Availability Zone in which to create the destination file system.',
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
              '<p>Specifies the Key Management Service (KMS) key that you want to use to encrypt the destination file system. If you do not specify a KMS key, Amazon EFS uses your default KMS key for Amazon EFS, <code>/aws/elasticfilesystem</code>. This ID can be in one of the following formats:</p> <ul> <li> <p>Key ID - The unique identifier of the key, for example <code>1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>ARN - The Amazon Resource Name (ARN) for the key, for example <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>Key alias - A previously created display name for a key, for example <code>alias/projectKey1</code>.</p> </li> <li> <p>Key alias ARN - The ARN for a key alias, for example <code>arn:aws:kms:us-west-2:444455556666:alias/projectKey1</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the destination file system to create in the replication configuration.',
  })

export type DestinationToCreate = z.infer<typeof DestinationToCreateSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const ReplicationNotFoundSchema = z.any()

export type ReplicationNotFound = z.infer<typeof ReplicationNotFoundSchema>

export const AccessPointNotFoundSchema = z.any()

export type AccessPointNotFound = z.infer<typeof AccessPointNotFoundSchema>

export const FileSystemInUseSchema = z.any()

export type FileSystemInUse = z.infer<typeof FileSystemInUseSchema>

export const DependencyTimeoutSchema = z.any()

export type DependencyTimeout = z.infer<typeof DependencyTimeoutSchema>

export const MountTargetNotFoundSchema = z.any()

export type MountTargetNotFound = z.infer<typeof MountTargetNotFoundSchema>

export const AccessPointDescriptionsSchema = z.array(AccessPointDescriptionSchema)

export type AccessPointDescriptions = z.infer<typeof AccessPointDescriptionsSchema>

export const TokenSchema = z
  .string()
  .regex(/.+/)
  .min(1)
  .max(128)
  .meta({ description: 'Token used for pagination.' })

export type Token = z.infer<typeof TokenSchema>

export const DescribeAccessPointsResponseSchema = z.object({
  AccessPoints: z
    .intersection(
      AccessPointDescriptionsSchema,
      z.any().meta({ description: 'An array of access point descriptions.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'Present if there are more access points than returned in the response. You can use the NextMarker in the subsequent request to fetch the additional descriptions.',
        }),
    )
    .exactOptional(),
})

export type DescribeAccessPointsResponse = z.infer<typeof DescribeAccessPointsResponseSchema>

export const ResourceIdTypeSchema = z
  .enum(['LONG_ID', 'SHORT_ID'])
  .meta({
    description:
      'A preference indicating a choice to use 63bit/32bit IDs for all applicable resources.',
  })

export type ResourceIdType = z.infer<typeof ResourceIdTypeSchema>

export const ResourceSchema = z
  .enum(['FILE_SYSTEM', 'MOUNT_TARGET'])
  .meta({ description: 'An EFS resource, for example a file system or a mount target.' })

export type Resource = z.infer<typeof ResourceSchema>

export const ResourcesSchema = z
  .array(ResourceSchema)
  .meta({ description: 'EFS resources to which a preference applies to.' })

export type Resources = z.infer<typeof ResourcesSchema>

export const ResourceIdPreferenceSchema = z
  .object({
    ResourceIdType: z
      .intersection(
        ResourceIdTypeSchema,
        z
          .any()
          .meta({
            description:
              'Identifies the EFS resource ID preference, either <code>LONG_ID</code> (17 characters) or <code>SHORT_ID</code> (8 characters).',
          }),
      )
      .exactOptional(),
    Resources: z
      .intersection(
        ResourcesSchema,
        z
          .any()
          .meta({
            description:
              'Identifies the Amazon EFS resources to which the ID preference setting applies, <code>FILE_SYSTEM</code> and <code>MOUNT_TARGET</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Describes the resource type and its ID preference for the user's Amazon Web Services account, in the current Amazon Web Services Region.",
  })

export type ResourceIdPreference = z.infer<typeof ResourceIdPreferenceSchema>

export const DescribeAccountPreferencesResponseSchema = z.object({
  ResourceIdPreference: z
    .intersection(
      ResourceIdPreferenceSchema,
      z
        .any()
        .meta({
          description:
            'Describes the resource ID preference setting for the Amazon Web Services account associated with the user making the request, in the current Amazon Web Services Region.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'Present if there are more records than returned in the response. You can use the <code>NextToken</code> in the subsequent request to fetch the additional descriptions.',
        }),
    )
    .exactOptional(),
})

export type DescribeAccountPreferencesResponse = z.infer<
  typeof DescribeAccountPreferencesResponseSchema
>

export const StatusSchema = z.enum(['ENABLED', 'ENABLING', 'DISABLED', 'DISABLING'])

export type Status = z.infer<typeof StatusSchema>

export const BackupPolicySchema = z
  .object({
    Status: z.intersection(
      StatusSchema,
      z
        .any()
        .meta({
          description:
            "<p>Describes the status of the file system's backup policy.</p> <ul> <li> <p> <b> <code>ENABLED</code> </b> - EFS is automatically backing up the file system.</p> </li> <li> <p> <b> <code>ENABLING</code> </b> - EFS is turning on automatic backups for the file system.</p> </li> <li> <p> <b> <code>DISABLED</code> </b> - Automatic back ups are turned off for the file system.</p> </li> <li> <p> <b> <code>DISABLING</code> </b> - EFS is turning off automatic backups for the file system.</p> </li> </ul>",
        }),
    ),
  })
  .meta({
    description:
      'The backup policy for the file system used to create automatic daily backups. If status has a value of <code>ENABLED</code>, the file system is being automatically backed up. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/awsbackup.html#automatic-backups">Automatic backups</a>.',
  })

export type BackupPolicy = z.infer<typeof BackupPolicySchema>

export const BackupPolicyDescriptionSchema = z.object({
  BackupPolicy: z
    .intersection(
      BackupPolicySchema,
      z
        .any()
        .meta({
          description:
            "Describes the file system's backup policy, indicating whether automatic backups are turned on or off.",
        }),
    )
    .exactOptional(),
})

export type BackupPolicyDescription = z.infer<typeof BackupPolicyDescriptionSchema>

export const PolicyNotFoundSchema = z.any()

export type PolicyNotFound = z.infer<typeof PolicyNotFoundSchema>

export const PolicySchema = z
  .string()
  .regex(/[\s\S]+/)
  .min(1)
  .max(20000)

export type Policy = z.infer<typeof PolicySchema>

export const FileSystemPolicyDescriptionSchema = z.object({
  FileSystemId: z
    .intersection(
      FileSystemIdSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the EFS file system to which the <code>FileSystemPolicy</code> applies.',
        }),
    )
    .exactOptional(),
  Policy: z
    .intersection(
      PolicySchema,
      z
        .any()
        .meta({
          description: 'The JSON formatted <code>FileSystemPolicy</code> for the EFS file system.',
        }),
    )
    .exactOptional(),
})

export type FileSystemPolicyDescription = z.infer<typeof FileSystemPolicyDescriptionSchema>

export const MarkerSchema = z.string().regex(/.+/).min(1).max(128)

export type Marker = z.infer<typeof MarkerSchema>

export const FileSystemDescriptionsSchema = z.array(FileSystemDescriptionSchema)

export type FileSystemDescriptions = z.infer<typeof FileSystemDescriptionsSchema>

export const DescribeFileSystemsResponseSchema = z
  .object({
    Marker: z
      .intersection(
        MarkerSchema,
        z.any().meta({ description: 'Present if provided by caller in the request (String).' }),
      )
      .exactOptional(),
    FileSystems: z
      .intersection(
        FileSystemDescriptionsSchema,
        z.any().meta({ description: 'An array of file system descriptions.' }),
      )
      .exactOptional(),
    NextMarker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'Present if there are more file systems than returned in the response (String). You can use the <code>NextMarker</code> in the subsequent request to fetch the descriptions.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type DescribeFileSystemsResponse = z.infer<typeof DescribeFileSystemsResponseSchema>

export const TransitionToIARulesSchema = z.enum([
  'AFTER_7_DAYS',
  'AFTER_14_DAYS',
  'AFTER_30_DAYS',
  'AFTER_60_DAYS',
  'AFTER_90_DAYS',
  'AFTER_1_DAY',
])

export type TransitionToIARules = z.infer<typeof TransitionToIARulesSchema>

export const TransitionToPrimaryStorageClassRulesSchema = z.literal('AFTER_1_ACCESS')

export type TransitionToPrimaryStorageClassRules = z.infer<
  typeof TransitionToPrimaryStorageClassRulesSchema
>

export const LifecyclePolicySchema = z
  .object({
    TransitionToIA: z
      .intersection(
        TransitionToIARulesSchema,
        z
          .any()
          .meta({
            description:
              " Describes the period of time that a file is not accessed, after which it transitions to IA storage. Metadata operations such as listing the contents of a directory don't count as file access events.",
          }),
      )
      .exactOptional(),
    TransitionToPrimaryStorageClass: z
      .intersection(
        TransitionToPrimaryStorageClassRulesSchema,
        z
          .any()
          .meta({
            description:
              "Describes when to transition a file from IA storage to primary storage. Metadata operations such as listing the contents of a directory don't count as file access events.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Describes a policy used by EFS lifecycle management and EFS Intelligent-Tiering that specifies when to transition files into and out of the file system\'s Infrequent Access (IA) storage class. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/lifecycle-management-efs.html">EFS Intelligent‐Tiering and EFS Lifecycle Management</a>.</p> <note> <p>When using the <code>put-lifecycle-configuration</code> CLI command or the <code>PutLifecycleConfiguration</code> API action, Amazon EFS requires that each <code>LifecyclePolicy</code> object have only a single transition. This means that in a request body, <code>LifecyclePolicies</code> must be structured as an array of <code>LifecyclePolicy</code> objects, one object for each transition, <code>TransitionToIA</code>, <code>TransitionToPrimaryStorageClass</code>. For more information, see the request examples in <a>PutLifecycleConfiguration</a>.</p> </note>',
  })

export type LifecyclePolicy = z.infer<typeof LifecyclePolicySchema>

export const LifecyclePoliciesSchema = z.array(LifecyclePolicySchema).max(2)

export type LifecyclePolicies = z.infer<typeof LifecyclePoliciesSchema>

export const LifecycleConfigurationDescriptionSchema = z
  .object({
    LifecyclePolicies: z
      .intersection(
        LifecyclePoliciesSchema,
        z
          .any()
          .meta({
            description:
              'An array of lifecycle management policies. EFS supports a maximum of one policy per file system.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ LifecyclePolicies: [{ TransitionToIA: 'AFTER_30_DAYS' }] }] })

export type LifecycleConfigurationDescription = z.infer<
  typeof LifecycleConfigurationDescriptionSchema
>

export const SecurityGroupsSchema = z.array(SecurityGroupSchema).max(100)

export type SecurityGroups = z.infer<typeof SecurityGroupsSchema>

export const DescribeMountTargetSecurityGroupsResponseSchema = z
  .object({
    SecurityGroups: z.intersection(
      SecurityGroupsSchema,
      z.any().meta({ description: 'An array of security groups.' }),
    ),
  })
  .meta({ examples: [{ SecurityGroups: ['sg-4567abcd'] }] })

export type DescribeMountTargetSecurityGroupsResponse = z.infer<
  typeof DescribeMountTargetSecurityGroupsResponseSchema
>

export const IncorrectMountTargetStateSchema = z.any()

export type IncorrectMountTargetState = z.infer<typeof IncorrectMountTargetStateSchema>

export const MountTargetDescriptionsSchema = z.array(MountTargetDescriptionSchema)

export type MountTargetDescriptions = z.infer<typeof MountTargetDescriptionsSchema>

export const DescribeMountTargetsResponseSchema = z
  .object({
    Marker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'If the request included the <code>Marker</code>, the response returns that value in this field.',
          }),
      )
      .exactOptional(),
    MountTargets: z
      .intersection(
        MountTargetDescriptionsSchema,
        z
          .any()
          .meta({
            description:
              "Returns the file system's mount targets as an array of <code>MountTargetDescription</code> objects.",
          }),
      )
      .exactOptional(),
    NextMarker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'If a value is present, there are more mount targets to return. In a subsequent request, you can provide <code>Marker</code> in your request with this value to retrieve the next set of mount targets.',
          }),
      )
      .exactOptional(),
  })
  .meta({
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
  })

export type DescribeMountTargetsResponse = z.infer<typeof DescribeMountTargetsResponseSchema>

export const ReplicationConfigurationDescriptionsSchema = z.array(
  ReplicationConfigurationDescriptionSchema,
)

export type ReplicationConfigurationDescriptions = z.infer<
  typeof ReplicationConfigurationDescriptionsSchema
>

export const DescribeReplicationConfigurationsResponseSchema = z.object({
  Replications: z
    .intersection(
      ReplicationConfigurationDescriptionsSchema,
      z
        .any()
        .meta({ description: 'The collection of replication configurations that is returned.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'You can use the <code>NextToken</code> from the previous response in a subsequent request to fetch the additional descriptions.',
        }),
    )
    .exactOptional(),
})

export type DescribeReplicationConfigurationsResponse = z.infer<
  typeof DescribeReplicationConfigurationsResponseSchema
>

export const DescribeTagsResponseSchema = z
  .object({
    Marker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'If the request included a <code>Marker</code>, the response returns that value in this field.',
          }),
      )
      .exactOptional(),
    Tags: z.intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'Returns tags associated with the file system as an array of <code>Tag</code> objects. ',
        }),
    ),
    NextMarker: z
      .intersection(
        MarkerSchema,
        z
          .any()
          .meta({
            description:
              'If a value is present, there are more tags to return. In a subsequent request, you can provide the value of <code>NextMarker</code> as the value of the <code>Marker</code> parameter in your next request to retrieve the next set of tags.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>', examples: [{ Tags: [{ Key: 'Name', Value: 'MyFileSystem' }] }] })

export type DescribeTagsResponse = z.infer<typeof DescribeTagsResponseSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      TagsSchema,
      z.any().meta({ description: 'An array of the tags for the specified EFS resource.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            ' <code>NextToken</code> is present if the response payload is paginated. You can use <code>NextToken</code> in a subsequent request to fetch the next page of access point descriptions.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const PutAccountPreferencesResponseSchema = z.object({
  ResourceIdPreference: ResourceIdPreferenceSchema.exactOptional(),
})

export type PutAccountPreferencesResponse = z.infer<typeof PutAccountPreferencesResponseSchema>

export const InvalidPolicyExceptionSchema = z.any()

export type InvalidPolicyException = z.infer<typeof InvalidPolicyExceptionSchema>

export const TooManyRequestsSchema = z.any()

export type TooManyRequests = z.infer<typeof TooManyRequestsSchema>

export const BackupSchema = z.boolean()

export type Backup = z.infer<typeof BackupSchema>

export const BypassPolicyLockoutSafetyCheckSchema = z.boolean()

export type BypassPolicyLockoutSafetyCheck = z.infer<typeof BypassPolicyLockoutSafetyCheckSchema>

export const CreateAccessPointRequestSchema = z.object({
  ClientToken: z.intersection(
    ClientTokenSchema,
    z
      .any()
      .meta({
        description:
          'A string of up to 64 ASCII characters that Amazon EFS uses to ensure idempotent creation.',
      }),
  ),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'Creates tags associated with the access point. Each tag is a key-value pair, each key must be unique. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference Guide</i>.',
        }),
    )
    .exactOptional(),
  FileSystemId: z.intersection(
    FileSystemIdSchema,
    z
      .any()
      .meta({
        description: 'The ID of the EFS file system that the access point provides access to.',
      }),
  ),
  PosixUser: z
    .intersection(
      PosixUserSchema,
      z
        .any()
        .meta({
          description:
            'The operating system user and group applied to all file system requests made using the access point.',
        }),
    )
    .exactOptional(),
  RootDirectory: z
    .intersection(
      RootDirectorySchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the directory on the Amazon EFS file system that the access point exposes as the root directory of your file system to NFS clients using the access point. The clients using the access point can only access the root directory and below. If the <code>RootDirectory</code> &gt; <code>Path</code> specified does not exist, EFS creates it and applies the <code>CreationInfo</code> settings when a client connects to an access point. When specifying a <code>RootDirectory</code>, you must provide the <code>Path</code>, and the <code>CreationInfo</code>.</p> <p>Amazon EFS creates a root directory only if you have provided the CreationInfo: OwnUid, OwnGID, and permissions for the directory. If you do not provide this information, Amazon EFS does not create the root directory. If the root directory does not exist, attempts to mount using the access point will fail.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateAccessPointRequest = z.infer<typeof CreateAccessPointRequestSchema>

export const CreateFileSystemRequestSchema = z.object({
  CreationToken: z.intersection(
    CreationTokenSchema,
    z
      .any()
      .meta({
        description:
          'A string of up to 64 ASCII characters. Amazon EFS uses this to ensure idempotent creation.',
      }),
  ),
  PerformanceMode: z
    .intersection(
      PerformanceModeSchema,
      z
        .any()
        .meta({
          description:
            "<p>The performance mode of the file system. We recommend <code>generalPurpose</code> performance mode for most file systems. File systems using the <code>maxIO</code> performance mode can scale to higher levels of aggregate throughput and operations per second with a tradeoff of slightly higher latencies for most file operations. The performance mode can't be changed after the file system has been created.</p> <note> <p>The <code>maxIO</code> mode is not supported on file systems using One Zone storage classes.</p> </note>",
        }),
    )
    .exactOptional(),
  Encrypted: z
    .intersection(
      EncryptedSchema,
      z
        .any()
        .meta({
          description:
            "A Boolean value that, if true, creates an encrypted file system. When creating an encrypted file system, you have the option of specifying an existing Key Management Service key (KMS key). If you don't specify a KMS key, then the default KMS key for Amazon EFS, <code>/aws/elasticfilesystem</code>, is used to protect the encrypted file system. ",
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
            '<p>The ID of the KMS key that you want to use to protect the encrypted file system. This parameter is required only if you want to use a non-default KMS key. If this parameter is not specified, the default KMS key for Amazon EFS is used. You can specify a KMS key ID using the following formats:</p> <ul> <li> <p>Key ID - A unique identifier of the key, for example <code>1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>ARN - An Amazon Resource Name (ARN) for the key, for example <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>Key alias - A previously created display name for a key, for example <code>alias/projectKey1</code>.</p> </li> <li> <p>Key alias ARN - An ARN for a key alias, for example <code>arn:aws:kms:us-west-2:444455556666:alias/projectKey1</code>.</p> </li> </ul> <p>If you use <code>KmsKeyId</code>, you must set the <a>CreateFileSystemRequest$Encrypted</a> parameter to true.</p> <important> <p>EFS accepts only symmetric KMS keys. You cannot use asymmetric KMS keys with Amazon EFS file systems.</p> </important>',
        }),
    )
    .exactOptional(),
  ThroughputMode: z
    .intersection(
      ThroughputModeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the throughput mode for the file system. The mode can be <code>bursting</code>, <code>provisioned</code>, or <code>elastic</code>. If you set <code>ThroughputMode</code> to <code>provisioned</code>, you must also set a value for <code>ProvisionedThroughputInMibps</code>. After you create the file system, you can decrease your file system\'s throughput in Provisioned Throughput mode or change between the throughput modes, with certain time restrictions. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/performance.html#provisioned-throughput">Specifying throughput with provisioned mode</a> in the <i>Amazon EFS User Guide</i>. </p> <p>Default is <code>bursting</code>.</p>',
        }),
    )
    .exactOptional(),
  ProvisionedThroughputInMibps: z
    .intersection(
      ProvisionedThroughputInMibpsSchema,
      z
        .any()
        .meta({
          description:
            'The throughput, measured in MiB/s, that you want to provision for a file system that you\'re creating. Valid values are 1-1024. Required if <code>ThroughputMode</code> is set to <code>provisioned</code>. The upper limit for throughput is 1024 MiB/s. To increase this limit, contact Amazon Web Services Support. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/limits.html#soft-limits">Amazon EFS quotas that you can increase</a> in the <i>Amazon EFS User Guide</i>.',
        }),
    )
    .exactOptional(),
  AvailabilityZoneName: z
    .intersection(
      AvailabilityZoneNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>Used to create a file system that uses One Zone storage classes. It specifies the Amazon Web Services Availability Zone in which to create the file system. Use the format <code>us-east-1a</code> to specify the Availability Zone. For more information about One Zone storage classes, see <a href="https://docs.aws.amazon.com/efs/latest/ug/storage-classes.html">Using EFS storage classes</a> in the <i>Amazon EFS User Guide</i>.</p> <note> <p>One Zone storage classes are not available in all Availability Zones in Amazon Web Services Regions where Amazon EFS is available.</p> </note>',
        }),
    )
    .exactOptional(),
  Backup: z
    .intersection(
      BackupSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies whether automatic backups are enabled on the file system that you are creating. Set the value to <code>true</code> to enable automatic backups. If you are creating a file system that uses One Zone storage classes, automatic backups are enabled by default. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/awsbackup.html#automatic-backups">Automatic backups</a> in the <i>Amazon EFS User Guide</i>.</p> <p>Default is <code>false</code>. However, if you specify an <code>AvailabilityZoneName</code>, the default is <code>true</code>.</p> <note> <p>Backup is not available in all Amazon Web Services Regions where Amazon EFS is available.</p> </note>',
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
            'Use to create one or more tags associated with the file system. Each tag is a user-defined key-value pair. Name your file system on creation by including a <code>"Key":"Name","Value":"{value}"</code> key-value pair. Each key must be unique. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference Guide</i>.',
        }),
    )
    .exactOptional(),
})

export type CreateFileSystemRequest = z.infer<typeof CreateFileSystemRequestSchema>

export const CreateMountTargetRequestSchema = z
  .object({
    FileSystemId: z.intersection(
      FileSystemIdSchema,
      z
        .any()
        .meta({ description: 'The ID of the file system for which to create the mount target.' }),
    ),
    SubnetId: z.intersection(
      SubnetIdSchema,
      z
        .any()
        .meta({
          description:
            "The ID of the subnet to add the mount target in. For file systems that use One Zone storage classes, use the subnet that is associated with the file system's Availability Zone.",
        }),
    ),
    IpAddress: z
      .intersection(
        IpAddressSchema,
        z
          .any()
          .meta({
            description: 'Valid IPv4 address within the address range of the specified subnet.',
          }),
      )
      .exactOptional(),
    SecurityGroups: z
      .intersection(
        SecurityGroupsSchema,
        z
          .any()
          .meta({
            description:
              'Up to five VPC security group IDs, of the form <code>sg-xxxxxxxx</code>. These must be for the same VPC as subnet specified.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type CreateMountTargetRequest = z.infer<typeof CreateMountTargetRequestSchema>

export const DestinationsToCreateSchema = z.array(DestinationToCreateSchema)

export type DestinationsToCreate = z.infer<typeof DestinationsToCreateSchema>

export const CreateReplicationConfigurationRequestSchema = z.object({
  Destinations: z.intersection(
    DestinationsToCreateSchema,
    z
      .any()
      .meta({
        description:
          'An array of destination configuration objects. Only one destination configuration object is supported.',
      }),
  ),
})

export type CreateReplicationConfigurationRequest = z.infer<
  typeof CreateReplicationConfigurationRequestSchema
>

export const CreateTagsRequestSchema = z
  .object({
    Tags: z.intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'An array of <code>Tag</code> objects to add. Each <code>Tag</code> object is a key-value pair. ',
        }),
    ),
  })
  .meta({ description: '<p/>' })

export type CreateTagsRequest = z.infer<typeof CreateTagsRequestSchema>

export const DeleteAccessPointRequestSchema = z.object({})

export type DeleteAccessPointRequest = z.infer<typeof DeleteAccessPointRequestSchema>

export const DeleteFileSystemPolicyRequestSchema = z.object({})

export type DeleteFileSystemPolicyRequest = z.infer<typeof DeleteFileSystemPolicyRequestSchema>

export const DeleteFileSystemRequestSchema = z.object({}).meta({ description: '<p/>' })

export type DeleteFileSystemRequest = z.infer<typeof DeleteFileSystemRequestSchema>

export const DeleteMountTargetRequestSchema = z.object({}).meta({ description: '<p/>' })

export type DeleteMountTargetRequest = z.infer<typeof DeleteMountTargetRequestSchema>

export const DeleteReplicationConfigurationRequestSchema = z.object({})

export type DeleteReplicationConfigurationRequest = z.infer<
  typeof DeleteReplicationConfigurationRequestSchema
>

export const TagKeysSchema = z.array(TagKeySchema).min(1).max(50)

export type TagKeys = z.infer<typeof TagKeysSchema>

export const DeleteTagsRequestSchema = z
  .object({
    TagKeys: z.intersection(
      TagKeysSchema,
      z.any().meta({ description: 'A list of tag keys to delete.' }),
    ),
  })
  .meta({ description: '<p/>' })

export type DeleteTagsRequest = z.infer<typeof DeleteTagsRequestSchema>

export const MaxResultsSchema = z
  .int()
  .min(1)
  .meta({ description: 'Max results used for pagination.' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const DescribeAccessPointsRequestSchema = z.object({})

export type DescribeAccessPointsRequest = z.infer<typeof DescribeAccessPointsRequestSchema>

export const DescribeAccountPreferencesRequestSchema = z.object({
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            '(Optional) You can use <code>NextToken</code> in a subsequent request to fetch the next page of Amazon Web Services account preferences if the response payload was paginated.',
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
            '(Optional) When retrieving account preferences, you can optionally specify the <code>MaxItems</code> parameter to limit the number of objects returned in a response. The default value is 100. ',
        }),
    )
    .exactOptional(),
})

export type DescribeAccountPreferencesRequest = z.infer<
  typeof DescribeAccountPreferencesRequestSchema
>

export const DescribeBackupPolicyRequestSchema = z.object({})

export type DescribeBackupPolicyRequest = z.infer<typeof DescribeBackupPolicyRequestSchema>

export const DescribeFileSystemPolicyRequestSchema = z.object({})

export type DescribeFileSystemPolicyRequest = z.infer<typeof DescribeFileSystemPolicyRequestSchema>

export const MaxItemsSchema = z.int().min(1)

export type MaxItems = z.infer<typeof MaxItemsSchema>

export const DescribeFileSystemsRequestSchema = z.object({}).meta({ description: '<p/>' })

export type DescribeFileSystemsRequest = z.infer<typeof DescribeFileSystemsRequestSchema>

export const DescribeLifecycleConfigurationRequestSchema = z.object({})

export type DescribeLifecycleConfigurationRequest = z.infer<
  typeof DescribeLifecycleConfigurationRequestSchema
>

export const DescribeMountTargetSecurityGroupsRequestSchema = z
  .object({})
  .meta({ description: '<p/>' })

export type DescribeMountTargetSecurityGroupsRequest = z.infer<
  typeof DescribeMountTargetSecurityGroupsRequestSchema
>

export const DescribeMountTargetsRequestSchema = z.object({}).meta({ description: '<p/>' })

export type DescribeMountTargetsRequest = z.infer<typeof DescribeMountTargetsRequestSchema>

export const DescribeReplicationConfigurationsRequestSchema = z.object({})

export type DescribeReplicationConfigurationsRequest = z.infer<
  typeof DescribeReplicationConfigurationsRequestSchema
>

export const DescribeTagsRequestSchema = z.object({}).meta({ description: '<p/>' })

export type DescribeTagsRequest = z.infer<typeof DescribeTagsRequestSchema>

export const ResourceIdSchema = z
  .string()
  .regex(
    /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:(access-point\/fsap|file-system\/fs)-[0-9a-f]{8,40}|fs(ap)?-[0-9a-f]{8,40})$/,
  )
  .max(128)

export type ResourceId = z.infer<typeof ResourceIdSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ModifyMountTargetSecurityGroupsRequestSchema = z
  .object({
    SecurityGroups: z
      .intersection(
        SecurityGroupsSchema,
        z.any().meta({ description: 'An array of up to five VPC security group IDs.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type ModifyMountTargetSecurityGroupsRequest = z.infer<
  typeof ModifyMountTargetSecurityGroupsRequestSchema
>

export const PutAccountPreferencesRequestSchema = z.object({
  ResourceIdType: z.intersection(
    ResourceIdTypeSchema,
    z
      .any()
      .meta({
        description:
          "<p>Specifies the EFS resource ID preference to set for the user's Amazon Web Services account, in the current Amazon Web Services Region, either <code>LONG_ID</code> (17 characters), or <code>SHORT_ID</code> (8 characters).</p> <note> <p>Starting in October, 2021, you will receive an error when setting the account preference to <code>SHORT_ID</code>. Contact Amazon Web Services support if you receive an error and must use short IDs for file system and mount target resources.</p> </note>",
      }),
  ),
})

export type PutAccountPreferencesRequest = z.infer<typeof PutAccountPreferencesRequestSchema>

export const PutBackupPolicyRequestSchema = z.object({
  BackupPolicy: z.intersection(
    BackupPolicySchema,
    z
      .any()
      .meta({
        description: 'The backup policy included in the <code>PutBackupPolicy</code> request.',
      }),
  ),
})

export type PutBackupPolicyRequest = z.infer<typeof PutBackupPolicyRequestSchema>

export const PutFileSystemPolicyRequestSchema = z.object({
  Policy: z.intersection(
    PolicySchema,
    z
      .any()
      .meta({
        description:
          'The <code>FileSystemPolicy</code> that you\'re creating. Accepts a JSON formatted policy definition. EFS file system policies have a 20,000 character limit. To find out more about the elements that make up a file system policy, see <a href="https://docs.aws.amazon.com/efs/latest/ug/access-control-overview.html#access-control-manage-access-intro-resource-policies">EFS Resource-based Policies</a>. ',
      }),
  ),
  BypassPolicyLockoutSafetyCheck: z
    .intersection(
      BypassPolicyLockoutSafetyCheckSchema,
      z
        .any()
        .meta({
          description:
            '(Optional) A boolean that specifies whether or not to bypass the <code>FileSystemPolicy</code> lockout safety check. The lockout safety check determines whether the policy in the request will lock out, or prevent, the IAM principal that is making the request from making future <code>PutFileSystemPolicy</code> requests on this file system. Set <code>BypassPolicyLockoutSafetyCheck</code> to <code>True</code> only when you intend to prevent the IAM principal that is making the request from making subsequent <code>PutFileSystemPolicy</code> requests on this file system. The default value is <code>False</code>. ',
        }),
    )
    .exactOptional(),
})

export type PutFileSystemPolicyRequest = z.infer<typeof PutFileSystemPolicyRequestSchema>

export const PutLifecycleConfigurationRequestSchema = z.object({
  LifecyclePolicies: z.intersection(
    LifecyclePoliciesSchema,
    z
      .any()
      .meta({
        description:
          "<p>An array of <code>LifecyclePolicy</code> objects that define the file system's <code>LifecycleConfiguration</code> object. A <code>LifecycleConfiguration</code> object informs EFS lifecycle management and EFS Intelligent-Tiering of the following:</p> <ul> <li> <p>When to move files in the file system from primary storage to the IA storage class.</p> </li> <li> <p>When to move files that are in IA storage to primary storage.</p> </li> </ul> <note> <p>When using the <code>put-lifecycle-configuration</code> CLI command or the <code>PutLifecycleConfiguration</code> API action, Amazon EFS requires that each <code>LifecyclePolicy</code> object have only a single transition. This means that in a request body, <code>LifecyclePolicies</code> must be structured as an array of <code>LifecyclePolicy</code> objects, one object for each transition, <code>TransitionToIA</code>, <code>TransitionToPrimaryStorageClass</code>. See the example requests in the following section for more information.</p> </note>",
      }),
  ),
})

export type PutLifecycleConfigurationRequest = z.infer<
  typeof PutLifecycleConfigurationRequestSchema
>

export const TagResourceRequestSchema = z.object({
  Tags: z.intersection(
    TagsSchema,
    z
      .any()
      .meta({
        description:
          'An array of <code>Tag</code> objects to add. Each <code>Tag</code> object is a key-value pair.',
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateFileSystemRequestSchema = z.object({
  ThroughputMode: z
    .intersection(
      ThroughputModeSchema,
      z
        .any()
        .meta({
          description:
            "(Optional) Updates the file system's throughput mode. If you're not updating your throughput mode, you don't need to provide this value in your request. If you are changing the <code>ThroughputMode</code> to <code>provisioned</code>, you must also set a value for <code>ProvisionedThroughputInMibps</code>.",
        }),
    )
    .exactOptional(),
  ProvisionedThroughputInMibps: z
    .intersection(
      ProvisionedThroughputInMibpsSchema,
      z
        .any()
        .meta({
          description:
            '(Optional) Sets the amount of provisioned throughput, in MiB/s, for the file system. Valid values are 1-1024. If you are changing the throughput mode to provisioned, you must also provide the amount of provisioned throughput. Required if <code>ThroughputMode</code> is changed to <code>provisioned</code> on update.',
        }),
    )
    .exactOptional(),
})

export type UpdateFileSystemRequest = z.infer<typeof UpdateFileSystemRequestSchema>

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

export const get20150201AccessPointsHandler = defineHandler({
  query: z.object({
    MaxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ description: 'Max results used for pagination.' })
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/.+/)
      .min(1)
      .max(128)
      .meta({ description: 'Token used for pagination.' })
      .exactOptional(),
    AccessPointId: z
      .string()
      .regex(
        /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\/fsap-[0-9a-f]{8,40}|fsap-[0-9a-f]{8,40})$/,
      )
      .max(128)
      .exactOptional(),
    FileSystemId: z
      .string()
      .regex(
        /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$/,
      )
      .max(128)
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeAccessPointsResponseSchema,
})

export const post20150201AccessPointsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ClientToken: z
      .string()
      .regex(/.+/)
      .min(1)
      .max(64)
      .meta({
        description:
          'A string of up to 64 ASCII characters that Amazon EFS uses to ensure idempotent creation.',
      }),
    Tags: z
      .array(TagSchema)
      .meta({
        description:
          'Creates tags associated with the access point. Each tag is a key-value pair, each key must be unique. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference Guide</i>.',
      })
      .exactOptional(),
    FileSystemId: z
      .string()
      .regex(
        /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$/,
      )
      .max(128)
      .meta({
        description: 'The ID of the EFS file system that the access point provides access to.',
      }),
    PosixUser: z
      .object({
        Uid: z
          .intersection(
            UidSchema,
            z
              .any()
              .meta({
                description:
                  'The POSIX user ID used for all file system operations using this access point.',
              }),
          )
          .exactOptional(),
        Gid: z
          .intersection(
            GidSchema,
            z
              .any()
              .meta({
                description:
                  'The POSIX group ID used for all file system operations using this access point.',
              }),
          )
          .exactOptional(),
        SecondaryGids: z
          .intersection(
            SecondaryGidsSchema,
            z
              .any()
              .meta({
                description:
                  'Secondary POSIX group IDs used for all file system operations using this access point.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The full POSIX identity, including the user ID, group ID, and any secondary group IDs, on the access point that is used for all file system operations performed by NFS clients using the access point.',
      })
      .exactOptional(),
    RootDirectory: z
      .object({
        Path: z
          .intersection(
            PathSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies the path on the EFS file system to expose as the root directory to NFS clients using the access point to access the EFS file system. A path can have up to four subdirectories. If the specified path does not exist, you are required to provide the <code>CreationInfo</code>.',
              }),
          )
          .exactOptional(),
        CreationInfo: z
          .intersection(
            CreationInfoSchema,
            z
              .any()
              .meta({
                description:
                  "<p>(Optional) Specifies the POSIX IDs and permissions to apply to the access point's <code>RootDirectory</code>. If the <code>RootDirectory</code> &gt; <code>Path</code> specified does not exist, EFS creates the root directory using the <code>CreationInfo</code> settings when a client connects to an access point. When specifying the <code>CreationInfo</code>, you must provide values for all properties. </p> <important> <p>If you do not provide <code>CreationInfo</code> and the specified <code>RootDirectory</code> &gt; <code>Path</code> does not exist, attempts to mount the file system using the access point will fail.</p> </important>",
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          "Specifies the directory on the Amazon EFS file system that the access point provides access to. The access point exposes the specified file system path as the root directory of your file system to applications using the access point. NFS clients using the access point can only access data in the access point's <code>RootDirectory</code> and it's subdirectories.",
      })
      .exactOptional(),
  }),
  response: AccessPointDescriptionSchema,
})

export const get20150201FileSystemsHandler = defineHandler({
  query: z.object({
    MaxItems: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    Marker: z.string().regex(/.+/).min(1).max(128).exactOptional(),
    CreationToken: z.string().regex(/.+/).min(1).max(64).exactOptional(),
    FileSystemId: z
      .string()
      .regex(
        /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$/,
      )
      .max(128)
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeFileSystemsResponseSchema,
})

export const post20150201FileSystemsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    CreationToken: z
      .string()
      .regex(/.+/)
      .min(1)
      .max(64)
      .meta({
        description:
          'A string of up to 64 ASCII characters. Amazon EFS uses this to ensure idempotent creation.',
      }),
    PerformanceMode: z
      .enum(['generalPurpose', 'maxIO'])
      .meta({
        description:
          "<p>The performance mode of the file system. We recommend <code>generalPurpose</code> performance mode for most file systems. File systems using the <code>maxIO</code> performance mode can scale to higher levels of aggregate throughput and operations per second with a tradeoff of slightly higher latencies for most file operations. The performance mode can't be changed after the file system has been created.</p> <note> <p>The <code>maxIO</code> mode is not supported on file systems using One Zone storage classes.</p> </note>",
      })
      .exactOptional(),
    Encrypted: z
      .boolean()
      .meta({
        description:
          "A Boolean value that, if true, creates an encrypted file system. When creating an encrypted file system, you have the option of specifying an existing Key Management Service key (KMS key). If you don't specify a KMS key, then the default KMS key for Amazon EFS, <code>/aws/elasticfilesystem</code>, is used to protect the encrypted file system. ",
      })
      .exactOptional(),
    KmsKeyId: z
      .string()
      .regex(
        /^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|mrk-[0-9a-f]{32}|alias\/[a-zA-Z0-9\/_-]+|(arn:aws[-a-z]*:kms:[a-z0-9-]+:\d{12}:((key\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})|(key\/mrk-[0-9a-f]{32})|(alias\/[a-zA-Z0-9\/_-]+))))$/,
      )
      .max(2048)
      .meta({
        description:
          '<p>The ID of the KMS key that you want to use to protect the encrypted file system. This parameter is required only if you want to use a non-default KMS key. If this parameter is not specified, the default KMS key for Amazon EFS is used. You can specify a KMS key ID using the following formats:</p> <ul> <li> <p>Key ID - A unique identifier of the key, for example <code>1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>ARN - An Amazon Resource Name (ARN) for the key, for example <code>arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>Key alias - A previously created display name for a key, for example <code>alias/projectKey1</code>.</p> </li> <li> <p>Key alias ARN - An ARN for a key alias, for example <code>arn:aws:kms:us-west-2:444455556666:alias/projectKey1</code>.</p> </li> </ul> <p>If you use <code>KmsKeyId</code>, you must set the <a>CreateFileSystemRequest$Encrypted</a> parameter to true.</p> <important> <p>EFS accepts only symmetric KMS keys. You cannot use asymmetric KMS keys with Amazon EFS file systems.</p> </important>',
      })
      .exactOptional(),
    ThroughputMode: z
      .enum(['bursting', 'provisioned', 'elastic'])
      .meta({
        description:
          '<p>Specifies the throughput mode for the file system. The mode can be <code>bursting</code>, <code>provisioned</code>, or <code>elastic</code>. If you set <code>ThroughputMode</code> to <code>provisioned</code>, you must also set a value for <code>ProvisionedThroughputInMibps</code>. After you create the file system, you can decrease your file system\'s throughput in Provisioned Throughput mode or change between the throughput modes, with certain time restrictions. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/performance.html#provisioned-throughput">Specifying throughput with provisioned mode</a> in the <i>Amazon EFS User Guide</i>. </p> <p>Default is <code>bursting</code>.</p>',
      })
      .exactOptional(),
    ProvisionedThroughputInMibps: z
      .number()
      .min(1)
      .meta({
        description:
          'The throughput, measured in MiB/s, that you want to provision for a file system that you\'re creating. Valid values are 1-1024. Required if <code>ThroughputMode</code> is set to <code>provisioned</code>. The upper limit for throughput is 1024 MiB/s. To increase this limit, contact Amazon Web Services Support. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/limits.html#soft-limits">Amazon EFS quotas that you can increase</a> in the <i>Amazon EFS User Guide</i>.',
      })
      .exactOptional(),
    AvailabilityZoneName: z
      .string()
      .regex(/.+/)
      .min(1)
      .max(64)
      .meta({
        description:
          '<p>Used to create a file system that uses One Zone storage classes. It specifies the Amazon Web Services Availability Zone in which to create the file system. Use the format <code>us-east-1a</code> to specify the Availability Zone. For more information about One Zone storage classes, see <a href="https://docs.aws.amazon.com/efs/latest/ug/storage-classes.html">Using EFS storage classes</a> in the <i>Amazon EFS User Guide</i>.</p> <note> <p>One Zone storage classes are not available in all Availability Zones in Amazon Web Services Regions where Amazon EFS is available.</p> </note>',
      })
      .exactOptional(),
    Backup: z
      .boolean()
      .meta({
        description:
          '<p>Specifies whether automatic backups are enabled on the file system that you are creating. Set the value to <code>true</code> to enable automatic backups. If you are creating a file system that uses One Zone storage classes, automatic backups are enabled by default. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/awsbackup.html#automatic-backups">Automatic backups</a> in the <i>Amazon EFS User Guide</i>.</p> <p>Default is <code>false</code>. However, if you specify an <code>AvailabilityZoneName</code>, the default is <code>true</code>.</p> <note> <p>Backup is not available in all Amazon Web Services Regions where Amazon EFS is available.</p> </note>',
      })
      .exactOptional(),
    Tags: z
      .array(TagSchema)
      .meta({
        description:
          'Use to create one or more tags associated with the file system. Each tag is a user-defined key-value pair. Name your file system on creation by including a <code>"Key":"Name","Value":"{value}"</code> key-value pair. Each key must be unique. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference Guide</i>.',
      })
      .exactOptional(),
  }),
  response: FileSystemDescriptionSchema,
})

export const get20150201MountTargetsHandler = defineHandler({
  query: z.object({
    MaxItems: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    Marker: z.string().regex(/.+/).min(1).max(128).exactOptional(),
    FileSystemId: z
      .string()
      .regex(
        /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$/,
      )
      .max(128)
      .exactOptional(),
    MountTargetId: z
      .string()
      .regex(/^fsmt-[0-9a-f]{8,40}$/)
      .min(13)
      .max(45)
      .exactOptional(),
    AccessPointId: z
      .string()
      .regex(
        /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\/fsap-[0-9a-f]{8,40}|fsap-[0-9a-f]{8,40})$/,
      )
      .max(128)
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeMountTargetsResponseSchema,
})

export const post20150201MountTargetsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    FileSystemId: z
      .string()
      .regex(
        /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$/,
      )
      .max(128)
      .meta({ description: 'The ID of the file system for which to create the mount target.' }),
    SubnetId: z
      .string()
      .regex(/^subnet-[0-9a-f]{8,40}$/)
      .min(15)
      .max(47)
      .meta({
        description:
          "The ID of the subnet to add the mount target in. For file systems that use One Zone storage classes, use the subnet that is associated with the file system's Availability Zone.",
      }),
    IpAddress: z
      .string()
      .regex(/^[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}$/)
      .min(7)
      .max(15)
      .meta({ description: 'Valid IPv4 address within the address range of the specified subnet.' })
      .exactOptional(),
    SecurityGroups: z
      .array(SecurityGroupSchema)
      .max(100)
      .meta({
        description:
          'Up to five VPC security group IDs, of the form <code>sg-xxxxxxxx</code>. These must be for the same VPC as subnet specified.',
      })
      .exactOptional(),
  }),
  response: MountTargetDescriptionSchema,
})

export const post20150201FileSystemsSourceFileSystemIdReplicationConfigurationHandler =
  defineHandler({
    param: z.object({
      SourceFileSystemId: z
        .string()
        .regex(
          /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$/,
        )
        .max(128),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
    json: z.object({
      Destinations: z
        .array(DestinationToCreateSchema)
        .meta({
          description:
            'An array of destination configuration objects. Only one destination configuration object is supported.',
        }),
    }),
    response: ReplicationConfigurationDescriptionSchema,
  })

export const delete20150201FileSystemsSourceFileSystemIdReplicationConfigurationHandler =
  defineHandler({
    param: z.object({
      SourceFileSystemId: z
        .string()
        .regex(
          /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$/,
        )
        .max(128),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  })

export const post20150201CreateTagsFileSystemIdHandler = defineHandler({
  param: z.object({
    FileSystemId: z
      .string()
      .regex(
        /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$/,
      )
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Tags: z
      .array(TagSchema)
      .meta({
        description:
          'An array of <code>Tag</code> objects to add. Each <code>Tag</code> object is a key-value pair. ',
      }),
  }),
})

export const delete20150201AccessPointsAccessPointIdHandler = defineHandler({
  param: z.object({
    AccessPointId: z
      .string()
      .regex(
        /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\/fsap-[0-9a-f]{8,40}|fsap-[0-9a-f]{8,40})$/,
      )
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const put20150201FileSystemsFileSystemIdHandler = defineHandler({
  param: z.object({
    FileSystemId: z
      .string()
      .regex(
        /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$/,
      )
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ThroughputMode: z
      .enum(['bursting', 'provisioned', 'elastic'])
      .meta({
        description:
          "(Optional) Updates the file system's throughput mode. If you're not updating your throughput mode, you don't need to provide this value in your request. If you are changing the <code>ThroughputMode</code> to <code>provisioned</code>, you must also set a value for <code>ProvisionedThroughputInMibps</code>.",
      })
      .exactOptional(),
    ProvisionedThroughputInMibps: z
      .number()
      .min(1)
      .meta({
        description:
          '(Optional) Sets the amount of provisioned throughput, in MiB/s, for the file system. Valid values are 1-1024. If you are changing the throughput mode to provisioned, you must also provide the amount of provisioned throughput. Required if <code>ThroughputMode</code> is changed to <code>provisioned</code> on update.',
      })
      .exactOptional(),
  }),
  response: FileSystemDescriptionSchema,
})

export const delete20150201FileSystemsFileSystemIdHandler = defineHandler({
  param: z.object({
    FileSystemId: z
      .string()
      .regex(
        /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$/,
      )
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const get20150201FileSystemsFileSystemIdPolicyHandler = defineHandler({
  param: z.object({
    FileSystemId: z
      .string()
      .regex(
        /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$/,
      )
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: FileSystemPolicyDescriptionSchema,
})

export const put20150201FileSystemsFileSystemIdPolicyHandler = defineHandler({
  param: z.object({
    FileSystemId: z
      .string()
      .regex(
        /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$/,
      )
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Policy: z
      .string()
      .regex(/[\s\S]+/)
      .min(1)
      .max(20000)
      .meta({
        description:
          'The <code>FileSystemPolicy</code> that you\'re creating. Accepts a JSON formatted policy definition. EFS file system policies have a 20,000 character limit. To find out more about the elements that make up a file system policy, see <a href="https://docs.aws.amazon.com/efs/latest/ug/access-control-overview.html#access-control-manage-access-intro-resource-policies">EFS Resource-based Policies</a>. ',
      }),
    BypassPolicyLockoutSafetyCheck: z
      .boolean()
      .meta({
        description:
          '(Optional) A boolean that specifies whether or not to bypass the <code>FileSystemPolicy</code> lockout safety check. The lockout safety check determines whether the policy in the request will lock out, or prevent, the IAM principal that is making the request from making future <code>PutFileSystemPolicy</code> requests on this file system. Set <code>BypassPolicyLockoutSafetyCheck</code> to <code>True</code> only when you intend to prevent the IAM principal that is making the request from making subsequent <code>PutFileSystemPolicy</code> requests on this file system. The default value is <code>False</code>. ',
      })
      .exactOptional(),
  }),
  response: FileSystemPolicyDescriptionSchema,
})

export const delete20150201FileSystemsFileSystemIdPolicyHandler = defineHandler({
  param: z.object({
    FileSystemId: z
      .string()
      .regex(
        /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$/,
      )
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const delete20150201MountTargetsMountTargetIdHandler = defineHandler({
  param: z.object({
    MountTargetId: z
      .string()
      .regex(/^fsmt-[0-9a-f]{8,40}$/)
      .min(13)
      .max(45),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const post20150201DeleteTagsFileSystemIdHandler = defineHandler({
  param: z.object({
    FileSystemId: z
      .string()
      .regex(
        /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$/,
      )
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    TagKeys: z
      .array(TagKeySchema)
      .min(1)
      .max(50)
      .meta({ description: 'A list of tag keys to delete.' }),
  }),
})

export const get20150201AccountPreferencesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    NextToken: z
      .string()
      .regex(/.+/)
      .min(1)
      .max(128)
      .meta({ description: 'Token used for pagination.' })
      .exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .meta({ description: 'Max results used for pagination.' })
      .exactOptional(),
  }),
  response: DescribeAccountPreferencesResponseSchema,
})

export const put20150201AccountPreferencesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    ResourceIdType: z
      .enum(['LONG_ID', 'SHORT_ID'])
      .meta({
        description:
          'A preference indicating a choice to use 63bit/32bit IDs for all applicable resources.',
      }),
  }),
  response: PutAccountPreferencesResponseSchema,
})

export const get20150201FileSystemsFileSystemIdBackupPolicyHandler = defineHandler({
  param: z.object({
    FileSystemId: z
      .string()
      .regex(
        /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$/,
      )
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: BackupPolicyDescriptionSchema,
})

export const put20150201FileSystemsFileSystemIdBackupPolicyHandler = defineHandler({
  param: z.object({
    FileSystemId: z
      .string()
      .regex(
        /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$/,
      )
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    BackupPolicy: z
      .object({
        Status: z
          .intersection(
            StatusSchema,
            z
              .any()
              .meta({
                description:
                  "<p>Describes the status of the file system's backup policy.</p> <ul> <li> <p> <b> <code>ENABLED</code> </b> - EFS is automatically backing up the file system.</p> </li> <li> <p> <b> <code>ENABLING</code> </b> - EFS is turning on automatic backups for the file system.</p> </li> <li> <p> <b> <code>DISABLED</code> </b> - Automatic back ups are turned off for the file system.</p> </li> <li> <p> <b> <code>DISABLING</code> </b> - EFS is turning off automatic backups for the file system.</p> </li> </ul>",
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The backup policy for the file system used to create automatic daily backups. If status has a value of <code>ENABLED</code>, the file system is being automatically backed up. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/awsbackup.html#automatic-backups">Automatic backups</a>.',
      }),
  }),
  response: BackupPolicyDescriptionSchema,
})

export const get20150201FileSystemsFileSystemIdLifecycleConfigurationHandler = defineHandler({
  param: z.object({
    FileSystemId: z
      .string()
      .regex(
        /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$/,
      )
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: LifecycleConfigurationDescriptionSchema,
})

export const put20150201FileSystemsFileSystemIdLifecycleConfigurationHandler = defineHandler({
  param: z.object({
    FileSystemId: z
      .string()
      .regex(
        /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$/,
      )
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    LifecyclePolicies: z
      .array(LifecyclePolicySchema)
      .max(2)
      .meta({
        description:
          "<p>An array of <code>LifecyclePolicy</code> objects that define the file system's <code>LifecycleConfiguration</code> object. A <code>LifecycleConfiguration</code> object informs EFS lifecycle management and EFS Intelligent-Tiering of the following:</p> <ul> <li> <p>When to move files in the file system from primary storage to the IA storage class.</p> </li> <li> <p>When to move files that are in IA storage to primary storage.</p> </li> </ul> <note> <p>When using the <code>put-lifecycle-configuration</code> CLI command or the <code>PutLifecycleConfiguration</code> API action, Amazon EFS requires that each <code>LifecyclePolicy</code> object have only a single transition. This means that in a request body, <code>LifecyclePolicies</code> must be structured as an array of <code>LifecyclePolicy</code> objects, one object for each transition, <code>TransitionToIA</code>, <code>TransitionToPrimaryStorageClass</code>. See the example requests in the following section for more information.</p> </note>",
      }),
  }),
  response: LifecycleConfigurationDescriptionSchema,
})

export const get20150201MountTargetsMountTargetIdSecurityGroupsHandler = defineHandler({
  param: z.object({
    MountTargetId: z
      .string()
      .regex(/^fsmt-[0-9a-f]{8,40}$/)
      .min(13)
      .max(45),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeMountTargetSecurityGroupsResponseSchema,
})

export const put20150201MountTargetsMountTargetIdSecurityGroupsHandler = defineHandler({
  param: z.object({
    MountTargetId: z
      .string()
      .regex(/^fsmt-[0-9a-f]{8,40}$/)
      .min(13)
      .max(45),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    SecurityGroups: z
      .array(SecurityGroupSchema)
      .max(100)
      .meta({ description: 'An array of up to five VPC security group IDs.' })
      .exactOptional(),
  }),
})

export const get20150201FileSystemsReplicationConfigurationsHandler = defineHandler({
  query: z.object({
    FileSystemId: z
      .string()
      .regex(
        /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$/,
      )
      .max(128)
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/.+/)
      .min(1)
      .max(128)
      .meta({ description: 'Token used for pagination.' })
      .exactOptional(),
    MaxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ description: 'Max results used for pagination.' })
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeReplicationConfigurationsResponseSchema,
})

export const get20150201TagsFileSystemIdIndexHandler = defineHandler({
  param: z.object({
    FileSystemId: z
      .string()
      .regex(
        /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system\/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$/,
      )
      .max(128),
  }),
  query: z.object({
    MaxItems: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    Marker: z.string().regex(/.+/).min(1).max(128).exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeTagsResponseSchema,
})

export const get20150201ResourceTagsResourceIdHandler = defineHandler({
  param: z.object({
    ResourceId: z
      .string()
      .regex(
        /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:(access-point\/fsap|file-system\/fs)-[0-9a-f]{8,40}|fs(ap)?-[0-9a-f]{8,40})$/,
      )
      .max(128),
  }),
  query: z.object({
    MaxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .meta({ description: 'Max results used for pagination.' })
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/.+/)
      .min(1)
      .max(128)
      .meta({ description: 'Token used for pagination.' })
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const post20150201ResourceTagsResourceIdHandler = defineHandler({
  param: z.object({
    ResourceId: z
      .string()
      .regex(
        /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:(access-point\/fsap|file-system\/fs)-[0-9a-f]{8,40}|fs(ap)?-[0-9a-f]{8,40})$/,
      )
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Tags: z
      .array(TagSchema)
      .meta({
        description:
          'An array of <code>Tag</code> objects to add. Each <code>Tag</code> object is a key-value pair.',
      }),
  }),
})

export const delete20150201ResourceTagsResourceIdTagKeysHandler = defineHandler({
  param: z.object({
    ResourceId: z
      .string()
      .regex(
        /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:(access-point\/fsap|file-system\/fs)-[0-9a-f]{8,40}|fs(ap)?-[0-9a-f]{8,40})$/,
      )
      .max(128),
  }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TagKeySchema).min(1).max(50),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})
