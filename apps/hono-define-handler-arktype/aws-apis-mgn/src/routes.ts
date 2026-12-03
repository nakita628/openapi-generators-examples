import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApplicationHealthStatusSchema = type("'HEALTHY' | 'LAGGING' | 'ERROR'")

export type ApplicationHealthStatus = typeof ApplicationHealthStatusSchema.infer

export const ISO8601DatetimeStringSchema = type('string')
  .and(
    /^[1-9][0-9]*-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])T([0-1][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9](\.[0-9]+)?Z$/,
  )
  .narrow((data, ctx) => [...data].length >= 19 || ctx.mustBe('at least 19 characters'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type ISO8601DatetimeString = typeof ISO8601DatetimeStringSchema.infer

export const ApplicationProgressStatusSchema = type("'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED'")

export type ApplicationProgressStatus = typeof ApplicationProgressStatusSchema.infer

export const PositiveIntegerSchema = type('number.integer >= 0')

export type PositiveInteger = typeof PositiveIntegerSchema.infer

export const ApplicationAggregatedStatusSchema = type({
  'healthStatus?': type(ApplicationHealthStatusSchema).and(
    type('unknown').describe('Application aggregated status health status.'),
  ),
  'lastUpdateDateTime?': type(ISO8601DatetimeStringSchema).and(
    type('unknown').describe('Application aggregated status last update dateTime.'),
  ),
  'progressStatus?': type(ApplicationProgressStatusSchema).and(
    type('unknown').describe('Application aggregated status progress status.'),
  ),
  'totalSourceServers?': type(PositiveIntegerSchema).and(
    type('unknown').describe('Application aggregated status total source servers amount.'),
  ),
}).describe('Application aggregated status.')

export type ApplicationAggregatedStatus = typeof ApplicationAggregatedStatusSchema.infer

export const ApplicationIDSchema = type('string')
  .and(/^app-[0-9a-zA-Z]{17}$/)
  .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))

export type ApplicationID = typeof ApplicationIDSchema.infer

export const ARNSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ARN = typeof ARNSchema.infer

export const ApplicationDescriptionSchema = type('string')
  .and(/^[^\x00]*$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 600 || ctx.mustBe('at most 600 characters'))

export type ApplicationDescription = typeof ApplicationDescriptionSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const ApplicationNameSchema = type('string')
  .and(/^[^\s\x00]( *[^\s\x00])*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ApplicationName = typeof ApplicationNameSchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagsMapSchema = type({ '[string]': TagValueSchema })

export type TagsMap = typeof TagsMapSchema.infer

export const WaveIDSchema = type('string')
  .and(/^wave-[0-9a-zA-Z]{17}$/)
  .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))

export type WaveID = typeof WaveIDSchema.infer

export const ApplicationSchema = type({
  'applicationAggregatedStatus?': type(ApplicationAggregatedStatusSchema).and(
    type('unknown').describe('Application aggregated status.'),
  ),
  'applicationID?': type(ApplicationIDSchema).and(type('unknown').describe('Application ID.')),
  'arn?': type(ARNSchema).and(type('unknown').describe('Application ARN.')),
  'creationDateTime?': type(ISO8601DatetimeStringSchema).and(
    type('unknown').describe('Application creation dateTime.'),
  ),
  'description?': type(ApplicationDescriptionSchema).and(
    type('unknown').describe('Application description.'),
  ),
  'isArchived?': type(BooleanSchema).and(type('unknown').describe('Application archival status.')),
  'lastModifiedDateTime?': type(ISO8601DatetimeStringSchema).and(
    type('unknown').describe('Application last modified dateTime.'),
  ),
  'name?': type(ApplicationNameSchema).and(type('unknown').describe('Application name.')),
  'tags?': type(TagsMapSchema).and(type('unknown').describe('Application tags.')),
  'waveID?': type(WaveIDSchema).and(type('unknown').describe('Application wave ID.')),
})

export type Application = typeof ApplicationSchema.infer

export const UninitializedAccountExceptionSchema = type('unknown')

export type UninitializedAccountException = typeof UninitializedAccountExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const WaveDescriptionSchema = type('string')
  .and(/^[^\x00]*$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 600 || ctx.mustBe('at most 600 characters'))

export type WaveDescription = typeof WaveDescriptionSchema.infer

export const WaveNameSchema = type('string')
  .and(/^[^\s\x00]( *[^\s\x00])*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type WaveName = typeof WaveNameSchema.infer

export const WaveHealthStatusSchema = type("'HEALTHY' | 'LAGGING' | 'ERROR'")

export type WaveHealthStatus = typeof WaveHealthStatusSchema.infer

export const WaveProgressStatusSchema = type("'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED'")

export type WaveProgressStatus = typeof WaveProgressStatusSchema.infer

export const WaveAggregatedStatusSchema = type({
  'healthStatus?': type(WaveHealthStatusSchema).and(
    type('unknown').describe('Wave aggregated status health status.'),
  ),
  'lastUpdateDateTime?': type(ISO8601DatetimeStringSchema).and(
    type('unknown').describe('Wave aggregated status last update dateTime.'),
  ),
  'progressStatus?': type(WaveProgressStatusSchema).and(
    type('unknown').describe('Wave aggregated status progress status.'),
  ),
  'replicationStartedDateTime?': type(ISO8601DatetimeStringSchema).and(
    type('unknown').describe(
      'DateTime marking when the first source server in the wave started replication.',
    ),
  ),
  'totalApplications?': type(PositiveIntegerSchema).and(
    type('unknown').describe('Wave aggregated status total applications amount.'),
  ),
}).describe('Wave aggregated status.')

export type WaveAggregatedStatus = typeof WaveAggregatedStatusSchema.infer

export const WaveSchema = type({
  'arn?': type(ARNSchema).and(type('unknown').describe('Wave ARN.')),
  'creationDateTime?': type(ISO8601DatetimeStringSchema).and(
    type('unknown').describe('Wave creation dateTime.'),
  ),
  'description?': type(WaveDescriptionSchema).and(type('unknown').describe('Wave description.')),
  'isArchived?': type(BooleanSchema).and(type('unknown').describe('Wave archival status.')),
  'lastModifiedDateTime?': type(ISO8601DatetimeStringSchema).and(
    type('unknown').describe('Wave last modified dateTime.'),
  ),
  'name?': type(WaveNameSchema).and(type('unknown').describe('Wave name.')),
  'tags?': type(TagsMapSchema).and(type('unknown').describe('Wave tags.')),
  'waveAggregatedStatus?': type(WaveAggregatedStatusSchema).and(
    type('unknown').describe('Wave aggregated status.'),
  ),
  'waveID?': type(WaveIDSchema).and(type('unknown').describe('Wave ID.')),
})

export type Wave = typeof WaveSchema.infer

export const AssociateApplicationsResponseSchema = type({})

export type AssociateApplicationsResponse = typeof AssociateApplicationsResponseSchema.infer

export const AssociateSourceServersResponseSchema = type({})

export type AssociateSourceServersResponse = typeof AssociateSourceServersResponseSchema.infer

export const SourceServerIDSchema = type('string')
  .and(/^s-[0-9a-zA-Z]{17}$/)
  .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))

export type SourceServerID = typeof SourceServerIDSchema.infer

export const DataReplicationErrorStringSchema = type(
  "'AGENT_NOT_SEEN' | 'SNAPSHOTS_FAILURE' | 'NOT_CONVERGING' | 'UNSTABLE_NETWORK' | 'FAILED_TO_CREATE_SECURITY_GROUP' | 'FAILED_TO_LAUNCH_REPLICATION_SERVER' | 'FAILED_TO_BOOT_REPLICATION_SERVER' | 'FAILED_TO_AUTHENTICATE_WITH_SERVICE' | 'FAILED_TO_DOWNLOAD_REPLICATION_SOFTWARE' | 'FAILED_TO_CREATE_STAGING_DISKS' | 'FAILED_TO_ATTACH_STAGING_DISKS' | 'FAILED_TO_PAIR_REPLICATION_SERVER_WITH_AGENT' | 'FAILED_TO_CONNECT_AGENT_TO_REPLICATION_SERVER' | 'FAILED_TO_START_DATA_TRANSFER' | 'UNSUPPORTED_VM_CONFIGURATION' | 'LAST_SNAPSHOT_JOB_FAILED'",
)

export type DataReplicationErrorString = typeof DataReplicationErrorStringSchema.infer

export const LargeBoundedStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'))

export type LargeBoundedString = typeof LargeBoundedStringSchema.infer

export const DataReplicationErrorSchema = type({
  'error?': type(DataReplicationErrorStringSchema).and(
    type('unknown').describe('Error in data replication.'),
  ),
  'rawError?': type(LargeBoundedStringSchema).and(
    type('unknown').describe('Error in data replication.'),
  ),
}).describe('Error in data replication.')

export type DataReplicationError = typeof DataReplicationErrorSchema.infer

export const DataReplicationInitiationStepNameSchema = type(
  "'WAIT' | 'CREATE_SECURITY_GROUP' | 'LAUNCH_REPLICATION_SERVER' | 'BOOT_REPLICATION_SERVER' | 'AUTHENTICATE_WITH_SERVICE' | 'DOWNLOAD_REPLICATION_SOFTWARE' | 'CREATE_STAGING_DISKS' | 'ATTACH_STAGING_DISKS' | 'PAIR_REPLICATION_SERVER_WITH_AGENT' | 'CONNECT_AGENT_TO_REPLICATION_SERVER' | 'START_DATA_TRANSFER'",
)

export type DataReplicationInitiationStepName = typeof DataReplicationInitiationStepNameSchema.infer

export const DataReplicationInitiationStepStatusSchema = type(
  "'NOT_STARTED' | 'IN_PROGRESS' | 'SUCCEEDED' | 'FAILED' | 'SKIPPED'",
)

export type DataReplicationInitiationStepStatus =
  typeof DataReplicationInitiationStepStatusSchema.infer

export const DataReplicationInitiationStepSchema = type({
  'name?': type(DataReplicationInitiationStepNameSchema).and(
    type('unknown').describe('Request to query data initiation step name.'),
  ),
  'status?': type(DataReplicationInitiationStepStatusSchema).and(
    type('unknown').describe('Request to query data initiation status.'),
  ),
}).describe('Data replication initiation step.')

export type DataReplicationInitiationStep = typeof DataReplicationInitiationStepSchema.infer

export const DataReplicationInitiationStepsSchema = type(
  DataReplicationInitiationStepSchema,
).array()

export type DataReplicationInitiationSteps = typeof DataReplicationInitiationStepsSchema.infer

export const DataReplicationInitiationSchema = type({
  'nextAttemptDateTime?': type(ISO8601DatetimeStringSchema).and(
    type('unknown').describe('Request to query next data initiation date and time.'),
  ),
  'startDateTime?': type(ISO8601DatetimeStringSchema).and(
    type('unknown').describe('Request to query data initiation start date and time.'),
  ),
  'steps?': type(DataReplicationInitiationStepsSchema).and(
    type('unknown').describe('Request to query data initiation steps.'),
  ),
}).describe('Data replication initiation.')

export type DataReplicationInitiation = typeof DataReplicationInitiationSchema.infer

export const DataReplicationStateSchema = type(
  "'STOPPED' | 'INITIATING' | 'INITIAL_SYNC' | 'BACKLOG' | 'CREATING_SNAPSHOT' | 'CONTINUOUS' | 'PAUSED' | 'RESCAN' | 'STALLED' | 'DISCONNECTED' | 'PENDING_SNAPSHOT_SHIPPING' | 'SHIPPING_SNAPSHOT'",
)

export type DataReplicationState = typeof DataReplicationStateSchema.infer

export const ISO8601DurationStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ISO8601DurationString = typeof ISO8601DurationStringSchema.infer

export const BoundedStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type BoundedString = typeof BoundedStringSchema.infer

export const DataReplicationInfoReplicatedDiskSchema = type({
  'backloggedStorageBytes?': type(PositiveIntegerSchema).and(
    type('unknown').describe('Request to query data replication backlog size in bytes.'),
  ),
  'deviceName?': type(BoundedStringSchema).and(
    type('unknown').describe('Request to query device name.'),
  ),
  'replicatedStorageBytes?': type(PositiveIntegerSchema).and(
    type('unknown').describe('Request to query amount of data replicated in bytes.'),
  ),
  'rescannedStorageBytes?': type(PositiveIntegerSchema).and(
    type('unknown').describe('Request to query amount of data rescanned in bytes.'),
  ),
  'totalStorageBytes?': type(PositiveIntegerSchema).and(
    type('unknown').describe('Request to query total amount of data replicated in bytes.'),
  ),
}).describe('Request to query disks replicated.')

export type DataReplicationInfoReplicatedDisk = typeof DataReplicationInfoReplicatedDiskSchema.infer

export const DataReplicationInfoReplicatedDisksSchema = type(
  type(DataReplicationInfoReplicatedDiskSchema).array(),
).and(type('0 <= unknown[] <= 60'))

export type DataReplicationInfoReplicatedDisks =
  typeof DataReplicationInfoReplicatedDisksSchema.infer

export const DataReplicationInfoSchema = type({
  'dataReplicationError?': type(DataReplicationErrorSchema).and(
    type('unknown').describe('Error in obtaining data replication info.'),
  ),
  'dataReplicationInitiation?': type(DataReplicationInitiationSchema).and(
    type('unknown').describe('Request to query whether data replication has been initiated.'),
  ),
  'dataReplicationState?': type(DataReplicationStateSchema).and(
    type('unknown').describe('Request to query the data replication state.'),
  ),
  'etaDateTime?': type(ISO8601DatetimeStringSchema).and(
    type('unknown').describe('Request to query the time when data replication will be complete.'),
  ),
  'lagDuration?': type(ISO8601DurationStringSchema).and(
    type('unknown').describe('Request to query data replication lag duration.'),
  ),
  'lastSnapshotDateTime?': type(ISO8601DatetimeStringSchema).and(
    type('unknown').describe('Request to query data replication last snapshot time.'),
  ),
  'replicatedDisks?': type(DataReplicationInfoReplicatedDisksSchema).and(
    type('unknown').describe('Request to query disks replicated.'),
  ),
}).describe('Request data replication info.')

export type DataReplicationInfo = typeof DataReplicationInfoSchema.infer

export const EC2InstanceIDSchema = type('string')
  .and(/^i-[0-9a-fA-F]{8,}$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type EC2InstanceID = typeof EC2InstanceIDSchema.infer

export const FirstBootSchema = type("'WAITING' | 'SUCCEEDED' | 'UNKNOWN' | 'STOPPED'")

export type FirstBoot = typeof FirstBootSchema.infer

export const JobIDSchema = type('string')
  .and(/^mgnjob-[0-9a-zA-Z]{17}$/)
  .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))

export type JobID = typeof JobIDSchema.infer

export const LaunchedInstanceSchema = type({
  'ec2InstanceID?': type(EC2InstanceIDSchema).and(
    type('unknown').describe('Launched instance EC2 ID.'),
  ),
  'firstBoot?': type(FirstBootSchema).and(
    type('unknown').describe('Launched instance first boot.'),
  ),
  'jobID?': type(JobIDSchema).and(type('unknown').describe('Launched instance Job ID.')),
}).describe('Launched instance.')

export type LaunchedInstance = typeof LaunchedInstanceSchema.infer

export const LifeCycleLastCutoverFinalizedSchema = type({
  'apiCallDateTime?': type(ISO8601DatetimeStringSchema).and(
    type('unknown').describe('Lifecycle Cutover finalized date and time.'),
  ),
}).describe('Lifecycle Cutover finalized')

export type LifeCycleLastCutoverFinalized = typeof LifeCycleLastCutoverFinalizedSchema.infer

export const LifeCycleLastCutoverInitiatedSchema = type({
  'apiCallDateTime?': type(ISO8601DatetimeStringSchema).and(type('unknown').describe('<p/>')),
  'jobID?': type(JobIDSchema).and(
    type('unknown').describe('Lifecycle last Cutover initiated by Job ID.'),
  ),
}).describe('Lifecycle last Cutover initiated.')

export type LifeCycleLastCutoverInitiated = typeof LifeCycleLastCutoverInitiatedSchema.infer

export const LifeCycleLastCutoverRevertedSchema = type({
  'apiCallDateTime?': type(ISO8601DatetimeStringSchema).and(
    type('unknown').describe('Lifecycle last Cutover reverted API call date time.'),
  ),
}).describe('Lifecycle last Cutover reverted.')

export type LifeCycleLastCutoverReverted = typeof LifeCycleLastCutoverRevertedSchema.infer

export const LifeCycleLastCutoverSchema = type({
  'finalized?': type(LifeCycleLastCutoverFinalizedSchema).and(
    type('unknown').describe('Lifecycle Cutover finalized date and time.'),
  ),
  'initiated?': type(LifeCycleLastCutoverInitiatedSchema).and(
    type('unknown').describe('Lifecycle last Cutover initiated.'),
  ),
  'reverted?': type(LifeCycleLastCutoverRevertedSchema).and(
    type('unknown').describe('Lifecycle last Cutover reverted.'),
  ),
}).describe('Lifecycle last Cutover .')

export type LifeCycleLastCutover = typeof LifeCycleLastCutoverSchema.infer

export const LifeCycleLastTestFinalizedSchema = type({
  'apiCallDateTime?': type(ISO8601DatetimeStringSchema).and(
    type('unknown').describe('Lifecycle Test failed API call date and time.'),
  ),
}).describe('Lifecycle last Test finalized.')

export type LifeCycleLastTestFinalized = typeof LifeCycleLastTestFinalizedSchema.infer

export const LifeCycleLastTestInitiatedSchema = type({
  'apiCallDateTime?': type(ISO8601DatetimeStringSchema).and(
    type('unknown').describe('Lifecycle last Test initiated API call date and time.'),
  ),
  'jobID?': type(JobIDSchema).and(
    type('unknown').describe('Lifecycle last Test initiated Job ID.'),
  ),
}).describe('Lifecycle last Test initiated.')

export type LifeCycleLastTestInitiated = typeof LifeCycleLastTestInitiatedSchema.infer

export const LifeCycleLastTestRevertedSchema = type({
  'apiCallDateTime?': type(ISO8601DatetimeStringSchema).and(
    type('unknown').describe('Lifecycle last Test reverted API call date and time.'),
  ),
}).describe('Lifecycle last Test reverted.')

export type LifeCycleLastTestReverted = typeof LifeCycleLastTestRevertedSchema.infer

export const LifeCycleLastTestSchema = type({
  'finalized?': type(LifeCycleLastTestFinalizedSchema).and(
    type('unknown').describe('Lifecycle last Test finalized.'),
  ),
  'initiated?': type(LifeCycleLastTestInitiatedSchema).and(
    type('unknown').describe('Lifecycle last Test initiated.'),
  ),
  'reverted?': type(LifeCycleLastTestRevertedSchema).and(
    type('unknown').describe('Lifecycle last Test reverted.'),
  ),
}).describe('Lifecycle last Test.')

export type LifeCycleLastTest = typeof LifeCycleLastTestSchema.infer

export const LifeCycleStateSchema = type(
  "'STOPPED' | 'NOT_READY' | 'READY_FOR_TEST' | 'TESTING' | 'READY_FOR_CUTOVER' | 'CUTTING_OVER' | 'CUTOVER' | 'DISCONNECTED' | 'DISCOVERED' | 'PENDING_INSTALLATION'",
)

export type LifeCycleState = typeof LifeCycleStateSchema.infer

export const LifeCycleSchema = type({
  'addedToServiceDateTime?': type(ISO8601DatetimeStringSchema).and(
    type('unknown').describe('Lifecycle added to service data and time.'),
  ),
  'elapsedReplicationDuration?': type(ISO8601DurationStringSchema).and(
    type('unknown').describe('Lifecycle elapsed time and duration.'),
  ),
  'firstByteDateTime?': type(ISO8601DatetimeStringSchema).and(
    type('unknown').describe('Lifecycle replication initiation date and time.'),
  ),
  'lastCutover?': type(LifeCycleLastCutoverSchema).and(
    type('unknown').describe('Lifecycle last Cutover.'),
  ),
  'lastSeenByServiceDateTime?': type(ISO8601DatetimeStringSchema).and(
    type('unknown').describe('Lifecycle last seen date and time.'),
  ),
  'lastTest?': type(LifeCycleLastTestSchema).and(type('unknown').describe('Lifecycle last Test.')),
  'state?': type(LifeCycleStateSchema).and(type('unknown').describe('Lifecycle state.')),
}).describe('Lifecycle.')

