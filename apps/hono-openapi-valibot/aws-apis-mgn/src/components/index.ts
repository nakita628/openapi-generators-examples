import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ApplicationHealthStatusSchema = v.pipe(
  v.picklist(['HEALTHY', 'LAGGING', 'ERROR']),
  v.metadata({ ref: 'ApplicationHealthStatus' }),
)

export type ApplicationHealthStatus = v.InferOutput<typeof ApplicationHealthStatusSchema>

export const ISO8601DatetimeStringSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^[1-9][0-9]*-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])T([0-1][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9](\.[0-9]+)?Z$/,
    ),
    v.minCodePoints(19),
    v.maxCodePoints(32),
  ),
  v.metadata({ ref: 'ISO8601DatetimeString' }),
)

export type ISO8601DatetimeString = v.InferOutput<typeof ISO8601DatetimeStringSchema>

export const ApplicationProgressStatusSchema = v.pipe(
  v.picklist(['NOT_STARTED', 'IN_PROGRESS', 'COMPLETED']),
  v.metadata({ ref: 'ApplicationProgressStatus' }),
)

export type ApplicationProgressStatus = v.InferOutput<typeof ApplicationProgressStatusSchema>

export const PositiveIntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'PositiveInteger' }),
)

export type PositiveInteger = v.InferOutput<typeof PositiveIntegerSchema>

export const ApplicationAggregatedStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        healthStatus: v.intersect([
          ApplicationHealthStatusSchema,
          v.pipe(v.any(), v.description('Application aggregated status health status.')),
        ]),
        lastUpdateDateTime: v.intersect([
          ISO8601DatetimeStringSchema,
          v.pipe(v.any(), v.description('Application aggregated status last update dateTime.')),
        ]),
        progressStatus: v.intersect([
          ApplicationProgressStatusSchema,
          v.pipe(v.any(), v.description('Application aggregated status progress status.')),
        ]),
        totalSourceServers: v.intersect([
          PositiveIntegerSchema,
          v.pipe(
            v.any(),
            v.description('Application aggregated status total source servers amount.'),
          ),
        ]),
      }),
    ),
    v.description('Application aggregated status.'),
  ),
  v.metadata({ ref: 'ApplicationAggregatedStatus' }),
)

export type ApplicationAggregatedStatus = v.InferOutput<typeof ApplicationAggregatedStatusSchema>

export const ApplicationIDSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^app-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
  v.metadata({ ref: 'ApplicationID' }),
)

export type ApplicationID = v.InferOutput<typeof ApplicationIDSchema>

export const ARNSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
  v.metadata({ ref: 'ARN' }),
)

export type ARN = v.InferOutput<typeof ARNSchema>

export const ApplicationDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[^\x00]*$/), v.minCodePoints(0), v.maxCodePoints(600)),
  v.metadata({ ref: 'ApplicationDescription' }),
)

export type ApplicationDescription = v.InferOutput<typeof ApplicationDescriptionSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const ApplicationNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[^\s\x00]( *[^\s\x00])*$/),
    v.minCodePoints(1),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'ApplicationName' }),
)

export type ApplicationName = v.InferOutput<typeof ApplicationNameSchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagsMapSchema = v.pipe(
  v.record(v.string(), TagValueSchema),
  v.metadata({ ref: 'TagsMap' }),
)

export type TagsMap = v.InferOutput<typeof TagsMapSchema>

export const WaveIDSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^wave-[0-9a-zA-Z]{17}$/), v.codePoints(22)),
  v.metadata({ ref: 'WaveID' }),
)

export type WaveID = v.InferOutput<typeof WaveIDSchema>

export const ApplicationSchema = v.pipe(
  v.partial(
    v.object({
      applicationAggregatedStatus: v.intersect([
        ApplicationAggregatedStatusSchema,
        v.pipe(v.any(), v.description('Application aggregated status.')),
      ]),
      applicationID: v.intersect([
        ApplicationIDSchema,
        v.pipe(v.any(), v.description('Application ID.')),
      ]),
      arn: v.intersect([ARNSchema, v.pipe(v.any(), v.description('Application ARN.'))]),
      creationDateTime: v.intersect([
        ISO8601DatetimeStringSchema,
        v.pipe(v.any(), v.description('Application creation dateTime.')),
      ]),
      description: v.intersect([
        ApplicationDescriptionSchema,
        v.pipe(v.any(), v.description('Application description.')),
      ]),
      isArchived: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Application archival status.')),
      ]),
      lastModifiedDateTime: v.intersect([
        ISO8601DatetimeStringSchema,
        v.pipe(v.any(), v.description('Application last modified dateTime.')),
      ]),
      name: v.intersect([
        ApplicationNameSchema,
        v.pipe(v.any(), v.description('Application name.')),
      ]),
      tags: v.intersect([TagsMapSchema, v.pipe(v.any(), v.description('Application tags.'))]),
      waveID: v.intersect([WaveIDSchema, v.pipe(v.any(), v.description('Application wave ID.'))]),
    }),
  ),
  v.metadata({ ref: 'Application' }),
)

export type Application = v.InferOutput<typeof ApplicationSchema>

export const UninitializedAccountExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UninitializedAccountException' }),
)

export type UninitializedAccountException = v.InferOutput<
  typeof UninitializedAccountExceptionSchema
>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceQuotaExceededException' }),
)

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const WaveDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[^\x00]*$/), v.minCodePoints(0), v.maxCodePoints(600)),
  v.metadata({ ref: 'WaveDescription' }),
)

export type WaveDescription = v.InferOutput<typeof WaveDescriptionSchema>

export const WaveNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[^\s\x00]( *[^\s\x00])*$/),
    v.minCodePoints(1),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'WaveName' }),
)

export type WaveName = v.InferOutput<typeof WaveNameSchema>

export const WaveHealthStatusSchema = v.pipe(
  v.picklist(['HEALTHY', 'LAGGING', 'ERROR']),
  v.metadata({ ref: 'WaveHealthStatus' }),
)

export type WaveHealthStatus = v.InferOutput<typeof WaveHealthStatusSchema>

export const WaveProgressStatusSchema = v.pipe(
  v.picklist(['NOT_STARTED', 'IN_PROGRESS', 'COMPLETED']),
  v.metadata({ ref: 'WaveProgressStatus' }),
)

export type WaveProgressStatus = v.InferOutput<typeof WaveProgressStatusSchema>

export const WaveAggregatedStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        healthStatus: v.intersect([
          WaveHealthStatusSchema,
          v.pipe(v.any(), v.description('Wave aggregated status health status.')),
        ]),
        lastUpdateDateTime: v.intersect([
          ISO8601DatetimeStringSchema,
          v.pipe(v.any(), v.description('Wave aggregated status last update dateTime.')),
        ]),
        progressStatus: v.intersect([
          WaveProgressStatusSchema,
          v.pipe(v.any(), v.description('Wave aggregated status progress status.')),
        ]),
        replicationStartedDateTime: v.intersect([
          ISO8601DatetimeStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'DateTime marking when the first source server in the wave started replication.',
            ),
          ),
        ]),
        totalApplications: v.intersect([
          PositiveIntegerSchema,
          v.pipe(v.any(), v.description('Wave aggregated status total applications amount.')),
        ]),
      }),
    ),
    v.description('Wave aggregated status.'),
  ),
  v.metadata({ ref: 'WaveAggregatedStatus' }),
)

export type WaveAggregatedStatus = v.InferOutput<typeof WaveAggregatedStatusSchema>

export const WaveSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([ARNSchema, v.pipe(v.any(), v.description('Wave ARN.'))]),
      creationDateTime: v.intersect([
        ISO8601DatetimeStringSchema,
        v.pipe(v.any(), v.description('Wave creation dateTime.')),
      ]),
      description: v.intersect([
        WaveDescriptionSchema,
        v.pipe(v.any(), v.description('Wave description.')),
      ]),
      isArchived: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Wave archival status.')),
      ]),
      lastModifiedDateTime: v.intersect([
        ISO8601DatetimeStringSchema,
        v.pipe(v.any(), v.description('Wave last modified dateTime.')),
      ]),
      name: v.intersect([WaveNameSchema, v.pipe(v.any(), v.description('Wave name.'))]),
      tags: v.intersect([TagsMapSchema, v.pipe(v.any(), v.description('Wave tags.'))]),
      waveAggregatedStatus: v.intersect([
        WaveAggregatedStatusSchema,
        v.pipe(v.any(), v.description('Wave aggregated status.')),
      ]),
      waveID: v.intersect([WaveIDSchema, v.pipe(v.any(), v.description('Wave ID.'))]),
    }),
  ),
  v.metadata({ ref: 'Wave' }),
)

export type Wave = v.InferOutput<typeof WaveSchema>

export const AssociateApplicationsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociateApplicationsResponse' }),
)

export type AssociateApplicationsResponse = v.InferOutput<
  typeof AssociateApplicationsResponseSchema
>

export const AssociateSourceServersResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociateSourceServersResponse' }),
)

export type AssociateSourceServersResponse = v.InferOutput<
  typeof AssociateSourceServersResponseSchema
>

export const SourceServerIDSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
  v.metadata({ ref: 'SourceServerID' }),
)

export type SourceServerID = v.InferOutput<typeof SourceServerIDSchema>

export const DataReplicationErrorStringSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'DataReplicationErrorString' }),
)

export type DataReplicationErrorString = v.InferOutput<typeof DataReplicationErrorStringSchema>

export const LargeBoundedStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(65536)),
  v.metadata({ ref: 'LargeBoundedString' }),
)

export type LargeBoundedString = v.InferOutput<typeof LargeBoundedStringSchema>

export const DataReplicationErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        error: v.intersect([
          DataReplicationErrorStringSchema,
          v.pipe(v.any(), v.description('Error in data replication.')),
        ]),
        rawError: v.intersect([
          LargeBoundedStringSchema,
          v.pipe(v.any(), v.description('Error in data replication.')),
        ]),
      }),
    ),
    v.description('Error in data replication.'),
  ),
  v.metadata({ ref: 'DataReplicationError' }),
)

export type DataReplicationError = v.InferOutput<typeof DataReplicationErrorSchema>

export const DataReplicationInitiationStepNameSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'DataReplicationInitiationStepName' }),
)

export type DataReplicationInitiationStepName = v.InferOutput<
  typeof DataReplicationInitiationStepNameSchema
>

export const DataReplicationInitiationStepStatusSchema = v.pipe(
  v.picklist(['NOT_STARTED', 'IN_PROGRESS', 'SUCCEEDED', 'FAILED', 'SKIPPED']),
  v.metadata({ ref: 'DataReplicationInitiationStepStatus' }),
)

export type DataReplicationInitiationStepStatus = v.InferOutput<
  typeof DataReplicationInitiationStepStatusSchema
>

export const DataReplicationInitiationStepSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          DataReplicationInitiationStepNameSchema,
          v.pipe(v.any(), v.description('Request to query data initiation step name.')),
        ]),
        status: v.intersect([
          DataReplicationInitiationStepStatusSchema,
          v.pipe(v.any(), v.description('Request to query data initiation status.')),
        ]),
      }),
    ),
    v.description('Data replication initiation step.'),
  ),
  v.metadata({ ref: 'DataReplicationInitiationStep' }),
)

export type DataReplicationInitiationStep = v.InferOutput<
  typeof DataReplicationInitiationStepSchema
>

export const DataReplicationInitiationStepsSchema = v.pipe(
  v.array(DataReplicationInitiationStepSchema),
  v.metadata({ ref: 'DataReplicationInitiationSteps' }),
)

export type DataReplicationInitiationSteps = v.InferOutput<
  typeof DataReplicationInitiationStepsSchema
>

export const DataReplicationInitiationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextAttemptDateTime: v.intersect([
          ISO8601DatetimeStringSchema,
          v.pipe(v.any(), v.description('Request to query next data initiation date and time.')),
        ]),
        startDateTime: v.intersect([
          ISO8601DatetimeStringSchema,
          v.pipe(v.any(), v.description('Request to query data initiation start date and time.')),
        ]),
        steps: v.intersect([
          DataReplicationInitiationStepsSchema,
          v.pipe(v.any(), v.description('Request to query data initiation steps.')),
        ]),
      }),
    ),
    v.description('Data replication initiation.'),
  ),
  v.metadata({ ref: 'DataReplicationInitiation' }),
)

export type DataReplicationInitiation = v.InferOutput<typeof DataReplicationInitiationSchema>

export const DataReplicationStateSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'DataReplicationState' }),
)

export type DataReplicationState = v.InferOutput<typeof DataReplicationStateSchema>

export const ISO8601DurationStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'ISO8601DurationString' }),
)

export type ISO8601DurationString = v.InferOutput<typeof ISO8601DurationStringSchema>

export const BoundedStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'BoundedString' }),
)

export type BoundedString = v.InferOutput<typeof BoundedStringSchema>

export const DataReplicationInfoReplicatedDiskSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        backloggedStorageBytes: v.intersect([
          PositiveIntegerSchema,
          v.pipe(
            v.any(),
            v.description('Request to query data replication backlog size in bytes.'),
          ),
        ]),
        deviceName: v.intersect([
          BoundedStringSchema,
          v.pipe(v.any(), v.description('Request to query device name.')),
        ]),
        replicatedStorageBytes: v.intersect([
          PositiveIntegerSchema,
          v.pipe(v.any(), v.description('Request to query amount of data replicated in bytes.')),
        ]),
        rescannedStorageBytes: v.intersect([
          PositiveIntegerSchema,
          v.pipe(v.any(), v.description('Request to query amount of data rescanned in bytes.')),
        ]),
        totalStorageBytes: v.intersect([
          PositiveIntegerSchema,
          v.pipe(
            v.any(),
            v.description('Request to query total amount of data replicated in bytes.'),
          ),
        ]),
      }),
    ),
    v.description('Request to query disks replicated.'),
  ),
  v.metadata({ ref: 'DataReplicationInfoReplicatedDisk' }),
)

export type DataReplicationInfoReplicatedDisk = v.InferOutput<
  typeof DataReplicationInfoReplicatedDiskSchema
>

export const DataReplicationInfoReplicatedDisksSchema = v.pipe(
  v.pipe(v.array(DataReplicationInfoReplicatedDiskSchema), v.minLength(0), v.maxLength(60)),
  v.metadata({ ref: 'DataReplicationInfoReplicatedDisks' }),
)

export type DataReplicationInfoReplicatedDisks = v.InferOutput<
  typeof DataReplicationInfoReplicatedDisksSchema
>

export const DataReplicationInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataReplicationError: v.intersect([
          DataReplicationErrorSchema,
          v.pipe(v.any(), v.description('Error in obtaining data replication info.')),
        ]),
        dataReplicationInitiation: v.intersect([
          DataReplicationInitiationSchema,
          v.pipe(
            v.any(),
            v.description('Request to query whether data replication has been initiated.'),
          ),
        ]),
        dataReplicationState: v.intersect([
          DataReplicationStateSchema,
          v.pipe(v.any(), v.description('Request to query the data replication state.')),
        ]),
        etaDateTime: v.intersect([
          ISO8601DatetimeStringSchema,
          v.pipe(
            v.any(),
            v.description('Request to query the time when data replication will be complete.'),
          ),
        ]),
        lagDuration: v.intersect([
          ISO8601DurationStringSchema,
          v.pipe(v.any(), v.description('Request to query data replication lag duration.')),
        ]),
        lastSnapshotDateTime: v.intersect([
          ISO8601DatetimeStringSchema,
          v.pipe(v.any(), v.description('Request to query data replication last snapshot time.')),
        ]),
        replicatedDisks: v.intersect([
          DataReplicationInfoReplicatedDisksSchema,
          v.pipe(v.any(), v.description('Request to query disks replicated.')),
        ]),
      }),
    ),
    v.description('Request data replication info.'),
  ),
  v.metadata({ ref: 'DataReplicationInfo' }),
)

export type DataReplicationInfo = v.InferOutput<typeof DataReplicationInfoSchema>

export const EC2InstanceIDSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^i-[0-9a-fA-F]{8,}$/), v.minCodePoints(0), v.maxCodePoints(255)),
  v.metadata({ ref: 'EC2InstanceID' }),
)

export type EC2InstanceID = v.InferOutput<typeof EC2InstanceIDSchema>

export const FirstBootSchema = v.pipe(
  v.picklist(['WAITING', 'SUCCEEDED', 'UNKNOWN', 'STOPPED']),
  v.metadata({ ref: 'FirstBoot' }),
)

export type FirstBoot = v.InferOutput<typeof FirstBootSchema>

export const JobIDSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^mgnjob-[0-9a-zA-Z]{17}$/), v.codePoints(24)),
  v.metadata({ ref: 'JobID' }),
)

export type JobID = v.InferOutput<typeof JobIDSchema>

export const LaunchedInstanceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ec2InstanceID: v.intersect([
          EC2InstanceIDSchema,
          v.pipe(v.any(), v.description('Launched instance EC2 ID.')),
        ]),
        firstBoot: v.intersect([
          FirstBootSchema,
          v.pipe(v.any(), v.description('Launched instance first boot.')),
        ]),
        jobID: v.intersect([
          JobIDSchema,
          v.pipe(v.any(), v.description('Launched instance Job ID.')),
        ]),
      }),
    ),
    v.description('Launched instance.'),
  ),
  v.metadata({ ref: 'LaunchedInstance' }),
)

export type LaunchedInstance = v.InferOutput<typeof LaunchedInstanceSchema>

export const LifeCycleLastCutoverFinalizedSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        apiCallDateTime: v.intersect([
          ISO8601DatetimeStringSchema,
          v.pipe(v.any(), v.description('Lifecycle Cutover finalized date and time.')),
        ]),
      }),
    ),
    v.description('Lifecycle Cutover finalized'),
  ),
  v.metadata({ ref: 'LifeCycleLastCutoverFinalized' }),
)

export type LifeCycleLastCutoverFinalized = v.InferOutput<
  typeof LifeCycleLastCutoverFinalizedSchema
>

export const LifeCycleLastCutoverInitiatedSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        apiCallDateTime: v.intersect([
          ISO8601DatetimeStringSchema,
          v.pipe(v.any(), v.description('<p/>')),
        ]),
        jobID: v.intersect([
          JobIDSchema,
          v.pipe(v.any(), v.description('Lifecycle last Cutover initiated by Job ID.')),
        ]),
      }),
    ),
    v.description('Lifecycle last Cutover initiated.'),
  ),
  v.metadata({ ref: 'LifeCycleLastCutoverInitiated' }),
)

export type LifeCycleLastCutoverInitiated = v.InferOutput<
  typeof LifeCycleLastCutoverInitiatedSchema
>

export const LifeCycleLastCutoverRevertedSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        apiCallDateTime: v.intersect([
          ISO8601DatetimeStringSchema,
          v.pipe(v.any(), v.description('Lifecycle last Cutover reverted API call date time.')),
        ]),
      }),
    ),
    v.description('Lifecycle last Cutover reverted.'),
  ),
  v.metadata({ ref: 'LifeCycleLastCutoverReverted' }),
)

export type LifeCycleLastCutoverReverted = v.InferOutput<typeof LifeCycleLastCutoverRevertedSchema>

export const LifeCycleLastCutoverSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        finalized: v.intersect([
          LifeCycleLastCutoverFinalizedSchema,
          v.pipe(v.any(), v.description('Lifecycle Cutover finalized date and time.')),
        ]),
        initiated: v.intersect([
          LifeCycleLastCutoverInitiatedSchema,
          v.pipe(v.any(), v.description('Lifecycle last Cutover initiated.')),
        ]),
        reverted: v.intersect([
          LifeCycleLastCutoverRevertedSchema,
          v.pipe(v.any(), v.description('Lifecycle last Cutover reverted.')),
        ]),
      }),
    ),
    v.description('Lifecycle last Cutover .'),
  ),
  v.metadata({ ref: 'LifeCycleLastCutover' }),
)

