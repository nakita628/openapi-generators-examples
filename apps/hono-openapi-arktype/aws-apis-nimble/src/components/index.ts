import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Timestamp' })

export type Timestamp = typeof TimestampSchema.infer

export const StringSchema = type('string').configure({ ref: 'String' })

export type String = typeof StringSchema.infer

export const EulaAcceptanceIdSchema = type('string')
  .and(/^[a-zA-Z0-9-_]*$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
  .describe('The EULA acceptance ID.')
  .configure({ ref: 'EulaAcceptanceId' })

export type EulaAcceptanceId = typeof EulaAcceptanceIdSchema.infer

export const EulaIdSchema = type('string')
  .and(/^[a-zA-Z0-9-_]*$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
  .describe('Represents a EULA resource.')
  .configure({ ref: 'EulaId' })

export type EulaId = typeof EulaIdSchema.infer

export const EulaAcceptanceSchema = type({
  'acceptedAt?': type(TimestampSchema).and(
    type('unknown').describe('The ISO timestamp in seconds for when the EULA was accepted.'),
  ),
  'acceptedBy?': type(StringSchema).and(
    type('unknown').describe('The ID of the person who accepted the EULA.'),
  ),
  'accepteeId?': type(StringSchema).and(type('unknown').describe('The ID of the acceptee.')),
  'eulaAcceptanceId?': type(EulaAcceptanceIdSchema).and(
    type('unknown').describe('The EULA acceptance ID.'),
  ),
  'eulaId?': type(EulaIdSchema).and(type('unknown').describe('The EULA ID.')),
})
  .describe('The acceptance of a EULA, required to use Amazon-provided streaming images.')
  .configure({ ref: 'EulaAcceptance' })

export type EulaAcceptance = typeof EulaAcceptanceSchema.infer

export const EulaAcceptanceListSchema = type(EulaAcceptanceSchema)
  .array()
  .configure({ ref: 'EulaAcceptanceList' })

export type EulaAcceptanceList = typeof EulaAcceptanceListSchema.infer

export const AcceptEulasResponseSchema = type({
  'eulaAcceptances?': type(EulaAcceptanceListSchema).and(
    type('unknown').describe('A collection of EULA acceptances.'),
  ),
}).configure({ ref: 'AcceptEulasResponse' })

export type AcceptEulasResponse = typeof AcceptEulasResponseSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown').configure({ ref: 'ConflictException' })

export type ConflictException = typeof ConflictExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown').configure({ ref: 'ThrottlingException' })

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown').configure({ ref: 'ValidationException' })

export type ValidationException = typeof ValidationExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown').configure({
  ref: 'AccessDeniedException',
})

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const InternalServerErrorExceptionSchema = type('unknown').configure({
  ref: 'InternalServerErrorException',
})

export type InternalServerErrorException = typeof InternalServerErrorExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown').configure({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const LaunchProfileDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe('A human-readable description of the launch profile.')
  .configure({ ref: 'LaunchProfileDescription' })

export type LaunchProfileDescription = typeof LaunchProfileDescriptionSchema.infer

export const EC2SubnetIdSchema = type('string').configure({ ref: 'EC2SubnetId' })

export type EC2SubnetId = typeof EC2SubnetIdSchema.infer

export const EC2SubnetIdListSchema = type(type(EC2SubnetIdSchema).array())
  .and(type('0 <= unknown[] <= 6'))
  .configure({ ref: 'EC2SubnetIdList' })

export type EC2SubnetIdList = typeof EC2SubnetIdListSchema.infer

export const LaunchProfileIdSchema = type('string')
  .and(/^[a-zA-Z0-9-_]*$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
  .configure({ ref: 'LaunchProfileId' })

export type LaunchProfileId = typeof LaunchProfileIdSchema.infer

export const LaunchProfileProtocolVersionSchema = type('string')
  .and(/^2021\-03\-31$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .describe(
    'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
  )
  .configure({ ref: 'LaunchProfileProtocolVersion' })

export type LaunchProfileProtocolVersion = typeof LaunchProfileProtocolVersionSchema.infer

export const LaunchProfileProtocolVersionListSchema = type(LaunchProfileProtocolVersionSchema)
  .array()
  .configure({ ref: 'LaunchProfileProtocolVersionList' })

export type LaunchProfileProtocolVersionList = typeof LaunchProfileProtocolVersionListSchema.infer

export const LaunchProfileNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'LaunchProfileName' })

export type LaunchProfileName = typeof LaunchProfileNameSchema.infer

export const LaunchProfileStateSchema = type(
  "'CREATE_IN_PROGRESS' | 'READY' | 'UPDATE_IN_PROGRESS' | 'DELETE_IN_PROGRESS' | 'DELETED' | 'DELETE_FAILED' | 'CREATE_FAILED' | 'UPDATE_FAILED'",
).configure({ ref: 'LaunchProfileState' })

export type LaunchProfileState = typeof LaunchProfileStateSchema.infer

export const LaunchProfileStatusCodeSchema = type(
  "'LAUNCH_PROFILE_CREATED' | 'LAUNCH_PROFILE_UPDATED' | 'LAUNCH_PROFILE_DELETED' | 'LAUNCH_PROFILE_CREATE_IN_PROGRESS' | 'LAUNCH_PROFILE_UPDATE_IN_PROGRESS' | 'LAUNCH_PROFILE_DELETE_IN_PROGRESS' | 'INTERNAL_ERROR' | 'STREAMING_IMAGE_NOT_FOUND' | 'STREAMING_IMAGE_NOT_READY' | 'LAUNCH_PROFILE_WITH_STREAM_SESSIONS_NOT_DELETED' | 'ENCRYPTION_KEY_ACCESS_DENIED' | 'ENCRYPTION_KEY_NOT_FOUND' | 'INVALID_SUBNETS_PROVIDED' | 'INVALID_INSTANCE_TYPES_PROVIDED' | 'INVALID_SUBNETS_COMBINATION'",
).configure({ ref: 'LaunchProfileStatusCode' })

export type LaunchProfileStatusCode = typeof LaunchProfileStatusCodeSchema.infer

export const AutomaticTerminationModeSchema = type("'DEACTIVATED' | 'ACTIVATED'").configure({
  ref: 'AutomaticTerminationMode',
})

export type AutomaticTerminationMode = typeof AutomaticTerminationModeSchema.infer

export const StreamingClipboardModeSchema = type("'ENABLED' | 'DISABLED'").configure({
  ref: 'StreamingClipboardMode',
})

export type StreamingClipboardMode = typeof StreamingClipboardModeSchema.infer

export const StreamingInstanceTypeSchema = type(
  "'g4dn.xlarge' | 'g4dn.2xlarge' | 'g4dn.4xlarge' | 'g4dn.8xlarge' | 'g4dn.12xlarge' | 'g4dn.16xlarge' | 'g3.4xlarge' | 'g3s.xlarge' | 'g5.xlarge' | 'g5.2xlarge' | 'g5.4xlarge' | 'g5.8xlarge' | 'g5.16xlarge'",
).configure({ ref: 'StreamingInstanceType' })

export type StreamingInstanceType = typeof StreamingInstanceTypeSchema.infer

export const StreamingInstanceTypeListSchema = type(type(StreamingInstanceTypeSchema).array())
  .and(type('1 <= unknown[] <= 30'))
  .describe(
    'The EC2 instance types that users can select from when launching a streaming session with this launch profile.',
  )
  .configure({ ref: 'StreamingInstanceTypeList' })

export type StreamingInstanceTypeList = typeof StreamingInstanceTypeListSchema.infer

export const StreamConfigurationMaxSessionLengthInMinutesSchema = type(
  'number.integer >= 1 & number.integer <= 43200',
).configure({ ref: 'StreamConfigurationMaxSessionLengthInMinutes' })

export type StreamConfigurationMaxSessionLengthInMinutes =
  typeof StreamConfigurationMaxSessionLengthInMinutesSchema.infer

export const StreamConfigurationMaxStoppedSessionLengthInMinutesSchema = type(
  'number.integer >= 0 & number.integer <= 5760',
).configure({ ref: 'StreamConfigurationMaxStoppedSessionLengthInMinutes' })

export type StreamConfigurationMaxStoppedSessionLengthInMinutes =
  typeof StreamConfigurationMaxStoppedSessionLengthInMinutesSchema.infer

export const StreamConfigurationMaxBackupsToRetainSchema = type(
  'number.integer >= 0 & number.integer <= 10',
).configure({ ref: 'StreamConfigurationMaxBackupsToRetain' })

export type StreamConfigurationMaxBackupsToRetain =
  typeof StreamConfigurationMaxBackupsToRetainSchema.infer

export const SessionBackupModeSchema = type("'AUTOMATIC' | 'DEACTIVATED'").configure({
  ref: 'SessionBackupMode',
})

export type SessionBackupMode = typeof SessionBackupModeSchema.infer

export const StreamConfigurationSessionBackupSchema = type({
  'maxBackupsToRetain?': type(StreamConfigurationMaxBackupsToRetainSchema).and(
    type('unknown').describe(
      'The maximum number of backups that each streaming session created from this launch profile can have.',
    ),
  ),
  'mode?': type(SessionBackupModeSchema).and(
    type('unknown').describe(
      '<p>Specifies how artists sessions are backed up.</p> <p>Configures backups for streaming sessions launched with this launch profile. The default value is <code>DEACTIVATED</code>, which means that backups are deactivated. To allow backups, set this value to <code>AUTOMATIC</code>.</p>',
    ),
  ),
})
  .describe(
    'Configures how streaming sessions are backed up when launched from this launch profile.',
  )
  .configure({ ref: 'StreamConfigurationSessionBackup' })

export type StreamConfigurationSessionBackup = typeof StreamConfigurationSessionBackupSchema.infer

export const SessionPersistenceModeSchema = type("'DEACTIVATED' | 'ACTIVATED'").configure({
  ref: 'SessionPersistenceMode',
})

export type SessionPersistenceMode = typeof SessionPersistenceModeSchema.infer

export const StreamingSessionStorageModeSchema = type("'UPLOAD'").configure({
  ref: 'StreamingSessionStorageMode',
})

export type StreamingSessionStorageMode = typeof StreamingSessionStorageModeSchema.infer

export const StreamingSessionStorageModeListSchema = type(
  type(StreamingSessionStorageModeSchema).array(),
)
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'StreamingSessionStorageModeList' })

export type StreamingSessionStorageModeList = typeof StreamingSessionStorageModeListSchema.infer

export const StreamingSessionStorageRootPathLinuxSchema = type('string')
  .and(/^(\$HOME|\/)[\/]?([A-Za-z0-9-_]+\/)*([A-Za-z0-9_-]+)$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'StreamingSessionStorageRootPathLinux' })

export type StreamingSessionStorageRootPathLinux =
  typeof StreamingSessionStorageRootPathLinuxSchema.infer

export const StreamingSessionStorageRootPathWindowsSchema = type('string')
  .and(/^((\%HOMEPATH\%)|[a-zA-Z]:)[\\/](?:[a-zA-Z0-9_-]+[\\/])*[a-zA-Z0-9_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'StreamingSessionStorageRootPathWindows' })

export type StreamingSessionStorageRootPathWindows =
  typeof StreamingSessionStorageRootPathWindowsSchema.infer

export const StreamingSessionStorageRootSchema = type({
  'linux?': type(StreamingSessionStorageRootPathLinuxSchema).and(
    type('unknown').describe('The folder path in Linux workstations where files are uploaded.'),
  ),
  'windows?': type(StreamingSessionStorageRootPathWindowsSchema).and(
    type('unknown').describe('The folder path in Windows workstations where files are uploaded.'),
  ),
})
  .describe(
    'The upload storage root location (folder) on streaming workstations where files are uploaded.',
  )
  .configure({ ref: 'StreamingSessionStorageRoot' })

export type StreamingSessionStorageRoot = typeof StreamingSessionStorageRootSchema.infer

export const StreamConfigurationSessionStorageSchema = type({
  mode: type(StreamingSessionStorageModeListSchema).and(
    type('unknown').describe(
      'Allows artists to upload files to their workstations. The only valid option is <code>UPLOAD</code>.',
    ),
  ),
  'root?': type(StreamingSessionStorageRootSchema).and(
    type('unknown').describe(
      'The configuration for the upload storage root of the streaming session.',
    ),
  ),
})
  .describe('The configuration for a streaming session’s upload storage.')
  .configure({ ref: 'StreamConfigurationSessionStorage' })

export type StreamConfigurationSessionStorage = typeof StreamConfigurationSessionStorageSchema.infer

