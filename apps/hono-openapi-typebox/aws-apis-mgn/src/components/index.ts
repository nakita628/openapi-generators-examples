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

export const ApplicationHealthStatusSchema = Type.Union(
  [Type.Literal('HEALTHY'), Type.Literal('LAGGING'), Type.Literal('ERROR')],
  { ref: 'ApplicationHealthStatus' },
)

export type ApplicationHealthStatus = Static<typeof ApplicationHealthStatusSchema>

export const ISO8601DatetimeStringSchema = Type.String({
  ref: 'ISO8601DatetimeString',
  pattern:
    '^[1-9][0-9]*-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])T([0-1][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9](\\.[0-9]+)?Z$',
  minLength: 19,
  maxLength: 32,
})

export type ISO8601DatetimeString = Static<typeof ISO8601DatetimeStringSchema>

export const ApplicationProgressStatusSchema = Type.Union(
  [Type.Literal('NOT_STARTED'), Type.Literal('IN_PROGRESS'), Type.Literal('COMPLETED')],
  { ref: 'ApplicationProgressStatus' },
)

export type ApplicationProgressStatus = Static<typeof ApplicationProgressStatusSchema>

export const PositiveIntegerSchema = Type.Integer({ ref: 'PositiveInteger', minimum: 0 })

export type PositiveInteger = Static<typeof PositiveIntegerSchema>

export const ApplicationAggregatedStatusSchema = Type.Object(
  {
    healthStatus: Type.Optional(
      Type.Intersect([
        ApplicationHealthStatusSchema,
        Type.Any({ description: 'Application aggregated status health status.' }),
      ]),
    ),
    lastUpdateDateTime: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeStringSchema,
        Type.Any({ description: 'Application aggregated status last update dateTime.' }),
      ]),
    ),
    progressStatus: Type.Optional(
      Type.Intersect([
        ApplicationProgressStatusSchema,
        Type.Any({ description: 'Application aggregated status progress status.' }),
      ]),
    ),
    totalSourceServers: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'Application aggregated status total source servers amount.' }),
      ]),
    ),
  },
  { ref: 'ApplicationAggregatedStatus', description: 'Application aggregated status.' },
)

export type ApplicationAggregatedStatus = Static<typeof ApplicationAggregatedStatusSchema>

export const ApplicationIDSchema = Type.String({
  ref: 'ApplicationID',
  pattern: '^app-[0-9a-zA-Z]{17}$',
  minLength: 21,
  maxLength: 21,
})

export type ApplicationID = Static<typeof ApplicationIDSchema>

export const ARNSchema = Type.String({ ref: 'ARN', minLength: 20, maxLength: 2048 })

export type ARN = Static<typeof ARNSchema>

export const ApplicationDescriptionSchema = Type.String({
  ref: 'ApplicationDescription',
  pattern: '^[^\\x00]*$',
  minLength: 0,
  maxLength: 600,
})

export type ApplicationDescription = Static<typeof ApplicationDescriptionSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const ApplicationNameSchema = Type.String({
  ref: 'ApplicationName',
  pattern: '^[^\\s\\x00]( *[^\\s\\x00])*$',
  minLength: 1,
  maxLength: 256,
})

export type ApplicationName = Static<typeof ApplicationNameSchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagsMapSchema = Type.Record(Type.String(), TagValueSchema, { ref: 'TagsMap' })

export type TagsMap = Static<typeof TagsMapSchema>

export const WaveIDSchema = Type.String({
  ref: 'WaveID',
  pattern: '^wave-[0-9a-zA-Z]{17}$',
  minLength: 22,
  maxLength: 22,
})

export type WaveID = Static<typeof WaveIDSchema>

export const ApplicationSchema = Type.Object(
  {
    applicationAggregatedStatus: Type.Optional(
      Type.Intersect([
        ApplicationAggregatedStatusSchema,
        Type.Any({ description: 'Application aggregated status.' }),
      ]),
    ),
    applicationID: Type.Optional(
      Type.Intersect([ApplicationIDSchema, Type.Any({ description: 'Application ID.' })]),
    ),
    arn: Type.Optional(Type.Intersect([ARNSchema, Type.Any({ description: 'Application ARN.' })])),
    creationDateTime: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeStringSchema,
        Type.Any({ description: 'Application creation dateTime.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        ApplicationDescriptionSchema,
        Type.Any({ description: 'Application description.' }),
      ]),
    ),
    isArchived: Type.Optional(
      Type.Intersect([BooleanSchema, Type.Any({ description: 'Application archival status.' })]),
    ),
    lastModifiedDateTime: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeStringSchema,
        Type.Any({ description: 'Application last modified dateTime.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([ApplicationNameSchema, Type.Any({ description: 'Application name.' })]),
    ),
    tags: Type.Optional(
      Type.Intersect([TagsMapSchema, Type.Any({ description: 'Application tags.' })]),
    ),
    waveID: Type.Optional(
      Type.Intersect([WaveIDSchema, Type.Any({ description: 'Application wave ID.' })]),
    ),
  },
  { ref: 'Application' },
)

export type Application = Static<typeof ApplicationSchema>

export const UninitializedAccountExceptionSchema = Type.Any({
  ref: 'UninitializedAccountException',
})

export type UninitializedAccountException = Static<typeof UninitializedAccountExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const WaveDescriptionSchema = Type.String({
  ref: 'WaveDescription',
  pattern: '^[^\\x00]*$',
  minLength: 0,
  maxLength: 600,
})

export type WaveDescription = Static<typeof WaveDescriptionSchema>

export const WaveNameSchema = Type.String({
  ref: 'WaveName',
  pattern: '^[^\\s\\x00]( *[^\\s\\x00])*$',
  minLength: 1,
  maxLength: 256,
})

export type WaveName = Static<typeof WaveNameSchema>

export const WaveHealthStatusSchema = Type.Union(
  [Type.Literal('HEALTHY'), Type.Literal('LAGGING'), Type.Literal('ERROR')],
  { ref: 'WaveHealthStatus' },
)

export type WaveHealthStatus = Static<typeof WaveHealthStatusSchema>

export const WaveProgressStatusSchema = Type.Union(
  [Type.Literal('NOT_STARTED'), Type.Literal('IN_PROGRESS'), Type.Literal('COMPLETED')],
  { ref: 'WaveProgressStatus' },
)

export type WaveProgressStatus = Static<typeof WaveProgressStatusSchema>

export const WaveAggregatedStatusSchema = Type.Object(
  {
    healthStatus: Type.Optional(
      Type.Intersect([
        WaveHealthStatusSchema,
        Type.Any({ description: 'Wave aggregated status health status.' }),
      ]),
    ),
    lastUpdateDateTime: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeStringSchema,
        Type.Any({ description: 'Wave aggregated status last update dateTime.' }),
      ]),
    ),
    progressStatus: Type.Optional(
      Type.Intersect([
        WaveProgressStatusSchema,
        Type.Any({ description: 'Wave aggregated status progress status.' }),
      ]),
    ),
    replicationStartedDateTime: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeStringSchema,
        Type.Any({
          description:
            'DateTime marking when the first source server in the wave started replication.',
        }),
      ]),
    ),
    totalApplications: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'Wave aggregated status total applications amount.' }),
      ]),
    ),
  },
  { ref: 'WaveAggregatedStatus', description: 'Wave aggregated status.' },
)

export type WaveAggregatedStatus = Static<typeof WaveAggregatedStatusSchema>

export const WaveSchema = Type.Object(
  {
    arn: Type.Optional(Type.Intersect([ARNSchema, Type.Any({ description: 'Wave ARN.' })])),
    creationDateTime: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeStringSchema,
        Type.Any({ description: 'Wave creation dateTime.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([WaveDescriptionSchema, Type.Any({ description: 'Wave description.' })]),
    ),
    isArchived: Type.Optional(
      Type.Intersect([BooleanSchema, Type.Any({ description: 'Wave archival status.' })]),
    ),
    lastModifiedDateTime: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeStringSchema,
        Type.Any({ description: 'Wave last modified dateTime.' }),
      ]),
    ),
    name: Type.Optional(Type.Intersect([WaveNameSchema, Type.Any({ description: 'Wave name.' })])),
    tags: Type.Optional(Type.Intersect([TagsMapSchema, Type.Any({ description: 'Wave tags.' })])),
    waveAggregatedStatus: Type.Optional(
      Type.Intersect([
        WaveAggregatedStatusSchema,
        Type.Any({ description: 'Wave aggregated status.' }),
      ]),
    ),
    waveID: Type.Optional(Type.Intersect([WaveIDSchema, Type.Any({ description: 'Wave ID.' })])),
  },
  { ref: 'Wave' },
)

export type Wave = Static<typeof WaveSchema>

export const AssociateApplicationsResponseSchema = Type.Object(
  {},
  { ref: 'AssociateApplicationsResponse' },
)

export type AssociateApplicationsResponse = Static<typeof AssociateApplicationsResponseSchema>

export const AssociateSourceServersResponseSchema = Type.Object(
  {},
  { ref: 'AssociateSourceServersResponse' },
)

export type AssociateSourceServersResponse = Static<typeof AssociateSourceServersResponseSchema>

export const SourceServerIDSchema = Type.String({
  ref: 'SourceServerID',
  pattern: '^s-[0-9a-zA-Z]{17}$',
  minLength: 19,
  maxLength: 19,
})

export type SourceServerID = Static<typeof SourceServerIDSchema>

export const DataReplicationErrorStringSchema = Type.Union(
  [
    Type.Literal('AGENT_NOT_SEEN'),
    Type.Literal('SNAPSHOTS_FAILURE'),
    Type.Literal('NOT_CONVERGING'),
    Type.Literal('UNSTABLE_NETWORK'),
    Type.Literal('FAILED_TO_CREATE_SECURITY_GROUP'),
    Type.Literal('FAILED_TO_LAUNCH_REPLICATION_SERVER'),
    Type.Literal('FAILED_TO_BOOT_REPLICATION_SERVER'),
    Type.Literal('FAILED_TO_AUTHENTICATE_WITH_SERVICE'),
    Type.Literal('FAILED_TO_DOWNLOAD_REPLICATION_SOFTWARE'),
    Type.Literal('FAILED_TO_CREATE_STAGING_DISKS'),
    Type.Literal('FAILED_TO_ATTACH_STAGING_DISKS'),
    Type.Literal('FAILED_TO_PAIR_REPLICATION_SERVER_WITH_AGENT'),
    Type.Literal('FAILED_TO_CONNECT_AGENT_TO_REPLICATION_SERVER'),
    Type.Literal('FAILED_TO_START_DATA_TRANSFER'),
    Type.Literal('UNSUPPORTED_VM_CONFIGURATION'),
    Type.Literal('LAST_SNAPSHOT_JOB_FAILED'),
  ],
  { ref: 'DataReplicationErrorString' },
)

export type DataReplicationErrorString = Static<typeof DataReplicationErrorStringSchema>

export const LargeBoundedStringSchema = Type.String({
  ref: 'LargeBoundedString',
  minLength: 0,
  maxLength: 65536,
})

export type LargeBoundedString = Static<typeof LargeBoundedStringSchema>

export const DataReplicationErrorSchema = Type.Object(
  {
    error: Type.Optional(
      Type.Intersect([
        DataReplicationErrorStringSchema,
        Type.Any({ description: 'Error in data replication.' }),
      ]),
    ),
    rawError: Type.Optional(
      Type.Intersect([
        LargeBoundedStringSchema,
        Type.Any({ description: 'Error in data replication.' }),
      ]),
    ),
  },
  { ref: 'DataReplicationError', description: 'Error in data replication.' },
)

export type DataReplicationError = Static<typeof DataReplicationErrorSchema>

export const DataReplicationInitiationStepNameSchema = Type.Union(
  [
    Type.Literal('WAIT'),
    Type.Literal('CREATE_SECURITY_GROUP'),
    Type.Literal('LAUNCH_REPLICATION_SERVER'),
    Type.Literal('BOOT_REPLICATION_SERVER'),
    Type.Literal('AUTHENTICATE_WITH_SERVICE'),
    Type.Literal('DOWNLOAD_REPLICATION_SOFTWARE'),
    Type.Literal('CREATE_STAGING_DISKS'),
    Type.Literal('ATTACH_STAGING_DISKS'),
    Type.Literal('PAIR_REPLICATION_SERVER_WITH_AGENT'),
    Type.Literal('CONNECT_AGENT_TO_REPLICATION_SERVER'),
    Type.Literal('START_DATA_TRANSFER'),
  ],
  { ref: 'DataReplicationInitiationStepName' },
)

export type DataReplicationInitiationStepName = Static<
  typeof DataReplicationInitiationStepNameSchema
>

export const DataReplicationInitiationStepStatusSchema = Type.Union(
  [
    Type.Literal('NOT_STARTED'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('FAILED'),
    Type.Literal('SKIPPED'),
  ],
  { ref: 'DataReplicationInitiationStepStatus' },
)

export type DataReplicationInitiationStepStatus = Static<
  typeof DataReplicationInitiationStepStatusSchema
>

export const DataReplicationInitiationStepSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        DataReplicationInitiationStepNameSchema,
        Type.Any({ description: 'Request to query data initiation step name.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        DataReplicationInitiationStepStatusSchema,
        Type.Any({ description: 'Request to query data initiation status.' }),
      ]),
    ),
  },
  { ref: 'DataReplicationInitiationStep', description: 'Data replication initiation step.' },
)

export type DataReplicationInitiationStep = Static<typeof DataReplicationInitiationStepSchema>

export const DataReplicationInitiationStepsSchema = Type.Array(
  DataReplicationInitiationStepSchema,
  { ref: 'DataReplicationInitiationSteps' },
)

export type DataReplicationInitiationSteps = Static<typeof DataReplicationInitiationStepsSchema>

export const DataReplicationInitiationSchema = Type.Object(
  {
    nextAttemptDateTime: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeStringSchema,
        Type.Any({ description: 'Request to query next data initiation date and time.' }),
      ]),
    ),
    startDateTime: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeStringSchema,
        Type.Any({ description: 'Request to query data initiation start date and time.' }),
      ]),
    ),
    steps: Type.Optional(
      Type.Intersect([
        DataReplicationInitiationStepsSchema,
        Type.Any({ description: 'Request to query data initiation steps.' }),
      ]),
    ),
  },
  { ref: 'DataReplicationInitiation', description: 'Data replication initiation.' },
)

export type DataReplicationInitiation = Static<typeof DataReplicationInitiationSchema>

export const DataReplicationStateSchema = Type.Union(
  [
    Type.Literal('STOPPED'),
    Type.Literal('INITIATING'),
    Type.Literal('INITIAL_SYNC'),
    Type.Literal('BACKLOG'),
    Type.Literal('CREATING_SNAPSHOT'),
    Type.Literal('CONTINUOUS'),
    Type.Literal('PAUSED'),
    Type.Literal('RESCAN'),
    Type.Literal('STALLED'),
    Type.Literal('DISCONNECTED'),
    Type.Literal('PENDING_SNAPSHOT_SHIPPING'),
    Type.Literal('SHIPPING_SNAPSHOT'),
  ],
  { ref: 'DataReplicationState' },
)

export type DataReplicationState = Static<typeof DataReplicationStateSchema>

export const ISO8601DurationStringSchema = Type.String({
  ref: 'ISO8601DurationString',
  minLength: 1,
  maxLength: 64,
})

export type ISO8601DurationString = Static<typeof ISO8601DurationStringSchema>

export const BoundedStringSchema = Type.String({
  ref: 'BoundedString',
  minLength: 0,
  maxLength: 256,
})

export type BoundedString = Static<typeof BoundedStringSchema>

export const DataReplicationInfoReplicatedDiskSchema = Type.Object(
  {
    backloggedStorageBytes: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'Request to query data replication backlog size in bytes.' }),
      ]),
    ),
    deviceName: Type.Optional(
      Type.Intersect([
        BoundedStringSchema,
        Type.Any({ description: 'Request to query device name.' }),
      ]),
    ),
    replicatedStorageBytes: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'Request to query amount of data replicated in bytes.' }),
      ]),
    ),
    rescannedStorageBytes: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'Request to query amount of data rescanned in bytes.' }),
      ]),
    ),
    totalStorageBytes: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'Request to query total amount of data replicated in bytes.' }),
      ]),
    ),
  },
  { ref: 'DataReplicationInfoReplicatedDisk', description: 'Request to query disks replicated.' },
)

export type DataReplicationInfoReplicatedDisk = Static<
  typeof DataReplicationInfoReplicatedDiskSchema
>

export const DataReplicationInfoReplicatedDisksSchema = Type.Array(
  DataReplicationInfoReplicatedDiskSchema,
  { ref: 'DataReplicationInfoReplicatedDisks', minItems: 0, maxItems: 60 },
)

export type DataReplicationInfoReplicatedDisks = Static<
  typeof DataReplicationInfoReplicatedDisksSchema
>

export const DataReplicationInfoSchema = Type.Object(
  {
    dataReplicationError: Type.Optional(
      Type.Intersect([
        DataReplicationErrorSchema,
        Type.Any({ description: 'Error in obtaining data replication info.' }),
      ]),
    ),
    dataReplicationInitiation: Type.Optional(
      Type.Intersect([
        DataReplicationInitiationSchema,
        Type.Any({ description: 'Request to query whether data replication has been initiated.' }),
      ]),
    ),
    dataReplicationState: Type.Optional(
      Type.Intersect([
        DataReplicationStateSchema,
        Type.Any({ description: 'Request to query the data replication state.' }),
      ]),
    ),
    etaDateTime: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeStringSchema,
        Type.Any({
          description: 'Request to query the time when data replication will be complete.',
        }),
      ]),
    ),
    lagDuration: Type.Optional(
      Type.Intersect([
        ISO8601DurationStringSchema,
        Type.Any({ description: 'Request to query data replication lag duration.' }),
      ]),
    ),
    lastSnapshotDateTime: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeStringSchema,
        Type.Any({ description: 'Request to query data replication last snapshot time.' }),
      ]),
    ),
    replicatedDisks: Type.Optional(
      Type.Intersect([
        DataReplicationInfoReplicatedDisksSchema,
        Type.Any({ description: 'Request to query disks replicated.' }),
      ]),
    ),
  },
  { ref: 'DataReplicationInfo', description: 'Request data replication info.' },
)

export type DataReplicationInfo = Static<typeof DataReplicationInfoSchema>

export const EC2InstanceIDSchema = Type.String({
  ref: 'EC2InstanceID',
  pattern: '^i-[0-9a-fA-F]{8,}$',
  minLength: 0,
  maxLength: 255,
})

export type EC2InstanceID = Static<typeof EC2InstanceIDSchema>

export const FirstBootSchema = Type.Union(
  [
    Type.Literal('WAITING'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('UNKNOWN'),
    Type.Literal('STOPPED'),
  ],
  { ref: 'FirstBoot' },
)

export type FirstBoot = Static<typeof FirstBootSchema>

export const JobIDSchema = Type.String({
  ref: 'JobID',
  pattern: '^mgnjob-[0-9a-zA-Z]{17}$',
  minLength: 24,
  maxLength: 24,
})

export type JobID = Static<typeof JobIDSchema>

export const LaunchedInstanceSchema = Type.Object(
  {
    ec2InstanceID: Type.Optional(
      Type.Intersect([EC2InstanceIDSchema, Type.Any({ description: 'Launched instance EC2 ID.' })]),
    ),
    firstBoot: Type.Optional(
      Type.Intersect([FirstBootSchema, Type.Any({ description: 'Launched instance first boot.' })]),
    ),
    jobID: Type.Optional(
      Type.Intersect([JobIDSchema, Type.Any({ description: 'Launched instance Job ID.' })]),
    ),
  },
  { ref: 'LaunchedInstance', description: 'Launched instance.' },
)

export type LaunchedInstance = Static<typeof LaunchedInstanceSchema>

export const LifeCycleLastCutoverFinalizedSchema = Type.Object(
  {
    apiCallDateTime: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeStringSchema,
        Type.Any({ description: 'Lifecycle Cutover finalized date and time.' }),
      ]),
    ),
  },
  { ref: 'LifeCycleLastCutoverFinalized', description: 'Lifecycle Cutover finalized' },
)

