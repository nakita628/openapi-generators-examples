import { t } from 'elysia'

export const ApplicationHealthStatusSchema = t.UnionEnum(['HEALTHY', 'LAGGING', 'ERROR'], {
  default: undefined,
})

export const ISO8601DatetimeStringSchema = t.String({
  pattern:
    '^[1-9][0-9]*-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])T([0-1][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9](\\.[0-9]+)?Z$',
  minLength: 19,
  maxLength: 32,
})

export const ApplicationProgressStatusSchema = t.UnionEnum(
  ['NOT_STARTED', 'IN_PROGRESS', 'COMPLETED'],
  { default: undefined },
)

export const PositiveIntegerSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const ApplicationAggregatedStatusSchema = t.Object(
  {
    healthStatus: t.Optional(t.Intersect([ApplicationHealthStatusSchema, t.Unknown()])),
    lastUpdateDateTime: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])),
    progressStatus: t.Optional(t.Intersect([ApplicationProgressStatusSchema, t.Unknown()])),
    totalSourceServers: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
  },
  { description: 'Application aggregated status.' },
)

export const ApplicationIDSchema = t.String({
  pattern: '^app-[0-9a-zA-Z]{17}$',
  minLength: 21,
  maxLength: 21,
})

export const ARNSchema = t.String({ minLength: 20, maxLength: 2048 })

export const ApplicationDescriptionSchema = t.String({
  pattern: '^[^\\x00]*$',
  minLength: 0,
  maxLength: 600,
})

export const BooleanSchema = t.Boolean()

export const ApplicationNameSchema = t.String({
  pattern: '^[^\\s\\x00]( *[^\\s\\x00])*$',
  minLength: 1,
  maxLength: 256,
})

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagsMapSchema = t.Record(t.String(), TagValueSchema)

export const WaveIDSchema = t.String({
  pattern: '^wave-[0-9a-zA-Z]{17}$',
  minLength: 22,
  maxLength: 22,
})

export const ApplicationSchema = t.Object({
  applicationAggregatedStatus: t.Optional(
    t.Intersect([ApplicationAggregatedStatusSchema, t.Unknown()]),
  ),
  applicationID: t.Optional(t.Intersect([ApplicationIDSchema, t.Unknown()])),
  arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  creationDateTime: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([ApplicationDescriptionSchema, t.Unknown()])),
  isArchived: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  lastModifiedDateTime: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])),
  name: t.Optional(t.Intersect([ApplicationNameSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  waveID: t.Optional(t.Intersect([WaveIDSchema, t.Unknown()])),
})

export const UninitializedAccountExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const WaveDescriptionSchema = t.String({
  pattern: '^[^\\x00]*$',
  minLength: 0,
  maxLength: 600,
})

export const WaveNameSchema = t.String({
  pattern: '^[^\\s\\x00]( *[^\\s\\x00])*$',
  minLength: 1,
  maxLength: 256,
})

export const WaveHealthStatusSchema = t.UnionEnum(['HEALTHY', 'LAGGING', 'ERROR'], {
  default: undefined,
})

export const WaveProgressStatusSchema = t.UnionEnum(['NOT_STARTED', 'IN_PROGRESS', 'COMPLETED'], {
  default: undefined,
})

export const WaveAggregatedStatusSchema = t.Object(
  {
    healthStatus: t.Optional(t.Intersect([WaveHealthStatusSchema, t.Unknown()])),
    lastUpdateDateTime: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])),
    progressStatus: t.Optional(t.Intersect([WaveProgressStatusSchema, t.Unknown()])),
    replicationStartedDateTime: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])),
    totalApplications: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
  },
  { description: 'Wave aggregated status.' },
)

export const WaveSchema = t.Object({
  arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  creationDateTime: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])),
  description: t.Optional(t.Intersect([WaveDescriptionSchema, t.Unknown()])),
  isArchived: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  lastModifiedDateTime: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])),
  name: t.Optional(t.Intersect([WaveNameSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  waveAggregatedStatus: t.Optional(t.Intersect([WaveAggregatedStatusSchema, t.Unknown()])),
  waveID: t.Optional(t.Intersect([WaveIDSchema, t.Unknown()])),
})

export const AssociateApplicationsResponseSchema = t.Object({})

export const AssociateSourceServersResponseSchema = t.Object({})

export const SourceServerIDSchema = t.String({
  pattern: '^s-[0-9a-zA-Z]{17}$',
  minLength: 19,
  maxLength: 19,
})

export const DataReplicationErrorStringSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const LargeBoundedStringSchema = t.String({ minLength: 0, maxLength: 65536 })

export const DataReplicationErrorSchema = t.Object(
  {
    error: t.Optional(t.Intersect([DataReplicationErrorStringSchema, t.Unknown()])),
    rawError: t.Optional(t.Intersect([LargeBoundedStringSchema, t.Unknown()])),
  },
  { description: 'Error in data replication.' },
)

export const DataReplicationInitiationStepNameSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const DataReplicationInitiationStepStatusSchema = t.UnionEnum(
  ['NOT_STARTED', 'IN_PROGRESS', 'SUCCEEDED', 'FAILED', 'SKIPPED'],
  { default: undefined },
)

export const DataReplicationInitiationStepSchema = t.Object(
  {
    name: t.Optional(t.Intersect([DataReplicationInitiationStepNameSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([DataReplicationInitiationStepStatusSchema, t.Unknown()])),
  },
  { description: 'Data replication initiation step.' },
)

export const DataReplicationInitiationStepsSchema = t.Array(DataReplicationInitiationStepSchema)

export const DataReplicationInitiationSchema = t.Object(
  {
    nextAttemptDateTime: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])),
    startDateTime: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])),
    steps: t.Optional(t.Intersect([DataReplicationInitiationStepsSchema, t.Unknown()])),
  },
  { description: 'Data replication initiation.' },
)

export const DataReplicationStateSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const ISO8601DurationStringSchema = t.String({ minLength: 1, maxLength: 64 })

export const BoundedStringSchema = t.String({ minLength: 0, maxLength: 256 })

export const DataReplicationInfoReplicatedDiskSchema = t.Object(
  {
    backloggedStorageBytes: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    deviceName: t.Optional(t.Intersect([BoundedStringSchema, t.Unknown()])),
    replicatedStorageBytes: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    rescannedStorageBytes: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    totalStorageBytes: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
  },
  { description: 'Request to query disks replicated.' },
)

export const DataReplicationInfoReplicatedDisksSchema = t.Array(
  DataReplicationInfoReplicatedDiskSchema,
  { minItems: 0, maxItems: 60 },
)

export const DataReplicationInfoSchema = t.Object(
  {
    dataReplicationError: t.Optional(t.Intersect([DataReplicationErrorSchema, t.Unknown()])),
    dataReplicationInitiation: t.Optional(
      t.Intersect([DataReplicationInitiationSchema, t.Unknown()]),
    ),
    dataReplicationState: t.Optional(t.Intersect([DataReplicationStateSchema, t.Unknown()])),
    etaDateTime: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])),
    lagDuration: t.Optional(t.Intersect([ISO8601DurationStringSchema, t.Unknown()])),
    lastSnapshotDateTime: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])),
    replicatedDisks: t.Optional(
      t.Intersect([DataReplicationInfoReplicatedDisksSchema, t.Unknown()]),
    ),
  },
  { description: 'Request data replication info.' },
)

export const EC2InstanceIDSchema = t.String({
  pattern: '^i-[0-9a-fA-F]{8,}$',
  minLength: 0,
  maxLength: 255,
})

export const FirstBootSchema = t.UnionEnum(['WAITING', 'SUCCEEDED', 'UNKNOWN', 'STOPPED'], {
  default: undefined,
})

export const JobIDSchema = t.String({
  pattern: '^mgnjob-[0-9a-zA-Z]{17}$',
  minLength: 24,
  maxLength: 24,
})

export const LaunchedInstanceSchema = t.Object(
  {
    ec2InstanceID: t.Optional(t.Intersect([EC2InstanceIDSchema, t.Unknown()])),
    firstBoot: t.Optional(t.Intersect([FirstBootSchema, t.Unknown()])),
    jobID: t.Optional(t.Intersect([JobIDSchema, t.Unknown()])),
  },
  { description: 'Launched instance.' },
)

export const LifeCycleLastCutoverFinalizedSchema = t.Object(
  { apiCallDateTime: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])) },
  { description: 'Lifecycle Cutover finalized' },
)

export const LifeCycleLastCutoverInitiatedSchema = t.Object(
  {
    apiCallDateTime: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])),
    jobID: t.Optional(t.Intersect([JobIDSchema, t.Unknown()])),
  },
  { description: 'Lifecycle last Cutover initiated.' },
)

export const LifeCycleLastCutoverRevertedSchema = t.Object(
  { apiCallDateTime: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])) },
  { description: 'Lifecycle last Cutover reverted.' },
)

export const LifeCycleLastCutoverSchema = t.Object(
  {
    finalized: t.Optional(t.Intersect([LifeCycleLastCutoverFinalizedSchema, t.Unknown()])),
    initiated: t.Optional(t.Intersect([LifeCycleLastCutoverInitiatedSchema, t.Unknown()])),
    reverted: t.Optional(t.Intersect([LifeCycleLastCutoverRevertedSchema, t.Unknown()])),
  },
  { description: 'Lifecycle last Cutover .' },
)

