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

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const EulaAcceptanceIdSchema = Type.String({
  ref: 'EulaAcceptanceId',
  pattern: '^[a-zA-Z0-9-_]*$',
  minLength: 0,
  maxLength: 22,
  description: 'The EULA acceptance ID.',
})

export type EulaAcceptanceId = Static<typeof EulaAcceptanceIdSchema>

export const EulaIdSchema = Type.String({
  ref: 'EulaId',
  pattern: '^[a-zA-Z0-9-_]*$',
  minLength: 0,
  maxLength: 22,
  description: 'Represents a EULA resource.',
})

export type EulaId = Static<typeof EulaIdSchema>

export const EulaAcceptanceSchema = Type.Object(
  {
    acceptedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The ISO timestamp in seconds for when the EULA was accepted.' }),
      ]),
    ),
    acceptedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The ID of the person who accepted the EULA.' }),
      ]),
    ),
    accepteeId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the acceptee.' })]),
    ),
    eulaAcceptanceId: Type.Optional(
      Type.Intersect([
        EulaAcceptanceIdSchema,
        Type.Any({ description: 'The EULA acceptance ID.' }),
      ]),
    ),
    eulaId: Type.Optional(
      Type.Intersect([EulaIdSchema, Type.Any({ description: 'The EULA ID.' })]),
    ),
  },
  {
    ref: 'EulaAcceptance',
    description: 'The acceptance of a EULA, required to use Amazon-provided streaming images.',
  },
)

export type EulaAcceptance = Static<typeof EulaAcceptanceSchema>

export const EulaAcceptanceListSchema = Type.Array(EulaAcceptanceSchema, {
  ref: 'EulaAcceptanceList',
})

export type EulaAcceptanceList = Static<typeof EulaAcceptanceListSchema>

export const AcceptEulasResponseSchema = Type.Object(
  {
    eulaAcceptances: Type.Optional(
      Type.Intersect([
        EulaAcceptanceListSchema,
        Type.Any({ description: 'A collection of EULA acceptances.' }),
      ]),
    ),
  },
  { ref: 'AcceptEulasResponse' },
)

export type AcceptEulasResponse = Static<typeof AcceptEulasResponseSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const InternalServerErrorExceptionSchema = Type.Any({ ref: 'InternalServerErrorException' })

export type InternalServerErrorException = Static<typeof InternalServerErrorExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const LaunchProfileDescriptionSchema = Type.String({
  ref: 'LaunchProfileDescription',
  minLength: 0,
  maxLength: 256,
  description: 'A human-readable description of the launch profile.',
})

export type LaunchProfileDescription = Static<typeof LaunchProfileDescriptionSchema>

export const EC2SubnetIdSchema = Type.String({ ref: 'EC2SubnetId' })

export type EC2SubnetId = Static<typeof EC2SubnetIdSchema>

export const EC2SubnetIdListSchema = Type.Array(EC2SubnetIdSchema, {
  ref: 'EC2SubnetIdList',
  minItems: 0,
  maxItems: 6,
})

export type EC2SubnetIdList = Static<typeof EC2SubnetIdListSchema>

export const LaunchProfileIdSchema = Type.String({
  ref: 'LaunchProfileId',
  pattern: '^[a-zA-Z0-9-_]*$',
  minLength: 0,
  maxLength: 22,
})

export type LaunchProfileId = Static<typeof LaunchProfileIdSchema>

export const LaunchProfileProtocolVersionSchema = Type.String({
  ref: 'LaunchProfileProtocolVersion',
  pattern: '^2021\\-03\\-31$',
  minLength: 0,
  maxLength: 10,
  description:
    'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
})

export type LaunchProfileProtocolVersion = Static<typeof LaunchProfileProtocolVersionSchema>

export const LaunchProfileProtocolVersionListSchema = Type.Array(
  LaunchProfileProtocolVersionSchema,
  { ref: 'LaunchProfileProtocolVersionList' },
)

export type LaunchProfileProtocolVersionList = Static<typeof LaunchProfileProtocolVersionListSchema>

export const LaunchProfileNameSchema = Type.String({
  ref: 'LaunchProfileName',
  minLength: 1,
  maxLength: 64,
})

export type LaunchProfileName = Static<typeof LaunchProfileNameSchema>

export const LaunchProfileStateSchema = Type.Union(
  [
    Type.Literal('CREATE_IN_PROGRESS'),
    Type.Literal('READY'),
    Type.Literal('UPDATE_IN_PROGRESS'),
    Type.Literal('DELETE_IN_PROGRESS'),
    Type.Literal('DELETED'),
    Type.Literal('DELETE_FAILED'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('UPDATE_FAILED'),
  ],
  { ref: 'LaunchProfileState' },
)

export type LaunchProfileState = Static<typeof LaunchProfileStateSchema>

export const LaunchProfileStatusCodeSchema = Type.Union(
  [
    Type.Literal('LAUNCH_PROFILE_CREATED'),
    Type.Literal('LAUNCH_PROFILE_UPDATED'),
    Type.Literal('LAUNCH_PROFILE_DELETED'),
    Type.Literal('LAUNCH_PROFILE_CREATE_IN_PROGRESS'),
    Type.Literal('LAUNCH_PROFILE_UPDATE_IN_PROGRESS'),
    Type.Literal('LAUNCH_PROFILE_DELETE_IN_PROGRESS'),
    Type.Literal('INTERNAL_ERROR'),
    Type.Literal('STREAMING_IMAGE_NOT_FOUND'),
    Type.Literal('STREAMING_IMAGE_NOT_READY'),
    Type.Literal('LAUNCH_PROFILE_WITH_STREAM_SESSIONS_NOT_DELETED'),
    Type.Literal('ENCRYPTION_KEY_ACCESS_DENIED'),
    Type.Literal('ENCRYPTION_KEY_NOT_FOUND'),
    Type.Literal('INVALID_SUBNETS_PROVIDED'),
    Type.Literal('INVALID_INSTANCE_TYPES_PROVIDED'),
    Type.Literal('INVALID_SUBNETS_COMBINATION'),
  ],
  { ref: 'LaunchProfileStatusCode' },
)

export type LaunchProfileStatusCode = Static<typeof LaunchProfileStatusCodeSchema>

export const AutomaticTerminationModeSchema = Type.Union(
  [Type.Literal('DEACTIVATED'), Type.Literal('ACTIVATED')],
  { ref: 'AutomaticTerminationMode' },
)

export type AutomaticTerminationMode = Static<typeof AutomaticTerminationModeSchema>

export const StreamingClipboardModeSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'StreamingClipboardMode' },
)

export type StreamingClipboardMode = Static<typeof StreamingClipboardModeSchema>

export const StreamingInstanceTypeSchema = Type.Union(
  [
    Type.Literal('g4dn.xlarge'),
    Type.Literal('g4dn.2xlarge'),
    Type.Literal('g4dn.4xlarge'),
    Type.Literal('g4dn.8xlarge'),
    Type.Literal('g4dn.12xlarge'),
    Type.Literal('g4dn.16xlarge'),
    Type.Literal('g3.4xlarge'),
    Type.Literal('g3s.xlarge'),
    Type.Literal('g5.xlarge'),
    Type.Literal('g5.2xlarge'),
    Type.Literal('g5.4xlarge'),
    Type.Literal('g5.8xlarge'),
    Type.Literal('g5.16xlarge'),
  ],
  { ref: 'StreamingInstanceType' },
)

export type StreamingInstanceType = Static<typeof StreamingInstanceTypeSchema>

export const StreamingInstanceTypeListSchema = Type.Array(StreamingInstanceTypeSchema, {
  ref: 'StreamingInstanceTypeList',
  minItems: 1,
  maxItems: 30,
  description:
    'The EC2 instance types that users can select from when launching a streaming session with this launch profile.',
})

export type StreamingInstanceTypeList = Static<typeof StreamingInstanceTypeListSchema>

export const StreamConfigurationMaxSessionLengthInMinutesSchema = Type.Integer({
  ref: 'StreamConfigurationMaxSessionLengthInMinutes',
  minimum: 1,
  maximum: 43200,
})

export type StreamConfigurationMaxSessionLengthInMinutes = Static<
  typeof StreamConfigurationMaxSessionLengthInMinutesSchema
>

export const StreamConfigurationMaxStoppedSessionLengthInMinutesSchema = Type.Integer({
  ref: 'StreamConfigurationMaxStoppedSessionLengthInMinutes',
  minimum: 0,
  maximum: 5760,
})

export type StreamConfigurationMaxStoppedSessionLengthInMinutes = Static<
  typeof StreamConfigurationMaxStoppedSessionLengthInMinutesSchema
>

export const StreamConfigurationMaxBackupsToRetainSchema = Type.Integer({
  ref: 'StreamConfigurationMaxBackupsToRetain',
  minimum: 0,
  maximum: 10,
})

export type StreamConfigurationMaxBackupsToRetain = Static<
  typeof StreamConfigurationMaxBackupsToRetainSchema
>

export const SessionBackupModeSchema = Type.Union(
  [Type.Literal('AUTOMATIC'), Type.Literal('DEACTIVATED')],
  { ref: 'SessionBackupMode' },
)

export type SessionBackupMode = Static<typeof SessionBackupModeSchema>

