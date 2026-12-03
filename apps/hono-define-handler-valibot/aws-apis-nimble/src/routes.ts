import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const EulaAcceptanceIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]*$/), v.minCodePoints(0), v.maxCodePoints(22)),
  v.description('The EULA acceptance ID.'),
)

export type EulaAcceptanceId = v.InferOutput<typeof EulaAcceptanceIdSchema>

export const EulaIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]*$/), v.minCodePoints(0), v.maxCodePoints(22)),
  v.description('Represents a EULA resource.'),
)

export type EulaId = v.InferOutput<typeof EulaIdSchema>

export const EulaAcceptanceSchema = v.pipe(
  v.partial(
    v.object({
      acceptedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The ISO timestamp in seconds for when the EULA was accepted.'),
        ),
      ]),
      acceptedBy: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the person who accepted the EULA.')),
      ]),
      accepteeId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the acceptee.')),
      ]),
      eulaAcceptanceId: v.intersect([
        EulaAcceptanceIdSchema,
        v.pipe(v.any(), v.description('The EULA acceptance ID.')),
      ]),
      eulaId: v.intersect([EulaIdSchema, v.pipe(v.any(), v.description('The EULA ID.'))]),
    }),
  ),
  v.description('The acceptance of a EULA, required to use Amazon-provided streaming images.'),
)

export type EulaAcceptance = v.InferOutput<typeof EulaAcceptanceSchema>

export const EulaAcceptanceListSchema = v.array(EulaAcceptanceSchema)

export type EulaAcceptanceList = v.InferOutput<typeof EulaAcceptanceListSchema>

export const AcceptEulasResponseSchema = v.partial(
  v.object({
    eulaAcceptances: v.intersect([
      EulaAcceptanceListSchema,
      v.pipe(v.any(), v.description('A collection of EULA acceptances.')),
    ]),
  }),
)

export type AcceptEulasResponse = v.InferOutput<typeof AcceptEulasResponseSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const InternalServerErrorExceptionSchema = v.any()

export type InternalServerErrorException = v.InferOutput<typeof InternalServerErrorExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const LaunchProfileDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.description('A human-readable description of the launch profile.'),
)

export type LaunchProfileDescription = v.InferOutput<typeof LaunchProfileDescriptionSchema>

export const EC2SubnetIdSchema = v.string()

export type EC2SubnetId = v.InferOutput<typeof EC2SubnetIdSchema>

export const EC2SubnetIdListSchema = v.pipe(
  v.array(EC2SubnetIdSchema),
  v.minLength(0),
  v.maxLength(6),
)

export type EC2SubnetIdList = v.InferOutput<typeof EC2SubnetIdListSchema>

export const LaunchProfileIdSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9-_]*$/),
  v.minCodePoints(0),
  v.maxCodePoints(22),
)

export type LaunchProfileId = v.InferOutput<typeof LaunchProfileIdSchema>

export const LaunchProfileProtocolVersionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^2021\-03\-31$/), v.minCodePoints(0), v.maxCodePoints(10)),
  v.description(
    'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
  ),
)

export type LaunchProfileProtocolVersion = v.InferOutput<typeof LaunchProfileProtocolVersionSchema>

export const LaunchProfileProtocolVersionListSchema = v.array(LaunchProfileProtocolVersionSchema)

export type LaunchProfileProtocolVersionList = v.InferOutput<
  typeof LaunchProfileProtocolVersionListSchema
>

export const LaunchProfileNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type LaunchProfileName = v.InferOutput<typeof LaunchProfileNameSchema>

export const LaunchProfileStateSchema = v.picklist([
  'CREATE_IN_PROGRESS',
  'READY',
  'UPDATE_IN_PROGRESS',
  'DELETE_IN_PROGRESS',
  'DELETED',
  'DELETE_FAILED',
  'CREATE_FAILED',
  'UPDATE_FAILED',
])

export type LaunchProfileState = v.InferOutput<typeof LaunchProfileStateSchema>

export const LaunchProfileStatusCodeSchema = v.picklist([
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
])

export type LaunchProfileStatusCode = v.InferOutput<typeof LaunchProfileStatusCodeSchema>

export const AutomaticTerminationModeSchema = v.picklist(['DEACTIVATED', 'ACTIVATED'])

export type AutomaticTerminationMode = v.InferOutput<typeof AutomaticTerminationModeSchema>

export const StreamingClipboardModeSchema = v.picklist(['ENABLED', 'DISABLED'])

export type StreamingClipboardMode = v.InferOutput<typeof StreamingClipboardModeSchema>

export const StreamingInstanceTypeSchema = v.picklist([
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
])

export type StreamingInstanceType = v.InferOutput<typeof StreamingInstanceTypeSchema>

export const StreamingInstanceTypeListSchema = v.pipe(
  v.pipe(v.array(StreamingInstanceTypeSchema), v.minLength(1), v.maxLength(30)),
  v.description(
    'The EC2 instance types that users can select from when launching a streaming session with this launch profile.',
  ),
)

export type StreamingInstanceTypeList = v.InferOutput<typeof StreamingInstanceTypeListSchema>

export const StreamConfigurationMaxSessionLengthInMinutesSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(43200),
)

export type StreamConfigurationMaxSessionLengthInMinutes = v.InferOutput<
  typeof StreamConfigurationMaxSessionLengthInMinutesSchema
>

export const StreamConfigurationMaxStoppedSessionLengthInMinutesSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(5760),
)

export type StreamConfigurationMaxStoppedSessionLengthInMinutes = v.InferOutput<
  typeof StreamConfigurationMaxStoppedSessionLengthInMinutesSchema
>

export const StreamConfigurationMaxBackupsToRetainSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(10),
)

export type StreamConfigurationMaxBackupsToRetain = v.InferOutput<
  typeof StreamConfigurationMaxBackupsToRetainSchema
>

export const SessionBackupModeSchema = v.picklist(['AUTOMATIC', 'DEACTIVATED'])

export type SessionBackupMode = v.InferOutput<typeof SessionBackupModeSchema>

export const StreamConfigurationSessionBackupSchema = v.pipe(
  v.partial(
    v.object({
      maxBackupsToRetain: v.intersect([
        StreamConfigurationMaxBackupsToRetainSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of backups that each streaming session created from this launch profile can have.',
          ),
        ),
      ]),
      mode: v.intersect([
        SessionBackupModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies how artists sessions are backed up.</p> <p>Configures backups for streaming sessions launched with this launch profile. The default value is <code>DEACTIVATED</code>, which means that backups are deactivated. To allow backups, set this value to <code>AUTOMATIC</code>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Configures how streaming sessions are backed up when launched from this launch profile.',
  ),
)

export type StreamConfigurationSessionBackup = v.InferOutput<
  typeof StreamConfigurationSessionBackupSchema
>

export const SessionPersistenceModeSchema = v.picklist(['DEACTIVATED', 'ACTIVATED'])

export type SessionPersistenceMode = v.InferOutput<typeof SessionPersistenceModeSchema>

export const StreamingSessionStorageModeSchema = v.literal('UPLOAD')

export type StreamingSessionStorageMode = v.InferOutput<typeof StreamingSessionStorageModeSchema>

export const StreamingSessionStorageModeListSchema = v.pipe(
  v.array(StreamingSessionStorageModeSchema),
  v.minLength(1),
)

export type StreamingSessionStorageModeList = v.InferOutput<
  typeof StreamingSessionStorageModeListSchema
>

export const StreamingSessionStorageRootPathLinuxSchema = v.pipe(
  v.string(),
  v.regex(/^(\$HOME|\/)[\/]?([A-Za-z0-9-_]+\/)*([A-Za-z0-9_-]+)$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type StreamingSessionStorageRootPathLinux = v.InferOutput<
  typeof StreamingSessionStorageRootPathLinuxSchema
>

export const StreamingSessionStorageRootPathWindowsSchema = v.pipe(
  v.string(),
  v.regex(/^((\%HOMEPATH\%)|[a-zA-Z]:)[\\/](?:[a-zA-Z0-9_-]+[\\/])*[a-zA-Z0-9_-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type StreamingSessionStorageRootPathWindows = v.InferOutput<
  typeof StreamingSessionStorageRootPathWindowsSchema
>

export const StreamingSessionStorageRootSchema = v.pipe(
  v.partial(
    v.object({
      linux: v.intersect([
        StreamingSessionStorageRootPathLinuxSchema,
        v.pipe(
          v.any(),
          v.description('The folder path in Linux workstations where files are uploaded.'),
        ),
      ]),
      windows: v.intersect([
        StreamingSessionStorageRootPathWindowsSchema,
        v.pipe(
          v.any(),
          v.description('The folder path in Windows workstations where files are uploaded.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The upload storage root location (folder) on streaming workstations where files are uploaded.',
  ),
)

export type StreamingSessionStorageRoot = v.InferOutput<typeof StreamingSessionStorageRootSchema>

export const StreamConfigurationSessionStorageSchema = v.pipe(
  v.object({
    mode: v.intersect([
      StreamingSessionStorageModeListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Allows artists to upload files to their workstations. The only valid option is <code>UPLOAD</code>.',
        ),
      ),
    ]),
    root: v.optional(
      v.intersect([
        StreamingSessionStorageRootSchema,
        v.pipe(
          v.any(),
          v.description('The configuration for the upload storage root of the streaming session.'),
        ),
      ]),
    ),
  }),
  v.description('The configuration for a streaming session’s upload storage.'),
)

export type StreamConfigurationSessionStorage = v.InferOutput<
  typeof StreamConfigurationSessionStorageSchema
>

export const StreamingImageIdSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9-_]*$/),
  v.minCodePoints(0),
  v.maxCodePoints(22),
)

export type StreamingImageId = v.InferOutput<typeof StreamingImageIdSchema>

export const StreamingImageIdListSchema = v.pipe(
  v.pipe(v.array(StreamingImageIdSchema), v.minLength(1), v.maxLength(20)),
  v.description(
    'A list of streaming image IDs that users can select from when launching a streaming session with this launch profile.',
  ),
)

export type StreamingImageIdList = v.InferOutput<typeof StreamingImageIdListSchema>

export const VolumeIopsSchema = v.pipe(v.number(), v.integer(), v.minValue(3000), v.maxValue(16000))

export type VolumeIops = v.InferOutput<typeof VolumeIopsSchema>

export const VolumeSizeInGiBSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(100),
  v.maxValue(16000),
)

export type VolumeSizeInGiB = v.InferOutput<typeof VolumeSizeInGiBSchema>

export const VolumeThroughputInMiBsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(125),
  v.maxValue(1000),
)

export type VolumeThroughputInMiBs = v.InferOutput<typeof VolumeThroughputInMiBsSchema>

export const VolumeConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      iops: v.intersect([
        VolumeIopsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of I/O operations per second for the root volume that is attached to streaming session.',
          ),
        ),
      ]),
      size: v.intersect([
        VolumeSizeInGiBSchema,
        v.pipe(
          v.any(),
          v.description(
            'The size of the root volume that is attached to the streaming session. The root volume size is measured in GiBs.',
          ),
        ),
      ]),
      throughput: v.intersect([
        VolumeThroughputInMiBsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The throughput to provision for the root volume that is attached to the streaming session. The throughput is measured in MiB/s.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Custom volume configuration for the root volumes that are attached to streaming sessions.</p> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>.</p>',
  ),
)

export type VolumeConfiguration = v.InferOutput<typeof VolumeConfigurationSchema>

export const StreamConfigurationSchema = v.pipe(
  v.object({
    automaticTerminationMode: v.optional(
      v.intersect([
        AutomaticTerminationModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates if a streaming session created from this launch profile should be terminated automatically or retained without termination after being in a <code>STOPPED</code> state.</p> <ul> <li> <p>When <code>ACTIVATED</code>, the streaming session is scheduled for termination after being in the <code>STOPPED</code> state for the time specified in <code>maxStoppedSessionLengthInMinutes</code>.</p> </li> <li> <p>When <code>DEACTIVATED</code>, the streaming session can remain in the <code>STOPPED</code> state indefinitely.</p> </li> </ul> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>. When allowed, the default value for this parameter is <code>DEACTIVATED</code>.</p>',
          ),
        ),
      ]),
    ),
    clipboardMode: v.intersect([
      StreamingClipboardModeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Allows or deactivates the use of the system clipboard to copy and paste between the streaming session and streaming client.',
        ),
      ),
    ]),
    ec2InstanceTypes: v.intersect([
      StreamingInstanceTypeListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The EC2 instance types that users can select from when launching a streaming session with this launch profile.',
        ),
      ),
    ]),
    maxSessionLengthInMinutes: v.optional(
      v.intersect([
        StreamConfigurationMaxSessionLengthInMinutesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The length of time, in minutes, that a streaming session can be active before it is stopped or terminated. After this point, Nimble Studio automatically terminates or stops the session. The default length of time is 690 minutes, and the maximum length of time is 30 days.',
          ),
        ),
      ]),
    ),
    maxStoppedSessionLengthInMinutes: v.optional(
      v.intersect([
        StreamConfigurationMaxStoppedSessionLengthInMinutesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Integer that determines if you can start and stop your sessions and how long a session can stay in the <code>STOPPED</code> state. The default value is 0. The maximum value is 5760.</p> <p>This field is allowed only when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code> and <code>automaticTerminationMode</code> is <code>ACTIVATED</code>.</p> <p>If the value is set to 0, your sessions can’t be <code>STOPPED</code>. If you then call <code>StopStreamingSession</code>, the session fails. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be terminated (instead of <code>STOPPED</code>).</p> <p>If the value is set to a positive number, the session can be stopped. You can call <code>StopStreamingSession</code> to stop sessions in the <code>READY</code> state. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be stopped (instead of terminated).</p>',
          ),
        ),
      ]),
    ),
    sessionBackup: v.optional(
      v.intersect([
        StreamConfigurationSessionBackupSchema,
        v.pipe(v.any(), v.description('Information about the streaming session backup.')),
      ]),
    ),
    sessionPersistenceMode: v.optional(
      v.intersect([
        SessionPersistenceModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determine if a streaming session created from this launch profile can configure persistent storage. This means that <code>volumeConfiguration</code> and <code>automaticTerminationMode</code> are configured.',
          ),
        ),
      ]),
    ),
    sessionStorage: v.optional(
      v.intersect([
        StreamConfigurationSessionStorageSchema,
        v.pipe(v.any(), v.description('The upload storage for a streaming session.')),
      ]),
    ),
    streamingImageIds: v.intersect([
      StreamingImageIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The streaming images that users can select from when launching a streaming session with this launch profile.',
        ),
      ),
    ]),
    volumeConfiguration: v.optional(
      v.intersect([
        VolumeConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Custom volume configuration for the root volumes that are attached to streaming sessions.</p> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('A configuration for a streaming session.'),
)

export type StreamConfiguration = v.InferOutput<typeof StreamConfigurationSchema>

export const LaunchProfileStudioComponentIdListSchema = v.pipe(
  v.array(StringSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type LaunchProfileStudioComponentIdList = v.InferOutput<
  typeof LaunchProfileStudioComponentIdListSchema
>

export const TagsSchema = v.record(v.string(), StringSchema)

export type Tags = v.InferOutput<typeof TagsSchema>

export const LaunchProfileValidationStateSchema = v.picklist([
  'VALIDATION_NOT_STARTED',
  'VALIDATION_IN_PROGRESS',
  'VALIDATION_SUCCESS',
  'VALIDATION_FAILED',
  'VALIDATION_FAILED_INTERNAL_SERVER_ERROR',
])

export type LaunchProfileValidationState = v.InferOutput<typeof LaunchProfileValidationStateSchema>

export const LaunchProfileValidationStatusCodeSchema = v.picklist([
  'VALIDATION_NOT_STARTED',
  'VALIDATION_IN_PROGRESS',
  'VALIDATION_SUCCESS',
  'VALIDATION_FAILED_INVALID_SUBNET_ROUTE_TABLE_ASSOCIATION',
  'VALIDATION_FAILED_SUBNET_NOT_FOUND',
  'VALIDATION_FAILED_INVALID_SECURITY_GROUP_ASSOCIATION',
  'VALIDATION_FAILED_INVALID_ACTIVE_DIRECTORY',
  'VALIDATION_FAILED_UNAUTHORIZED',
  'VALIDATION_FAILED_INTERNAL_SERVER_ERROR',
])

export type LaunchProfileValidationStatusCode = v.InferOutput<
  typeof LaunchProfileValidationStatusCodeSchema
>

export const LaunchProfileValidationStatusMessageSchema = v.string()

export type LaunchProfileValidationStatusMessage = v.InferOutput<
  typeof LaunchProfileValidationStatusMessageSchema
>

export const LaunchProfileValidationTypeSchema = v.picklist([
  'VALIDATE_ACTIVE_DIRECTORY_STUDIO_COMPONENT',
  'VALIDATE_SUBNET_ASSOCIATION',
  'VALIDATE_NETWORK_ACL_ASSOCIATION',
  'VALIDATE_SECURITY_GROUP_ASSOCIATION',
])

export type LaunchProfileValidationType = v.InferOutput<typeof LaunchProfileValidationTypeSchema>

export const ValidationResultSchema = v.pipe(
  v.object({
    state: v.intersect([
      LaunchProfileValidationStateSchema,
      v.pipe(v.any(), v.description('The current state.')),
    ]),
    statusCode: v.intersect([
      LaunchProfileValidationStatusCodeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status code. This will contain the failure reason if the state is <code>VALIDATION_FAILED</code>.',
        ),
      ),
    ]),
    statusMessage: v.intersect([
      LaunchProfileValidationStatusMessageSchema,
      v.pipe(v.any(), v.description('The status message for the validation result.')),
    ]),
    type: v.intersect([
      LaunchProfileValidationTypeSchema,
      v.pipe(v.any(), v.description('The type of the validation result.')),
    ]),
  }),
  v.description('The launch profile validation result.'),
)

export type ValidationResult = v.InferOutput<typeof ValidationResultSchema>

export const ValidationResultsSchema = v.array(ValidationResultSchema)

export type ValidationResults = v.InferOutput<typeof ValidationResultsSchema>

export const LaunchProfileSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) that is assigned to a studio resource and uniquely identifies it. ARNs are unique across all Regions.',
          ),
        ),
      ]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The ISO timestamp in seconds for when the resource was created.'),
        ),
      ]),
      createdBy: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The user ID of the user that created the launch profile.')),
      ]),
      description: v.intersect([
        LaunchProfileDescriptionSchema,
        v.pipe(v.any(), v.description('A human-readable description of the launch profile.')),
      ]),
      ec2SubnetIds: v.intersect([
        EC2SubnetIdListSchema,
        v.pipe(v.any(), v.description('Unique identifiers for a collection of EC2 subnets.')),
      ]),
      launchProfileId: v.intersect([
        LaunchProfileIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the launch profile used to control access from the streaming session.',
          ),
        ),
      ]),
      launchProfileProtocolVersions: v.intersect([
        LaunchProfileProtocolVersionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
          ),
        ),
      ]),
      name: v.intersect([
        LaunchProfileNameSchema,
        v.pipe(v.any(), v.description('A friendly name for the launch profile.')),
      ]),
      state: v.intersect([
        LaunchProfileStateSchema,
        v.pipe(v.any(), v.description('The current state.')),
      ]),
      statusCode: v.intersect([
        LaunchProfileStatusCodeSchema,
        v.pipe(v.any(), v.description('The status code.')),
      ]),
      statusMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status message for the launch profile.')),
      ]),
      streamConfiguration: v.intersect([
        StreamConfigurationSchema,
        v.pipe(v.any(), v.description('A configuration for a streaming session.')),
      ]),
      studioComponentIds: v.intersect([
        LaunchProfileStudioComponentIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unique identifiers for a collection of studio components that can be used with this launch profile.',
          ),
        ),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
          ),
        ),
      ]),
      updatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The ISO timestamp in seconds for when the resource was updated.'),
        ),
      ]),
      updatedBy: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The user ID of the user that most recently updated the resource.'),
        ),
      ]),
      validationResults: v.intersect([
        ValidationResultsSchema,
        v.pipe(v.any(), v.description('The list of the latest validation results.')),
      ]),
    }),
  ),
  v.description(
    '<p>A launch profile controls your artist workforce’s access to studio components, like compute farms, shared file systems, managed file systems, and license server configurations, as well as instance types and Amazon Machine Images (AMIs). </p> <p>Studio administrators create launch profiles in the Nimble Studio console. Artists can use their launch profiles to launch an instance from the Nimble Studio portal. Each user’s launch profile defines how they can launch a streaming session. By default, studio admins can use all launch profiles.</p>',
  ),
)