export const StreamingImageIdSchema = type('string')
  .and(/^[a-zA-Z0-9-_]*$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
  .configure({ ref: 'StreamingImageId' })

export type StreamingImageId = typeof StreamingImageIdSchema.infer

export const StreamingImageIdListSchema = type(type(StreamingImageIdSchema).array())
  .and(type('1 <= unknown[] <= 20'))
  .describe(
    'A list of streaming image IDs that users can select from when launching a streaming session with this launch profile.',
  )
  .configure({ ref: 'StreamingImageIdList' })

export type StreamingImageIdList = typeof StreamingImageIdListSchema.infer

export const VolumeIopsSchema = type('number.integer >= 3000 & number.integer <= 16000').configure({
  ref: 'VolumeIops',
})

export type VolumeIops = typeof VolumeIopsSchema.infer

export const VolumeSizeInGiBSchema = type(
  'number.integer >= 100 & number.integer <= 16000',
).configure({ ref: 'VolumeSizeInGiB' })

export type VolumeSizeInGiB = typeof VolumeSizeInGiBSchema.infer

export const VolumeThroughputInMiBsSchema = type(
  'number.integer >= 125 & number.integer <= 1000',
).configure({ ref: 'VolumeThroughputInMiBs' })

export type VolumeThroughputInMiBs = typeof VolumeThroughputInMiBsSchema.infer

export const VolumeConfigurationSchema = type({
  'iops?': type(VolumeIopsSchema).and(
    type('unknown').describe(
      'The number of I/O operations per second for the root volume that is attached to streaming session.',
    ),
  ),
  'size?': type(VolumeSizeInGiBSchema).and(
    type('unknown').describe(
      'The size of the root volume that is attached to the streaming session. The root volume size is measured in GiBs.',
    ),
  ),
  'throughput?': type(VolumeThroughputInMiBsSchema).and(
    type('unknown').describe(
      'The throughput to provision for the root volume that is attached to the streaming session. The throughput is measured in MiB/s.',
    ),
  ),
})
  .describe(
    '<p>Custom volume configuration for the root volumes that are attached to streaming sessions.</p> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>.</p>',
  )
  .configure({ ref: 'VolumeConfiguration' })

export type VolumeConfiguration = typeof VolumeConfigurationSchema.infer

export const StreamConfigurationSchema = type({
  'automaticTerminationMode?': type(AutomaticTerminationModeSchema).and(
    type('unknown').describe(
      '<p>Indicates if a streaming session created from this launch profile should be terminated automatically or retained without termination after being in a <code>STOPPED</code> state.</p> <ul> <li> <p>When <code>ACTIVATED</code>, the streaming session is scheduled for termination after being in the <code>STOPPED</code> state for the time specified in <code>maxStoppedSessionLengthInMinutes</code>.</p> </li> <li> <p>When <code>DEACTIVATED</code>, the streaming session can remain in the <code>STOPPED</code> state indefinitely.</p> </li> </ul> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>. When allowed, the default value for this parameter is <code>DEACTIVATED</code>.</p>',
    ),
  ),
  clipboardMode: type(StreamingClipboardModeSchema).and(
    type('unknown').describe(
      'Allows or deactivates the use of the system clipboard to copy and paste between the streaming session and streaming client.',
    ),
  ),
  ec2InstanceTypes: type(StreamingInstanceTypeListSchema).and(
    type('unknown').describe(
      'The EC2 instance types that users can select from when launching a streaming session with this launch profile.',
    ),
  ),
  'maxSessionLengthInMinutes?': type(StreamConfigurationMaxSessionLengthInMinutesSchema).and(
    type('unknown').describe(
      'The length of time, in minutes, that a streaming session can be active before it is stopped or terminated. After this point, Nimble Studio automatically terminates or stops the session. The default length of time is 690 minutes, and the maximum length of time is 30 days.',
    ),
  ),
  'maxStoppedSessionLengthInMinutes?': type(
    StreamConfigurationMaxStoppedSessionLengthInMinutesSchema,
  ).and(
    type('unknown').describe(
      '<p>Integer that determines if you can start and stop your sessions and how long a session can stay in the <code>STOPPED</code> state. The default value is 0. The maximum value is 5760.</p> <p>This field is allowed only when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code> and <code>automaticTerminationMode</code> is <code>ACTIVATED</code>.</p> <p>If the value is set to 0, your sessions can’t be <code>STOPPED</code>. If you then call <code>StopStreamingSession</code>, the session fails. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be terminated (instead of <code>STOPPED</code>).</p> <p>If the value is set to a positive number, the session can be stopped. You can call <code>StopStreamingSession</code> to stop sessions in the <code>READY</code> state. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be stopped (instead of terminated).</p>',
    ),
  ),
  'sessionBackup?': type(StreamConfigurationSessionBackupSchema).and(
    type('unknown').describe('Information about the streaming session backup.'),
  ),
  'sessionPersistenceMode?': type(SessionPersistenceModeSchema).and(
    type('unknown').describe(
      'Determine if a streaming session created from this launch profile can configure persistent storage. This means that <code>volumeConfiguration</code> and <code>automaticTerminationMode</code> are configured.',
    ),
  ),
  'sessionStorage?': type(StreamConfigurationSessionStorageSchema).and(
    type('unknown').describe('The upload storage for a streaming session.'),
  ),
  streamingImageIds: type(StreamingImageIdListSchema).and(
    type('unknown').describe(
      'The streaming images that users can select from when launching a streaming session with this launch profile.',
    ),
  ),
  'volumeConfiguration?': type(VolumeConfigurationSchema).and(
    type('unknown').describe(
      '<p>Custom volume configuration for the root volumes that are attached to streaming sessions.</p> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>.</p>',
    ),
  ),
})
  .describe('A configuration for a streaming session.')
  .configure({ ref: 'StreamConfiguration' })

export type StreamConfiguration = typeof StreamConfigurationSchema.infer

export const LaunchProfileStudioComponentIdListSchema = type(type(StringSchema).array())
  .and(type('1 <= unknown[] <= 100'))
  .configure({ ref: 'LaunchProfileStudioComponentIdList' })

export type LaunchProfileStudioComponentIdList =
  typeof LaunchProfileStudioComponentIdListSchema.infer

export const TagsSchema = type({ '[string]': StringSchema }).configure({ ref: 'Tags' })

export type Tags = typeof TagsSchema.infer

export const LaunchProfileValidationStateSchema = type(
  "'VALIDATION_NOT_STARTED' | 'VALIDATION_IN_PROGRESS' | 'VALIDATION_SUCCESS' | 'VALIDATION_FAILED' | 'VALIDATION_FAILED_INTERNAL_SERVER_ERROR'",
).configure({ ref: 'LaunchProfileValidationState' })

export type LaunchProfileValidationState = typeof LaunchProfileValidationStateSchema.infer

export const LaunchProfileValidationStatusCodeSchema = type(
  "'VALIDATION_NOT_STARTED' | 'VALIDATION_IN_PROGRESS' | 'VALIDATION_SUCCESS' | 'VALIDATION_FAILED_INVALID_SUBNET_ROUTE_TABLE_ASSOCIATION' | 'VALIDATION_FAILED_SUBNET_NOT_FOUND' | 'VALIDATION_FAILED_INVALID_SECURITY_GROUP_ASSOCIATION' | 'VALIDATION_FAILED_INVALID_ACTIVE_DIRECTORY' | 'VALIDATION_FAILED_UNAUTHORIZED' | 'VALIDATION_FAILED_INTERNAL_SERVER_ERROR'",
).configure({ ref: 'LaunchProfileValidationStatusCode' })

export type LaunchProfileValidationStatusCode = typeof LaunchProfileValidationStatusCodeSchema.infer

export const LaunchProfileValidationStatusMessageSchema = type('string').configure({
  ref: 'LaunchProfileValidationStatusMessage',
})

export type LaunchProfileValidationStatusMessage =
  typeof LaunchProfileValidationStatusMessageSchema.infer

export const LaunchProfileValidationTypeSchema = type(
  "'VALIDATE_ACTIVE_DIRECTORY_STUDIO_COMPONENT' | 'VALIDATE_SUBNET_ASSOCIATION' | 'VALIDATE_NETWORK_ACL_ASSOCIATION' | 'VALIDATE_SECURITY_GROUP_ASSOCIATION'",
).configure({ ref: 'LaunchProfileValidationType' })

export type LaunchProfileValidationType = typeof LaunchProfileValidationTypeSchema.infer

export const ValidationResultSchema = type({
  state: type(LaunchProfileValidationStateSchema).and(
    type('unknown').describe('The current state.'),
  ),
  statusCode: type(LaunchProfileValidationStatusCodeSchema).and(
    type('unknown').describe(
      'The status code. This will contain the failure reason if the state is <code>VALIDATION_FAILED</code>.',
    ),
  ),
  statusMessage: type(LaunchProfileValidationStatusMessageSchema).and(
    type('unknown').describe('The status message for the validation result.'),
  ),
  type: type(LaunchProfileValidationTypeSchema).and(
    type('unknown').describe('The type of the validation result.'),
  ),
})
  .describe('The launch profile validation result.')
  .configure({ ref: 'ValidationResult' })

export type ValidationResult = typeof ValidationResultSchema.infer

export const ValidationResultsSchema = type(ValidationResultSchema)
  .array()
  .configure({ ref: 'ValidationResults' })

export type ValidationResults = typeof ValidationResultsSchema.infer

export const LaunchProfileSchema = type({
  'arn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that is assigned to a studio resource and uniquely identifies it. ARNs are unique across all Regions.',
    ),
  ),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe('The ISO timestamp in seconds for when the resource was created.'),
  ),
  'createdBy?': type(StringSchema).and(
    type('unknown').describe('The user ID of the user that created the launch profile.'),
  ),
  'description?': type(LaunchProfileDescriptionSchema).and(
    type('unknown').describe('A human-readable description of the launch profile.'),
  ),
  'ec2SubnetIds?': type(EC2SubnetIdListSchema).and(
    type('unknown').describe('Unique identifiers for a collection of EC2 subnets.'),
  ),
  'launchProfileId?': type(LaunchProfileIdSchema).and(
    type('unknown').describe(
      'The ID of the launch profile used to control access from the streaming session.',
    ),
  ),
  'launchProfileProtocolVersions?': type(LaunchProfileProtocolVersionListSchema).and(
    type('unknown').describe(
      'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
    ),
  ),
  'name?': type(LaunchProfileNameSchema).and(
    type('unknown').describe('A friendly name for the launch profile.'),
  ),
  'state?': type(LaunchProfileStateSchema).and(type('unknown').describe('The current state.')),
  'statusCode?': type(LaunchProfileStatusCodeSchema).and(
    type('unknown').describe('The status code.'),
  ),
  'statusMessage?': type(StringSchema).and(
    type('unknown').describe('The status message for the launch profile.'),
  ),
  'streamConfiguration?': type(StreamConfigurationSchema).and(
    type('unknown').describe('A configuration for a streaming session.'),
  ),
  'studioComponentIds?': type(LaunchProfileStudioComponentIdListSchema).and(
    type('unknown').describe(
      'Unique identifiers for a collection of studio components that can be used with this launch profile.',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A collection of labels, in the form of key-value pairs, that apply to this resource.',
    ),
  ),
  'updatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The ISO timestamp in seconds for when the resource was updated.'),
  ),
  'updatedBy?': type(StringSchema).and(
    type('unknown').describe('The user ID of the user that most recently updated the resource.'),
  ),
  'validationResults?': type(ValidationResultsSchema).and(
    type('unknown').describe('The list of the latest validation results.'),
  ),
})
  .describe(
    '<p>A launch profile controls your artist workforce’s access to studio components, like compute farms, shared file systems, managed file systems, and license server configurations, as well as instance types and Amazon Machine Images (AMIs). </p> <p>Studio administrators create launch profiles in the Nimble Studio console. Artists can use their launch profiles to launch an instance from the Nimble Studio portal. Each user’s launch profile defines how they can launch a streaming session. By default, studio admins can use all launch profiles.</p>',
  )
  .configure({ ref: 'LaunchProfile' })

export type LaunchProfile = typeof LaunchProfileSchema.infer

export const CreateLaunchProfileResponseSchema = type({
  'launchProfile?': type(LaunchProfileSchema).and(type('unknown').describe('The launch profile.')),
}).configure({ ref: 'CreateLaunchProfileResponse' })

export type CreateLaunchProfileResponse = typeof CreateLaunchProfileResponseSchema.infer

export const StreamingImageDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe('The description.')
  .configure({ ref: 'StreamingImageDescription' })

export type StreamingImageDescription = typeof StreamingImageDescriptionSchema.infer

export const EC2ImageIdSchema = type('string')
  .and(/^ami-[0-9A-z]+$/)
  .configure({ ref: 'EC2ImageId' })

export type EC2ImageId = typeof EC2ImageIdSchema.infer

export const StreamingImageEncryptionConfigurationKeyArnSchema = type('string')
  .and(/^arn:.*/)
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .configure({ ref: 'StreamingImageEncryptionConfigurationKeyArn' })

export type StreamingImageEncryptionConfigurationKeyArn =
  typeof StreamingImageEncryptionConfigurationKeyArnSchema.infer

export const StreamingImageEncryptionConfigurationKeyTypeSchema = type(
  "'CUSTOMER_MANAGED_KEY'",
).configure({ ref: 'StreamingImageEncryptionConfigurationKeyType' })

export type StreamingImageEncryptionConfigurationKeyType =
  typeof StreamingImageEncryptionConfigurationKeyTypeSchema.infer

export const StreamingImageEncryptionConfigurationSchema = type({
  'keyArn?': type(StreamingImageEncryptionConfigurationKeyArnSchema).and(
    type('unknown').describe('The ARN for a KMS key that is used to encrypt studio data.'),
  ),
  keyType: type(StreamingImageEncryptionConfigurationKeyTypeSchema).and(
    type('unknown').describe('The type of KMS key that is used to encrypt studio data.'),
  ),
})
  .describe('Specifies how a streaming image is encrypted.')
  .configure({ ref: 'StreamingImageEncryptionConfiguration' })

export type StreamingImageEncryptionConfiguration =
  typeof StreamingImageEncryptionConfigurationSchema.infer

export const EulaIdListSchema = type(StringSchema).array().configure({ ref: 'EulaIdList' })

export type EulaIdList = typeof EulaIdListSchema.infer

export const StreamingImageNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe('A friendly name for a streaming image resource.')
  .configure({ ref: 'StreamingImageName' })

export type StreamingImageName = typeof StreamingImageNameSchema.infer

export const StreamingImageOwnerSchema = type('string')
  .describe(
    '<p>StreamingImageOwner is the owner of a particular streaming image.</p> <p>This string is either the studioId that contains the streaming image, or the word <code>AMAZON</code> for images provided by Nimble Studio.</p>',
  )
  .configure({ ref: 'StreamingImageOwner' })

export type StreamingImageOwner = typeof StreamingImageOwnerSchema.infer

export const StreamingImagePlatformSchema = type('string')
  .and(/^[a-zA-Z]*$/)
  .describe('The platform of this streaming image, either Windows or Linux.')
  .configure({ ref: 'StreamingImagePlatform' })

export type StreamingImagePlatform = typeof StreamingImagePlatformSchema.infer

export const StreamingImageStateSchema = type(
  "'CREATE_IN_PROGRESS' | 'READY' | 'DELETE_IN_PROGRESS' | 'DELETED' | 'UPDATE_IN_PROGRESS' | 'UPDATE_FAILED' | 'CREATE_FAILED' | 'DELETE_FAILED'",
).configure({ ref: 'StreamingImageState' })

export type StreamingImageState = typeof StreamingImageStateSchema.infer

export const StreamingImageStatusCodeSchema = type(
  "'STREAMING_IMAGE_CREATE_IN_PROGRESS' | 'STREAMING_IMAGE_READY' | 'STREAMING_IMAGE_DELETE_IN_PROGRESS' | 'STREAMING_IMAGE_DELETED' | 'STREAMING_IMAGE_UPDATE_IN_PROGRESS' | 'INTERNAL_ERROR' | 'ACCESS_DENIED'",
)
  .describe('The status code.')
  .configure({ ref: 'StreamingImageStatusCode' })

export type StreamingImageStatusCode = typeof StreamingImageStatusCodeSchema.infer