export type LifeCycle = typeof LifeCycleSchema.infer

export const ReplicationTypeSchema = type("'AGENT_BASED' | 'SNAPSHOT_SHIPPING'")

export type ReplicationType = typeof ReplicationTypeSchema.infer

export const CPUSchema = type({
  'cores?': type(PositiveIntegerSchema).and(
    type('unknown').describe('The number of CPU cores on the source server.'),
  ),
  'modelName?': type(BoundedStringSchema).and(
    type('unknown').describe("The source server's CPU model name."),
  ),
}).describe('Source server CPU information.')

export type CPU = typeof CPUSchema.infer

export const CpusSchema = type(type(CPUSchema).array()).and(type('0 <= unknown[] <= 256'))

export type Cpus = typeof CpusSchema.infer

export const DiskSchema = type({
  'bytes?': type(PositiveIntegerSchema).and(
    type('unknown').describe('The amount of storage on the disk in bytes.'),
  ),
  'deviceName?': type(BoundedStringSchema).and(
    type('unknown').describe('The disk or device name.'),
  ),
}).describe('The disk identifier.')

export type Disk = typeof DiskSchema.infer

export const DisksSchema = type(type(DiskSchema).array()).and(type('0 <= unknown[] <= 1000'))

export type Disks = typeof DisksSchema.infer

export const IdentificationHintsSchema = type({
  'awsInstanceID?': type(EC2InstanceIDSchema).and(
    type('unknown').describe('AWS Instance ID identification hint.'),
  ),
  'fqdn?': type(BoundedStringSchema).and(
    type('unknown').describe('FQDN address identification hint.'),
  ),
  'hostname?': type(BoundedStringSchema).and(
    type('unknown').describe('Hostname identification hint.'),
  ),
  'vmPath?': type(BoundedStringSchema).and(
    type('unknown').describe('vCenter VM path identification hint.'),
  ),
  'vmWareUuid?': type(BoundedStringSchema).and(
    type('unknown').describe('vmWare UUID identification hint.'),
  ),
}).describe('Identification hints.')

export type IdentificationHints = typeof IdentificationHintsSchema.infer

export const IPsListSchema = type(BoundedStringSchema).array()

export type IPsList = typeof IPsListSchema.infer

export const NetworkInterfaceSchema = type({
  'ips?': type(IPsListSchema).and(type('unknown').describe('Network interface IPs.')),
  'isPrimary?': type(BooleanSchema).and(type('unknown').describe('Network interface primary IP.')),
  'macAddress?': type(BoundedStringSchema).and(
    type('unknown').describe('Network interface Mac address.'),
  ),
}).describe('Network interface.')

export type NetworkInterface = typeof NetworkInterfaceSchema.infer

export const NetworkInterfacesSchema = type(type(NetworkInterfaceSchema).array()).and(
  type('0 <= unknown[] <= 32'),
)

export type NetworkInterfaces = typeof NetworkInterfacesSchema.infer

export const OSSchema = type({
  'fullString?': type(BoundedStringSchema).and(type('unknown').describe('OS full string.')),
}).describe('Operating System.')

export type OS = typeof OSSchema.infer

export const EC2InstanceTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type EC2InstanceType = typeof EC2InstanceTypeSchema.infer

export const SourcePropertiesSchema = type({
  'cpus?': type(CpusSchema).and(type('unknown').describe('Source Server CPUs.')),
  'disks?': type(DisksSchema).and(type('unknown').describe('Source Server disks.')),
  'identificationHints?': type(IdentificationHintsSchema).and(
    type('unknown').describe('Source server identification hints.'),
  ),
  'lastUpdatedDateTime?': type(ISO8601DatetimeStringSchema).and(
    type('unknown').describe('Source server last update date and time.'),
  ),
  'networkInterfaces?': type(NetworkInterfacesSchema).and(
    type('unknown').describe('Source server network interfaces.'),
  ),
  'os?': type(OSSchema).and(type('unknown').describe('Source server OS.')),
  'ramBytes?': type(PositiveIntegerSchema).and(
    type('unknown').describe('Source server RAM in bytes.'),
  ),
  'recommendedInstanceType?': type(EC2InstanceTypeSchema).and(
    type('unknown').describe('Source server recommended instance type.'),
  ),
}).describe('Source server properties.')

export type SourceProperties = typeof SourcePropertiesSchema.infer

export const VcenterClientIDSchema = type('string')
  .and(/^vcc-[0-9a-zA-Z]{17}$/)
  .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))

export type VcenterClientID = typeof VcenterClientIDSchema.infer

export const SourceServerSchema = type({
  'applicationID?': type(ApplicationIDSchema).and(
    type('unknown').describe('Source server application ID.'),
  ),
  'arn?': type(ARNSchema).and(type('unknown').describe('Source server ARN.')),
  'dataReplicationInfo?': type(DataReplicationInfoSchema).and(
    type('unknown').describe('Source server data replication info.'),
  ),
  'fqdnForActionFramework?': type(BoundedStringSchema).and(
    type('unknown').describe('Source server fqdn for action framework.'),
  ),
  'isArchived?': type(BooleanSchema).and(
    type('unknown').describe('Source server archived status.'),
  ),
  'launchedInstance?': type(LaunchedInstanceSchema).and(
    type('unknown').describe('Source server launched instance.'),
  ),
  'lifeCycle?': type(LifeCycleSchema).and(
    type('unknown').describe('Source server lifecycle state.'),
  ),
  'replicationType?': type(ReplicationTypeSchema).and(
    type('unknown').describe('Source server replication type.'),
  ),
  'sourceProperties?': type(SourcePropertiesSchema).and(
    type('unknown').describe('Source server properties.'),
  ),
  'sourceServerID?': type(SourceServerIDSchema).and(type('unknown').describe('Source server ID.')),
  'tags?': type(TagsMapSchema).and(type('unknown').describe('Source server Tags.')),
  'userProvidedID?': type(BoundedStringSchema).and(
    type('unknown').describe('Source server user provided ID.'),
  ),
  'vcenterClientID?': type(VcenterClientIDSchema).and(
    type('unknown').describe('Source server vCenter client id.'),
  ),
})

export type SourceServer = typeof SourceServerSchema.infer

export const ChangeServerLifeCycleStateSourceServerLifecycleStateSchema = type(
  "'READY_FOR_TEST' | 'READY_FOR_CUTOVER' | 'CUTOVER'",
)

export type ChangeServerLifeCycleStateSourceServerLifecycleState =
  typeof ChangeServerLifeCycleStateSourceServerLifecycleStateSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const BootModeSchema = type("'LEGACY_BIOS' | 'UEFI'")

export type BootMode = typeof BootModeSchema.infer

export const EC2LaunchConfigurationTemplateIDSchema = type('string')
  .and(/^lt-[0-9a-z]{17}$/)
  .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'))

export type EC2LaunchConfigurationTemplateID = typeof EC2LaunchConfigurationTemplateIDSchema.infer

export const VolumeTypeSchema = type("'io1' | 'io2' | 'gp3' | 'gp2' | 'st1' | 'sc1' | 'standard'")

export type VolumeType = typeof VolumeTypeSchema.infer

export const LaunchTemplateDiskConfSchema = type({
  'iops?': type(PositiveIntegerSchema).and(
    type('unknown').describe('Launch template disk iops configuration.'),
  ),
  'throughput?': type(PositiveIntegerSchema).and(
    type('unknown').describe('Launch template disk throughput configuration.'),
  ),
  'volumeType?': type(VolumeTypeSchema).and(
    type('unknown').describe('Launch template disk volume type configuration.'),
  ),
}).describe('Launch template disk configuration.')

export type LaunchTemplateDiskConf = typeof LaunchTemplateDiskConfSchema.infer

export const LaunchConfigurationTemplateIDSchema = type('string')
  .and(/^lct-[0-9a-zA-Z]{17}$/)
  .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))

export type LaunchConfigurationTemplateID = typeof LaunchConfigurationTemplateIDSchema.infer

export const LaunchDispositionSchema = type("'STOPPED' | 'STARTED'")

export type LaunchDisposition = typeof LaunchDispositionSchema.infer

export const LicensingSchema = type({
  'osByol?': type(BooleanSchema).and(type('unknown').describe('Configure BYOL OS licensing.')),
}).describe('Configure Licensing.')

export type Licensing = typeof LicensingSchema.infer