export type LifeCycleLastCutoverFinalized = Static<typeof LifeCycleLastCutoverFinalizedSchema>

export const LifeCycleLastCutoverInitiatedSchema = Type.Object(
  {
    apiCallDateTime: Type.Optional(
      Type.Intersect([ISO8601DatetimeStringSchema, Type.Any({ description: '<p/>' })]),
    ),
    jobID: Type.Optional(
      Type.Intersect([
        JobIDSchema,
        Type.Any({ description: 'Lifecycle last Cutover initiated by Job ID.' }),
      ]),
    ),
  },
  { ref: 'LifeCycleLastCutoverInitiated', description: 'Lifecycle last Cutover initiated.' },
)

export type LifeCycleLastCutoverInitiated = Static<typeof LifeCycleLastCutoverInitiatedSchema>

export const LifeCycleLastCutoverRevertedSchema = Type.Object(
  {
    apiCallDateTime: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeStringSchema,
        Type.Any({ description: 'Lifecycle last Cutover reverted API call date time.' }),
      ]),
    ),
  },
  { ref: 'LifeCycleLastCutoverReverted', description: 'Lifecycle last Cutover reverted.' },
)

export type LifeCycleLastCutoverReverted = Static<typeof LifeCycleLastCutoverRevertedSchema>

export const LifeCycleLastCutoverSchema = Type.Object(
  {
    finalized: Type.Optional(
      Type.Intersect([
        LifeCycleLastCutoverFinalizedSchema,
        Type.Any({ description: 'Lifecycle Cutover finalized date and time.' }),
      ]),
    ),
    initiated: Type.Optional(
      Type.Intersect([
        LifeCycleLastCutoverInitiatedSchema,
        Type.Any({ description: 'Lifecycle last Cutover initiated.' }),
      ]),
    ),
    reverted: Type.Optional(
      Type.Intersect([
        LifeCycleLastCutoverRevertedSchema,
        Type.Any({ description: 'Lifecycle last Cutover reverted.' }),
      ]),
    ),
  },
  { ref: 'LifeCycleLastCutover', description: 'Lifecycle last Cutover .' },
)

export type LifeCycleLastCutover = Static<typeof LifeCycleLastCutoverSchema>

export const LifeCycleLastTestFinalizedSchema = Type.Object(
  {
    apiCallDateTime: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeStringSchema,
        Type.Any({ description: 'Lifecycle Test failed API call date and time.' }),
      ]),
    ),
  },
  { ref: 'LifeCycleLastTestFinalized', description: 'Lifecycle last Test finalized.' },
)

export type LifeCycleLastTestFinalized = Static<typeof LifeCycleLastTestFinalizedSchema>

export const LifeCycleLastTestInitiatedSchema = Type.Object(
  {
    apiCallDateTime: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeStringSchema,
        Type.Any({ description: 'Lifecycle last Test initiated API call date and time.' }),
      ]),
    ),
    jobID: Type.Optional(
      Type.Intersect([
        JobIDSchema,
        Type.Any({ description: 'Lifecycle last Test initiated Job ID.' }),
      ]),
    ),
  },
  { ref: 'LifeCycleLastTestInitiated', description: 'Lifecycle last Test initiated.' },
)

export type LifeCycleLastTestInitiated = Static<typeof LifeCycleLastTestInitiatedSchema>

export const LifeCycleLastTestRevertedSchema = Type.Object(
  {
    apiCallDateTime: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeStringSchema,
        Type.Any({ description: 'Lifecycle last Test reverted API call date and time.' }),
      ]),
    ),
  },
  { ref: 'LifeCycleLastTestReverted', description: 'Lifecycle last Test reverted.' },
)

export type LifeCycleLastTestReverted = Static<typeof LifeCycleLastTestRevertedSchema>

export const LifeCycleLastTestSchema = Type.Object(
  {
    finalized: Type.Optional(
      Type.Intersect([
        LifeCycleLastTestFinalizedSchema,
        Type.Any({ description: 'Lifecycle last Test finalized.' }),
      ]),
    ),
    initiated: Type.Optional(
      Type.Intersect([
        LifeCycleLastTestInitiatedSchema,
        Type.Any({ description: 'Lifecycle last Test initiated.' }),
      ]),
    ),
    reverted: Type.Optional(
      Type.Intersect([
        LifeCycleLastTestRevertedSchema,
        Type.Any({ description: 'Lifecycle last Test reverted.' }),
      ]),
    ),
  },
  { ref: 'LifeCycleLastTest', description: 'Lifecycle last Test.' },
)

export type LifeCycleLastTest = Static<typeof LifeCycleLastTestSchema>

export const LifeCycleStateSchema = Type.Union(
  [
    Type.Literal('STOPPED'),
    Type.Literal('NOT_READY'),
    Type.Literal('READY_FOR_TEST'),
    Type.Literal('TESTING'),
    Type.Literal('READY_FOR_CUTOVER'),
    Type.Literal('CUTTING_OVER'),
    Type.Literal('CUTOVER'),
    Type.Literal('DISCONNECTED'),
    Type.Literal('DISCOVERED'),
    Type.Literal('PENDING_INSTALLATION'),
  ],
  { ref: 'LifeCycleState' },
)

export type LifeCycleState = Static<typeof LifeCycleStateSchema>

export const LifeCycleSchema = Type.Object(
  {
    addedToServiceDateTime: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeStringSchema,
        Type.Any({ description: 'Lifecycle added to service data and time.' }),
      ]),
    ),
    elapsedReplicationDuration: Type.Optional(
      Type.Intersect([
        ISO8601DurationStringSchema,
        Type.Any({ description: 'Lifecycle elapsed time and duration.' }),
      ]),
    ),
    firstByteDateTime: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeStringSchema,
        Type.Any({ description: 'Lifecycle replication initiation date and time.' }),
      ]),
    ),
    lastCutover: Type.Optional(
      Type.Intersect([
        LifeCycleLastCutoverSchema,
        Type.Any({ description: 'Lifecycle last Cutover.' }),
      ]),
    ),
    lastSeenByServiceDateTime: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeStringSchema,
        Type.Any({ description: 'Lifecycle last seen date and time.' }),
      ]),
    ),
    lastTest: Type.Optional(
      Type.Intersect([LifeCycleLastTestSchema, Type.Any({ description: 'Lifecycle last Test.' })]),
    ),
    state: Type.Optional(
      Type.Intersect([LifeCycleStateSchema, Type.Any({ description: 'Lifecycle state.' })]),
    ),
  },
  { ref: 'LifeCycle', description: 'Lifecycle.' },
)

export type LifeCycle = Static<typeof LifeCycleSchema>

export const ReplicationTypeSchema = Type.Union(
  [Type.Literal('AGENT_BASED'), Type.Literal('SNAPSHOT_SHIPPING')],
  { ref: 'ReplicationType' },
)

export type ReplicationType = Static<typeof ReplicationTypeSchema>

export const CPUSchema = Type.Object(
  {
    cores: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'The number of CPU cores on the source server.' }),
      ]),
    ),
    modelName: Type.Optional(
      Type.Intersect([
        BoundedStringSchema,
        Type.Any({ description: "The source server's CPU model name." }),
      ]),
    ),
  },
  { ref: 'CPU', description: 'Source server CPU information.' },
)

export type CPU = Static<typeof CPUSchema>

export const CpusSchema = Type.Array(CPUSchema, { ref: 'Cpus', minItems: 0, maxItems: 256 })

export type Cpus = Static<typeof CpusSchema>

export const DiskSchema = Type.Object(
  {
    bytes: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'The amount of storage on the disk in bytes.' }),
      ]),
    ),
    deviceName: Type.Optional(
      Type.Intersect([BoundedStringSchema, Type.Any({ description: 'The disk or device name.' })]),
    ),
  },
  { ref: 'Disk', description: 'The disk identifier.' },
)

export type Disk = Static<typeof DiskSchema>

export const DisksSchema = Type.Array(DiskSchema, { ref: 'Disks', minItems: 0, maxItems: 1000 })

export type Disks = Static<typeof DisksSchema>

export const IdentificationHintsSchema = Type.Object(
  {
    awsInstanceID: Type.Optional(
      Type.Intersect([
        EC2InstanceIDSchema,
        Type.Any({ description: 'AWS Instance ID identification hint.' }),
      ]),
    ),
    fqdn: Type.Optional(
      Type.Intersect([
        BoundedStringSchema,
        Type.Any({ description: 'FQDN address identification hint.' }),
      ]),
    ),
    hostname: Type.Optional(
      Type.Intersect([
        BoundedStringSchema,
        Type.Any({ description: 'Hostname identification hint.' }),
      ]),
    ),
    vmPath: Type.Optional(
      Type.Intersect([
        BoundedStringSchema,
        Type.Any({ description: 'vCenter VM path identification hint.' }),
      ]),
    ),
    vmWareUuid: Type.Optional(
      Type.Intersect([
        BoundedStringSchema,
        Type.Any({ description: 'vmWare UUID identification hint.' }),
      ]),
    ),
  },
  { ref: 'IdentificationHints', description: 'Identification hints.' },
)

export type IdentificationHints = Static<typeof IdentificationHintsSchema>

export const IPsListSchema = Type.Array(BoundedStringSchema, { ref: 'IPsList' })

export type IPsList = Static<typeof IPsListSchema>

export const NetworkInterfaceSchema = Type.Object(
  {
    ips: Type.Optional(
      Type.Intersect([IPsListSchema, Type.Any({ description: 'Network interface IPs.' })]),
    ),
    isPrimary: Type.Optional(
      Type.Intersect([BooleanSchema, Type.Any({ description: 'Network interface primary IP.' })]),
    ),
    macAddress: Type.Optional(
      Type.Intersect([
        BoundedStringSchema,
        Type.Any({ description: 'Network interface Mac address.' }),
      ]),
    ),
  },
  { ref: 'NetworkInterface', description: 'Network interface.' },
)

export type NetworkInterface = Static<typeof NetworkInterfaceSchema>

export const NetworkInterfacesSchema = Type.Array(NetworkInterfaceSchema, {
  ref: 'NetworkInterfaces',
  minItems: 0,
  maxItems: 32,
})

export type NetworkInterfaces = Static<typeof NetworkInterfacesSchema>

export const OSSchema = Type.Object(
  {
    fullString: Type.Optional(
      Type.Intersect([BoundedStringSchema, Type.Any({ description: 'OS full string.' })]),
    ),
  },
  { ref: 'OS', description: 'Operating System.' },
)

export type OS = Static<typeof OSSchema>

export const EC2InstanceTypeSchema = Type.String({
  ref: 'EC2InstanceType',
  minLength: 0,
  maxLength: 255,
})

export type EC2InstanceType = Static<typeof EC2InstanceTypeSchema>

export const SourcePropertiesSchema = Type.Object(
  {
    cpus: Type.Optional(
      Type.Intersect([CpusSchema, Type.Any({ description: 'Source Server CPUs.' })]),
    ),
    disks: Type.Optional(
      Type.Intersect([DisksSchema, Type.Any({ description: 'Source Server disks.' })]),
    ),
    identificationHints: Type.Optional(
      Type.Intersect([
        IdentificationHintsSchema,
        Type.Any({ description: 'Source server identification hints.' }),
      ]),
    ),
    lastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeStringSchema,
        Type.Any({ description: 'Source server last update date and time.' }),
      ]),
    ),
    networkInterfaces: Type.Optional(
      Type.Intersect([
        NetworkInterfacesSchema,
        Type.Any({ description: 'Source server network interfaces.' }),
      ]),
    ),
    os: Type.Optional(Type.Intersect([OSSchema, Type.Any({ description: 'Source server OS.' })])),
    ramBytes: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'Source server RAM in bytes.' }),
      ]),
    ),
    recommendedInstanceType: Type.Optional(
      Type.Intersect([
        EC2InstanceTypeSchema,
        Type.Any({ description: 'Source server recommended instance type.' }),
      ]),
    ),
  },
  { ref: 'SourceProperties', description: 'Source server properties.' },
)

export type SourceProperties = Static<typeof SourcePropertiesSchema>

export const VcenterClientIDSchema = Type.String({
  ref: 'VcenterClientID',
  pattern: '^vcc-[0-9a-zA-Z]{17}$',
  minLength: 21,
  maxLength: 21,
})

export type VcenterClientID = Static<typeof VcenterClientIDSchema>

export const SourceServerSchema = Type.Object(
  {
    applicationID: Type.Optional(
      Type.Intersect([
        ApplicationIDSchema,
        Type.Any({ description: 'Source server application ID.' }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([ARNSchema, Type.Any({ description: 'Source server ARN.' })]),
    ),
    dataReplicationInfo: Type.Optional(
      Type.Intersect([
        DataReplicationInfoSchema,
        Type.Any({ description: 'Source server data replication info.' }),
      ]),
    ),
    fqdnForActionFramework: Type.Optional(
      Type.Intersect([
        BoundedStringSchema,
        Type.Any({ description: 'Source server fqdn for action framework.' }),
      ]),
    ),
    isArchived: Type.Optional(
      Type.Intersect([BooleanSchema, Type.Any({ description: 'Source server archived status.' })]),
    ),
    launchedInstance: Type.Optional(
      Type.Intersect([
        LaunchedInstanceSchema,
        Type.Any({ description: 'Source server launched instance.' }),
      ]),
    ),
    lifeCycle: Type.Optional(
      Type.Intersect([
        LifeCycleSchema,
        Type.Any({ description: 'Source server lifecycle state.' }),
      ]),
    ),
    replicationType: Type.Optional(
      Type.Intersect([
        ReplicationTypeSchema,
        Type.Any({ description: 'Source server replication type.' }),
      ]),
    ),
    sourceProperties: Type.Optional(
      Type.Intersect([
        SourcePropertiesSchema,
        Type.Any({ description: 'Source server properties.' }),
      ]),
    ),
    sourceServerID: Type.Optional(
      Type.Intersect([SourceServerIDSchema, Type.Any({ description: 'Source server ID.' })]),
    ),
    tags: Type.Optional(
      Type.Intersect([TagsMapSchema, Type.Any({ description: 'Source server Tags.' })]),
    ),
    userProvidedID: Type.Optional(
      Type.Intersect([
        BoundedStringSchema,
        Type.Any({ description: 'Source server user provided ID.' }),
      ]),
    ),
    vcenterClientID: Type.Optional(
      Type.Intersect([
        VcenterClientIDSchema,
        Type.Any({ description: 'Source server vCenter client id.' }),
      ]),
    ),
  },
  { ref: 'SourceServer' },
)

export type SourceServer = Static<typeof SourceServerSchema>

export const ChangeServerLifeCycleStateSourceServerLifecycleStateSchema = Type.Union(
  [Type.Literal('READY_FOR_TEST'), Type.Literal('READY_FOR_CUTOVER'), Type.Literal('CUTOVER')],
  { ref: 'ChangeServerLifeCycleStateSourceServerLifecycleState' },
)

export type ChangeServerLifeCycleStateSourceServerLifecycleState = Static<
  typeof ChangeServerLifeCycleStateSourceServerLifecycleStateSchema
>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const BootModeSchema = Type.Union([Type.Literal('LEGACY_BIOS'), Type.Literal('UEFI')], {
  ref: 'BootMode',
})

export type BootMode = Static<typeof BootModeSchema>

export const EC2LaunchConfigurationTemplateIDSchema = Type.String({
  ref: 'EC2LaunchConfigurationTemplateID',
  pattern: '^lt-[0-9a-z]{17}$',
  minLength: 20,
  maxLength: 20,
})

export type EC2LaunchConfigurationTemplateID = Static<typeof EC2LaunchConfigurationTemplateIDSchema>

export const VolumeTypeSchema = Type.Union(
  [
    Type.Literal('io1'),
    Type.Literal('io2'),
    Type.Literal('gp3'),
    Type.Literal('gp2'),
    Type.Literal('st1'),
    Type.Literal('sc1'),
    Type.Literal('standard'),
  ],
  { ref: 'VolumeType' },
)

export type VolumeType = Static<typeof VolumeTypeSchema>

export const LaunchTemplateDiskConfSchema = Type.Object(
  {
    iops: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'Launch template disk iops configuration.' }),
      ]),
    ),
    throughput: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'Launch template disk throughput configuration.' }),
      ]),
    ),
    volumeType: Type.Optional(
      Type.Intersect([
        VolumeTypeSchema,
        Type.Any({ description: 'Launch template disk volume type configuration.' }),
      ]),
    ),
  },
  { ref: 'LaunchTemplateDiskConf', description: 'Launch template disk configuration.' },
)

export type LaunchTemplateDiskConf = Static<typeof LaunchTemplateDiskConfSchema>

export const LaunchConfigurationTemplateIDSchema = Type.String({
  ref: 'LaunchConfigurationTemplateID',
  pattern: '^lct-[0-9a-zA-Z]{17}$',
  minLength: 21,
  maxLength: 21,
})

export type LaunchConfigurationTemplateID = Static<typeof LaunchConfigurationTemplateIDSchema>

export const LaunchDispositionSchema = Type.Union(
  [Type.Literal('STOPPED'), Type.Literal('STARTED')],
  { ref: 'LaunchDisposition' },
)

export type LaunchDisposition = Static<typeof LaunchDispositionSchema>

export const LicensingSchema = Type.Object(
  {
    osByol: Type.Optional(
      Type.Intersect([BooleanSchema, Type.Any({ description: 'Configure BYOL OS licensing.' })]),
    ),
  },
  { ref: 'Licensing', description: 'Configure Licensing.' },
)

export type Licensing = Static<typeof LicensingSchema>

export const CloudWatchLogGroupNameSchema = Type.String({
  ref: 'CloudWatchLogGroupName',
  pattern: '^[\\.\\-_/#A-Za-z0-9]+$',
  minLength: 1,
  maxLength: 512,
})

export type CloudWatchLogGroupName = Static<typeof CloudWatchLogGroupNameSchema>

export const PostLaunchActionsDeploymentTypeSchema = Type.Union(
  [Type.Literal('TEST_AND_CUTOVER'), Type.Literal('CUTOVER_ONLY'), Type.Literal('TEST_ONLY')],
  { ref: 'PostLaunchActionsDeploymentType' },
)

export type PostLaunchActionsDeploymentType = Static<typeof PostLaunchActionsDeploymentTypeSchema>

export const S3LogBucketNameSchema = Type.String({
  ref: 'S3LogBucketName',
  minLength: 3,
  maxLength: 63,
})

export type S3LogBucketName = Static<typeof S3LogBucketNameSchema>

export const JmesPathStringSchema = Type.String({
  ref: 'JmesPathString',
  pattern: '^[a-zA-Z0-9_]+(\\.[a-zA-Z0-9_\\[\\]]+)*$',
  minLength: 1,
  maxLength: 1011,
})