export const StreamingImageSchema = type({
  'arn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that is assigned to a studio resource and uniquely identifies it. ARNs are unique across all Regions.',
    ),
  ),
  'description?': type(StreamingImageDescriptionSchema).and(
    type('unknown').describe('A human-readable description of the streaming image.'),
  ),
  'ec2ImageId?': type(EC2ImageIdSchema).and(
    type('unknown').describe(
      'The ID of an EC2 machine image with which to create the streaming image.',
    ),
  ),
  'encryptionConfiguration?': type(StreamingImageEncryptionConfigurationSchema).and(
    type('unknown').describe('The encryption configuration.'),
  ),
  'eulaIds?': type(EulaIdListSchema).and(
    type('unknown').describe(
      'The list of EULAs that must be accepted before a Streaming Session can be started using this streaming image.',
    ),
  ),
  'name?': type(StreamingImageNameSchema).and(
    type('unknown').describe('A friendly name for a streaming image resource.'),
  ),
  'owner?': type(StreamingImageOwnerSchema).and(
    type('unknown').describe(
      'The owner of the streaming image, either the <code>studioId</code> that contains the streaming image, or <code>amazon</code> for images that are provided by Amazon Nimble Studio.',
    ),
  ),
  'platform?': type(StreamingImagePlatformSchema).and(
    type('unknown').describe('The platform of the streaming image, either Windows or Linux.'),
  ),
  'state?': type(StreamingImageStateSchema).and(type('unknown').describe('The current state.')),
  'statusCode?': type(StreamingImageStatusCodeSchema).and(
    type('unknown').describe('The status code.'),
  ),
  'statusMessage?': type(StringSchema).and(
    type('unknown').describe('The status message for the streaming image.'),
  ),
  'streamingImageId?': type(StreamingImageIdSchema).and(
    type('unknown').describe('The ID of the streaming image.'),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A collection of labels, in the form of key-value pairs, that apply to this resource.',
    ),
  ),
})
  .describe(
    '<p>Represents a streaming image resource.</p> <p>Streaming images are used by studio users to select which operating system and software they want to use in a Nimble Studio streaming session.</p> <p>Amazon provides a number of streaming images that include popular 3rd-party software.</p> <p>You can create your own streaming images using an Amazon EC2 machine image that you create for this purpose. You can also include software that your users require.</p>',
  )
  .configure({ ref: 'StreamingImage' })

export type StreamingImage = typeof StreamingImageSchema.infer

export const CreateStreamingImageResponseSchema = type({
  'streamingImage?': type(StreamingImageSchema).and(
    type('unknown').describe('The streaming image.'),
  ),
}).configure({ ref: 'CreateStreamingImageResponse' })

export type CreateStreamingImageResponse = typeof CreateStreamingImageResponseSchema.infer

export const StreamingSessionIdSchema = type('string').configure({ ref: 'StreamingSessionId' })

export type StreamingSessionId = typeof StreamingSessionIdSchema.infer

export const StreamingSessionStateSchema = type(
  "'CREATE_IN_PROGRESS' | 'DELETE_IN_PROGRESS' | 'READY' | 'DELETED' | 'CREATE_FAILED' | 'DELETE_FAILED' | 'STOP_IN_PROGRESS' | 'START_IN_PROGRESS' | 'STOPPED' | 'STOP_FAILED' | 'START_FAILED'",
)
  .describe('The streaming session state.')
  .configure({ ref: 'StreamingSessionState' })

export type StreamingSessionState = typeof StreamingSessionStateSchema.infer

export const StreamingSessionStatusCodeSchema = type(
  "'STREAMING_SESSION_READY' | 'STREAMING_SESSION_DELETED' | 'STREAMING_SESSION_CREATE_IN_PROGRESS' | 'STREAMING_SESSION_DELETE_IN_PROGRESS' | 'INTERNAL_ERROR' | 'INSUFFICIENT_CAPACITY' | 'ACTIVE_DIRECTORY_DOMAIN_JOIN_ERROR' | 'NETWORK_CONNECTION_ERROR' | 'INITIALIZATION_SCRIPT_ERROR' | 'DECRYPT_STREAMING_IMAGE_ERROR' | 'NETWORK_INTERFACE_ERROR' | 'STREAMING_SESSION_STOPPED' | 'STREAMING_SESSION_STARTED' | 'STREAMING_SESSION_STOP_IN_PROGRESS' | 'STREAMING_SESSION_START_IN_PROGRESS' | 'AMI_VALIDATION_ERROR'",
).configure({ ref: 'StreamingSessionStatusCode' })

export type StreamingSessionStatusCode = typeof StreamingSessionStatusCodeSchema.infer

export const VolumeRetentionModeSchema = type("'RETAIN' | 'DELETE'").configure({
  ref: 'VolumeRetentionMode',
})

export type VolumeRetentionMode = typeof VolumeRetentionModeSchema.infer

export const StreamingSessionSchema = type({
  'arn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that is assigned to a studio resource and uniquely identifies it. ARNs are unique across all Regions.',
    ),
  ),
  'automaticTerminationMode?': type(AutomaticTerminationModeSchema).and(
    type('unknown').describe(
      '<p>Indicates if a streaming session created from this launch profile should be terminated automatically or retained without termination after being in a <code>STOPPED</code> state.</p> <ul> <li> <p>When <code>ACTIVATED</code>, the streaming session is scheduled for termination after being in the <code>STOPPED</code> state for the time specified in <code>maxStoppedSessionLengthInMinutes</code>.</p> </li> <li> <p>When <code>DEACTIVATED</code>, the streaming session can remain in the <code>STOPPED</code> state indefinitely.</p> </li> </ul> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>. When allowed, the default value for this parameter is <code>DEACTIVATED</code>.</p>',
    ),
  ),
  'backupMode?': type(SessionBackupModeSchema).and(
    type('unknown').describe('Shows the current backup setting of the session.'),
  ),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe('The ISO timestamp in seconds for when the resource was created.'),
  ),
  'createdBy?': type(StringSchema).and(
    type('unknown').describe('The user ID of the user that created the streaming session.'),
  ),
  'ec2InstanceType?': type(StringSchema).and(
    type('unknown').describe('The EC2 Instance type used for the streaming session.'),
  ),
  'launchProfileId?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the launch profile used to control access from the streaming session.',
    ),
  ),
  'maxBackupsToRetain?': type(StreamConfigurationMaxBackupsToRetainSchema).and(
    type('unknown').describe(
      'The maximum number of backups of a streaming session that you can have. When the maximum number of backups is reached, the oldest backup is deleted.',
    ),
  ),
  'ownedBy?': type(StringSchema).and(
    type('unknown').describe(
      'The user ID of the user that owns the streaming session. The user that owns the session will be logging into the session and interacting with the virtual workstation.',
    ),
  ),
  'sessionId?': type(StreamingSessionIdSchema).and(type('unknown').describe('The session ID.')),
  'sessionPersistenceMode?': type(SessionPersistenceModeSchema).and(
    type('unknown').describe(
      'Determine if a streaming session created from this launch profile can configure persistent storage. This means that <code>volumeConfiguration</code> and <code>automaticTerminationMode</code> are configured.',
    ),
  ),
  'startedAt?': type(TimestampSchema).and(
    type('unknown').describe('The time the session entered <code>START_IN_PROGRESS</code> state.'),
  ),
  'startedBy?': type(StringSchema).and(
    type('unknown').describe('The user ID of the user that started the streaming session.'),
  ),
  'startedFromBackupId?': type(StringSchema).and(
    type('unknown').describe('The backup ID used to restore a streaming session.'),
  ),
  'state?': type(StreamingSessionStateSchema).and(type('unknown').describe('The current state.')),
  'statusCode?': type(StreamingSessionStatusCodeSchema).and(
    type('unknown').describe('The status code.'),
  ),
  'statusMessage?': type(StringSchema).and(
    type('unknown').describe('The status message for the streaming session.'),
  ),
  'stopAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time the streaming session will automatically be stopped if the user doesn’t stop the session themselves. ',
    ),
  ),
  'stoppedAt?': type(TimestampSchema).and(
    type('unknown').describe('The time the session entered <code>STOP_IN_PROGRESS</code> state.'),
  ),
  'stoppedBy?': type(StringSchema).and(
    type('unknown').describe('The user ID of the user that stopped the streaming session.'),
  ),
  'streamingImageId?': type(StreamingImageIdSchema).and(
    type('unknown').describe('The ID of the streaming image.'),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A collection of labels, in the form of key-value pairs, that apply to this resource.',
    ),
  ),
  'terminateAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time the streaming session will automatically terminate if not terminated by the user.',
    ),
  ),
  'updatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The ISO timestamp in seconds for when the resource was updated.'),
  ),
  'updatedBy?': type(StringSchema).and(
    type('unknown').describe('The user ID of the user that most recently updated the resource.'),
  ),
  'volumeConfiguration?': type(VolumeConfigurationSchema).and(
    type('unknown').describe(
      '<p>Custom volume configuration for the root volumes that are attached to streaming sessions.</p> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>.</p>',
    ),
  ),
  'volumeRetentionMode?': type(VolumeRetentionModeSchema).and(
    type('unknown').describe(
      'Determine if an EBS volume created from this streaming session will be backed up.',
    ),
  ),
})
  .describe(
    'A streaming session is a virtual workstation created using a particular launch profile.',
  )
  .configure({ ref: 'StreamingSession' })

export type StreamingSession = typeof StreamingSessionSchema.infer

export const CreateStreamingSessionResponseSchema = type({
  'session?': type(StreamingSessionSchema).and(type('unknown').describe('The session.')),
}).configure({ ref: 'CreateStreamingSessionResponse' })

export type CreateStreamingSessionResponse = typeof CreateStreamingSessionResponseSchema.infer

export const StreamingSessionStreamStateSchema = type(
  "'READY' | 'CREATE_IN_PROGRESS' | 'DELETE_IN_PROGRESS' | 'DELETED' | 'CREATE_FAILED' | 'DELETE_FAILED'",
).configure({ ref: 'StreamingSessionStreamState' })

export type StreamingSessionStreamState = typeof StreamingSessionStreamStateSchema.infer

export const StreamingSessionStreamStatusCodeSchema = type(
  "'STREAM_CREATE_IN_PROGRESS' | 'STREAM_READY' | 'STREAM_DELETE_IN_PROGRESS' | 'STREAM_DELETED' | 'INTERNAL_ERROR' | 'NETWORK_CONNECTION_ERROR'",
).configure({ ref: 'StreamingSessionStreamStatusCode' })

export type StreamingSessionStreamStatusCode = typeof StreamingSessionStreamStatusCodeSchema.infer

export const SensitiveStringSchema = type('string').configure({ ref: 'SensitiveString' })

export type SensitiveString = typeof SensitiveStringSchema.infer

export const StreamingSessionStreamSchema = type({
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe('The ISO timestamp in seconds for when the resource was created.'),
  ),
  'createdBy?': type(StringSchema).and(
    type('unknown').describe('The user ID of the user that created the streaming session stream.'),
  ),
  'expiresAt?': type(TimestampSchema).and(
    type('unknown').describe('The ISO timestamp in seconds for when the resource expires.'),
  ),
  'ownedBy?': type(StringSchema).and(
    type('unknown').describe(
      'The user ID of the user that owns the streaming session. The user that owns the session will be logging into the session and interacting with the virtual workstation.',
    ),
  ),
  'state?': type(StreamingSessionStreamStateSchema).and(
    type('unknown').describe('The current state.'),
  ),
  'statusCode?': type(StreamingSessionStreamStatusCodeSchema).and(
    type('unknown').describe('The streaming session stream status code.'),
  ),
  'streamId?': type(StringSchema).and(type('unknown').describe('The stream ID.')),
  'url?': type(SensitiveStringSchema).and(
    type('unknown').describe('The URL to connect to this stream using the DCV client.'),
  ),
})
  .describe(
    'A stream is an active connection to a streaming session, enabling a studio user to control the streaming session using a compatible client. Streaming session streams are compatible with the NICE DCV web client, included in the Nimble Studio portal, or the NICE DCV desktop client.',
  )
  .configure({ ref: 'StreamingSessionStream' })

export type StreamingSessionStream = typeof StreamingSessionStreamSchema.infer

export const CreateStreamingSessionStreamResponseSchema = type({
  'stream?': type(StreamingSessionStreamSchema).and(type('unknown').describe('The stream.')),
}).configure({ ref: 'CreateStreamingSessionStreamResponse' })

export type CreateStreamingSessionStreamResponse =
  typeof CreateStreamingSessionStreamResponseSchema.infer

export const RoleArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'RoleArn' })

export type RoleArn = typeof RoleArnSchema.infer

export const StudioDisplayNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'StudioDisplayName' })

export type StudioDisplayName = typeof StudioDisplayNameSchema.infer

export const RegionSchema = type('string')
  .and(/[a-z]{2}-?(iso|gov)?-{1}[a-z]*-{1}[0-9]/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'Region' })

export type Region = typeof RegionSchema.infer

export const StudioStateSchema = type(
  "'CREATE_IN_PROGRESS' | 'READY' | 'UPDATE_IN_PROGRESS' | 'DELETE_IN_PROGRESS' | 'DELETED' | 'DELETE_FAILED' | 'CREATE_FAILED' | 'UPDATE_FAILED'",
).configure({ ref: 'StudioState' })

export type StudioState = typeof StudioStateSchema.infer

export const StudioStatusCodeSchema = type
  .enumerated(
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
  )
  .describe('The status code.')
  .configure({ ref: 'StudioStatusCode' })

export type StudioStatusCode = typeof StudioStatusCodeSchema.infer

export const StudioEncryptionConfigurationKeyArnSchema = type('string')
  .and(/^arn:.*/)
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .describe('The Amazon Resource Name (ARN) for a KMS key that is used to encrypt studio data.')
  .configure({ ref: 'StudioEncryptionConfigurationKeyArn' })

export type StudioEncryptionConfigurationKeyArn =
  typeof StudioEncryptionConfigurationKeyArnSchema.infer

export const StudioEncryptionConfigurationKeyTypeSchema = type(
  "'AWS_OWNED_KEY' | 'CUSTOMER_MANAGED_KEY'",
)
  .describe('The type of KMS key that is used to encrypt studio data.')
  .configure({ ref: 'StudioEncryptionConfigurationKeyType' })

export type StudioEncryptionConfigurationKeyType =
  typeof StudioEncryptionConfigurationKeyTypeSchema.infer

export const StudioEncryptionConfigurationSchema = type({
  'keyArn?': type(StudioEncryptionConfigurationKeyArnSchema).and(
    type('unknown').describe('The ARN for a KMS key that is used to encrypt studio data.'),
  ),
  keyType: type(StudioEncryptionConfigurationKeyTypeSchema).and(
    type('unknown').describe('The type of KMS key that is used to encrypt studio data.'),
  ),
})
  .describe('Configuration of the encryption method that is used for the studio.')
  .configure({ ref: 'StudioEncryptionConfiguration' })

export type StudioEncryptionConfiguration = typeof StudioEncryptionConfigurationSchema.infer

export const StudioNameSchema = type('string')
  .and(/^[a-z0-9]*$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'StudioName' })