export const StreamConfigurationSessionBackupSchema = Type.Object(
  {
    maxBackupsToRetain: Type.Optional(
      Type.Intersect([
        StreamConfigurationMaxBackupsToRetainSchema,
        Type.Any({
          description:
            'The maximum number of backups that each streaming session created from this launch profile can have.',
        }),
      ]),
    ),
    mode: Type.Optional(
      Type.Intersect([
        SessionBackupModeSchema,
        Type.Any({
          description:
            '<p>Specifies how artists sessions are backed up.</p> <p>Configures backups for streaming sessions launched with this launch profile. The default value is <code>DEACTIVATED</code>, which means that backups are deactivated. To allow backups, set this value to <code>AUTOMATIC</code>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'StreamConfigurationSessionBackup',
    description:
      'Configures how streaming sessions are backed up when launched from this launch profile.',
  },
)

export type StreamConfigurationSessionBackup = Static<typeof StreamConfigurationSessionBackupSchema>

export const SessionPersistenceModeSchema = Type.Union(
  [Type.Literal('DEACTIVATED'), Type.Literal('ACTIVATED')],
  { ref: 'SessionPersistenceMode' },
)

export type SessionPersistenceMode = Static<typeof SessionPersistenceModeSchema>

export const StreamingSessionStorageModeSchema = Type.Literal('UPLOAD', {
  ref: 'StreamingSessionStorageMode',
})

export type StreamingSessionStorageMode = Static<typeof StreamingSessionStorageModeSchema>

export const StreamingSessionStorageModeListSchema = Type.Array(StreamingSessionStorageModeSchema, {
  ref: 'StreamingSessionStorageModeList',
  minItems: 1,
})

export type StreamingSessionStorageModeList = Static<typeof StreamingSessionStorageModeListSchema>

export const StreamingSessionStorageRootPathLinuxSchema = Type.String({
  ref: 'StreamingSessionStorageRootPathLinux',
  pattern: '^(\\$HOME|/)[/]?([A-Za-z0-9-_]+/)*([A-Za-z0-9_-]+)$',
  minLength: 1,
  maxLength: 128,
})

export type StreamingSessionStorageRootPathLinux = Static<
  typeof StreamingSessionStorageRootPathLinuxSchema
>

export const StreamingSessionStorageRootPathWindowsSchema = Type.String({
  ref: 'StreamingSessionStorageRootPathWindows',
  pattern: '^((\\%HOMEPATH\\%)|[a-zA-Z]:)[\\\\/](?:[a-zA-Z0-9_-]+[\\\\/])*[a-zA-Z0-9_-]+$',
  minLength: 1,
  maxLength: 128,
})

export type StreamingSessionStorageRootPathWindows = Static<
  typeof StreamingSessionStorageRootPathWindowsSchema
>

export const StreamingSessionStorageRootSchema = Type.Object(
  {
    linux: Type.Optional(
      Type.Intersect([
        StreamingSessionStorageRootPathLinuxSchema,
        Type.Any({
          description: 'The folder path in Linux workstations where files are uploaded.',
        }),
      ]),
    ),
    windows: Type.Optional(
      Type.Intersect([
        StreamingSessionStorageRootPathWindowsSchema,
        Type.Any({
          description: 'The folder path in Windows workstations where files are uploaded.',
        }),
      ]),
    ),
  },
  {
    ref: 'StreamingSessionStorageRoot',
    description:
      'The upload storage root location (folder) on streaming workstations where files are uploaded.',
  },
)

export type StreamingSessionStorageRoot = Static<typeof StreamingSessionStorageRootSchema>

export const StreamConfigurationSessionStorageSchema = Type.Object(
  {
    mode: Type.Intersect([
      StreamingSessionStorageModeListSchema,
      Type.Any({
        description:
          'Allows artists to upload files to their workstations. The only valid option is <code>UPLOAD</code>.',
      }),
    ]),
    root: Type.Optional(
      Type.Intersect([
        StreamingSessionStorageRootSchema,
        Type.Any({
          description: 'The configuration for the upload storage root of the streaming session.',
        }),
      ]),
    ),
  },
  {
    ref: 'StreamConfigurationSessionStorage',
    description: 'The configuration for a streaming session’s upload storage.',
  },
)

export type StreamConfigurationSessionStorage = Static<
  typeof StreamConfigurationSessionStorageSchema
>

export const StreamingImageIdSchema = Type.String({
  ref: 'StreamingImageId',
  pattern: '^[a-zA-Z0-9-_]*$',
  minLength: 0,
  maxLength: 22,
})

export type StreamingImageId = Static<typeof StreamingImageIdSchema>

export const StreamingImageIdListSchema = Type.Array(StreamingImageIdSchema, {
  ref: 'StreamingImageIdList',
  minItems: 1,
  maxItems: 20,
  description:
    'A list of streaming image IDs that users can select from when launching a streaming session with this launch profile.',
})

export type StreamingImageIdList = Static<typeof StreamingImageIdListSchema>

export const VolumeIopsSchema = Type.Integer({ ref: 'VolumeIops', minimum: 3000, maximum: 16000 })

export type VolumeIops = Static<typeof VolumeIopsSchema>

export const VolumeSizeInGiBSchema = Type.Integer({
  ref: 'VolumeSizeInGiB',
  minimum: 100,
  maximum: 16000,
})

export type VolumeSizeInGiB = Static<typeof VolumeSizeInGiBSchema>

export const VolumeThroughputInMiBsSchema = Type.Integer({
  ref: 'VolumeThroughputInMiBs',
  minimum: 125,
  maximum: 1000,
})

export type VolumeThroughputInMiBs = Static<typeof VolumeThroughputInMiBsSchema>

export const VolumeConfigurationSchema = Type.Object(
  {
    iops: Type.Optional(
      Type.Intersect([
        VolumeIopsSchema,
        Type.Any({
          description:
            'The number of I/O operations per second for the root volume that is attached to streaming session.',
        }),
      ]),
    ),
    size: Type.Optional(
      Type.Intersect([
        VolumeSizeInGiBSchema,
        Type.Any({
          description:
            'The size of the root volume that is attached to the streaming session. The root volume size is measured in GiBs.',
        }),
      ]),
    ),
    throughput: Type.Optional(
      Type.Intersect([
        VolumeThroughputInMiBsSchema,
        Type.Any({
          description:
            'The throughput to provision for the root volume that is attached to the streaming session. The throughput is measured in MiB/s.',
        }),
      ]),
    ),
  },
  {
    ref: 'VolumeConfiguration',
    description:
      '<p>Custom volume configuration for the root volumes that are attached to streaming sessions.</p> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>.</p>',
  },
)

export type VolumeConfiguration = Static<typeof VolumeConfigurationSchema>

export const StreamConfigurationSchema = Type.Object(
  {
    automaticTerminationMode: Type.Optional(
      Type.Intersect([
        AutomaticTerminationModeSchema,
        Type.Any({
          description:
            '<p>Indicates if a streaming session created from this launch profile should be terminated automatically or retained without termination after being in a <code>STOPPED</code> state.</p> <ul> <li> <p>When <code>ACTIVATED</code>, the streaming session is scheduled for termination after being in the <code>STOPPED</code> state for the time specified in <code>maxStoppedSessionLengthInMinutes</code>.</p> </li> <li> <p>When <code>DEACTIVATED</code>, the streaming session can remain in the <code>STOPPED</code> state indefinitely.</p> </li> </ul> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>. When allowed, the default value for this parameter is <code>DEACTIVATED</code>.</p>',
        }),
      ]),
    ),
    clipboardMode: Type.Intersect([
      StreamingClipboardModeSchema,
      Type.Any({
        description:
          'Allows or deactivates the use of the system clipboard to copy and paste between the streaming session and streaming client.',
      }),
    ]),
    ec2InstanceTypes: Type.Intersect([
      StreamingInstanceTypeListSchema,
      Type.Any({
        description:
          'The EC2 instance types that users can select from when launching a streaming session with this launch profile.',
      }),
    ]),
    maxSessionLengthInMinutes: Type.Optional(
      Type.Intersect([
        StreamConfigurationMaxSessionLengthInMinutesSchema,
        Type.Any({
          description:
            'The length of time, in minutes, that a streaming session can be active before it is stopped or terminated. After this point, Nimble Studio automatically terminates or stops the session. The default length of time is 690 minutes, and the maximum length of time is 30 days.',
        }),
      ]),
    ),
    maxStoppedSessionLengthInMinutes: Type.Optional(
      Type.Intersect([
        StreamConfigurationMaxStoppedSessionLengthInMinutesSchema,
        Type.Any({
          description:
            '<p>Integer that determines if you can start and stop your sessions and how long a session can stay in the <code>STOPPED</code> state. The default value is 0. The maximum value is 5760.</p> <p>This field is allowed only when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code> and <code>automaticTerminationMode</code> is <code>ACTIVATED</code>.</p> <p>If the value is set to 0, your sessions can’t be <code>STOPPED</code>. If you then call <code>StopStreamingSession</code>, the session fails. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be terminated (instead of <code>STOPPED</code>).</p> <p>If the value is set to a positive number, the session can be stopped. You can call <code>StopStreamingSession</code> to stop sessions in the <code>READY</code> state. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be stopped (instead of terminated).</p>',
        }),
      ]),
    ),
    sessionBackup: Type.Optional(
      Type.Intersect([
        StreamConfigurationSessionBackupSchema,
        Type.Any({ description: 'Information about the streaming session backup.' }),
      ]),
    ),
    sessionPersistenceMode: Type.Optional(
      Type.Intersect([
        SessionPersistenceModeSchema,
        Type.Any({
          description:
            'Determine if a streaming session created from this launch profile can configure persistent storage. This means that <code>volumeConfiguration</code> and <code>automaticTerminationMode</code> are configured.',
        }),
      ]),
    ),
    sessionStorage: Type.Optional(
      Type.Intersect([
        StreamConfigurationSessionStorageSchema,
        Type.Any({ description: 'The upload storage for a streaming session.' }),
      ]),
    ),
    streamingImageIds: Type.Intersect([
      StreamingImageIdListSchema,
      Type.Any({
        description:
          'The streaming images that users can select from when launching a streaming session with this launch profile.',
      }),
    ]),
    volumeConfiguration: Type.Optional(
      Type.Intersect([
        VolumeConfigurationSchema,
        Type.Any({
          description:
            '<p>Custom volume configuration for the root volumes that are attached to streaming sessions.</p> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'StreamConfiguration', description: 'A configuration for a streaming session.' },
)

export type StreamConfiguration = Static<typeof StreamConfigurationSchema>

export const LaunchProfileStudioComponentIdListSchema = Type.Array(StringSchema, {
  ref: 'LaunchProfileStudioComponentIdList',
  minItems: 1,
  maxItems: 100,
})

export type LaunchProfileStudioComponentIdList = Static<
  typeof LaunchProfileStudioComponentIdListSchema
>

export const TagsSchema = Type.Record(Type.String(), StringSchema, { ref: 'Tags' })

export type Tags = Static<typeof TagsSchema>

export const LaunchProfileValidationStateSchema = Type.Union(
  [
    Type.Literal('VALIDATION_NOT_STARTED'),
    Type.Literal('VALIDATION_IN_PROGRESS'),
    Type.Literal('VALIDATION_SUCCESS'),
    Type.Literal('VALIDATION_FAILED'),
    Type.Literal('VALIDATION_FAILED_INTERNAL_SERVER_ERROR'),
  ],
  { ref: 'LaunchProfileValidationState' },
)

export type LaunchProfileValidationState = Static<typeof LaunchProfileValidationStateSchema>

export const LaunchProfileValidationStatusCodeSchema = Type.Union(
  [
    Type.Literal('VALIDATION_NOT_STARTED'),
    Type.Literal('VALIDATION_IN_PROGRESS'),
    Type.Literal('VALIDATION_SUCCESS'),
    Type.Literal('VALIDATION_FAILED_INVALID_SUBNET_ROUTE_TABLE_ASSOCIATION'),
    Type.Literal('VALIDATION_FAILED_SUBNET_NOT_FOUND'),
    Type.Literal('VALIDATION_FAILED_INVALID_SECURITY_GROUP_ASSOCIATION'),
    Type.Literal('VALIDATION_FAILED_INVALID_ACTIVE_DIRECTORY'),
    Type.Literal('VALIDATION_FAILED_UNAUTHORIZED'),
    Type.Literal('VALIDATION_FAILED_INTERNAL_SERVER_ERROR'),
  ],
  { ref: 'LaunchProfileValidationStatusCode' },
)

export type LaunchProfileValidationStatusCode = Static<
  typeof LaunchProfileValidationStatusCodeSchema
>

export const LaunchProfileValidationStatusMessageSchema = Type.String({
  ref: 'LaunchProfileValidationStatusMessage',
})

export type LaunchProfileValidationStatusMessage = Static<
  typeof LaunchProfileValidationStatusMessageSchema
>

export const LaunchProfileValidationTypeSchema = Type.Union(
  [
    Type.Literal('VALIDATE_ACTIVE_DIRECTORY_STUDIO_COMPONENT'),
    Type.Literal('VALIDATE_SUBNET_ASSOCIATION'),
    Type.Literal('VALIDATE_NETWORK_ACL_ASSOCIATION'),
    Type.Literal('VALIDATE_SECURITY_GROUP_ASSOCIATION'),
  ],
  { ref: 'LaunchProfileValidationType' },
)

export type LaunchProfileValidationType = Static<typeof LaunchProfileValidationTypeSchema>

export const ValidationResultSchema = Type.Object(
  {
    state: Type.Intersect([
      LaunchProfileValidationStateSchema,
      Type.Any({ description: 'The current state.' }),
    ]),
    statusCode: Type.Intersect([
      LaunchProfileValidationStatusCodeSchema,
      Type.Any({
        description:
          'The status code. This will contain the failure reason if the state is <code>VALIDATION_FAILED</code>.',
      }),
    ]),
    statusMessage: Type.Intersect([
      LaunchProfileValidationStatusMessageSchema,
      Type.Any({ description: 'The status message for the validation result.' }),
    ]),
    type: Type.Intersect([
      LaunchProfileValidationTypeSchema,
      Type.Any({ description: 'The type of the validation result.' }),
    ]),
  },
  { ref: 'ValidationResult', description: 'The launch profile validation result.' },
)

export type ValidationResult = Static<typeof ValidationResultSchema>

export const ValidationResultsSchema = Type.Array(ValidationResultSchema, {
  ref: 'ValidationResults',
})

export type ValidationResults = Static<typeof ValidationResultsSchema>

export const LaunchProfileSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) that is assigned to a studio resource and uniquely identifies it. ARNs are unique across all Regions.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The ISO timestamp in seconds for when the resource was created.',
        }),
      ]),
    ),
    createdBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user ID of the user that created the launch profile.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        LaunchProfileDescriptionSchema,
        Type.Any({ description: 'A human-readable description of the launch profile.' }),
      ]),
    ),
    ec2SubnetIds: Type.Optional(
      Type.Intersect([
        EC2SubnetIdListSchema,
        Type.Any({ description: 'Unique identifiers for a collection of EC2 subnets.' }),
      ]),
    ),
    launchProfileId: Type.Optional(
      Type.Intersect([
        LaunchProfileIdSchema,
        Type.Any({
          description:
            'The ID of the launch profile used to control access from the streaming session.',
        }),
      ]),
    ),
    launchProfileProtocolVersions: Type.Optional(
      Type.Intersect([
        LaunchProfileProtocolVersionListSchema,
        Type.Any({
          description:
            'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        LaunchProfileNameSchema,
        Type.Any({ description: 'A friendly name for the launch profile.' }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([LaunchProfileStateSchema, Type.Any({ description: 'The current state.' })]),
    ),
    statusCode: Type.Optional(
      Type.Intersect([
        LaunchProfileStatusCodeSchema,
        Type.Any({ description: 'The status code.' }),
      ]),
    ),
    statusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status message for the launch profile.' }),
      ]),
    ),
    streamConfiguration: Type.Optional(
      Type.Intersect([
        StreamConfigurationSchema,
        Type.Any({ description: 'A configuration for a streaming session.' }),
      ]),
    ),
    studioComponentIds: Type.Optional(
      Type.Intersect([
        LaunchProfileStudioComponentIdListSchema,
        Type.Any({
          description:
            'Unique identifiers for a collection of studio components that can be used with this launch profile.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        }),
      ]),
    ),
    updatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The ISO timestamp in seconds for when the resource was updated.',
        }),
      ]),
    ),
    updatedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The user ID of the user that most recently updated the resource.',
        }),
      ]),
    ),
    validationResults: Type.Optional(
      Type.Intersect([
        ValidationResultsSchema,
        Type.Any({ description: 'The list of the latest validation results.' }),
      ]),
    ),
  },
  {
    ref: 'LaunchProfile',
    description:
      '<p>A launch profile controls your artist workforce’s access to studio components, like compute farms, shared file systems, managed file systems, and license server configurations, as well as instance types and Amazon Machine Images (AMIs). </p> <p>Studio administrators create launch profiles in the Nimble Studio console. Artists can use their launch profiles to launch an instance from the Nimble Studio portal. Each user’s launch profile defines how they can launch a streaming session. By default, studio admins can use all launch profiles.</p>',
  },
)

export type LaunchProfile = Static<typeof LaunchProfileSchema>

export const CreateLaunchProfileResponseSchema = Type.Object(
  {
    launchProfile: Type.Optional(
      Type.Intersect([LaunchProfileSchema, Type.Any({ description: 'The launch profile.' })]),
    ),
  },
  { ref: 'CreateLaunchProfileResponse' },
)

export type CreateLaunchProfileResponse = Static<typeof CreateLaunchProfileResponseSchema>

export const StreamingImageDescriptionSchema = Type.String({
  ref: 'StreamingImageDescription',
  minLength: 0,
  maxLength: 256,
  description: 'The description.',
})

export type StreamingImageDescription = Static<typeof StreamingImageDescriptionSchema>

export const EC2ImageIdSchema = Type.String({ ref: 'EC2ImageId', pattern: '^ami-[0-9A-z]+$' })

export type EC2ImageId = Static<typeof EC2ImageIdSchema>

export const StreamingImageEncryptionConfigurationKeyArnSchema = Type.String({
  ref: 'StreamingImageEncryptionConfigurationKeyArn',
  pattern: '^arn:.*',
  minLength: 4,
})

export type StreamingImageEncryptionConfigurationKeyArn = Static<
  typeof StreamingImageEncryptionConfigurationKeyArnSchema
>

export const StreamingImageEncryptionConfigurationKeyTypeSchema = Type.Literal(
  'CUSTOMER_MANAGED_KEY',
  { ref: 'StreamingImageEncryptionConfigurationKeyType' },
)

export type StreamingImageEncryptionConfigurationKeyType = Static<
  typeof StreamingImageEncryptionConfigurationKeyTypeSchema
>

export const StreamingImageEncryptionConfigurationSchema = Type.Object(
  {
    keyArn: Type.Optional(
      Type.Intersect([
        StreamingImageEncryptionConfigurationKeyArnSchema,
        Type.Any({ description: 'The ARN for a KMS key that is used to encrypt studio data.' }),
      ]),
    ),
    keyType: Type.Intersect([
      StreamingImageEncryptionConfigurationKeyTypeSchema,
      Type.Any({ description: 'The type of KMS key that is used to encrypt studio data.' }),
    ]),
  },
  {
    ref: 'StreamingImageEncryptionConfiguration',
    description: 'Specifies how a streaming image is encrypted.',
  },
)

export type StreamingImageEncryptionConfiguration = Static<
  typeof StreamingImageEncryptionConfigurationSchema
>

export const EulaIdListSchema = Type.Array(StringSchema, { ref: 'EulaIdList' })

export type EulaIdList = Static<typeof EulaIdListSchema>

export const StreamingImageNameSchema = Type.String({
  ref: 'StreamingImageName',
  minLength: 0,
  maxLength: 64,
  description: 'A friendly name for a streaming image resource.',
})

export type StreamingImageName = Static<typeof StreamingImageNameSchema>

export const StreamingImageOwnerSchema = Type.String({
  ref: 'StreamingImageOwner',
  description:
    '<p>StreamingImageOwner is the owner of a particular streaming image.</p> <p>This string is either the studioId that contains the streaming image, or the word <code>AMAZON</code> for images provided by Nimble Studio.</p>',
})

export type StreamingImageOwner = Static<typeof StreamingImageOwnerSchema>

export const StreamingImagePlatformSchema = Type.String({
  ref: 'StreamingImagePlatform',
  pattern: '^[a-zA-Z]*$',
  description: 'The platform of this streaming image, either Windows or Linux.',
})

export type StreamingImagePlatform = Static<typeof StreamingImagePlatformSchema>

