import { t } from 'elysia'

export const ClientTokenSchema = t.String({ pattern: '.+', minLength: 1, maxLength: 64 })

export const NameSchema = t.String()

export const TagKeySchema = t.String({
  pattern: '^(?![aA]{1}[wW]{1}[sS]{1}:)([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+)$',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      'A tag is a key-value pair. Allowed characters are letters, white space, and numbers that can be represented in UTF-8, and the following characters:<code> + - = . _ : /</code>.',
  },
)

export const TagsSchema = t.Array(TagSchema)

export const AccessPointIdSchema = t.String({
  pattern:
    '^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point/fsap-[0-9a-f]{8,40}|fsap-[0-9a-f]{8,40})$',
  maxLength: 128,
})

export const AccessPointArnSchema = t.String({
  pattern: '^arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point/fsap-[0-9a-f]{8,40}$',
  maxLength: 128,
})

export const FileSystemIdSchema = t.String({
  pattern:
    '^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:file-system/fs-[0-9a-f]{8,40}|fs-[0-9a-f]{8,40})$',
  maxLength: 128,
})

export const UidSchema = t.Integer({ minimum: 0, maximum: 4294967295 })

export const GidSchema = t.Integer({ minimum: 0, maximum: 4294967295 })

export const SecondaryGidsSchema = t.Array(GidSchema, { minItems: 0, maxItems: 16 })

export const PosixUserSchema = t.Object(
  {
    Uid: t.Intersect([UidSchema, t.Unknown()]),
    Gid: t.Intersect([GidSchema, t.Unknown()]),
    SecondaryGids: t.Optional(t.Intersect([SecondaryGidsSchema, t.Unknown()])),
  },
  {
    description:
      'The full POSIX identity, including the user ID, group ID, and any secondary group IDs, on the access point that is used for all file system operations performed by NFS clients using the access point.',
  },
)

export const PathSchema = t.String({
  pattern: '^(\\/|(\\/(?!\\.)+[^$#<>;`|&?{}^*/\\n]+){1,4})$',
  minLength: 1,
  maxLength: 100,
})

export const OwnerUidSchema = t.Integer({ minimum: 0, maximum: 4294967295 })

export const OwnerGidSchema = t.Integer({ minimum: 0, maximum: 4294967295 })

export const PermissionsSchema = t.String({ pattern: '^[0-7]{3,4}$', minLength: 3, maxLength: 4 })

export const CreationInfoSchema = t.Object(
  {
    OwnerUid: t.Intersect([OwnerUidSchema, t.Unknown()]),
    OwnerGid: t.Intersect([OwnerGidSchema, t.Unknown()]),
    Permissions: t.Intersect([PermissionsSchema, t.Unknown()]),
  },
  {
    description:
      "<p>Required if the <code>RootDirectory</code> &gt; <code>Path</code> specified does not exist. Specifies the POSIX IDs and permissions to apply to the access point's <code>RootDirectory</code> &gt; <code>Path</code>. If the access point root directory does not exist, EFS creates it with these settings when a client connects to the access point. When specifying <code>CreationInfo</code>, you must include values for all properties. </p> <p>Amazon EFS creates a root directory only if you have provided the CreationInfo: OwnUid, OwnGID, and permissions for the directory. If you do not provide this information, Amazon EFS does not create the root directory. If the root directory does not exist, attempts to mount using the access point will fail.</p> <important> <p>If you do not provide <code>CreationInfo</code> and the specified <code>RootDirectory</code> does not exist, attempts to mount the file system using the access point will fail.</p> </important>",
  },
)

