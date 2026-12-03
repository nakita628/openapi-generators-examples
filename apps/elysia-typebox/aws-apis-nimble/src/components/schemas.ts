import { t } from 'elysia'

export const TimestampSchema = t.Date()

export const StringSchema = t.String()

export const EulaAcceptanceIdSchema = t.String({
  pattern: '^[a-zA-Z0-9-_]*$',
  minLength: 0,
  maxLength: 22,
  description: 'The EULA acceptance ID.',
})

export const EulaIdSchema = t.String({
  pattern: '^[a-zA-Z0-9-_]*$',
  minLength: 0,
  maxLength: 22,
  description: 'Represents a EULA resource.',
})

export const EulaAcceptanceSchema = t.Object(
  {
    acceptedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    acceptedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    accepteeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    eulaAcceptanceId: t.Optional(t.Intersect([EulaAcceptanceIdSchema, t.Unknown()])),
    eulaId: t.Optional(t.Intersect([EulaIdSchema, t.Unknown()])),
  },
  { description: 'The acceptance of a EULA, required to use Amazon-provided streaming images.' },
)

export const EulaAcceptanceListSchema = t.Array(EulaAcceptanceSchema)

export const AcceptEulasResponseSchema = t.Object({
  eulaAcceptances: t.Optional(t.Intersect([EulaAcceptanceListSchema, t.Unknown()])),
})

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const InternalServerErrorExceptionSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const LaunchProfileDescriptionSchema = t.String({
  minLength: 0,
  maxLength: 256,
  description: 'A human-readable description of the launch profile.',
})

export const EC2SubnetIdSchema = t.String()

export const EC2SubnetIdListSchema = t.Array(EC2SubnetIdSchema, { minItems: 0, maxItems: 6 })

export const LaunchProfileIdSchema = t.String({
  pattern: '^[a-zA-Z0-9-_]*$',
  minLength: 0,
  maxLength: 22,
})

export const LaunchProfileProtocolVersionSchema = t.String({
  pattern: '^2021\\-03\\-31$',
  minLength: 0,
  maxLength: 10,
  description:
    'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
})

export const LaunchProfileProtocolVersionListSchema = t.Array(LaunchProfileProtocolVersionSchema)

export const LaunchProfileNameSchema = t.String({ minLength: 1, maxLength: 64 })

export const LaunchProfileStateSchema = t.UnionEnum(
  [
    'CREATE_IN_PROGRESS',
    'READY',
    'UPDATE_IN_PROGRESS',
    'DELETE_IN_PROGRESS',
    'DELETED',
    'DELETE_FAILED',
    'CREATE_FAILED',
    'UPDATE_FAILED',
  ],
  { default: undefined },
)

export const LaunchProfileStatusCodeSchema = t.UnionEnum(
  [
    'LAUNCH_PROFILE_CREATED',
    'LAUNCH_PROFILE_UPDATED',
    'LAUNCH_PROFILE_DELETED',
    'LAUNCH_PROFILE_CREATE_IN_PROGRESS',
    'LAUNCH_PROFILE_UPDATE_IN_PROGRESS',
    'LAUNCH_PROFILE_DELETE_IN_PROGRESS',
    'INTERNAL_ERROR',
    'STREAMING_IMAGE_NOT_FOUND',
    'STREAMING_IMAGE_NOT_READY',
    'LAUNCH_PROFILE_WITH_STREAM_SESSIONS_NOT_DELETED',
    'ENCRYPTION_KEY_ACCESS_DENIED',
    'ENCRYPTION_KEY_NOT_FOUND',
    'INVALID_SUBNETS_PROVIDED',
    'INVALID_INSTANCE_TYPES_PROVIDED',
    'INVALID_SUBNETS_COMBINATION',
  ],
  { default: undefined },
)

export const AutomaticTerminationModeSchema = t.UnionEnum(['DEACTIVATED', 'ACTIVATED'], {
  default: undefined,
})

export const StreamingClipboardModeSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  default: undefined,
})

export const StreamingInstanceTypeSchema = t.UnionEnum(
  [
    'g4dn.xlarge',
    'g4dn.2xlarge',
    'g4dn.4xlarge',
    'g4dn.8xlarge',
    'g4dn.12xlarge',
    'g4dn.16xlarge',
    'g3.4xlarge',
    'g3s.xlarge',
    'g5.xlarge',
    'g5.2xlarge',
    'g5.4xlarge',
    'g5.8xlarge',
    'g5.16xlarge',
  ],
  { default: undefined },
)

export const StreamingInstanceTypeListSchema = t.Array(StreamingInstanceTypeSchema, {
  minItems: 1,
  maxItems: 30,
  description:
    'The EC2 instance types that users can select from when launching a streaming session with this launch profile.',
})

export const StreamConfigurationMaxSessionLengthInMinutesSchema = t.Integer({
  minimum: 1,
  maximum: 43200,
})

export const StreamConfigurationMaxStoppedSessionLengthInMinutesSchema = t.Integer({
  minimum: 0,
  maximum: 5760,
})

export const StreamConfigurationMaxBackupsToRetainSchema = t.Integer({ minimum: 0, maximum: 10 })

export const SessionBackupModeSchema = t.UnionEnum(['AUTOMATIC', 'DEACTIVATED'], {
  default: undefined,
})

export const StreamConfigurationSessionBackupSchema = t.Object(
  {
    maxBackupsToRetain: t.Optional(
      t.Intersect([StreamConfigurationMaxBackupsToRetainSchema, t.Unknown()]),
    ),
    mode: t.Optional(t.Intersect([SessionBackupModeSchema, t.Unknown()])),
  },
  {
    description:
      'Configures how streaming sessions are backed up when launched from this launch profile.',
  },
)

export const SessionPersistenceModeSchema = t.UnionEnum(['DEACTIVATED', 'ACTIVATED'], {
  default: undefined,
})

export const StreamingSessionStorageModeSchema = t.Literal('UPLOAD')

export const StreamingSessionStorageModeListSchema = t.Array(StreamingSessionStorageModeSchema, {
  minItems: 1,
})

export const StreamingSessionStorageRootPathLinuxSchema = t.String({
  pattern: '^(\\$HOME|/)[/]?([A-Za-z0-9-_]+/)*([A-Za-z0-9_-]+)$',
  minLength: 1,
  maxLength: 128,
})

export const StreamingSessionStorageRootPathWindowsSchema = t.String({
  pattern: '^((\\%HOMEPATH\\%)|[a-zA-Z]:)[\\\\/](?:[a-zA-Z0-9_-]+[\\\\/])*[a-zA-Z0-9_-]+$',
  minLength: 1,
  maxLength: 128,
})

export const StreamingSessionStorageRootSchema = t.Object(
  {
    linux: t.Optional(t.Intersect([StreamingSessionStorageRootPathLinuxSchema, t.Unknown()])),
    windows: t.Optional(t.Intersect([StreamingSessionStorageRootPathWindowsSchema, t.Unknown()])),
  },
  {
    description:
      'The upload storage root location (folder) on streaming workstations where files are uploaded.',
  },
)

export const StreamConfigurationSessionStorageSchema = t.Object(
  {
    mode: t.Intersect([StreamingSessionStorageModeListSchema, t.Unknown()]),
    root: t.Optional(t.Intersect([StreamingSessionStorageRootSchema, t.Unknown()])),
  },
  { description: 'The configuration for a streaming session’s upload storage.' },
)

export const StreamingImageIdSchema = t.String({
  pattern: '^[a-zA-Z0-9-_]*$',
  minLength: 0,
  maxLength: 22,
})

export const StreamingImageIdListSchema = t.Array(StreamingImageIdSchema, {
  minItems: 1,
  maxItems: 20,
  description:
    'A list of streaming image IDs that users can select from when launching a streaming session with this launch profile.',
})

export const VolumeIopsSchema = t.Integer({ minimum: 3000, maximum: 16000 })

export const VolumeSizeInGiBSchema = t.Integer({ minimum: 100, maximum: 16000 })

export const VolumeThroughputInMiBsSchema = t.Integer({ minimum: 125, maximum: 1000 })