export const LifeCycleLastTestFinalizedSchema = t.Object(
  { apiCallDateTime: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])) },
  { description: 'Lifecycle last Test finalized.' },
)

export const LifeCycleLastTestInitiatedSchema = t.Object(
  {
    apiCallDateTime: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])),
    jobID: t.Optional(t.Intersect([JobIDSchema, t.Unknown()])),
  },
  { description: 'Lifecycle last Test initiated.' },
)

export const LifeCycleLastTestRevertedSchema = t.Object(
  { apiCallDateTime: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])) },
  { description: 'Lifecycle last Test reverted.' },
)

export const LifeCycleLastTestSchema = t.Object(
  {
    finalized: t.Optional(t.Intersect([LifeCycleLastTestFinalizedSchema, t.Unknown()])),
    initiated: t.Optional(t.Intersect([LifeCycleLastTestInitiatedSchema, t.Unknown()])),
    reverted: t.Optional(t.Intersect([LifeCycleLastTestRevertedSchema, t.Unknown()])),
  },
  { description: 'Lifecycle last Test.' },
)

export const LifeCycleStateSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const LifeCycleSchema = t.Object(
  {
    addedToServiceDateTime: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])),
    elapsedReplicationDuration: t.Optional(t.Intersect([ISO8601DurationStringSchema, t.Unknown()])),
    firstByteDateTime: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])),
    lastCutover: t.Optional(t.Intersect([LifeCycleLastCutoverSchema, t.Unknown()])),
    lastSeenByServiceDateTime: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])),
    lastTest: t.Optional(t.Intersect([LifeCycleLastTestSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([LifeCycleStateSchema, t.Unknown()])),
  },
  { description: 'Lifecycle.' },
)

export const ReplicationTypeSchema = t.UnionEnum(['AGENT_BASED', 'SNAPSHOT_SHIPPING'], {
  default: undefined,
})

export const CPUSchema = t.Object(
  {
    cores: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    modelName: t.Optional(t.Intersect([BoundedStringSchema, t.Unknown()])),
  },
  { description: 'Source server CPU information.' },
)

export const CpusSchema = t.Array(CPUSchema, { minItems: 0, maxItems: 256 })

export const DiskSchema = t.Object(
  {
    bytes: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    deviceName: t.Optional(t.Intersect([BoundedStringSchema, t.Unknown()])),
  },
  { description: 'The disk identifier.' },
)

export const DisksSchema = t.Array(DiskSchema, { minItems: 0, maxItems: 1000 })

export const IdentificationHintsSchema = t.Object(
  {
    awsInstanceID: t.Optional(t.Intersect([EC2InstanceIDSchema, t.Unknown()])),
    fqdn: t.Optional(t.Intersect([BoundedStringSchema, t.Unknown()])),
    hostname: t.Optional(t.Intersect([BoundedStringSchema, t.Unknown()])),
    vmPath: t.Optional(t.Intersect([BoundedStringSchema, t.Unknown()])),
    vmWareUuid: t.Optional(t.Intersect([BoundedStringSchema, t.Unknown()])),
  },
  { description: 'Identification hints.' },
)

export const IPsListSchema = t.Array(BoundedStringSchema)

export const NetworkInterfaceSchema = t.Object(
  {
    ips: t.Optional(t.Intersect([IPsListSchema, t.Unknown()])),
    isPrimary: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    macAddress: t.Optional(t.Intersect([BoundedStringSchema, t.Unknown()])),
  },
  { description: 'Network interface.' },
)

export const NetworkInterfacesSchema = t.Array(NetworkInterfaceSchema, {
  minItems: 0,
  maxItems: 32,
})

export const OSSchema = t.Object(
  { fullString: t.Optional(t.Intersect([BoundedStringSchema, t.Unknown()])) },
  { description: 'Operating System.' },
)

export const EC2InstanceTypeSchema = t.String({ minLength: 0, maxLength: 255 })

export const SourcePropertiesSchema = t.Object(
  {
    cpus: t.Optional(t.Intersect([CpusSchema, t.Unknown()])),
    disks: t.Optional(t.Intersect([DisksSchema, t.Unknown()])),
    identificationHints: t.Optional(t.Intersect([IdentificationHintsSchema, t.Unknown()])),
    lastUpdatedDateTime: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])),
    networkInterfaces: t.Optional(t.Intersect([NetworkInterfacesSchema, t.Unknown()])),
    os: t.Optional(t.Intersect([OSSchema, t.Unknown()])),
    ramBytes: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    recommendedInstanceType: t.Optional(t.Intersect([EC2InstanceTypeSchema, t.Unknown()])),
  },
  { description: 'Source server properties.' },
)

export const VcenterClientIDSchema = t.String({
  pattern: '^vcc-[0-9a-zA-Z]{17}$',
  minLength: 21,
  maxLength: 21,
})