export type StudioName = typeof StudioNameSchema.infer

export const StudioSchema = type({
  'adminRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The IAM role that studio admins assume when logging in to the Nimble Studio portal.',
    ),
  ),
  'arn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that is assigned to a studio resource and uniquely identifies it. ARNs are unique across all Regions.',
    ),
  ),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe('The ISO timestamp in seconds for when the resource was created.'),
  ),
  'displayName?': type(StudioDisplayNameSchema).and(
    type('unknown').describe('A friendly name for the studio.'),
  ),
  'homeRegion?': type(RegionSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Region where the studio resource is located.',
    ),
  ),
  'ssoClientId?': type(StringSchema).and(
    type('unknown').describe(
      'The IAM Identity Center application client ID used to integrate with IAM Identity Center. This ID allows IAM Identity Center users to log in to Nimble Studio portal.',
    ),
  ),
  'state?': type(StudioStateSchema).and(
    type('unknown').describe('The current state of the studio resource.'),
  ),
  'statusCode?': type(StudioStatusCodeSchema).and(
    type('unknown').describe('Status codes that provide additional detail on the studio state.'),
  ),
  'statusMessage?': type(StringSchema).and(
    type('unknown').describe('Additional detail on the studio state.'),
  ),
  'studioEncryptionConfiguration?': type(StudioEncryptionConfigurationSchema).and(
    type('unknown').describe('Configuration of the encryption method that is used for the studio.'),
  ),
  'studioId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for a studio resource. In Nimble Studio, all other resources are contained in a studio resource.',
    ),
  ),
  'studioName?': type(StudioNameSchema).and(
    type('unknown').describe(
      'The name of the studio, as included in the URL when accessing it in the Nimble Studio portal.',
    ),
  ),
  'studioUrl?': type(StringSchema).and(
    type('unknown').describe('The address of the web page for the studio.'),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A collection of labels, in the form of key-value pairs, that apply to this resource.',
    ),
  ),
  'updatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The ISO timestamp in seconds for when the resource was updated.'),
  ),
  'userRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The IAM role that studio users assume when logging in to the Nimble Studio portal.',
    ),
  ),
})
  .describe(
    '<p>Represents a studio resource.</p> <p>A studio is the core resource used with Nimble Studio. You must create a studio first, before any other resource type can be created. All other resources you create and manage in Nimble Studio are contained within a studio.</p> <p>When creating a studio, you must provides two IAM roles for use with the Nimble Studio portal. These roles are assumed by your users when they log in to the Nimble Studio portal via IAM Identity Center and your identity source.</p> <p>The user role must have the <code>AmazonNimbleStudio-StudioUser</code> managed policy attached for the portal to function properly.</p> <p>The admin role must have the <code>AmazonNimbleStudio-StudioAdmin</code> managed policy attached for the portal to function properly.</p> <p>Your studio roles must trust the <code>identity.nimble.amazonaws.com</code> service principal to function properly.</p>',
  )
  .configure({ ref: 'Studio' })

export type Studio = typeof StudioSchema.infer

export const CreateStudioResponseSchema = type({
  'studio?': type(StudioSchema).and(type('unknown').describe('Information about a studio.')),
}).configure({ ref: 'CreateStudioResponse' })

export type CreateStudioResponse = typeof CreateStudioResponseSchema.infer

export const ActiveDirectoryComputerAttributeNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
  .describe('The name for the LDAP attribute.')
  .configure({ ref: 'ActiveDirectoryComputerAttributeName' })

export type ActiveDirectoryComputerAttributeName =
  typeof ActiveDirectoryComputerAttributeNameSchema.infer

export const ActiveDirectoryComputerAttributeValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe('The value for the LDAP attribute.')
  .configure({ ref: 'ActiveDirectoryComputerAttributeValue' })

export type ActiveDirectoryComputerAttributeValue =
  typeof ActiveDirectoryComputerAttributeValueSchema.infer

export const ActiveDirectoryComputerAttributeSchema = type({
  'name?': type(ActiveDirectoryComputerAttributeNameSchema).and(
    type('unknown').describe('The name for the LDAP attribute.'),
  ),
  'value?': type(ActiveDirectoryComputerAttributeValueSchema).and(
    type('unknown').describe('The value for the LDAP attribute.'),
  ),
})
  .describe(
    'An LDAP attribute of an Active Directory computer account, in the form of a name:value pair.',
  )
  .configure({ ref: 'ActiveDirectoryComputerAttribute' })

export type ActiveDirectoryComputerAttribute = typeof ActiveDirectoryComputerAttributeSchema.infer

export const ActiveDirectoryComputerAttributeListSchema = type(
  type(ActiveDirectoryComputerAttributeSchema).array(),
)
  .and(type('0 <= unknown[] <= 50'))
  .describe(
    'A collection of LDAP attributes to apply to Active Directory computer accounts that are created for streaming sessions.',
  )
  .configure({ ref: 'ActiveDirectoryComputerAttributeList' })

export type ActiveDirectoryComputerAttributeList =
  typeof ActiveDirectoryComputerAttributeListSchema.infer

export const DirectoryIdSchema = type('string').configure({ ref: 'DirectoryId' })

export type DirectoryId = typeof DirectoryIdSchema.infer

export const ActiveDirectoryOrganizationalUnitDistinguishedNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
  .describe(
    'The fully-qualified distinguished name of the organizational unit to place the computer account in.',
  )
  .configure({ ref: 'ActiveDirectoryOrganizationalUnitDistinguishedName' })

export type ActiveDirectoryOrganizationalUnitDistinguishedName =
  typeof ActiveDirectoryOrganizationalUnitDistinguishedNameSchema.infer

export const ActiveDirectoryConfigurationSchema = type({
  'computerAttributes?': type(ActiveDirectoryComputerAttributeListSchema).and(
    type('unknown').describe('A collection of custom attributes for an Active Directory computer.'),
  ),
  'directoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The directory ID of the Directory Service for Microsoft Active Directory to access using this studio component.',
    ),
  ),
  'organizationalUnitDistinguishedName?': type(
    ActiveDirectoryOrganizationalUnitDistinguishedNameSchema,
  ).and(
    type('unknown').describe(
      'The distinguished name (DN) and organizational unit (OU) of an Active Directory computer.',
    ),
  ),
})
  .describe(
    'The configuration for a Directory Service for Microsoft Active Directory studio resource.',
  )
  .configure({ ref: 'ActiveDirectoryConfiguration' })

export type ActiveDirectoryConfiguration = typeof ActiveDirectoryConfigurationSchema.infer

export const ComputeFarmConfigurationSchema = type({
  'activeDirectoryUser?': type(StringSchema).and(
    type('unknown').describe(
      'The name of an Active Directory user that is used on ComputeFarm worker instances.',
    ),
  ),
  'endpoint?': type(SensitiveStringSchema).and(
    type('unknown').describe(
      'The endpoint of the ComputeFarm that is accessed by the studio component resource.',
    ),
  ),
})
  .describe('The configuration for a render farm that is associated with a studio resource.')
  .configure({ ref: 'ComputeFarmConfiguration' })

export type ComputeFarmConfiguration = typeof ComputeFarmConfigurationSchema.infer

export const LicenseServiceConfigurationSchema = type({
  'endpoint?': type(SensitiveStringSchema).and(
    type('unknown').describe(
      'The endpoint of the license service that is accessed by the studio component resource.',
    ),
  ),
})
  .describe('The configuration for a license service that is associated with a studio resource.')
  .configure({ ref: 'LicenseServiceConfiguration' })

export type LicenseServiceConfiguration = typeof LicenseServiceConfigurationSchema.infer

export const LinuxMountPointSchema = type('string')
  .and(/^(\/?|(\$HOME)?(\/[^\/\n\s\\]+)*)$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'LinuxMountPoint' })

export type LinuxMountPoint = typeof LinuxMountPointSchema.infer

export const WindowsMountDriveSchema = type('string')
  .and(/^[A-Z]$/)
  .configure({ ref: 'WindowsMountDrive' })

export type WindowsMountDrive = typeof WindowsMountDriveSchema.infer

export const SharedFileSystemConfigurationSchema = type({
  'endpoint?': type(SensitiveStringSchema).and(
    type('unknown').describe(
      'The endpoint of the shared file system that is accessed by the studio component resource.',
    ),
  ),
  'fileSystemId?': type(StringSchema).and(
    type('unknown').describe('The unique identifier for a file system.'),
  ),
  'linuxMountPoint?': type(LinuxMountPointSchema).and(
    type('unknown').describe(
      'The mount location for a shared file system on a Linux virtual workstation.',
    ),
  ),
  'shareName?': type(SensitiveStringSchema).and(
    type('unknown').describe('The name of the file share.'),
  ),
  'windowsMountDrive?': type(WindowsMountDriveSchema).and(
    type('unknown').describe(
      'The mount location for a shared file system on a Windows virtual workstation.',
    ),
  ),
})
  .describe(
    'The configuration for a shared file storage system that is associated with a studio resource.',
  )
  .configure({ ref: 'SharedFileSystemConfiguration' })

export type SharedFileSystemConfiguration = typeof SharedFileSystemConfigurationSchema.infer

export const StudioComponentConfigurationSchema = type({
  'activeDirectoryConfiguration?': type(ActiveDirectoryConfigurationSchema).and(
    type('unknown').describe(
      'The configuration for a Directory Service for Microsoft Active Directory studio resource.',
    ),
  ),
  'computeFarmConfiguration?': type(ComputeFarmConfigurationSchema).and(
    type('unknown').describe(
      'The configuration for a render farm that is associated with a studio resource.',
    ),
  ),
  'licenseServiceConfiguration?': type(LicenseServiceConfigurationSchema).and(
    type('unknown').describe(
      'The configuration for a license service that is associated with a studio resource.',
    ),
  ),
  'sharedFileSystemConfiguration?': type(SharedFileSystemConfigurationSchema).and(
    type('unknown').describe(
      'The configuration for a shared file storage system that is associated with a studio resource.',
    ),
  ),
})
  .describe('The configuration of the studio component, based on component type.')
  .configure({ ref: 'StudioComponentConfiguration' })

export type StudioComponentConfiguration = typeof StudioComponentConfigurationSchema.infer

export const StudioComponentDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'StudioComponentDescription' })

export type StudioComponentDescription = typeof StudioComponentDescriptionSchema.infer

export const SecurityGroupIdSchema = type('string').configure({ ref: 'SecurityGroupId' })

export type SecurityGroupId = typeof SecurityGroupIdSchema.infer

export const StudioComponentSecurityGroupIdListSchema = type(type(SecurityGroupIdSchema).array())
  .and(type('0 <= unknown[] <= 30'))
  .configure({ ref: 'StudioComponentSecurityGroupIdList' })

export type StudioComponentSecurityGroupIdList =
  typeof StudioComponentSecurityGroupIdListSchema.infer

export const LaunchProfilePlatformSchema = type("'LINUX' | 'WINDOWS'").configure({
  ref: 'LaunchProfilePlatform',
})

export type LaunchProfilePlatform = typeof LaunchProfilePlatformSchema.infer

export const StudioComponentInitializationScriptRunContextSchema = type(
  "'SYSTEM_INITIALIZATION' | 'USER_INITIALIZATION'",
).configure({ ref: 'StudioComponentInitializationScriptRunContext' })

export type StudioComponentInitializationScriptRunContext =
  typeof StudioComponentInitializationScriptRunContextSchema.infer

export const StudioComponentInitializationScriptContentSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 5120 || ctx.mustBe('at most 5120 characters'))
  .configure({ ref: 'StudioComponentInitializationScriptContent' })

export type StudioComponentInitializationScriptContent =
  typeof StudioComponentInitializationScriptContentSchema.infer

export const StudioComponentInitializationScriptSchema = type({
  'launchProfileProtocolVersion?': type(LaunchProfileProtocolVersionSchema).and(
    type('unknown').describe(
      'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
    ),
  ),
  'platform?': type(LaunchProfilePlatformSchema).and(
    type('unknown').describe('The platform of the initialization script, either Windows or Linux.'),
  ),
  'runContext?': type(StudioComponentInitializationScriptRunContextSchema).and(
    type('unknown').describe('The method to use when running the initialization script.'),
  ),
  'script?': type(StudioComponentInitializationScriptContentSchema).and(
    type('unknown').describe('The initialization script.'),
  ),
})
  .describe('Initialization scripts for studio components.')
  .configure({ ref: 'StudioComponentInitializationScript' })

export type StudioComponentInitializationScript =
  typeof StudioComponentInitializationScriptSchema.infer

export const StudioComponentInitializationScriptListSchema = type(
  StudioComponentInitializationScriptSchema,
)
  .array()
  .configure({ ref: 'StudioComponentInitializationScriptList' })

export type StudioComponentInitializationScriptList =
  typeof StudioComponentInitializationScriptListSchema.infer

export const StudioComponentNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'StudioComponentName' })

export type StudioComponentName = typeof StudioComponentNameSchema.infer