export type LaunchProfile = v.InferOutput<typeof LaunchProfileSchema>

export const CreateLaunchProfileResponseSchema = v.partial(
  v.object({
    launchProfile: v.intersect([
      LaunchProfileSchema,
      v.pipe(v.any(), v.description('The launch profile.')),
    ]),
  }),
)

export type CreateLaunchProfileResponse = v.InferOutput<typeof CreateLaunchProfileResponseSchema>

export const StreamingImageDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.description('The description.'),
)

export type StreamingImageDescription = v.InferOutput<typeof StreamingImageDescriptionSchema>

export const EC2ImageIdSchema = v.pipe(v.string(), v.regex(/^ami-[0-9A-z]+$/))

export type EC2ImageId = v.InferOutput<typeof EC2ImageIdSchema>

export const StreamingImageEncryptionConfigurationKeyArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:.*/),
  v.minCodePoints(4),
)

export type StreamingImageEncryptionConfigurationKeyArn = v.InferOutput<
  typeof StreamingImageEncryptionConfigurationKeyArnSchema
>

export const StreamingImageEncryptionConfigurationKeyTypeSchema = v.literal('CUSTOMER_MANAGED_KEY')

export type StreamingImageEncryptionConfigurationKeyType = v.InferOutput<
  typeof StreamingImageEncryptionConfigurationKeyTypeSchema
>

export const StreamingImageEncryptionConfigurationSchema = v.pipe(
  v.object({
    keyArn: v.optional(
      v.intersect([
        StreamingImageEncryptionConfigurationKeyArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN for a KMS key that is used to encrypt studio data.'),
        ),
      ]),
    ),
    keyType: v.intersect([
      StreamingImageEncryptionConfigurationKeyTypeSchema,
      v.pipe(v.any(), v.description('The type of KMS key that is used to encrypt studio data.')),
    ]),
  }),
  v.description('Specifies how a streaming image is encrypted.'),
)

export type StreamingImageEncryptionConfiguration = v.InferOutput<
  typeof StreamingImageEncryptionConfigurationSchema
>

export const EulaIdListSchema = v.array(StringSchema)

export type EulaIdList = v.InferOutput<typeof EulaIdListSchema>

export const StreamingImageNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
  v.description('A friendly name for a streaming image resource.'),
)

export type StreamingImageName = v.InferOutput<typeof StreamingImageNameSchema>

export const StreamingImageOwnerSchema = v.pipe(
  v.string(),
  v.description(
    '<p>StreamingImageOwner is the owner of a particular streaming image.</p> <p>This string is either the studioId that contains the streaming image, or the word <code>AMAZON</code> for images provided by Nimble Studio.</p>',
  ),
)

export type StreamingImageOwner = v.InferOutput<typeof StreamingImageOwnerSchema>

export const StreamingImagePlatformSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z]*$/)),
  v.description('The platform of this streaming image, either Windows or Linux.'),
)

export type StreamingImagePlatform = v.InferOutput<typeof StreamingImagePlatformSchema>

export const StreamingImageStateSchema = v.picklist([
  'CREATE_IN_PROGRESS',
  'READY',
  'DELETE_IN_PROGRESS',
  'DELETED',
  'UPDATE_IN_PROGRESS',
  'UPDATE_FAILED',
  'CREATE_FAILED',
  'DELETE_FAILED',
])

export type StreamingImageState = v.InferOutput<typeof StreamingImageStateSchema>

export const StreamingImageStatusCodeSchema = v.pipe(
  v.picklist([
    'STREAMING_IMAGE_CREATE_IN_PROGRESS',
    'STREAMING_IMAGE_READY',
    'STREAMING_IMAGE_DELETE_IN_PROGRESS',
    'STREAMING_IMAGE_DELETED',
    'STREAMING_IMAGE_UPDATE_IN_PROGRESS',
    'INTERNAL_ERROR',
    'ACCESS_DENIED',
  ]),
  v.description('The status code.'),
)

export type StreamingImageStatusCode = v.InferOutput<typeof StreamingImageStatusCodeSchema>

export const StreamingImageSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) that is assigned to a studio resource and uniquely identifies it. ARNs are unique across all Regions.',
          ),
        ),
      ]),
      description: v.intersect([
        StreamingImageDescriptionSchema,
        v.pipe(v.any(), v.description('A human-readable description of the streaming image.')),
      ]),
      ec2ImageId: v.intersect([
        EC2ImageIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of an EC2 machine image with which to create the streaming image.'),
        ),
      ]),
      encryptionConfiguration: v.intersect([
        StreamingImageEncryptionConfigurationSchema,
        v.pipe(v.any(), v.description('The encryption configuration.')),
      ]),
      eulaIds: v.intersect([
        EulaIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of EULAs that must be accepted before a Streaming Session can be started using this streaming image.',
          ),
        ),
      ]),
      name: v.intersect([
        StreamingImageNameSchema,
        v.pipe(v.any(), v.description('A friendly name for a streaming image resource.')),
      ]),
      owner: v.intersect([
        StreamingImageOwnerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The owner of the streaming image, either the <code>studioId</code> that contains the streaming image, or <code>amazon</code> for images that are provided by Amazon Nimble Studio.',
          ),
        ),
      ]),
      platform: v.intersect([
        StreamingImagePlatformSchema,
        v.pipe(
          v.any(),
          v.description('The platform of the streaming image, either Windows or Linux.'),
        ),
      ]),
      state: v.intersect([
        StreamingImageStateSchema,
        v.pipe(v.any(), v.description('The current state.')),
      ]),
      statusCode: v.intersect([
        StreamingImageStatusCodeSchema,
        v.pipe(v.any(), v.description('The status code.')),
      ]),
      statusMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status message for the streaming image.')),
      ]),
      streamingImageId: v.intersect([
        StreamingImageIdSchema,
        v.pipe(v.any(), v.description('The ID of the streaming image.')),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Represents a streaming image resource.</p> <p>Streaming images are used by studio users to select which operating system and software they want to use in a Nimble Studio streaming session.</p> <p>Amazon provides a number of streaming images that include popular 3rd-party software.</p> <p>You can create your own streaming images using an Amazon EC2 machine image that you create for this purpose. You can also include software that your users require.</p>',
  ),
)

export type StreamingImage = v.InferOutput<typeof StreamingImageSchema>

export const CreateStreamingImageResponseSchema = v.partial(
  v.object({
    streamingImage: v.intersect([
      StreamingImageSchema,
      v.pipe(v.any(), v.description('The streaming image.')),
    ]),
  }),
)

export type CreateStreamingImageResponse = v.InferOutput<typeof CreateStreamingImageResponseSchema>

export const StreamingSessionIdSchema = v.string()

export type StreamingSessionId = v.InferOutput<typeof StreamingSessionIdSchema>

export const StreamingSessionStateSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('The streaming session state.'),
)

export type StreamingSessionState = v.InferOutput<typeof StreamingSessionStateSchema>

export const StreamingSessionStatusCodeSchema = v.picklist([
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
])

export type StreamingSessionStatusCode = v.InferOutput<typeof StreamingSessionStatusCodeSchema>

export const VolumeRetentionModeSchema = v.picklist(['RETAIN', 'DELETE'])

export type VolumeRetentionMode = v.InferOutput<typeof VolumeRetentionModeSchema>

export const StreamingSessionSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) that is assigned to a studio resource and uniquely identifies it. ARNs are unique across all Regions.',
          ),
        ),
      ]),
      automaticTerminationMode: v.intersect([
        AutomaticTerminationModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates if a streaming session created from this launch profile should be terminated automatically or retained without termination after being in a <code>STOPPED</code> state.</p> <ul> <li> <p>When <code>ACTIVATED</code>, the streaming session is scheduled for termination after being in the <code>STOPPED</code> state for the time specified in <code>maxStoppedSessionLengthInMinutes</code>.</p> </li> <li> <p>When <code>DEACTIVATED</code>, the streaming session can remain in the <code>STOPPED</code> state indefinitely.</p> </li> </ul> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>. When allowed, the default value for this parameter is <code>DEACTIVATED</code>.</p>',
          ),
        ),
      ]),
      backupMode: v.intersect([
        SessionBackupModeSchema,
        v.pipe(v.any(), v.description('Shows the current backup setting of the session.')),
      ]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The ISO timestamp in seconds for when the resource was created.'),
        ),
      ]),
      createdBy: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The user ID of the user that created the streaming session.'),
        ),
      ]),
      ec2InstanceType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The EC2 Instance type used for the streaming session.')),
      ]),
      launchProfileId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the launch profile used to control access from the streaming session.',
          ),
        ),
      ]),
      maxBackupsToRetain: v.intersect([
        StreamConfigurationMaxBackupsToRetainSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of backups of a streaming session that you can have. When the maximum number of backups is reached, the oldest backup is deleted.',
          ),
        ),
      ]),
      ownedBy: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The user ID of the user that owns the streaming session. The user that owns the session will be logging into the session and interacting with the virtual workstation.',
          ),
        ),
      ]),
      sessionId: v.intersect([
        StreamingSessionIdSchema,
        v.pipe(v.any(), v.description('The session ID.')),
      ]),
      sessionPersistenceMode: v.intersect([
        SessionPersistenceModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determine if a streaming session created from this launch profile can configure persistent storage. This means that <code>volumeConfiguration</code> and <code>automaticTerminationMode</code> are configured.',
          ),
        ),
      ]),
      startedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time the session entered <code>START_IN_PROGRESS</code> state.'),
        ),
      ]),
      startedBy: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The user ID of the user that started the streaming session.'),
        ),
      ]),
      startedFromBackupId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The backup ID used to restore a streaming session.')),
      ]),
      state: v.intersect([
        StreamingSessionStateSchema,
        v.pipe(v.any(), v.description('The current state.')),
      ]),
      statusCode: v.intersect([
        StreamingSessionStatusCodeSchema,
        v.pipe(v.any(), v.description('The status code.')),
      ]),
      statusMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status message for the streaming session.')),
      ]),
      stopAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time the streaming session will automatically be stopped if the user doesn’t stop the session themselves. ',
          ),
        ),
      ]),
      stoppedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time the session entered <code>STOP_IN_PROGRESS</code> state.'),
        ),
      ]),
      stoppedBy: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The user ID of the user that stopped the streaming session.'),
        ),
      ]),
      streamingImageId: v.intersect([
        StreamingImageIdSchema,
        v.pipe(v.any(), v.description('The ID of the streaming image.')),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
          ),
        ),
      ]),
      terminateAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time the streaming session will automatically terminate if not terminated by the user.',
          ),
        ),
      ]),
      updatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The ISO timestamp in seconds for when the resource was updated.'),
        ),
      ]),
      updatedBy: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The user ID of the user that most recently updated the resource.'),
        ),
      ]),
      volumeConfiguration: v.intersect([
        VolumeConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Custom volume configuration for the root volumes that are attached to streaming sessions.</p> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>.</p>',
          ),
        ),
      ]),
      volumeRetentionMode: v.intersect([
        VolumeRetentionModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determine if an EBS volume created from this streaming session will be backed up.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A streaming session is a virtual workstation created using a particular launch profile.',
  ),
)

export type StreamingSession = v.InferOutput<typeof StreamingSessionSchema>

export const CreateStreamingSessionResponseSchema = v.partial(
  v.object({
    session: v.intersect([StreamingSessionSchema, v.pipe(v.any(), v.description('The session.'))]),
  }),
)

export type CreateStreamingSessionResponse = v.InferOutput<
  typeof CreateStreamingSessionResponseSchema
>

export const StreamingSessionStreamStateSchema = v.picklist([
  'READY',
  'CREATE_IN_PROGRESS',
  'DELETE_IN_PROGRESS',
  'DELETED',
  'CREATE_FAILED',
  'DELETE_FAILED',
])

export type StreamingSessionStreamState = v.InferOutput<typeof StreamingSessionStreamStateSchema>

export const StreamingSessionStreamStatusCodeSchema = v.picklist([
  'STREAM_CREATE_IN_PROGRESS',
  'STREAM_READY',
  'STREAM_DELETE_IN_PROGRESS',
  'STREAM_DELETED',
  'INTERNAL_ERROR',
  'NETWORK_CONNECTION_ERROR',
])

export type StreamingSessionStreamStatusCode = v.InferOutput<
  typeof StreamingSessionStreamStatusCodeSchema
>

export const SensitiveStringSchema = v.string()

export type SensitiveString = v.InferOutput<typeof SensitiveStringSchema>

export const StreamingSessionStreamSchema = v.pipe(
  v.partial(
    v.object({
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The ISO timestamp in seconds for when the resource was created.'),
        ),
      ]),
      createdBy: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The user ID of the user that created the streaming session stream.'),
        ),
      ]),
      expiresAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The ISO timestamp in seconds for when the resource expires.'),
        ),
      ]),
      ownedBy: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The user ID of the user that owns the streaming session. The user that owns the session will be logging into the session and interacting with the virtual workstation.',
          ),
        ),
      ]),
      state: v.intersect([
        StreamingSessionStreamStateSchema,
        v.pipe(v.any(), v.description('The current state.')),
      ]),
      statusCode: v.intersect([
        StreamingSessionStreamStatusCodeSchema,
        v.pipe(v.any(), v.description('The streaming session stream status code.')),
      ]),
      streamId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The stream ID.'))]),
      url: v.intersect([
        SensitiveStringSchema,
        v.pipe(v.any(), v.description('The URL to connect to this stream using the DCV client.')),
      ]),
    }),
  ),
  v.description(
    'A stream is an active connection to a streaming session, enabling a studio user to control the streaming session using a compatible client. Streaming session streams are compatible with the NICE DCV web client, included in the Nimble Studio portal, or the NICE DCV desktop client.',
  ),
)