export type JmesPathString = Static<typeof JmesPathStringSchema>

export const SsmExternalParameterSchema = Type.Object(
  {
    dynamicPath: Type.Optional(
      Type.Intersect([
        JmesPathStringSchema,
        Type.Any({ description: 'AWS Systems Manager Document external parameters dynamic path.' }),
      ]),
    ),
  },
  { ref: 'SsmExternalParameter', description: 'AWS Systems Manager Document external parameter.' },
)

export type SsmExternalParameter = Static<typeof SsmExternalParameterSchema>

export const SsmDocumentExternalParametersSchema = Type.Record(
  Type.String(),
  SsmExternalParameterSchema,
  { ref: 'SsmDocumentExternalParameters', minProperties: 0, maxProperties: 20 },
)

export type SsmDocumentExternalParameters = Static<typeof SsmDocumentExternalParametersSchema>

export const SsmParameterStoreParameterNameSchema = Type.String({
  ref: 'SsmParameterStoreParameterName',
  pattern: '^([A-Za-z0-9_\\.-])+$',
  minLength: 1,
  maxLength: 1011,
})

export type SsmParameterStoreParameterName = Static<typeof SsmParameterStoreParameterNameSchema>

export const SsmParameterStoreParameterTypeSchema = Type.Literal('STRING', {
  ref: 'SsmParameterStoreParameterType',
})

export type SsmParameterStoreParameterType = Static<typeof SsmParameterStoreParameterTypeSchema>

export const SsmParameterStoreParameterSchema = Type.Object(
  {
    parameterName: Type.Intersect([
      SsmParameterStoreParameterNameSchema,
      Type.Any({ description: 'AWS Systems Manager Parameter Store parameter name.' }),
    ]),
    parameterType: Type.Intersect([
      SsmParameterStoreParameterTypeSchema,
      Type.Any({ description: 'AWS Systems Manager Parameter Store parameter type.' }),
    ]),
  },
  {
    ref: 'SsmParameterStoreParameter',
    description: 'AWS Systems Manager Parameter Store parameter.',
  },
)

export type SsmParameterStoreParameter = Static<typeof SsmParameterStoreParameterSchema>

export const SsmParameterStoreParametersSchema = Type.Array(SsmParameterStoreParameterSchema, {
  ref: 'SsmParameterStoreParameters',
  minItems: 0,
  maxItems: 10,
})

export type SsmParameterStoreParameters = Static<typeof SsmParameterStoreParametersSchema>

export const SsmDocumentParametersSchema = Type.Record(
  Type.String(),
  SsmParameterStoreParametersSchema,
  { ref: 'SsmDocumentParameters', minProperties: 0, maxProperties: 20 },
)

export type SsmDocumentParameters = Static<typeof SsmDocumentParametersSchema>

export const SsmDocumentNameSchema = Type.String({
  ref: 'SsmDocumentName',
  pattern: '^([A-Za-z0-9/:_\\.-])+$',
  minLength: 3,
  maxLength: 172,
})

export type SsmDocumentName = Static<typeof SsmDocumentNameSchema>

export const StrictlyPositiveIntegerSchema = Type.Integer({
  ref: 'StrictlyPositiveInteger',
  minimum: 1,
})

export type StrictlyPositiveInteger = Static<typeof StrictlyPositiveIntegerSchema>

export const SsmDocumentSchema = Type.Object(
  {
    actionName: Type.Intersect([
      BoundedStringSchema,
      Type.Any({ description: 'User-friendly name for the AWS Systems Manager Document.' }),
    ]),
    externalParameters: Type.Optional(
      Type.Intersect([
        SsmDocumentExternalParametersSchema,
        Type.Any({ description: 'AWS Systems Manager Document external parameters.' }),
      ]),
    ),
    mustSucceedForCutover: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'If true, Cutover will not be enabled if the document has failed.',
        }),
      ]),
    ),
    parameters: Type.Optional(
      Type.Intersect([
        SsmDocumentParametersSchema,
        Type.Any({ description: 'AWS Systems Manager Document parameters.' }),
      ]),
    ),
    ssmDocumentName: Type.Intersect([
      SsmDocumentNameSchema,
      Type.Any({ description: 'AWS Systems Manager Document name or full ARN.' }),
    ]),
    timeoutSeconds: Type.Optional(
      Type.Intersect([
        StrictlyPositiveIntegerSchema,
        Type.Any({ description: 'AWS Systems Manager Document timeout seconds.' }),
      ]),
    ),
  },
  { ref: 'SsmDocument', description: 'AWS Systems Manager Document.' },
)

export type SsmDocument = Static<typeof SsmDocumentSchema>

export const SsmDocumentsSchema = Type.Array(SsmDocumentSchema, {
  ref: 'SsmDocuments',
  minItems: 0,
  maxItems: 10,
})

export type SsmDocuments = Static<typeof SsmDocumentsSchema>

export const PostLaunchActionsSchema = Type.Object(
  {
    cloudWatchLogGroupName: Type.Optional(
      Type.Intersect([
        CloudWatchLogGroupNameSchema,
        Type.Any({ description: "AWS Systems Manager Command's CloudWatch log group name." }),
      ]),
    ),
    deployment: Type.Optional(
      Type.Intersect([
        PostLaunchActionsDeploymentTypeSchema,
        Type.Any({
          description: 'Deployment type in which AWS Systems Manager Documents will be executed.',
        }),
      ]),
    ),
    s3LogBucket: Type.Optional(
      Type.Intersect([
        S3LogBucketNameSchema,
        Type.Any({ description: "AWS Systems Manager Command's logs S3 log bucket." }),
      ]),
    ),
    s3OutputKeyPrefix: Type.Optional(
      Type.Intersect([
        BoundedStringSchema,
        Type.Any({ description: "AWS Systems Manager Command's logs S3 output key prefix." }),
      ]),
    ),
    ssmDocuments: Type.Optional(
      Type.Intersect([
        SsmDocumentsSchema,
        Type.Any({ description: 'AWS Systems Manager Documents.' }),
      ]),
    ),
  },
  {
    ref: 'PostLaunchActions',
    description: 'Post Launch Actions to executed on the Test or Cutover instance.',
  },
)

export type PostLaunchActions = Static<typeof PostLaunchActionsSchema>

export const TargetInstanceTypeRightSizingMethodSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('BASIC')],
  { ref: 'TargetInstanceTypeRightSizingMethod' },
)

export type TargetInstanceTypeRightSizingMethod = Static<
  typeof TargetInstanceTypeRightSizingMethodSchema
>

export const LaunchConfigurationTemplateSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'ARN of the Launch Configuration Template.' }),
      ]),
    ),
    associatePublicIpAddress: Type.Optional(
      Type.Intersect([BooleanSchema, Type.Any({ description: 'Associate public Ip address.' })]),
    ),
    bootMode: Type.Optional(
      Type.Intersect([
        BootModeSchema,
        Type.Any({ description: 'Launch configuration template boot mode.' }),
      ]),
    ),
    copyPrivateIp: Type.Optional(
      Type.Intersect([BooleanSchema, Type.Any({ description: 'Copy private Ip.' })]),
    ),
    copyTags: Type.Optional(
      Type.Intersect([BooleanSchema, Type.Any({ description: 'Copy tags.' })]),
    ),
    ec2LaunchTemplateID: Type.Optional(
      Type.Intersect([
        EC2LaunchConfigurationTemplateIDSchema,
        Type.Any({ description: 'EC2 launch template ID.' }),
      ]),
    ),
    enableMapAutoTagging: Type.Optional(
      Type.Intersect([BooleanSchema, Type.Any({ description: 'Enable map auto tagging.' })]),
    ),
    largeVolumeConf: Type.Optional(
      Type.Intersect([
        LaunchTemplateDiskConfSchema,
        Type.Any({ description: 'Large volume config.' }),
      ]),
    ),
    launchConfigurationTemplateID: Type.Intersect([
      LaunchConfigurationTemplateIDSchema,
      Type.Any({ description: 'ID of the Launch Configuration Template.' }),
    ]),
    launchDisposition: Type.Optional(
      Type.Intersect([LaunchDispositionSchema, Type.Any({ description: 'Launch disposition.' })]),
    ),
    licensing: Type.Optional(LicensingSchema),
    mapAutoTaggingMpeID: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({ description: 'Launch configuration template map auto tagging MPE ID.' }),
      ]),
    ),
    postLaunchActions: Type.Optional(
      Type.Intersect([
        PostLaunchActionsSchema,
        Type.Any({ description: 'Post Launch Actions of the Launch Configuration Template.' }),
      ]),
    ),
    smallVolumeConf: Type.Optional(
      Type.Intersect([
        LaunchTemplateDiskConfSchema,
        Type.Any({ description: 'Small volume config.' }),
      ]),
    ),
    smallVolumeMaxSize: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'Small volume maximum size.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: 'Tags of the Launch Configuration Template.' }),
      ]),
    ),
    targetInstanceTypeRightSizingMethod: Type.Optional(
      Type.Intersect([
        TargetInstanceTypeRightSizingMethodSchema,
        Type.Any({ description: 'Target instance type right-sizing method.' }),
      ]),
    ),
  },
  { ref: 'LaunchConfigurationTemplate' },
)

export type LaunchConfigurationTemplate = Static<typeof LaunchConfigurationTemplateSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ReplicationConfigurationDataPlaneRoutingSchema = Type.Union(
  [Type.Literal('PRIVATE_IP'), Type.Literal('PUBLIC_IP')],
  { ref: 'ReplicationConfigurationDataPlaneRouting' },
)

export type ReplicationConfigurationDataPlaneRouting = Static<
  typeof ReplicationConfigurationDataPlaneRoutingSchema
>

export const ReplicationConfigurationDefaultLargeStagingDiskTypeSchema = Type.Union(
  [Type.Literal('GP2'), Type.Literal('ST1'), Type.Literal('GP3')],
  { ref: 'ReplicationConfigurationDefaultLargeStagingDiskType' },
)

export type ReplicationConfigurationDefaultLargeStagingDiskType = Static<
  typeof ReplicationConfigurationDefaultLargeStagingDiskTypeSchema
>

export const ReplicationConfigurationEbsEncryptionSchema = Type.Union(
  [Type.Literal('DEFAULT'), Type.Literal('CUSTOM')],
  { ref: 'ReplicationConfigurationEbsEncryption' },
)

export type ReplicationConfigurationEbsEncryption = Static<
  typeof ReplicationConfigurationEbsEncryptionSchema
>

export const ReplicationConfigurationTemplateIDSchema = Type.String({
  ref: 'ReplicationConfigurationTemplateID',
  pattern: '^rct-[0-9a-zA-Z]{17}$',
  minLength: 21,
  maxLength: 21,
})

export type ReplicationConfigurationTemplateID = Static<
  typeof ReplicationConfigurationTemplateIDSchema
>

export const SecurityGroupIDSchema = Type.String({
  ref: 'SecurityGroupID',
  pattern: '^sg-[0-9a-fA-F]{8,}$',
  minLength: 0,
  maxLength: 255,
})

export type SecurityGroupID = Static<typeof SecurityGroupIDSchema>

export const ReplicationServersSecurityGroupsIDsSchema = Type.Array(SecurityGroupIDSchema, {
  ref: 'ReplicationServersSecurityGroupsIDs',
  minItems: 0,
  maxItems: 32,
})

export type ReplicationServersSecurityGroupsIDs = Static<
  typeof ReplicationServersSecurityGroupsIDsSchema
>

export const SubnetIDSchema = Type.String({
  ref: 'SubnetID',
  pattern: '^subnet-[0-9a-fA-F]{8,}$',
  minLength: 0,
  maxLength: 255,
})

export type SubnetID = Static<typeof SubnetIDSchema>

export const ReplicationConfigurationTemplateSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'Replication Configuration template ARN.' }),
      ]),
    ),
    associateDefaultSecurityGroup: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Replication Configuration template associate default Application Migration Service Security group.',
        }),
      ]),
    ),
    bandwidthThrottling: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'Replication Configuration template bandwidth throttling.' }),
      ]),
    ),
    createPublicIP: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Replication Configuration template create Public IP.' }),
      ]),
    ),
    dataPlaneRouting: Type.Optional(
      Type.Intersect([
        ReplicationConfigurationDataPlaneRoutingSchema,
        Type.Any({ description: 'Replication Configuration template data plane routing.' }),
      ]),
    ),
    defaultLargeStagingDiskType: Type.Optional(
      Type.Intersect([
        ReplicationConfigurationDefaultLargeStagingDiskTypeSchema,
        Type.Any({
          description: 'Replication Configuration template use default large Staging Disk type.',
        }),
      ]),
    ),
    ebsEncryption: Type.Optional(
      Type.Intersect([
        ReplicationConfigurationEbsEncryptionSchema,
        Type.Any({ description: 'Replication Configuration template EBS encryption.' }),
      ]),
    ),
    ebsEncryptionKeyArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'Replication Configuration template EBS encryption key ARN.' }),
      ]),
    ),
    replicationConfigurationTemplateID: Type.Intersect([
      ReplicationConfigurationTemplateIDSchema,
      Type.Any({ description: 'Replication Configuration template ID.' }),
    ]),
    replicationServerInstanceType: Type.Optional(
      Type.Intersect([
        EC2InstanceTypeSchema,
        Type.Any({ description: 'Replication Configuration template server instance type.' }),
      ]),
    ),
    replicationServersSecurityGroupsIDs: Type.Optional(
      Type.Intersect([
        ReplicationServersSecurityGroupsIDsSchema,
        Type.Any({ description: 'Replication Configuration template server Security Groups IDs.' }),
      ]),
    ),
    stagingAreaSubnetId: Type.Optional(
      Type.Intersect([
        SubnetIDSchema,
        Type.Any({ description: 'Replication Configuration template Staging Area subnet ID.' }),
      ]),
    ),
    stagingAreaTags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: 'Replication Configuration template Staging Area Tags.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: 'Replication Configuration template Tags.' }),
      ]),
    ),
    useDedicatedReplicationServer: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Replication Configuration template use Dedicated Replication Server.',
        }),
      ]),
    ),
  },
  { ref: 'ReplicationConfigurationTemplate' },
)

export type ReplicationConfigurationTemplate = Static<typeof ReplicationConfigurationTemplateSchema>

export const DeleteApplicationResponseSchema = Type.Object({}, { ref: 'DeleteApplicationResponse' })

export type DeleteApplicationResponse = Static<typeof DeleteApplicationResponseSchema>

export const DeleteJobResponseSchema = Type.Object({}, { ref: 'DeleteJobResponse' })

export type DeleteJobResponse = Static<typeof DeleteJobResponseSchema>

export const DeleteLaunchConfigurationTemplateResponseSchema = Type.Object(
  {},
  { ref: 'DeleteLaunchConfigurationTemplateResponse' },
)

export type DeleteLaunchConfigurationTemplateResponse = Static<
  typeof DeleteLaunchConfigurationTemplateResponseSchema
>

export const DeleteReplicationConfigurationTemplateResponseSchema = Type.Object(
  {},
  { ref: 'DeleteReplicationConfigurationTemplateResponse' },
)

export type DeleteReplicationConfigurationTemplateResponse = Static<
  typeof DeleteReplicationConfigurationTemplateResponseSchema
>

export const DeleteSourceServerResponseSchema = Type.Object(
  {},
  { ref: 'DeleteSourceServerResponse' },
)

export type DeleteSourceServerResponse = Static<typeof DeleteSourceServerResponseSchema>

export const DeleteWaveResponseSchema = Type.Object({}, { ref: 'DeleteWaveResponse' })

export type DeleteWaveResponse = Static<typeof DeleteWaveResponseSchema>

export const JobLogEventSchema = Type.Union(
  [
    Type.Literal('JOB_START'),
    Type.Literal('SERVER_SKIPPED'),
    Type.Literal('CLEANUP_START'),
    Type.Literal('CLEANUP_END'),
    Type.Literal('CLEANUP_FAIL'),
    Type.Literal('SNAPSHOT_START'),
    Type.Literal('SNAPSHOT_END'),
    Type.Literal('SNAPSHOT_FAIL'),
    Type.Literal('USING_PREVIOUS_SNAPSHOT'),
    Type.Literal('CONVERSION_START'),
    Type.Literal('CONVERSION_END'),
    Type.Literal('CONVERSION_FAIL'),
    Type.Literal('LAUNCH_START'),
    Type.Literal('LAUNCH_FAILED'),
    Type.Literal('JOB_CANCEL'),
    Type.Literal('JOB_END'),
  ],
  { ref: 'JobLogEvent' },
)

export type JobLogEvent = Static<typeof JobLogEventSchema>

export const JobLogEventDataSchema = Type.Object(
  {
    conversionServerID: Type.Optional(
      Type.Intersect([
        EC2InstanceIDSchema,
        Type.Any({ description: 'Job Event conversion Server ID.' }),
      ]),
    ),
    rawError: Type.Optional(
      Type.Intersect([LargeBoundedStringSchema, Type.Any({ description: 'Job error.' })]),
    ),
    sourceServerID: Type.Optional(
      Type.Intersect([
        SourceServerIDSchema,
        Type.Any({ description: 'Job Event Source Server ID.' }),
      ]),
    ),
    targetInstanceID: Type.Optional(
      Type.Intersect([
        EC2InstanceIDSchema,
        Type.Any({ description: 'Job Event Target instance ID.' }),
      ]),
    ),
  },
  { ref: 'JobLogEventData', description: 'Job log data' },
)

export type JobLogEventData = Static<typeof JobLogEventDataSchema>

export const JobLogSchema = Type.Object(
  {
    event: Type.Optional(
      Type.Intersect([JobLogEventSchema, Type.Any({ description: 'Job log event.' })]),
    ),
    eventData: Type.Optional(
      Type.Intersect([JobLogEventDataSchema, Type.Any({ description: 'Job event data' })]),
    ),
    logDateTime: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeStringSchema,
        Type.Any({ description: 'Job log event date and time.' }),
      ]),
    ),
  },
  { ref: 'JobLog', description: 'Job log.' },
)

export type JobLog = Static<typeof JobLogSchema>

export const JobLogsSchema = Type.Array(JobLogSchema, { ref: 'JobLogs' })

export type JobLogs = Static<typeof JobLogsSchema>

export const PaginationTokenSchema = Type.String({
  ref: 'PaginationToken',
  minLength: 0,
  maxLength: 2048,
})

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const DescribeJobLogItemsResponseSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Intersect([
        JobLogsSchema,
        Type.Any({ description: 'Request to describe Job log response items.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'Request to describe Job log response next token.' }),
      ]),
    ),
  },
  { ref: 'DescribeJobLogItemsResponse' },
)

export type DescribeJobLogItemsResponse = Static<typeof DescribeJobLogItemsResponseSchema>

export const InitiatedBySchema = Type.Union(
  [
    Type.Literal('START_TEST'),
    Type.Literal('START_CUTOVER'),
    Type.Literal('DIAGNOSTIC'),
    Type.Literal('TERMINATE'),
  ],
  { ref: 'InitiatedBy' },
)

export type InitiatedBy = Static<typeof InitiatedBySchema>

export const LaunchStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('LAUNCHED'),
    Type.Literal('FAILED'),
    Type.Literal('TERMINATED'),
  ],
  { ref: 'LaunchStatus' },
)

export type LaunchStatus = Static<typeof LaunchStatusSchema>

export const PostLaunchActionExecutionStatusSchema = Type.Union(
  [Type.Literal('IN_PROGRESS'), Type.Literal('SUCCESS'), Type.Literal('FAILED')],
  { ref: 'PostLaunchActionExecutionStatus' },
)