export const CloudWatchLogGroupNameSchema = type('string')
  .and(/^[\.\-_\/#A-Za-z0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type CloudWatchLogGroupName = typeof CloudWatchLogGroupNameSchema.infer

export const PostLaunchActionsDeploymentTypeSchema = type(
  "'TEST_AND_CUTOVER' | 'CUTOVER_ONLY' | 'TEST_ONLY'",
)

export type PostLaunchActionsDeploymentType = typeof PostLaunchActionsDeploymentTypeSchema.infer

export const S3LogBucketNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type S3LogBucketName = typeof S3LogBucketNameSchema.infer

export const JmesPathStringSchema = type('string')
  .and(/^[a-zA-Z0-9_]+(\.[a-zA-Z0-9_\[\]]+)*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type JmesPathString = typeof JmesPathStringSchema.infer

export const SsmExternalParameterSchema = type({
  'dynamicPath?': type(JmesPathStringSchema).and(
    type('unknown').describe('AWS Systems Manager Document external parameters dynamic path.'),
  ),
}).describe('AWS Systems Manager Document external parameter.')

export type SsmExternalParameter = typeof SsmExternalParameterSchema.infer

export const SsmDocumentExternalParametersSchema = type({ '[string]': SsmExternalParameterSchema })

export type SsmDocumentExternalParameters = typeof SsmDocumentExternalParametersSchema.infer

export const SsmParameterStoreParameterNameSchema = type('string')
  .and(/^([A-Za-z0-9_\.-])+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type SsmParameterStoreParameterName = typeof SsmParameterStoreParameterNameSchema.infer

export const SsmParameterStoreParameterTypeSchema = type("'STRING'")

export type SsmParameterStoreParameterType = typeof SsmParameterStoreParameterTypeSchema.infer

export const SsmParameterStoreParameterSchema = type({
  parameterName: type(SsmParameterStoreParameterNameSchema).and(
    type('unknown').describe('AWS Systems Manager Parameter Store parameter name.'),
  ),
  parameterType: type(SsmParameterStoreParameterTypeSchema).and(
    type('unknown').describe('AWS Systems Manager Parameter Store parameter type.'),
  ),
}).describe('AWS Systems Manager Parameter Store parameter.')

export type SsmParameterStoreParameter = typeof SsmParameterStoreParameterSchema.infer

export const SsmParameterStoreParametersSchema = type(
  type(SsmParameterStoreParameterSchema).array(),
).and(type('0 <= unknown[] <= 10'))

export type SsmParameterStoreParameters = typeof SsmParameterStoreParametersSchema.infer

export const SsmDocumentParametersSchema = type({ '[string]': SsmParameterStoreParametersSchema })

export type SsmDocumentParameters = typeof SsmDocumentParametersSchema.infer

export const SsmDocumentNameSchema = type('string')
  .and(/^([A-Za-z0-9\/:_\.-])+$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 172 || ctx.mustBe('at most 172 characters'))

export type SsmDocumentName = typeof SsmDocumentNameSchema.infer

export const StrictlyPositiveIntegerSchema = type('number.integer >= 1')

export type StrictlyPositiveInteger = typeof StrictlyPositiveIntegerSchema.infer

export const SsmDocumentSchema = type({
  actionName: type(BoundedStringSchema).and(
    type('unknown').describe('User-friendly name for the AWS Systems Manager Document.'),
  ),
  'externalParameters?': type(SsmDocumentExternalParametersSchema).and(
    type('unknown').describe('AWS Systems Manager Document external parameters.'),
  ),
  'mustSucceedForCutover?': type(BooleanSchema).and(
    type('unknown').describe('If true, Cutover will not be enabled if the document has failed.'),
  ),
  'parameters?': type(SsmDocumentParametersSchema).and(
    type('unknown').describe('AWS Systems Manager Document parameters.'),
  ),
  ssmDocumentName: type(SsmDocumentNameSchema).and(
    type('unknown').describe('AWS Systems Manager Document name or full ARN.'),
  ),
  'timeoutSeconds?': type(StrictlyPositiveIntegerSchema).and(
    type('unknown').describe('AWS Systems Manager Document timeout seconds.'),
  ),
}).describe('AWS Systems Manager Document.')

export type SsmDocument = typeof SsmDocumentSchema.infer

export const SsmDocumentsSchema = type(type(SsmDocumentSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type SsmDocuments = typeof SsmDocumentsSchema.infer

export const PostLaunchActionsSchema = type({
  'cloudWatchLogGroupName?': type(CloudWatchLogGroupNameSchema).and(
    type('unknown').describe("AWS Systems Manager Command's CloudWatch log group name."),
  ),
  'deployment?': type(PostLaunchActionsDeploymentTypeSchema).and(
    type('unknown').describe(
      'Deployment type in which AWS Systems Manager Documents will be executed.',
    ),
  ),
  's3LogBucket?': type(S3LogBucketNameSchema).and(
    type('unknown').describe("AWS Systems Manager Command's logs S3 log bucket."),
  ),
  's3OutputKeyPrefix?': type(BoundedStringSchema).and(
    type('unknown').describe("AWS Systems Manager Command's logs S3 output key prefix."),
  ),
  'ssmDocuments?': type(SsmDocumentsSchema).and(
    type('unknown').describe('AWS Systems Manager Documents.'),
  ),
}).describe('Post Launch Actions to executed on the Test or Cutover instance.')

export type PostLaunchActions = typeof PostLaunchActionsSchema.infer

export const TargetInstanceTypeRightSizingMethodSchema = type("'NONE' | 'BASIC'")

export type TargetInstanceTypeRightSizingMethod =
  typeof TargetInstanceTypeRightSizingMethodSchema.infer

export const LaunchConfigurationTemplateSchema = type({
  'arn?': type(ARNSchema).and(
    type('unknown').describe('ARN of the Launch Configuration Template.'),
  ),
  'associatePublicIpAddress?': type(BooleanSchema).and(
    type('unknown').describe('Associate public Ip address.'),
  ),
  'bootMode?': type(BootModeSchema).and(
    type('unknown').describe('Launch configuration template boot mode.'),
  ),
  'copyPrivateIp?': type(BooleanSchema).and(type('unknown').describe('Copy private Ip.')),
  'copyTags?': type(BooleanSchema).and(type('unknown').describe('Copy tags.')),
  'ec2LaunchTemplateID?': type(EC2LaunchConfigurationTemplateIDSchema).and(
    type('unknown').describe('EC2 launch template ID.'),
  ),
  'enableMapAutoTagging?': type(BooleanSchema).and(
    type('unknown').describe('Enable map auto tagging.'),
  ),
  'largeVolumeConf?': type(LaunchTemplateDiskConfSchema).and(
    type('unknown').describe('Large volume config.'),
  ),
  launchConfigurationTemplateID: type(LaunchConfigurationTemplateIDSchema).and(
    type('unknown').describe('ID of the Launch Configuration Template.'),
  ),
  'launchDisposition?': type(LaunchDispositionSchema).and(
    type('unknown').describe('Launch disposition.'),
  ),
  'licensing?': LicensingSchema,
  'mapAutoTaggingMpeID?': type(TagValueSchema).and(
    type('unknown').describe('Launch configuration template map auto tagging MPE ID.'),
  ),
  'postLaunchActions?': type(PostLaunchActionsSchema).and(
    type('unknown').describe('Post Launch Actions of the Launch Configuration Template.'),
  ),
  'smallVolumeConf?': type(LaunchTemplateDiskConfSchema).and(
    type('unknown').describe('Small volume config.'),
  ),
  'smallVolumeMaxSize?': type(PositiveIntegerSchema).and(
    type('unknown').describe('Small volume maximum size.'),
  ),
  'tags?': type(TagsMapSchema).and(
    type('unknown').describe('Tags of the Launch Configuration Template.'),
  ),
  'targetInstanceTypeRightSizingMethod?': type(TargetInstanceTypeRightSizingMethodSchema).and(
    type('unknown').describe('Target instance type right-sizing method.'),
  ),
})

export type LaunchConfigurationTemplate = typeof LaunchConfigurationTemplateSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ReplicationConfigurationDataPlaneRoutingSchema = type("'PRIVATE_IP' | 'PUBLIC_IP'")

export type ReplicationConfigurationDataPlaneRouting =
  typeof ReplicationConfigurationDataPlaneRoutingSchema.infer

export const ReplicationConfigurationDefaultLargeStagingDiskTypeSchema =
  type("'GP2' | 'ST1' | 'GP3'")

export type ReplicationConfigurationDefaultLargeStagingDiskType =
  typeof ReplicationConfigurationDefaultLargeStagingDiskTypeSchema.infer

export const ReplicationConfigurationEbsEncryptionSchema = type("'DEFAULT' | 'CUSTOM'")

export type ReplicationConfigurationEbsEncryption =
  typeof ReplicationConfigurationEbsEncryptionSchema.infer

export const ReplicationConfigurationTemplateIDSchema = type('string')
  .and(/^rct-[0-9a-zA-Z]{17}$/)
  .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))

export type ReplicationConfigurationTemplateID =
  typeof ReplicationConfigurationTemplateIDSchema.infer

export const SecurityGroupIDSchema = type('string')
  .and(/^sg-[0-9a-fA-F]{8,}$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type SecurityGroupID = typeof SecurityGroupIDSchema.infer

export const ReplicationServersSecurityGroupsIDsSchema = type(
  type(SecurityGroupIDSchema).array(),
).and(type('0 <= unknown[] <= 32'))

export type ReplicationServersSecurityGroupsIDs =
  typeof ReplicationServersSecurityGroupsIDsSchema.infer

export const SubnetIDSchema = type('string')
  .and(/^subnet-[0-9a-fA-F]{8,}$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type SubnetID = typeof SubnetIDSchema.infer

export const ReplicationConfigurationTemplateSchema = type({
  'arn?': type(ARNSchema).and(type('unknown').describe('Replication Configuration template ARN.')),
  'associateDefaultSecurityGroup?': type(BooleanSchema).and(
    type('unknown').describe(
      'Replication Configuration template associate default Application Migration Service Security group.',
    ),
  ),
  'bandwidthThrottling?': type(PositiveIntegerSchema).and(
    type('unknown').describe('Replication Configuration template bandwidth throttling.'),
  ),
  'createPublicIP?': type(BooleanSchema).and(
    type('unknown').describe('Replication Configuration template create Public IP.'),
  ),
  'dataPlaneRouting?': type(ReplicationConfigurationDataPlaneRoutingSchema).and(
    type('unknown').describe('Replication Configuration template data plane routing.'),
  ),
  'defaultLargeStagingDiskType?': type(
    ReplicationConfigurationDefaultLargeStagingDiskTypeSchema,
  ).and(
    type('unknown').describe(
      'Replication Configuration template use default large Staging Disk type.',
    ),
  ),
  'ebsEncryption?': type(ReplicationConfigurationEbsEncryptionSchema).and(
    type('unknown').describe('Replication Configuration template EBS encryption.'),
  ),
  'ebsEncryptionKeyArn?': type(ARNSchema).and(
    type('unknown').describe('Replication Configuration template EBS encryption key ARN.'),
  ),
  replicationConfigurationTemplateID: type(ReplicationConfigurationTemplateIDSchema).and(
    type('unknown').describe('Replication Configuration template ID.'),
  ),
  'replicationServerInstanceType?': type(EC2InstanceTypeSchema).and(
    type('unknown').describe('Replication Configuration template server instance type.'),
  ),
  'replicationServersSecurityGroupsIDs?': type(ReplicationServersSecurityGroupsIDsSchema).and(
    type('unknown').describe('Replication Configuration template server Security Groups IDs.'),
  ),
  'stagingAreaSubnetId?': type(SubnetIDSchema).and(
    type('unknown').describe('Replication Configuration template Staging Area subnet ID.'),
  ),
  'stagingAreaTags?': type(TagsMapSchema).and(
    type('unknown').describe('Replication Configuration template Staging Area Tags.'),
  ),
  'tags?': type(TagsMapSchema).and(
    type('unknown').describe('Replication Configuration template Tags.'),
  ),
  'useDedicatedReplicationServer?': type(BooleanSchema).and(
    type('unknown').describe(
      'Replication Configuration template use Dedicated Replication Server.',
    ),
  ),
})

export type ReplicationConfigurationTemplate = typeof ReplicationConfigurationTemplateSchema.infer

export const DeleteApplicationResponseSchema = type({})

export type DeleteApplicationResponse = typeof DeleteApplicationResponseSchema.infer

export const DeleteJobResponseSchema = type({})

export type DeleteJobResponse = typeof DeleteJobResponseSchema.infer

export const DeleteLaunchConfigurationTemplateResponseSchema = type({})

export type DeleteLaunchConfigurationTemplateResponse =
  typeof DeleteLaunchConfigurationTemplateResponseSchema.infer

export const DeleteReplicationConfigurationTemplateResponseSchema = type({})

export type DeleteReplicationConfigurationTemplateResponse =
  typeof DeleteReplicationConfigurationTemplateResponseSchema.infer

export const DeleteSourceServerResponseSchema = type({})

export type DeleteSourceServerResponse = typeof DeleteSourceServerResponseSchema.infer

export const DeleteWaveResponseSchema = type({})

export type DeleteWaveResponse = typeof DeleteWaveResponseSchema.infer

export const JobLogEventSchema = type(
  "'JOB_START' | 'SERVER_SKIPPED' | 'CLEANUP_START' | 'CLEANUP_END' | 'CLEANUP_FAIL' | 'SNAPSHOT_START' | 'SNAPSHOT_END' | 'SNAPSHOT_FAIL' | 'USING_PREVIOUS_SNAPSHOT' | 'CONVERSION_START' | 'CONVERSION_END' | 'CONVERSION_FAIL' | 'LAUNCH_START' | 'LAUNCH_FAILED' | 'JOB_CANCEL' | 'JOB_END'",
)

export type JobLogEvent = typeof JobLogEventSchema.infer

export const JobLogEventDataSchema = type({
  'conversionServerID?': type(EC2InstanceIDSchema).and(
    type('unknown').describe('Job Event conversion Server ID.'),
  ),
  'rawError?': type(LargeBoundedStringSchema).and(type('unknown').describe('Job error.')),
  'sourceServerID?': type(SourceServerIDSchema).and(
    type('unknown').describe('Job Event Source Server ID.'),
  ),
  'targetInstanceID?': type(EC2InstanceIDSchema).and(
    type('unknown').describe('Job Event Target instance ID.'),
  ),
}).describe('Job log data')

export type JobLogEventData = typeof JobLogEventDataSchema.infer

export const JobLogSchema = type({
  'event?': type(JobLogEventSchema).and(type('unknown').describe('Job log event.')),
  'eventData?': type(JobLogEventDataSchema).and(type('unknown').describe('Job event data')),
  'logDateTime?': type(ISO8601DatetimeStringSchema).and(
    type('unknown').describe('Job log event date and time.'),
  ),
}).describe('Job log.')

export type JobLog = typeof JobLogSchema.infer

export const JobLogsSchema = type(JobLogSchema).array()

export type JobLogs = typeof JobLogsSchema.infer

export const PaginationTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type PaginationToken = typeof PaginationTokenSchema.infer

export const DescribeJobLogItemsResponseSchema = type({
  'items?': type(JobLogsSchema).and(
    type('unknown').describe('Request to describe Job log response items.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('Request to describe Job log response next token.'),
  ),
})

export type DescribeJobLogItemsResponse = typeof DescribeJobLogItemsResponseSchema.infer

export const InitiatedBySchema = type("'START_TEST' | 'START_CUTOVER' | 'DIAGNOSTIC' | 'TERMINATE'")

export type InitiatedBy = typeof InitiatedBySchema.infer

export const LaunchStatusSchema = type(
  "'PENDING' | 'IN_PROGRESS' | 'LAUNCHED' | 'FAILED' | 'TERMINATED'",
)

export type LaunchStatus = typeof LaunchStatusSchema.infer

export const PostLaunchActionExecutionStatusSchema = type("'IN_PROGRESS' | 'SUCCESS' | 'FAILED'")

export type PostLaunchActionExecutionStatus = typeof PostLaunchActionExecutionStatusSchema.infer

export const SsmDocumentTypeSchema = type("'AUTOMATION' | 'COMMAND'")

export type SsmDocumentType = typeof SsmDocumentTypeSchema.infer

export const JobPostLaunchActionsLaunchStatusSchema = type({
  'executionID?': type(BoundedStringSchema).and(
    type('unknown').describe(
      "AWS Systems Manager Document's execution ID of the of the Job Post Launch Actions.",
    ),
  ),
  'executionStatus?': type(PostLaunchActionExecutionStatusSchema).and(
    type('unknown').describe("AWS Systems Manager Document's execution status."),
  ),
  'failureReason?': type(BoundedStringSchema).and(
    type('unknown').describe("AWS Systems Manager Document's failure reason."),
  ),
  'ssmDocument?': type(SsmDocumentSchema).and(
    type('unknown').describe(
      "AWS Systems Manager's Document of the of the Job Post Launch Actions.",
    ),
  ),
  'ssmDocumentType?': type(SsmDocumentTypeSchema).and(
    type('unknown').describe('AWS Systems Manager Document type.'),
  ),
}).describe('Launch Status of the Job Post Launch Actions.')

export type JobPostLaunchActionsLaunchStatus = typeof JobPostLaunchActionsLaunchStatusSchema.infer

export const PostLaunchActionsLaunchStatusListSchema = type(
  JobPostLaunchActionsLaunchStatusSchema,
).array()

export type PostLaunchActionsLaunchStatusList = typeof PostLaunchActionsLaunchStatusListSchema.infer

export const PostLaunchActionsStatusSchema = type({
  'postLaunchActionsLaunchStatusList?': type(PostLaunchActionsLaunchStatusListSchema).and(
    type('unknown').describe('List of Post Launch Action status.'),
  ),
  'ssmAgentDiscoveryDatetime?': type(ISO8601DatetimeStringSchema).and(
    type('unknown').describe(
      'Time where the AWS Systems Manager was detected as running on the Test or Cutover instance.',
    ),
  ),
}).describe('Status of the Post Launch Actions running on the Test or Cutover instance.')

export type PostLaunchActionsStatus = typeof PostLaunchActionsStatusSchema.infer

export const ParticipatingServerSchema = type({
  'launchStatus?': type(LaunchStatusSchema).and(
    type('unknown').describe('Participating server launch status.'),
  ),
  'launchedEc2InstanceID?': type(EC2InstanceIDSchema).and(
    type('unknown').describe("Participating server's launched ec2 instance ID."),
  ),
  'postLaunchActionsStatus?': type(PostLaunchActionsStatusSchema).and(
    type('unknown').describe("Participating server's Post Launch Actions Status."),
  ),
  sourceServerID: type(SourceServerIDSchema).and(
    type('unknown').describe('Participating server Source Server ID.'),
  ),
}).describe('Server participating in Job.')

export type ParticipatingServer = typeof ParticipatingServerSchema.infer

export const ParticipatingServersSchema = type(ParticipatingServerSchema).array()

export type ParticipatingServers = typeof ParticipatingServersSchema.infer

export const JobStatusSchema = type("'PENDING' | 'STARTED' | 'COMPLETED'")

export type JobStatus = typeof JobStatusSchema.infer

export const JobTypeSchema = type("'LAUNCH' | 'TERMINATE'")

export type JobType = typeof JobTypeSchema.infer

export const JobSchema = type({
  'arn?': type(ARNSchema).and(type('unknown').describe('the ARN of the specific Job.')),
  'creationDateTime?': type(ISO8601DatetimeStringSchema).and(
    type('unknown').describe('Job creation time.'),
  ),
  'endDateTime?': type(ISO8601DatetimeStringSchema).and(type('unknown').describe('Job end time.')),
  'initiatedBy?': type(InitiatedBySchema).and(type('unknown').describe('Job initiated by field.')),
  jobID: type(JobIDSchema).and(type('unknown').describe('Job ID.')),
  'participatingServers?': type(ParticipatingServersSchema).and(
    type('unknown').describe('Servers participating in a specific Job.'),
  ),
  'status?': type(JobStatusSchema).and(type('unknown').describe('Job status.')),
  'tags?': type(TagsMapSchema).and(type('unknown').describe('Tags associated with specific Job.')),
  'type?': type(JobTypeSchema).and(type('unknown').describe('Job type.')),
}).describe('Job.')

export type Job = typeof JobSchema.infer

export const JobsListSchema = type(JobSchema).array()

export type JobsList = typeof JobsListSchema.infer

export const DescribeJobsResponseSchema = type({
  'items?': type(JobsListSchema).and(
    type('unknown').describe('Request to describe Job log items.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('Request to describe Job response by next token.'),
  ),
})

export type DescribeJobsResponse = typeof DescribeJobsResponseSchema.infer

export const DescribeJobsRequestFiltersJobIDsSchema = type(type(JobIDSchema).array()).and(
  type('0 <= unknown[] <= 1000'),
)

export type DescribeJobsRequestFiltersJobIDs = typeof DescribeJobsRequestFiltersJobIDsSchema.infer

export const LaunchConfigurationTemplatesSchema = type(
  type(LaunchConfigurationTemplateSchema).array(),
).and(type('0 <= unknown[] <= 200'))

export type LaunchConfigurationTemplates = typeof LaunchConfigurationTemplatesSchema.infer

export const DescribeLaunchConfigurationTemplatesResponseSchema = type({
  'items?': type(LaunchConfigurationTemplatesSchema).and(
    type('unknown').describe('List of items returned by DescribeLaunchConfigurationTemplates.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'Next pagination token returned from DescribeLaunchConfigurationTemplates.',
    ),
  ),
})

export type DescribeLaunchConfigurationTemplatesResponse =
  typeof DescribeLaunchConfigurationTemplatesResponseSchema.infer

export const ReplicationConfigurationTemplatesSchema = type(
  ReplicationConfigurationTemplateSchema,
).array()

export type ReplicationConfigurationTemplates = typeof ReplicationConfigurationTemplatesSchema.infer

export const DescribeReplicationConfigurationTemplatesResponseSchema = type({
  'items?': type(ReplicationConfigurationTemplatesSchema).and(
    type('unknown').describe('Request to describe Replication Configuration template by items.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'Request to describe Replication Configuration template by next token.',
    ),
  ),
})

export type DescribeReplicationConfigurationTemplatesResponse =
  typeof DescribeReplicationConfigurationTemplatesResponseSchema.infer

export const SourceServersListSchema = type(SourceServerSchema).array()

export type SourceServersList = typeof SourceServersListSchema.infer

export const DescribeSourceServersResponseSchema = type({
  'items?': type(SourceServersListSchema).and(
    type('unknown').describe('Request to filter Source Servers list by item.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('Request to filter Source Servers next token.'),
  ),
})

export type DescribeSourceServersResponse = typeof DescribeSourceServersResponseSchema.infer

export const DescribeSourceServersRequestApplicationIDsSchema = type(
  type(ApplicationIDSchema).array(),
).and(type('0 <= unknown[] <= 200'))

export type DescribeSourceServersRequestApplicationIDs =
  typeof DescribeSourceServersRequestApplicationIDsSchema.infer

export const LifeCycleStatesSchema = type(type(LifeCycleStateSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type LifeCycleStates = typeof LifeCycleStatesSchema.infer

export const ReplicationTypesSchema = type(type(ReplicationTypeSchema).array()).and(
  type('0 <= unknown[] <= 2'),
)

export type ReplicationTypes = typeof ReplicationTypesSchema.infer

export const DescribeSourceServersRequestFiltersIDsSchema = type(
  type(SourceServerIDSchema).array(),
).and(type('0 <= unknown[] <= 200'))

export type DescribeSourceServersRequestFiltersIDs =
  typeof DescribeSourceServersRequestFiltersIDsSchema.infer

export const VcenterClientSchema = type({
  'arn?': type(ARNSchema).and(type('unknown').describe('Arn of vCenter client.')),
  'datacenterName?': type(BoundedStringSchema).and(
    type('unknown').describe('Datacenter name of vCenter client.'),
  ),
  'hostname?': type(BoundedStringSchema).and(
    type('unknown').describe('Hostname of vCenter client .'),
  ),
  'lastSeenDatetime?': type(ISO8601DatetimeStringSchema).and(
    type('unknown').describe('Last seen time of vCenter client.'),
  ),
  'sourceServerTags?': type(TagsMapSchema).and(
    type('unknown').describe('Tags for Source Server of vCenter client.'),
  ),
  'tags?': type(TagsMapSchema).and(type('unknown').describe('Tags for vCenter client.')),
  'vcenterClientID?': type(VcenterClientIDSchema).and(
    type('unknown').describe('ID of vCenter client.'),
  ),
  'vcenterUUID?': type(BoundedStringSchema).and(
    type('unknown').describe('Vcenter UUID of vCenter client.'),
  ),
}).describe('vCenter client.')

export type VcenterClient = typeof VcenterClientSchema.infer

export const VcenterClientListSchema = type(VcenterClientSchema).array()

export type VcenterClientList = typeof VcenterClientListSchema.infer

export const DescribeVcenterClientsResponseSchema = type({
  'items?': type(VcenterClientListSchema).and(
    type('unknown').describe('List of items returned by DescribeVcenterClients.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('Next pagination token returned from DescribeVcenterClients.'),
  ),
})

export type DescribeVcenterClientsResponse = typeof DescribeVcenterClientsResponseSchema.infer

export const DisassociateApplicationsResponseSchema = type({})

export type DisassociateApplicationsResponse = typeof DisassociateApplicationsResponseSchema.infer

export const DisassociateSourceServersResponseSchema = type({})

export type DisassociateSourceServersResponse = typeof DisassociateSourceServersResponseSchema.infer

export const SmallBoundedStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type SmallBoundedString = typeof SmallBoundedStringSchema.infer

export const LaunchConfigurationSchema = type({
  'bootMode?': type(BootModeSchema).and(
    type('unknown').describe('Launch configuration boot mode.'),
  ),
  'copyPrivateIp?': type(BooleanSchema).and(
    type('unknown').describe('Copy Private IP during Launch Configuration.'),
  ),
  'copyTags?': type(BooleanSchema).and(
    type('unknown').describe('Copy Tags during Launch Configuration.'),
  ),
  'ec2LaunchTemplateID?': type(BoundedStringSchema).and(
    type('unknown').describe('Launch configuration EC2 Launch template ID.'),
  ),
  'enableMapAutoTagging?': type(BooleanSchema).and(
    type('unknown').describe('Enable map auto tagging.'),
  ),
  'launchDisposition?': type(LaunchDispositionSchema).and(
    type('unknown').describe('Launch disposition for launch configuration.'),
  ),
  'licensing?': type(LicensingSchema).and(
    type('unknown').describe('Launch configuration OS licensing.'),
  ),
  'mapAutoTaggingMpeID?': type(TagValueSchema).and(
    type('unknown').describe('Map auto tagging MPE ID.'),
  ),
  'name?': type(SmallBoundedStringSchema).and(
    type('unknown').describe('Launch configuration name.'),
  ),
  'postLaunchActions?': PostLaunchActionsSchema,
  'sourceServerID?': type(SourceServerIDSchema).and(
    type('unknown').describe('Launch configuration Source Server ID.'),
  ),
  'targetInstanceTypeRightSizingMethod?': type(TargetInstanceTypeRightSizingMethodSchema).and(
    type('unknown').describe('Launch configuration Target instance type right sizing method.'),
  ),
})

export type LaunchConfiguration = typeof LaunchConfigurationSchema.infer

export const ReplicationConfigurationReplicatedDiskStagingDiskTypeSchema = type(
  "'AUTO' | 'GP2' | 'IO1' | 'SC1' | 'ST1' | 'STANDARD' | 'GP3' | 'IO2'",
)

export type ReplicationConfigurationReplicatedDiskStagingDiskType =
  typeof ReplicationConfigurationReplicatedDiskStagingDiskTypeSchema.infer

export const ReplicationConfigurationReplicatedDiskSchema = type({
  'deviceName?': type(BoundedStringSchema).and(
    type('unknown').describe('Replication Configuration replicated disk device name.'),
  ),
  'iops?': type(PositiveIntegerSchema).and(
    type('unknown').describe('Replication Configuration replicated disk IOPs.'),
  ),
  'isBootDisk?': type(BooleanSchema).and(
    type('unknown').describe('Replication Configuration replicated disk boot disk.'),
  ),
  'stagingDiskType?': type(ReplicationConfigurationReplicatedDiskStagingDiskTypeSchema).and(
    type('unknown').describe('Replication Configuration replicated disk staging disk type.'),
  ),
  'throughput?': type(PositiveIntegerSchema).and(
    type('unknown').describe('Replication Configuration replicated disk throughput.'),
  ),
}).describe('Replication Configuration replicated disk.')

export type ReplicationConfigurationReplicatedDisk =
  typeof ReplicationConfigurationReplicatedDiskSchema.infer

export const ReplicationConfigurationReplicatedDisksSchema = type(
  type(ReplicationConfigurationReplicatedDiskSchema).array(),
).and(type('0 <= unknown[] <= 60'))

export type ReplicationConfigurationReplicatedDisks =
  typeof ReplicationConfigurationReplicatedDisksSchema.infer

export const ReplicationConfigurationSchema = type({
  'associateDefaultSecurityGroup?': type(BooleanSchema).and(
    type('unknown').describe(
      'Replication Configuration associate default Application Migration Service Security Group.',
    ),
  ),
  'bandwidthThrottling?': type(PositiveIntegerSchema).and(
    type('unknown').describe('Replication Configuration set bandwidth throttling.'),
  ),
  'createPublicIP?': type(BooleanSchema).and(
    type('unknown').describe('Replication Configuration create Public IP.'),
  ),
  'dataPlaneRouting?': type(ReplicationConfigurationDataPlaneRoutingSchema).and(
    type('unknown').describe('Replication Configuration data plane routing.'),
  ),
  'defaultLargeStagingDiskType?': type(
    ReplicationConfigurationDefaultLargeStagingDiskTypeSchema,
  ).and(type('unknown').describe('Replication Configuration use default large Staging Disks.')),
  'ebsEncryption?': type(ReplicationConfigurationEbsEncryptionSchema).and(
    type('unknown').describe('Replication Configuration EBS encryption.'),
  ),
  'ebsEncryptionKeyArn?': type(ARNSchema).and(
    type('unknown').describe('Replication Configuration EBS encryption key ARN.'),
  ),
  'name?': type(SmallBoundedStringSchema).and(
    type('unknown').describe('Replication Configuration name.'),
  ),
  'replicatedDisks?': type(ReplicationConfigurationReplicatedDisksSchema).and(
    type('unknown').describe('Replication Configuration replicated disks.'),
  ),
  'replicationServerInstanceType?': type(EC2InstanceTypeSchema).and(
    type('unknown').describe('Replication Configuration Replication Server instance type.'),
  ),
  'replicationServersSecurityGroupsIDs?': type(ReplicationServersSecurityGroupsIDsSchema).and(
    type('unknown').describe('Replication Configuration Replication Server Security Group IDs.'),
  ),
  'sourceServerID?': type(SourceServerIDSchema).and(
    type('unknown').describe('Replication Configuration Source Server ID.'),
  ),
  'stagingAreaSubnetId?': type(SubnetIDSchema).and(
    type('unknown').describe('Replication Configuration Staging Area subnet ID.'),
  ),
  'stagingAreaTags?': type(TagsMapSchema).and(
    type('unknown').describe('Replication Configuration Staging Area tags.'),
  ),
  'useDedicatedReplicationServer?': type(BooleanSchema).and(
    type('unknown').describe('Replication Configuration use Dedicated Replication Server.'),
  ),
})

export type ReplicationConfiguration = typeof ReplicationConfigurationSchema.infer

export const InitializeServiceResponseSchema = type({})

export type InitializeServiceResponse = typeof InitializeServiceResponseSchema.infer

export const ApplicationsListSchema = type(ApplicationSchema).array()

export type ApplicationsList = typeof ApplicationsListSchema.infer

export const ListApplicationsResponseSchema = type({
  'items?': type(ApplicationsListSchema).and(type('unknown').describe('Applications list.')),
  'nextToken?': type(PaginationTokenSchema).and(type('unknown').describe('Response next token.')),
})

export type ListApplicationsResponse = typeof ListApplicationsResponseSchema.infer

export const ApplicationIDsFilterSchema = type(type(ApplicationIDSchema).array()).and(
  type('0 <= unknown[] <= 200'),
)

export type ApplicationIDsFilter = typeof ApplicationIDsFilterSchema.infer

export const WaveIDsFilterSchema = type(type(WaveIDSchema).array()).and(
  type('0 <= unknown[] <= 200'),
)

export type WaveIDsFilter = typeof WaveIDsFilterSchema.infer

export const ExportErrorDataSchema = type({
  'rawError?': type(LargeBoundedStringSchema).and(
    type('unknown').describe('Export errors data raw error.'),
  ),
}).describe('Export errors data.')

export type ExportErrorData = typeof ExportErrorDataSchema.infer

export const ExportTaskErrorSchema = type({
  'errorData?': type(ExportErrorDataSchema).and(
    type('unknown').describe('Export task error data.'),
  ),
  'errorDateTime?': type(ISO8601DatetimeStringSchema).and(
    type('unknown').describe('Export task error datetime.'),
  ),
}).describe('Export task error.')

export type ExportTaskError = typeof ExportTaskErrorSchema.infer

export const ExportErrorsSchema = type(ExportTaskErrorSchema).array()

export type ExportErrors = typeof ExportErrorsSchema.infer

export const ListExportErrorsResponseSchema = type({
  'items?': type(ExportErrorsSchema).and(
    type('unknown').describe('List export errors response items.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('List export errors response next token.'),
  ),
}).describe('List export errors response.')

export type ListExportErrorsResponse = typeof ListExportErrorsResponseSchema.infer

export const ExportIDSchema = type('string')
  .and(/^export-[0-9a-zA-Z]{17}$/)
  .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))

export type ExportID = typeof ExportIDSchema.infer

export const FloatSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)

export type Float = typeof FloatSchema.infer

export const S3BucketNameSchema = type('string').and(/^[a-zA-Z0-9.\-_]{1,255}$/)

export type S3BucketName = typeof S3BucketNameSchema.infer

export const AccountIDSchema = type('string')
  .and(/[0-9]{12,}/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))

export type AccountID = typeof AccountIDSchema.infer

export const S3KeySchema = type('string').and(/^[^\x00]{1,1020}\.csv$/)

export type S3Key = typeof S3KeySchema.infer

export const ExportStatusSchema = type("'PENDING' | 'STARTED' | 'FAILED' | 'SUCCEEDED'")

export type ExportStatus = typeof ExportStatusSchema.infer

export const ExportTaskSummarySchema = type({
  'applicationsCount?': type(PositiveIntegerSchema).and(
    type('unknown').describe('Export task summary applications count.'),
  ),
  'serversCount?': type(PositiveIntegerSchema).and(
    type('unknown').describe('Export task summary servers count.'),
  ),
  'wavesCount?': type(PositiveIntegerSchema).and(
    type('unknown').describe('Export task summary waves count.'),
  ),
}).describe('Export task summary.')

export type ExportTaskSummary = typeof ExportTaskSummarySchema.infer

export const ExportTaskSchema = type({
  'creationDateTime?': type(ISO8601DatetimeStringSchema).and(
    type('unknown').describe('Export task creation datetime.'),
  ),
  'endDateTime?': type(ISO8601DatetimeStringSchema).and(
    type('unknown').describe('Export task end datetime.'),
  ),
  'exportID?': type(ExportIDSchema).and(type('unknown').describe('Export task id.')),
  'progressPercentage?': type(FloatSchema).and(
    type('unknown').describe('Export task progress percentage.'),
  ),
  's3Bucket?': type(S3BucketNameSchema).and(type('unknown').describe('Export task s3 bucket.')),
  's3BucketOwner?': type(AccountIDSchema).and(
    type('unknown').describe('Export task s3 bucket owner.'),
  ),
  's3Key?': type(S3KeySchema).and(type('unknown').describe('Export task s3 key.')),
  'status?': type(ExportStatusSchema).and(type('unknown').describe('Export task status.')),
  'summary?': type(ExportTaskSummarySchema).and(type('unknown').describe('Export task summary.')),
}).describe('Export task.')

export type ExportTask = typeof ExportTaskSchema.infer

export const ExportsListSchema = type(ExportTaskSchema).array()

export type ExportsList = typeof ExportsListSchema.infer

export const ListExportsResponseSchema = type({
  'items?': type(ExportsListSchema).and(type('unknown').describe('List export response items.')),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('List export response next token.'),
  ),
}).describe('List export response.')

export type ListExportsResponse = typeof ListExportsResponseSchema.infer

export const ListExportsRequestFiltersExportIDsSchema = type(type(ExportIDSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type ListExportsRequestFiltersExportIDs =
  typeof ListExportsRequestFiltersExportIDsSchema.infer

export const ImportErrorDataSchema = type({
  'applicationID?': type(ApplicationIDSchema).and(
    type('unknown').describe('Import error data application ID.'),
  ),
  'ec2LaunchTemplateID?': type(BoundedStringSchema).and(
    type('unknown').describe('Import error data ec2 LaunchTemplate ID.'),
  ),
  'rawError?': type(LargeBoundedStringSchema).and(
    type('unknown').describe('Import error data raw error.'),
  ),
  'rowNumber?': type(PositiveIntegerSchema).and(
    type('unknown').describe('Import error data row number.'),
  ),
  'sourceServerID?': type(SourceServerIDSchema).and(
    type('unknown').describe('Import error data source server ID.'),
  ),
  'waveID?': type(WaveIDSchema).and(type('unknown').describe('Import error data wave id.')),
}).describe('Import error data.')

export type ImportErrorData = typeof ImportErrorDataSchema.infer

export const ImportErrorTypeSchema = type("'VALIDATION_ERROR' | 'PROCESSING_ERROR'")

export type ImportErrorType = typeof ImportErrorTypeSchema.infer

export const ImportTaskErrorSchema = type({
  'errorData?': type(ImportErrorDataSchema).and(
    type('unknown').describe('Import task error data.'),
  ),
  'errorDateTime?': type(ISO8601DatetimeStringSchema).and(
    type('unknown').describe('Import task error datetime.'),
  ),
  'errorType?': type(ImportErrorTypeSchema).and(
    type('unknown').describe('Import task error type.'),
  ),
}).describe('Import task error.')

export type ImportTaskError = typeof ImportTaskErrorSchema.infer

export const ImportErrorsSchema = type(ImportTaskErrorSchema).array()

export type ImportErrors = typeof ImportErrorsSchema.infer

export const ListImportErrorsResponseSchema = type({
  'items?': type(ImportErrorsSchema).and(
    type('unknown').describe('List imports errors response items.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('List imports errors response next token.'),
  ),
}).describe('List imports errors response.')

export type ListImportErrorsResponse = typeof ListImportErrorsResponseSchema.infer

export const ImportIDSchema = type('string')
  .and(/^import-[0-9a-zA-Z]{17}$/)
  .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))

export type ImportID = typeof ImportIDSchema.infer

export const S3BucketSourceSchema = type({
  s3Bucket: type(S3BucketNameSchema).and(type('unknown').describe('S3 bucket source s3 bucket.')),
  's3BucketOwner?': type(AccountIDSchema).and(
    type('unknown').describe('S3 bucket source s3 bucket owner.'),
  ),
  s3Key: type(S3KeySchema).and(type('unknown').describe('S3 bucket source s3 key.')),
}).describe('S3 bucket source.')

export type S3BucketSource = typeof S3BucketSourceSchema.infer

export const ImportStatusSchema = type("'PENDING' | 'STARTED' | 'FAILED' | 'SUCCEEDED'")

export type ImportStatus = typeof ImportStatusSchema.infer

export const ImportTaskSummaryApplicationsSchema = type({
  'createdCount?': type(PositiveIntegerSchema).and(
    type('unknown').describe('Import task summary applications created count.'),
  ),
  'modifiedCount?': type(PositiveIntegerSchema).and(
    type('unknown').describe('Import task summary applications modified count.'),
  ),
}).describe('Import task summary applications.')

export type ImportTaskSummaryApplications = typeof ImportTaskSummaryApplicationsSchema.infer

export const ImportTaskSummaryServersSchema = type({
  'createdCount?': type(PositiveIntegerSchema).and(
    type('unknown').describe('Import task summary servers created count.'),
  ),
  'modifiedCount?': type(PositiveIntegerSchema).and(
    type('unknown').describe('Import task summary servers modified count.'),
  ),
}).describe('Import task summary servers.')

export type ImportTaskSummaryServers = typeof ImportTaskSummaryServersSchema.infer

export const ImportTaskSummaryWavesSchema = type({
  'createdCount?': type(PositiveIntegerSchema).and(
    type('unknown').describe('Import task summery waves created count.'),
  ),
  'modifiedCount?': type(PositiveIntegerSchema).and(
    type('unknown').describe('Import task summery waves modified count.'),
  ),
}).describe('Import task summery waves.')

export type ImportTaskSummaryWaves = typeof ImportTaskSummaryWavesSchema.infer

export const ImportTaskSummarySchema = type({
  'applications?': type(ImportTaskSummaryApplicationsSchema).and(
    type('unknown').describe('Import task summary applications.'),
  ),
  'servers?': type(ImportTaskSummaryServersSchema).and(
    type('unknown').describe('Import task summary servers.'),
  ),
  'waves?': type(ImportTaskSummaryWavesSchema).and(
    type('unknown').describe('Import task summary waves.'),
  ),
}).describe('Import task summary.')

export type ImportTaskSummary = typeof ImportTaskSummarySchema.infer

export const ImportTaskSchema = type({
  'creationDateTime?': type(ISO8601DatetimeStringSchema).and(
    type('unknown').describe('Import task creation datetime.'),
  ),
  'endDateTime?': type(ISO8601DatetimeStringSchema).and(
    type('unknown').describe('Import task end datetime.'),
  ),
  'importID?': type(ImportIDSchema).and(type('unknown').describe('Import task id.')),
  'progressPercentage?': type(FloatSchema).and(
    type('unknown').describe('Import task progress percentage.'),
  ),
  's3BucketSource?': type(S3BucketSourceSchema).and(
    type('unknown').describe('Import task s3 bucket source.'),
  ),
  'status?': type(ImportStatusSchema).and(type('unknown').describe('Import task status.')),
  'summary?': type(ImportTaskSummarySchema).and(type('unknown').describe('Import task summary.')),
}).describe('Import task.')

export type ImportTask = typeof ImportTaskSchema.infer

export const ImportListSchema = type(ImportTaskSchema).array()

export type ImportList = typeof ImportListSchema.infer

export const ListImportsResponseSchema = type({
  'items?': type(ImportListSchema).and(type('unknown').describe('List import response items.')),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('List import response next token.'),
  ),
}).describe('List import response.')

export type ListImportsResponse = typeof ListImportsResponseSchema.infer

export const ImportIDsFilterSchema = type(type(ImportIDSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type ImportIDsFilter = typeof ImportIDsFilterSchema.infer

export const ActionIDSchema = type('string')
  .and(/[0-9a-zA-Z]$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ActionID = typeof ActionIDSchema.infer

export const ActionNameSchema = type('string')
  .and(/^[^\s\x00]( *[^\s\x00])*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ActionName = typeof ActionNameSchema.infer

export const ActionCategorySchema = type(
  "'DISASTER_RECOVERY' | 'OPERATING_SYSTEM' | 'LICENSE_AND_SUBSCRIPTION' | 'VALIDATION' | 'OBSERVABILITY' | 'SECURITY' | 'NETWORKING' | 'CONFIGURATION' | 'BACKUP' | 'OTHER'",
)

export type ActionCategory = typeof ActionCategorySchema.infer

export const ActionDescriptionSchema = type('string')
  .and(/^[0-9a-zA-Z ():\/.,'-_#*; ]*$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ActionDescription = typeof ActionDescriptionSchema.infer

export const DocumentVersionSchema = type('string').and(/^(\$DEFAULT|\$LATEST|[0-9]+)$/)

export type DocumentVersion = typeof DocumentVersionSchema.infer

export const OrderTypeSchema = type('number.integer >= 1001 & number.integer <= 10000')

export type OrderType = typeof OrderTypeSchema.infer

export const SourceServerActionDocumentSchema = type({
  'actionID?': type(ActionIDSchema).and(
    type('unknown').describe('Source server post migration custom action ID.'),
  ),
  'actionName?': type(ActionNameSchema).and(
    type('unknown').describe('Source server post migration custom action name.'),
  ),
  'active?': type(BooleanSchema).and(
    type('unknown').describe('Source server post migration custom action active status.'),
  ),
  'category?': type(ActionCategorySchema).and(
    type('unknown').describe('Source server post migration custom action category.'),
  ),
  'description?': type(ActionDescriptionSchema).and(
    type('unknown').describe('Source server post migration custom action description.'),
  ),
  'documentIdentifier?': type(BoundedStringSchema).and(
    type('unknown').describe('Source server post migration custom action document identifier.'),
  ),
  'documentVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe('Source server post migration custom action document version.'),
  ),
  'externalParameters?': type(SsmDocumentExternalParametersSchema).and(
    type('unknown').describe('Source server post migration custom action external parameters.'),
  ),
  'mustSucceedForCutover?': type(BooleanSchema).and(
    type('unknown').describe(
      'Source server post migration custom action must succeed for cutover.',
    ),
  ),
  'order?': type(OrderTypeSchema).and(
    type('unknown').describe('Source server post migration custom action order.'),
  ),
  'parameters?': type(SsmDocumentParametersSchema).and(
    type('unknown').describe('Source server post migration custom action parameters.'),
  ),
  'timeoutSeconds?': type(StrictlyPositiveIntegerSchema).and(
    type('unknown').describe('Source server post migration custom action timeout in seconds.'),
  ),
})

export type SourceServerActionDocument = typeof SourceServerActionDocumentSchema.infer

export const SourceServerActionDocumentsSchema = type(
  type(SourceServerActionDocumentSchema).array(),
).and(type('0 <= unknown[] <= 100'))

export type SourceServerActionDocuments = typeof SourceServerActionDocumentsSchema.infer

export const ListSourceServerActionsResponseSchema = type({
  'items?': type(SourceServerActionDocumentsSchema).and(
    type('unknown').describe('List of source server post migration custom actions.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'Next token returned when listing source server post migration custom actions.',
    ),
  ),
})

export type ListSourceServerActionsResponse = typeof ListSourceServerActionsResponseSchema.infer

export const ActionIDsSchema = type(type(ActionIDSchema).array()).and(type('0 <= unknown[] <= 100'))

export type ActionIDs = typeof ActionIDsSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagsMapSchema).and(type('unknown').describe('List tags for resource response.')),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const OperatingSystemStringSchema = type('string').and(/^(linux|windows)$/)

export type OperatingSystemString = typeof OperatingSystemStringSchema.infer

export const TemplateActionDocumentSchema = type({
  'actionID?': type(ActionIDSchema).and(
    type('unknown').describe('Template post migration custom action ID.'),
  ),
  'actionName?': type(BoundedStringSchema).and(
    type('unknown').describe('Template post migration custom action name.'),
  ),
  'active?': type(BooleanSchema).and(
    type('unknown').describe('Template post migration custom action active status.'),
  ),
  'category?': type(ActionCategorySchema).and(
    type('unknown').describe('Template post migration custom action category.'),
  ),
  'description?': type(ActionDescriptionSchema).and(
    type('unknown').describe('Template post migration custom action description.'),
  ),
  'documentIdentifier?': type(BoundedStringSchema).and(
    type('unknown').describe('Template post migration custom action document identifier.'),
  ),
  'documentVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe('Template post migration custom action document version.'),
  ),
  'externalParameters?': type(SsmDocumentExternalParametersSchema).and(
    type('unknown').describe('Template post migration custom action external parameters.'),
  ),
  'mustSucceedForCutover?': type(BooleanSchema).and(
    type('unknown').describe('Template post migration custom action must succeed for cutover.'),
  ),
  'operatingSystem?': type(OperatingSystemStringSchema).and(
    type('unknown').describe(
      'Operating system eligible for this template post migration custom action.',
    ),
  ),
  'order?': type(OrderTypeSchema).and(
    type('unknown').describe('Template post migration custom action order.'),
  ),
  'parameters?': type(SsmDocumentParametersSchema).and(
    type('unknown').describe('Template post migration custom action parameters.'),
  ),
  'timeoutSeconds?': type(StrictlyPositiveIntegerSchema).and(
    type('unknown').describe('Template post migration custom action timeout in seconds.'),
  ),
})

export type TemplateActionDocument = typeof TemplateActionDocumentSchema.infer

export const TemplateActionDocumentsSchema = type(type(TemplateActionDocumentSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type TemplateActionDocuments = typeof TemplateActionDocumentsSchema.infer

export const ListTemplateActionsResponseSchema = type({
  'items?': type(TemplateActionDocumentsSchema).and(
    type('unknown').describe('List of template post migration custom actions.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'Next token returned when listing template post migration custom actions.',
    ),
  ),
})

export type ListTemplateActionsResponse = typeof ListTemplateActionsResponseSchema.infer

export const WavesListSchema = type(WaveSchema).array()

export type WavesList = typeof WavesListSchema.infer

export const ListWavesResponseSchema = type({
  'items?': type(WavesListSchema).and(type('unknown').describe('Waves list.')),
  'nextToken?': type(PaginationTokenSchema).and(type('unknown').describe('Response next token.')),
})

export type ListWavesResponse = typeof ListWavesResponseSchema.infer

export const RemoveSourceServerActionResponseSchema = type({})

export type RemoveSourceServerActionResponse = typeof RemoveSourceServerActionResponseSchema.infer

export const RemoveTemplateActionResponseSchema = type({})

export type RemoveTemplateActionResponse = typeof RemoveTemplateActionResponseSchema.infer

export const StartCutoverResponseSchema = type({
  'job?': type(JobSchema).and(type('unknown').describe('Start Cutover Job response.')),
})

export type StartCutoverResponse = typeof StartCutoverResponseSchema.infer

export const StartExportResponseSchema = type({
  'exportTask?': type(ExportTaskSchema).and(
    type('unknown').describe('Start export response export task.'),
  ),
}).describe('Start export response.')

export type StartExportResponse = typeof StartExportResponseSchema.infer

export const StartImportResponseSchema = type({
  'importTask?': type(ImportTaskSchema).and(
    type('unknown').describe('Start import response import task.'),
  ),
}).describe('Start import response.')

export type StartImportResponse = typeof StartImportResponseSchema.infer

export const StartTestResponseSchema = type({
  'job?': type(JobSchema).and(type('unknown').describe('Start Test Job response.')),
})

export type StartTestResponse = typeof StartTestResponseSchema.infer

export const TerminateTargetInstancesResponseSchema = type({
  'job?': type(JobSchema).and(type('unknown').describe('Terminate Target instance Job response.')),
})

export type TerminateTargetInstancesResponse = typeof TerminateTargetInstancesResponseSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagKey = typeof TagKeySchema.infer

export const ApplicationIDsSchema = type(type(ApplicationIDSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type ApplicationIDs = typeof ApplicationIDsSchema.infer

export const ArchiveApplicationRequestSchema = type({
  applicationID: type(ApplicationIDSchema).and(type('unknown').describe('Application ID.')),
})

export type ArchiveApplicationRequest = typeof ArchiveApplicationRequestSchema.infer

export const ArchiveWaveRequestSchema = type({
  waveID: type(WaveIDSchema).and(type('unknown').describe('Wave ID.')),
})

export type ArchiveWaveRequest = typeof ArchiveWaveRequestSchema.infer

export const AssociateApplicationsRequestSchema = type({
  applicationIDs: type(ApplicationIDsSchema).and(type('unknown').describe('Application IDs list.')),
  waveID: type(WaveIDSchema).and(type('unknown').describe('Wave ID.')),
})

export type AssociateApplicationsRequest = typeof AssociateApplicationsRequestSchema.infer

export const AssociateSourceServersRequestSourceServerIDsSchema = type(
  type(SourceServerIDSchema).array(),
).and(type('1 <= unknown[] <= 50'))

export type AssociateSourceServersRequestSourceServerIDs =
  typeof AssociateSourceServersRequestSourceServerIDsSchema.infer

export const AssociateSourceServersRequestSchema = type({
  applicationID: type(ApplicationIDSchema).and(type('unknown').describe('Application ID.')),
  sourceServerIDs: type(AssociateSourceServersRequestSourceServerIDsSchema).and(
    type('unknown').describe('Source server IDs list.'),
  ),
})

export type AssociateSourceServersRequest = typeof AssociateSourceServersRequestSchema.infer

export const ChangeServerLifeCycleStateSourceServerLifecycleSchema = type({
  state: type(ChangeServerLifeCycleStateSourceServerLifecycleStateSchema).and(
    type('unknown').describe('The request to change the source server migration lifecycle state.'),
  ),
}).describe('The request to change the source server migration lifecycle state.')

export type ChangeServerLifeCycleStateSourceServerLifecycle =
  typeof ChangeServerLifeCycleStateSourceServerLifecycleSchema.infer

export const ChangeServerLifeCycleStateRequestSchema = type({
  lifeCycle: type(ChangeServerLifeCycleStateSourceServerLifecycleSchema).and(
    type('unknown').describe('The request to change the source server migration lifecycle state.'),
  ),
  sourceServerID: type(SourceServerIDSchema).and(
    type('unknown').describe(
      'The request to change the source server migration lifecycle state by source server ID.',
    ),
  ),
})

export type ChangeServerLifeCycleStateRequest = typeof ChangeServerLifeCycleStateRequestSchema.infer

export const ClientIdempotencyTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ClientIdempotencyToken = typeof ClientIdempotencyTokenSchema.infer

export const CreateApplicationRequestSchema = type({
  'description?': type(ApplicationDescriptionSchema).and(
    type('unknown').describe('Application description.'),
  ),
  name: type(ApplicationNameSchema).and(type('unknown').describe('Application name.')),
  'tags?': type(TagsMapSchema).and(type('unknown').describe('Application tags.')),
})

export type CreateApplicationRequest = typeof CreateApplicationRequestSchema.infer

export const CreateLaunchConfigurationTemplateRequestSchema = type({
  'associatePublicIpAddress?': type(BooleanSchema).and(
    type('unknown').describe('Associate public Ip address.'),
  ),
  'bootMode?': type(BootModeSchema).and(
    type('unknown').describe('Launch configuration template boot mode.'),
  ),
  'copyPrivateIp?': type(BooleanSchema).and(type('unknown').describe('Copy private Ip.')),
  'copyTags?': type(BooleanSchema).and(type('unknown').describe('Copy tags.')),
  'enableMapAutoTagging?': type(BooleanSchema).and(
    type('unknown').describe('Enable map auto tagging.'),
  ),
  'largeVolumeConf?': type(LaunchTemplateDiskConfSchema).and(
    type('unknown').describe('Large volume config.'),
  ),
  'launchDisposition?': type(LaunchDispositionSchema).and(
    type('unknown').describe('Launch disposition.'),
  ),
  'licensing?': LicensingSchema,
  'mapAutoTaggingMpeID?': type(TagValueSchema).and(
    type('unknown').describe('Launch configuration template map auto tagging MPE ID.'),
  ),
  'postLaunchActions?': type(PostLaunchActionsSchema).and(
    type('unknown').describe('Launch configuration template post launch actions.'),
  ),
  'smallVolumeConf?': type(LaunchTemplateDiskConfSchema).and(
    type('unknown').describe('Small volume config.'),
  ),
  'smallVolumeMaxSize?': type(PositiveIntegerSchema).and(
    type('unknown').describe('Small volume maximum size.'),
  ),
  'tags?': type(TagsMapSchema).and(
    type('unknown').describe(
      'Request to associate tags during creation of a Launch Configuration Template.',
    ),
  ),
  'targetInstanceTypeRightSizingMethod?': type(TargetInstanceTypeRightSizingMethodSchema).and(
    type('unknown').describe('Target instance type right-sizing method.'),
  ),
})

export type CreateLaunchConfigurationTemplateRequest =
  typeof CreateLaunchConfigurationTemplateRequestSchema.infer

export const CreateReplicationConfigurationTemplateRequestSchema = type({
  associateDefaultSecurityGroup: type(BooleanSchema).and(
    type('unknown').describe(
      'Request to associate the default Application Migration Service Security group with the Replication Settings template.',
    ),
  ),
  bandwidthThrottling: type(PositiveIntegerSchema).and(
    type('unknown').describe(
      'Request to configure bandwidth throttling during Replication Settings template creation.',
    ),
  ),
  createPublicIP: type(BooleanSchema).and(
    type('unknown').describe(
      'Request to create Public IP during Replication Settings template creation.',
    ),
  ),
  dataPlaneRouting: type(ReplicationConfigurationDataPlaneRoutingSchema).and(
    type('unknown').describe(
      'Request to configure data plane routing during Replication Settings template creation.',
    ),
  ),
  defaultLargeStagingDiskType: type(ReplicationConfigurationDefaultLargeStagingDiskTypeSchema).and(
    type('unknown').describe(
      'Request to configure the default large staging disk EBS volume type during Replication Settings template creation.',
    ),
  ),
  ebsEncryption: type(ReplicationConfigurationEbsEncryptionSchema).and(
    type('unknown').describe(
      'Request to configure EBS encryption during Replication Settings template creation.',
    ),
  ),
  'ebsEncryptionKeyArn?': type(ARNSchema).and(
    type('unknown').describe(
      'Request to configure an EBS encryption key during Replication Settings template creation.',
    ),
  ),
  replicationServerInstanceType: type(EC2InstanceTypeSchema).and(
    type('unknown').describe(
      'Request to configure the Replication Server instance type during Replication Settings template creation.',
    ),
  ),
  replicationServersSecurityGroupsIDs: type(ReplicationServersSecurityGroupsIDsSchema).and(
    type('unknown').describe(
      'Request to configure the Replication Server Security group ID during Replication Settings template creation.',
    ),
  ),
  stagingAreaSubnetId: type(SubnetIDSchema).and(
    type('unknown').describe(
      'Request to configure the Staging Area subnet ID during Replication Settings template creation.',
    ),
  ),
  stagingAreaTags: type(TagsMapSchema).and(
    type('unknown').describe(
      'Request to configure Staging Area tags during Replication Settings template creation.',
    ),
  ),
  'tags?': type(TagsMapSchema).and(
    type('unknown').describe(
      'Request to configure tags during Replication Settings template creation.',
    ),
  ),
  useDedicatedReplicationServer: type(BooleanSchema).and(
    type('unknown').describe(
      'Request to use Dedicated Replication Servers during Replication Settings template creation.',
    ),
  ),
})

export type CreateReplicationConfigurationTemplateRequest =
  typeof CreateReplicationConfigurationTemplateRequestSchema.infer

export const CreateWaveRequestSchema = type({
  'description?': type(WaveDescriptionSchema).and(type('unknown').describe('Wave description.')),
  name: type(WaveNameSchema).and(type('unknown').describe('Wave name.')),
  'tags?': type(TagsMapSchema).and(type('unknown').describe('Wave tags.')),
})

export type CreateWaveRequest = typeof CreateWaveRequestSchema.infer

export const DeleteApplicationRequestSchema = type({
  applicationID: type(ApplicationIDSchema).and(type('unknown').describe('Application ID.')),
})

export type DeleteApplicationRequest = typeof DeleteApplicationRequestSchema.infer

export const DeleteJobRequestSchema = type({
  jobID: type(JobIDSchema).and(
    type('unknown').describe('Request to delete Job from service by Job ID.'),
  ),
})

export type DeleteJobRequest = typeof DeleteJobRequestSchema.infer

export const DeleteLaunchConfigurationTemplateRequestSchema = type({
  launchConfigurationTemplateID: type(LaunchConfigurationTemplateIDSchema).and(
    type('unknown').describe('ID of resource to be deleted.'),
  ),
})

export type DeleteLaunchConfigurationTemplateRequest =
  typeof DeleteLaunchConfigurationTemplateRequestSchema.infer

export const DeleteReplicationConfigurationTemplateRequestSchema = type({
  replicationConfigurationTemplateID: type(ReplicationConfigurationTemplateIDSchema).and(
    type('unknown').describe(
      'Request to delete Replication Configuration Template from service by Replication Configuration Template ID.',
    ),
  ),
})

export type DeleteReplicationConfigurationTemplateRequest =
  typeof DeleteReplicationConfigurationTemplateRequestSchema.infer

export const DeleteSourceServerRequestSchema = type({
  sourceServerID: type(SourceServerIDSchema).and(
    type('unknown').describe('Request to delete Source Server from service by Server ID.'),
  ),
})

export type DeleteSourceServerRequest = typeof DeleteSourceServerRequestSchema.infer

export const DeleteVcenterClientRequestSchema = type({
  vcenterClientID: type(VcenterClientIDSchema).and(
    type('unknown').describe('ID of resource to be deleted.'),
  ),
})

export type DeleteVcenterClientRequest = typeof DeleteVcenterClientRequestSchema.infer

export const DeleteWaveRequestSchema = type({
  waveID: type(WaveIDSchema).and(type('unknown').describe('Wave ID.')),
})

export type DeleteWaveRequest = typeof DeleteWaveRequestSchema.infer

export const MaxResultsTypeSchema = type('number.integer >= 1 & number.integer <= 1000')

export type MaxResultsType = typeof MaxResultsTypeSchema.infer

export const DescribeJobLogItemsRequestSchema = type({
  jobID: type(JobIDSchema).and(type('unknown').describe('Request to describe Job log job ID.')),
  'maxResults?': type(MaxResultsTypeSchema).and(
    type('unknown').describe('Request to describe Job log item maximum results.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('Request to describe Job log next token.'),
  ),
})

export type DescribeJobLogItemsRequest = typeof DescribeJobLogItemsRequestSchema.infer

export const DescribeJobsRequestFiltersSchema = type({
  'fromDate?': type(ISO8601DatetimeStringSchema).and(
    type('unknown').describe('Request to describe Job log filters by date.'),
  ),
  'jobIDs?': type(DescribeJobsRequestFiltersJobIDsSchema).and(
    type('unknown').describe('Request to describe Job log filters by job ID.'),
  ),
  'toDate?': type(ISO8601DatetimeStringSchema).and(
    type('unknown').describe('Request to describe job log items by last date.'),
  ),
}).describe('Request to describe Job log filters.')

export type DescribeJobsRequestFilters = typeof DescribeJobsRequestFiltersSchema.infer

export const DescribeJobsRequestSchema = type({
  'filters?': type(DescribeJobsRequestFiltersSchema).and(
    type('unknown').describe('Request to describe Job log filters.'),
  ),
  'maxResults?': type(MaxResultsTypeSchema).and(
    type('unknown').describe('Request to describe job log items by max results.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('Request to describe job log items by next token.'),
  ),
})

export type DescribeJobsRequest = typeof DescribeJobsRequestSchema.infer

export const LaunchConfigurationTemplateIDsSchema = type(
  type(LaunchConfigurationTemplateIDSchema).array(),
).and(type('0 <= unknown[] <= 200'))

export type LaunchConfigurationTemplateIDs = typeof LaunchConfigurationTemplateIDsSchema.infer

export const DescribeLaunchConfigurationTemplatesRequestSchema = type({
  'launchConfigurationTemplateIDs?': type(LaunchConfigurationTemplateIDsSchema).and(
    type('unknown').describe(
      'Request to filter Launch Configuration Templates list by Launch Configuration Template ID.',
    ),
  ),
  'maxResults?': type(MaxResultsTypeSchema).and(
    type('unknown').describe(
      'Maximum results to be returned in DescribeLaunchConfigurationTemplates.',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'Next pagination token returned from DescribeLaunchConfigurationTemplates.',
    ),
  ),
})

export type DescribeLaunchConfigurationTemplatesRequest =
  typeof DescribeLaunchConfigurationTemplatesRequestSchema.infer

export const ReplicationConfigurationTemplateIDsSchema = type(
  type(ReplicationConfigurationTemplateIDSchema).array(),
).and(type('0 <= unknown[] <= 200'))

export type ReplicationConfigurationTemplateIDs =
  typeof ReplicationConfigurationTemplateIDsSchema.infer

export const DescribeReplicationConfigurationTemplatesRequestSchema = type({
  'maxResults?': type(MaxResultsTypeSchema).and(
    type('unknown').describe(
      'Request to describe Replication Configuration template by max results.',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'Request to describe Replication Configuration template by next token.',
    ),
  ),
  'replicationConfigurationTemplateIDs?': type(ReplicationConfigurationTemplateIDsSchema).and(
    type('unknown').describe(
      'Request to describe Replication Configuration template by template IDs.',
    ),
  ),
})

export type DescribeReplicationConfigurationTemplatesRequest =
  typeof DescribeReplicationConfigurationTemplatesRequestSchema.infer

export const DescribeSourceServersRequestFiltersSchema = type({
  'applicationIDs?': type(DescribeSourceServersRequestApplicationIDsSchema).and(
    type('unknown').describe('Request to filter Source Servers list by application IDs.'),
  ),
  'isArchived?': type(BooleanSchema).and(
    type('unknown').describe('Request to filter Source Servers list by archived.'),
  ),
  'lifeCycleStates?': type(LifeCycleStatesSchema).and(
    type('unknown').describe('Request to filter Source Servers list by life cycle states.'),
  ),
  'replicationTypes?': type(ReplicationTypesSchema).and(
    type('unknown').describe('Request to filter Source Servers list by replication type.'),
  ),
  'sourceServerIDs?': type(DescribeSourceServersRequestFiltersIDsSchema).and(
    type('unknown').describe('Request to filter Source Servers list by Source Server ID.'),
  ),
}).describe('Request to filter Source Servers list.')

export type DescribeSourceServersRequestFilters =
  typeof DescribeSourceServersRequestFiltersSchema.infer

export const DescribeSourceServersRequestSchema = type({
  'filters?': type(DescribeSourceServersRequestFiltersSchema).and(
    type('unknown').describe('Request to filter Source Servers list.'),
  ),
  'maxResults?': type(MaxResultsTypeSchema).and(
    type('unknown').describe('Request to filter Source Servers list by maximum results.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('Request to filter Source Servers list by next token.'),
  ),
})

export type DescribeSourceServersRequest = typeof DescribeSourceServersRequestSchema.infer

export const DescribeVcenterClientsRequestSchema = type({})

export type DescribeVcenterClientsRequest = typeof DescribeVcenterClientsRequestSchema.infer

export const DisassociateApplicationsRequestSchema = type({
  applicationIDs: type(ApplicationIDsSchema).and(type('unknown').describe('Application IDs list.')),
  waveID: type(WaveIDSchema).and(type('unknown').describe('Wave ID.')),
})

export type DisassociateApplicationsRequest = typeof DisassociateApplicationsRequestSchema.infer

export const DisassociateSourceServersRequestSourceServerIDsSchema = type(
  type(SourceServerIDSchema).array(),
).and(type('1 <= unknown[] <= 50'))

export type DisassociateSourceServersRequestSourceServerIDs =
  typeof DisassociateSourceServersRequestSourceServerIDsSchema.infer

export const DisassociateSourceServersRequestSchema = type({
  applicationID: type(ApplicationIDSchema).and(type('unknown').describe('Application ID.')),
  sourceServerIDs: type(DisassociateSourceServersRequestSourceServerIDsSchema).and(
    type('unknown').describe('Source server IDs list.'),
  ),
})

export type DisassociateSourceServersRequest = typeof DisassociateSourceServersRequestSchema.infer

export const DisconnectFromServiceRequestSchema = type({
  sourceServerID: type(SourceServerIDSchema).and(
    type('unknown').describe('Request to disconnect Source Server from service by Server ID.'),
  ),
})

export type DisconnectFromServiceRequest = typeof DisconnectFromServiceRequestSchema.infer

export const FinalizeCutoverRequestSchema = type({
  sourceServerID: type(SourceServerIDSchema).and(
    type('unknown').describe('Request to finalize Cutover by Source Server ID.'),
  ),
})

export type FinalizeCutoverRequest = typeof FinalizeCutoverRequestSchema.infer

export const GetLaunchConfigurationRequestSchema = type({
  sourceServerID: type(SourceServerIDSchema).and(
    type('unknown').describe(
      'Request to get Launch Configuration information by Source Server ID.',
    ),
  ),
})

export type GetLaunchConfigurationRequest = typeof GetLaunchConfigurationRequestSchema.infer

export const GetReplicationConfigurationRequestSchema = type({
  sourceServerID: type(SourceServerIDSchema).and(
    type('unknown').describe('Request to get Replication Configuration by Source Server ID.'),
  ),
})

export type GetReplicationConfigurationRequest =
  typeof GetReplicationConfigurationRequestSchema.infer

export const InitializeServiceRequestSchema = type({})

export type InitializeServiceRequest = typeof InitializeServiceRequestSchema.infer

export const ListApplicationsRequestFiltersSchema = type({
  'applicationIDs?': type(ApplicationIDsFilterSchema).and(
    type('unknown').describe('Filter applications list by application ID.'),
  ),
  'isArchived?': type(BooleanSchema).and(
    type('unknown').describe('Filter applications list by archival status.'),
  ),
  'waveIDs?': type(WaveIDsFilterSchema).and(
    type('unknown').describe('Filter applications list by wave ID.'),
  ),
}).describe('Applications list filters.')

export type ListApplicationsRequestFilters = typeof ListApplicationsRequestFiltersSchema.infer

export const ListApplicationsRequestSchema = type({
  'filters?': type(ListApplicationsRequestFiltersSchema).and(
    type('unknown').describe('Applications list filters.'),
  ),
  'maxResults?': type(MaxResultsTypeSchema).and(
    type('unknown').describe('Maximum results to return when listing applications.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(type('unknown').describe('Request next token.')),
})

export type ListApplicationsRequest = typeof ListApplicationsRequestSchema.infer

export const ListExportErrorsRequestSchema = type({
  exportID: type(ExportIDSchema).and(
    type('unknown').describe('List export errors request export id.'),
  ),
  'maxResults?': type(MaxResultsTypeSchema).and(
    type('unknown').describe('List export errors request max results.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('List export errors request next token.'),
  ),
}).describe('List export errors request.')

export type ListExportErrorsRequest = typeof ListExportErrorsRequestSchema.infer

export const ListExportsRequestFiltersSchema = type({
  'exportIDs?': type(ListExportsRequestFiltersExportIDsSchema).and(
    type('unknown').describe('List exports request filters export ids.'),
  ),
}).describe('List exports request filters.')

export type ListExportsRequestFilters = typeof ListExportsRequestFiltersSchema.infer

export const ListExportsRequestSchema = type({
  'filters?': ListExportsRequestFiltersSchema,
  'maxResults?': type(MaxResultsTypeSchema).and(
    type('unknown').describe('List export request max results.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('List export request next token.'),
  ),
}).describe('List export request.')

export type ListExportsRequest = typeof ListExportsRequestSchema.infer

export const ListImportErrorsRequestSchema = type({
  importID: type(ImportIDSchema).and(
    type('unknown').describe('List import errors request import id.'),
  ),
  'maxResults?': type(MaxResultsTypeSchema).and(
    type('unknown').describe('List import errors request max results.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('List import errors request next token.'),
  ),
}).describe('List import errors request.')

export type ListImportErrorsRequest = typeof ListImportErrorsRequestSchema.infer

export const ListImportsRequestFiltersSchema = type({
  'importIDs?': type(ImportIDsFilterSchema).and(
    type('unknown').describe('List imports request filters import IDs.'),
  ),
}).describe('List imports request filters.')

export type ListImportsRequestFilters = typeof ListImportsRequestFiltersSchema.infer

export const ListImportsRequestSchema = type({
  'filters?': type(ListImportsRequestFiltersSchema).and(
    type('unknown').describe('List imports request filters.'),
  ),
  'maxResults?': type(MaxResultsTypeSchema).and(
    type('unknown').describe('List imports request max results.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('List imports request next token.'),
  ),
}).describe('List imports request.')

export type ListImportsRequest = typeof ListImportsRequestSchema.infer

export const SourceServerActionsRequestFiltersSchema = type({
  'actionIDs?': type(ActionIDsSchema).and(
    type('unknown').describe(
      'Action IDs to filter source server post migration custom actions by.',
    ),
  ),
}).describe('Source server post migration custom action filters.')

export type SourceServerActionsRequestFilters = typeof SourceServerActionsRequestFiltersSchema.infer

export const ListSourceServerActionsRequestSchema = type({
  'filters?': type(SourceServerActionsRequestFiltersSchema).and(
    type('unknown').describe(
      'Filters to apply when listing source server post migration custom actions.',
    ),
  ),
  'maxResults?': type(MaxResultsTypeSchema).and(
    type('unknown').describe(
      'Maximum amount of items to return when listing source server post migration custom actions.',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'Next token to use when listing source server post migration custom actions.',
    ),
  ),
  sourceServerID: type(SourceServerIDSchema).and(type('unknown').describe('Source server ID.')),
})

export type ListSourceServerActionsRequest = typeof ListSourceServerActionsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const TemplateActionsRequestFiltersSchema = type({
  'actionIDs?': type(ActionIDsSchema).and(
    type('unknown').describe('Action IDs to filter template post migration custom actions by.'),
  ),
}).describe('Template post migration custom action filters.')

export type TemplateActionsRequestFilters = typeof TemplateActionsRequestFiltersSchema.infer

export const ListTemplateActionsRequestSchema = type({
  'filters?': type(TemplateActionsRequestFiltersSchema).and(
    type('unknown').describe(
      'Filters to apply when listing template post migration custom actions.',
    ),
  ),
  launchConfigurationTemplateID: type(LaunchConfigurationTemplateIDSchema).and(
    type('unknown').describe('Launch configuration template ID.'),
  ),
  'maxResults?': type(MaxResultsTypeSchema).and(
    type('unknown').describe(
      'Maximum amount of items to return when listing template post migration custom actions.',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'Next token to use when listing template post migration custom actions.',
    ),
  ),
})

export type ListTemplateActionsRequest = typeof ListTemplateActionsRequestSchema.infer

export const ListWavesRequestFiltersSchema = type({
  'isArchived?': type(BooleanSchema).and(
    type('unknown').describe('Filter waves list by archival status.'),
  ),
  'waveIDs?': type(WaveIDsFilterSchema).and(
    type('unknown').describe('Filter waves list by wave ID.'),
  ),
}).describe('Waves list filters.')

export type ListWavesRequestFilters = typeof ListWavesRequestFiltersSchema.infer

export const ListWavesRequestSchema = type({
  'filters?': type(ListWavesRequestFiltersSchema).and(
    type('unknown').describe('Waves list filters.'),
  ),
  'maxResults?': type(MaxResultsTypeSchema).and(
    type('unknown').describe('Maximum results to return when listing waves.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(type('unknown').describe('Request next token.')),
})

export type ListWavesRequest = typeof ListWavesRequestSchema.infer

export const MarkAsArchivedRequestSchema = type({
  sourceServerID: type(SourceServerIDSchema).and(
    type('unknown').describe('Mark as archived by Source Server ID.'),
  ),
})

export type MarkAsArchivedRequest = typeof MarkAsArchivedRequestSchema.infer

export const PutSourceServerActionRequestSchema = type({
  actionID: type(ActionIDSchema).and(
    type('unknown').describe('Source server post migration custom action ID.'),
  ),
  actionName: type(ActionNameSchema).and(
    type('unknown').describe('Source server post migration custom action name.'),
  ),
  'active?': type(BooleanSchema).and(
    type('unknown').describe('Source server post migration custom action active status.'),
  ),
  'category?': type(ActionCategorySchema).and(
    type('unknown').describe('Source server post migration custom action category.'),
  ),
  'description?': type(ActionDescriptionSchema).and(
    type('unknown').describe('Source server post migration custom action description.'),
  ),
  documentIdentifier: type(BoundedStringSchema).and(
    type('unknown').describe('Source server post migration custom action document identifier.'),
  ),
  'documentVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe('Source server post migration custom action document version.'),
  ),
  'externalParameters?': type(SsmDocumentExternalParametersSchema).and(
    type('unknown').describe('Source server post migration custom action external parameters.'),
  ),
  'mustSucceedForCutover?': type(BooleanSchema).and(
    type('unknown').describe(
      'Source server post migration custom action must succeed for cutover.',
    ),
  ),
  order: type(OrderTypeSchema).and(
    type('unknown').describe('Source server post migration custom action order.'),
  ),
  'parameters?': type(SsmDocumentParametersSchema).and(
    type('unknown').describe('Source server post migration custom action parameters.'),
  ),
  sourceServerID: type(SourceServerIDSchema).and(type('unknown').describe('Source server ID.')),
  'timeoutSeconds?': type(StrictlyPositiveIntegerSchema).and(
    type('unknown').describe('Source server post migration custom action timeout in seconds.'),
  ),
})

export type PutSourceServerActionRequest = typeof PutSourceServerActionRequestSchema.infer

export const PutTemplateActionRequestSchema = type({
  actionID: type(ActionIDSchema).and(
    type('unknown').describe('Template post migration custom action ID.'),
  ),
  actionName: type(BoundedStringSchema).and(
    type('unknown').describe('Template post migration custom action name.'),
  ),
  'active?': type(BooleanSchema).and(
    type('unknown').describe('Template post migration custom action active status.'),
  ),
  'category?': type(ActionCategorySchema).and(
    type('unknown').describe('Template post migration custom action category.'),
  ),
  'description?': type(ActionDescriptionSchema).and(
    type('unknown').describe('Template post migration custom action description.'),
  ),
  documentIdentifier: type(BoundedStringSchema).and(
    type('unknown').describe('Template post migration custom action document identifier.'),
  ),
  'documentVersion?': type(DocumentVersionSchema).and(
    type('unknown').describe('Template post migration custom action document version.'),
  ),
  'externalParameters?': type(SsmDocumentExternalParametersSchema).and(
    type('unknown').describe('Template post migration custom action external parameters.'),
  ),
  launchConfigurationTemplateID: type(LaunchConfigurationTemplateIDSchema).and(
    type('unknown').describe('Launch configuration template ID.'),
  ),
  'mustSucceedForCutover?': type(BooleanSchema).and(
    type('unknown').describe('Template post migration custom action must succeed for cutover.'),
  ),
  'operatingSystem?': type(OperatingSystemStringSchema).and(
    type('unknown').describe(
      'Operating system eligible for this template post migration custom action.',
    ),
  ),
  order: type(OrderTypeSchema).and(
    type('unknown').describe('Template post migration custom action order.'),
  ),
  'parameters?': type(SsmDocumentParametersSchema).and(
    type('unknown').describe('Template post migration custom action parameters.'),
  ),
  'timeoutSeconds?': type(StrictlyPositiveIntegerSchema).and(
    type('unknown').describe('Template post migration custom action timeout in seconds.'),
  ),
})

export type PutTemplateActionRequest = typeof PutTemplateActionRequestSchema.infer

export const RemoveSourceServerActionRequestSchema = type({
  actionID: type(ActionIDSchema).and(
    type('unknown').describe('Source server post migration custom action ID to remove.'),
  ),
  sourceServerID: type(SourceServerIDSchema).and(
    type('unknown').describe('Source server ID of the post migration custom action to remove.'),
  ),
})

export type RemoveSourceServerActionRequest = typeof RemoveSourceServerActionRequestSchema.infer

export const RemoveTemplateActionRequestSchema = type({
  actionID: type(ActionIDSchema).and(
    type('unknown').describe('Template post migration custom action ID to remove.'),
  ),
  launchConfigurationTemplateID: type(LaunchConfigurationTemplateIDSchema).and(
    type('unknown').describe(
      'Launch configuration template ID of the post migration custom action to remove.',
    ),
  ),
})

export type RemoveTemplateActionRequest = typeof RemoveTemplateActionRequestSchema.infer

export const RetryDataReplicationRequestSchema = type({
  sourceServerID: type(SourceServerIDSchema).and(
    type('unknown').describe('Retry data replication for Source Server ID.'),
  ),
})

export type RetryDataReplicationRequest = typeof RetryDataReplicationRequestSchema.infer

export const SsmDocumentParameterNameSchema = type('string')
  .and(/^([A-Za-z0-9])+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type SsmDocumentParameterName = typeof SsmDocumentParameterNameSchema.infer

export const StartCutoverRequestSourceServerIDsSchema = type(
  type(SourceServerIDSchema).array(),
).and(type('1 <= unknown[] <= 200'))

export type StartCutoverRequestSourceServerIDs =
  typeof StartCutoverRequestSourceServerIDsSchema.infer

export const StartCutoverRequestSchema = type({
  sourceServerIDs: type(StartCutoverRequestSourceServerIDsSchema).and(
    type('unknown').describe('Start Cutover by Source Server IDs.'),
  ),
  'tags?': type(TagsMapSchema).and(type('unknown').describe('Start Cutover by Tags.')),
})

export type StartCutoverRequest = typeof StartCutoverRequestSchema.infer

export const StartExportRequestSchema = type({
  s3Bucket: type(S3BucketNameSchema).and(
    type('unknown').describe('Start export request s3 bucket.'),
  ),
  's3BucketOwner?': type(AccountIDSchema).and(
    type('unknown').describe('Start export request s3 bucket owner.'),
  ),
  s3Key: type(S3KeySchema).and(type('unknown').describe('Start export request s3key.')),
}).describe('Start export request.')

export type StartExportRequest = typeof StartExportRequestSchema.infer

export const StartImportRequestSchema = type({
  'clientToken?': type(ClientIdempotencyTokenSchema).and(
    type('unknown').describe('Start import request client token.'),
  ),
  s3BucketSource: type(S3BucketSourceSchema).and(
    type('unknown').describe('Start import request s3 bucket source.'),
  ),
}).describe('Start import request.')

export type StartImportRequest = typeof StartImportRequestSchema.infer

export const StartReplicationRequestSchema = type({
  sourceServerID: type(SourceServerIDSchema).and(
    type('unknown').describe('ID of source server on which to start replication.'),
  ),
})

export type StartReplicationRequest = typeof StartReplicationRequestSchema.infer

export const StartTestRequestSourceServerIDsSchema = type(type(SourceServerIDSchema).array()).and(
  type('1 <= unknown[] <= 200'),
)

export type StartTestRequestSourceServerIDs = typeof StartTestRequestSourceServerIDsSchema.infer

export const StartTestRequestSchema = type({
  sourceServerIDs: type(StartTestRequestSourceServerIDsSchema).and(
    type('unknown').describe('Start Test for Source Server IDs.'),
  ),
  'tags?': type(TagsMapSchema).and(type('unknown').describe('Start Test by Tags.')),
})

export type StartTestRequest = typeof StartTestRequestSchema.infer

export const TagKeysSchema = type(TagKeySchema).array()

export type TagKeys = typeof TagKeysSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagsMapSchema).and(type('unknown').describe('Tag resource by Tags.')),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const TerminateTargetInstancesRequestSourceServerIDsSchema = type(
  type(SourceServerIDSchema).array(),
).and(type('1 <= unknown[] <= 200'))

export type TerminateTargetInstancesRequestSourceServerIDs =
  typeof TerminateTargetInstancesRequestSourceServerIDsSchema.infer

export const TerminateTargetInstancesRequestSchema = type({
  sourceServerIDs: type(TerminateTargetInstancesRequestSourceServerIDsSchema).and(
    type('unknown').describe('Terminate Target instance by Source Server IDs.'),
  ),
  'tags?': type(TagsMapSchema).and(type('unknown').describe('Terminate Target instance by Tags.')),
})

export type TerminateTargetInstancesRequest = typeof TerminateTargetInstancesRequestSchema.infer

export const UnarchiveApplicationRequestSchema = type({
  applicationID: type(ApplicationIDSchema).and(type('unknown').describe('Application ID.')),
})

export type UnarchiveApplicationRequest = typeof UnarchiveApplicationRequestSchema.infer

export const UnarchiveWaveRequestSchema = type({
  waveID: type(WaveIDSchema).and(type('unknown').describe('Wave ID.')),
})

export type UnarchiveWaveRequest = typeof UnarchiveWaveRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateApplicationRequestSchema = type({
  applicationID: type(ApplicationIDSchema).and(type('unknown').describe('Application ID.')),
  'description?': type(ApplicationDescriptionSchema).and(
    type('unknown').describe('Application description.'),
  ),
  'name?': type(ApplicationNameSchema).and(type('unknown').describe('Application name.')),
})

export type UpdateApplicationRequest = typeof UpdateApplicationRequestSchema.infer

export const UpdateLaunchConfigurationRequestSchema = type({
  'bootMode?': type(BootModeSchema).and(
    type('unknown').describe('Update Launch configuration boot mode request.'),
  ),
  'copyPrivateIp?': type(BooleanSchema).and(
    type('unknown').describe('Update Launch configuration copy Private IP request.'),
  ),
  'copyTags?': type(BooleanSchema).and(
    type('unknown').describe('Update Launch configuration copy Tags request.'),
  ),
  'enableMapAutoTagging?': type(BooleanSchema).and(
    type('unknown').describe('Enable map auto tagging.'),
  ),
  'launchDisposition?': type(LaunchDispositionSchema).and(
    type('unknown').describe('Update Launch configuration launch disposition request.'),
  ),
  'licensing?': type(LicensingSchema).and(
    type('unknown').describe('Update Launch configuration licensing request.'),
  ),
  'mapAutoTaggingMpeID?': type(TagValueSchema).and(
    type('unknown').describe('Launch configuration map auto tagging MPE ID.'),
  ),
  'name?': type(SmallBoundedStringSchema).and(
    type('unknown').describe('Update Launch configuration name request.'),
  ),
  'postLaunchActions?': PostLaunchActionsSchema,
  sourceServerID: type(SourceServerIDSchema).and(
    type('unknown').describe('Update Launch configuration by Source Server ID request.'),
  ),
  'targetInstanceTypeRightSizingMethod?': type(TargetInstanceTypeRightSizingMethodSchema).and(
    type('unknown').describe('Update Launch configuration Target instance right sizing request.'),
  ),
})

export type UpdateLaunchConfigurationRequest = typeof UpdateLaunchConfigurationRequestSchema.infer

export const UpdateLaunchConfigurationTemplateRequestSchema = type({
  'associatePublicIpAddress?': type(BooleanSchema).and(
    type('unknown').describe('Associate public Ip address.'),
  ),
  'bootMode?': type(BootModeSchema).and(
    type('unknown').describe('Launch configuration template boot mode.'),
  ),
  'copyPrivateIp?': type(BooleanSchema).and(type('unknown').describe('Copy private Ip.')),
  'copyTags?': type(BooleanSchema).and(type('unknown').describe('Copy tags.')),
  'enableMapAutoTagging?': type(BooleanSchema).and(
    type('unknown').describe('Enable map auto tagging.'),
  ),
  'largeVolumeConf?': type(LaunchTemplateDiskConfSchema).and(
    type('unknown').describe('Large volume config.'),
  ),
  launchConfigurationTemplateID: type(LaunchConfigurationTemplateIDSchema).and(
    type('unknown').describe('Launch Configuration Template ID.'),
  ),
  'launchDisposition?': type(LaunchDispositionSchema).and(
    type('unknown').describe('Launch disposition.'),
  ),
  'licensing?': LicensingSchema,
  'mapAutoTaggingMpeID?': type(TagValueSchema).and(
    type('unknown').describe('Launch configuration template map auto tagging MPE ID.'),
  ),
  'postLaunchActions?': type(PostLaunchActionsSchema).and(
    type('unknown').describe('Post Launch Action to execute on the Test or Cutover instance.'),
  ),
  'smallVolumeConf?': type(LaunchTemplateDiskConfSchema).and(
    type('unknown').describe('Small volume config.'),
  ),
  'smallVolumeMaxSize?': type(PositiveIntegerSchema).and(
    type('unknown').describe('Small volume maximum size.'),
  ),
  'targetInstanceTypeRightSizingMethod?': type(TargetInstanceTypeRightSizingMethodSchema).and(
    type('unknown').describe('Target instance type right-sizing method.'),
  ),
})

export type UpdateLaunchConfigurationTemplateRequest =
  typeof UpdateLaunchConfigurationTemplateRequestSchema.infer

export const UpdateReplicationConfigurationRequestSchema = type({
  'associateDefaultSecurityGroup?': type(BooleanSchema).and(
    type('unknown').describe(
      'Update replication configuration associate default Application Migration Service Security group request.',
    ),
  ),
  'bandwidthThrottling?': type(PositiveIntegerSchema).and(
    type('unknown').describe('Update replication configuration bandwidth throttling request.'),
  ),
  'createPublicIP?': type(BooleanSchema).and(
    type('unknown').describe('Update replication configuration create Public IP request.'),
  ),
  'dataPlaneRouting?': type(ReplicationConfigurationDataPlaneRoutingSchema).and(
    type('unknown').describe('Update replication configuration data plane routing request.'),
  ),
  'defaultLargeStagingDiskType?': type(
    ReplicationConfigurationDefaultLargeStagingDiskTypeSchema,
  ).and(
    type('unknown').describe(
      'Update replication configuration use default large Staging Disk type request.',
    ),
  ),
  'ebsEncryption?': type(ReplicationConfigurationEbsEncryptionSchema).and(
    type('unknown').describe('Update replication configuration EBS encryption request.'),
  ),
  'ebsEncryptionKeyArn?': type(ARNSchema).and(
    type('unknown').describe('Update replication configuration EBS encryption key ARN request.'),
  ),
  'name?': type(SmallBoundedStringSchema).and(
    type('unknown').describe('Update replication configuration name request.'),
  ),
  'replicatedDisks?': type(ReplicationConfigurationReplicatedDisksSchema).and(
    type('unknown').describe('Update replication configuration replicated disks request.'),
  ),
  'replicationServerInstanceType?': type(EC2InstanceTypeSchema).and(
    type('unknown').describe(
      'Update replication configuration Replication Server instance type request.',
    ),
  ),
  'replicationServersSecurityGroupsIDs?': type(ReplicationServersSecurityGroupsIDsSchema).and(
    type('unknown').describe(
      'Update replication configuration Replication Server Security Groups IDs request.',
    ),
  ),
  sourceServerID: type(SourceServerIDSchema).and(
    type('unknown').describe('Update replication configuration Source Server ID request.'),
  ),
  'stagingAreaSubnetId?': type(SubnetIDSchema).and(
    type('unknown').describe('Update replication configuration Staging Area subnet request.'),
  ),
  'stagingAreaTags?': type(TagsMapSchema).and(
    type('unknown').describe('Update replication configuration Staging Area Tags request.'),
  ),
  'useDedicatedReplicationServer?': type(BooleanSchema).and(
    type('unknown').describe(
      'Update replication configuration use dedicated Replication Server request.',
    ),
  ),
})

export type UpdateReplicationConfigurationRequest =
  typeof UpdateReplicationConfigurationRequestSchema.infer

export const UpdateReplicationConfigurationTemplateRequestSchema = type({
  'arn?': type(ARNSchema).and(
    type('unknown').describe('Update replication configuration template ARN request.'),
  ),
  'associateDefaultSecurityGroup?': type(BooleanSchema).and(
    type('unknown').describe(
      'Update replication configuration template associate default Application Migration Service Security group request.',
    ),
  ),
  'bandwidthThrottling?': type(PositiveIntegerSchema).and(
    type('unknown').describe(
      'Update replication configuration template bandwidth throttling request.',
    ),
  ),
  'createPublicIP?': type(BooleanSchema).and(
    type('unknown').describe('Update replication configuration template create Public IP request.'),
  ),
  'dataPlaneRouting?': type(ReplicationConfigurationDataPlaneRoutingSchema).and(
    type('unknown').describe(
      'Update replication configuration template data plane routing request.',
    ),
  ),
  'defaultLargeStagingDiskType?': type(
    ReplicationConfigurationDefaultLargeStagingDiskTypeSchema,
  ).and(
    type('unknown').describe(
      'Update replication configuration template use default large Staging Disk type request.',
    ),
  ),
  'ebsEncryption?': type(ReplicationConfigurationEbsEncryptionSchema).and(
    type('unknown').describe('Update replication configuration template EBS encryption request.'),
  ),
  'ebsEncryptionKeyArn?': type(ARNSchema).and(
    type('unknown').describe(
      'Update replication configuration template EBS encryption key ARN request.',
    ),
  ),
  replicationConfigurationTemplateID: type(ReplicationConfigurationTemplateIDSchema).and(
    type('unknown').describe('Update replication configuration template template ID request.'),
  ),
  'replicationServerInstanceType?': type(EC2InstanceTypeSchema).and(
    type('unknown').describe(
      'Update replication configuration template Replication Server instance type request.',
    ),
  ),
  'replicationServersSecurityGroupsIDs?': type(ReplicationServersSecurityGroupsIDsSchema).and(
    type('unknown').describe(
      'Update replication configuration template Replication Server Security groups IDs request.',
    ),
  ),
  'stagingAreaSubnetId?': type(SubnetIDSchema).and(
    type('unknown').describe(
      'Update replication configuration template Staging Area subnet ID request.',
    ),
  ),
  'stagingAreaTags?': type(TagsMapSchema).and(
    type('unknown').describe(
      'Update replication configuration template Staging Area Tags request.',
    ),
  ),
  'useDedicatedReplicationServer?': type(BooleanSchema).and(
    type('unknown').describe(
      'Update replication configuration template use dedicated Replication Server request.',
    ),
  ),
})

export type UpdateReplicationConfigurationTemplateRequest =
  typeof UpdateReplicationConfigurationTemplateRequestSchema.infer

export const UpdateSourceServerReplicationTypeRequestSchema = type({
  replicationType: type(ReplicationTypeSchema).and(
    type('unknown').describe('Replication type to which to update source server.'),
  ),
  sourceServerID: type(SourceServerIDSchema).and(
    type('unknown').describe('ID of source server on which to update replication type.'),
  ),
})

export type UpdateSourceServerReplicationTypeRequest =
  typeof UpdateSourceServerReplicationTypeRequestSchema.infer

export const UpdateWaveRequestSchema = type({
  'description?': type(WaveDescriptionSchema).and(type('unknown').describe('Wave description.')),
  'name?': type(WaveNameSchema).and(type('unknown').describe('Wave name.')),
  waveID: type(WaveIDSchema).and(type('unknown').describe('Wave ID.')),
})

export type UpdateWaveRequest = typeof UpdateWaveRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postArchiveApplicationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      applicationID: type('string')
        .and(/^app-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
        .describe('Application ID.'),
    })['~standard'],
  },
  response: { '~standard': ApplicationSchema['~standard'] },
})

export const postArchiveWaveHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      waveID: type('string')
        .and(/^wave-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))
        .describe('Wave ID.'),
    })['~standard'],
  },
  response: { '~standard': WaveSchema['~standard'] },
})

export const postAssociateApplicationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      applicationIDs: type(type(ApplicationIDSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('Application IDs list.'),
      waveID: type('string')
        .and(/^wave-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))
        .describe('Wave ID.'),
    })['~standard'],
  },
  response: { '~standard': AssociateApplicationsResponseSchema['~standard'] },
})

export const postAssociateSourceServersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      applicationID: type('string')
        .and(/^app-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
        .describe('Application ID.'),
      sourceServerIDs: type(type(SourceServerIDSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('Source server IDs list.'),
    })['~standard'],
  },
  response: { '~standard': AssociateSourceServersResponseSchema['~standard'] },
})

export const postChangeServerLifeCycleStateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      lifeCycle: type({
        'state?': type(ChangeServerLifeCycleStateSourceServerLifecycleStateSchema).and(
          type('unknown').describe(
            'The request to change the source server migration lifecycle state.',
          ),
        ),
      }).describe('The request to change the source server migration lifecycle state.'),
      sourceServerID: type('string')
        .and(/^s-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
        .describe(
          'The request to change the source server migration lifecycle state by source server ID.',
        ),
    })['~standard'],
  },
  response: { '~standard': SourceServerSchema['~standard'] },
})

export const postCreateApplicationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'description?': type('string')
        .and(/^[^\x00]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 600 || ctx.mustBe('at most 600 characters'))
        .describe('Application description.'),
      name: type('string')
        .and(/^[^\s\x00]( *[^\s\x00])*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Application name.'),
      'tags?': type({ '[string]': TagValueSchema }).describe('Application tags.'),
    })['~standard'],
  },
  response: { '~standard': ApplicationSchema['~standard'] },
})

export const postCreateLaunchConfigurationTemplateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'associatePublicIpAddress?': type('boolean').describe('Associate public Ip address.'),
      'bootMode?': type("'LEGACY_BIOS' | 'UEFI'").describe(
        'Launch configuration template boot mode.',
      ),
      'copyPrivateIp?': type('boolean').describe('Copy private Ip.'),
      'copyTags?': type('boolean').describe('Copy tags.'),
      'enableMapAutoTagging?': type('boolean').describe('Enable map auto tagging.'),
      'largeVolumeConf?': type({
        'iops?': type(PositiveIntegerSchema).and(
          type('unknown').describe('Launch template disk iops configuration.'),
        ),
        'throughput?': type(PositiveIntegerSchema).and(
          type('unknown').describe('Launch template disk throughput configuration.'),
        ),
        'volumeType?': type(VolumeTypeSchema).and(
          type('unknown').describe('Launch template disk volume type configuration.'),
        ),
      }).describe('Launch template disk configuration.'),
      'launchDisposition?': type("'STOPPED' | 'STARTED'").describe('Launch disposition.'),
      'licensing?': type({
        'osByol?': type(BooleanSchema).and(
          type('unknown').describe('Configure BYOL OS licensing.'),
        ),
      }).describe('Configure Licensing.'),
      'mapAutoTaggingMpeID?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Launch configuration template map auto tagging MPE ID.'),
      'postLaunchActions?': type({
        'cloudWatchLogGroupName?': type(CloudWatchLogGroupNameSchema).and(
          type('unknown').describe("AWS Systems Manager Command's CloudWatch log group name."),
        ),
        'deployment?': type(PostLaunchActionsDeploymentTypeSchema).and(
          type('unknown').describe(
            'Deployment type in which AWS Systems Manager Documents will be executed.',
          ),
        ),
        's3LogBucket?': type(S3LogBucketNameSchema).and(
          type('unknown').describe("AWS Systems Manager Command's logs S3 log bucket."),
        ),
        's3OutputKeyPrefix?': type(BoundedStringSchema).and(
          type('unknown').describe("AWS Systems Manager Command's logs S3 output key prefix."),
        ),
        'ssmDocuments?': type(SsmDocumentsSchema).and(
          type('unknown').describe('AWS Systems Manager Documents.'),
        ),
      }).describe('Post Launch Actions to executed on the Test or Cutover instance.'),
      'smallVolumeConf?': type({
        'iops?': type(PositiveIntegerSchema).and(
          type('unknown').describe('Launch template disk iops configuration.'),
        ),
        'throughput?': type(PositiveIntegerSchema).and(
          type('unknown').describe('Launch template disk throughput configuration.'),
        ),
        'volumeType?': type(VolumeTypeSchema).and(
          type('unknown').describe('Launch template disk volume type configuration.'),
        ),
      }).describe('Launch template disk configuration.'),
      'smallVolumeMaxSize?': type('number.integer >= 0').describe('Small volume maximum size.'),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'Request to associate tags during creation of a Launch Configuration Template.',
      ),
      'targetInstanceTypeRightSizingMethod?': type("'NONE' | 'BASIC'").describe(
        'Target instance type right-sizing method.',
      ),
    })['~standard'],
  },
  response: { '~standard': LaunchConfigurationTemplateSchema['~standard'] },
})

export const postCreateReplicationConfigurationTemplateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      associateDefaultSecurityGroup: type('boolean').describe(
        'Request to associate the default Application Migration Service Security group with the Replication Settings template.',
      ),
      bandwidthThrottling: type('number.integer >= 0').describe(
        'Request to configure bandwidth throttling during Replication Settings template creation.',
      ),
      createPublicIP: type('boolean').describe(
        'Request to create Public IP during Replication Settings template creation.',
      ),
      dataPlaneRouting: type("'PRIVATE_IP' | 'PUBLIC_IP'").describe(
        'Request to configure data plane routing during Replication Settings template creation.',
      ),
      defaultLargeStagingDiskType: type("'GP2' | 'ST1' | 'GP3'").describe(
        'Request to configure the default large staging disk EBS volume type during Replication Settings template creation.',
      ),
      ebsEncryption: type("'DEFAULT' | 'CUSTOM'").describe(
        'Request to configure EBS encryption during Replication Settings template creation.',
      ),
      'ebsEncryptionKeyArn?': type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'Request to configure an EBS encryption key during Replication Settings template creation.',
        ),
      replicationServerInstanceType: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'Request to configure the Replication Server instance type during Replication Settings template creation.',
        ),
      replicationServersSecurityGroupsIDs: type(type(SecurityGroupIDSchema).array())
        .and(type('0 <= unknown[] <= 32'))
        .describe(
          'Request to configure the Replication Server Security group ID during Replication Settings template creation.',
        ),
      stagingAreaSubnetId: type('string')
        .and(/^subnet-[0-9a-fA-F]{8,}$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'Request to configure the Staging Area subnet ID during Replication Settings template creation.',
        ),
      stagingAreaTags: type({ '[string]': TagValueSchema }).describe(
        'Request to configure Staging Area tags during Replication Settings template creation.',
      ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'Request to configure tags during Replication Settings template creation.',
      ),
      useDedicatedReplicationServer: type('boolean').describe(
        'Request to use Dedicated Replication Servers during Replication Settings template creation.',
      ),
    })['~standard'],
  },
  response: { '~standard': ReplicationConfigurationTemplateSchema['~standard'] },
})