export type StreamingSessionStream = v.InferOutput<typeof StreamingSessionStreamSchema>

export const CreateStreamingSessionStreamResponseSchema = v.partial(
  v.object({
    stream: v.intersect([
      StreamingSessionStreamSchema,
      v.pipe(v.any(), v.description('The stream.')),
    ]),
  }),
)

export type CreateStreamingSessionStreamResponse = v.InferOutput<
  typeof CreateStreamingSessionStreamResponseSchema
>

export const RoleArnSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048))

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const StudioDisplayNameSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64))

export type StudioDisplayName = v.InferOutput<typeof StudioDisplayNameSchema>

export const RegionSchema = v.pipe(
  v.string(),
  v.regex(/[a-z]{2}-?(iso|gov)?-{1}[a-z]*-{1}[0-9]/),
  v.minCodePoints(0),
  v.maxCodePoints(50),
)

export type Region = v.InferOutput<typeof RegionSchema>

export const StudioStateSchema = v.picklist([
  'CREATE_IN_PROGRESS',
  'READY',
  'UPDATE_IN_PROGRESS',
  'DELETE_IN_PROGRESS',
  'DELETED',
  'DELETE_FAILED',
  'CREATE_FAILED',
  'UPDATE_FAILED',
])

export type StudioState = v.InferOutput<typeof StudioStateSchema>

export const StudioStatusCodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('The status code.'),
)

export type StudioStatusCode = v.InferOutput<typeof StudioStatusCodeSchema>

export const StudioEncryptionConfigurationKeyArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^arn:.*/), v.minCodePoints(4)),
  v.description(
    'The Amazon Resource Name (ARN) for a KMS key that is used to encrypt studio data.',
  ),
)

export type StudioEncryptionConfigurationKeyArn = v.InferOutput<
  typeof StudioEncryptionConfigurationKeyArnSchema
>

export const StudioEncryptionConfigurationKeyTypeSchema = v.pipe(
  v.picklist(['AWS_OWNED_KEY', 'CUSTOMER_MANAGED_KEY']),
  v.description('The type of KMS key that is used to encrypt studio data.'),
)

export type StudioEncryptionConfigurationKeyType = v.InferOutput<
  typeof StudioEncryptionConfigurationKeyTypeSchema
>

export const StudioEncryptionConfigurationSchema = v.pipe(
  v.object({
    keyArn: v.optional(
      v.intersect([
        StudioEncryptionConfigurationKeyArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN for a KMS key that is used to encrypt studio data.'),
        ),
      ]),
    ),
    keyType: v.intersect([
      StudioEncryptionConfigurationKeyTypeSchema,
      v.pipe(v.any(), v.description('The type of KMS key that is used to encrypt studio data.')),
    ]),
  }),
  v.description('Configuration of the encryption method that is used for the studio.'),
)

export type StudioEncryptionConfiguration = v.InferOutput<
  typeof StudioEncryptionConfigurationSchema
>

export const StudioNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z0-9]*$/),
  v.minCodePoints(3),
  v.maxCodePoints(64),
)

export type StudioName = v.InferOutput<typeof StudioNameSchema>

export const StudioSchema = v.pipe(
  v.partial(
    v.object({
      adminRoleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IAM role that studio admins assume when logging in to the Nimble Studio portal.',
          ),
        ),
      ]),
      arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) that is assigned to a studio resource and uniquely identifies it. ARNs are unique across all Regions.',
          ),
        ),
      ]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The ISO timestamp in seconds for when the resource was created.'),
        ),
      ]),
      displayName: v.intersect([
        StudioDisplayNameSchema,
        v.pipe(v.any(), v.description('A friendly name for the studio.')),
      ]),
      homeRegion: v.intersect([
        RegionSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Web Services Region where the studio resource is located.'),
        ),
      ]),
      ssoClientId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IAM Identity Center application client ID used to integrate with IAM Identity Center. This ID allows IAM Identity Center users to log in to Nimble Studio portal.',
          ),
        ),
      ]),
      state: v.intersect([
        StudioStateSchema,
        v.pipe(v.any(), v.description('The current state of the studio resource.')),
      ]),
      statusCode: v.intersect([
        StudioStatusCodeSchema,
        v.pipe(
          v.any(),
          v.description('Status codes that provide additional detail on the studio state.'),
        ),
      ]),
      statusMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Additional detail on the studio state.')),
      ]),
      studioEncryptionConfiguration: v.intersect([
        StudioEncryptionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Configuration of the encryption method that is used for the studio.'),
        ),
      ]),
      studioId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for a studio resource. In Nimble Studio, all other resources are contained in a studio resource.',
          ),
        ),
      ]),
      studioName: v.intersect([
        StudioNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the studio, as included in the URL when accessing it in the Nimble Studio portal.',
          ),
        ),
      ]),
      studioUrl: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The address of the web page for the studio.')),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
          ),
        ),
      ]),
      updatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The ISO timestamp in seconds for when the resource was updated.'),
        ),
      ]),
      userRoleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IAM role that studio users assume when logging in to the Nimble Studio portal.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Represents a studio resource.</p> <p>A studio is the core resource used with Nimble Studio. You must create a studio first, before any other resource type can be created. All other resources you create and manage in Nimble Studio are contained within a studio.</p> <p>When creating a studio, you must provides two IAM roles for use with the Nimble Studio portal. These roles are assumed by your users when they log in to the Nimble Studio portal via IAM Identity Center and your identity source.</p> <p>The user role must have the <code>AmazonNimbleStudio-StudioUser</code> managed policy attached for the portal to function properly.</p> <p>The admin role must have the <code>AmazonNimbleStudio-StudioAdmin</code> managed policy attached for the portal to function properly.</p> <p>Your studio roles must trust the <code>identity.nimble.amazonaws.com</code> service principal to function properly.</p>',
  ),
)

export type Studio = v.InferOutput<typeof StudioSchema>

export const CreateStudioResponseSchema = v.partial(
  v.object({
    studio: v.intersect([
      StudioSchema,
      v.pipe(v.any(), v.description('Information about a studio.')),
    ]),
  }),
)

export type CreateStudioResponse = v.InferOutput<typeof CreateStudioResponseSchema>

export const ActiveDirectoryComputerAttributeNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
  v.description('The name for the LDAP attribute.'),
)

export type ActiveDirectoryComputerAttributeName = v.InferOutput<
  typeof ActiveDirectoryComputerAttributeNameSchema
>

export const ActiveDirectoryComputerAttributeValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.description('The value for the LDAP attribute.'),
)

export type ActiveDirectoryComputerAttributeValue = v.InferOutput<
  typeof ActiveDirectoryComputerAttributeValueSchema
>

export const ActiveDirectoryComputerAttributeSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ActiveDirectoryComputerAttributeNameSchema,
        v.pipe(v.any(), v.description('The name for the LDAP attribute.')),
      ]),
      value: v.intersect([
        ActiveDirectoryComputerAttributeValueSchema,
        v.pipe(v.any(), v.description('The value for the LDAP attribute.')),
      ]),
    }),
  ),
  v.description(
    'An LDAP attribute of an Active Directory computer account, in the form of a name:value pair.',
  ),
)

export type ActiveDirectoryComputerAttribute = v.InferOutput<
  typeof ActiveDirectoryComputerAttributeSchema
>

export const ActiveDirectoryComputerAttributeListSchema = v.pipe(
  v.pipe(v.array(ActiveDirectoryComputerAttributeSchema), v.minLength(0), v.maxLength(50)),
  v.description(
    'A collection of LDAP attributes to apply to Active Directory computer accounts that are created for streaming sessions.',
  ),
)

export type ActiveDirectoryComputerAttributeList = v.InferOutput<
  typeof ActiveDirectoryComputerAttributeListSchema
>

export const DirectoryIdSchema = v.string()

export type DirectoryId = v.InferOutput<typeof DirectoryIdSchema>

export const ActiveDirectoryOrganizationalUnitDistinguishedNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
  v.description(
    'The fully-qualified distinguished name of the organizational unit to place the computer account in.',
  ),
)

export type ActiveDirectoryOrganizationalUnitDistinguishedName = v.InferOutput<
  typeof ActiveDirectoryOrganizationalUnitDistinguishedNameSchema
>

export const ActiveDirectoryConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      computerAttributes: v.intersect([
        ActiveDirectoryComputerAttributeListSchema,
        v.pipe(
          v.any(),
          v.description('A collection of custom attributes for an Active Directory computer.'),
        ),
      ]),
      directoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The directory ID of the Directory Service for Microsoft Active Directory to access using this studio component.',
          ),
        ),
      ]),
      organizationalUnitDistinguishedName: v.intersect([
        ActiveDirectoryOrganizationalUnitDistinguishedNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The distinguished name (DN) and organizational unit (OU) of an Active Directory computer.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The configuration for a Directory Service for Microsoft Active Directory studio resource.',
  ),
)

export type ActiveDirectoryConfiguration = v.InferOutput<typeof ActiveDirectoryConfigurationSchema>

export const ComputeFarmConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      activeDirectoryUser: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of an Active Directory user that is used on ComputeFarm worker instances.',
          ),
        ),
      ]),
      endpoint: v.intersect([
        SensitiveStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The endpoint of the ComputeFarm that is accessed by the studio component resource.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The configuration for a render farm that is associated with a studio resource.'),
)

export type ComputeFarmConfiguration = v.InferOutput<typeof ComputeFarmConfigurationSchema>

export const LicenseServiceConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      endpoint: v.intersect([
        SensitiveStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The endpoint of the license service that is accessed by the studio component resource.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The configuration for a license service that is associated with a studio resource.',
  ),
)

export type LicenseServiceConfiguration = v.InferOutput<typeof LicenseServiceConfigurationSchema>

export const LinuxMountPointSchema = v.pipe(
  v.string(),
  v.regex(/^(\/?|(\$HOME)?(\/[^\/\n\s\\]+)*)$/),
  v.minCodePoints(0),
  v.maxCodePoints(128),
)

export type LinuxMountPoint = v.InferOutput<typeof LinuxMountPointSchema>

export const WindowsMountDriveSchema = v.pipe(v.string(), v.regex(/^[A-Z]$/))

export type WindowsMountDrive = v.InferOutput<typeof WindowsMountDriveSchema>

export const SharedFileSystemConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      endpoint: v.intersect([
        SensitiveStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The endpoint of the shared file system that is accessed by the studio component resource.',
          ),
        ),
      ]),
      fileSystemId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique identifier for a file system.')),
      ]),
      linuxMountPoint: v.intersect([
        LinuxMountPointSchema,
        v.pipe(
          v.any(),
          v.description(
            'The mount location for a shared file system on a Linux virtual workstation.',
          ),
        ),
      ]),
      shareName: v.intersect([
        SensitiveStringSchema,
        v.pipe(v.any(), v.description('The name of the file share.')),
      ]),
      windowsMountDrive: v.intersect([
        WindowsMountDriveSchema,
        v.pipe(
          v.any(),
          v.description(
            'The mount location for a shared file system on a Windows virtual workstation.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The configuration for a shared file storage system that is associated with a studio resource.',
  ),
)

export type SharedFileSystemConfiguration = v.InferOutput<
  typeof SharedFileSystemConfigurationSchema
>

export const StudioComponentConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      activeDirectoryConfiguration: v.intersect([
        ActiveDirectoryConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration for a Directory Service for Microsoft Active Directory studio resource.',
          ),
        ),
      ]),
      computeFarmConfiguration: v.intersect([
        ComputeFarmConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration for a render farm that is associated with a studio resource.',
          ),
        ),
      ]),
      licenseServiceConfiguration: v.intersect([
        LicenseServiceConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration for a license service that is associated with a studio resource.',
          ),
        ),
      ]),
      sharedFileSystemConfiguration: v.intersect([
        SharedFileSystemConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration for a shared file storage system that is associated with a studio resource.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The configuration of the studio component, based on component type.'),
)

export type StudioComponentConfiguration = v.InferOutput<typeof StudioComponentConfigurationSchema>

export const StudioComponentDescriptionSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type StudioComponentDescription = v.InferOutput<typeof StudioComponentDescriptionSchema>

export const SecurityGroupIdSchema = v.string()

export type SecurityGroupId = v.InferOutput<typeof SecurityGroupIdSchema>

export const StudioComponentSecurityGroupIdListSchema = v.pipe(
  v.array(SecurityGroupIdSchema),
  v.minLength(0),
  v.maxLength(30),
)

export type StudioComponentSecurityGroupIdList = v.InferOutput<
  typeof StudioComponentSecurityGroupIdListSchema
>

export const LaunchProfilePlatformSchema = v.picklist(['LINUX', 'WINDOWS'])

export type LaunchProfilePlatform = v.InferOutput<typeof LaunchProfilePlatformSchema>

export const StudioComponentInitializationScriptRunContextSchema = v.picklist([
  'SYSTEM_INITIALIZATION',
  'USER_INITIALIZATION',
])

export type StudioComponentInitializationScriptRunContext = v.InferOutput<
  typeof StudioComponentInitializationScriptRunContextSchema
>

export const StudioComponentInitializationScriptContentSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(5120),
)

export type StudioComponentInitializationScriptContent = v.InferOutput<
  typeof StudioComponentInitializationScriptContentSchema
>

export const StudioComponentInitializationScriptSchema = v.pipe(
  v.partial(
    v.object({
      launchProfileProtocolVersion: v.intersect([
        LaunchProfileProtocolVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
          ),
        ),
      ]),
      platform: v.intersect([
        LaunchProfilePlatformSchema,
        v.pipe(
          v.any(),
          v.description('The platform of the initialization script, either Windows or Linux.'),
        ),
      ]),
      runContext: v.intersect([
        StudioComponentInitializationScriptRunContextSchema,
        v.pipe(v.any(), v.description('The method to use when running the initialization script.')),
      ]),
      script: v.intersect([
        StudioComponentInitializationScriptContentSchema,
        v.pipe(v.any(), v.description('The initialization script.')),
      ]),
    }),
  ),
  v.description('Initialization scripts for studio components.'),
)

export type StudioComponentInitializationScript = v.InferOutput<
  typeof StudioComponentInitializationScriptSchema
>

export const StudioComponentInitializationScriptListSchema = v.array(
  StudioComponentInitializationScriptSchema,
)

export type StudioComponentInitializationScriptList = v.InferOutput<
  typeof StudioComponentInitializationScriptListSchema
>

export const StudioComponentNameSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64))

export type StudioComponentName = v.InferOutput<typeof StudioComponentNameSchema>

export const ScriptParameterKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.description('A script parameter key.'),
)

export type ScriptParameterKey = v.InferOutput<typeof ScriptParameterKeySchema>

export const ScriptParameterValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.description('A script parameter value.'),
)

export type ScriptParameterValue = v.InferOutput<typeof ScriptParameterValueSchema>

export const ScriptParameterKeyValueSchema = v.pipe(
  v.partial(
    v.object({
      key: v.intersect([
        ScriptParameterKeySchema,
        v.pipe(v.any(), v.description('A script parameter key.')),
      ]),
      value: v.intersect([
        ScriptParameterValueSchema,
        v.pipe(v.any(), v.description('A script parameter value.')),
      ]),
    }),
  ),
  v.description('A parameter for a studio component script, in the form of a key-value pair.'),
)

export type ScriptParameterKeyValue = v.InferOutput<typeof ScriptParameterKeyValueSchema>

export const StudioComponentScriptParameterKeyValueListSchema = v.pipe(
  v.array(ScriptParameterKeyValueSchema),
  v.minLength(0),
  v.maxLength(30),
)

export type StudioComponentScriptParameterKeyValueList = v.InferOutput<
  typeof StudioComponentScriptParameterKeyValueListSchema
>

export const StudioComponentStateSchema = v.pipe(
  v.picklist([
    'CREATE_IN_PROGRESS',
    'READY',
    'UPDATE_IN_PROGRESS',
    'DELETE_IN_PROGRESS',
    'DELETED',
    'DELETE_FAILED',
    'CREATE_FAILED',
    'UPDATE_FAILED',
  ]),
  v.description(
    '<p>The current state of the studio component resource.</p> <p>While a studio component is being created, modified, or deleted, its state will be <code>CREATE_IN_PROGRESS</code>, <code>UPDATE_IN_PROGRESS</code>, or <code>DELETE_IN_PROGRESS</code>.</p> <p>These are called <i>transition states</i>.</p> <p>No modifications may be made to the studio component while it is in a transition state.</p> <p>If creation of the resource fails, the state will change to <code>CREATE_FAILED</code>. The resource <code>StatusCode</code> and <code>StatusMessage</code> will provide more information of why creation failed. The resource in this state will automatically be deleted from your account after a period of time.</p> <p>If updating the resource fails, the state will change to <code>UPDATE_FAILED</code>. The resource <code>StatusCode</code> and <code>StatusMessage</code> will provide more information of why the update failed. The resource will be returned to the state it was in when the update request was invoked.</p> <p>If deleting the resource fails, the state will change to <code>DELETE_FAILED</code>. The resource <code>StatusCode</code> and <code>StatusMessage</code> will provide more information of why the update failed. The resource will be returned to the state it was in when the update request was invoked. After the resource is deleted successfully, it will change to the <code>DELETED</code> state. The resource will no longer count against service quotas and cannot be used or acted upon any futher. It will be removed from your account after a period of time.</p>',
  ),
)