export type LifeCycleLastCutover = v.InferOutput<typeof LifeCycleLastCutoverSchema>

export const LifeCycleLastTestFinalizedSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        apiCallDateTime: v.intersect([
          ISO8601DatetimeStringSchema,
          v.pipe(v.any(), v.description('Lifecycle Test failed API call date and time.')),
        ]),
      }),
    ),
    v.description('Lifecycle last Test finalized.'),
  ),
  v.metadata({ ref: 'LifeCycleLastTestFinalized' }),
)

export type LifeCycleLastTestFinalized = v.InferOutput<typeof LifeCycleLastTestFinalizedSchema>

export const LifeCycleLastTestInitiatedSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        apiCallDateTime: v.intersect([
          ISO8601DatetimeStringSchema,
          v.pipe(v.any(), v.description('Lifecycle last Test initiated API call date and time.')),
        ]),
        jobID: v.intersect([
          JobIDSchema,
          v.pipe(v.any(), v.description('Lifecycle last Test initiated Job ID.')),
        ]),
      }),
    ),
    v.description('Lifecycle last Test initiated.'),
  ),
  v.metadata({ ref: 'LifeCycleLastTestInitiated' }),
)

export type LifeCycleLastTestInitiated = v.InferOutput<typeof LifeCycleLastTestInitiatedSchema>

export const LifeCycleLastTestRevertedSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        apiCallDateTime: v.intersect([
          ISO8601DatetimeStringSchema,
          v.pipe(v.any(), v.description('Lifecycle last Test reverted API call date and time.')),
        ]),
      }),
    ),
    v.description('Lifecycle last Test reverted.'),
  ),
  v.metadata({ ref: 'LifeCycleLastTestReverted' }),
)

export type LifeCycleLastTestReverted = v.InferOutput<typeof LifeCycleLastTestRevertedSchema>

export const LifeCycleLastTestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        finalized: v.intersect([
          LifeCycleLastTestFinalizedSchema,
          v.pipe(v.any(), v.description('Lifecycle last Test finalized.')),
        ]),
        initiated: v.intersect([
          LifeCycleLastTestInitiatedSchema,
          v.pipe(v.any(), v.description('Lifecycle last Test initiated.')),
        ]),
        reverted: v.intersect([
          LifeCycleLastTestRevertedSchema,
          v.pipe(v.any(), v.description('Lifecycle last Test reverted.')),
        ]),
      }),
    ),
    v.description('Lifecycle last Test.'),
  ),
  v.metadata({ ref: 'LifeCycleLastTest' }),
)

export type LifeCycleLastTest = v.InferOutput<typeof LifeCycleLastTestSchema>

export const LifeCycleStateSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'LifeCycleState' }),
)

export type LifeCycleState = v.InferOutput<typeof LifeCycleStateSchema>

export const LifeCycleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        addedToServiceDateTime: v.intersect([
          ISO8601DatetimeStringSchema,
          v.pipe(v.any(), v.description('Lifecycle added to service data and time.')),
        ]),
        elapsedReplicationDuration: v.intersect([
          ISO8601DurationStringSchema,
          v.pipe(v.any(), v.description('Lifecycle elapsed time and duration.')),
        ]),
        firstByteDateTime: v.intersect([
          ISO8601DatetimeStringSchema,
          v.pipe(v.any(), v.description('Lifecycle replication initiation date and time.')),
        ]),
        lastCutover: v.intersect([
          LifeCycleLastCutoverSchema,
          v.pipe(v.any(), v.description('Lifecycle last Cutover.')),
        ]),
        lastSeenByServiceDateTime: v.intersect([
          ISO8601DatetimeStringSchema,
          v.pipe(v.any(), v.description('Lifecycle last seen date and time.')),
        ]),
        lastTest: v.intersect([
          LifeCycleLastTestSchema,
          v.pipe(v.any(), v.description('Lifecycle last Test.')),
        ]),
        state: v.intersect([
          LifeCycleStateSchema,
          v.pipe(v.any(), v.description('Lifecycle state.')),
        ]),
      }),
    ),
    v.description('Lifecycle.'),
  ),
  v.metadata({ ref: 'LifeCycle' }),
)

export type LifeCycle = v.InferOutput<typeof LifeCycleSchema>

export const ReplicationTypeSchema = v.pipe(
  v.picklist(['AGENT_BASED', 'SNAPSHOT_SHIPPING']),
  v.metadata({ ref: 'ReplicationType' }),
)

export type ReplicationType = v.InferOutput<typeof ReplicationTypeSchema>

export const CPUSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cores: v.intersect([
          PositiveIntegerSchema,
          v.pipe(v.any(), v.description('The number of CPU cores on the source server.')),
        ]),
        modelName: v.intersect([
          BoundedStringSchema,
          v.pipe(v.any(), v.description("The source server's CPU model name.")),
        ]),
      }),
    ),
    v.description('Source server CPU information.'),
  ),
  v.metadata({ ref: 'CPU' }),
)

export type CPU = v.InferOutput<typeof CPUSchema>

export const CpusSchema = v.pipe(
  v.pipe(v.array(CPUSchema), v.minLength(0), v.maxLength(256)),
  v.metadata({ ref: 'Cpus' }),
)

export type Cpus = v.InferOutput<typeof CpusSchema>

export const DiskSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bytes: v.intersect([
          PositiveIntegerSchema,
          v.pipe(v.any(), v.description('The amount of storage on the disk in bytes.')),
        ]),
        deviceName: v.intersect([
          BoundedStringSchema,
          v.pipe(v.any(), v.description('The disk or device name.')),
        ]),
      }),
    ),
    v.description('The disk identifier.'),
  ),
  v.metadata({ ref: 'Disk' }),
)

export type Disk = v.InferOutput<typeof DiskSchema>

export const DisksSchema = v.pipe(
  v.pipe(v.array(DiskSchema), v.minLength(0), v.maxLength(1000)),
  v.metadata({ ref: 'Disks' }),
)

export type Disks = v.InferOutput<typeof DisksSchema>

export const IdentificationHintsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        awsInstanceID: v.intersect([
          EC2InstanceIDSchema,
          v.pipe(v.any(), v.description('AWS Instance ID identification hint.')),
        ]),
        fqdn: v.intersect([
          BoundedStringSchema,
          v.pipe(v.any(), v.description('FQDN address identification hint.')),
        ]),
        hostname: v.intersect([
          BoundedStringSchema,
          v.pipe(v.any(), v.description('Hostname identification hint.')),
        ]),
        vmPath: v.intersect([
          BoundedStringSchema,
          v.pipe(v.any(), v.description('vCenter VM path identification hint.')),
        ]),
        vmWareUuid: v.intersect([
          BoundedStringSchema,
          v.pipe(v.any(), v.description('vmWare UUID identification hint.')),
        ]),
      }),
    ),
    v.description('Identification hints.'),
  ),
  v.metadata({ ref: 'IdentificationHints' }),
)

export type IdentificationHints = v.InferOutput<typeof IdentificationHintsSchema>

export const IPsListSchema = v.pipe(v.array(BoundedStringSchema), v.metadata({ ref: 'IPsList' }))

export type IPsList = v.InferOutput<typeof IPsListSchema>

export const NetworkInterfaceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ips: v.intersect([IPsListSchema, v.pipe(v.any(), v.description('Network interface IPs.'))]),
        isPrimary: v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description('Network interface primary IP.')),
        ]),
        macAddress: v.intersect([
          BoundedStringSchema,
          v.pipe(v.any(), v.description('Network interface Mac address.')),
        ]),
      }),
    ),
    v.description('Network interface.'),
  ),
  v.metadata({ ref: 'NetworkInterface' }),
)

export type NetworkInterface = v.InferOutput<typeof NetworkInterfaceSchema>

export const NetworkInterfacesSchema = v.pipe(
  v.pipe(v.array(NetworkInterfaceSchema), v.minLength(0), v.maxLength(32)),
  v.metadata({ ref: 'NetworkInterfaces' }),
)

export type NetworkInterfaces = v.InferOutput<typeof NetworkInterfacesSchema>

export const OSSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fullString: v.intersect([
          BoundedStringSchema,
          v.pipe(v.any(), v.description('OS full string.')),
        ]),
      }),
    ),
    v.description('Operating System.'),
  ),
  v.metadata({ ref: 'OS' }),
)

export type OS = v.InferOutput<typeof OSSchema>

export const EC2InstanceTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
  v.metadata({ ref: 'EC2InstanceType' }),
)

export type EC2InstanceType = v.InferOutput<typeof EC2InstanceTypeSchema>

export const SourcePropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cpus: v.intersect([CpusSchema, v.pipe(v.any(), v.description('Source Server CPUs.'))]),
        disks: v.intersect([DisksSchema, v.pipe(v.any(), v.description('Source Server disks.'))]),
        identificationHints: v.intersect([
          IdentificationHintsSchema,
          v.pipe(v.any(), v.description('Source server identification hints.')),
        ]),
        lastUpdatedDateTime: v.intersect([
          ISO8601DatetimeStringSchema,
          v.pipe(v.any(), v.description('Source server last update date and time.')),
        ]),
        networkInterfaces: v.intersect([
          NetworkInterfacesSchema,
          v.pipe(v.any(), v.description('Source server network interfaces.')),
        ]),
        os: v.intersect([OSSchema, v.pipe(v.any(), v.description('Source server OS.'))]),
        ramBytes: v.intersect([
          PositiveIntegerSchema,
          v.pipe(v.any(), v.description('Source server RAM in bytes.')),
        ]),
        recommendedInstanceType: v.intersect([
          EC2InstanceTypeSchema,
          v.pipe(v.any(), v.description('Source server recommended instance type.')),
        ]),
      }),
    ),
    v.description('Source server properties.'),
  ),
  v.metadata({ ref: 'SourceProperties' }),
)

export type SourceProperties = v.InferOutput<typeof SourcePropertiesSchema>

export const VcenterClientIDSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^vcc-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
  v.metadata({ ref: 'VcenterClientID' }),
)

export type VcenterClientID = v.InferOutput<typeof VcenterClientIDSchema>

export const SourceServerSchema = v.pipe(
  v.partial(
    v.object({
      applicationID: v.intersect([
        ApplicationIDSchema,
        v.pipe(v.any(), v.description('Source server application ID.')),
      ]),
      arn: v.intersect([ARNSchema, v.pipe(v.any(), v.description('Source server ARN.'))]),
      dataReplicationInfo: v.intersect([
        DataReplicationInfoSchema,
        v.pipe(v.any(), v.description('Source server data replication info.')),
      ]),
      fqdnForActionFramework: v.intersect([
        BoundedStringSchema,
        v.pipe(v.any(), v.description('Source server fqdn for action framework.')),
      ]),
      isArchived: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Source server archived status.')),
      ]),
      launchedInstance: v.intersect([
        LaunchedInstanceSchema,
        v.pipe(v.any(), v.description('Source server launched instance.')),
      ]),
      lifeCycle: v.intersect([
        LifeCycleSchema,
        v.pipe(v.any(), v.description('Source server lifecycle state.')),
      ]),
      replicationType: v.intersect([
        ReplicationTypeSchema,
        v.pipe(v.any(), v.description('Source server replication type.')),
      ]),
      sourceProperties: v.intersect([
        SourcePropertiesSchema,
        v.pipe(v.any(), v.description('Source server properties.')),
      ]),
      sourceServerID: v.intersect([
        SourceServerIDSchema,
        v.pipe(v.any(), v.description('Source server ID.')),
      ]),
      tags: v.intersect([TagsMapSchema, v.pipe(v.any(), v.description('Source server Tags.'))]),
      userProvidedID: v.intersect([
        BoundedStringSchema,
        v.pipe(v.any(), v.description('Source server user provided ID.')),
      ]),
      vcenterClientID: v.intersect([
        VcenterClientIDSchema,
        v.pipe(v.any(), v.description('Source server vCenter client id.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'SourceServer' }),
)

export type SourceServer = v.InferOutput<typeof SourceServerSchema>

export const ChangeServerLifeCycleStateSourceServerLifecycleStateSchema = v.pipe(
  v.picklist(['READY_FOR_TEST', 'READY_FOR_CUTOVER', 'CUTOVER']),
  v.metadata({ ref: 'ChangeServerLifeCycleStateSourceServerLifecycleState' }),
)

export type ChangeServerLifeCycleStateSourceServerLifecycleState = v.InferOutput<
  typeof ChangeServerLifeCycleStateSourceServerLifecycleStateSchema
>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const BootModeSchema = v.pipe(
  v.picklist(['LEGACY_BIOS', 'UEFI']),
  v.metadata({ ref: 'BootMode' }),
)

export type BootMode = v.InferOutput<typeof BootModeSchema>

export const EC2LaunchConfigurationTemplateIDSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^lt-[0-9a-z]{17}$/), v.codePoints(20)),
  v.metadata({ ref: 'EC2LaunchConfigurationTemplateID' }),
)

export type EC2LaunchConfigurationTemplateID = v.InferOutput<
  typeof EC2LaunchConfigurationTemplateIDSchema
>

export const VolumeTypeSchema = v.pipe(
  v.picklist(['io1', 'io2', 'gp3', 'gp2', 'st1', 'sc1', 'standard']),
  v.metadata({ ref: 'VolumeType' }),
)

export type VolumeType = v.InferOutput<typeof VolumeTypeSchema>

export const LaunchTemplateDiskConfSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        iops: v.intersect([
          PositiveIntegerSchema,
          v.pipe(v.any(), v.description('Launch template disk iops configuration.')),
        ]),
        throughput: v.intersect([
          PositiveIntegerSchema,
          v.pipe(v.any(), v.description('Launch template disk throughput configuration.')),
        ]),
        volumeType: v.intersect([
          VolumeTypeSchema,
          v.pipe(v.any(), v.description('Launch template disk volume type configuration.')),
        ]),
      }),
    ),
    v.description('Launch template disk configuration.'),
  ),
  v.metadata({ ref: 'LaunchTemplateDiskConf' }),
)

export type LaunchTemplateDiskConf = v.InferOutput<typeof LaunchTemplateDiskConfSchema>

export const LaunchConfigurationTemplateIDSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^lct-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
  v.metadata({ ref: 'LaunchConfigurationTemplateID' }),
)

export type LaunchConfigurationTemplateID = v.InferOutput<
  typeof LaunchConfigurationTemplateIDSchema
>

export const LaunchDispositionSchema = v.pipe(
  v.picklist(['STOPPED', 'STARTED']),
  v.metadata({ ref: 'LaunchDisposition' }),
)

export type LaunchDisposition = v.InferOutput<typeof LaunchDispositionSchema>

export const LicensingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        osByol: v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description('Configure BYOL OS licensing.')),
        ]),
      }),
    ),
    v.description('Configure Licensing.'),
  ),
  v.metadata({ ref: 'Licensing' }),
)

export type Licensing = v.InferOutput<typeof LicensingSchema>

export const CloudWatchLogGroupNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[\.\-_\/#A-Za-z0-9]+$/), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'CloudWatchLogGroupName' }),
)

export type CloudWatchLogGroupName = v.InferOutput<typeof CloudWatchLogGroupNameSchema>

export const PostLaunchActionsDeploymentTypeSchema = v.pipe(
  v.picklist(['TEST_AND_CUTOVER', 'CUTOVER_ONLY', 'TEST_ONLY']),
  v.metadata({ ref: 'PostLaunchActionsDeploymentType' }),
)

export type PostLaunchActionsDeploymentType = v.InferOutput<
  typeof PostLaunchActionsDeploymentTypeSchema
>

export const S3LogBucketNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(63)),
  v.metadata({ ref: 'S3LogBucketName' }),
)

export type S3LogBucketName = v.InferOutput<typeof S3LogBucketNameSchema>

export const JmesPathStringSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[a-zA-Z0-9_]+(\.[a-zA-Z0-9_\[\]]+)*$/),
    v.minCodePoints(1),
    v.maxCodePoints(1011),
  ),
  v.metadata({ ref: 'JmesPathString' }),
)

export type JmesPathString = v.InferOutput<typeof JmesPathStringSchema>

export const SsmExternalParameterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dynamicPath: v.intersect([
          JmesPathStringSchema,
          v.pipe(
            v.any(),
            v.description('AWS Systems Manager Document external parameters dynamic path.'),
          ),
        ]),
      }),
    ),
    v.description('AWS Systems Manager Document external parameter.'),
  ),
  v.metadata({ ref: 'SsmExternalParameter' }),
)

export type SsmExternalParameter = v.InferOutput<typeof SsmExternalParameterSchema>

export const SsmDocumentExternalParametersSchema = v.pipe(
  v.record(v.string(), SsmExternalParameterSchema),
  v.metadata({ ref: 'SsmDocumentExternalParameters' }),
)

export type SsmDocumentExternalParameters = v.InferOutput<
  typeof SsmDocumentExternalParametersSchema
>

export const SsmParameterStoreParameterNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^([A-Za-z0-9_\.-])+$/), v.minCodePoints(1), v.maxCodePoints(1011)),
  v.metadata({ ref: 'SsmParameterStoreParameterName' }),
)

export type SsmParameterStoreParameterName = v.InferOutput<
  typeof SsmParameterStoreParameterNameSchema
>

export const SsmParameterStoreParameterTypeSchema = v.pipe(
  v.literal('STRING'),
  v.metadata({ ref: 'SsmParameterStoreParameterType' }),
)

export type SsmParameterStoreParameterType = v.InferOutput<
  typeof SsmParameterStoreParameterTypeSchema
>

export const SsmParameterStoreParameterSchema = v.pipe(
  v.pipe(
    v.object({
      parameterName: v.intersect([
        SsmParameterStoreParameterNameSchema,
        v.pipe(v.any(), v.description('AWS Systems Manager Parameter Store parameter name.')),
      ]),
      parameterType: v.intersect([
        SsmParameterStoreParameterTypeSchema,
        v.pipe(v.any(), v.description('AWS Systems Manager Parameter Store parameter type.')),
      ]),
    }),
    v.description('AWS Systems Manager Parameter Store parameter.'),
  ),
  v.metadata({ ref: 'SsmParameterStoreParameter' }),
)

export type SsmParameterStoreParameter = v.InferOutput<typeof SsmParameterStoreParameterSchema>

export const SsmParameterStoreParametersSchema = v.pipe(
  v.pipe(v.array(SsmParameterStoreParameterSchema), v.minLength(0), v.maxLength(10)),
  v.metadata({ ref: 'SsmParameterStoreParameters' }),
)

export type SsmParameterStoreParameters = v.InferOutput<typeof SsmParameterStoreParametersSchema>

export const SsmDocumentParametersSchema = v.pipe(
  v.record(v.string(), SsmParameterStoreParametersSchema),
  v.metadata({ ref: 'SsmDocumentParameters' }),
)

export type SsmDocumentParameters = v.InferOutput<typeof SsmDocumentParametersSchema>

export const SsmDocumentNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^([A-Za-z0-9\/:_\.-])+$/), v.minCodePoints(3), v.maxCodePoints(172)),
  v.metadata({ ref: 'SsmDocumentName' }),
)

export type SsmDocumentName = v.InferOutput<typeof SsmDocumentNameSchema>

export const StrictlyPositiveIntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'StrictlyPositiveInteger' }),
)

export type StrictlyPositiveInteger = v.InferOutput<typeof StrictlyPositiveIntegerSchema>