export const ScriptParameterKeySchema = type('string')
  .and(/^[a-zA-Z_][a-zA-Z0-9_]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe('A script parameter key.')
  .configure({ ref: 'ScriptParameterKey' })

export type ScriptParameterKey = typeof ScriptParameterKeySchema.infer

export const ScriptParameterValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe('A script parameter value.')
  .configure({ ref: 'ScriptParameterValue' })

export type ScriptParameterValue = typeof ScriptParameterValueSchema.infer

export const ScriptParameterKeyValueSchema = type({
  'key?': type(ScriptParameterKeySchema).and(type('unknown').describe('A script parameter key.')),
  'value?': type(ScriptParameterValueSchema).and(
    type('unknown').describe('A script parameter value.'),
  ),
})
  .describe('A parameter for a studio component script, in the form of a key-value pair.')
  .configure({ ref: 'ScriptParameterKeyValue' })

export type ScriptParameterKeyValue = typeof ScriptParameterKeyValueSchema.infer

export const StudioComponentScriptParameterKeyValueListSchema = type(
  type(ScriptParameterKeyValueSchema).array(),
)
  .and(type('0 <= unknown[] <= 30'))
  .configure({ ref: 'StudioComponentScriptParameterKeyValueList' })

export type StudioComponentScriptParameterKeyValueList =
  typeof StudioComponentScriptParameterKeyValueListSchema.infer

export const StudioComponentStateSchema = type(
  "'CREATE_IN_PROGRESS' | 'READY' | 'UPDATE_IN_PROGRESS' | 'DELETE_IN_PROGRESS' | 'DELETED' | 'DELETE_FAILED' | 'CREATE_FAILED' | 'UPDATE_FAILED'",
)
  .describe(
    '<p>The current state of the studio component resource.</p> <p>While a studio component is being created, modified, or deleted, its state will be <code>CREATE_IN_PROGRESS</code>, <code>UPDATE_IN_PROGRESS</code>, or <code>DELETE_IN_PROGRESS</code>.</p> <p>These are called <i>transition states</i>.</p> <p>No modifications may be made to the studio component while it is in a transition state.</p> <p>If creation of the resource fails, the state will change to <code>CREATE_FAILED</code>. The resource <code>StatusCode</code> and <code>StatusMessage</code> will provide more information of why creation failed. The resource in this state will automatically be deleted from your account after a period of time.</p> <p>If updating the resource fails, the state will change to <code>UPDATE_FAILED</code>. The resource <code>StatusCode</code> and <code>StatusMessage</code> will provide more information of why the update failed. The resource will be returned to the state it was in when the update request was invoked.</p> <p>If deleting the resource fails, the state will change to <code>DELETE_FAILED</code>. The resource <code>StatusCode</code> and <code>StatusMessage</code> will provide more information of why the update failed. The resource will be returned to the state it was in when the update request was invoked. After the resource is deleted successfully, it will change to the <code>DELETED</code> state. The resource will no longer count against service quotas and cannot be used or acted upon any futher. It will be removed from your account after a period of time.</p>',
  )
  .configure({ ref: 'StudioComponentState' })

export type StudioComponentState = typeof StudioComponentStateSchema.infer

export const StudioComponentStatusCodeSchema = type(
  "'ACTIVE_DIRECTORY_ALREADY_EXISTS' | 'STUDIO_COMPONENT_CREATED' | 'STUDIO_COMPONENT_UPDATED' | 'STUDIO_COMPONENT_DELETED' | 'ENCRYPTION_KEY_ACCESS_DENIED' | 'ENCRYPTION_KEY_NOT_FOUND' | 'STUDIO_COMPONENT_CREATE_IN_PROGRESS' | 'STUDIO_COMPONENT_UPDATE_IN_PROGRESS' | 'STUDIO_COMPONENT_DELETE_IN_PROGRESS' | 'INTERNAL_ERROR'",
)
  .describe(
    '<p>The current status of the studio component resource.</p> <p>When the resource is in the <code>READY</code> state, the status code signals what the last mutation made to the resource was.</p> <p>When the resource is in a <code>CREATE_FAILED</code>, <code>UPDATE_FAILED</code>, or <code>DELETE_FAILED</code> state, the status code signals what went wrong and why the mutation failed.</p>',
  )
  .configure({ ref: 'StudioComponentStatusCode' })

export type StudioComponentStatusCode = typeof StudioComponentStatusCodeSchema.infer

export const StudioComponentIdSchema = type('string')
  .and(/^[a-zA-Z0-9-_]*$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
  .configure({ ref: 'StudioComponentId' })

export type StudioComponentId = typeof StudioComponentIdSchema.infer

export const StudioComponentSubtypeSchema = type(
  "'AWS_MANAGED_MICROSOFT_AD' | 'AMAZON_FSX_FOR_WINDOWS' | 'AMAZON_FSX_FOR_LUSTRE' | 'CUSTOM'",
).configure({ ref: 'StudioComponentSubtype' })

export type StudioComponentSubtype = typeof StudioComponentSubtypeSchema.infer

export const StudioComponentTypeSchema = type(
  "'ACTIVE_DIRECTORY' | 'SHARED_FILE_SYSTEM' | 'COMPUTE_FARM' | 'LICENSE_SERVICE' | 'CUSTOM'",
).configure({ ref: 'StudioComponentType' })

export type StudioComponentType = typeof StudioComponentTypeSchema.infer

export const StudioComponentSchema = type({
  'arn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that is assigned to a studio resource and uniquely identifies it. ARNs are unique across all Regions.',
    ),
  ),
  'configuration?': type(StudioComponentConfigurationSchema).and(
    type('unknown').describe('The configuration of the studio component, based on component type.'),
  ),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe('The ISO timestamp in seconds for when the resource was created.'),
  ),
  'createdBy?': type(StringSchema).and(
    type('unknown').describe('The user ID of the user that created the studio component.'),
  ),
  'description?': type(StudioComponentDescriptionSchema).and(
    type('unknown').describe('A human-readable description for the studio component resource.'),
  ),
  'ec2SecurityGroupIds?': type(StudioComponentSecurityGroupIdListSchema).and(
    type('unknown').describe(
      'The EC2 security groups that control access to the studio component.',
    ),
  ),
  'initializationScripts?': type(StudioComponentInitializationScriptListSchema).and(
    type('unknown').describe('Initialization scripts for studio components.'),
  ),
  'name?': type(StudioComponentNameSchema).and(
    type('unknown').describe('A friendly name for the studio component resource.'),
  ),
  'runtimeRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'An IAM role attached to a Studio Component that gives the studio component access to Amazon Web Services resources at anytime while the instance is running. ',
    ),
  ),
  'scriptParameters?': type(StudioComponentScriptParameterKeyValueListSchema).and(
    type('unknown').describe('Parameters for the studio component scripts.'),
  ),
  'secureInitializationRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'An IAM role attached to Studio Component when the system initialization script runs which give the studio component access to Amazon Web Services resources when the system initialization script runs.',
    ),
  ),
  'state?': type(StudioComponentStateSchema).and(type('unknown').describe('The current state.')),
  'statusCode?': type(StudioComponentStatusCodeSchema).and(
    type('unknown').describe('The status code.'),
  ),
  'statusMessage?': type(StringSchema).and(
    type('unknown').describe('The status message for the studio component.'),
  ),
  'studioComponentId?': type(StudioComponentIdSchema).and(
    type('unknown').describe('The unique identifier for a studio component resource.'),
  ),
  'subtype?': type(StudioComponentSubtypeSchema).and(
    type('unknown').describe('The specific subtype of a studio component.'),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A collection of labels, in the form of key-value pairs, that apply to this resource.',
    ),
  ),
  'type?': type(StudioComponentTypeSchema).and(
    type('unknown').describe('The type of the studio component.'),
  ),
  'updatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The ISO timestamp in seconds for when the resource was updated.'),
  ),
  'updatedBy?': type(StringSchema).and(
    type('unknown').describe('The user ID of the user that most recently updated the resource.'),
  ),
})
  .describe(
    "<p>A studio component represents a network resource to be used by a studio's users and workflows. A typical studio contains studio components for each of the following: render farm, Active Directory, licensing, and file system.</p> <p>Access to a studio component is managed by specifying security groups for the resource, as well as its endpoint.</p> <p>A studio component also has a set of initialization scripts that are returned by <code>GetLaunchProfileInitialization</code>. These initialization scripts run on streaming sessions when they start. They provide users with flexibility in controlling how the studio resources are configured on a streaming session.</p>",
  )
  .configure({ ref: 'StudioComponent' })

export type StudioComponent = typeof StudioComponentSchema.infer

export const CreateStudioComponentResponseSchema = type({
  'studioComponent?': type(StudioComponentSchema).and(
    type('unknown').describe('Information about the studio component.'),
  ),
}).configure({ ref: 'CreateStudioComponentResponse' })

export type CreateStudioComponentResponse = typeof CreateStudioComponentResponseSchema.infer

export const DeleteLaunchProfileResponseSchema = type({
  'launchProfile?': type(LaunchProfileSchema).and(type('unknown').describe('The launch profile.')),
}).configure({ ref: 'DeleteLaunchProfileResponse' })

export type DeleteLaunchProfileResponse = typeof DeleteLaunchProfileResponseSchema.infer

export const DeleteLaunchProfileMemberResponseSchema = type({}).configure({
  ref: 'DeleteLaunchProfileMemberResponse',
})

export type DeleteLaunchProfileMemberResponse = typeof DeleteLaunchProfileMemberResponseSchema.infer

export const DeleteStreamingImageResponseSchema = type({
  'streamingImage?': type(StreamingImageSchema).and(
    type('unknown').describe('The streaming image.'),
  ),
}).configure({ ref: 'DeleteStreamingImageResponse' })

export type DeleteStreamingImageResponse = typeof DeleteStreamingImageResponseSchema.infer

export const DeleteStreamingSessionResponseSchema = type({
  'session?': type(StreamingSessionSchema).and(type('unknown').describe('The session.')),
}).configure({ ref: 'DeleteStreamingSessionResponse' })

export type DeleteStreamingSessionResponse = typeof DeleteStreamingSessionResponseSchema.infer

export const DeleteStudioResponseSchema = type({
  studio: type(StudioSchema).and(type('unknown').describe('Information about a studio.')),
}).configure({ ref: 'DeleteStudioResponse' })

export type DeleteStudioResponse = typeof DeleteStudioResponseSchema.infer

export const DeleteStudioComponentResponseSchema = type({
  'studioComponent?': type(StudioComponentSchema).and(
    type('unknown').describe('Information about the studio component.'),
  ),
}).configure({ ref: 'DeleteStudioComponentResponse' })

export type DeleteStudioComponentResponse = typeof DeleteStudioComponentResponseSchema.infer

export const DeleteStudioMemberResponseSchema = type({}).configure({
  ref: 'DeleteStudioMemberResponse',
})

export type DeleteStudioMemberResponse = typeof DeleteStudioMemberResponseSchema.infer

export const EulaNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'EulaName' })

export type EulaName = typeof EulaNameSchema.infer

export const EulaSchema = type({
  'content?': type(StringSchema).and(type('unknown').describe('The EULA content.')),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe('The ISO timestamp in seconds for when the resource was created.'),
  ),
  'eulaId?': type(EulaIdSchema).and(type('unknown').describe('The EULA ID.')),
  'name?': type(EulaNameSchema).and(type('unknown').describe('The name for the EULA.')),
  'updatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The ISO timestamp in seconds for when the resource was updated.'),
  ),
})
  .describe('Represents a EULA resource.')
  .configure({ ref: 'Eula' })

export type Eula = typeof EulaSchema.infer

export const GetEulaResponseSchema = type({
  'eula?': type(EulaSchema).and(type('unknown').describe('The EULA.')),
}).configure({ ref: 'GetEulaResponse' })

export type GetEulaResponse = typeof GetEulaResponseSchema.infer

export const GetLaunchProfileResponseSchema = type({
  'launchProfile?': type(LaunchProfileSchema).and(type('unknown').describe('The launch profile.')),
}).configure({ ref: 'GetLaunchProfileResponse' })

export type GetLaunchProfileResponse = typeof GetLaunchProfileResponseSchema.infer

export const StreamingImageListSchema = type(StreamingImageSchema)
  .array()
  .configure({ ref: 'StreamingImageList' })

export type StreamingImageList = typeof StreamingImageListSchema.infer

export const StudioComponentSummarySchema = type({
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe('The ISO timestamp in seconds for when the resource was created.'),
  ),
  'createdBy?': type(StringSchema).and(
    type('unknown').describe('The user ID of the user that created the studio component.'),
  ),
  'description?': type(StudioComponentDescriptionSchema).and(
    type('unknown').describe('The description.'),
  ),
  'name?': type(StudioComponentNameSchema).and(
    type('unknown').describe('The name for the studio component.'),
  ),
  'studioComponentId?': type(StudioComponentIdSchema).and(
    type('unknown').describe('The unique identifier for a studio component resource.'),
  ),
  'subtype?': type(StudioComponentSubtypeSchema).and(
    type('unknown').describe('The specific subtype of a studio component.'),
  ),
  'type?': type(StudioComponentTypeSchema).and(
    type('unknown').describe('The type of the studio component.'),
  ),
  'updatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The ISO timestamp in seconds for when the resource was updated.'),
  ),
  'updatedBy?': type(StringSchema).and(
    type('unknown').describe('The user ID of the user that most recently updated the resource.'),
  ),
})
  .describe("The studio component's summary.")
  .configure({ ref: 'StudioComponentSummary' })

export type StudioComponentSummary = typeof StudioComponentSummarySchema.infer

export const StudioComponentSummaryListSchema = type(StudioComponentSummarySchema)
  .array()
  .configure({ ref: 'StudioComponentSummaryList' })

export type StudioComponentSummaryList = typeof StudioComponentSummaryListSchema.infer

export const GetLaunchProfileDetailsResponseSchema = type({
  'launchProfile?': type(LaunchProfileSchema).and(type('unknown').describe('The launch profile.')),
  'streamingImages?': type(StreamingImageListSchema).and(
    type('unknown').describe('A collection of streaming images.'),
  ),
  'studioComponentSummaries?': type(StudioComponentSummaryListSchema).and(
    type('unknown').describe('A collection of studio component summaries.'),
  ),
}).configure({ ref: 'GetLaunchProfileDetailsResponse' })

export type GetLaunchProfileDetailsResponse = typeof GetLaunchProfileDetailsResponseSchema.infer

export const ActiveDirectoryDnsIpAddressSchema = type('string').configure({
  ref: 'ActiveDirectoryDnsIpAddress',
})

export type ActiveDirectoryDnsIpAddress = typeof ActiveDirectoryDnsIpAddressSchema.infer

export const ActiveDirectoryDnsIpAddressListSchema = type(
  type(ActiveDirectoryDnsIpAddressSchema).array(),
)
  .and(type('0 <= unknown[] <= 10'))
  .configure({ ref: 'ActiveDirectoryDnsIpAddressList' })

export type ActiveDirectoryDnsIpAddressList = typeof ActiveDirectoryDnsIpAddressListSchema.infer

export const LaunchProfileInitializationActiveDirectorySchema = type({
  'computerAttributes?': type(ActiveDirectoryComputerAttributeListSchema).and(
    type('unknown').describe('A collection of custom attributes for an Active Directory computer.'),
  ),
  'directoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The directory ID of the Directory Service for Microsoft Active Directory to access using this launch profile.',
    ),
  ),
  'directoryName?': type(StringSchema).and(type('unknown').describe('The directory name.')),
  'dnsIpAddresses?': type(ActiveDirectoryDnsIpAddressListSchema).and(
    type('unknown').describe('The DNS IP address.'),
  ),
  'organizationalUnitDistinguishedName?': type(
    ActiveDirectoryOrganizationalUnitDistinguishedNameSchema,
  ).and(type('unknown').describe('The name for the organizational unit distinguished name.')),
  'studioComponentId?': type(StudioComponentIdSchema).and(
    type('unknown').describe('The unique identifier for a studio component resource.'),
  ),
  'studioComponentName?': type(StudioComponentNameSchema).and(
    type('unknown').describe('The name for the studio component.'),
  ),
})
  .describe(
    'The launch profile initialization Active Directory contains information required for the launch profile to connect to the Active Directory.',
  )
  .configure({ ref: 'LaunchProfileInitializationActiveDirectory' })