export type StudioComponentState = v.InferOutput<typeof StudioComponentStateSchema>

export const StudioComponentStatusCodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    '<p>The current status of the studio component resource.</p> <p>When the resource is in the <code>READY</code> state, the status code signals what the last mutation made to the resource was.</p> <p>When the resource is in a <code>CREATE_FAILED</code>, <code>UPDATE_FAILED</code>, or <code>DELETE_FAILED</code> state, the status code signals what went wrong and why the mutation failed.</p>',
  ),
)

export type StudioComponentStatusCode = v.InferOutput<typeof StudioComponentStatusCodeSchema>

export const StudioComponentIdSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9-_]*$/),
  v.minCodePoints(0),
  v.maxCodePoints(22),
)

export type StudioComponentId = v.InferOutput<typeof StudioComponentIdSchema>

export const StudioComponentSubtypeSchema = v.picklist([
  'AWS_MANAGED_MICROSOFT_AD',
  'AMAZON_FSX_FOR_WINDOWS',
  'AMAZON_FSX_FOR_LUSTRE',
  'CUSTOM',
])

export type StudioComponentSubtype = v.InferOutput<typeof StudioComponentSubtypeSchema>

export const StudioComponentTypeSchema = v.picklist([
  'ACTIVE_DIRECTORY',
  'SHARED_FILE_SYSTEM',
  'COMPUTE_FARM',
  'LICENSE_SERVICE',
  'CUSTOM',
])

export type StudioComponentType = v.InferOutput<typeof StudioComponentTypeSchema>

export const StudioComponentSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) that is assigned to a studio resource and uniquely identifies it. ARNs are unique across all Regions.',
          ),
        ),
      ]),
      configuration: v.intersect([
        StudioComponentConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The configuration of the studio component, based on component type.'),
        ),
      ]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The ISO timestamp in seconds for when the resource was created.'),
        ),
      ]),
      createdBy: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The user ID of the user that created the studio component.'),
        ),
      ]),
      description: v.intersect([
        StudioComponentDescriptionSchema,
        v.pipe(
          v.any(),
          v.description('A human-readable description for the studio component resource.'),
        ),
      ]),
      ec2SecurityGroupIds: v.intersect([
        StudioComponentSecurityGroupIdListSchema,
        v.pipe(
          v.any(),
          v.description('The EC2 security groups that control access to the studio component.'),
        ),
      ]),
      initializationScripts: v.intersect([
        StudioComponentInitializationScriptListSchema,
        v.pipe(v.any(), v.description('Initialization scripts for studio components.')),
      ]),
      name: v.intersect([
        StudioComponentNameSchema,
        v.pipe(v.any(), v.description('A friendly name for the studio component resource.')),
      ]),
      runtimeRoleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'An IAM role attached to a Studio Component that gives the studio component access to Amazon Web Services resources at anytime while the instance is running. ',
          ),
        ),
      ]),
      scriptParameters: v.intersect([
        StudioComponentScriptParameterKeyValueListSchema,
        v.pipe(v.any(), v.description('Parameters for the studio component scripts.')),
      ]),
      secureInitializationRoleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'An IAM role attached to Studio Component when the system initialization script runs which give the studio component access to Amazon Web Services resources when the system initialization script runs.',
          ),
        ),
      ]),
      state: v.intersect([
        StudioComponentStateSchema,
        v.pipe(v.any(), v.description('The current state.')),
      ]),
      statusCode: v.intersect([
        StudioComponentStatusCodeSchema,
        v.pipe(v.any(), v.description('The status code.')),
      ]),
      statusMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status message for the studio component.')),
      ]),
      studioComponentId: v.intersect([
        StudioComponentIdSchema,
        v.pipe(v.any(), v.description('The unique identifier for a studio component resource.')),
      ]),
      subtype: v.intersect([
        StudioComponentSubtypeSchema,
        v.pipe(v.any(), v.description('The specific subtype of a studio component.')),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
          ),
        ),
      ]),
      type: v.intersect([
        StudioComponentTypeSchema,
        v.pipe(v.any(), v.description('The type of the studio component.')),
      ]),
      updatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The ISO timestamp in seconds for when the resource was updated.'),
        ),
      ]),
      updatedBy: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The user ID of the user that most recently updated the resource.'),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>A studio component represents a network resource to be used by a studio's users and workflows. A typical studio contains studio components for each of the following: render farm, Active Directory, licensing, and file system.</p> <p>Access to a studio component is managed by specifying security groups for the resource, as well as its endpoint.</p> <p>A studio component also has a set of initialization scripts that are returned by <code>GetLaunchProfileInitialization</code>. These initialization scripts run on streaming sessions when they start. They provide users with flexibility in controlling how the studio resources are configured on a streaming session.</p>",
  ),
)

export type StudioComponent = v.InferOutput<typeof StudioComponentSchema>

export const CreateStudioComponentResponseSchema = v.partial(
  v.object({
    studioComponent: v.intersect([
      StudioComponentSchema,
      v.pipe(v.any(), v.description('Information about the studio component.')),
    ]),
  }),
)

export type CreateStudioComponentResponse = v.InferOutput<
  typeof CreateStudioComponentResponseSchema
>

export const DeleteLaunchProfileResponseSchema = v.partial(
  v.object({
    launchProfile: v.intersect([
      LaunchProfileSchema,
      v.pipe(v.any(), v.description('The launch profile.')),
    ]),
  }),
)

export type DeleteLaunchProfileResponse = v.InferOutput<typeof DeleteLaunchProfileResponseSchema>

export const DeleteLaunchProfileMemberResponseSchema = v.partial(v.object({}))

export type DeleteLaunchProfileMemberResponse = v.InferOutput<
  typeof DeleteLaunchProfileMemberResponseSchema
>

export const DeleteStreamingImageResponseSchema = v.partial(
  v.object({
    streamingImage: v.intersect([
      StreamingImageSchema,
      v.pipe(v.any(), v.description('The streaming image.')),
    ]),
  }),
)

export type DeleteStreamingImageResponse = v.InferOutput<typeof DeleteStreamingImageResponseSchema>

export const DeleteStreamingSessionResponseSchema = v.partial(
  v.object({
    session: v.intersect([StreamingSessionSchema, v.pipe(v.any(), v.description('The session.'))]),
  }),
)

export type DeleteStreamingSessionResponse = v.InferOutput<
  typeof DeleteStreamingSessionResponseSchema
>

export const DeleteStudioResponseSchema = v.object({
  studio: v.intersect([
    StudioSchema,
    v.pipe(v.any(), v.description('Information about a studio.')),
  ]),
})

export type DeleteStudioResponse = v.InferOutput<typeof DeleteStudioResponseSchema>

export const DeleteStudioComponentResponseSchema = v.partial(
  v.object({
    studioComponent: v.intersect([
      StudioComponentSchema,
      v.pipe(v.any(), v.description('Information about the studio component.')),
    ]),
  }),
)

export type DeleteStudioComponentResponse = v.InferOutput<
  typeof DeleteStudioComponentResponseSchema
>

export const DeleteStudioMemberResponseSchema = v.partial(v.object({}))

export type DeleteStudioMemberResponse = v.InferOutput<typeof DeleteStudioMemberResponseSchema>

export const EulaNameSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64))

export type EulaName = v.InferOutput<typeof EulaNameSchema>

export const EulaSchema = v.pipe(
  v.partial(
    v.object({
      content: v.intersect([StringSchema, v.pipe(v.any(), v.description('The EULA content.'))]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The ISO timestamp in seconds for when the resource was created.'),
        ),
      ]),
      eulaId: v.intersect([EulaIdSchema, v.pipe(v.any(), v.description('The EULA ID.'))]),
      name: v.intersect([EulaNameSchema, v.pipe(v.any(), v.description('The name for the EULA.'))]),
      updatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The ISO timestamp in seconds for when the resource was updated.'),
        ),
      ]),
    }),
  ),
  v.description('Represents a EULA resource.'),
)

export type Eula = v.InferOutput<typeof EulaSchema>

export const GetEulaResponseSchema = v.partial(
  v.object({ eula: v.intersect([EulaSchema, v.pipe(v.any(), v.description('The EULA.'))]) }),
)

export type GetEulaResponse = v.InferOutput<typeof GetEulaResponseSchema>

export const GetLaunchProfileResponseSchema = v.partial(
  v.object({
    launchProfile: v.intersect([
      LaunchProfileSchema,
      v.pipe(v.any(), v.description('The launch profile.')),
    ]),
  }),
)

export type GetLaunchProfileResponse = v.InferOutput<typeof GetLaunchProfileResponseSchema>

export const StreamingImageListSchema = v.array(StreamingImageSchema)

export type StreamingImageList = v.InferOutput<typeof StreamingImageListSchema>

export const StudioComponentSummarySchema = v.pipe(
  v.partial(
    v.object({
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The ISO timestamp in seconds for when the resource was created.'),
        ),
      ]),
      createdBy: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The user ID of the user that created the studio component.'),
        ),
      ]),
      description: v.intersect([
        StudioComponentDescriptionSchema,
        v.pipe(v.any(), v.description('The description.')),
      ]),
      name: v.intersect([
        StudioComponentNameSchema,
        v.pipe(v.any(), v.description('The name for the studio component.')),
      ]),
      studioComponentId: v.intersect([
        StudioComponentIdSchema,
        v.pipe(v.any(), v.description('The unique identifier for a studio component resource.')),
      ]),
      subtype: v.intersect([
        StudioComponentSubtypeSchema,
        v.pipe(v.any(), v.description('The specific subtype of a studio component.')),
      ]),
      type: v.intersect([
        StudioComponentTypeSchema,
        v.pipe(v.any(), v.description('The type of the studio component.')),
      ]),
      updatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The ISO timestamp in seconds for when the resource was updated.'),
        ),
      ]),
      updatedBy: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The user ID of the user that most recently updated the resource.'),
        ),
      ]),
    }),
  ),
  v.description("The studio component's summary."),
)

export type StudioComponentSummary = v.InferOutput<typeof StudioComponentSummarySchema>

export const StudioComponentSummaryListSchema = v.array(StudioComponentSummarySchema)

export type StudioComponentSummaryList = v.InferOutput<typeof StudioComponentSummaryListSchema>

export const GetLaunchProfileDetailsResponseSchema = v.partial(
  v.object({
    launchProfile: v.intersect([
      LaunchProfileSchema,
      v.pipe(v.any(), v.description('The launch profile.')),
    ]),
    streamingImages: v.intersect([
      StreamingImageListSchema,
      v.pipe(v.any(), v.description('A collection of streaming images.')),
    ]),
    studioComponentSummaries: v.intersect([
      StudioComponentSummaryListSchema,
      v.pipe(v.any(), v.description('A collection of studio component summaries.')),
    ]),
  }),
)

export type GetLaunchProfileDetailsResponse = v.InferOutput<
  typeof GetLaunchProfileDetailsResponseSchema
>

export const ActiveDirectoryDnsIpAddressSchema = v.string()

export type ActiveDirectoryDnsIpAddress = v.InferOutput<typeof ActiveDirectoryDnsIpAddressSchema>

export const ActiveDirectoryDnsIpAddressListSchema = v.pipe(
  v.array(ActiveDirectoryDnsIpAddressSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type ActiveDirectoryDnsIpAddressList = v.InferOutput<
  typeof ActiveDirectoryDnsIpAddressListSchema
>

export const LaunchProfileInitializationActiveDirectorySchema = v.pipe(
  v.partial(
    v.object({
      computerAttributes: v.intersect([
        ActiveDirectoryComputerAttributeListSchema,
        v.pipe(
          v.any(),
          v.description('A collection of custom attributes for an Active Directory computer.'),
        ),
      ]),
      directoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The directory ID of the Directory Service for Microsoft Active Directory to access using this launch profile.',
          ),
        ),
      ]),
      directoryName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The directory name.')),
      ]),
      dnsIpAddresses: v.intersect([
        ActiveDirectoryDnsIpAddressListSchema,
        v.pipe(v.any(), v.description('The DNS IP address.')),
      ]),
      organizationalUnitDistinguishedName: v.intersect([
        ActiveDirectoryOrganizationalUnitDistinguishedNameSchema,
        v.pipe(v.any(), v.description('The name for the organizational unit distinguished name.')),
      ]),
      studioComponentId: v.intersect([
        StudioComponentIdSchema,
        v.pipe(v.any(), v.description('The unique identifier for a studio component resource.')),
      ]),
      studioComponentName: v.intersect([
        StudioComponentNameSchema,
        v.pipe(v.any(), v.description('The name for the studio component.')),
      ]),
    }),
  ),
  v.description(
    'The launch profile initialization Active Directory contains information required for the launch profile to connect to the Active Directory.',
  ),
)

export type LaunchProfileInitializationActiveDirectory = v.InferOutput<
  typeof LaunchProfileInitializationActiveDirectorySchema
>

export const LaunchProfileSecurityGroupIdListSchema = v.pipe(
  v.array(SecurityGroupIdSchema),
  v.minLength(1),
)

export type LaunchProfileSecurityGroupIdList = v.InferOutput<
  typeof LaunchProfileSecurityGroupIdListSchema
>

export const LaunchPurposeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Z0-9_]+$/), v.minCodePoints(0), v.maxCodePoints(64)),
  v.description('The launch purpose.'),
)

export type LaunchPurpose = v.InferOutput<typeof LaunchPurposeSchema>

export const LaunchProfileInitializationScriptSchema = v.pipe(
  v.partial(
    v.object({
      runtimeRoleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'An IAM role attached to a Studio Component that gives the studio component access to Amazon Web Services resources at anytime while the instance is running. ',
          ),
        ),
      ]),
      script: v.intersect([
        StudioComponentInitializationScriptContentSchema,
        v.pipe(v.any(), v.description('The initialization script.')),
      ]),
      secureInitializationRoleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'An IAM role attached to Studio Component when the system initialization script runs which give the studio component access to Amazon Web Services resources when the system initialization script runs.',
          ),
        ),
      ]),
      studioComponentId: v.intersect([
        StudioComponentIdSchema,
        v.pipe(v.any(), v.description('The unique identifier for a studio component resource.')),
      ]),
      studioComponentName: v.intersect([
        StudioComponentNameSchema,
        v.pipe(v.any(), v.description('The name for the studio component.')),
      ]),
    }),
  ),
  v.description(
    'The launch profile initialization script is used when start streaming session runs.',
  ),
)

export type LaunchProfileInitializationScript = v.InferOutput<
  typeof LaunchProfileInitializationScriptSchema
>

export const LaunchProfileInitializationScriptListSchema = v.array(
  LaunchProfileInitializationScriptSchema,
)

export type LaunchProfileInitializationScriptList = v.InferOutput<
  typeof LaunchProfileInitializationScriptListSchema
>

export const LaunchProfileInitializationSchema = v.pipe(
  v.partial(
    v.object({
      activeDirectory: v.intersect([
        LaunchProfileInitializationActiveDirectorySchema,
        v.pipe(
          v.any(),
          v.description('A <code>LaunchProfileInitializationActiveDirectory</code> resource.'),
        ),
      ]),
      ec2SecurityGroupIds: v.intersect([
        LaunchProfileSecurityGroupIdListSchema,
        v.pipe(
          v.any(),
          v.description('The EC2 security groups that control access to the studio component.'),
        ),
      ]),
      launchProfileId: v.intersect([
        LaunchProfileIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the launch profile used to control access from the streaming session.',
          ),
        ),
      ]),
      launchProfileProtocolVersion: v.intersect([
        LaunchProfileProtocolVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
          ),
        ),
      ]),
      launchPurpose: v.intersect([
        LaunchPurposeSchema,
        v.pipe(v.any(), v.description('The launch purpose.')),
      ]),
      name: v.intersect([
        LaunchProfileNameSchema,
        v.pipe(v.any(), v.description('The name for the launch profile.')),
      ]),
      platform: v.intersect([
        LaunchProfilePlatformSchema,
        v.pipe(
          v.any(),
          v.description('The platform of the launch platform, either Windows or Linux.'),
        ),
      ]),
      systemInitializationScripts: v.intersect([
        LaunchProfileInitializationScriptListSchema,
        v.pipe(v.any(), v.description('The system initializtion scripts.')),
      ]),
      userInitializationScripts: v.intersect([
        LaunchProfileInitializationScriptListSchema,
        v.pipe(v.any(), v.description('The user initializtion scripts.')),
      ]),
    }),
  ),
  v.description(
    '<p>A launch profile initialization contains information required for a workstation or server to connect to a launch profile.</p> <p>This includes scripts, endpoints, security groups, subnets, and other configuration.</p>',
  ),
)

