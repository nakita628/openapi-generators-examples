import { t } from 'elysia'

export const GatewayARNSchema = t.String({
  minLength: 50,
  maxLength: 500,
  description:
    'The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.',
})

export const ActivateGatewayOutputSchema = t.Object(
  { GatewayARN: t.Optional(GatewayARNSchema) },
  {
    example: { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-11A2222B' },
    description:
      '<p>Storage Gateway returns the Amazon Resource Name (ARN) of the activated gateway. It is a string made of information such as your account, gateway name, and Amazon Web Services Region. This ARN is used to reference the gateway in other API operations as well as resource-based authorization.</p> <note> <p>For gateways activated prior to September 02, 2015, the gateway ARN contains the gateway name rather than the gateway ID. Changing the name of the gateway has no effect on the gateway ARN.</p> </note>',
  },
)

export const ActivationKeySchema = t.String({ minLength: 1, maxLength: 50 })

export const GatewayNameSchema = t.String({
  pattern: '^[ -\\.0-\\[\\]-~]*[!-\\.0-\\[\\]-~][ -\\.0-\\[\\]-~]*$',
  minLength: 2,
  maxLength: 255,
  description: 'The name you configured for your gateway.',
})

export const GatewayTimezoneSchema = t.String({ minLength: 3, maxLength: 10 })

export const RegionIdSchema = t.String({ minLength: 1, maxLength: 25 })

export const GatewayTypeSchema = t.String({ minLength: 2, maxLength: 20 })

export const TapeDriveTypeSchema = t.String({ minLength: 2, maxLength: 50 })

export const MediumChangerTypeSchema = t.String({ minLength: 2, maxLength: 50 })

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({ maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      'A key-value pair that helps you manage, filter, and search for your resource. Allowed characters: letters, white space, and numbers, representable in UTF-8, and the following characters: + - = . _ : /.',
  },
)

export const TagsSchema = t.Array(TagSchema)

export const ActivateGatewayInputSchema = t.Object(
  {
    ActivationKey: t.Intersect([ActivationKeySchema, t.Unknown()]),
    GatewayName: t.Intersect([GatewayNameSchema, t.Unknown()]),
    GatewayTimezone: t.Intersect([GatewayTimezoneSchema, t.Unknown()]),
    GatewayRegion: t.Intersect([RegionIdSchema, t.Unknown()]),
    GatewayType: t.Optional(t.Intersect([GatewayTypeSchema, t.Unknown()])),
    TapeDriveType: t.Optional(t.Intersect([TapeDriveTypeSchema, t.Unknown()])),
    MediumChangerType: t.Optional(t.Intersect([MediumChangerTypeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  {
    title: 'ActivateGatewayInput',
    description:
      '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>ActivateGatewayInput$ActivationKey</a> </p> </li> <li> <p> <a>ActivateGatewayInput$GatewayName</a> </p> </li> <li> <p> <a>ActivateGatewayInput$GatewayRegion</a> </p> </li> <li> <p> <a>ActivateGatewayInput$GatewayTimezone</a> </p> </li> <li> <p> <a>ActivateGatewayInput$GatewayType</a> </p> </li> <li> <p> <a>ActivateGatewayInput$MediumChangerType</a> </p> </li> <li> <p> <a>ActivateGatewayInput$TapeDriveType</a> </p> </li> </ul>',
  },
)

export const InvalidGatewayRequestExceptionSchema = t.Unknown()

export const InternalServerErrorSchema = t.Unknown()

export const AddCacheOutputSchema = t.Object(
  { GatewayARN: t.Optional(GatewayARNSchema) },
  { example: { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' } },
)

export const DiskIdSchema = t.String({ minLength: 1, maxLength: 300 })

export const DiskIdsSchema = t.Array(DiskIdSchema)

export const AddCacheInputSchema = t.Object(
  { GatewayARN: GatewayARNSchema, DiskIds: t.Intersect([DiskIdsSchema, t.Unknown()]) },
  { title: 'AddCacheInput' },
)

export const ResourceARNSchema = t.String({ minLength: 50, maxLength: 500 })

export const AddTagsToResourceOutputSchema = t.Object(
  { ResourceARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])) },
  {
    example: { ResourceARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-11A2222B' },
    description: 'AddTagsToResourceOutput',
  },
)

export const AddTagsToResourceInputSchema = t.Object(
  {
    ResourceARN: t.Intersect([ResourceARNSchema, t.Unknown()]),
    Tags: t.Intersect([TagsSchema, t.Unknown()]),
  },
  { title: 'AddTagsToResourceInput', description: 'AddTagsToResourceInput' },
)

export const AddUploadBufferOutputSchema = t.Object(
  { GatewayARN: t.Optional(GatewayARNSchema) },
  { example: { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' } },
)

export const AddUploadBufferInputSchema = t.Object(
  { GatewayARN: GatewayARNSchema, DiskIds: t.Intersect([DiskIdsSchema, t.Unknown()]) },
  { title: 'AddUploadBufferInput' },
)

export const AddWorkingStorageOutputSchema = t.Object(
  { GatewayARN: t.Optional(GatewayARNSchema) },
  {
    example: { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the gateway for which working storage was configured.',
  },
)

export const AddWorkingStorageInputSchema = t.Object(
  { GatewayARN: GatewayARNSchema, DiskIds: t.Intersect([DiskIdsSchema, t.Unknown()]) },
  {
    title: 'AddWorkingStorageInput',
    description:
      '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>AddWorkingStorageInput$DiskIds</a> </p> </li> </ul>',
  },
)

export const TapeARNSchema = t.String({
  pattern: '^arn:(aws|aws-cn|aws-us-gov):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$',
  minLength: 50,
  maxLength: 500,
})

export const AssignTapePoolOutputSchema = t.Object({
  TapeARN: t.Optional(t.Intersect([TapeARNSchema, t.Unknown()])),
})

export const PoolIdSchema = t.String({ minLength: 1, maxLength: 100 })

export const BooleanSchema = t.Boolean()

export const AssignTapePoolInputSchema = t.Object(
  {
    TapeARN: t.Intersect([TapeARNSchema, t.Unknown()]),
    PoolId: t.Intersect([PoolIdSchema, t.Unknown()]),
    BypassGovernanceRetention: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'AssignTapePoolInput' },
)

export const FileSystemAssociationARNSchema = t.String({ minLength: 50, maxLength: 500 })

export const AssociateFileSystemOutputSchema = t.Object({
  FileSystemAssociationARN: t.Optional(t.Intersect([FileSystemAssociationARNSchema, t.Unknown()])),
})

export const DomainUserNameSchema = t.String({
  pattern: '^\\w[\\w\\.\\- ]*$',
  minLength: 1,
  maxLength: 1024,
})

export const DomainUserPasswordSchema = t.String({
  pattern: '^[ -~]+$',
  minLength: 1,
  maxLength: 1024,
})

export const ClientTokenSchema = t.String({ minLength: 5, maxLength: 100 })

export const FileSystemLocationARNSchema = t.String({ minLength: 8, maxLength: 512 })

export const AuditDestinationARNSchema = t.String({ maxLength: 1024 })

export const CacheStaleTimeoutInSecondsSchema = t.Integer({ maximum: 9007199254740991 })

export const CacheAttributesSchema = t.Object(
  {
    CacheStaleTimeoutInSeconds: t.Optional(
      t.Intersect([CacheStaleTimeoutInSecondsSchema, t.Unknown()]),
    ),
  },
  { description: 'The refresh cache information for the file share or FSx file systems.' },
)

export const IPV4AddressSchema = t.String({
  pattern: '^((25[0-5]|(2[0-4]|1[0-9]|[1-9]|)[0-9])(\\.(?!$)|$)){4}',
  minLength: 7,
  maxLength: 15,
})

export const IpAddressListSchema = t.Array(IPV4AddressSchema, { minItems: 0, maxItems: 1 })

export const EndpointNetworkConfigurationSchema = t.Object(
  { IpAddresses: t.Optional(t.Intersect([IpAddressListSchema, t.Unknown()])) },
  {
    description:
      'Specifies network configuration information for the gateway associated with the Amazon FSx file system.',
  },
)

export const AssociateFileSystemInputSchema = t.Object(
  {
    UserName: t.Intersect([DomainUserNameSchema, t.Unknown()]),
    Password: t.Intersect([DomainUserPasswordSchema, t.Unknown()]),
    ClientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
    GatewayARN: GatewayARNSchema,
    LocationARN: t.Intersect([FileSystemLocationARNSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    AuditDestinationARN: t.Optional(t.Intersect([AuditDestinationARNSchema, t.Unknown()])),
    CacheAttributes: t.Optional(CacheAttributesSchema),
    EndpointNetworkConfiguration: t.Optional(
      t.Intersect([EndpointNetworkConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'AssociateFileSystemInput' },
)

export const VolumeARNSchema = t.String({ minLength: 50, maxLength: 500 })

export const TargetARNSchema = t.String({ minLength: 50, maxLength: 800 })

export const AttachVolumeOutputSchema = t.Object(
  {
    VolumeARN: t.Optional(t.Intersect([VolumeARNSchema, t.Unknown()])),
    TargetARN: t.Optional(t.Intersect([TargetARNSchema, t.Unknown()])),
  },
  { description: 'AttachVolumeOutput' },
)

export const TargetNameSchema = t.String({
  pattern: '^[-\\.;a-z0-9]+$',
  minLength: 1,
  maxLength: 200,
})

export const NetworkInterfaceIdSchema = t.String({
  pattern: '\\A(25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)(\\.(25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)){3}\\z',
})

export const AttachVolumeInputSchema = t.Object(
  {
    GatewayARN: t.Intersect([GatewayARNSchema, t.Unknown()]),
    TargetName: t.Optional(t.Intersect([TargetNameSchema, t.Unknown()])),
    VolumeARN: t.Intersect([VolumeARNSchema, t.Unknown()]),
    NetworkInterfaceId: t.Intersect([NetworkInterfaceIdSchema, t.Unknown()]),
    DiskId: t.Optional(t.Intersect([DiskIdSchema, t.Unknown()])),
  },
  { title: 'AttachVolumeInput', description: 'AttachVolumeInput' },
)

export const CancelArchivalOutputSchema = t.Object(
  { TapeARN: t.Optional(t.Intersect([TapeARNSchema, t.Unknown()])) },
  {
    example: { TapeARN: 'arn:aws:storagegateway:us-east-1:999999999999:tape/AMZN01A2A4' },
    description: 'CancelArchivalOutput',
  },
)

export const CancelArchivalInputSchema = t.Object(
  { GatewayARN: GatewayARNSchema, TapeARN: t.Intersect([TapeARNSchema, t.Unknown()]) },
  { title: 'CancelArchivalInput', description: 'CancelArchivalInput' },
)

export const CancelRetrievalOutputSchema = t.Object(
  { TapeARN: t.Optional(t.Intersect([TapeARNSchema, t.Unknown()])) },
  {
    example: { TapeARN: 'arn:aws:storagegateway:us-east-1:999999999999:tape/AMZN01A2A4' },
    description: 'CancelRetrievalOutput',
  },
)

export const CancelRetrievalInputSchema = t.Object(
  { GatewayARN: GatewayARNSchema, TapeARN: t.Intersect([TapeARNSchema, t.Unknown()]) },
  { title: 'CancelRetrievalInput', description: 'CancelRetrievalInput' },
)

export const CreateCachediSCSIVolumeOutputSchema = t.Object(
  {
    VolumeARN: t.Optional(t.Intersect([VolumeARNSchema, t.Unknown()])),
    TargetARN: t.Optional(t.Intersect([TargetARNSchema, t.Unknown()])),
  },
  {
    example: {
      TargetARN:
        'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume',
      VolumeARN:
        'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
    },
  },
)

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const SnapshotIdSchema = t.String({ pattern: '\\Asnap-([0-9A-Fa-f]{8}|[0-9A-Fa-f]{17})\\z' })

export const Boolean2Schema = t.Boolean()

export const KMSKeySchema = t.String({
  pattern:
    '(^arn:(aws|aws-cn|aws-us-gov):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)/(\\S+)$)|(^alias/(\\S+)$)',
  minLength: 7,
  maxLength: 2048,
  description:
    'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
})

export const CreateCachediSCSIVolumeInputSchema = t.Object(
  {
    GatewayARN: GatewayARNSchema,
    VolumeSizeInBytes: t.Intersect([LongSchema, t.Unknown()]),
    SnapshotId: t.Optional(t.Intersect([SnapshotIdSchema, t.Unknown()])),
    TargetName: t.Intersect([TargetNameSchema, t.Unknown()]),
    SourceVolumeARN: t.Optional(t.Intersect([VolumeARNSchema, t.Unknown()])),
    NetworkInterfaceId: t.Intersect([NetworkInterfaceIdSchema, t.Unknown()]),
    ClientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
    KMSEncrypted: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    KMSKey: t.Optional(t.Intersect([KMSKeySchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateCachediSCSIVolumeInput' },
)

export const FileShareARNSchema = t.String({
  minLength: 50,
  maxLength: 500,
  description: 'The Amazon Resource Name (ARN) of the file share.',
})

export const CreateNFSFileShareOutputSchema = t.Object(
  { FileShareARN: t.Optional(t.Intersect([FileShareARNSchema, t.Unknown()])) },
  { description: 'CreateNFSFileShareOutput' },
)

export const PermissionModeSchema = t.String({ pattern: '^[0-7]{4}$', minLength: 1, maxLength: 4 })

export const PermissionIdSchema = t.Integer({ minimum: 0, maximum: 4294967294 })

export const NFSFileShareDefaultsSchema = t.Object(
  {
    FileMode: t.Optional(t.Intersect([PermissionModeSchema, t.Unknown()])),
    DirectoryMode: t.Optional(t.Intersect([PermissionModeSchema, t.Unknown()])),
    GroupId: t.Optional(t.Intersect([PermissionIdSchema, t.Unknown()])),
    OwnerId: t.Optional(t.Intersect([PermissionIdSchema, t.Unknown()])),
  },
  {
    description:
      "Describes Network File System (NFS) file share default values. Files and folders stored as Amazon S3 objects in S3 buckets don't, by default, have Unix file permissions assigned to them. Upon discovery in an S3 bucket by Storage Gateway, the S3 objects that represent files and folders are assigned these default Unix permissions. This operation is only supported for S3 File Gateways.",
  },
)

export const RoleSchema = t.String({
  pattern: '^arn:(aws|aws-cn|aws-us-gov):iam::([0-9]+):role/(\\S+)$',
  minLength: 20,
  maxLength: 2048,
  description:
    'The ARN of the IAM role that an S3 File Gateway assumes when it accesses the underlying storage.',
})

export const LocationARNSchema = t.String({
  minLength: 16,
  maxLength: 1400,
  description:
    '<p>A custom ARN for the backend storage used for storing data for file shares. It includes a resource ARN with an optional prefix concatenation. The prefix must end with a forward slash (/).</p> <note> <p>You can specify LocationARN as a bucket ARN, access point ARN or access point alias, as shown in the following examples.</p> <p>Bucket ARN:</p> <p> <code>arn:aws:s3:::my-bucket/prefix/</code> </p> <p>Access point ARN:</p> <p> <code>arn:aws:s3:region:account-id:accesspoint/access-point-name/prefix/</code> </p> <p>If you specify an access point, the bucket policy must be configured to delegate access control to the access point. For information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-points-policies.html#access-points-delegating-control">Delegating access control to access points</a> in the <i>Amazon S3 User Guide</i>.</p> <p>Access point alias:</p> <p> <code>test-ap-ab123cdef4gehijklmn5opqrstuvuse1a-s3alias</code> </p> </note>',
})

export const StorageClassSchema = t.String({ minLength: 5, maxLength: 50, description: '<p/>' })

export const ObjectACLSchema = t.UnionEnum(
  [
    'private',
    'public-read',
    'public-read-write',
    'authenticated-read',
    'bucket-owner-read',
    'bucket-owner-full-control',
    'aws-exec-read',
  ],
  {
    description:
      'A value that sets the access control list (ACL) permission for objects in the S3 bucket that an S3 File Gateway puts objects into. The default value is <code>private</code>.',
    default: undefined,
  },
)

export const IPV4AddressCIDRSchema = t.String({
  pattern:
    '^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\\/([0-9]|[1-2][0-9]|3[0-2]))?$',
})

export const FileShareClientListSchema = t.Array(IPV4AddressCIDRSchema, {
  minItems: 1,
  maxItems: 100,
  description:
    'The list of clients that are allowed to access the S3 File Gateway. The list must contain either valid IP addresses or valid CIDR blocks.',
})

export const SquashSchema = t.String({
  minLength: 5,
  maxLength: 15,
  description:
    '<p>The user mapped to anonymous user. Valid options are the following:</p> <ul> <li> <p> <code>RootSquash</code>: Only root is mapped to anonymous user.</p> </li> <li> <p> <code>NoSquash</code>: No one is mapped to anonymous user.</p> </li> <li> <p> <code>AllSquash</code>: Everyone is mapped to anonymous user.</p> </li> </ul>',
})

export const FileShareNameSchema = t.String({ minLength: 1, maxLength: 255 })

export const NotificationPolicySchema = t.String({
  pattern: '^\\{[\\w\\s:\\{\\}\\[\\]"]*}$',
  minLength: 2,
  maxLength: 100,
})

export const DNSHostNameSchema = t.String({
  pattern: '^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])$',
  minLength: 1,
  maxLength: 255,
})

export const CreateNFSFileShareInputSchema = t.Object(
  {
    ClientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
    NFSFileShareDefaults: t.Optional(t.Intersect([NFSFileShareDefaultsSchema, t.Unknown()])),
    GatewayARN: t.Intersect([GatewayARNSchema, t.Unknown()]),
    KMSEncrypted: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    KMSKey: t.Optional(t.Intersect([KMSKeySchema, t.Unknown()])),
    Role: t.Intersect([RoleSchema, t.Unknown()]),
    LocationARN: t.Intersect([LocationARNSchema, t.Unknown()]),
    DefaultStorageClass: t.Optional(t.Intersect([StorageClassSchema, t.Unknown()])),
    ObjectACL: t.Optional(t.Intersect([ObjectACLSchema, t.Unknown()])),
    ClientList: t.Optional(t.Intersect([FileShareClientListSchema, t.Unknown()])),
    Squash: t.Optional(t.Intersect([SquashSchema, t.Unknown()])),
    ReadOnly: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    GuessMIMETypeEnabled: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    RequesterPays: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    FileShareName: t.Optional(t.Intersect([FileShareNameSchema, t.Unknown()])),
    CacheAttributes: t.Optional(t.Intersect([CacheAttributesSchema, t.Unknown()])),
    NotificationPolicy: t.Optional(t.Intersect([NotificationPolicySchema, t.Unknown()])),
    VPCEndpointDNSName: t.Optional(t.Intersect([DNSHostNameSchema, t.Unknown()])),
    BucketRegion: t.Optional(t.Intersect([RegionIdSchema, t.Unknown()])),
    AuditDestinationARN: t.Optional(t.Intersect([AuditDestinationARNSchema, t.Unknown()])),
  },
  { title: 'CreateNFSFileShareInput', description: 'CreateNFSFileShareInput' },
)

export const CreateSMBFileShareOutputSchema = t.Object(
  { FileShareARN: t.Optional(t.Intersect([FileShareARNSchema, t.Unknown()])) },
  { description: 'CreateSMBFileShareOutput' },
)

export const UserListUserSchema = t.String({ minLength: 1, maxLength: 64 })

export const UserListSchema = t.Array(UserListUserSchema, { minItems: 0, maxItems: 100 })

export const AuthenticationSchema = t.String({
  minLength: 5,
  maxLength: 15,
  description:
    '<p>The authentication method of the file share. The default is <code>ActiveDirectory</code>.</p> <p>Valid Values: <code>ActiveDirectory</code> | <code>GuestAccess</code> </p>',
})

export const CaseSensitivitySchema = t.UnionEnum(['ClientSpecified', 'CaseSensitive'], {
  default: undefined,
})

export const CreateSMBFileShareInputSchema = t.Object(
  {
    ClientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
    GatewayARN: t.Intersect([GatewayARNSchema, t.Unknown()]),
    KMSEncrypted: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    KMSKey: t.Optional(t.Intersect([KMSKeySchema, t.Unknown()])),
    Role: t.Intersect([RoleSchema, t.Unknown()]),
    LocationARN: t.Intersect([LocationARNSchema, t.Unknown()]),
    DefaultStorageClass: t.Optional(t.Intersect([StorageClassSchema, t.Unknown()])),
    ObjectACL: t.Optional(t.Intersect([ObjectACLSchema, t.Unknown()])),
    ReadOnly: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    GuessMIMETypeEnabled: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    RequesterPays: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    SMBACLEnabled: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    AccessBasedEnumeration: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    AdminUserList: t.Optional(t.Intersect([UserListSchema, t.Unknown()])),
    ValidUserList: t.Optional(t.Intersect([UserListSchema, t.Unknown()])),
    InvalidUserList: t.Optional(t.Intersect([UserListSchema, t.Unknown()])),
    AuditDestinationARN: t.Optional(t.Intersect([AuditDestinationARNSchema, t.Unknown()])),
    Authentication: t.Optional(t.Intersect([AuthenticationSchema, t.Unknown()])),
    CaseSensitivity: t.Optional(t.Intersect([CaseSensitivitySchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    FileShareName: t.Optional(t.Intersect([FileShareNameSchema, t.Unknown()])),
    CacheAttributes: t.Optional(t.Intersect([CacheAttributesSchema, t.Unknown()])),
    NotificationPolicy: t.Optional(t.Intersect([NotificationPolicySchema, t.Unknown()])),
    VPCEndpointDNSName: t.Optional(t.Intersect([DNSHostNameSchema, t.Unknown()])),
    BucketRegion: t.Optional(t.Intersect([RegionIdSchema, t.Unknown()])),
    OplocksEnabled: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
  },
  { title: 'CreateSMBFileShareInput', description: 'CreateSMBFileShareInput' },
)

export const CreateSnapshotOutputSchema = t.Object(
  {
    VolumeARN: t.Optional(t.Intersect([VolumeARNSchema, t.Unknown()])),
    SnapshotId: t.Optional(t.Intersect([SnapshotIdSchema, t.Unknown()])),
  },
  {
    example: {
      SnapshotId: 'snap-78e22663',
      VolumeARN:
        'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
    },
    description: 'A JSON object containing the following fields:',
  },
)

export const SnapshotDescriptionSchema = t.String({ minLength: 1, maxLength: 255 })

export const CreateSnapshotInputSchema = t.Object(
  {
    VolumeARN: t.Intersect([VolumeARNSchema, t.Unknown()]),
    SnapshotDescription: t.Intersect([SnapshotDescriptionSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  {
    title: 'CreateSnapshotInput',
    description:
      '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>CreateSnapshotInput$SnapshotDescription</a> </p> </li> <li> <p> <a>CreateSnapshotInput$VolumeARN</a> </p> </li> </ul>',
  },
)

export const ServiceUnavailableErrorSchema = t.Unknown()

export const StringSchema = t.String()

export const CreateSnapshotFromVolumeRecoveryPointOutputSchema = t.Object(
  {
    SnapshotId: t.Optional(t.Intersect([SnapshotIdSchema, t.Unknown()])),
    VolumeARN: t.Optional(t.Intersect([VolumeARNSchema, t.Unknown()])),
    VolumeRecoveryPointTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      SnapshotId: 'snap-78e22663',
      VolumeARN:
        'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
      VolumeRecoveryPointTime: '2017-06-30T10:10:10.000Z',
    },
  },
)

export const CreateSnapshotFromVolumeRecoveryPointInputSchema = t.Object(
  {
    VolumeARN: t.Intersect([VolumeARNSchema, t.Unknown()]),
    SnapshotDescription: t.Intersect([SnapshotDescriptionSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateSnapshotFromVolumeRecoveryPointInput' },
)

export const CreateStorediSCSIVolumeOutputSchema = t.Object(
  {
    VolumeARN: t.Optional(t.Intersect([VolumeARNSchema, t.Unknown()])),
    VolumeSizeInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    TargetARN: t.Optional(t.Intersect([TargetARNSchema, t.Unknown()])),
  },
  {
    example: {
      TargetARN:
        'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume',
      VolumeARN:
        'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
      VolumeSizeInBytes: 1099511627776,
    },
    description: 'A JSON object containing the following fields:',
  },
)

export const CreateStorediSCSIVolumeInputSchema = t.Object(
  {
    GatewayARN: GatewayARNSchema,
    DiskId: t.Intersect([DiskIdSchema, t.Unknown()]),
    SnapshotId: t.Optional(t.Intersect([SnapshotIdSchema, t.Unknown()])),
    PreserveExistingData: t.Intersect([BooleanSchema, t.Unknown()]),
    TargetName: t.Intersect([TargetNameSchema, t.Unknown()]),
    NetworkInterfaceId: t.Intersect([NetworkInterfaceIdSchema, t.Unknown()]),
    KMSEncrypted: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    KMSKey: t.Optional(t.Intersect([KMSKeySchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  {
    title: 'CreateStorediSCSIVolumeInput',
    description:
      '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>CreateStorediSCSIVolumeInput$DiskId</a> </p> </li> <li> <p> <a>CreateStorediSCSIVolumeInput$NetworkInterfaceId</a> </p> </li> <li> <p> <a>CreateStorediSCSIVolumeInput$PreserveExistingData</a> </p> </li> <li> <p> <a>CreateStorediSCSIVolumeInput$SnapshotId</a> </p> </li> <li> <p> <a>CreateStorediSCSIVolumeInput$TargetName</a> </p> </li> </ul>',
  },
)

export const PoolARNSchema = t.String({ minLength: 50, maxLength: 500 })

export const CreateTapePoolOutputSchema = t.Object({
  PoolARN: t.Optional(t.Intersect([PoolARNSchema, t.Unknown()])),
})

export const PoolNameSchema = t.String({
  pattern: '^[ -\\.0-\\[\\]-~]*[!-\\.0-\\[\\]-~][ -\\.0-\\[\\]-~]*$',
  minLength: 1,
  maxLength: 100,
})

export const TapeStorageClassSchema = t.UnionEnum(['DEEP_ARCHIVE', 'GLACIER'], {
  default: undefined,
})

export const RetentionLockTypeSchema = t.UnionEnum(['COMPLIANCE', 'GOVERNANCE', 'NONE'], {
  default: undefined,
})

export const RetentionLockTimeInDaysSchema = t.Integer({ minimum: 0, maximum: 36500 })

export const CreateTapePoolInputSchema = t.Object(
  {
    PoolName: t.Intersect([PoolNameSchema, t.Unknown()]),
    StorageClass: t.Intersect([TapeStorageClassSchema, t.Unknown()]),
    RetentionLockType: t.Optional(t.Intersect([RetentionLockTypeSchema, t.Unknown()])),
    RetentionLockTimeInDays: t.Optional(t.Intersect([RetentionLockTimeInDaysSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateTapePoolInput' },
)

export const CreateTapeWithBarcodeOutputSchema = t.Object(
  { TapeARN: t.Optional(t.Intersect([TapeARNSchema, t.Unknown()])) },
  {
    example: { TapeARN: 'arn:aws:storagegateway:us-east-1:999999999999:tape/TEST12345' },
    description: 'CreateTapeOutput',
  },
)

export const TapeSizeSchema = t.Integer({ maximum: 9007199254740991 })

export const TapeBarcodeSchema = t.String({ pattern: '^[A-Z0-9]*$', minLength: 5, maxLength: 16 })

export const CreateTapeWithBarcodeInputSchema = t.Object(
  {
    GatewayARN: t.Intersect([GatewayARNSchema, t.Unknown()]),
    TapeSizeInBytes: t.Intersect([TapeSizeSchema, t.Unknown()]),
    TapeBarcode: t.Intersect([TapeBarcodeSchema, t.Unknown()]),
    KMSEncrypted: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    KMSKey: t.Optional(t.Intersect([KMSKeySchema, t.Unknown()])),
    PoolId: t.Optional(t.Intersect([PoolIdSchema, t.Unknown()])),
    Worm: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateTapeWithBarcodeInput', description: 'CreateTapeWithBarcodeInput' },
)

export const TapeARNsSchema = t.Array(TapeARNSchema, {
  description:
    "The Amazon Resource Name (ARN) of each of the tapes you want to list. If you don't specify a tape ARN, the response lists all tapes in both your VTL and VTS.",
})

export const CreateTapesOutputSchema = t.Object(
  { TapeARNs: t.Optional(t.Intersect([TapeARNsSchema, t.Unknown()])) },
  {
    example: {
      TapeARNs: [
        'arn:aws:storagegateway:us-east-1:999999999999:tape/TEST38A29D',
        'arn:aws:storagegateway:us-east-1:204469490176:tape/TEST3AA29F',
        'arn:aws:storagegateway:us-east-1:204469490176:tape/TEST3BA29E',
      ],
    },
    description: 'CreateTapeOutput',
  },
)

export const NumTapesToCreateSchema = t.Integer({ minimum: 1, maximum: 10 })

export const TapeBarcodePrefixSchema = t.String({ pattern: '^[A-Z]*$', minLength: 1, maxLength: 4 })

export const CreateTapesInputSchema = t.Object(
  {
    GatewayARN: t.Intersect([GatewayARNSchema, t.Unknown()]),
    TapeSizeInBytes: t.Intersect([TapeSizeSchema, t.Unknown()]),
    ClientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
    NumTapesToCreate: t.Intersect([NumTapesToCreateSchema, t.Unknown()]),
    TapeBarcodePrefix: t.Intersect([TapeBarcodePrefixSchema, t.Unknown()]),
    KMSEncrypted: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    KMSKey: t.Optional(t.Intersect([KMSKeySchema, t.Unknown()])),
    PoolId: t.Optional(t.Intersect([PoolIdSchema, t.Unknown()])),
    Worm: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateTapesInput', description: 'CreateTapesInput' },
)

export const DeleteAutomaticTapeCreationPolicyOutputSchema = t.Object({
  GatewayARN: t.Optional(GatewayARNSchema),
})

export const DeleteAutomaticTapeCreationPolicyInputSchema = t.Object(
  { GatewayARN: GatewayARNSchema },
  { title: 'DeleteAutomaticTapeCreationPolicyInput' },
)

export const DeleteBandwidthRateLimitOutputSchema = t.Object(
  { GatewayARN: t.Optional(GatewayARNSchema) },
  {
    example: { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the gateway whose bandwidth rate information was deleted.',
  },
)

export const BandwidthTypeSchema = t.String({ minLength: 3, maxLength: 25 })

export const DeleteBandwidthRateLimitInputSchema = t.Object(
  { GatewayARN: GatewayARNSchema, BandwidthType: t.Intersect([BandwidthTypeSchema, t.Unknown()]) },
  {
    title: 'DeleteBandwidthRateLimitInput',
    description:
      '<p>A JSON object containing the following fields:</p> <ul> <li> <p> <a>DeleteBandwidthRateLimitInput$BandwidthType</a> </p> </li> </ul>',
  },
)

export const IqnNameSchema = t.String({ pattern: '[0-9a-z:.-]+', minLength: 1, maxLength: 255 })

export const DeleteChapCredentialsOutputSchema = t.Object(
  {
    TargetARN: t.Optional(t.Intersect([TargetARNSchema, t.Unknown()])),
    InitiatorName: t.Optional(t.Intersect([IqnNameSchema, t.Unknown()])),
  },
  {
    example: {
      InitiatorName: 'iqn.1991-05.com.microsoft:computername.domain.example.com',
      TargetARN:
        'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume',
    },
    description: 'A JSON object containing the following fields:',
  },
)

export const DeleteChapCredentialsInputSchema = t.Object(
  {
    TargetARN: t.Intersect([TargetARNSchema, t.Unknown()]),
    InitiatorName: t.Intersect([IqnNameSchema, t.Unknown()]),
  },
  {
    title: 'DeleteChapCredentialsInput',
    description:
      '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>DeleteChapCredentialsInput$InitiatorName</a> </p> </li> <li> <p> <a>DeleteChapCredentialsInput$TargetARN</a> </p> </li> </ul>',
  },
)

export const DeleteFileShareOutputSchema = t.Object(
  { FileShareARN: t.Optional(t.Intersect([FileShareARNSchema, t.Unknown()])) },
  { description: 'DeleteFileShareOutput' },
)

export const DeleteFileShareInputSchema = t.Object(
  {
    FileShareARN: t.Intersect([FileShareARNSchema, t.Unknown()]),
    ForceDelete: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteFileShareInput', description: 'DeleteFileShareInput' },
)

export const DeleteGatewayOutputSchema = t.Object(
  { GatewayARN: t.Optional(GatewayARNSchema) },
  {
    example: { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    description: 'A JSON object containing the ID of the deleted gateway.',
  },
)

export const DeleteGatewayInputSchema = t.Object(
  { GatewayARN: GatewayARNSchema },
  {
    title: 'DeleteGatewayInput',
    description: 'A JSON object containing the ID of the gateway to delete.',
  },
)

export const DeleteSnapshotScheduleOutputSchema = t.Object(
  { VolumeARN: t.Optional(t.Intersect([VolumeARNSchema, t.Unknown()])) },
  {
    example: {
      VolumeARN:
        'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
    },
  },
)

export const DeleteSnapshotScheduleInputSchema = t.Object(
  { VolumeARN: t.Intersect([VolumeARNSchema, t.Unknown()]) },
  { title: 'DeleteSnapshotScheduleInput' },
)

export const DeleteTapeOutputSchema = t.Object(
  { TapeARN: t.Optional(t.Intersect([TapeARNSchema, t.Unknown()])) },
  {
    example: { TapeARN: 'arn:aws:storagegateway:us-east-1:204469490176:tape/TEST05A2A0' },
    description: 'DeleteTapeOutput',
  },
)

export const DeleteTapeInputSchema = t.Object(
  {
    GatewayARN: t.Intersect([GatewayARNSchema, t.Unknown()]),
    TapeARN: t.Intersect([TapeARNSchema, t.Unknown()]),
    BypassGovernanceRetention: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteTapeInput', description: 'DeleteTapeInput' },
)

export const DeleteTapeArchiveOutputSchema = t.Object(
  { TapeARN: t.Optional(t.Intersect([TapeARNSchema, t.Unknown()])) },
  {
    example: { TapeARN: 'arn:aws:storagegateway:us-east-1:204469490176:tape/TEST05A2A0' },
    description: 'DeleteTapeArchiveOutput',
  },
)

export const DeleteTapeArchiveInputSchema = t.Object(
  {
    TapeARN: t.Intersect([TapeARNSchema, t.Unknown()]),
    BypassGovernanceRetention: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DeleteTapeArchiveInput', description: 'DeleteTapeArchiveInput' },
)

export const DeleteTapePoolOutputSchema = t.Object({
  PoolARN: t.Optional(t.Intersect([PoolARNSchema, t.Unknown()])),
})

export const DeleteTapePoolInputSchema = t.Object(
  { PoolARN: t.Intersect([PoolARNSchema, t.Unknown()]) },
  { title: 'DeleteTapePoolInput' },
)

export const DeleteVolumeOutputSchema = t.Object(
  { VolumeARN: t.Optional(t.Intersect([VolumeARNSchema, t.Unknown()])) },
  {
    example: {
      VolumeARN:
        'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
    },
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the storage volume that was deleted.',
  },
)

export const DeleteVolumeInputSchema = t.Object(
  { VolumeARN: t.Intersect([VolumeARNSchema, t.Unknown()]) },
  {
    title: 'DeleteVolumeInput',
    description: 'A JSON object containing the <a>DeleteVolumeInput$VolumeARN</a> to delete.',
  },
)

export const AvailabilityMonitorTestStatusSchema = t.UnionEnum(['COMPLETE', 'FAILED', 'PENDING'], {
  default: undefined,
})

export const TimeSchema = t.Date()

export const DescribeAvailabilityMonitorTestOutputSchema = t.Object({
  GatewayARN: t.Optional(GatewayARNSchema),
  Status: t.Optional(t.Intersect([AvailabilityMonitorTestStatusSchema, t.Unknown()])),
  StartTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
})

export const DescribeAvailabilityMonitorTestInputSchema = t.Object(
  { GatewayARN: GatewayARNSchema },
  { title: 'DescribeAvailabilityMonitorTestInput' },
)

export const BandwidthUploadRateLimitSchema = t.Integer({
  minimum: 51200,
  maximum: 9007199254740991,
})

export const BandwidthDownloadRateLimitSchema = t.Integer({
  minimum: 102400,
  maximum: 9007199254740991,
})

export const DescribeBandwidthRateLimitOutputSchema = t.Object(
  {
    GatewayARN: t.Optional(GatewayARNSchema),
    AverageUploadRateLimitInBitsPerSec: t.Optional(
      t.Intersect([BandwidthUploadRateLimitSchema, t.Unknown()]),
    ),
    AverageDownloadRateLimitInBitsPerSec: t.Optional(
      t.Intersect([BandwidthDownloadRateLimitSchema, t.Unknown()]),
    ),
  },
  {
    example: {
      AverageDownloadRateLimitInBitsPerSec: 204800,
      AverageUploadRateLimitInBitsPerSec: 102400,
      GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B',
    },
    description: 'A JSON object containing the following fields:',
  },
)

export const DescribeBandwidthRateLimitInputSchema = t.Object(
  { GatewayARN: GatewayARNSchema },
  {
    title: 'DescribeBandwidthRateLimitInput',
    description: 'A JSON object containing the Amazon Resource Name (ARN) of the gateway.',
  },
)

export const HourOfDaySchema = t.Integer({ minimum: 0, maximum: 23 })

export const MinuteOfHourSchema = t.Integer({ minimum: 0, maximum: 59 })

export const DayOfWeekSchema = t.Integer({ minimum: 0, maximum: 6 })

export const DaysOfWeekSchema = t.Array(DayOfWeekSchema, { minItems: 1, maxItems: 7 })

export const BandwidthRateLimitIntervalSchema = t.Object(
  {
    StartHourOfDay: t.Intersect([HourOfDaySchema, t.Unknown()]),
    StartMinuteOfHour: t.Intersect([MinuteOfHourSchema, t.Unknown()]),
    EndHourOfDay: t.Intersect([HourOfDaySchema, t.Unknown()]),
    EndMinuteOfHour: t.Intersect([MinuteOfHourSchema, t.Unknown()]),
    DaysOfWeek: t.Intersect([DaysOfWeekSchema, t.Unknown()]),
    AverageUploadRateLimitInBitsPerSec: t.Optional(
      t.Intersect([BandwidthUploadRateLimitSchema, t.Unknown()]),
    ),
    AverageDownloadRateLimitInBitsPerSec: t.Optional(
      t.Intersect([BandwidthDownloadRateLimitSchema, t.Unknown()]),
    ),
  },
  {
    description:
      ' Describes a bandwidth rate limit interval for a gateway. A bandwidth rate limit schedule consists of one or more bandwidth rate limit intervals. A bandwidth rate limit interval defines a period of time on one or more days of the week, during which bandwidth rate limits are specified for uploading, downloading, or both. ',
  },
)

export const BandwidthRateLimitIntervalsSchema = t.Array(BandwidthRateLimitIntervalSchema, {
  minItems: 0,
  maxItems: 20,
})

export const DescribeBandwidthRateLimitScheduleOutputSchema = t.Object({
  GatewayARN: t.Optional(GatewayARNSchema),
  BandwidthRateLimitIntervals: t.Optional(
    t.Intersect([BandwidthRateLimitIntervalsSchema, t.Unknown()]),
  ),
})

export const DescribeBandwidthRateLimitScheduleInputSchema = t.Object(
  { GatewayARN: GatewayARNSchema },
  { title: 'DescribeBandwidthRateLimitScheduleInput' },
)

export const DoubleSchema = t.Number({ format: 'double' })

export const DescribeCacheOutputSchema = t.Object(
  {
    GatewayARN: t.Optional(GatewayARNSchema),
    DiskIds: t.Optional(t.Intersect([DiskIdsSchema, t.Unknown()])),
    CacheAllocatedInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    CacheUsedPercentage: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    CacheDirtyPercentage: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    CacheHitPercentage: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    CacheMissPercentage: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  {
    example: {
      CacheAllocatedInBytes: 2199023255552,
      CacheDirtyPercentage: 0.07,
      CacheHitPercentage: 99.68,
      CacheMissPercentage: 0.32,
      CacheUsedPercentage: 0.07,
      DiskIds: ['pci-0000:03:00.0-scsi-0:0:0:0', 'pci-0000:04:00.0-scsi-0:1:0:0'],
      GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B',
    },
  },
)

export const DescribeCacheInputSchema = t.Object(
  { GatewayARN: GatewayARNSchema },
  { title: 'DescribeCacheInput' },
)

export const VolumeIdSchema = t.String({ minLength: 12, maxLength: 30 })

export const VolumeTypeSchema = t.String({ minLength: 3, maxLength: 100 })

export const VolumeStatusSchema = t.String({ minLength: 3, maxLength: 50 })

export const VolumeAttachmentStatusSchema = t.String({ minLength: 3, maxLength: 50 })

export const DoubleObjectSchema = t.Number({ format: 'double' })

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const PositiveIntObjectSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const VolumeiSCSIAttributesSchema = t.Object(
  {
    TargetARN: t.Optional(t.Intersect([TargetARNSchema, t.Unknown()])),
    NetworkInterfaceId: t.Optional(t.Intersect([NetworkInterfaceIdSchema, t.Unknown()])),
    NetworkInterfacePort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    LunNumber: t.Optional(t.Intersect([PositiveIntObjectSchema, t.Unknown()])),
    ChapEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Lists iSCSI information about a volume.' },
)

export const CreatedDateSchema = t.Date()

export const VolumeUsedInBytesSchema = t.Integer({ maximum: 9007199254740991 })

export const CachediSCSIVolumeSchema = t.Object(
  {
    VolumeARN: t.Optional(t.Intersect([VolumeARNSchema, t.Unknown()])),
    VolumeId: t.Optional(t.Intersect([VolumeIdSchema, t.Unknown()])),
    VolumeType: t.Optional(t.Intersect([VolumeTypeSchema, t.Unknown()])),
    VolumeStatus: t.Optional(t.Intersect([VolumeStatusSchema, t.Unknown()])),
    VolumeAttachmentStatus: t.Optional(t.Intersect([VolumeAttachmentStatusSchema, t.Unknown()])),
    VolumeSizeInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    VolumeProgress: t.Optional(t.Intersect([DoubleObjectSchema, t.Unknown()])),
    SourceSnapshotId: t.Optional(t.Intersect([SnapshotIdSchema, t.Unknown()])),
    VolumeiSCSIAttributes: t.Optional(t.Intersect([VolumeiSCSIAttributesSchema, t.Unknown()])),
    CreatedDate: t.Optional(t.Intersect([CreatedDateSchema, t.Unknown()])),
    VolumeUsedInBytes: t.Optional(t.Intersect([VolumeUsedInBytesSchema, t.Unknown()])),
    KMSKey: t.Optional(KMSKeySchema),
    TargetName: t.Optional(t.Intersect([TargetNameSchema, t.Unknown()])),
  },
  { description: 'Describes an iSCSI cached volume.' },
)

export const CachediSCSIVolumesSchema = t.Array(CachediSCSIVolumeSchema)

export const DescribeCachediSCSIVolumesOutputSchema = t.Object(
  { CachediSCSIVolumes: t.Optional(t.Intersect([CachediSCSIVolumesSchema, t.Unknown()])) },
  {
    example: {
      CachediSCSIVolumes: [
        {
          VolumeARN:
            'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
          VolumeId: 'vol-1122AABB',
          VolumeSizeInBytes: 1099511627776,
          VolumeStatus: 'AVAILABLE',
          VolumeType: 'CACHED iSCSI',
          VolumeiSCSIAttributes: {
            ChapEnabled: true,
            LunNumber: 1,
            NetworkInterfaceId: '10.243.43.207',
            NetworkInterfacePort: 3260,
            TargetARN:
              'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume',
          },
        },
      ],
    },
    description: 'A JSON object containing the following fields:',
  },
)

export const VolumeARNsSchema = t.Array(VolumeARNSchema)

export const DescribeCachediSCSIVolumesInputSchema = t.Object(
  { VolumeARNs: t.Intersect([VolumeARNsSchema, t.Unknown()]) },
  { title: 'DescribeCachediSCSIVolumesInput' },
)

export const ChapSecretSchema = t.String({ minLength: 1, maxLength: 100 })

export const ChapInfoSchema = t.Object(
  {
    TargetARN: t.Optional(t.Intersect([TargetARNSchema, t.Unknown()])),
    SecretToAuthenticateInitiator: t.Optional(t.Intersect([ChapSecretSchema, t.Unknown()])),
    InitiatorName: t.Optional(t.Intersect([IqnNameSchema, t.Unknown()])),
    SecretToAuthenticateTarget: t.Optional(t.Intersect([ChapSecretSchema, t.Unknown()])),
  },
  {
    description:
      'Describes Challenge-Handshake Authentication Protocol (CHAP) information that supports authentication between your gateway and iSCSI initiators.',
  },
)

export const ChapCredentialsSchema = t.Array(ChapInfoSchema)

export const DescribeChapCredentialsOutputSchema = t.Object(
  { ChapCredentials: t.Optional(t.Intersect([ChapCredentialsSchema, t.Unknown()])) },
  {
    example: {
      ChapCredentials: [
        {
          InitiatorName: 'iqn.1991-05.com.microsoft:computername.domain.example.com',
          SecretToAuthenticateInitiator: '111111111111',
          SecretToAuthenticateTarget: '222222222222',
          TargetARN:
            'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume',
        },
      ],
    },
    description: 'A JSON object containing the following fields:',
  },
)

export const DescribeChapCredentialsInputSchema = t.Object(
  { TargetARN: t.Intersect([TargetARNSchema, t.Unknown()]) },
  {
    title: 'DescribeChapCredentialsInput',
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the iSCSI volume target.',
  },
)

export const FileSystemAssociationStatusSchema = t.String({ minLength: 3, maxLength: 50 })

export const FileSystemAssociationSyncErrorCodeSchema = t.String()

export const FileSystemAssociationStatusDetailSchema = t.Object(
  { ErrorCode: t.Optional(t.Intersect([FileSystemAssociationSyncErrorCodeSchema, t.Unknown()])) },
  { description: 'Detailed information on file system association status.' },
)

export const FileSystemAssociationStatusDetailsSchema = t.Array(
  FileSystemAssociationStatusDetailSchema,
)

export const FileSystemAssociationInfoSchema = t.Object(
  {
    FileSystemAssociationARN: t.Optional(
      t.Intersect([FileSystemAssociationARNSchema, t.Unknown()]),
    ),
    LocationARN: t.Optional(t.Intersect([FileSystemLocationARNSchema, t.Unknown()])),
    FileSystemAssociationStatus: t.Optional(
      t.Intersect([FileSystemAssociationStatusSchema, t.Unknown()]),
    ),
    AuditDestinationARN: t.Optional(t.Intersect([AuditDestinationARNSchema, t.Unknown()])),
    GatewayARN: t.Optional(GatewayARNSchema),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    CacheAttributes: t.Optional(CacheAttributesSchema),
    EndpointNetworkConfiguration: t.Optional(
      t.Intersect([EndpointNetworkConfigurationSchema, t.Unknown()]),
    ),
    FileSystemAssociationStatusDetails: t.Optional(
      t.Intersect([FileSystemAssociationStatusDetailsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Describes the object returned by <code>DescribeFileSystemAssociations</code> that describes a created file system association.',
  },
)

export const FileSystemAssociationInfoListSchema = t.Array(FileSystemAssociationInfoSchema)

export const DescribeFileSystemAssociationsOutputSchema = t.Object({
  FileSystemAssociationInfoList: t.Optional(
    t.Intersect([FileSystemAssociationInfoListSchema, t.Unknown()]),
  ),
})

export const FileSystemAssociationARNListSchema = t.Array(FileSystemAssociationARNSchema, {
  minItems: 1,
  maxItems: 10,
})

export const DescribeFileSystemAssociationsInputSchema = t.Object(
  { FileSystemAssociationARNList: t.Intersect([FileSystemAssociationARNListSchema, t.Unknown()]) },
  { title: 'DescribeFileSystemAssociationsInput' },
)

export const GatewayIdSchema = t.String({ minLength: 12, maxLength: 30 })

export const GatewayStateSchema = t.String({ minLength: 2, maxLength: 25 })

export const NetworkInterfaceSchema = t.Object(
  {
    Ipv4Address: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MacAddress: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Ipv6Address: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: "Describes a gateway's network interface." },
)

export const GatewayNetworkInterfacesSchema = t.Array(NetworkInterfaceSchema)

export const NextUpdateAvailabilityDateSchema = t.String({ minLength: 1, maxLength: 25 })

export const LastSoftwareUpdateSchema = t.String({ minLength: 1, maxLength: 25 })

export const Ec2InstanceIdSchema = t.String()

export const Ec2InstanceRegionSchema = t.String()

export const CloudWatchLogGroupARNSchema = t.String({ maxLength: 562 })

export const HostEnvironmentSchema = t.UnionEnum(
  ['VMWARE', 'HYPER-V', 'EC2', 'KVM', 'OTHER', 'SNOWBALL'],
  { default: undefined },
)

export const EndpointTypeSchema = t.String({ minLength: 4, maxLength: 8 })

export const SoftwareUpdatesEndDateSchema = t.String({ minLength: 1, maxLength: 25 })

export const DeprecationDateSchema = t.String({ minLength: 1, maxLength: 25 })

export const GatewayCapacitySchema = t.UnionEnum(['Small', 'Medium', 'Large'], {
  default: undefined,
})

export const SupportedGatewayCapacitiesSchema = t.Array(GatewayCapacitySchema)

export const HostEnvironmentIdSchema = t.String({ minLength: 1, maxLength: 1024 })

export const DescribeGatewayInformationOutputSchema = t.Object(
  {
    GatewayARN: t.Optional(GatewayARNSchema),
    GatewayId: t.Optional(t.Intersect([GatewayIdSchema, t.Unknown()])),
    GatewayName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    GatewayTimezone: t.Optional(t.Intersect([GatewayTimezoneSchema, t.Unknown()])),
    GatewayState: t.Optional(t.Intersect([GatewayStateSchema, t.Unknown()])),
    GatewayNetworkInterfaces: t.Optional(
      t.Intersect([GatewayNetworkInterfacesSchema, t.Unknown()]),
    ),
    GatewayType: t.Optional(t.Intersect([GatewayTypeSchema, t.Unknown()])),
    NextUpdateAvailabilityDate: t.Optional(
      t.Intersect([NextUpdateAvailabilityDateSchema, t.Unknown()]),
    ),
    LastSoftwareUpdate: t.Optional(t.Intersect([LastSoftwareUpdateSchema, t.Unknown()])),
    Ec2InstanceId: t.Optional(t.Intersect([Ec2InstanceIdSchema, t.Unknown()])),
    Ec2InstanceRegion: t.Optional(t.Intersect([Ec2InstanceRegionSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    VPCEndpoint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CloudWatchLogGroupARN: t.Optional(t.Intersect([CloudWatchLogGroupARNSchema, t.Unknown()])),
    HostEnvironment: t.Optional(t.Intersect([HostEnvironmentSchema, t.Unknown()])),
    EndpointType: t.Optional(t.Intersect([EndpointTypeSchema, t.Unknown()])),
    SoftwareUpdatesEndDate: t.Optional(t.Intersect([SoftwareUpdatesEndDateSchema, t.Unknown()])),
    DeprecationDate: t.Optional(t.Intersect([DeprecationDateSchema, t.Unknown()])),
    GatewayCapacity: t.Optional(t.Intersect([GatewayCapacitySchema, t.Unknown()])),
    SupportedGatewayCapacities: t.Optional(
      t.Intersect([SupportedGatewayCapacitiesSchema, t.Unknown()]),
    ),
    HostEnvironmentId: t.Optional(t.Intersect([HostEnvironmentIdSchema, t.Unknown()])),
  },
  {
    example: {
      GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B',
      GatewayId: 'sgw-AABB1122',
      GatewayName: 'My_Gateway',
      GatewayNetworkInterfaces: [{ Ipv4Address: '10.35.69.216' }],
      GatewayState: 'STATE_RUNNING',
      GatewayTimezone: 'GMT-8:00',
      GatewayType: 'STORED',
      LastSoftwareUpdate: '2016-01-02T16:00:00',
      NextUpdateAvailabilityDate: '2017-01-02T16:00:00',
    },
    description: 'A JSON object containing the following fields:',
  },
)

export const DescribeGatewayInformationInputSchema = t.Object(
  { GatewayARN: GatewayARNSchema },
  {
    title: 'DescribeGatewayInformationInput',
    description: 'A JSON object containing the ID of the gateway.',
  },
)

export const DayOfMonthSchema = t.Integer({ minimum: 1, maximum: 28 })

export const DescribeMaintenanceStartTimeOutputSchema = t.Object(
  {
    GatewayARN: t.Optional(GatewayARNSchema),
    HourOfDay: t.Optional(t.Intersect([HourOfDaySchema, t.Unknown()])),
    MinuteOfHour: t.Optional(t.Intersect([MinuteOfHourSchema, t.Unknown()])),
    DayOfWeek: t.Optional(t.Intersect([DayOfWeekSchema, t.Unknown()])),
    DayOfMonth: t.Optional(t.Intersect([DayOfMonthSchema, t.Unknown()])),
    Timezone: t.Optional(t.Intersect([GatewayTimezoneSchema, t.Unknown()])),
  },
  {
    example: {
      DayOfWeek: 2,
      GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B',
      HourOfDay: 15,
      MinuteOfHour: 35,
      Timezone: 'GMT+7:00',
    },
    description:
      '<p>A JSON object containing the following fields:</p> <ul> <li> <p> <a>DescribeMaintenanceStartTimeOutput$DayOfMonth</a> </p> </li> <li> <p> <a>DescribeMaintenanceStartTimeOutput$DayOfWeek</a> </p> </li> <li> <p> <a>DescribeMaintenanceStartTimeOutput$HourOfDay</a> </p> </li> <li> <p> <a>DescribeMaintenanceStartTimeOutput$MinuteOfHour</a> </p> </li> <li> <p> <a>DescribeMaintenanceStartTimeOutput$Timezone</a> </p> </li> </ul>',
  },
)

export const DescribeMaintenanceStartTimeInputSchema = t.Object(
  { GatewayARN: GatewayARNSchema },
  {
    title: 'DescribeMaintenanceStartTimeInput',
    description: 'A JSON object containing the Amazon Resource Name (ARN) of the gateway.',
  },
)

export const FileShareIdSchema = t.String({
  minLength: 12,
  maxLength: 30,
  description: 'The ID of the file share.',
})

export const FileShareStatusSchema = t.String({
  minLength: 3,
  maxLength: 50,
  description:
    '<p>The status of the file share.</p> <p>Valid Values: <code>CREATING</code> | <code>UPDATING</code> | <code>AVAILABLE</code> | <code>DELETING</code> </p>',
})

export const PathSchema = t.String({
  description: 'The file share path used by the NFS client to identify the mount point.',
})

export const NFSFileShareInfoSchema = t.Object(
  {
    NFSFileShareDefaults: t.Optional(NFSFileShareDefaultsSchema),
    FileShareARN: t.Optional(FileShareARNSchema),
    FileShareId: t.Optional(FileShareIdSchema),
    FileShareStatus: t.Optional(FileShareStatusSchema),
    GatewayARN: t.Optional(GatewayARNSchema),
    KMSEncrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    KMSKey: t.Optional(KMSKeySchema),
    Path: t.Optional(PathSchema),
    Role: t.Optional(RoleSchema),
    LocationARN: t.Optional(LocationARNSchema),
    DefaultStorageClass: t.Optional(t.Intersect([StorageClassSchema, t.Unknown()])),
    ObjectACL: t.Optional(ObjectACLSchema),
    ClientList: t.Optional(FileShareClientListSchema),
    Squash: t.Optional(SquashSchema),
    ReadOnly: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    GuessMIMETypeEnabled: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    RequesterPays: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    FileShareName: t.Optional(t.Intersect([FileShareNameSchema, t.Unknown()])),
    CacheAttributes: t.Optional(t.Intersect([CacheAttributesSchema, t.Unknown()])),
    NotificationPolicy: t.Optional(t.Intersect([NotificationPolicySchema, t.Unknown()])),
    VPCEndpointDNSName: t.Optional(t.Intersect([DNSHostNameSchema, t.Unknown()])),
    BucketRegion: t.Optional(t.Intersect([RegionIdSchema, t.Unknown()])),
    AuditDestinationARN: t.Optional(t.Intersect([AuditDestinationARNSchema, t.Unknown()])),
  },
  {
    description:
      'The Unix file permissions and ownership information assigned, by default, to native S3 objects when an S3 File Gateway discovers them in S3 buckets. This operation is only supported in S3 File Gateways.',
  },
)

export const NFSFileShareInfoListSchema = t.Array(NFSFileShareInfoSchema)

export const DescribeNFSFileSharesOutputSchema = t.Object(
  { NFSFileShareInfoList: t.Optional(t.Intersect([NFSFileShareInfoListSchema, t.Unknown()])) },
  { description: 'DescribeNFSFileSharesOutput' },
)

export const FileShareARNListSchema = t.Array(FileShareARNSchema, { minItems: 1, maxItems: 10 })

export const DescribeNFSFileSharesInputSchema = t.Object(
  { FileShareARNList: t.Intersect([FileShareARNListSchema, t.Unknown()]) },
  { title: 'DescribeNFSFileSharesInput', description: 'DescribeNFSFileSharesInput' },
)

export const SMBFileShareInfoSchema = t.Object(
  {
    FileShareARN: t.Optional(FileShareARNSchema),
    FileShareId: t.Optional(FileShareIdSchema),
    FileShareStatus: t.Optional(FileShareStatusSchema),
    GatewayARN: t.Optional(GatewayARNSchema),
    KMSEncrypted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    KMSKey: t.Optional(KMSKeySchema),
    Path: t.Optional(t.Intersect([PathSchema, t.Unknown()])),
    Role: t.Optional(RoleSchema),
    LocationARN: t.Optional(LocationARNSchema),
    DefaultStorageClass: t.Optional(t.Intersect([StorageClassSchema, t.Unknown()])),
    ObjectACL: t.Optional(ObjectACLSchema),
    ReadOnly: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    GuessMIMETypeEnabled: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    RequesterPays: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    SMBACLEnabled: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    AccessBasedEnumeration: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    AdminUserList: t.Optional(t.Intersect([UserListSchema, t.Unknown()])),
    ValidUserList: t.Optional(t.Intersect([UserListSchema, t.Unknown()])),
    InvalidUserList: t.Optional(t.Intersect([UserListSchema, t.Unknown()])),
    AuditDestinationARN: t.Optional(t.Intersect([AuditDestinationARNSchema, t.Unknown()])),
    Authentication: t.Optional(AuthenticationSchema),
    CaseSensitivity: t.Optional(t.Intersect([CaseSensitivitySchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    FileShareName: t.Optional(t.Intersect([FileShareNameSchema, t.Unknown()])),
    CacheAttributes: t.Optional(t.Intersect([CacheAttributesSchema, t.Unknown()])),
    NotificationPolicy: t.Optional(t.Intersect([NotificationPolicySchema, t.Unknown()])),
    VPCEndpointDNSName: t.Optional(t.Intersect([DNSHostNameSchema, t.Unknown()])),
    BucketRegion: t.Optional(t.Intersect([RegionIdSchema, t.Unknown()])),
    OplocksEnabled: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
  },
  {
    description:
      'The Windows file permissions and ownership information assigned, by default, to native S3 objects when S3 File Gateway discovers them in S3 buckets. This operation is only supported for S3 File Gateways.',
  },
)

export const SMBFileShareInfoListSchema = t.Array(SMBFileShareInfoSchema)

export const DescribeSMBFileSharesOutputSchema = t.Object(
  { SMBFileShareInfoList: t.Optional(t.Intersect([SMBFileShareInfoListSchema, t.Unknown()])) },
  { description: 'DescribeSMBFileSharesOutput' },
)

export const DescribeSMBFileSharesInputSchema = t.Object(
  { FileShareARNList: t.Intersect([FileShareARNListSchema, t.Unknown()]) },
  { title: 'DescribeSMBFileSharesInput', description: 'DescribeSMBFileSharesInput' },
)

export const DomainNameSchema = t.String({
  pattern: '^([a-zA-Z0-9]+[\\\\.-])+([a-zA-Z0-9])+$',
  minLength: 1,
  maxLength: 1024,
})

export const ActiveDirectoryStatusSchema = t.UnionEnum(
  ['ACCESS_DENIED', 'DETACHED', 'JOINED', 'JOINING', 'NETWORK_ERROR', 'TIMEOUT', 'UNKNOWN_ERROR'],
  { default: undefined },
)

export const SMBSecurityStrategySchema = t.UnionEnum(
  ['ClientSpecified', 'MandatorySigning', 'MandatoryEncryption'],
  { default: undefined },
)

export const SMBLocalGroupsSchema = t.Object(
  { GatewayAdmins: t.Optional(t.Intersect([UserListSchema, t.Unknown()])) },
  {
    description:
      'A list of Active Directory users and groups that have special permissions for SMB file shares on the gateway.',
  },
)

export const DescribeSMBSettingsOutputSchema = t.Object({
  GatewayARN: t.Optional(GatewayARNSchema),
  DomainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
  ActiveDirectoryStatus: t.Optional(t.Intersect([ActiveDirectoryStatusSchema, t.Unknown()])),
  SMBGuestPasswordSet: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
  SMBSecurityStrategy: t.Optional(t.Intersect([SMBSecurityStrategySchema, t.Unknown()])),
  FileSharesVisible: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
  SMBLocalGroups: t.Optional(t.Intersect([SMBLocalGroupsSchema, t.Unknown()])),
})

export const DescribeSMBSettingsInputSchema = t.Object(
  { GatewayARN: GatewayARNSchema },
  { title: 'DescribeSMBSettingsInput' },
)

export const RecurrenceInHoursSchema = t.Integer({ minimum: 1, maximum: 24 })

export const DescriptionSchema = t.String({ minLength: 1, maxLength: 255 })

export const DescribeSnapshotScheduleOutputSchema = t.Object(
  {
    VolumeARN: t.Optional(t.Intersect([VolumeARNSchema, t.Unknown()])),
    StartAt: t.Optional(t.Intersect([HourOfDaySchema, t.Unknown()])),
    RecurrenceInHours: t.Optional(t.Intersect([RecurrenceInHoursSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Timezone: t.Optional(t.Intersect([GatewayTimezoneSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  {
    example: {
      Description: 'sgw-AABB1122:vol-AABB1122:Schedule',
      RecurrenceInHours: 24,
      StartAt: 6,
      Timezone: 'GMT+7:00',
      VolumeARN:
        'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
    },
  },
)

export const DescribeSnapshotScheduleInputSchema = t.Object(
  { VolumeARN: t.Intersect([VolumeARNSchema, t.Unknown()]) },
  {
    title: 'DescribeSnapshotScheduleInput',
    description:
      'A JSON object containing the <a>DescribeSnapshotScheduleInput$VolumeARN</a> of the volume.',
  },
)

export const StorediSCSIVolumeSchema = t.Object(
  {
    VolumeARN: t.Optional(t.Intersect([VolumeARNSchema, t.Unknown()])),
    VolumeId: t.Optional(t.Intersect([VolumeIdSchema, t.Unknown()])),
    VolumeType: t.Optional(t.Intersect([VolumeTypeSchema, t.Unknown()])),
    VolumeStatus: t.Optional(t.Intersect([VolumeStatusSchema, t.Unknown()])),
    VolumeAttachmentStatus: t.Optional(t.Intersect([VolumeAttachmentStatusSchema, t.Unknown()])),
    VolumeSizeInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    VolumeProgress: t.Optional(t.Intersect([DoubleObjectSchema, t.Unknown()])),
    VolumeDiskId: t.Optional(t.Intersect([DiskIdSchema, t.Unknown()])),
    SourceSnapshotId: t.Optional(t.Intersect([SnapshotIdSchema, t.Unknown()])),
    PreservedExistingData: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    VolumeiSCSIAttributes: t.Optional(t.Intersect([VolumeiSCSIAttributesSchema, t.Unknown()])),
    CreatedDate: t.Optional(t.Intersect([CreatedDateSchema, t.Unknown()])),
    VolumeUsedInBytes: t.Optional(t.Intersect([VolumeUsedInBytesSchema, t.Unknown()])),
    KMSKey: t.Optional(KMSKeySchema),
    TargetName: t.Optional(t.Intersect([TargetNameSchema, t.Unknown()])),
  },
  { description: 'Describes an iSCSI stored volume.' },
)

export const StorediSCSIVolumesSchema = t.Array(StorediSCSIVolumeSchema)

export const DescribeStorediSCSIVolumesOutputSchema = t.Object(
  { StorediSCSIVolumes: t.Optional(t.Intersect([StorediSCSIVolumesSchema, t.Unknown()])) },
  {
    example: {
      StorediSCSIVolumes: [
        {
          PreservedExistingData: false,
          VolumeARN:
            'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
          VolumeDiskId: 'pci-0000:03:00.0-scsi-0:0:0:0',
          VolumeId: 'vol-1122AABB',
          VolumeProgress: 23.7,
          VolumeSizeInBytes: 1099511627776,
          VolumeStatus: 'BOOTSTRAPPING',
          VolumeiSCSIAttributes: {
            ChapEnabled: true,
            NetworkInterfaceId: '10.243.43.207',
            NetworkInterfacePort: 3260,
            TargetARN:
              'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume',
          },
        },
      ],
    },
  },
)

export const DescribeStorediSCSIVolumesInputSchema = t.Object(
  { VolumeARNs: t.Intersect([VolumeARNsSchema, t.Unknown()]) },
  {
    title: 'DescribeStorediSCSIVolumesInput',
    description:
      'A JSON object containing a list of <a>DescribeStorediSCSIVolumesInput$VolumeARNs</a>.',
  },
)

export const TapeArchiveStatusSchema = t.String()

export const TapeUsageSchema = t.Integer({ maximum: 9007199254740991 })

export const TapeArchiveSchema = t.Object(
  {
    TapeARN: t.Optional(t.Intersect([TapeARNSchema, t.Unknown()])),
    TapeBarcode: t.Optional(t.Intersect([TapeBarcodeSchema, t.Unknown()])),
    TapeCreatedDate: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    TapeSizeInBytes: t.Optional(t.Intersect([TapeSizeSchema, t.Unknown()])),
    CompletionTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    RetrievedTo: t.Optional(t.Intersect([GatewayARNSchema, t.Unknown()])),
    TapeStatus: t.Optional(t.Intersect([TapeArchiveStatusSchema, t.Unknown()])),
    TapeUsedInBytes: t.Optional(t.Intersect([TapeUsageSchema, t.Unknown()])),
    KMSKey: t.Optional(KMSKeySchema),
    PoolId: t.Optional(t.Intersect([PoolIdSchema, t.Unknown()])),
    Worm: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RetentionStartDate: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    PoolEntryDate: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
  },
  { description: 'Represents a virtual tape that is archived in the virtual tape shelf (VTS).' },
)

export const TapeArchivesSchema = t.Array(TapeArchiveSchema)

export const MarkerSchema = t.String({ minLength: 1, maxLength: 1000 })

export const DescribeTapeArchivesOutputSchema = t.Object(
  {
    TapeArchives: t.Optional(t.Intersect([TapeArchivesSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  {
    example: {
      Marker: '1',
      TapeArchives: [
        {
          CompletionTime: '2016-12-16T13:50Z',
          TapeARN: 'arn:aws:storagegateway:us-east-1:999999999:tape/AM08A1AD',
          TapeBarcode: 'AM08A1AD',
          TapeSizeInBytes: 107374182400,
          TapeStatus: 'ARCHIVED',
        },
        {
          CompletionTime: '2016-12-16T13:59Z',
          TapeARN: 'arn:aws:storagegateway:us-east-1:999999999:tape/AMZN01A2A4',
          TapeBarcode: 'AMZN01A2A4',
          TapeSizeInBytes: 429496729600,
          TapeStatus: 'ARCHIVED',
        },
      ],
    },
    description: 'DescribeTapeArchivesOutput',
  },
)

export const DescribeTapeArchivesInputSchema = t.Object(
  {
    TapeARNs: t.Optional(t.Intersect([TapeARNsSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PositiveIntObjectSchema, t.Unknown()])),
  },
  { title: 'DescribeTapeArchivesInput', description: 'DescribeTapeArchivesInput' },
)

export const TapeRecoveryPointStatusSchema = t.String()

export const TapeRecoveryPointInfoSchema = t.Object(
  {
    TapeARN: t.Optional(t.Intersect([TapeARNSchema, t.Unknown()])),
    TapeRecoveryPointTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    TapeSizeInBytes: t.Optional(t.Intersect([TapeSizeSchema, t.Unknown()])),
    TapeStatus: t.Optional(t.Intersect([TapeRecoveryPointStatusSchema, t.Unknown()])),
  },
  { description: 'Describes a recovery point.' },
)

export const TapeRecoveryPointInfosSchema = t.Array(TapeRecoveryPointInfoSchema)

export const DescribeTapeRecoveryPointsOutputSchema = t.Object(
  {
    GatewayARN: t.Optional(GatewayARNSchema),
    TapeRecoveryPointInfos: t.Optional(t.Intersect([TapeRecoveryPointInfosSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  {
    example: {
      GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B',
      Marker: '1',
      TapeRecoveryPointInfos: [
        {
          TapeARN: 'arn:aws:storagegateway:us-east-1:999999999:tape/AMZN01A2A4',
          TapeRecoveryPointTime: '2016-12-16T13:50Z',
          TapeSizeInBytes: 1471550497,
          TapeStatus: 'AVAILABLE',
        },
      ],
    },
    description: 'DescribeTapeRecoveryPointsOutput',
  },
)

export const DescribeTapeRecoveryPointsInputSchema = t.Object(
  {
    GatewayARN: GatewayARNSchema,
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PositiveIntObjectSchema, t.Unknown()])),
  },
  { title: 'DescribeTapeRecoveryPointsInput', description: 'DescribeTapeRecoveryPointsInput' },
)

export const TapeStatusSchema = t.String()

export const VTLDeviceARNSchema = t.String({ minLength: 50, maxLength: 500 })

export const TapeSchema = t.Object(
  {
    TapeARN: t.Optional(t.Intersect([TapeARNSchema, t.Unknown()])),
    TapeBarcode: t.Optional(t.Intersect([TapeBarcodeSchema, t.Unknown()])),
    TapeCreatedDate: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    TapeSizeInBytes: t.Optional(t.Intersect([TapeSizeSchema, t.Unknown()])),
    TapeStatus: t.Optional(t.Intersect([TapeStatusSchema, t.Unknown()])),
    VTLDevice: t.Optional(t.Intersect([VTLDeviceARNSchema, t.Unknown()])),
    Progress: t.Optional(t.Intersect([DoubleObjectSchema, t.Unknown()])),
    TapeUsedInBytes: t.Optional(t.Intersect([TapeUsageSchema, t.Unknown()])),
    KMSKey: t.Optional(KMSKeySchema),
    PoolId: t.Optional(t.Intersect([PoolIdSchema, t.Unknown()])),
    Worm: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RetentionStartDate: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    PoolEntryDate: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
  },
  { description: 'Describes a virtual tape object.' },
)

export const TapesSchema = t.Array(TapeSchema)

export const DescribeTapesOutputSchema = t.Object(
  {
    Tapes: t.Optional(t.Intersect([TapesSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  {
    example: {
      Marker: '1',
      Tapes: [
        {
          TapeARN: 'arn:aws:storagegateway:us-east-1:999999999999:tape/TEST04A2A1',
          TapeBarcode: 'TEST04A2A1',
          TapeSizeInBytes: 107374182400,
          TapeStatus: 'AVAILABLE',
        },
        {
          TapeARN: 'arn:aws:storagegateway:us-east-1:999999999999:tape/TEST05A2A0',
          TapeBarcode: 'TEST05A2A0',
          TapeSizeInBytes: 107374182400,
          TapeStatus: 'AVAILABLE',
        },
      ],
    },
    description: 'DescribeTapesOutput',
  },
)

export const DescribeTapesInputSchema = t.Object(
  {
    GatewayARN: GatewayARNSchema,
    TapeARNs: t.Optional(t.Intersect([TapeARNsSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PositiveIntObjectSchema, t.Unknown()])),
  },
  { title: 'DescribeTapesInput', description: 'DescribeTapesInput' },
)

export const DescribeUploadBufferOutputSchema = t.Object(
  {
    GatewayARN: t.Optional(GatewayARNSchema),
    DiskIds: t.Optional(t.Intersect([DiskIdsSchema, t.Unknown()])),
    UploadBufferUsedInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    UploadBufferAllocatedInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    example: {
      DiskIds: ['pci-0000:03:00.0-scsi-0:0:0:0', 'pci-0000:04:00.0-scsi-0:1:0:0'],
      GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B',
      UploadBufferAllocatedInBytes: 161061273600,
      UploadBufferUsedInBytes: 0,
    },
  },
)

export const DescribeUploadBufferInputSchema = t.Object(
  { GatewayARN: GatewayARNSchema },
  { title: 'DescribeUploadBufferInput' },
)

export const VTLDeviceTypeSchema = t.String()

export const VTLDeviceVendorSchema = t.String()

export const VTLDeviceProductIdentifierSchema = t.String()

export const DeviceiSCSIAttributesSchema = t.Object(
  {
    TargetARN: t.Optional(t.Intersect([TargetARNSchema, t.Unknown()])),
    NetworkInterfaceId: t.Optional(t.Intersect([NetworkInterfaceIdSchema, t.Unknown()])),
    NetworkInterfacePort: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ChapEnabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Lists iSCSI information about a VTL device.' },
)

export const VTLDeviceSchema = t.Object(
  {
    VTLDeviceARN: t.Optional(t.Intersect([VTLDeviceARNSchema, t.Unknown()])),
    VTLDeviceType: t.Optional(t.Intersect([VTLDeviceTypeSchema, t.Unknown()])),
    VTLDeviceVendor: t.Optional(t.Intersect([VTLDeviceVendorSchema, t.Unknown()])),
    VTLDeviceProductIdentifier: t.Optional(
      t.Intersect([VTLDeviceProductIdentifierSchema, t.Unknown()]),
    ),
    DeviceiSCSIAttributes: t.Optional(t.Intersect([DeviceiSCSIAttributesSchema, t.Unknown()])),
  },
  { description: 'Represents a device object associated with a tape gateway.' },
)

export const VTLDevicesSchema = t.Array(VTLDeviceSchema)

export const DescribeVTLDevicesOutputSchema = t.Object(
  {
    GatewayARN: t.Optional(GatewayARNSchema),
    VTLDevices: t.Optional(t.Intersect([VTLDevicesSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  {
    example: {
      GatewayARN: 'arn:aws:storagegateway:us-east-1:999999999999:gateway/sgw-12A3456B',
      Marker: '1',
      VTLDevices: [
        {
          DeviceiSCSIAttributes: {
            ChapEnabled: false,
            NetworkInterfaceId: '10.243.43.207',
            NetworkInterfacePort: 3260,
            TargetARN:
              'arn:aws:storagegateway:us-east-1:999999999999:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:sgw-1fad4876-mediachanger',
          },
          VTLDeviceARN:
            'arn:aws:storagegateway:us-east-1:999999999999:gateway/sgw-12A3456B/device/AMZN_SGW-1FAD4876_MEDIACHANGER_00001',
          VTLDeviceProductIdentifier: 'L700',
          VTLDeviceType: 'Medium Changer',
          VTLDeviceVendor: 'STK',
        },
        {
          DeviceiSCSIAttributes: {
            ChapEnabled: false,
            NetworkInterfaceId: '10.243.43.209',
            NetworkInterfacePort: 3260,
            TargetARN:
              'arn:aws:storagegateway:us-east-1:999999999999:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:sgw-1fad4876-tapedrive-01',
          },
          VTLDeviceARN:
            'arn:aws:storagegateway:us-east-1:999999999999:gateway/sgw-12A3456B/device/AMZN_SGW-1FAD4876_TAPEDRIVE_00001',
          VTLDeviceProductIdentifier: 'ULT3580-TD5',
          VTLDeviceType: 'Tape Drive',
          VTLDeviceVendor: 'IBM',
        },
        {
          DeviceiSCSIAttributes: {
            ChapEnabled: false,
            NetworkInterfaceId: '10.243.43.209',
            NetworkInterfacePort: 3260,
            TargetARN:
              'arn:aws:storagegateway:us-east-1:999999999999:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:sgw-1fad4876-tapedrive-02',
          },
          VTLDeviceARN:
            'arn:aws:storagegateway:us-east-1:999999999999:gateway/sgw-12A3456B/device/AMZN_SGW-1FAD4876_TAPEDRIVE_00002',
          VTLDeviceProductIdentifier: 'ULT3580-TD5',
          VTLDeviceType: 'Tape Drive',
          VTLDeviceVendor: 'IBM',
        },
      ],
    },
    description: 'DescribeVTLDevicesOutput',
  },
)

export const VTLDeviceARNsSchema = t.Array(VTLDeviceARNSchema)

export const DescribeVTLDevicesInputSchema = t.Object(
  {
    GatewayARN: GatewayARNSchema,
    VTLDeviceARNs: t.Optional(t.Intersect([VTLDeviceARNsSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PositiveIntObjectSchema, t.Unknown()])),
  },
  { title: 'DescribeVTLDevicesInput', description: 'DescribeVTLDevicesInput' },
)

export const DescribeWorkingStorageOutputSchema = t.Object(
  {
    GatewayARN: t.Optional(GatewayARNSchema),
    DiskIds: t.Optional(t.Intersect([DiskIdsSchema, t.Unknown()])),
    WorkingStorageUsedInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    WorkingStorageAllocatedInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    example: {
      DiskIds: ['pci-0000:03:00.0-scsi-0:0:0:0', 'pci-0000:03:00.0-scsi-0:0:1:0'],
      GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B',
      WorkingStorageAllocatedInBytes: 2199023255552,
      WorkingStorageUsedInBytes: 789207040,
    },
    description: 'A JSON object containing the following fields:',
  },
)

export const DescribeWorkingStorageInputSchema = t.Object(
  { GatewayARN: GatewayARNSchema },
  {
    title: 'DescribeWorkingStorageInput',
    description: 'A JSON object containing the Amazon Resource Name (ARN) of the gateway.',
  },
)

export const DetachVolumeOutputSchema = t.Object(
  { VolumeARN: t.Optional(t.Intersect([VolumeARNSchema, t.Unknown()])) },
  { description: 'AttachVolumeOutput' },
)

export const DetachVolumeInputSchema = t.Object(
  {
    VolumeARN: t.Intersect([VolumeARNSchema, t.Unknown()]),
    ForceDetach: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
  },
  { title: 'DetachVolumeInput', description: 'AttachVolumeInput' },
)

export const DisableGatewayOutputSchema = t.Object(
  { GatewayARN: t.Optional(t.Intersect([GatewayARNSchema, t.Unknown()])) },
  {
    example: { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    description: 'DisableGatewayOutput',
  },
)

export const DisableGatewayInputSchema = t.Object(
  { GatewayARN: GatewayARNSchema },
  { title: 'DisableGatewayInput', description: 'DisableGatewayInput' },
)

export const DisassociateFileSystemOutputSchema = t.Object({
  FileSystemAssociationARN: t.Optional(t.Intersect([FileSystemAssociationARNSchema, t.Unknown()])),
})

export const DisassociateFileSystemInputSchema = t.Object(
  {
    FileSystemAssociationARN: t.Intersect([FileSystemAssociationARNSchema, t.Unknown()]),
    ForceDelete: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'DisassociateFileSystemInput' },
)

export const JoinDomainOutputSchema = t.Object(
  {
    GatewayARN: t.Optional(t.Intersect([GatewayARNSchema, t.Unknown()])),
    ActiveDirectoryStatus: t.Optional(t.Intersect([ActiveDirectoryStatusSchema, t.Unknown()])),
  },
  { description: 'JoinDomainOutput' },
)

export const OrganizationalUnitSchema = t.String({ minLength: 1, maxLength: 1024 })

export const HostSchema = t.String({
  pattern: '^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])(:(\\d+))?$',
  minLength: 6,
  maxLength: 1024,
})

export const HostsSchema = t.Array(HostSchema)

export const TimeoutInSecondsSchema = t.Integer({ minimum: 0, maximum: 3600 })

export const JoinDomainInputSchema = t.Object(
  {
    GatewayARN: t.Intersect([GatewayARNSchema, t.Unknown()]),
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    OrganizationalUnit: t.Optional(t.Intersect([OrganizationalUnitSchema, t.Unknown()])),
    DomainControllers: t.Optional(t.Intersect([HostsSchema, t.Unknown()])),
    TimeoutInSeconds: t.Optional(t.Intersect([TimeoutInSecondsSchema, t.Unknown()])),
    UserName: t.Intersect([DomainUserNameSchema, t.Unknown()]),
    Password: t.Intersect([DomainUserPasswordSchema, t.Unknown()]),
  },
  { title: 'JoinDomainInput', description: 'JoinDomainInput' },
)

export const MinimumNumTapesSchema = t.Integer({ minimum: 1, maximum: 10 })

export const AutomaticTapeCreationRuleSchema = t.Object(
  {
    TapeBarcodePrefix: t.Intersect([TapeBarcodePrefixSchema, t.Unknown()]),
    PoolId: t.Intersect([PoolIdSchema, t.Unknown()]),
    TapeSizeInBytes: t.Intersect([TapeSizeSchema, t.Unknown()]),
    MinimumNumTapes: t.Intersect([MinimumNumTapesSchema, t.Unknown()]),
    Worm: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      'An automatic tape creation policy consists of automatic tape creation rules where each rule defines when and how to create new tapes. For more information about automatic tape creation, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/GettingStartedCreateTapes.html#CreateTapesAutomatically">Creating Tapes Automatically</a>.',
  },
)

export const AutomaticTapeCreationRulesSchema = t.Array(AutomaticTapeCreationRuleSchema, {
  minItems: 1,
  maxItems: 10,
})

export const AutomaticTapeCreationPolicyInfoSchema = t.Object(
  {
    AutomaticTapeCreationRules: t.Optional(
      t.Intersect([AutomaticTapeCreationRulesSchema, t.Unknown()]),
    ),
    GatewayARN: t.Optional(GatewayARNSchema),
  },
  {
    description:
      "Information about the gateway's automatic tape creation policies, including the automatic tape creation rules and the gateway that is using the policies.",
  },
)

export const AutomaticTapeCreationPolicyInfosSchema = t.Array(AutomaticTapeCreationPolicyInfoSchema)

export const ListAutomaticTapeCreationPoliciesOutputSchema = t.Object({
  AutomaticTapeCreationPolicyInfos: t.Optional(
    t.Intersect([AutomaticTapeCreationPolicyInfosSchema, t.Unknown()]),
  ),
})

export const ListAutomaticTapeCreationPoliciesInputSchema = t.Object(
  { GatewayARN: t.Optional(GatewayARNSchema) },
  { title: 'ListAutomaticTapeCreationPoliciesInput' },
)

export const FileShareTypeSchema = t.UnionEnum(['NFS', 'SMB'], {
  description: 'The type of the file share.',
  default: undefined,
})

export const FileShareInfoSchema = t.Object(
  {
    FileShareType: t.Optional(FileShareTypeSchema),
    FileShareARN: t.Optional(FileShareARNSchema),
    FileShareId: t.Optional(FileShareIdSchema),
    FileShareStatus: t.Optional(FileShareStatusSchema),
    GatewayARN: t.Optional(GatewayARNSchema),
  },
  { description: 'Describes a file share. Only supported S3 File Gateway.' },
)

export const FileShareInfoListSchema = t.Array(FileShareInfoSchema)

export const ListFileSharesOutputSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
    NextMarker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
    FileShareInfoList: t.Optional(t.Intersect([FileShareInfoListSchema, t.Unknown()])),
  },
  { description: 'ListFileShareOutput' },
)

export const ListFileSharesInputSchema = t.Object(
  {
    GatewayARN: t.Optional(t.Intersect([GatewayARNSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PositiveIntObjectSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  { title: 'ListFileSharesInput', description: 'ListFileShareInput' },
)

export const FileSystemAssociationIdSchema = t.String({ minLength: 10, maxLength: 30 })

export const FileSystemAssociationSummarySchema = t.Object(
  {
    FileSystemAssociationId: t.Optional(t.Intersect([FileSystemAssociationIdSchema, t.Unknown()])),
    FileSystemAssociationARN: t.Optional(
      t.Intersect([FileSystemAssociationARNSchema, t.Unknown()]),
    ),
    FileSystemAssociationStatus: t.Optional(
      t.Intersect([FileSystemAssociationStatusSchema, t.Unknown()]),
    ),
    GatewayARN: t.Optional(GatewayARNSchema),
  },
  {
    description:
      'Gets the summary returned by <code>ListFileSystemAssociation</code>, which is a summary of a created file system association.',
  },
)

export const FileSystemAssociationSummaryListSchema = t.Array(FileSystemAssociationSummarySchema)

export const ListFileSystemAssociationsOutputSchema = t.Object({
  Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  NextMarker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  FileSystemAssociationSummaryList: t.Optional(
    t.Intersect([FileSystemAssociationSummaryListSchema, t.Unknown()]),
  ),
})

export const ListFileSystemAssociationsInputSchema = t.Object(
  {
    GatewayARN: t.Optional(GatewayARNSchema),
    Limit: t.Optional(t.Intersect([PositiveIntObjectSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  { title: 'ListFileSystemAssociationsInput' },
)

export const GatewayOperationalStateSchema = t.String({ minLength: 2, maxLength: 25 })

export const GatewayInfoSchema = t.Object(
  {
    GatewayId: t.Optional(t.Intersect([GatewayIdSchema, t.Unknown()])),
    GatewayARN: t.Optional(t.Intersect([GatewayARNSchema, t.Unknown()])),
    GatewayType: t.Optional(t.Intersect([GatewayTypeSchema, t.Unknown()])),
    GatewayOperationalState: t.Optional(t.Intersect([GatewayOperationalStateSchema, t.Unknown()])),
    GatewayName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Ec2InstanceId: t.Optional(t.Intersect([Ec2InstanceIdSchema, t.Unknown()])),
    Ec2InstanceRegion: t.Optional(t.Intersect([Ec2InstanceRegionSchema, t.Unknown()])),
    HostEnvironment: t.Optional(t.Intersect([HostEnvironmentSchema, t.Unknown()])),
    HostEnvironmentId: t.Optional(t.Intersect([HostEnvironmentIdSchema, t.Unknown()])),
  },
  { description: 'Describes a gateway object.' },
)

export const GatewaysSchema = t.Array(GatewayInfoSchema)

export const ListGatewaysOutputSchema = t.Object(
  {
    Gateways: t.Optional(t.Intersect([GatewaysSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  {
    example: {
      Gateways: [
        { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
        { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-23A4567C' },
      ],
      Marker: '1',
    },
  },
)

export const ListGatewaysInputSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PositiveIntObjectSchema, t.Unknown()])),
  },
  {
    title: 'ListGatewaysInput',
    description:
      '<p>A JSON object containing zero or more of the following fields:</p> <ul> <li> <p> <a>ListGatewaysInput$Limit</a> </p> </li> <li> <p> <a>ListGatewaysInput$Marker</a> </p> </li> </ul>',
  },
)

export const DiskAllocationTypeSchema = t.String({
  minLength: 3,
  maxLength: 100,
  description:
    '<p>One of the <code>DiskAllocationType</code> enumeration values that identifies how a local disk is used.</p> <p>Valid Values: <code>UPLOAD_BUFFER</code> | <code>CACHE_STORAGE</code> </p>',
})

export const DiskAttributeSchema = t.String({ minLength: 1, maxLength: 64 })

export const DiskAttributeListSchema = t.Array(DiskAttributeSchema, {
  minItems: 0,
  maxItems: 10,
  description: 'A list of values that represents attributes of a local disk.',
})

export const DiskSchema = t.Object(
  {
    DiskId: t.Optional(t.Intersect([DiskIdSchema, t.Unknown()])),
    DiskPath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DiskNode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DiskStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DiskSizeInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    DiskAllocationType: t.Optional(DiskAllocationTypeSchema),
    DiskAllocationResource: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DiskAttributeList: t.Optional(DiskAttributeListSchema),
  },
  { description: "Represents a gateway's local disk." },
)

export const DisksSchema = t.Array(DiskSchema)

export const ListLocalDisksOutputSchema = t.Object(
  {
    GatewayARN: t.Optional(GatewayARNSchema),
    Disks: t.Optional(t.Intersect([DisksSchema, t.Unknown()])),
  },
  {
    example: {
      Disks: [
        {
          DiskAllocationType: 'CACHE_STORAGE',
          DiskId: 'pci-0000:03:00.0-scsi-0:0:0:0',
          DiskNode: 'SCSI(0:0)',
          DiskPath: '/dev/sda',
          DiskSizeInBytes: 1099511627776,
          DiskStatus: 'missing',
        },
        {
          DiskAllocationResource: '',
          DiskAllocationType: 'UPLOAD_BUFFER',
          DiskId: 'pci-0000:03:00.0-scsi-0:0:1:0',
          DiskNode: 'SCSI(0:1)',
          DiskPath: '/dev/sdb',
          DiskSizeInBytes: 1099511627776,
          DiskStatus: 'present',
        },
      ],
      GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B',
    },
  },
)

export const ListLocalDisksInputSchema = t.Object(
  { GatewayARN: GatewayARNSchema },
  {
    title: 'ListLocalDisksInput',
    description: 'A JSON object containing the Amazon Resource Name (ARN) of the gateway.',
  },
)

export const ListTagsForResourceOutputSchema = t.Object(
  {
    ResourceARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  {
    example: {
      Marker: '1',
      ResourceARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-11A2222B',
      Tags: [{ Key: 'Dev Gatgeway Region', Value: 'East Coast' }],
    },
    description: 'ListTagsForResourceOutput',
  },
)

export const ListTagsForResourceInputSchema = t.Object(
  {
    ResourceARN: t.Intersect([ResourceARNSchema, t.Unknown()]),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PositiveIntObjectSchema, t.Unknown()])),
  },
  { title: 'ListTagsForResourceInput', description: 'ListTagsForResourceInput' },
)

export const PoolStatusSchema = t.UnionEnum(['ACTIVE', 'DELETED'], { default: undefined })

export const PoolInfoSchema = t.Object(
  {
    PoolARN: t.Optional(t.Intersect([PoolARNSchema, t.Unknown()])),
    PoolName: t.Optional(t.Intersect([PoolNameSchema, t.Unknown()])),
    StorageClass: t.Optional(t.Intersect([TapeStorageClassSchema, t.Unknown()])),
    RetentionLockType: t.Optional(t.Intersect([RetentionLockTypeSchema, t.Unknown()])),
    RetentionLockTimeInDays: t.Optional(t.Intersect([RetentionLockTimeInDaysSchema, t.Unknown()])),
    PoolStatus: t.Optional(t.Intersect([PoolStatusSchema, t.Unknown()])),
  },
  { description: 'Describes a custom tape pool.' },
)

export const PoolInfosSchema = t.Array(PoolInfoSchema)

export const ListTapePoolsOutputSchema = t.Object({
  PoolInfos: t.Optional(t.Intersect([PoolInfosSchema, t.Unknown()])),
  Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
})

export const PoolARNsSchema = t.Array(PoolARNSchema)

export const ListTapePoolsInputSchema = t.Object(
  {
    PoolARNs: t.Optional(t.Intersect([PoolARNsSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PositiveIntObjectSchema, t.Unknown()])),
  },
  { title: 'ListTapePoolsInput' },
)

export const TapeInfoSchema = t.Object(
  {
    TapeARN: t.Optional(t.Intersect([TapeARNSchema, t.Unknown()])),
    TapeBarcode: t.Optional(t.Intersect([TapeBarcodeSchema, t.Unknown()])),
    TapeSizeInBytes: t.Optional(t.Intersect([TapeSizeSchema, t.Unknown()])),
    TapeStatus: t.Optional(t.Intersect([TapeStatusSchema, t.Unknown()])),
    GatewayARN: t.Optional(t.Intersect([GatewayARNSchema, t.Unknown()])),
    PoolId: t.Optional(t.Intersect([PoolIdSchema, t.Unknown()])),
    RetentionStartDate: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    PoolEntryDate: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
  },
  { description: 'Describes a virtual tape.' },
)

export const TapeInfosSchema = t.Array(TapeInfoSchema, {
  description:
    'An array of <a>TapeInfo</a> objects, where each object describes a single tape. If there are no tapes in the tape library or VTS, then the <code>TapeInfos</code> is an empty array.',
})

export const ListTapesOutputSchema = t.Object(
  {
    TapeInfos: t.Optional(TapeInfosSchema),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A JSON object containing the following fields:</p> <ul> <li> <p> <a>ListTapesOutput$Marker</a> </p> </li> <li> <p> <a>ListTapesOutput$VolumeInfos</a> </p> </li> </ul>',
  },
)

export const ListTapesInputSchema = t.Object(
  {
    TapeARNs: t.Optional(TapeARNsSchema),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PositiveIntObjectSchema, t.Unknown()])),
  },
  {
    title: 'ListTapesInput',
    description:
      '<p>A JSON object that contains one or more of the following fields:</p> <ul> <li> <p> <a>ListTapesInput$Limit</a> </p> </li> <li> <p> <a>ListTapesInput$Marker</a> </p> </li> <li> <p> <a>ListTapesInput$TapeARNs</a> </p> </li> </ul>',
  },
)

export const InitiatorSchema = t.String({ minLength: 1, maxLength: 50 })

export const InitiatorsSchema = t.Array(InitiatorSchema)

export const ListVolumeInitiatorsOutputSchema = t.Object(
  { Initiators: t.Optional(t.Intersect([InitiatorsSchema, t.Unknown()])) },
  { description: 'ListVolumeInitiatorsOutput' },
)

export const ListVolumeInitiatorsInputSchema = t.Object(
  { VolumeARN: t.Intersect([VolumeARNSchema, t.Unknown()]) },
  { title: 'ListVolumeInitiatorsInput', description: 'ListVolumeInitiatorsInput' },
)

export const VolumeRecoveryPointInfoSchema = t.Object(
  {
    VolumeARN: t.Optional(t.Intersect([VolumeARNSchema, t.Unknown()])),
    VolumeSizeInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    VolumeUsageInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    VolumeRecoveryPointTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a storage volume recovery point object.' },
)

export const VolumeRecoveryPointInfosSchema = t.Array(VolumeRecoveryPointInfoSchema)

export const ListVolumeRecoveryPointsOutputSchema = t.Object(
  {
    GatewayARN: t.Optional(GatewayARNSchema),
    VolumeRecoveryPointInfos: t.Optional(
      t.Intersect([VolumeRecoveryPointInfosSchema, t.Unknown()]),
    ),
  },
  {
    example: {
      GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B',
      VolumeRecoveryPointInfos: [
        {
          VolumeARN:
            'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
          VolumeRecoveryPointTime: '2012-09-04T21:08:44.627Z',
          VolumeSizeInBytes: 536870912000,
        },
      ],
    },
  },
)

export const ListVolumeRecoveryPointsInputSchema = t.Object(
  { GatewayARN: GatewayARNSchema },
  { title: 'ListVolumeRecoveryPointsInput' },
)

export const VolumeInfoSchema = t.Object(
  {
    VolumeARN: t.Optional(t.Intersect([VolumeARNSchema, t.Unknown()])),
    VolumeId: t.Optional(t.Intersect([VolumeIdSchema, t.Unknown()])),
    GatewayARN: t.Optional(GatewayARNSchema),
    GatewayId: t.Optional(t.Intersect([GatewayIdSchema, t.Unknown()])),
    VolumeType: t.Optional(t.Intersect([VolumeTypeSchema, t.Unknown()])),
    VolumeSizeInBytes: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    VolumeAttachmentStatus: t.Optional(t.Intersect([VolumeAttachmentStatusSchema, t.Unknown()])),
  },
  { description: 'Describes a storage volume object.' },
)

export const VolumeInfosSchema = t.Array(VolumeInfoSchema)

export const ListVolumesOutputSchema = t.Object(
  {
    GatewayARN: t.Optional(GatewayARNSchema),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
    VolumeInfos: t.Optional(t.Intersect([VolumeInfosSchema, t.Unknown()])),
  },
  {
    example: {
      GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B',
      Marker: '1',
      VolumeInfos: [
        {
          GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B',
          GatewayId: 'sgw-12A3456B',
          VolumeARN:
            'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
          VolumeId: 'vol-1122AABB',
          VolumeSizeInBytes: 107374182400,
          VolumeType: 'STORED',
        },
        {
          GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-13B4567C',
          GatewayId: 'sgw-gw-13B4567C',
          VolumeARN:
            'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-13B4567C/volume/vol-3344CCDD',
          VolumeId: 'vol-1122AABB',
          VolumeSizeInBytes: 107374182400,
          VolumeType: 'STORED',
        },
      ],
    },
    description:
      '<p>A JSON object containing the following fields:</p> <ul> <li> <p> <a>ListVolumesOutput$Marker</a> </p> </li> <li> <p> <a>ListVolumesOutput$VolumeInfos</a> </p> </li> </ul>',
  },
)

export const ListVolumesInputSchema = t.Object(
  {
    GatewayARN: t.Optional(GatewayARNSchema),
    Marker: t.Optional(t.Intersect([MarkerSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PositiveIntObjectSchema, t.Unknown()])),
  },
  {
    title: 'ListVolumesInput',
    description:
      '<p>A JSON object that contains one or more of the following fields:</p> <ul> <li> <p> <a>ListVolumesInput$Limit</a> </p> </li> <li> <p> <a>ListVolumesInput$Marker</a> </p> </li> </ul>',
  },
)

export const NotificationIdSchema = t.String({
  minLength: 1,
  maxLength: 2048,
  description:
    'The randomly generated ID of the notification that was sent. This ID is in UUID format.',
})

export const NotifyWhenUploadedOutputSchema = t.Object({
  FileShareARN: t.Optional(FileShareARNSchema),
  NotificationId: t.Optional(NotificationIdSchema),
})

export const NotifyWhenUploadedInputSchema = t.Object(
  { FileShareARN: FileShareARNSchema },
  { title: 'NotifyWhenUploadedInput' },
)

export const RefreshCacheOutputSchema = t.Object(
  {
    FileShareARN: t.Optional(FileShareARNSchema),
    NotificationId: t.Optional(NotificationIdSchema),
  },
  { description: 'RefreshCacheOutput' },
)

export const FolderSchema = t.String({ minLength: 1, maxLength: 1024 })

export const FolderListSchema = t.Array(FolderSchema, { minItems: 1, maxItems: 50 })

export const RefreshCacheInputSchema = t.Object(
  {
    FileShareARN: t.Intersect([FileShareARNSchema, t.Unknown()]),
    FolderList: t.Optional(t.Intersect([FolderListSchema, t.Unknown()])),
    Recursive: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
  },
  { title: 'RefreshCacheInput', description: 'RefreshCacheInput' },
)

export const RemoveTagsFromResourceOutputSchema = t.Object(
  { ResourceARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])) },
  {
    example: { ResourceARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-11A2222B' },
    description: 'RemoveTagsFromResourceOutput',
  },
)

export const TagKeysSchema = t.Array(TagKeySchema)

export const RemoveTagsFromResourceInputSchema = t.Object(
  {
    ResourceARN: t.Intersect([ResourceARNSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeysSchema, t.Unknown()]),
  },
  { title: 'RemoveTagsFromResourceInput', description: 'RemoveTagsFromResourceInput' },
)

export const ResetCacheOutputSchema = t.Object(
  { GatewayARN: t.Optional(GatewayARNSchema) },
  { example: { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-13B4567C' } },
)

export const ResetCacheInputSchema = t.Object(
  { GatewayARN: GatewayARNSchema },
  { title: 'ResetCacheInput' },
)

export const RetrieveTapeArchiveOutputSchema = t.Object(
  { TapeARN: t.Optional(t.Intersect([TapeARNSchema, t.Unknown()])) },
  {
    example: { TapeARN: 'arn:aws:storagegateway:us-east-1:999999999999:tape/TEST0AA2AF' },
    description: 'RetrieveTapeArchiveOutput',
  },
)

export const RetrieveTapeArchiveInputSchema = t.Object(
  {
    TapeARN: t.Intersect([TapeARNSchema, t.Unknown()]),
    GatewayARN: t.Intersect([GatewayARNSchema, t.Unknown()]),
  },
  { title: 'RetrieveTapeArchiveInput', description: 'RetrieveTapeArchiveInput' },
)

export const RetrieveTapeRecoveryPointOutputSchema = t.Object(
  { TapeARN: t.Optional(t.Intersect([TapeARNSchema, t.Unknown()])) },
  {
    example: { TapeARN: 'arn:aws:storagegateway:us-east-1:999999999999:tape/TEST0AA2AF' },
    description: 'RetrieveTapeRecoveryPointOutput',
  },
)

export const RetrieveTapeRecoveryPointInputSchema = t.Object(
  { TapeARN: t.Intersect([TapeARNSchema, t.Unknown()]), GatewayARN: GatewayARNSchema },
  { title: 'RetrieveTapeRecoveryPointInput', description: 'RetrieveTapeRecoveryPointInput' },
)

export const SetLocalConsolePasswordOutputSchema = t.Object(
  { GatewayARN: t.Optional(GatewayARNSchema) },
  { example: { GatewayARN: 'arn:aws:storagegateway:us-east-1:999999999999:gateway/sgw-12A3456B' } },
)

export const LocalConsolePasswordSchema = t.String({
  pattern: '^[ -~]+$',
  minLength: 6,
  maxLength: 512,
})

export const SetLocalConsolePasswordInputSchema = t.Object(
  {
    GatewayARN: GatewayARNSchema,
    LocalConsolePassword: t.Intersect([LocalConsolePasswordSchema, t.Unknown()]),
  },
  { title: 'SetLocalConsolePasswordInput', description: 'SetLocalConsolePasswordInput' },
)

export const SetSMBGuestPasswordOutputSchema = t.Object({
  GatewayARN: t.Optional(GatewayARNSchema),
})

export const SMBGuestPasswordSchema = t.String({
  pattern: '^[ -~]+$',
  minLength: 6,
  maxLength: 512,
})

export const SetSMBGuestPasswordInputSchema = t.Object(
  {
    GatewayARN: t.Intersect([GatewayARNSchema, t.Unknown()]),
    Password: t.Intersect([SMBGuestPasswordSchema, t.Unknown()]),
  },
  { title: 'SetSMBGuestPasswordInput', description: 'SetSMBGuestPasswordInput' },
)

export const ShutdownGatewayOutputSchema = t.Object(
  { GatewayARN: t.Optional(GatewayARNSchema) },
  {
    example: { GatewayARN: 'arn:aws:storagegateway:us-east-1:999999999999:gateway/sgw-12A3456B' },
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the gateway that was shut down.',
  },
)

export const ShutdownGatewayInputSchema = t.Object(
  { GatewayARN: GatewayARNSchema },
  {
    title: 'ShutdownGatewayInput',
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the gateway to shut down.',
  },
)

export const StartAvailabilityMonitorTestOutputSchema = t.Object({
  GatewayARN: t.Optional(GatewayARNSchema),
})

export const StartAvailabilityMonitorTestInputSchema = t.Object(
  { GatewayARN: GatewayARNSchema },
  { title: 'StartAvailabilityMonitorTestInput' },
)

export const StartGatewayOutputSchema = t.Object(
  { GatewayARN: t.Optional(GatewayARNSchema) },
  {
    example: { GatewayARN: 'arn:aws:storagegateway:us-east-1:999999999999:gateway/sgw-12A3456B' },
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the gateway that was restarted.',
  },
)

export const StartGatewayInputSchema = t.Object(
  { GatewayARN: GatewayARNSchema },
  {
    title: 'StartGatewayInput',
    description: 'A JSON object containing the Amazon Resource Name (ARN) of the gateway to start.',
  },
)

export const UpdateAutomaticTapeCreationPolicyOutputSchema = t.Object({
  GatewayARN: t.Optional(GatewayARNSchema),
})

export const UpdateAutomaticTapeCreationPolicyInputSchema = t.Object(
  {
    AutomaticTapeCreationRules: t.Intersect([AutomaticTapeCreationRulesSchema, t.Unknown()]),
    GatewayARN: GatewayARNSchema,
  },
  { title: 'UpdateAutomaticTapeCreationPolicyInput' },
)

export const UpdateBandwidthRateLimitOutputSchema = t.Object(
  { GatewayARN: t.Optional(GatewayARNSchema) },
  {
    example: { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the gateway whose throttle information was updated.',
  },
)

export const UpdateBandwidthRateLimitInputSchema = t.Object(
  {
    GatewayARN: GatewayARNSchema,
    AverageUploadRateLimitInBitsPerSec: t.Optional(
      t.Intersect([BandwidthUploadRateLimitSchema, t.Unknown()]),
    ),
    AverageDownloadRateLimitInBitsPerSec: t.Optional(
      t.Intersect([BandwidthDownloadRateLimitSchema, t.Unknown()]),
    ),
  },
  {
    title: 'UpdateBandwidthRateLimitInput',
    description:
      '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>UpdateBandwidthRateLimitInput$AverageDownloadRateLimitInBitsPerSec</a> </p> </li> <li> <p> <a>UpdateBandwidthRateLimitInput$AverageUploadRateLimitInBitsPerSec</a> </p> </li> </ul>',
  },
)

export const UpdateBandwidthRateLimitScheduleOutputSchema = t.Object({
  GatewayARN: t.Optional(GatewayARNSchema),
})

export const UpdateBandwidthRateLimitScheduleInputSchema = t.Object(
  {
    GatewayARN: GatewayARNSchema,
    BandwidthRateLimitIntervals: t.Intersect([BandwidthRateLimitIntervalsSchema, t.Unknown()]),
  },
  { title: 'UpdateBandwidthRateLimitScheduleInput' },
)

export const UpdateChapCredentialsOutputSchema = t.Object(
  {
    TargetARN: t.Optional(t.Intersect([TargetARNSchema, t.Unknown()])),
    InitiatorName: t.Optional(t.Intersect([IqnNameSchema, t.Unknown()])),
  },
  {
    example: {
      InitiatorName: 'iqn.1991-05.com.microsoft:computername.domain.example.com',
      TargetARN:
        'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume',
    },
    description: 'A JSON object containing the following fields:',
  },
)

export const UpdateChapCredentialsInputSchema = t.Object(
  {
    TargetARN: t.Intersect([TargetARNSchema, t.Unknown()]),
    SecretToAuthenticateInitiator: t.Intersect([ChapSecretSchema, t.Unknown()]),
    InitiatorName: t.Intersect([IqnNameSchema, t.Unknown()]),
    SecretToAuthenticateTarget: t.Optional(t.Intersect([ChapSecretSchema, t.Unknown()])),
  },
  {
    title: 'UpdateChapCredentialsInput',
    description:
      '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>UpdateChapCredentialsInput$InitiatorName</a> </p> </li> <li> <p> <a>UpdateChapCredentialsInput$SecretToAuthenticateInitiator</a> </p> </li> <li> <p> <a>UpdateChapCredentialsInput$SecretToAuthenticateTarget</a> </p> </li> <li> <p> <a>UpdateChapCredentialsInput$TargetARN</a> </p> </li> </ul>',
  },
)

export const UpdateFileSystemAssociationOutputSchema = t.Object({
  FileSystemAssociationARN: t.Optional(t.Intersect([FileSystemAssociationARNSchema, t.Unknown()])),
})

export const UpdateFileSystemAssociationInputSchema = t.Object(
  {
    FileSystemAssociationARN: t.Intersect([FileSystemAssociationARNSchema, t.Unknown()]),
    UserName: t.Optional(t.Intersect([DomainUserNameSchema, t.Unknown()])),
    Password: t.Optional(t.Intersect([DomainUserPasswordSchema, t.Unknown()])),
    AuditDestinationARN: t.Optional(t.Intersect([AuditDestinationARNSchema, t.Unknown()])),
    CacheAttributes: t.Optional(CacheAttributesSchema),
  },
  { title: 'UpdateFileSystemAssociationInput' },
)

export const UpdateGatewayInformationOutputSchema = t.Object(
  {
    GatewayARN: t.Optional(GatewayARNSchema),
    GatewayName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    example: {
      GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B',
      GatewayName: '',
    },
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the gateway that was updated.',
  },
)

export const UpdateGatewayInformationInputSchema = t.Object(
  {
    GatewayARN: GatewayARNSchema,
    GatewayName: t.Optional(GatewayNameSchema),
    GatewayTimezone: t.Optional(t.Intersect([GatewayTimezoneSchema, t.Unknown()])),
    CloudWatchLogGroupARN: t.Optional(t.Intersect([CloudWatchLogGroupARNSchema, t.Unknown()])),
    GatewayCapacity: t.Optional(t.Intersect([GatewayCapacitySchema, t.Unknown()])),
  },
  { title: 'UpdateGatewayInformationInput' },
)

export const UpdateGatewaySoftwareNowOutputSchema = t.Object(
  { GatewayARN: t.Optional(GatewayARNSchema) },
  {
    example: { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the gateway that was updated.',
  },
)

export const UpdateGatewaySoftwareNowInputSchema = t.Object(
  { GatewayARN: GatewayARNSchema },
  {
    title: 'UpdateGatewaySoftwareNowInput',
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the gateway to update.',
  },
)

export const UpdateMaintenanceStartTimeOutputSchema = t.Object(
  { GatewayARN: t.Optional(GatewayARNSchema) },
  {
    example: { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the gateway whose maintenance start time is updated.',
  },
)

export const UpdateMaintenanceStartTimeInputSchema = t.Object(
  {
    GatewayARN: GatewayARNSchema,
    HourOfDay: t.Intersect([HourOfDaySchema, t.Unknown()]),
    MinuteOfHour: t.Intersect([MinuteOfHourSchema, t.Unknown()]),
    DayOfWeek: t.Optional(t.Intersect([DayOfWeekSchema, t.Unknown()])),
    DayOfMonth: t.Optional(t.Intersect([DayOfMonthSchema, t.Unknown()])),
  },
  {
    title: 'UpdateMaintenanceStartTimeInput',
    description:
      '<p>A JSON object containing the following fields:</p> <ul> <li> <p> <a>UpdateMaintenanceStartTimeInput$DayOfMonth</a> </p> </li> <li> <p> <a>UpdateMaintenanceStartTimeInput$DayOfWeek</a> </p> </li> <li> <p> <a>UpdateMaintenanceStartTimeInput$HourOfDay</a> </p> </li> <li> <p> <a>UpdateMaintenanceStartTimeInput$MinuteOfHour</a> </p> </li> </ul>',
  },
)

export const UpdateNFSFileShareOutputSchema = t.Object(
  { FileShareARN: t.Optional(t.Intersect([FileShareARNSchema, t.Unknown()])) },
  { description: 'UpdateNFSFileShareOutput' },
)

export const UpdateNFSFileShareInputSchema = t.Object(
  {
    FileShareARN: t.Intersect([FileShareARNSchema, t.Unknown()]),
    KMSEncrypted: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    KMSKey: t.Optional(t.Intersect([KMSKeySchema, t.Unknown()])),
    NFSFileShareDefaults: t.Optional(t.Intersect([NFSFileShareDefaultsSchema, t.Unknown()])),
    DefaultStorageClass: t.Optional(t.Intersect([StorageClassSchema, t.Unknown()])),
    ObjectACL: t.Optional(t.Intersect([ObjectACLSchema, t.Unknown()])),
    ClientList: t.Optional(t.Intersect([FileShareClientListSchema, t.Unknown()])),
    Squash: t.Optional(t.Intersect([SquashSchema, t.Unknown()])),
    ReadOnly: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    GuessMIMETypeEnabled: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    RequesterPays: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    FileShareName: t.Optional(t.Intersect([FileShareNameSchema, t.Unknown()])),
    CacheAttributes: t.Optional(t.Intersect([CacheAttributesSchema, t.Unknown()])),
    NotificationPolicy: t.Optional(t.Intersect([NotificationPolicySchema, t.Unknown()])),
    AuditDestinationARN: t.Optional(t.Intersect([AuditDestinationARNSchema, t.Unknown()])),
  },
  { title: 'UpdateNFSFileShareInput', description: 'UpdateNFSFileShareInput' },
)

export const UpdateSMBFileShareOutputSchema = t.Object(
  { FileShareARN: t.Optional(t.Intersect([FileShareARNSchema, t.Unknown()])) },
  { description: 'UpdateSMBFileShareOutput' },
)

export const UpdateSMBFileShareInputSchema = t.Object(
  {
    FileShareARN: t.Intersect([FileShareARNSchema, t.Unknown()]),
    KMSEncrypted: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    KMSKey: t.Optional(t.Intersect([KMSKeySchema, t.Unknown()])),
    DefaultStorageClass: t.Optional(t.Intersect([StorageClassSchema, t.Unknown()])),
    ObjectACL: t.Optional(t.Intersect([ObjectACLSchema, t.Unknown()])),
    ReadOnly: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    GuessMIMETypeEnabled: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    RequesterPays: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    SMBACLEnabled: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    AccessBasedEnumeration: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
    AdminUserList: t.Optional(t.Intersect([UserListSchema, t.Unknown()])),
    ValidUserList: t.Optional(t.Intersect([UserListSchema, t.Unknown()])),
    InvalidUserList: t.Optional(t.Intersect([UserListSchema, t.Unknown()])),
    AuditDestinationARN: t.Optional(t.Intersect([AuditDestinationARNSchema, t.Unknown()])),
    CaseSensitivity: t.Optional(t.Intersect([CaseSensitivitySchema, t.Unknown()])),
    FileShareName: t.Optional(t.Intersect([FileShareNameSchema, t.Unknown()])),
    CacheAttributes: t.Optional(t.Intersect([CacheAttributesSchema, t.Unknown()])),
    NotificationPolicy: t.Optional(t.Intersect([NotificationPolicySchema, t.Unknown()])),
    OplocksEnabled: t.Optional(t.Intersect([Boolean2Schema, t.Unknown()])),
  },
  { title: 'UpdateSMBFileShareInput', description: 'UpdateSMBFileShareInput' },
)

export const UpdateSMBFileShareVisibilityOutputSchema = t.Object({
  GatewayARN: t.Optional(GatewayARNSchema),
})

export const UpdateSMBFileShareVisibilityInputSchema = t.Object(
  { GatewayARN: GatewayARNSchema, FileSharesVisible: t.Intersect([Boolean2Schema, t.Unknown()]) },
  { title: 'UpdateSMBFileShareVisibilityInput' },
)

export const UpdateSMBLocalGroupsOutputSchema = t.Object({
  GatewayARN: t.Optional(GatewayARNSchema),
})

export const UpdateSMBLocalGroupsInputSchema = t.Object(
  {
    GatewayARN: GatewayARNSchema,
    SMBLocalGroups: t.Intersect([SMBLocalGroupsSchema, t.Unknown()]),
  },
  { title: 'UpdateSMBLocalGroupsInput' },
)

export const UpdateSMBSecurityStrategyOutputSchema = t.Object({
  GatewayARN: t.Optional(GatewayARNSchema),
})

export const UpdateSMBSecurityStrategyInputSchema = t.Object(
  {
    GatewayARN: GatewayARNSchema,
    SMBSecurityStrategy: t.Intersect([SMBSecurityStrategySchema, t.Unknown()]),
  },
  { title: 'UpdateSMBSecurityStrategyInput' },
)

export const UpdateSnapshotScheduleOutputSchema = t.Object(
  { VolumeARN: t.Optional(t.Intersect([VolumeARNSchema, t.Unknown()])) },
  {
    example: {
      VolumeARN:
        'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
    },
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the updated storage volume.',
  },
)

export const UpdateSnapshotScheduleInputSchema = t.Object(
  {
    VolumeARN: t.Intersect([VolumeARNSchema, t.Unknown()]),
    StartAt: t.Intersect([HourOfDaySchema, t.Unknown()]),
    RecurrenceInHours: t.Intersect([RecurrenceInHoursSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  {
    title: 'UpdateSnapshotScheduleInput',
    description:
      '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>UpdateSnapshotScheduleInput$Description</a> </p> </li> <li> <p> <a>UpdateSnapshotScheduleInput$RecurrenceInHours</a> </p> </li> <li> <p> <a>UpdateSnapshotScheduleInput$StartAt</a> </p> </li> <li> <p> <a>UpdateSnapshotScheduleInput$VolumeARN</a> </p> </li> </ul>',
  },
)

export const UpdateVTLDeviceTypeOutputSchema = t.Object(
  { VTLDeviceARN: t.Optional(t.Intersect([VTLDeviceARNSchema, t.Unknown()])) },
  {
    example: {
      VTLDeviceARN:
        'arn:aws:storagegateway:us-east-1:999999999999:gateway/sgw-12A3456B/device/AMZN_SGW-1FAD4876_MEDIACHANGER_00001',
    },
    description: 'UpdateVTLDeviceTypeOutput',
  },
)

export const DeviceTypeSchema = t.String({ minLength: 2, maxLength: 50 })

export const UpdateVTLDeviceTypeInputSchema = t.Object(
  {
    VTLDeviceARN: t.Intersect([VTLDeviceARNSchema, t.Unknown()]),
    DeviceType: t.Intersect([DeviceTypeSchema, t.Unknown()]),
  },
  { title: 'UpdateVTLDeviceTypeInput' },
)