export type PostLaunchActionExecutionStatus = Static<typeof PostLaunchActionExecutionStatusSchema>

export const SsmDocumentTypeSchema = Type.Union(
  [Type.Literal('AUTOMATION'), Type.Literal('COMMAND')],
  { ref: 'SsmDocumentType' },
)

export type SsmDocumentType = Static<typeof SsmDocumentTypeSchema>

export const JobPostLaunchActionsLaunchStatusSchema = Type.Object(
  {
    executionID: Type.Optional(
      Type.Intersect([
        BoundedStringSchema,
        Type.Any({
          description:
            "AWS Systems Manager Document's execution ID of the of the Job Post Launch Actions.",
        }),
      ]),
    ),
    executionStatus: Type.Optional(
      Type.Intersect([
        PostLaunchActionExecutionStatusSchema,
        Type.Any({ description: "AWS Systems Manager Document's execution status." }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        BoundedStringSchema,
        Type.Any({ description: "AWS Systems Manager Document's failure reason." }),
      ]),
    ),
    ssmDocument: Type.Optional(
      Type.Intersect([
        SsmDocumentSchema,
        Type.Any({
          description: "AWS Systems Manager's Document of the of the Job Post Launch Actions.",
        }),
      ]),
    ),
    ssmDocumentType: Type.Optional(
      Type.Intersect([
        SsmDocumentTypeSchema,
        Type.Any({ description: 'AWS Systems Manager Document type.' }),
      ]),
    ),
  },
  {
    ref: 'JobPostLaunchActionsLaunchStatus',
    description: 'Launch Status of the Job Post Launch Actions.',
  },
)

export type JobPostLaunchActionsLaunchStatus = Static<typeof JobPostLaunchActionsLaunchStatusSchema>

export const PostLaunchActionsLaunchStatusListSchema = Type.Array(
  JobPostLaunchActionsLaunchStatusSchema,
  { ref: 'PostLaunchActionsLaunchStatusList' },
)

export type PostLaunchActionsLaunchStatusList = Static<
  typeof PostLaunchActionsLaunchStatusListSchema
>

export const PostLaunchActionsStatusSchema = Type.Object(
  {
    postLaunchActionsLaunchStatusList: Type.Optional(
      Type.Intersect([
        PostLaunchActionsLaunchStatusListSchema,
        Type.Any({ description: 'List of Post Launch Action status.' }),
      ]),
    ),
    ssmAgentDiscoveryDatetime: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeStringSchema,
        Type.Any({
          description:
            'Time where the AWS Systems Manager was detected as running on the Test or Cutover instance.',
        }),
      ]),
    ),
  },
  {
    ref: 'PostLaunchActionsStatus',
    description: 'Status of the Post Launch Actions running on the Test or Cutover instance.',
  },
)

export type PostLaunchActionsStatus = Static<typeof PostLaunchActionsStatusSchema>

export const ParticipatingServerSchema = Type.Object(
  {
    launchStatus: Type.Optional(
      Type.Intersect([
        LaunchStatusSchema,
        Type.Any({ description: 'Participating server launch status.' }),
      ]),
    ),
    launchedEc2InstanceID: Type.Optional(
      Type.Intersect([
        EC2InstanceIDSchema,
        Type.Any({ description: "Participating server's launched ec2 instance ID." }),
      ]),
    ),
    postLaunchActionsStatus: Type.Optional(
      Type.Intersect([
        PostLaunchActionsStatusSchema,
        Type.Any({ description: "Participating server's Post Launch Actions Status." }),
      ]),
    ),
    sourceServerID: Type.Intersect([
      SourceServerIDSchema,
      Type.Any({ description: 'Participating server Source Server ID.' }),
    ]),
  },
  { ref: 'ParticipatingServer', description: 'Server participating in Job.' },
)

export type ParticipatingServer = Static<typeof ParticipatingServerSchema>

export const ParticipatingServersSchema = Type.Array(ParticipatingServerSchema, {
  ref: 'ParticipatingServers',
})

export type ParticipatingServers = Static<typeof ParticipatingServersSchema>

export const JobStatusSchema = Type.Union(
  [Type.Literal('PENDING'), Type.Literal('STARTED'), Type.Literal('COMPLETED')],
  { ref: 'JobStatus' },
)

export type JobStatus = Static<typeof JobStatusSchema>

export const JobTypeSchema = Type.Union([Type.Literal('LAUNCH'), Type.Literal('TERMINATE')], {
  ref: 'JobType',
})

export type JobType = Static<typeof JobTypeSchema>

export const JobSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([ARNSchema, Type.Any({ description: 'the ARN of the specific Job.' })]),
    ),
    creationDateTime: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeStringSchema,
        Type.Any({ description: 'Job creation time.' }),
      ]),
    ),
    endDateTime: Type.Optional(
      Type.Intersect([ISO8601DatetimeStringSchema, Type.Any({ description: 'Job end time.' })]),
    ),
    initiatedBy: Type.Optional(
      Type.Intersect([InitiatedBySchema, Type.Any({ description: 'Job initiated by field.' })]),
    ),
    jobID: Type.Intersect([JobIDSchema, Type.Any({ description: 'Job ID.' })]),
    participatingServers: Type.Optional(
      Type.Intersect([
        ParticipatingServersSchema,
        Type.Any({ description: 'Servers participating in a specific Job.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([JobStatusSchema, Type.Any({ description: 'Job status.' })]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: 'Tags associated with specific Job.' }),
      ]),
    ),
    type: Type.Optional(Type.Intersect([JobTypeSchema, Type.Any({ description: 'Job type.' })])),
  },
  { ref: 'Job', description: 'Job.' },
)

export type Job = Static<typeof JobSchema>

export const JobsListSchema = Type.Array(JobSchema, { ref: 'JobsList' })

export type JobsList = Static<typeof JobsListSchema>

export const DescribeJobsResponseSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Intersect([
        JobsListSchema,
        Type.Any({ description: 'Request to describe Job log items.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'Request to describe Job response by next token.' }),
      ]),
    ),
  },
  { ref: 'DescribeJobsResponse' },
)

export type DescribeJobsResponse = Static<typeof DescribeJobsResponseSchema>

export const DescribeJobsRequestFiltersJobIDsSchema = Type.Array(JobIDSchema, {
  ref: 'DescribeJobsRequestFiltersJobIDs',
  minItems: 0,
  maxItems: 1000,
})

export type DescribeJobsRequestFiltersJobIDs = Static<typeof DescribeJobsRequestFiltersJobIDsSchema>

export const LaunchConfigurationTemplatesSchema = Type.Array(LaunchConfigurationTemplateSchema, {
  ref: 'LaunchConfigurationTemplates',
  minItems: 0,
  maxItems: 200,
})

export type LaunchConfigurationTemplates = Static<typeof LaunchConfigurationTemplatesSchema>

export const DescribeLaunchConfigurationTemplatesResponseSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Intersect([
        LaunchConfigurationTemplatesSchema,
        Type.Any({
          description: 'List of items returned by DescribeLaunchConfigurationTemplates.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description: 'Next pagination token returned from DescribeLaunchConfigurationTemplates.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeLaunchConfigurationTemplatesResponse' },
)

export type DescribeLaunchConfigurationTemplatesResponse = Static<
  typeof DescribeLaunchConfigurationTemplatesResponseSchema
>

export const ReplicationConfigurationTemplatesSchema = Type.Array(
  ReplicationConfigurationTemplateSchema,
  { ref: 'ReplicationConfigurationTemplates' },
)

export type ReplicationConfigurationTemplates = Static<
  typeof ReplicationConfigurationTemplatesSchema
>

export const DescribeReplicationConfigurationTemplatesResponseSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Intersect([
        ReplicationConfigurationTemplatesSchema,
        Type.Any({
          description: 'Request to describe Replication Configuration template by items.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description: 'Request to describe Replication Configuration template by next token.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeReplicationConfigurationTemplatesResponse' },
)

export type DescribeReplicationConfigurationTemplatesResponse = Static<
  typeof DescribeReplicationConfigurationTemplatesResponseSchema
>

export const SourceServersListSchema = Type.Array(SourceServerSchema, { ref: 'SourceServersList' })

export type SourceServersList = Static<typeof SourceServersListSchema>

export const DescribeSourceServersResponseSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Intersect([
        SourceServersListSchema,
        Type.Any({ description: 'Request to filter Source Servers list by item.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'Request to filter Source Servers next token.' }),
      ]),
    ),
  },
  { ref: 'DescribeSourceServersResponse' },
)

export type DescribeSourceServersResponse = Static<typeof DescribeSourceServersResponseSchema>

export const DescribeSourceServersRequestApplicationIDsSchema = Type.Array(ApplicationIDSchema, {
  ref: 'DescribeSourceServersRequestApplicationIDs',
  minItems: 0,
  maxItems: 200,
})

export type DescribeSourceServersRequestApplicationIDs = Static<
  typeof DescribeSourceServersRequestApplicationIDsSchema
>

export const LifeCycleStatesSchema = Type.Array(LifeCycleStateSchema, {
  ref: 'LifeCycleStates',
  minItems: 0,
  maxItems: 10,
})

export type LifeCycleStates = Static<typeof LifeCycleStatesSchema>

export const ReplicationTypesSchema = Type.Array(ReplicationTypeSchema, {
  ref: 'ReplicationTypes',
  minItems: 0,
  maxItems: 2,
})

export type ReplicationTypes = Static<typeof ReplicationTypesSchema>

export const DescribeSourceServersRequestFiltersIDsSchema = Type.Array(SourceServerIDSchema, {
  ref: 'DescribeSourceServersRequestFiltersIDs',
  minItems: 0,
  maxItems: 200,
})

export type DescribeSourceServersRequestFiltersIDs = Static<
  typeof DescribeSourceServersRequestFiltersIDsSchema
>

export const VcenterClientSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([ARNSchema, Type.Any({ description: 'Arn of vCenter client.' })]),
    ),
    datacenterName: Type.Optional(
      Type.Intersect([
        BoundedStringSchema,
        Type.Any({ description: 'Datacenter name of vCenter client.' }),
      ]),
    ),
    hostname: Type.Optional(
      Type.Intersect([
        BoundedStringSchema,
        Type.Any({ description: 'Hostname of vCenter client .' }),
      ]),
    ),
    lastSeenDatetime: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeStringSchema,
        Type.Any({ description: 'Last seen time of vCenter client.' }),
      ]),
    ),
    sourceServerTags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: 'Tags for Source Server of vCenter client.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([TagsMapSchema, Type.Any({ description: 'Tags for vCenter client.' })]),
    ),
    vcenterClientID: Type.Optional(
      Type.Intersect([VcenterClientIDSchema, Type.Any({ description: 'ID of vCenter client.' })]),
    ),
    vcenterUUID: Type.Optional(
      Type.Intersect([
        BoundedStringSchema,
        Type.Any({ description: 'Vcenter UUID of vCenter client.' }),
      ]),
    ),
  },
  { ref: 'VcenterClient', description: 'vCenter client.' },
)

export type VcenterClient = Static<typeof VcenterClientSchema>

export const VcenterClientListSchema = Type.Array(VcenterClientSchema, { ref: 'VcenterClientList' })

export type VcenterClientList = Static<typeof VcenterClientListSchema>

export const DescribeVcenterClientsResponseSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Intersect([
        VcenterClientListSchema,
        Type.Any({ description: 'List of items returned by DescribeVcenterClients.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'Next pagination token returned from DescribeVcenterClients.' }),
      ]),
    ),
  },
  { ref: 'DescribeVcenterClientsResponse' },
)

export type DescribeVcenterClientsResponse = Static<typeof DescribeVcenterClientsResponseSchema>

export const DisassociateApplicationsResponseSchema = Type.Object(
  {},
  { ref: 'DisassociateApplicationsResponse' },
)

export type DisassociateApplicationsResponse = Static<typeof DisassociateApplicationsResponseSchema>

export const DisassociateSourceServersResponseSchema = Type.Object(
  {},
  { ref: 'DisassociateSourceServersResponse' },
)

export type DisassociateSourceServersResponse = Static<
  typeof DisassociateSourceServersResponseSchema
>

export const SmallBoundedStringSchema = Type.String({
  ref: 'SmallBoundedString',
  minLength: 0,
  maxLength: 128,
})

export type SmallBoundedString = Static<typeof SmallBoundedStringSchema>

export const LaunchConfigurationSchema = Type.Object(
  {
    bootMode: Type.Optional(
      Type.Intersect([
        BootModeSchema,
        Type.Any({ description: 'Launch configuration boot mode.' }),
      ]),
    ),
    copyPrivateIp: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Copy Private IP during Launch Configuration.' }),
      ]),
    ),
    copyTags: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Copy Tags during Launch Configuration.' }),
      ]),
    ),
    ec2LaunchTemplateID: Type.Optional(
      Type.Intersect([
        BoundedStringSchema,
        Type.Any({ description: 'Launch configuration EC2 Launch template ID.' }),
      ]),
    ),
    enableMapAutoTagging: Type.Optional(
      Type.Intersect([BooleanSchema, Type.Any({ description: 'Enable map auto tagging.' })]),
    ),
    launchDisposition: Type.Optional(
      Type.Intersect([
        LaunchDispositionSchema,
        Type.Any({ description: 'Launch disposition for launch configuration.' }),
      ]),
    ),
    licensing: Type.Optional(
      Type.Intersect([
        LicensingSchema,
        Type.Any({ description: 'Launch configuration OS licensing.' }),
      ]),
    ),
    mapAutoTaggingMpeID: Type.Optional(
      Type.Intersect([TagValueSchema, Type.Any({ description: 'Map auto tagging MPE ID.' })]),
    ),
    name: Type.Optional(
      Type.Intersect([
        SmallBoundedStringSchema,
        Type.Any({ description: 'Launch configuration name.' }),
      ]),
    ),
    postLaunchActions: Type.Optional(PostLaunchActionsSchema),
    sourceServerID: Type.Optional(
      Type.Intersect([
        SourceServerIDSchema,
        Type.Any({ description: 'Launch configuration Source Server ID.' }),
      ]),
    ),
    targetInstanceTypeRightSizingMethod: Type.Optional(
      Type.Intersect([
        TargetInstanceTypeRightSizingMethodSchema,
        Type.Any({ description: 'Launch configuration Target instance type right sizing method.' }),
      ]),
    ),
  },
  { ref: 'LaunchConfiguration' },
)

export type LaunchConfiguration = Static<typeof LaunchConfigurationSchema>

export const ReplicationConfigurationReplicatedDiskStagingDiskTypeSchema = Type.Union(
  [
    Type.Literal('AUTO'),
    Type.Literal('GP2'),
    Type.Literal('IO1'),
    Type.Literal('SC1'),
    Type.Literal('ST1'),
    Type.Literal('STANDARD'),
    Type.Literal('GP3'),
    Type.Literal('IO2'),
  ],
  { ref: 'ReplicationConfigurationReplicatedDiskStagingDiskType' },
)

export type ReplicationConfigurationReplicatedDiskStagingDiskType = Static<
  typeof ReplicationConfigurationReplicatedDiskStagingDiskTypeSchema
>

export const ReplicationConfigurationReplicatedDiskSchema = Type.Object(
  {
    deviceName: Type.Optional(
      Type.Intersect([
        BoundedStringSchema,
        Type.Any({ description: 'Replication Configuration replicated disk device name.' }),
      ]),
    ),
    iops: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'Replication Configuration replicated disk IOPs.' }),
      ]),
    ),
    isBootDisk: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Replication Configuration replicated disk boot disk.' }),
      ]),
    ),
    stagingDiskType: Type.Optional(
      Type.Intersect([
        ReplicationConfigurationReplicatedDiskStagingDiskTypeSchema,
        Type.Any({ description: 'Replication Configuration replicated disk staging disk type.' }),
      ]),
    ),
    throughput: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'Replication Configuration replicated disk throughput.' }),
      ]),
    ),
  },
  {
    ref: 'ReplicationConfigurationReplicatedDisk',
    description: 'Replication Configuration replicated disk.',
  },
)

export type ReplicationConfigurationReplicatedDisk = Static<
  typeof ReplicationConfigurationReplicatedDiskSchema
>

export const ReplicationConfigurationReplicatedDisksSchema = Type.Array(
  ReplicationConfigurationReplicatedDiskSchema,
  { ref: 'ReplicationConfigurationReplicatedDisks', minItems: 0, maxItems: 60 },
)

export type ReplicationConfigurationReplicatedDisks = Static<
  typeof ReplicationConfigurationReplicatedDisksSchema
>

export const ReplicationConfigurationSchema = Type.Object(
  {
    associateDefaultSecurityGroup: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Replication Configuration associate default Application Migration Service Security Group.',
        }),
      ]),
    ),
    bandwidthThrottling: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'Replication Configuration set bandwidth throttling.' }),
      ]),
    ),
    createPublicIP: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Replication Configuration create Public IP.' }),
      ]),
    ),
    dataPlaneRouting: Type.Optional(
      Type.Intersect([
        ReplicationConfigurationDataPlaneRoutingSchema,
        Type.Any({ description: 'Replication Configuration data plane routing.' }),
      ]),
    ),
    defaultLargeStagingDiskType: Type.Optional(
      Type.Intersect([
        ReplicationConfigurationDefaultLargeStagingDiskTypeSchema,
        Type.Any({ description: 'Replication Configuration use default large Staging Disks.' }),
      ]),
    ),
    ebsEncryption: Type.Optional(
      Type.Intersect([
        ReplicationConfigurationEbsEncryptionSchema,
        Type.Any({ description: 'Replication Configuration EBS encryption.' }),
      ]),
    ),
    ebsEncryptionKeyArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'Replication Configuration EBS encryption key ARN.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        SmallBoundedStringSchema,
        Type.Any({ description: 'Replication Configuration name.' }),
      ]),
    ),
    replicatedDisks: Type.Optional(
      Type.Intersect([
        ReplicationConfigurationReplicatedDisksSchema,
        Type.Any({ description: 'Replication Configuration replicated disks.' }),
      ]),
    ),
    replicationServerInstanceType: Type.Optional(
      Type.Intersect([
        EC2InstanceTypeSchema,
        Type.Any({ description: 'Replication Configuration Replication Server instance type.' }),
      ]),
    ),
    replicationServersSecurityGroupsIDs: Type.Optional(
      Type.Intersect([
        ReplicationServersSecurityGroupsIDsSchema,
        Type.Any({
          description: 'Replication Configuration Replication Server Security Group IDs.',
        }),
      ]),
    ),
    sourceServerID: Type.Optional(
      Type.Intersect([
        SourceServerIDSchema,
        Type.Any({ description: 'Replication Configuration Source Server ID.' }),
      ]),
    ),
    stagingAreaSubnetId: Type.Optional(
      Type.Intersect([
        SubnetIDSchema,
        Type.Any({ description: 'Replication Configuration Staging Area subnet ID.' }),
      ]),
    ),
    stagingAreaTags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: 'Replication Configuration Staging Area tags.' }),
      ]),
    ),
    useDedicatedReplicationServer: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Replication Configuration use Dedicated Replication Server.' }),
      ]),
    ),
  },
  { ref: 'ReplicationConfiguration' },
)

export type ReplicationConfiguration = Static<typeof ReplicationConfigurationSchema>

export const InitializeServiceResponseSchema = Type.Object({}, { ref: 'InitializeServiceResponse' })

export type InitializeServiceResponse = Static<typeof InitializeServiceResponseSchema>