export type LaunchProfileInitialization = v.InferOutput<typeof LaunchProfileInitializationSchema>

export const GetLaunchProfileInitializationResponseSchema = v.partial(
  v.object({
    launchProfileInitialization: v.intersect([
      LaunchProfileInitializationSchema,
      v.pipe(v.any(), v.description('The launch profile initialization.')),
    ]),
  }),
)

export type GetLaunchProfileInitializationResponse = v.InferOutput<
  typeof GetLaunchProfileInitializationResponseSchema
>

export const LaunchProfilePersonaSchema = v.literal('USER')

export type LaunchProfilePersona = v.InferOutput<typeof LaunchProfilePersonaSchema>

export const LaunchProfileMembershipSchema = v.pipe(
  v.partial(
    v.object({
      identityStoreId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the identity store.')),
      ]),
      persona: v.intersect([
        LaunchProfilePersonaSchema,
        v.pipe(v.any(), v.description('The persona.')),
      ]),
      principalId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The principal ID.'))]),
      sid: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Active Directory Security Identifier for this user, if available.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Studio admins can use launch profile membership to delegate launch profile access to studio users in the Nimble Studio portal without writing or maintaining complex IAM policies. A launch profile member is a user association from your studio identity source who is granted permissions to a launch profile.</p> <p>A launch profile member (type USER) provides the following permissions to that launch profile:</p> <ul> <li> <p>GetLaunchProfile</p> </li> <li> <p>GetLaunchProfileInitialization</p> </li> <li> <p>GetLaunchProfileMembers</p> </li> <li> <p>GetLaunchProfileMember</p> </li> <li> <p>CreateStreamingSession</p> </li> <li> <p>GetLaunchProfileDetails</p> </li> </ul>',
  ),
)

export type LaunchProfileMembership = v.InferOutput<typeof LaunchProfileMembershipSchema>

export const GetLaunchProfileMemberResponseSchema = v.partial(
  v.object({
    member: v.intersect([
      LaunchProfileMembershipSchema,
      v.pipe(v.any(), v.description('The member.')),
    ]),
  }),
)

export type GetLaunchProfileMemberResponse = v.InferOutput<
  typeof GetLaunchProfileMemberResponseSchema
>

export const GetStreamingImageResponseSchema = v.partial(
  v.object({
    streamingImage: v.intersect([
      StreamingImageSchema,
      v.pipe(v.any(), v.description('The streaming image.')),
    ]),
  }),
)

export type GetStreamingImageResponse = v.InferOutput<typeof GetStreamingImageResponseSchema>

export const GetStreamingSessionResponseSchema = v.partial(
  v.object({
    session: v.intersect([StreamingSessionSchema, v.pipe(v.any(), v.description('The session.'))]),
  }),
)

export type GetStreamingSessionResponse = v.InferOutput<typeof GetStreamingSessionResponseSchema>

export const StreamingSessionBackupSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) that is assigned to a studio resource and uniquely identifies it. ARNs are unique across all Regions.',
          ),
        ),
      ]),
      backupId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the backup.')),
      ]),
      createdAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The ISO timestamp in for when the resource was created.')),
      ]),
      launchProfileId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the launch profile which allowed the backups for the streaming session.',
          ),
        ),
      ]),
      ownedBy: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The user ID of the user that owns the streaming session.')),
      ]),
      sessionId: v.intersect([
        StreamingSessionIdSchema,
        v.pipe(
          v.any(),
          v.description('The streaming session ID for the <code>StreamingSessionBackup</code>.'),
        ),
      ]),
      state: StreamingSessionStateSchema,
      statusCode: v.intersect([
        StreamingSessionStatusCodeSchema,
        v.pipe(v.any(), v.description('The status code.')),
      ]),
      statusMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status message for the streaming session backup.')),
      ]),
      tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A collection of labels, in the form of key-value pairs, that apply to this resource.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the streaming session backup.'),
)

export type StreamingSessionBackup = v.InferOutput<typeof StreamingSessionBackupSchema>

export const GetStreamingSessionBackupResponseSchema = v.partial(
  v.object({
    streamingSessionBackup: v.intersect([
      StreamingSessionBackupSchema,
      v.pipe(v.any(), v.description('Information about the streaming session backup.')),
    ]),
  }),
)

export type GetStreamingSessionBackupResponse = v.InferOutput<
  typeof GetStreamingSessionBackupResponseSchema
>

export const GetStreamingSessionStreamResponseSchema = v.partial(
  v.object({
    stream: v.intersect([
      StreamingSessionStreamSchema,
      v.pipe(v.any(), v.description('The stream.')),
    ]),
  }),
)

export type GetStreamingSessionStreamResponse = v.InferOutput<
  typeof GetStreamingSessionStreamResponseSchema
>

export const GetStudioResponseSchema = v.object({
  studio: v.intersect([
    StudioSchema,
    v.pipe(v.any(), v.description('Information about a studio.')),
  ]),
})

export type GetStudioResponse = v.InferOutput<typeof GetStudioResponseSchema>

export const GetStudioComponentResponseSchema = v.partial(
  v.object({
    studioComponent: v.intersect([
      StudioComponentSchema,
      v.pipe(v.any(), v.description('Information about the studio component.')),
    ]),
  }),
)

export type GetStudioComponentResponse = v.InferOutput<typeof GetStudioComponentResponseSchema>

export const StudioPersonaSchema = v.literal('ADMINISTRATOR')

export type StudioPersona = v.InferOutput<typeof StudioPersonaSchema>

export const StudioMembershipSchema = v.pipe(
  v.partial(
    v.object({
      identityStoreId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID of the identity store.')),
      ]),
      persona: v.intersect([StudioPersonaSchema, v.pipe(v.any(), v.description('The persona.'))]),
      principalId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The principal ID.'))]),
      sid: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Active Directory Security Identifier for this user, if available.'),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>A studio member is an association of a user from your studio identity source to elevated permissions that they are granted in the studio.</p> <p>When you add a user to your studio using the Nimble Studio console, they are given access to the studio's IAM Identity Center application and are given access to log in to the Nimble Studio portal. These users have the permissions provided by the studio's user IAM role and do not appear in the studio membership collection. Only studio admins appear in studio membership.</p> <p>When you add a user to studio membership with the ADMIN persona, upon logging in to the Nimble Studio portal, they are granted permissions specified by the Studio's Admin IAM role.</p>",
  ),
)

export type StudioMembership = v.InferOutput<typeof StudioMembershipSchema>

export const GetStudioMemberResponseSchema = v.partial(
  v.object({
    member: v.intersect([StudioMembershipSchema, v.pipe(v.any(), v.description('The member.'))]),
  }),
)

export type GetStudioMemberResponse = v.InferOutput<typeof GetStudioMemberResponseSchema>

export const ListEulaAcceptancesResponseSchema = v.partial(
  v.object({
    eulaAcceptances: v.intersect([
      EulaAcceptanceListSchema,
      v.pipe(v.any(), v.description('A collection of EULA acceptances.')),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no more results.',
        ),
      ),
    ]),
  }),
)

export type ListEulaAcceptancesResponse = v.InferOutput<typeof ListEulaAcceptancesResponseSchema>

export const EulaListSchema = v.array(EulaSchema)

export type EulaList = v.InferOutput<typeof EulaListSchema>

export const ListEulasResponseSchema = v.partial(
  v.object({
    eulas: v.intersect([
      EulaListSchema,
      v.pipe(v.any(), v.description('A collection of EULA resources.')),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no more results.',
        ),
      ),
    ]),
  }),
)

export type ListEulasResponse = v.InferOutput<typeof ListEulasResponseSchema>

export const LaunchProfileMembershipListSchema = v.pipe(
  v.array(LaunchProfileMembershipSchema),
  v.minLength(0),
  v.maxLength(20),
)

export type LaunchProfileMembershipList = v.InferOutput<typeof LaunchProfileMembershipListSchema>

export const ListLaunchProfileMembersResponseSchema = v.partial(
  v.object({
    members: v.intersect([
      LaunchProfileMembershipListSchema,
      v.pipe(v.any(), v.description('A list of members.')),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no more results.',
        ),
      ),
    ]),
  }),
)

export type ListLaunchProfileMembersResponse = v.InferOutput<
  typeof ListLaunchProfileMembersResponseSchema
>

export const LaunchProfileListSchema = v.array(LaunchProfileSchema)

export type LaunchProfileList = v.InferOutput<typeof LaunchProfileListSchema>

export const ListLaunchProfilesResponseSchema = v.partial(
  v.object({
    launchProfiles: v.intersect([
      LaunchProfileListSchema,
      v.pipe(v.any(), v.description('A collection of launch profiles.')),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no more results.',
        ),
      ),
    ]),
  }),
)

export type ListLaunchProfilesResponse = v.InferOutput<typeof ListLaunchProfilesResponseSchema>

export const ListStreamingImagesResponseSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no more results.',
        ),
      ),
    ]),
    streamingImages: v.intersect([
      StreamingImageListSchema,
      v.pipe(v.any(), v.description('A collection of streaming images.')),
    ]),
  }),
)

export type ListStreamingImagesResponse = v.InferOutput<typeof ListStreamingImagesResponseSchema>

export const StreamingSessionBackupListSchema = v.array(StreamingSessionBackupSchema)

export type StreamingSessionBackupList = v.InferOutput<typeof StreamingSessionBackupListSchema>

export const ListStreamingSessionBackupsResponseSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no more results.',
        ),
      ),
    ]),
    streamingSessionBackups: v.intersect([
      StreamingSessionBackupListSchema,
      v.pipe(v.any(), v.description('Information about the streaming session backups.')),
    ]),
  }),
)

export type ListStreamingSessionBackupsResponse = v.InferOutput<
  typeof ListStreamingSessionBackupsResponseSchema
>

export const StreamingSessionListSchema = v.array(StreamingSessionSchema)

export type StreamingSessionList = v.InferOutput<typeof StreamingSessionListSchema>

export const ListStreamingSessionsResponseSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no more results.',
        ),
      ),
    ]),
    sessions: v.intersect([
      StreamingSessionListSchema,
      v.pipe(v.any(), v.description('A collection of streaming sessions.')),
    ]),
  }),
)

export type ListStreamingSessionsResponse = v.InferOutput<
  typeof ListStreamingSessionsResponseSchema
>

export const StudioComponentListSchema = v.pipe(
  v.array(StudioComponentSchema),
  v.minLength(0),
  v.maxLength(50),
)

export type StudioComponentList = v.InferOutput<typeof StudioComponentListSchema>

export const ListStudioComponentsResponseSchema = v.partial(
  v.object({
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no more results.',
        ),
      ),
    ]),
    studioComponents: v.intersect([
      StudioComponentListSchema,
      v.pipe(v.any(), v.description('A collection of studio components.')),
    ]),
  }),
)

export type ListStudioComponentsResponse = v.InferOutput<typeof ListStudioComponentsResponseSchema>

export const StudioMembershipListSchema = v.pipe(
  v.array(StudioMembershipSchema),
  v.minLength(0),
  v.maxLength(20),
)

export type StudioMembershipList = v.InferOutput<typeof StudioMembershipListSchema>

export const ListStudioMembersResponseSchema = v.partial(
  v.object({
    members: v.intersect([
      StudioMembershipListSchema,
      v.pipe(v.any(), v.description('A list of admin members.')),
    ]),
    nextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no more results.',
        ),
      ),
    ]),
  }),
)

export type ListStudioMembersResponse = v.InferOutput<typeof ListStudioMembersResponseSchema>

export const StudioListSchema = v.array(StudioSchema)

export type StudioList = v.InferOutput<typeof StudioListSchema>

export const ListStudiosResponseSchema = v.object({
  nextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no more results.',
        ),
      ),
    ]),
  ),
  studios: v.intersect([
    StudioListSchema,
    v.pipe(v.any(), v.description('A collection of studios.')),
  ]),
})

export type ListStudiosResponse = v.InferOutput<typeof ListStudiosResponseSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    tags: v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        ),
      ),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const PutLaunchProfileMembersResponseSchema = v.partial(v.object({}))

export type PutLaunchProfileMembersResponse = v.InferOutput<
  typeof PutLaunchProfileMembersResponseSchema
>

export const NewLaunchProfileMemberSchema = v.pipe(
  v.object({
    persona: v.intersect([
      LaunchProfilePersonaSchema,
      v.pipe(v.any(), v.description('The persona.')),
    ]),
    principalId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The principal ID.'))]),
  }),
  v.description('A new member that is added to a launch profile.'),
)

export type NewLaunchProfileMember = v.InferOutput<typeof NewLaunchProfileMemberSchema>

export const PutStudioMembersResponseSchema = v.partial(v.object({}))

export type PutStudioMembersResponse = v.InferOutput<typeof PutStudioMembersResponseSchema>

export const NewStudioMemberSchema = v.pipe(
  v.object({
    persona: v.intersect([StudioPersonaSchema, v.pipe(v.any(), v.description('The persona.'))]),
    principalId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The principal ID.'))]),
  }),
  v.description("A new studio user's membership."),
)

export type NewStudioMember = v.InferOutput<typeof NewStudioMemberSchema>

export const StartStreamingSessionResponseSchema = v.partial(
  v.object({ session: StreamingSessionSchema }),
)

export type StartStreamingSessionResponse = v.InferOutput<
  typeof StartStreamingSessionResponseSchema
>

export const StartStudioSSOConfigurationRepairResponseSchema = v.object({
  studio: v.intersect([
    StudioSchema,
    v.pipe(v.any(), v.description('Information about a studio.')),
  ]),
})

export type StartStudioSSOConfigurationRepairResponse = v.InferOutput<
  typeof StartStudioSSOConfigurationRepairResponseSchema
>

export const StopStreamingSessionResponseSchema = v.partial(
  v.object({ session: StreamingSessionSchema }),
)

export type StopStreamingSessionResponse = v.InferOutput<typeof StopStreamingSessionResponseSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const UpdateLaunchProfileResponseSchema = v.partial(
  v.object({
    launchProfile: v.intersect([
      LaunchProfileSchema,
      v.pipe(v.any(), v.description('The launch profile.')),
    ]),
  }),
)

export type UpdateLaunchProfileResponse = v.InferOutput<typeof UpdateLaunchProfileResponseSchema>

export const UpdateLaunchProfileMemberResponseSchema = v.partial(
  v.object({
    member: v.intersect([
      LaunchProfileMembershipSchema,
      v.pipe(v.any(), v.description('The updated member. ')),
    ]),
  }),
)

export type UpdateLaunchProfileMemberResponse = v.InferOutput<
  typeof UpdateLaunchProfileMemberResponseSchema
>

export const UpdateStreamingImageResponseSchema = v.partial(
  v.object({ streamingImage: StreamingImageSchema }),
)

export type UpdateStreamingImageResponse = v.InferOutput<typeof UpdateStreamingImageResponseSchema>

export const UpdateStudioResponseSchema = v.object({
  studio: v.intersect([
    StudioSchema,
    v.pipe(v.any(), v.description('Information about a studio.')),
  ]),
})

export type UpdateStudioResponse = v.InferOutput<typeof UpdateStudioResponseSchema>

export const UpdateStudioComponentResponseSchema = v.partial(
  v.object({
    studioComponent: v.intersect([
      StudioComponentSchema,
      v.pipe(v.any(), v.description('Information about the studio component.')),
    ]),
  }),
)

export type UpdateStudioComponentResponse = v.InferOutput<
  typeof UpdateStudioComponentResponseSchema
>

export const ClientTokenSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const AcceptEulasRequestSchema = v.partial(
  v.object({
    eulaIds: v.intersect([EulaIdListSchema, v.pipe(v.any(), v.description('The EULA ID.'))]),
  }),
)

export type AcceptEulasRequest = v.InferOutput<typeof AcceptEulasRequestSchema>