export const SsmDocumentSchema = v.pipe(
  v.pipe(
    v.object({
      actionName: v.intersect([
        BoundedStringSchema,
        v.pipe(v.any(), v.description('User-friendly name for the AWS Systems Manager Document.')),
      ]),
      externalParameters: v.optional(
        v.intersect([
          SsmDocumentExternalParametersSchema,
          v.pipe(v.any(), v.description('AWS Systems Manager Document external parameters.')),
        ]),
      ),
      mustSucceedForCutover: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description('If true, Cutover will not be enabled if the document has failed.'),
          ),
        ]),
      ),
      parameters: v.optional(
        v.intersect([
          SsmDocumentParametersSchema,
          v.pipe(v.any(), v.description('AWS Systems Manager Document parameters.')),
        ]),
      ),
      ssmDocumentName: v.intersect([
        SsmDocumentNameSchema,
        v.pipe(v.any(), v.description('AWS Systems Manager Document name or full ARN.')),
      ]),
      timeoutSeconds: v.optional(
        v.intersect([
          StrictlyPositiveIntegerSchema,
          v.pipe(v.any(), v.description('AWS Systems Manager Document timeout seconds.')),
        ]),
      ),
    }),
    v.description('AWS Systems Manager Document.'),
  ),
  v.metadata({ ref: 'SsmDocument' }),
)

export type SsmDocument = v.InferOutput<typeof SsmDocumentSchema>

export const SsmDocumentsSchema = v.pipe(
  v.pipe(v.array(SsmDocumentSchema), v.minLength(0), v.maxLength(10)),
  v.metadata({ ref: 'SsmDocuments' }),
)

export type SsmDocuments = v.InferOutput<typeof SsmDocumentsSchema>

export const PostLaunchActionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cloudWatchLogGroupName: v.intersect([
          CloudWatchLogGroupNameSchema,
          v.pipe(
            v.any(),
            v.description("AWS Systems Manager Command's CloudWatch log group name."),
          ),
        ]),
        deployment: v.intersect([
          PostLaunchActionsDeploymentTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Deployment type in which AWS Systems Manager Documents will be executed.',
            ),
          ),
        ]),
        s3LogBucket: v.intersect([
          S3LogBucketNameSchema,
          v.pipe(v.any(), v.description("AWS Systems Manager Command's logs S3 log bucket.")),
        ]),
        s3OutputKeyPrefix: v.intersect([
          BoundedStringSchema,
          v.pipe(
            v.any(),
            v.description("AWS Systems Manager Command's logs S3 output key prefix."),
          ),
        ]),
        ssmDocuments: v.intersect([
          SsmDocumentsSchema,
          v.pipe(v.any(), v.description('AWS Systems Manager Documents.')),
        ]),
      }),
    ),
    v.description('Post Launch Actions to executed on the Test or Cutover instance.'),
  ),
  v.metadata({ ref: 'PostLaunchActions' }),
)

export type PostLaunchActions = v.InferOutput<typeof PostLaunchActionsSchema>

export const TargetInstanceTypeRightSizingMethodSchema = v.pipe(
  v.picklist(['NONE', 'BASIC']),
  v.metadata({ ref: 'TargetInstanceTypeRightSizingMethod' }),
)

export type TargetInstanceTypeRightSizingMethod = v.InferOutput<
  typeof TargetInstanceTypeRightSizingMethodSchema
>

export const LaunchConfigurationTemplateSchema = v.pipe(
  v.object({
    arn: v.optional(
      v.intersect([
        ARNSchema,
        v.pipe(v.any(), v.description('ARN of the Launch Configuration Template.')),
      ]),
    ),
    associatePublicIpAddress: v.optional(
      v.intersect([BooleanSchema, v.pipe(v.any(), v.description('Associate public Ip address.'))]),
    ),
    bootMode: v.optional(
      v.intersect([
        BootModeSchema,
        v.pipe(v.any(), v.description('Launch configuration template boot mode.')),
      ]),
    ),
    copyPrivateIp: v.optional(
      v.intersect([BooleanSchema, v.pipe(v.any(), v.description('Copy private Ip.'))]),
    ),
    copyTags: v.optional(
      v.intersect([BooleanSchema, v.pipe(v.any(), v.description('Copy tags.'))]),
    ),
    ec2LaunchTemplateID: v.optional(
      v.intersect([
        EC2LaunchConfigurationTemplateIDSchema,
        v.pipe(v.any(), v.description('EC2 launch template ID.')),
      ]),
    ),
    enableMapAutoTagging: v.optional(
      v.intersect([BooleanSchema, v.pipe(v.any(), v.description('Enable map auto tagging.'))]),
    ),
    largeVolumeConf: v.optional(
      v.intersect([
        LaunchTemplateDiskConfSchema,
        v.pipe(v.any(), v.description('Large volume config.')),
      ]),
    ),
    launchConfigurationTemplateID: v.intersect([
      LaunchConfigurationTemplateIDSchema,
      v.pipe(v.any(), v.description('ID of the Launch Configuration Template.')),
    ]),
    launchDisposition: v.optional(
      v.intersect([LaunchDispositionSchema, v.pipe(v.any(), v.description('Launch disposition.'))]),
    ),
    licensing: v.optional(LicensingSchema),
    mapAutoTaggingMpeID: v.optional(
      v.intersect([
        TagValueSchema,
        v.pipe(v.any(), v.description('Launch configuration template map auto tagging MPE ID.')),
      ]),
    ),
    postLaunchActions: v.optional(
      v.intersect([
        PostLaunchActionsSchema,
        v.pipe(v.any(), v.description('Post Launch Actions of the Launch Configuration Template.')),
      ]),
    ),
    smallVolumeConf: v.optional(
      v.intersect([
        LaunchTemplateDiskConfSchema,
        v.pipe(v.any(), v.description('Small volume config.')),
      ]),
    ),
    smallVolumeMaxSize: v.optional(
      v.intersect([
        PositiveIntegerSchema,
        v.pipe(v.any(), v.description('Small volume maximum size.')),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('Tags of the Launch Configuration Template.')),
      ]),
    ),
    targetInstanceTypeRightSizingMethod: v.optional(
      v.intersect([
        TargetInstanceTypeRightSizingMethodSchema,
        v.pipe(v.any(), v.description('Target instance type right-sizing method.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'LaunchConfigurationTemplate' }),
)

export type LaunchConfigurationTemplate = v.InferOutput<typeof LaunchConfigurationTemplateSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ReplicationConfigurationDataPlaneRoutingSchema = v.pipe(
  v.picklist(['PRIVATE_IP', 'PUBLIC_IP']),
  v.metadata({ ref: 'ReplicationConfigurationDataPlaneRouting' }),
)

export type ReplicationConfigurationDataPlaneRouting = v.InferOutput<
  typeof ReplicationConfigurationDataPlaneRoutingSchema
>

export const ReplicationConfigurationDefaultLargeStagingDiskTypeSchema = v.pipe(
  v.picklist(['GP2', 'ST1', 'GP3']),
  v.metadata({ ref: 'ReplicationConfigurationDefaultLargeStagingDiskType' }),
)

export type ReplicationConfigurationDefaultLargeStagingDiskType = v.InferOutput<
  typeof ReplicationConfigurationDefaultLargeStagingDiskTypeSchema
>

export const ReplicationConfigurationEbsEncryptionSchema = v.pipe(
  v.picklist(['DEFAULT', 'CUSTOM']),
  v.metadata({ ref: 'ReplicationConfigurationEbsEncryption' }),
)

export type ReplicationConfigurationEbsEncryption = v.InferOutput<
  typeof ReplicationConfigurationEbsEncryptionSchema
>

export const ReplicationConfigurationTemplateIDSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^rct-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
  v.metadata({ ref: 'ReplicationConfigurationTemplateID' }),
)

export type ReplicationConfigurationTemplateID = v.InferOutput<
  typeof ReplicationConfigurationTemplateIDSchema
>

export const SecurityGroupIDSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^sg-[0-9a-fA-F]{8,}$/), v.minCodePoints(0), v.maxCodePoints(255)),
  v.metadata({ ref: 'SecurityGroupID' }),
)

export type SecurityGroupID = v.InferOutput<typeof SecurityGroupIDSchema>

export const ReplicationServersSecurityGroupsIDsSchema = v.pipe(
  v.pipe(v.array(SecurityGroupIDSchema), v.minLength(0), v.maxLength(32)),
  v.metadata({ ref: 'ReplicationServersSecurityGroupsIDs' }),
)

export type ReplicationServersSecurityGroupsIDs = v.InferOutput<
  typeof ReplicationServersSecurityGroupsIDsSchema
>

export const SubnetIDSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^subnet-[0-9a-fA-F]{8,}$/), v.minCodePoints(0), v.maxCodePoints(255)),
  v.metadata({ ref: 'SubnetID' }),
)

export type SubnetID = v.InferOutput<typeof SubnetIDSchema>

export const ReplicationConfigurationTemplateSchema = v.pipe(
  v.object({
    arn: v.optional(
      v.intersect([
        ARNSchema,
        v.pipe(v.any(), v.description('Replication Configuration template ARN.')),
      ]),
    ),
    associateDefaultSecurityGroup: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Replication Configuration template associate default Application Migration Service Security group.',
          ),
        ),
      ]),
    ),
    bandwidthThrottling: v.optional(
      v.intersect([
        PositiveIntegerSchema,
        v.pipe(v.any(), v.description('Replication Configuration template bandwidth throttling.')),
      ]),
    ),
    createPublicIP: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Replication Configuration template create Public IP.')),
      ]),
    ),
    dataPlaneRouting: v.optional(
      v.intersect([
        ReplicationConfigurationDataPlaneRoutingSchema,
        v.pipe(v.any(), v.description('Replication Configuration template data plane routing.')),
      ]),
    ),
    defaultLargeStagingDiskType: v.optional(
      v.intersect([
        ReplicationConfigurationDefaultLargeStagingDiskTypeSchema,
        v.pipe(
          v.any(),
          v.description('Replication Configuration template use default large Staging Disk type.'),
        ),
      ]),
    ),
    ebsEncryption: v.optional(
      v.intersect([
        ReplicationConfigurationEbsEncryptionSchema,
        v.pipe(v.any(), v.description('Replication Configuration template EBS encryption.')),
      ]),
    ),
    ebsEncryptionKeyArn: v.optional(
      v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description('Replication Configuration template EBS encryption key ARN.'),
        ),
      ]),
    ),
    replicationConfigurationTemplateID: v.intersect([
      ReplicationConfigurationTemplateIDSchema,
      v.pipe(v.any(), v.description('Replication Configuration template ID.')),
    ]),
    replicationServerInstanceType: v.optional(
      v.intersect([
        EC2InstanceTypeSchema,
        v.pipe(v.any(), v.description('Replication Configuration template server instance type.')),
      ]),
    ),
    replicationServersSecurityGroupsIDs: v.optional(
      v.intersect([
        ReplicationServersSecurityGroupsIDsSchema,
        v.pipe(
          v.any(),
          v.description('Replication Configuration template server Security Groups IDs.'),
        ),
      ]),
    ),
    stagingAreaSubnetId: v.optional(
      v.intersect([
        SubnetIDSchema,
        v.pipe(
          v.any(),
          v.description('Replication Configuration template Staging Area subnet ID.'),
        ),
      ]),
    ),
    stagingAreaTags: v.optional(
      v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('Replication Configuration template Staging Area Tags.')),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('Replication Configuration template Tags.')),
      ]),
    ),
    useDedicatedReplicationServer: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Replication Configuration template use Dedicated Replication Server.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ReplicationConfigurationTemplate' }),
)

export type ReplicationConfigurationTemplate = v.InferOutput<
  typeof ReplicationConfigurationTemplateSchema
>

export const DeleteApplicationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteApplicationResponse' }),
)

export type DeleteApplicationResponse = v.InferOutput<typeof DeleteApplicationResponseSchema>

export const DeleteJobResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteJobResponse' }),
)

export type DeleteJobResponse = v.InferOutput<typeof DeleteJobResponseSchema>

export const DeleteLaunchConfigurationTemplateResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteLaunchConfigurationTemplateResponse' }),
)

export type DeleteLaunchConfigurationTemplateResponse = v.InferOutput<
  typeof DeleteLaunchConfigurationTemplateResponseSchema
>

export const DeleteReplicationConfigurationTemplateResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteReplicationConfigurationTemplateResponse' }),
)

export type DeleteReplicationConfigurationTemplateResponse = v.InferOutput<
  typeof DeleteReplicationConfigurationTemplateResponseSchema
>

export const DeleteSourceServerResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteSourceServerResponse' }),
)

export type DeleteSourceServerResponse = v.InferOutput<typeof DeleteSourceServerResponseSchema>

export const DeleteWaveResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteWaveResponse' }),
)

export type DeleteWaveResponse = v.InferOutput<typeof DeleteWaveResponseSchema>

export const JobLogEventSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'JobLogEvent' }),
)

export type JobLogEvent = v.InferOutput<typeof JobLogEventSchema>

export const JobLogEventDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        conversionServerID: v.intersect([
          EC2InstanceIDSchema,
          v.pipe(v.any(), v.description('Job Event conversion Server ID.')),
        ]),
        rawError: v.intersect([
          LargeBoundedStringSchema,
          v.pipe(v.any(), v.description('Job error.')),
        ]),
        sourceServerID: v.intersect([
          SourceServerIDSchema,
          v.pipe(v.any(), v.description('Job Event Source Server ID.')),
        ]),
        targetInstanceID: v.intersect([
          EC2InstanceIDSchema,
          v.pipe(v.any(), v.description('Job Event Target instance ID.')),
        ]),
      }),
    ),
    v.description('Job log data'),
  ),
  v.metadata({ ref: 'JobLogEventData' }),
)

export type JobLogEventData = v.InferOutput<typeof JobLogEventDataSchema>

export const JobLogSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        event: v.intersect([JobLogEventSchema, v.pipe(v.any(), v.description('Job log event.'))]),
        eventData: v.intersect([
          JobLogEventDataSchema,
          v.pipe(v.any(), v.description('Job event data')),
        ]),
        logDateTime: v.intersect([
          ISO8601DatetimeStringSchema,
          v.pipe(v.any(), v.description('Job log event date and time.')),
        ]),
      }),
    ),
    v.description('Job log.'),
  ),
  v.metadata({ ref: 'JobLog' }),
)

export type JobLog = v.InferOutput<typeof JobLogSchema>

export const JobLogsSchema = v.pipe(v.array(JobLogSchema), v.metadata({ ref: 'JobLogs' }))

export type JobLogs = v.InferOutput<typeof JobLogsSchema>

export const PaginationTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
  v.metadata({ ref: 'PaginationToken' }),
)

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const DescribeJobLogItemsResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.intersect([
        JobLogsSchema,
        v.pipe(v.any(), v.description('Request to describe Job log response items.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('Request to describe Job log response next token.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeJobLogItemsResponse' }),
)

export type DescribeJobLogItemsResponse = v.InferOutput<typeof DescribeJobLogItemsResponseSchema>

export const InitiatedBySchema = v.pipe(
  v.picklist(['START_TEST', 'START_CUTOVER', 'DIAGNOSTIC', 'TERMINATE']),
  v.metadata({ ref: 'InitiatedBy' }),
)

export type InitiatedBy = v.InferOutput<typeof InitiatedBySchema>

export const LaunchStatusSchema = v.pipe(
  v.picklist(['PENDING', 'IN_PROGRESS', 'LAUNCHED', 'FAILED', 'TERMINATED']),
  v.metadata({ ref: 'LaunchStatus' }),
)

export type LaunchStatus = v.InferOutput<typeof LaunchStatusSchema>

export const PostLaunchActionExecutionStatusSchema = v.pipe(
  v.picklist(['IN_PROGRESS', 'SUCCESS', 'FAILED']),
  v.metadata({ ref: 'PostLaunchActionExecutionStatus' }),
)

export type PostLaunchActionExecutionStatus = v.InferOutput<
  typeof PostLaunchActionExecutionStatusSchema
>

export const SsmDocumentTypeSchema = v.pipe(
  v.picklist(['AUTOMATION', 'COMMAND']),
  v.metadata({ ref: 'SsmDocumentType' }),
)

export type SsmDocumentType = v.InferOutput<typeof SsmDocumentTypeSchema>

export const JobPostLaunchActionsLaunchStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        executionID: v.intersect([
          BoundedStringSchema,
          v.pipe(
            v.any(),
            v.description(
              "AWS Systems Manager Document's execution ID of the of the Job Post Launch Actions.",
            ),
          ),
        ]),
        executionStatus: v.intersect([
          PostLaunchActionExecutionStatusSchema,
          v.pipe(v.any(), v.description("AWS Systems Manager Document's execution status.")),
        ]),
        failureReason: v.intersect([
          BoundedStringSchema,
          v.pipe(v.any(), v.description("AWS Systems Manager Document's failure reason.")),
        ]),
        ssmDocument: v.intersect([
          SsmDocumentSchema,
          v.pipe(
            v.any(),
            v.description("AWS Systems Manager's Document of the of the Job Post Launch Actions."),
          ),
        ]),
        ssmDocumentType: v.intersect([
          SsmDocumentTypeSchema,
          v.pipe(v.any(), v.description('AWS Systems Manager Document type.')),
        ]),
      }),
    ),
    v.description('Launch Status of the Job Post Launch Actions.'),
  ),
  v.metadata({ ref: 'JobPostLaunchActionsLaunchStatus' }),
)

export type JobPostLaunchActionsLaunchStatus = v.InferOutput<
  typeof JobPostLaunchActionsLaunchStatusSchema
>

export const PostLaunchActionsLaunchStatusListSchema = v.pipe(
  v.array(JobPostLaunchActionsLaunchStatusSchema),
  v.metadata({ ref: 'PostLaunchActionsLaunchStatusList' }),
)

export type PostLaunchActionsLaunchStatusList = v.InferOutput<
  typeof PostLaunchActionsLaunchStatusListSchema
>

export const PostLaunchActionsStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        postLaunchActionsLaunchStatusList: v.intersect([
          PostLaunchActionsLaunchStatusListSchema,
          v.pipe(v.any(), v.description('List of Post Launch Action status.')),
        ]),
        ssmAgentDiscoveryDatetime: v.intersect([
          ISO8601DatetimeStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Time where the AWS Systems Manager was detected as running on the Test or Cutover instance.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Status of the Post Launch Actions running on the Test or Cutover instance.'),
  ),
  v.metadata({ ref: 'PostLaunchActionsStatus' }),
)

export type PostLaunchActionsStatus = v.InferOutput<typeof PostLaunchActionsStatusSchema>

export const ParticipatingServerSchema = v.pipe(
  v.pipe(
    v.object({
      launchStatus: v.optional(
        v.intersect([
          LaunchStatusSchema,
          v.pipe(v.any(), v.description('Participating server launch status.')),
        ]),
      ),
      launchedEc2InstanceID: v.optional(
        v.intersect([
          EC2InstanceIDSchema,
          v.pipe(v.any(), v.description("Participating server's launched ec2 instance ID.")),
        ]),
      ),
      postLaunchActionsStatus: v.optional(
        v.intersect([
          PostLaunchActionsStatusSchema,
          v.pipe(v.any(), v.description("Participating server's Post Launch Actions Status.")),
        ]),
      ),
      sourceServerID: v.intersect([
        SourceServerIDSchema,
        v.pipe(v.any(), v.description('Participating server Source Server ID.')),
      ]),
    }),
    v.description('Server participating in Job.'),
  ),
  v.metadata({ ref: 'ParticipatingServer' }),
)

export type ParticipatingServer = v.InferOutput<typeof ParticipatingServerSchema>

export const ParticipatingServersSchema = v.pipe(
  v.array(ParticipatingServerSchema),
  v.metadata({ ref: 'ParticipatingServers' }),
)