export type LaunchProfileInitializationActiveDirectory =
  typeof LaunchProfileInitializationActiveDirectorySchema.infer

export const LaunchProfileSecurityGroupIdListSchema = type(type(SecurityGroupIdSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'LaunchProfileSecurityGroupIdList' })

export type LaunchProfileSecurityGroupIdList = typeof LaunchProfileSecurityGroupIdListSchema.infer

export const LaunchPurposeSchema = type('string')
  .and(/^[A-Z0-9_]+$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe('The launch purpose.')
  .configure({ ref: 'LaunchPurpose' })

export type LaunchPurpose = typeof LaunchPurposeSchema.infer

export const LaunchProfileInitializationScriptSchema = type({
  'runtimeRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'An IAM role attached to a Studio Component that gives the studio component access to Amazon Web Services resources at anytime while the instance is running. ',
    ),
  ),
  'script?': type(StudioComponentInitializationScriptContentSchema).and(
    type('unknown').describe('The initialization script.'),
  ),
  'secureInitializationRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'An IAM role attached to Studio Component when the system initialization script runs which give the studio component access to Amazon Web Services resources when the system initialization script runs.',
    ),
  ),
  'studioComponentId?': type(StudioComponentIdSchema).and(
    type('unknown').describe('The unique identifier for a studio component resource.'),
  ),
  'studioComponentName?': type(StudioComponentNameSchema).and(
    type('unknown').describe('The name for the studio component.'),
  ),
})
  .describe('The launch profile initialization script is used when start streaming session runs.')
  .configure({ ref: 'LaunchProfileInitializationScript' })

export type LaunchProfileInitializationScript = typeof LaunchProfileInitializationScriptSchema.infer

export const LaunchProfileInitializationScriptListSchema = type(
  LaunchProfileInitializationScriptSchema,
)
  .array()
  .configure({ ref: 'LaunchProfileInitializationScriptList' })

export type LaunchProfileInitializationScriptList =
  typeof LaunchProfileInitializationScriptListSchema.infer

export const LaunchProfileInitializationSchema = type({
  'activeDirectory?': type(LaunchProfileInitializationActiveDirectorySchema).and(
    type('unknown').describe('A <code>LaunchProfileInitializationActiveDirectory</code> resource.'),
  ),
  'ec2SecurityGroupIds?': type(LaunchProfileSecurityGroupIdListSchema).and(
    type('unknown').describe(
      'The EC2 security groups that control access to the studio component.',
    ),
  ),
  'launchProfileId?': type(LaunchProfileIdSchema).and(
    type('unknown').describe(
      'The ID of the launch profile used to control access from the streaming session.',
    ),
  ),
  'launchProfileProtocolVersion?': type(LaunchProfileProtocolVersionSchema).and(
    type('unknown').describe(
      'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
    ),
  ),
  'launchPurpose?': type(LaunchPurposeSchema).and(type('unknown').describe('The launch purpose.')),
  'name?': type(LaunchProfileNameSchema).and(
    type('unknown').describe('The name for the launch profile.'),
  ),
  'platform?': type(LaunchProfilePlatformSchema).and(
    type('unknown').describe('The platform of the launch platform, either Windows or Linux.'),
  ),
  'systemInitializationScripts?': type(LaunchProfileInitializationScriptListSchema).and(
    type('unknown').describe('The system initializtion scripts.'),
  ),
  'userInitializationScripts?': type(LaunchProfileInitializationScriptListSchema).and(
    type('unknown').describe('The user initializtion scripts.'),
  ),
})
  .describe(
    '<p>A launch profile initialization contains information required for a workstation or server to connect to a launch profile.</p> <p>This includes scripts, endpoints, security groups, subnets, and other configuration.</p>',
  )
  .configure({ ref: 'LaunchProfileInitialization' })

export type LaunchProfileInitialization = typeof LaunchProfileInitializationSchema.infer

export const GetLaunchProfileInitializationResponseSchema = type({
  'launchProfileInitialization?': type(LaunchProfileInitializationSchema).and(
    type('unknown').describe('The launch profile initialization.'),
  ),
}).configure({ ref: 'GetLaunchProfileInitializationResponse' })

export type GetLaunchProfileInitializationResponse =
  typeof GetLaunchProfileInitializationResponseSchema.infer

export const LaunchProfilePersonaSchema = type("'USER'").configure({ ref: 'LaunchProfilePersona' })

export type LaunchProfilePersona = typeof LaunchProfilePersonaSchema.infer

export const LaunchProfileMembershipSchema = type({
  'identityStoreId?': type(StringSchema).and(
    type('unknown').describe('The ID of the identity store.'),
  ),
  'persona?': type(LaunchProfilePersonaSchema).and(type('unknown').describe('The persona.')),
  'principalId?': type(StringSchema).and(type('unknown').describe('The principal ID.')),
  'sid?': type(StringSchema).and(
    type('unknown').describe(
      'The Active Directory Security Identifier for this user, if available.',
    ),
  ),
})
  .describe(
    '<p>Studio admins can use launch profile membership to delegate launch profile access to studio users in the Nimble Studio portal without writing or maintaining complex IAM policies. A launch profile member is a user association from your studio identity source who is granted permissions to a launch profile.</p> <p>A launch profile member (type USER) provides the following permissions to that launch profile:</p> <ul> <li> <p>GetLaunchProfile</p> </li> <li> <p>GetLaunchProfileInitialization</p> </li> <li> <p>GetLaunchProfileMembers</p> </li> <li> <p>GetLaunchProfileMember</p> </li> <li> <p>CreateStreamingSession</p> </li> <li> <p>GetLaunchProfileDetails</p> </li> </ul>',
  )
  .configure({ ref: 'LaunchProfileMembership' })

export type LaunchProfileMembership = typeof LaunchProfileMembershipSchema.infer

export const GetLaunchProfileMemberResponseSchema = type({
  'member?': type(LaunchProfileMembershipSchema).and(type('unknown').describe('The member.')),
}).configure({ ref: 'GetLaunchProfileMemberResponse' })

export type GetLaunchProfileMemberResponse = typeof GetLaunchProfileMemberResponseSchema.infer

export const GetStreamingImageResponseSchema = type({
  'streamingImage?': type(StreamingImageSchema).and(
    type('unknown').describe('The streaming image.'),
  ),
}).configure({ ref: 'GetStreamingImageResponse' })

export type GetStreamingImageResponse = typeof GetStreamingImageResponseSchema.infer

export const GetStreamingSessionResponseSchema = type({
  'session?': type(StreamingSessionSchema).and(type('unknown').describe('The session.')),
}).configure({ ref: 'GetStreamingSessionResponse' })

export type GetStreamingSessionResponse = typeof GetStreamingSessionResponseSchema.infer

export const StreamingSessionBackupSchema = type({
  'arn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) that is assigned to a studio resource and uniquely identifies it. ARNs are unique across all Regions.',
    ),
  ),
  'backupId?': type(StringSchema).and(type('unknown').describe('The ID of the backup.')),
  'createdAt?': type(TimestampSchema).and(
    type('unknown').describe('The ISO timestamp in for when the resource was created.'),
  ),
  'launchProfileId?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the launch profile which allowed the backups for the streaming session.',
    ),
  ),
  'ownedBy?': type(StringSchema).and(
    type('unknown').describe('The user ID of the user that owns the streaming session.'),
  ),
  'sessionId?': type(StreamingSessionIdSchema).and(
    type('unknown').describe(
      'The streaming session ID for the <code>StreamingSessionBackup</code>.',
    ),
  ),
  'state?': StreamingSessionStateSchema,
  'statusCode?': type(StreamingSessionStatusCodeSchema).and(
    type('unknown').describe('The status code.'),
  ),
  'statusMessage?': type(StringSchema).and(
    type('unknown').describe('The status message for the streaming session backup.'),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A collection of labels, in the form of key-value pairs, that apply to this resource.',
    ),
  ),
})
  .describe('Information about the streaming session backup.')
  .configure({ ref: 'StreamingSessionBackup' })

export type StreamingSessionBackup = typeof StreamingSessionBackupSchema.infer

export const GetStreamingSessionBackupResponseSchema = type({
  'streamingSessionBackup?': type(StreamingSessionBackupSchema).and(
    type('unknown').describe('Information about the streaming session backup.'),
  ),
}).configure({ ref: 'GetStreamingSessionBackupResponse' })

export type GetStreamingSessionBackupResponse = typeof GetStreamingSessionBackupResponseSchema.infer

export const GetStreamingSessionStreamResponseSchema = type({
  'stream?': type(StreamingSessionStreamSchema).and(type('unknown').describe('The stream.')),
}).configure({ ref: 'GetStreamingSessionStreamResponse' })

export type GetStreamingSessionStreamResponse = typeof GetStreamingSessionStreamResponseSchema.infer

export const GetStudioResponseSchema = type({
  studio: type(StudioSchema).and(type('unknown').describe('Information about a studio.')),
}).configure({ ref: 'GetStudioResponse' })

export type GetStudioResponse = typeof GetStudioResponseSchema.infer

export const GetStudioComponentResponseSchema = type({
  'studioComponent?': type(StudioComponentSchema).and(
    type('unknown').describe('Information about the studio component.'),
  ),
}).configure({ ref: 'GetStudioComponentResponse' })

export type GetStudioComponentResponse = typeof GetStudioComponentResponseSchema.infer

export const StudioPersonaSchema = type("'ADMINISTRATOR'").configure({ ref: 'StudioPersona' })

export type StudioPersona = typeof StudioPersonaSchema.infer

export const StudioMembershipSchema = type({
  'identityStoreId?': type(StringSchema).and(
    type('unknown').describe('The ID of the identity store.'),
  ),
  'persona?': type(StudioPersonaSchema).and(type('unknown').describe('The persona.')),
  'principalId?': type(StringSchema).and(type('unknown').describe('The principal ID.')),
  'sid?': type(StringSchema).and(
    type('unknown').describe(
      'The Active Directory Security Identifier for this user, if available.',
    ),
  ),
})
  .describe(
    "<p>A studio member is an association of a user from your studio identity source to elevated permissions that they are granted in the studio.</p> <p>When you add a user to your studio using the Nimble Studio console, they are given access to the studio's IAM Identity Center application and are given access to log in to the Nimble Studio portal. These users have the permissions provided by the studio's user IAM role and do not appear in the studio membership collection. Only studio admins appear in studio membership.</p> <p>When you add a user to studio membership with the ADMIN persona, upon logging in to the Nimble Studio portal, they are granted permissions specified by the Studio's Admin IAM role.</p>",
  )
  .configure({ ref: 'StudioMembership' })

export type StudioMembership = typeof StudioMembershipSchema.infer

export const GetStudioMemberResponseSchema = type({
  'member?': type(StudioMembershipSchema).and(type('unknown').describe('The member.')),
}).configure({ ref: 'GetStudioMemberResponse' })

export type GetStudioMemberResponse = typeof GetStudioMemberResponseSchema.infer