export const StreamConfigurationCreateSchema = v.pipe(
  v.object({
    automaticTerminationMode: v.optional(
      v.intersect([
        AutomaticTerminationModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates if a streaming session created from this launch profile should be terminated automatically or retained without termination after being in a <code>STOPPED</code> state.</p> <ul> <li> <p>When <code>ACTIVATED</code>, the streaming session is scheduled for termination after being in the <code>STOPPED</code> state for the time specified in <code>maxStoppedSessionLengthInMinutes</code>.</p> </li> <li> <p>When <code>DEACTIVATED</code>, the streaming session can remain in the <code>STOPPED</code> state indefinitely.</p> </li> </ul> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>. When allowed, the default value for this parameter is <code>DEACTIVATED</code>.</p>',
          ),
        ),
      ]),
    ),
    clipboardMode: v.intersect([
      StreamingClipboardModeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Allows or deactivates the use of the system clipboard to copy and paste between the streaming session and streaming client.',
        ),
      ),
    ]),
    ec2InstanceTypes: v.intersect([
      StreamingInstanceTypeListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The EC2 instance types that users can select from when launching a streaming session with this launch profile.',
        ),
      ),
    ]),
    maxSessionLengthInMinutes: v.optional(
      v.intersect([
        StreamConfigurationMaxSessionLengthInMinutesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The length of time, in minutes, that a streaming session can be active before it is stopped or terminated. After this point, Nimble Studio automatically terminates or stops the session. The default length of time is 690 minutes, and the maximum length of time is 30 days.',
          ),
        ),
      ]),
    ),
    maxStoppedSessionLengthInMinutes: v.optional(
      v.intersect([
        StreamConfigurationMaxStoppedSessionLengthInMinutesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Integer that determines if you can start and stop your sessions and how long a session can stay in the <code>STOPPED</code> state. The default value is 0. The maximum value is 5760.</p> <p>This field is allowed only when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code> and <code>automaticTerminationMode</code> is <code>ACTIVATED</code>.</p> <p>If the value is set to 0, your sessions can’t be <code>STOPPED</code>. If you then call <code>StopStreamingSession</code>, the session fails. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be terminated (instead of <code>STOPPED</code>).</p> <p>If the value is set to a positive number, the session can be stopped. You can call <code>StopStreamingSession</code> to stop sessions in the <code>READY</code> state. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be stopped (instead of terminated).</p>',
          ),
        ),
      ]),
    ),
    sessionBackup: v.optional(
      v.intersect([
        StreamConfigurationSessionBackupSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configures how streaming sessions are backed up when launched from this launch profile.',
          ),
        ),
      ]),
    ),
    sessionPersistenceMode: v.optional(
      v.intersect([
        SessionPersistenceModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determine if a streaming session created from this launch profile can configure persistent storage. This means that <code>volumeConfiguration</code> and <code>automaticTerminationMode</code> are configured.',
          ),
        ),
      ]),
    ),
    sessionStorage: v.optional(
      v.intersect([
        StreamConfigurationSessionStorageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The upload storage for a streaming workstation that is created using this launch profile.',
          ),
        ),
      ]),
    ),
    streamingImageIds: v.intersect([
      StreamingImageIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The streaming images that users can select from when launching a streaming session with this launch profile.',
        ),
      ),
    ]),
    volumeConfiguration: v.optional(
      v.intersect([
        VolumeConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Custom volume configuration for the root volumes that are attached to streaming sessions.</p> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Configuration for streaming workstations created using this launch profile.'),
)

export type StreamConfigurationCreate = v.InferOutput<typeof StreamConfigurationCreateSchema>

export const CreateLaunchProfileRequestSchema = v.object({
  description: v.optional(
    v.intersect([
      LaunchProfileDescriptionSchema,
      v.pipe(v.any(), v.description('The description.')),
    ]),
  ),
  ec2SubnetIds: v.intersect([
    EC2SubnetIdListSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the IDs of the EC2 subnets where streaming sessions will be accessible from. These subnets must support the specified instance types. ',
      ),
    ),
  ]),
  launchProfileProtocolVersions: v.intersect([
    LaunchProfileProtocolVersionListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
      ),
    ),
  ]),
  name: v.intersect([
    LaunchProfileNameSchema,
    v.pipe(v.any(), v.description('The name for the launch profile.')),
  ]),
  streamConfiguration: v.intersect([
    StreamConfigurationCreateSchema,
    v.pipe(v.any(), v.description('A configuration for a streaming session.')),
  ]),
  studioComponentIds: v.intersect([
    LaunchProfileStudioComponentIdListSchema,
    v.pipe(
      v.any(),
      v.description(
        'Unique identifiers for a collection of studio components that can be used with this launch profile.',
      ),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        ),
      ),
    ]),
  ),
})

export type CreateLaunchProfileRequest = v.InferOutput<typeof CreateLaunchProfileRequestSchema>

export const CreateStreamingImageRequestSchema = v.object({
  description: v.optional(
    v.intersect([
      StreamingImageDescriptionSchema,
      v.pipe(v.any(), v.description('A human-readable description of the streaming image.')),
    ]),
  ),
  ec2ImageId: v.intersect([
    EC2ImageIdSchema,
    v.pipe(
      v.any(),
      v.description('The ID of an EC2 machine image with which to create this streaming image.'),
    ),
  ]),
  name: v.intersect([
    StreamingImageNameSchema,
    v.pipe(v.any(), v.description('A friendly name for a streaming image resource.')),
  ]),
  tags: v.optional(
    v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        ),
      ),
    ]),
  ),
})

export type CreateStreamingImageRequest = v.InferOutput<typeof CreateStreamingImageRequestSchema>

export const CreateStreamingSessionRequestSchema = v.object({
  ec2InstanceType: v.optional(
    v.intersect([
      StreamingInstanceTypeSchema,
      v.pipe(v.any(), v.description('The EC2 Instance type used for the streaming session.')),
    ]),
  ),
  launchProfileId: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the launch profile used to control access from the streaming session.',
      ),
    ),
  ]),
  ownedBy: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The user ID of the user that owns the streaming session. The user that owns the session will be logging into the session and interacting with the virtual workstation.',
        ),
      ),
    ]),
  ),
  streamingImageId: v.optional(
    v.intersect([
      StreamingImageIdSchema,
      v.pipe(v.any(), v.description('The ID of the streaming image.')),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        ),
      ),
    ]),
  ),
})

export type CreateStreamingSessionRequest = v.InferOutput<
  typeof CreateStreamingSessionRequestSchema
>

export const StreamingSessionStreamExpirationInSecondsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(60),
  v.maxValue(3600),
)

export type StreamingSessionStreamExpirationInSeconds = v.InferOutput<
  typeof StreamingSessionStreamExpirationInSecondsSchema
>

export const CreateStreamingSessionStreamRequestSchema = v.partial(
  v.object({
    expirationInSeconds: v.intersect([
      StreamingSessionStreamExpirationInSecondsSchema,
      v.pipe(v.any(), v.description('The expiration time in seconds.')),
    ]),
  }),
)

export type CreateStreamingSessionStreamRequest = v.InferOutput<
  typeof CreateStreamingSessionStreamRequestSchema
>

export const CreateStudioComponentRequestSchema = v.object({
  configuration: v.optional(
    v.intersect([
      StudioComponentConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The configuration of the studio component, based on component type.'),
      ),
    ]),
  ),
  description: v.optional(
    v.intersect([
      StudioComponentDescriptionSchema,
      v.pipe(v.any(), v.description('The description.')),
    ]),
  ),
  ec2SecurityGroupIds: v.optional(
    v.intersect([
      StudioComponentSecurityGroupIdListSchema,
      v.pipe(
        v.any(),
        v.description('The EC2 security groups that control access to the studio component.'),
      ),
    ]),
  ),
  initializationScripts: v.optional(
    v.intersect([
      StudioComponentInitializationScriptListSchema,
      v.pipe(v.any(), v.description('Initialization scripts for studio components.')),
    ]),
  ),
  name: v.intersect([
    StudioComponentNameSchema,
    v.pipe(v.any(), v.description('The name for the studio component.')),
  ]),
  runtimeRoleArn: v.optional(
    v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'An IAM role attached to a Studio Component that gives the studio component access to Amazon Web Services resources at anytime while the instance is running. ',
        ),
      ),
    ]),
  ),
  scriptParameters: v.optional(
    v.intersect([
      StudioComponentScriptParameterKeyValueListSchema,
      v.pipe(v.any(), v.description('Parameters for the studio component scripts.')),
    ]),
  ),
  secureInitializationRoleArn: v.optional(
    v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'An IAM role attached to Studio Component when the system initialization script runs which give the studio component access to Amazon Web Services resources when the system initialization script runs.',
        ),
      ),
    ]),
  ),
  subtype: v.optional(
    v.intersect([
      StudioComponentSubtypeSchema,
      v.pipe(v.any(), v.description('The specific subtype of a studio component.')),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        ),
      ),
    ]),
  ),
  type: v.intersect([
    StudioComponentTypeSchema,
    v.pipe(v.any(), v.description('The type of the studio component.')),
  ]),
})

export type CreateStudioComponentRequest = v.InferOutput<typeof CreateStudioComponentRequestSchema>

export const CreateStudioRequestSchema = v.object({
  adminRoleArn: v.intersect([
    RoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The IAM role that studio admins will assume when logging in to the Nimble Studio portal.',
      ),
    ),
  ]),
  displayName: v.intersect([
    StudioDisplayNameSchema,
    v.pipe(v.any(), v.description('A friendly name for the studio.')),
  ]),
  studioEncryptionConfiguration: v.optional(
    v.intersect([
      StudioEncryptionConfigurationSchema,
      v.pipe(v.any(), v.description('The studio encryption configuration.')),
    ]),
  ),
  studioName: v.intersect([
    StudioNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The studio name that is used in the URL of the Nimble Studio portal when accessed by Nimble Studio users.',
      ),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        ),
      ),
    ]),
  ),
  userRoleArn: v.intersect([
    RoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The IAM role that studio users will assume when logging in to the Nimble Studio portal.',
      ),
    ),
  ]),
})

export type CreateStudioRequest = v.InferOutput<typeof CreateStudioRequestSchema>

export const DeleteLaunchProfileMemberRequestSchema = v.partial(v.object({}))

export type DeleteLaunchProfileMemberRequest = v.InferOutput<
  typeof DeleteLaunchProfileMemberRequestSchema
>

export const DeleteLaunchProfileRequestSchema = v.partial(v.object({}))

export type DeleteLaunchProfileRequest = v.InferOutput<typeof DeleteLaunchProfileRequestSchema>

export const DeleteStreamingImageRequestSchema = v.partial(v.object({}))

export type DeleteStreamingImageRequest = v.InferOutput<typeof DeleteStreamingImageRequestSchema>

export const DeleteStreamingSessionRequestSchema = v.partial(v.object({}))

export type DeleteStreamingSessionRequest = v.InferOutput<
  typeof DeleteStreamingSessionRequestSchema
>

export const DeleteStudioComponentRequestSchema = v.partial(v.object({}))

export type DeleteStudioComponentRequest = v.InferOutput<typeof DeleteStudioComponentRequestSchema>

export const DeleteStudioMemberRequestSchema = v.partial(v.object({}))

export type DeleteStudioMemberRequest = v.InferOutput<typeof DeleteStudioMemberRequestSchema>

export const DeleteStudioRequestSchema = v.partial(v.object({}))

export type DeleteStudioRequest = v.InferOutput<typeof DeleteStudioRequestSchema>

export const GetEulaRequestSchema = v.partial(v.object({}))

export type GetEulaRequest = v.InferOutput<typeof GetEulaRequestSchema>

export const GetLaunchProfileDetailsRequestSchema = v.partial(v.object({}))

export type GetLaunchProfileDetailsRequest = v.InferOutput<
  typeof GetLaunchProfileDetailsRequestSchema
>

export const StringListSchema = v.array(StringSchema)

export type StringList = v.InferOutput<typeof StringListSchema>

export const GetLaunchProfileInitializationRequestSchema = v.partial(v.object({}))

export type GetLaunchProfileInitializationRequest = v.InferOutput<
  typeof GetLaunchProfileInitializationRequestSchema
>

export const GetLaunchProfileMemberRequestSchema = v.partial(v.object({}))

export type GetLaunchProfileMemberRequest = v.InferOutput<
  typeof GetLaunchProfileMemberRequestSchema
>

export const GetLaunchProfileRequestSchema = v.partial(v.object({}))

export type GetLaunchProfileRequest = v.InferOutput<typeof GetLaunchProfileRequestSchema>

export const GetStreamingImageRequestSchema = v.partial(v.object({}))

export type GetStreamingImageRequest = v.InferOutput<typeof GetStreamingImageRequestSchema>

export const GetStreamingSessionBackupRequestSchema = v.partial(v.object({}))

export type GetStreamingSessionBackupRequest = v.InferOutput<
  typeof GetStreamingSessionBackupRequestSchema
>

export const GetStreamingSessionRequestSchema = v.partial(v.object({}))

export type GetStreamingSessionRequest = v.InferOutput<typeof GetStreamingSessionRequestSchema>

export const GetStreamingSessionStreamRequestSchema = v.partial(v.object({}))

export type GetStreamingSessionStreamRequest = v.InferOutput<
  typeof GetStreamingSessionStreamRequestSchema
>

export const GetStudioComponentRequestSchema = v.partial(v.object({}))

export type GetStudioComponentRequest = v.InferOutput<typeof GetStudioComponentRequestSchema>

export const GetStudioMemberRequestSchema = v.partial(v.object({}))

export type GetStudioMemberRequest = v.InferOutput<typeof GetStudioMemberRequestSchema>

export const GetStudioRequestSchema = v.partial(v.object({}))

export type GetStudioRequest = v.InferOutput<typeof GetStudioRequestSchema>

export const LaunchProfileStateListSchema = v.array(LaunchProfileStateSchema)

export type LaunchProfileStateList = v.InferOutput<typeof LaunchProfileStateListSchema>

export const ListEulaAcceptancesRequestSchema = v.partial(v.object({}))

export type ListEulaAcceptancesRequest = v.InferOutput<typeof ListEulaAcceptancesRequestSchema>

export const ListEulasRequestSchema = v.partial(v.object({}))

export type ListEulasRequest = v.InferOutput<typeof ListEulasRequestSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListLaunchProfileMembersRequestSchema = v.partial(v.object({}))

export type ListLaunchProfileMembersRequest = v.InferOutput<
  typeof ListLaunchProfileMembersRequestSchema
>

export const ListLaunchProfilesRequestSchema = v.partial(v.object({}))

export type ListLaunchProfilesRequest = v.InferOutput<typeof ListLaunchProfilesRequestSchema>

export const ListStreamingImagesRequestSchema = v.partial(v.object({}))

export type ListStreamingImagesRequest = v.InferOutput<typeof ListStreamingImagesRequestSchema>

export const ListStreamingSessionBackupsRequestSchema = v.partial(v.object({}))

export type ListStreamingSessionBackupsRequest = v.InferOutput<
  typeof ListStreamingSessionBackupsRequestSchema
>

export const ListStreamingSessionsRequestSchema = v.partial(v.object({}))

export type ListStreamingSessionsRequest = v.InferOutput<typeof ListStreamingSessionsRequestSchema>

export const StudioComponentStateListSchema = v.array(StudioComponentStateSchema)

export type StudioComponentStateList = v.InferOutput<typeof StudioComponentStateListSchema>

export const StudioComponentTypeListSchema = v.array(StudioComponentTypeSchema)

export type StudioComponentTypeList = v.InferOutput<typeof StudioComponentTypeListSchema>

export const ListStudioComponentsRequestSchema = v.partial(v.object({}))

export type ListStudioComponentsRequest = v.InferOutput<typeof ListStudioComponentsRequestSchema>

export const ListStudioMembersRequestSchema = v.partial(v.object({}))

export type ListStudioMembersRequest = v.InferOutput<typeof ListStudioMembersRequestSchema>

export const ListStudiosRequestSchema = v.partial(v.object({}))

export type ListStudiosRequest = v.InferOutput<typeof ListStudiosRequestSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const NewLaunchProfileMemberListSchema = v.pipe(
  v.array(NewLaunchProfileMemberSchema),
  v.minLength(1),
  v.maxLength(20),
)

export type NewLaunchProfileMemberList = v.InferOutput<typeof NewLaunchProfileMemberListSchema>

export const NewStudioMemberListSchema = v.pipe(
  v.array(NewStudioMemberSchema),
  v.minLength(1),
  v.maxLength(20),
)

export type NewStudioMemberList = v.InferOutput<typeof NewStudioMemberListSchema>

export const PutLaunchProfileMembersRequestSchema = v.object({
  identityStoreId: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The ID of the identity store.')),
  ]),
  members: v.intersect([
    NewLaunchProfileMemberListSchema,
    v.pipe(v.any(), v.description('A list of members.')),
  ]),
})

export type PutLaunchProfileMembersRequest = v.InferOutput<
  typeof PutLaunchProfileMembersRequestSchema
>

export const PutStudioMembersRequestSchema = v.object({
  identityStoreId: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The ID of the identity store.')),
  ]),
  members: v.intersect([
    NewStudioMemberListSchema,
    v.pipe(v.any(), v.description('A list of members.')),
  ]),
})

export type PutStudioMembersRequest = v.InferOutput<typeof PutStudioMembersRequestSchema>

export const StartStreamingSessionRequestSchema = v.partial(
  v.object({
    backupId: v.intersect([StringSchema, v.pipe(v.any(), v.description('The ID of the backup.'))]),
  }),
)

export type StartStreamingSessionRequest = v.InferOutput<typeof StartStreamingSessionRequestSchema>