export const ApplicationsListSchema = Type.Array(ApplicationSchema, { ref: 'ApplicationsList' })

export type ApplicationsList = Static<typeof ApplicationsListSchema>

export const ListApplicationsResponseSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Intersect([ApplicationsListSchema, Type.Any({ description: 'Applications list.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([PaginationTokenSchema, Type.Any({ description: 'Response next token.' })]),
    ),
  },
  { ref: 'ListApplicationsResponse' },
)

export type ListApplicationsResponse = Static<typeof ListApplicationsResponseSchema>

export const ApplicationIDsFilterSchema = Type.Array(ApplicationIDSchema, {
  ref: 'ApplicationIDsFilter',
  minItems: 0,
  maxItems: 200,
})

export type ApplicationIDsFilter = Static<typeof ApplicationIDsFilterSchema>

export const WaveIDsFilterSchema = Type.Array(WaveIDSchema, {
  ref: 'WaveIDsFilter',
  minItems: 0,
  maxItems: 200,
})

export type WaveIDsFilter = Static<typeof WaveIDsFilterSchema>

export const ExportErrorDataSchema = Type.Object(
  {
    rawError: Type.Optional(
      Type.Intersect([
        LargeBoundedStringSchema,
        Type.Any({ description: 'Export errors data raw error.' }),
      ]),
    ),
  },
  { ref: 'ExportErrorData', description: 'Export errors data.' },
)

export type ExportErrorData = Static<typeof ExportErrorDataSchema>

export const ExportTaskErrorSchema = Type.Object(
  {
    errorData: Type.Optional(
      Type.Intersect([ExportErrorDataSchema, Type.Any({ description: 'Export task error data.' })]),
    ),
    errorDateTime: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeStringSchema,
        Type.Any({ description: 'Export task error datetime.' }),
      ]),
    ),
  },
  { ref: 'ExportTaskError', description: 'Export task error.' },
)

export type ExportTaskError = Static<typeof ExportTaskErrorSchema>

export const ExportErrorsSchema = Type.Array(ExportTaskErrorSchema, { ref: 'ExportErrors' })

export type ExportErrors = Static<typeof ExportErrorsSchema>

export const ListExportErrorsResponseSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Intersect([
        ExportErrorsSchema,
        Type.Any({ description: 'List export errors response items.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'List export errors response next token.' }),
      ]),
    ),
  },
  { ref: 'ListExportErrorsResponse', description: 'List export errors response.' },
)

export type ListExportErrorsResponse = Static<typeof ListExportErrorsResponseSchema>

export const ExportIDSchema = Type.String({
  ref: 'ExportID',
  pattern: '^export-[0-9a-zA-Z]{17}$',
  minLength: 24,
  maxLength: 24,
})

export type ExportID = Static<typeof ExportIDSchema>

export const FloatSchema = Type.Number({ ref: 'Float' })

export type Float = Static<typeof FloatSchema>

export const S3BucketNameSchema = Type.String({
  ref: 'S3BucketName',
  pattern: '^[a-zA-Z0-9.\\-_]{1,255}$',
})

export type S3BucketName = Static<typeof S3BucketNameSchema>

export const AccountIDSchema = Type.String({
  ref: 'AccountID',
  pattern: '[0-9]{12,}',
  minLength: 12,
  maxLength: 12,
})

export type AccountID = Static<typeof AccountIDSchema>

export const S3KeySchema = Type.String({ ref: 'S3Key', pattern: '^[^\\x00]{1,1020}\\.csv$' })

export type S3Key = Static<typeof S3KeySchema>

export const ExportStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('STARTED'),
    Type.Literal('FAILED'),
    Type.Literal('SUCCEEDED'),
  ],
  { ref: 'ExportStatus' },
)

export type ExportStatus = Static<typeof ExportStatusSchema>

export const ExportTaskSummarySchema = Type.Object(
  {
    applicationsCount: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'Export task summary applications count.' }),
      ]),
    ),
    serversCount: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'Export task summary servers count.' }),
      ]),
    ),
    wavesCount: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'Export task summary waves count.' }),
      ]),
    ),
  },
  { ref: 'ExportTaskSummary', description: 'Export task summary.' },
)

export type ExportTaskSummary = Static<typeof ExportTaskSummarySchema>

export const ExportTaskSchema = Type.Object(
  {
    creationDateTime: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeStringSchema,
        Type.Any({ description: 'Export task creation datetime.' }),
      ]),
    ),
    endDateTime: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeStringSchema,
        Type.Any({ description: 'Export task end datetime.' }),
      ]),
    ),
    exportID: Type.Optional(
      Type.Intersect([ExportIDSchema, Type.Any({ description: 'Export task id.' })]),
    ),
    progressPercentage: Type.Optional(
      Type.Intersect([FloatSchema, Type.Any({ description: 'Export task progress percentage.' })]),
    ),
    s3Bucket: Type.Optional(
      Type.Intersect([S3BucketNameSchema, Type.Any({ description: 'Export task s3 bucket.' })]),
    ),
    s3BucketOwner: Type.Optional(
      Type.Intersect([AccountIDSchema, Type.Any({ description: 'Export task s3 bucket owner.' })]),
    ),
    s3Key: Type.Optional(
      Type.Intersect([S3KeySchema, Type.Any({ description: 'Export task s3 key.' })]),
    ),
    status: Type.Optional(
      Type.Intersect([ExportStatusSchema, Type.Any({ description: 'Export task status.' })]),
    ),
    summary: Type.Optional(
      Type.Intersect([ExportTaskSummarySchema, Type.Any({ description: 'Export task summary.' })]),
    ),
  },
  { ref: 'ExportTask', description: 'Export task.' },
)

export type ExportTask = Static<typeof ExportTaskSchema>

export const ExportsListSchema = Type.Array(ExportTaskSchema, { ref: 'ExportsList' })

export type ExportsList = Static<typeof ExportsListSchema>

export const ListExportsResponseSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Intersect([ExportsListSchema, Type.Any({ description: 'List export response items.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'List export response next token.' }),
      ]),
    ),
  },
  { ref: 'ListExportsResponse', description: 'List export response.' },
)

export type ListExportsResponse = Static<typeof ListExportsResponseSchema>

export const ListExportsRequestFiltersExportIDsSchema = Type.Array(ExportIDSchema, {
  ref: 'ListExportsRequestFiltersExportIDs',
  minItems: 0,
  maxItems: 10,
})

export type ListExportsRequestFiltersExportIDs = Static<
  typeof ListExportsRequestFiltersExportIDsSchema
>

export const ImportErrorDataSchema = Type.Object(
  {
    applicationID: Type.Optional(
      Type.Intersect([
        ApplicationIDSchema,
        Type.Any({ description: 'Import error data application ID.' }),
      ]),
    ),
    ec2LaunchTemplateID: Type.Optional(
      Type.Intersect([
        BoundedStringSchema,
        Type.Any({ description: 'Import error data ec2 LaunchTemplate ID.' }),
      ]),
    ),
    rawError: Type.Optional(
      Type.Intersect([
        LargeBoundedStringSchema,
        Type.Any({ description: 'Import error data raw error.' }),
      ]),
    ),
    rowNumber: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'Import error data row number.' }),
      ]),
    ),
    sourceServerID: Type.Optional(
      Type.Intersect([
        SourceServerIDSchema,
        Type.Any({ description: 'Import error data source server ID.' }),
      ]),
    ),
    waveID: Type.Optional(
      Type.Intersect([WaveIDSchema, Type.Any({ description: 'Import error data wave id.' })]),
    ),
  },
  { ref: 'ImportErrorData', description: 'Import error data.' },
)

export type ImportErrorData = Static<typeof ImportErrorDataSchema>

export const ImportErrorTypeSchema = Type.Union(
  [Type.Literal('VALIDATION_ERROR'), Type.Literal('PROCESSING_ERROR')],
  { ref: 'ImportErrorType' },
)

export type ImportErrorType = Static<typeof ImportErrorTypeSchema>

export const ImportTaskErrorSchema = Type.Object(
  {
    errorData: Type.Optional(
      Type.Intersect([ImportErrorDataSchema, Type.Any({ description: 'Import task error data.' })]),
    ),
    errorDateTime: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeStringSchema,
        Type.Any({ description: 'Import task error datetime.' }),
      ]),
    ),
    errorType: Type.Optional(
      Type.Intersect([ImportErrorTypeSchema, Type.Any({ description: 'Import task error type.' })]),
    ),
  },
  { ref: 'ImportTaskError', description: 'Import task error.' },
)

export type ImportTaskError = Static<typeof ImportTaskErrorSchema>

export const ImportErrorsSchema = Type.Array(ImportTaskErrorSchema, { ref: 'ImportErrors' })

export type ImportErrors = Static<typeof ImportErrorsSchema>

export const ListImportErrorsResponseSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Intersect([
        ImportErrorsSchema,
        Type.Any({ description: 'List imports errors response items.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'List imports errors response next token.' }),
      ]),
    ),
  },
  { ref: 'ListImportErrorsResponse', description: 'List imports errors response.' },
)

export type ListImportErrorsResponse = Static<typeof ListImportErrorsResponseSchema>

export const ImportIDSchema = Type.String({
  ref: 'ImportID',
  pattern: '^import-[0-9a-zA-Z]{17}$',
  minLength: 24,
  maxLength: 24,
})

export type ImportID = Static<typeof ImportIDSchema>

export const S3BucketSourceSchema = Type.Object(
  {
    s3Bucket: Type.Intersect([
      S3BucketNameSchema,
      Type.Any({ description: 'S3 bucket source s3 bucket.' }),
    ]),
    s3BucketOwner: Type.Optional(
      Type.Intersect([
        AccountIDSchema,
        Type.Any({ description: 'S3 bucket source s3 bucket owner.' }),
      ]),
    ),
    s3Key: Type.Intersect([S3KeySchema, Type.Any({ description: 'S3 bucket source s3 key.' })]),
  },
  { ref: 'S3BucketSource', description: 'S3 bucket source.' },
)

export type S3BucketSource = Static<typeof S3BucketSourceSchema>

export const ImportStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('STARTED'),
    Type.Literal('FAILED'),
    Type.Literal('SUCCEEDED'),
  ],
  { ref: 'ImportStatus' },
)

export type ImportStatus = Static<typeof ImportStatusSchema>

export const ImportTaskSummaryApplicationsSchema = Type.Object(
  {
    createdCount: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'Import task summary applications created count.' }),
      ]),
    ),
    modifiedCount: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'Import task summary applications modified count.' }),
      ]),
    ),
  },
  { ref: 'ImportTaskSummaryApplications', description: 'Import task summary applications.' },
)

export type ImportTaskSummaryApplications = Static<typeof ImportTaskSummaryApplicationsSchema>

export const ImportTaskSummaryServersSchema = Type.Object(
  {
    createdCount: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'Import task summary servers created count.' }),
      ]),
    ),
    modifiedCount: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'Import task summary servers modified count.' }),
      ]),
    ),
  },
  { ref: 'ImportTaskSummaryServers', description: 'Import task summary servers.' },
)

export type ImportTaskSummaryServers = Static<typeof ImportTaskSummaryServersSchema>

export const ImportTaskSummaryWavesSchema = Type.Object(
  {
    createdCount: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'Import task summery waves created count.' }),
      ]),
    ),
    modifiedCount: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'Import task summery waves modified count.' }),
      ]),
    ),
  },
  { ref: 'ImportTaskSummaryWaves', description: 'Import task summery waves.' },
)

export type ImportTaskSummaryWaves = Static<typeof ImportTaskSummaryWavesSchema>

export const ImportTaskSummarySchema = Type.Object(
  {
    applications: Type.Optional(
      Type.Intersect([
        ImportTaskSummaryApplicationsSchema,
        Type.Any({ description: 'Import task summary applications.' }),
      ]),
    ),
    servers: Type.Optional(
      Type.Intersect([
        ImportTaskSummaryServersSchema,
        Type.Any({ description: 'Import task summary servers.' }),
      ]),
    ),
    waves: Type.Optional(
      Type.Intersect([
        ImportTaskSummaryWavesSchema,
        Type.Any({ description: 'Import task summary waves.' }),
      ]),
    ),
  },
  { ref: 'ImportTaskSummary', description: 'Import task summary.' },
)

export type ImportTaskSummary = Static<typeof ImportTaskSummarySchema>

export const ImportTaskSchema = Type.Object(
  {
    creationDateTime: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeStringSchema,
        Type.Any({ description: 'Import task creation datetime.' }),
      ]),
    ),
    endDateTime: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeStringSchema,
        Type.Any({ description: 'Import task end datetime.' }),
      ]),
    ),
    importID: Type.Optional(
      Type.Intersect([ImportIDSchema, Type.Any({ description: 'Import task id.' })]),
    ),
    progressPercentage: Type.Optional(
      Type.Intersect([FloatSchema, Type.Any({ description: 'Import task progress percentage.' })]),
    ),
    s3BucketSource: Type.Optional(
      Type.Intersect([
        S3BucketSourceSchema,
        Type.Any({ description: 'Import task s3 bucket source.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([ImportStatusSchema, Type.Any({ description: 'Import task status.' })]),
    ),
    summary: Type.Optional(
      Type.Intersect([ImportTaskSummarySchema, Type.Any({ description: 'Import task summary.' })]),
    ),
  },
  { ref: 'ImportTask', description: 'Import task.' },
)

export type ImportTask = Static<typeof ImportTaskSchema>

export const ImportListSchema = Type.Array(ImportTaskSchema, { ref: 'ImportList' })

export type ImportList = Static<typeof ImportListSchema>

export const ListImportsResponseSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Intersect([ImportListSchema, Type.Any({ description: 'List import response items.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'List import response next token.' }),
      ]),
    ),
  },
  { ref: 'ListImportsResponse', description: 'List import response.' },
)

export type ListImportsResponse = Static<typeof ListImportsResponseSchema>

export const ImportIDsFilterSchema = Type.Array(ImportIDSchema, {
  ref: 'ImportIDsFilter',
  minItems: 0,
  maxItems: 10,
})

export type ImportIDsFilter = Static<typeof ImportIDsFilterSchema>

export const ActionIDSchema = Type.String({
  ref: 'ActionID',
  pattern: '[0-9a-zA-Z]$',
  minLength: 1,
  maxLength: 64,
})

export type ActionID = Static<typeof ActionIDSchema>

export const ActionNameSchema = Type.String({
  ref: 'ActionName',
  pattern: '^[^\\s\\x00]( *[^\\s\\x00])*$',
  minLength: 1,
  maxLength: 256,
})

export type ActionName = Static<typeof ActionNameSchema>

export const ActionCategorySchema = Type.Union(
  [
    Type.Literal('DISASTER_RECOVERY'),
    Type.Literal('OPERATING_SYSTEM'),
    Type.Literal('LICENSE_AND_SUBSCRIPTION'),
    Type.Literal('VALIDATION'),
    Type.Literal('OBSERVABILITY'),
    Type.Literal('SECURITY'),
    Type.Literal('NETWORKING'),
    Type.Literal('CONFIGURATION'),
    Type.Literal('BACKUP'),
    Type.Literal('OTHER'),
  ],
  { ref: 'ActionCategory' },
)

export type ActionCategory = Static<typeof ActionCategorySchema>

export const ActionDescriptionSchema = Type.String({
  ref: 'ActionDescription',
  pattern: "^[0-9a-zA-Z ():/.,'-_#*; ]*$",
  minLength: 0,
  maxLength: 256,
})

export type ActionDescription = Static<typeof ActionDescriptionSchema>

export const DocumentVersionSchema = Type.String({
  ref: 'DocumentVersion',
  pattern: '^(\\$DEFAULT|\\$LATEST|[0-9]+)$',
})

export type DocumentVersion = Static<typeof DocumentVersionSchema>

export const OrderTypeSchema = Type.Integer({ ref: 'OrderType', minimum: 1001, maximum: 10000 })

export type OrderType = Static<typeof OrderTypeSchema>

export const SourceServerActionDocumentSchema = Type.Object(
  {
    actionID: Type.Optional(
      Type.Intersect([
        ActionIDSchema,
        Type.Any({ description: 'Source server post migration custom action ID.' }),
      ]),
    ),
    actionName: Type.Optional(
      Type.Intersect([
        ActionNameSchema,
        Type.Any({ description: 'Source server post migration custom action name.' }),
      ]),
    ),
    active: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Source server post migration custom action active status.' }),
      ]),
    ),
    category: Type.Optional(
      Type.Intersect([
        ActionCategorySchema,
        Type.Any({ description: 'Source server post migration custom action category.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        ActionDescriptionSchema,
        Type.Any({ description: 'Source server post migration custom action description.' }),
      ]),
    ),
    documentIdentifier: Type.Optional(
      Type.Intersect([
        BoundedStringSchema,
        Type.Any({
          description: 'Source server post migration custom action document identifier.',
        }),
      ]),
    ),
    documentVersion: Type.Optional(
      Type.Intersect([
        DocumentVersionSchema,
        Type.Any({ description: 'Source server post migration custom action document version.' }),
      ]),
    ),
    externalParameters: Type.Optional(
      Type.Intersect([
        SsmDocumentExternalParametersSchema,
        Type.Any({
          description: 'Source server post migration custom action external parameters.',
        }),
      ]),
    ),
    mustSucceedForCutover: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Source server post migration custom action must succeed for cutover.',
        }),
      ]),
    ),
    order: Type.Optional(
      Type.Intersect([
        OrderTypeSchema,
        Type.Any({ description: 'Source server post migration custom action order.' }),
      ]),
    ),
    parameters: Type.Optional(
      Type.Intersect([
        SsmDocumentParametersSchema,
        Type.Any({ description: 'Source server post migration custom action parameters.' }),
      ]),
    ),
    timeoutSeconds: Type.Optional(
      Type.Intersect([
        StrictlyPositiveIntegerSchema,
        Type.Any({ description: 'Source server post migration custom action timeout in seconds.' }),
      ]),
    ),
  },
  { ref: 'SourceServerActionDocument' },
)

export type SourceServerActionDocument = Static<typeof SourceServerActionDocumentSchema>

export const SourceServerActionDocumentsSchema = Type.Array(SourceServerActionDocumentSchema, {
  ref: 'SourceServerActionDocuments',
  minItems: 0,
  maxItems: 100,
})

export type SourceServerActionDocuments = Static<typeof SourceServerActionDocumentsSchema>

export const ListSourceServerActionsResponseSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Intersect([
        SourceServerActionDocumentsSchema,
        Type.Any({ description: 'List of source server post migration custom actions.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'Next token returned when listing source server post migration custom actions.',
        }),
      ]),
    ),
  },
  { ref: 'ListSourceServerActionsResponse' },
)

export type ListSourceServerActionsResponse = Static<typeof ListSourceServerActionsResponseSchema>

export const ActionIDsSchema = Type.Array(ActionIDSchema, {
  ref: 'ActionIDs',
  minItems: 0,
  maxItems: 100,
})

export type ActionIDs = Static<typeof ActionIDsSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: 'List tags for resource response.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const OperatingSystemStringSchema = Type.String({
  ref: 'OperatingSystemString',
  pattern: '^(linux|windows)$',
})

export type OperatingSystemString = Static<typeof OperatingSystemStringSchema>