export type ParticipatingServers = v.InferOutput<typeof ParticipatingServersSchema>

export const JobStatusSchema = v.pipe(
  v.picklist(['PENDING', 'STARTED', 'COMPLETED']),
  v.metadata({ ref: 'JobStatus' }),
)

export type JobStatus = v.InferOutput<typeof JobStatusSchema>

export const JobTypeSchema = v.pipe(
  v.picklist(['LAUNCH', 'TERMINATE']),
  v.metadata({ ref: 'JobType' }),
)

export type JobType = v.InferOutput<typeof JobTypeSchema>

export const JobSchema = v.pipe(
  v.pipe(
    v.object({
      arn: v.optional(
        v.intersect([ARNSchema, v.pipe(v.any(), v.description('the ARN of the specific Job.'))]),
      ),
      creationDateTime: v.optional(
        v.intersect([
          ISO8601DatetimeStringSchema,
          v.pipe(v.any(), v.description('Job creation time.')),
        ]),
      ),
      endDateTime: v.optional(
        v.intersect([ISO8601DatetimeStringSchema, v.pipe(v.any(), v.description('Job end time.'))]),
      ),
      initiatedBy: v.optional(
        v.intersect([InitiatedBySchema, v.pipe(v.any(), v.description('Job initiated by field.'))]),
      ),
      jobID: v.intersect([JobIDSchema, v.pipe(v.any(), v.description('Job ID.'))]),
      participatingServers: v.optional(
        v.intersect([
          ParticipatingServersSchema,
          v.pipe(v.any(), v.description('Servers participating in a specific Job.')),
        ]),
      ),
      status: v.optional(
        v.intersect([JobStatusSchema, v.pipe(v.any(), v.description('Job status.'))]),
      ),
      tags: v.optional(
        v.intersect([
          TagsMapSchema,
          v.pipe(v.any(), v.description('Tags associated with specific Job.')),
        ]),
      ),
      type: v.optional(v.intersect([JobTypeSchema, v.pipe(v.any(), v.description('Job type.'))])),
    }),
    v.description('Job.'),
  ),
  v.metadata({ ref: 'Job' }),
)

export type Job = v.InferOutput<typeof JobSchema>

export const JobsListSchema = v.pipe(v.array(JobSchema), v.metadata({ ref: 'JobsList' }))

export type JobsList = v.InferOutput<typeof JobsListSchema>

export const DescribeJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.intersect([
        JobsListSchema,
        v.pipe(v.any(), v.description('Request to describe Job log items.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('Request to describe Job response by next token.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeJobsResponse' }),
)

export type DescribeJobsResponse = v.InferOutput<typeof DescribeJobsResponseSchema>

export const DescribeJobsRequestFiltersJobIDsSchema = v.pipe(
  v.pipe(v.array(JobIDSchema), v.minLength(0), v.maxLength(1000)),
  v.metadata({ ref: 'DescribeJobsRequestFiltersJobIDs' }),
)

export type DescribeJobsRequestFiltersJobIDs = v.InferOutput<
  typeof DescribeJobsRequestFiltersJobIDsSchema
>

export const LaunchConfigurationTemplatesSchema = v.pipe(
  v.pipe(v.array(LaunchConfigurationTemplateSchema), v.minLength(0), v.maxLength(200)),
  v.metadata({ ref: 'LaunchConfigurationTemplates' }),
)

export type LaunchConfigurationTemplates = v.InferOutput<typeof LaunchConfigurationTemplatesSchema>

export const DescribeLaunchConfigurationTemplatesResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.intersect([
        LaunchConfigurationTemplatesSchema,
        v.pipe(
          v.any(),
          v.description('List of items returned by DescribeLaunchConfigurationTemplates.'),
        ),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Next pagination token returned from DescribeLaunchConfigurationTemplates.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeLaunchConfigurationTemplatesResponse' }),
)

export type DescribeLaunchConfigurationTemplatesResponse = v.InferOutput<
  typeof DescribeLaunchConfigurationTemplatesResponseSchema
>

export const ReplicationConfigurationTemplatesSchema = v.pipe(
  v.array(ReplicationConfigurationTemplateSchema),
  v.metadata({ ref: 'ReplicationConfigurationTemplates' }),
)

export type ReplicationConfigurationTemplates = v.InferOutput<
  typeof ReplicationConfigurationTemplatesSchema
>

export const DescribeReplicationConfigurationTemplatesResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.intersect([
        ReplicationConfigurationTemplatesSchema,
        v.pipe(
          v.any(),
          v.description('Request to describe Replication Configuration template by items.'),
        ),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description('Request to describe Replication Configuration template by next token.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeReplicationConfigurationTemplatesResponse' }),
)

export type DescribeReplicationConfigurationTemplatesResponse = v.InferOutput<
  typeof DescribeReplicationConfigurationTemplatesResponseSchema
>

export const SourceServersListSchema = v.pipe(
  v.array(SourceServerSchema),
  v.metadata({ ref: 'SourceServersList' }),
)

export type SourceServersList = v.InferOutput<typeof SourceServersListSchema>

export const DescribeSourceServersResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.intersect([
        SourceServersListSchema,
        v.pipe(v.any(), v.description('Request to filter Source Servers list by item.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('Request to filter Source Servers next token.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeSourceServersResponse' }),
)

export type DescribeSourceServersResponse = v.InferOutput<
  typeof DescribeSourceServersResponseSchema
>

export const DescribeSourceServersRequestApplicationIDsSchema = v.pipe(
  v.pipe(v.array(ApplicationIDSchema), v.minLength(0), v.maxLength(200)),
  v.metadata({ ref: 'DescribeSourceServersRequestApplicationIDs' }),
)

export type DescribeSourceServersRequestApplicationIDs = v.InferOutput<
  typeof DescribeSourceServersRequestApplicationIDsSchema
>

export const LifeCycleStatesSchema = v.pipe(
  v.pipe(v.array(LifeCycleStateSchema), v.minLength(0), v.maxLength(10)),
  v.metadata({ ref: 'LifeCycleStates' }),
)

export type LifeCycleStates = v.InferOutput<typeof LifeCycleStatesSchema>

export const ReplicationTypesSchema = v.pipe(
  v.pipe(v.array(ReplicationTypeSchema), v.minLength(0), v.maxLength(2)),
  v.metadata({ ref: 'ReplicationTypes' }),
)

export type ReplicationTypes = v.InferOutput<typeof ReplicationTypesSchema>

export const DescribeSourceServersRequestFiltersIDsSchema = v.pipe(
  v.pipe(v.array(SourceServerIDSchema), v.minLength(0), v.maxLength(200)),
  v.metadata({ ref: 'DescribeSourceServersRequestFiltersIDs' }),
)

export type DescribeSourceServersRequestFiltersIDs = v.InferOutput<
  typeof DescribeSourceServersRequestFiltersIDsSchema
>

export const VcenterClientSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        arn: v.intersect([ARNSchema, v.pipe(v.any(), v.description('Arn of vCenter client.'))]),
        datacenterName: v.intersect([
          BoundedStringSchema,
          v.pipe(v.any(), v.description('Datacenter name of vCenter client.')),
        ]),
        hostname: v.intersect([
          BoundedStringSchema,
          v.pipe(v.any(), v.description('Hostname of vCenter client .')),
        ]),
        lastSeenDatetime: v.intersect([
          ISO8601DatetimeStringSchema,
          v.pipe(v.any(), v.description('Last seen time of vCenter client.')),
        ]),
        sourceServerTags: v.intersect([
          TagsMapSchema,
          v.pipe(v.any(), v.description('Tags for Source Server of vCenter client.')),
        ]),
        tags: v.intersect([
          TagsMapSchema,
          v.pipe(v.any(), v.description('Tags for vCenter client.')),
        ]),
        vcenterClientID: v.intersect([
          VcenterClientIDSchema,
          v.pipe(v.any(), v.description('ID of vCenter client.')),
        ]),
        vcenterUUID: v.intersect([
          BoundedStringSchema,
          v.pipe(v.any(), v.description('Vcenter UUID of vCenter client.')),
        ]),
      }),
    ),
    v.description('vCenter client.'),
  ),
  v.metadata({ ref: 'VcenterClient' }),
)

export type VcenterClient = v.InferOutput<typeof VcenterClientSchema>

export const VcenterClientListSchema = v.pipe(
  v.array(VcenterClientSchema),
  v.metadata({ ref: 'VcenterClientList' }),
)

export type VcenterClientList = v.InferOutput<typeof VcenterClientListSchema>

export const DescribeVcenterClientsResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.intersect([
        VcenterClientListSchema,
        v.pipe(v.any(), v.description('List of items returned by DescribeVcenterClients.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description('Next pagination token returned from DescribeVcenterClients.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeVcenterClientsResponse' }),
)

export type DescribeVcenterClientsResponse = v.InferOutput<
  typeof DescribeVcenterClientsResponseSchema
>

export const DisassociateApplicationsResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateApplicationsResponse' }),
)

export type DisassociateApplicationsResponse = v.InferOutput<
  typeof DisassociateApplicationsResponseSchema
>

export const DisassociateSourceServersResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateSourceServersResponse' }),
)

export type DisassociateSourceServersResponse = v.InferOutput<
  typeof DisassociateSourceServersResponseSchema
>

export const SmallBoundedStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
  v.metadata({ ref: 'SmallBoundedString' }),
)

export type SmallBoundedString = v.InferOutput<typeof SmallBoundedStringSchema>

export const LaunchConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      bootMode: v.intersect([
        BootModeSchema,
        v.pipe(v.any(), v.description('Launch configuration boot mode.')),
      ]),
      copyPrivateIp: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Copy Private IP during Launch Configuration.')),
      ]),
      copyTags: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Copy Tags during Launch Configuration.')),
      ]),
      ec2LaunchTemplateID: v.intersect([
        BoundedStringSchema,
        v.pipe(v.any(), v.description('Launch configuration EC2 Launch template ID.')),
      ]),
      enableMapAutoTagging: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Enable map auto tagging.')),
      ]),
      launchDisposition: v.intersect([
        LaunchDispositionSchema,
        v.pipe(v.any(), v.description('Launch disposition for launch configuration.')),
      ]),
      licensing: v.intersect([
        LicensingSchema,
        v.pipe(v.any(), v.description('Launch configuration OS licensing.')),
      ]),
      mapAutoTaggingMpeID: v.intersect([
        TagValueSchema,
        v.pipe(v.any(), v.description('Map auto tagging MPE ID.')),
      ]),
      name: v.intersect([
        SmallBoundedStringSchema,
        v.pipe(v.any(), v.description('Launch configuration name.')),
      ]),
      postLaunchActions: PostLaunchActionsSchema,
      sourceServerID: v.intersect([
        SourceServerIDSchema,
        v.pipe(v.any(), v.description('Launch configuration Source Server ID.')),
      ]),
      targetInstanceTypeRightSizingMethod: v.intersect([
        TargetInstanceTypeRightSizingMethodSchema,
        v.pipe(
          v.any(),
          v.description('Launch configuration Target instance type right sizing method.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'LaunchConfiguration' }),
)

export type LaunchConfiguration = v.InferOutput<typeof LaunchConfigurationSchema>

export const ReplicationConfigurationReplicatedDiskStagingDiskTypeSchema = v.pipe(
  v.picklist(['AUTO', 'GP2', 'IO1', 'SC1', 'ST1', 'STANDARD', 'GP3', 'IO2']),
  v.metadata({ ref: 'ReplicationConfigurationReplicatedDiskStagingDiskType' }),
)

export type ReplicationConfigurationReplicatedDiskStagingDiskType = v.InferOutput<
  typeof ReplicationConfigurationReplicatedDiskStagingDiskTypeSchema
>

export const ReplicationConfigurationReplicatedDiskSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deviceName: v.intersect([
          BoundedStringSchema,
          v.pipe(v.any(), v.description('Replication Configuration replicated disk device name.')),
        ]),
        iops: v.intersect([
          PositiveIntegerSchema,
          v.pipe(v.any(), v.description('Replication Configuration replicated disk IOPs.')),
        ]),
        isBootDisk: v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description('Replication Configuration replicated disk boot disk.')),
        ]),
        stagingDiskType: v.intersect([
          ReplicationConfigurationReplicatedDiskStagingDiskTypeSchema,
          v.pipe(
            v.any(),
            v.description('Replication Configuration replicated disk staging disk type.'),
          ),
        ]),
        throughput: v.intersect([
          PositiveIntegerSchema,
          v.pipe(v.any(), v.description('Replication Configuration replicated disk throughput.')),
        ]),
      }),
    ),
    v.description('Replication Configuration replicated disk.'),
  ),
  v.metadata({ ref: 'ReplicationConfigurationReplicatedDisk' }),
)

export type ReplicationConfigurationReplicatedDisk = v.InferOutput<
  typeof ReplicationConfigurationReplicatedDiskSchema
>

export const ReplicationConfigurationReplicatedDisksSchema = v.pipe(
  v.pipe(v.array(ReplicationConfigurationReplicatedDiskSchema), v.minLength(0), v.maxLength(60)),
  v.metadata({ ref: 'ReplicationConfigurationReplicatedDisks' }),
)

export type ReplicationConfigurationReplicatedDisks = v.InferOutput<
  typeof ReplicationConfigurationReplicatedDisksSchema
>

export const ReplicationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      associateDefaultSecurityGroup: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Replication Configuration associate default Application Migration Service Security Group.',
          ),
        ),
      ]),
      bandwidthThrottling: v.intersect([
        PositiveIntegerSchema,
        v.pipe(v.any(), v.description('Replication Configuration set bandwidth throttling.')),
      ]),
      createPublicIP: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Replication Configuration create Public IP.')),
      ]),
      dataPlaneRouting: v.intersect([
        ReplicationConfigurationDataPlaneRoutingSchema,
        v.pipe(v.any(), v.description('Replication Configuration data plane routing.')),
      ]),
      defaultLargeStagingDiskType: v.intersect([
        ReplicationConfigurationDefaultLargeStagingDiskTypeSchema,
        v.pipe(
          v.any(),
          v.description('Replication Configuration use default large Staging Disks.'),
        ),
      ]),
      ebsEncryption: v.intersect([
        ReplicationConfigurationEbsEncryptionSchema,
        v.pipe(v.any(), v.description('Replication Configuration EBS encryption.')),
      ]),
      ebsEncryptionKeyArn: v.intersect([
        ARNSchema,
        v.pipe(v.any(), v.description('Replication Configuration EBS encryption key ARN.')),
      ]),
      name: v.intersect([
        SmallBoundedStringSchema,
        v.pipe(v.any(), v.description('Replication Configuration name.')),
      ]),
      replicatedDisks: v.intersect([
        ReplicationConfigurationReplicatedDisksSchema,
        v.pipe(v.any(), v.description('Replication Configuration replicated disks.')),
      ]),
      replicationServerInstanceType: v.intersect([
        EC2InstanceTypeSchema,
        v.pipe(
          v.any(),
          v.description('Replication Configuration Replication Server instance type.'),
        ),
      ]),
      replicationServersSecurityGroupsIDs: v.intersect([
        ReplicationServersSecurityGroupsIDsSchema,
        v.pipe(
          v.any(),
          v.description('Replication Configuration Replication Server Security Group IDs.'),
        ),
      ]),
      sourceServerID: v.intersect([
        SourceServerIDSchema,
        v.pipe(v.any(), v.description('Replication Configuration Source Server ID.')),
      ]),
      stagingAreaSubnetId: v.intersect([
        SubnetIDSchema,
        v.pipe(v.any(), v.description('Replication Configuration Staging Area subnet ID.')),
      ]),
      stagingAreaTags: v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('Replication Configuration Staging Area tags.')),
      ]),
      useDedicatedReplicationServer: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Replication Configuration use Dedicated Replication Server.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ReplicationConfiguration' }),
)

export type ReplicationConfiguration = v.InferOutput<typeof ReplicationConfigurationSchema>

export const InitializeServiceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'InitializeServiceResponse' }),
)

export type InitializeServiceResponse = v.InferOutput<typeof InitializeServiceResponseSchema>

export const ApplicationsListSchema = v.pipe(
  v.array(ApplicationSchema),
  v.metadata({ ref: 'ApplicationsList' }),
)

export type ApplicationsList = v.InferOutput<typeof ApplicationsListSchema>

export const ListApplicationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.intersect([
        ApplicationsListSchema,
        v.pipe(v.any(), v.description('Applications list.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('Response next token.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListApplicationsResponse' }),
)

export type ListApplicationsResponse = v.InferOutput<typeof ListApplicationsResponseSchema>

export const ApplicationIDsFilterSchema = v.pipe(
  v.pipe(v.array(ApplicationIDSchema), v.minLength(0), v.maxLength(200)),
  v.metadata({ ref: 'ApplicationIDsFilter' }),
)

export type ApplicationIDsFilter = v.InferOutput<typeof ApplicationIDsFilterSchema>

export const WaveIDsFilterSchema = v.pipe(
  v.pipe(v.array(WaveIDSchema), v.minLength(0), v.maxLength(200)),
  v.metadata({ ref: 'WaveIDsFilter' }),
)

export type WaveIDsFilter = v.InferOutput<typeof WaveIDsFilterSchema>

export const ExportErrorDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        rawError: v.intersect([
          LargeBoundedStringSchema,
          v.pipe(v.any(), v.description('Export errors data raw error.')),
        ]),
      }),
    ),
    v.description('Export errors data.'),
  ),
  v.metadata({ ref: 'ExportErrorData' }),
)

export type ExportErrorData = v.InferOutput<typeof ExportErrorDataSchema>

export const ExportTaskErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        errorData: v.intersect([
          ExportErrorDataSchema,
          v.pipe(v.any(), v.description('Export task error data.')),
        ]),
        errorDateTime: v.intersect([
          ISO8601DatetimeStringSchema,
          v.pipe(v.any(), v.description('Export task error datetime.')),
        ]),
      }),
    ),
    v.description('Export task error.'),
  ),
  v.metadata({ ref: 'ExportTaskError' }),
)

export type ExportTaskError = v.InferOutput<typeof ExportTaskErrorSchema>

export const ExportErrorsSchema = v.pipe(
  v.array(ExportTaskErrorSchema),
  v.metadata({ ref: 'ExportErrors' }),
)

export type ExportErrors = v.InferOutput<typeof ExportErrorsSchema>

export const ListExportErrorsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        items: v.intersect([
          ExportErrorsSchema,
          v.pipe(v.any(), v.description('List export errors response items.')),
        ]),
        nextToken: v.intersect([
          PaginationTokenSchema,
          v.pipe(v.any(), v.description('List export errors response next token.')),
        ]),
      }),
    ),
    v.description('List export errors response.'),
  ),
  v.metadata({ ref: 'ListExportErrorsResponse' }),
)

export type ListExportErrorsResponse = v.InferOutput<typeof ListExportErrorsResponseSchema>

export const ExportIDSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^export-[0-9a-zA-Z]{17}$/), v.codePoints(24)),
  v.metadata({ ref: 'ExportID' }),
)

export type ExportID = v.InferOutput<typeof ExportIDSchema>

export const FloatSchema = v.pipe(
  v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  v.metadata({ ref: 'Float' }),
)

export type Float = v.InferOutput<typeof FloatSchema>

export const S3BucketNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9.\-_]{1,255}$/)),
  v.metadata({ ref: 'S3BucketName' }),
)

export type S3BucketName = v.InferOutput<typeof S3BucketNameSchema>

export const AccountIDSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9]{12,}/), v.codePoints(12)),
  v.metadata({ ref: 'AccountID' }),
)

export type AccountID = v.InferOutput<typeof AccountIDSchema>

export const S3KeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[^\x00]{1,1020}\.csv$/)),
  v.metadata({ ref: 'S3Key' }),
)