export const StreamingImageStateSchema = Type.Union(
  [
    Type.Literal('CREATE_IN_PROGRESS'),
    Type.Literal('READY'),
    Type.Literal('DELETE_IN_PROGRESS'),
    Type.Literal('DELETED'),
    Type.Literal('UPDATE_IN_PROGRESS'),
    Type.Literal('UPDATE_FAILED'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('DELETE_FAILED'),
  ],
  { ref: 'StreamingImageState' },
)

export type StreamingImageState = Static<typeof StreamingImageStateSchema>

export const StreamingImageStatusCodeSchema = Type.Union(
  [
    Type.Literal('STREAMING_IMAGE_CREATE_IN_PROGRESS'),
    Type.Literal('STREAMING_IMAGE_READY'),
    Type.Literal('STREAMING_IMAGE_DELETE_IN_PROGRESS'),
    Type.Literal('STREAMING_IMAGE_DELETED'),
    Type.Literal('STREAMING_IMAGE_UPDATE_IN_PROGRESS'),
    Type.Literal('INTERNAL_ERROR'),
    Type.Literal('ACCESS_DENIED'),
  ],
  { ref: 'StreamingImageStatusCode', description: 'The status code.' },
)

export type StreamingImageStatusCode = Static<typeof StreamingImageStatusCodeSchema>

export const StreamingImageSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) that is assigned to a studio resource and uniquely identifies it. ARNs are unique across all Regions.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StreamingImageDescriptionSchema,
        Type.Any({ description: 'A human-readable description of the streaming image.' }),
      ]),
    ),
    ec2ImageId: Type.Optional(
      Type.Intersect([
        EC2ImageIdSchema,
        Type.Any({
          description: 'The ID of an EC2 machine image with which to create the streaming image.',
        }),
      ]),
    ),
    encryptionConfiguration: Type.Optional(
      Type.Intersect([
        StreamingImageEncryptionConfigurationSchema,
        Type.Any({ description: 'The encryption configuration.' }),
      ]),
    ),
    eulaIds: Type.Optional(
      Type.Intersect([
        EulaIdListSchema,
        Type.Any({
          description:
            'The list of EULAs that must be accepted before a Streaming Session can be started using this streaming image.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        StreamingImageNameSchema,
        Type.Any({ description: 'A friendly name for a streaming image resource.' }),
      ]),
    ),
    owner: Type.Optional(
      Type.Intersect([
        StreamingImageOwnerSchema,
        Type.Any({
          description:
            'The owner of the streaming image, either the <code>studioId</code> that contains the streaming image, or <code>amazon</code> for images that are provided by Amazon Nimble Studio.',
        }),
      ]),
    ),
    platform: Type.Optional(
      Type.Intersect([
        StreamingImagePlatformSchema,
        Type.Any({ description: 'The platform of the streaming image, either Windows or Linux.' }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([StreamingImageStateSchema, Type.Any({ description: 'The current state.' })]),
    ),
    statusCode: Type.Optional(
      Type.Intersect([
        StreamingImageStatusCodeSchema,
        Type.Any({ description: 'The status code.' }),
      ]),
    ),
    statusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status message for the streaming image.' }),
      ]),
    ),
    streamingImageId: Type.Optional(
      Type.Intersect([
        StreamingImageIdSchema,
        Type.Any({ description: 'The ID of the streaming image.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        }),
      ]),
    ),
  },
  {
    ref: 'StreamingImage',
    description:
      '<p>Represents a streaming image resource.</p> <p>Streaming images are used by studio users to select which operating system and software they want to use in a Nimble Studio streaming session.</p> <p>Amazon provides a number of streaming images that include popular 3rd-party software.</p> <p>You can create your own streaming images using an Amazon EC2 machine image that you create for this purpose. You can also include software that your users require.</p>',
  },
)

export type StreamingImage = Static<typeof StreamingImageSchema>

export const CreateStreamingImageResponseSchema = Type.Object(
  {
    streamingImage: Type.Optional(
      Type.Intersect([StreamingImageSchema, Type.Any({ description: 'The streaming image.' })]),
    ),
  },
  { ref: 'CreateStreamingImageResponse' },
)

export type CreateStreamingImageResponse = Static<typeof CreateStreamingImageResponseSchema>

export const StreamingSessionIdSchema = Type.String({ ref: 'StreamingSessionId' })

export type StreamingSessionId = Static<typeof StreamingSessionIdSchema>

export const StreamingSessionStateSchema = Type.Union(
  [
    Type.Literal('CREATE_IN_PROGRESS'),
    Type.Literal('DELETE_IN_PROGRESS'),
    Type.Literal('READY'),
    Type.Literal('DELETED'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('DELETE_FAILED'),
    Type.Literal('STOP_IN_PROGRESS'),
    Type.Literal('START_IN_PROGRESS'),
    Type.Literal('STOPPED'),
    Type.Literal('STOP_FAILED'),
    Type.Literal('START_FAILED'),
  ],
  { ref: 'StreamingSessionState', description: 'The streaming session state.' },
)

export type StreamingSessionState = Static<typeof StreamingSessionStateSchema>

export const StreamingSessionStatusCodeSchema = Type.Union(
  [
    Type.Literal('STREAMING_SESSION_READY'),
    Type.Literal('STREAMING_SESSION_DELETED'),
    Type.Literal('STREAMING_SESSION_CREATE_IN_PROGRESS'),
    Type.Literal('STREAMING_SESSION_DELETE_IN_PROGRESS'),
    Type.Literal('INTERNAL_ERROR'),
    Type.Literal('INSUFFICIENT_CAPACITY'),
    Type.Literal('ACTIVE_DIRECTORY_DOMAIN_JOIN_ERROR'),
    Type.Literal('NETWORK_CONNECTION_ERROR'),
    Type.Literal('INITIALIZATION_SCRIPT_ERROR'),
    Type.Literal('DECRYPT_STREAMING_IMAGE_ERROR'),
    Type.Literal('NETWORK_INTERFACE_ERROR'),
    Type.Literal('STREAMING_SESSION_STOPPED'),
    Type.Literal('STREAMING_SESSION_STARTED'),
    Type.Literal('STREAMING_SESSION_STOP_IN_PROGRESS'),
    Type.Literal('STREAMING_SESSION_START_IN_PROGRESS'),
    Type.Literal('AMI_VALIDATION_ERROR'),
  ],
  { ref: 'StreamingSessionStatusCode' },
)

export type StreamingSessionStatusCode = Static<typeof StreamingSessionStatusCodeSchema>

export const VolumeRetentionModeSchema = Type.Union(
  [Type.Literal('RETAIN'), Type.Literal('DELETE')],
  { ref: 'VolumeRetentionMode' },
)

export type VolumeRetentionMode = Static<typeof VolumeRetentionModeSchema>

export const StreamingSessionSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) that is assigned to a studio resource and uniquely identifies it. ARNs are unique across all Regions.',
        }),
      ]),
    ),
    automaticTerminationMode: Type.Optional(
      Type.Intersect([
        AutomaticTerminationModeSchema,
        Type.Any({
          description:
            '<p>Indicates if a streaming session created from this launch profile should be terminated automatically or retained without termination after being in a <code>STOPPED</code> state.</p> <ul> <li> <p>When <code>ACTIVATED</code>, the streaming session is scheduled for termination after being in the <code>STOPPED</code> state for the time specified in <code>maxStoppedSessionLengthInMinutes</code>.</p> </li> <li> <p>When <code>DEACTIVATED</code>, the streaming session can remain in the <code>STOPPED</code> state indefinitely.</p> </li> </ul> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>. When allowed, the default value for this parameter is <code>DEACTIVATED</code>.</p>',
        }),
      ]),
    ),
    backupMode: Type.Optional(
      Type.Intersect([
        SessionBackupModeSchema,
        Type.Any({ description: 'Shows the current backup setting of the session.' }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The ISO timestamp in seconds for when the resource was created.',
        }),
      ]),
    ),
    createdBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user ID of the user that created the streaming session.' }),
      ]),
    ),
    ec2InstanceType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The EC2 Instance type used for the streaming session.' }),
      ]),
    ),
    launchProfileId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ID of the launch profile used to control access from the streaming session.',
        }),
      ]),
    ),
    maxBackupsToRetain: Type.Optional(
      Type.Intersect([
        StreamConfigurationMaxBackupsToRetainSchema,
        Type.Any({
          description:
            'The maximum number of backups of a streaming session that you can have. When the maximum number of backups is reached, the oldest backup is deleted.',
        }),
      ]),
    ),
    ownedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The user ID of the user that owns the streaming session. The user that owns the session will be logging into the session and interacting with the virtual workstation.',
        }),
      ]),
    ),
    sessionId: Type.Optional(
      Type.Intersect([StreamingSessionIdSchema, Type.Any({ description: 'The session ID.' })]),
    ),
    sessionPersistenceMode: Type.Optional(
      Type.Intersect([
        SessionPersistenceModeSchema,
        Type.Any({
          description:
            'Determine if a streaming session created from this launch profile can configure persistent storage. This means that <code>volumeConfiguration</code> and <code>automaticTerminationMode</code> are configured.',
        }),
      ]),
    ),
    startedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time the session entered <code>START_IN_PROGRESS</code> state.',
        }),
      ]),
    ),
    startedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user ID of the user that started the streaming session.' }),
      ]),
    ),
    startedFromBackupId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The backup ID used to restore a streaming session.' }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        StreamingSessionStateSchema,
        Type.Any({ description: 'The current state.' }),
      ]),
    ),
    statusCode: Type.Optional(
      Type.Intersect([
        StreamingSessionStatusCodeSchema,
        Type.Any({ description: 'The status code.' }),
      ]),
    ),
    statusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status message for the streaming session.' }),
      ]),
    ),
    stopAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time the streaming session will automatically be stopped if the user doesn’t stop the session themselves. ',
        }),
      ]),
    ),
    stoppedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time the session entered <code>STOP_IN_PROGRESS</code> state.',
        }),
      ]),
    ),
    stoppedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user ID of the user that stopped the streaming session.' }),
      ]),
    ),
    streamingImageId: Type.Optional(
      Type.Intersect([
        StreamingImageIdSchema,
        Type.Any({ description: 'The ID of the streaming image.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        }),
      ]),
    ),
    terminateAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time the streaming session will automatically terminate if not terminated by the user.',
        }),
      ]),
    ),
    updatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The ISO timestamp in seconds for when the resource was updated.',
        }),
      ]),
    ),
    updatedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The user ID of the user that most recently updated the resource.',
        }),
      ]),
    ),
    volumeConfiguration: Type.Optional(
      Type.Intersect([
        VolumeConfigurationSchema,
        Type.Any({
          description:
            '<p>Custom volume configuration for the root volumes that are attached to streaming sessions.</p> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>.</p>',
        }),
      ]),
    ),
    volumeRetentionMode: Type.Optional(
      Type.Intersect([
        VolumeRetentionModeSchema,
        Type.Any({
          description:
            'Determine if an EBS volume created from this streaming session will be backed up.',
        }),
      ]),
    ),
  },
  {
    ref: 'StreamingSession',
    description:
      'A streaming session is a virtual workstation created using a particular launch profile.',
  },
)

export type StreamingSession = Static<typeof StreamingSessionSchema>

export const CreateStreamingSessionResponseSchema = Type.Object(
  {
    session: Type.Optional(
      Type.Intersect([StreamingSessionSchema, Type.Any({ description: 'The session.' })]),
    ),
  },
  { ref: 'CreateStreamingSessionResponse' },
)

export type CreateStreamingSessionResponse = Static<typeof CreateStreamingSessionResponseSchema>

export const StreamingSessionStreamStateSchema = Type.Union(
  [
    Type.Literal('READY'),
    Type.Literal('CREATE_IN_PROGRESS'),
    Type.Literal('DELETE_IN_PROGRESS'),
    Type.Literal('DELETED'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('DELETE_FAILED'),
  ],
  { ref: 'StreamingSessionStreamState' },
)

export type StreamingSessionStreamState = Static<typeof StreamingSessionStreamStateSchema>

export const StreamingSessionStreamStatusCodeSchema = Type.Union(
  [
    Type.Literal('STREAM_CREATE_IN_PROGRESS'),
    Type.Literal('STREAM_READY'),
    Type.Literal('STREAM_DELETE_IN_PROGRESS'),
    Type.Literal('STREAM_DELETED'),
    Type.Literal('INTERNAL_ERROR'),
    Type.Literal('NETWORK_CONNECTION_ERROR'),
  ],
  { ref: 'StreamingSessionStreamStatusCode' },
)

export type StreamingSessionStreamStatusCode = Static<typeof StreamingSessionStreamStatusCodeSchema>

export const SensitiveStringSchema = Type.String({ ref: 'SensitiveString' })

export type SensitiveString = Static<typeof SensitiveStringSchema>

export const StreamingSessionStreamSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The ISO timestamp in seconds for when the resource was created.',
        }),
      ]),
    ),
    createdBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The user ID of the user that created the streaming session stream.',
        }),
      ]),
    ),
    expiresAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The ISO timestamp in seconds for when the resource expires.' }),
      ]),
    ),
    ownedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The user ID of the user that owns the streaming session. The user that owns the session will be logging into the session and interacting with the virtual workstation.',
        }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        StreamingSessionStreamStateSchema,
        Type.Any({ description: 'The current state.' }),
      ]),
    ),
    statusCode: Type.Optional(
      Type.Intersect([
        StreamingSessionStreamStatusCodeSchema,
        Type.Any({ description: 'The streaming session stream status code.' }),
      ]),
    ),
    streamId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The stream ID.' })]),
    ),
    url: Type.Optional(
      Type.Intersect([
        SensitiveStringSchema,
        Type.Any({ description: 'The URL to connect to this stream using the DCV client.' }),
      ]),
    ),
  },
  {
    ref: 'StreamingSessionStream',
    description:
      'A stream is an active connection to a streaming session, enabling a studio user to control the streaming session using a compatible client. Streaming session streams are compatible with the NICE DCV web client, included in the Nimble Studio portal, or the NICE DCV desktop client.',
  },
)

export type StreamingSessionStream = Static<typeof StreamingSessionStreamSchema>

export const CreateStreamingSessionStreamResponseSchema = Type.Object(
  {
    stream: Type.Optional(
      Type.Intersect([StreamingSessionStreamSchema, Type.Any({ description: 'The stream.' })]),
    ),
  },
  { ref: 'CreateStreamingSessionStreamResponse' },
)

export type CreateStreamingSessionStreamResponse = Static<
  typeof CreateStreamingSessionStreamResponseSchema
>

export const RoleArnSchema = Type.String({ ref: 'RoleArn', minLength: 0, maxLength: 2048 })

export type RoleArn = Static<typeof RoleArnSchema>

export const StudioDisplayNameSchema = Type.String({
  ref: 'StudioDisplayName',
  minLength: 0,
  maxLength: 64,
})

export type StudioDisplayName = Static<typeof StudioDisplayNameSchema>

export const RegionSchema = Type.String({
  ref: 'Region',
  pattern: '[a-z]{2}-?(iso|gov)?-{1}[a-z]*-{1}[0-9]',
  minLength: 0,
  maxLength: 50,
})

export type Region = Static<typeof RegionSchema>