export const postCreateWaveHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'description?': type('string')
        .and(/^[^\x00]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 600 || ctx.mustBe('at most 600 characters'))
        .describe('Wave description.'),
      name: type('string')
        .and(/^[^\s\x00]( *[^\s\x00])*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Wave name.'),
      'tags?': type({ '[string]': TagValueSchema }).describe('Wave tags.'),
    })['~standard'],
  },
  response: { '~standard': WaveSchema['~standard'] },
})

export const postDeleteApplicationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      applicationID: type('string')
        .and(/^app-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
        .describe('Application ID.'),
    })['~standard'],
  },
  response: { '~standard': DeleteApplicationResponseSchema['~standard'] },
})

export const postDeleteJobHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      jobID: type('string')
        .and(/^mgnjob-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
        .describe('Request to delete Job from service by Job ID.'),
    })['~standard'],
  },
  response: { '~standard': DeleteJobResponseSchema['~standard'] },
})

export const postDeleteLaunchConfigurationTemplateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      launchConfigurationTemplateID: type('string')
        .and(/^lct-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
        .describe('ID of resource to be deleted.'),
    })['~standard'],
  },
  response: { '~standard': DeleteLaunchConfigurationTemplateResponseSchema['~standard'] },
})

export const postDeleteReplicationConfigurationTemplateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      replicationConfigurationTemplateID: type('string')
        .and(/^rct-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
        .describe(
          'Request to delete Replication Configuration Template from service by Replication Configuration Template ID.',
        ),
    })['~standard'],
  },
  response: { '~standard': DeleteReplicationConfigurationTemplateResponseSchema['~standard'] },
})