export type S3Key = v.InferOutput<typeof S3KeySchema>

export const ExportStatusSchema = v.pipe(
  v.picklist(['PENDING', 'STARTED', 'FAILED', 'SUCCEEDED']),
  v.metadata({ ref: 'ExportStatus' }),
)

export type ExportStatus = v.InferOutput<typeof ExportStatusSchema>

export const ExportTaskSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        applicationsCount: v.intersect([
          PositiveIntegerSchema,
          v.pipe(v.any(), v.description('Export task summary applications count.')),
        ]),
        serversCount: v.intersect([
          PositiveIntegerSchema,
          v.pipe(v.any(), v.description('Export task summary servers count.')),
        ]),
        wavesCount: v.intersect([
          PositiveIntegerSchema,
          v.pipe(v.any(), v.description('Export task summary waves count.')),
        ]),
      }),
    ),
    v.description('Export task summary.'),
  ),
  v.metadata({ ref: 'ExportTaskSummary' }),
)

export type ExportTaskSummary = v.InferOutput<typeof ExportTaskSummarySchema>

export const ExportTaskSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        creationDateTime: v.intersect([
          ISO8601DatetimeStringSchema,
          v.pipe(v.any(), v.description('Export task creation datetime.')),
        ]),
        endDateTime: v.intersect([
          ISO8601DatetimeStringSchema,
          v.pipe(v.any(), v.description('Export task end datetime.')),
        ]),
        exportID: v.intersect([ExportIDSchema, v.pipe(v.any(), v.description('Export task id.'))]),
        progressPercentage: v.intersect([
          FloatSchema,
          v.pipe(v.any(), v.description('Export task progress percentage.')),
        ]),
        s3Bucket: v.intersect([
          S3BucketNameSchema,
          v.pipe(v.any(), v.description('Export task s3 bucket.')),
        ]),
        s3BucketOwner: v.intersect([
          AccountIDSchema,
          v.pipe(v.any(), v.description('Export task s3 bucket owner.')),
        ]),
        s3Key: v.intersect([S3KeySchema, v.pipe(v.any(), v.description('Export task s3 key.'))]),
        status: v.intersect([
          ExportStatusSchema,
          v.pipe(v.any(), v.description('Export task status.')),
        ]),
        summary: v.intersect([
          ExportTaskSummarySchema,
          v.pipe(v.any(), v.description('Export task summary.')),
        ]),
      }),
    ),
    v.description('Export task.'),
  ),
  v.metadata({ ref: 'ExportTask' }),
)

export type ExportTask = v.InferOutput<typeof ExportTaskSchema>

export const ExportsListSchema = v.pipe(
  v.array(ExportTaskSchema),
  v.metadata({ ref: 'ExportsList' }),
)

export type ExportsList = v.InferOutput<typeof ExportsListSchema>

export const ListExportsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        items: v.intersect([
          ExportsListSchema,
          v.pipe(v.any(), v.description('List export response items.')),
        ]),
        nextToken: v.intersect([
          PaginationTokenSchema,
          v.pipe(v.any(), v.description('List export response next token.')),
        ]),
      }),
    ),
    v.description('List export response.'),
  ),
  v.metadata({ ref: 'ListExportsResponse' }),
)

export type ListExportsResponse = v.InferOutput<typeof ListExportsResponseSchema>

export const ListExportsRequestFiltersExportIDsSchema = v.pipe(
  v.pipe(v.array(ExportIDSchema), v.minLength(0), v.maxLength(10)),
  v.metadata({ ref: 'ListExportsRequestFiltersExportIDs' }),
)

export type ListExportsRequestFiltersExportIDs = v.InferOutput<
  typeof ListExportsRequestFiltersExportIDsSchema
>

export const ImportErrorDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        applicationID: v.intersect([
          ApplicationIDSchema,
          v.pipe(v.any(), v.description('Import error data application ID.')),
        ]),
        ec2LaunchTemplateID: v.intersect([
          BoundedStringSchema,
          v.pipe(v.any(), v.description('Import error data ec2 LaunchTemplate ID.')),
        ]),
        rawError: v.intersect([
          LargeBoundedStringSchema,
          v.pipe(v.any(), v.description('Import error data raw error.')),
        ]),
        rowNumber: v.intersect([
          PositiveIntegerSchema,
          v.pipe(v.any(), v.description('Import error data row number.')),
        ]),
        sourceServerID: v.intersect([
          SourceServerIDSchema,
          v.pipe(v.any(), v.description('Import error data source server ID.')),
        ]),
        waveID: v.intersect([
          WaveIDSchema,
          v.pipe(v.any(), v.description('Import error data wave id.')),
        ]),
      }),
    ),
    v.description('Import error data.'),
  ),
  v.metadata({ ref: 'ImportErrorData' }),
)

export type ImportErrorData = v.InferOutput<typeof ImportErrorDataSchema>

export const ImportErrorTypeSchema = v.pipe(
  v.picklist(['VALIDATION_ERROR', 'PROCESSING_ERROR']),
  v.metadata({ ref: 'ImportErrorType' }),
)

export type ImportErrorType = v.InferOutput<typeof ImportErrorTypeSchema>

export const ImportTaskErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        errorData: v.intersect([
          ImportErrorDataSchema,
          v.pipe(v.any(), v.description('Import task error data.')),
        ]),
        errorDateTime: v.intersect([
          ISO8601DatetimeStringSchema,
          v.pipe(v.any(), v.description('Import task error datetime.')),
        ]),
        errorType: v.intersect([
          ImportErrorTypeSchema,
          v.pipe(v.any(), v.description('Import task error type.')),
        ]),
      }),
    ),
    v.description('Import task error.'),
  ),
  v.metadata({ ref: 'ImportTaskError' }),
)

export type ImportTaskError = v.InferOutput<typeof ImportTaskErrorSchema>

export const ImportErrorsSchema = v.pipe(
  v.array(ImportTaskErrorSchema),
  v.metadata({ ref: 'ImportErrors' }),
)

export type ImportErrors = v.InferOutput<typeof ImportErrorsSchema>

export const ListImportErrorsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        items: v.intersect([
          ImportErrorsSchema,
          v.pipe(v.any(), v.description('List imports errors response items.')),
        ]),
        nextToken: v.intersect([
          PaginationTokenSchema,
          v.pipe(v.any(), v.description('List imports errors response next token.')),
        ]),
      }),
    ),
    v.description('List imports errors response.'),
  ),
  v.metadata({ ref: 'ListImportErrorsResponse' }),
)

export type ListImportErrorsResponse = v.InferOutput<typeof ListImportErrorsResponseSchema>

export const ImportIDSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^import-[0-9a-zA-Z]{17}$/), v.codePoints(24)),
  v.metadata({ ref: 'ImportID' }),
)

export type ImportID = v.InferOutput<typeof ImportIDSchema>

export const S3BucketSourceSchema = v.pipe(
  v.pipe(
    v.object({
      s3Bucket: v.intersect([
        S3BucketNameSchema,
        v.pipe(v.any(), v.description('S3 bucket source s3 bucket.')),
      ]),
      s3BucketOwner: v.optional(
        v.intersect([
          AccountIDSchema,
          v.pipe(v.any(), v.description('S3 bucket source s3 bucket owner.')),
        ]),
      ),
      s3Key: v.intersect([S3KeySchema, v.pipe(v.any(), v.description('S3 bucket source s3 key.'))]),
    }),
    v.description('S3 bucket source.'),
  ),
  v.metadata({ ref: 'S3BucketSource' }),
)

export type S3BucketSource = v.InferOutput<typeof S3BucketSourceSchema>

export const ImportStatusSchema = v.pipe(
  v.picklist(['PENDING', 'STARTED', 'FAILED', 'SUCCEEDED']),
  v.metadata({ ref: 'ImportStatus' }),
)

export type ImportStatus = v.InferOutput<typeof ImportStatusSchema>

export const ImportTaskSummaryApplicationsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createdCount: v.intersect([
          PositiveIntegerSchema,
          v.pipe(v.any(), v.description('Import task summary applications created count.')),
        ]),
        modifiedCount: v.intersect([
          PositiveIntegerSchema,
          v.pipe(v.any(), v.description('Import task summary applications modified count.')),
        ]),
      }),
    ),
    v.description('Import task summary applications.'),
  ),
  v.metadata({ ref: 'ImportTaskSummaryApplications' }),
)

export type ImportTaskSummaryApplications = v.InferOutput<
  typeof ImportTaskSummaryApplicationsSchema
>

export const ImportTaskSummaryServersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createdCount: v.intersect([
          PositiveIntegerSchema,
          v.pipe(v.any(), v.description('Import task summary servers created count.')),
        ]),
        modifiedCount: v.intersect([
          PositiveIntegerSchema,
          v.pipe(v.any(), v.description('Import task summary servers modified count.')),
        ]),
      }),
    ),
    v.description('Import task summary servers.'),
  ),
  v.metadata({ ref: 'ImportTaskSummaryServers' }),
)

export type ImportTaskSummaryServers = v.InferOutput<typeof ImportTaskSummaryServersSchema>

export const ImportTaskSummaryWavesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createdCount: v.intersect([
          PositiveIntegerSchema,
          v.pipe(v.any(), v.description('Import task summery waves created count.')),
        ]),
        modifiedCount: v.intersect([
          PositiveIntegerSchema,
          v.pipe(v.any(), v.description('Import task summery waves modified count.')),
        ]),
      }),
    ),
    v.description('Import task summery waves.'),
  ),
  v.metadata({ ref: 'ImportTaskSummaryWaves' }),
)

export type ImportTaskSummaryWaves = v.InferOutput<typeof ImportTaskSummaryWavesSchema>

export const ImportTaskSummarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        applications: v.intersect([
          ImportTaskSummaryApplicationsSchema,
          v.pipe(v.any(), v.description('Import task summary applications.')),
        ]),
        servers: v.intersect([
          ImportTaskSummaryServersSchema,
          v.pipe(v.any(), v.description('Import task summary servers.')),
        ]),
        waves: v.intersect([
          ImportTaskSummaryWavesSchema,
          v.pipe(v.any(), v.description('Import task summary waves.')),
        ]),
      }),
    ),
    v.description('Import task summary.'),
  ),
  v.metadata({ ref: 'ImportTaskSummary' }),
)

export type ImportTaskSummary = v.InferOutput<typeof ImportTaskSummarySchema>

export const ImportTaskSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        creationDateTime: v.intersect([
          ISO8601DatetimeStringSchema,
          v.pipe(v.any(), v.description('Import task creation datetime.')),
        ]),
        endDateTime: v.intersect([
          ISO8601DatetimeStringSchema,
          v.pipe(v.any(), v.description('Import task end datetime.')),
        ]),
        importID: v.intersect([ImportIDSchema, v.pipe(v.any(), v.description('Import task id.'))]),
        progressPercentage: v.intersect([
          FloatSchema,
          v.pipe(v.any(), v.description('Import task progress percentage.')),
        ]),
        s3BucketSource: v.intersect([
          S3BucketSourceSchema,
          v.pipe(v.any(), v.description('Import task s3 bucket source.')),
        ]),
        status: v.intersect([
          ImportStatusSchema,
          v.pipe(v.any(), v.description('Import task status.')),
        ]),
        summary: v.intersect([
          ImportTaskSummarySchema,
          v.pipe(v.any(), v.description('Import task summary.')),
        ]),
      }),
    ),
    v.description('Import task.'),
  ),
  v.metadata({ ref: 'ImportTask' }),
)

export type ImportTask = v.InferOutput<typeof ImportTaskSchema>

export const ImportListSchema = v.pipe(v.array(ImportTaskSchema), v.metadata({ ref: 'ImportList' }))

export type ImportList = v.InferOutput<typeof ImportListSchema>

export const ListImportsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        items: v.intersect([
          ImportListSchema,
          v.pipe(v.any(), v.description('List import response items.')),
        ]),
        nextToken: v.intersect([
          PaginationTokenSchema,
          v.pipe(v.any(), v.description('List import response next token.')),
        ]),
      }),
    ),
    v.description('List import response.'),
  ),
  v.metadata({ ref: 'ListImportsResponse' }),
)

export type ListImportsResponse = v.InferOutput<typeof ListImportsResponseSchema>

export const ImportIDsFilterSchema = v.pipe(
  v.pipe(v.array(ImportIDSchema), v.minLength(0), v.maxLength(10)),
  v.metadata({ ref: 'ImportIDsFilter' }),
)

export type ImportIDsFilter = v.InferOutput<typeof ImportIDsFilterSchema>

export const ActionIDSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9a-zA-Z]$/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'ActionID' }),
)

export type ActionID = v.InferOutput<typeof ActionIDSchema>

export const ActionNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[^\s\x00]( *[^\s\x00])*$/),
    v.minCodePoints(1),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'ActionName' }),
)

export type ActionName = v.InferOutput<typeof ActionNameSchema>

export const ActionCategorySchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ActionCategory' }),
)

export type ActionCategory = v.InferOutput<typeof ActionCategorySchema>

export const ActionDescriptionSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[0-9a-zA-Z ():\/.,'-_#*; ]*$/),
    v.minCodePoints(0),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'ActionDescription' }),
)

export type ActionDescription = v.InferOutput<typeof ActionDescriptionSchema>

export const DocumentVersionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(\$DEFAULT|\$LATEST|[0-9]+)$/)),
  v.metadata({ ref: 'DocumentVersion' }),
)

export type DocumentVersion = v.InferOutput<typeof DocumentVersionSchema>

export const OrderTypeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1001), v.maxValue(10000)),
  v.metadata({ ref: 'OrderType' }),
)

export type OrderType = v.InferOutput<typeof OrderTypeSchema>

export const SourceServerActionDocumentSchema = v.pipe(
  v.partial(
    v.object({
      actionID: v.intersect([
        ActionIDSchema,
        v.pipe(v.any(), v.description('Source server post migration custom action ID.')),
      ]),
      actionName: v.intersect([
        ActionNameSchema,
        v.pipe(v.any(), v.description('Source server post migration custom action name.')),
      ]),
      active: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Source server post migration custom action active status.')),
      ]),
      category: v.intersect([
        ActionCategorySchema,
        v.pipe(v.any(), v.description('Source server post migration custom action category.')),
      ]),
      description: v.intersect([
        ActionDescriptionSchema,
        v.pipe(v.any(), v.description('Source server post migration custom action description.')),
      ]),
      documentIdentifier: v.intersect([
        BoundedStringSchema,
        v.pipe(
          v.any(),
          v.description('Source server post migration custom action document identifier.'),
        ),
      ]),
      documentVersion: v.intersect([
        DocumentVersionSchema,
        v.pipe(
          v.any(),
          v.description('Source server post migration custom action document version.'),
        ),
      ]),
      externalParameters: v.intersect([
        SsmDocumentExternalParametersSchema,
        v.pipe(
          v.any(),
          v.description('Source server post migration custom action external parameters.'),
        ),
      ]),
      mustSucceedForCutover: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Source server post migration custom action must succeed for cutover.'),
        ),
      ]),
      order: v.intersect([
        OrderTypeSchema,
        v.pipe(v.any(), v.description('Source server post migration custom action order.')),
      ]),
      parameters: v.intersect([
        SsmDocumentParametersSchema,
        v.pipe(v.any(), v.description('Source server post migration custom action parameters.')),
      ]),
      timeoutSeconds: v.intersect([
        StrictlyPositiveIntegerSchema,
        v.pipe(
          v.any(),
          v.description('Source server post migration custom action timeout in seconds.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'SourceServerActionDocument' }),
)

export type SourceServerActionDocument = v.InferOutput<typeof SourceServerActionDocumentSchema>

export const SourceServerActionDocumentsSchema = v.pipe(
  v.pipe(v.array(SourceServerActionDocumentSchema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'SourceServerActionDocuments' }),
)

export type SourceServerActionDocuments = v.InferOutput<typeof SourceServerActionDocumentsSchema>

export const ListSourceServerActionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.intersect([
        SourceServerActionDocumentsSchema,
        v.pipe(v.any(), v.description('List of source server post migration custom actions.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Next token returned when listing source server post migration custom actions.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListSourceServerActionsResponse' }),
)

export type ListSourceServerActionsResponse = v.InferOutput<
  typeof ListSourceServerActionsResponseSchema
>

export const ActionIDsSchema = v.pipe(
  v.pipe(v.array(ActionIDSchema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'ActionIDs' }),
)

export type ActionIDs = v.InferOutput<typeof ActionIDsSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      tags: v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('List tags for resource response.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const InternalServerExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerException' }),
)

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const OperatingSystemStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(linux|windows)$/)),
  v.metadata({ ref: 'OperatingSystemString' }),
)

export type OperatingSystemString = v.InferOutput<typeof OperatingSystemStringSchema>

export const TemplateActionDocumentSchema = v.pipe(
  v.partial(
    v.object({
      actionID: v.intersect([
        ActionIDSchema,
        v.pipe(v.any(), v.description('Template post migration custom action ID.')),
      ]),
      actionName: v.intersect([
        BoundedStringSchema,
        v.pipe(v.any(), v.description('Template post migration custom action name.')),
      ]),
      active: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Template post migration custom action active status.')),
      ]),
      category: v.intersect([
        ActionCategorySchema,
        v.pipe(v.any(), v.description('Template post migration custom action category.')),
      ]),
      description: v.intersect([
        ActionDescriptionSchema,
        v.pipe(v.any(), v.description('Template post migration custom action description.')),
      ]),
      documentIdentifier: v.intersect([
        BoundedStringSchema,
        v.pipe(
          v.any(),
          v.description('Template post migration custom action document identifier.'),
        ),
      ]),
      documentVersion: v.intersect([
        DocumentVersionSchema,
        v.pipe(v.any(), v.description('Template post migration custom action document version.')),
      ]),
      externalParameters: v.intersect([
        SsmDocumentExternalParametersSchema,
        v.pipe(
          v.any(),
          v.description('Template post migration custom action external parameters.'),
        ),
      ]),
      mustSucceedForCutover: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Template post migration custom action must succeed for cutover.'),
        ),
      ]),
      operatingSystem: v.intersect([
        OperatingSystemStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Operating system eligible for this template post migration custom action.',
          ),
        ),
      ]),
      order: v.intersect([
        OrderTypeSchema,
        v.pipe(v.any(), v.description('Template post migration custom action order.')),
      ]),
      parameters: v.intersect([
        SsmDocumentParametersSchema,
        v.pipe(v.any(), v.description('Template post migration custom action parameters.')),
      ]),
      timeoutSeconds: v.intersect([
        StrictlyPositiveIntegerSchema,
        v.pipe(v.any(), v.description('Template post migration custom action timeout in seconds.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'TemplateActionDocument' }),
)

export type TemplateActionDocument = v.InferOutput<typeof TemplateActionDocumentSchema>

export const TemplateActionDocumentsSchema = v.pipe(
  v.pipe(v.array(TemplateActionDocumentSchema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'TemplateActionDocuments' }),
)

export type TemplateActionDocuments = v.InferOutput<typeof TemplateActionDocumentsSchema>

export const ListTemplateActionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.intersect([
        TemplateActionDocumentsSchema,
        v.pipe(v.any(), v.description('List of template post migration custom actions.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description('Next token returned when listing template post migration custom actions.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTemplateActionsResponse' }),
)

export type ListTemplateActionsResponse = v.InferOutput<typeof ListTemplateActionsResponseSchema>

export const WavesListSchema = v.pipe(v.array(WaveSchema), v.metadata({ ref: 'WavesList' }))

export type WavesList = v.InferOutput<typeof WavesListSchema>

export const ListWavesResponseSchema = v.pipe(
  v.partial(
    v.object({
      items: v.intersect([WavesListSchema, v.pipe(v.any(), v.description('Waves list.'))]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('Response next token.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListWavesResponse' }),
)

export type ListWavesResponse = v.InferOutput<typeof ListWavesResponseSchema>

export const RemoveSourceServerActionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RemoveSourceServerActionResponse' }),
)

export type RemoveSourceServerActionResponse = v.InferOutput<
  typeof RemoveSourceServerActionResponseSchema
>

export const RemoveTemplateActionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RemoveTemplateActionResponse' }),
)

export type RemoveTemplateActionResponse = v.InferOutput<typeof RemoveTemplateActionResponseSchema>

export const StartCutoverResponseSchema = v.pipe(
  v.partial(
    v.object({
      job: v.intersect([JobSchema, v.pipe(v.any(), v.description('Start Cutover Job response.'))]),
    }),
  ),
  v.metadata({ ref: 'StartCutoverResponse' }),
)

export type StartCutoverResponse = v.InferOutput<typeof StartCutoverResponseSchema>

export const StartExportResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        exportTask: v.intersect([
          ExportTaskSchema,
          v.pipe(v.any(), v.description('Start export response export task.')),
        ]),
      }),
    ),
    v.description('Start export response.'),
  ),
  v.metadata({ ref: 'StartExportResponse' }),
)

export type StartExportResponse = v.InferOutput<typeof StartExportResponseSchema>

export const StartImportResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        importTask: v.intersect([
          ImportTaskSchema,
          v.pipe(v.any(), v.description('Start import response import task.')),
        ]),
      }),
    ),
    v.description('Start import response.'),
  ),
  v.metadata({ ref: 'StartImportResponse' }),
)