export const TemplateActionDocumentSchema = Type.Object(
  {
    actionID: Type.Optional(
      Type.Intersect([
        ActionIDSchema,
        Type.Any({ description: 'Template post migration custom action ID.' }),
      ]),
    ),
    actionName: Type.Optional(
      Type.Intersect([
        BoundedStringSchema,
        Type.Any({ description: 'Template post migration custom action name.' }),
      ]),
    ),
    active: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Template post migration custom action active status.' }),
      ]),
    ),
    category: Type.Optional(
      Type.Intersect([
        ActionCategorySchema,
        Type.Any({ description: 'Template post migration custom action category.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        ActionDescriptionSchema,
        Type.Any({ description: 'Template post migration custom action description.' }),
      ]),
    ),
    documentIdentifier: Type.Optional(
      Type.Intersect([
        BoundedStringSchema,
        Type.Any({ description: 'Template post migration custom action document identifier.' }),
      ]),
    ),
    documentVersion: Type.Optional(
      Type.Intersect([
        DocumentVersionSchema,
        Type.Any({ description: 'Template post migration custom action document version.' }),
      ]),
    ),
    externalParameters: Type.Optional(
      Type.Intersect([
        SsmDocumentExternalParametersSchema,
        Type.Any({ description: 'Template post migration custom action external parameters.' }),
      ]),
    ),
    mustSucceedForCutover: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Template post migration custom action must succeed for cutover.',
        }),
      ]),
    ),
    operatingSystem: Type.Optional(
      Type.Intersect([
        OperatingSystemStringSchema,
        Type.Any({
          description: 'Operating system eligible for this template post migration custom action.',
        }),
      ]),
    ),
    order: Type.Optional(
      Type.Intersect([
        OrderTypeSchema,
        Type.Any({ description: 'Template post migration custom action order.' }),
      ]),
    ),
    parameters: Type.Optional(
      Type.Intersect([
        SsmDocumentParametersSchema,
        Type.Any({ description: 'Template post migration custom action parameters.' }),
      ]),
    ),
    timeoutSeconds: Type.Optional(
      Type.Intersect([
        StrictlyPositiveIntegerSchema,
        Type.Any({ description: 'Template post migration custom action timeout in seconds.' }),
      ]),
    ),
  },
  { ref: 'TemplateActionDocument' },
)

export type TemplateActionDocument = Static<typeof TemplateActionDocumentSchema>

export const TemplateActionDocumentsSchema = Type.Array(TemplateActionDocumentSchema, {
  ref: 'TemplateActionDocuments',
  minItems: 0,
  maxItems: 100,
})

export type TemplateActionDocuments = Static<typeof TemplateActionDocumentsSchema>

export const ListTemplateActionsResponseSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Intersect([
        TemplateActionDocumentsSchema,
        Type.Any({ description: 'List of template post migration custom actions.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description: 'Next token returned when listing template post migration custom actions.',
        }),
      ]),
    ),
  },
  { ref: 'ListTemplateActionsResponse' },
)

export type ListTemplateActionsResponse = Static<typeof ListTemplateActionsResponseSchema>

export const WavesListSchema = Type.Array(WaveSchema, { ref: 'WavesList' })

export type WavesList = Static<typeof WavesListSchema>

export const ListWavesResponseSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Intersect([WavesListSchema, Type.Any({ description: 'Waves list.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([PaginationTokenSchema, Type.Any({ description: 'Response next token.' })]),
    ),
  },
  { ref: 'ListWavesResponse' },
)

export type ListWavesResponse = Static<typeof ListWavesResponseSchema>

export const RemoveSourceServerActionResponseSchema = Type.Object(
  {},
  { ref: 'RemoveSourceServerActionResponse' },
)

export type RemoveSourceServerActionResponse = Static<typeof RemoveSourceServerActionResponseSchema>

export const RemoveTemplateActionResponseSchema = Type.Object(
  {},
  { ref: 'RemoveTemplateActionResponse' },
)

export type RemoveTemplateActionResponse = Static<typeof RemoveTemplateActionResponseSchema>

export const StartCutoverResponseSchema = Type.Object(
  {
    job: Type.Optional(
      Type.Intersect([JobSchema, Type.Any({ description: 'Start Cutover Job response.' })]),
    ),
  },
  { ref: 'StartCutoverResponse' },
)

export type StartCutoverResponse = Static<typeof StartCutoverResponseSchema>

export const StartExportResponseSchema = Type.Object(
  {
    exportTask: Type.Optional(
      Type.Intersect([
        ExportTaskSchema,
        Type.Any({ description: 'Start export response export task.' }),
      ]),
    ),
  },
  { ref: 'StartExportResponse', description: 'Start export response.' },
)

export type StartExportResponse = Static<typeof StartExportResponseSchema>

export const StartImportResponseSchema = Type.Object(
  {
    importTask: Type.Optional(
      Type.Intersect([
        ImportTaskSchema,
        Type.Any({ description: 'Start import response import task.' }),
      ]),
    ),
  },
  { ref: 'StartImportResponse', description: 'Start import response.' },
)

export type StartImportResponse = Static<typeof StartImportResponseSchema>

export const StartTestResponseSchema = Type.Object(
  {
    job: Type.Optional(
      Type.Intersect([JobSchema, Type.Any({ description: 'Start Test Job response.' })]),
    ),
  },
  { ref: 'StartTestResponse' },
)

export type StartTestResponse = Static<typeof StartTestResponseSchema>

export const TerminateTargetInstancesResponseSchema = Type.Object(
  {
    job: Type.Optional(
      Type.Intersect([
        JobSchema,
        Type.Any({ description: 'Terminate Target instance Job response.' }),
      ]),
    ),
  },
  { ref: 'TerminateTargetInstancesResponse' },
)

export type TerminateTargetInstancesResponse = Static<typeof TerminateTargetInstancesResponseSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 0, maxLength: 256 })

export type TagKey = Static<typeof TagKeySchema>

export const ApplicationIDsSchema = Type.Array(ApplicationIDSchema, {
  ref: 'ApplicationIDs',
  minItems: 1,
  maxItems: 50,
})

export type ApplicationIDs = Static<typeof ApplicationIDsSchema>

export const ArchiveApplicationRequestSchema = Type.Object(
  {
    applicationID: Type.Intersect([
      ApplicationIDSchema,
      Type.Any({ description: 'Application ID.' }),
    ]),
  },
  { ref: 'ArchiveApplicationRequest' },
)

export type ArchiveApplicationRequest = Static<typeof ArchiveApplicationRequestSchema>

export const ArchiveWaveRequestSchema = Type.Object(
  { waveID: Type.Intersect([WaveIDSchema, Type.Any({ description: 'Wave ID.' })]) },
  { ref: 'ArchiveWaveRequest' },
)

export type ArchiveWaveRequest = Static<typeof ArchiveWaveRequestSchema>

export const AssociateApplicationsRequestSchema = Type.Object(
  {
    applicationIDs: Type.Intersect([
      ApplicationIDsSchema,
      Type.Any({ description: 'Application IDs list.' }),
    ]),
    waveID: Type.Intersect([WaveIDSchema, Type.Any({ description: 'Wave ID.' })]),
  },
  { ref: 'AssociateApplicationsRequest' },
)

export type AssociateApplicationsRequest = Static<typeof AssociateApplicationsRequestSchema>

export const AssociateSourceServersRequestSourceServerIDsSchema = Type.Array(SourceServerIDSchema, {
  ref: 'AssociateSourceServersRequestSourceServerIDs',
  minItems: 1,
  maxItems: 50,
})

export type AssociateSourceServersRequestSourceServerIDs = Static<
  typeof AssociateSourceServersRequestSourceServerIDsSchema
>

export const AssociateSourceServersRequestSchema = Type.Object(
  {
    applicationID: Type.Intersect([
      ApplicationIDSchema,
      Type.Any({ description: 'Application ID.' }),
    ]),
    sourceServerIDs: Type.Intersect([
      AssociateSourceServersRequestSourceServerIDsSchema,
      Type.Any({ description: 'Source server IDs list.' }),
    ]),
  },
  { ref: 'AssociateSourceServersRequest' },
)

export type AssociateSourceServersRequest = Static<typeof AssociateSourceServersRequestSchema>

export const ChangeServerLifeCycleStateSourceServerLifecycleSchema = Type.Object(
  {
    state: Type.Intersect([
      ChangeServerLifeCycleStateSourceServerLifecycleStateSchema,
      Type.Any({
        description: 'The request to change the source server migration lifecycle state.',
      }),
    ]),
  },
  {
    ref: 'ChangeServerLifeCycleStateSourceServerLifecycle',
    description: 'The request to change the source server migration lifecycle state.',
  },
)

export type ChangeServerLifeCycleStateSourceServerLifecycle = Static<
  typeof ChangeServerLifeCycleStateSourceServerLifecycleSchema
>

export const ChangeServerLifeCycleStateRequestSchema = Type.Object(
  {
    lifeCycle: Type.Intersect([
      ChangeServerLifeCycleStateSourceServerLifecycleSchema,
      Type.Any({
        description: 'The request to change the source server migration lifecycle state.',
      }),
    ]),
    sourceServerID: Type.Intersect([
      SourceServerIDSchema,
      Type.Any({
        description:
          'The request to change the source server migration lifecycle state by source server ID.',
      }),
    ]),
  },
  { ref: 'ChangeServerLifeCycleStateRequest' },
)

export type ChangeServerLifeCycleStateRequest = Static<
  typeof ChangeServerLifeCycleStateRequestSchema
>

export const ClientIdempotencyTokenSchema = Type.String({
  ref: 'ClientIdempotencyToken',
  minLength: 0,
  maxLength: 64,
})

export type ClientIdempotencyToken = Static<typeof ClientIdempotencyTokenSchema>

export const CreateApplicationRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([
        ApplicationDescriptionSchema,
        Type.Any({ description: 'Application description.' }),
      ]),
    ),
    name: Type.Intersect([ApplicationNameSchema, Type.Any({ description: 'Application name.' })]),
    tags: Type.Optional(
      Type.Intersect([TagsMapSchema, Type.Any({ description: 'Application tags.' })]),
    ),
  },
  { ref: 'CreateApplicationRequest' },
)

export type CreateApplicationRequest = Static<typeof CreateApplicationRequestSchema>

export const CreateLaunchConfigurationTemplateRequestSchema = Type.Object(
  {
    associatePublicIpAddress: Type.Optional(
      Type.Intersect([BooleanSchema, Type.Any({ description: 'Associate public Ip address.' })]),
    ),
    bootMode: Type.Optional(
      Type.Intersect([
        BootModeSchema,
        Type.Any({ description: 'Launch configuration template boot mode.' }),
      ]),
    ),
    copyPrivateIp: Type.Optional(
      Type.Intersect([BooleanSchema, Type.Any({ description: 'Copy private Ip.' })]),
    ),
    copyTags: Type.Optional(
      Type.Intersect([BooleanSchema, Type.Any({ description: 'Copy tags.' })]),
    ),
    enableMapAutoTagging: Type.Optional(
      Type.Intersect([BooleanSchema, Type.Any({ description: 'Enable map auto tagging.' })]),
    ),
    largeVolumeConf: Type.Optional(
      Type.Intersect([
        LaunchTemplateDiskConfSchema,
        Type.Any({ description: 'Large volume config.' }),
      ]),
    ),
    launchDisposition: Type.Optional(
      Type.Intersect([LaunchDispositionSchema, Type.Any({ description: 'Launch disposition.' })]),
    ),
    licensing: Type.Optional(LicensingSchema),
    mapAutoTaggingMpeID: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({ description: 'Launch configuration template map auto tagging MPE ID.' }),
      ]),
    ),
    postLaunchActions: Type.Optional(
      Type.Intersect([
        PostLaunchActionsSchema,
        Type.Any({ description: 'Launch configuration template post launch actions.' }),
      ]),
    ),
    smallVolumeConf: Type.Optional(
      Type.Intersect([
        LaunchTemplateDiskConfSchema,
        Type.Any({ description: 'Small volume config.' }),
      ]),
    ),
    smallVolumeMaxSize: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'Small volume maximum size.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({
          description:
            'Request to associate tags during creation of a Launch Configuration Template.',
        }),
      ]),
    ),
    targetInstanceTypeRightSizingMethod: Type.Optional(
      Type.Intersect([
        TargetInstanceTypeRightSizingMethodSchema,
        Type.Any({ description: 'Target instance type right-sizing method.' }),
      ]),
    ),
  },
  { ref: 'CreateLaunchConfigurationTemplateRequest' },
)

export type CreateLaunchConfigurationTemplateRequest = Static<
  typeof CreateLaunchConfigurationTemplateRequestSchema
>

export const CreateReplicationConfigurationTemplateRequestSchema = Type.Object(
  {
    associateDefaultSecurityGroup: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Request to associate the default Application Migration Service Security group with the Replication Settings template.',
      }),
    ]),
    bandwidthThrottling: Type.Intersect([
      PositiveIntegerSchema,
      Type.Any({
        description:
          'Request to configure bandwidth throttling during Replication Settings template creation.',
      }),
    ]),
    createPublicIP: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description: 'Request to create Public IP during Replication Settings template creation.',
      }),
    ]),
    dataPlaneRouting: Type.Intersect([
      ReplicationConfigurationDataPlaneRoutingSchema,
      Type.Any({
        description:
          'Request to configure data plane routing during Replication Settings template creation.',
      }),
    ]),
    defaultLargeStagingDiskType: Type.Intersect([
      ReplicationConfigurationDefaultLargeStagingDiskTypeSchema,
      Type.Any({
        description:
          'Request to configure the default large staging disk EBS volume type during Replication Settings template creation.',
      }),
    ]),
    ebsEncryption: Type.Intersect([
      ReplicationConfigurationEbsEncryptionSchema,
      Type.Any({
        description:
          'Request to configure EBS encryption during Replication Settings template creation.',
      }),
    ]),
    ebsEncryptionKeyArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'Request to configure an EBS encryption key during Replication Settings template creation.',
        }),
      ]),
    ),
    replicationServerInstanceType: Type.Intersect([
      EC2InstanceTypeSchema,
      Type.Any({
        description:
          'Request to configure the Replication Server instance type during Replication Settings template creation.',
      }),
    ]),
    replicationServersSecurityGroupsIDs: Type.Intersect([
      ReplicationServersSecurityGroupsIDsSchema,
      Type.Any({
        description:
          'Request to configure the Replication Server Security group ID during Replication Settings template creation.',
      }),
    ]),
    stagingAreaSubnetId: Type.Intersect([
      SubnetIDSchema,
      Type.Any({
        description:
          'Request to configure the Staging Area subnet ID during Replication Settings template creation.',
      }),
    ]),
    stagingAreaTags: Type.Intersect([
      TagsMapSchema,
      Type.Any({
        description:
          'Request to configure Staging Area tags during Replication Settings template creation.',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({
          description: 'Request to configure tags during Replication Settings template creation.',
        }),
      ]),
    ),
    useDedicatedReplicationServer: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Request to use Dedicated Replication Servers during Replication Settings template creation.',
      }),
    ]),
  },
  { ref: 'CreateReplicationConfigurationTemplateRequest' },
)

export type CreateReplicationConfigurationTemplateRequest = Static<
  typeof CreateReplicationConfigurationTemplateRequestSchema
>

export const CreateWaveRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([WaveDescriptionSchema, Type.Any({ description: 'Wave description.' })]),
    ),
    name: Type.Intersect([WaveNameSchema, Type.Any({ description: 'Wave name.' })]),
    tags: Type.Optional(Type.Intersect([TagsMapSchema, Type.Any({ description: 'Wave tags.' })])),
  },
  { ref: 'CreateWaveRequest' },
)

export type CreateWaveRequest = Static<typeof CreateWaveRequestSchema>

export const DeleteApplicationRequestSchema = Type.Object(
  {
    applicationID: Type.Intersect([
      ApplicationIDSchema,
      Type.Any({ description: 'Application ID.' }),
    ]),
  },
  { ref: 'DeleteApplicationRequest' },
)

export type DeleteApplicationRequest = Static<typeof DeleteApplicationRequestSchema>

export const DeleteJobRequestSchema = Type.Object(
  {
    jobID: Type.Intersect([
      JobIDSchema,
      Type.Any({ description: 'Request to delete Job from service by Job ID.' }),
    ]),
  },
  { ref: 'DeleteJobRequest' },
)

export type DeleteJobRequest = Static<typeof DeleteJobRequestSchema>

export const DeleteLaunchConfigurationTemplateRequestSchema = Type.Object(
  {
    launchConfigurationTemplateID: Type.Intersect([
      LaunchConfigurationTemplateIDSchema,
      Type.Any({ description: 'ID of resource to be deleted.' }),
    ]),
  },
  { ref: 'DeleteLaunchConfigurationTemplateRequest' },
)

export type DeleteLaunchConfigurationTemplateRequest = Static<
  typeof DeleteLaunchConfigurationTemplateRequestSchema
>

export const DeleteReplicationConfigurationTemplateRequestSchema = Type.Object(
  {
    replicationConfigurationTemplateID: Type.Intersect([
      ReplicationConfigurationTemplateIDSchema,
      Type.Any({
        description:
          'Request to delete Replication Configuration Template from service by Replication Configuration Template ID.',
      }),
    ]),
  },
  { ref: 'DeleteReplicationConfigurationTemplateRequest' },
)

export type DeleteReplicationConfigurationTemplateRequest = Static<
  typeof DeleteReplicationConfigurationTemplateRequestSchema
>

export const DeleteSourceServerRequestSchema = Type.Object(
  {
    sourceServerID: Type.Intersect([
      SourceServerIDSchema,
      Type.Any({ description: 'Request to delete Source Server from service by Server ID.' }),
    ]),
  },
  { ref: 'DeleteSourceServerRequest' },
)

export type DeleteSourceServerRequest = Static<typeof DeleteSourceServerRequestSchema>

export const DeleteVcenterClientRequestSchema = Type.Object(
  {
    vcenterClientID: Type.Intersect([
      VcenterClientIDSchema,
      Type.Any({ description: 'ID of resource to be deleted.' }),
    ]),
  },
  { ref: 'DeleteVcenterClientRequest' },
)

export type DeleteVcenterClientRequest = Static<typeof DeleteVcenterClientRequestSchema>

export const DeleteWaveRequestSchema = Type.Object(
  { waveID: Type.Intersect([WaveIDSchema, Type.Any({ description: 'Wave ID.' })]) },
  { ref: 'DeleteWaveRequest' },
)

export type DeleteWaveRequest = Static<typeof DeleteWaveRequestSchema>

export const MaxResultsTypeSchema = Type.Integer({
  ref: 'MaxResultsType',
  minimum: 1,
  maximum: 1000,
})

export type MaxResultsType = Static<typeof MaxResultsTypeSchema>

export const DescribeJobLogItemsRequestSchema = Type.Object(
  {
    jobID: Type.Intersect([
      JobIDSchema,
      Type.Any({ description: 'Request to describe Job log job ID.' }),
    ]),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsTypeSchema,
        Type.Any({ description: 'Request to describe Job log item maximum results.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'Request to describe Job log next token.' }),
      ]),
    ),
  },
  { ref: 'DescribeJobLogItemsRequest' },
)

export type DescribeJobLogItemsRequest = Static<typeof DescribeJobLogItemsRequestSchema>

export const DescribeJobsRequestFiltersSchema = Type.Object(
  {
    fromDate: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeStringSchema,
        Type.Any({ description: 'Request to describe Job log filters by date.' }),
      ]),
    ),
    jobIDs: Type.Optional(
      Type.Intersect([
        DescribeJobsRequestFiltersJobIDsSchema,
        Type.Any({ description: 'Request to describe Job log filters by job ID.' }),
      ]),
    ),
    toDate: Type.Optional(
      Type.Intersect([
        ISO8601DatetimeStringSchema,
        Type.Any({ description: 'Request to describe job log items by last date.' }),
      ]),
    ),
  },
  { ref: 'DescribeJobsRequestFilters', description: 'Request to describe Job log filters.' },
)