export const SourceServerSchema = t.Object({
  applicationID: t.Optional(t.Intersect([ApplicationIDSchema, t.Unknown()])),
  arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  dataReplicationInfo: t.Optional(t.Intersect([DataReplicationInfoSchema, t.Unknown()])),
  fqdnForActionFramework: t.Optional(t.Intersect([BoundedStringSchema, t.Unknown()])),
  isArchived: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  launchedInstance: t.Optional(t.Intersect([LaunchedInstanceSchema, t.Unknown()])),
  lifeCycle: t.Optional(t.Intersect([LifeCycleSchema, t.Unknown()])),
  replicationType: t.Optional(t.Intersect([ReplicationTypeSchema, t.Unknown()])),
  sourceProperties: t.Optional(t.Intersect([SourcePropertiesSchema, t.Unknown()])),
  sourceServerID: t.Optional(t.Intersect([SourceServerIDSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  userProvidedID: t.Optional(t.Intersect([BoundedStringSchema, t.Unknown()])),
  vcenterClientID: t.Optional(t.Intersect([VcenterClientIDSchema, t.Unknown()])),
})

export const ChangeServerLifeCycleStateSourceServerLifecycleStateSchema = t.UnionEnum(
  ['READY_FOR_TEST', 'READY_FOR_CUTOVER', 'CUTOVER'],
  { default: undefined },
)

export const ValidationExceptionSchema = t.Unknown()

export const BootModeSchema = t.UnionEnum(['LEGACY_BIOS', 'UEFI'], { default: undefined })

export const EC2LaunchConfigurationTemplateIDSchema = t.String({
  pattern: '^lt-[0-9a-z]{17}$',
  minLength: 20,
  maxLength: 20,
})

export const VolumeTypeSchema = t.UnionEnum(
  ['io1', 'io2', 'gp3', 'gp2', 'st1', 'sc1', 'standard'],
  { default: undefined },
)

export const LaunchTemplateDiskConfSchema = t.Object(
  {
    iops: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    throughput: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    volumeType: t.Optional(t.Intersect([VolumeTypeSchema, t.Unknown()])),
  },
  { description: 'Launch template disk configuration.' },
)

export const LaunchConfigurationTemplateIDSchema = t.String({
  pattern: '^lct-[0-9a-zA-Z]{17}$',
  minLength: 21,
  maxLength: 21,
})

export const LaunchDispositionSchema = t.UnionEnum(['STOPPED', 'STARTED'], { default: undefined })

export const LicensingSchema = t.Object(
  { osByol: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  { description: 'Configure Licensing.' },
)

export const CloudWatchLogGroupNameSchema = t.String({
  pattern: '^[\\.\\-_/#A-Za-z0-9]+$',
  minLength: 1,
  maxLength: 512,
})

export const PostLaunchActionsDeploymentTypeSchema = t.UnionEnum(
  ['TEST_AND_CUTOVER', 'CUTOVER_ONLY', 'TEST_ONLY'],
  { default: undefined },
)

export const S3LogBucketNameSchema = t.String({ minLength: 3, maxLength: 63 })

export const JmesPathStringSchema = t.String({
  pattern: '^[a-zA-Z0-9_]+(\\.[a-zA-Z0-9_\\[\\]]+)*$',
  minLength: 1,
  maxLength: 1011,
})

export const SsmExternalParameterSchema = t.Object(
  { dynamicPath: t.Optional(t.Intersect([JmesPathStringSchema, t.Unknown()])) },
  { description: 'AWS Systems Manager Document external parameter.' },
)

export const SsmDocumentExternalParametersSchema = t.Record(
  t.String(),
  SsmExternalParameterSchema,
  { minProperties: 0, maxProperties: 20 },
)

export const SsmParameterStoreParameterNameSchema = t.String({
  pattern: '^([A-Za-z0-9_\\.-])+$',
  minLength: 1,
  maxLength: 1011,
})

export const SsmParameterStoreParameterTypeSchema = t.Literal('STRING')

export const SsmParameterStoreParameterSchema = t.Object(
  {
    parameterName: t.Intersect([SsmParameterStoreParameterNameSchema, t.Unknown()]),
    parameterType: t.Intersect([SsmParameterStoreParameterTypeSchema, t.Unknown()]),
  },
  { description: 'AWS Systems Manager Parameter Store parameter.' },
)

export const SsmParameterStoreParametersSchema = t.Array(SsmParameterStoreParameterSchema, {
  minItems: 0,
  maxItems: 10,
})

export const SsmDocumentParametersSchema = t.Record(t.String(), SsmParameterStoreParametersSchema, {
  minProperties: 0,
  maxProperties: 20,
})

export const SsmDocumentNameSchema = t.String({
  pattern: '^([A-Za-z0-9/:_\\.-])+$',
  minLength: 3,
  maxLength: 172,
})

export const StrictlyPositiveIntegerSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const SsmDocumentSchema = t.Object(
  {
    actionName: t.Intersect([BoundedStringSchema, t.Unknown()]),
    externalParameters: t.Optional(t.Intersect([SsmDocumentExternalParametersSchema, t.Unknown()])),
    mustSucceedForCutover: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    parameters: t.Optional(t.Intersect([SsmDocumentParametersSchema, t.Unknown()])),
    ssmDocumentName: t.Intersect([SsmDocumentNameSchema, t.Unknown()]),
    timeoutSeconds: t.Optional(t.Intersect([StrictlyPositiveIntegerSchema, t.Unknown()])),
  },
  { description: 'AWS Systems Manager Document.' },
)

export const SsmDocumentsSchema = t.Array(SsmDocumentSchema, { minItems: 0, maxItems: 10 })

export const PostLaunchActionsSchema = t.Object(
  {
    cloudWatchLogGroupName: t.Optional(t.Intersect([CloudWatchLogGroupNameSchema, t.Unknown()])),
    deployment: t.Optional(t.Intersect([PostLaunchActionsDeploymentTypeSchema, t.Unknown()])),
    s3LogBucket: t.Optional(t.Intersect([S3LogBucketNameSchema, t.Unknown()])),
    s3OutputKeyPrefix: t.Optional(t.Intersect([BoundedStringSchema, t.Unknown()])),
    ssmDocuments: t.Optional(t.Intersect([SsmDocumentsSchema, t.Unknown()])),
  },
  { description: 'Post Launch Actions to executed on the Test or Cutover instance.' },
)

export const TargetInstanceTypeRightSizingMethodSchema = t.UnionEnum(['NONE', 'BASIC'], {
  default: undefined,
})

export const LaunchConfigurationTemplateSchema = t.Object({
  arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  associatePublicIpAddress: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  bootMode: t.Optional(t.Intersect([BootModeSchema, t.Unknown()])),
  copyPrivateIp: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  copyTags: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  ec2LaunchTemplateID: t.Optional(
    t.Intersect([EC2LaunchConfigurationTemplateIDSchema, t.Unknown()]),
  ),
  enableMapAutoTagging: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  largeVolumeConf: t.Optional(t.Intersect([LaunchTemplateDiskConfSchema, t.Unknown()])),
  launchConfigurationTemplateID: t.Intersect([LaunchConfigurationTemplateIDSchema, t.Unknown()]),
  launchDisposition: t.Optional(t.Intersect([LaunchDispositionSchema, t.Unknown()])),
  licensing: t.Optional(LicensingSchema),
  mapAutoTaggingMpeID: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  postLaunchActions: t.Optional(t.Intersect([PostLaunchActionsSchema, t.Unknown()])),
  smallVolumeConf: t.Optional(t.Intersect([LaunchTemplateDiskConfSchema, t.Unknown()])),
  smallVolumeMaxSize: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  targetInstanceTypeRightSizingMethod: t.Optional(
    t.Intersect([TargetInstanceTypeRightSizingMethodSchema, t.Unknown()]),
  ),
})

export const AccessDeniedExceptionSchema = t.Unknown()

export const ReplicationConfigurationDataPlaneRoutingSchema = t.UnionEnum(
  ['PRIVATE_IP', 'PUBLIC_IP'],
  { default: undefined },
)

export const ReplicationConfigurationDefaultLargeStagingDiskTypeSchema = t.UnionEnum(
  ['GP2', 'ST1', 'GP3'],
  { default: undefined },
)

export const ReplicationConfigurationEbsEncryptionSchema = t.UnionEnum(['DEFAULT', 'CUSTOM'], {
  default: undefined,
})

export const ReplicationConfigurationTemplateIDSchema = t.String({
  pattern: '^rct-[0-9a-zA-Z]{17}$',
  minLength: 21,
  maxLength: 21,
})

export const SecurityGroupIDSchema = t.String({
  pattern: '^sg-[0-9a-fA-F]{8,}$',
  minLength: 0,
  maxLength: 255,
})

export const ReplicationServersSecurityGroupsIDsSchema = t.Array(SecurityGroupIDSchema, {
  minItems: 0,
  maxItems: 32,
})

export const SubnetIDSchema = t.String({
  pattern: '^subnet-[0-9a-fA-F]{8,}$',
  minLength: 0,
  maxLength: 255,
})

export const ReplicationConfigurationTemplateSchema = t.Object({
  arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  associateDefaultSecurityGroup: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  bandwidthThrottling: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
  createPublicIP: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  dataPlaneRouting: t.Optional(
    t.Intersect([ReplicationConfigurationDataPlaneRoutingSchema, t.Unknown()]),
  ),
  defaultLargeStagingDiskType: t.Optional(
    t.Intersect([ReplicationConfigurationDefaultLargeStagingDiskTypeSchema, t.Unknown()]),
  ),
  ebsEncryption: t.Optional(
    t.Intersect([ReplicationConfigurationEbsEncryptionSchema, t.Unknown()]),
  ),
  ebsEncryptionKeyArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  replicationConfigurationTemplateID: t.Intersect([
    ReplicationConfigurationTemplateIDSchema,
    t.Unknown(),
  ]),
  replicationServerInstanceType: t.Optional(t.Intersect([EC2InstanceTypeSchema, t.Unknown()])),
  replicationServersSecurityGroupsIDs: t.Optional(
    t.Intersect([ReplicationServersSecurityGroupsIDsSchema, t.Unknown()]),
  ),
  stagingAreaSubnetId: t.Optional(t.Intersect([SubnetIDSchema, t.Unknown()])),
  stagingAreaTags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  useDedicatedReplicationServer: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const DeleteApplicationResponseSchema = t.Object({})

export const DeleteJobResponseSchema = t.Object({})

export const DeleteLaunchConfigurationTemplateResponseSchema = t.Object({})

export const DeleteReplicationConfigurationTemplateResponseSchema = t.Object({})

export const DeleteSourceServerResponseSchema = t.Object({})

export const DeleteWaveResponseSchema = t.Object({})

export const JobLogEventSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const JobLogEventDataSchema = t.Object(
  {
    conversionServerID: t.Optional(t.Intersect([EC2InstanceIDSchema, t.Unknown()])),
    rawError: t.Optional(t.Intersect([LargeBoundedStringSchema, t.Unknown()])),
    sourceServerID: t.Optional(t.Intersect([SourceServerIDSchema, t.Unknown()])),
    targetInstanceID: t.Optional(t.Intersect([EC2InstanceIDSchema, t.Unknown()])),
  },
  { description: 'Job log data' },
)

export const JobLogSchema = t.Object(
  {
    event: t.Optional(t.Intersect([JobLogEventSchema, t.Unknown()])),
    eventData: t.Optional(t.Intersect([JobLogEventDataSchema, t.Unknown()])),
    logDateTime: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])),
  },
  { description: 'Job log.' },
)

export const JobLogsSchema = t.Array(JobLogSchema)

export const PaginationTokenSchema = t.String({ minLength: 0, maxLength: 2048 })

export const DescribeJobLogItemsResponseSchema = t.Object({
  items: t.Optional(t.Intersect([JobLogsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const InitiatedBySchema = t.UnionEnum(
  ['START_TEST', 'START_CUTOVER', 'DIAGNOSTIC', 'TERMINATE'],
  { default: undefined },
)

export const LaunchStatusSchema = t.UnionEnum(
  ['PENDING', 'IN_PROGRESS', 'LAUNCHED', 'FAILED', 'TERMINATED'],
  { default: undefined },
)

export const PostLaunchActionExecutionStatusSchema = t.UnionEnum(
  ['IN_PROGRESS', 'SUCCESS', 'FAILED'],
  { default: undefined },
)

export const SsmDocumentTypeSchema = t.UnionEnum(['AUTOMATION', 'COMMAND'], { default: undefined })

export const JobPostLaunchActionsLaunchStatusSchema = t.Object(
  {
    executionID: t.Optional(t.Intersect([BoundedStringSchema, t.Unknown()])),
    executionStatus: t.Optional(t.Intersect([PostLaunchActionExecutionStatusSchema, t.Unknown()])),
    failureReason: t.Optional(t.Intersect([BoundedStringSchema, t.Unknown()])),
    ssmDocument: t.Optional(t.Intersect([SsmDocumentSchema, t.Unknown()])),
    ssmDocumentType: t.Optional(t.Intersect([SsmDocumentTypeSchema, t.Unknown()])),
  },
  { description: 'Launch Status of the Job Post Launch Actions.' },
)

export const PostLaunchActionsLaunchStatusListSchema = t.Array(
  JobPostLaunchActionsLaunchStatusSchema,
)

export const PostLaunchActionsStatusSchema = t.Object(
  {
    postLaunchActionsLaunchStatusList: t.Optional(
      t.Intersect([PostLaunchActionsLaunchStatusListSchema, t.Unknown()]),
    ),
    ssmAgentDiscoveryDatetime: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])),
  },
  { description: 'Status of the Post Launch Actions running on the Test or Cutover instance.' },
)

export const ParticipatingServerSchema = t.Object(
  {
    launchStatus: t.Optional(t.Intersect([LaunchStatusSchema, t.Unknown()])),
    launchedEc2InstanceID: t.Optional(t.Intersect([EC2InstanceIDSchema, t.Unknown()])),
    postLaunchActionsStatus: t.Optional(t.Intersect([PostLaunchActionsStatusSchema, t.Unknown()])),
    sourceServerID: t.Intersect([SourceServerIDSchema, t.Unknown()]),
  },
  { description: 'Server participating in Job.' },
)

export const ParticipatingServersSchema = t.Array(ParticipatingServerSchema)

export const JobStatusSchema = t.UnionEnum(['PENDING', 'STARTED', 'COMPLETED'], {
  default: undefined,
})

export const JobTypeSchema = t.UnionEnum(['LAUNCH', 'TERMINATE'], { default: undefined })

export const JobSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    creationDateTime: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])),
    endDateTime: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])),
    initiatedBy: t.Optional(t.Intersect([InitiatedBySchema, t.Unknown()])),
    jobID: t.Intersect([JobIDSchema, t.Unknown()]),
    participatingServers: t.Optional(t.Intersect([ParticipatingServersSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([JobTypeSchema, t.Unknown()])),
  },
  { description: 'Job.' },
)