export type StartImportResponse = v.InferOutput<typeof StartImportResponseSchema>

export const StartTestResponseSchema = v.pipe(
  v.partial(
    v.object({
      job: v.intersect([JobSchema, v.pipe(v.any(), v.description('Start Test Job response.'))]),
    }),
  ),
  v.metadata({ ref: 'StartTestResponse' }),
)

export type StartTestResponse = v.InferOutput<typeof StartTestResponseSchema>

export const TerminateTargetInstancesResponseSchema = v.pipe(
  v.partial(
    v.object({
      job: v.intersect([
        JobSchema,
        v.pipe(v.any(), v.description('Terminate Target instance Job response.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'TerminateTargetInstancesResponse' }),
)

export type TerminateTargetInstancesResponse = v.InferOutput<
  typeof TerminateTargetInstancesResponseSchema
>

export const TagKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const ApplicationIDsSchema = v.pipe(
  v.pipe(v.array(ApplicationIDSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'ApplicationIDs' }),
)

export type ApplicationIDs = v.InferOutput<typeof ApplicationIDsSchema>

export const ArchiveApplicationRequestSchema = v.pipe(
  v.object({
    applicationID: v.intersect([
      ApplicationIDSchema,
      v.pipe(v.any(), v.description('Application ID.')),
    ]),
  }),
  v.metadata({ ref: 'ArchiveApplicationRequest' }),
)

export type ArchiveApplicationRequest = v.InferOutput<typeof ArchiveApplicationRequestSchema>

export const ArchiveWaveRequestSchema = v.pipe(
  v.object({ waveID: v.intersect([WaveIDSchema, v.pipe(v.any(), v.description('Wave ID.'))]) }),
  v.metadata({ ref: 'ArchiveWaveRequest' }),
)

export type ArchiveWaveRequest = v.InferOutput<typeof ArchiveWaveRequestSchema>

export const AssociateApplicationsRequestSchema = v.pipe(
  v.object({
    applicationIDs: v.intersect([
      ApplicationIDsSchema,
      v.pipe(v.any(), v.description('Application IDs list.')),
    ]),
    waveID: v.intersect([WaveIDSchema, v.pipe(v.any(), v.description('Wave ID.'))]),
  }),
  v.metadata({ ref: 'AssociateApplicationsRequest' }),
)

export type AssociateApplicationsRequest = v.InferOutput<typeof AssociateApplicationsRequestSchema>

export const AssociateSourceServersRequestSourceServerIDsSchema = v.pipe(
  v.pipe(v.array(SourceServerIDSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'AssociateSourceServersRequestSourceServerIDs' }),
)

export type AssociateSourceServersRequestSourceServerIDs = v.InferOutput<
  typeof AssociateSourceServersRequestSourceServerIDsSchema
>

export const AssociateSourceServersRequestSchema = v.pipe(
  v.object({
    applicationID: v.intersect([
      ApplicationIDSchema,
      v.pipe(v.any(), v.description('Application ID.')),
    ]),
    sourceServerIDs: v.intersect([
      AssociateSourceServersRequestSourceServerIDsSchema,
      v.pipe(v.any(), v.description('Source server IDs list.')),
    ]),
  }),
  v.metadata({ ref: 'AssociateSourceServersRequest' }),
)

export type AssociateSourceServersRequest = v.InferOutput<
  typeof AssociateSourceServersRequestSchema
>

export const ChangeServerLifeCycleStateSourceServerLifecycleSchema = v.pipe(
  v.pipe(
    v.object({
      state: v.intersect([
        ChangeServerLifeCycleStateSourceServerLifecycleStateSchema,
        v.pipe(
          v.any(),
          v.description('The request to change the source server migration lifecycle state.'),
        ),
      ]),
    }),
    v.description('The request to change the source server migration lifecycle state.'),
  ),
  v.metadata({ ref: 'ChangeServerLifeCycleStateSourceServerLifecycle' }),
)

export type ChangeServerLifeCycleStateSourceServerLifecycle = v.InferOutput<
  typeof ChangeServerLifeCycleStateSourceServerLifecycleSchema
>

export const ChangeServerLifeCycleStateRequestSchema = v.pipe(
  v.object({
    lifeCycle: v.intersect([
      ChangeServerLifeCycleStateSourceServerLifecycleSchema,
      v.pipe(
        v.any(),
        v.description('The request to change the source server migration lifecycle state.'),
      ),
    ]),
    sourceServerID: v.intersect([
      SourceServerIDSchema,
      v.pipe(
        v.any(),
        v.description(
          'The request to change the source server migration lifecycle state by source server ID.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'ChangeServerLifeCycleStateRequest' }),
)

export type ChangeServerLifeCycleStateRequest = v.InferOutput<
  typeof ChangeServerLifeCycleStateRequestSchema
>

export const ClientIdempotencyTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
  v.metadata({ ref: 'ClientIdempotencyToken' }),
)

export type ClientIdempotencyToken = v.InferOutput<typeof ClientIdempotencyTokenSchema>

export const CreateApplicationRequestSchema = v.pipe(
  v.object({
    description: v.optional(
      v.intersect([
        ApplicationDescriptionSchema,
        v.pipe(v.any(), v.description('Application description.')),
      ]),
    ),
    name: v.intersect([ApplicationNameSchema, v.pipe(v.any(), v.description('Application name.'))]),
    tags: v.optional(
      v.intersect([TagsMapSchema, v.pipe(v.any(), v.description('Application tags.'))]),
    ),
  }),
  v.metadata({ ref: 'CreateApplicationRequest' }),
)

export type CreateApplicationRequest = v.InferOutput<typeof CreateApplicationRequestSchema>

export const CreateLaunchConfigurationTemplateRequestSchema = v.pipe(
  v.partial(
    v.object({
      associatePublicIpAddress: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Associate public Ip address.')),
      ]),
      bootMode: v.intersect([
        BootModeSchema,
        v.pipe(v.any(), v.description('Launch configuration template boot mode.')),
      ]),
      copyPrivateIp: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Copy private Ip.')),
      ]),
      copyTags: v.intersect([BooleanSchema, v.pipe(v.any(), v.description('Copy tags.'))]),
      enableMapAutoTagging: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Enable map auto tagging.')),
      ]),
      largeVolumeConf: v.intersect([
        LaunchTemplateDiskConfSchema,
        v.pipe(v.any(), v.description('Large volume config.')),
      ]),
      launchDisposition: v.intersect([
        LaunchDispositionSchema,
        v.pipe(v.any(), v.description('Launch disposition.')),
      ]),
      licensing: LicensingSchema,
      mapAutoTaggingMpeID: v.intersect([
        TagValueSchema,
        v.pipe(v.any(), v.description('Launch configuration template map auto tagging MPE ID.')),
      ]),
      postLaunchActions: v.intersect([
        PostLaunchActionsSchema,
        v.pipe(v.any(), v.description('Launch configuration template post launch actions.')),
      ]),
      smallVolumeConf: v.intersect([
        LaunchTemplateDiskConfSchema,
        v.pipe(v.any(), v.description('Small volume config.')),
      ]),
      smallVolumeMaxSize: v.intersect([
        PositiveIntegerSchema,
        v.pipe(v.any(), v.description('Small volume maximum size.')),
      ]),
      tags: v.intersect([
        TagsMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'Request to associate tags during creation of a Launch Configuration Template.',
          ),
        ),
      ]),
      targetInstanceTypeRightSizingMethod: v.intersect([
        TargetInstanceTypeRightSizingMethodSchema,
        v.pipe(v.any(), v.description('Target instance type right-sizing method.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateLaunchConfigurationTemplateRequest' }),
)

export type CreateLaunchConfigurationTemplateRequest = v.InferOutput<
  typeof CreateLaunchConfigurationTemplateRequestSchema
>

export const CreateReplicationConfigurationTemplateRequestSchema = v.pipe(
  v.object({
    associateDefaultSecurityGroup: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Request to associate the default Application Migration Service Security group with the Replication Settings template.',
        ),
      ),
    ]),
    bandwidthThrottling: v.intersect([
      PositiveIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'Request to configure bandwidth throttling during Replication Settings template creation.',
        ),
      ),
    ]),
    createPublicIP: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description('Request to create Public IP during Replication Settings template creation.'),
      ),
    ]),
    dataPlaneRouting: v.intersect([
      ReplicationConfigurationDataPlaneRoutingSchema,
      v.pipe(
        v.any(),
        v.description(
          'Request to configure data plane routing during Replication Settings template creation.',
        ),
      ),
    ]),
    defaultLargeStagingDiskType: v.intersect([
      ReplicationConfigurationDefaultLargeStagingDiskTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Request to configure the default large staging disk EBS volume type during Replication Settings template creation.',
        ),
      ),
    ]),
    ebsEncryption: v.intersect([
      ReplicationConfigurationEbsEncryptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Request to configure EBS encryption during Replication Settings template creation.',
        ),
      ),
    ]),
    ebsEncryptionKeyArn: v.optional(
      v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'Request to configure an EBS encryption key during Replication Settings template creation.',
          ),
        ),
      ]),
    ),
    replicationServerInstanceType: v.intersect([
      EC2InstanceTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Request to configure the Replication Server instance type during Replication Settings template creation.',
        ),
      ),
    ]),
    replicationServersSecurityGroupsIDs: v.intersect([
      ReplicationServersSecurityGroupsIDsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Request to configure the Replication Server Security group ID during Replication Settings template creation.',
        ),
      ),
    ]),
    stagingAreaSubnetId: v.intersect([
      SubnetIDSchema,
      v.pipe(
        v.any(),
        v.description(
          'Request to configure the Staging Area subnet ID during Replication Settings template creation.',
        ),
      ),
    ]),
    stagingAreaTags: v.intersect([
      TagsMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'Request to configure Staging Area tags during Replication Settings template creation.',
        ),
      ),
    ]),
    tags: v.optional(
      v.intersect([
        TagsMapSchema,
        v.pipe(
          v.any(),
          v.description('Request to configure tags during Replication Settings template creation.'),
        ),
      ]),
    ),
    useDedicatedReplicationServer: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Request to use Dedicated Replication Servers during Replication Settings template creation.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateReplicationConfigurationTemplateRequest' }),
)

export type CreateReplicationConfigurationTemplateRequest = v.InferOutput<
  typeof CreateReplicationConfigurationTemplateRequestSchema
>

export const CreateWaveRequestSchema = v.pipe(
  v.object({
    description: v.optional(
      v.intersect([WaveDescriptionSchema, v.pipe(v.any(), v.description('Wave description.'))]),
    ),
    name: v.intersect([WaveNameSchema, v.pipe(v.any(), v.description('Wave name.'))]),
    tags: v.optional(v.intersect([TagsMapSchema, v.pipe(v.any(), v.description('Wave tags.'))])),
  }),
  v.metadata({ ref: 'CreateWaveRequest' }),
)

export type CreateWaveRequest = v.InferOutput<typeof CreateWaveRequestSchema>