export type DescribeJobsRequestFilters = Static<typeof DescribeJobsRequestFiltersSchema>

export const DescribeJobsRequestSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Intersect([
        DescribeJobsRequestFiltersSchema,
        Type.Any({ description: 'Request to describe Job log filters.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsTypeSchema,
        Type.Any({ description: 'Request to describe job log items by max results.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'Request to describe job log items by next token.' }),
      ]),
    ),
  },
  { ref: 'DescribeJobsRequest' },
)

export type DescribeJobsRequest = Static<typeof DescribeJobsRequestSchema>

export const LaunchConfigurationTemplateIDsSchema = Type.Array(
  LaunchConfigurationTemplateIDSchema,
  { ref: 'LaunchConfigurationTemplateIDs', minItems: 0, maxItems: 200 },
)

export type LaunchConfigurationTemplateIDs = Static<typeof LaunchConfigurationTemplateIDsSchema>

export const DescribeLaunchConfigurationTemplatesRequestSchema = Type.Object(
  {
    launchConfigurationTemplateIDs: Type.Optional(
      Type.Intersect([
        LaunchConfigurationTemplateIDsSchema,
        Type.Any({
          description:
            'Request to filter Launch Configuration Templates list by Launch Configuration Template ID.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsTypeSchema,
        Type.Any({
          description: 'Maximum results to be returned in DescribeLaunchConfigurationTemplates.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description: 'Next pagination token returned from DescribeLaunchConfigurationTemplates.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeLaunchConfigurationTemplatesRequest' },
)

export type DescribeLaunchConfigurationTemplatesRequest = Static<
  typeof DescribeLaunchConfigurationTemplatesRequestSchema
>

export const ReplicationConfigurationTemplateIDsSchema = Type.Array(
  ReplicationConfigurationTemplateIDSchema,
  { ref: 'ReplicationConfigurationTemplateIDs', minItems: 0, maxItems: 200 },
)

export type ReplicationConfigurationTemplateIDs = Static<
  typeof ReplicationConfigurationTemplateIDsSchema
>

export const DescribeReplicationConfigurationTemplatesRequestSchema = Type.Object(
  {
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsTypeSchema,
        Type.Any({
          description: 'Request to describe Replication Configuration template by max results.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description: 'Request to describe Replication Configuration template by next token.',
        }),
      ]),
    ),
    replicationConfigurationTemplateIDs: Type.Optional(
      Type.Intersect([
        ReplicationConfigurationTemplateIDsSchema,
        Type.Any({
          description: 'Request to describe Replication Configuration template by template IDs.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeReplicationConfigurationTemplatesRequest' },
)

export type DescribeReplicationConfigurationTemplatesRequest = Static<
  typeof DescribeReplicationConfigurationTemplatesRequestSchema
>

export const DescribeSourceServersRequestFiltersSchema = Type.Object(
  {
    applicationIDs: Type.Optional(
      Type.Intersect([
        DescribeSourceServersRequestApplicationIDsSchema,
        Type.Any({ description: 'Request to filter Source Servers list by application IDs.' }),
      ]),
    ),
    isArchived: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Request to filter Source Servers list by archived.' }),
      ]),
    ),
    lifeCycleStates: Type.Optional(
      Type.Intersect([
        LifeCycleStatesSchema,
        Type.Any({ description: 'Request to filter Source Servers list by life cycle states.' }),
      ]),
    ),
    replicationTypes: Type.Optional(
      Type.Intersect([
        ReplicationTypesSchema,
        Type.Any({ description: 'Request to filter Source Servers list by replication type.' }),
      ]),
    ),
    sourceServerIDs: Type.Optional(
      Type.Intersect([
        DescribeSourceServersRequestFiltersIDsSchema,
        Type.Any({ description: 'Request to filter Source Servers list by Source Server ID.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeSourceServersRequestFilters',
    description: 'Request to filter Source Servers list.',
  },
)

export type DescribeSourceServersRequestFilters = Static<
  typeof DescribeSourceServersRequestFiltersSchema
>

export const DescribeSourceServersRequestSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Intersect([
        DescribeSourceServersRequestFiltersSchema,
        Type.Any({ description: 'Request to filter Source Servers list.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsTypeSchema,
        Type.Any({ description: 'Request to filter Source Servers list by maximum results.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'Request to filter Source Servers list by next token.' }),
      ]),
    ),
  },
  { ref: 'DescribeSourceServersRequest' },
)

export type DescribeSourceServersRequest = Static<typeof DescribeSourceServersRequestSchema>

export const DescribeVcenterClientsRequestSchema = Type.Object(
  {},
  { ref: 'DescribeVcenterClientsRequest' },
)

export type DescribeVcenterClientsRequest = Static<typeof DescribeVcenterClientsRequestSchema>

export const DisassociateApplicationsRequestSchema = Type.Object(
  {
    applicationIDs: Type.Intersect([
      ApplicationIDsSchema,
      Type.Any({ description: 'Application IDs list.' }),
    ]),
    waveID: Type.Intersect([WaveIDSchema, Type.Any({ description: 'Wave ID.' })]),
  },
  { ref: 'DisassociateApplicationsRequest' },
)

export type DisassociateApplicationsRequest = Static<typeof DisassociateApplicationsRequestSchema>

export const DisassociateSourceServersRequestSourceServerIDsSchema = Type.Array(
  SourceServerIDSchema,
  { ref: 'DisassociateSourceServersRequestSourceServerIDs', minItems: 1, maxItems: 50 },
)

export type DisassociateSourceServersRequestSourceServerIDs = Static<
  typeof DisassociateSourceServersRequestSourceServerIDsSchema
>

export const DisassociateSourceServersRequestSchema = Type.Object(
  {
    applicationID: Type.Intersect([
      ApplicationIDSchema,
      Type.Any({ description: 'Application ID.' }),
    ]),
    sourceServerIDs: Type.Intersect([
      DisassociateSourceServersRequestSourceServerIDsSchema,
      Type.Any({ description: 'Source server IDs list.' }),
    ]),
  },
  { ref: 'DisassociateSourceServersRequest' },
)

export type DisassociateSourceServersRequest = Static<typeof DisassociateSourceServersRequestSchema>

export const DisconnectFromServiceRequestSchema = Type.Object(
  {
    sourceServerID: Type.Intersect([
      SourceServerIDSchema,
      Type.Any({ description: 'Request to disconnect Source Server from service by Server ID.' }),
    ]),
  },
  { ref: 'DisconnectFromServiceRequest' },
)

export type DisconnectFromServiceRequest = Static<typeof DisconnectFromServiceRequestSchema>

export const FinalizeCutoverRequestSchema = Type.Object(
  {
    sourceServerID: Type.Intersect([
      SourceServerIDSchema,
      Type.Any({ description: 'Request to finalize Cutover by Source Server ID.' }),
    ]),
  },
  { ref: 'FinalizeCutoverRequest' },
)

export type FinalizeCutoverRequest = Static<typeof FinalizeCutoverRequestSchema>

export const GetLaunchConfigurationRequestSchema = Type.Object(
  {
    sourceServerID: Type.Intersect([
      SourceServerIDSchema,
      Type.Any({
        description: 'Request to get Launch Configuration information by Source Server ID.',
      }),
    ]),
  },
  { ref: 'GetLaunchConfigurationRequest' },
)

export type GetLaunchConfigurationRequest = Static<typeof GetLaunchConfigurationRequestSchema>

export const GetReplicationConfigurationRequestSchema = Type.Object(
  {
    sourceServerID: Type.Intersect([
      SourceServerIDSchema,
      Type.Any({ description: 'Request to get Replication Configuration by Source Server ID.' }),
    ]),
  },
  { ref: 'GetReplicationConfigurationRequest' },
)

export type GetReplicationConfigurationRequest = Static<
  typeof GetReplicationConfigurationRequestSchema
>

export const InitializeServiceRequestSchema = Type.Object({}, { ref: 'InitializeServiceRequest' })

export type InitializeServiceRequest = Static<typeof InitializeServiceRequestSchema>

export const ListApplicationsRequestFiltersSchema = Type.Object(
  {
    applicationIDs: Type.Optional(
      Type.Intersect([
        ApplicationIDsFilterSchema,
        Type.Any({ description: 'Filter applications list by application ID.' }),
      ]),
    ),
    isArchived: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Filter applications list by archival status.' }),
      ]),
    ),
    waveIDs: Type.Optional(
      Type.Intersect([
        WaveIDsFilterSchema,
        Type.Any({ description: 'Filter applications list by wave ID.' }),
      ]),
    ),
  },
  { ref: 'ListApplicationsRequestFilters', description: 'Applications list filters.' },
)

export type ListApplicationsRequestFilters = Static<typeof ListApplicationsRequestFiltersSchema>

export const ListApplicationsRequestSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Intersect([
        ListApplicationsRequestFiltersSchema,
        Type.Any({ description: 'Applications list filters.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsTypeSchema,
        Type.Any({ description: 'Maximum results to return when listing applications.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([PaginationTokenSchema, Type.Any({ description: 'Request next token.' })]),
    ),
  },
  { ref: 'ListApplicationsRequest' },
)

export type ListApplicationsRequest = Static<typeof ListApplicationsRequestSchema>

export const ListExportErrorsRequestSchema = Type.Object(
  {
    exportID: Type.Intersect([
      ExportIDSchema,
      Type.Any({ description: 'List export errors request export id.' }),
    ]),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsTypeSchema,
        Type.Any({ description: 'List export errors request max results.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'List export errors request next token.' }),
      ]),
    ),
  },
  { ref: 'ListExportErrorsRequest', description: 'List export errors request.' },
)

export type ListExportErrorsRequest = Static<typeof ListExportErrorsRequestSchema>

export const ListExportsRequestFiltersSchema = Type.Object(
  {
    exportIDs: Type.Optional(
      Type.Intersect([
        ListExportsRequestFiltersExportIDsSchema,
        Type.Any({ description: 'List exports request filters export ids.' }),
      ]),
    ),
  },
  { ref: 'ListExportsRequestFilters', description: 'List exports request filters.' },
)

export type ListExportsRequestFilters = Static<typeof ListExportsRequestFiltersSchema>

export const ListExportsRequestSchema = Type.Object(
  {
    filters: Type.Optional(ListExportsRequestFiltersSchema),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsTypeSchema,
        Type.Any({ description: 'List export request max results.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'List export request next token.' }),
      ]),
    ),
  },
  { ref: 'ListExportsRequest', description: 'List export request.' },
)

export type ListExportsRequest = Static<typeof ListExportsRequestSchema>

export const ListImportErrorsRequestSchema = Type.Object(
  {
    importID: Type.Intersect([
      ImportIDSchema,
      Type.Any({ description: 'List import errors request import id.' }),
    ]),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsTypeSchema,
        Type.Any({ description: 'List import errors request max results.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'List import errors request next token.' }),
      ]),
    ),
  },
  { ref: 'ListImportErrorsRequest', description: 'List import errors request.' },
)

export type ListImportErrorsRequest = Static<typeof ListImportErrorsRequestSchema>

export const ListImportsRequestFiltersSchema = Type.Object(
  {
    importIDs: Type.Optional(
      Type.Intersect([
        ImportIDsFilterSchema,
        Type.Any({ description: 'List imports request filters import IDs.' }),
      ]),
    ),
  },
  { ref: 'ListImportsRequestFilters', description: 'List imports request filters.' },
)

export type ListImportsRequestFilters = Static<typeof ListImportsRequestFiltersSchema>

export const ListImportsRequestSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Intersect([
        ListImportsRequestFiltersSchema,
        Type.Any({ description: 'List imports request filters.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsTypeSchema,
        Type.Any({ description: 'List imports request max results.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'List imports request next token.' }),
      ]),
    ),
  },
  { ref: 'ListImportsRequest', description: 'List imports request.' },
)

export type ListImportsRequest = Static<typeof ListImportsRequestSchema>

export const SourceServerActionsRequestFiltersSchema = Type.Object(
  {
    actionIDs: Type.Optional(
      Type.Intersect([
        ActionIDsSchema,
        Type.Any({
          description: 'Action IDs to filter source server post migration custom actions by.',
        }),
      ]),
    ),
  },
  {
    ref: 'SourceServerActionsRequestFilters',
    description: 'Source server post migration custom action filters.',
  },
)

export type SourceServerActionsRequestFilters = Static<
  typeof SourceServerActionsRequestFiltersSchema
>

export const ListSourceServerActionsRequestSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Intersect([
        SourceServerActionsRequestFiltersSchema,
        Type.Any({
          description: 'Filters to apply when listing source server post migration custom actions.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsTypeSchema,
        Type.Any({
          description:
            'Maximum amount of items to return when listing source server post migration custom actions.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'Next token to use when listing source server post migration custom actions.',
        }),
      ]),
    ),
    sourceServerID: Type.Intersect([
      SourceServerIDSchema,
      Type.Any({ description: 'Source server ID.' }),
    ]),
  },
  { ref: 'ListSourceServerActionsRequest' },
)

export type ListSourceServerActionsRequest = Static<typeof ListSourceServerActionsRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const TemplateActionsRequestFiltersSchema = Type.Object(
  {
    actionIDs: Type.Optional(
      Type.Intersect([
        ActionIDsSchema,
        Type.Any({
          description: 'Action IDs to filter template post migration custom actions by.',
        }),
      ]),
    ),
  },
  {
    ref: 'TemplateActionsRequestFilters',
    description: 'Template post migration custom action filters.',
  },
)

export type TemplateActionsRequestFilters = Static<typeof TemplateActionsRequestFiltersSchema>

export const ListTemplateActionsRequestSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Intersect([
        TemplateActionsRequestFiltersSchema,
        Type.Any({
          description: 'Filters to apply when listing template post migration custom actions.',
        }),
      ]),
    ),
    launchConfigurationTemplateID: Type.Intersect([
      LaunchConfigurationTemplateIDSchema,
      Type.Any({ description: 'Launch configuration template ID.' }),
    ]),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsTypeSchema,
        Type.Any({
          description:
            'Maximum amount of items to return when listing template post migration custom actions.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description: 'Next token to use when listing template post migration custom actions.',
        }),
      ]),
    ),
  },
  { ref: 'ListTemplateActionsRequest' },
)

export type ListTemplateActionsRequest = Static<typeof ListTemplateActionsRequestSchema>

export const ListWavesRequestFiltersSchema = Type.Object(
  {
    isArchived: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Filter waves list by archival status.' }),
      ]),
    ),
    waveIDs: Type.Optional(
      Type.Intersect([
        WaveIDsFilterSchema,
        Type.Any({ description: 'Filter waves list by wave ID.' }),
      ]),
    ),
  },
  { ref: 'ListWavesRequestFilters', description: 'Waves list filters.' },
)

export type ListWavesRequestFilters = Static<typeof ListWavesRequestFiltersSchema>

export const ListWavesRequestSchema = Type.Object(
  {
    filters: Type.Optional(
      Type.Intersect([
        ListWavesRequestFiltersSchema,
        Type.Any({ description: 'Waves list filters.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsTypeSchema,
        Type.Any({ description: 'Maximum results to return when listing waves.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([PaginationTokenSchema, Type.Any({ description: 'Request next token.' })]),
    ),
  },
  { ref: 'ListWavesRequest' },
)

export type ListWavesRequest = Static<typeof ListWavesRequestSchema>

export const MarkAsArchivedRequestSchema = Type.Object(
  {
    sourceServerID: Type.Intersect([
      SourceServerIDSchema,
      Type.Any({ description: 'Mark as archived by Source Server ID.' }),
    ]),
  },
  { ref: 'MarkAsArchivedRequest' },
)

export type MarkAsArchivedRequest = Static<typeof MarkAsArchivedRequestSchema>

export const PutSourceServerActionRequestSchema = Type.Object(
  {
    actionID: Type.Intersect([
      ActionIDSchema,
      Type.Any({ description: 'Source server post migration custom action ID.' }),
    ]),
    actionName: Type.Intersect([
      ActionNameSchema,
      Type.Any({ description: 'Source server post migration custom action name.' }),
    ]),
    active: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Source server post migration custom action active status.' }),
      ]),
    ),
    category: Type.Optional(
      Type.Intersect([
        ActionCategorySchema,
        Type.Any({ description: 'Source server post migration custom action category.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        ActionDescriptionSchema,
        Type.Any({ description: 'Source server post migration custom action description.' }),
      ]),
    ),
    documentIdentifier: Type.Intersect([
      BoundedStringSchema,
      Type.Any({ description: 'Source server post migration custom action document identifier.' }),
    ]),
    documentVersion: Type.Optional(
      Type.Intersect([
        DocumentVersionSchema,
        Type.Any({ description: 'Source server post migration custom action document version.' }),
      ]),
    ),
    externalParameters: Type.Optional(
      Type.Intersect([
        SsmDocumentExternalParametersSchema,
        Type.Any({
          description: 'Source server post migration custom action external parameters.',
        }),
      ]),
    ),
    mustSucceedForCutover: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Source server post migration custom action must succeed for cutover.',
        }),
      ]),
    ),
    order: Type.Intersect([
      OrderTypeSchema,
      Type.Any({ description: 'Source server post migration custom action order.' }),
    ]),
    parameters: Type.Optional(
      Type.Intersect([
        SsmDocumentParametersSchema,
        Type.Any({ description: 'Source server post migration custom action parameters.' }),
      ]),
    ),
    sourceServerID: Type.Intersect([
      SourceServerIDSchema,
      Type.Any({ description: 'Source server ID.' }),
    ]),
    timeoutSeconds: Type.Optional(
      Type.Intersect([
        StrictlyPositiveIntegerSchema,
        Type.Any({ description: 'Source server post migration custom action timeout in seconds.' }),
      ]),
    ),
  },
  { ref: 'PutSourceServerActionRequest' },
)

export type PutSourceServerActionRequest = Static<typeof PutSourceServerActionRequestSchema>

export const PutTemplateActionRequestSchema = Type.Object(
  {
    actionID: Type.Intersect([
      ActionIDSchema,
      Type.Any({ description: 'Template post migration custom action ID.' }),
    ]),
    actionName: Type.Intersect([
      BoundedStringSchema,
      Type.Any({ description: 'Template post migration custom action name.' }),
    ]),
    active: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Template post migration custom action active status.' }),
      ]),
    ),
    category: Type.Optional(
      Type.Intersect([
        ActionCategorySchema,
        Type.Any({ description: 'Template post migration custom action category.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([
        ActionDescriptionSchema,
        Type.Any({ description: 'Template post migration custom action description.' }),
      ]),
    ),
    documentIdentifier: Type.Intersect([
      BoundedStringSchema,
      Type.Any({ description: 'Template post migration custom action document identifier.' }),
    ]),
    documentVersion: Type.Optional(
      Type.Intersect([
        DocumentVersionSchema,
        Type.Any({ description: 'Template post migration custom action document version.' }),
      ]),
    ),
    externalParameters: Type.Optional(
      Type.Intersect([
        SsmDocumentExternalParametersSchema,
        Type.Any({ description: 'Template post migration custom action external parameters.' }),
      ]),
    ),
    launchConfigurationTemplateID: Type.Intersect([
      LaunchConfigurationTemplateIDSchema,
      Type.Any({ description: 'Launch configuration template ID.' }),
    ]),
    mustSucceedForCutover: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Template post migration custom action must succeed for cutover.',
        }),
      ]),
    ),
    operatingSystem: Type.Optional(
      Type.Intersect([
        OperatingSystemStringSchema,
        Type.Any({
          description: 'Operating system eligible for this template post migration custom action.',
        }),
      ]),
    ),
    order: Type.Intersect([
      OrderTypeSchema,
      Type.Any({ description: 'Template post migration custom action order.' }),
    ]),
    parameters: Type.Optional(
      Type.Intersect([
        SsmDocumentParametersSchema,
        Type.Any({ description: 'Template post migration custom action parameters.' }),
      ]),
    ),
    timeoutSeconds: Type.Optional(
      Type.Intersect([
        StrictlyPositiveIntegerSchema,
        Type.Any({ description: 'Template post migration custom action timeout in seconds.' }),
      ]),
    ),
  },
  { ref: 'PutTemplateActionRequest' },
)