export const postDeleteSourceServerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      sourceServerID: type('string')
        .and(/^s-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
        .describe('Request to delete Source Server from service by Server ID.'),
    })['~standard'],
  },
  response: { '~standard': DeleteSourceServerResponseSchema['~standard'] },
})

export const postDeleteVcenterClientHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      vcenterClientID: type('string')
        .and(/^vcc-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
        .describe('ID of resource to be deleted.'),
    })['~standard'],
  },
})

export const postDeleteWaveHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      waveID: type('string')
        .and(/^wave-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))
        .describe('Wave ID.'),
    })['~standard'],
  },
  response: { '~standard': DeleteWaveResponseSchema['~standard'] },
})

export const postDescribeJobLogItemsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      jobID: type('string')
        .and(/^mgnjob-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
        .describe('Request to describe Job log job ID.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'Request to describe Job log item maximum results.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('Request to describe Job log next token.'),
    })['~standard'],
  },
  response: { '~standard': DescribeJobLogItemsResponseSchema['~standard'] },
})

export const postDescribeJobsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'filters?': type({
        'fromDate?': type(ISO8601DatetimeStringSchema).and(
          type('unknown').describe('Request to describe Job log filters by date.'),
        ),
        'jobIDs?': type(DescribeJobsRequestFiltersJobIDsSchema).and(
          type('unknown').describe('Request to describe Job log filters by job ID.'),
        ),
        'toDate?': type(ISO8601DatetimeStringSchema).and(
          type('unknown').describe('Request to describe job log items by last date.'),
        ),
      }).describe('Request to describe Job log filters.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'Request to describe job log items by max results.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('Request to describe job log items by next token.'),
    })['~standard'],
  },
  response: { '~standard': DescribeJobsResponseSchema['~standard'] },
})

export const postDescribeLaunchConfigurationTemplatesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'launchConfigurationTemplateIDs?': type(type(LaunchConfigurationTemplateIDSchema).array())
        .and(type('0 <= unknown[] <= 200'))
        .describe(
          'Request to filter Launch Configuration Templates list by Launch Configuration Template ID.',
        ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'Maximum results to be returned in DescribeLaunchConfigurationTemplates.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('Next pagination token returned from DescribeLaunchConfigurationTemplates.'),
    })['~standard'],
  },
  response: { '~standard': DescribeLaunchConfigurationTemplatesResponseSchema['~standard'] },
})

export const postDescribeReplicationConfigurationTemplatesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'Request to describe Replication Configuration template by max results.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('Request to describe Replication Configuration template by next token.'),
      'replicationConfigurationTemplateIDs?': type(
        type(ReplicationConfigurationTemplateIDSchema).array(),
      )
        .and(type('0 <= unknown[] <= 200'))
        .describe('Request to describe Replication Configuration template by template IDs.'),
    })['~standard'],
  },
  response: { '~standard': DescribeReplicationConfigurationTemplatesResponseSchema['~standard'] },
})

export const postDescribeSourceServersHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'filters?': type({
        'applicationIDs?': type(DescribeSourceServersRequestApplicationIDsSchema).and(
          type('unknown').describe('Request to filter Source Servers list by application IDs.'),
        ),
        'isArchived?': type(BooleanSchema).and(
          type('unknown').describe('Request to filter Source Servers list by archived.'),
        ),
        'lifeCycleStates?': type(LifeCycleStatesSchema).and(
          type('unknown').describe('Request to filter Source Servers list by life cycle states.'),
        ),
        'replicationTypes?': type(ReplicationTypesSchema).and(
          type('unknown').describe('Request to filter Source Servers list by replication type.'),
        ),
        'sourceServerIDs?': type(DescribeSourceServersRequestFiltersIDsSchema).and(
          type('unknown').describe('Request to filter Source Servers list by Source Server ID.'),
        ),
      }).describe('Request to filter Source Servers list.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'Request to filter Source Servers list by maximum results.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('Request to filter Source Servers list by next token.'),
    })['~standard'],
  },
  response: { '~standard': DescribeSourceServersResponseSchema['~standard'] },
})

export const getDescribeVcenterClientsHandler = defineHandler({
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeVcenterClientsResponseSchema['~standard'] },
})

export const postDisassociateApplicationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      applicationIDs: type(type(ApplicationIDSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('Application IDs list.'),
      waveID: type('string')
        .and(/^wave-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))
        .describe('Wave ID.'),
    })['~standard'],
  },
  response: { '~standard': DisassociateApplicationsResponseSchema['~standard'] },
})

export const postDisassociateSourceServersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      applicationID: type('string')
        .and(/^app-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
        .describe('Application ID.'),
      sourceServerIDs: type(type(SourceServerIDSchema).array())
        .and(type('1 <= unknown[] <= 50'))
        .describe('Source server IDs list.'),
    })['~standard'],
  },
  response: { '~standard': DisassociateSourceServersResponseSchema['~standard'] },
})

export const postDisconnectFromServiceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      sourceServerID: type('string')
        .and(/^s-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
        .describe('Request to disconnect Source Server from service by Server ID.'),
    })['~standard'],
  },
  response: { '~standard': SourceServerSchema['~standard'] },
})

export const postFinalizeCutoverHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      sourceServerID: type('string')
        .and(/^s-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
        .describe('Request to finalize Cutover by Source Server ID.'),
    })['~standard'],
  },
  response: { '~standard': SourceServerSchema['~standard'] },
})

export const postGetLaunchConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      sourceServerID: type('string')
        .and(/^s-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
        .describe('Request to get Launch Configuration information by Source Server ID.'),
    })['~standard'],
  },
  response: { '~standard': LaunchConfigurationSchema['~standard'] },
})

export const postGetReplicationConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      sourceServerID: type('string')
        .and(/^s-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
        .describe('Request to get Replication Configuration by Source Server ID.'),
    })['~standard'],
  },
  response: { '~standard': ReplicationConfigurationSchema['~standard'] },
})

export const postInitializeServiceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': InitializeServiceResponseSchema['~standard'] },
})

export const postListApplicationsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'filters?': type({
        'applicationIDs?': type(ApplicationIDsFilterSchema).and(
          type('unknown').describe('Filter applications list by application ID.'),
        ),
        'isArchived?': type(BooleanSchema).and(
          type('unknown').describe('Filter applications list by archival status.'),
        ),
        'waveIDs?': type(WaveIDsFilterSchema).and(
          type('unknown').describe('Filter applications list by wave ID.'),
        ),
      }).describe('Applications list filters.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'Maximum results to return when listing applications.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('Request next token.'),
    })['~standard'],
  },
  response: { '~standard': ListApplicationsResponseSchema['~standard'] },
})

export const postListExportErrorsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      exportID: type('string')
        .and(/^export-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
        .describe('List export errors request export id.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'List export errors request max results.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('List export errors request next token.'),
    })['~standard'],
  },
  response: { '~standard': ListExportErrorsResponseSchema['~standard'] },
})

export const postListExportsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'filters?': type({
        'exportIDs?': type(ListExportsRequestFiltersExportIDsSchema).and(
          type('unknown').describe('List exports request filters export ids.'),
        ),
      }).describe('List exports request filters.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'List export request max results.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('List export request next token.'),
    })['~standard'],
  },
  response: { '~standard': ListExportsResponseSchema['~standard'] },
})

export const postListImportErrorsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      importID: type('string')
        .and(/^import-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
        .describe('List import errors request import id.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'List import errors request max results.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('List import errors request next token.'),
    })['~standard'],
  },
  response: { '~standard': ListImportErrorsResponseSchema['~standard'] },
})

export const postListImportsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'filters?': type({
        'importIDs?': type(ImportIDsFilterSchema).and(
          type('unknown').describe('List imports request filters import IDs.'),
        ),
      }).describe('List imports request filters.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'List imports request max results.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('List imports request next token.'),
    })['~standard'],
  },
  response: { '~standard': ListImportsResponseSchema['~standard'] },
})

export const postListSourceServerActionsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'filters?': type({
        'actionIDs?': type(ActionIDsSchema).and(
          type('unknown').describe(
            'Action IDs to filter source server post migration custom actions by.',
          ),
        ),
      }).describe('Source server post migration custom action filters.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'Maximum amount of items to return when listing source server post migration custom actions.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('Next token to use when listing source server post migration custom actions.'),
      sourceServerID: type('string')
        .and(/^s-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
        .describe('Source server ID.'),
    })['~standard'],
  },
  response: { '~standard': ListSourceServerActionsResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      tags: type({ '[string]': TagValueSchema }).describe('Tag resource by Tags.'),
    })['~standard'],
  },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TagKeySchema).array(),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const postListTemplateActionsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'filters?': type({
        'actionIDs?': type(ActionIDsSchema).and(
          type('unknown').describe(
            'Action IDs to filter template post migration custom actions by.',
          ),
        ),
      }).describe('Template post migration custom action filters.'),
      launchConfigurationTemplateID: type('string')
        .and(/^lct-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
        .describe('Launch configuration template ID.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'Maximum amount of items to return when listing template post migration custom actions.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('Next token to use when listing template post migration custom actions.'),
    })['~standard'],
  },
  response: { '~standard': ListTemplateActionsResponseSchema['~standard'] },
})