export const StudioStateSchema = Type.Union(
  [
    Type.Literal('CREATE_IN_PROGRESS'),
    Type.Literal('READY'),
    Type.Literal('UPDATE_IN_PROGRESS'),
    Type.Literal('DELETE_IN_PROGRESS'),
    Type.Literal('DELETED'),
    Type.Literal('DELETE_FAILED'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('UPDATE_FAILED'),
  ],
  { ref: 'StudioState' },
)

export type StudioState = Static<typeof StudioStateSchema>

export const StudioStatusCodeSchema = Type.Union(
  [
    Type.Literal('STUDIO_CREATED'),
    Type.Literal('STUDIO_DELETED'),
    Type.Literal('STUDIO_UPDATED'),
    Type.Literal('STUDIO_CREATE_IN_PROGRESS'),
    Type.Literal('STUDIO_UPDATE_IN_PROGRESS'),
    Type.Literal('STUDIO_DELETE_IN_PROGRESS'),
    Type.Literal('STUDIO_WITH_LAUNCH_PROFILES_NOT_DELETED'),
    Type.Literal('STUDIO_WITH_STUDIO_COMPONENTS_NOT_DELETED'),
    Type.Literal('STUDIO_WITH_STREAMING_IMAGES_NOT_DELETED'),
    Type.Literal('AWS_SSO_NOT_ENABLED'),
    Type.Literal('AWS_SSO_ACCESS_DENIED'),
    Type.Literal('ROLE_NOT_OWNED_BY_STUDIO_OWNER'),
    Type.Literal('ROLE_COULD_NOT_BE_ASSUMED'),
    Type.Literal('INTERNAL_ERROR'),
    Type.Literal('ENCRYPTION_KEY_NOT_FOUND'),
    Type.Literal('ENCRYPTION_KEY_ACCESS_DENIED'),
    Type.Literal('AWS_SSO_CONFIGURATION_REPAIRED'),
    Type.Literal('AWS_SSO_CONFIGURATION_REPAIR_IN_PROGRESS'),
    Type.Literal('AWS_STS_REGION_DISABLED'),
  ],
  { ref: 'StudioStatusCode', description: 'The status code.' },
)

export type StudioStatusCode = Static<typeof StudioStatusCodeSchema>

export const StudioEncryptionConfigurationKeyArnSchema = Type.String({
  ref: 'StudioEncryptionConfigurationKeyArn',
  pattern: '^arn:.*',
  minLength: 4,
  description: 'The Amazon Resource Name (ARN) for a KMS key that is used to encrypt studio data.',
})

export type StudioEncryptionConfigurationKeyArn = Static<
  typeof StudioEncryptionConfigurationKeyArnSchema
>

export const StudioEncryptionConfigurationKeyTypeSchema = Type.Union(
  [Type.Literal('AWS_OWNED_KEY'), Type.Literal('CUSTOMER_MANAGED_KEY')],
  {
    ref: 'StudioEncryptionConfigurationKeyType',
    description: 'The type of KMS key that is used to encrypt studio data.',
  },
)

export type StudioEncryptionConfigurationKeyType = Static<
  typeof StudioEncryptionConfigurationKeyTypeSchema
>

export const StudioEncryptionConfigurationSchema = Type.Object(
  {
    keyArn: Type.Optional(
      Type.Intersect([
        StudioEncryptionConfigurationKeyArnSchema,
        Type.Any({ description: 'The ARN for a KMS key that is used to encrypt studio data.' }),
      ]),
    ),
    keyType: Type.Intersect([
      StudioEncryptionConfigurationKeyTypeSchema,
      Type.Any({ description: 'The type of KMS key that is used to encrypt studio data.' }),
    ]),
  },
  {
    ref: 'StudioEncryptionConfiguration',
    description: 'Configuration of the encryption method that is used for the studio.',
  },
)

export type StudioEncryptionConfiguration = Static<typeof StudioEncryptionConfigurationSchema>

export const StudioNameSchema = Type.String({
  ref: 'StudioName',
  pattern: '^[a-z0-9]*$',
  minLength: 3,
  maxLength: 64,
})

export type StudioName = Static<typeof StudioNameSchema>

export const StudioSchema = Type.Object(
  {
    adminRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The IAM role that studio admins assume when logging in to the Nimble Studio portal.',
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) that is assigned to a studio resource and uniquely identifies it. ARNs are unique across all Regions.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The ISO timestamp in seconds for when the resource was created.',
        }),
      ]),
    ),
    displayName: Type.Optional(
      Type.Intersect([
        StudioDisplayNameSchema,
        Type.Any({ description: 'A friendly name for the studio.' }),
      ]),
    ),
    homeRegion: Type.Optional(
      Type.Intersect([
        RegionSchema,
        Type.Any({
          description: 'The Amazon Web Services Region where the studio resource is located.',
        }),
      ]),
    ),
    ssoClientId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The IAM Identity Center application client ID used to integrate with IAM Identity Center. This ID allows IAM Identity Center users to log in to Nimble Studio portal.',
        }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([
        StudioStateSchema,
        Type.Any({ description: 'The current state of the studio resource.' }),
      ]),
    ),
    statusCode: Type.Optional(
      Type.Intersect([
        StudioStatusCodeSchema,
        Type.Any({
          description: 'Status codes that provide additional detail on the studio state.',
        }),
      ]),
    ),
    statusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Additional detail on the studio state.' }),
      ]),
    ),
    studioEncryptionConfiguration: Type.Optional(
      Type.Intersect([
        StudioEncryptionConfigurationSchema,
        Type.Any({
          description: 'Configuration of the encryption method that is used for the studio.',
        }),
      ]),
    ),
    studioId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for a studio resource. In Nimble Studio, all other resources are contained in a studio resource.',
        }),
      ]),
    ),
    studioName: Type.Optional(
      Type.Intersect([
        StudioNameSchema,
        Type.Any({
          description:
            'The name of the studio, as included in the URL when accessing it in the Nimble Studio portal.',
        }),
      ]),
    ),
    studioUrl: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The address of the web page for the studio.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        }),
      ]),
    ),
    updatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The ISO timestamp in seconds for when the resource was updated.',
        }),
      ]),
    ),
    userRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The IAM role that studio users assume when logging in to the Nimble Studio portal.',
        }),
      ]),
    ),
  },
  {
    ref: 'Studio',
    description:
      '<p>Represents a studio resource.</p> <p>A studio is the core resource used with Nimble Studio. You must create a studio first, before any other resource type can be created. All other resources you create and manage in Nimble Studio are contained within a studio.</p> <p>When creating a studio, you must provides two IAM roles for use with the Nimble Studio portal. These roles are assumed by your users when they log in to the Nimble Studio portal via IAM Identity Center and your identity source.</p> <p>The user role must have the <code>AmazonNimbleStudio-StudioUser</code> managed policy attached for the portal to function properly.</p> <p>The admin role must have the <code>AmazonNimbleStudio-StudioAdmin</code> managed policy attached for the portal to function properly.</p> <p>Your studio roles must trust the <code>identity.nimble.amazonaws.com</code> service principal to function properly.</p>',
  },
)

export type Studio = Static<typeof StudioSchema>

export const CreateStudioResponseSchema = Type.Object(
  {
    studio: Type.Optional(
      Type.Intersect([StudioSchema, Type.Any({ description: 'Information about a studio.' })]),
    ),
  },
  { ref: 'CreateStudioResponse' },
)

export type CreateStudioResponse = Static<typeof CreateStudioResponseSchema>

export const ActiveDirectoryComputerAttributeNameSchema = Type.String({
  ref: 'ActiveDirectoryComputerAttributeName',
  minLength: 1,
  maxLength: 40,
  description: 'The name for the LDAP attribute.',
})

export type ActiveDirectoryComputerAttributeName = Static<
  typeof ActiveDirectoryComputerAttributeNameSchema
>

export const ActiveDirectoryComputerAttributeValueSchema = Type.String({
  ref: 'ActiveDirectoryComputerAttributeValue',
  minLength: 1,
  maxLength: 64,
  description: 'The value for the LDAP attribute.',
})

export type ActiveDirectoryComputerAttributeValue = Static<
  typeof ActiveDirectoryComputerAttributeValueSchema
>

export const ActiveDirectoryComputerAttributeSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        ActiveDirectoryComputerAttributeNameSchema,
        Type.Any({ description: 'The name for the LDAP attribute.' }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        ActiveDirectoryComputerAttributeValueSchema,
        Type.Any({ description: 'The value for the LDAP attribute.' }),
      ]),
    ),
  },
  {
    ref: 'ActiveDirectoryComputerAttribute',
    description:
      'An LDAP attribute of an Active Directory computer account, in the form of a name:value pair.',
  },
)

export type ActiveDirectoryComputerAttribute = Static<typeof ActiveDirectoryComputerAttributeSchema>

export const ActiveDirectoryComputerAttributeListSchema = Type.Array(
  ActiveDirectoryComputerAttributeSchema,
  {
    ref: 'ActiveDirectoryComputerAttributeList',
    minItems: 0,
    maxItems: 50,
    description:
      'A collection of LDAP attributes to apply to Active Directory computer accounts that are created for streaming sessions.',
  },
)

export type ActiveDirectoryComputerAttributeList = Static<
  typeof ActiveDirectoryComputerAttributeListSchema
>

export const DirectoryIdSchema = Type.String({ ref: 'DirectoryId' })

export type DirectoryId = Static<typeof DirectoryIdSchema>

export const ActiveDirectoryOrganizationalUnitDistinguishedNameSchema = Type.String({
  ref: 'ActiveDirectoryOrganizationalUnitDistinguishedName',
  minLength: 1,
  maxLength: 2000,
  description:
    'The fully-qualified distinguished name of the organizational unit to place the computer account in.',
})

export type ActiveDirectoryOrganizationalUnitDistinguishedName = Static<
  typeof ActiveDirectoryOrganizationalUnitDistinguishedNameSchema
>

export const ActiveDirectoryConfigurationSchema = Type.Object(
  {
    computerAttributes: Type.Optional(
      Type.Intersect([
        ActiveDirectoryComputerAttributeListSchema,
        Type.Any({
          description: 'A collection of custom attributes for an Active Directory computer.',
        }),
      ]),
    ),
    directoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({
          description:
            'The directory ID of the Directory Service for Microsoft Active Directory to access using this studio component.',
        }),
      ]),
    ),
    organizationalUnitDistinguishedName: Type.Optional(
      Type.Intersect([
        ActiveDirectoryOrganizationalUnitDistinguishedNameSchema,
        Type.Any({
          description:
            'The distinguished name (DN) and organizational unit (OU) of an Active Directory computer.',
        }),
      ]),
    ),
  },
  {
    ref: 'ActiveDirectoryConfiguration',
    description:
      'The configuration for a Directory Service for Microsoft Active Directory studio resource.',
  },
)

export type ActiveDirectoryConfiguration = Static<typeof ActiveDirectoryConfigurationSchema>

export const ComputeFarmConfigurationSchema = Type.Object(
  {
    activeDirectoryUser: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of an Active Directory user that is used on ComputeFarm worker instances.',
        }),
      ]),
    ),
    endpoint: Type.Optional(
      Type.Intersect([
        SensitiveStringSchema,
        Type.Any({
          description:
            'The endpoint of the ComputeFarm that is accessed by the studio component resource.',
        }),
      ]),
    ),
  },
  {
    ref: 'ComputeFarmConfiguration',
    description: 'The configuration for a render farm that is associated with a studio resource.',
  },
)

export type ComputeFarmConfiguration = Static<typeof ComputeFarmConfigurationSchema>

export const LicenseServiceConfigurationSchema = Type.Object(
  {
    endpoint: Type.Optional(
      Type.Intersect([
        SensitiveStringSchema,
        Type.Any({
          description:
            'The endpoint of the license service that is accessed by the studio component resource.',
        }),
      ]),
    ),
  },
  {
    ref: 'LicenseServiceConfiguration',
    description:
      'The configuration for a license service that is associated with a studio resource.',
  },
)

export type LicenseServiceConfiguration = Static<typeof LicenseServiceConfigurationSchema>

export const LinuxMountPointSchema = Type.String({
  ref: 'LinuxMountPoint',
  pattern: '^(/?|(\\$HOME)?(/[^/\\n\\s\\\\]+)*)$',
  minLength: 0,
  maxLength: 128,
})

export type LinuxMountPoint = Static<typeof LinuxMountPointSchema>

export const WindowsMountDriveSchema = Type.String({ ref: 'WindowsMountDrive', pattern: '^[A-Z]$' })

export type WindowsMountDrive = Static<typeof WindowsMountDriveSchema>

export const SharedFileSystemConfigurationSchema = Type.Object(
  {
    endpoint: Type.Optional(
      Type.Intersect([
        SensitiveStringSchema,
        Type.Any({
          description:
            'The endpoint of the shared file system that is accessed by the studio component resource.',
        }),
      ]),
    ),
    fileSystemId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The unique identifier for a file system.' }),
      ]),
    ),
    linuxMountPoint: Type.Optional(
      Type.Intersect([
        LinuxMountPointSchema,
        Type.Any({
          description:
            'The mount location for a shared file system on a Linux virtual workstation.',
        }),
      ]),
    ),
    shareName: Type.Optional(
      Type.Intersect([
        SensitiveStringSchema,
        Type.Any({ description: 'The name of the file share.' }),
      ]),
    ),
    windowsMountDrive: Type.Optional(
      Type.Intersect([
        WindowsMountDriveSchema,
        Type.Any({
          description:
            'The mount location for a shared file system on a Windows virtual workstation.',
        }),
      ]),
    ),
  },
  {
    ref: 'SharedFileSystemConfiguration',
    description:
      'The configuration for a shared file storage system that is associated with a studio resource.',
  },
)

export type SharedFileSystemConfiguration = Static<typeof SharedFileSystemConfigurationSchema>

export const StudioComponentConfigurationSchema = Type.Object(
  {
    activeDirectoryConfiguration: Type.Optional(
      Type.Intersect([
        ActiveDirectoryConfigurationSchema,
        Type.Any({
          description:
            'The configuration for a Directory Service for Microsoft Active Directory studio resource.',
        }),
      ]),
    ),
    computeFarmConfiguration: Type.Optional(
      Type.Intersect([
        ComputeFarmConfigurationSchema,
        Type.Any({
          description:
            'The configuration for a render farm that is associated with a studio resource.',
        }),
      ]),
    ),
    licenseServiceConfiguration: Type.Optional(
      Type.Intersect([
        LicenseServiceConfigurationSchema,
        Type.Any({
          description:
            'The configuration for a license service that is associated with a studio resource.',
        }),
      ]),
    ),
    sharedFileSystemConfiguration: Type.Optional(
      Type.Intersect([
        SharedFileSystemConfigurationSchema,
        Type.Any({
          description:
            'The configuration for a shared file storage system that is associated with a studio resource.',
        }),
      ]),
    ),
  },
  {
    ref: 'StudioComponentConfiguration',
    description: 'The configuration of the studio component, based on component type.',
  },
)

export type StudioComponentConfiguration = Static<typeof StudioComponentConfigurationSchema>

export const StudioComponentDescriptionSchema = Type.String({
  ref: 'StudioComponentDescription',
  minLength: 0,
  maxLength: 256,
})

export type StudioComponentDescription = Static<typeof StudioComponentDescriptionSchema>

export const SecurityGroupIdSchema = Type.String({ ref: 'SecurityGroupId' })

export type SecurityGroupId = Static<typeof SecurityGroupIdSchema>

export const StudioComponentSecurityGroupIdListSchema = Type.Array(SecurityGroupIdSchema, {
  ref: 'StudioComponentSecurityGroupIdList',
  minItems: 0,
  maxItems: 30,
})

export type StudioComponentSecurityGroupIdList = Static<
  typeof StudioComponentSecurityGroupIdListSchema
>

export const LaunchProfilePlatformSchema = Type.Union(
  [Type.Literal('LINUX'), Type.Literal('WINDOWS')],
  { ref: 'LaunchProfilePlatform' },
)

export type LaunchProfilePlatform = Static<typeof LaunchProfilePlatformSchema>

export const StudioComponentInitializationScriptRunContextSchema = Type.Union(
  [Type.Literal('SYSTEM_INITIALIZATION'), Type.Literal('USER_INITIALIZATION')],
  { ref: 'StudioComponentInitializationScriptRunContext' },
)

export type StudioComponentInitializationScriptRunContext = Static<
  typeof StudioComponentInitializationScriptRunContextSchema
>

export const StudioComponentInitializationScriptContentSchema = Type.String({
  ref: 'StudioComponentInitializationScriptContent',
  minLength: 1,
  maxLength: 5120,
})

export type StudioComponentInitializationScriptContent = Static<
  typeof StudioComponentInitializationScriptContentSchema
>

export const StudioComponentInitializationScriptSchema = Type.Object(
  {
    launchProfileProtocolVersion: Type.Optional(
      Type.Intersect([
        LaunchProfileProtocolVersionSchema,
        Type.Any({
          description:
            'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
        }),
      ]),
    ),
    platform: Type.Optional(
      Type.Intersect([
        LaunchProfilePlatformSchema,
        Type.Any({
          description: 'The platform of the initialization script, either Windows or Linux.',
        }),
      ]),
    ),
    runContext: Type.Optional(
      Type.Intersect([
        StudioComponentInitializationScriptRunContextSchema,
        Type.Any({ description: 'The method to use when running the initialization script.' }),
      ]),
    ),
    script: Type.Optional(
      Type.Intersect([
        StudioComponentInitializationScriptContentSchema,
        Type.Any({ description: 'The initialization script.' }),
      ]),
    ),
  },
  {
    ref: 'StudioComponentInitializationScript',
    description: 'Initialization scripts for studio components.',
  },
)

export type StudioComponentInitializationScript = Static<
  typeof StudioComponentInitializationScriptSchema
>

export const StudioComponentInitializationScriptListSchema = Type.Array(
  StudioComponentInitializationScriptSchema,
  { ref: 'StudioComponentInitializationScriptList' },
)

export type StudioComponentInitializationScriptList = Static<
  typeof StudioComponentInitializationScriptListSchema
>

export const StudioComponentNameSchema = Type.String({
  ref: 'StudioComponentName',
  minLength: 0,
  maxLength: 64,
})

export type StudioComponentName = Static<typeof StudioComponentNameSchema>

export const ScriptParameterKeySchema = Type.String({
  ref: 'ScriptParameterKey',
  pattern: '^[a-zA-Z_][a-zA-Z0-9_]+$',
  minLength: 1,
  maxLength: 64,
  description: 'A script parameter key.',
})

export type ScriptParameterKey = Static<typeof ScriptParameterKeySchema>

export const ScriptParameterValueSchema = Type.String({
  ref: 'ScriptParameterValue',
  minLength: 1,
  maxLength: 256,
  description: 'A script parameter value.',
})

export type ScriptParameterValue = Static<typeof ScriptParameterValueSchema>