export const RootDirectorySchema = t.Object(
  {
    Path: t.Optional(t.Intersect([PathSchema, t.Unknown()])),
    CreationInfo: t.Optional(t.Intersect([CreationInfoSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies the directory on the Amazon EFS file system that the access point provides access to. The access point exposes the specified file system path as the root directory of your file system to applications using the access point. NFS clients using the access point can only access data in the access point's <code>RootDirectory</code> and it's subdirectories.",
  },
)

export const AwsAccountIdSchema = t.String({
  pattern: '^(\\d{12})|(\\d{4}-\\d{4}-\\d{4})$',
  maxLength: 14,
})

export const LifeCycleStateSchema = t.UnionEnum(
  ['creating', 'available', 'updating', 'deleting', 'deleted', 'error'],
  { default: undefined },
)

export const AccessPointDescriptionSchema = t.Object(
  {
    ClientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    AccessPointId: t.Optional(t.Intersect([AccessPointIdSchema, t.Unknown()])),
    AccessPointArn: t.Optional(t.Intersect([AccessPointArnSchema, t.Unknown()])),
    FileSystemId: t.Optional(t.Intersect([FileSystemIdSchema, t.Unknown()])),
    PosixUser: t.Optional(t.Intersect([PosixUserSchema, t.Unknown()])),
    RootDirectory: t.Optional(t.Intersect([RootDirectorySchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([AwsAccountIdSchema, t.Unknown()])),
    LifeCycleState: t.Optional(t.Intersect([LifeCycleStateSchema, t.Unknown()])),
  },
  { description: 'Provides a description of an EFS file system access point.' },
)

export const BadRequestSchema = t.Unknown()

export const AccessPointAlreadyExistsSchema = t.Unknown()

export const IncorrectFileSystemLifeCycleStateSchema = t.Unknown()

export const InternalServerErrorSchema = t.Unknown()

export const FileSystemNotFoundSchema = t.Unknown()

export const AccessPointLimitExceededSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const CreationTokenSchema = t.String({ pattern: '.+', minLength: 1, maxLength: 64 })

export const FileSystemArnSchema = t.String()

export const TimestampSchema = t.Date()

export const MountTargetCountSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const FileSystemSizeValueSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const FileSystemNullableSizeValueSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
})

export const FileSystemSizeSchema = t.Object(
  {
    Value: t.Intersect([FileSystemSizeValueSchema, t.Unknown()]),
    Timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ValueInIA: t.Optional(t.Intersect([FileSystemNullableSizeValueSchema, t.Unknown()])),
    ValueInStandard: t.Optional(t.Intersect([FileSystemNullableSizeValueSchema, t.Unknown()])),
  },
  {
    description:
      "The latest known metered size (in bytes) of data stored in the file system, in its <code>Value</code> field, and the time at which that size was determined in its <code>Timestamp</code> field. The value doesn't represent the size of a consistent snapshot of the file system, but it is eventually consistent when there are no writes to the file system. That is, the value represents the actual size only if the file system is not modified for a period longer than a couple of hours. Otherwise, the value is not necessarily the exact size the file system was at any instant in time.",
  },
)

export const PerformanceModeSchema = t.UnionEnum(['generalPurpose', 'maxIO'], {
  default: undefined,
})

export const EncryptedSchema = t.Boolean()

export const KmsKeyIdSchema = t.String({
  pattern:
    '^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|mrk-[0-9a-f]{32}|alias/[a-zA-Z0-9/_-]+|(arn:aws[-a-z]*:kms:[a-z0-9-]+:\\d{12}:((key/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})|(key/mrk-[0-9a-f]{32})|(alias/[a-zA-Z0-9/_-]+))))$',
  maxLength: 2048,
})

export const ThroughputModeSchema = t.UnionEnum(['bursting', 'provisioned', 'elastic'], {
  default: undefined,
})

export const ProvisionedThroughputInMibpsSchema = t.Number({ format: 'double', minimum: 1 })

export const AvailabilityZoneNameSchema = t.String({ pattern: '.+', minLength: 1, maxLength: 64 })

export const AvailabilityZoneIdSchema = t.String()

export const FileSystemDescriptionSchema = t.Object(
  {
    OwnerId: t.Intersect([AwsAccountIdSchema, t.Unknown()]),
    CreationToken: t.Intersect([CreationTokenSchema, t.Unknown()]),
    FileSystemId: t.Intersect([FileSystemIdSchema, t.Unknown()]),
    FileSystemArn: t.Optional(t.Intersect([FileSystemArnSchema, t.Unknown()])),
    CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
    LifeCycleState: t.Intersect([LifeCycleStateSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
    NumberOfMountTargets: t.Intersect([MountTargetCountSchema, t.Unknown()]),
    SizeInBytes: t.Intersect([FileSystemSizeSchema, t.Unknown()]),
    PerformanceMode: t.Intersect([PerformanceModeSchema, t.Unknown()]),
    Encrypted: t.Optional(t.Intersect([EncryptedSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    ThroughputMode: t.Optional(t.Intersect([ThroughputModeSchema, t.Unknown()])),
    ProvisionedThroughputInMibps: t.Optional(
      t.Intersect([ProvisionedThroughputInMibpsSchema, t.Unknown()]),
    ),
    AvailabilityZoneName: t.Optional(t.Intersect([AvailabilityZoneNameSchema, t.Unknown()])),
    AvailabilityZoneId: t.Optional(t.Intersect([AvailabilityZoneIdSchema, t.Unknown()])),
    Tags: t.Intersect([TagsSchema, t.Unknown()]),
  },
  {
    example: {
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
    description: 'A description of the file system.',
  },
)

export const FileSystemAlreadyExistsSchema = t.Unknown()

export const FileSystemLimitExceededSchema = t.Unknown()

export const InsufficientThroughputCapacitySchema = t.Unknown()

export const ThroughputLimitExceededSchema = t.Unknown()

export const UnsupportedAvailabilityZoneSchema = t.Unknown()

export const MountTargetIdSchema = t.String({
  pattern: '^fsmt-[0-9a-f]{8,40}$',
  minLength: 13,
  maxLength: 45,
})

export const SubnetIdSchema = t.String({
  pattern: '^subnet-[0-9a-f]{8,40}$',
  minLength: 15,
  maxLength: 47,
})

export const IpAddressSchema = t.String({
  pattern: '^[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}$',
  minLength: 7,
  maxLength: 15,
})

export const NetworkInterfaceIdSchema = t.String()

export const VpcIdSchema = t.String()

export const MountTargetDescriptionSchema = t.Object(
  {
    OwnerId: t.Optional(t.Intersect([AwsAccountIdSchema, t.Unknown()])),
    MountTargetId: t.Intersect([MountTargetIdSchema, t.Unknown()]),
    FileSystemId: t.Intersect([FileSystemIdSchema, t.Unknown()]),
    SubnetId: t.Intersect([SubnetIdSchema, t.Unknown()]),
    LifeCycleState: t.Intersect([LifeCycleStateSchema, t.Unknown()]),
    IpAddress: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
    NetworkInterfaceId: t.Optional(t.Intersect([NetworkInterfaceIdSchema, t.Unknown()])),
    AvailabilityZoneId: t.Optional(t.Intersect([AvailabilityZoneIdSchema, t.Unknown()])),
    AvailabilityZoneName: t.Optional(t.Intersect([AvailabilityZoneNameSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([VpcIdSchema, t.Unknown()])),
  },
  {
    example: {
      FileSystemId: 'fs-01234567',
      IpAddress: '192.0.0.2',
      LifeCycleState: 'creating',
      MountTargetId: 'fsmt-12340abc',
      NetworkInterfaceId: 'eni-cedf6789',
      OwnerId: 12345678912,
      SubnetId: 'subnet-1234abcd',
    },
    description: 'Provides a description of a mount target.',
  },
)

export const SecurityGroupSchema = t.String({
  pattern: '^sg-[0-9a-f]{8,40}',
  minLength: 11,
  maxLength: 43,
})

export const MountTargetConflictSchema = t.Unknown()

export const SubnetNotFoundSchema = t.Unknown()

export const NoFreeAddressesInSubnetSchema = t.Unknown()

export const IpAddressInUseSchema = t.Unknown()

export const NetworkInterfaceLimitExceededSchema = t.Unknown()

export const SecurityGroupLimitExceededSchema = t.Unknown()

export const SecurityGroupNotFoundSchema = t.Unknown()

export const AvailabilityZonesMismatchSchema = t.Unknown()

export const RegionNameSchema = t.String({
  pattern: '^[a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-{0,1}[0-9]{0,1}$',
  minLength: 1,
  maxLength: 64,
})

export const ReplicationStatusSchema = t.UnionEnum(['ENABLED', 'ENABLING', 'DELETING', 'ERROR'], {
  default: undefined,
})

export const DestinationSchema = t.Object(
  {
    Status: t.Intersect([ReplicationStatusSchema, t.Unknown()]),
    FileSystemId: t.Intersect([FileSystemIdSchema, t.Unknown()]),
    Region: t.Intersect([RegionNameSchema, t.Unknown()]),
    LastReplicatedTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Describes the destination file system in the replication configuration.' },
)

export const DestinationsSchema = t.Array(DestinationSchema)

export const ReplicationConfigurationDescriptionSchema = t.Object({
  SourceFileSystemId: t.Intersect([FileSystemIdSchema, t.Unknown()]),
  SourceFileSystemRegion: t.Intersect([RegionNameSchema, t.Unknown()]),
  SourceFileSystemArn: t.Intersect([FileSystemArnSchema, t.Unknown()]),
  OriginalSourceFileSystemArn: t.Intersect([FileSystemArnSchema, t.Unknown()]),
  CreationTime: t.Intersect([TimestampSchema, t.Unknown()]),
  Destinations: t.Intersect([DestinationsSchema, t.Unknown()]),
})

export const DestinationToCreateSchema = t.Object(
  {
    Region: t.Optional(t.Intersect([RegionNameSchema, t.Unknown()])),
    AvailabilityZoneName: t.Optional(t.Intersect([AvailabilityZoneNameSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the destination file system to create in the replication configuration.',
  },
)

export const ValidationExceptionSchema = t.Unknown()

export const ReplicationNotFoundSchema = t.Unknown()

export const AccessPointNotFoundSchema = t.Unknown()

export const FileSystemInUseSchema = t.Unknown()

export const DependencyTimeoutSchema = t.Unknown()

export const MountTargetNotFoundSchema = t.Unknown()

export const AccessPointDescriptionsSchema = t.Array(AccessPointDescriptionSchema)

export const TokenSchema = t.String({
  pattern: '.+',
  minLength: 1,
  maxLength: 128,
  description: 'Token used for pagination.',
})

export const DescribeAccessPointsResponseSchema = t.Object({
  AccessPoints: t.Optional(t.Intersect([AccessPointDescriptionsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ResourceIdTypeSchema = t.UnionEnum(['LONG_ID', 'SHORT_ID'], {
  description:
    'A preference indicating a choice to use 63bit/32bit IDs for all applicable resources.',
  default: undefined,
})

export const ResourceSchema = t.UnionEnum(['FILE_SYSTEM', 'MOUNT_TARGET'], {
  description: 'An EFS resource, for example a file system or a mount target.',
  default: undefined,
})

export const ResourcesSchema = t.Array(ResourceSchema, {
  description: 'EFS resources to which a preference applies to.',
})

export const ResourceIdPreferenceSchema = t.Object(
  {
    ResourceIdType: t.Optional(t.Intersect([ResourceIdTypeSchema, t.Unknown()])),
    Resources: t.Optional(t.Intersect([ResourcesSchema, t.Unknown()])),
  },
  {
    description:
      "Describes the resource type and its ID preference for the user's Amazon Web Services account, in the current Amazon Web Services Region.",
  },
)

export const DescribeAccountPreferencesResponseSchema = t.Object({
  ResourceIdPreference: t.Optional(t.Intersect([ResourceIdPreferenceSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const StatusSchema = t.UnionEnum(['ENABLED', 'ENABLING', 'DISABLED', 'DISABLING'], {
  default: undefined,
})

export const BackupPolicySchema = t.Object(
  { Status: t.Intersect([StatusSchema, t.Unknown()]) },
  {
    description:
      'The backup policy for the file system used to create automatic daily backups. If status has a value of <code>ENABLED</code>, the file system is being automatically backed up. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/awsbackup.html#automatic-backups">Automatic backups</a>.',
  },
)

export const BackupPolicyDescriptionSchema = t.Object({
  BackupPolicy: t.Optional(t.Intersect([BackupPolicySchema, t.Unknown()])),
})

export const PolicyNotFoundSchema = t.Unknown()

export const PolicySchema = t.String({ pattern: '[\\s\\S]+', minLength: 1, maxLength: 20000 })

export const FileSystemPolicyDescriptionSchema = t.Object({
  FileSystemId: t.Optional(t.Intersect([FileSystemIdSchema, t.Unknown()])),
  Policy: t.Optional(t.Intersect([PolicySchema, t.Unknown()])),
})

export const MarkerSchema = t.String({ pattern: '.+', minLength: 1, maxLength: 128 })

export const FileSystemDescriptionsSchema = t.Array(FileSystemDescriptionSchema)

export const DescribeFileSystemsResponseSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
    FileSystems: t.Optional(t.Intersect([FileSystemDescriptionsSchema, t.Unknown()])),
    NextMarker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  {
    example: {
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
  },
)

export const TransitionToIARulesSchema = t.UnionEnum(
  [
    'AFTER_7_DAYS',
    'AFTER_14_DAYS',
    'AFTER_30_DAYS',
    'AFTER_60_DAYS',
    'AFTER_90_DAYS',
    'AFTER_1_DAY',
  ],
  { default: undefined },
)

export const TransitionToPrimaryStorageClassRulesSchema = t.Literal('AFTER_1_ACCESS')

export const LifecyclePolicySchema = t.Object(
  {
    TransitionToIA: t.Optional(t.Intersect([TransitionToIARulesSchema, t.Unknown()])),
    TransitionToPrimaryStorageClass: t.Optional(
      t.Intersect([TransitionToPrimaryStorageClassRulesSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>Describes a policy used by EFS lifecycle management and EFS Intelligent-Tiering that specifies when to transition files into and out of the file system\'s Infrequent Access (IA) storage class. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/lifecycle-management-efs.html">EFS Intelligent‐Tiering and EFS Lifecycle Management</a>.</p> <note> <p>When using the <code>put-lifecycle-configuration</code> CLI command or the <code>PutLifecycleConfiguration</code> API action, Amazon EFS requires that each <code>LifecyclePolicy</code> object have only a single transition. This means that in a request body, <code>LifecyclePolicies</code> must be structured as an array of <code>LifecyclePolicy</code> objects, one object for each transition, <code>TransitionToIA</code>, <code>TransitionToPrimaryStorageClass</code>. For more information, see the request examples in <a>PutLifecycleConfiguration</a>.</p> </note>',
  },
)

export const LifecyclePoliciesSchema = t.Array(LifecyclePolicySchema, { maxItems: 2 })

export const LifecycleConfigurationDescriptionSchema = t.Object(
  { LifecyclePolicies: t.Optional(t.Intersect([LifecyclePoliciesSchema, t.Unknown()])) },
  { example: { LifecyclePolicies: [{ TransitionToIA: 'AFTER_30_DAYS' }] } },
)

export const SecurityGroupsSchema = t.Array(SecurityGroupSchema, { maxItems: 100 })

export const DescribeMountTargetSecurityGroupsResponseSchema = t.Object(
  { SecurityGroups: t.Intersect([SecurityGroupsSchema, t.Unknown()]) },
  { example: { SecurityGroups: ['sg-4567abcd'] } },
)

export const IncorrectMountTargetStateSchema = t.Unknown()

export const MountTargetDescriptionsSchema = t.Array(MountTargetDescriptionSchema)

export const DescribeMountTargetsResponseSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
    MountTargets: t.Optional(t.Intersect([MountTargetDescriptionsSchema, t.Unknown()])),
    NextMarker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  {
    example: {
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
    description: '<p/>',
  },
)

export const ReplicationConfigurationDescriptionsSchema = t.Array(
  ReplicationConfigurationDescriptionSchema,
)

export const DescribeReplicationConfigurationsResponseSchema = t.Object({
  Replications: t.Optional(t.Intersect([ReplicationConfigurationDescriptionsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const DescribeTagsResponseSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
    Tags: t.Intersect([TagsSchema, t.Unknown()]),
    NextMarker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  { example: { Tags: [{ Key: 'Name', Value: 'MyFileSystem' }] }, description: '<p/>' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const PutAccountPreferencesResponseSchema = t.Object({
  ResourceIdPreference: t.Optional(ResourceIdPreferenceSchema),
})

export const InvalidPolicyExceptionSchema = t.Unknown()

export const TooManyRequestsSchema = t.Unknown()

export const BackupSchema = t.Boolean()

export const BypassPolicyLockoutSafetyCheckSchema = t.Boolean()

export const CreateAccessPointRequestSchema = t.Object(
  {
    ClientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    FileSystemId: t.Intersect([FileSystemIdSchema, t.Unknown()]),
    PosixUser: t.Optional(t.Intersect([PosixUserSchema, t.Unknown()])),
    RootDirectory: t.Optional(t.Intersect([RootDirectorySchema, t.Unknown()])),
  },
  { title: 'CreateAccessPointRequest' },
)

export const CreateFileSystemRequestSchema = t.Object(
  {
    CreationToken: t.Intersect([CreationTokenSchema, t.Unknown()]),
    PerformanceMode: t.Optional(t.Intersect([PerformanceModeSchema, t.Unknown()])),
    Encrypted: t.Optional(t.Intersect([EncryptedSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    ThroughputMode: t.Optional(t.Intersect([ThroughputModeSchema, t.Unknown()])),
    ProvisionedThroughputInMibps: t.Optional(
      t.Intersect([ProvisionedThroughputInMibpsSchema, t.Unknown()]),
    ),
    AvailabilityZoneName: t.Optional(t.Intersect([AvailabilityZoneNameSchema, t.Unknown()])),
    Backup: t.Optional(t.Intersect([BackupSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateFileSystemRequest' },
)

export const CreateMountTargetRequestSchema = t.Object(
  {
    FileSystemId: t.Intersect([FileSystemIdSchema, t.Unknown()]),
    SubnetId: t.Intersect([SubnetIdSchema, t.Unknown()]),
    IpAddress: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
    SecurityGroups: t.Optional(t.Intersect([SecurityGroupsSchema, t.Unknown()])),
  },
  { title: 'CreateMountTargetRequest', description: '<p/>' },
)

export const DestinationsToCreateSchema = t.Array(DestinationToCreateSchema)

export const CreateReplicationConfigurationRequestSchema = t.Object(
  { Destinations: t.Intersect([DestinationsToCreateSchema, t.Unknown()]) },
  { title: 'CreateReplicationConfigurationRequest' },
)

export const CreateTagsRequestSchema = t.Object(
  { Tags: t.Intersect([TagsSchema, t.Unknown()]) },
  { title: 'CreateTagsRequest', description: '<p/>' },
)

export const DeleteAccessPointRequestSchema = t.Object({}, { title: 'DeleteAccessPointRequest' })

export const DeleteFileSystemPolicyRequestSchema = t.Object(
  {},
  { title: 'DeleteFileSystemPolicyRequest' },
)

export const DeleteFileSystemRequestSchema = t.Object(
  {},
  { title: 'DeleteFileSystemRequest', description: '<p/>' },
)

export const DeleteMountTargetRequestSchema = t.Object(
  {},
  { title: 'DeleteMountTargetRequest', description: '<p/>' },
)

export const DeleteReplicationConfigurationRequestSchema = t.Object(
  {},
  { title: 'DeleteReplicationConfigurationRequest' },
)

export const TagKeysSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const DeleteTagsRequestSchema = t.Object(
  { TagKeys: t.Intersect([TagKeysSchema, t.Unknown()]) },
  { title: 'DeleteTagsRequest', description: '<p/>' },
)

export const MaxResultsSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
  description: 'Max results used for pagination.',
})

export const DescribeAccessPointsRequestSchema = t.Object(
  {},
  { title: 'DescribeAccessPointsRequest' },
)

export const DescribeAccountPreferencesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeAccountPreferencesRequest' },
)

export const DescribeBackupPolicyRequestSchema = t.Object(
  {},
  { title: 'DescribeBackupPolicyRequest' },
)

export const DescribeFileSystemPolicyRequestSchema = t.Object(
  {},
  { title: 'DescribeFileSystemPolicyRequest' },
)

export const MaxItemsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const DescribeFileSystemsRequestSchema = t.Object(
  {},
  { title: 'DescribeFileSystemsRequest', description: '<p/>' },
)

export const DescribeLifecycleConfigurationRequestSchema = t.Object(
  {},
  { title: 'DescribeLifecycleConfigurationRequest' },
)

export const DescribeMountTargetSecurityGroupsRequestSchema = t.Object(
  {},
  { title: 'DescribeMountTargetSecurityGroupsRequest', description: '<p/>' },
)

export const DescribeMountTargetsRequestSchema = t.Object(
  {},
  { title: 'DescribeMountTargetsRequest', description: '<p/>' },
)

export const DescribeReplicationConfigurationsRequestSchema = t.Object(
  {},
  { title: 'DescribeReplicationConfigurationsRequest' },
)

export const DescribeTagsRequestSchema = t.Object(
  {},
  { title: 'DescribeTagsRequest', description: '<p/>' },
)

export const ResourceIdSchema = t.String({
  pattern:
    '^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:(access-point/fsap|file-system/fs)-[0-9a-f]{8,40}|fs(ap)?-[0-9a-f]{8,40})$',
  maxLength: 128,
})

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const ModifyMountTargetSecurityGroupsRequestSchema = t.Object(
  { SecurityGroups: t.Optional(t.Intersect([SecurityGroupsSchema, t.Unknown()])) },
  { title: 'ModifyMountTargetSecurityGroupsRequest', description: '<p/>' },
)

export const PutAccountPreferencesRequestSchema = t.Object(
  { ResourceIdType: t.Intersect([ResourceIdTypeSchema, t.Unknown()]) },
  { title: 'PutAccountPreferencesRequest' },
)

export const PutBackupPolicyRequestSchema = t.Object(
  { BackupPolicy: t.Intersect([BackupPolicySchema, t.Unknown()]) },
  { title: 'PutBackupPolicyRequest' },
)

export const PutFileSystemPolicyRequestSchema = t.Object(
  {
    Policy: t.Intersect([PolicySchema, t.Unknown()]),
    BypassPolicyLockoutSafetyCheck: t.Optional(
      t.Intersect([BypassPolicyLockoutSafetyCheckSchema, t.Unknown()]),
    ),
  },
  { title: 'PutFileSystemPolicyRequest' },
)

export const PutLifecycleConfigurationRequestSchema = t.Object(
  { LifecyclePolicies: t.Intersect([LifecyclePoliciesSchema, t.Unknown()]) },
  { title: 'PutLifecycleConfigurationRequest' },
)

export const TagResourceRequestSchema = t.Object(
  { Tags: t.Intersect([TagsSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateFileSystemRequestSchema = t.Object(
  {
    ThroughputMode: t.Optional(t.Intersect([ThroughputModeSchema, t.Unknown()])),
    ProvisionedThroughputInMibps: t.Optional(
      t.Intersect([ProvisionedThroughputInMibpsSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateFileSystemRequest' },
)