export const StartStudioSSOConfigurationRepairRequestSchema = v.partial(v.object({}))

export type StartStudioSSOConfigurationRepairRequest = v.InferOutput<
  typeof StartStudioSSOConfigurationRepairRequestSchema
>

export const StopStreamingSessionRequestSchema = v.partial(
  v.object({
    volumeRetentionMode: v.intersect([
      VolumeRetentionModeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Adds additional instructions to a streaming session stop action to either retain the EBS volumes or delete the EBS volumes.',
        ),
      ),
    ]),
  }),
)

export type StopStreamingSessionRequest = v.InferOutput<typeof StopStreamingSessionRequestSchema>

export const TagResourceRequestSchema = v.partial(
  v.object({
    tags: v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        ),
      ),
    ]),
  }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateLaunchProfileMemberRequestSchema = v.object({
  persona: v.intersect([
    LaunchProfilePersonaSchema,
    v.pipe(v.any(), v.description('The persona.')),
  ]),
})

export type UpdateLaunchProfileMemberRequest = v.InferOutput<
  typeof UpdateLaunchProfileMemberRequestSchema
>

export const UpdateLaunchProfileRequestSchema = v.partial(
  v.object({
    description: v.intersect([
      LaunchProfileDescriptionSchema,
      v.pipe(v.any(), v.description('The description.')),
    ]),
    launchProfileProtocolVersions: v.intersect([
      LaunchProfileProtocolVersionListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
        ),
      ),
    ]),
    name: v.intersect([
      LaunchProfileNameSchema,
      v.pipe(v.any(), v.description('The name for the launch profile.')),
    ]),
    streamConfiguration: v.intersect([
      StreamConfigurationCreateSchema,
      v.pipe(v.any(), v.description('A configuration for a streaming session.')),
    ]),
    studioComponentIds: v.intersect([
      LaunchProfileStudioComponentIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique identifiers for a collection of studio components that can be used with this launch profile.',
        ),
      ),
    ]),
  }),
)

export type UpdateLaunchProfileRequest = v.InferOutput<typeof UpdateLaunchProfileRequestSchema>

export const UpdateStreamingImageRequestSchema = v.partial(
  v.object({
    description: v.intersect([
      StreamingImageDescriptionSchema,
      v.pipe(v.any(), v.description('The description.')),
    ]),
    name: v.intersect([
      StreamingImageNameSchema,
      v.pipe(v.any(), v.description('The name for the streaming image.')),
    ]),
  }),
)

export type UpdateStreamingImageRequest = v.InferOutput<typeof UpdateStreamingImageRequestSchema>

export const UpdateStudioComponentRequestSchema = v.partial(
  v.object({
    configuration: v.intersect([
      StudioComponentConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The configuration of the studio component, based on component type.'),
      ),
    ]),
    description: v.intersect([
      StudioComponentDescriptionSchema,
      v.pipe(v.any(), v.description('The description.')),
    ]),
    ec2SecurityGroupIds: v.intersect([
      StudioComponentSecurityGroupIdListSchema,
      v.pipe(
        v.any(),
        v.description('The EC2 security groups that control access to the studio component.'),
      ),
    ]),
    initializationScripts: v.intersect([
      StudioComponentInitializationScriptListSchema,
      v.pipe(v.any(), v.description('Initialization scripts for studio components.')),
    ]),
    name: v.intersect([
      StudioComponentNameSchema,
      v.pipe(v.any(), v.description('The name for the studio component.')),
    ]),
    runtimeRoleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'An IAM role attached to a Studio Component that gives the studio component access to Amazon Web Services resources at anytime while the instance is running. ',
        ),
      ),
    ]),
    scriptParameters: v.intersect([
      StudioComponentScriptParameterKeyValueListSchema,
      v.pipe(v.any(), v.description('Parameters for the studio component scripts.')),
    ]),
    secureInitializationRoleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'An IAM role attached to Studio Component when the system initialization script runs which give the studio component access to Amazon Web Services resources when the system initialization script runs.',
        ),
      ),
    ]),
    subtype: v.intersect([
      StudioComponentSubtypeSchema,
      v.pipe(v.any(), v.description('The specific subtype of a studio component.')),
    ]),
    type: v.intersect([
      StudioComponentTypeSchema,
      v.pipe(v.any(), v.description('The type of the studio component.')),
    ]),
  }),
)

export type UpdateStudioComponentRequest = v.InferOutput<typeof UpdateStudioComponentRequestSchema>

export const UpdateStudioRequestSchema = v.partial(
  v.object({
    adminRoleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The IAM role that Studio Admins will assume when logging in to the Nimble Studio portal.',
        ),
      ),
    ]),
    displayName: v.intersect([
      StudioDisplayNameSchema,
      v.pipe(v.any(), v.description('A friendly name for the studio.')),
    ]),
    userRoleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The IAM role that Studio Users will assume when logging in to the Nimble Studio portal.',
        ),
      ),
    ]),
  }),
)

export type UpdateStudioRequest = v.InferOutput<typeof UpdateStudioRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const get20200801StudiosStudioIdEulaAcceptancesHandler = defineHandler({
  param: v.object({ studioId: v.string() }),
  query: v.partial(
    v.object({
      eulaIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StringSchema),
      ),
      nextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListEulaAcceptancesResponseSchema,
})

export const post20200801StudiosStudioIdEulaAcceptancesHandler = defineHandler({
  param: v.object({ studioId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
      'x-amz-client-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    }),
  ),
  json: v.partial(
    v.object({ eulaIds: v.pipe(v.array(StringSchema), v.description('The EULA ID.')) }),
  ),
  response: AcceptEulasResponseSchema,
})

export const get20200801StudiosStudioIdLaunchProfilesHandler = defineHandler({
  param: v.object({ studioId: v.string() }),
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      nextToken: v.string(),
      principalId: v.string(),
      states: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(LaunchProfileStateSchema),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListLaunchProfilesResponseSchema,
})

export const post20200801StudiosStudioIdLaunchProfilesHandler = defineHandler({
  param: v.object({ studioId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
      'x-amz-client-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    }),
  ),
  json: v.object({
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
        v.description('A human-readable description of the launch profile.'),
      ),
    ),
    ec2SubnetIds: v.pipe(
      v.pipe(v.array(EC2SubnetIdSchema), v.minLength(0), v.maxLength(6)),
      v.description(
        'Specifies the IDs of the EC2 subnets where streaming sessions will be accessible from. These subnets must support the specified instance types. ',
      ),
    ),
    launchProfileProtocolVersions: v.pipe(
      v.array(LaunchProfileProtocolVersionSchema),
      v.description(
        'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description('The name for the launch profile.'),
    ),
    streamConfiguration: v.pipe(
      v.partial(
        v.object({
          automaticTerminationMode: v.intersect([
            AutomaticTerminationModeSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Indicates if a streaming session created from this launch profile should be terminated automatically or retained without termination after being in a <code>STOPPED</code> state.</p> <ul> <li> <p>When <code>ACTIVATED</code>, the streaming session is scheduled for termination after being in the <code>STOPPED</code> state for the time specified in <code>maxStoppedSessionLengthInMinutes</code>.</p> </li> <li> <p>When <code>DEACTIVATED</code>, the streaming session can remain in the <code>STOPPED</code> state indefinitely.</p> </li> </ul> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>. When allowed, the default value for this parameter is <code>DEACTIVATED</code>.</p>',
              ),
            ),
          ]),
          clipboardMode: v.intersect([
            StreamingClipboardModeSchema,
            v.pipe(
              v.any(),
              v.description(
                'Allows or deactivates the use of the system clipboard to copy and paste between the streaming session and streaming client.',
              ),
            ),
          ]),
          ec2InstanceTypes: v.intersect([
            StreamingInstanceTypeListSchema,
            v.pipe(
              v.any(),
              v.description(
                'The EC2 instance types that users can select from when launching a streaming session with this launch profile.',
              ),
            ),
          ]),
          maxSessionLengthInMinutes: v.intersect([
            StreamConfigurationMaxSessionLengthInMinutesSchema,
            v.pipe(
              v.any(),
              v.description(
                'The length of time, in minutes, that a streaming session can be active before it is stopped or terminated. After this point, Nimble Studio automatically terminates or stops the session. The default length of time is 690 minutes, and the maximum length of time is 30 days.',
              ),
            ),
          ]),
          maxStoppedSessionLengthInMinutes: v.intersect([
            StreamConfigurationMaxStoppedSessionLengthInMinutesSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Integer that determines if you can start and stop your sessions and how long a session can stay in the <code>STOPPED</code> state. The default value is 0. The maximum value is 5760.</p> <p>This field is allowed only when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code> and <code>automaticTerminationMode</code> is <code>ACTIVATED</code>.</p> <p>If the value is set to 0, your sessions can’t be <code>STOPPED</code>. If you then call <code>StopStreamingSession</code>, the session fails. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be terminated (instead of <code>STOPPED</code>).</p> <p>If the value is set to a positive number, the session can be stopped. You can call <code>StopStreamingSession</code> to stop sessions in the <code>READY</code> state. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be stopped (instead of terminated).</p>',
              ),
            ),
          ]),
          sessionBackup: v.intersect([
            StreamConfigurationSessionBackupSchema,
            v.pipe(
              v.any(),
              v.description(
                'Configures how streaming sessions are backed up when launched from this launch profile.',
              ),
            ),
          ]),
          sessionPersistenceMode: v.intersect([
            SessionPersistenceModeSchema,
            v.pipe(
              v.any(),
              v.description(
                'Determine if a streaming session created from this launch profile can configure persistent storage. This means that <code>volumeConfiguration</code> and <code>automaticTerminationMode</code> are configured.',
              ),
            ),
          ]),
          sessionStorage: v.intersect([
            StreamConfigurationSessionStorageSchema,
            v.pipe(
              v.any(),
              v.description(
                'The upload storage for a streaming workstation that is created using this launch profile.',
              ),
            ),
          ]),
          streamingImageIds: v.intersect([
            StreamingImageIdListSchema,
            v.pipe(
              v.any(),
              v.description(
                'The streaming images that users can select from when launching a streaming session with this launch profile.',
              ),
            ),
          ]),
          volumeConfiguration: v.intersect([
            VolumeConfigurationSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Custom volume configuration for the root volumes that are attached to streaming sessions.</p> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>.</p>',
              ),
            ),
          ]),
        }),
      ),
      v.description('Configuration for streaming workstations created using this launch profile.'),
    ),
    studioComponentIds: v.pipe(
      v.pipe(v.array(StringSchema), v.minLength(1), v.maxLength(100)),
      v.description(
        'Unique identifiers for a collection of studio components that can be used with this launch profile.',
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        ),
      ),
    ),
  }),
  response: CreateLaunchProfileResponseSchema,
})

export const get20200801StudiosStudioIdStreamingImagesHandler = defineHandler({
  param: v.object({ studioId: v.string() }),
  query: v.partial(v.object({ nextToken: v.string(), owner: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListStreamingImagesResponseSchema,
})

export const post20200801StudiosStudioIdStreamingImagesHandler = defineHandler({
  param: v.object({ studioId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
      'x-amz-client-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    }),
  ),
  json: v.object({
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
        v.description('The description.'),
      ),
    ),
    ec2ImageId: v.pipe(
      v.pipe(v.string(), v.regex(/^ami-[0-9A-z]+$/)),
      v.description('The ID of an EC2 machine image with which to create this streaming image.'),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
      v.description('A friendly name for a streaming image resource.'),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        ),
      ),
    ),
  }),
  response: CreateStreamingImageResponseSchema,
})

export const get20200801StudiosStudioIdStreamingSessionsHandler = defineHandler({
  param: v.object({ studioId: v.string() }),
  query: v.partial(
    v.object({
      createdBy: v.string(),
      nextToken: v.string(),
      ownedBy: v.string(),
      sessionIds: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListStreamingSessionsResponseSchema,
})

export const post20200801StudiosStudioIdStreamingSessionsHandler = defineHandler({
  param: v.object({ studioId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
      'x-amz-client-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    }),
  ),
  json: v.object({
    ec2InstanceType: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description('The EC2 Instance type used for the streaming session.'),
      ),
    ),
    launchProfileId: v.pipe(
      v.string(),
      v.description(
        'The ID of the launch profile used to control access from the streaming session.',
      ),
    ),
    ownedBy: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The user ID of the user that owns the streaming session. The user that owns the session will be logging into the session and interacting with the virtual workstation.',
        ),
      ),
    ),
    streamingImageId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]*$/), v.minCodePoints(0), v.maxCodePoints(22)),
        v.description('The ID of the streaming image.'),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        ),
      ),
    ),
  }),
  response: CreateStreamingSessionResponseSchema,
})

export const post20200801StudiosStudioIdStreamingSessionsSessionIdStreamsHandler = defineHandler({
  param: v.object({ sessionId: v.string(), studioId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
      'x-amz-client-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    }),
  ),
  json: v.partial(
    v.object({
      expirationInSeconds: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(3600)),
        v.description('The expiration time in seconds.'),
      ),
    }),
  ),
  response: CreateStreamingSessionStreamResponseSchema,
})

export const get20200801StudiosHandler = defineHandler({
  query: v.partial(v.object({ nextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListStudiosResponseSchema,
})

export const post20200801StudiosHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
      'x-amz-client-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    }),
  ),
  json: v.object({
    adminRoleArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
      v.description(
        'The IAM role that studio admins will assume when logging in to the Nimble Studio portal.',
      ),
    ),
    displayName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
      v.description('A friendly name for the studio.'),
    ),
    studioEncryptionConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            keyArn: v.intersect([
              StudioEncryptionConfigurationKeyArnSchema,
              v.pipe(
                v.any(),
                v.description('The ARN for a KMS key that is used to encrypt studio data.'),
              ),
            ]),
            keyType: v.intersect([
              StudioEncryptionConfigurationKeyTypeSchema,
              v.pipe(
                v.any(),
                v.description('The type of KMS key that is used to encrypt studio data.'),
              ),
            ]),
          }),
        ),
        v.description('Configuration of the encryption method that is used for the studio.'),
      ),
    ),
    studioName: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z0-9]*$/), v.minCodePoints(3), v.maxCodePoints(64)),
      v.description(
        'The studio name that is used in the URL of the Nimble Studio portal when accessed by Nimble Studio users.',
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        ),
      ),
    ),
    userRoleArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
      v.description(
        'The IAM role that studio users will assume when logging in to the Nimble Studio portal.',
      ),
    ),
  }),
  response: CreateStudioResponseSchema,
})

export const get20200801StudiosStudioIdStudioComponentsHandler = defineHandler({
  param: v.object({ studioId: v.string() }),
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      nextToken: v.string(),
      states: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StudioComponentStateSchema),
      ),
      types: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StudioComponentTypeSchema),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListStudioComponentsResponseSchema,
})

export const post20200801StudiosStudioIdStudioComponentsHandler = defineHandler({
  param: v.object({ studioId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
      'x-amz-client-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    }),
  ),
  json: v.object({
    configuration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            activeDirectoryConfiguration: v.intersect([
              ActiveDirectoryConfigurationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The configuration for a Directory Service for Microsoft Active Directory studio resource.',
                ),
              ),
            ]),
            computeFarmConfiguration: v.intersect([
              ComputeFarmConfigurationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The configuration for a render farm that is associated with a studio resource.',
                ),
              ),
            ]),
            licenseServiceConfiguration: v.intersect([
              LicenseServiceConfigurationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The configuration for a license service that is associated with a studio resource.',
                ),
              ),
            ]),
            sharedFileSystemConfiguration: v.intersect([
              SharedFileSystemConfigurationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The configuration for a shared file storage system that is associated with a studio resource.',
                ),
              ),
            ]),
          }),
        ),
        v.description('The configuration of the studio component, based on component type.'),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
        v.description('The description.'),
      ),
    ),
    ec2SecurityGroupIds: v.optional(
      v.pipe(
        v.pipe(v.array(SecurityGroupIdSchema), v.minLength(0), v.maxLength(30)),
        v.description('The EC2 security groups that control access to the studio component.'),
      ),
    ),
    initializationScripts: v.optional(
      v.pipe(
        v.array(StudioComponentInitializationScriptSchema),
        v.description('Initialization scripts for studio components.'),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
      v.description('The name for the studio component.'),
    ),
    runtimeRoleArn: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
        v.description(
          'An IAM role attached to a Studio Component that gives the studio component access to Amazon Web Services resources at anytime while the instance is running. ',
        ),
      ),
    ),
    scriptParameters: v.optional(
      v.pipe(
        v.pipe(v.array(ScriptParameterKeyValueSchema), v.minLength(0), v.maxLength(30)),
        v.description('Parameters for the studio component scripts.'),
      ),
    ),
    secureInitializationRoleArn: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
        v.description(
          'An IAM role attached to Studio Component when the system initialization script runs which give the studio component access to Amazon Web Services resources when the system initialization script runs.',
        ),
      ),
    ),
    subtype: v.optional(
      v.pipe(
        v.picklist([
          'AWS_MANAGED_MICROSOFT_AD',
          'AMAZON_FSX_FOR_WINDOWS',
          'AMAZON_FSX_FOR_LUSTRE',
          'CUSTOM',
        ]),
        v.description('The specific subtype of a studio component.'),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        ),
      ),
    ),
    type: v.pipe(
      v.picklist([
        'ACTIVE_DIRECTORY',
        'SHARED_FILE_SYSTEM',
        'COMPUTE_FARM',
        'LICENSE_SERVICE',
        'CUSTOM',
      ]),
      v.description('The type of the studio component.'),
    ),
  }),
  response: CreateStudioComponentResponseSchema,
})