export const ListEulaAcceptancesResponseSchema = type({
  'eulaAcceptances?': type(EulaAcceptanceListSchema).and(
    type('unknown').describe('A collection of EULA acceptances.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
}).configure({ ref: 'ListEulaAcceptancesResponse' })

export type ListEulaAcceptancesResponse = typeof ListEulaAcceptancesResponseSchema.infer

export const EulaListSchema = type(EulaSchema).array().configure({ ref: 'EulaList' })

export type EulaList = typeof EulaListSchema.infer

export const ListEulasResponseSchema = type({
  'eulas?': type(EulaListSchema).and(type('unknown').describe('A collection of EULA resources.')),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
}).configure({ ref: 'ListEulasResponse' })

export type ListEulasResponse = typeof ListEulasResponseSchema.infer

export const LaunchProfileMembershipListSchema = type(type(LaunchProfileMembershipSchema).array())
  .and(type('0 <= unknown[] <= 20'))
  .configure({ ref: 'LaunchProfileMembershipList' })

export type LaunchProfileMembershipList = typeof LaunchProfileMembershipListSchema.infer

export const ListLaunchProfileMembersResponseSchema = type({
  'members?': type(LaunchProfileMembershipListSchema).and(
    type('unknown').describe('A list of members.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
}).configure({ ref: 'ListLaunchProfileMembersResponse' })

export type ListLaunchProfileMembersResponse = typeof ListLaunchProfileMembersResponseSchema.infer

export const LaunchProfileListSchema = type(LaunchProfileSchema)
  .array()
  .configure({ ref: 'LaunchProfileList' })

export type LaunchProfileList = typeof LaunchProfileListSchema.infer

export const ListLaunchProfilesResponseSchema = type({
  'launchProfiles?': type(LaunchProfileListSchema).and(
    type('unknown').describe('A collection of launch profiles.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
}).configure({ ref: 'ListLaunchProfilesResponse' })

export type ListLaunchProfilesResponse = typeof ListLaunchProfilesResponseSchema.infer

export const ListStreamingImagesResponseSchema = type({
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'streamingImages?': type(StreamingImageListSchema).and(
    type('unknown').describe('A collection of streaming images.'),
  ),
}).configure({ ref: 'ListStreamingImagesResponse' })

export type ListStreamingImagesResponse = typeof ListStreamingImagesResponseSchema.infer

export const StreamingSessionBackupListSchema = type(StreamingSessionBackupSchema)
  .array()
  .configure({ ref: 'StreamingSessionBackupList' })

export type StreamingSessionBackupList = typeof StreamingSessionBackupListSchema.infer

export const ListStreamingSessionBackupsResponseSchema = type({
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'streamingSessionBackups?': type(StreamingSessionBackupListSchema).and(
    type('unknown').describe('Information about the streaming session backups.'),
  ),
}).configure({ ref: 'ListStreamingSessionBackupsResponse' })

export type ListStreamingSessionBackupsResponse =
  typeof ListStreamingSessionBackupsResponseSchema.infer

export const StreamingSessionListSchema = type(StreamingSessionSchema)
  .array()
  .configure({ ref: 'StreamingSessionList' })

export type StreamingSessionList = typeof StreamingSessionListSchema.infer

export const ListStreamingSessionsResponseSchema = type({
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'sessions?': type(StreamingSessionListSchema).and(
    type('unknown').describe('A collection of streaming sessions.'),
  ),
}).configure({ ref: 'ListStreamingSessionsResponse' })

export type ListStreamingSessionsResponse = typeof ListStreamingSessionsResponseSchema.infer

export const StudioComponentListSchema = type(type(StudioComponentSchema).array())
  .and(type('0 <= unknown[] <= 50'))
  .configure({ ref: 'StudioComponentList' })

export type StudioComponentList = typeof StudioComponentListSchema.infer

export const ListStudioComponentsResponseSchema = type({
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'studioComponents?': type(StudioComponentListSchema).and(
    type('unknown').describe('A collection of studio components.'),
  ),
}).configure({ ref: 'ListStudioComponentsResponse' })

export type ListStudioComponentsResponse = typeof ListStudioComponentsResponseSchema.infer

export const StudioMembershipListSchema = type(type(StudioMembershipSchema).array())
  .and(type('0 <= unknown[] <= 20'))
  .configure({ ref: 'StudioMembershipList' })

export type StudioMembershipList = typeof StudioMembershipListSchema.infer

export const ListStudioMembersResponseSchema = type({
  'members?': type(StudioMembershipListSchema).and(
    type('unknown').describe('A list of admin members.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
}).configure({ ref: 'ListStudioMembersResponse' })

export type ListStudioMembersResponse = typeof ListStudioMembersResponseSchema.infer

export const StudioListSchema = type(StudioSchema).array().configure({ ref: 'StudioList' })

export type StudioList = typeof StudioListSchema.infer

export const ListStudiosResponseSchema = type({
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  studios: type(StudioListSchema).and(type('unknown').describe('A collection of studios.')),
}).configure({ ref: 'ListStudiosResponse' })

export type ListStudiosResponse = typeof ListStudiosResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A collection of labels, in the form of key-value pairs, that apply to this resource.',
    ),
  ),
}).configure({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const PutLaunchProfileMembersResponseSchema = type({}).configure({
  ref: 'PutLaunchProfileMembersResponse',
})

export type PutLaunchProfileMembersResponse = typeof PutLaunchProfileMembersResponseSchema.infer

export const NewLaunchProfileMemberSchema = type({
  persona: type(LaunchProfilePersonaSchema).and(type('unknown').describe('The persona.')),
  principalId: type(StringSchema).and(type('unknown').describe('The principal ID.')),
})
  .describe('A new member that is added to a launch profile.')
  .configure({ ref: 'NewLaunchProfileMember' })

export type NewLaunchProfileMember = typeof NewLaunchProfileMemberSchema.infer

export const PutStudioMembersResponseSchema = type({}).configure({
  ref: 'PutStudioMembersResponse',
})

export type PutStudioMembersResponse = typeof PutStudioMembersResponseSchema.infer

export const NewStudioMemberSchema = type({
  persona: type(StudioPersonaSchema).and(type('unknown').describe('The persona.')),
  principalId: type(StringSchema).and(type('unknown').describe('The principal ID.')),
})
  .describe("A new studio user's membership.")
  .configure({ ref: 'NewStudioMember' })

export type NewStudioMember = typeof NewStudioMemberSchema.infer

export const StartStreamingSessionResponseSchema = type({
  'session?': StreamingSessionSchema,
}).configure({ ref: 'StartStreamingSessionResponse' })

export type StartStreamingSessionResponse = typeof StartStreamingSessionResponseSchema.infer

export const StartStudioSSOConfigurationRepairResponseSchema = type({
  studio: type(StudioSchema).and(type('unknown').describe('Information about a studio.')),
}).configure({ ref: 'StartStudioSSOConfigurationRepairResponse' })

export type StartStudioSSOConfigurationRepairResponse =
  typeof StartStudioSSOConfigurationRepairResponseSchema.infer

export const StopStreamingSessionResponseSchema = type({
  'session?': StreamingSessionSchema,
}).configure({ ref: 'StopStreamingSessionResponse' })

export type StopStreamingSessionResponse = typeof StopStreamingSessionResponseSchema.infer

export const TagResourceResponseSchema = type({}).configure({ ref: 'TagResourceResponse' })

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({}).configure({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const UpdateLaunchProfileResponseSchema = type({
  'launchProfile?': type(LaunchProfileSchema).and(type('unknown').describe('The launch profile.')),
}).configure({ ref: 'UpdateLaunchProfileResponse' })

export type UpdateLaunchProfileResponse = typeof UpdateLaunchProfileResponseSchema.infer

export const UpdateLaunchProfileMemberResponseSchema = type({
  'member?': type(LaunchProfileMembershipSchema).and(
    type('unknown').describe('The updated member. '),
  ),
}).configure({ ref: 'UpdateLaunchProfileMemberResponse' })

export type UpdateLaunchProfileMemberResponse = typeof UpdateLaunchProfileMemberResponseSchema.infer

export const UpdateStreamingImageResponseSchema = type({
  'streamingImage?': StreamingImageSchema,
}).configure({ ref: 'UpdateStreamingImageResponse' })

export type UpdateStreamingImageResponse = typeof UpdateStreamingImageResponseSchema.infer

export const UpdateStudioResponseSchema = type({
  studio: type(StudioSchema).and(type('unknown').describe('Information about a studio.')),
}).configure({ ref: 'UpdateStudioResponse' })

export type UpdateStudioResponse = typeof UpdateStudioResponseSchema.infer

export const UpdateStudioComponentResponseSchema = type({
  'studioComponent?': type(StudioComponentSchema).and(
    type('unknown').describe('Information about the studio component.'),
  ),
}).configure({ ref: 'UpdateStudioComponentResponse' })

export type UpdateStudioComponentResponse = typeof UpdateStudioComponentResponseSchema.infer

export const ClientTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'ClientToken' })

export type ClientToken = typeof ClientTokenSchema.infer

export const AcceptEulasRequestSchema = type({
  'eulaIds?': type(EulaIdListSchema).and(type('unknown').describe('The EULA ID.')),
}).configure({ ref: 'AcceptEulasRequest' })

export type AcceptEulasRequest = typeof AcceptEulasRequestSchema.infer

export const StreamConfigurationCreateSchema = type({
  'automaticTerminationMode?': type(AutomaticTerminationModeSchema).and(
    type('unknown').describe(
      '<p>Indicates if a streaming session created from this launch profile should be terminated automatically or retained without termination after being in a <code>STOPPED</code> state.</p> <ul> <li> <p>When <code>ACTIVATED</code>, the streaming session is scheduled for termination after being in the <code>STOPPED</code> state for the time specified in <code>maxStoppedSessionLengthInMinutes</code>.</p> </li> <li> <p>When <code>DEACTIVATED</code>, the streaming session can remain in the <code>STOPPED</code> state indefinitely.</p> </li> </ul> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>. When allowed, the default value for this parameter is <code>DEACTIVATED</code>.</p>',
    ),
  ),
  clipboardMode: type(StreamingClipboardModeSchema).and(
    type('unknown').describe(
      'Allows or deactivates the use of the system clipboard to copy and paste between the streaming session and streaming client.',
    ),
  ),
  ec2InstanceTypes: type(StreamingInstanceTypeListSchema).and(
    type('unknown').describe(
      'The EC2 instance types that users can select from when launching a streaming session with this launch profile.',
    ),
  ),
  'maxSessionLengthInMinutes?': type(StreamConfigurationMaxSessionLengthInMinutesSchema).and(
    type('unknown').describe(
      'The length of time, in minutes, that a streaming session can be active before it is stopped or terminated. After this point, Nimble Studio automatically terminates or stops the session. The default length of time is 690 minutes, and the maximum length of time is 30 days.',
    ),
  ),
  'maxStoppedSessionLengthInMinutes?': type(
    StreamConfigurationMaxStoppedSessionLengthInMinutesSchema,
  ).and(
    type('unknown').describe(
      '<p>Integer that determines if you can start and stop your sessions and how long a session can stay in the <code>STOPPED</code> state. The default value is 0. The maximum value is 5760.</p> <p>This field is allowed only when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code> and <code>automaticTerminationMode</code> is <code>ACTIVATED</code>.</p> <p>If the value is set to 0, your sessions can’t be <code>STOPPED</code>. If you then call <code>StopStreamingSession</code>, the session fails. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be terminated (instead of <code>STOPPED</code>).</p> <p>If the value is set to a positive number, the session can be stopped. You can call <code>StopStreamingSession</code> to stop sessions in the <code>READY</code> state. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be stopped (instead of terminated).</p>',
    ),
  ),
  'sessionBackup?': type(StreamConfigurationSessionBackupSchema).and(
    type('unknown').describe(
      'Configures how streaming sessions are backed up when launched from this launch profile.',
    ),
  ),
  'sessionPersistenceMode?': type(SessionPersistenceModeSchema).and(
    type('unknown').describe(
      'Determine if a streaming session created from this launch profile can configure persistent storage. This means that <code>volumeConfiguration</code> and <code>automaticTerminationMode</code> are configured.',
    ),
  ),
  'sessionStorage?': type(StreamConfigurationSessionStorageSchema).and(
    type('unknown').describe(
      'The upload storage for a streaming workstation that is created using this launch profile.',
    ),
  ),
  streamingImageIds: type(StreamingImageIdListSchema).and(
    type('unknown').describe(
      'The streaming images that users can select from when launching a streaming session with this launch profile.',
    ),
  ),
  'volumeConfiguration?': type(VolumeConfigurationSchema).and(
    type('unknown').describe(
      '<p>Custom volume configuration for the root volumes that are attached to streaming sessions.</p> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>.</p>',
    ),
  ),
})
  .describe('Configuration for streaming workstations created using this launch profile.')
  .configure({ ref: 'StreamConfigurationCreate' })

export type StreamConfigurationCreate = typeof StreamConfigurationCreateSchema.infer

export const CreateLaunchProfileRequestSchema = type({
  'description?': type(LaunchProfileDescriptionSchema).and(
    type('unknown').describe('The description.'),
  ),
  ec2SubnetIds: type(EC2SubnetIdListSchema).and(
    type('unknown').describe(
      'Specifies the IDs of the EC2 subnets where streaming sessions will be accessible from. These subnets must support the specified instance types. ',
    ),
  ),
  launchProfileProtocolVersions: type(LaunchProfileProtocolVersionListSchema).and(
    type('unknown').describe(
      'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
    ),
  ),
  name: type(LaunchProfileNameSchema).and(
    type('unknown').describe('The name for the launch profile.'),
  ),
  streamConfiguration: type(StreamConfigurationCreateSchema).and(
    type('unknown').describe('A configuration for a streaming session.'),
  ),
  studioComponentIds: type(LaunchProfileStudioComponentIdListSchema).and(
    type('unknown').describe(
      'Unique identifiers for a collection of studio components that can be used with this launch profile.',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A collection of labels, in the form of key-value pairs, that apply to this resource.',
    ),
  ),
}).configure({ ref: 'CreateLaunchProfileRequest' })

export type CreateLaunchProfileRequest = typeof CreateLaunchProfileRequestSchema.infer

export const CreateStreamingImageRequestSchema = type({
  'description?': type(StreamingImageDescriptionSchema).and(
    type('unknown').describe('A human-readable description of the streaming image.'),
  ),
  ec2ImageId: type(EC2ImageIdSchema).and(
    type('unknown').describe(
      'The ID of an EC2 machine image with which to create this streaming image.',
    ),
  ),
  name: type(StreamingImageNameSchema).and(
    type('unknown').describe('A friendly name for a streaming image resource.'),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A collection of labels, in the form of key-value pairs, that apply to this resource.',
    ),
  ),
}).configure({ ref: 'CreateStreamingImageRequest' })

export type CreateStreamingImageRequest = typeof CreateStreamingImageRequestSchema.infer

export const CreateStreamingSessionRequestSchema = type({
  'ec2InstanceType?': type(StreamingInstanceTypeSchema).and(
    type('unknown').describe('The EC2 Instance type used for the streaming session.'),
  ),
  launchProfileId: type(StringSchema).and(
    type('unknown').describe(
      'The ID of the launch profile used to control access from the streaming session.',
    ),
  ),
  'ownedBy?': type(StringSchema).and(
    type('unknown').describe(
      'The user ID of the user that owns the streaming session. The user that owns the session will be logging into the session and interacting with the virtual workstation.',
    ),
  ),
  'streamingImageId?': type(StreamingImageIdSchema).and(
    type('unknown').describe('The ID of the streaming image.'),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A collection of labels, in the form of key-value pairs, that apply to this resource.',
    ),
  ),
}).configure({ ref: 'CreateStreamingSessionRequest' })

export type CreateStreamingSessionRequest = typeof CreateStreamingSessionRequestSchema.infer

export const StreamingSessionStreamExpirationInSecondsSchema = type(
  'number.integer >= 60 & number.integer <= 3600',
).configure({ ref: 'StreamingSessionStreamExpirationInSeconds' })

export type StreamingSessionStreamExpirationInSeconds =
  typeof StreamingSessionStreamExpirationInSecondsSchema.infer

export const CreateStreamingSessionStreamRequestSchema = type({
  'expirationInSeconds?': type(StreamingSessionStreamExpirationInSecondsSchema).and(
    type('unknown').describe('The expiration time in seconds.'),
  ),
}).configure({ ref: 'CreateStreamingSessionStreamRequest' })

export type CreateStreamingSessionStreamRequest =
  typeof CreateStreamingSessionStreamRequestSchema.infer

export const CreateStudioComponentRequestSchema = type({
  'configuration?': type(StudioComponentConfigurationSchema).and(
    type('unknown').describe('The configuration of the studio component, based on component type.'),
  ),
  'description?': type(StudioComponentDescriptionSchema).and(
    type('unknown').describe('The description.'),
  ),
  'ec2SecurityGroupIds?': type(StudioComponentSecurityGroupIdListSchema).and(
    type('unknown').describe(
      'The EC2 security groups that control access to the studio component.',
    ),
  ),
  'initializationScripts?': type(StudioComponentInitializationScriptListSchema).and(
    type('unknown').describe('Initialization scripts for studio components.'),
  ),
  name: type(StudioComponentNameSchema).and(
    type('unknown').describe('The name for the studio component.'),
  ),
  'runtimeRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'An IAM role attached to a Studio Component that gives the studio component access to Amazon Web Services resources at anytime while the instance is running. ',
    ),
  ),
  'scriptParameters?': type(StudioComponentScriptParameterKeyValueListSchema).and(
    type('unknown').describe('Parameters for the studio component scripts.'),
  ),
  'secureInitializationRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'An IAM role attached to Studio Component when the system initialization script runs which give the studio component access to Amazon Web Services resources when the system initialization script runs.',
    ),
  ),
  'subtype?': type(StudioComponentSubtypeSchema).and(
    type('unknown').describe('The specific subtype of a studio component.'),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A collection of labels, in the form of key-value pairs, that apply to this resource.',
    ),
  ),
  type: type(StudioComponentTypeSchema).and(
    type('unknown').describe('The type of the studio component.'),
  ),
}).configure({ ref: 'CreateStudioComponentRequest' })

export type CreateStudioComponentRequest = typeof CreateStudioComponentRequestSchema.infer