export const ScriptParameterKeyValueSchema = Type.Object(
  {
    key: Type.Optional(
      Type.Intersect([
        ScriptParameterKeySchema,
        Type.Any({ description: 'A script parameter key.' }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        ScriptParameterValueSchema,
        Type.Any({ description: 'A script parameter value.' }),
      ]),
    ),
  },
  {
    ref: 'ScriptParameterKeyValue',
    description: 'A parameter for a studio component script, in the form of a key-value pair.',
  },
)

export type ScriptParameterKeyValue = Static<typeof ScriptParameterKeyValueSchema>

export const StudioComponentScriptParameterKeyValueListSchema = Type.Array(
  ScriptParameterKeyValueSchema,
  { ref: 'StudioComponentScriptParameterKeyValueList', minItems: 0, maxItems: 30 },
)

export type StudioComponentScriptParameterKeyValueList = Static<
  typeof StudioComponentScriptParameterKeyValueListSchema
>

export const StudioComponentStateSchema = Type.Union(
  [
    Type.Literal('CREATE_IN_PROGRESS'),
    Type.Literal('READY'),
    Type.Literal('UPDATE_IN_PROGRESS'),
    Type.Literal('DELETE_IN_PROGRESS'),
    Type.Literal('DELETED'),
    Type.Literal('DELETE_FAILED'),
    Type.Literal('CREATE_FAILED'),
    Type.Literal('UPDATE_FAILED'),
  ],
  {
    ref: 'StudioComponentState',
    description:
      '<p>The current state of the studio component resource.</p> <p>While a studio component is being created, modified, or deleted, its state will be <code>CREATE_IN_PROGRESS</code>, <code>UPDATE_IN_PROGRESS</code>, or <code>DELETE_IN_PROGRESS</code>.</p> <p>These are called <i>transition states</i>.</p> <p>No modifications may be made to the studio component while it is in a transition state.</p> <p>If creation of the resource fails, the state will change to <code>CREATE_FAILED</code>. The resource <code>StatusCode</code> and <code>StatusMessage</code> will provide more information of why creation failed. The resource in this state will automatically be deleted from your account after a period of time.</p> <p>If updating the resource fails, the state will change to <code>UPDATE_FAILED</code>. The resource <code>StatusCode</code> and <code>StatusMessage</code> will provide more information of why the update failed. The resource will be returned to the state it was in when the update request was invoked.</p> <p>If deleting the resource fails, the state will change to <code>DELETE_FAILED</code>. The resource <code>StatusCode</code> and <code>StatusMessage</code> will provide more information of why the update failed. The resource will be returned to the state it was in when the update request was invoked. After the resource is deleted successfully, it will change to the <code>DELETED</code> state. The resource will no longer count against service quotas and cannot be used or acted upon any futher. It will be removed from your account after a period of time.</p>',
  },
)

export type StudioComponentState = Static<typeof StudioComponentStateSchema>

export const StudioComponentStatusCodeSchema = Type.Union(
  [
    Type.Literal('ACTIVE_DIRECTORY_ALREADY_EXISTS'),
    Type.Literal('STUDIO_COMPONENT_CREATED'),
    Type.Literal('STUDIO_COMPONENT_UPDATED'),
    Type.Literal('STUDIO_COMPONENT_DELETED'),
    Type.Literal('ENCRYPTION_KEY_ACCESS_DENIED'),
    Type.Literal('ENCRYPTION_KEY_NOT_FOUND'),
    Type.Literal('STUDIO_COMPONENT_CREATE_IN_PROGRESS'),
    Type.Literal('STUDIO_COMPONENT_UPDATE_IN_PROGRESS'),
    Type.Literal('STUDIO_COMPONENT_DELETE_IN_PROGRESS'),
    Type.Literal('INTERNAL_ERROR'),
  ],
  {
    ref: 'StudioComponentStatusCode',
    description:
      '<p>The current status of the studio component resource.</p> <p>When the resource is in the <code>READY</code> state, the status code signals what the last mutation made to the resource was.</p> <p>When the resource is in a <code>CREATE_FAILED</code>, <code>UPDATE_FAILED</code>, or <code>DELETE_FAILED</code> state, the status code signals what went wrong and why the mutation failed.</p>',
  },
)

export type StudioComponentStatusCode = Static<typeof StudioComponentStatusCodeSchema>

export const StudioComponentIdSchema = Type.String({
  ref: 'StudioComponentId',
  pattern: '^[a-zA-Z0-9-_]*$',
  minLength: 0,
  maxLength: 22,
})

export type StudioComponentId = Static<typeof StudioComponentIdSchema>

export const StudioComponentSubtypeSchema = Type.Union(
  [
    Type.Literal('AWS_MANAGED_MICROSOFT_AD'),
    Type.Literal('AMAZON_FSX_FOR_WINDOWS'),
    Type.Literal('AMAZON_FSX_FOR_LUSTRE'),
    Type.Literal('CUSTOM'),
  ],
  { ref: 'StudioComponentSubtype' },
)

export type StudioComponentSubtype = Static<typeof StudioComponentSubtypeSchema>

export const StudioComponentTypeSchema = Type.Union(
  [
    Type.Literal('ACTIVE_DIRECTORY'),
    Type.Literal('SHARED_FILE_SYSTEM'),
    Type.Literal('COMPUTE_FARM'),
    Type.Literal('LICENSE_SERVICE'),
    Type.Literal('CUSTOM'),
  ],
  { ref: 'StudioComponentType' },
)

export type StudioComponentType = Static<typeof StudioComponentTypeSchema>

export const StudioComponentSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) that is assigned to a studio resource and uniquely identifies it. ARNs are unique across all Regions.',
        }),
      ]),
    ),
    configuration: Type.Optional(
      Type.Intersect([
        StudioComponentConfigurationSchema,
        Type.Any({
          description: 'The configuration of the studio component, based on component type.',
        }),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The ISO timestamp in seconds for when the resource was created.',
        }),
      ]),
    ),
    createdBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user ID of the user that created the studio component.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StudioComponentDescriptionSchema,
        Type.Any({
          description: 'A human-readable description for the studio component resource.',
        }),
      ]),
    ),
    ec2SecurityGroupIds: Type.Optional(
      Type.Intersect([
        StudioComponentSecurityGroupIdListSchema,
        Type.Any({
          description: 'The EC2 security groups that control access to the studio component.',
        }),
      ]),
    ),
    initializationScripts: Type.Optional(
      Type.Intersect([
        StudioComponentInitializationScriptListSchema,
        Type.Any({ description: 'Initialization scripts for studio components.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        StudioComponentNameSchema,
        Type.Any({ description: 'A friendly name for the studio component resource.' }),
      ]),
    ),
    runtimeRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'An IAM role attached to a Studio Component that gives the studio component access to Amazon Web Services resources at anytime while the instance is running. ',
        }),
      ]),
    ),
    scriptParameters: Type.Optional(
      Type.Intersect([
        StudioComponentScriptParameterKeyValueListSchema,
        Type.Any({ description: 'Parameters for the studio component scripts.' }),
      ]),
    ),
    secureInitializationRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'An IAM role attached to Studio Component when the system initialization script runs which give the studio component access to Amazon Web Services resources when the system initialization script runs.',
        }),
      ]),
    ),
    state: Type.Optional(
      Type.Intersect([StudioComponentStateSchema, Type.Any({ description: 'The current state.' })]),
    ),
    statusCode: Type.Optional(
      Type.Intersect([
        StudioComponentStatusCodeSchema,
        Type.Any({ description: 'The status code.' }),
      ]),
    ),
    statusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status message for the studio component.' }),
      ]),
    ),
    studioComponentId: Type.Optional(
      Type.Intersect([
        StudioComponentIdSchema,
        Type.Any({ description: 'The unique identifier for a studio component resource.' }),
      ]),
    ),
    subtype: Type.Optional(
      Type.Intersect([
        StudioComponentSubtypeSchema,
        Type.Any({ description: 'The specific subtype of a studio component.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        StudioComponentTypeSchema,
        Type.Any({ description: 'The type of the studio component.' }),
      ]),
    ),
    updatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The ISO timestamp in seconds for when the resource was updated.',
        }),
      ]),
    ),
    updatedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The user ID of the user that most recently updated the resource.',
        }),
      ]),
    ),
  },
  {
    ref: 'StudioComponent',
    description:
      "<p>A studio component represents a network resource to be used by a studio's users and workflows. A typical studio contains studio components for each of the following: render farm, Active Directory, licensing, and file system.</p> <p>Access to a studio component is managed by specifying security groups for the resource, as well as its endpoint.</p> <p>A studio component also has a set of initialization scripts that are returned by <code>GetLaunchProfileInitialization</code>. These initialization scripts run on streaming sessions when they start. They provide users with flexibility in controlling how the studio resources are configured on a streaming session.</p>",
  },
)

export type StudioComponent = Static<typeof StudioComponentSchema>

export const CreateStudioComponentResponseSchema = Type.Object(
  {
    studioComponent: Type.Optional(
      Type.Intersect([
        StudioComponentSchema,
        Type.Any({ description: 'Information about the studio component.' }),
      ]),
    ),
  },
  { ref: 'CreateStudioComponentResponse' },
)

export type CreateStudioComponentResponse = Static<typeof CreateStudioComponentResponseSchema>

export const DeleteLaunchProfileResponseSchema = Type.Object(
  {
    launchProfile: Type.Optional(
      Type.Intersect([LaunchProfileSchema, Type.Any({ description: 'The launch profile.' })]),
    ),
  },
  { ref: 'DeleteLaunchProfileResponse' },
)

export type DeleteLaunchProfileResponse = Static<typeof DeleteLaunchProfileResponseSchema>

export const DeleteLaunchProfileMemberResponseSchema = Type.Object(
  {},
  { ref: 'DeleteLaunchProfileMemberResponse' },
)

export type DeleteLaunchProfileMemberResponse = Static<
  typeof DeleteLaunchProfileMemberResponseSchema
>

export const DeleteStreamingImageResponseSchema = Type.Object(
  {
    streamingImage: Type.Optional(
      Type.Intersect([StreamingImageSchema, Type.Any({ description: 'The streaming image.' })]),
    ),
  },
  { ref: 'DeleteStreamingImageResponse' },
)

export type DeleteStreamingImageResponse = Static<typeof DeleteStreamingImageResponseSchema>

export const DeleteStreamingSessionResponseSchema = Type.Object(
  {
    session: Type.Optional(
      Type.Intersect([StreamingSessionSchema, Type.Any({ description: 'The session.' })]),
    ),
  },
  { ref: 'DeleteStreamingSessionResponse' },
)

export type DeleteStreamingSessionResponse = Static<typeof DeleteStreamingSessionResponseSchema>

export const DeleteStudioResponseSchema = Type.Object(
  {
    studio: Type.Intersect([
      StudioSchema,
      Type.Any({ description: 'Information about a studio.' }),
    ]),
  },
  { ref: 'DeleteStudioResponse' },
)

export type DeleteStudioResponse = Static<typeof DeleteStudioResponseSchema>

export const DeleteStudioComponentResponseSchema = Type.Object(
  {
    studioComponent: Type.Optional(
      Type.Intersect([
        StudioComponentSchema,
        Type.Any({ description: 'Information about the studio component.' }),
      ]),
    ),
  },
  { ref: 'DeleteStudioComponentResponse' },
)

export type DeleteStudioComponentResponse = Static<typeof DeleteStudioComponentResponseSchema>

export const DeleteStudioMemberResponseSchema = Type.Object(
  {},
  { ref: 'DeleteStudioMemberResponse' },
)

export type DeleteStudioMemberResponse = Static<typeof DeleteStudioMemberResponseSchema>

export const EulaNameSchema = Type.String({ ref: 'EulaName', minLength: 0, maxLength: 64 })

export type EulaName = Static<typeof EulaNameSchema>

export const EulaSchema = Type.Object(
  {
    content: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The EULA content.' })]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The ISO timestamp in seconds for when the resource was created.',
        }),
      ]),
    ),
    eulaId: Type.Optional(
      Type.Intersect([EulaIdSchema, Type.Any({ description: 'The EULA ID.' })]),
    ),
    name: Type.Optional(
      Type.Intersect([EulaNameSchema, Type.Any({ description: 'The name for the EULA.' })]),
    ),
    updatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The ISO timestamp in seconds for when the resource was updated.',
        }),
      ]),
    ),
  },
  { ref: 'Eula', description: 'Represents a EULA resource.' },
)

export type Eula = Static<typeof EulaSchema>

export const GetEulaResponseSchema = Type.Object(
  { eula: Type.Optional(Type.Intersect([EulaSchema, Type.Any({ description: 'The EULA.' })])) },
  { ref: 'GetEulaResponse' },
)

export type GetEulaResponse = Static<typeof GetEulaResponseSchema>

export const GetLaunchProfileResponseSchema = Type.Object(
  {
    launchProfile: Type.Optional(
      Type.Intersect([LaunchProfileSchema, Type.Any({ description: 'The launch profile.' })]),
    ),
  },
  { ref: 'GetLaunchProfileResponse' },
)

export type GetLaunchProfileResponse = Static<typeof GetLaunchProfileResponseSchema>

export const StreamingImageListSchema = Type.Array(StreamingImageSchema, {
  ref: 'StreamingImageList',
})

export type StreamingImageList = Static<typeof StreamingImageListSchema>

export const StudioComponentSummarySchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The ISO timestamp in seconds for when the resource was created.',
        }),
      ]),
    ),
    createdBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user ID of the user that created the studio component.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StudioComponentDescriptionSchema,
        Type.Any({ description: 'The description.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        StudioComponentNameSchema,
        Type.Any({ description: 'The name for the studio component.' }),
      ]),
    ),
    studioComponentId: Type.Optional(
      Type.Intersect([
        StudioComponentIdSchema,
        Type.Any({ description: 'The unique identifier for a studio component resource.' }),
      ]),
    ),
    subtype: Type.Optional(
      Type.Intersect([
        StudioComponentSubtypeSchema,
        Type.Any({ description: 'The specific subtype of a studio component.' }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        StudioComponentTypeSchema,
        Type.Any({ description: 'The type of the studio component.' }),
      ]),
    ),
    updatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The ISO timestamp in seconds for when the resource was updated.',
        }),
      ]),
    ),
    updatedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The user ID of the user that most recently updated the resource.',
        }),
      ]),
    ),
  },
  { ref: 'StudioComponentSummary', description: "The studio component's summary." },
)

export type StudioComponentSummary = Static<typeof StudioComponentSummarySchema>

export const StudioComponentSummaryListSchema = Type.Array(StudioComponentSummarySchema, {
  ref: 'StudioComponentSummaryList',
})

export type StudioComponentSummaryList = Static<typeof StudioComponentSummaryListSchema>

export const GetLaunchProfileDetailsResponseSchema = Type.Object(
  {
    launchProfile: Type.Optional(
      Type.Intersect([LaunchProfileSchema, Type.Any({ description: 'The launch profile.' })]),
    ),
    streamingImages: Type.Optional(
      Type.Intersect([
        StreamingImageListSchema,
        Type.Any({ description: 'A collection of streaming images.' }),
      ]),
    ),
    studioComponentSummaries: Type.Optional(
      Type.Intersect([
        StudioComponentSummaryListSchema,
        Type.Any({ description: 'A collection of studio component summaries.' }),
      ]),
    ),
  },
  { ref: 'GetLaunchProfileDetailsResponse' },
)

export type GetLaunchProfileDetailsResponse = Static<typeof GetLaunchProfileDetailsResponseSchema>

export const ActiveDirectoryDnsIpAddressSchema = Type.String({ ref: 'ActiveDirectoryDnsIpAddress' })

export type ActiveDirectoryDnsIpAddress = Static<typeof ActiveDirectoryDnsIpAddressSchema>

export const ActiveDirectoryDnsIpAddressListSchema = Type.Array(ActiveDirectoryDnsIpAddressSchema, {
  ref: 'ActiveDirectoryDnsIpAddressList',
  minItems: 0,
  maxItems: 10,
})

export type ActiveDirectoryDnsIpAddressList = Static<typeof ActiveDirectoryDnsIpAddressListSchema>