export const VolumeConfigurationSchema = t.Object(
  {
    iops: t.Optional(t.Intersect([VolumeIopsSchema, t.Unknown()])),
    size: t.Optional(t.Intersect([VolumeSizeInGiBSchema, t.Unknown()])),
    throughput: t.Optional(t.Intersect([VolumeThroughputInMiBsSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Custom volume configuration for the root volumes that are attached to streaming sessions.</p> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>.</p>',
  },
)

export const StreamConfigurationSchema = t.Object(
  {
    automaticTerminationMode: t.Optional(
      t.Intersect([AutomaticTerminationModeSchema, t.Unknown()]),
    ),
    clipboardMode: t.Intersect([StreamingClipboardModeSchema, t.Unknown()]),
    ec2InstanceTypes: t.Intersect([StreamingInstanceTypeListSchema, t.Unknown()]),
    maxSessionLengthInMinutes: t.Optional(
      t.Intersect([StreamConfigurationMaxSessionLengthInMinutesSchema, t.Unknown()]),
    ),
    maxStoppedSessionLengthInMinutes: t.Optional(
      t.Intersect([StreamConfigurationMaxStoppedSessionLengthInMinutesSchema, t.Unknown()]),
    ),
    sessionBackup: t.Optional(t.Intersect([StreamConfigurationSessionBackupSchema, t.Unknown()])),
    sessionPersistenceMode: t.Optional(t.Intersect([SessionPersistenceModeSchema, t.Unknown()])),
    sessionStorage: t.Optional(t.Intersect([StreamConfigurationSessionStorageSchema, t.Unknown()])),
    streamingImageIds: t.Intersect([StreamingImageIdListSchema, t.Unknown()]),
    volumeConfiguration: t.Optional(t.Intersect([VolumeConfigurationSchema, t.Unknown()])),
  },
  { description: 'A configuration for a streaming session.' },
)

export const LaunchProfileStudioComponentIdListSchema = t.Array(StringSchema, {
  minItems: 1,
  maxItems: 100,
})

export const TagsSchema = t.Record(t.String(), StringSchema)

export const LaunchProfileValidationStateSchema = t.UnionEnum(
  [
    'VALIDATION_NOT_STARTED',
    'VALIDATION_IN_PROGRESS',
    'VALIDATION_SUCCESS',
    'VALIDATION_FAILED',
    'VALIDATION_FAILED_INTERNAL_SERVER_ERROR',
  ],
  { default: undefined },
)

export const LaunchProfileValidationStatusCodeSchema = t.UnionEnum(
  [
    'VALIDATION_NOT_STARTED',
    'VALIDATION_IN_PROGRESS',
    'VALIDATION_SUCCESS',
    'VALIDATION_FAILED_INVALID_SUBNET_ROUTE_TABLE_ASSOCIATION',
    'VALIDATION_FAILED_SUBNET_NOT_FOUND',
    'VALIDATION_FAILED_INVALID_SECURITY_GROUP_ASSOCIATION',
    'VALIDATION_FAILED_INVALID_ACTIVE_DIRECTORY',
    'VALIDATION_FAILED_UNAUTHORIZED',
    'VALIDATION_FAILED_INTERNAL_SERVER_ERROR',
  ],
  { default: undefined },
)

export const LaunchProfileValidationStatusMessageSchema = t.String()

export const LaunchProfileValidationTypeSchema = t.UnionEnum(
  [
    'VALIDATE_ACTIVE_DIRECTORY_STUDIO_COMPONENT',
    'VALIDATE_SUBNET_ASSOCIATION',
    'VALIDATE_NETWORK_ACL_ASSOCIATION',
    'VALIDATE_SECURITY_GROUP_ASSOCIATION',
  ],
  { default: undefined },
)

export const ValidationResultSchema = t.Object(
  {
    state: t.Intersect([LaunchProfileValidationStateSchema, t.Unknown()]),
    statusCode: t.Intersect([LaunchProfileValidationStatusCodeSchema, t.Unknown()]),
    statusMessage: t.Intersect([LaunchProfileValidationStatusMessageSchema, t.Unknown()]),
    type: t.Intersect([LaunchProfileValidationTypeSchema, t.Unknown()]),
  },
  { description: 'The launch profile validation result.' },
)

export const ValidationResultsSchema = t.Array(ValidationResultSchema)

export const LaunchProfileSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    createdBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([LaunchProfileDescriptionSchema, t.Unknown()])),
    ec2SubnetIds: t.Optional(t.Intersect([EC2SubnetIdListSchema, t.Unknown()])),
    launchProfileId: t.Optional(t.Intersect([LaunchProfileIdSchema, t.Unknown()])),
    launchProfileProtocolVersions: t.Optional(
      t.Intersect([LaunchProfileProtocolVersionListSchema, t.Unknown()]),
    ),
    name: t.Optional(t.Intersect([LaunchProfileNameSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([LaunchProfileStateSchema, t.Unknown()])),
    statusCode: t.Optional(t.Intersect([LaunchProfileStatusCodeSchema, t.Unknown()])),
    statusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    streamConfiguration: t.Optional(t.Intersect([StreamConfigurationSchema, t.Unknown()])),
    studioComponentIds: t.Optional(
      t.Intersect([LaunchProfileStudioComponentIdListSchema, t.Unknown()]),
    ),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    updatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    updatedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    validationResults: t.Optional(t.Intersect([ValidationResultsSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A launch profile controls your artist workforce’s access to studio components, like compute farms, shared file systems, managed file systems, and license server configurations, as well as instance types and Amazon Machine Images (AMIs). </p> <p>Studio administrators create launch profiles in the Nimble Studio console. Artists can use their launch profiles to launch an instance from the Nimble Studio portal. Each user’s launch profile defines how they can launch a streaming session. By default, studio admins can use all launch profiles.</p>',
  },
)

export const CreateLaunchProfileResponseSchema = t.Object({
  launchProfile: t.Optional(t.Intersect([LaunchProfileSchema, t.Unknown()])),
})

export const StreamingImageDescriptionSchema = t.String({
  minLength: 0,
  maxLength: 256,
  description: 'The description.',
})

export const EC2ImageIdSchema = t.String({ pattern: '^ami-[0-9A-z]+$' })

export const StreamingImageEncryptionConfigurationKeyArnSchema = t.String({
  pattern: '^arn:.*',
  minLength: 4,
})

export const StreamingImageEncryptionConfigurationKeyTypeSchema = t.Literal('CUSTOMER_MANAGED_KEY')

export const StreamingImageEncryptionConfigurationSchema = t.Object(
  {
    keyArn: t.Optional(
      t.Intersect([StreamingImageEncryptionConfigurationKeyArnSchema, t.Unknown()]),
    ),
    keyType: t.Intersect([StreamingImageEncryptionConfigurationKeyTypeSchema, t.Unknown()]),
  },
  { description: 'Specifies how a streaming image is encrypted.' },
)

export const EulaIdListSchema = t.Array(StringSchema)

export const StreamingImageNameSchema = t.String({
  minLength: 0,
  maxLength: 64,
  description: 'A friendly name for a streaming image resource.',
})

export const StreamingImageOwnerSchema = t.String({
  description:
    '<p>StreamingImageOwner is the owner of a particular streaming image.</p> <p>This string is either the studioId that contains the streaming image, or the word <code>AMAZON</code> for images provided by Nimble Studio.</p>',
})

export const StreamingImagePlatformSchema = t.String({
  pattern: '^[a-zA-Z]*$',
  description: 'The platform of this streaming image, either Windows or Linux.',
})

export const StreamingImageStateSchema = t.UnionEnum(
  [
    'CREATE_IN_PROGRESS',
    'READY',
    'DELETE_IN_PROGRESS',
    'DELETED',
    'UPDATE_IN_PROGRESS',
    'UPDATE_FAILED',
    'CREATE_FAILED',
    'DELETE_FAILED',
  ],
  { default: undefined },
)

export const StreamingImageStatusCodeSchema = t.UnionEnum(
  [
    'STREAMING_IMAGE_CREATE_IN_PROGRESS',
    'STREAMING_IMAGE_READY',
    'STREAMING_IMAGE_DELETE_IN_PROGRESS',
    'STREAMING_IMAGE_DELETED',
    'STREAMING_IMAGE_UPDATE_IN_PROGRESS',
    'INTERNAL_ERROR',
    'ACCESS_DENIED',
  ],
  { description: 'The status code.', default: undefined },
)

export const StreamingImageSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StreamingImageDescriptionSchema, t.Unknown()])),
    ec2ImageId: t.Optional(t.Intersect([EC2ImageIdSchema, t.Unknown()])),
    encryptionConfiguration: t.Optional(
      t.Intersect([StreamingImageEncryptionConfigurationSchema, t.Unknown()]),
    ),
    eulaIds: t.Optional(t.Intersect([EulaIdListSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StreamingImageNameSchema, t.Unknown()])),
    owner: t.Optional(t.Intersect([StreamingImageOwnerSchema, t.Unknown()])),
    platform: t.Optional(t.Intersect([StreamingImagePlatformSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([StreamingImageStateSchema, t.Unknown()])),
    statusCode: t.Optional(t.Intersect([StreamingImageStatusCodeSchema, t.Unknown()])),
    statusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    streamingImageId: t.Optional(t.Intersect([StreamingImageIdSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Represents a streaming image resource.</p> <p>Streaming images are used by studio users to select which operating system and software they want to use in a Nimble Studio streaming session.</p> <p>Amazon provides a number of streaming images that include popular 3rd-party software.</p> <p>You can create your own streaming images using an Amazon EC2 machine image that you create for this purpose. You can also include software that your users require.</p>',
  },
)

export const CreateStreamingImageResponseSchema = t.Object({
  streamingImage: t.Optional(t.Intersect([StreamingImageSchema, t.Unknown()])),
})

export const StreamingSessionIdSchema = t.String()

export const StreamingSessionStateSchema = t.UnionEnum(
  [
    'CREATE_IN_PROGRESS',
    'DELETE_IN_PROGRESS',
    'READY',
    'DELETED',
    'CREATE_FAILED',
    'DELETE_FAILED',
    'STOP_IN_PROGRESS',
    'START_IN_PROGRESS',
    'STOPPED',
    'STOP_FAILED',
    'START_FAILED',
  ],
  { description: 'The streaming session state.', default: undefined },
)

export const StreamingSessionStatusCodeSchema = t.UnionEnum(
  [
    'STREAMING_SESSION_READY',
    'STREAMING_SESSION_DELETED',
    'STREAMING_SESSION_CREATE_IN_PROGRESS',
    'STREAMING_SESSION_DELETE_IN_PROGRESS',
    'INTERNAL_ERROR',
    'INSUFFICIENT_CAPACITY',
    'ACTIVE_DIRECTORY_DOMAIN_JOIN_ERROR',
    'NETWORK_CONNECTION_ERROR',
    'INITIALIZATION_SCRIPT_ERROR',
    'DECRYPT_STREAMING_IMAGE_ERROR',
    'NETWORK_INTERFACE_ERROR',
    'STREAMING_SESSION_STOPPED',
    'STREAMING_SESSION_STARTED',
    'STREAMING_SESSION_STOP_IN_PROGRESS',
    'STREAMING_SESSION_START_IN_PROGRESS',
    'AMI_VALIDATION_ERROR',
  ],
  { default: undefined },
)

export const VolumeRetentionModeSchema = t.UnionEnum(['RETAIN', 'DELETE'], { default: undefined })

export const StreamingSessionSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    automaticTerminationMode: t.Optional(
      t.Intersect([AutomaticTerminationModeSchema, t.Unknown()]),
    ),
    backupMode: t.Optional(t.Intersect([SessionBackupModeSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    createdBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ec2InstanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    launchProfileId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    maxBackupsToRetain: t.Optional(
      t.Intersect([StreamConfigurationMaxBackupsToRetainSchema, t.Unknown()]),
    ),
    ownedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    sessionId: t.Optional(t.Intersect([StreamingSessionIdSchema, t.Unknown()])),
    sessionPersistenceMode: t.Optional(t.Intersect([SessionPersistenceModeSchema, t.Unknown()])),
    startedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    startedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    startedFromBackupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([StreamingSessionStateSchema, t.Unknown()])),
    statusCode: t.Optional(t.Intersect([StreamingSessionStatusCodeSchema, t.Unknown()])),
    statusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    stopAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    stoppedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    stoppedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    streamingImageId: t.Optional(t.Intersect([StreamingImageIdSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    terminateAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    updatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    updatedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    volumeConfiguration: t.Optional(t.Intersect([VolumeConfigurationSchema, t.Unknown()])),
    volumeRetentionMode: t.Optional(t.Intersect([VolumeRetentionModeSchema, t.Unknown()])),
  },
  {
    description:
      'A streaming session is a virtual workstation created using a particular launch profile.',
  },
)

export const CreateStreamingSessionResponseSchema = t.Object({
  session: t.Optional(t.Intersect([StreamingSessionSchema, t.Unknown()])),
})

export const StreamingSessionStreamStateSchema = t.UnionEnum(
  [
    'READY',
    'CREATE_IN_PROGRESS',
    'DELETE_IN_PROGRESS',
    'DELETED',
    'CREATE_FAILED',
    'DELETE_FAILED',
  ],
  { default: undefined },
)

export const StreamingSessionStreamStatusCodeSchema = t.UnionEnum(
  [
    'STREAM_CREATE_IN_PROGRESS',
    'STREAM_READY',
    'STREAM_DELETE_IN_PROGRESS',
    'STREAM_DELETED',
    'INTERNAL_ERROR',
    'NETWORK_CONNECTION_ERROR',
  ],
  { default: undefined },
)

export const SensitiveStringSchema = t.String()

export const StreamingSessionStreamSchema = t.Object(
  {
    createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    createdBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    expiresAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ownedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([StreamingSessionStreamStateSchema, t.Unknown()])),
    statusCode: t.Optional(t.Intersect([StreamingSessionStreamStatusCodeSchema, t.Unknown()])),
    streamId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    url: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
  },
  {
    description:
      'A stream is an active connection to a streaming session, enabling a studio user to control the streaming session using a compatible client. Streaming session streams are compatible with the NICE DCV web client, included in the Nimble Studio portal, or the NICE DCV desktop client.',
  },
)

export const CreateStreamingSessionStreamResponseSchema = t.Object({
  stream: t.Optional(t.Intersect([StreamingSessionStreamSchema, t.Unknown()])),
})

export const RoleArnSchema = t.String({ minLength: 0, maxLength: 2048 })

export const StudioDisplayNameSchema = t.String({ minLength: 0, maxLength: 64 })

export const RegionSchema = t.String({
  pattern: '[a-z]{2}-?(iso|gov)?-{1}[a-z]*-{1}[0-9]',
  minLength: 0,
  maxLength: 50,
})

export const StudioStateSchema = t.UnionEnum(
  [
    'CREATE_IN_PROGRESS',
    'READY',
    'UPDATE_IN_PROGRESS',
    'DELETE_IN_PROGRESS',
    'DELETED',
    'DELETE_FAILED',
    'CREATE_FAILED',
    'UPDATE_FAILED',
  ],
  { default: undefined },
)

export const StudioStatusCodeSchema = t.UnionEnum(
  [
    'STUDIO_CREATED',
    'STUDIO_DELETED',
    'STUDIO_UPDATED',
    'STUDIO_CREATE_IN_PROGRESS',
    'STUDIO_UPDATE_IN_PROGRESS',
    'STUDIO_DELETE_IN_PROGRESS',
    'STUDIO_WITH_LAUNCH_PROFILES_NOT_DELETED',
    'STUDIO_WITH_STUDIO_COMPONENTS_NOT_DELETED',
    'STUDIO_WITH_STREAMING_IMAGES_NOT_DELETED',
    'AWS_SSO_NOT_ENABLED',
    'AWS_SSO_ACCESS_DENIED',
    'ROLE_NOT_OWNED_BY_STUDIO_OWNER',
    'ROLE_COULD_NOT_BE_ASSUMED',
    'INTERNAL_ERROR',
    'ENCRYPTION_KEY_NOT_FOUND',
    'ENCRYPTION_KEY_ACCESS_DENIED',
    'AWS_SSO_CONFIGURATION_REPAIRED',
    'AWS_SSO_CONFIGURATION_REPAIR_IN_PROGRESS',
    'AWS_STS_REGION_DISABLED',
  ],
  { description: 'The status code.', default: undefined },
)

export const StudioEncryptionConfigurationKeyArnSchema = t.String({
  pattern: '^arn:.*',
  minLength: 4,
  description: 'The Amazon Resource Name (ARN) for a KMS key that is used to encrypt studio data.',
})

export const StudioEncryptionConfigurationKeyTypeSchema = t.UnionEnum(
  ['AWS_OWNED_KEY', 'CUSTOMER_MANAGED_KEY'],
  { description: 'The type of KMS key that is used to encrypt studio data.', default: undefined },
)

export const StudioEncryptionConfigurationSchema = t.Object(
  {
    keyArn: t.Optional(t.Intersect([StudioEncryptionConfigurationKeyArnSchema, t.Unknown()])),
    keyType: t.Intersect([StudioEncryptionConfigurationKeyTypeSchema, t.Unknown()]),
  },
  { description: 'Configuration of the encryption method that is used for the studio.' },
)

export const StudioNameSchema = t.String({ pattern: '^[a-z0-9]*$', minLength: 3, maxLength: 64 })

export const StudioSchema = t.Object(
  {
    adminRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    displayName: t.Optional(t.Intersect([StudioDisplayNameSchema, t.Unknown()])),
    homeRegion: t.Optional(t.Intersect([RegionSchema, t.Unknown()])),
    ssoClientId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([StudioStateSchema, t.Unknown()])),
    statusCode: t.Optional(t.Intersect([StudioStatusCodeSchema, t.Unknown()])),
    statusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    studioEncryptionConfiguration: t.Optional(
      t.Intersect([StudioEncryptionConfigurationSchema, t.Unknown()]),
    ),
    studioId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    studioName: t.Optional(t.Intersect([StudioNameSchema, t.Unknown()])),
    studioUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    updatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    userRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Represents a studio resource.</p> <p>A studio is the core resource used with Nimble Studio. You must create a studio first, before any other resource type can be created. All other resources you create and manage in Nimble Studio are contained within a studio.</p> <p>When creating a studio, you must provides two IAM roles for use with the Nimble Studio portal. These roles are assumed by your users when they log in to the Nimble Studio portal via IAM Identity Center and your identity source.</p> <p>The user role must have the <code>AmazonNimbleStudio-StudioUser</code> managed policy attached for the portal to function properly.</p> <p>The admin role must have the <code>AmazonNimbleStudio-StudioAdmin</code> managed policy attached for the portal to function properly.</p> <p>Your studio roles must trust the <code>identity.nimble.amazonaws.com</code> service principal to function properly.</p>',
  },
)

export const CreateStudioResponseSchema = t.Object({
  studio: t.Optional(t.Intersect([StudioSchema, t.Unknown()])),
})

export const ActiveDirectoryComputerAttributeNameSchema = t.String({
  minLength: 1,
  maxLength: 40,
  description: 'The name for the LDAP attribute.',
})

export const ActiveDirectoryComputerAttributeValueSchema = t.String({
  minLength: 1,
  maxLength: 64,
  description: 'The value for the LDAP attribute.',
})

export const ActiveDirectoryComputerAttributeSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ActiveDirectoryComputerAttributeNameSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([ActiveDirectoryComputerAttributeValueSchema, t.Unknown()])),
  },
  {
    description:
      'An LDAP attribute of an Active Directory computer account, in the form of a name:value pair.',
  },
)

export const ActiveDirectoryComputerAttributeListSchema = t.Array(
  ActiveDirectoryComputerAttributeSchema,
  {
    minItems: 0,
    maxItems: 50,
    description:
      'A collection of LDAP attributes to apply to Active Directory computer accounts that are created for streaming sessions.',
  },
)

export const DirectoryIdSchema = t.String()

export const ActiveDirectoryOrganizationalUnitDistinguishedNameSchema = t.String({
  minLength: 1,
  maxLength: 2000,
  description:
    'The fully-qualified distinguished name of the organizational unit to place the computer account in.',
})

export const ActiveDirectoryConfigurationSchema = t.Object(
  {
    computerAttributes: t.Optional(
      t.Intersect([ActiveDirectoryComputerAttributeListSchema, t.Unknown()]),
    ),
    directoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
    organizationalUnitDistinguishedName: t.Optional(
      t.Intersect([ActiveDirectoryOrganizationalUnitDistinguishedNameSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The configuration for a Directory Service for Microsoft Active Directory studio resource.',
  },
)

export const ComputeFarmConfigurationSchema = t.Object(
  {
    activeDirectoryUser: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    endpoint: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
  },
  { description: 'The configuration for a render farm that is associated with a studio resource.' },
)

export const LicenseServiceConfigurationSchema = t.Object(
  { endpoint: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])) },
  {
    description:
      'The configuration for a license service that is associated with a studio resource.',
  },
)

export const LinuxMountPointSchema = t.String({
  pattern: '^(/?|(\\$HOME)?(/[^/\\n\\s\\\\]+)*)$',
  minLength: 0,
  maxLength: 128,
})

export const WindowsMountDriveSchema = t.String({ pattern: '^[A-Z]$' })

export const SharedFileSystemConfigurationSchema = t.Object(
  {
    endpoint: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
    fileSystemId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    linuxMountPoint: t.Optional(t.Intersect([LinuxMountPointSchema, t.Unknown()])),
    shareName: t.Optional(t.Intersect([SensitiveStringSchema, t.Unknown()])),
    windowsMountDrive: t.Optional(t.Intersect([WindowsMountDriveSchema, t.Unknown()])),
  },
  {
    description:
      'The configuration for a shared file storage system that is associated with a studio resource.',
  },
)

export const StudioComponentConfigurationSchema = t.Object(
  {
    activeDirectoryConfiguration: t.Optional(
      t.Intersect([ActiveDirectoryConfigurationSchema, t.Unknown()]),
    ),
    computeFarmConfiguration: t.Optional(
      t.Intersect([ComputeFarmConfigurationSchema, t.Unknown()]),
    ),
    licenseServiceConfiguration: t.Optional(
      t.Intersect([LicenseServiceConfigurationSchema, t.Unknown()]),
    ),
    sharedFileSystemConfiguration: t.Optional(
      t.Intersect([SharedFileSystemConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'The configuration of the studio component, based on component type.' },
)

export const StudioComponentDescriptionSchema = t.String({ minLength: 0, maxLength: 256 })

export const SecurityGroupIdSchema = t.String()

export const StudioComponentSecurityGroupIdListSchema = t.Array(SecurityGroupIdSchema, {
  minItems: 0,
  maxItems: 30,
})

export const LaunchProfilePlatformSchema = t.UnionEnum(['LINUX', 'WINDOWS'], { default: undefined })

export const StudioComponentInitializationScriptRunContextSchema = t.UnionEnum(
  ['SYSTEM_INITIALIZATION', 'USER_INITIALIZATION'],
  { default: undefined },
)

export const StudioComponentInitializationScriptContentSchema = t.String({
  minLength: 1,
  maxLength: 5120,
})

export const StudioComponentInitializationScriptSchema = t.Object(
  {
    launchProfileProtocolVersion: t.Optional(
      t.Intersect([LaunchProfileProtocolVersionSchema, t.Unknown()]),
    ),
    platform: t.Optional(t.Intersect([LaunchProfilePlatformSchema, t.Unknown()])),
    runContext: t.Optional(
      t.Intersect([StudioComponentInitializationScriptRunContextSchema, t.Unknown()]),
    ),
    script: t.Optional(
      t.Intersect([StudioComponentInitializationScriptContentSchema, t.Unknown()]),
    ),
  },
  { description: 'Initialization scripts for studio components.' },
)

export const StudioComponentInitializationScriptListSchema = t.Array(
  StudioComponentInitializationScriptSchema,
)

export const StudioComponentNameSchema = t.String({ minLength: 0, maxLength: 64 })

export const ScriptParameterKeySchema = t.String({
  pattern: '^[a-zA-Z_][a-zA-Z0-9_]+$',
  minLength: 1,
  maxLength: 64,
  description: 'A script parameter key.',
})

export const ScriptParameterValueSchema = t.String({
  minLength: 1,
  maxLength: 256,
  description: 'A script parameter value.',
})

export const ScriptParameterKeyValueSchema = t.Object(
  {
    key: t.Optional(t.Intersect([ScriptParameterKeySchema, t.Unknown()])),
    value: t.Optional(t.Intersect([ScriptParameterValueSchema, t.Unknown()])),
  },
  { description: 'A parameter for a studio component script, in the form of a key-value pair.' },
)

export const StudioComponentScriptParameterKeyValueListSchema = t.Array(
  ScriptParameterKeyValueSchema,
  { minItems: 0, maxItems: 30 },
)

export const StudioComponentStateSchema = t.UnionEnum(
  [
    'CREATE_IN_PROGRESS',
    'READY',
    'UPDATE_IN_PROGRESS',
    'DELETE_IN_PROGRESS',
    'DELETED',
    'DELETE_FAILED',
    'CREATE_FAILED',
    'UPDATE_FAILED',
  ],
  {
    description:
      '<p>The current state of the studio component resource.</p> <p>While a studio component is being created, modified, or deleted, its state will be <code>CREATE_IN_PROGRESS</code>, <code>UPDATE_IN_PROGRESS</code>, or <code>DELETE_IN_PROGRESS</code>.</p> <p>These are called <i>transition states</i>.</p> <p>No modifications may be made to the studio component while it is in a transition state.</p> <p>If creation of the resource fails, the state will change to <code>CREATE_FAILED</code>. The resource <code>StatusCode</code> and <code>StatusMessage</code> will provide more information of why creation failed. The resource in this state will automatically be deleted from your account after a period of time.</p> <p>If updating the resource fails, the state will change to <code>UPDATE_FAILED</code>. The resource <code>StatusCode</code> and <code>StatusMessage</code> will provide more information of why the update failed. The resource will be returned to the state it was in when the update request was invoked.</p> <p>If deleting the resource fails, the state will change to <code>DELETE_FAILED</code>. The resource <code>StatusCode</code> and <code>StatusMessage</code> will provide more information of why the update failed. The resource will be returned to the state it was in when the update request was invoked. After the resource is deleted successfully, it will change to the <code>DELETED</code> state. The resource will no longer count against service quotas and cannot be used or acted upon any futher. It will be removed from your account after a period of time.</p>',
    default: undefined,
  },
)

export const StudioComponentStatusCodeSchema = t.UnionEnum(
  [
    'ACTIVE_DIRECTORY_ALREADY_EXISTS',
    'STUDIO_COMPONENT_CREATED',
    'STUDIO_COMPONENT_UPDATED',
    'STUDIO_COMPONENT_DELETED',
    'ENCRYPTION_KEY_ACCESS_DENIED',
    'ENCRYPTION_KEY_NOT_FOUND',
    'STUDIO_COMPONENT_CREATE_IN_PROGRESS',
    'STUDIO_COMPONENT_UPDATE_IN_PROGRESS',
    'STUDIO_COMPONENT_DELETE_IN_PROGRESS',
    'INTERNAL_ERROR',
  ],
  {
    description:
      '<p>The current status of the studio component resource.</p> <p>When the resource is in the <code>READY</code> state, the status code signals what the last mutation made to the resource was.</p> <p>When the resource is in a <code>CREATE_FAILED</code>, <code>UPDATE_FAILED</code>, or <code>DELETE_FAILED</code> state, the status code signals what went wrong and why the mutation failed.</p>',
    default: undefined,
  },
)

export const StudioComponentIdSchema = t.String({
  pattern: '^[a-zA-Z0-9-_]*$',
  minLength: 0,
  maxLength: 22,
})

export const StudioComponentSubtypeSchema = t.UnionEnum(
  ['AWS_MANAGED_MICROSOFT_AD', 'AMAZON_FSX_FOR_WINDOWS', 'AMAZON_FSX_FOR_LUSTRE', 'CUSTOM'],
  { default: undefined },
)

export const StudioComponentTypeSchema = t.UnionEnum(
  ['ACTIVE_DIRECTORY', 'SHARED_FILE_SYSTEM', 'COMPUTE_FARM', 'LICENSE_SERVICE', 'CUSTOM'],
  { default: undefined },
)

export const StudioComponentSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    configuration: t.Optional(t.Intersect([StudioComponentConfigurationSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    createdBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StudioComponentDescriptionSchema, t.Unknown()])),
    ec2SecurityGroupIds: t.Optional(
      t.Intersect([StudioComponentSecurityGroupIdListSchema, t.Unknown()]),
    ),
    initializationScripts: t.Optional(
      t.Intersect([StudioComponentInitializationScriptListSchema, t.Unknown()]),
    ),
    name: t.Optional(t.Intersect([StudioComponentNameSchema, t.Unknown()])),
    runtimeRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    scriptParameters: t.Optional(
      t.Intersect([StudioComponentScriptParameterKeyValueListSchema, t.Unknown()]),
    ),
    secureInitializationRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([StudioComponentStateSchema, t.Unknown()])),
    statusCode: t.Optional(t.Intersect([StudioComponentStatusCodeSchema, t.Unknown()])),
    statusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    studioComponentId: t.Optional(t.Intersect([StudioComponentIdSchema, t.Unknown()])),
    subtype: t.Optional(t.Intersect([StudioComponentSubtypeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([StudioComponentTypeSchema, t.Unknown()])),
    updatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    updatedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "<p>A studio component represents a network resource to be used by a studio's users and workflows. A typical studio contains studio components for each of the following: render farm, Active Directory, licensing, and file system.</p> <p>Access to a studio component is managed by specifying security groups for the resource, as well as its endpoint.</p> <p>A studio component also has a set of initialization scripts that are returned by <code>GetLaunchProfileInitialization</code>. These initialization scripts run on streaming sessions when they start. They provide users with flexibility in controlling how the studio resources are configured on a streaming session.</p>",
  },
)

export const CreateStudioComponentResponseSchema = t.Object({
  studioComponent: t.Optional(t.Intersect([StudioComponentSchema, t.Unknown()])),
})

export const DeleteLaunchProfileResponseSchema = t.Object({
  launchProfile: t.Optional(t.Intersect([LaunchProfileSchema, t.Unknown()])),
})

export const DeleteLaunchProfileMemberResponseSchema = t.Object({})

export const DeleteStreamingImageResponseSchema = t.Object({
  streamingImage: t.Optional(t.Intersect([StreamingImageSchema, t.Unknown()])),
})

export const DeleteStreamingSessionResponseSchema = t.Object({
  session: t.Optional(t.Intersect([StreamingSessionSchema, t.Unknown()])),
})

export const DeleteStudioResponseSchema = t.Object({
  studio: t.Intersect([StudioSchema, t.Unknown()]),
})

export const DeleteStudioComponentResponseSchema = t.Object({
  studioComponent: t.Optional(t.Intersect([StudioComponentSchema, t.Unknown()])),
})

export const DeleteStudioMemberResponseSchema = t.Object({})

export const EulaNameSchema = t.String({ minLength: 0, maxLength: 64 })

export const EulaSchema = t.Object(
  {
    content: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    eulaId: t.Optional(t.Intersect([EulaIdSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([EulaNameSchema, t.Unknown()])),
    updatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Represents a EULA resource.' },
)

export const GetEulaResponseSchema = t.Object({
  eula: t.Optional(t.Intersect([EulaSchema, t.Unknown()])),
})

export const GetLaunchProfileResponseSchema = t.Object({
  launchProfile: t.Optional(t.Intersect([LaunchProfileSchema, t.Unknown()])),
})

export const StreamingImageListSchema = t.Array(StreamingImageSchema)

export const StudioComponentSummarySchema = t.Object(
  {
    createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    createdBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StudioComponentDescriptionSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StudioComponentNameSchema, t.Unknown()])),
    studioComponentId: t.Optional(t.Intersect([StudioComponentIdSchema, t.Unknown()])),
    subtype: t.Optional(t.Intersect([StudioComponentSubtypeSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([StudioComponentTypeSchema, t.Unknown()])),
    updatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    updatedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: "The studio component's summary." },
)

export const StudioComponentSummaryListSchema = t.Array(StudioComponentSummarySchema)

export const GetLaunchProfileDetailsResponseSchema = t.Object({
  launchProfile: t.Optional(t.Intersect([LaunchProfileSchema, t.Unknown()])),
  streamingImages: t.Optional(t.Intersect([StreamingImageListSchema, t.Unknown()])),
  studioComponentSummaries: t.Optional(
    t.Intersect([StudioComponentSummaryListSchema, t.Unknown()]),
  ),
})

export const ActiveDirectoryDnsIpAddressSchema = t.String()

export const ActiveDirectoryDnsIpAddressListSchema = t.Array(ActiveDirectoryDnsIpAddressSchema, {
  minItems: 0,
  maxItems: 10,
})

export const LaunchProfileInitializationActiveDirectorySchema = t.Object(
  {
    computerAttributes: t.Optional(
      t.Intersect([ActiveDirectoryComputerAttributeListSchema, t.Unknown()]),
    ),
    directoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
    directoryName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    dnsIpAddresses: t.Optional(t.Intersect([ActiveDirectoryDnsIpAddressListSchema, t.Unknown()])),
    organizationalUnitDistinguishedName: t.Optional(
      t.Intersect([ActiveDirectoryOrganizationalUnitDistinguishedNameSchema, t.Unknown()]),
    ),
    studioComponentId: t.Optional(t.Intersect([StudioComponentIdSchema, t.Unknown()])),
    studioComponentName: t.Optional(t.Intersect([StudioComponentNameSchema, t.Unknown()])),
  },
  {
    description:
      'The launch profile initialization Active Directory contains information required for the launch profile to connect to the Active Directory.',
  },
)

export const LaunchProfileSecurityGroupIdListSchema = t.Array(SecurityGroupIdSchema, {
  minItems: 1,
})

export const LaunchPurposeSchema = t.String({
  pattern: '^[A-Z0-9_]+$',
  minLength: 0,
  maxLength: 64,
  description: 'The launch purpose.',
})

export const LaunchProfileInitializationScriptSchema = t.Object(
  {
    runtimeRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    script: t.Optional(
      t.Intersect([StudioComponentInitializationScriptContentSchema, t.Unknown()]),
    ),
    secureInitializationRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    studioComponentId: t.Optional(t.Intersect([StudioComponentIdSchema, t.Unknown()])),
    studioComponentName: t.Optional(t.Intersect([StudioComponentNameSchema, t.Unknown()])),
  },
  {
    description:
      'The launch profile initialization script is used when start streaming session runs.',
  },
)

export const LaunchProfileInitializationScriptListSchema = t.Array(
  LaunchProfileInitializationScriptSchema,
)

export const LaunchProfileInitializationSchema = t.Object(
  {
    activeDirectory: t.Optional(
      t.Intersect([LaunchProfileInitializationActiveDirectorySchema, t.Unknown()]),
    ),
    ec2SecurityGroupIds: t.Optional(
      t.Intersect([LaunchProfileSecurityGroupIdListSchema, t.Unknown()]),
    ),
    launchProfileId: t.Optional(t.Intersect([LaunchProfileIdSchema, t.Unknown()])),
    launchProfileProtocolVersion: t.Optional(
      t.Intersect([LaunchProfileProtocolVersionSchema, t.Unknown()]),
    ),
    launchPurpose: t.Optional(t.Intersect([LaunchPurposeSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([LaunchProfileNameSchema, t.Unknown()])),
    platform: t.Optional(t.Intersect([LaunchProfilePlatformSchema, t.Unknown()])),
    systemInitializationScripts: t.Optional(
      t.Intersect([LaunchProfileInitializationScriptListSchema, t.Unknown()]),
    ),
    userInitializationScripts: t.Optional(
      t.Intersect([LaunchProfileInitializationScriptListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>A launch profile initialization contains information required for a workstation or server to connect to a launch profile.</p> <p>This includes scripts, endpoints, security groups, subnets, and other configuration.</p>',
  },
)

export const GetLaunchProfileInitializationResponseSchema = t.Object({
  launchProfileInitialization: t.Optional(
    t.Intersect([LaunchProfileInitializationSchema, t.Unknown()]),
  ),
})

export const LaunchProfilePersonaSchema = t.Literal('USER')

export const LaunchProfileMembershipSchema = t.Object(
  {
    identityStoreId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    persona: t.Optional(t.Intersect([LaunchProfilePersonaSchema, t.Unknown()])),
    principalId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    sid: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Studio admins can use launch profile membership to delegate launch profile access to studio users in the Nimble Studio portal without writing or maintaining complex IAM policies. A launch profile member is a user association from your studio identity source who is granted permissions to a launch profile.</p> <p>A launch profile member (type USER) provides the following permissions to that launch profile:</p> <ul> <li> <p>GetLaunchProfile</p> </li> <li> <p>GetLaunchProfileInitialization</p> </li> <li> <p>GetLaunchProfileMembers</p> </li> <li> <p>GetLaunchProfileMember</p> </li> <li> <p>CreateStreamingSession</p> </li> <li> <p>GetLaunchProfileDetails</p> </li> </ul>',
  },
)

export const GetLaunchProfileMemberResponseSchema = t.Object({
  member: t.Optional(t.Intersect([LaunchProfileMembershipSchema, t.Unknown()])),
})

export const GetStreamingImageResponseSchema = t.Object({
  streamingImage: t.Optional(t.Intersect([StreamingImageSchema, t.Unknown()])),
})

export const GetStreamingSessionResponseSchema = t.Object({
  session: t.Optional(t.Intersect([StreamingSessionSchema, t.Unknown()])),
})

export const StreamingSessionBackupSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    backupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    createdAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    launchProfileId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ownedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    sessionId: t.Optional(t.Intersect([StreamingSessionIdSchema, t.Unknown()])),
    state: t.Optional(StreamingSessionStateSchema),
    statusCode: t.Optional(t.Intersect([StreamingSessionStatusCodeSchema, t.Unknown()])),
    statusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { description: 'Information about the streaming session backup.' },
)

export const GetStreamingSessionBackupResponseSchema = t.Object({
  streamingSessionBackup: t.Optional(t.Intersect([StreamingSessionBackupSchema, t.Unknown()])),
})

export const GetStreamingSessionStreamResponseSchema = t.Object({
  stream: t.Optional(t.Intersect([StreamingSessionStreamSchema, t.Unknown()])),
})

export const GetStudioResponseSchema = t.Object({
  studio: t.Intersect([StudioSchema, t.Unknown()]),
})

export const GetStudioComponentResponseSchema = t.Object({
  studioComponent: t.Optional(t.Intersect([StudioComponentSchema, t.Unknown()])),
})

export const StudioPersonaSchema = t.Literal('ADMINISTRATOR')

export const StudioMembershipSchema = t.Object(
  {
    identityStoreId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    persona: t.Optional(t.Intersect([StudioPersonaSchema, t.Unknown()])),
    principalId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    sid: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "<p>A studio member is an association of a user from your studio identity source to elevated permissions that they are granted in the studio.</p> <p>When you add a user to your studio using the Nimble Studio console, they are given access to the studio's IAM Identity Center application and are given access to log in to the Nimble Studio portal. These users have the permissions provided by the studio's user IAM role and do not appear in the studio membership collection. Only studio admins appear in studio membership.</p> <p>When you add a user to studio membership with the ADMIN persona, upon logging in to the Nimble Studio portal, they are granted permissions specified by the Studio's Admin IAM role.</p>",
  },
)

export const GetStudioMemberResponseSchema = t.Object({
  member: t.Optional(t.Intersect([StudioMembershipSchema, t.Unknown()])),
})

export const ListEulaAcceptancesResponseSchema = t.Object({
  eulaAcceptances: t.Optional(t.Intersect([EulaAcceptanceListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const EulaListSchema = t.Array(EulaSchema)

export const ListEulasResponseSchema = t.Object({
  eulas: t.Optional(t.Intersect([EulaListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const LaunchProfileMembershipListSchema = t.Array(LaunchProfileMembershipSchema, {
  minItems: 0,
  maxItems: 20,
})

export const ListLaunchProfileMembersResponseSchema = t.Object({
  members: t.Optional(t.Intersect([LaunchProfileMembershipListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const LaunchProfileListSchema = t.Array(LaunchProfileSchema)

export const ListLaunchProfilesResponseSchema = t.Object({
  launchProfiles: t.Optional(t.Intersect([LaunchProfileListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListStreamingImagesResponseSchema = t.Object({
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  streamingImages: t.Optional(t.Intersect([StreamingImageListSchema, t.Unknown()])),
})

export const StreamingSessionBackupListSchema = t.Array(StreamingSessionBackupSchema)

export const ListStreamingSessionBackupsResponseSchema = t.Object({
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  streamingSessionBackups: t.Optional(t.Intersect([StreamingSessionBackupListSchema, t.Unknown()])),
})

export const StreamingSessionListSchema = t.Array(StreamingSessionSchema)

export const ListStreamingSessionsResponseSchema = t.Object({
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  sessions: t.Optional(t.Intersect([StreamingSessionListSchema, t.Unknown()])),
})

export const StudioComponentListSchema = t.Array(StudioComponentSchema, {
  minItems: 0,
  maxItems: 50,
})

export const ListStudioComponentsResponseSchema = t.Object({
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  studioComponents: t.Optional(t.Intersect([StudioComponentListSchema, t.Unknown()])),
})

export const StudioMembershipListSchema = t.Array(StudioMembershipSchema, {
  minItems: 0,
  maxItems: 20,
})

export const ListStudioMembersResponseSchema = t.Object({
  members: t.Optional(t.Intersect([StudioMembershipListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const StudioListSchema = t.Array(StudioSchema)

export const ListStudiosResponseSchema = t.Object({
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  studios: t.Intersect([StudioListSchema, t.Unknown()]),
})

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const PutLaunchProfileMembersResponseSchema = t.Object({})

export const NewLaunchProfileMemberSchema = t.Object(
  {
    persona: t.Intersect([LaunchProfilePersonaSchema, t.Unknown()]),
    principalId: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'A new member that is added to a launch profile.' },
)

export const PutStudioMembersResponseSchema = t.Object({})

export const NewStudioMemberSchema = t.Object(
  {
    persona: t.Intersect([StudioPersonaSchema, t.Unknown()]),
    principalId: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: "A new studio user's membership." },
)

export const StartStreamingSessionResponseSchema = t.Object({
  session: t.Optional(StreamingSessionSchema),
})

export const StartStudioSSOConfigurationRepairResponseSchema = t.Object({
  studio: t.Intersect([StudioSchema, t.Unknown()]),
})

export const StopStreamingSessionResponseSchema = t.Object({
  session: t.Optional(StreamingSessionSchema),
})

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const UpdateLaunchProfileResponseSchema = t.Object({
  launchProfile: t.Optional(t.Intersect([LaunchProfileSchema, t.Unknown()])),
})

export const UpdateLaunchProfileMemberResponseSchema = t.Object({
  member: t.Optional(t.Intersect([LaunchProfileMembershipSchema, t.Unknown()])),
})

export const UpdateStreamingImageResponseSchema = t.Object({
  streamingImage: t.Optional(StreamingImageSchema),
})

export const UpdateStudioResponseSchema = t.Object({
  studio: t.Intersect([StudioSchema, t.Unknown()]),
})

export const UpdateStudioComponentResponseSchema = t.Object({
  studioComponent: t.Optional(t.Intersect([StudioComponentSchema, t.Unknown()])),
})

export const ClientTokenSchema = t.String({ minLength: 1, maxLength: 64 })

export const AcceptEulasRequestSchema = t.Object(
  { eulaIds: t.Optional(t.Intersect([EulaIdListSchema, t.Unknown()])) },
  { title: 'AcceptEulasRequest' },
)

export const StreamConfigurationCreateSchema = t.Object(
  {
    automaticTerminationMode: t.Optional(
      t.Intersect([AutomaticTerminationModeSchema, t.Unknown()]),
    ),
    clipboardMode: t.Intersect([StreamingClipboardModeSchema, t.Unknown()]),
    ec2InstanceTypes: t.Intersect([StreamingInstanceTypeListSchema, t.Unknown()]),
    maxSessionLengthInMinutes: t.Optional(
      t.Intersect([StreamConfigurationMaxSessionLengthInMinutesSchema, t.Unknown()]),
    ),
    maxStoppedSessionLengthInMinutes: t.Optional(
      t.Intersect([StreamConfigurationMaxStoppedSessionLengthInMinutesSchema, t.Unknown()]),
    ),
    sessionBackup: t.Optional(t.Intersect([StreamConfigurationSessionBackupSchema, t.Unknown()])),
    sessionPersistenceMode: t.Optional(t.Intersect([SessionPersistenceModeSchema, t.Unknown()])),
    sessionStorage: t.Optional(t.Intersect([StreamConfigurationSessionStorageSchema, t.Unknown()])),
    streamingImageIds: t.Intersect([StreamingImageIdListSchema, t.Unknown()]),
    volumeConfiguration: t.Optional(t.Intersect([VolumeConfigurationSchema, t.Unknown()])),
  },
  { description: 'Configuration for streaming workstations created using this launch profile.' },
)

export const CreateLaunchProfileRequestSchema = t.Object(
  {
    description: t.Optional(t.Intersect([LaunchProfileDescriptionSchema, t.Unknown()])),
    ec2SubnetIds: t.Intersect([EC2SubnetIdListSchema, t.Unknown()]),
    launchProfileProtocolVersions: t.Intersect([
      LaunchProfileProtocolVersionListSchema,
      t.Unknown(),
    ]),
    name: t.Intersect([LaunchProfileNameSchema, t.Unknown()]),
    streamConfiguration: t.Intersect([StreamConfigurationCreateSchema, t.Unknown()]),
    studioComponentIds: t.Intersect([LaunchProfileStudioComponentIdListSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateLaunchProfileRequest' },
)

export const CreateStreamingImageRequestSchema = t.Object(
  {
    description: t.Optional(t.Intersect([StreamingImageDescriptionSchema, t.Unknown()])),
    ec2ImageId: t.Intersect([EC2ImageIdSchema, t.Unknown()]),
    name: t.Intersect([StreamingImageNameSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateStreamingImageRequest' },
)

export const CreateStreamingSessionRequestSchema = t.Object(
  {
    ec2InstanceType: t.Optional(t.Intersect([StreamingInstanceTypeSchema, t.Unknown()])),
    launchProfileId: t.Intersect([StringSchema, t.Unknown()]),
    ownedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    streamingImageId: t.Optional(t.Intersect([StreamingImageIdSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateStreamingSessionRequest' },
)

export const StreamingSessionStreamExpirationInSecondsSchema = t.Integer({
  minimum: 60,
  maximum: 3600,
})

export const CreateStreamingSessionStreamRequestSchema = t.Object(
  {
    expirationInSeconds: t.Optional(
      t.Intersect([StreamingSessionStreamExpirationInSecondsSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateStreamingSessionStreamRequest' },
)

export const CreateStudioComponentRequestSchema = t.Object(
  {
    configuration: t.Optional(t.Intersect([StudioComponentConfigurationSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StudioComponentDescriptionSchema, t.Unknown()])),
    ec2SecurityGroupIds: t.Optional(
      t.Intersect([StudioComponentSecurityGroupIdListSchema, t.Unknown()]),
    ),
    initializationScripts: t.Optional(
      t.Intersect([StudioComponentInitializationScriptListSchema, t.Unknown()]),
    ),
    name: t.Intersect([StudioComponentNameSchema, t.Unknown()]),
    runtimeRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    scriptParameters: t.Optional(
      t.Intersect([StudioComponentScriptParameterKeyValueListSchema, t.Unknown()]),
    ),
    secureInitializationRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    subtype: t.Optional(t.Intersect([StudioComponentSubtypeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    type: t.Intersect([StudioComponentTypeSchema, t.Unknown()]),
  },
  { title: 'CreateStudioComponentRequest' },
)

export const CreateStudioRequestSchema = t.Object(
  {
    adminRoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    displayName: t.Intersect([StudioDisplayNameSchema, t.Unknown()]),
    studioEncryptionConfiguration: t.Optional(
      t.Intersect([StudioEncryptionConfigurationSchema, t.Unknown()]),
    ),
    studioName: t.Intersect([StudioNameSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    userRoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
  },
  { title: 'CreateStudioRequest' },
)

export const DeleteLaunchProfileMemberRequestSchema = t.Object(
  {},
  { title: 'DeleteLaunchProfileMemberRequest' },
)

export const DeleteLaunchProfileRequestSchema = t.Object(
  {},
  { title: 'DeleteLaunchProfileRequest' },
)

export const DeleteStreamingImageRequestSchema = t.Object(
  {},
  { title: 'DeleteStreamingImageRequest' },
)

export const DeleteStreamingSessionRequestSchema = t.Object(
  {},
  { title: 'DeleteStreamingSessionRequest' },
)

export const DeleteStudioComponentRequestSchema = t.Object(
  {},
  { title: 'DeleteStudioComponentRequest' },
)

export const DeleteStudioMemberRequestSchema = t.Object({}, { title: 'DeleteStudioMemberRequest' })

export const DeleteStudioRequestSchema = t.Object({}, { title: 'DeleteStudioRequest' })

export const GetEulaRequestSchema = t.Object({}, { title: 'GetEulaRequest' })

export const GetLaunchProfileDetailsRequestSchema = t.Object(
  {},
  { title: 'GetLaunchProfileDetailsRequest' },
)

export const StringListSchema = t.Array(StringSchema)

export const GetLaunchProfileInitializationRequestSchema = t.Object(
  {},
  { title: 'GetLaunchProfileInitializationRequest' },
)

export const GetLaunchProfileMemberRequestSchema = t.Object(
  {},
  { title: 'GetLaunchProfileMemberRequest' },
)

export const GetLaunchProfileRequestSchema = t.Object({}, { title: 'GetLaunchProfileRequest' })

export const GetStreamingImageRequestSchema = t.Object({}, { title: 'GetStreamingImageRequest' })

export const GetStreamingSessionBackupRequestSchema = t.Object(
  {},
  { title: 'GetStreamingSessionBackupRequest' },
)

export const GetStreamingSessionRequestSchema = t.Object(
  {},
  { title: 'GetStreamingSessionRequest' },
)

export const GetStreamingSessionStreamRequestSchema = t.Object(
  {},
  { title: 'GetStreamingSessionStreamRequest' },
)

export const GetStudioComponentRequestSchema = t.Object({}, { title: 'GetStudioComponentRequest' })

export const GetStudioMemberRequestSchema = t.Object({}, { title: 'GetStudioMemberRequest' })

export const GetStudioRequestSchema = t.Object({}, { title: 'GetStudioRequest' })

export const LaunchProfileStateListSchema = t.Array(LaunchProfileStateSchema)

export const ListEulaAcceptancesRequestSchema = t.Object(
  {},
  { title: 'ListEulaAcceptancesRequest' },
)

export const ListEulasRequestSchema = t.Object({}, { title: 'ListEulasRequest' })

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListLaunchProfileMembersRequestSchema = t.Object(
  {},
  { title: 'ListLaunchProfileMembersRequest' },
)

export const ListLaunchProfilesRequestSchema = t.Object({}, { title: 'ListLaunchProfilesRequest' })

export const ListStreamingImagesRequestSchema = t.Object(
  {},
  { title: 'ListStreamingImagesRequest' },
)

export const ListStreamingSessionBackupsRequestSchema = t.Object(
  {},
  { title: 'ListStreamingSessionBackupsRequest' },
)

export const ListStreamingSessionsRequestSchema = t.Object(
  {},
  { title: 'ListStreamingSessionsRequest' },
)

export const StudioComponentStateListSchema = t.Array(StudioComponentStateSchema)

export const StudioComponentTypeListSchema = t.Array(StudioComponentTypeSchema)

export const ListStudioComponentsRequestSchema = t.Object(
  {},
  { title: 'ListStudioComponentsRequest' },
)

export const ListStudioMembersRequestSchema = t.Object({}, { title: 'ListStudioMembersRequest' })

export const ListStudiosRequestSchema = t.Object({}, { title: 'ListStudiosRequest' })

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const NewLaunchProfileMemberListSchema = t.Array(NewLaunchProfileMemberSchema, {
  minItems: 1,
  maxItems: 20,
})

export const NewStudioMemberListSchema = t.Array(NewStudioMemberSchema, {
  minItems: 1,
  maxItems: 20,
})

export const PutLaunchProfileMembersRequestSchema = t.Object(
  {
    identityStoreId: t.Intersect([StringSchema, t.Unknown()]),
    members: t.Intersect([NewLaunchProfileMemberListSchema, t.Unknown()]),
  },
  { title: 'PutLaunchProfileMembersRequest' },
)

export const PutStudioMembersRequestSchema = t.Object(
  {
    identityStoreId: t.Intersect([StringSchema, t.Unknown()]),
    members: t.Intersect([NewStudioMemberListSchema, t.Unknown()]),
  },
  { title: 'PutStudioMembersRequest' },
)

export const StartStreamingSessionRequestSchema = t.Object(
  { backupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { title: 'StartStreamingSessionRequest' },
)

export const StartStudioSSOConfigurationRepairRequestSchema = t.Object(
  {},
  { title: 'StartStudioSSOConfigurationRepairRequest' },
)

export const StopStreamingSessionRequestSchema = t.Object(
  { volumeRetentionMode: t.Optional(t.Intersect([VolumeRetentionModeSchema, t.Unknown()])) },
  { title: 'StopStreamingSessionRequest' },
)

export const TagResourceRequestSchema = t.Object(
  { tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateLaunchProfileMemberRequestSchema = t.Object(
  { persona: t.Intersect([LaunchProfilePersonaSchema, t.Unknown()]) },
  { title: 'UpdateLaunchProfileMemberRequest' },
)

export const UpdateLaunchProfileRequestSchema = t.Object(
  {
    description: t.Optional(t.Intersect([LaunchProfileDescriptionSchema, t.Unknown()])),
    launchProfileProtocolVersions: t.Optional(
      t.Intersect([LaunchProfileProtocolVersionListSchema, t.Unknown()]),
    ),
    name: t.Optional(t.Intersect([LaunchProfileNameSchema, t.Unknown()])),
    streamConfiguration: t.Optional(t.Intersect([StreamConfigurationCreateSchema, t.Unknown()])),
    studioComponentIds: t.Optional(
      t.Intersect([LaunchProfileStudioComponentIdListSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateLaunchProfileRequest' },
)

export const UpdateStreamingImageRequestSchema = t.Object(
  {
    description: t.Optional(t.Intersect([StreamingImageDescriptionSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([StreamingImageNameSchema, t.Unknown()])),
  },
  { title: 'UpdateStreamingImageRequest' },
)

export const UpdateStudioComponentRequestSchema = t.Object(
  {
    configuration: t.Optional(t.Intersect([StudioComponentConfigurationSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StudioComponentDescriptionSchema, t.Unknown()])),
    ec2SecurityGroupIds: t.Optional(
      t.Intersect([StudioComponentSecurityGroupIdListSchema, t.Unknown()]),
    ),
    initializationScripts: t.Optional(
      t.Intersect([StudioComponentInitializationScriptListSchema, t.Unknown()]),
    ),
    name: t.Optional(t.Intersect([StudioComponentNameSchema, t.Unknown()])),
    runtimeRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    scriptParameters: t.Optional(
      t.Intersect([StudioComponentScriptParameterKeyValueListSchema, t.Unknown()]),
    ),
    secureInitializationRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    subtype: t.Optional(t.Intersect([StudioComponentSubtypeSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([StudioComponentTypeSchema, t.Unknown()])),
  },
  { title: 'UpdateStudioComponentRequest' },
)

export const UpdateStudioRequestSchema = t.Object(
  {
    adminRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    displayName: t.Optional(t.Intersect([StudioDisplayNameSchema, t.Unknown()])),
    userRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  },
  { title: 'UpdateStudioRequest' },
)