export const postListWavesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'filters?': type({
        'isArchived?': type(BooleanSchema).and(
          type('unknown').describe('Filter waves list by archival status.'),
        ),
        'waveIDs?': type(WaveIDsFilterSchema).and(
          type('unknown').describe('Filter waves list by wave ID.'),
        ),
      }).describe('Waves list filters.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'Maximum results to return when listing waves.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('Request next token.'),
    })['~standard'],
  },
  response: { '~standard': ListWavesResponseSchema['~standard'] },
})

export const postMarkAsArchivedHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      sourceServerID: type('string')
        .and(/^s-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
        .describe('Mark as archived by Source Server ID.'),
    })['~standard'],
  },
  response: { '~standard': SourceServerSchema['~standard'] },
})

export const postPutSourceServerActionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      actionID: type('string')
        .and(/[0-9a-zA-Z]$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Source server post migration custom action ID.'),
      actionName: type('string')
        .and(/^[^\s\x00]( *[^\s\x00])*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Source server post migration custom action name.'),
      'active?': type('boolean').describe(
        'Source server post migration custom action active status.',
      ),
      'category?': type(
        "'DISASTER_RECOVERY' | 'OPERATING_SYSTEM' | 'LICENSE_AND_SUBSCRIPTION' | 'VALIDATION' | 'OBSERVABILITY' | 'SECURITY' | 'NETWORKING' | 'CONFIGURATION' | 'BACKUP' | 'OTHER'",
      ).describe('Source server post migration custom action category.'),
      'description?': type('string')
        .and(/^[0-9a-zA-Z ():\/.,'-_#*; ]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Source server post migration custom action description.'),
      documentIdentifier: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Source server post migration custom action document identifier.'),
      'documentVersion?': type('string')
        .and(/^(\$DEFAULT|\$LATEST|[0-9]+)$/)
        .describe('Source server post migration custom action document version.'),
      'externalParameters?': type({ '[string]': SsmExternalParameterSchema }).describe(
        'Source server post migration custom action external parameters.',
      ),
      'mustSucceedForCutover?': type('boolean').describe(
        'Source server post migration custom action must succeed for cutover.',
      ),
      order: type('number.integer >= 1001 & number.integer <= 10000').describe(
        'Source server post migration custom action order.',
      ),
      'parameters?': type({ '[string]': SsmParameterStoreParametersSchema }).describe(
        'Source server post migration custom action parameters.',
      ),
      sourceServerID: type('string')
        .and(/^s-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
        .describe('Source server ID.'),
      'timeoutSeconds?': type('number.integer >= 1').describe(
        'Source server post migration custom action timeout in seconds.',
      ),
    })['~standard'],
  },
  response: { '~standard': SourceServerActionDocumentSchema['~standard'] },
})

export const postPutTemplateActionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      actionID: type('string')
        .and(/[0-9a-zA-Z]$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Template post migration custom action ID.'),
      actionName: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Template post migration custom action name.'),
      'active?': type('boolean').describe('Template post migration custom action active status.'),
      'category?': type(
        "'DISASTER_RECOVERY' | 'OPERATING_SYSTEM' | 'LICENSE_AND_SUBSCRIPTION' | 'VALIDATION' | 'OBSERVABILITY' | 'SECURITY' | 'NETWORKING' | 'CONFIGURATION' | 'BACKUP' | 'OTHER'",
      ).describe('Template post migration custom action category.'),
      'description?': type('string')
        .and(/^[0-9a-zA-Z ():\/.,'-_#*; ]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Template post migration custom action description.'),
      documentIdentifier: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Template post migration custom action document identifier.'),
      'documentVersion?': type('string')
        .and(/^(\$DEFAULT|\$LATEST|[0-9]+)$/)
        .describe('Template post migration custom action document version.'),
      'externalParameters?': type({ '[string]': SsmExternalParameterSchema }).describe(
        'Template post migration custom action external parameters.',
      ),
      launchConfigurationTemplateID: type('string')
        .and(/^lct-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
        .describe('Launch configuration template ID.'),
      'mustSucceedForCutover?': type('boolean').describe(
        'Template post migration custom action must succeed for cutover.',
      ),
      'operatingSystem?': type('string')
        .and(/^(linux|windows)$/)
        .describe('Operating system eligible for this template post migration custom action.'),
      order: type('number.integer >= 1001 & number.integer <= 10000').describe(
        'Template post migration custom action order.',
      ),
      'parameters?': type({ '[string]': SsmParameterStoreParametersSchema }).describe(
        'Template post migration custom action parameters.',
      ),
      'timeoutSeconds?': type('number.integer >= 1').describe(
        'Template post migration custom action timeout in seconds.',
      ),
    })['~standard'],
  },
  response: { '~standard': TemplateActionDocumentSchema['~standard'] },
})

export const postRemoveSourceServerActionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      actionID: type('string')
        .and(/[0-9a-zA-Z]$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Source server post migration custom action ID to remove.'),
      sourceServerID: type('string')
        .and(/^s-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
        .describe('Source server ID of the post migration custom action to remove.'),
    })['~standard'],
  },
  response: { '~standard': RemoveSourceServerActionResponseSchema['~standard'] },
})

export const postRemoveTemplateActionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      actionID: type('string')
        .and(/[0-9a-zA-Z]$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Template post migration custom action ID to remove.'),
      launchConfigurationTemplateID: type('string')
        .and(/^lct-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
        .describe(
          'Launch configuration template ID of the post migration custom action to remove.',
        ),
    })['~standard'],
  },
  response: { '~standard': RemoveTemplateActionResponseSchema['~standard'] },
})

export const postRetryDataReplicationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      sourceServerID: type('string')
        .and(/^s-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
        .describe('Retry data replication for Source Server ID.'),
    })['~standard'],
  },
  response: { '~standard': SourceServerSchema['~standard'] },
})

export const postStartCutoverHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      sourceServerIDs: type(type(SourceServerIDSchema).array())
        .and(type('1 <= unknown[] <= 200'))
        .describe('Start Cutover by Source Server IDs.'),
      'tags?': type({ '[string]': TagValueSchema }).describe('Start Cutover by Tags.'),
    })['~standard'],
  },
  response: { '~standard': StartCutoverResponseSchema['~standard'] },
})

export const postStartExportHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      s3Bucket: type('string')
        .and(/^[a-zA-Z0-9.\-_]{1,255}$/)
        .describe('Start export request s3 bucket.'),
      's3BucketOwner?': type('string')
        .and(/[0-9]{12,}/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
        .describe('Start export request s3 bucket owner.'),
      s3Key: type('string')
        .and(/^[^\x00]{1,1020}\.csv$/)
        .describe('Start export request s3key.'),
    })['~standard'],
  },
  response: { '~standard': StartExportResponseSchema['~standard'] },
})

export const postStartImportHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'clientToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Start import request client token.'),
      s3BucketSource: type({
        's3Bucket?': type(S3BucketNameSchema).and(
          type('unknown').describe('S3 bucket source s3 bucket.'),
        ),
        's3BucketOwner?': type(AccountIDSchema).and(
          type('unknown').describe('S3 bucket source s3 bucket owner.'),
        ),
        's3Key?': type(S3KeySchema).and(type('unknown').describe('S3 bucket source s3 key.')),
      }).describe('S3 bucket source.'),
    })['~standard'],
  },
  response: { '~standard': StartImportResponseSchema['~standard'] },
})

export const postStartReplicationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      sourceServerID: type('string')
        .and(/^s-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
        .describe('ID of source server on which to start replication.'),
    })['~standard'],
  },
  response: { '~standard': SourceServerSchema['~standard'] },
})

export const postStartTestHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      sourceServerIDs: type(type(SourceServerIDSchema).array())
        .and(type('1 <= unknown[] <= 200'))
        .describe('Start Test for Source Server IDs.'),
      'tags?': type({ '[string]': TagValueSchema }).describe('Start Test by Tags.'),
    })['~standard'],
  },
  response: { '~standard': StartTestResponseSchema['~standard'] },
})

export const postTerminateTargetInstancesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      sourceServerIDs: type(type(SourceServerIDSchema).array())
        .and(type('1 <= unknown[] <= 200'))
        .describe('Terminate Target instance by Source Server IDs.'),
      'tags?': type({ '[string]': TagValueSchema }).describe('Terminate Target instance by Tags.'),
    })['~standard'],
  },
  response: { '~standard': TerminateTargetInstancesResponseSchema['~standard'] },
})

export const postUnarchiveApplicationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      applicationID: type('string')
        .and(/^app-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
        .describe('Application ID.'),
    })['~standard'],
  },
  response: { '~standard': ApplicationSchema['~standard'] },
})

export const postUnarchiveWaveHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      waveID: type('string')
        .and(/^wave-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))
        .describe('Wave ID.'),
    })['~standard'],
  },
  response: { '~standard': WaveSchema['~standard'] },
})

export const postUpdateApplicationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      applicationID: type('string')
        .and(/^app-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
        .describe('Application ID.'),
      'description?': type('string')
        .and(/^[^\x00]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 600 || ctx.mustBe('at most 600 characters'))
        .describe('Application description.'),
      'name?': type('string')
        .and(/^[^\s\x00]( *[^\s\x00])*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Application name.'),
    })['~standard'],
  },
  response: { '~standard': ApplicationSchema['~standard'] },
})

export const postUpdateLaunchConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'bootMode?': type("'LEGACY_BIOS' | 'UEFI'").describe(
        'Update Launch configuration boot mode request.',
      ),
      'copyPrivateIp?': type('boolean').describe(
        'Update Launch configuration copy Private IP request.',
      ),
      'copyTags?': type('boolean').describe('Update Launch configuration copy Tags request.'),
      'enableMapAutoTagging?': type('boolean').describe('Enable map auto tagging.'),
      'launchDisposition?': type("'STOPPED' | 'STARTED'").describe(
        'Update Launch configuration launch disposition request.',
      ),
      'licensing?': type({
        'osByol?': type(BooleanSchema).and(
          type('unknown').describe('Configure BYOL OS licensing.'),
        ),
      }).describe('Configure Licensing.'),
      'mapAutoTaggingMpeID?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Launch configuration map auto tagging MPE ID.'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Update Launch configuration name request.'),
      'postLaunchActions?': type({
        'cloudWatchLogGroupName?': type(CloudWatchLogGroupNameSchema).and(
          type('unknown').describe("AWS Systems Manager Command's CloudWatch log group name."),
        ),
        'deployment?': type(PostLaunchActionsDeploymentTypeSchema).and(
          type('unknown').describe(
            'Deployment type in which AWS Systems Manager Documents will be executed.',
          ),
        ),
        's3LogBucket?': type(S3LogBucketNameSchema).and(
          type('unknown').describe("AWS Systems Manager Command's logs S3 log bucket."),
        ),
        's3OutputKeyPrefix?': type(BoundedStringSchema).and(
          type('unknown').describe("AWS Systems Manager Command's logs S3 output key prefix."),
        ),
        'ssmDocuments?': type(SsmDocumentsSchema).and(
          type('unknown').describe('AWS Systems Manager Documents.'),
        ),
      }).describe('Post Launch Actions to executed on the Test or Cutover instance.'),
      sourceServerID: type('string')
        .and(/^s-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
        .describe('Update Launch configuration by Source Server ID request.'),
      'targetInstanceTypeRightSizingMethod?': type("'NONE' | 'BASIC'").describe(
        'Update Launch configuration Target instance right sizing request.',
      ),
    })['~standard'],
  },
  response: { '~standard': LaunchConfigurationSchema['~standard'] },
})

export const postUpdateLaunchConfigurationTemplateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'associatePublicIpAddress?': type('boolean').describe('Associate public Ip address.'),
      'bootMode?': type("'LEGACY_BIOS' | 'UEFI'").describe(
        'Launch configuration template boot mode.',
      ),
      'copyPrivateIp?': type('boolean').describe('Copy private Ip.'),
      'copyTags?': type('boolean').describe('Copy tags.'),
      'enableMapAutoTagging?': type('boolean').describe('Enable map auto tagging.'),
      'largeVolumeConf?': type({
        'iops?': type(PositiveIntegerSchema).and(
          type('unknown').describe('Launch template disk iops configuration.'),
        ),
        'throughput?': type(PositiveIntegerSchema).and(
          type('unknown').describe('Launch template disk throughput configuration.'),
        ),
        'volumeType?': type(VolumeTypeSchema).and(
          type('unknown').describe('Launch template disk volume type configuration.'),
        ),
      }).describe('Launch template disk configuration.'),
      launchConfigurationTemplateID: type('string')
        .and(/^lct-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
        .describe('Launch Configuration Template ID.'),
      'launchDisposition?': type("'STOPPED' | 'STARTED'").describe('Launch disposition.'),
      'licensing?': type({
        'osByol?': type(BooleanSchema).and(
          type('unknown').describe('Configure BYOL OS licensing.'),
        ),
      }).describe('Configure Licensing.'),
      'mapAutoTaggingMpeID?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Launch configuration template map auto tagging MPE ID.'),
      'postLaunchActions?': type({
        'cloudWatchLogGroupName?': type(CloudWatchLogGroupNameSchema).and(
          type('unknown').describe("AWS Systems Manager Command's CloudWatch log group name."),
        ),
        'deployment?': type(PostLaunchActionsDeploymentTypeSchema).and(
          type('unknown').describe(
            'Deployment type in which AWS Systems Manager Documents will be executed.',
          ),
        ),
        's3LogBucket?': type(S3LogBucketNameSchema).and(
          type('unknown').describe("AWS Systems Manager Command's logs S3 log bucket."),
        ),
        's3OutputKeyPrefix?': type(BoundedStringSchema).and(
          type('unknown').describe("AWS Systems Manager Command's logs S3 output key prefix."),
        ),
        'ssmDocuments?': type(SsmDocumentsSchema).and(
          type('unknown').describe('AWS Systems Manager Documents.'),
        ),
      }).describe('Post Launch Actions to executed on the Test or Cutover instance.'),
      'smallVolumeConf?': type({
        'iops?': type(PositiveIntegerSchema).and(
          type('unknown').describe('Launch template disk iops configuration.'),
        ),
        'throughput?': type(PositiveIntegerSchema).and(
          type('unknown').describe('Launch template disk throughput configuration.'),
        ),
        'volumeType?': type(VolumeTypeSchema).and(
          type('unknown').describe('Launch template disk volume type configuration.'),
        ),
      }).describe('Launch template disk configuration.'),
      'smallVolumeMaxSize?': type('number.integer >= 0').describe('Small volume maximum size.'),
      'targetInstanceTypeRightSizingMethod?': type("'NONE' | 'BASIC'").describe(
        'Target instance type right-sizing method.',
      ),
    })['~standard'],
  },
  response: { '~standard': LaunchConfigurationTemplateSchema['~standard'] },
})

export const postUpdateReplicationConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'associateDefaultSecurityGroup?': type('boolean').describe(
        'Update replication configuration associate default Application Migration Service Security group request.',
      ),
      'bandwidthThrottling?': type('number.integer >= 0').describe(
        'Update replication configuration bandwidth throttling request.',
      ),
      'createPublicIP?': type('boolean').describe(
        'Update replication configuration create Public IP request.',
      ),
      'dataPlaneRouting?': type("'PRIVATE_IP' | 'PUBLIC_IP'").describe(
        'Update replication configuration data plane routing request.',
      ),
      'defaultLargeStagingDiskType?': type("'GP2' | 'ST1' | 'GP3'").describe(
        'Update replication configuration use default large Staging Disk type request.',
      ),
      'ebsEncryption?': type("'DEFAULT' | 'CUSTOM'").describe(
        'Update replication configuration EBS encryption request.',
      ),
      'ebsEncryptionKeyArn?': type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('Update replication configuration EBS encryption key ARN request.'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Update replication configuration name request.'),
      'replicatedDisks?': type(type(ReplicationConfigurationReplicatedDiskSchema).array())
        .and(type('0 <= unknown[] <= 60'))
        .describe('Update replication configuration replicated disks request.'),
      'replicationServerInstanceType?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Update replication configuration Replication Server instance type request.'),
      'replicationServersSecurityGroupsIDs?': type(type(SecurityGroupIDSchema).array())
        .and(type('0 <= unknown[] <= 32'))
        .describe(
          'Update replication configuration Replication Server Security Groups IDs request.',
        ),
      sourceServerID: type('string')
        .and(/^s-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
        .describe('Update replication configuration Source Server ID request.'),
      'stagingAreaSubnetId?': type('string')
        .and(/^subnet-[0-9a-fA-F]{8,}$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Update replication configuration Staging Area subnet request.'),
      'stagingAreaTags?': type({ '[string]': TagValueSchema }).describe(
        'Update replication configuration Staging Area Tags request.',
      ),
      'useDedicatedReplicationServer?': type('boolean').describe(
        'Update replication configuration use dedicated Replication Server request.',
      ),
    })['~standard'],
  },
  response: { '~standard': ReplicationConfigurationSchema['~standard'] },
})

export const postUpdateReplicationConfigurationTemplateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'arn?': type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('Update replication configuration template ARN request.'),
      'associateDefaultSecurityGroup?': type('boolean').describe(
        'Update replication configuration template associate default Application Migration Service Security group request.',
      ),
      'bandwidthThrottling?': type('number.integer >= 0').describe(
        'Update replication configuration template bandwidth throttling request.',
      ),
      'createPublicIP?': type('boolean').describe(
        'Update replication configuration template create Public IP request.',
      ),
      'dataPlaneRouting?': type("'PRIVATE_IP' | 'PUBLIC_IP'").describe(
        'Update replication configuration template data plane routing request.',
      ),
      'defaultLargeStagingDiskType?': type("'GP2' | 'ST1' | 'GP3'").describe(
        'Update replication configuration template use default large Staging Disk type request.',
      ),
      'ebsEncryption?': type("'DEFAULT' | 'CUSTOM'").describe(
        'Update replication configuration template EBS encryption request.',
      ),
      'ebsEncryptionKeyArn?': type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('Update replication configuration template EBS encryption key ARN request.'),
      replicationConfigurationTemplateID: type('string')
        .and(/^rct-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
        .describe('Update replication configuration template template ID request.'),
      'replicationServerInstanceType?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'Update replication configuration template Replication Server instance type request.',
        ),
      'replicationServersSecurityGroupsIDs?': type(type(SecurityGroupIDSchema).array())
        .and(type('0 <= unknown[] <= 32'))
        .describe(
          'Update replication configuration template Replication Server Security groups IDs request.',
        ),
      'stagingAreaSubnetId?': type('string')
        .and(/^subnet-[0-9a-fA-F]{8,}$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Update replication configuration template Staging Area subnet ID request.'),
      'stagingAreaTags?': type({ '[string]': TagValueSchema }).describe(
        'Update replication configuration template Staging Area Tags request.',
      ),
      'useDedicatedReplicationServer?': type('boolean').describe(
        'Update replication configuration template use dedicated Replication Server request.',
      ),
    })['~standard'],
  },
  response: { '~standard': ReplicationConfigurationTemplateSchema['~standard'] },
})

export const postUpdateSourceServerReplicationTypeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      replicationType: type("'AGENT_BASED' | 'SNAPSHOT_SHIPPING'").describe(
        'Replication type to which to update source server.',
      ),
      sourceServerID: type('string')
        .and(/^s-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
        .describe('ID of source server on which to update replication type.'),
    })['~standard'],
  },
  response: { '~standard': SourceServerSchema['~standard'] },
})

export const postUpdateWaveHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'description?': type('string')
        .and(/^[^\x00]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 600 || ctx.mustBe('at most 600 characters'))
        .describe('Wave description.'),
      'name?': type('string')
        .and(/^[^\s\x00]( *[^\s\x00])*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Wave name.'),
      waveID: type('string')
        .and(/^wave-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))
        .describe('Wave ID.'),
    })['~standard'],
  },
  response: { '~standard': WaveSchema['~standard'] },
})