export const get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdHandler = defineHandler({
  param: v.object({ launchProfileId: v.string(), studioId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetLaunchProfileResponseSchema,
})

export const delete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdHandler = defineHandler({
  param: v.object({ launchProfileId: v.string(), studioId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
      'x-amz-client-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    }),
  ),
  response: DeleteLaunchProfileResponseSchema,
})

export const patch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdHandler = defineHandler({
  param: v.object({ launchProfileId: v.string(), studioId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
      'x-amz-client-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    }),
  ),
  json: v.partial(
    v.object({
      description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
        v.description('A human-readable description of the launch profile.'),
      ),
      launchProfileProtocolVersions: v.pipe(
        v.array(LaunchProfileProtocolVersionSchema),
        v.description(
          'The version number of the protocol that is used by the launch profile. The only valid version is "2021-03-31".',
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('The name for the launch profile.'),
      ),
      streamConfiguration: v.pipe(
        v.partial(
          v.object({
            automaticTerminationMode: v.intersect([
              AutomaticTerminationModeSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Indicates if a streaming session created from this launch profile should be terminated automatically or retained without termination after being in a <code>STOPPED</code> state.</p> <ul> <li> <p>When <code>ACTIVATED</code>, the streaming session is scheduled for termination after being in the <code>STOPPED</code> state for the time specified in <code>maxStoppedSessionLengthInMinutes</code>.</p> </li> <li> <p>When <code>DEACTIVATED</code>, the streaming session can remain in the <code>STOPPED</code> state indefinitely.</p> </li> </ul> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>. When allowed, the default value for this parameter is <code>DEACTIVATED</code>.</p>',
                ),
              ),
            ]),
            clipboardMode: v.intersect([
              StreamingClipboardModeSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Allows or deactivates the use of the system clipboard to copy and paste between the streaming session and streaming client.',
                ),
              ),
            ]),
            ec2InstanceTypes: v.intersect([
              StreamingInstanceTypeListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The EC2 instance types that users can select from when launching a streaming session with this launch profile.',
                ),
              ),
            ]),
            maxSessionLengthInMinutes: v.intersect([
              StreamConfigurationMaxSessionLengthInMinutesSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The length of time, in minutes, that a streaming session can be active before it is stopped or terminated. After this point, Nimble Studio automatically terminates or stops the session. The default length of time is 690 minutes, and the maximum length of time is 30 days.',
                ),
              ),
            ]),
            maxStoppedSessionLengthInMinutes: v.intersect([
              StreamConfigurationMaxStoppedSessionLengthInMinutesSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Integer that determines if you can start and stop your sessions and how long a session can stay in the <code>STOPPED</code> state. The default value is 0. The maximum value is 5760.</p> <p>This field is allowed only when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code> and <code>automaticTerminationMode</code> is <code>ACTIVATED</code>.</p> <p>If the value is set to 0, your sessions can’t be <code>STOPPED</code>. If you then call <code>StopStreamingSession</code>, the session fails. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be terminated (instead of <code>STOPPED</code>).</p> <p>If the value is set to a positive number, the session can be stopped. You can call <code>StopStreamingSession</code> to stop sessions in the <code>READY</code> state. If the time that a session stays in the <code>READY</code> state exceeds the <code>maxSessionLengthInMinutes</code> value, the session will automatically be stopped (instead of terminated).</p>',
                ),
              ),
            ]),
            sessionBackup: v.intersect([
              StreamConfigurationSessionBackupSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Configures how streaming sessions are backed up when launched from this launch profile.',
                ),
              ),
            ]),
            sessionPersistenceMode: v.intersect([
              SessionPersistenceModeSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Determine if a streaming session created from this launch profile can configure persistent storage. This means that <code>volumeConfiguration</code> and <code>automaticTerminationMode</code> are configured.',
                ),
              ),
            ]),
            sessionStorage: v.intersect([
              StreamConfigurationSessionStorageSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The upload storage for a streaming workstation that is created using this launch profile.',
                ),
              ),
            ]),
            streamingImageIds: v.intersect([
              StreamingImageIdListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The streaming images that users can select from when launching a streaming session with this launch profile.',
                ),
              ),
            ]),
            volumeConfiguration: v.intersect([
              VolumeConfigurationSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Custom volume configuration for the root volumes that are attached to streaming sessions.</p> <p>This parameter is only allowed when <code>sessionPersistenceMode</code> is <code>ACTIVATED</code>.</p>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Configuration for streaming workstations created using this launch profile.',
        ),
      ),
      studioComponentIds: v.pipe(
        v.pipe(v.array(StringSchema), v.minLength(1), v.maxLength(100)),
        v.description(
          'Unique identifiers for a collection of studio components that can be used with this launch profile.',
        ),
      ),
    }),
  ),
  response: UpdateLaunchProfileResponseSchema,
})

export const get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdHandler =
  defineHandler({
    param: v.object({ launchProfileId: v.string(), principalId: v.string(), studioId: v.string() }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: GetLaunchProfileMemberResponseSchema,
  })

export const delete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdHandler =
  defineHandler({
    param: v.object({ launchProfileId: v.string(), principalId: v.string(), studioId: v.string() }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
        'x-amz-client-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      }),
    ),
    response: DeleteLaunchProfileMemberResponseSchema,
  })

export const patch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdHandler =
  defineHandler({
    param: v.object({ launchProfileId: v.string(), principalId: v.string(), studioId: v.string() }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
        'x-amz-client-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      }),
    ),
    json: v.object({ persona: v.pipe(v.literal('USER'), v.description('The persona.')) }),
    response: UpdateLaunchProfileMemberResponseSchema,
  })

export const get20200801StudiosStudioIdStreamingImagesStreamingImageIdHandler = defineHandler({
  param: v.object({ streamingImageId: v.string(), studioId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetStreamingImageResponseSchema,
})

export const delete20200801StudiosStudioIdStreamingImagesStreamingImageIdHandler = defineHandler({
  param: v.object({ streamingImageId: v.string(), studioId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
      'x-amz-client-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    }),
  ),
  response: DeleteStreamingImageResponseSchema,
})

export const patch20200801StudiosStudioIdStreamingImagesStreamingImageIdHandler = defineHandler({
  param: v.object({ streamingImageId: v.string(), studioId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
      'x-amz-client-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    }),
  ),
  json: v.partial(
    v.object({
      description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
        v.description('The description.'),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
        v.description('A friendly name for a streaming image resource.'),
      ),
    }),
  ),
  response: UpdateStreamingImageResponseSchema,
})

export const get20200801StudiosStudioIdStreamingSessionsSessionIdHandler = defineHandler({
  param: v.object({ sessionId: v.string(), studioId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetStreamingSessionResponseSchema,
})

export const delete20200801StudiosStudioIdStreamingSessionsSessionIdHandler = defineHandler({
  param: v.object({ sessionId: v.string(), studioId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
      'x-amz-client-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    }),
  ),
  response: DeleteStreamingSessionResponseSchema,
})

export const get20200801StudiosStudioIdHandler = defineHandler({
  param: v.object({ studioId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetStudioResponseSchema,
})

export const delete20200801StudiosStudioIdHandler = defineHandler({
  param: v.object({ studioId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
      'x-amz-client-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    }),
  ),
  response: DeleteStudioResponseSchema,
})

export const patch20200801StudiosStudioIdHandler = defineHandler({
  param: v.object({ studioId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
      'x-amz-client-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    }),
  ),
  json: v.partial(
    v.object({
      adminRoleArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
        v.description(
          'The IAM role that Studio Admins will assume when logging in to the Nimble Studio portal.',
        ),
      ),
      displayName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
        v.description('A friendly name for the studio.'),
      ),
      userRoleArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
        v.description(
          'The IAM role that Studio Users will assume when logging in to the Nimble Studio portal.',
        ),
      ),
    }),
  ),
  response: UpdateStudioResponseSchema,
})

export const get20200801StudiosStudioIdStudioComponentsStudioComponentIdHandler = defineHandler({
  param: v.object({ studioComponentId: v.string(), studioId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetStudioComponentResponseSchema,
})

export const delete20200801StudiosStudioIdStudioComponentsStudioComponentIdHandler = defineHandler({
  param: v.object({ studioComponentId: v.string(), studioId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
      'x-amz-client-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    }),
  ),
  response: DeleteStudioComponentResponseSchema,
})

export const patch20200801StudiosStudioIdStudioComponentsStudioComponentIdHandler = defineHandler({
  param: v.object({ studioComponentId: v.string(), studioId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
      'x-amz-client-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    }),
  ),
  json: v.partial(
    v.object({
      configuration: v.pipe(
        v.partial(
          v.object({
            activeDirectoryConfiguration: v.intersect([
              ActiveDirectoryConfigurationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The configuration for a Directory Service for Microsoft Active Directory studio resource.',
                ),
              ),
            ]),
            computeFarmConfiguration: v.intersect([
              ComputeFarmConfigurationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The configuration for a render farm that is associated with a studio resource.',
                ),
              ),
            ]),
            licenseServiceConfiguration: v.intersect([
              LicenseServiceConfigurationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The configuration for a license service that is associated with a studio resource.',
                ),
              ),
            ]),
            sharedFileSystemConfiguration: v.intersect([
              SharedFileSystemConfigurationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The configuration for a shared file storage system that is associated with a studio resource.',
                ),
              ),
            ]),
          }),
        ),
        v.description('The configuration of the studio component, based on component type.'),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
        v.description('The description.'),
      ),
      ec2SecurityGroupIds: v.pipe(
        v.pipe(v.array(SecurityGroupIdSchema), v.minLength(0), v.maxLength(30)),
        v.description('The EC2 security groups that control access to the studio component.'),
      ),
      initializationScripts: v.pipe(
        v.array(StudioComponentInitializationScriptSchema),
        v.description('Initialization scripts for studio components.'),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
        v.description('The name for the studio component.'),
      ),
      runtimeRoleArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
        v.description(
          'An IAM role attached to a Studio Component that gives the studio component access to Amazon Web Services resources at anytime while the instance is running. ',
        ),
      ),
      scriptParameters: v.pipe(
        v.pipe(v.array(ScriptParameterKeyValueSchema), v.minLength(0), v.maxLength(30)),
        v.description('Parameters for the studio component scripts.'),
      ),
      secureInitializationRoleArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
        v.description(
          'An IAM role attached to Studio Component when the system initialization script runs which give the studio component access to Amazon Web Services resources when the system initialization script runs.',
        ),
      ),
      subtype: v.pipe(
        v.picklist([
          'AWS_MANAGED_MICROSOFT_AD',
          'AMAZON_FSX_FOR_WINDOWS',
          'AMAZON_FSX_FOR_LUSTRE',
          'CUSTOM',
        ]),
        v.description('The specific subtype of a studio component.'),
      ),
      type: v.pipe(
        v.picklist([
          'ACTIVE_DIRECTORY',
          'SHARED_FILE_SYSTEM',
          'COMPUTE_FARM',
          'LICENSE_SERVICE',
          'CUSTOM',
        ]),
        v.description('The type of the studio component.'),
      ),
    }),
  ),
  response: UpdateStudioComponentResponseSchema,
})

export const get20200801StudiosStudioIdMembershipPrincipalIdHandler = defineHandler({
  param: v.object({ principalId: v.string(), studioId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetStudioMemberResponseSchema,
})

export const delete20200801StudiosStudioIdMembershipPrincipalIdHandler = defineHandler({
  param: v.object({ principalId: v.string(), studioId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
      'x-amz-client-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    }),
  ),
  response: DeleteStudioMemberResponseSchema,
})

export const get20200801EulasEulaIdHandler = defineHandler({
  param: v.object({ eulaId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetEulaResponseSchema,
})

export const get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdDetailsHandler = defineHandler({
  param: v.object({ launchProfileId: v.string(), studioId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetLaunchProfileDetailsResponseSchema,
})

export const get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdInitLaunchProfileProtocolVersionsLaunchPurposePlatformHandler =
  defineHandler({
    param: v.object({ launchProfileId: v.string(), studioId: v.string() }),
    query: v.object({
      launchProfileProtocolVersions: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StringSchema),
      ),
      launchPurpose: v.string(),
      platform: v.string(),
    }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: GetLaunchProfileInitializationResponseSchema,
  })

export const get20200801StudiosStudioIdStreamingSessionBackupsBackupIdHandler = defineHandler({
  param: v.object({ backupId: v.string(), studioId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetStreamingSessionBackupResponseSchema,
})

export const get20200801StudiosStudioIdStreamingSessionsSessionIdStreamsStreamIdHandler =
  defineHandler({
    param: v.object({ sessionId: v.string(), streamId: v.string(), studioId: v.string() }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: GetStreamingSessionStreamResponseSchema,
  })

export const get20200801EulasHandler = defineHandler({
  query: v.partial(
    v.object({
      eulaIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StringSchema),
      ),
      nextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListEulasResponseSchema,
})

export const get20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipHandler =
  defineHandler({
    param: v.object({ launchProfileId: v.string(), studioId: v.string() }),
    query: v.partial(
      v.object({
        maxResults: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        nextToken: v.string(),
      }),
    ),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
    response: ListLaunchProfileMembersResponseSchema,
  })

export const post20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipHandler =
  defineHandler({
    param: v.object({ launchProfileId: v.string(), studioId: v.string() }),
    header: v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
        'x-amz-client-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      }),
    ),
    json: v.object({
      identityStoreId: v.pipe(v.string(), v.description('The ID of the identity store.')),
      members: v.pipe(
        v.pipe(v.array(NewLaunchProfileMemberSchema), v.minLength(1), v.maxLength(20)),
        v.description('A list of members.'),
      ),
    }),
    response: PutLaunchProfileMembersResponseSchema,
  })

export const get20200801StudiosStudioIdStreamingSessionBackupsHandler = defineHandler({
  param: v.object({ studioId: v.string() }),
  query: v.partial(v.object({ nextToken: v.string(), ownedBy: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListStreamingSessionBackupsResponseSchema,
})

export const get20200801StudiosStudioIdMembershipHandler = defineHandler({
  param: v.object({ studioId: v.string() }),
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      nextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListStudioMembersResponseSchema,
})

export const post20200801StudiosStudioIdMembershipHandler = defineHandler({
  param: v.object({ studioId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
      'x-amz-client-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    }),
  ),
  json: v.object({
    identityStoreId: v.pipe(v.string(), v.description('The ID of the identity store.')),
    members: v.pipe(
      v.pipe(v.array(NewStudioMemberSchema), v.minLength(1), v.maxLength(20)),
      v.description('A list of members.'),
    ),
  }),
  response: PutStudioMembersResponseSchema,
})

export const get20200801TagsResourceArnHandler = defineHandler({
  param: v.object({ resourceArn: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListTagsForResourceResponseSchema,
})

export const post20200801TagsResourceArnHandler = defineHandler({
  param: v.object({ resourceArn: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      tags: v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'A collection of labels, in the form of key-value pairs, that apply to this resource.',
        ),
      ),
    }),
  ),
  response: TagResourceResponseSchema,
})

export const post20200801StudiosStudioIdStreamingSessionsSessionIdStartHandler = defineHandler({
  param: v.object({ sessionId: v.string(), studioId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
      'x-amz-client-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    }),
  ),
  json: v.partial(
    v.object({ backupId: v.pipe(v.string(), v.description('The ID of the backup.')) }),
  ),
  response: StartStreamingSessionResponseSchema,
})

export const put20200801StudiosStudioIdSsoConfigurationHandler = defineHandler({
  param: v.object({ studioId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
      'x-amz-client-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    }),
  ),
  response: StartStudioSSOConfigurationRepairResponseSchema,
})

export const post20200801StudiosStudioIdStreamingSessionsSessionIdStopHandler = defineHandler({
  param: v.object({ sessionId: v.string(), studioId: v.string() }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
      'x-amz-client-token': v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
    }),
  ),
  json: v.partial(
    v.object({
      volumeRetentionMode: v.pipe(
        v.picklist(['RETAIN', 'DELETE']),
        v.description(
          'Adds additional instructions to a streaming session stop action to either retain the EBS volumes or delete the EBS volumes.',
        ),
      ),
    }),
  ),
  response: StopStreamingSessionResponseSchema,
})

export const delete20200801TagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({ resourceArn: v.string() }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(StringSchema),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: UntagResourceResponseSchema,
})