export type PutTemplateActionRequest = Static<typeof PutTemplateActionRequestSchema>

export const RemoveSourceServerActionRequestSchema = Type.Object(
  {
    actionID: Type.Intersect([
      ActionIDSchema,
      Type.Any({ description: 'Source server post migration custom action ID to remove.' }),
    ]),
    sourceServerID: Type.Intersect([
      SourceServerIDSchema,
      Type.Any({ description: 'Source server ID of the post migration custom action to remove.' }),
    ]),
  },
  { ref: 'RemoveSourceServerActionRequest' },
)

export type RemoveSourceServerActionRequest = Static<typeof RemoveSourceServerActionRequestSchema>

export const RemoveTemplateActionRequestSchema = Type.Object(
  {
    actionID: Type.Intersect([
      ActionIDSchema,
      Type.Any({ description: 'Template post migration custom action ID to remove.' }),
    ]),
    launchConfigurationTemplateID: Type.Intersect([
      LaunchConfigurationTemplateIDSchema,
      Type.Any({
        description:
          'Launch configuration template ID of the post migration custom action to remove.',
      }),
    ]),
  },
  { ref: 'RemoveTemplateActionRequest' },
)

export type RemoveTemplateActionRequest = Static<typeof RemoveTemplateActionRequestSchema>

export const RetryDataReplicationRequestSchema = Type.Object(
  {
    sourceServerID: Type.Intersect([
      SourceServerIDSchema,
      Type.Any({ description: 'Retry data replication for Source Server ID.' }),
    ]),
  },
  { ref: 'RetryDataReplicationRequest' },
)

export type RetryDataReplicationRequest = Static<typeof RetryDataReplicationRequestSchema>

export const SsmDocumentParameterNameSchema = Type.String({
  ref: 'SsmDocumentParameterName',
  pattern: '^([A-Za-z0-9])+$',
  minLength: 1,
  maxLength: 1011,
})

export type SsmDocumentParameterName = Static<typeof SsmDocumentParameterNameSchema>

export const StartCutoverRequestSourceServerIDsSchema = Type.Array(SourceServerIDSchema, {
  ref: 'StartCutoverRequestSourceServerIDs',
  minItems: 1,
  maxItems: 200,
})

export type StartCutoverRequestSourceServerIDs = Static<
  typeof StartCutoverRequestSourceServerIDsSchema
>

export const StartCutoverRequestSchema = Type.Object(
  {
    sourceServerIDs: Type.Intersect([
      StartCutoverRequestSourceServerIDsSchema,
      Type.Any({ description: 'Start Cutover by Source Server IDs.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([TagsMapSchema, Type.Any({ description: 'Start Cutover by Tags.' })]),
    ),
  },
  { ref: 'StartCutoverRequest' },
)

export type StartCutoverRequest = Static<typeof StartCutoverRequestSchema>

export const StartExportRequestSchema = Type.Object(
  {
    s3Bucket: Type.Intersect([
      S3BucketNameSchema,
      Type.Any({ description: 'Start export request s3 bucket.' }),
    ]),
    s3BucketOwner: Type.Optional(
      Type.Intersect([
        AccountIDSchema,
        Type.Any({ description: 'Start export request s3 bucket owner.' }),
      ]),
    ),
    s3Key: Type.Intersect([S3KeySchema, Type.Any({ description: 'Start export request s3key.' })]),
  },
  { ref: 'StartExportRequest', description: 'Start export request.' },
)

export type StartExportRequest = Static<typeof StartExportRequestSchema>

export const StartImportRequestSchema = Type.Object(
  {
    clientToken: Type.Optional(
      Type.Intersect([
        ClientIdempotencyTokenSchema,
        Type.Any({ description: 'Start import request client token.' }),
      ]),
    ),
    s3BucketSource: Type.Intersect([
      S3BucketSourceSchema,
      Type.Any({ description: 'Start import request s3 bucket source.' }),
    ]),
  },
  { ref: 'StartImportRequest', description: 'Start import request.' },
)

export type StartImportRequest = Static<typeof StartImportRequestSchema>

export const StartReplicationRequestSchema = Type.Object(
  {
    sourceServerID: Type.Intersect([
      SourceServerIDSchema,
      Type.Any({ description: 'ID of source server on which to start replication.' }),
    ]),
  },
  { ref: 'StartReplicationRequest' },
)

export type StartReplicationRequest = Static<typeof StartReplicationRequestSchema>

export const StartTestRequestSourceServerIDsSchema = Type.Array(SourceServerIDSchema, {
  ref: 'StartTestRequestSourceServerIDs',
  minItems: 1,
  maxItems: 200,
})

export type StartTestRequestSourceServerIDs = Static<typeof StartTestRequestSourceServerIDsSchema>

export const StartTestRequestSchema = Type.Object(
  {
    sourceServerIDs: Type.Intersect([
      StartTestRequestSourceServerIDsSchema,
      Type.Any({ description: 'Start Test for Source Server IDs.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([TagsMapSchema, Type.Any({ description: 'Start Test by Tags.' })]),
    ),
  },
  { ref: 'StartTestRequest' },
)

export type StartTestRequest = Static<typeof StartTestRequestSchema>

export const TagKeysSchema = Type.Array(TagKeySchema, { ref: 'TagKeys' })

export type TagKeys = Static<typeof TagKeysSchema>

export const TagResourceRequestSchema = Type.Object(
  { tags: Type.Intersect([TagsMapSchema, Type.Any({ description: 'Tag resource by Tags.' })]) },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const TerminateTargetInstancesRequestSourceServerIDsSchema = Type.Array(
  SourceServerIDSchema,
  { ref: 'TerminateTargetInstancesRequestSourceServerIDs', minItems: 1, maxItems: 200 },
)

export type TerminateTargetInstancesRequestSourceServerIDs = Static<
  typeof TerminateTargetInstancesRequestSourceServerIDsSchema
>

export const TerminateTargetInstancesRequestSchema = Type.Object(
  {
    sourceServerIDs: Type.Intersect([
      TerminateTargetInstancesRequestSourceServerIDsSchema,
      Type.Any({ description: 'Terminate Target instance by Source Server IDs.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: 'Terminate Target instance by Tags.' }),
      ]),
    ),
  },
  { ref: 'TerminateTargetInstancesRequest' },
)

export type TerminateTargetInstancesRequest = Static<typeof TerminateTargetInstancesRequestSchema>

export const UnarchiveApplicationRequestSchema = Type.Object(
  {
    applicationID: Type.Intersect([
      ApplicationIDSchema,
      Type.Any({ description: 'Application ID.' }),
    ]),
  },
  { ref: 'UnarchiveApplicationRequest' },
)

export type UnarchiveApplicationRequest = Static<typeof UnarchiveApplicationRequestSchema>

export const UnarchiveWaveRequestSchema = Type.Object(
  { waveID: Type.Intersect([WaveIDSchema, Type.Any({ description: 'Wave ID.' })]) },
  { ref: 'UnarchiveWaveRequest' },
)

export type UnarchiveWaveRequest = Static<typeof UnarchiveWaveRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateApplicationRequestSchema = Type.Object(
  {
    applicationID: Type.Intersect([
      ApplicationIDSchema,
      Type.Any({ description: 'Application ID.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        ApplicationDescriptionSchema,
        Type.Any({ description: 'Application description.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([ApplicationNameSchema, Type.Any({ description: 'Application name.' })]),
    ),
  },
  { ref: 'UpdateApplicationRequest' },
)

export type UpdateApplicationRequest = Static<typeof UpdateApplicationRequestSchema>

export const UpdateLaunchConfigurationRequestSchema = Type.Object(
  {
    bootMode: Type.Optional(
      Type.Intersect([
        BootModeSchema,
        Type.Any({ description: 'Update Launch configuration boot mode request.' }),
      ]),
    ),
    copyPrivateIp: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Update Launch configuration copy Private IP request.' }),
      ]),
    ),
    copyTags: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Update Launch configuration copy Tags request.' }),
      ]),
    ),
    enableMapAutoTagging: Type.Optional(
      Type.Intersect([BooleanSchema, Type.Any({ description: 'Enable map auto tagging.' })]),
    ),
    launchDisposition: Type.Optional(
      Type.Intersect([
        LaunchDispositionSchema,
        Type.Any({ description: 'Update Launch configuration launch disposition request.' }),
      ]),
    ),
    licensing: Type.Optional(
      Type.Intersect([
        LicensingSchema,
        Type.Any({ description: 'Update Launch configuration licensing request.' }),
      ]),
    ),
    mapAutoTaggingMpeID: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({ description: 'Launch configuration map auto tagging MPE ID.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        SmallBoundedStringSchema,
        Type.Any({ description: 'Update Launch configuration name request.' }),
      ]),
    ),
    postLaunchActions: Type.Optional(PostLaunchActionsSchema),
    sourceServerID: Type.Intersect([
      SourceServerIDSchema,
      Type.Any({ description: 'Update Launch configuration by Source Server ID request.' }),
    ]),
    targetInstanceTypeRightSizingMethod: Type.Optional(
      Type.Intersect([
        TargetInstanceTypeRightSizingMethodSchema,
        Type.Any({
          description: 'Update Launch configuration Target instance right sizing request.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateLaunchConfigurationRequest' },
)

export type UpdateLaunchConfigurationRequest = Static<typeof UpdateLaunchConfigurationRequestSchema>

export const UpdateLaunchConfigurationTemplateRequestSchema = Type.Object(
  {
    associatePublicIpAddress: Type.Optional(
      Type.Intersect([BooleanSchema, Type.Any({ description: 'Associate public Ip address.' })]),
    ),
    bootMode: Type.Optional(
      Type.Intersect([
        BootModeSchema,
        Type.Any({ description: 'Launch configuration template boot mode.' }),
      ]),
    ),
    copyPrivateIp: Type.Optional(
      Type.Intersect([BooleanSchema, Type.Any({ description: 'Copy private Ip.' })]),
    ),
    copyTags: Type.Optional(
      Type.Intersect([BooleanSchema, Type.Any({ description: 'Copy tags.' })]),
    ),
    enableMapAutoTagging: Type.Optional(
      Type.Intersect([BooleanSchema, Type.Any({ description: 'Enable map auto tagging.' })]),
    ),
    largeVolumeConf: Type.Optional(
      Type.Intersect([
        LaunchTemplateDiskConfSchema,
        Type.Any({ description: 'Large volume config.' }),
      ]),
    ),
    launchConfigurationTemplateID: Type.Intersect([
      LaunchConfigurationTemplateIDSchema,
      Type.Any({ description: 'Launch Configuration Template ID.' }),
    ]),
    launchDisposition: Type.Optional(
      Type.Intersect([LaunchDispositionSchema, Type.Any({ description: 'Launch disposition.' })]),
    ),
    licensing: Type.Optional(LicensingSchema),
    mapAutoTaggingMpeID: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({ description: 'Launch configuration template map auto tagging MPE ID.' }),
      ]),
    ),
    postLaunchActions: Type.Optional(
      Type.Intersect([
        PostLaunchActionsSchema,
        Type.Any({ description: 'Post Launch Action to execute on the Test or Cutover instance.' }),
      ]),
    ),
    smallVolumeConf: Type.Optional(
      Type.Intersect([
        LaunchTemplateDiskConfSchema,
        Type.Any({ description: 'Small volume config.' }),
      ]),
    ),
    smallVolumeMaxSize: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'Small volume maximum size.' }),
      ]),
    ),
    targetInstanceTypeRightSizingMethod: Type.Optional(
      Type.Intersect([
        TargetInstanceTypeRightSizingMethodSchema,
        Type.Any({ description: 'Target instance type right-sizing method.' }),
      ]),
    ),
  },
  { ref: 'UpdateLaunchConfigurationTemplateRequest' },
)

export type UpdateLaunchConfigurationTemplateRequest = Static<
  typeof UpdateLaunchConfigurationTemplateRequestSchema
>

export const UpdateReplicationConfigurationRequestSchema = Type.Object(
  {
    associateDefaultSecurityGroup: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Update replication configuration associate default Application Migration Service Security group request.',
        }),
      ]),
    ),
    bandwidthThrottling: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({ description: 'Update replication configuration bandwidth throttling request.' }),
      ]),
    ),
    createPublicIP: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Update replication configuration create Public IP request.' }),
      ]),
    ),
    dataPlaneRouting: Type.Optional(
      Type.Intersect([
        ReplicationConfigurationDataPlaneRoutingSchema,
        Type.Any({ description: 'Update replication configuration data plane routing request.' }),
      ]),
    ),
    defaultLargeStagingDiskType: Type.Optional(
      Type.Intersect([
        ReplicationConfigurationDefaultLargeStagingDiskTypeSchema,
        Type.Any({
          description:
            'Update replication configuration use default large Staging Disk type request.',
        }),
      ]),
    ),
    ebsEncryption: Type.Optional(
      Type.Intersect([
        ReplicationConfigurationEbsEncryptionSchema,
        Type.Any({ description: 'Update replication configuration EBS encryption request.' }),
      ]),
    ),
    ebsEncryptionKeyArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description: 'Update replication configuration EBS encryption key ARN request.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        SmallBoundedStringSchema,
        Type.Any({ description: 'Update replication configuration name request.' }),
      ]),
    ),
    replicatedDisks: Type.Optional(
      Type.Intersect([
        ReplicationConfigurationReplicatedDisksSchema,
        Type.Any({ description: 'Update replication configuration replicated disks request.' }),
      ]),
    ),
    replicationServerInstanceType: Type.Optional(
      Type.Intersect([
        EC2InstanceTypeSchema,
        Type.Any({
          description: 'Update replication configuration Replication Server instance type request.',
        }),
      ]),
    ),
    replicationServersSecurityGroupsIDs: Type.Optional(
      Type.Intersect([
        ReplicationServersSecurityGroupsIDsSchema,
        Type.Any({
          description:
            'Update replication configuration Replication Server Security Groups IDs request.',
        }),
      ]),
    ),
    sourceServerID: Type.Intersect([
      SourceServerIDSchema,
      Type.Any({ description: 'Update replication configuration Source Server ID request.' }),
    ]),
    stagingAreaSubnetId: Type.Optional(
      Type.Intersect([
        SubnetIDSchema,
        Type.Any({ description: 'Update replication configuration Staging Area subnet request.' }),
      ]),
    ),
    stagingAreaTags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: 'Update replication configuration Staging Area Tags request.' }),
      ]),
    ),
    useDedicatedReplicationServer: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Update replication configuration use dedicated Replication Server request.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateReplicationConfigurationRequest' },
)

export type UpdateReplicationConfigurationRequest = Static<
  typeof UpdateReplicationConfigurationRequestSchema
>

export const UpdateReplicationConfigurationTemplateRequestSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({ description: 'Update replication configuration template ARN request.' }),
      ]),
    ),
    associateDefaultSecurityGroup: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Update replication configuration template associate default Application Migration Service Security group request.',
        }),
      ]),
    ),
    bandwidthThrottling: Type.Optional(
      Type.Intersect([
        PositiveIntegerSchema,
        Type.Any({
          description: 'Update replication configuration template bandwidth throttling request.',
        }),
      ]),
    ),
    createPublicIP: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Update replication configuration template create Public IP request.',
        }),
      ]),
    ),
    dataPlaneRouting: Type.Optional(
      Type.Intersect([
        ReplicationConfigurationDataPlaneRoutingSchema,
        Type.Any({
          description: 'Update replication configuration template data plane routing request.',
        }),
      ]),
    ),
    defaultLargeStagingDiskType: Type.Optional(
      Type.Intersect([
        ReplicationConfigurationDefaultLargeStagingDiskTypeSchema,
        Type.Any({
          description:
            'Update replication configuration template use default large Staging Disk type request.',
        }),
      ]),
    ),
    ebsEncryption: Type.Optional(
      Type.Intersect([
        ReplicationConfigurationEbsEncryptionSchema,
        Type.Any({
          description: 'Update replication configuration template EBS encryption request.',
        }),
      ]),
    ),
    ebsEncryptionKeyArn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description: 'Update replication configuration template EBS encryption key ARN request.',
        }),
      ]),
    ),
    replicationConfigurationTemplateID: Type.Intersect([
      ReplicationConfigurationTemplateIDSchema,
      Type.Any({ description: 'Update replication configuration template template ID request.' }),
    ]),
    replicationServerInstanceType: Type.Optional(
      Type.Intersect([
        EC2InstanceTypeSchema,
        Type.Any({
          description:
            'Update replication configuration template Replication Server instance type request.',
        }),
      ]),
    ),
    replicationServersSecurityGroupsIDs: Type.Optional(
      Type.Intersect([
        ReplicationServersSecurityGroupsIDsSchema,
        Type.Any({
          description:
            'Update replication configuration template Replication Server Security groups IDs request.',
        }),
      ]),
    ),
    stagingAreaSubnetId: Type.Optional(
      Type.Intersect([
        SubnetIDSchema,
        Type.Any({
          description: 'Update replication configuration template Staging Area subnet ID request.',
        }),
      ]),
    ),
    stagingAreaTags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({
          description: 'Update replication configuration template Staging Area Tags request.',
        }),
      ]),
    ),
    useDedicatedReplicationServer: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Update replication configuration template use dedicated Replication Server request.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateReplicationConfigurationTemplateRequest' },
)

export type UpdateReplicationConfigurationTemplateRequest = Static<
  typeof UpdateReplicationConfigurationTemplateRequestSchema
>

export const UpdateSourceServerReplicationTypeRequestSchema = Type.Object(
  {
    replicationType: Type.Intersect([
      ReplicationTypeSchema,
      Type.Any({ description: 'Replication type to which to update source server.' }),
    ]),
    sourceServerID: Type.Intersect([
      SourceServerIDSchema,
      Type.Any({ description: 'ID of source server on which to update replication type.' }),
    ]),
  },
  { ref: 'UpdateSourceServerReplicationTypeRequest' },
)

export type UpdateSourceServerReplicationTypeRequest = Static<
  typeof UpdateSourceServerReplicationTypeRequestSchema
>

export const UpdateWaveRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Intersect([WaveDescriptionSchema, Type.Any({ description: 'Wave description.' })]),
    ),
    name: Type.Optional(Type.Intersect([WaveNameSchema, Type.Any({ description: 'Wave name.' })])),
    waveID: Type.Intersect([WaveIDSchema, Type.Any({ description: 'Wave ID.' })]),
  },
  { ref: 'UpdateWaveRequest' },
)

export type UpdateWaveRequest = Static<typeof UpdateWaveRequestSchema>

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