export const DeleteApplicationRequestSchema = v.pipe(
  v.object({
    applicationID: v.intersect([
      ApplicationIDSchema,
      v.pipe(v.any(), v.description('Application ID.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteApplicationRequest' }),
)

export type DeleteApplicationRequest = v.InferOutput<typeof DeleteApplicationRequestSchema>

export const DeleteJobRequestSchema = v.pipe(
  v.object({
    jobID: v.intersect([
      JobIDSchema,
      v.pipe(v.any(), v.description('Request to delete Job from service by Job ID.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteJobRequest' }),
)

export type DeleteJobRequest = v.InferOutput<typeof DeleteJobRequestSchema>

export const DeleteLaunchConfigurationTemplateRequestSchema = v.pipe(
  v.object({
    launchConfigurationTemplateID: v.intersect([
      LaunchConfigurationTemplateIDSchema,
      v.pipe(v.any(), v.description('ID of resource to be deleted.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteLaunchConfigurationTemplateRequest' }),
)

export type DeleteLaunchConfigurationTemplateRequest = v.InferOutput<
  typeof DeleteLaunchConfigurationTemplateRequestSchema
>

export const DeleteReplicationConfigurationTemplateRequestSchema = v.pipe(
  v.object({
    replicationConfigurationTemplateID: v.intersect([
      ReplicationConfigurationTemplateIDSchema,
      v.pipe(
        v.any(),
        v.description(
          'Request to delete Replication Configuration Template from service by Replication Configuration Template ID.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteReplicationConfigurationTemplateRequest' }),
)

export type DeleteReplicationConfigurationTemplateRequest = v.InferOutput<
  typeof DeleteReplicationConfigurationTemplateRequestSchema
>

export const DeleteSourceServerRequestSchema = v.pipe(
  v.object({
    sourceServerID: v.intersect([
      SourceServerIDSchema,
      v.pipe(v.any(), v.description('Request to delete Source Server from service by Server ID.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteSourceServerRequest' }),
)

export type DeleteSourceServerRequest = v.InferOutput<typeof DeleteSourceServerRequestSchema>

export const DeleteVcenterClientRequestSchema = v.pipe(
  v.object({
    vcenterClientID: v.intersect([
      VcenterClientIDSchema,
      v.pipe(v.any(), v.description('ID of resource to be deleted.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteVcenterClientRequest' }),
)

export type DeleteVcenterClientRequest = v.InferOutput<typeof DeleteVcenterClientRequestSchema>

export const DeleteWaveRequestSchema = v.pipe(
  v.object({ waveID: v.intersect([WaveIDSchema, v.pipe(v.any(), v.description('Wave ID.'))]) }),
  v.metadata({ ref: 'DeleteWaveRequest' }),
)

export type DeleteWaveRequest = v.InferOutput<typeof DeleteWaveRequestSchema>

export const MaxResultsTypeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
  v.metadata({ ref: 'MaxResultsType' }),
)

export type MaxResultsType = v.InferOutput<typeof MaxResultsTypeSchema>

export const DescribeJobLogItemsRequestSchema = v.pipe(
  v.object({
    jobID: v.intersect([
      JobIDSchema,
      v.pipe(v.any(), v.description('Request to describe Job log job ID.')),
    ]),
    maxResults: v.optional(
      v.intersect([
        MaxResultsTypeSchema,
        v.pipe(v.any(), v.description('Request to describe Job log item maximum results.')),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('Request to describe Job log next token.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeJobLogItemsRequest' }),
)

export type DescribeJobLogItemsRequest = v.InferOutput<typeof DescribeJobLogItemsRequestSchema>

export const DescribeJobsRequestFiltersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fromDate: v.intersect([
          ISO8601DatetimeStringSchema,
          v.pipe(v.any(), v.description('Request to describe Job log filters by date.')),
        ]),
        jobIDs: v.intersect([
          DescribeJobsRequestFiltersJobIDsSchema,
          v.pipe(v.any(), v.description('Request to describe Job log filters by job ID.')),
        ]),
        toDate: v.intersect([
          ISO8601DatetimeStringSchema,
          v.pipe(v.any(), v.description('Request to describe job log items by last date.')),
        ]),
      }),
    ),
    v.description('Request to describe Job log filters.'),
  ),
  v.metadata({ ref: 'DescribeJobsRequestFilters' }),
)

export type DescribeJobsRequestFilters = v.InferOutput<typeof DescribeJobsRequestFiltersSchema>

export const DescribeJobsRequestSchema = v.pipe(
  v.partial(
    v.object({
      filters: v.intersect([
        DescribeJobsRequestFiltersSchema,
        v.pipe(v.any(), v.description('Request to describe Job log filters.')),
      ]),
      maxResults: v.intersect([
        MaxResultsTypeSchema,
        v.pipe(v.any(), v.description('Request to describe job log items by max results.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('Request to describe job log items by next token.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeJobsRequest' }),
)

export type DescribeJobsRequest = v.InferOutput<typeof DescribeJobsRequestSchema>

export const LaunchConfigurationTemplateIDsSchema = v.pipe(
  v.pipe(v.array(LaunchConfigurationTemplateIDSchema), v.minLength(0), v.maxLength(200)),
  v.metadata({ ref: 'LaunchConfigurationTemplateIDs' }),
)

export type LaunchConfigurationTemplateIDs = v.InferOutput<
  typeof LaunchConfigurationTemplateIDsSchema
>

export const DescribeLaunchConfigurationTemplatesRequestSchema = v.pipe(
  v.partial(
    v.object({
      launchConfigurationTemplateIDs: v.intersect([
        LaunchConfigurationTemplateIDsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Request to filter Launch Configuration Templates list by Launch Configuration Template ID.',
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsTypeSchema,
        v.pipe(
          v.any(),
          v.description('Maximum results to be returned in DescribeLaunchConfigurationTemplates.'),
        ),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Next pagination token returned from DescribeLaunchConfigurationTemplates.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeLaunchConfigurationTemplatesRequest' }),
)

export type DescribeLaunchConfigurationTemplatesRequest = v.InferOutput<
  typeof DescribeLaunchConfigurationTemplatesRequestSchema
>

export const ReplicationConfigurationTemplateIDsSchema = v.pipe(
  v.pipe(v.array(ReplicationConfigurationTemplateIDSchema), v.minLength(0), v.maxLength(200)),
  v.metadata({ ref: 'ReplicationConfigurationTemplateIDs' }),
)

export type ReplicationConfigurationTemplateIDs = v.InferOutput<
  typeof ReplicationConfigurationTemplateIDsSchema
>

export const DescribeReplicationConfigurationTemplatesRequestSchema = v.pipe(
  v.partial(
    v.object({
      maxResults: v.intersect([
        MaxResultsTypeSchema,
        v.pipe(
          v.any(),
          v.description('Request to describe Replication Configuration template by max results.'),
        ),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description('Request to describe Replication Configuration template by next token.'),
        ),
      ]),
      replicationConfigurationTemplateIDs: v.intersect([
        ReplicationConfigurationTemplateIDsSchema,
        v.pipe(
          v.any(),
          v.description('Request to describe Replication Configuration template by template IDs.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeReplicationConfigurationTemplatesRequest' }),
)

export type DescribeReplicationConfigurationTemplatesRequest = v.InferOutput<
  typeof DescribeReplicationConfigurationTemplatesRequestSchema
>

export const DescribeSourceServersRequestFiltersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        applicationIDs: v.intersect([
          DescribeSourceServersRequestApplicationIDsSchema,
          v.pipe(
            v.any(),
            v.description('Request to filter Source Servers list by application IDs.'),
          ),
        ]),
        isArchived: v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description('Request to filter Source Servers list by archived.')),
        ]),
        lifeCycleStates: v.intersect([
          LifeCycleStatesSchema,
          v.pipe(
            v.any(),
            v.description('Request to filter Source Servers list by life cycle states.'),
          ),
        ]),
        replicationTypes: v.intersect([
          ReplicationTypesSchema,
          v.pipe(
            v.any(),
            v.description('Request to filter Source Servers list by replication type.'),
          ),
        ]),
        sourceServerIDs: v.intersect([
          DescribeSourceServersRequestFiltersIDsSchema,
          v.pipe(
            v.any(),
            v.description('Request to filter Source Servers list by Source Server ID.'),
          ),
        ]),
      }),
    ),
    v.description('Request to filter Source Servers list.'),
  ),
  v.metadata({ ref: 'DescribeSourceServersRequestFilters' }),
)

export type DescribeSourceServersRequestFilters = v.InferOutput<
  typeof DescribeSourceServersRequestFiltersSchema
>

export const DescribeSourceServersRequestSchema = v.pipe(
  v.partial(
    v.object({
      filters: v.intersect([
        DescribeSourceServersRequestFiltersSchema,
        v.pipe(v.any(), v.description('Request to filter Source Servers list.')),
      ]),
      maxResults: v.intersect([
        MaxResultsTypeSchema,
        v.pipe(v.any(), v.description('Request to filter Source Servers list by maximum results.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('Request to filter Source Servers list by next token.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeSourceServersRequest' }),
)

export type DescribeSourceServersRequest = v.InferOutput<typeof DescribeSourceServersRequestSchema>

export const DescribeVcenterClientsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeVcenterClientsRequest' }),
)

export type DescribeVcenterClientsRequest = v.InferOutput<
  typeof DescribeVcenterClientsRequestSchema
>

export const DisassociateApplicationsRequestSchema = v.pipe(
  v.object({
    applicationIDs: v.intersect([
      ApplicationIDsSchema,
      v.pipe(v.any(), v.description('Application IDs list.')),
    ]),
    waveID: v.intersect([WaveIDSchema, v.pipe(v.any(), v.description('Wave ID.'))]),
  }),
  v.metadata({ ref: 'DisassociateApplicationsRequest' }),
)

export type DisassociateApplicationsRequest = v.InferOutput<
  typeof DisassociateApplicationsRequestSchema
>

export const DisassociateSourceServersRequestSourceServerIDsSchema = v.pipe(
  v.pipe(v.array(SourceServerIDSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'DisassociateSourceServersRequestSourceServerIDs' }),
)

export type DisassociateSourceServersRequestSourceServerIDs = v.InferOutput<
  typeof DisassociateSourceServersRequestSourceServerIDsSchema
>

export const DisassociateSourceServersRequestSchema = v.pipe(
  v.object({
    applicationID: v.intersect([
      ApplicationIDSchema,
      v.pipe(v.any(), v.description('Application ID.')),
    ]),
    sourceServerIDs: v.intersect([
      DisassociateSourceServersRequestSourceServerIDsSchema,
      v.pipe(v.any(), v.description('Source server IDs list.')),
    ]),
  }),
  v.metadata({ ref: 'DisassociateSourceServersRequest' }),
)

export type DisassociateSourceServersRequest = v.InferOutput<
  typeof DisassociateSourceServersRequestSchema
>

export const DisconnectFromServiceRequestSchema = v.pipe(
  v.object({
    sourceServerID: v.intersect([
      SourceServerIDSchema,
      v.pipe(
        v.any(),
        v.description('Request to disconnect Source Server from service by Server ID.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DisconnectFromServiceRequest' }),
)

export type DisconnectFromServiceRequest = v.InferOutput<typeof DisconnectFromServiceRequestSchema>

export const FinalizeCutoverRequestSchema = v.pipe(
  v.object({
    sourceServerID: v.intersect([
      SourceServerIDSchema,
      v.pipe(v.any(), v.description('Request to finalize Cutover by Source Server ID.')),
    ]),
  }),
  v.metadata({ ref: 'FinalizeCutoverRequest' }),
)

export type FinalizeCutoverRequest = v.InferOutput<typeof FinalizeCutoverRequestSchema>

export const GetLaunchConfigurationRequestSchema = v.pipe(
  v.object({
    sourceServerID: v.intersect([
      SourceServerIDSchema,
      v.pipe(
        v.any(),
        v.description('Request to get Launch Configuration information by Source Server ID.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetLaunchConfigurationRequest' }),
)

export type GetLaunchConfigurationRequest = v.InferOutput<
  typeof GetLaunchConfigurationRequestSchema
>

export const GetReplicationConfigurationRequestSchema = v.pipe(
  v.object({
    sourceServerID: v.intersect([
      SourceServerIDSchema,
      v.pipe(
        v.any(),
        v.description('Request to get Replication Configuration by Source Server ID.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'GetReplicationConfigurationRequest' }),
)

export type GetReplicationConfigurationRequest = v.InferOutput<
  typeof GetReplicationConfigurationRequestSchema
>

export const InitializeServiceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'InitializeServiceRequest' }),
)

export type InitializeServiceRequest = v.InferOutput<typeof InitializeServiceRequestSchema>

export const ListApplicationsRequestFiltersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        applicationIDs: v.intersect([
          ApplicationIDsFilterSchema,
          v.pipe(v.any(), v.description('Filter applications list by application ID.')),
        ]),
        isArchived: v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description('Filter applications list by archival status.')),
        ]),
        waveIDs: v.intersect([
          WaveIDsFilterSchema,
          v.pipe(v.any(), v.description('Filter applications list by wave ID.')),
        ]),
      }),
    ),
    v.description('Applications list filters.'),
  ),
  v.metadata({ ref: 'ListApplicationsRequestFilters' }),
)

export type ListApplicationsRequestFilters = v.InferOutput<
  typeof ListApplicationsRequestFiltersSchema
>

export const ListApplicationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      filters: v.intersect([
        ListApplicationsRequestFiltersSchema,
        v.pipe(v.any(), v.description('Applications list filters.')),
      ]),
      maxResults: v.intersect([
        MaxResultsTypeSchema,
        v.pipe(v.any(), v.description('Maximum results to return when listing applications.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('Request next token.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListApplicationsRequest' }),
)

export type ListApplicationsRequest = v.InferOutput<typeof ListApplicationsRequestSchema>

export const ListExportErrorsRequestSchema = v.pipe(
  v.pipe(
    v.object({
      exportID: v.intersect([
        ExportIDSchema,
        v.pipe(v.any(), v.description('List export errors request export id.')),
      ]),
      maxResults: v.optional(
        v.intersect([
          MaxResultsTypeSchema,
          v.pipe(v.any(), v.description('List export errors request max results.')),
        ]),
      ),
      nextToken: v.optional(
        v.intersect([
          PaginationTokenSchema,
          v.pipe(v.any(), v.description('List export errors request next token.')),
        ]),
      ),
    }),
    v.description('List export errors request.'),
  ),
  v.metadata({ ref: 'ListExportErrorsRequest' }),
)

export type ListExportErrorsRequest = v.InferOutput<typeof ListExportErrorsRequestSchema>

export const ListExportsRequestFiltersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        exportIDs: v.intersect([
          ListExportsRequestFiltersExportIDsSchema,
          v.pipe(v.any(), v.description('List exports request filters export ids.')),
        ]),
      }),
    ),
    v.description('List exports request filters.'),
  ),
  v.metadata({ ref: 'ListExportsRequestFilters' }),
)

export type ListExportsRequestFilters = v.InferOutput<typeof ListExportsRequestFiltersSchema>

export const ListExportsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        filters: ListExportsRequestFiltersSchema,
        maxResults: v.intersect([
          MaxResultsTypeSchema,
          v.pipe(v.any(), v.description('List export request max results.')),
        ]),
        nextToken: v.intersect([
          PaginationTokenSchema,
          v.pipe(v.any(), v.description('List export request next token.')),
        ]),
      }),
    ),
    v.description('List export request.'),
  ),
  v.metadata({ ref: 'ListExportsRequest' }),
)

export type ListExportsRequest = v.InferOutput<typeof ListExportsRequestSchema>

export const ListImportErrorsRequestSchema = v.pipe(
  v.pipe(
    v.object({
      importID: v.intersect([
        ImportIDSchema,
        v.pipe(v.any(), v.description('List import errors request import id.')),
      ]),
      maxResults: v.optional(
        v.intersect([
          MaxResultsTypeSchema,
          v.pipe(v.any(), v.description('List import errors request max results.')),
        ]),
      ),
      nextToken: v.optional(
        v.intersect([
          PaginationTokenSchema,
          v.pipe(v.any(), v.description('List import errors request next token.')),
        ]),
      ),
    }),
    v.description('List import errors request.'),
  ),
  v.metadata({ ref: 'ListImportErrorsRequest' }),
)

export type ListImportErrorsRequest = v.InferOutput<typeof ListImportErrorsRequestSchema>

export const ListImportsRequestFiltersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        importIDs: v.intersect([
          ImportIDsFilterSchema,
          v.pipe(v.any(), v.description('List imports request filters import IDs.')),
        ]),
      }),
    ),
    v.description('List imports request filters.'),
  ),
  v.metadata({ ref: 'ListImportsRequestFilters' }),
)

export type ListImportsRequestFilters = v.InferOutput<typeof ListImportsRequestFiltersSchema>

export const ListImportsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        filters: v.intersect([
          ListImportsRequestFiltersSchema,
          v.pipe(v.any(), v.description('List imports request filters.')),
        ]),
        maxResults: v.intersect([
          MaxResultsTypeSchema,
          v.pipe(v.any(), v.description('List imports request max results.')),
        ]),
        nextToken: v.intersect([
          PaginationTokenSchema,
          v.pipe(v.any(), v.description('List imports request next token.')),
        ]),
      }),
    ),
    v.description('List imports request.'),
  ),
  v.metadata({ ref: 'ListImportsRequest' }),
)

export type ListImportsRequest = v.InferOutput<typeof ListImportsRequestSchema>

export const SourceServerActionsRequestFiltersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        actionIDs: v.intersect([
          ActionIDsSchema,
          v.pipe(
            v.any(),
            v.description('Action IDs to filter source server post migration custom actions by.'),
          ),
        ]),
      }),
    ),
    v.description('Source server post migration custom action filters.'),
  ),
  v.metadata({ ref: 'SourceServerActionsRequestFilters' }),
)

export type SourceServerActionsRequestFilters = v.InferOutput<
  typeof SourceServerActionsRequestFiltersSchema
>

export const ListSourceServerActionsRequestSchema = v.pipe(
  v.object({
    filters: v.optional(
      v.intersect([
        SourceServerActionsRequestFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters to apply when listing source server post migration custom actions.',
          ),
        ),
      ]),
    ),
    maxResults: v.optional(
      v.intersect([
        MaxResultsTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Maximum amount of items to return when listing source server post migration custom actions.',
          ),
        ),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Next token to use when listing source server post migration custom actions.',
          ),
        ),
      ]),
    ),
    sourceServerID: v.intersect([
      SourceServerIDSchema,
      v.pipe(v.any(), v.description('Source server ID.')),
    ]),
  }),
  v.metadata({ ref: 'ListSourceServerActionsRequest' }),
)

export type ListSourceServerActionsRequest = v.InferOutput<
  typeof ListSourceServerActionsRequestSchema
>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const TemplateActionsRequestFiltersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        actionIDs: v.intersect([
          ActionIDsSchema,
          v.pipe(
            v.any(),
            v.description('Action IDs to filter template post migration custom actions by.'),
          ),
        ]),
      }),
    ),
    v.description('Template post migration custom action filters.'),
  ),
  v.metadata({ ref: 'TemplateActionsRequestFilters' }),
)

export type TemplateActionsRequestFilters = v.InferOutput<
  typeof TemplateActionsRequestFiltersSchema
>

export const ListTemplateActionsRequestSchema = v.pipe(
  v.object({
    filters: v.optional(
      v.intersect([
        TemplateActionsRequestFiltersSchema,
        v.pipe(
          v.any(),
          v.description('Filters to apply when listing template post migration custom actions.'),
        ),
      ]),
    ),
    launchConfigurationTemplateID: v.intersect([
      LaunchConfigurationTemplateIDSchema,
      v.pipe(v.any(), v.description('Launch configuration template ID.')),
    ]),
    maxResults: v.optional(
      v.intersect([
        MaxResultsTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Maximum amount of items to return when listing template post migration custom actions.',
          ),
        ),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description('Next token to use when listing template post migration custom actions.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListTemplateActionsRequest' }),
)

export type ListTemplateActionsRequest = v.InferOutput<typeof ListTemplateActionsRequestSchema>

export const ListWavesRequestFiltersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        isArchived: v.intersect([
          BooleanSchema,
          v.pipe(v.any(), v.description('Filter waves list by archival status.')),
        ]),
        waveIDs: v.intersect([
          WaveIDsFilterSchema,
          v.pipe(v.any(), v.description('Filter waves list by wave ID.')),
        ]),
      }),
    ),
    v.description('Waves list filters.'),
  ),
  v.metadata({ ref: 'ListWavesRequestFilters' }),
)

export type ListWavesRequestFilters = v.InferOutput<typeof ListWavesRequestFiltersSchema>

export const ListWavesRequestSchema = v.pipe(
  v.partial(
    v.object({
      filters: v.intersect([
        ListWavesRequestFiltersSchema,
        v.pipe(v.any(), v.description('Waves list filters.')),
      ]),
      maxResults: v.intersect([
        MaxResultsTypeSchema,
        v.pipe(v.any(), v.description('Maximum results to return when listing waves.')),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(v.any(), v.description('Request next token.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListWavesRequest' }),
)

export type ListWavesRequest = v.InferOutput<typeof ListWavesRequestSchema>

export const MarkAsArchivedRequestSchema = v.pipe(
  v.object({
    sourceServerID: v.intersect([
      SourceServerIDSchema,
      v.pipe(v.any(), v.description('Mark as archived by Source Server ID.')),
    ]),
  }),
  v.metadata({ ref: 'MarkAsArchivedRequest' }),
)

export type MarkAsArchivedRequest = v.InferOutput<typeof MarkAsArchivedRequestSchema>

export const PutSourceServerActionRequestSchema = v.pipe(
  v.object({
    actionID: v.intersect([
      ActionIDSchema,
      v.pipe(v.any(), v.description('Source server post migration custom action ID.')),
    ]),
    actionName: v.intersect([
      ActionNameSchema,
      v.pipe(v.any(), v.description('Source server post migration custom action name.')),
    ]),
    active: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Source server post migration custom action active status.')),
      ]),
    ),
    category: v.optional(
      v.intersect([
        ActionCategorySchema,
        v.pipe(v.any(), v.description('Source server post migration custom action category.')),
      ]),
    ),
    description: v.optional(
      v.intersect([
        ActionDescriptionSchema,
        v.pipe(v.any(), v.description('Source server post migration custom action description.')),
      ]),
    ),
    documentIdentifier: v.intersect([
      BoundedStringSchema,
      v.pipe(
        v.any(),
        v.description('Source server post migration custom action document identifier.'),
      ),
    ]),
    documentVersion: v.optional(
      v.intersect([
        DocumentVersionSchema,
        v.pipe(
          v.any(),
          v.description('Source server post migration custom action document version.'),
        ),
      ]),
    ),
    externalParameters: v.optional(
      v.intersect([
        SsmDocumentExternalParametersSchema,
        v.pipe(
          v.any(),
          v.description('Source server post migration custom action external parameters.'),
        ),
      ]),
    ),
    mustSucceedForCutover: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Source server post migration custom action must succeed for cutover.'),
        ),
      ]),
    ),
    order: v.intersect([
      OrderTypeSchema,
      v.pipe(v.any(), v.description('Source server post migration custom action order.')),
    ]),
    parameters: v.optional(
      v.intersect([
        SsmDocumentParametersSchema,
        v.pipe(v.any(), v.description('Source server post migration custom action parameters.')),
      ]),
    ),
    sourceServerID: v.intersect([
      SourceServerIDSchema,
      v.pipe(v.any(), v.description('Source server ID.')),
    ]),
    timeoutSeconds: v.optional(
      v.intersect([
        StrictlyPositiveIntegerSchema,
        v.pipe(
          v.any(),
          v.description('Source server post migration custom action timeout in seconds.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'PutSourceServerActionRequest' }),
)

export type PutSourceServerActionRequest = v.InferOutput<typeof PutSourceServerActionRequestSchema>

export const PutTemplateActionRequestSchema = v.pipe(
  v.object({
    actionID: v.intersect([
      ActionIDSchema,
      v.pipe(v.any(), v.description('Template post migration custom action ID.')),
    ]),
    actionName: v.intersect([
      BoundedStringSchema,
      v.pipe(v.any(), v.description('Template post migration custom action name.')),
    ]),
    active: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Template post migration custom action active status.')),
      ]),
    ),
    category: v.optional(
      v.intersect([
        ActionCategorySchema,
        v.pipe(v.any(), v.description('Template post migration custom action category.')),
      ]),
    ),
    description: v.optional(
      v.intersect([
        ActionDescriptionSchema,
        v.pipe(v.any(), v.description('Template post migration custom action description.')),
      ]),
    ),
    documentIdentifier: v.intersect([
      BoundedStringSchema,
      v.pipe(v.any(), v.description('Template post migration custom action document identifier.')),
    ]),
    documentVersion: v.optional(
      v.intersect([
        DocumentVersionSchema,
        v.pipe(v.any(), v.description('Template post migration custom action document version.')),
      ]),
    ),
    externalParameters: v.optional(
      v.intersect([
        SsmDocumentExternalParametersSchema,
        v.pipe(
          v.any(),
          v.description('Template post migration custom action external parameters.'),
        ),
      ]),
    ),
    launchConfigurationTemplateID: v.intersect([
      LaunchConfigurationTemplateIDSchema,
      v.pipe(v.any(), v.description('Launch configuration template ID.')),
    ]),
    mustSucceedForCutover: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Template post migration custom action must succeed for cutover.'),
        ),
      ]),
    ),
    operatingSystem: v.optional(
      v.intersect([
        OperatingSystemStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Operating system eligible for this template post migration custom action.',
          ),
        ),
      ]),
    ),
    order: v.intersect([
      OrderTypeSchema,
      v.pipe(v.any(), v.description('Template post migration custom action order.')),
    ]),
    parameters: v.optional(
      v.intersect([
        SsmDocumentParametersSchema,
        v.pipe(v.any(), v.description('Template post migration custom action parameters.')),
      ]),
    ),
    timeoutSeconds: v.optional(
      v.intersect([
        StrictlyPositiveIntegerSchema,
        v.pipe(v.any(), v.description('Template post migration custom action timeout in seconds.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'PutTemplateActionRequest' }),
)

export type PutTemplateActionRequest = v.InferOutput<typeof PutTemplateActionRequestSchema>

export const RemoveSourceServerActionRequestSchema = v.pipe(
  v.object({
    actionID: v.intersect([
      ActionIDSchema,
      v.pipe(v.any(), v.description('Source server post migration custom action ID to remove.')),
    ]),
    sourceServerID: v.intersect([
      SourceServerIDSchema,
      v.pipe(
        v.any(),
        v.description('Source server ID of the post migration custom action to remove.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'RemoveSourceServerActionRequest' }),
)

export type RemoveSourceServerActionRequest = v.InferOutput<
  typeof RemoveSourceServerActionRequestSchema
>

export const RemoveTemplateActionRequestSchema = v.pipe(
  v.object({
    actionID: v.intersect([
      ActionIDSchema,
      v.pipe(v.any(), v.description('Template post migration custom action ID to remove.')),
    ]),
    launchConfigurationTemplateID: v.intersect([
      LaunchConfigurationTemplateIDSchema,
      v.pipe(
        v.any(),
        v.description(
          'Launch configuration template ID of the post migration custom action to remove.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'RemoveTemplateActionRequest' }),
)

export type RemoveTemplateActionRequest = v.InferOutput<typeof RemoveTemplateActionRequestSchema>

export const RetryDataReplicationRequestSchema = v.pipe(
  v.object({
    sourceServerID: v.intersect([
      SourceServerIDSchema,
      v.pipe(v.any(), v.description('Retry data replication for Source Server ID.')),
    ]),
  }),
  v.metadata({ ref: 'RetryDataReplicationRequest' }),
)

export type RetryDataReplicationRequest = v.InferOutput<typeof RetryDataReplicationRequestSchema>

export const SsmDocumentParameterNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^([A-Za-z0-9])+$/), v.minCodePoints(1), v.maxCodePoints(1011)),
  v.metadata({ ref: 'SsmDocumentParameterName' }),
)

export type SsmDocumentParameterName = v.InferOutput<typeof SsmDocumentParameterNameSchema>

export const StartCutoverRequestSourceServerIDsSchema = v.pipe(
  v.pipe(v.array(SourceServerIDSchema), v.minLength(1), v.maxLength(200)),
  v.metadata({ ref: 'StartCutoverRequestSourceServerIDs' }),
)

export type StartCutoverRequestSourceServerIDs = v.InferOutput<
  typeof StartCutoverRequestSourceServerIDsSchema
>

export const StartCutoverRequestSchema = v.pipe(
  v.object({
    sourceServerIDs: v.intersect([
      StartCutoverRequestSourceServerIDsSchema,
      v.pipe(v.any(), v.description('Start Cutover by Source Server IDs.')),
    ]),
    tags: v.optional(
      v.intersect([TagsMapSchema, v.pipe(v.any(), v.description('Start Cutover by Tags.'))]),
    ),
  }),
  v.metadata({ ref: 'StartCutoverRequest' }),
)

export type StartCutoverRequest = v.InferOutput<typeof StartCutoverRequestSchema>

export const StartExportRequestSchema = v.pipe(
  v.pipe(
    v.object({
      s3Bucket: v.intersect([
        S3BucketNameSchema,
        v.pipe(v.any(), v.description('Start export request s3 bucket.')),
      ]),
      s3BucketOwner: v.optional(
        v.intersect([
          AccountIDSchema,
          v.pipe(v.any(), v.description('Start export request s3 bucket owner.')),
        ]),
      ),
      s3Key: v.intersect([
        S3KeySchema,
        v.pipe(v.any(), v.description('Start export request s3key.')),
      ]),
    }),
    v.description('Start export request.'),
  ),
  v.metadata({ ref: 'StartExportRequest' }),
)

export type StartExportRequest = v.InferOutput<typeof StartExportRequestSchema>

export const StartImportRequestSchema = v.pipe(
  v.pipe(
    v.object({
      clientToken: v.optional(
        v.intersect([
          ClientIdempotencyTokenSchema,
          v.pipe(v.any(), v.description('Start import request client token.')),
        ]),
      ),
      s3BucketSource: v.intersect([
        S3BucketSourceSchema,
        v.pipe(v.any(), v.description('Start import request s3 bucket source.')),
      ]),
    }),
    v.description('Start import request.'),
  ),
  v.metadata({ ref: 'StartImportRequest' }),
)

export type StartImportRequest = v.InferOutput<typeof StartImportRequestSchema>

export const StartReplicationRequestSchema = v.pipe(
  v.object({
    sourceServerID: v.intersect([
      SourceServerIDSchema,
      v.pipe(v.any(), v.description('ID of source server on which to start replication.')),
    ]),
  }),
  v.metadata({ ref: 'StartReplicationRequest' }),
)

export type StartReplicationRequest = v.InferOutput<typeof StartReplicationRequestSchema>

export const StartTestRequestSourceServerIDsSchema = v.pipe(
  v.pipe(v.array(SourceServerIDSchema), v.minLength(1), v.maxLength(200)),
  v.metadata({ ref: 'StartTestRequestSourceServerIDs' }),
)

export type StartTestRequestSourceServerIDs = v.InferOutput<
  typeof StartTestRequestSourceServerIDsSchema
>

export const StartTestRequestSchema = v.pipe(
  v.object({
    sourceServerIDs: v.intersect([
      StartTestRequestSourceServerIDsSchema,
      v.pipe(v.any(), v.description('Start Test for Source Server IDs.')),
    ]),
    tags: v.optional(
      v.intersect([TagsMapSchema, v.pipe(v.any(), v.description('Start Test by Tags.'))]),
    ),
  }),
  v.metadata({ ref: 'StartTestRequest' }),
)

export type StartTestRequest = v.InferOutput<typeof StartTestRequestSchema>

export const TagKeysSchema = v.pipe(v.array(TagKeySchema), v.metadata({ ref: 'TagKeys' }))

export type TagKeys = v.InferOutput<typeof TagKeysSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    tags: v.intersect([TagsMapSchema, v.pipe(v.any(), v.description('Tag resource by Tags.'))]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const TerminateTargetInstancesRequestSourceServerIDsSchema = v.pipe(
  v.pipe(v.array(SourceServerIDSchema), v.minLength(1), v.maxLength(200)),
  v.metadata({ ref: 'TerminateTargetInstancesRequestSourceServerIDs' }),
)

export type TerminateTargetInstancesRequestSourceServerIDs = v.InferOutput<
  typeof TerminateTargetInstancesRequestSourceServerIDsSchema
>

export const TerminateTargetInstancesRequestSchema = v.pipe(
  v.object({
    sourceServerIDs: v.intersect([
      TerminateTargetInstancesRequestSourceServerIDsSchema,
      v.pipe(v.any(), v.description('Terminate Target instance by Source Server IDs.')),
    ]),
    tags: v.optional(
      v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('Terminate Target instance by Tags.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'TerminateTargetInstancesRequest' }),
)

export type TerminateTargetInstancesRequest = v.InferOutput<
  typeof TerminateTargetInstancesRequestSchema
>

export const UnarchiveApplicationRequestSchema = v.pipe(
  v.object({
    applicationID: v.intersect([
      ApplicationIDSchema,
      v.pipe(v.any(), v.description('Application ID.')),
    ]),
  }),
  v.metadata({ ref: 'UnarchiveApplicationRequest' }),
)

export type UnarchiveApplicationRequest = v.InferOutput<typeof UnarchiveApplicationRequestSchema>

export const UnarchiveWaveRequestSchema = v.pipe(
  v.object({ waveID: v.intersect([WaveIDSchema, v.pipe(v.any(), v.description('Wave ID.'))]) }),
  v.metadata({ ref: 'UnarchiveWaveRequest' }),
)

export type UnarchiveWaveRequest = v.InferOutput<typeof UnarchiveWaveRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateApplicationRequestSchema = v.pipe(
  v.object({
    applicationID: v.intersect([
      ApplicationIDSchema,
      v.pipe(v.any(), v.description('Application ID.')),
    ]),
    description: v.optional(
      v.intersect([
        ApplicationDescriptionSchema,
        v.pipe(v.any(), v.description('Application description.')),
      ]),
    ),
    name: v.optional(
      v.intersect([ApplicationNameSchema, v.pipe(v.any(), v.description('Application name.'))]),
    ),
  }),
  v.metadata({ ref: 'UpdateApplicationRequest' }),
)

export type UpdateApplicationRequest = v.InferOutput<typeof UpdateApplicationRequestSchema>

export const UpdateLaunchConfigurationRequestSchema = v.pipe(
  v.object({
    bootMode: v.optional(
      v.intersect([
        BootModeSchema,
        v.pipe(v.any(), v.description('Update Launch configuration boot mode request.')),
      ]),
    ),
    copyPrivateIp: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Update Launch configuration copy Private IP request.')),
      ]),
    ),
    copyTags: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Update Launch configuration copy Tags request.')),
      ]),
    ),
    enableMapAutoTagging: v.optional(
      v.intersect([BooleanSchema, v.pipe(v.any(), v.description('Enable map auto tagging.'))]),
    ),
    launchDisposition: v.optional(
      v.intersect([
        LaunchDispositionSchema,
        v.pipe(v.any(), v.description('Update Launch configuration launch disposition request.')),
      ]),
    ),
    licensing: v.optional(
      v.intersect([
        LicensingSchema,
        v.pipe(v.any(), v.description('Update Launch configuration licensing request.')),
      ]),
    ),
    mapAutoTaggingMpeID: v.optional(
      v.intersect([
        TagValueSchema,
        v.pipe(v.any(), v.description('Launch configuration map auto tagging MPE ID.')),
      ]),
    ),
    name: v.optional(
      v.intersect([
        SmallBoundedStringSchema,
        v.pipe(v.any(), v.description('Update Launch configuration name request.')),
      ]),
    ),
    postLaunchActions: v.optional(PostLaunchActionsSchema),
    sourceServerID: v.intersect([
      SourceServerIDSchema,
      v.pipe(v.any(), v.description('Update Launch configuration by Source Server ID request.')),
    ]),
    targetInstanceTypeRightSizingMethod: v.optional(
      v.intersect([
        TargetInstanceTypeRightSizingMethodSchema,
        v.pipe(
          v.any(),
          v.description('Update Launch configuration Target instance right sizing request.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateLaunchConfigurationRequest' }),
)

export type UpdateLaunchConfigurationRequest = v.InferOutput<
  typeof UpdateLaunchConfigurationRequestSchema
>

export const UpdateLaunchConfigurationTemplateRequestSchema = v.pipe(
  v.object({
    associatePublicIpAddress: v.optional(
      v.intersect([BooleanSchema, v.pipe(v.any(), v.description('Associate public Ip address.'))]),
    ),
    bootMode: v.optional(
      v.intersect([
        BootModeSchema,
        v.pipe(v.any(), v.description('Launch configuration template boot mode.')),
      ]),
    ),
    copyPrivateIp: v.optional(
      v.intersect([BooleanSchema, v.pipe(v.any(), v.description('Copy private Ip.'))]),
    ),
    copyTags: v.optional(
      v.intersect([BooleanSchema, v.pipe(v.any(), v.description('Copy tags.'))]),
    ),
    enableMapAutoTagging: v.optional(
      v.intersect([BooleanSchema, v.pipe(v.any(), v.description('Enable map auto tagging.'))]),
    ),
    largeVolumeConf: v.optional(
      v.intersect([
        LaunchTemplateDiskConfSchema,
        v.pipe(v.any(), v.description('Large volume config.')),
      ]),
    ),
    launchConfigurationTemplateID: v.intersect([
      LaunchConfigurationTemplateIDSchema,
      v.pipe(v.any(), v.description('Launch Configuration Template ID.')),
    ]),
    launchDisposition: v.optional(
      v.intersect([LaunchDispositionSchema, v.pipe(v.any(), v.description('Launch disposition.'))]),
    ),
    licensing: v.optional(LicensingSchema),
    mapAutoTaggingMpeID: v.optional(
      v.intersect([
        TagValueSchema,
        v.pipe(v.any(), v.description('Launch configuration template map auto tagging MPE ID.')),
      ]),
    ),
    postLaunchActions: v.optional(
      v.intersect([
        PostLaunchActionsSchema,
        v.pipe(
          v.any(),
          v.description('Post Launch Action to execute on the Test or Cutover instance.'),
        ),
      ]),
    ),
    smallVolumeConf: v.optional(
      v.intersect([
        LaunchTemplateDiskConfSchema,
        v.pipe(v.any(), v.description('Small volume config.')),
      ]),
    ),
    smallVolumeMaxSize: v.optional(
      v.intersect([
        PositiveIntegerSchema,
        v.pipe(v.any(), v.description('Small volume maximum size.')),
      ]),
    ),
    targetInstanceTypeRightSizingMethod: v.optional(
      v.intersect([
        TargetInstanceTypeRightSizingMethodSchema,
        v.pipe(v.any(), v.description('Target instance type right-sizing method.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateLaunchConfigurationTemplateRequest' }),
)

export type UpdateLaunchConfigurationTemplateRequest = v.InferOutput<
  typeof UpdateLaunchConfigurationTemplateRequestSchema
>

export const UpdateReplicationConfigurationRequestSchema = v.pipe(
  v.object({
    associateDefaultSecurityGroup: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Update replication configuration associate default Application Migration Service Security group request.',
          ),
        ),
      ]),
    ),
    bandwidthThrottling: v.optional(
      v.intersect([
        PositiveIntegerSchema,
        v.pipe(
          v.any(),
          v.description('Update replication configuration bandwidth throttling request.'),
        ),
      ]),
    ),
    createPublicIP: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Update replication configuration create Public IP request.'),
        ),
      ]),
    ),
    dataPlaneRouting: v.optional(
      v.intersect([
        ReplicationConfigurationDataPlaneRoutingSchema,
        v.pipe(
          v.any(),
          v.description('Update replication configuration data plane routing request.'),
        ),
      ]),
    ),
    defaultLargeStagingDiskType: v.optional(
      v.intersect([
        ReplicationConfigurationDefaultLargeStagingDiskTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Update replication configuration use default large Staging Disk type request.',
          ),
        ),
      ]),
    ),
    ebsEncryption: v.optional(
      v.intersect([
        ReplicationConfigurationEbsEncryptionSchema,
        v.pipe(v.any(), v.description('Update replication configuration EBS encryption request.')),
      ]),
    ),
    ebsEncryptionKeyArn: v.optional(
      v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description('Update replication configuration EBS encryption key ARN request.'),
        ),
      ]),
    ),
    name: v.optional(
      v.intersect([
        SmallBoundedStringSchema,
        v.pipe(v.any(), v.description('Update replication configuration name request.')),
      ]),
    ),
    replicatedDisks: v.optional(
      v.intersect([
        ReplicationConfigurationReplicatedDisksSchema,
        v.pipe(
          v.any(),
          v.description('Update replication configuration replicated disks request.'),
        ),
      ]),
    ),
    replicationServerInstanceType: v.optional(
      v.intersect([
        EC2InstanceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Update replication configuration Replication Server instance type request.',
          ),
        ),
      ]),
    ),
    replicationServersSecurityGroupsIDs: v.optional(
      v.intersect([
        ReplicationServersSecurityGroupsIDsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Update replication configuration Replication Server Security Groups IDs request.',
          ),
        ),
      ]),
    ),
    sourceServerID: v.intersect([
      SourceServerIDSchema,
      v.pipe(v.any(), v.description('Update replication configuration Source Server ID request.')),
    ]),
    stagingAreaSubnetId: v.optional(
      v.intersect([
        SubnetIDSchema,
        v.pipe(
          v.any(),
          v.description('Update replication configuration Staging Area subnet request.'),
        ),
      ]),
    ),
    stagingAreaTags: v.optional(
      v.intersect([
        TagsMapSchema,
        v.pipe(
          v.any(),
          v.description('Update replication configuration Staging Area Tags request.'),
        ),
      ]),
    ),
    useDedicatedReplicationServer: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Update replication configuration use dedicated Replication Server request.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateReplicationConfigurationRequest' }),
)

export type UpdateReplicationConfigurationRequest = v.InferOutput<
  typeof UpdateReplicationConfigurationRequestSchema
>

export const UpdateReplicationConfigurationTemplateRequestSchema = v.pipe(
  v.object({
    arn: v.optional(
      v.intersect([
        ARNSchema,
        v.pipe(v.any(), v.description('Update replication configuration template ARN request.')),
      ]),
    ),
    associateDefaultSecurityGroup: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Update replication configuration template associate default Application Migration Service Security group request.',
          ),
        ),
      ]),
    ),
    bandwidthThrottling: v.optional(
      v.intersect([
        PositiveIntegerSchema,
        v.pipe(
          v.any(),
          v.description('Update replication configuration template bandwidth throttling request.'),
        ),
      ]),
    ),
    createPublicIP: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Update replication configuration template create Public IP request.'),
        ),
      ]),
    ),
    dataPlaneRouting: v.optional(
      v.intersect([
        ReplicationConfigurationDataPlaneRoutingSchema,
        v.pipe(
          v.any(),
          v.description('Update replication configuration template data plane routing request.'),
        ),
      ]),
    ),
    defaultLargeStagingDiskType: v.optional(
      v.intersect([
        ReplicationConfigurationDefaultLargeStagingDiskTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Update replication configuration template use default large Staging Disk type request.',
          ),
        ),
      ]),
    ),
    ebsEncryption: v.optional(
      v.intersect([
        ReplicationConfigurationEbsEncryptionSchema,
        v.pipe(
          v.any(),
          v.description('Update replication configuration template EBS encryption request.'),
        ),
      ]),
    ),
    ebsEncryptionKeyArn: v.optional(
      v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'Update replication configuration template EBS encryption key ARN request.',
          ),
        ),
      ]),
    ),
    replicationConfigurationTemplateID: v.intersect([
      ReplicationConfigurationTemplateIDSchema,
      v.pipe(
        v.any(),
        v.description('Update replication configuration template template ID request.'),
      ),
    ]),
    replicationServerInstanceType: v.optional(
      v.intersect([
        EC2InstanceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Update replication configuration template Replication Server instance type request.',
          ),
        ),
      ]),
    ),
    replicationServersSecurityGroupsIDs: v.optional(
      v.intersect([
        ReplicationServersSecurityGroupsIDsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Update replication configuration template Replication Server Security groups IDs request.',
          ),
        ),
      ]),
    ),
    stagingAreaSubnetId: v.optional(
      v.intersect([
        SubnetIDSchema,
        v.pipe(
          v.any(),
          v.description(
            'Update replication configuration template Staging Area subnet ID request.',
          ),
        ),
      ]),
    ),
    stagingAreaTags: v.optional(
      v.intersect([
        TagsMapSchema,
        v.pipe(
          v.any(),
          v.description('Update replication configuration template Staging Area Tags request.'),
        ),
      ]),
    ),
    useDedicatedReplicationServer: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Update replication configuration template use dedicated Replication Server request.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateReplicationConfigurationTemplateRequest' }),
)