export const CreateStudioRequestSchema = type({
  adminRoleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The IAM role that studio admins will assume when logging in to the Nimble Studio portal.',
    ),
  ),
  displayName: type(StudioDisplayNameSchema).and(
    type('unknown').describe('A friendly name for the studio.'),
  ),
  'studioEncryptionConfiguration?': type(StudioEncryptionConfigurationSchema).and(
    type('unknown').describe('The studio encryption configuration.'),
  ),
  studioName: type(StudioNameSchema).and(
    type('unknown').describe(
      'The studio name that is used in the URL of the Nimble Studio portal when accessed by Nimble Studio users.',
    ),
  ),
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A collection of labels, in the form of key-value pairs, that apply to this resource.',
    ),
  ),
  userRoleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The IAM role that studio users will assume when logging in to the Nimble Studio portal.',
    ),
  ),
}).configure({ ref: 'CreateStudioRequest' })

export type CreateStudioRequest = typeof CreateStudioRequestSchema.infer

export const DeleteLaunchProfileMemberRequestSchema = type({}).configure({
  ref: 'DeleteLaunchProfileMemberRequest',
})

export type DeleteLaunchProfileMemberRequest = typeof DeleteLaunchProfileMemberRequestSchema.infer

export const DeleteLaunchProfileRequestSchema = type({}).configure({
  ref: 'DeleteLaunchProfileRequest',
})

export type DeleteLaunchProfileRequest = typeof DeleteLaunchProfileRequestSchema.infer

export const DeleteStreamingImageRequestSchema = type({}).configure({
  ref: 'DeleteStreamingImageRequest',
})

export type DeleteStreamingImageRequest = typeof DeleteStreamingImageRequestSchema.infer

export const DeleteStreamingSessionRequestSchema = type({}).configure({
  ref: 'DeleteStreamingSessionRequest',
})

export type DeleteStreamingSessionRequest = typeof DeleteStreamingSessionRequestSchema.infer

export const DeleteStudioComponentRequestSchema = type({}).configure({
  ref: 'DeleteStudioComponentRequest',
})

export type DeleteStudioComponentRequest = typeof DeleteStudioComponentRequestSchema.infer

export const DeleteStudioMemberRequestSchema = type({}).configure({
  ref: 'DeleteStudioMemberRequest',
})

export type DeleteStudioMemberRequest = typeof DeleteStudioMemberRequestSchema.infer

export const DeleteStudioRequestSchema = type({}).configure({ ref: 'DeleteStudioRequest' })

export type DeleteStudioRequest = typeof DeleteStudioRequestSchema.infer

export const GetEulaRequestSchema = type({}).configure({ ref: 'GetEulaRequest' })

export type GetEulaRequest = typeof GetEulaRequestSchema.infer

export const GetLaunchProfileDetailsRequestSchema = type({}).configure({
  ref: 'GetLaunchProfileDetailsRequest',
})

export type GetLaunchProfileDetailsRequest = typeof GetLaunchProfileDetailsRequestSchema.infer

export const StringListSchema = type(StringSchema).array().configure({ ref: 'StringList' })

export type StringList = typeof StringListSchema.infer

export const GetLaunchProfileInitializationRequestSchema = type({}).configure({
  ref: 'GetLaunchProfileInitializationRequest',
})

export type GetLaunchProfileInitializationRequest =
  typeof GetLaunchProfileInitializationRequestSchema.infer

export const GetLaunchProfileMemberRequestSchema = type({}).configure({
  ref: 'GetLaunchProfileMemberRequest',
})

export type GetLaunchProfileMemberRequest = typeof GetLaunchProfileMemberRequestSchema.infer

export const GetLaunchProfileRequestSchema = type({}).configure({ ref: 'GetLaunchProfileRequest' })

export type GetLaunchProfileRequest = typeof GetLaunchProfileRequestSchema.infer

export const GetStreamingImageRequestSchema = type({}).configure({
  ref: 'GetStreamingImageRequest',
})

export type GetStreamingImageRequest = typeof GetStreamingImageRequestSchema.infer

export const GetStreamingSessionBackupRequestSchema = type({}).configure({
  ref: 'GetStreamingSessionBackupRequest',
})

export type GetStreamingSessionBackupRequest = typeof GetStreamingSessionBackupRequestSchema.infer

export const GetStreamingSessionRequestSchema = type({}).configure({
  ref: 'GetStreamingSessionRequest',
})

export type GetStreamingSessionRequest = typeof GetStreamingSessionRequestSchema.infer

export const GetStreamingSessionStreamRequestSchema = type({}).configure({
  ref: 'GetStreamingSessionStreamRequest',
})

export type GetStreamingSessionStreamRequest = typeof GetStreamingSessionStreamRequestSchema.infer

export const GetStudioComponentRequestSchema = type({}).configure({
  ref: 'GetStudioComponentRequest',
})

export type GetStudioComponentRequest = typeof GetStudioComponentRequestSchema.infer

export const GetStudioMemberRequestSchema = type({}).configure({ ref: 'GetStudioMemberRequest' })

export type GetStudioMemberRequest = typeof GetStudioMemberRequestSchema.infer

export const GetStudioRequestSchema = type({}).configure({ ref: 'GetStudioRequest' })

export type GetStudioRequest = typeof GetStudioRequestSchema.infer

export const LaunchProfileStateListSchema = type(LaunchProfileStateSchema)
  .array()
  .configure({ ref: 'LaunchProfileStateList' })

export type LaunchProfileStateList = typeof LaunchProfileStateListSchema.infer

export const ListEulaAcceptancesRequestSchema = type({}).configure({
  ref: 'ListEulaAcceptancesRequest',
})

export type ListEulaAcceptancesRequest = typeof ListEulaAcceptancesRequestSchema.infer

export const ListEulasRequestSchema = type({}).configure({ ref: 'ListEulasRequest' })

export type ListEulasRequest = typeof ListEulasRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100').configure({
  ref: 'MaxResults',
})

export type MaxResults = typeof MaxResultsSchema.infer

export const ListLaunchProfileMembersRequestSchema = type({}).configure({
  ref: 'ListLaunchProfileMembersRequest',
})

export type ListLaunchProfileMembersRequest = typeof ListLaunchProfileMembersRequestSchema.infer

export const ListLaunchProfilesRequestSchema = type({}).configure({
  ref: 'ListLaunchProfilesRequest',
})

export type ListLaunchProfilesRequest = typeof ListLaunchProfilesRequestSchema.infer

export const ListStreamingImagesRequestSchema = type({}).configure({
  ref: 'ListStreamingImagesRequest',
})

export type ListStreamingImagesRequest = typeof ListStreamingImagesRequestSchema.infer

export const ListStreamingSessionBackupsRequestSchema = type({}).configure({
  ref: 'ListStreamingSessionBackupsRequest',
})

export type ListStreamingSessionBackupsRequest =
  typeof ListStreamingSessionBackupsRequestSchema.infer

export const ListStreamingSessionsRequestSchema = type({}).configure({
  ref: 'ListStreamingSessionsRequest',
})

export type ListStreamingSessionsRequest = typeof ListStreamingSessionsRequestSchema.infer

export const StudioComponentStateListSchema = type(StudioComponentStateSchema)
  .array()
  .configure({ ref: 'StudioComponentStateList' })

export type StudioComponentStateList = typeof StudioComponentStateListSchema.infer

export const StudioComponentTypeListSchema = type(StudioComponentTypeSchema)
  .array()
  .configure({ ref: 'StudioComponentTypeList' })

export type StudioComponentTypeList = typeof StudioComponentTypeListSchema.infer

export const ListStudioComponentsRequestSchema = type({}).configure({
  ref: 'ListStudioComponentsRequest',
})

export type ListStudioComponentsRequest = typeof ListStudioComponentsRequestSchema.infer

export const ListStudioMembersRequestSchema = type({}).configure({
  ref: 'ListStudioMembersRequest',
})

export type ListStudioMembersRequest = typeof ListStudioMembersRequestSchema.infer

export const ListStudiosRequestSchema = type({}).configure({ ref: 'ListStudiosRequest' })

export type ListStudiosRequest = typeof ListStudiosRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({}).configure({
  ref: 'ListTagsForResourceRequest',
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const NewLaunchProfileMemberListSchema = type(type(NewLaunchProfileMemberSchema).array())
  .and(type('1 <= unknown[] <= 20'))
  .configure({ ref: 'NewLaunchProfileMemberList' })

export type NewLaunchProfileMemberList = typeof NewLaunchProfileMemberListSchema.infer

export const NewStudioMemberListSchema = type(type(NewStudioMemberSchema).array())
  .and(type('1 <= unknown[] <= 20'))
  .configure({ ref: 'NewStudioMemberList' })

export type NewStudioMemberList = typeof NewStudioMemberListSchema.infer

export const PutLaunchProfileMembersRequestSchema = type({
  identityStoreId: type(StringSchema).and(
    type('unknown').describe('The ID of the identity store.'),
  ),
  members: type(NewLaunchProfileMemberListSchema).and(
    type('unknown').describe('A list of members.'),
  ),
}).configure({ ref: 'PutLaunchProfileMembersRequest' })

export type PutLaunchProfileMembersRequest = typeof PutLaunchProfileMembersRequestSchema.infer

export const PutStudioMembersRequestSchema = type({
  identityStoreId: type(StringSchema).and(
    type('unknown').describe('The ID of the identity store.'),
  ),
  members: type(NewStudioMemberListSchema).and(type('unknown').describe('A list of members.')),
}).configure({ ref: 'PutStudioMembersRequest' })

export type PutStudioMembersRequest = typeof PutStudioMembersRequestSchema.infer

export const StartStreamingSessionRequestSchema = type({
  'backupId?': type(StringSchema).and(type('unknown').describe('The ID of the backup.')),
}).configure({ ref: 'StartStreamingSessionRequest' })

export type StartStreamingSessionRequest = typeof StartStreamingSessionRequestSchema.infer

export const StartStudioSSOConfigurationRepairRequestSchema = type({}).configure({
  ref: 'StartStudioSSOConfigurationRepairRequest',
})

export type StartStudioSSOConfigurationRepairRequest =
  typeof StartStudioSSOConfigurationRepairRequestSchema.infer

export const StopStreamingSessionRequestSchema = type({
  'volumeRetentionMode?': type(VolumeRetentionModeSchema).and(
    type('unknown').describe(
      'Adds additional instructions to a streaming session stop action to either retain the EBS volumes or delete the EBS volumes.',
    ),
  ),
}).configure({ ref: 'StopStreamingSessionRequest' })

export type StopStreamingSessionRequest = typeof StopStreamingSessionRequestSchema.infer

export const TagResourceRequestSchema = type({
  'tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A collection of labels, in the form of key-value pairs, that apply to this resource.',
    ),
  ),
}).configure({ ref: 'TagResourceRequest' })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({}).configure({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateLaunchProfileMemberRequestSchema = type({
  persona: type(LaunchProfilePersonaSchema).and(type('unknown').describe('The persona.')),
}).configure({ ref: 'UpdateLaunchProfileMemberRequest' })

export type UpdateLaunchProfileMemberRequest = typeof UpdateLaunchProfileMemberRequestSchema.infer

export const UpdateLaunchProfileRequestSchema = type({
  'description?': type(LaunchProfileDescriptionSchema).and(
    type('unknown').describe('The description.'),
  ),
  'launchProfileProtocolVersions?': type(LaunchProfileProtocolVersionListSchema).and(
    type('unknown').describe(
      'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
    ),
  ),
  'name?': type(LaunchProfileNameSchema).and(
    type('unknown').describe('The name for the launch profile.'),
  ),
  'streamConfiguration?': type(StreamConfigurationCreateSchema).and(
    type('unknown').describe('A configuration for a streaming session.'),
  ),
  'studioComponentIds?': type(LaunchProfileStudioComponentIdListSchema).and(
    type('unknown').describe(
      'Unique identifiers for a collection of studio components that can be used with this launch profile.',
    ),
  ),
}).configure({ ref: 'UpdateLaunchProfileRequest' })

export type UpdateLaunchProfileRequest = typeof UpdateLaunchProfileRequestSchema.infer

export const UpdateStreamingImageRequestSchema = type({
  'description?': type(StreamingImageDescriptionSchema).and(
    type('unknown').describe('The description.'),
  ),
  'name?': type(StreamingImageNameSchema).and(
    type('unknown').describe('The name for the streaming image.'),
  ),
}).configure({ ref: 'UpdateStreamingImageRequest' })

export type UpdateStreamingImageRequest = typeof UpdateStreamingImageRequestSchema.infer

export const UpdateStudioComponentRequestSchema = type({
  'configuration?': type(StudioComponentConfigurationSchema).and(
    type('unknown').describe('The configuration of the studio component, based on component type.'),
  ),
  'description?': type(StudioComponentDescriptionSchema).and(
    type('unknown').describe('The description.'),
  ),
  'ec2SecurityGroupIds?': type(StudioComponentSecurityGroupIdListSchema).and(
    type('unknown').describe(
      'The EC2 security groups that control access to the studio component.',
    ),
  ),
  'initializationScripts?': type(StudioComponentInitializationScriptListSchema).and(
    type('unknown').describe('Initialization scripts for studio components.'),
  ),
  'name?': type(StudioComponentNameSchema).and(
    type('unknown').describe('The name for the studio component.'),
  ),
  'runtimeRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'An IAM role attached to a Studio Component that gives the studio component access to Amazon Web Services resources at anytime while the instance is running. ',
    ),
  ),
  'scriptParameters?': type(StudioComponentScriptParameterKeyValueListSchema).and(
    type('unknown').describe('Parameters for the studio component scripts.'),
  ),
  'secureInitializationRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'An IAM role attached to Studio Component when the system initialization script runs which give the studio component access to Amazon Web Services resources when the system initialization script runs.',
    ),
  ),
  'subtype?': type(StudioComponentSubtypeSchema).and(
    type('unknown').describe('The specific subtype of a studio component.'),
  ),
  'type?': type(StudioComponentTypeSchema).and(
    type('unknown').describe('The type of the studio component.'),
  ),
}).configure({ ref: 'UpdateStudioComponentRequest' })

export type UpdateStudioComponentRequest = typeof UpdateStudioComponentRequestSchema.infer

export const UpdateStudioRequestSchema = type({
  'adminRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The IAM role that Studio Admins will assume when logging in to the Nimble Studio portal.',
    ),
  ),
  'displayName?': type(StudioDisplayNameSchema).and(
    type('unknown').describe('A friendly name for the studio.'),
  ),
  'userRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The IAM role that Studio Users will assume when logging in to the Nimble Studio portal.',
    ),
  ),
}).configure({ ref: 'UpdateStudioRequest' })

export type UpdateStudioRequest = typeof UpdateStudioRequestSchema.infer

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