export const LaunchProfileInitializationActiveDirectorySchema = Type.Object(
  {
    computerAttributes: Type.Optional(
      Type.Intersect([
        ActiveDirectoryComputerAttributeListSchema,
        Type.Any({
          description: 'A collection of custom attributes for an Active Directory computer.',
        }),
      ]),
    ),
    directoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({
          description:
            'The directory ID of the Directory Service for Microsoft Active Directory to access using this launch profile.',
        }),
      ]),
    ),
    directoryName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The directory name.' })]),
    ),
    dnsIpAddresses: Type.Optional(
      Type.Intersect([
        ActiveDirectoryDnsIpAddressListSchema,
        Type.Any({ description: 'The DNS IP address.' }),
      ]),
    ),
    organizationalUnitDistinguishedName: Type.Optional(
      Type.Intersect([
        ActiveDirectoryOrganizationalUnitDistinguishedNameSchema,
        Type.Any({ description: 'The name for the organizational unit distinguished name.' }),
      ]),
    ),
    studioComponentId: Type.Optional(
      Type.Intersect([
        StudioComponentIdSchema,
        Type.Any({ description: 'The unique identifier for a studio component resource.' }),
      ]),
    ),
    studioComponentName: Type.Optional(
      Type.Intersect([
        StudioComponentNameSchema,
        Type.Any({ description: 'The name for the studio component.' }),
      ]),
    ),
  },
  {
    ref: 'LaunchProfileInitializationActiveDirectory',
    description:
      'The launch profile initialization Active Directory contains information required for the launch profile to connect to the Active Directory.',
  },
)

export type LaunchProfileInitializationActiveDirectory = Static<
  typeof LaunchProfileInitializationActiveDirectorySchema
>

export const LaunchProfileSecurityGroupIdListSchema = Type.Array(SecurityGroupIdSchema, {
  ref: 'LaunchProfileSecurityGroupIdList',
  minItems: 1,
})

export type LaunchProfileSecurityGroupIdList = Static<typeof LaunchProfileSecurityGroupIdListSchema>

export const LaunchPurposeSchema = Type.String({
  ref: 'LaunchPurpose',
  pattern: '^[A-Z0-9_]+$',
  minLength: 0,
  maxLength: 64,
  description: 'The launch purpose.',
})

export type LaunchPurpose = Static<typeof LaunchPurposeSchema>

export const LaunchProfileInitializationScriptSchema = Type.Object(
  {
    runtimeRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'An IAM role attached to a Studio Component that gives the studio component access to Amazon Web Services resources at anytime while the instance is running. ',
        }),
      ]),
    ),
    script: Type.Optional(
      Type.Intersect([
        StudioComponentInitializationScriptContentSchema,
        Type.Any({ description: 'The initialization script.' }),
      ]),
    ),
    secureInitializationRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'An IAM role attached to Studio Component when the system initialization script runs which give the studio component access to Amazon Web Services resources when the system initialization script runs.',
        }),
      ]),
    ),
    studioComponentId: Type.Optional(
      Type.Intersect([
        StudioComponentIdSchema,
        Type.Any({ description: 'The unique identifier for a studio component resource.' }),
      ]),
    ),
    studioComponentName: Type.Optional(
      Type.Intersect([
        StudioComponentNameSchema,
        Type.Any({ description: 'The name for the studio component.' }),
      ]),
    ),
  },
  {
    ref: 'LaunchProfileInitializationScript',
    description:
      'The launch profile initialization script is used when start streaming session runs.',
  },
)

export type LaunchProfileInitializationScript = Static<
  typeof LaunchProfileInitializationScriptSchema
>

export const LaunchProfileInitializationScriptListSchema = Type.Array(
  LaunchProfileInitializationScriptSchema,
  { ref: 'LaunchProfileInitializationScriptList' },
)

export type LaunchProfileInitializationScriptList = Static<
  typeof LaunchProfileInitializationScriptListSchema
>

export const LaunchProfileInitializationSchema = Type.Object(
  {
    activeDirectory: Type.Optional(
      Type.Intersect([
        LaunchProfileInitializationActiveDirectorySchema,
        Type.Any({
          description: 'A <code>LaunchProfileInitializationActiveDirectory</code> resource.',
        }),
      ]),
    ),
    ec2SecurityGroupIds: Type.Optional(
      Type.Intersect([
        LaunchProfileSecurityGroupIdListSchema,
        Type.Any({
          description: 'The EC2 security groups that control access to the studio component.',
        }),
      ]),
    ),
    launchProfileId: Type.Optional(
      Type.Intersect([
        LaunchProfileIdSchema,
        Type.Any({
          description:
            'The ID of the launch profile used to control access from the streaming session.',
        }),
      ]),
    ),
    launchProfileProtocolVersion: Type.Optional(
      Type.Intersect([
        LaunchProfileProtocolVersionSchema,
        Type.Any({
          description:
            'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
        }),
      ]),
    ),
    launchPurpose: Type.Optional(
      Type.Intersect([LaunchPurposeSchema, Type.Any({ description: 'The launch purpose.' })]),
    ),
    name: Type.Optional(
      Type.Intersect([
        LaunchProfileNameSchema,
        Type.Any({ description: 'The name for the launch profile.' }),
      ]),
    ),
    platform: Type.Optional(
      Type.Intersect([
        LaunchProfilePlatformSchema,
        Type.Any({ description: 'The platform of the launch platform, either Windows or Linux.' }),
      ]),
    ),
    systemInitializationScripts: Type.Optional(
      Type.Intersect([
        LaunchProfileInitializationScriptListSchema,
        Type.Any({ description: 'The system initializtion scripts.' }),
      ]),
    ),
    userInitializationScripts: Type.Optional(
      Type.Intersect([
        LaunchProfileInitializationScriptListSchema,
        Type.Any({ description: 'The user initializtion scripts.' }),
      ]),
    ),
  },
  {
    ref: 'LaunchProfileInitialization',
    description:
      '<p>A launch profile initialization contains information required for a workstation or server to connect to a launch profile.</p> <p>This includes scripts, endpoints, security groups, subnets, and other configuration.</p>',
  },
)

export type LaunchProfileInitialization = Static<typeof LaunchProfileInitializationSchema>

export const GetLaunchProfileInitializationResponseSchema = Type.Object(
  {
    launchProfileInitialization: Type.Optional(
      Type.Intersect([
        LaunchProfileInitializationSchema,
        Type.Any({ description: 'The launch profile initialization.' }),
      ]),
    ),
  },
  { ref: 'GetLaunchProfileInitializationResponse' },
)

export type GetLaunchProfileInitializationResponse = Static<
  typeof GetLaunchProfileInitializationResponseSchema
>

export const LaunchProfilePersonaSchema = Type.Literal('USER', { ref: 'LaunchProfilePersona' })

export type LaunchProfilePersona = Static<typeof LaunchProfilePersonaSchema>

export const LaunchProfileMembershipSchema = Type.Object(
  {
    identityStoreId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the identity store.' })]),
    ),
    persona: Type.Optional(
      Type.Intersect([LaunchProfilePersonaSchema, Type.Any({ description: 'The persona.' })]),
    ),
    principalId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The principal ID.' })]),
    ),
    sid: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Active Directory Security Identifier for this user, if available.',
        }),
      ]),
    ),
  },
  {
    ref: 'LaunchProfileMembership',
    description:
      '<p>Studio admins can use launch profile membership to delegate launch profile access to studio users in the Nimble Studio portal without writing or maintaining complex IAM policies. A launch profile member is a user association from your studio identity source who is granted permissions to a launch profile.</p> <p>A launch profile member (type USER) provides the following permissions to that launch profile:</p> <ul> <li> <p>GetLaunchProfile</p> </li> <li> <p>GetLaunchProfileInitialization</p> </li> <li> <p>GetLaunchProfileMembers</p> </li> <li> <p>GetLaunchProfileMember</p> </li> <li> <p>CreateStreamingSession</p> </li> <li> <p>GetLaunchProfileDetails</p> </li> </ul>',
  },
)

export type LaunchProfileMembership = Static<typeof LaunchProfileMembershipSchema>

export const GetLaunchProfileMemberResponseSchema = Type.Object(
  {
    member: Type.Optional(
      Type.Intersect([LaunchProfileMembershipSchema, Type.Any({ description: 'The member.' })]),
    ),
  },
  { ref: 'GetLaunchProfileMemberResponse' },
)

export type GetLaunchProfileMemberResponse = Static<typeof GetLaunchProfileMemberResponseSchema>

export const GetStreamingImageResponseSchema = Type.Object(
  {
    streamingImage: Type.Optional(
      Type.Intersect([StreamingImageSchema, Type.Any({ description: 'The streaming image.' })]),
    ),
  },
  { ref: 'GetStreamingImageResponse' },
)

export type GetStreamingImageResponse = Static<typeof GetStreamingImageResponseSchema>

export const GetStreamingSessionResponseSchema = Type.Object(
  {
    session: Type.Optional(
      Type.Intersect([StreamingSessionSchema, Type.Any({ description: 'The session.' })]),
    ),
  },
  { ref: 'GetStreamingSessionResponse' },
)

export type GetStreamingSessionResponse = Static<typeof GetStreamingSessionResponseSchema>

export const StreamingSessionBackupSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) that is assigned to a studio resource and uniquely identifies it. ARNs are unique across all Regions.',
        }),
      ]),
    ),
    backupId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the backup.' })]),
    ),
    createdAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The ISO timestamp in for when the resource was created.' }),
      ]),
    ),
    launchProfileId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The ID of the launch profile which allowed the backups for the streaming session.',
        }),
      ]),
    ),
    ownedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The user ID of the user that owns the streaming session.' }),
      ]),
    ),
    sessionId: Type.Optional(
      Type.Intersect([
        StreamingSessionIdSchema,
        Type.Any({
          description: 'The streaming session ID for the <code>StreamingSessionBackup</code>.',
        }),
      ]),
    ),
    state: Type.Optional(StreamingSessionStateSchema),
    statusCode: Type.Optional(
      Type.Intersect([
        StreamingSessionStatusCodeSchema,
        Type.Any({ description: 'The status code.' }),
      ]),
    ),
    statusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status message for the streaming session backup.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        }),
      ]),
    ),
  },
  { ref: 'StreamingSessionBackup', description: 'Information about the streaming session backup.' },
)

export type StreamingSessionBackup = Static<typeof StreamingSessionBackupSchema>

export const GetStreamingSessionBackupResponseSchema = Type.Object(
  {
    streamingSessionBackup: Type.Optional(
      Type.Intersect([
        StreamingSessionBackupSchema,
        Type.Any({ description: 'Information about the streaming session backup.' }),
      ]),
    ),
  },
  { ref: 'GetStreamingSessionBackupResponse' },
)

export type GetStreamingSessionBackupResponse = Static<
  typeof GetStreamingSessionBackupResponseSchema
>

export const GetStreamingSessionStreamResponseSchema = Type.Object(
  {
    stream: Type.Optional(
      Type.Intersect([StreamingSessionStreamSchema, Type.Any({ description: 'The stream.' })]),
    ),
  },
  { ref: 'GetStreamingSessionStreamResponse' },
)

export type GetStreamingSessionStreamResponse = Static<
  typeof GetStreamingSessionStreamResponseSchema
>

export const GetStudioResponseSchema = Type.Object(
  {
    studio: Type.Intersect([
      StudioSchema,
      Type.Any({ description: 'Information about a studio.' }),
    ]),
  },
  { ref: 'GetStudioResponse' },
)

export type GetStudioResponse = Static<typeof GetStudioResponseSchema>

export const GetStudioComponentResponseSchema = Type.Object(
  {
    studioComponent: Type.Optional(
      Type.Intersect([
        StudioComponentSchema,
        Type.Any({ description: 'Information about the studio component.' }),
      ]),
    ),
  },
  { ref: 'GetStudioComponentResponse' },
)

export type GetStudioComponentResponse = Static<typeof GetStudioComponentResponseSchema>

export const StudioPersonaSchema = Type.Literal('ADMINISTRATOR', { ref: 'StudioPersona' })

export type StudioPersona = Static<typeof StudioPersonaSchema>

export const StudioMembershipSchema = Type.Object(
  {
    identityStoreId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the identity store.' })]),
    ),
    persona: Type.Optional(
      Type.Intersect([StudioPersonaSchema, Type.Any({ description: 'The persona.' })]),
    ),
    principalId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The principal ID.' })]),
    ),
    sid: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Active Directory Security Identifier for this user, if available.',
        }),
      ]),
    ),
  },
  {
    ref: 'StudioMembership',
    description:
      "<p>A studio member is an association of a user from your studio identity source to elevated permissions that they are granted in the studio.</p> <p>When you add a user to your studio using the Nimble Studio console, they are given access to the studio's IAM Identity Center application and are given access to log in to the Nimble Studio portal. These users have the permissions provided by the studio's user IAM role and do not appear in the studio membership collection. Only studio admins appear in studio membership.</p> <p>When you add a user to studio membership with the ADMIN persona, upon logging in to the Nimble Studio portal, they are granted permissions specified by the Studio's Admin IAM role.</p>",
  },
)

export type StudioMembership = Static<typeof StudioMembershipSchema>

export const GetStudioMemberResponseSchema = Type.Object(
  {
    member: Type.Optional(
      Type.Intersect([StudioMembershipSchema, Type.Any({ description: 'The member.' })]),
    ),
  },
  { ref: 'GetStudioMemberResponse' },
)

export type GetStudioMemberResponse = Static<typeof GetStudioMemberResponseSchema>

export const ListEulaAcceptancesResponseSchema = Type.Object(
  {
    eulaAcceptances: Type.Optional(
      Type.Intersect([
        EulaAcceptanceListSchema,
        Type.Any({ description: 'A collection of EULA acceptances.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
      ]),
    ),
  },
  { ref: 'ListEulaAcceptancesResponse' },
)

export type ListEulaAcceptancesResponse = Static<typeof ListEulaAcceptancesResponseSchema>

export const EulaListSchema = Type.Array(EulaSchema, { ref: 'EulaList' })

export type EulaList = Static<typeof EulaListSchema>

export const ListEulasResponseSchema = Type.Object(
  {
    eulas: Type.Optional(
      Type.Intersect([
        EulaListSchema,
        Type.Any({ description: 'A collection of EULA resources.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
      ]),
    ),
  },
  { ref: 'ListEulasResponse' },
)

export type ListEulasResponse = Static<typeof ListEulasResponseSchema>

export const LaunchProfileMembershipListSchema = Type.Array(LaunchProfileMembershipSchema, {
  ref: 'LaunchProfileMembershipList',
  minItems: 0,
  maxItems: 20,
})

export type LaunchProfileMembershipList = Static<typeof LaunchProfileMembershipListSchema>

export const ListLaunchProfileMembersResponseSchema = Type.Object(
  {
    members: Type.Optional(
      Type.Intersect([
        LaunchProfileMembershipListSchema,
        Type.Any({ description: 'A list of members.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
      ]),
    ),
  },
  { ref: 'ListLaunchProfileMembersResponse' },
)

export type ListLaunchProfileMembersResponse = Static<typeof ListLaunchProfileMembersResponseSchema>

export const LaunchProfileListSchema = Type.Array(LaunchProfileSchema, { ref: 'LaunchProfileList' })

export type LaunchProfileList = Static<typeof LaunchProfileListSchema>

export const ListLaunchProfilesResponseSchema = Type.Object(
  {
    launchProfiles: Type.Optional(
      Type.Intersect([
        LaunchProfileListSchema,
        Type.Any({ description: 'A collection of launch profiles.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
      ]),
    ),
  },
  { ref: 'ListLaunchProfilesResponse' },
)

export type ListLaunchProfilesResponse = Static<typeof ListLaunchProfilesResponseSchema>

export const ListStreamingImagesResponseSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
      ]),
    ),
    streamingImages: Type.Optional(
      Type.Intersect([
        StreamingImageListSchema,
        Type.Any({ description: 'A collection of streaming images.' }),
      ]),
    ),
  },
  { ref: 'ListStreamingImagesResponse' },
)

export type ListStreamingImagesResponse = Static<typeof ListStreamingImagesResponseSchema>

export const StreamingSessionBackupListSchema = Type.Array(StreamingSessionBackupSchema, {
  ref: 'StreamingSessionBackupList',
})

export type StreamingSessionBackupList = Static<typeof StreamingSessionBackupListSchema>

export const ListStreamingSessionBackupsResponseSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
      ]),
    ),
    streamingSessionBackups: Type.Optional(
      Type.Intersect([
        StreamingSessionBackupListSchema,
        Type.Any({ description: 'Information about the streaming session backups.' }),
      ]),
    ),
  },
  { ref: 'ListStreamingSessionBackupsResponse' },
)