export type UpdateReplicationConfigurationTemplateRequest = v.InferOutput<
  typeof UpdateReplicationConfigurationTemplateRequestSchema
>

export const UpdateSourceServerReplicationTypeRequestSchema = v.pipe(
  v.object({
    replicationType: v.intersect([
      ReplicationTypeSchema,
      v.pipe(v.any(), v.description('Replication type to which to update source server.')),
    ]),
    sourceServerID: v.intersect([
      SourceServerIDSchema,
      v.pipe(v.any(), v.description('ID of source server on which to update replication type.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateSourceServerReplicationTypeRequest' }),
)

export type UpdateSourceServerReplicationTypeRequest = v.InferOutput<
  typeof UpdateSourceServerReplicationTypeRequestSchema
>

export const UpdateWaveRequestSchema = v.pipe(
  v.object({
    description: v.optional(
      v.intersect([WaveDescriptionSchema, v.pipe(v.any(), v.description('Wave description.'))]),
    ),
    name: v.optional(v.intersect([WaveNameSchema, v.pipe(v.any(), v.description('Wave name.'))])),
    waveID: v.intersect([WaveIDSchema, v.pipe(v.any(), v.description('Wave ID.'))]),
  }),
  v.metadata({ ref: 'UpdateWaveRequest' }),
)

export type UpdateWaveRequest = v.InferOutput<typeof UpdateWaveRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
