import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ApplicationHealthStatusSchema = z
  .enum(['HEALTHY', 'LAGGING', 'ERROR'])
  .meta({ ref: 'ApplicationHealthStatus' })

export type ApplicationHealthStatus = z.infer<typeof ApplicationHealthStatusSchema>

export const ISO8601DatetimeStringSchema = z
  .string()
  .regex(
    /^[1-9][0-9]*-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])T([0-1][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9](\.[0-9]+)?Z$/,
  )
  .min(19)
  .max(32)
  .meta({ ref: 'ISO8601DatetimeString' })

export type ISO8601DatetimeString = z.infer<typeof ISO8601DatetimeStringSchema>

export const ApplicationProgressStatusSchema = z
  .enum(['NOT_STARTED', 'IN_PROGRESS', 'COMPLETED'])
  .meta({ ref: 'ApplicationProgressStatus' })

export type ApplicationProgressStatus = z.infer<typeof ApplicationProgressStatusSchema>

export const PositiveIntegerSchema = z.int().min(0).meta({ ref: 'PositiveInteger' })

export type PositiveInteger = z.infer<typeof PositiveIntegerSchema>

export const ApplicationAggregatedStatusSchema = z
  .object({
    healthStatus: z
      .intersection(
        ApplicationHealthStatusSchema,
        z.any().meta({ description: 'Application aggregated status health status.' }),
      )
      .exactOptional(),
    lastUpdateDateTime: z
      .intersection(
        ISO8601DatetimeStringSchema,
        z.any().meta({ description: 'Application aggregated status last update dateTime.' }),
      )
      .exactOptional(),
    progressStatus: z
      .intersection(
        ApplicationProgressStatusSchema,
        z.any().meta({ description: 'Application aggregated status progress status.' }),
      )
      .exactOptional(),
    totalSourceServers: z
      .intersection(
        PositiveIntegerSchema,
        z.any().meta({ description: 'Application aggregated status total source servers amount.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Application aggregated status.' })
  .meta({ ref: 'ApplicationAggregatedStatus' })

export type ApplicationAggregatedStatus = z.infer<typeof ApplicationAggregatedStatusSchema>

export const ApplicationIDSchema = z
  .string()
  .regex(/^app-[0-9a-zA-Z]{17}$/)
  .length(21)
  .meta({ ref: 'ApplicationID' })

export type ApplicationID = z.infer<typeof ApplicationIDSchema>

export const ARNSchema = z.string().min(20).max(2048).meta({ ref: 'ARN' })

export type ARN = z.infer<typeof ARNSchema>

export const ApplicationDescriptionSchema = z
  .string()
  .regex(/^[^\x00]*$/)
  .min(0)
  .max(600)
  .meta({ ref: 'ApplicationDescription' })

export type ApplicationDescription = z.infer<typeof ApplicationDescriptionSchema>

export const BooleanSchema = z.boolean().meta({ ref: 'Boolean' })

export type Boolean = z.infer<typeof BooleanSchema>

export const ApplicationNameSchema = z
  .string()
  .regex(/^[^\s\x00]( *[^\s\x00])*$/)
  .min(1)
  .max(256)
  .meta({ ref: 'ApplicationName' })

export type ApplicationName = z.infer<typeof ApplicationNameSchema>

export const TagValueSchema = z.string().min(0).max(256).meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const TagsMapSchema = z.record(z.string(), TagValueSchema).meta({ ref: 'TagsMap' })

export type TagsMap = z.infer<typeof TagsMapSchema>

export const WaveIDSchema = z
  .string()
  .regex(/^wave-[0-9a-zA-Z]{17}$/)
  .length(22)
  .meta({ ref: 'WaveID' })

export type WaveID = z.infer<typeof WaveIDSchema>

export const ApplicationSchema = z
  .object({
    applicationAggregatedStatus: z
      .intersection(
        ApplicationAggregatedStatusSchema,
        z.any().meta({ description: 'Application aggregated status.' }),
      )
      .exactOptional(),
    applicationID: z
      .intersection(ApplicationIDSchema, z.any().meta({ description: 'Application ID.' }))
      .exactOptional(),
    arn: z
      .intersection(ARNSchema, z.any().meta({ description: 'Application ARN.' }))
      .exactOptional(),
    creationDateTime: z
      .intersection(
        ISO8601DatetimeStringSchema,
        z.any().meta({ description: 'Application creation dateTime.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        ApplicationDescriptionSchema,
        z.any().meta({ description: 'Application description.' }),
      )
      .exactOptional(),
    isArchived: z
      .intersection(BooleanSchema, z.any().meta({ description: 'Application archival status.' }))
      .exactOptional(),
    lastModifiedDateTime: z
      .intersection(
        ISO8601DatetimeStringSchema,
        z.any().meta({ description: 'Application last modified dateTime.' }),
      )
      .exactOptional(),
    name: z
      .intersection(ApplicationNameSchema, z.any().meta({ description: 'Application name.' }))
      .exactOptional(),
    tags: z
      .intersection(TagsMapSchema, z.any().meta({ description: 'Application tags.' }))
      .exactOptional(),
    waveID: z
      .intersection(WaveIDSchema, z.any().meta({ description: 'Application wave ID.' }))
      .exactOptional(),
  })
  .meta({ ref: 'Application' })

export type Application = z.infer<typeof ApplicationSchema>

export const UninitializedAccountExceptionSchema = z
  .any()
  .meta({ ref: 'UninitializedAccountException' })

export type UninitializedAccountException = z.infer<typeof UninitializedAccountExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z
  .any()
  .meta({ ref: 'ServiceQuotaExceededException' })

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const ConflictExceptionSchema = z.any().meta({ ref: 'ConflictException' })

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const WaveDescriptionSchema = z
  .string()
  .regex(/^[^\x00]*$/)
  .min(0)
  .max(600)
  .meta({ ref: 'WaveDescription' })

export type WaveDescription = z.infer<typeof WaveDescriptionSchema>

export const WaveNameSchema = z
  .string()
  .regex(/^[^\s\x00]( *[^\s\x00])*$/)
  .min(1)
  .max(256)
  .meta({ ref: 'WaveName' })

export type WaveName = z.infer<typeof WaveNameSchema>

export const WaveHealthStatusSchema = z
  .enum(['HEALTHY', 'LAGGING', 'ERROR'])
  .meta({ ref: 'WaveHealthStatus' })

export type WaveHealthStatus = z.infer<typeof WaveHealthStatusSchema>

export const WaveProgressStatusSchema = z
  .enum(['NOT_STARTED', 'IN_PROGRESS', 'COMPLETED'])
  .meta({ ref: 'WaveProgressStatus' })

export type WaveProgressStatus = z.infer<typeof WaveProgressStatusSchema>

export const WaveAggregatedStatusSchema = z
  .object({
    healthStatus: z
      .intersection(
        WaveHealthStatusSchema,
        z.any().meta({ description: 'Wave aggregated status health status.' }),
      )
      .exactOptional(),
    lastUpdateDateTime: z
      .intersection(
        ISO8601DatetimeStringSchema,
        z.any().meta({ description: 'Wave aggregated status last update dateTime.' }),
      )
      .exactOptional(),
    progressStatus: z
      .intersection(
        WaveProgressStatusSchema,
        z.any().meta({ description: 'Wave aggregated status progress status.' }),
      )
      .exactOptional(),
    replicationStartedDateTime: z
      .intersection(
        ISO8601DatetimeStringSchema,
        z
          .any()
          .meta({
            description:
              'DateTime marking when the first source server in the wave started replication.',
          }),
      )
      .exactOptional(),
    totalApplications: z
      .intersection(
        PositiveIntegerSchema,
        z.any().meta({ description: 'Wave aggregated status total applications amount.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Wave aggregated status.' })
  .meta({ ref: 'WaveAggregatedStatus' })

export type WaveAggregatedStatus = z.infer<typeof WaveAggregatedStatusSchema>

export const WaveSchema = z
  .object({
    arn: z.intersection(ARNSchema, z.any().meta({ description: 'Wave ARN.' })).exactOptional(),
    creationDateTime: z
      .intersection(
        ISO8601DatetimeStringSchema,
        z.any().meta({ description: 'Wave creation dateTime.' }),
      )
      .exactOptional(),
    description: z
      .intersection(WaveDescriptionSchema, z.any().meta({ description: 'Wave description.' }))
      .exactOptional(),
    isArchived: z
      .intersection(BooleanSchema, z.any().meta({ description: 'Wave archival status.' }))
      .exactOptional(),
    lastModifiedDateTime: z
      .intersection(
        ISO8601DatetimeStringSchema,
        z.any().meta({ description: 'Wave last modified dateTime.' }),
      )
      .exactOptional(),
    name: z
      .intersection(WaveNameSchema, z.any().meta({ description: 'Wave name.' }))
      .exactOptional(),
    tags: z
      .intersection(TagsMapSchema, z.any().meta({ description: 'Wave tags.' }))
      .exactOptional(),
    waveAggregatedStatus: z
      .intersection(
        WaveAggregatedStatusSchema,
        z.any().meta({ description: 'Wave aggregated status.' }),
      )
      .exactOptional(),
    waveID: z.intersection(WaveIDSchema, z.any().meta({ description: 'Wave ID.' })).exactOptional(),
  })
  .meta({ ref: 'Wave' })

export type Wave = z.infer<typeof WaveSchema>

export const AssociateApplicationsResponseSchema = z
  .object({})
  .meta({ ref: 'AssociateApplicationsResponse' })

export type AssociateApplicationsResponse = z.infer<typeof AssociateApplicationsResponseSchema>

export const AssociateSourceServersResponseSchema = z
  .object({})
  .meta({ ref: 'AssociateSourceServersResponse' })

export type AssociateSourceServersResponse = z.infer<typeof AssociateSourceServersResponseSchema>

export const SourceServerIDSchema = z
  .string()
  .regex(/^s-[0-9a-zA-Z]{17}$/)
  .length(19)
  .meta({ ref: 'SourceServerID' })

export type SourceServerID = z.infer<typeof SourceServerIDSchema>

export const DataReplicationErrorStringSchema = z
  .enum([
    'AGENT_NOT_SEEN',
    'SNAPSHOTS_FAILURE',
    'NOT_CONVERGING',
    'UNSTABLE_NETWORK',
    'FAILED_TO_CREATE_SECURITY_GROUP',
    'FAILED_TO_LAUNCH_REPLICATION_SERVER',
    'FAILED_TO_BOOT_REPLICATION_SERVER',
    'FAILED_TO_AUTHENTICATE_WITH_SERVICE',
    'FAILED_TO_DOWNLOAD_REPLICATION_SOFTWARE',
    'FAILED_TO_CREATE_STAGING_DISKS',
    'FAILED_TO_ATTACH_STAGING_DISKS',
    'FAILED_TO_PAIR_REPLICATION_SERVER_WITH_AGENT',
    'FAILED_TO_CONNECT_AGENT_TO_REPLICATION_SERVER',
    'FAILED_TO_START_DATA_TRANSFER',
    'UNSUPPORTED_VM_CONFIGURATION',
    'LAST_SNAPSHOT_JOB_FAILED',
  ])
  .meta({ ref: 'DataReplicationErrorString' })

export type DataReplicationErrorString = z.infer<typeof DataReplicationErrorStringSchema>

export const LargeBoundedStringSchema = z
  .string()
  .min(0)
  .max(65536)
  .meta({ ref: 'LargeBoundedString' })

export type LargeBoundedString = z.infer<typeof LargeBoundedStringSchema>

export const DataReplicationErrorSchema = z
  .object({
    error: z
      .intersection(
        DataReplicationErrorStringSchema,
        z.any().meta({ description: 'Error in data replication.' }),
      )
      .exactOptional(),
    rawError: z
      .intersection(
        LargeBoundedStringSchema,
        z.any().meta({ description: 'Error in data replication.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Error in data replication.' })
  .meta({ ref: 'DataReplicationError' })

export type DataReplicationError = z.infer<typeof DataReplicationErrorSchema>

export const DataReplicationInitiationStepNameSchema = z
  .enum([
    'WAIT',
    'CREATE_SECURITY_GROUP',
    'LAUNCH_REPLICATION_SERVER',
    'BOOT_REPLICATION_SERVER',
    'AUTHENTICATE_WITH_SERVICE',
    'DOWNLOAD_REPLICATION_SOFTWARE',
    'CREATE_STAGING_DISKS',
    'ATTACH_STAGING_DISKS',
    'PAIR_REPLICATION_SERVER_WITH_AGENT',
    'CONNECT_AGENT_TO_REPLICATION_SERVER',
    'START_DATA_TRANSFER',
  ])
  .meta({ ref: 'DataReplicationInitiationStepName' })

export type DataReplicationInitiationStepName = z.infer<
  typeof DataReplicationInitiationStepNameSchema
>

export const DataReplicationInitiationStepStatusSchema = z
  .enum(['NOT_STARTED', 'IN_PROGRESS', 'SUCCEEDED', 'FAILED', 'SKIPPED'])
  .meta({ ref: 'DataReplicationInitiationStepStatus' })

export type DataReplicationInitiationStepStatus = z.infer<
  typeof DataReplicationInitiationStepStatusSchema
>

export const DataReplicationInitiationStepSchema = z
  .object({
    name: z
      .intersection(
        DataReplicationInitiationStepNameSchema,
        z.any().meta({ description: 'Request to query data initiation step name.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        DataReplicationInitiationStepStatusSchema,
        z.any().meta({ description: 'Request to query data initiation status.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Data replication initiation step.' })
  .meta({ ref: 'DataReplicationInitiationStep' })

export type DataReplicationInitiationStep = z.infer<typeof DataReplicationInitiationStepSchema>

export const DataReplicationInitiationStepsSchema = z
  .array(DataReplicationInitiationStepSchema)
  .meta({ ref: 'DataReplicationInitiationSteps' })

export type DataReplicationInitiationSteps = z.infer<typeof DataReplicationInitiationStepsSchema>

export const DataReplicationInitiationSchema = z
  .object({
    nextAttemptDateTime: z
      .intersection(
        ISO8601DatetimeStringSchema,
        z.any().meta({ description: 'Request to query next data initiation date and time.' }),
      )
      .exactOptional(),
    startDateTime: z
      .intersection(
        ISO8601DatetimeStringSchema,
        z.any().meta({ description: 'Request to query data initiation start date and time.' }),
      )
      .exactOptional(),
    steps: z
      .intersection(
        DataReplicationInitiationStepsSchema,
        z.any().meta({ description: 'Request to query data initiation steps.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Data replication initiation.' })
  .meta({ ref: 'DataReplicationInitiation' })

export type DataReplicationInitiation = z.infer<typeof DataReplicationInitiationSchema>

export const DataReplicationStateSchema = z
  .enum([
    'STOPPED',
    'INITIATING',
    'INITIAL_SYNC',
    'BACKLOG',
    'CREATING_SNAPSHOT',
    'CONTINUOUS',
    'PAUSED',
    'RESCAN',
    'STALLED',
    'DISCONNECTED',
    'PENDING_SNAPSHOT_SHIPPING',
    'SHIPPING_SNAPSHOT',
  ])
  .meta({ ref: 'DataReplicationState' })

export type DataReplicationState = z.infer<typeof DataReplicationStateSchema>

export const ISO8601DurationStringSchema = z
  .string()
  .min(1)
  .max(64)
  .meta({ ref: 'ISO8601DurationString' })

export type ISO8601DurationString = z.infer<typeof ISO8601DurationStringSchema>

export const BoundedStringSchema = z.string().min(0).max(256).meta({ ref: 'BoundedString' })

export type BoundedString = z.infer<typeof BoundedStringSchema>

export const DataReplicationInfoReplicatedDiskSchema = z
  .object({
    backloggedStorageBytes: z
      .intersection(
        PositiveIntegerSchema,
        z.any().meta({ description: 'Request to query data replication backlog size in bytes.' }),
      )
      .exactOptional(),
    deviceName: z
      .intersection(
        BoundedStringSchema,
        z.any().meta({ description: 'Request to query device name.' }),
      )
      .exactOptional(),
    replicatedStorageBytes: z
      .intersection(
        PositiveIntegerSchema,
        z.any().meta({ description: 'Request to query amount of data replicated in bytes.' }),
      )
      .exactOptional(),
    rescannedStorageBytes: z
      .intersection(
        PositiveIntegerSchema,
        z.any().meta({ description: 'Request to query amount of data rescanned in bytes.' }),
      )
      .exactOptional(),
    totalStorageBytes: z
      .intersection(
        PositiveIntegerSchema,
        z.any().meta({ description: 'Request to query total amount of data replicated in bytes.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Request to query disks replicated.' })
  .meta({ ref: 'DataReplicationInfoReplicatedDisk' })

export type DataReplicationInfoReplicatedDisk = z.infer<
  typeof DataReplicationInfoReplicatedDiskSchema
>

export const DataReplicationInfoReplicatedDisksSchema = z
  .array(DataReplicationInfoReplicatedDiskSchema)
  .min(0)
  .max(60)
  .meta({ ref: 'DataReplicationInfoReplicatedDisks' })

export type DataReplicationInfoReplicatedDisks = z.infer<
  typeof DataReplicationInfoReplicatedDisksSchema
>

export const DataReplicationInfoSchema = z
  .object({
    dataReplicationError: z
      .intersection(
        DataReplicationErrorSchema,
        z.any().meta({ description: 'Error in obtaining data replication info.' }),
      )
      .exactOptional(),
    dataReplicationInitiation: z
      .intersection(
        DataReplicationInitiationSchema,
        z
          .any()
          .meta({ description: 'Request to query whether data replication has been initiated.' }),
      )
      .exactOptional(),
    dataReplicationState: z
      .intersection(
        DataReplicationStateSchema,
        z.any().meta({ description: 'Request to query the data replication state.' }),
      )
      .exactOptional(),
    etaDateTime: z
      .intersection(
        ISO8601DatetimeStringSchema,
        z
          .any()
          .meta({
            description: 'Request to query the time when data replication will be complete.',
          }),
      )
      .exactOptional(),
    lagDuration: z
      .intersection(
        ISO8601DurationStringSchema,
        z.any().meta({ description: 'Request to query data replication lag duration.' }),
      )
      .exactOptional(),
    lastSnapshotDateTime: z
      .intersection(
        ISO8601DatetimeStringSchema,
        z.any().meta({ description: 'Request to query data replication last snapshot time.' }),
      )
      .exactOptional(),
    replicatedDisks: z
      .intersection(
        DataReplicationInfoReplicatedDisksSchema,
        z.any().meta({ description: 'Request to query disks replicated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Request data replication info.' })
  .meta({ ref: 'DataReplicationInfo' })

export type DataReplicationInfo = z.infer<typeof DataReplicationInfoSchema>

export const EC2InstanceIDSchema = z
  .string()
  .regex(/^i-[0-9a-fA-F]{8,}$/)
  .min(0)
  .max(255)
  .meta({ ref: 'EC2InstanceID' })

export type EC2InstanceID = z.infer<typeof EC2InstanceIDSchema>

export const FirstBootSchema = z
  .enum(['WAITING', 'SUCCEEDED', 'UNKNOWN', 'STOPPED'])
  .meta({ ref: 'FirstBoot' })

export type FirstBoot = z.infer<typeof FirstBootSchema>

export const JobIDSchema = z
  .string()
  .regex(/^mgnjob-[0-9a-zA-Z]{17}$/)
  .length(24)
  .meta({ ref: 'JobID' })

export type JobID = z.infer<typeof JobIDSchema>

export const LaunchedInstanceSchema = z
  .object({
    ec2InstanceID: z
      .intersection(EC2InstanceIDSchema, z.any().meta({ description: 'Launched instance EC2 ID.' }))
      .exactOptional(),
    firstBoot: z
      .intersection(FirstBootSchema, z.any().meta({ description: 'Launched instance first boot.' }))
      .exactOptional(),
    jobID: z
      .intersection(JobIDSchema, z.any().meta({ description: 'Launched instance Job ID.' }))
      .exactOptional(),
  })
  .meta({ description: 'Launched instance.' })
  .meta({ ref: 'LaunchedInstance' })

export type LaunchedInstance = z.infer<typeof LaunchedInstanceSchema>

export const LifeCycleLastCutoverFinalizedSchema = z
  .object({
    apiCallDateTime: z
      .intersection(
        ISO8601DatetimeStringSchema,
        z.any().meta({ description: 'Lifecycle Cutover finalized date and time.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Lifecycle Cutover finalized' })
  .meta({ ref: 'LifeCycleLastCutoverFinalized' })

export type LifeCycleLastCutoverFinalized = z.infer<typeof LifeCycleLastCutoverFinalizedSchema>

export const LifeCycleLastCutoverInitiatedSchema = z
  .object({
    apiCallDateTime: z
      .intersection(ISO8601DatetimeStringSchema, z.any().meta({ description: '<p/>' }))
      .exactOptional(),
    jobID: z
      .intersection(
        JobIDSchema,
        z.any().meta({ description: 'Lifecycle last Cutover initiated by Job ID.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Lifecycle last Cutover initiated.' })
  .meta({ ref: 'LifeCycleLastCutoverInitiated' })

export type LifeCycleLastCutoverInitiated = z.infer<typeof LifeCycleLastCutoverInitiatedSchema>

export const LifeCycleLastCutoverRevertedSchema = z
  .object({
    apiCallDateTime: z
      .intersection(
        ISO8601DatetimeStringSchema,
        z.any().meta({ description: 'Lifecycle last Cutover reverted API call date time.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Lifecycle last Cutover reverted.' })
  .meta({ ref: 'LifeCycleLastCutoverReverted' })

export type LifeCycleLastCutoverReverted = z.infer<typeof LifeCycleLastCutoverRevertedSchema>

export const LifeCycleLastCutoverSchema = z
  .object({
    finalized: z
      .intersection(
        LifeCycleLastCutoverFinalizedSchema,
        z.any().meta({ description: 'Lifecycle Cutover finalized date and time.' }),
      )
      .exactOptional(),
    initiated: z
      .intersection(
        LifeCycleLastCutoverInitiatedSchema,
        z.any().meta({ description: 'Lifecycle last Cutover initiated.' }),
      )
      .exactOptional(),
    reverted: z
      .intersection(
        LifeCycleLastCutoverRevertedSchema,
        z.any().meta({ description: 'Lifecycle last Cutover reverted.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Lifecycle last Cutover .' })
  .meta({ ref: 'LifeCycleLastCutover' })

export type LifeCycleLastCutover = z.infer<typeof LifeCycleLastCutoverSchema>

export const LifeCycleLastTestFinalizedSchema = z
  .object({
    apiCallDateTime: z
      .intersection(
        ISO8601DatetimeStringSchema,
        z.any().meta({ description: 'Lifecycle Test failed API call date and time.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Lifecycle last Test finalized.' })
  .meta({ ref: 'LifeCycleLastTestFinalized' })

export type LifeCycleLastTestFinalized = z.infer<typeof LifeCycleLastTestFinalizedSchema>

export const LifeCycleLastTestInitiatedSchema = z
  .object({
    apiCallDateTime: z
      .intersection(
        ISO8601DatetimeStringSchema,
        z.any().meta({ description: 'Lifecycle last Test initiated API call date and time.' }),
      )
      .exactOptional(),
    jobID: z
      .intersection(
        JobIDSchema,
        z.any().meta({ description: 'Lifecycle last Test initiated Job ID.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Lifecycle last Test initiated.' })
  .meta({ ref: 'LifeCycleLastTestInitiated' })

export type LifeCycleLastTestInitiated = z.infer<typeof LifeCycleLastTestInitiatedSchema>

export const LifeCycleLastTestRevertedSchema = z
  .object({
    apiCallDateTime: z
      .intersection(
        ISO8601DatetimeStringSchema,
        z.any().meta({ description: 'Lifecycle last Test reverted API call date and time.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Lifecycle last Test reverted.' })
  .meta({ ref: 'LifeCycleLastTestReverted' })

export type LifeCycleLastTestReverted = z.infer<typeof LifeCycleLastTestRevertedSchema>

export const LifeCycleLastTestSchema = z
  .object({
    finalized: z
      .intersection(
        LifeCycleLastTestFinalizedSchema,
        z.any().meta({ description: 'Lifecycle last Test finalized.' }),
      )
      .exactOptional(),
    initiated: z
      .intersection(
        LifeCycleLastTestInitiatedSchema,
        z.any().meta({ description: 'Lifecycle last Test initiated.' }),
      )
      .exactOptional(),
    reverted: z
      .intersection(
        LifeCycleLastTestRevertedSchema,
        z.any().meta({ description: 'Lifecycle last Test reverted.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Lifecycle last Test.' })
  .meta({ ref: 'LifeCycleLastTest' })

export type LifeCycleLastTest = z.infer<typeof LifeCycleLastTestSchema>

export const LifeCycleStateSchema = z
  .enum([
    'STOPPED',
    'NOT_READY',
    'READY_FOR_TEST',
    'TESTING',
    'READY_FOR_CUTOVER',
    'CUTTING_OVER',
    'CUTOVER',
    'DISCONNECTED',
    'DISCOVERED',
    'PENDING_INSTALLATION',
  ])
  .meta({ ref: 'LifeCycleState' })

export type LifeCycleState = z.infer<typeof LifeCycleStateSchema>

export const LifeCycleSchema = z
  .object({
    addedToServiceDateTime: z
      .intersection(
        ISO8601DatetimeStringSchema,
        z.any().meta({ description: 'Lifecycle added to service data and time.' }),
      )
      .exactOptional(),
    elapsedReplicationDuration: z
      .intersection(
        ISO8601DurationStringSchema,
        z.any().meta({ description: 'Lifecycle elapsed time and duration.' }),
      )
      .exactOptional(),
    firstByteDateTime: z
      .intersection(
        ISO8601DatetimeStringSchema,
        z.any().meta({ description: 'Lifecycle replication initiation date and time.' }),
      )
      .exactOptional(),
    lastCutover: z
      .intersection(
        LifeCycleLastCutoverSchema,
        z.any().meta({ description: 'Lifecycle last Cutover.' }),
      )
      .exactOptional(),
    lastSeenByServiceDateTime: z
      .intersection(
        ISO8601DatetimeStringSchema,
        z.any().meta({ description: 'Lifecycle last seen date and time.' }),
      )
      .exactOptional(),
    lastTest: z
      .intersection(LifeCycleLastTestSchema, z.any().meta({ description: 'Lifecycle last Test.' }))
      .exactOptional(),
    state: z
      .intersection(LifeCycleStateSchema, z.any().meta({ description: 'Lifecycle state.' }))
      .exactOptional(),
  })
  .meta({ description: 'Lifecycle.' })
  .meta({ ref: 'LifeCycle' })

export type LifeCycle = z.infer<typeof LifeCycleSchema>

export const ReplicationTypeSchema = z
  .enum(['AGENT_BASED', 'SNAPSHOT_SHIPPING'])
  .meta({ ref: 'ReplicationType' })

export type ReplicationType = z.infer<typeof ReplicationTypeSchema>

export const CPUSchema = z
  .object({
    cores: z
      .intersection(
        PositiveIntegerSchema,
        z.any().meta({ description: 'The number of CPU cores on the source server.' }),
      )
      .exactOptional(),
    modelName: z
      .intersection(
        BoundedStringSchema,
        z.any().meta({ description: "The source server's CPU model name." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Source server CPU information.' })
  .meta({ ref: 'CPU' })

export type CPU = z.infer<typeof CPUSchema>

export const CpusSchema = z.array(CPUSchema).min(0).max(256).meta({ ref: 'Cpus' })

export type Cpus = z.infer<typeof CpusSchema>

export const DiskSchema = z
  .object({
    bytes: z
      .intersection(
        PositiveIntegerSchema,
        z.any().meta({ description: 'The amount of storage on the disk in bytes.' }),
      )
      .exactOptional(),
    deviceName: z
      .intersection(BoundedStringSchema, z.any().meta({ description: 'The disk or device name.' }))
      .exactOptional(),
  })
  .meta({ description: 'The disk identifier.' })
  .meta({ ref: 'Disk' })

export type Disk = z.infer<typeof DiskSchema>

export const DisksSchema = z.array(DiskSchema).min(0).max(1000).meta({ ref: 'Disks' })

export type Disks = z.infer<typeof DisksSchema>

export const IdentificationHintsSchema = z
  .object({
    awsInstanceID: z
      .intersection(
        EC2InstanceIDSchema,
        z.any().meta({ description: 'AWS Instance ID identification hint.' }),
      )
      .exactOptional(),
    fqdn: z
      .intersection(
        BoundedStringSchema,
        z.any().meta({ description: 'FQDN address identification hint.' }),
      )
      .exactOptional(),
    hostname: z
      .intersection(
        BoundedStringSchema,
        z.any().meta({ description: 'Hostname identification hint.' }),
      )
      .exactOptional(),
    vmPath: z
      .intersection(
        BoundedStringSchema,
        z.any().meta({ description: 'vCenter VM path identification hint.' }),
      )
      .exactOptional(),
    vmWareUuid: z
      .intersection(
        BoundedStringSchema,
        z.any().meta({ description: 'vmWare UUID identification hint.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Identification hints.' })
  .meta({ ref: 'IdentificationHints' })

export type IdentificationHints = z.infer<typeof IdentificationHintsSchema>

export const IPsListSchema = z.array(BoundedStringSchema).meta({ ref: 'IPsList' })

export type IPsList = z.infer<typeof IPsListSchema>

export const NetworkInterfaceSchema = z
  .object({
    ips: z
      .intersection(IPsListSchema, z.any().meta({ description: 'Network interface IPs.' }))
      .exactOptional(),
    isPrimary: z
      .intersection(BooleanSchema, z.any().meta({ description: 'Network interface primary IP.' }))
      .exactOptional(),
    macAddress: z
      .intersection(
        BoundedStringSchema,
        z.any().meta({ description: 'Network interface Mac address.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Network interface.' })
  .meta({ ref: 'NetworkInterface' })

export type NetworkInterface = z.infer<typeof NetworkInterfaceSchema>

export const NetworkInterfacesSchema = z
  .array(NetworkInterfaceSchema)
  .min(0)
  .max(32)
  .meta({ ref: 'NetworkInterfaces' })

export type NetworkInterfaces = z.infer<typeof NetworkInterfacesSchema>

export const OSSchema = z
  .object({
    fullString: z
      .intersection(BoundedStringSchema, z.any().meta({ description: 'OS full string.' }))
      .exactOptional(),
  })
  .meta({ description: 'Operating System.' })
  .meta({ ref: 'OS' })

export type OS = z.infer<typeof OSSchema>

export const EC2InstanceTypeSchema = z.string().min(0).max(255).meta({ ref: 'EC2InstanceType' })

export type EC2InstanceType = z.infer<typeof EC2InstanceTypeSchema>

export const SourcePropertiesSchema = z
  .object({
    cpus: z
      .intersection(CpusSchema, z.any().meta({ description: 'Source Server CPUs.' }))
      .exactOptional(),
    disks: z
      .intersection(DisksSchema, z.any().meta({ description: 'Source Server disks.' }))
      .exactOptional(),
    identificationHints: z
      .intersection(
        IdentificationHintsSchema,
        z.any().meta({ description: 'Source server identification hints.' }),
      )
      .exactOptional(),
    lastUpdatedDateTime: z
      .intersection(
        ISO8601DatetimeStringSchema,
        z.any().meta({ description: 'Source server last update date and time.' }),
      )
      .exactOptional(),
    networkInterfaces: z
      .intersection(
        NetworkInterfacesSchema,
        z.any().meta({ description: 'Source server network interfaces.' }),
      )
      .exactOptional(),
    os: z
      .intersection(OSSchema, z.any().meta({ description: 'Source server OS.' }))
      .exactOptional(),
    ramBytes: z
      .intersection(
        PositiveIntegerSchema,
        z.any().meta({ description: 'Source server RAM in bytes.' }),
      )
      .exactOptional(),
    recommendedInstanceType: z
      .intersection(
        EC2InstanceTypeSchema,
        z.any().meta({ description: 'Source server recommended instance type.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Source server properties.' })
  .meta({ ref: 'SourceProperties' })

export type SourceProperties = z.infer<typeof SourcePropertiesSchema>

export const VcenterClientIDSchema = z
  .string()
  .regex(/^vcc-[0-9a-zA-Z]{17}$/)
  .length(21)
  .meta({ ref: 'VcenterClientID' })

export type VcenterClientID = z.infer<typeof VcenterClientIDSchema>

export const SourceServerSchema = z
  .object({
    applicationID: z
      .intersection(
        ApplicationIDSchema,
        z.any().meta({ description: 'Source server application ID.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(ARNSchema, z.any().meta({ description: 'Source server ARN.' }))
      .exactOptional(),
    dataReplicationInfo: z
      .intersection(
        DataReplicationInfoSchema,
        z.any().meta({ description: 'Source server data replication info.' }),
      )
      .exactOptional(),
    fqdnForActionFramework: z
      .intersection(
        BoundedStringSchema,
        z.any().meta({ description: 'Source server fqdn for action framework.' }),
      )
      .exactOptional(),
    isArchived: z
      .intersection(BooleanSchema, z.any().meta({ description: 'Source server archived status.' }))
      .exactOptional(),
    launchedInstance: z
      .intersection(
        LaunchedInstanceSchema,
        z.any().meta({ description: 'Source server launched instance.' }),
      )
      .exactOptional(),
    lifeCycle: z
      .intersection(
        LifeCycleSchema,
        z.any().meta({ description: 'Source server lifecycle state.' }),
      )
      .exactOptional(),
    replicationType: z
      .intersection(
        ReplicationTypeSchema,
        z.any().meta({ description: 'Source server replication type.' }),
      )
      .exactOptional(),
    sourceProperties: z
      .intersection(
        SourcePropertiesSchema,
        z.any().meta({ description: 'Source server properties.' }),
      )
      .exactOptional(),
    sourceServerID: z
      .intersection(SourceServerIDSchema, z.any().meta({ description: 'Source server ID.' }))
      .exactOptional(),
    tags: z
      .intersection(TagsMapSchema, z.any().meta({ description: 'Source server Tags.' }))
      .exactOptional(),
    userProvidedID: z
      .intersection(
        BoundedStringSchema,
        z.any().meta({ description: 'Source server user provided ID.' }),
      )
      .exactOptional(),
    vcenterClientID: z
      .intersection(
        VcenterClientIDSchema,
        z.any().meta({ description: 'Source server vCenter client id.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SourceServer' })

export type SourceServer = z.infer<typeof SourceServerSchema>

export const ChangeServerLifeCycleStateSourceServerLifecycleStateSchema = z
  .enum(['READY_FOR_TEST', 'READY_FOR_CUTOVER', 'CUTOVER'])
  .meta({ ref: 'ChangeServerLifeCycleStateSourceServerLifecycleState' })

export type ChangeServerLifeCycleStateSourceServerLifecycleState = z.infer<
  typeof ChangeServerLifeCycleStateSourceServerLifecycleStateSchema
>

export const ValidationExceptionSchema = z.any().meta({ ref: 'ValidationException' })

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const BootModeSchema = z.enum(['LEGACY_BIOS', 'UEFI']).meta({ ref: 'BootMode' })

export type BootMode = z.infer<typeof BootModeSchema>

export const EC2LaunchConfigurationTemplateIDSchema = z
  .string()
  .regex(/^lt-[0-9a-z]{17}$/)
  .length(20)
  .meta({ ref: 'EC2LaunchConfigurationTemplateID' })

export type EC2LaunchConfigurationTemplateID = z.infer<
  typeof EC2LaunchConfigurationTemplateIDSchema
>

export const VolumeTypeSchema = z
  .enum(['io1', 'io2', 'gp3', 'gp2', 'st1', 'sc1', 'standard'])
  .meta({ ref: 'VolumeType' })

export type VolumeType = z.infer<typeof VolumeTypeSchema>

export const LaunchTemplateDiskConfSchema = z
  .object({
    iops: z
      .intersection(
        PositiveIntegerSchema,
        z.any().meta({ description: 'Launch template disk iops configuration.' }),
      )
      .exactOptional(),
    throughput: z
      .intersection(
        PositiveIntegerSchema,
        z.any().meta({ description: 'Launch template disk throughput configuration.' }),
      )
      .exactOptional(),
    volumeType: z
      .intersection(
        VolumeTypeSchema,
        z.any().meta({ description: 'Launch template disk volume type configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Launch template disk configuration.' })
  .meta({ ref: 'LaunchTemplateDiskConf' })

export type LaunchTemplateDiskConf = z.infer<typeof LaunchTemplateDiskConfSchema>

export const LaunchConfigurationTemplateIDSchema = z
  .string()
  .regex(/^lct-[0-9a-zA-Z]{17}$/)
  .length(21)
  .meta({ ref: 'LaunchConfigurationTemplateID' })

export type LaunchConfigurationTemplateID = z.infer<typeof LaunchConfigurationTemplateIDSchema>

export const LaunchDispositionSchema = z
  .enum(['STOPPED', 'STARTED'])
  .meta({ ref: 'LaunchDisposition' })

export type LaunchDisposition = z.infer<typeof LaunchDispositionSchema>

export const LicensingSchema = z
  .object({
    osByol: z
      .intersection(BooleanSchema, z.any().meta({ description: 'Configure BYOL OS licensing.' }))
      .exactOptional(),
  })
  .meta({ description: 'Configure Licensing.' })
  .meta({ ref: 'Licensing' })

export type Licensing = z.infer<typeof LicensingSchema>

export const CloudWatchLogGroupNameSchema = z
  .string()
  .regex(/^[\.\-_\/#A-Za-z0-9]+$/)
  .min(1)
  .max(512)
  .meta({ ref: 'CloudWatchLogGroupName' })

export type CloudWatchLogGroupName = z.infer<typeof CloudWatchLogGroupNameSchema>

export const PostLaunchActionsDeploymentTypeSchema = z
  .enum(['TEST_AND_CUTOVER', 'CUTOVER_ONLY', 'TEST_ONLY'])
  .meta({ ref: 'PostLaunchActionsDeploymentType' })

export type PostLaunchActionsDeploymentType = z.infer<typeof PostLaunchActionsDeploymentTypeSchema>

export const S3LogBucketNameSchema = z.string().min(3).max(63).meta({ ref: 'S3LogBucketName' })

export type S3LogBucketName = z.infer<typeof S3LogBucketNameSchema>

export const JmesPathStringSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_]+(\.[a-zA-Z0-9_\[\]]+)*$/)
  .min(1)
  .max(1011)
  .meta({ ref: 'JmesPathString' })

export type JmesPathString = z.infer<typeof JmesPathStringSchema>

export const SsmExternalParameterSchema = z
  .object({
    dynamicPath: z
      .intersection(
        JmesPathStringSchema,
        z
          .any()
          .meta({ description: 'AWS Systems Manager Document external parameters dynamic path.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'AWS Systems Manager Document external parameter.' })
  .meta({ ref: 'SsmExternalParameter' })

export type SsmExternalParameter = z.infer<typeof SsmExternalParameterSchema>

export const SsmDocumentExternalParametersSchema = z
  .record(z.string(), SsmExternalParameterSchema)
  .meta({ ref: 'SsmDocumentExternalParameters' })

export type SsmDocumentExternalParameters = z.infer<typeof SsmDocumentExternalParametersSchema>

export const SsmParameterStoreParameterNameSchema = z
  .string()
  .regex(/^([A-Za-z0-9_\.-])+$/)
  .min(1)
  .max(1011)
  .meta({ ref: 'SsmParameterStoreParameterName' })

export type SsmParameterStoreParameterName = z.infer<typeof SsmParameterStoreParameterNameSchema>

export const SsmParameterStoreParameterTypeSchema = z
  .literal('STRING')
  .meta({ ref: 'SsmParameterStoreParameterType' })

export type SsmParameterStoreParameterType = z.infer<typeof SsmParameterStoreParameterTypeSchema>

export const SsmParameterStoreParameterSchema = z
  .object({
    parameterName: z.intersection(
      SsmParameterStoreParameterNameSchema,
      z.any().meta({ description: 'AWS Systems Manager Parameter Store parameter name.' }),
    ),
    parameterType: z.intersection(
      SsmParameterStoreParameterTypeSchema,
      z.any().meta({ description: 'AWS Systems Manager Parameter Store parameter type.' }),
    ),
  })
  .meta({ description: 'AWS Systems Manager Parameter Store parameter.' })
  .meta({ ref: 'SsmParameterStoreParameter' })

export type SsmParameterStoreParameter = z.infer<typeof SsmParameterStoreParameterSchema>

export const SsmParameterStoreParametersSchema = z
  .array(SsmParameterStoreParameterSchema)
  .min(0)
  .max(10)
  .meta({ ref: 'SsmParameterStoreParameters' })

export type SsmParameterStoreParameters = z.infer<typeof SsmParameterStoreParametersSchema>

export const SsmDocumentParametersSchema = z
  .record(z.string(), SsmParameterStoreParametersSchema)
  .meta({ ref: 'SsmDocumentParameters' })

export type SsmDocumentParameters = z.infer<typeof SsmDocumentParametersSchema>

export const SsmDocumentNameSchema = z
  .string()
  .regex(/^([A-Za-z0-9\/:_\.-])+$/)
  .min(3)
  .max(172)
  .meta({ ref: 'SsmDocumentName' })

export type SsmDocumentName = z.infer<typeof SsmDocumentNameSchema>

export const StrictlyPositiveIntegerSchema = z.int().min(1).meta({ ref: 'StrictlyPositiveInteger' })

export type StrictlyPositiveInteger = z.infer<typeof StrictlyPositiveIntegerSchema>

export const SsmDocumentSchema = z
  .object({
    actionName: z.intersection(
      BoundedStringSchema,
      z.any().meta({ description: 'User-friendly name for the AWS Systems Manager Document.' }),
    ),
    externalParameters: z
      .intersection(
        SsmDocumentExternalParametersSchema,
        z.any().meta({ description: 'AWS Systems Manager Document external parameters.' }),
      )
      .exactOptional(),
    mustSucceedForCutover: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'If true, Cutover will not be enabled if the document has failed.',
          }),
      )
      .exactOptional(),
    parameters: z
      .intersection(
        SsmDocumentParametersSchema,
        z.any().meta({ description: 'AWS Systems Manager Document parameters.' }),
      )
      .exactOptional(),
    ssmDocumentName: z.intersection(
      SsmDocumentNameSchema,
      z.any().meta({ description: 'AWS Systems Manager Document name or full ARN.' }),
    ),
    timeoutSeconds: z
      .intersection(
        StrictlyPositiveIntegerSchema,
        z.any().meta({ description: 'AWS Systems Manager Document timeout seconds.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'AWS Systems Manager Document.' })
  .meta({ ref: 'SsmDocument' })

export type SsmDocument = z.infer<typeof SsmDocumentSchema>

export const SsmDocumentsSchema = z
  .array(SsmDocumentSchema)
  .min(0)
  .max(10)
  .meta({ ref: 'SsmDocuments' })

export type SsmDocuments = z.infer<typeof SsmDocumentsSchema>

export const PostLaunchActionsSchema = z
  .object({
    cloudWatchLogGroupName: z
      .intersection(
        CloudWatchLogGroupNameSchema,
        z.any().meta({ description: "AWS Systems Manager Command's CloudWatch log group name." }),
      )
      .exactOptional(),
    deployment: z
      .intersection(
        PostLaunchActionsDeploymentTypeSchema,
        z
          .any()
          .meta({
            description: 'Deployment type in which AWS Systems Manager Documents will be executed.',
          }),
      )
      .exactOptional(),
    s3LogBucket: z
      .intersection(
        S3LogBucketNameSchema,
        z.any().meta({ description: "AWS Systems Manager Command's logs S3 log bucket." }),
      )
      .exactOptional(),
    s3OutputKeyPrefix: z
      .intersection(
        BoundedStringSchema,
        z.any().meta({ description: "AWS Systems Manager Command's logs S3 output key prefix." }),
      )
      .exactOptional(),
    ssmDocuments: z
      .intersection(
        SsmDocumentsSchema,
        z.any().meta({ description: 'AWS Systems Manager Documents.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Post Launch Actions to executed on the Test or Cutover instance.' })
  .meta({ ref: 'PostLaunchActions' })

export type PostLaunchActions = z.infer<typeof PostLaunchActionsSchema>

export const TargetInstanceTypeRightSizingMethodSchema = z
  .enum(['NONE', 'BASIC'])
  .meta({ ref: 'TargetInstanceTypeRightSizingMethod' })

export type TargetInstanceTypeRightSizingMethod = z.infer<
  typeof TargetInstanceTypeRightSizingMethodSchema
>

export const LaunchConfigurationTemplateSchema = z
  .object({
    arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'ARN of the Launch Configuration Template.' }),
      )
      .exactOptional(),
    associatePublicIpAddress: z
      .intersection(BooleanSchema, z.any().meta({ description: 'Associate public Ip address.' }))
      .exactOptional(),
    bootMode: z
      .intersection(
        BootModeSchema,
        z.any().meta({ description: 'Launch configuration template boot mode.' }),
      )
      .exactOptional(),
    copyPrivateIp: z
      .intersection(BooleanSchema, z.any().meta({ description: 'Copy private Ip.' }))
      .exactOptional(),
    copyTags: z
      .intersection(BooleanSchema, z.any().meta({ description: 'Copy tags.' }))
      .exactOptional(),
    ec2LaunchTemplateID: z
      .intersection(
        EC2LaunchConfigurationTemplateIDSchema,
        z.any().meta({ description: 'EC2 launch template ID.' }),
      )
      .exactOptional(),
    enableMapAutoTagging: z
      .intersection(BooleanSchema, z.any().meta({ description: 'Enable map auto tagging.' }))
      .exactOptional(),
    largeVolumeConf: z
      .intersection(
        LaunchTemplateDiskConfSchema,
        z.any().meta({ description: 'Large volume config.' }),
      )
      .exactOptional(),
    launchConfigurationTemplateID: z.intersection(
      LaunchConfigurationTemplateIDSchema,
      z.any().meta({ description: 'ID of the Launch Configuration Template.' }),
    ),
    launchDisposition: z
      .intersection(LaunchDispositionSchema, z.any().meta({ description: 'Launch disposition.' }))
      .exactOptional(),
    licensing: LicensingSchema.exactOptional(),
    mapAutoTaggingMpeID: z
      .intersection(
        TagValueSchema,
        z.any().meta({ description: 'Launch configuration template map auto tagging MPE ID.' }),
      )
      .exactOptional(),
    postLaunchActions: z
      .intersection(
        PostLaunchActionsSchema,
        z.any().meta({ description: 'Post Launch Actions of the Launch Configuration Template.' }),
      )
      .exactOptional(),
    smallVolumeConf: z
      .intersection(
        LaunchTemplateDiskConfSchema,
        z.any().meta({ description: 'Small volume config.' }),
      )
      .exactOptional(),
    smallVolumeMaxSize: z
      .intersection(
        PositiveIntegerSchema,
        z.any().meta({ description: 'Small volume maximum size.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagsMapSchema,
        z.any().meta({ description: 'Tags of the Launch Configuration Template.' }),
      )
      .exactOptional(),
    targetInstanceTypeRightSizingMethod: z
      .intersection(
        TargetInstanceTypeRightSizingMethodSchema,
        z.any().meta({ description: 'Target instance type right-sizing method.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'LaunchConfigurationTemplate' })

export type LaunchConfigurationTemplate = z.infer<typeof LaunchConfigurationTemplateSchema>

export const AccessDeniedExceptionSchema = z.any().meta({ ref: 'AccessDeniedException' })

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ReplicationConfigurationDataPlaneRoutingSchema = z
  .enum(['PRIVATE_IP', 'PUBLIC_IP'])
  .meta({ ref: 'ReplicationConfigurationDataPlaneRouting' })

export type ReplicationConfigurationDataPlaneRouting = z.infer<
  typeof ReplicationConfigurationDataPlaneRoutingSchema
>

export const ReplicationConfigurationDefaultLargeStagingDiskTypeSchema = z
  .enum(['GP2', 'ST1', 'GP3'])
  .meta({ ref: 'ReplicationConfigurationDefaultLargeStagingDiskType' })

export type ReplicationConfigurationDefaultLargeStagingDiskType = z.infer<
  typeof ReplicationConfigurationDefaultLargeStagingDiskTypeSchema
>

export const ReplicationConfigurationEbsEncryptionSchema = z
  .enum(['DEFAULT', 'CUSTOM'])
  .meta({ ref: 'ReplicationConfigurationEbsEncryption' })

export type ReplicationConfigurationEbsEncryption = z.infer<
  typeof ReplicationConfigurationEbsEncryptionSchema
>

export const ReplicationConfigurationTemplateIDSchema = z
  .string()
  .regex(/^rct-[0-9a-zA-Z]{17}$/)
  .length(21)
  .meta({ ref: 'ReplicationConfigurationTemplateID' })

export type ReplicationConfigurationTemplateID = z.infer<
  typeof ReplicationConfigurationTemplateIDSchema
>

export const SecurityGroupIDSchema = z
  .string()
  .regex(/^sg-[0-9a-fA-F]{8,}$/)
  .min(0)
  .max(255)
  .meta({ ref: 'SecurityGroupID' })

export type SecurityGroupID = z.infer<typeof SecurityGroupIDSchema>

export const ReplicationServersSecurityGroupsIDsSchema = z
  .array(SecurityGroupIDSchema)
  .min(0)
  .max(32)
  .meta({ ref: 'ReplicationServersSecurityGroupsIDs' })

export type ReplicationServersSecurityGroupsIDs = z.infer<
  typeof ReplicationServersSecurityGroupsIDsSchema
>

export const SubnetIDSchema = z
  .string()
  .regex(/^subnet-[0-9a-fA-F]{8,}$/)
  .min(0)
  .max(255)
  .meta({ ref: 'SubnetID' })

export type SubnetID = z.infer<typeof SubnetIDSchema>

export const ReplicationConfigurationTemplateSchema = z
  .object({
    arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'Replication Configuration template ARN.' }),
      )
      .exactOptional(),
    associateDefaultSecurityGroup: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Replication Configuration template associate default Application Migration Service Security group.',
          }),
      )
      .exactOptional(),
    bandwidthThrottling: z
      .intersection(
        PositiveIntegerSchema,
        z.any().meta({ description: 'Replication Configuration template bandwidth throttling.' }),
      )
      .exactOptional(),
    createPublicIP: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Replication Configuration template create Public IP.' }),
      )
      .exactOptional(),
    dataPlaneRouting: z
      .intersection(
        ReplicationConfigurationDataPlaneRoutingSchema,
        z.any().meta({ description: 'Replication Configuration template data plane routing.' }),
      )
      .exactOptional(),
    defaultLargeStagingDiskType: z
      .intersection(
        ReplicationConfigurationDefaultLargeStagingDiskTypeSchema,
        z
          .any()
          .meta({
            description: 'Replication Configuration template use default large Staging Disk type.',
          }),
      )
      .exactOptional(),
    ebsEncryption: z
      .intersection(
        ReplicationConfigurationEbsEncryptionSchema,
        z.any().meta({ description: 'Replication Configuration template EBS encryption.' }),
      )
      .exactOptional(),
    ebsEncryptionKeyArn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'Replication Configuration template EBS encryption key ARN.' }),
      )
      .exactOptional(),
    replicationConfigurationTemplateID: z.intersection(
      ReplicationConfigurationTemplateIDSchema,
      z.any().meta({ description: 'Replication Configuration template ID.' }),
    ),
    replicationServerInstanceType: z
      .intersection(
        EC2InstanceTypeSchema,
        z.any().meta({ description: 'Replication Configuration template server instance type.' }),
      )
      .exactOptional(),
    replicationServersSecurityGroupsIDs: z
      .intersection(
        ReplicationServersSecurityGroupsIDsSchema,
        z
          .any()
          .meta({ description: 'Replication Configuration template server Security Groups IDs.' }),
      )
      .exactOptional(),
    stagingAreaSubnetId: z
      .intersection(
        SubnetIDSchema,
        z.any().meta({ description: 'Replication Configuration template Staging Area subnet ID.' }),
      )
      .exactOptional(),
    stagingAreaTags: z
      .intersection(
        TagsMapSchema,
        z.any().meta({ description: 'Replication Configuration template Staging Area Tags.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagsMapSchema,
        z.any().meta({ description: 'Replication Configuration template Tags.' }),
      )
      .exactOptional(),
    useDedicatedReplicationServer: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Replication Configuration template use Dedicated Replication Server.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ReplicationConfigurationTemplate' })

export type ReplicationConfigurationTemplate = z.infer<
  typeof ReplicationConfigurationTemplateSchema
>

export const DeleteApplicationResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteApplicationResponse' })

export type DeleteApplicationResponse = z.infer<typeof DeleteApplicationResponseSchema>

export const DeleteJobResponseSchema = z.object({}).meta({ ref: 'DeleteJobResponse' })

export type DeleteJobResponse = z.infer<typeof DeleteJobResponseSchema>

export const DeleteLaunchConfigurationTemplateResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteLaunchConfigurationTemplateResponse' })

export type DeleteLaunchConfigurationTemplateResponse = z.infer<
  typeof DeleteLaunchConfigurationTemplateResponseSchema
>

export const DeleteReplicationConfigurationTemplateResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteReplicationConfigurationTemplateResponse' })

export type DeleteReplicationConfigurationTemplateResponse = z.infer<
  typeof DeleteReplicationConfigurationTemplateResponseSchema
>

export const DeleteSourceServerResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteSourceServerResponse' })

export type DeleteSourceServerResponse = z.infer<typeof DeleteSourceServerResponseSchema>

export const DeleteWaveResponseSchema = z.object({}).meta({ ref: 'DeleteWaveResponse' })

export type DeleteWaveResponse = z.infer<typeof DeleteWaveResponseSchema>

export const JobLogEventSchema = z
  .enum([
    'JOB_START',
    'SERVER_SKIPPED',
    'CLEANUP_START',
    'CLEANUP_END',
    'CLEANUP_FAIL',
    'SNAPSHOT_START',
    'SNAPSHOT_END',
    'SNAPSHOT_FAIL',
    'USING_PREVIOUS_SNAPSHOT',
    'CONVERSION_START',
    'CONVERSION_END',
    'CONVERSION_FAIL',
    'LAUNCH_START',
    'LAUNCH_FAILED',
    'JOB_CANCEL',
    'JOB_END',
  ])
  .meta({ ref: 'JobLogEvent' })

export type JobLogEvent = z.infer<typeof JobLogEventSchema>

export const JobLogEventDataSchema = z
  .object({
    conversionServerID: z
      .intersection(
        EC2InstanceIDSchema,
        z.any().meta({ description: 'Job Event conversion Server ID.' }),
      )
      .exactOptional(),
    rawError: z
      .intersection(LargeBoundedStringSchema, z.any().meta({ description: 'Job error.' }))
      .exactOptional(),
    sourceServerID: z
      .intersection(
        SourceServerIDSchema,
        z.any().meta({ description: 'Job Event Source Server ID.' }),
      )
      .exactOptional(),
    targetInstanceID: z
      .intersection(
        EC2InstanceIDSchema,
        z.any().meta({ description: 'Job Event Target instance ID.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Job log data' })
  .meta({ ref: 'JobLogEventData' })

export type JobLogEventData = z.infer<typeof JobLogEventDataSchema>

export const JobLogSchema = z
  .object({
    event: z
      .intersection(JobLogEventSchema, z.any().meta({ description: 'Job log event.' }))
      .exactOptional(),
    eventData: z
      .intersection(JobLogEventDataSchema, z.any().meta({ description: 'Job event data' }))
      .exactOptional(),
    logDateTime: z
      .intersection(
        ISO8601DatetimeStringSchema,
        z.any().meta({ description: 'Job log event date and time.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Job log.' })
  .meta({ ref: 'JobLog' })

export type JobLog = z.infer<typeof JobLogSchema>

export const JobLogsSchema = z.array(JobLogSchema).meta({ ref: 'JobLogs' })

export type JobLogs = z.infer<typeof JobLogsSchema>

export const PaginationTokenSchema = z.string().min(0).max(2048).meta({ ref: 'PaginationToken' })

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const DescribeJobLogItemsResponseSchema = z
  .object({
    items: z
      .intersection(
        JobLogsSchema,
        z.any().meta({ description: 'Request to describe Job log response items.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z.any().meta({ description: 'Request to describe Job log response next token.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeJobLogItemsResponse' })

export type DescribeJobLogItemsResponse = z.infer<typeof DescribeJobLogItemsResponseSchema>

export const InitiatedBySchema = z
  .enum(['START_TEST', 'START_CUTOVER', 'DIAGNOSTIC', 'TERMINATE'])
  .meta({ ref: 'InitiatedBy' })

export type InitiatedBy = z.infer<typeof InitiatedBySchema>

export const LaunchStatusSchema = z
  .enum(['PENDING', 'IN_PROGRESS', 'LAUNCHED', 'FAILED', 'TERMINATED'])
  .meta({ ref: 'LaunchStatus' })

export type LaunchStatus = z.infer<typeof LaunchStatusSchema>

export const PostLaunchActionExecutionStatusSchema = z
  .enum(['IN_PROGRESS', 'SUCCESS', 'FAILED'])
  .meta({ ref: 'PostLaunchActionExecutionStatus' })

export type PostLaunchActionExecutionStatus = z.infer<typeof PostLaunchActionExecutionStatusSchema>

export const SsmDocumentTypeSchema = z
  .enum(['AUTOMATION', 'COMMAND'])
  .meta({ ref: 'SsmDocumentType' })

export type SsmDocumentType = z.infer<typeof SsmDocumentTypeSchema>

export const JobPostLaunchActionsLaunchStatusSchema = z
  .object({
    executionID: z
      .intersection(
        BoundedStringSchema,
        z
          .any()
          .meta({
            description:
              "AWS Systems Manager Document's execution ID of the of the Job Post Launch Actions.",
          }),
      )
      .exactOptional(),
    executionStatus: z
      .intersection(
        PostLaunchActionExecutionStatusSchema,
        z.any().meta({ description: "AWS Systems Manager Document's execution status." }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        BoundedStringSchema,
        z.any().meta({ description: "AWS Systems Manager Document's failure reason." }),
      )
      .exactOptional(),
    ssmDocument: z
      .intersection(
        SsmDocumentSchema,
        z
          .any()
          .meta({
            description: "AWS Systems Manager's Document of the of the Job Post Launch Actions.",
          }),
      )
      .exactOptional(),
    ssmDocumentType: z
      .intersection(
        SsmDocumentTypeSchema,
        z.any().meta({ description: 'AWS Systems Manager Document type.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Launch Status of the Job Post Launch Actions.' })
  .meta({ ref: 'JobPostLaunchActionsLaunchStatus' })

export type JobPostLaunchActionsLaunchStatus = z.infer<
  typeof JobPostLaunchActionsLaunchStatusSchema
>

export const PostLaunchActionsLaunchStatusListSchema = z
  .array(JobPostLaunchActionsLaunchStatusSchema)
  .meta({ ref: 'PostLaunchActionsLaunchStatusList' })

export type PostLaunchActionsLaunchStatusList = z.infer<
  typeof PostLaunchActionsLaunchStatusListSchema
>

export const PostLaunchActionsStatusSchema = z
  .object({
    postLaunchActionsLaunchStatusList: z
      .intersection(
        PostLaunchActionsLaunchStatusListSchema,
        z.any().meta({ description: 'List of Post Launch Action status.' }),
      )
      .exactOptional(),
    ssmAgentDiscoveryDatetime: z
      .intersection(
        ISO8601DatetimeStringSchema,
        z
          .any()
          .meta({
            description:
              'Time where the AWS Systems Manager was detected as running on the Test or Cutover instance.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Status of the Post Launch Actions running on the Test or Cutover instance.',
  })
  .meta({ ref: 'PostLaunchActionsStatus' })

export type PostLaunchActionsStatus = z.infer<typeof PostLaunchActionsStatusSchema>

export const ParticipatingServerSchema = z
  .object({
    launchStatus: z
      .intersection(
        LaunchStatusSchema,
        z.any().meta({ description: 'Participating server launch status.' }),
      )
      .exactOptional(),
    launchedEc2InstanceID: z
      .intersection(
        EC2InstanceIDSchema,
        z.any().meta({ description: "Participating server's launched ec2 instance ID." }),
      )
      .exactOptional(),
    postLaunchActionsStatus: z
      .intersection(
        PostLaunchActionsStatusSchema,
        z.any().meta({ description: "Participating server's Post Launch Actions Status." }),
      )
      .exactOptional(),
    sourceServerID: z.intersection(
      SourceServerIDSchema,
      z.any().meta({ description: 'Participating server Source Server ID.' }),
    ),
  })
  .meta({ description: 'Server participating in Job.' })
  .meta({ ref: 'ParticipatingServer' })

export type ParticipatingServer = z.infer<typeof ParticipatingServerSchema>

export const ParticipatingServersSchema = z
  .array(ParticipatingServerSchema)
  .meta({ ref: 'ParticipatingServers' })

export type ParticipatingServers = z.infer<typeof ParticipatingServersSchema>

export const JobStatusSchema = z
  .enum(['PENDING', 'STARTED', 'COMPLETED'])
  .meta({ ref: 'JobStatus' })

export type JobStatus = z.infer<typeof JobStatusSchema>

export const JobTypeSchema = z.enum(['LAUNCH', 'TERMINATE']).meta({ ref: 'JobType' })

export type JobType = z.infer<typeof JobTypeSchema>

export const JobSchema = z
  .object({
    arn: z
      .intersection(ARNSchema, z.any().meta({ description: 'the ARN of the specific Job.' }))
      .exactOptional(),
    creationDateTime: z
      .intersection(
        ISO8601DatetimeStringSchema,
        z.any().meta({ description: 'Job creation time.' }),
      )
      .exactOptional(),
    endDateTime: z
      .intersection(ISO8601DatetimeStringSchema, z.any().meta({ description: 'Job end time.' }))
      .exactOptional(),
    initiatedBy: z
      .intersection(InitiatedBySchema, z.any().meta({ description: 'Job initiated by field.' }))
      .exactOptional(),
    jobID: z.intersection(JobIDSchema, z.any().meta({ description: 'Job ID.' })),
    participatingServers: z
      .intersection(
        ParticipatingServersSchema,
        z.any().meta({ description: 'Servers participating in a specific Job.' }),
      )
      .exactOptional(),
    status: z
      .intersection(JobStatusSchema, z.any().meta({ description: 'Job status.' }))
      .exactOptional(),
    tags: z
      .intersection(
        TagsMapSchema,
        z.any().meta({ description: 'Tags associated with specific Job.' }),
      )
      .exactOptional(),
    type: z.intersection(JobTypeSchema, z.any().meta({ description: 'Job type.' })).exactOptional(),
  })
  .meta({ description: 'Job.' })
  .meta({ ref: 'Job' })

export type Job = z.infer<typeof JobSchema>

export const JobsListSchema = z.array(JobSchema).meta({ ref: 'JobsList' })

export type JobsList = z.infer<typeof JobsListSchema>

export const DescribeJobsResponseSchema = z
  .object({
    items: z
      .intersection(
        JobsListSchema,
        z.any().meta({ description: 'Request to describe Job log items.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z.any().meta({ description: 'Request to describe Job response by next token.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeJobsResponse' })

export type DescribeJobsResponse = z.infer<typeof DescribeJobsResponseSchema>

export const DescribeJobsRequestFiltersJobIDsSchema = z
  .array(JobIDSchema)
  .min(0)
  .max(1000)
  .meta({ ref: 'DescribeJobsRequestFiltersJobIDs' })

export type DescribeJobsRequestFiltersJobIDs = z.infer<
  typeof DescribeJobsRequestFiltersJobIDsSchema
>

export const LaunchConfigurationTemplatesSchema = z
  .array(LaunchConfigurationTemplateSchema)
  .min(0)
  .max(200)
  .meta({ ref: 'LaunchConfigurationTemplates' })

export type LaunchConfigurationTemplates = z.infer<typeof LaunchConfigurationTemplatesSchema>

export const DescribeLaunchConfigurationTemplatesResponseSchema = z
  .object({
    items: z
      .intersection(
        LaunchConfigurationTemplatesSchema,
        z
          .any()
          .meta({ description: 'List of items returned by DescribeLaunchConfigurationTemplates.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'Next pagination token returned from DescribeLaunchConfigurationTemplates.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeLaunchConfigurationTemplatesResponse' })

export type DescribeLaunchConfigurationTemplatesResponse = z.infer<
  typeof DescribeLaunchConfigurationTemplatesResponseSchema
>

export const ReplicationConfigurationTemplatesSchema = z
  .array(ReplicationConfigurationTemplateSchema)
  .meta({ ref: 'ReplicationConfigurationTemplates' })

export type ReplicationConfigurationTemplates = z.infer<
  typeof ReplicationConfigurationTemplatesSchema
>

export const DescribeReplicationConfigurationTemplatesResponseSchema = z
  .object({
    items: z
      .intersection(
        ReplicationConfigurationTemplatesSchema,
        z
          .any()
          .meta({
            description: 'Request to describe Replication Configuration template by items.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description: 'Request to describe Replication Configuration template by next token.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeReplicationConfigurationTemplatesResponse' })

export type DescribeReplicationConfigurationTemplatesResponse = z.infer<
  typeof DescribeReplicationConfigurationTemplatesResponseSchema
>

export const SourceServersListSchema = z
  .array(SourceServerSchema)
  .meta({ ref: 'SourceServersList' })

export type SourceServersList = z.infer<typeof SourceServersListSchema>

export const DescribeSourceServersResponseSchema = z
  .object({
    items: z
      .intersection(
        SourceServersListSchema,
        z.any().meta({ description: 'Request to filter Source Servers list by item.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z.any().meta({ description: 'Request to filter Source Servers next token.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeSourceServersResponse' })

export type DescribeSourceServersResponse = z.infer<typeof DescribeSourceServersResponseSchema>

export const DescribeSourceServersRequestApplicationIDsSchema = z
  .array(ApplicationIDSchema)
  .min(0)
  .max(200)
  .meta({ ref: 'DescribeSourceServersRequestApplicationIDs' })

export type DescribeSourceServersRequestApplicationIDs = z.infer<
  typeof DescribeSourceServersRequestApplicationIDsSchema
>

export const LifeCycleStatesSchema = z
  .array(LifeCycleStateSchema)
  .min(0)
  .max(10)
  .meta({ ref: 'LifeCycleStates' })

export type LifeCycleStates = z.infer<typeof LifeCycleStatesSchema>

export const ReplicationTypesSchema = z
  .array(ReplicationTypeSchema)
  .min(0)
  .max(2)
  .meta({ ref: 'ReplicationTypes' })

export type ReplicationTypes = z.infer<typeof ReplicationTypesSchema>

export const DescribeSourceServersRequestFiltersIDsSchema = z
  .array(SourceServerIDSchema)
  .min(0)
  .max(200)
  .meta({ ref: 'DescribeSourceServersRequestFiltersIDs' })

export type DescribeSourceServersRequestFiltersIDs = z.infer<
  typeof DescribeSourceServersRequestFiltersIDsSchema
>

export const VcenterClientSchema = z
  .object({
    arn: z
      .intersection(ARNSchema, z.any().meta({ description: 'Arn of vCenter client.' }))
      .exactOptional(),
    datacenterName: z
      .intersection(
        BoundedStringSchema,
        z.any().meta({ description: 'Datacenter name of vCenter client.' }),
      )
      .exactOptional(),
    hostname: z
      .intersection(
        BoundedStringSchema,
        z.any().meta({ description: 'Hostname of vCenter client .' }),
      )
      .exactOptional(),
    lastSeenDatetime: z
      .intersection(
        ISO8601DatetimeStringSchema,
        z.any().meta({ description: 'Last seen time of vCenter client.' }),
      )
      .exactOptional(),
    sourceServerTags: z
      .intersection(
        TagsMapSchema,
        z.any().meta({ description: 'Tags for Source Server of vCenter client.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(TagsMapSchema, z.any().meta({ description: 'Tags for vCenter client.' }))
      .exactOptional(),
    vcenterClientID: z
      .intersection(VcenterClientIDSchema, z.any().meta({ description: 'ID of vCenter client.' }))
      .exactOptional(),
    vcenterUUID: z
      .intersection(
        BoundedStringSchema,
        z.any().meta({ description: 'Vcenter UUID of vCenter client.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'vCenter client.' })
  .meta({ ref: 'VcenterClient' })

export type VcenterClient = z.infer<typeof VcenterClientSchema>

export const VcenterClientListSchema = z
  .array(VcenterClientSchema)
  .meta({ ref: 'VcenterClientList' })

export type VcenterClientList = z.infer<typeof VcenterClientListSchema>

export const DescribeVcenterClientsResponseSchema = z
  .object({
    items: z
      .intersection(
        VcenterClientListSchema,
        z.any().meta({ description: 'List of items returned by DescribeVcenterClients.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({ description: 'Next pagination token returned from DescribeVcenterClients.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeVcenterClientsResponse' })

export type DescribeVcenterClientsResponse = z.infer<typeof DescribeVcenterClientsResponseSchema>

export const DisassociateApplicationsResponseSchema = z
  .object({})
  .meta({ ref: 'DisassociateApplicationsResponse' })

export type DisassociateApplicationsResponse = z.infer<
  typeof DisassociateApplicationsResponseSchema
>

export const DisassociateSourceServersResponseSchema = z
  .object({})
  .meta({ ref: 'DisassociateSourceServersResponse' })

export type DisassociateSourceServersResponse = z.infer<
  typeof DisassociateSourceServersResponseSchema
>

export const SmallBoundedStringSchema = z
  .string()
  .min(0)
  .max(128)
  .meta({ ref: 'SmallBoundedString' })

export type SmallBoundedString = z.infer<typeof SmallBoundedStringSchema>

export const LaunchConfigurationSchema = z
  .object({
    bootMode: z
      .intersection(
        BootModeSchema,
        z.any().meta({ description: 'Launch configuration boot mode.' }),
      )
      .exactOptional(),
    copyPrivateIp: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Copy Private IP during Launch Configuration.' }),
      )
      .exactOptional(),
    copyTags: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Copy Tags during Launch Configuration.' }),
      )
      .exactOptional(),
    ec2LaunchTemplateID: z
      .intersection(
        BoundedStringSchema,
        z.any().meta({ description: 'Launch configuration EC2 Launch template ID.' }),
      )
      .exactOptional(),
    enableMapAutoTagging: z
      .intersection(BooleanSchema, z.any().meta({ description: 'Enable map auto tagging.' }))
      .exactOptional(),
    launchDisposition: z
      .intersection(
        LaunchDispositionSchema,
        z.any().meta({ description: 'Launch disposition for launch configuration.' }),
      )
      .exactOptional(),
    licensing: z
      .intersection(
        LicensingSchema,
        z.any().meta({ description: 'Launch configuration OS licensing.' }),
      )
      .exactOptional(),
    mapAutoTaggingMpeID: z
      .intersection(TagValueSchema, z.any().meta({ description: 'Map auto tagging MPE ID.' }))
      .exactOptional(),
    name: z
      .intersection(
        SmallBoundedStringSchema,
        z.any().meta({ description: 'Launch configuration name.' }),
      )
      .exactOptional(),
    postLaunchActions: PostLaunchActionsSchema.exactOptional(),
    sourceServerID: z
      .intersection(
        SourceServerIDSchema,
        z.any().meta({ description: 'Launch configuration Source Server ID.' }),
      )
      .exactOptional(),
    targetInstanceTypeRightSizingMethod: z
      .intersection(
        TargetInstanceTypeRightSizingMethodSchema,
        z
          .any()
          .meta({ description: 'Launch configuration Target instance type right sizing method.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'LaunchConfiguration' })

export type LaunchConfiguration = z.infer<typeof LaunchConfigurationSchema>

export const ReplicationConfigurationReplicatedDiskStagingDiskTypeSchema = z
  .enum(['AUTO', 'GP2', 'IO1', 'SC1', 'ST1', 'STANDARD', 'GP3', 'IO2'])
  .meta({ ref: 'ReplicationConfigurationReplicatedDiskStagingDiskType' })

export type ReplicationConfigurationReplicatedDiskStagingDiskType = z.infer<
  typeof ReplicationConfigurationReplicatedDiskStagingDiskTypeSchema
>

export const ReplicationConfigurationReplicatedDiskSchema = z
  .object({
    deviceName: z
      .intersection(
        BoundedStringSchema,
        z.any().meta({ description: 'Replication Configuration replicated disk device name.' }),
      )
      .exactOptional(),
    iops: z
      .intersection(
        PositiveIntegerSchema,
        z.any().meta({ description: 'Replication Configuration replicated disk IOPs.' }),
      )
      .exactOptional(),
    isBootDisk: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Replication Configuration replicated disk boot disk.' }),
      )
      .exactOptional(),
    stagingDiskType: z
      .intersection(
        ReplicationConfigurationReplicatedDiskStagingDiskTypeSchema,
        z
          .any()
          .meta({ description: 'Replication Configuration replicated disk staging disk type.' }),
      )
      .exactOptional(),
    throughput: z
      .intersection(
        PositiveIntegerSchema,
        z.any().meta({ description: 'Replication Configuration replicated disk throughput.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Replication Configuration replicated disk.' })
  .meta({ ref: 'ReplicationConfigurationReplicatedDisk' })

export type ReplicationConfigurationReplicatedDisk = z.infer<
  typeof ReplicationConfigurationReplicatedDiskSchema
>

export const ReplicationConfigurationReplicatedDisksSchema = z
  .array(ReplicationConfigurationReplicatedDiskSchema)
  .min(0)
  .max(60)
  .meta({ ref: 'ReplicationConfigurationReplicatedDisks' })

export type ReplicationConfigurationReplicatedDisks = z.infer<
  typeof ReplicationConfigurationReplicatedDisksSchema
>

export const ReplicationConfigurationSchema = z
  .object({
    associateDefaultSecurityGroup: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Replication Configuration associate default Application Migration Service Security Group.',
          }),
      )
      .exactOptional(),
    bandwidthThrottling: z
      .intersection(
        PositiveIntegerSchema,
        z.any().meta({ description: 'Replication Configuration set bandwidth throttling.' }),
      )
      .exactOptional(),
    createPublicIP: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Replication Configuration create Public IP.' }),
      )
      .exactOptional(),
    dataPlaneRouting: z
      .intersection(
        ReplicationConfigurationDataPlaneRoutingSchema,
        z.any().meta({ description: 'Replication Configuration data plane routing.' }),
      )
      .exactOptional(),
    defaultLargeStagingDiskType: z
      .intersection(
        ReplicationConfigurationDefaultLargeStagingDiskTypeSchema,
        z.any().meta({ description: 'Replication Configuration use default large Staging Disks.' }),
      )
      .exactOptional(),
    ebsEncryption: z
      .intersection(
        ReplicationConfigurationEbsEncryptionSchema,
        z.any().meta({ description: 'Replication Configuration EBS encryption.' }),
      )
      .exactOptional(),
    ebsEncryptionKeyArn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'Replication Configuration EBS encryption key ARN.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        SmallBoundedStringSchema,
        z.any().meta({ description: 'Replication Configuration name.' }),
      )
      .exactOptional(),
    replicatedDisks: z
      .intersection(
        ReplicationConfigurationReplicatedDisksSchema,
        z.any().meta({ description: 'Replication Configuration replicated disks.' }),
      )
      .exactOptional(),
    replicationServerInstanceType: z
      .intersection(
        EC2InstanceTypeSchema,
        z
          .any()
          .meta({ description: 'Replication Configuration Replication Server instance type.' }),
      )
      .exactOptional(),
    replicationServersSecurityGroupsIDs: z
      .intersection(
        ReplicationServersSecurityGroupsIDsSchema,
        z
          .any()
          .meta({
            description: 'Replication Configuration Replication Server Security Group IDs.',
          }),
      )
      .exactOptional(),
    sourceServerID: z
      .intersection(
        SourceServerIDSchema,
        z.any().meta({ description: 'Replication Configuration Source Server ID.' }),
      )
      .exactOptional(),
    stagingAreaSubnetId: z
      .intersection(
        SubnetIDSchema,
        z.any().meta({ description: 'Replication Configuration Staging Area subnet ID.' }),
      )
      .exactOptional(),
    stagingAreaTags: z
      .intersection(
        TagsMapSchema,
        z.any().meta({ description: 'Replication Configuration Staging Area tags.' }),
      )
      .exactOptional(),
    useDedicatedReplicationServer: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'Replication Configuration use Dedicated Replication Server.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ReplicationConfiguration' })

export type ReplicationConfiguration = z.infer<typeof ReplicationConfigurationSchema>

export const InitializeServiceResponseSchema = z
  .object({})
  .meta({ ref: 'InitializeServiceResponse' })

export type InitializeServiceResponse = z.infer<typeof InitializeServiceResponseSchema>

export const ApplicationsListSchema = z.array(ApplicationSchema).meta({ ref: 'ApplicationsList' })

export type ApplicationsList = z.infer<typeof ApplicationsListSchema>

export const ListApplicationsResponseSchema = z
  .object({
    items: z
      .intersection(ApplicationsListSchema, z.any().meta({ description: 'Applications list.' }))
      .exactOptional(),
    nextToken: z
      .intersection(PaginationTokenSchema, z.any().meta({ description: 'Response next token.' }))
      .exactOptional(),
  })
  .meta({ ref: 'ListApplicationsResponse' })

export type ListApplicationsResponse = z.infer<typeof ListApplicationsResponseSchema>

export const ApplicationIDsFilterSchema = z
  .array(ApplicationIDSchema)
  .min(0)
  .max(200)
  .meta({ ref: 'ApplicationIDsFilter' })

export type ApplicationIDsFilter = z.infer<typeof ApplicationIDsFilterSchema>

export const WaveIDsFilterSchema = z
  .array(WaveIDSchema)
  .min(0)
  .max(200)
  .meta({ ref: 'WaveIDsFilter' })

export type WaveIDsFilter = z.infer<typeof WaveIDsFilterSchema>

export const ExportErrorDataSchema = z
  .object({
    rawError: z
      .intersection(
        LargeBoundedStringSchema,
        z.any().meta({ description: 'Export errors data raw error.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Export errors data.' })
  .meta({ ref: 'ExportErrorData' })

export type ExportErrorData = z.infer<typeof ExportErrorDataSchema>

export const ExportTaskErrorSchema = z
  .object({
    errorData: z
      .intersection(ExportErrorDataSchema, z.any().meta({ description: 'Export task error data.' }))
      .exactOptional(),
    errorDateTime: z
      .intersection(
        ISO8601DatetimeStringSchema,
        z.any().meta({ description: 'Export task error datetime.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Export task error.' })
  .meta({ ref: 'ExportTaskError' })

export type ExportTaskError = z.infer<typeof ExportTaskErrorSchema>

export const ExportErrorsSchema = z.array(ExportTaskErrorSchema).meta({ ref: 'ExportErrors' })

export type ExportErrors = z.infer<typeof ExportErrorsSchema>

export const ListExportErrorsResponseSchema = z
  .object({
    items: z
      .intersection(
        ExportErrorsSchema,
        z.any().meta({ description: 'List export errors response items.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z.any().meta({ description: 'List export errors response next token.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'List export errors response.' })
  .meta({ ref: 'ListExportErrorsResponse' })

export type ListExportErrorsResponse = z.infer<typeof ListExportErrorsResponseSchema>

export const ExportIDSchema = z
  .string()
  .regex(/^export-[0-9a-zA-Z]{17}$/)
  .length(24)
  .meta({ ref: 'ExportID' })

export type ExportID = z.infer<typeof ExportIDSchema>

export const FloatSchema = z.float32().meta({ ref: 'Float' })

export type Float = z.infer<typeof FloatSchema>

export const S3BucketNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9.\-_]{1,255}$/)
  .meta({ ref: 'S3BucketName' })

export type S3BucketName = z.infer<typeof S3BucketNameSchema>

export const AccountIDSchema = z
  .string()
  .regex(/[0-9]{12,}/)
  .length(12)
  .meta({ ref: 'AccountID' })

export type AccountID = z.infer<typeof AccountIDSchema>

export const S3KeySchema = z
  .string()
  .regex(/^[^\x00]{1,1020}\.csv$/)
  .meta({ ref: 'S3Key' })

export type S3Key = z.infer<typeof S3KeySchema>

export const ExportStatusSchema = z
  .enum(['PENDING', 'STARTED', 'FAILED', 'SUCCEEDED'])
  .meta({ ref: 'ExportStatus' })

export type ExportStatus = z.infer<typeof ExportStatusSchema>

export const ExportTaskSummarySchema = z
  .object({
    applicationsCount: z
      .intersection(
        PositiveIntegerSchema,
        z.any().meta({ description: 'Export task summary applications count.' }),
      )
      .exactOptional(),
    serversCount: z
      .intersection(
        PositiveIntegerSchema,
        z.any().meta({ description: 'Export task summary servers count.' }),
      )
      .exactOptional(),
    wavesCount: z
      .intersection(
        PositiveIntegerSchema,
        z.any().meta({ description: 'Export task summary waves count.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Export task summary.' })
  .meta({ ref: 'ExportTaskSummary' })

export type ExportTaskSummary = z.infer<typeof ExportTaskSummarySchema>

export const ExportTaskSchema = z
  .object({
    creationDateTime: z
      .intersection(
        ISO8601DatetimeStringSchema,
        z.any().meta({ description: 'Export task creation datetime.' }),
      )
      .exactOptional(),
    endDateTime: z
      .intersection(
        ISO8601DatetimeStringSchema,
        z.any().meta({ description: 'Export task end datetime.' }),
      )
      .exactOptional(),
    exportID: z
      .intersection(ExportIDSchema, z.any().meta({ description: 'Export task id.' }))
      .exactOptional(),
    progressPercentage: z
      .intersection(FloatSchema, z.any().meta({ description: 'Export task progress percentage.' }))
      .exactOptional(),
    s3Bucket: z
      .intersection(S3BucketNameSchema, z.any().meta({ description: 'Export task s3 bucket.' }))
      .exactOptional(),
    s3BucketOwner: z
      .intersection(AccountIDSchema, z.any().meta({ description: 'Export task s3 bucket owner.' }))
      .exactOptional(),
    s3Key: z
      .intersection(S3KeySchema, z.any().meta({ description: 'Export task s3 key.' }))
      .exactOptional(),
    status: z
      .intersection(ExportStatusSchema, z.any().meta({ description: 'Export task status.' }))
      .exactOptional(),
    summary: z
      .intersection(ExportTaskSummarySchema, z.any().meta({ description: 'Export task summary.' }))
      .exactOptional(),
  })
  .meta({ description: 'Export task.' })
  .meta({ ref: 'ExportTask' })

export type ExportTask = z.infer<typeof ExportTaskSchema>

export const ExportsListSchema = z.array(ExportTaskSchema).meta({ ref: 'ExportsList' })

export type ExportsList = z.infer<typeof ExportsListSchema>

export const ListExportsResponseSchema = z
  .object({
    items: z
      .intersection(ExportsListSchema, z.any().meta({ description: 'List export response items.' }))
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z.any().meta({ description: 'List export response next token.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'List export response.' })
  .meta({ ref: 'ListExportsResponse' })

export type ListExportsResponse = z.infer<typeof ListExportsResponseSchema>

export const ListExportsRequestFiltersExportIDsSchema = z
  .array(ExportIDSchema)
  .min(0)
  .max(10)
  .meta({ ref: 'ListExportsRequestFiltersExportIDs' })

export type ListExportsRequestFiltersExportIDs = z.infer<
  typeof ListExportsRequestFiltersExportIDsSchema
>

export const ImportErrorDataSchema = z
  .object({
    applicationID: z
      .intersection(
        ApplicationIDSchema,
        z.any().meta({ description: 'Import error data application ID.' }),
      )
      .exactOptional(),
    ec2LaunchTemplateID: z
      .intersection(
        BoundedStringSchema,
        z.any().meta({ description: 'Import error data ec2 LaunchTemplate ID.' }),
      )
      .exactOptional(),
    rawError: z
      .intersection(
        LargeBoundedStringSchema,
        z.any().meta({ description: 'Import error data raw error.' }),
      )
      .exactOptional(),
    rowNumber: z
      .intersection(
        PositiveIntegerSchema,
        z.any().meta({ description: 'Import error data row number.' }),
      )
      .exactOptional(),
    sourceServerID: z
      .intersection(
        SourceServerIDSchema,
        z.any().meta({ description: 'Import error data source server ID.' }),
      )
      .exactOptional(),
    waveID: z
      .intersection(WaveIDSchema, z.any().meta({ description: 'Import error data wave id.' }))
      .exactOptional(),
  })
  .meta({ description: 'Import error data.' })
  .meta({ ref: 'ImportErrorData' })

export type ImportErrorData = z.infer<typeof ImportErrorDataSchema>

export const ImportErrorTypeSchema = z
  .enum(['VALIDATION_ERROR', 'PROCESSING_ERROR'])
  .meta({ ref: 'ImportErrorType' })

export type ImportErrorType = z.infer<typeof ImportErrorTypeSchema>

export const ImportTaskErrorSchema = z
  .object({
    errorData: z
      .intersection(ImportErrorDataSchema, z.any().meta({ description: 'Import task error data.' }))
      .exactOptional(),
    errorDateTime: z
      .intersection(
        ISO8601DatetimeStringSchema,
        z.any().meta({ description: 'Import task error datetime.' }),
      )
      .exactOptional(),
    errorType: z
      .intersection(ImportErrorTypeSchema, z.any().meta({ description: 'Import task error type.' }))
      .exactOptional(),
  })
  .meta({ description: 'Import task error.' })
  .meta({ ref: 'ImportTaskError' })

export type ImportTaskError = z.infer<typeof ImportTaskErrorSchema>

export const ImportErrorsSchema = z.array(ImportTaskErrorSchema).meta({ ref: 'ImportErrors' })

export type ImportErrors = z.infer<typeof ImportErrorsSchema>

export const ListImportErrorsResponseSchema = z
  .object({
    items: z
      .intersection(
        ImportErrorsSchema,
        z.any().meta({ description: 'List imports errors response items.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z.any().meta({ description: 'List imports errors response next token.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'List imports errors response.' })
  .meta({ ref: 'ListImportErrorsResponse' })

export type ListImportErrorsResponse = z.infer<typeof ListImportErrorsResponseSchema>

export const ImportIDSchema = z
  .string()
  .regex(/^import-[0-9a-zA-Z]{17}$/)
  .length(24)
  .meta({ ref: 'ImportID' })

export type ImportID = z.infer<typeof ImportIDSchema>

export const S3BucketSourceSchema = z
  .object({
    s3Bucket: z.intersection(
      S3BucketNameSchema,
      z.any().meta({ description: 'S3 bucket source s3 bucket.' }),
    ),
    s3BucketOwner: z
      .intersection(
        AccountIDSchema,
        z.any().meta({ description: 'S3 bucket source s3 bucket owner.' }),
      )
      .exactOptional(),
    s3Key: z.intersection(S3KeySchema, z.any().meta({ description: 'S3 bucket source s3 key.' })),
  })
  .meta({ description: 'S3 bucket source.' })
  .meta({ ref: 'S3BucketSource' })

export type S3BucketSource = z.infer<typeof S3BucketSourceSchema>

export const ImportStatusSchema = z
  .enum(['PENDING', 'STARTED', 'FAILED', 'SUCCEEDED'])
  .meta({ ref: 'ImportStatus' })

export type ImportStatus = z.infer<typeof ImportStatusSchema>

export const ImportTaskSummaryApplicationsSchema = z
  .object({
    createdCount: z
      .intersection(
        PositiveIntegerSchema,
        z.any().meta({ description: 'Import task summary applications created count.' }),
      )
      .exactOptional(),
    modifiedCount: z
      .intersection(
        PositiveIntegerSchema,
        z.any().meta({ description: 'Import task summary applications modified count.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Import task summary applications.' })
  .meta({ ref: 'ImportTaskSummaryApplications' })

export type ImportTaskSummaryApplications = z.infer<typeof ImportTaskSummaryApplicationsSchema>

export const ImportTaskSummaryServersSchema = z
  .object({
    createdCount: z
      .intersection(
        PositiveIntegerSchema,
        z.any().meta({ description: 'Import task summary servers created count.' }),
      )
      .exactOptional(),
    modifiedCount: z
      .intersection(
        PositiveIntegerSchema,
        z.any().meta({ description: 'Import task summary servers modified count.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Import task summary servers.' })
  .meta({ ref: 'ImportTaskSummaryServers' })

export type ImportTaskSummaryServers = z.infer<typeof ImportTaskSummaryServersSchema>

export const ImportTaskSummaryWavesSchema = z
  .object({
    createdCount: z
      .intersection(
        PositiveIntegerSchema,
        z.any().meta({ description: 'Import task summery waves created count.' }),
      )
      .exactOptional(),
    modifiedCount: z
      .intersection(
        PositiveIntegerSchema,
        z.any().meta({ description: 'Import task summery waves modified count.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Import task summery waves.' })
  .meta({ ref: 'ImportTaskSummaryWaves' })

export type ImportTaskSummaryWaves = z.infer<typeof ImportTaskSummaryWavesSchema>

export const ImportTaskSummarySchema = z
  .object({
    applications: z
      .intersection(
        ImportTaskSummaryApplicationsSchema,
        z.any().meta({ description: 'Import task summary applications.' }),
      )
      .exactOptional(),
    servers: z
      .intersection(
        ImportTaskSummaryServersSchema,
        z.any().meta({ description: 'Import task summary servers.' }),
      )
      .exactOptional(),
    waves: z
      .intersection(
        ImportTaskSummaryWavesSchema,
        z.any().meta({ description: 'Import task summary waves.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Import task summary.' })
  .meta({ ref: 'ImportTaskSummary' })

export type ImportTaskSummary = z.infer<typeof ImportTaskSummarySchema>

export const ImportTaskSchema = z
  .object({
    creationDateTime: z
      .intersection(
        ISO8601DatetimeStringSchema,
        z.any().meta({ description: 'Import task creation datetime.' }),
      )
      .exactOptional(),
    endDateTime: z
      .intersection(
        ISO8601DatetimeStringSchema,
        z.any().meta({ description: 'Import task end datetime.' }),
      )
      .exactOptional(),
    importID: z
      .intersection(ImportIDSchema, z.any().meta({ description: 'Import task id.' }))
      .exactOptional(),
    progressPercentage: z
      .intersection(FloatSchema, z.any().meta({ description: 'Import task progress percentage.' }))
      .exactOptional(),
    s3BucketSource: z
      .intersection(
        S3BucketSourceSchema,
        z.any().meta({ description: 'Import task s3 bucket source.' }),
      )
      .exactOptional(),
    status: z
      .intersection(ImportStatusSchema, z.any().meta({ description: 'Import task status.' }))
      .exactOptional(),
    summary: z
      .intersection(ImportTaskSummarySchema, z.any().meta({ description: 'Import task summary.' }))
      .exactOptional(),
  })
  .meta({ description: 'Import task.' })
  .meta({ ref: 'ImportTask' })

export type ImportTask = z.infer<typeof ImportTaskSchema>

export const ImportListSchema = z.array(ImportTaskSchema).meta({ ref: 'ImportList' })

export type ImportList = z.infer<typeof ImportListSchema>

export const ListImportsResponseSchema = z
  .object({
    items: z
      .intersection(ImportListSchema, z.any().meta({ description: 'List import response items.' }))
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z.any().meta({ description: 'List import response next token.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'List import response.' })
  .meta({ ref: 'ListImportsResponse' })

export type ListImportsResponse = z.infer<typeof ListImportsResponseSchema>

export const ImportIDsFilterSchema = z
  .array(ImportIDSchema)
  .min(0)
  .max(10)
  .meta({ ref: 'ImportIDsFilter' })

export type ImportIDsFilter = z.infer<typeof ImportIDsFilterSchema>

export const ActionIDSchema = z
  .string()
  .regex(/[0-9a-zA-Z]$/)
  .min(1)
  .max(64)
  .meta({ ref: 'ActionID' })

export type ActionID = z.infer<typeof ActionIDSchema>

export const ActionNameSchema = z
  .string()
  .regex(/^[^\s\x00]( *[^\s\x00])*$/)
  .min(1)
  .max(256)
  .meta({ ref: 'ActionName' })

export type ActionName = z.infer<typeof ActionNameSchema>

export const ActionCategorySchema = z
  .enum([
    'DISASTER_RECOVERY',
    'OPERATING_SYSTEM',
    'LICENSE_AND_SUBSCRIPTION',
    'VALIDATION',
    'OBSERVABILITY',
    'SECURITY',
    'NETWORKING',
    'CONFIGURATION',
    'BACKUP',
    'OTHER',
  ])
  .meta({ ref: 'ActionCategory' })

export type ActionCategory = z.infer<typeof ActionCategorySchema>

export const ActionDescriptionSchema = z
  .string()
  .regex(/^[0-9a-zA-Z ():\/.,'-_#*; ]*$/)
  .min(0)
  .max(256)
  .meta({ ref: 'ActionDescription' })

export type ActionDescription = z.infer<typeof ActionDescriptionSchema>

export const DocumentVersionSchema = z
  .string()
  .regex(/^(\$DEFAULT|\$LATEST|[0-9]+)$/)
  .meta({ ref: 'DocumentVersion' })

export type DocumentVersion = z.infer<typeof DocumentVersionSchema>

export const OrderTypeSchema = z.int().min(1001).max(10000).meta({ ref: 'OrderType' })

export type OrderType = z.infer<typeof OrderTypeSchema>

export const SourceServerActionDocumentSchema = z
  .object({
    actionID: z
      .intersection(
        ActionIDSchema,
        z.any().meta({ description: 'Source server post migration custom action ID.' }),
      )
      .exactOptional(),
    actionName: z
      .intersection(
        ActionNameSchema,
        z.any().meta({ description: 'Source server post migration custom action name.' }),
      )
      .exactOptional(),
    active: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Source server post migration custom action active status.' }),
      )
      .exactOptional(),
    category: z
      .intersection(
        ActionCategorySchema,
        z.any().meta({ description: 'Source server post migration custom action category.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        ActionDescriptionSchema,
        z.any().meta({ description: 'Source server post migration custom action description.' }),
      )
      .exactOptional(),
    documentIdentifier: z
      .intersection(
        BoundedStringSchema,
        z
          .any()
          .meta({ description: 'Source server post migration custom action document identifier.' }),
      )
      .exactOptional(),
    documentVersion: z
      .intersection(
        DocumentVersionSchema,
        z
          .any()
          .meta({ description: 'Source server post migration custom action document version.' }),
      )
      .exactOptional(),
    externalParameters: z
      .intersection(
        SsmDocumentExternalParametersSchema,
        z
          .any()
          .meta({ description: 'Source server post migration custom action external parameters.' }),
      )
      .exactOptional(),
    mustSucceedForCutover: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Source server post migration custom action must succeed for cutover.',
          }),
      )
      .exactOptional(),
    order: z
      .intersection(
        OrderTypeSchema,
        z.any().meta({ description: 'Source server post migration custom action order.' }),
      )
      .exactOptional(),
    parameters: z
      .intersection(
        SsmDocumentParametersSchema,
        z.any().meta({ description: 'Source server post migration custom action parameters.' }),
      )
      .exactOptional(),
    timeoutSeconds: z
      .intersection(
        StrictlyPositiveIntegerSchema,
        z
          .any()
          .meta({ description: 'Source server post migration custom action timeout in seconds.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SourceServerActionDocument' })

export type SourceServerActionDocument = z.infer<typeof SourceServerActionDocumentSchema>

export const SourceServerActionDocumentsSchema = z
  .array(SourceServerActionDocumentSchema)
  .min(0)
  .max(100)
  .meta({ ref: 'SourceServerActionDocuments' })

export type SourceServerActionDocuments = z.infer<typeof SourceServerActionDocumentsSchema>

export const ListSourceServerActionsResponseSchema = z
  .object({
    items: z
      .intersection(
        SourceServerActionDocumentsSchema,
        z.any().meta({ description: 'List of source server post migration custom actions.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'Next token returned when listing source server post migration custom actions.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListSourceServerActionsResponse' })

export type ListSourceServerActionsResponse = z.infer<typeof ListSourceServerActionsResponseSchema>

export const ActionIDsSchema = z.array(ActionIDSchema).min(0).max(100).meta({ ref: 'ActionIDs' })

export type ActionIDs = z.infer<typeof ActionIDsSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
    tags: z
      .intersection(
        TagsMapSchema,
        z.any().meta({ description: 'List tags for resource response.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ThrottlingExceptionSchema = z.any().meta({ ref: 'ThrottlingException' })

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const InternalServerExceptionSchema = z.any().meta({ ref: 'InternalServerException' })

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const OperatingSystemStringSchema = z
  .string()
  .regex(/^(linux|windows)$/)
  .meta({ ref: 'OperatingSystemString' })

export type OperatingSystemString = z.infer<typeof OperatingSystemStringSchema>

export const TemplateActionDocumentSchema = z
  .object({
    actionID: z
      .intersection(
        ActionIDSchema,
        z.any().meta({ description: 'Template post migration custom action ID.' }),
      )
      .exactOptional(),
    actionName: z
      .intersection(
        BoundedStringSchema,
        z.any().meta({ description: 'Template post migration custom action name.' }),
      )
      .exactOptional(),
    active: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Template post migration custom action active status.' }),
      )
      .exactOptional(),
    category: z
      .intersection(
        ActionCategorySchema,
        z.any().meta({ description: 'Template post migration custom action category.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        ActionDescriptionSchema,
        z.any().meta({ description: 'Template post migration custom action description.' }),
      )
      .exactOptional(),
    documentIdentifier: z
      .intersection(
        BoundedStringSchema,
        z.any().meta({ description: 'Template post migration custom action document identifier.' }),
      )
      .exactOptional(),
    documentVersion: z
      .intersection(
        DocumentVersionSchema,
        z.any().meta({ description: 'Template post migration custom action document version.' }),
      )
      .exactOptional(),
    externalParameters: z
      .intersection(
        SsmDocumentExternalParametersSchema,
        z.any().meta({ description: 'Template post migration custom action external parameters.' }),
      )
      .exactOptional(),
    mustSucceedForCutover: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'Template post migration custom action must succeed for cutover.' }),
      )
      .exactOptional(),
    operatingSystem: z
      .intersection(
        OperatingSystemStringSchema,
        z
          .any()
          .meta({
            description:
              'Operating system eligible for this template post migration custom action.',
          }),
      )
      .exactOptional(),
    order: z
      .intersection(
        OrderTypeSchema,
        z.any().meta({ description: 'Template post migration custom action order.' }),
      )
      .exactOptional(),
    parameters: z
      .intersection(
        SsmDocumentParametersSchema,
        z.any().meta({ description: 'Template post migration custom action parameters.' }),
      )
      .exactOptional(),
    timeoutSeconds: z
      .intersection(
        StrictlyPositiveIntegerSchema,
        z.any().meta({ description: 'Template post migration custom action timeout in seconds.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'TemplateActionDocument' })

export type TemplateActionDocument = z.infer<typeof TemplateActionDocumentSchema>

export const TemplateActionDocumentsSchema = z
  .array(TemplateActionDocumentSchema)
  .min(0)
  .max(100)
  .meta({ ref: 'TemplateActionDocuments' })

export type TemplateActionDocuments = z.infer<typeof TemplateActionDocumentsSchema>

export const ListTemplateActionsResponseSchema = z
  .object({
    items: z
      .intersection(
        TemplateActionDocumentsSchema,
        z.any().meta({ description: 'List of template post migration custom actions.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description: 'Next token returned when listing template post migration custom actions.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTemplateActionsResponse' })

export type ListTemplateActionsResponse = z.infer<typeof ListTemplateActionsResponseSchema>

export const WavesListSchema = z.array(WaveSchema).meta({ ref: 'WavesList' })

export type WavesList = z.infer<typeof WavesListSchema>

export const ListWavesResponseSchema = z
  .object({
    items: z
      .intersection(WavesListSchema, z.any().meta({ description: 'Waves list.' }))
      .exactOptional(),
    nextToken: z
      .intersection(PaginationTokenSchema, z.any().meta({ description: 'Response next token.' }))
      .exactOptional(),
  })
  .meta({ ref: 'ListWavesResponse' })

export type ListWavesResponse = z.infer<typeof ListWavesResponseSchema>

export const RemoveSourceServerActionResponseSchema = z
  .object({})
  .meta({ ref: 'RemoveSourceServerActionResponse' })

export type RemoveSourceServerActionResponse = z.infer<
  typeof RemoveSourceServerActionResponseSchema
>

export const RemoveTemplateActionResponseSchema = z
  .object({})
  .meta({ ref: 'RemoveTemplateActionResponse' })

export type RemoveTemplateActionResponse = z.infer<typeof RemoveTemplateActionResponseSchema>

export const StartCutoverResponseSchema = z
  .object({
    job: z
      .intersection(JobSchema, z.any().meta({ description: 'Start Cutover Job response.' }))
      .exactOptional(),
  })
  .meta({ ref: 'StartCutoverResponse' })

export type StartCutoverResponse = z.infer<typeof StartCutoverResponseSchema>

export const StartExportResponseSchema = z
  .object({
    exportTask: z
      .intersection(
        ExportTaskSchema,
        z.any().meta({ description: 'Start export response export task.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Start export response.' })
  .meta({ ref: 'StartExportResponse' })

export type StartExportResponse = z.infer<typeof StartExportResponseSchema>

export const StartImportResponseSchema = z
  .object({
    importTask: z
      .intersection(
        ImportTaskSchema,
        z.any().meta({ description: 'Start import response import task.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Start import response.' })
  .meta({ ref: 'StartImportResponse' })

export type StartImportResponse = z.infer<typeof StartImportResponseSchema>

export const StartTestResponseSchema = z
  .object({
    job: z
      .intersection(JobSchema, z.any().meta({ description: 'Start Test Job response.' }))
      .exactOptional(),
  })
  .meta({ ref: 'StartTestResponse' })

export type StartTestResponse = z.infer<typeof StartTestResponseSchema>

export const TerminateTargetInstancesResponseSchema = z
  .object({
    job: z
      .intersection(
        JobSchema,
        z.any().meta({ description: 'Terminate Target instance Job response.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'TerminateTargetInstancesResponse' })

export type TerminateTargetInstancesResponse = z.infer<
  typeof TerminateTargetInstancesResponseSchema
>

export const TagKeySchema = z.string().min(0).max(256).meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const ApplicationIDsSchema = z
  .array(ApplicationIDSchema)
  .min(1)
  .max(50)
  .meta({ ref: 'ApplicationIDs' })

export type ApplicationIDs = z.infer<typeof ApplicationIDsSchema>

export const ArchiveApplicationRequestSchema = z
  .object({
    applicationID: z.intersection(
      ApplicationIDSchema,
      z.any().meta({ description: 'Application ID.' }),
    ),
  })
  .meta({ ref: 'ArchiveApplicationRequest' })

export type ArchiveApplicationRequest = z.infer<typeof ArchiveApplicationRequestSchema>

export const ArchiveWaveRequestSchema = z
  .object({ waveID: z.intersection(WaveIDSchema, z.any().meta({ description: 'Wave ID.' })) })
  .meta({ ref: 'ArchiveWaveRequest' })

export type ArchiveWaveRequest = z.infer<typeof ArchiveWaveRequestSchema>

export const AssociateApplicationsRequestSchema = z
  .object({
    applicationIDs: z.intersection(
      ApplicationIDsSchema,
      z.any().meta({ description: 'Application IDs list.' }),
    ),
    waveID: z.intersection(WaveIDSchema, z.any().meta({ description: 'Wave ID.' })),
  })
  .meta({ ref: 'AssociateApplicationsRequest' })

export type AssociateApplicationsRequest = z.infer<typeof AssociateApplicationsRequestSchema>

export const AssociateSourceServersRequestSourceServerIDsSchema = z
  .array(SourceServerIDSchema)
  .min(1)
  .max(50)
  .meta({ ref: 'AssociateSourceServersRequestSourceServerIDs' })

export type AssociateSourceServersRequestSourceServerIDs = z.infer<
  typeof AssociateSourceServersRequestSourceServerIDsSchema
>

export const AssociateSourceServersRequestSchema = z
  .object({
    applicationID: z.intersection(
      ApplicationIDSchema,
      z.any().meta({ description: 'Application ID.' }),
    ),
    sourceServerIDs: z.intersection(
      AssociateSourceServersRequestSourceServerIDsSchema,
      z.any().meta({ description: 'Source server IDs list.' }),
    ),
  })
  .meta({ ref: 'AssociateSourceServersRequest' })

export type AssociateSourceServersRequest = z.infer<typeof AssociateSourceServersRequestSchema>

export const ChangeServerLifeCycleStateSourceServerLifecycleSchema = z
  .object({
    state: z.intersection(
      ChangeServerLifeCycleStateSourceServerLifecycleStateSchema,
      z
        .any()
        .meta({
          description: 'The request to change the source server migration lifecycle state.',
        }),
    ),
  })
  .meta({ description: 'The request to change the source server migration lifecycle state.' })
  .meta({ ref: 'ChangeServerLifeCycleStateSourceServerLifecycle' })

export type ChangeServerLifeCycleStateSourceServerLifecycle = z.infer<
  typeof ChangeServerLifeCycleStateSourceServerLifecycleSchema
>

export const ChangeServerLifeCycleStateRequestSchema = z
  .object({
    lifeCycle: z.intersection(
      ChangeServerLifeCycleStateSourceServerLifecycleSchema,
      z
        .any()
        .meta({
          description: 'The request to change the source server migration lifecycle state.',
        }),
    ),
    sourceServerID: z.intersection(
      SourceServerIDSchema,
      z
        .any()
        .meta({
          description:
            'The request to change the source server migration lifecycle state by source server ID.',
        }),
    ),
  })
  .meta({ ref: 'ChangeServerLifeCycleStateRequest' })

export type ChangeServerLifeCycleStateRequest = z.infer<
  typeof ChangeServerLifeCycleStateRequestSchema
>

export const ClientIdempotencyTokenSchema = z
  .string()
  .min(0)
  .max(64)
  .meta({ ref: 'ClientIdempotencyToken' })

export type ClientIdempotencyToken = z.infer<typeof ClientIdempotencyTokenSchema>

export const CreateApplicationRequestSchema = z
  .object({
    description: z
      .intersection(
        ApplicationDescriptionSchema,
        z.any().meta({ description: 'Application description.' }),
      )
      .exactOptional(),
    name: z.intersection(ApplicationNameSchema, z.any().meta({ description: 'Application name.' })),
    tags: z
      .intersection(TagsMapSchema, z.any().meta({ description: 'Application tags.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateApplicationRequest' })

export type CreateApplicationRequest = z.infer<typeof CreateApplicationRequestSchema>

export const CreateLaunchConfigurationTemplateRequestSchema = z
  .object({
    associatePublicIpAddress: z
      .intersection(BooleanSchema, z.any().meta({ description: 'Associate public Ip address.' }))
      .exactOptional(),
    bootMode: z
      .intersection(
        BootModeSchema,
        z.any().meta({ description: 'Launch configuration template boot mode.' }),
      )
      .exactOptional(),
    copyPrivateIp: z
      .intersection(BooleanSchema, z.any().meta({ description: 'Copy private Ip.' }))
      .exactOptional(),
    copyTags: z
      .intersection(BooleanSchema, z.any().meta({ description: 'Copy tags.' }))
      .exactOptional(),
    enableMapAutoTagging: z
      .intersection(BooleanSchema, z.any().meta({ description: 'Enable map auto tagging.' }))
      .exactOptional(),
    largeVolumeConf: z
      .intersection(
        LaunchTemplateDiskConfSchema,
        z.any().meta({ description: 'Large volume config.' }),
      )
      .exactOptional(),
    launchDisposition: z
      .intersection(LaunchDispositionSchema, z.any().meta({ description: 'Launch disposition.' }))
      .exactOptional(),
    licensing: LicensingSchema.exactOptional(),
    mapAutoTaggingMpeID: z
      .intersection(
        TagValueSchema,
        z.any().meta({ description: 'Launch configuration template map auto tagging MPE ID.' }),
      )
      .exactOptional(),
    postLaunchActions: z
      .intersection(
        PostLaunchActionsSchema,
        z.any().meta({ description: 'Launch configuration template post launch actions.' }),
      )
      .exactOptional(),
    smallVolumeConf: z
      .intersection(
        LaunchTemplateDiskConfSchema,
        z.any().meta({ description: 'Small volume config.' }),
      )
      .exactOptional(),
    smallVolumeMaxSize: z
      .intersection(
        PositiveIntegerSchema,
        z.any().meta({ description: 'Small volume maximum size.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagsMapSchema,
        z
          .any()
          .meta({
            description:
              'Request to associate tags during creation of a Launch Configuration Template.',
          }),
      )
      .exactOptional(),
    targetInstanceTypeRightSizingMethod: z
      .intersection(
        TargetInstanceTypeRightSizingMethodSchema,
        z.any().meta({ description: 'Target instance type right-sizing method.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateLaunchConfigurationTemplateRequest' })

export type CreateLaunchConfigurationTemplateRequest = z.infer<
  typeof CreateLaunchConfigurationTemplateRequestSchema
>

export const CreateReplicationConfigurationTemplateRequestSchema = z
  .object({
    associateDefaultSecurityGroup: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Request to associate the default Application Migration Service Security group with the Replication Settings template.',
        }),
    ),
    bandwidthThrottling: z.intersection(
      PositiveIntegerSchema,
      z
        .any()
        .meta({
          description:
            'Request to configure bandwidth throttling during Replication Settings template creation.',
        }),
    ),
    createPublicIP: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description: 'Request to create Public IP during Replication Settings template creation.',
        }),
    ),
    dataPlaneRouting: z.intersection(
      ReplicationConfigurationDataPlaneRoutingSchema,
      z
        .any()
        .meta({
          description:
            'Request to configure data plane routing during Replication Settings template creation.',
        }),
    ),
    defaultLargeStagingDiskType: z.intersection(
      ReplicationConfigurationDefaultLargeStagingDiskTypeSchema,
      z
        .any()
        .meta({
          description:
            'Request to configure the default large staging disk EBS volume type during Replication Settings template creation.',
        }),
    ),
    ebsEncryption: z.intersection(
      ReplicationConfigurationEbsEncryptionSchema,
      z
        .any()
        .meta({
          description:
            'Request to configure EBS encryption during Replication Settings template creation.',
        }),
    ),
    ebsEncryptionKeyArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'Request to configure an EBS encryption key during Replication Settings template creation.',
          }),
      )
      .exactOptional(),
    replicationServerInstanceType: z.intersection(
      EC2InstanceTypeSchema,
      z
        .any()
        .meta({
          description:
            'Request to configure the Replication Server instance type during Replication Settings template creation.',
        }),
    ),
    replicationServersSecurityGroupsIDs: z.intersection(
      ReplicationServersSecurityGroupsIDsSchema,
      z
        .any()
        .meta({
          description:
            'Request to configure the Replication Server Security group ID during Replication Settings template creation.',
        }),
    ),
    stagingAreaSubnetId: z.intersection(
      SubnetIDSchema,
      z
        .any()
        .meta({
          description:
            'Request to configure the Staging Area subnet ID during Replication Settings template creation.',
        }),
    ),
    stagingAreaTags: z.intersection(
      TagsMapSchema,
      z
        .any()
        .meta({
          description:
            'Request to configure Staging Area tags during Replication Settings template creation.',
        }),
    ),
    tags: z
      .intersection(
        TagsMapSchema,
        z
          .any()
          .meta({
            description: 'Request to configure tags during Replication Settings template creation.',
          }),
      )
      .exactOptional(),
    useDedicatedReplicationServer: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Request to use Dedicated Replication Servers during Replication Settings template creation.',
        }),
    ),
  })
  .meta({ ref: 'CreateReplicationConfigurationTemplateRequest' })

export type CreateReplicationConfigurationTemplateRequest = z.infer<
  typeof CreateReplicationConfigurationTemplateRequestSchema
>

export const CreateWaveRequestSchema = z
  .object({
    description: z
      .intersection(WaveDescriptionSchema, z.any().meta({ description: 'Wave description.' }))
      .exactOptional(),
    name: z.intersection(WaveNameSchema, z.any().meta({ description: 'Wave name.' })),
    tags: z
      .intersection(TagsMapSchema, z.any().meta({ description: 'Wave tags.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateWaveRequest' })

export type CreateWaveRequest = z.infer<typeof CreateWaveRequestSchema>

export const DeleteApplicationRequestSchema = z
  .object({
    applicationID: z.intersection(
      ApplicationIDSchema,
      z.any().meta({ description: 'Application ID.' }),
    ),
  })
  .meta({ ref: 'DeleteApplicationRequest' })

export type DeleteApplicationRequest = z.infer<typeof DeleteApplicationRequestSchema>

export const DeleteJobRequestSchema = z
  .object({
    jobID: z.intersection(
      JobIDSchema,
      z.any().meta({ description: 'Request to delete Job from service by Job ID.' }),
    ),
  })
  .meta({ ref: 'DeleteJobRequest' })

export type DeleteJobRequest = z.infer<typeof DeleteJobRequestSchema>

export const DeleteLaunchConfigurationTemplateRequestSchema = z
  .object({
    launchConfigurationTemplateID: z.intersection(
      LaunchConfigurationTemplateIDSchema,
      z.any().meta({ description: 'ID of resource to be deleted.' }),
    ),
  })
  .meta({ ref: 'DeleteLaunchConfigurationTemplateRequest' })

export type DeleteLaunchConfigurationTemplateRequest = z.infer<
  typeof DeleteLaunchConfigurationTemplateRequestSchema
>

export const DeleteReplicationConfigurationTemplateRequestSchema = z
  .object({
    replicationConfigurationTemplateID: z.intersection(
      ReplicationConfigurationTemplateIDSchema,
      z
        .any()
        .meta({
          description:
            'Request to delete Replication Configuration Template from service by Replication Configuration Template ID.',
        }),
    ),
  })
  .meta({ ref: 'DeleteReplicationConfigurationTemplateRequest' })

export type DeleteReplicationConfigurationTemplateRequest = z.infer<
  typeof DeleteReplicationConfigurationTemplateRequestSchema
>

export const DeleteSourceServerRequestSchema = z
  .object({
    sourceServerID: z.intersection(
      SourceServerIDSchema,
      z.any().meta({ description: 'Request to delete Source Server from service by Server ID.' }),
    ),
  })
  .meta({ ref: 'DeleteSourceServerRequest' })

export type DeleteSourceServerRequest = z.infer<typeof DeleteSourceServerRequestSchema>

export const DeleteVcenterClientRequestSchema = z
  .object({
    vcenterClientID: z.intersection(
      VcenterClientIDSchema,
      z.any().meta({ description: 'ID of resource to be deleted.' }),
    ),
  })
  .meta({ ref: 'DeleteVcenterClientRequest' })

export type DeleteVcenterClientRequest = z.infer<typeof DeleteVcenterClientRequestSchema>

export const DeleteWaveRequestSchema = z
  .object({ waveID: z.intersection(WaveIDSchema, z.any().meta({ description: 'Wave ID.' })) })
  .meta({ ref: 'DeleteWaveRequest' })

export type DeleteWaveRequest = z.infer<typeof DeleteWaveRequestSchema>

export const MaxResultsTypeSchema = z.int().min(1).max(1000).meta({ ref: 'MaxResultsType' })

export type MaxResultsType = z.infer<typeof MaxResultsTypeSchema>

export const DescribeJobLogItemsRequestSchema = z
  .object({
    jobID: z.intersection(
      JobIDSchema,
      z.any().meta({ description: 'Request to describe Job log job ID.' }),
    ),
    maxResults: z
      .intersection(
        MaxResultsTypeSchema,
        z.any().meta({ description: 'Request to describe Job log item maximum results.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z.any().meta({ description: 'Request to describe Job log next token.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeJobLogItemsRequest' })

export type DescribeJobLogItemsRequest = z.infer<typeof DescribeJobLogItemsRequestSchema>

export const DescribeJobsRequestFiltersSchema = z
  .object({
    fromDate: z
      .intersection(
        ISO8601DatetimeStringSchema,
        z.any().meta({ description: 'Request to describe Job log filters by date.' }),
      )
      .exactOptional(),
    jobIDs: z
      .intersection(
        DescribeJobsRequestFiltersJobIDsSchema,
        z.any().meta({ description: 'Request to describe Job log filters by job ID.' }),
      )
      .exactOptional(),
    toDate: z
      .intersection(
        ISO8601DatetimeStringSchema,
        z.any().meta({ description: 'Request to describe job log items by last date.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Request to describe Job log filters.' })
  .meta({ ref: 'DescribeJobsRequestFilters' })

export type DescribeJobsRequestFilters = z.infer<typeof DescribeJobsRequestFiltersSchema>

export const DescribeJobsRequestSchema = z
  .object({
    filters: z
      .intersection(
        DescribeJobsRequestFiltersSchema,
        z.any().meta({ description: 'Request to describe Job log filters.' }),
      )
      .exactOptional(),
    maxResults: z
      .intersection(
        MaxResultsTypeSchema,
        z.any().meta({ description: 'Request to describe job log items by max results.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z.any().meta({ description: 'Request to describe job log items by next token.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeJobsRequest' })

export type DescribeJobsRequest = z.infer<typeof DescribeJobsRequestSchema>

export const LaunchConfigurationTemplateIDsSchema = z
  .array(LaunchConfigurationTemplateIDSchema)
  .min(0)
  .max(200)
  .meta({ ref: 'LaunchConfigurationTemplateIDs' })

export type LaunchConfigurationTemplateIDs = z.infer<typeof LaunchConfigurationTemplateIDsSchema>

export const DescribeLaunchConfigurationTemplatesRequestSchema = z
  .object({
    launchConfigurationTemplateIDs: z
      .intersection(
        LaunchConfigurationTemplateIDsSchema,
        z
          .any()
          .meta({
            description:
              'Request to filter Launch Configuration Templates list by Launch Configuration Template ID.',
          }),
      )
      .exactOptional(),
    maxResults: z
      .intersection(
        MaxResultsTypeSchema,
        z
          .any()
          .meta({
            description: 'Maximum results to be returned in DescribeLaunchConfigurationTemplates.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'Next pagination token returned from DescribeLaunchConfigurationTemplates.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeLaunchConfigurationTemplatesRequest' })

export type DescribeLaunchConfigurationTemplatesRequest = z.infer<
  typeof DescribeLaunchConfigurationTemplatesRequestSchema
>

export const ReplicationConfigurationTemplateIDsSchema = z
  .array(ReplicationConfigurationTemplateIDSchema)
  .min(0)
  .max(200)
  .meta({ ref: 'ReplicationConfigurationTemplateIDs' })

export type ReplicationConfigurationTemplateIDs = z.infer<
  typeof ReplicationConfigurationTemplateIDsSchema
>

export const DescribeReplicationConfigurationTemplatesRequestSchema = z
  .object({
    maxResults: z
      .intersection(
        MaxResultsTypeSchema,
        z
          .any()
          .meta({
            description: 'Request to describe Replication Configuration template by max results.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description: 'Request to describe Replication Configuration template by next token.',
          }),
      )
      .exactOptional(),
    replicationConfigurationTemplateIDs: z
      .intersection(
        ReplicationConfigurationTemplateIDsSchema,
        z
          .any()
          .meta({
            description: 'Request to describe Replication Configuration template by template IDs.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeReplicationConfigurationTemplatesRequest' })

export type DescribeReplicationConfigurationTemplatesRequest = z.infer<
  typeof DescribeReplicationConfigurationTemplatesRequestSchema
>

export const DescribeSourceServersRequestFiltersSchema = z
  .object({
    applicationIDs: z
      .intersection(
        DescribeSourceServersRequestApplicationIDsSchema,
        z.any().meta({ description: 'Request to filter Source Servers list by application IDs.' }),
      )
      .exactOptional(),
    isArchived: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Request to filter Source Servers list by archived.' }),
      )
      .exactOptional(),
    lifeCycleStates: z
      .intersection(
        LifeCycleStatesSchema,
        z
          .any()
          .meta({ description: 'Request to filter Source Servers list by life cycle states.' }),
      )
      .exactOptional(),
    replicationTypes: z
      .intersection(
        ReplicationTypesSchema,
        z.any().meta({ description: 'Request to filter Source Servers list by replication type.' }),
      )
      .exactOptional(),
    sourceServerIDs: z
      .intersection(
        DescribeSourceServersRequestFiltersIDsSchema,
        z.any().meta({ description: 'Request to filter Source Servers list by Source Server ID.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Request to filter Source Servers list.' })
  .meta({ ref: 'DescribeSourceServersRequestFilters' })

export type DescribeSourceServersRequestFilters = z.infer<
  typeof DescribeSourceServersRequestFiltersSchema
>

export const DescribeSourceServersRequestSchema = z
  .object({
    filters: z
      .intersection(
        DescribeSourceServersRequestFiltersSchema,
        z.any().meta({ description: 'Request to filter Source Servers list.' }),
      )
      .exactOptional(),
    maxResults: z
      .intersection(
        MaxResultsTypeSchema,
        z.any().meta({ description: 'Request to filter Source Servers list by maximum results.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z.any().meta({ description: 'Request to filter Source Servers list by next token.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeSourceServersRequest' })

export type DescribeSourceServersRequest = z.infer<typeof DescribeSourceServersRequestSchema>

export const DescribeVcenterClientsRequestSchema = z
  .object({})
  .meta({ ref: 'DescribeVcenterClientsRequest' })

export type DescribeVcenterClientsRequest = z.infer<typeof DescribeVcenterClientsRequestSchema>

export const DisassociateApplicationsRequestSchema = z
  .object({
    applicationIDs: z.intersection(
      ApplicationIDsSchema,
      z.any().meta({ description: 'Application IDs list.' }),
    ),
    waveID: z.intersection(WaveIDSchema, z.any().meta({ description: 'Wave ID.' })),
  })
  .meta({ ref: 'DisassociateApplicationsRequest' })

export type DisassociateApplicationsRequest = z.infer<typeof DisassociateApplicationsRequestSchema>

export const DisassociateSourceServersRequestSourceServerIDsSchema = z
  .array(SourceServerIDSchema)
  .min(1)
  .max(50)
  .meta({ ref: 'DisassociateSourceServersRequestSourceServerIDs' })

export type DisassociateSourceServersRequestSourceServerIDs = z.infer<
  typeof DisassociateSourceServersRequestSourceServerIDsSchema
>

export const DisassociateSourceServersRequestSchema = z
  .object({
    applicationID: z.intersection(
      ApplicationIDSchema,
      z.any().meta({ description: 'Application ID.' }),
    ),
    sourceServerIDs: z.intersection(
      DisassociateSourceServersRequestSourceServerIDsSchema,
      z.any().meta({ description: 'Source server IDs list.' }),
    ),
  })
  .meta({ ref: 'DisassociateSourceServersRequest' })

export type DisassociateSourceServersRequest = z.infer<
  typeof DisassociateSourceServersRequestSchema
>

export const DisconnectFromServiceRequestSchema = z
  .object({
    sourceServerID: z.intersection(
      SourceServerIDSchema,
      z
        .any()
        .meta({ description: 'Request to disconnect Source Server from service by Server ID.' }),
    ),
  })
  .meta({ ref: 'DisconnectFromServiceRequest' })

export type DisconnectFromServiceRequest = z.infer<typeof DisconnectFromServiceRequestSchema>

export const FinalizeCutoverRequestSchema = z
  .object({
    sourceServerID: z.intersection(
      SourceServerIDSchema,
      z.any().meta({ description: 'Request to finalize Cutover by Source Server ID.' }),
    ),
  })
  .meta({ ref: 'FinalizeCutoverRequest' })

export type FinalizeCutoverRequest = z.infer<typeof FinalizeCutoverRequestSchema>

export const GetLaunchConfigurationRequestSchema = z
  .object({
    sourceServerID: z.intersection(
      SourceServerIDSchema,
      z
        .any()
        .meta({
          description: 'Request to get Launch Configuration information by Source Server ID.',
        }),
    ),
  })
  .meta({ ref: 'GetLaunchConfigurationRequest' })

export type GetLaunchConfigurationRequest = z.infer<typeof GetLaunchConfigurationRequestSchema>

export const GetReplicationConfigurationRequestSchema = z
  .object({
    sourceServerID: z.intersection(
      SourceServerIDSchema,
      z
        .any()
        .meta({ description: 'Request to get Replication Configuration by Source Server ID.' }),
    ),
  })
  .meta({ ref: 'GetReplicationConfigurationRequest' })

export type GetReplicationConfigurationRequest = z.infer<
  typeof GetReplicationConfigurationRequestSchema
>

export const InitializeServiceRequestSchema = z.object({}).meta({ ref: 'InitializeServiceRequest' })

export type InitializeServiceRequest = z.infer<typeof InitializeServiceRequestSchema>

export const ListApplicationsRequestFiltersSchema = z
  .object({
    applicationIDs: z
      .intersection(
        ApplicationIDsFilterSchema,
        z.any().meta({ description: 'Filter applications list by application ID.' }),
      )
      .exactOptional(),
    isArchived: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Filter applications list by archival status.' }),
      )
      .exactOptional(),
    waveIDs: z
      .intersection(
        WaveIDsFilterSchema,
        z.any().meta({ description: 'Filter applications list by wave ID.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Applications list filters.' })
  .meta({ ref: 'ListApplicationsRequestFilters' })

export type ListApplicationsRequestFilters = z.infer<typeof ListApplicationsRequestFiltersSchema>

export const ListApplicationsRequestSchema = z
  .object({
    filters: z
      .intersection(
        ListApplicationsRequestFiltersSchema,
        z.any().meta({ description: 'Applications list filters.' }),
      )
      .exactOptional(),
    maxResults: z
      .intersection(
        MaxResultsTypeSchema,
        z.any().meta({ description: 'Maximum results to return when listing applications.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(PaginationTokenSchema, z.any().meta({ description: 'Request next token.' }))
      .exactOptional(),
  })
  .meta({ ref: 'ListApplicationsRequest' })

export type ListApplicationsRequest = z.infer<typeof ListApplicationsRequestSchema>

export const ListExportErrorsRequestSchema = z
  .object({
    exportID: z.intersection(
      ExportIDSchema,
      z.any().meta({ description: 'List export errors request export id.' }),
    ),
    maxResults: z
      .intersection(
        MaxResultsTypeSchema,
        z.any().meta({ description: 'List export errors request max results.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z.any().meta({ description: 'List export errors request next token.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'List export errors request.' })
  .meta({ ref: 'ListExportErrorsRequest' })

export type ListExportErrorsRequest = z.infer<typeof ListExportErrorsRequestSchema>

export const ListExportsRequestFiltersSchema = z
  .object({
    exportIDs: z
      .intersection(
        ListExportsRequestFiltersExportIDsSchema,
        z.any().meta({ description: 'List exports request filters export ids.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'List exports request filters.' })
  .meta({ ref: 'ListExportsRequestFilters' })

export type ListExportsRequestFilters = z.infer<typeof ListExportsRequestFiltersSchema>

export const ListExportsRequestSchema = z
  .object({
    filters: ListExportsRequestFiltersSchema.exactOptional(),
    maxResults: z
      .intersection(
        MaxResultsTypeSchema,
        z.any().meta({ description: 'List export request max results.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z.any().meta({ description: 'List export request next token.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'List export request.' })
  .meta({ ref: 'ListExportsRequest' })

export type ListExportsRequest = z.infer<typeof ListExportsRequestSchema>

export const ListImportErrorsRequestSchema = z
  .object({
    importID: z.intersection(
      ImportIDSchema,
      z.any().meta({ description: 'List import errors request import id.' }),
    ),
    maxResults: z
      .intersection(
        MaxResultsTypeSchema,
        z.any().meta({ description: 'List import errors request max results.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z.any().meta({ description: 'List import errors request next token.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'List import errors request.' })
  .meta({ ref: 'ListImportErrorsRequest' })

export type ListImportErrorsRequest = z.infer<typeof ListImportErrorsRequestSchema>

export const ListImportsRequestFiltersSchema = z
  .object({
    importIDs: z
      .intersection(
        ImportIDsFilterSchema,
        z.any().meta({ description: 'List imports request filters import IDs.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'List imports request filters.' })
  .meta({ ref: 'ListImportsRequestFilters' })

export type ListImportsRequestFilters = z.infer<typeof ListImportsRequestFiltersSchema>

export const ListImportsRequestSchema = z
  .object({
    filters: z
      .intersection(
        ListImportsRequestFiltersSchema,
        z.any().meta({ description: 'List imports request filters.' }),
      )
      .exactOptional(),
    maxResults: z
      .intersection(
        MaxResultsTypeSchema,
        z.any().meta({ description: 'List imports request max results.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z.any().meta({ description: 'List imports request next token.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'List imports request.' })
  .meta({ ref: 'ListImportsRequest' })

export type ListImportsRequest = z.infer<typeof ListImportsRequestSchema>

export const SourceServerActionsRequestFiltersSchema = z
  .object({
    actionIDs: z
      .intersection(
        ActionIDsSchema,
        z
          .any()
          .meta({
            description: 'Action IDs to filter source server post migration custom actions by.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Source server post migration custom action filters.' })
  .meta({ ref: 'SourceServerActionsRequestFilters' })

export type SourceServerActionsRequestFilters = z.infer<
  typeof SourceServerActionsRequestFiltersSchema
>

export const ListSourceServerActionsRequestSchema = z
  .object({
    filters: z
      .intersection(
        SourceServerActionsRequestFiltersSchema,
        z
          .any()
          .meta({
            description:
              'Filters to apply when listing source server post migration custom actions.',
          }),
      )
      .exactOptional(),
    maxResults: z
      .intersection(
        MaxResultsTypeSchema,
        z
          .any()
          .meta({
            description:
              'Maximum amount of items to return when listing source server post migration custom actions.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'Next token to use when listing source server post migration custom actions.',
          }),
      )
      .exactOptional(),
    sourceServerID: z.intersection(
      SourceServerIDSchema,
      z.any().meta({ description: 'Source server ID.' }),
    ),
  })
  .meta({ ref: 'ListSourceServerActionsRequest' })

export type ListSourceServerActionsRequest = z.infer<typeof ListSourceServerActionsRequestSchema>

export const ListTagsForResourceRequestSchema = z
  .object({})
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const TemplateActionsRequestFiltersSchema = z
  .object({
    actionIDs: z
      .intersection(
        ActionIDsSchema,
        z
          .any()
          .meta({ description: 'Action IDs to filter template post migration custom actions by.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Template post migration custom action filters.' })
  .meta({ ref: 'TemplateActionsRequestFilters' })

export type TemplateActionsRequestFilters = z.infer<typeof TemplateActionsRequestFiltersSchema>

export const ListTemplateActionsRequestSchema = z
  .object({
    filters: z
      .intersection(
        TemplateActionsRequestFiltersSchema,
        z
          .any()
          .meta({
            description: 'Filters to apply when listing template post migration custom actions.',
          }),
      )
      .exactOptional(),
    launchConfigurationTemplateID: z.intersection(
      LaunchConfigurationTemplateIDSchema,
      z.any().meta({ description: 'Launch configuration template ID.' }),
    ),
    maxResults: z
      .intersection(
        MaxResultsTypeSchema,
        z
          .any()
          .meta({
            description:
              'Maximum amount of items to return when listing template post migration custom actions.',
          }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description: 'Next token to use when listing template post migration custom actions.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTemplateActionsRequest' })

export type ListTemplateActionsRequest = z.infer<typeof ListTemplateActionsRequestSchema>

export const ListWavesRequestFiltersSchema = z
  .object({
    isArchived: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Filter waves list by archival status.' }),
      )
      .exactOptional(),
    waveIDs: z
      .intersection(
        WaveIDsFilterSchema,
        z.any().meta({ description: 'Filter waves list by wave ID.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Waves list filters.' })
  .meta({ ref: 'ListWavesRequestFilters' })

export type ListWavesRequestFilters = z.infer<typeof ListWavesRequestFiltersSchema>

export const ListWavesRequestSchema = z
  .object({
    filters: z
      .intersection(
        ListWavesRequestFiltersSchema,
        z.any().meta({ description: 'Waves list filters.' }),
      )
      .exactOptional(),
    maxResults: z
      .intersection(
        MaxResultsTypeSchema,
        z.any().meta({ description: 'Maximum results to return when listing waves.' }),
      )
      .exactOptional(),
    nextToken: z
      .intersection(PaginationTokenSchema, z.any().meta({ description: 'Request next token.' }))
      .exactOptional(),
  })
  .meta({ ref: 'ListWavesRequest' })

export type ListWavesRequest = z.infer<typeof ListWavesRequestSchema>

export const MarkAsArchivedRequestSchema = z
  .object({
    sourceServerID: z.intersection(
      SourceServerIDSchema,
      z.any().meta({ description: 'Mark as archived by Source Server ID.' }),
    ),
  })
  .meta({ ref: 'MarkAsArchivedRequest' })

export type MarkAsArchivedRequest = z.infer<typeof MarkAsArchivedRequestSchema>

export const PutSourceServerActionRequestSchema = z
  .object({
    actionID: z.intersection(
      ActionIDSchema,
      z.any().meta({ description: 'Source server post migration custom action ID.' }),
    ),
    actionName: z.intersection(
      ActionNameSchema,
      z.any().meta({ description: 'Source server post migration custom action name.' }),
    ),
    active: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Source server post migration custom action active status.' }),
      )
      .exactOptional(),
    category: z
      .intersection(
        ActionCategorySchema,
        z.any().meta({ description: 'Source server post migration custom action category.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        ActionDescriptionSchema,
        z.any().meta({ description: 'Source server post migration custom action description.' }),
      )
      .exactOptional(),
    documentIdentifier: z.intersection(
      BoundedStringSchema,
      z
        .any()
        .meta({ description: 'Source server post migration custom action document identifier.' }),
    ),
    documentVersion: z
      .intersection(
        DocumentVersionSchema,
        z
          .any()
          .meta({ description: 'Source server post migration custom action document version.' }),
      )
      .exactOptional(),
    externalParameters: z
      .intersection(
        SsmDocumentExternalParametersSchema,
        z
          .any()
          .meta({ description: 'Source server post migration custom action external parameters.' }),
      )
      .exactOptional(),
    mustSucceedForCutover: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Source server post migration custom action must succeed for cutover.',
          }),
      )
      .exactOptional(),
    order: z.intersection(
      OrderTypeSchema,
      z.any().meta({ description: 'Source server post migration custom action order.' }),
    ),
    parameters: z
      .intersection(
        SsmDocumentParametersSchema,
        z.any().meta({ description: 'Source server post migration custom action parameters.' }),
      )
      .exactOptional(),
    sourceServerID: z.intersection(
      SourceServerIDSchema,
      z.any().meta({ description: 'Source server ID.' }),
    ),
    timeoutSeconds: z
      .intersection(
        StrictlyPositiveIntegerSchema,
        z
          .any()
          .meta({ description: 'Source server post migration custom action timeout in seconds.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PutSourceServerActionRequest' })

export type PutSourceServerActionRequest = z.infer<typeof PutSourceServerActionRequestSchema>

export const PutTemplateActionRequestSchema = z
  .object({
    actionID: z.intersection(
      ActionIDSchema,
      z.any().meta({ description: 'Template post migration custom action ID.' }),
    ),
    actionName: z.intersection(
      BoundedStringSchema,
      z.any().meta({ description: 'Template post migration custom action name.' }),
    ),
    active: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Template post migration custom action active status.' }),
      )
      .exactOptional(),
    category: z
      .intersection(
        ActionCategorySchema,
        z.any().meta({ description: 'Template post migration custom action category.' }),
      )
      .exactOptional(),
    description: z
      .intersection(
        ActionDescriptionSchema,
        z.any().meta({ description: 'Template post migration custom action description.' }),
      )
      .exactOptional(),
    documentIdentifier: z.intersection(
      BoundedStringSchema,
      z.any().meta({ description: 'Template post migration custom action document identifier.' }),
    ),
    documentVersion: z
      .intersection(
        DocumentVersionSchema,
        z.any().meta({ description: 'Template post migration custom action document version.' }),
      )
      .exactOptional(),
    externalParameters: z
      .intersection(
        SsmDocumentExternalParametersSchema,
        z.any().meta({ description: 'Template post migration custom action external parameters.' }),
      )
      .exactOptional(),
    launchConfigurationTemplateID: z.intersection(
      LaunchConfigurationTemplateIDSchema,
      z.any().meta({ description: 'Launch configuration template ID.' }),
    ),
    mustSucceedForCutover: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'Template post migration custom action must succeed for cutover.' }),
      )
      .exactOptional(),
    operatingSystem: z
      .intersection(
        OperatingSystemStringSchema,
        z
          .any()
          .meta({
            description:
              'Operating system eligible for this template post migration custom action.',
          }),
      )
      .exactOptional(),
    order: z.intersection(
      OrderTypeSchema,
      z.any().meta({ description: 'Template post migration custom action order.' }),
    ),
    parameters: z
      .intersection(
        SsmDocumentParametersSchema,
        z.any().meta({ description: 'Template post migration custom action parameters.' }),
      )
      .exactOptional(),
    timeoutSeconds: z
      .intersection(
        StrictlyPositiveIntegerSchema,
        z.any().meta({ description: 'Template post migration custom action timeout in seconds.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PutTemplateActionRequest' })

export type PutTemplateActionRequest = z.infer<typeof PutTemplateActionRequestSchema>

export const RemoveSourceServerActionRequestSchema = z
  .object({
    actionID: z.intersection(
      ActionIDSchema,
      z.any().meta({ description: 'Source server post migration custom action ID to remove.' }),
    ),
    sourceServerID: z.intersection(
      SourceServerIDSchema,
      z
        .any()
        .meta({ description: 'Source server ID of the post migration custom action to remove.' }),
    ),
  })
  .meta({ ref: 'RemoveSourceServerActionRequest' })

export type RemoveSourceServerActionRequest = z.infer<typeof RemoveSourceServerActionRequestSchema>

export const RemoveTemplateActionRequestSchema = z
  .object({
    actionID: z.intersection(
      ActionIDSchema,
      z.any().meta({ description: 'Template post migration custom action ID to remove.' }),
    ),
    launchConfigurationTemplateID: z.intersection(
      LaunchConfigurationTemplateIDSchema,
      z
        .any()
        .meta({
          description:
            'Launch configuration template ID of the post migration custom action to remove.',
        }),
    ),
  })
  .meta({ ref: 'RemoveTemplateActionRequest' })

export type RemoveTemplateActionRequest = z.infer<typeof RemoveTemplateActionRequestSchema>

export const RetryDataReplicationRequestSchema = z
  .object({
    sourceServerID: z.intersection(
      SourceServerIDSchema,
      z.any().meta({ description: 'Retry data replication for Source Server ID.' }),
    ),
  })
  .meta({ ref: 'RetryDataReplicationRequest' })

export type RetryDataReplicationRequest = z.infer<typeof RetryDataReplicationRequestSchema>

export const SsmDocumentParameterNameSchema = z
  .string()
  .regex(/^([A-Za-z0-9])+$/)
  .min(1)
  .max(1011)
  .meta({ ref: 'SsmDocumentParameterName' })

export type SsmDocumentParameterName = z.infer<typeof SsmDocumentParameterNameSchema>

export const StartCutoverRequestSourceServerIDsSchema = z
  .array(SourceServerIDSchema)
  .min(1)
  .max(200)
  .meta({ ref: 'StartCutoverRequestSourceServerIDs' })

export type StartCutoverRequestSourceServerIDs = z.infer<
  typeof StartCutoverRequestSourceServerIDsSchema
>

export const StartCutoverRequestSchema = z
  .object({
    sourceServerIDs: z.intersection(
      StartCutoverRequestSourceServerIDsSchema,
      z.any().meta({ description: 'Start Cutover by Source Server IDs.' }),
    ),
    tags: z
      .intersection(TagsMapSchema, z.any().meta({ description: 'Start Cutover by Tags.' }))
      .exactOptional(),
  })
  .meta({ ref: 'StartCutoverRequest' })

export type StartCutoverRequest = z.infer<typeof StartCutoverRequestSchema>

export const StartExportRequestSchema = z
  .object({
    s3Bucket: z.intersection(
      S3BucketNameSchema,
      z.any().meta({ description: 'Start export request s3 bucket.' }),
    ),
    s3BucketOwner: z
      .intersection(
        AccountIDSchema,
        z.any().meta({ description: 'Start export request s3 bucket owner.' }),
      )
      .exactOptional(),
    s3Key: z.intersection(
      S3KeySchema,
      z.any().meta({ description: 'Start export request s3key.' }),
    ),
  })
  .meta({ description: 'Start export request.' })
  .meta({ ref: 'StartExportRequest' })

export type StartExportRequest = z.infer<typeof StartExportRequestSchema>

export const StartImportRequestSchema = z
  .object({
    clientToken: z
      .intersection(
        ClientIdempotencyTokenSchema,
        z.any().meta({ description: 'Start import request client token.' }),
      )
      .exactOptional(),
    s3BucketSource: z.intersection(
      S3BucketSourceSchema,
      z.any().meta({ description: 'Start import request s3 bucket source.' }),
    ),
  })
  .meta({ description: 'Start import request.' })
  .meta({ ref: 'StartImportRequest' })

export type StartImportRequest = z.infer<typeof StartImportRequestSchema>

export const StartReplicationRequestSchema = z
  .object({
    sourceServerID: z.intersection(
      SourceServerIDSchema,
      z.any().meta({ description: 'ID of source server on which to start replication.' }),
    ),
  })
  .meta({ ref: 'StartReplicationRequest' })

export type StartReplicationRequest = z.infer<typeof StartReplicationRequestSchema>

export const StartTestRequestSourceServerIDsSchema = z
  .array(SourceServerIDSchema)
  .min(1)
  .max(200)
  .meta({ ref: 'StartTestRequestSourceServerIDs' })

export type StartTestRequestSourceServerIDs = z.infer<typeof StartTestRequestSourceServerIDsSchema>

export const StartTestRequestSchema = z
  .object({
    sourceServerIDs: z.intersection(
      StartTestRequestSourceServerIDsSchema,
      z.any().meta({ description: 'Start Test for Source Server IDs.' }),
    ),
    tags: z
      .intersection(TagsMapSchema, z.any().meta({ description: 'Start Test by Tags.' }))
      .exactOptional(),
  })
  .meta({ ref: 'StartTestRequest' })

export type StartTestRequest = z.infer<typeof StartTestRequestSchema>

export const TagKeysSchema = z.array(TagKeySchema).meta({ ref: 'TagKeys' })

export type TagKeys = z.infer<typeof TagKeysSchema>

export const TagResourceRequestSchema = z
  .object({
    tags: z.intersection(TagsMapSchema, z.any().meta({ description: 'Tag resource by Tags.' })),
  })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const TerminateTargetInstancesRequestSourceServerIDsSchema = z
  .array(SourceServerIDSchema)
  .min(1)
  .max(200)
  .meta({ ref: 'TerminateTargetInstancesRequestSourceServerIDs' })

export type TerminateTargetInstancesRequestSourceServerIDs = z.infer<
  typeof TerminateTargetInstancesRequestSourceServerIDsSchema
>

export const TerminateTargetInstancesRequestSchema = z
  .object({
    sourceServerIDs: z.intersection(
      TerminateTargetInstancesRequestSourceServerIDsSchema,
      z.any().meta({ description: 'Terminate Target instance by Source Server IDs.' }),
    ),
    tags: z
      .intersection(
        TagsMapSchema,
        z.any().meta({ description: 'Terminate Target instance by Tags.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'TerminateTargetInstancesRequest' })

export type TerminateTargetInstancesRequest = z.infer<typeof TerminateTargetInstancesRequestSchema>

export const UnarchiveApplicationRequestSchema = z
  .object({
    applicationID: z.intersection(
      ApplicationIDSchema,
      z.any().meta({ description: 'Application ID.' }),
    ),
  })
  .meta({ ref: 'UnarchiveApplicationRequest' })

export type UnarchiveApplicationRequest = z.infer<typeof UnarchiveApplicationRequestSchema>

export const UnarchiveWaveRequestSchema = z
  .object({ waveID: z.intersection(WaveIDSchema, z.any().meta({ description: 'Wave ID.' })) })
  .meta({ ref: 'UnarchiveWaveRequest' })

export type UnarchiveWaveRequest = z.infer<typeof UnarchiveWaveRequestSchema>

export const UntagResourceRequestSchema = z.object({}).meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateApplicationRequestSchema = z
  .object({
    applicationID: z.intersection(
      ApplicationIDSchema,
      z.any().meta({ description: 'Application ID.' }),
    ),
    description: z
      .intersection(
        ApplicationDescriptionSchema,
        z.any().meta({ description: 'Application description.' }),
      )
      .exactOptional(),
    name: z
      .intersection(ApplicationNameSchema, z.any().meta({ description: 'Application name.' }))
      .exactOptional(),
  })
  .meta({ ref: 'UpdateApplicationRequest' })

export type UpdateApplicationRequest = z.infer<typeof UpdateApplicationRequestSchema>

export const UpdateLaunchConfigurationRequestSchema = z
  .object({
    bootMode: z
      .intersection(
        BootModeSchema,
        z.any().meta({ description: 'Update Launch configuration boot mode request.' }),
      )
      .exactOptional(),
    copyPrivateIp: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Update Launch configuration copy Private IP request.' }),
      )
      .exactOptional(),
    copyTags: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Update Launch configuration copy Tags request.' }),
      )
      .exactOptional(),
    enableMapAutoTagging: z
      .intersection(BooleanSchema, z.any().meta({ description: 'Enable map auto tagging.' }))
      .exactOptional(),
    launchDisposition: z
      .intersection(
        LaunchDispositionSchema,
        z.any().meta({ description: 'Update Launch configuration launch disposition request.' }),
      )
      .exactOptional(),
    licensing: z
      .intersection(
        LicensingSchema,
        z.any().meta({ description: 'Update Launch configuration licensing request.' }),
      )
      .exactOptional(),
    mapAutoTaggingMpeID: z
      .intersection(
        TagValueSchema,
        z.any().meta({ description: 'Launch configuration map auto tagging MPE ID.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        SmallBoundedStringSchema,
        z.any().meta({ description: 'Update Launch configuration name request.' }),
      )
      .exactOptional(),
    postLaunchActions: PostLaunchActionsSchema.exactOptional(),
    sourceServerID: z.intersection(
      SourceServerIDSchema,
      z.any().meta({ description: 'Update Launch configuration by Source Server ID request.' }),
    ),
    targetInstanceTypeRightSizingMethod: z
      .intersection(
        TargetInstanceTypeRightSizingMethodSchema,
        z
          .any()
          .meta({
            description: 'Update Launch configuration Target instance right sizing request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateLaunchConfigurationRequest' })

export type UpdateLaunchConfigurationRequest = z.infer<
  typeof UpdateLaunchConfigurationRequestSchema
>

export const UpdateLaunchConfigurationTemplateRequestSchema = z
  .object({
    associatePublicIpAddress: z
      .intersection(BooleanSchema, z.any().meta({ description: 'Associate public Ip address.' }))
      .exactOptional(),
    bootMode: z
      .intersection(
        BootModeSchema,
        z.any().meta({ description: 'Launch configuration template boot mode.' }),
      )
      .exactOptional(),
    copyPrivateIp: z
      .intersection(BooleanSchema, z.any().meta({ description: 'Copy private Ip.' }))
      .exactOptional(),
    copyTags: z
      .intersection(BooleanSchema, z.any().meta({ description: 'Copy tags.' }))
      .exactOptional(),
    enableMapAutoTagging: z
      .intersection(BooleanSchema, z.any().meta({ description: 'Enable map auto tagging.' }))
      .exactOptional(),
    largeVolumeConf: z
      .intersection(
        LaunchTemplateDiskConfSchema,
        z.any().meta({ description: 'Large volume config.' }),
      )
      .exactOptional(),
    launchConfigurationTemplateID: z.intersection(
      LaunchConfigurationTemplateIDSchema,
      z.any().meta({ description: 'Launch Configuration Template ID.' }),
    ),
    launchDisposition: z
      .intersection(LaunchDispositionSchema, z.any().meta({ description: 'Launch disposition.' }))
      .exactOptional(),
    licensing: LicensingSchema.exactOptional(),
    mapAutoTaggingMpeID: z
      .intersection(
        TagValueSchema,
        z.any().meta({ description: 'Launch configuration template map auto tagging MPE ID.' }),
      )
      .exactOptional(),
    postLaunchActions: z
      .intersection(
        PostLaunchActionsSchema,
        z
          .any()
          .meta({ description: 'Post Launch Action to execute on the Test or Cutover instance.' }),
      )
      .exactOptional(),
    smallVolumeConf: z
      .intersection(
        LaunchTemplateDiskConfSchema,
        z.any().meta({ description: 'Small volume config.' }),
      )
      .exactOptional(),
    smallVolumeMaxSize: z
      .intersection(
        PositiveIntegerSchema,
        z.any().meta({ description: 'Small volume maximum size.' }),
      )
      .exactOptional(),
    targetInstanceTypeRightSizingMethod: z
      .intersection(
        TargetInstanceTypeRightSizingMethodSchema,
        z.any().meta({ description: 'Target instance type right-sizing method.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateLaunchConfigurationTemplateRequest' })

export type UpdateLaunchConfigurationTemplateRequest = z.infer<
  typeof UpdateLaunchConfigurationTemplateRequestSchema
>

export const UpdateReplicationConfigurationRequestSchema = z
  .object({
    associateDefaultSecurityGroup: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Update replication configuration associate default Application Migration Service Security group request.',
          }),
      )
      .exactOptional(),
    bandwidthThrottling: z
      .intersection(
        PositiveIntegerSchema,
        z
          .any()
          .meta({ description: 'Update replication configuration bandwidth throttling request.' }),
      )
      .exactOptional(),
    createPublicIP: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Update replication configuration create Public IP request.' }),
      )
      .exactOptional(),
    dataPlaneRouting: z
      .intersection(
        ReplicationConfigurationDataPlaneRoutingSchema,
        z
          .any()
          .meta({ description: 'Update replication configuration data plane routing request.' }),
      )
      .exactOptional(),
    defaultLargeStagingDiskType: z
      .intersection(
        ReplicationConfigurationDefaultLargeStagingDiskTypeSchema,
        z
          .any()
          .meta({
            description:
              'Update replication configuration use default large Staging Disk type request.',
          }),
      )
      .exactOptional(),
    ebsEncryption: z
      .intersection(
        ReplicationConfigurationEbsEncryptionSchema,
        z.any().meta({ description: 'Update replication configuration EBS encryption request.' }),
      )
      .exactOptional(),
    ebsEncryptionKeyArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description: 'Update replication configuration EBS encryption key ARN request.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        SmallBoundedStringSchema,
        z.any().meta({ description: 'Update replication configuration name request.' }),
      )
      .exactOptional(),
    replicatedDisks: z
      .intersection(
        ReplicationConfigurationReplicatedDisksSchema,
        z.any().meta({ description: 'Update replication configuration replicated disks request.' }),
      )
      .exactOptional(),
    replicationServerInstanceType: z
      .intersection(
        EC2InstanceTypeSchema,
        z
          .any()
          .meta({
            description:
              'Update replication configuration Replication Server instance type request.',
          }),
      )
      .exactOptional(),
    replicationServersSecurityGroupsIDs: z
      .intersection(
        ReplicationServersSecurityGroupsIDsSchema,
        z
          .any()
          .meta({
            description:
              'Update replication configuration Replication Server Security Groups IDs request.',
          }),
      )
      .exactOptional(),
    sourceServerID: z.intersection(
      SourceServerIDSchema,
      z.any().meta({ description: 'Update replication configuration Source Server ID request.' }),
    ),
    stagingAreaSubnetId: z
      .intersection(
        SubnetIDSchema,
        z
          .any()
          .meta({ description: 'Update replication configuration Staging Area subnet request.' }),
      )
      .exactOptional(),
    stagingAreaTags: z
      .intersection(
        TagsMapSchema,
        z
          .any()
          .meta({ description: 'Update replication configuration Staging Area Tags request.' }),
      )
      .exactOptional(),
    useDedicatedReplicationServer: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Update replication configuration use dedicated Replication Server request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateReplicationConfigurationRequest' })

export type UpdateReplicationConfigurationRequest = z.infer<
  typeof UpdateReplicationConfigurationRequestSchema
>

export const UpdateReplicationConfigurationTemplateRequestSchema = z
  .object({
    arn: z
      .intersection(
        ARNSchema,
        z.any().meta({ description: 'Update replication configuration template ARN request.' }),
      )
      .exactOptional(),
    associateDefaultSecurityGroup: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Update replication configuration template associate default Application Migration Service Security group request.',
          }),
      )
      .exactOptional(),
    bandwidthThrottling: z
      .intersection(
        PositiveIntegerSchema,
        z
          .any()
          .meta({
            description: 'Update replication configuration template bandwidth throttling request.',
          }),
      )
      .exactOptional(),
    createPublicIP: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Update replication configuration template create Public IP request.',
          }),
      )
      .exactOptional(),
    dataPlaneRouting: z
      .intersection(
        ReplicationConfigurationDataPlaneRoutingSchema,
        z
          .any()
          .meta({
            description: 'Update replication configuration template data plane routing request.',
          }),
      )
      .exactOptional(),
    defaultLargeStagingDiskType: z
      .intersection(
        ReplicationConfigurationDefaultLargeStagingDiskTypeSchema,
        z
          .any()
          .meta({
            description:
              'Update replication configuration template use default large Staging Disk type request.',
          }),
      )
      .exactOptional(),
    ebsEncryption: z
      .intersection(
        ReplicationConfigurationEbsEncryptionSchema,
        z
          .any()
          .meta({
            description: 'Update replication configuration template EBS encryption request.',
          }),
      )
      .exactOptional(),
    ebsEncryptionKeyArn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'Update replication configuration template EBS encryption key ARN request.',
          }),
      )
      .exactOptional(),
    replicationConfigurationTemplateID: z.intersection(
      ReplicationConfigurationTemplateIDSchema,
      z
        .any()
        .meta({ description: 'Update replication configuration template template ID request.' }),
    ),
    replicationServerInstanceType: z
      .intersection(
        EC2InstanceTypeSchema,
        z
          .any()
          .meta({
            description:
              'Update replication configuration template Replication Server instance type request.',
          }),
      )
      .exactOptional(),
    replicationServersSecurityGroupsIDs: z
      .intersection(
        ReplicationServersSecurityGroupsIDsSchema,
        z
          .any()
          .meta({
            description:
              'Update replication configuration template Replication Server Security groups IDs request.',
          }),
      )
      .exactOptional(),
    stagingAreaSubnetId: z
      .intersection(
        SubnetIDSchema,
        z
          .any()
          .meta({
            description:
              'Update replication configuration template Staging Area subnet ID request.',
          }),
      )
      .exactOptional(),
    stagingAreaTags: z
      .intersection(
        TagsMapSchema,
        z
          .any()
          .meta({
            description: 'Update replication configuration template Staging Area Tags request.',
          }),
      )
      .exactOptional(),
    useDedicatedReplicationServer: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Update replication configuration template use dedicated Replication Server request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateReplicationConfigurationTemplateRequest' })

export type UpdateReplicationConfigurationTemplateRequest = z.infer<
  typeof UpdateReplicationConfigurationTemplateRequestSchema
>

export const UpdateSourceServerReplicationTypeRequestSchema = z
  .object({
    replicationType: z.intersection(
      ReplicationTypeSchema,
      z.any().meta({ description: 'Replication type to which to update source server.' }),
    ),
    sourceServerID: z.intersection(
      SourceServerIDSchema,
      z.any().meta({ description: 'ID of source server on which to update replication type.' }),
    ),
  })
  .meta({ ref: 'UpdateSourceServerReplicationTypeRequest' })

export type UpdateSourceServerReplicationTypeRequest = z.infer<
  typeof UpdateSourceServerReplicationTypeRequestSchema
>

export const UpdateWaveRequestSchema = z
  .object({
    description: z
      .intersection(WaveDescriptionSchema, z.any().meta({ description: 'Wave description.' }))
      .exactOptional(),
    name: z
      .intersection(WaveNameSchema, z.any().meta({ description: 'Wave name.' }))
      .exactOptional(),
    waveID: z.intersection(WaveIDSchema, z.any().meta({ description: 'Wave ID.' })),
  })
  .meta({ ref: 'UpdateWaveRequest' })

export type UpdateWaveRequest = z.infer<typeof UpdateWaveRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