export const JobsListSchema = t.Array(JobSchema)

export const DescribeJobsResponseSchema = t.Object({
  items: t.Optional(t.Intersect([JobsListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const DescribeJobsRequestFiltersJobIDsSchema = t.Array(JobIDSchema, {
  minItems: 0,
  maxItems: 1000,
})

export const LaunchConfigurationTemplatesSchema = t.Array(LaunchConfigurationTemplateSchema, {
  minItems: 0,
  maxItems: 200,
})

export const DescribeLaunchConfigurationTemplatesResponseSchema = t.Object({
  items: t.Optional(t.Intersect([LaunchConfigurationTemplatesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ReplicationConfigurationTemplatesSchema = t.Array(
  ReplicationConfigurationTemplateSchema,
)

export const DescribeReplicationConfigurationTemplatesResponseSchema = t.Object({
  items: t.Optional(t.Intersect([ReplicationConfigurationTemplatesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const SourceServersListSchema = t.Array(SourceServerSchema)

export const DescribeSourceServersResponseSchema = t.Object({
  items: t.Optional(t.Intersect([SourceServersListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const DescribeSourceServersRequestApplicationIDsSchema = t.Array(ApplicationIDSchema, {
  minItems: 0,
  maxItems: 200,
})

export const LifeCycleStatesSchema = t.Array(LifeCycleStateSchema, { minItems: 0, maxItems: 10 })

export const ReplicationTypesSchema = t.Array(ReplicationTypeSchema, { minItems: 0, maxItems: 2 })

export const DescribeSourceServersRequestFiltersIDsSchema = t.Array(SourceServerIDSchema, {
  minItems: 0,
  maxItems: 200,
})

export const VcenterClientSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    datacenterName: t.Optional(t.Intersect([BoundedStringSchema, t.Unknown()])),
    hostname: t.Optional(t.Intersect([BoundedStringSchema, t.Unknown()])),
    lastSeenDatetime: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])),
    sourceServerTags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
    vcenterClientID: t.Optional(t.Intersect([VcenterClientIDSchema, t.Unknown()])),
    vcenterUUID: t.Optional(t.Intersect([BoundedStringSchema, t.Unknown()])),
  },
  { description: 'vCenter client.' },
)

export const VcenterClientListSchema = t.Array(VcenterClientSchema)

export const DescribeVcenterClientsResponseSchema = t.Object({
  items: t.Optional(t.Intersect([VcenterClientListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const DisassociateApplicationsResponseSchema = t.Object({})

export const DisassociateSourceServersResponseSchema = t.Object({})

export const SmallBoundedStringSchema = t.String({ minLength: 0, maxLength: 128 })

export const LaunchConfigurationSchema = t.Object({
  bootMode: t.Optional(t.Intersect([BootModeSchema, t.Unknown()])),
  copyPrivateIp: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  copyTags: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  ec2LaunchTemplateID: t.Optional(t.Intersect([BoundedStringSchema, t.Unknown()])),
  enableMapAutoTagging: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  launchDisposition: t.Optional(t.Intersect([LaunchDispositionSchema, t.Unknown()])),
  licensing: t.Optional(t.Intersect([LicensingSchema, t.Unknown()])),
  mapAutoTaggingMpeID: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  name: t.Optional(t.Intersect([SmallBoundedStringSchema, t.Unknown()])),
  postLaunchActions: t.Optional(PostLaunchActionsSchema),
  sourceServerID: t.Optional(t.Intersect([SourceServerIDSchema, t.Unknown()])),
  targetInstanceTypeRightSizingMethod: t.Optional(
    t.Intersect([TargetInstanceTypeRightSizingMethodSchema, t.Unknown()]),
  ),
})

export const ReplicationConfigurationReplicatedDiskStagingDiskTypeSchema = t.UnionEnum(
  ['AUTO', 'GP2', 'IO1', 'SC1', 'ST1', 'STANDARD', 'GP3', 'IO2'],
  { default: undefined },
)

export const ReplicationConfigurationReplicatedDiskSchema = t.Object(
  {
    deviceName: t.Optional(t.Intersect([BoundedStringSchema, t.Unknown()])),
    iops: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    isBootDisk: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    stagingDiskType: t.Optional(
      t.Intersect([ReplicationConfigurationReplicatedDiskStagingDiskTypeSchema, t.Unknown()]),
    ),
    throughput: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
  },
  { description: 'Replication Configuration replicated disk.' },
)

export const ReplicationConfigurationReplicatedDisksSchema = t.Array(
  ReplicationConfigurationReplicatedDiskSchema,
  { minItems: 0, maxItems: 60 },
)

export const ReplicationConfigurationSchema = t.Object({
  associateDefaultSecurityGroup: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  bandwidthThrottling: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
  createPublicIP: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  dataPlaneRouting: t.Optional(
    t.Intersect([ReplicationConfigurationDataPlaneRoutingSchema, t.Unknown()]),
  ),
  defaultLargeStagingDiskType: t.Optional(
    t.Intersect([ReplicationConfigurationDefaultLargeStagingDiskTypeSchema, t.Unknown()]),
  ),
  ebsEncryption: t.Optional(
    t.Intersect([ReplicationConfigurationEbsEncryptionSchema, t.Unknown()]),
  ),
  ebsEncryptionKeyArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
  name: t.Optional(t.Intersect([SmallBoundedStringSchema, t.Unknown()])),
  replicatedDisks: t.Optional(
    t.Intersect([ReplicationConfigurationReplicatedDisksSchema, t.Unknown()]),
  ),
  replicationServerInstanceType: t.Optional(t.Intersect([EC2InstanceTypeSchema, t.Unknown()])),
  replicationServersSecurityGroupsIDs: t.Optional(
    t.Intersect([ReplicationServersSecurityGroupsIDsSchema, t.Unknown()]),
  ),
  sourceServerID: t.Optional(t.Intersect([SourceServerIDSchema, t.Unknown()])),
  stagingAreaSubnetId: t.Optional(t.Intersect([SubnetIDSchema, t.Unknown()])),
  stagingAreaTags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  useDedicatedReplicationServer: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const InitializeServiceResponseSchema = t.Object({})

export const ApplicationsListSchema = t.Array(ApplicationSchema)

export const ListApplicationsResponseSchema = t.Object({
  items: t.Optional(t.Intersect([ApplicationsListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ApplicationIDsFilterSchema = t.Array(ApplicationIDSchema, {
  minItems: 0,
  maxItems: 200,
})

export const WaveIDsFilterSchema = t.Array(WaveIDSchema, { minItems: 0, maxItems: 200 })

export const ExportErrorDataSchema = t.Object(
  { rawError: t.Optional(t.Intersect([LargeBoundedStringSchema, t.Unknown()])) },
  { description: 'Export errors data.' },
)

export const ExportTaskErrorSchema = t.Object(
  {
    errorData: t.Optional(t.Intersect([ExportErrorDataSchema, t.Unknown()])),
    errorDateTime: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])),
  },
  { description: 'Export task error.' },
)

export const ExportErrorsSchema = t.Array(ExportTaskErrorSchema)

export const ListExportErrorsResponseSchema = t.Object(
  {
    items: t.Optional(t.Intersect([ExportErrorsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { description: 'List export errors response.' },
)

export const ExportIDSchema = t.String({
  pattern: '^export-[0-9a-zA-Z]{17}$',
  minLength: 24,
  maxLength: 24,
})

export const FloatSchema = t.Number({ format: 'float' })

export const S3BucketNameSchema = t.String({ pattern: '^[a-zA-Z0-9.\\-_]{1,255}$' })

export const AccountIDSchema = t.String({ pattern: '[0-9]{12,}', minLength: 12, maxLength: 12 })

export const S3KeySchema = t.String({ pattern: '^[^\\x00]{1,1020}\\.csv$' })

export const ExportStatusSchema = t.UnionEnum(['PENDING', 'STARTED', 'FAILED', 'SUCCEEDED'], {
  default: undefined,
})

export const ExportTaskSummarySchema = t.Object(
  {
    applicationsCount: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    serversCount: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    wavesCount: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
  },
  { description: 'Export task summary.' },
)

export const ExportTaskSchema = t.Object(
  {
    creationDateTime: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])),
    endDateTime: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])),
    exportID: t.Optional(t.Intersect([ExportIDSchema, t.Unknown()])),
    progressPercentage: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    s3Bucket: t.Optional(t.Intersect([S3BucketNameSchema, t.Unknown()])),
    s3BucketOwner: t.Optional(t.Intersect([AccountIDSchema, t.Unknown()])),
    s3Key: t.Optional(t.Intersect([S3KeySchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ExportStatusSchema, t.Unknown()])),
    summary: t.Optional(t.Intersect([ExportTaskSummarySchema, t.Unknown()])),
  },
  { description: 'Export task.' },
)

export const ExportsListSchema = t.Array(ExportTaskSchema)

export const ListExportsResponseSchema = t.Object(
  {
    items: t.Optional(t.Intersect([ExportsListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { description: 'List export response.' },
)

export const ListExportsRequestFiltersExportIDsSchema = t.Array(ExportIDSchema, {
  minItems: 0,
  maxItems: 10,
})

export const ImportErrorDataSchema = t.Object(
  {
    applicationID: t.Optional(t.Intersect([ApplicationIDSchema, t.Unknown()])),
    ec2LaunchTemplateID: t.Optional(t.Intersect([BoundedStringSchema, t.Unknown()])),
    rawError: t.Optional(t.Intersect([LargeBoundedStringSchema, t.Unknown()])),
    rowNumber: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    sourceServerID: t.Optional(t.Intersect([SourceServerIDSchema, t.Unknown()])),
    waveID: t.Optional(t.Intersect([WaveIDSchema, t.Unknown()])),
  },
  { description: 'Import error data.' },
)

export const ImportErrorTypeSchema = t.UnionEnum(['VALIDATION_ERROR', 'PROCESSING_ERROR'], {
  default: undefined,
})

export const ImportTaskErrorSchema = t.Object(
  {
    errorData: t.Optional(t.Intersect([ImportErrorDataSchema, t.Unknown()])),
    errorDateTime: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])),
    errorType: t.Optional(t.Intersect([ImportErrorTypeSchema, t.Unknown()])),
  },
  { description: 'Import task error.' },
)

export const ImportErrorsSchema = t.Array(ImportTaskErrorSchema)

export const ListImportErrorsResponseSchema = t.Object(
  {
    items: t.Optional(t.Intersect([ImportErrorsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { description: 'List imports errors response.' },
)

export const ImportIDSchema = t.String({
  pattern: '^import-[0-9a-zA-Z]{17}$',
  minLength: 24,
  maxLength: 24,
})

export const S3BucketSourceSchema = t.Object(
  {
    s3Bucket: t.Intersect([S3BucketNameSchema, t.Unknown()]),
    s3BucketOwner: t.Optional(t.Intersect([AccountIDSchema, t.Unknown()])),
    s3Key: t.Intersect([S3KeySchema, t.Unknown()]),
  },
  { description: 'S3 bucket source.' },
)

export const ImportStatusSchema = t.UnionEnum(['PENDING', 'STARTED', 'FAILED', 'SUCCEEDED'], {
  default: undefined,
})

export const ImportTaskSummaryApplicationsSchema = t.Object(
  {
    createdCount: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    modifiedCount: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
  },
  { description: 'Import task summary applications.' },
)

export const ImportTaskSummaryServersSchema = t.Object(
  {
    createdCount: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    modifiedCount: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
  },
  { description: 'Import task summary servers.' },
)

export const ImportTaskSummaryWavesSchema = t.Object(
  {
    createdCount: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    modifiedCount: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
  },
  { description: 'Import task summery waves.' },
)

export const ImportTaskSummarySchema = t.Object(
  {
    applications: t.Optional(t.Intersect([ImportTaskSummaryApplicationsSchema, t.Unknown()])),
    servers: t.Optional(t.Intersect([ImportTaskSummaryServersSchema, t.Unknown()])),
    waves: t.Optional(t.Intersect([ImportTaskSummaryWavesSchema, t.Unknown()])),
  },
  { description: 'Import task summary.' },
)

export const ImportTaskSchema = t.Object(
  {
    creationDateTime: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])),
    endDateTime: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])),
    importID: t.Optional(t.Intersect([ImportIDSchema, t.Unknown()])),
    progressPercentage: t.Optional(t.Intersect([FloatSchema, t.Unknown()])),
    s3BucketSource: t.Optional(t.Intersect([S3BucketSourceSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ImportStatusSchema, t.Unknown()])),
    summary: t.Optional(t.Intersect([ImportTaskSummarySchema, t.Unknown()])),
  },
  { description: 'Import task.' },
)

export const ImportListSchema = t.Array(ImportTaskSchema)

export const ListImportsResponseSchema = t.Object(
  {
    items: t.Optional(t.Intersect([ImportListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { description: 'List import response.' },
)

export const ImportIDsFilterSchema = t.Array(ImportIDSchema, { minItems: 0, maxItems: 10 })

export const ActionIDSchema = t.String({ pattern: '[0-9a-zA-Z]$', minLength: 1, maxLength: 64 })

export const ActionNameSchema = t.String({
  pattern: '^[^\\s\\x00]( *[^\\s\\x00])*$',
  minLength: 1,
  maxLength: 256,
})

export const ActionCategorySchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const ActionDescriptionSchema = t.String({
  pattern: "^[0-9a-zA-Z ():/.,'-_#*; ]*$",
  minLength: 0,
  maxLength: 256,
})

export const DocumentVersionSchema = t.String({ pattern: '^(\\$DEFAULT|\\$LATEST|[0-9]+)$' })

export const OrderTypeSchema = t.Integer({ minimum: 1001, maximum: 10000 })

export const SourceServerActionDocumentSchema = t.Object({
  actionID: t.Optional(t.Intersect([ActionIDSchema, t.Unknown()])),
  actionName: t.Optional(t.Intersect([ActionNameSchema, t.Unknown()])),
  active: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  category: t.Optional(t.Intersect([ActionCategorySchema, t.Unknown()])),
  description: t.Optional(t.Intersect([ActionDescriptionSchema, t.Unknown()])),
  documentIdentifier: t.Optional(t.Intersect([BoundedStringSchema, t.Unknown()])),
  documentVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
  externalParameters: t.Optional(t.Intersect([SsmDocumentExternalParametersSchema, t.Unknown()])),
  mustSucceedForCutover: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  order: t.Optional(t.Intersect([OrderTypeSchema, t.Unknown()])),
  parameters: t.Optional(t.Intersect([SsmDocumentParametersSchema, t.Unknown()])),
  timeoutSeconds: t.Optional(t.Intersect([StrictlyPositiveIntegerSchema, t.Unknown()])),
})

export const SourceServerActionDocumentsSchema = t.Array(SourceServerActionDocumentSchema, {
  minItems: 0,
  maxItems: 100,
})

export const ListSourceServerActionsResponseSchema = t.Object({
  items: t.Optional(t.Intersect([SourceServerActionDocumentsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ActionIDsSchema = t.Array(ActionIDSchema, { minItems: 0, maxItems: 100 })

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
})

export const ThrottlingExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const OperatingSystemStringSchema = t.String({ pattern: '^(linux|windows)$' })

export const TemplateActionDocumentSchema = t.Object({
  actionID: t.Optional(t.Intersect([ActionIDSchema, t.Unknown()])),
  actionName: t.Optional(t.Intersect([BoundedStringSchema, t.Unknown()])),
  active: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  category: t.Optional(t.Intersect([ActionCategorySchema, t.Unknown()])),
  description: t.Optional(t.Intersect([ActionDescriptionSchema, t.Unknown()])),
  documentIdentifier: t.Optional(t.Intersect([BoundedStringSchema, t.Unknown()])),
  documentVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
  externalParameters: t.Optional(t.Intersect([SsmDocumentExternalParametersSchema, t.Unknown()])),
  mustSucceedForCutover: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  operatingSystem: t.Optional(t.Intersect([OperatingSystemStringSchema, t.Unknown()])),
  order: t.Optional(t.Intersect([OrderTypeSchema, t.Unknown()])),
  parameters: t.Optional(t.Intersect([SsmDocumentParametersSchema, t.Unknown()])),
  timeoutSeconds: t.Optional(t.Intersect([StrictlyPositiveIntegerSchema, t.Unknown()])),
})

export const TemplateActionDocumentsSchema = t.Array(TemplateActionDocumentSchema, {
  minItems: 0,
  maxItems: 100,
})

export const ListTemplateActionsResponseSchema = t.Object({
  items: t.Optional(t.Intersect([TemplateActionDocumentsSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const WavesListSchema = t.Array(WaveSchema)

export const ListWavesResponseSchema = t.Object({
  items: t.Optional(t.Intersect([WavesListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const RemoveSourceServerActionResponseSchema = t.Object({})

export const RemoveTemplateActionResponseSchema = t.Object({})

export const StartCutoverResponseSchema = t.Object({
  job: t.Optional(t.Intersect([JobSchema, t.Unknown()])),
})

export const StartExportResponseSchema = t.Object(
  { exportTask: t.Optional(t.Intersect([ExportTaskSchema, t.Unknown()])) },
  { description: 'Start export response.' },
)

export const StartImportResponseSchema = t.Object(
  { importTask: t.Optional(t.Intersect([ImportTaskSchema, t.Unknown()])) },
  { description: 'Start import response.' },
)

export const StartTestResponseSchema = t.Object({
  job: t.Optional(t.Intersect([JobSchema, t.Unknown()])),
})

export const TerminateTargetInstancesResponseSchema = t.Object({
  job: t.Optional(t.Intersect([JobSchema, t.Unknown()])),
})

export const TagKeySchema = t.String({ minLength: 0, maxLength: 256 })

export const ApplicationIDsSchema = t.Array(ApplicationIDSchema, { minItems: 1, maxItems: 50 })

export const ArchiveApplicationRequestSchema = t.Object(
  { applicationID: t.Intersect([ApplicationIDSchema, t.Unknown()]) },
  { title: 'ArchiveApplicationRequest' },
)

export const ArchiveWaveRequestSchema = t.Object(
  { waveID: t.Intersect([WaveIDSchema, t.Unknown()]) },
  { title: 'ArchiveWaveRequest' },
)

export const AssociateApplicationsRequestSchema = t.Object(
  {
    applicationIDs: t.Intersect([ApplicationIDsSchema, t.Unknown()]),
    waveID: t.Intersect([WaveIDSchema, t.Unknown()]),
  },
  { title: 'AssociateApplicationsRequest' },
)

export const AssociateSourceServersRequestSourceServerIDsSchema = t.Array(SourceServerIDSchema, {
  minItems: 1,
  maxItems: 50,
})

export const AssociateSourceServersRequestSchema = t.Object(
  {
    applicationID: t.Intersect([ApplicationIDSchema, t.Unknown()]),
    sourceServerIDs: t.Intersect([AssociateSourceServersRequestSourceServerIDsSchema, t.Unknown()]),
  },
  { title: 'AssociateSourceServersRequest' },
)

export const ChangeServerLifeCycleStateSourceServerLifecycleSchema = t.Object(
  { state: t.Intersect([ChangeServerLifeCycleStateSourceServerLifecycleStateSchema, t.Unknown()]) },
  { description: 'The request to change the source server migration lifecycle state.' },
)

export const ChangeServerLifeCycleStateRequestSchema = t.Object(
  {
    lifeCycle: t.Intersect([ChangeServerLifeCycleStateSourceServerLifecycleSchema, t.Unknown()]),
    sourceServerID: t.Intersect([SourceServerIDSchema, t.Unknown()]),
  },
  { title: 'ChangeServerLifeCycleStateRequest' },
)

export const ClientIdempotencyTokenSchema = t.String({ minLength: 0, maxLength: 64 })

export const CreateApplicationRequestSchema = t.Object(
  {
    description: t.Optional(t.Intersect([ApplicationDescriptionSchema, t.Unknown()])),
    name: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  },
  { title: 'CreateApplicationRequest' },
)

export const CreateLaunchConfigurationTemplateRequestSchema = t.Object(
  {
    associatePublicIpAddress: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    bootMode: t.Optional(t.Intersect([BootModeSchema, t.Unknown()])),
    copyPrivateIp: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    copyTags: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    enableMapAutoTagging: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    largeVolumeConf: t.Optional(t.Intersect([LaunchTemplateDiskConfSchema, t.Unknown()])),
    launchDisposition: t.Optional(t.Intersect([LaunchDispositionSchema, t.Unknown()])),
    licensing: t.Optional(LicensingSchema),
    mapAutoTaggingMpeID: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
    postLaunchActions: t.Optional(t.Intersect([PostLaunchActionsSchema, t.Unknown()])),
    smallVolumeConf: t.Optional(t.Intersect([LaunchTemplateDiskConfSchema, t.Unknown()])),
    smallVolumeMaxSize: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
    targetInstanceTypeRightSizingMethod: t.Optional(
      t.Intersect([TargetInstanceTypeRightSizingMethodSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateLaunchConfigurationTemplateRequest' },
)

export const CreateReplicationConfigurationTemplateRequestSchema = t.Object(
  {
    associateDefaultSecurityGroup: t.Intersect([BooleanSchema, t.Unknown()]),
    bandwidthThrottling: t.Intersect([PositiveIntegerSchema, t.Unknown()]),
    createPublicIP: t.Intersect([BooleanSchema, t.Unknown()]),
    dataPlaneRouting: t.Intersect([ReplicationConfigurationDataPlaneRoutingSchema, t.Unknown()]),
    defaultLargeStagingDiskType: t.Intersect([
      ReplicationConfigurationDefaultLargeStagingDiskTypeSchema,
      t.Unknown(),
    ]),
    ebsEncryption: t.Intersect([ReplicationConfigurationEbsEncryptionSchema, t.Unknown()]),
    ebsEncryptionKeyArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    replicationServerInstanceType: t.Intersect([EC2InstanceTypeSchema, t.Unknown()]),
    replicationServersSecurityGroupsIDs: t.Intersect([
      ReplicationServersSecurityGroupsIDsSchema,
      t.Unknown(),
    ]),
    stagingAreaSubnetId: t.Intersect([SubnetIDSchema, t.Unknown()]),
    stagingAreaTags: t.Intersect([TagsMapSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
    useDedicatedReplicationServer: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  { title: 'CreateReplicationConfigurationTemplateRequest' },
)

export const CreateWaveRequestSchema = t.Object(
  {
    description: t.Optional(t.Intersect([WaveDescriptionSchema, t.Unknown()])),
    name: t.Intersect([WaveNameSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  },
  { title: 'CreateWaveRequest' },
)

export const DeleteApplicationRequestSchema = t.Object(
  { applicationID: t.Intersect([ApplicationIDSchema, t.Unknown()]) },
  { title: 'DeleteApplicationRequest' },
)

export const DeleteJobRequestSchema = t.Object(
  { jobID: t.Intersect([JobIDSchema, t.Unknown()]) },
  { title: 'DeleteJobRequest' },
)

export const DeleteLaunchConfigurationTemplateRequestSchema = t.Object(
  {
    launchConfigurationTemplateID: t.Intersect([LaunchConfigurationTemplateIDSchema, t.Unknown()]),
  },
  { title: 'DeleteLaunchConfigurationTemplateRequest' },
)

export const DeleteReplicationConfigurationTemplateRequestSchema = t.Object(
  {
    replicationConfigurationTemplateID: t.Intersect([
      ReplicationConfigurationTemplateIDSchema,
      t.Unknown(),
    ]),
  },
  { title: 'DeleteReplicationConfigurationTemplateRequest' },
)

export const DeleteSourceServerRequestSchema = t.Object(
  { sourceServerID: t.Intersect([SourceServerIDSchema, t.Unknown()]) },
  { title: 'DeleteSourceServerRequest' },
)

export const DeleteVcenterClientRequestSchema = t.Object(
  { vcenterClientID: t.Intersect([VcenterClientIDSchema, t.Unknown()]) },
  { title: 'DeleteVcenterClientRequest' },
)

export const DeleteWaveRequestSchema = t.Object(
  { waveID: t.Intersect([WaveIDSchema, t.Unknown()]) },
  { title: 'DeleteWaveRequest' },
)

export const MaxResultsTypeSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const DescribeJobLogItemsRequestSchema = t.Object(
  {
    jobID: t.Intersect([JobIDSchema, t.Unknown()]),
    maxResults: t.Optional(t.Intersect([MaxResultsTypeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeJobLogItemsRequest' },
)

export const DescribeJobsRequestFiltersSchema = t.Object(
  {
    fromDate: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])),
    jobIDs: t.Optional(t.Intersect([DescribeJobsRequestFiltersJobIDsSchema, t.Unknown()])),
    toDate: t.Optional(t.Intersect([ISO8601DatetimeStringSchema, t.Unknown()])),
  },
  { description: 'Request to describe Job log filters.' },
)

export const DescribeJobsRequestSchema = t.Object(
  {
    filters: t.Optional(t.Intersect([DescribeJobsRequestFiltersSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsTypeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeJobsRequest' },
)

export const LaunchConfigurationTemplateIDsSchema = t.Array(LaunchConfigurationTemplateIDSchema, {
  minItems: 0,
  maxItems: 200,
})

export const DescribeLaunchConfigurationTemplatesRequestSchema = t.Object(
  {
    launchConfigurationTemplateIDs: t.Optional(
      t.Intersect([LaunchConfigurationTemplateIDsSchema, t.Unknown()]),
    ),
    maxResults: t.Optional(t.Intersect([MaxResultsTypeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeLaunchConfigurationTemplatesRequest' },
)

export const ReplicationConfigurationTemplateIDsSchema = t.Array(
  ReplicationConfigurationTemplateIDSchema,
  { minItems: 0, maxItems: 200 },
)

export const DescribeReplicationConfigurationTemplatesRequestSchema = t.Object(
  {
    maxResults: t.Optional(t.Intersect([MaxResultsTypeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    replicationConfigurationTemplateIDs: t.Optional(
      t.Intersect([ReplicationConfigurationTemplateIDsSchema, t.Unknown()]),
    ),
  },
  { title: 'DescribeReplicationConfigurationTemplatesRequest' },
)

export const DescribeSourceServersRequestFiltersSchema = t.Object(
  {
    applicationIDs: t.Optional(
      t.Intersect([DescribeSourceServersRequestApplicationIDsSchema, t.Unknown()]),
    ),
    isArchived: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    lifeCycleStates: t.Optional(t.Intersect([LifeCycleStatesSchema, t.Unknown()])),
    replicationTypes: t.Optional(t.Intersect([ReplicationTypesSchema, t.Unknown()])),
    sourceServerIDs: t.Optional(
      t.Intersect([DescribeSourceServersRequestFiltersIDsSchema, t.Unknown()]),
    ),
  },
  { description: 'Request to filter Source Servers list.' },
)

export const DescribeSourceServersRequestSchema = t.Object(
  {
    filters: t.Optional(t.Intersect([DescribeSourceServersRequestFiltersSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsTypeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeSourceServersRequest' },
)

export const DescribeVcenterClientsRequestSchema = t.Object(
  {},
  { title: 'DescribeVcenterClientsRequest' },
)

export const DisassociateApplicationsRequestSchema = t.Object(
  {
    applicationIDs: t.Intersect([ApplicationIDsSchema, t.Unknown()]),
    waveID: t.Intersect([WaveIDSchema, t.Unknown()]),
  },
  { title: 'DisassociateApplicationsRequest' },
)

export const DisassociateSourceServersRequestSourceServerIDsSchema = t.Array(SourceServerIDSchema, {
  minItems: 1,
  maxItems: 50,
})

export const DisassociateSourceServersRequestSchema = t.Object(
  {
    applicationID: t.Intersect([ApplicationIDSchema, t.Unknown()]),
    sourceServerIDs: t.Intersect([
      DisassociateSourceServersRequestSourceServerIDsSchema,
      t.Unknown(),
    ]),
  },
  { title: 'DisassociateSourceServersRequest' },
)

export const DisconnectFromServiceRequestSchema = t.Object(
  { sourceServerID: t.Intersect([SourceServerIDSchema, t.Unknown()]) },
  { title: 'DisconnectFromServiceRequest' },
)

export const FinalizeCutoverRequestSchema = t.Object(
  { sourceServerID: t.Intersect([SourceServerIDSchema, t.Unknown()]) },
  { title: 'FinalizeCutoverRequest' },
)

export const GetLaunchConfigurationRequestSchema = t.Object(
  { sourceServerID: t.Intersect([SourceServerIDSchema, t.Unknown()]) },
  { title: 'GetLaunchConfigurationRequest' },
)

export const GetReplicationConfigurationRequestSchema = t.Object(
  { sourceServerID: t.Intersect([SourceServerIDSchema, t.Unknown()]) },
  { title: 'GetReplicationConfigurationRequest' },
)

export const InitializeServiceRequestSchema = t.Object({}, { title: 'InitializeServiceRequest' })

export const ListApplicationsRequestFiltersSchema = t.Object(
  {
    applicationIDs: t.Optional(t.Intersect([ApplicationIDsFilterSchema, t.Unknown()])),
    isArchived: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    waveIDs: t.Optional(t.Intersect([WaveIDsFilterSchema, t.Unknown()])),
  },
  { description: 'Applications list filters.' },
)

export const ListApplicationsRequestSchema = t.Object(
  {
    filters: t.Optional(t.Intersect([ListApplicationsRequestFiltersSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsTypeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListApplicationsRequest' },
)

export const ListExportErrorsRequestSchema = t.Object(
  {
    exportID: t.Intersect([ExportIDSchema, t.Unknown()]),
    maxResults: t.Optional(t.Intersect([MaxResultsTypeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListExportErrorsRequest', description: 'List export errors request.' },
)

export const ListExportsRequestFiltersSchema = t.Object(
  { exportIDs: t.Optional(t.Intersect([ListExportsRequestFiltersExportIDsSchema, t.Unknown()])) },
  { description: 'List exports request filters.' },
)

export const ListExportsRequestSchema = t.Object(
  {
    filters: t.Optional(ListExportsRequestFiltersSchema),
    maxResults: t.Optional(t.Intersect([MaxResultsTypeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListExportsRequest', description: 'List export request.' },
)

export const ListImportErrorsRequestSchema = t.Object(
  {
    importID: t.Intersect([ImportIDSchema, t.Unknown()]),
    maxResults: t.Optional(t.Intersect([MaxResultsTypeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListImportErrorsRequest', description: 'List import errors request.' },
)

export const ListImportsRequestFiltersSchema = t.Object(
  { importIDs: t.Optional(t.Intersect([ImportIDsFilterSchema, t.Unknown()])) },
  { description: 'List imports request filters.' },
)

export const ListImportsRequestSchema = t.Object(
  {
    filters: t.Optional(t.Intersect([ListImportsRequestFiltersSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsTypeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListImportsRequest', description: 'List imports request.' },
)

export const SourceServerActionsRequestFiltersSchema = t.Object(
  { actionIDs: t.Optional(t.Intersect([ActionIDsSchema, t.Unknown()])) },
  { description: 'Source server post migration custom action filters.' },
)

export const ListSourceServerActionsRequestSchema = t.Object(
  {
    filters: t.Optional(t.Intersect([SourceServerActionsRequestFiltersSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsTypeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    sourceServerID: t.Intersect([SourceServerIDSchema, t.Unknown()]),
  },
  { title: 'ListSourceServerActionsRequest' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const TemplateActionsRequestFiltersSchema = t.Object(
  { actionIDs: t.Optional(t.Intersect([ActionIDsSchema, t.Unknown()])) },
  { description: 'Template post migration custom action filters.' },
)

export const ListTemplateActionsRequestSchema = t.Object(
  {
    filters: t.Optional(t.Intersect([TemplateActionsRequestFiltersSchema, t.Unknown()])),
    launchConfigurationTemplateID: t.Intersect([LaunchConfigurationTemplateIDSchema, t.Unknown()]),
    maxResults: t.Optional(t.Intersect([MaxResultsTypeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListTemplateActionsRequest' },
)

export const ListWavesRequestFiltersSchema = t.Object(
  {
    isArchived: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    waveIDs: t.Optional(t.Intersect([WaveIDsFilterSchema, t.Unknown()])),
  },
  { description: 'Waves list filters.' },
)

export const ListWavesRequestSchema = t.Object(
  {
    filters: t.Optional(t.Intersect([ListWavesRequestFiltersSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsTypeSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListWavesRequest' },
)

export const MarkAsArchivedRequestSchema = t.Object(
  { sourceServerID: t.Intersect([SourceServerIDSchema, t.Unknown()]) },
  { title: 'MarkAsArchivedRequest' },
)

export const PutSourceServerActionRequestSchema = t.Object(
  {
    actionID: t.Intersect([ActionIDSchema, t.Unknown()]),
    actionName: t.Intersect([ActionNameSchema, t.Unknown()]),
    active: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    category: t.Optional(t.Intersect([ActionCategorySchema, t.Unknown()])),
    description: t.Optional(t.Intersect([ActionDescriptionSchema, t.Unknown()])),
    documentIdentifier: t.Intersect([BoundedStringSchema, t.Unknown()]),
    documentVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    externalParameters: t.Optional(t.Intersect([SsmDocumentExternalParametersSchema, t.Unknown()])),
    mustSucceedForCutover: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    order: t.Intersect([OrderTypeSchema, t.Unknown()]),
    parameters: t.Optional(t.Intersect([SsmDocumentParametersSchema, t.Unknown()])),
    sourceServerID: t.Intersect([SourceServerIDSchema, t.Unknown()]),
    timeoutSeconds: t.Optional(t.Intersect([StrictlyPositiveIntegerSchema, t.Unknown()])),
  },
  { title: 'PutSourceServerActionRequest' },
)

export const PutTemplateActionRequestSchema = t.Object(
  {
    actionID: t.Intersect([ActionIDSchema, t.Unknown()]),
    actionName: t.Intersect([BoundedStringSchema, t.Unknown()]),
    active: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    category: t.Optional(t.Intersect([ActionCategorySchema, t.Unknown()])),
    description: t.Optional(t.Intersect([ActionDescriptionSchema, t.Unknown()])),
    documentIdentifier: t.Intersect([BoundedStringSchema, t.Unknown()]),
    documentVersion: t.Optional(t.Intersect([DocumentVersionSchema, t.Unknown()])),
    externalParameters: t.Optional(t.Intersect([SsmDocumentExternalParametersSchema, t.Unknown()])),
    launchConfigurationTemplateID: t.Intersect([LaunchConfigurationTemplateIDSchema, t.Unknown()]),
    mustSucceedForCutover: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    operatingSystem: t.Optional(t.Intersect([OperatingSystemStringSchema, t.Unknown()])),
    order: t.Intersect([OrderTypeSchema, t.Unknown()]),
    parameters: t.Optional(t.Intersect([SsmDocumentParametersSchema, t.Unknown()])),
    timeoutSeconds: t.Optional(t.Intersect([StrictlyPositiveIntegerSchema, t.Unknown()])),
  },
  { title: 'PutTemplateActionRequest' },
)

export const RemoveSourceServerActionRequestSchema = t.Object(
  {
    actionID: t.Intersect([ActionIDSchema, t.Unknown()]),
    sourceServerID: t.Intersect([SourceServerIDSchema, t.Unknown()]),
  },
  { title: 'RemoveSourceServerActionRequest' },
)

export const RemoveTemplateActionRequestSchema = t.Object(
  {
    actionID: t.Intersect([ActionIDSchema, t.Unknown()]),
    launchConfigurationTemplateID: t.Intersect([LaunchConfigurationTemplateIDSchema, t.Unknown()]),
  },
  { title: 'RemoveTemplateActionRequest' },
)

export const RetryDataReplicationRequestSchema = t.Object(
  { sourceServerID: t.Intersect([SourceServerIDSchema, t.Unknown()]) },
  { title: 'RetryDataReplicationRequest' },
)

export const SsmDocumentParameterNameSchema = t.String({
  pattern: '^([A-Za-z0-9])+$',
  minLength: 1,
  maxLength: 1011,
})

export const StartCutoverRequestSourceServerIDsSchema = t.Array(SourceServerIDSchema, {
  minItems: 1,
  maxItems: 200,
})

export const StartCutoverRequestSchema = t.Object(
  {
    sourceServerIDs: t.Intersect([StartCutoverRequestSourceServerIDsSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  },
  { title: 'StartCutoverRequest' },
)

export const StartExportRequestSchema = t.Object(
  {
    s3Bucket: t.Intersect([S3BucketNameSchema, t.Unknown()]),
    s3BucketOwner: t.Optional(t.Intersect([AccountIDSchema, t.Unknown()])),
    s3Key: t.Intersect([S3KeySchema, t.Unknown()]),
  },
  { title: 'StartExportRequest', description: 'Start export request.' },
)

export const StartImportRequestSchema = t.Object(
  {
    clientToken: t.Optional(t.Intersect([ClientIdempotencyTokenSchema, t.Unknown()])),
    s3BucketSource: t.Intersect([S3BucketSourceSchema, t.Unknown()]),
  },
  { title: 'StartImportRequest', description: 'Start import request.' },
)

export const StartReplicationRequestSchema = t.Object(
  { sourceServerID: t.Intersect([SourceServerIDSchema, t.Unknown()]) },
  { title: 'StartReplicationRequest' },
)

export const StartTestRequestSourceServerIDsSchema = t.Array(SourceServerIDSchema, {
  minItems: 1,
  maxItems: 200,
})

export const StartTestRequestSchema = t.Object(
  {
    sourceServerIDs: t.Intersect([StartTestRequestSourceServerIDsSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  },
  { title: 'StartTestRequest' },
)

export const TagKeysSchema = t.Array(TagKeySchema)

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagsMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const TerminateTargetInstancesRequestSourceServerIDsSchema = t.Array(SourceServerIDSchema, {
  minItems: 1,
  maxItems: 200,
})

export const TerminateTargetInstancesRequestSchema = t.Object(
  {
    sourceServerIDs: t.Intersect([
      TerminateTargetInstancesRequestSourceServerIDsSchema,
      t.Unknown(),
    ]),
    tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  },
  { title: 'TerminateTargetInstancesRequest' },
)

export const UnarchiveApplicationRequestSchema = t.Object(
  { applicationID: t.Intersect([ApplicationIDSchema, t.Unknown()]) },
  { title: 'UnarchiveApplicationRequest' },
)

export const UnarchiveWaveRequestSchema = t.Object(
  { waveID: t.Intersect([WaveIDSchema, t.Unknown()]) },
  { title: 'UnarchiveWaveRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateApplicationRequestSchema = t.Object(
  {
    applicationID: t.Intersect([ApplicationIDSchema, t.Unknown()]),
    description: t.Optional(t.Intersect([ApplicationDescriptionSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([ApplicationNameSchema, t.Unknown()])),
  },
  { title: 'UpdateApplicationRequest' },
)

export const UpdateLaunchConfigurationRequestSchema = t.Object(
  {
    bootMode: t.Optional(t.Intersect([BootModeSchema, t.Unknown()])),
    copyPrivateIp: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    copyTags: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    enableMapAutoTagging: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    launchDisposition: t.Optional(t.Intersect([LaunchDispositionSchema, t.Unknown()])),
    licensing: t.Optional(t.Intersect([LicensingSchema, t.Unknown()])),
    mapAutoTaggingMpeID: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([SmallBoundedStringSchema, t.Unknown()])),
    postLaunchActions: t.Optional(PostLaunchActionsSchema),
    sourceServerID: t.Intersect([SourceServerIDSchema, t.Unknown()]),
    targetInstanceTypeRightSizingMethod: t.Optional(
      t.Intersect([TargetInstanceTypeRightSizingMethodSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateLaunchConfigurationRequest' },
)

export const UpdateLaunchConfigurationTemplateRequestSchema = t.Object(
  {
    associatePublicIpAddress: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    bootMode: t.Optional(t.Intersect([BootModeSchema, t.Unknown()])),
    copyPrivateIp: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    copyTags: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    enableMapAutoTagging: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    largeVolumeConf: t.Optional(t.Intersect([LaunchTemplateDiskConfSchema, t.Unknown()])),
    launchConfigurationTemplateID: t.Intersect([LaunchConfigurationTemplateIDSchema, t.Unknown()]),
    launchDisposition: t.Optional(t.Intersect([LaunchDispositionSchema, t.Unknown()])),
    licensing: t.Optional(LicensingSchema),
    mapAutoTaggingMpeID: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
    postLaunchActions: t.Optional(t.Intersect([PostLaunchActionsSchema, t.Unknown()])),
    smallVolumeConf: t.Optional(t.Intersect([LaunchTemplateDiskConfSchema, t.Unknown()])),
    smallVolumeMaxSize: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    targetInstanceTypeRightSizingMethod: t.Optional(
      t.Intersect([TargetInstanceTypeRightSizingMethodSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateLaunchConfigurationTemplateRequest' },
)

export const UpdateReplicationConfigurationRequestSchema = t.Object(
  {
    associateDefaultSecurityGroup: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    bandwidthThrottling: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    createPublicIP: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    dataPlaneRouting: t.Optional(
      t.Intersect([ReplicationConfigurationDataPlaneRoutingSchema, t.Unknown()]),
    ),
    defaultLargeStagingDiskType: t.Optional(
      t.Intersect([ReplicationConfigurationDefaultLargeStagingDiskTypeSchema, t.Unknown()]),
    ),
    ebsEncryption: t.Optional(
      t.Intersect([ReplicationConfigurationEbsEncryptionSchema, t.Unknown()]),
    ),
    ebsEncryptionKeyArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([SmallBoundedStringSchema, t.Unknown()])),
    replicatedDisks: t.Optional(
      t.Intersect([ReplicationConfigurationReplicatedDisksSchema, t.Unknown()]),
    ),
    replicationServerInstanceType: t.Optional(t.Intersect([EC2InstanceTypeSchema, t.Unknown()])),
    replicationServersSecurityGroupsIDs: t.Optional(
      t.Intersect([ReplicationServersSecurityGroupsIDsSchema, t.Unknown()]),
    ),
    sourceServerID: t.Intersect([SourceServerIDSchema, t.Unknown()]),
    stagingAreaSubnetId: t.Optional(t.Intersect([SubnetIDSchema, t.Unknown()])),
    stagingAreaTags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
    useDedicatedReplicationServer: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'UpdateReplicationConfigurationRequest' },
)

export const UpdateReplicationConfigurationTemplateRequestSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    associateDefaultSecurityGroup: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    bandwidthThrottling: t.Optional(t.Intersect([PositiveIntegerSchema, t.Unknown()])),
    createPublicIP: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    dataPlaneRouting: t.Optional(
      t.Intersect([ReplicationConfigurationDataPlaneRoutingSchema, t.Unknown()]),
    ),
    defaultLargeStagingDiskType: t.Optional(
      t.Intersect([ReplicationConfigurationDefaultLargeStagingDiskTypeSchema, t.Unknown()]),
    ),
    ebsEncryption: t.Optional(
      t.Intersect([ReplicationConfigurationEbsEncryptionSchema, t.Unknown()]),
    ),
    ebsEncryptionKeyArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
    replicationConfigurationTemplateID: t.Intersect([
      ReplicationConfigurationTemplateIDSchema,
      t.Unknown(),
    ]),
    replicationServerInstanceType: t.Optional(t.Intersect([EC2InstanceTypeSchema, t.Unknown()])),
    replicationServersSecurityGroupsIDs: t.Optional(
      t.Intersect([ReplicationServersSecurityGroupsIDsSchema, t.Unknown()]),
    ),
    stagingAreaSubnetId: t.Optional(t.Intersect([SubnetIDSchema, t.Unknown()])),
    stagingAreaTags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
    useDedicatedReplicationServer: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'UpdateReplicationConfigurationTemplateRequest' },
)

export const UpdateSourceServerReplicationTypeRequestSchema = t.Object(
  {
    replicationType: t.Intersect([ReplicationTypeSchema, t.Unknown()]),
    sourceServerID: t.Intersect([SourceServerIDSchema, t.Unknown()]),
  },
  { title: 'UpdateSourceServerReplicationTypeRequest' },
)

export const UpdateWaveRequestSchema = t.Object(
  {
    description: t.Optional(t.Intersect([WaveDescriptionSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([WaveNameSchema, t.Unknown()])),
    waveID: t.Intersect([WaveIDSchema, t.Unknown()]),
  },
  { title: 'UpdateWaveRequest' },
)