export type ListStreamingSessionBackupsResponse = Static<
  typeof ListStreamingSessionBackupsResponseSchema
>

export const StreamingSessionListSchema = Type.Array(StreamingSessionSchema, {
  ref: 'StreamingSessionList',
})

export type StreamingSessionList = Static<typeof StreamingSessionListSchema>

export const ListStreamingSessionsResponseSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
      ]),
    ),
    sessions: Type.Optional(
      Type.Intersect([
        StreamingSessionListSchema,
        Type.Any({ description: 'A collection of streaming sessions.' }),
      ]),
    ),
  },
  { ref: 'ListStreamingSessionsResponse' },
)

export type ListStreamingSessionsResponse = Static<typeof ListStreamingSessionsResponseSchema>

export const StudioComponentListSchema = Type.Array(StudioComponentSchema, {
  ref: 'StudioComponentList',
  minItems: 0,
  maxItems: 50,
})

export type StudioComponentList = Static<typeof StudioComponentListSchema>

export const ListStudioComponentsResponseSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
      ]),
    ),
    studioComponents: Type.Optional(
      Type.Intersect([
        StudioComponentListSchema,
        Type.Any({ description: 'A collection of studio components.' }),
      ]),
    ),
  },
  { ref: 'ListStudioComponentsResponse' },
)

export type ListStudioComponentsResponse = Static<typeof ListStudioComponentsResponseSchema>

export const StudioMembershipListSchema = Type.Array(StudioMembershipSchema, {
  ref: 'StudioMembershipList',
  minItems: 0,
  maxItems: 20,
})

export type StudioMembershipList = Static<typeof StudioMembershipListSchema>

export const ListStudioMembersResponseSchema = Type.Object(
  {
    members: Type.Optional(
      Type.Intersect([
        StudioMembershipListSchema,
        Type.Any({ description: 'A list of admin members.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
      ]),
    ),
  },
  { ref: 'ListStudioMembersResponse' },
)

export type ListStudioMembersResponse = Static<typeof ListStudioMembersResponseSchema>

export const StudioListSchema = Type.Array(StudioSchema, { ref: 'StudioList' })

export type StudioList = Static<typeof StudioListSchema>

export const ListStudiosResponseSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
      ]),
    ),
    studios: Type.Intersect([
      StudioListSchema,
      Type.Any({ description: 'A collection of studios.' }),
    ]),
  },
  { ref: 'ListStudiosResponse' },
)

export type ListStudiosResponse = Static<typeof ListStudiosResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const PutLaunchProfileMembersResponseSchema = Type.Object(
  {},
  { ref: 'PutLaunchProfileMembersResponse' },
)

export type PutLaunchProfileMembersResponse = Static<typeof PutLaunchProfileMembersResponseSchema>

export const NewLaunchProfileMemberSchema = Type.Object(
  {
    persona: Type.Intersect([
      LaunchProfilePersonaSchema,
      Type.Any({ description: 'The persona.' }),
    ]),
    principalId: Type.Intersect([StringSchema, Type.Any({ description: 'The principal ID.' })]),
  },
  { ref: 'NewLaunchProfileMember', description: 'A new member that is added to a launch profile.' },
)

export type NewLaunchProfileMember = Static<typeof NewLaunchProfileMemberSchema>

export const PutStudioMembersResponseSchema = Type.Object({}, { ref: 'PutStudioMembersResponse' })

export type PutStudioMembersResponse = Static<typeof PutStudioMembersResponseSchema>

export const NewStudioMemberSchema = Type.Object(
  {
    persona: Type.Intersect([StudioPersonaSchema, Type.Any({ description: 'The persona.' })]),
    principalId: Type.Intersect([StringSchema, Type.Any({ description: 'The principal ID.' })]),
  },
  { ref: 'NewStudioMember', description: "A new studio user's membership." },
)

export type NewStudioMember = Static<typeof NewStudioMemberSchema>

export const StartStreamingSessionResponseSchema = Type.Object(
  { session: Type.Optional(StreamingSessionSchema) },
  { ref: 'StartStreamingSessionResponse' },
)

export type StartStreamingSessionResponse = Static<typeof StartStreamingSessionResponseSchema>

export const StartStudioSSOConfigurationRepairResponseSchema = Type.Object(
  {
    studio: Type.Intersect([
      StudioSchema,
      Type.Any({ description: 'Information about a studio.' }),
    ]),
  },
  { ref: 'StartStudioSSOConfigurationRepairResponse' },
)

export type StartStudioSSOConfigurationRepairResponse = Static<
  typeof StartStudioSSOConfigurationRepairResponseSchema
>

export const StopStreamingSessionResponseSchema = Type.Object(
  { session: Type.Optional(StreamingSessionSchema) },
  { ref: 'StopStreamingSessionResponse' },
)

export type StopStreamingSessionResponse = Static<typeof StopStreamingSessionResponseSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const UpdateLaunchProfileResponseSchema = Type.Object(
  {
    launchProfile: Type.Optional(
      Type.Intersect([LaunchProfileSchema, Type.Any({ description: 'The launch profile.' })]),
    ),
  },
  { ref: 'UpdateLaunchProfileResponse' },
)

export type UpdateLaunchProfileResponse = Static<typeof UpdateLaunchProfileResponseSchema>

export const UpdateLaunchProfileMemberResponseSchema = Type.Object(
  {
    member: Type.Optional(
      Type.Intersect([
        LaunchProfileMembershipSchema,
        Type.Any({ description: 'The updated member. ' }),
      ]),
    ),
  },
  { ref: 'UpdateLaunchProfileMemberResponse' },
)

export type UpdateLaunchProfileMemberResponse = Static<
  typeof UpdateLaunchProfileMemberResponseSchema
>

export const UpdateStreamingImageResponseSchema = Type.Object(
  { streamingImage: Type.Optional(StreamingImageSchema) },
  { ref: 'UpdateStreamingImageResponse' },
)

export type UpdateStreamingImageResponse = Static<typeof UpdateStreamingImageResponseSchema>

export const UpdateStudioResponseSchema = Type.Object(
  {
    studio: Type.Intersect([
      StudioSchema,
      Type.Any({ description: 'Information about a studio.' }),
    ]),
  },
  { ref: 'UpdateStudioResponse' },
)

export type UpdateStudioResponse = Static<typeof UpdateStudioResponseSchema>

export const UpdateStudioComponentResponseSchema = Type.Object(
  {
    studioComponent: Type.Optional(
      Type.Intersect([
        StudioComponentSchema,
        Type.Any({ description: 'Information about the studio component.' }),
      ]),
    ),
  },
  { ref: 'UpdateStudioComponentResponse' },
)

export type UpdateStudioComponentResponse = Static<typeof UpdateStudioComponentResponseSchema>

export const ClientTokenSchema = Type.String({ ref: 'ClientToken', minLength: 1, maxLength: 64 })

export type ClientToken = Static<typeof ClientTokenSchema>

export const AcceptEulasRequestSchema = Type.Object(
  {
    eulaIds: Type.Optional(
      Type.Intersect([EulaIdListSchema, Type.Any({ description: 'The EULA ID.' })]),
    ),
  },
  { ref: 'AcceptEulasRequest' },
)

export type AcceptEulasRequest = Static<typeof AcceptEulasRequestSchema>

export const StreamConfigurationCreateSchema = Type.Object(
  {
    automaticTerminationMode: Type.Optional(
      Type.Intersect([
        AutomaticTerminationModeSchema,
        Type.Any({
          description:
            '<p>Indicates if a streaming session created from this launch profile should be terminated automatically or retained without termination after being in a <code>STOPPED</code> state.</p> <ul> <li> <p>When <code>ACTIVATED</code>, the streaming session is scheduled for termination after being in the <code>STOPPED</code> state for the time specified in <code>maxStoppedSessionLengthInMinutes</code>.</p> </li> <li> <p>When <code>DEACTIVATED</code>, the streaming session can remain in the <code>STOPPED</code> state indefinitely.</p> </li> </ul> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>. When allowed, the default value for this parameter is <code>DEACTIVATED</code>.</p>',
        }),
      ]),
    ),
    clipboardMode: Type.Intersect([
      StreamingClipboardModeSchema,
      Type.Any({
        description:
          'Allows or deactivates the use of the system clipboard to copy and paste between the streaming session and streaming client.',
      }),
    ]),
    ec2InstanceTypes: Type.Intersect([
      StreamingInstanceTypeListSchema,
      Type.Any({
        description:
          'The EC2 instance types that users can select from when launching a streaming session with this launch profile.',
      }),
    ]),
    maxSessionLengthInMinutes: Type.Optional(
      Type.Intersect([
        StreamConfigurationMaxSessionLengthInMinutesSchema,
        Type.Any({
          description:
            'The length of time, in minutes, that a streaming session can be active before it is stopped or terminated. After this point, Nimble Studio automatically terminates or stops the session. The default length of time is 690 minutes, and the maximum length of time is 30 days.',
        }),
      ]),
    ),
    maxStoppedSessionLengthInMinutes: Type.Optional(
      Type.Intersect([
        StreamConfigurationMaxStoppedSessionLengthInMinutesSchema,
        Type.Any({
          description:
            '<p>Integer that determines if you can start and stop your sessions and how long a session can stay in the <code>STOPPED</code> state. The default value is 0. The maximum value is 5760.</p> <p>This field is allowed only when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code> and <code>automaticTerminationMode</code> is <code>ACTIVATED</code>.</p> <p>If the value is set to 0, your sessions can’t be <code>STOPPED</code>. If you then call <code>StopStreamingSession</code>, the session fails. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be terminated (instead of <code>STOPPED</code>).</p> <p>If the value is set to a positive number, the session can be stopped. You can call <code>StopStreamingSession</code> to stop sessions in the <code>READY</code> state. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be stopped (instead of terminated).</p>',
        }),
      ]),
    ),
    sessionBackup: Type.Optional(
      Type.Intersect([
        StreamConfigurationSessionBackupSchema,
        Type.Any({
          description:
            'Configures how streaming sessions are backed up when launched from this launch profile.',
        }),
      ]),
    ),
    sessionPersistenceMode: Type.Optional(
      Type.Intersect([
        SessionPersistenceModeSchema,
        Type.Any({
          description:
            'Determine if a streaming session created from this launch profile can configure persistent storage. This means that <code>volumeConfiguration</code> and <code>automaticTerminationMode</code> are configured.',
        }),
      ]),
    ),
    sessionStorage: Type.Optional(
      Type.Intersect([
        StreamConfigurationSessionStorageSchema,
        Type.Any({
          description:
            'The upload storage for a streaming workstation that is created using this launch profile.',
        }),
      ]),
    ),
    streamingImageIds: Type.Intersect([
      StreamingImageIdListSchema,
      Type.Any({
        description:
          'The streaming images that users can select from when launching a streaming session with this launch profile.',
      }),
    ]),
    volumeConfiguration: Type.Optional(
      Type.Intersect([
        VolumeConfigurationSchema,
        Type.Any({
          description:
            '<p>Custom volume configuration for the root volumes that are attached to streaming sessions.</p> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'StreamConfigurationCreate',
    description: 'Configuration for streaming workstations created using this launch profile.',
  },
)

export type StreamConfigurationCreate = Static<typeof StreamConfigurationCreateSchema>

export const CreateLaunchProfileRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        LaunchProfileDescriptionSchema,
        Type.Any({ description: 'The description.' }),
      ]),
    ),
    ec2SubnetIds: Type.Intersect([
      EC2SubnetIdListSchema,
      Type.Any({
        description:
          'Specifies the IDs of the EC2 subnets where streaming sessions will be accessible from. These subnets must support the specified instance types. ',
      }),
    ]),
    launchProfileProtocolVersions: Type.Intersect([
      LaunchProfileProtocolVersionListSchema,
      Type.Any({
        description:
          'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
      }),
    ]),
    name: Type.Intersect([
      LaunchProfileNameSchema,
      Type.Any({ description: 'The name for the launch profile.' }),
    ]),
    streamConfiguration: Type.Intersect([
      StreamConfigurationCreateSchema,
      Type.Any({ description: 'A configuration for a streaming session.' }),
    ]),
    studioComponentIds: Type.Intersect([
      LaunchProfileStudioComponentIdListSchema,
      Type.Any({
        description:
          'Unique identifiers for a collection of studio components that can be used with this launch profile.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        }),
      ]),
    ),
  },
  { ref: 'CreateLaunchProfileRequest' },
)

export type CreateLaunchProfileRequest = Static<typeof CreateLaunchProfileRequestSchema>

export const CreateStreamingImageRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        StreamingImageDescriptionSchema,
        Type.Any({ description: 'A human-readable description of the streaming image.' }),
      ]),
    ),
    ec2ImageId: Type.Intersect([
      EC2ImageIdSchema,
      Type.Any({
        description: 'The ID of an EC2 machine image with which to create this streaming image.',
      }),
    ]),
    name: Type.Intersect([
      StreamingImageNameSchema,
      Type.Any({ description: 'A friendly name for a streaming image resource.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        }),
      ]),
    ),
  },
  { ref: 'CreateStreamingImageRequest' },
)

export type CreateStreamingImageRequest = Static<typeof CreateStreamingImageRequestSchema>

export const CreateStreamingSessionRequestSchema = Type.Object(
  {
    ec2InstanceType: Type.Optional(
      Type.Intersect([
        StreamingInstanceTypeSchema,
        Type.Any({ description: 'The EC2 Instance type used for the streaming session.' }),
      ]),
    ),
    launchProfileId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The ID of the launch profile used to control access from the streaming session.',
      }),
    ]),
    ownedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The user ID of the user that owns the streaming session. The user that owns the session will be logging into the session and interacting with the virtual workstation.',
        }),
      ]),
    ),
    streamingImageId: Type.Optional(
      Type.Intersect([
        StreamingImageIdSchema,
        Type.Any({ description: 'The ID of the streaming image.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        }),
      ]),
    ),
  },
  { ref: 'CreateStreamingSessionRequest' },
)

export type CreateStreamingSessionRequest = Static<typeof CreateStreamingSessionRequestSchema>

export const StreamingSessionStreamExpirationInSecondsSchema = Type.Integer({
  ref: 'StreamingSessionStreamExpirationInSeconds',
  minimum: 60,
  maximum: 3600,
})

export type StreamingSessionStreamExpirationInSeconds = Static<
  typeof StreamingSessionStreamExpirationInSecondsSchema
>

export const CreateStreamingSessionStreamRequestSchema = Type.Object(
  {
    expirationInSeconds: Type.Optional(
      Type.Intersect([
        StreamingSessionStreamExpirationInSecondsSchema,
        Type.Any({ description: 'The expiration time in seconds.' }),
      ]),
    ),
  },
  { ref: 'CreateStreamingSessionStreamRequest' },
)

export type CreateStreamingSessionStreamRequest = Static<
  typeof CreateStreamingSessionStreamRequestSchema
>

export const CreateStudioComponentRequestSchema = Type.Object(
  {
    configuration: Type.Optional(
      Type.Intersect([
        StudioComponentConfigurationSchema,
        Type.Any({
          description: 'The configuration of the studio component, based on component type.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StudioComponentDescriptionSchema,
        Type.Any({ description: 'The description.' }),
      ]),
    ),
    ec2SecurityGroupIds: Type.Optional(
      Type.Intersect([
        StudioComponentSecurityGroupIdListSchema,
        Type.Any({
          description: 'The EC2 security groups that control access to the studio component.',
        }),
      ]),
    ),
    initializationScripts: Type.Optional(
      Type.Intersect([
        StudioComponentInitializationScriptListSchema,
        Type.Any({ description: 'Initialization scripts for studio components.' }),
      ]),
    ),
    name: Type.Intersect([
      StudioComponentNameSchema,
      Type.Any({ description: 'The name for the studio component.' }),
    ]),
    runtimeRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'An IAM role attached to a Studio Component that gives the studio component access to Amazon Web Services resources at anytime while the instance is running. ',
        }),
      ]),
    ),
    scriptParameters: Type.Optional(
      Type.Intersect([
        StudioComponentScriptParameterKeyValueListSchema,
        Type.Any({ description: 'Parameters for the studio component scripts.' }),
      ]),
    ),
    secureInitializationRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'An IAM role attached to Studio Component when the system initialization script runs which give the studio component access to Amazon Web Services resources when the system initialization script runs.',
        }),
      ]),
    ),
    subtype: Type.Optional(
      Type.Intersect([
        StudioComponentSubtypeSchema,
        Type.Any({ description: 'The specific subtype of a studio component.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        }),
      ]),
    ),
    type: Type.Intersect([
      StudioComponentTypeSchema,
      Type.Any({ description: 'The type of the studio component.' }),
    ]),
  },
  { ref: 'CreateStudioComponentRequest' },
)

export type CreateStudioComponentRequest = Static<typeof CreateStudioComponentRequestSchema>

export const CreateStudioRequestSchema = Type.Object(
  {
    adminRoleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The IAM role that studio admins will assume when logging in to the Nimble Studio portal.',
      }),
    ]),
    displayName: Type.Intersect([
      StudioDisplayNameSchema,
      Type.Any({ description: 'A friendly name for the studio.' }),
    ]),
    studioEncryptionConfiguration: Type.Optional(
      Type.Intersect([
        StudioEncryptionConfigurationSchema,
        Type.Any({ description: 'The studio encryption configuration.' }),
      ]),
    ),
    studioName: Type.Intersect([
      StudioNameSchema,
      Type.Any({
        description:
          'The studio name that is used in the URL of the Nimble Studio portal when accessed by Nimble Studio users.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        }),
      ]),
    ),
    userRoleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The IAM role that studio users will assume when logging in to the Nimble Studio portal.',
      }),
    ]),
  },
  { ref: 'CreateStudioRequest' },
)

export type CreateStudioRequest = Static<typeof CreateStudioRequestSchema>

export const DeleteLaunchProfileMemberRequestSchema = Type.Object(
  {},
  { ref: 'DeleteLaunchProfileMemberRequest' },
)

export type DeleteLaunchProfileMemberRequest = Static<typeof DeleteLaunchProfileMemberRequestSchema>

export const DeleteLaunchProfileRequestSchema = Type.Object(
  {},
  { ref: 'DeleteLaunchProfileRequest' },
)

export type DeleteLaunchProfileRequest = Static<typeof DeleteLaunchProfileRequestSchema>

export const DeleteStreamingImageRequestSchema = Type.Object(
  {},
  { ref: 'DeleteStreamingImageRequest' },
)

export type DeleteStreamingImageRequest = Static<typeof DeleteStreamingImageRequestSchema>

export const DeleteStreamingSessionRequestSchema = Type.Object(
  {},
  { ref: 'DeleteStreamingSessionRequest' },
)

export type DeleteStreamingSessionRequest = Static<typeof DeleteStreamingSessionRequestSchema>

export const DeleteStudioComponentRequestSchema = Type.Object(
  {},
  { ref: 'DeleteStudioComponentRequest' },
)

export type DeleteStudioComponentRequest = Static<typeof DeleteStudioComponentRequestSchema>

export const DeleteStudioMemberRequestSchema = Type.Object({}, { ref: 'DeleteStudioMemberRequest' })

export type DeleteStudioMemberRequest = Static<typeof DeleteStudioMemberRequestSchema>

export const DeleteStudioRequestSchema = Type.Object({}, { ref: 'DeleteStudioRequest' })

export type DeleteStudioRequest = Static<typeof DeleteStudioRequestSchema>

export const GetEulaRequestSchema = Type.Object({}, { ref: 'GetEulaRequest' })

export type GetEulaRequest = Static<typeof GetEulaRequestSchema>

export const GetLaunchProfileDetailsRequestSchema = Type.Object(
  {},
  { ref: 'GetLaunchProfileDetailsRequest' },
)

export type GetLaunchProfileDetailsRequest = Static<typeof GetLaunchProfileDetailsRequestSchema>

export const StringListSchema = Type.Array(StringSchema, { ref: 'StringList' })

export type StringList = Static<typeof StringListSchema>

export const GetLaunchProfileInitializationRequestSchema = Type.Object(
  {},
  { ref: 'GetLaunchProfileInitializationRequest' },
)

export type GetLaunchProfileInitializationRequest = Static<
  typeof GetLaunchProfileInitializationRequestSchema
>

export const GetLaunchProfileMemberRequestSchema = Type.Object(
  {},
  { ref: 'GetLaunchProfileMemberRequest' },
)

export type GetLaunchProfileMemberRequest = Static<typeof GetLaunchProfileMemberRequestSchema>

export const GetLaunchProfileRequestSchema = Type.Object({}, { ref: 'GetLaunchProfileRequest' })

export type GetLaunchProfileRequest = Static<typeof GetLaunchProfileRequestSchema>

export const GetStreamingImageRequestSchema = Type.Object({}, { ref: 'GetStreamingImageRequest' })

export type GetStreamingImageRequest = Static<typeof GetStreamingImageRequestSchema>

export const GetStreamingSessionBackupRequestSchema = Type.Object(
  {},
  { ref: 'GetStreamingSessionBackupRequest' },
)

export type GetStreamingSessionBackupRequest = Static<typeof GetStreamingSessionBackupRequestSchema>

export const GetStreamingSessionRequestSchema = Type.Object(
  {},
  { ref: 'GetStreamingSessionRequest' },
)

export type GetStreamingSessionRequest = Static<typeof GetStreamingSessionRequestSchema>

export const GetStreamingSessionStreamRequestSchema = Type.Object(
  {},
  { ref: 'GetStreamingSessionStreamRequest' },
)

export type GetStreamingSessionStreamRequest = Static<typeof GetStreamingSessionStreamRequestSchema>

export const GetStudioComponentRequestSchema = Type.Object({}, { ref: 'GetStudioComponentRequest' })

export type GetStudioComponentRequest = Static<typeof GetStudioComponentRequestSchema>

export const GetStudioMemberRequestSchema = Type.Object({}, { ref: 'GetStudioMemberRequest' })

export type GetStudioMemberRequest = Static<typeof GetStudioMemberRequestSchema>

export const GetStudioRequestSchema = Type.Object({}, { ref: 'GetStudioRequest' })

export type GetStudioRequest = Static<typeof GetStudioRequestSchema>

export const LaunchProfileStateListSchema = Type.Array(LaunchProfileStateSchema, {
  ref: 'LaunchProfileStateList',
})

export type LaunchProfileStateList = Static<typeof LaunchProfileStateListSchema>

export const ListEulaAcceptancesRequestSchema = Type.Object(
  {},
  { ref: 'ListEulaAcceptancesRequest' },
)

export type ListEulaAcceptancesRequest = Static<typeof ListEulaAcceptancesRequestSchema>

export const ListEulasRequestSchema = Type.Object({}, { ref: 'ListEulasRequest' })

export type ListEulasRequest = Static<typeof ListEulasRequestSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListLaunchProfileMembersRequestSchema = Type.Object(
  {},
  { ref: 'ListLaunchProfileMembersRequest' },
)

export type ListLaunchProfileMembersRequest = Static<typeof ListLaunchProfileMembersRequestSchema>

export const ListLaunchProfilesRequestSchema = Type.Object({}, { ref: 'ListLaunchProfilesRequest' })

export type ListLaunchProfilesRequest = Static<typeof ListLaunchProfilesRequestSchema>

export const ListStreamingImagesRequestSchema = Type.Object(
  {},
  { ref: 'ListStreamingImagesRequest' },
)

export type ListStreamingImagesRequest = Static<typeof ListStreamingImagesRequestSchema>

export const ListStreamingSessionBackupsRequestSchema = Type.Object(
  {},
  { ref: 'ListStreamingSessionBackupsRequest' },
)

export type ListStreamingSessionBackupsRequest = Static<
  typeof ListStreamingSessionBackupsRequestSchema
>

export const ListStreamingSessionsRequestSchema = Type.Object(
  {},
  { ref: 'ListStreamingSessionsRequest' },
)

export type ListStreamingSessionsRequest = Static<typeof ListStreamingSessionsRequestSchema>

export const StudioComponentStateListSchema = Type.Array(StudioComponentStateSchema, {
  ref: 'StudioComponentStateList',
})

export type StudioComponentStateList = Static<typeof StudioComponentStateListSchema>

export const StudioComponentTypeListSchema = Type.Array(StudioComponentTypeSchema, {
  ref: 'StudioComponentTypeList',
})

export type StudioComponentTypeList = Static<typeof StudioComponentTypeListSchema>

export const ListStudioComponentsRequestSchema = Type.Object(
  {},
  { ref: 'ListStudioComponentsRequest' },
)

export type ListStudioComponentsRequest = Static<typeof ListStudioComponentsRequestSchema>

export const ListStudioMembersRequestSchema = Type.Object({}, { ref: 'ListStudioMembersRequest' })

export type ListStudioMembersRequest = Static<typeof ListStudioMembersRequestSchema>

export const ListStudiosRequestSchema = Type.Object({}, { ref: 'ListStudiosRequest' })

export type ListStudiosRequest = Static<typeof ListStudiosRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const NewLaunchProfileMemberListSchema = Type.Array(NewLaunchProfileMemberSchema, {
  ref: 'NewLaunchProfileMemberList',
  minItems: 1,
  maxItems: 20,
})

export type NewLaunchProfileMemberList = Static<typeof NewLaunchProfileMemberListSchema>

export const NewStudioMemberListSchema = Type.Array(NewStudioMemberSchema, {
  ref: 'NewStudioMemberList',
  minItems: 1,
  maxItems: 20,
})

export type NewStudioMemberList = Static<typeof NewStudioMemberListSchema>

export const PutLaunchProfileMembersRequestSchema = Type.Object(
  {
    identityStoreId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the identity store.' }),
    ]),
    members: Type.Intersect([
      NewLaunchProfileMemberListSchema,
      Type.Any({ description: 'A list of members.' }),
    ]),
  },
  { ref: 'PutLaunchProfileMembersRequest' },
)

export type PutLaunchProfileMembersRequest = Static<typeof PutLaunchProfileMembersRequestSchema>

export const PutStudioMembersRequestSchema = Type.Object(
  {
    identityStoreId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID of the identity store.' }),
    ]),
    members: Type.Intersect([
      NewStudioMemberListSchema,
      Type.Any({ description: 'A list of members.' }),
    ]),
  },
  { ref: 'PutStudioMembersRequest' },
)

export type PutStudioMembersRequest = Static<typeof PutStudioMembersRequestSchema>

export const StartStreamingSessionRequestSchema = Type.Object(
  {
    backupId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The ID of the backup.' })]),
    ),
  },
  { ref: 'StartStreamingSessionRequest' },
)

export type StartStreamingSessionRequest = Static<typeof StartStreamingSessionRequestSchema>

export const StartStudioSSOConfigurationRepairRequestSchema = Type.Object(
  {},
  { ref: 'StartStudioSSOConfigurationRepairRequest' },
)

export type StartStudioSSOConfigurationRepairRequest = Static<
  typeof StartStudioSSOConfigurationRepairRequestSchema
>

export const StopStreamingSessionRequestSchema = Type.Object(
  {
    volumeRetentionMode: Type.Optional(
      Type.Intersect([
        VolumeRetentionModeSchema,
        Type.Any({
          description:
            'Adds additional instructions to a streaming session stop action to either retain the EBS volumes or delete the EBS volumes.',
        }),
      ]),
    ),
  },
  { ref: 'StopStreamingSessionRequest' },
)

export type StopStreamingSessionRequest = Static<typeof StopStreamingSessionRequestSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        }),
      ]),
    ),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateLaunchProfileMemberRequestSchema = Type.Object(
  {
    persona: Type.Intersect([
      LaunchProfilePersonaSchema,
      Type.Any({ description: 'The persona.' }),
    ]),
  },
  { ref: 'UpdateLaunchProfileMemberRequest' },
)

export type UpdateLaunchProfileMemberRequest = Static<typeof UpdateLaunchProfileMemberRequestSchema>

export const UpdateLaunchProfileRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        LaunchProfileDescriptionSchema,
        Type.Any({ description: 'The description.' }),
      ]),
    ),
    launchProfileProtocolVersions: Type.Optional(
      Type.Intersect([
        LaunchProfileProtocolVersionListSchema,
        Type.Any({
          description:
            'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        LaunchProfileNameSchema,
        Type.Any({ description: 'The name for the launch profile.' }),
      ]),
    ),
    streamConfiguration: Type.Optional(
      Type.Intersect([
        StreamConfigurationCreateSchema,
        Type.Any({ description: 'A configuration for a streaming session.' }),
      ]),
    ),
    studioComponentIds: Type.Optional(
      Type.Intersect([
        LaunchProfileStudioComponentIdListSchema,
        Type.Any({
          description:
            'Unique identifiers for a collection of studio components that can be used with this launch profile.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateLaunchProfileRequest' },
)

export type UpdateLaunchProfileRequest = Static<typeof UpdateLaunchProfileRequestSchema>

export const UpdateStreamingImageRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        StreamingImageDescriptionSchema,
        Type.Any({ description: 'The description.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        StreamingImageNameSchema,
        Type.Any({ description: 'The name for the streaming image.' }),
      ]),
    ),
  },
  { ref: 'UpdateStreamingImageRequest' },
)

export type UpdateStreamingImageRequest = Static<typeof UpdateStreamingImageRequestSchema>

export const UpdateStudioComponentRequestSchema = Type.Object(
  {
    configuration: Type.Optional(
      Type.Intersect([
        StudioComponentConfigurationSchema,
        Type.Any({
          description: 'The configuration of the studio component, based on component type.',
        }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        StudioComponentDescriptionSchema,
        Type.Any({ description: 'The description.' }),
      ]),
    ),
    ec2SecurityGroupIds: Type.Optional(
      Type.Intersect([
        StudioComponentSecurityGroupIdListSchema,
        Type.Any({
          description: 'The EC2 security groups that control access to the studio component.',
        }),
      ]),
    ),
    initializationScripts: Type.Optional(
      Type.Intersect([
        StudioComponentInitializationScriptListSchema,
        Type.Any({ description: 'Initialization scripts for studio components.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        StudioComponentNameSchema,
        Type.Any({ description: 'The name for the studio component.' }),
      ]),
    ),
    runtimeRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'An IAM role attached to a Studio Component that gives the studio component access to Amazon Web Services resources at anytime while the instance is running. ',
        }),
      ]),
    ),
    scriptParameters: Type.Optional(
      Type.Intersect([
        StudioComponentScriptParameterKeyValueListSchema,
        Type.Any({ description: 'Parameters for the studio component scripts.' }),
      ]),
    ),
    secureInitializationRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'An IAM role attached to Studio Component when the system initialization script runs which give the studio component access to Amazon Web Services resources when the system initialization script runs.',
        }),
      ]),
    ),
    subtype: Type.Optional(
      Type.Intersect([
        StudioComponentSubtypeSchema,
        Type.Any({ description: 'The specific subtype of a studio component.' }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([
        StudioComponentTypeSchema,
        Type.Any({ description: 'The type of the studio component.' }),
      ]),
    ),
  },
  { ref: 'UpdateStudioComponentRequest' },
)

export type UpdateStudioComponentRequest = Static<typeof UpdateStudioComponentRequestSchema>

export const UpdateStudioRequestSchema = Type.Object(
  {
    adminRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The IAM role that Studio Admins will assume when logging in to the Nimble Studio portal.',
        }),
      ]),
    ),
    displayName: Type.Optional(
      Type.Intersect([
        StudioDisplayNameSchema,
        Type.Any({ description: 'A friendly name for the studio.' }),
      ]),
    ),
    userRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The IAM role that Studio Users will assume when logging in to the Nimble Studio portal.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateStudioRequest' },
)

export type UpdateStudioRequest = Static<typeof UpdateStudioRequestSchema>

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
