import { t } from 'elysia'

export const CancellationStatusSchema = t.UnionEnum(['CANCELLING', 'CANCELLED'], {
  default: undefined,
})

export const JobArnSchema = t.String({
  pattern: '^arn:aws[a-z\\-]*:braket:[a-z0-9\\-]*:[0-9]{12}:job/.*$',
})

export const CancelJobResponseSchema = t.Object({
  cancellationStatus: t.Intersect([CancellationStatusSchema, t.Unknown()]),
  jobArn: t.Intersect([JobArnSchema, t.Unknown()]),
})

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const InternalServiceExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const QuantumTaskArnSchema = t.String({ minLength: 1, maxLength: 256 })

export const CancelQuantumTaskResponseSchema = t.Object({
  cancellationStatus: t.Intersect([CancellationStatusSchema, t.Unknown()]),
  quantumTaskArn: t.Intersect([QuantumTaskArnSchema, t.Unknown()]),
})

export const CreateJobResponseSchema = t.Object({
  jobArn: t.Intersect([JobArnSchema, t.Unknown()]),
})

export const UriSchema = t.String({
  pattern: '\\d{10,14}\\.dkr\\.ecr.[a-z0-9-]+\\.amazonaws\\.com\\/.+(@sha256)?:.+',
  minLength: 1,
  maxLength: 255,
})

export const ContainerImageSchema = t.Object(
  { uri: t.Intersect([UriSchema, t.Unknown()]) },
  { description: 'The container image used to create an Amazon Braket job.' },
)

export const CompressionTypeSchema = t.UnionEnum(['NONE', 'GZIP'], { default: undefined })

export const StringSchema = t.String()

export const S3PathSchema = t.String({
  pattern: '^(https|s3)://([^/]+)/?(.*)$',
  minLength: 0,
  maxLength: 1024,
})

export const ScriptModeConfigSchema = t.Object(
  {
    compressionType: t.Optional(t.Intersect([CompressionTypeSchema, t.Unknown()])),
    entryPoint: t.Intersect([StringSchema, t.Unknown()]),
    s3Uri: t.Intersect([S3PathSchema, t.Unknown()]),
  },
  {
    description:
      'Contains information about the Python scripts used for entry and by an Amazon Braket job.',
  },
)

export const String4096Schema = t.String({ minLength: 1, maxLength: 4096 })

export const String256Schema = t.String({ minLength: 1, maxLength: 256 })

export const HyperParametersValueStringSchema = t.String({ minLength: 1, maxLength: 2500 })

export const InputFileConfigChannelNameStringSchema = t.String({
  pattern: '^[A-Za-z0-9\\.\\-_]+$',
  minLength: 1,
  maxLength: 64,
})

export const S3DataSourceSchema = t.Object(
  { s3Uri: t.Intersect([S3PathSchema, t.Unknown()]) },
  { description: 'Information about the data stored in Amazon S3 used by the Amazon Braket job.' },
)

export const DataSourceSchema = t.Object(
  { s3DataSource: t.Intersect([S3DataSourceSchema, t.Unknown()]) },
  { description: 'Information about the source of the data used by the Amazon Braket job.' },
)

export const InputFileConfigSchema = t.Object(
  {
    channelName: t.Intersect([InputFileConfigChannelNameStringSchema, t.Unknown()]),
    contentType: t.Optional(t.Intersect([String256Schema, t.Unknown()])),
    dataSource: t.Intersect([DataSourceSchema, t.Unknown()]),
  },
  {
    description:
      'A list of parameters that specify the input channels, type of input data, and where it is located.',
  },
)

export const InstanceConfigInstanceCountIntegerSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
})

export const InstanceTypeSchema = t.UnionEnum(
  [
    'ml.m4.xlarge',
    'ml.m4.2xlarge',
    'ml.m4.4xlarge',
    'ml.m4.10xlarge',
    'ml.m4.16xlarge',
    'ml.g4dn.xlarge',
    'ml.g4dn.2xlarge',
    'ml.g4dn.4xlarge',
    'ml.g4dn.8xlarge',
    'ml.g4dn.12xlarge',
    'ml.g4dn.16xlarge',
    'ml.m5.large',
    'ml.m5.xlarge',
    'ml.m5.2xlarge',
    'ml.m5.4xlarge',
    'ml.m5.12xlarge',
    'ml.m5.24xlarge',
    'ml.c4.xlarge',
    'ml.c4.2xlarge',
    'ml.c4.4xlarge',
    'ml.c4.8xlarge',
    'ml.p2.xlarge',
    'ml.p2.8xlarge',
    'ml.p2.16xlarge',
    'ml.p3.2xlarge',
    'ml.p3.8xlarge',
    'ml.p3.16xlarge',
    'ml.p3dn.24xlarge',
    'ml.p4d.24xlarge',
    'ml.c5.xlarge',
    'ml.c5.2xlarge',
    'ml.c5.4xlarge',
    'ml.c5.9xlarge',
    'ml.c5.18xlarge',
    'ml.c5n.xlarge',
    'ml.c5n.2xlarge',
    'ml.c5n.4xlarge',
    'ml.c5n.9xlarge',
    'ml.c5n.18xlarge',
  ],
  { default: undefined },
)

export const InstanceConfigVolumeSizeInGbIntegerSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
})

export const String2048Schema = t.String({ minLength: 1, maxLength: 2048 })

export const JobStoppingConditionMaxRuntimeInSecondsIntegerSchema = t.Integer({
  minimum: 1,
  maximum: 432000,
})

export const DeviceRetiredExceptionSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const CreateQuantumTaskResponseSchema = t.Object({
  quantumTaskArn: t.Intersect([QuantumTaskArnSchema, t.Unknown()]),
})

export const DeviceOfflineExceptionSchema = t.Unknown()

export const DeviceArnSchema = t.String({ minLength: 1, maxLength: 256 })

export const JsonValueSchema = t.String()

export const DeviceStatusSchema = t.UnionEnum(['ONLINE', 'OFFLINE', 'RETIRED'], {
  default: undefined,
})

export const DeviceTypeSchema = t.UnionEnum(['QPU', 'SIMULATOR'], { default: undefined })

export const GetDeviceResponseSchema = t.Object({
  deviceArn: t.Intersect([DeviceArnSchema, t.Unknown()]),
  deviceCapabilities: t.Intersect([JsonValueSchema, t.Unknown()]),
  deviceName: t.Intersect([StringSchema, t.Unknown()]),
  deviceStatus: t.Intersect([DeviceStatusSchema, t.Unknown()]),
  deviceType: t.Intersect([DeviceTypeSchema, t.Unknown()]),
  providerName: t.Intersect([StringSchema, t.Unknown()]),
})

export const AlgorithmSpecificationSchema = t.Object(
  {
    containerImage: t.Optional(t.Intersect([ContainerImageSchema, t.Unknown()])),
    scriptModeConfig: t.Optional(t.Intersect([ScriptModeConfigSchema, t.Unknown()])),
  },
  {
    description:
      'Defines the Amazon Braket job to be created. Specifies the container image the job uses and the paths to the Python scripts used for entry and training.',
  },
)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const JobCheckpointConfigSchema = t.Object(
  {
    localPath: t.Optional(t.Intersect([String4096Schema, t.Unknown()])),
    s3Uri: t.Intersect([S3PathSchema, t.Unknown()]),
  },
  { description: 'Contains information about the output locations for job checkpoint data.' },
)

export const SyntheticTimestampDateTimeSchema = t.Date()

export const DeviceConfigSchema = t.Object(
  { device: t.Intersect([String256Schema, t.Unknown()]) },
  {
    description:
      'Configures the quantum processing units (QPUs) or simulator used to create and run an Amazon Braket job.',
  },
)

export const JobEventTypeSchema = t.UnionEnum(
  [
    'WAITING_FOR_PRIORITY',
    'QUEUED_FOR_EXECUTION',
    'STARTING_INSTANCE',
    'DOWNLOADING_DATA',
    'RUNNING',
    'DEPRIORITIZED_DUE_TO_INACTIVITY',
    'UPLOADING_RESULTS',
    'COMPLETED',
    'FAILED',
    'MAX_RUNTIME_EXCEEDED',
    'CANCELLED',
  ],
  { default: undefined },
)

export const JobEventDetailsMessageStringSchema = t.String({ minLength: 0, maxLength: 2500 })

export const JobEventDetailsSchema = t.Object(
  {
    eventType: t.Optional(t.Intersect([JobEventTypeSchema, t.Unknown()])),
    message: t.Optional(t.Intersect([JobEventDetailsMessageStringSchema, t.Unknown()])),
    timeOfEvent: t.Optional(t.Intersect([SyntheticTimestampDateTimeSchema, t.Unknown()])),
  },
  {
    description:
      'Details about the type and time events occurred related to the Amazon Braket job.',
  },
)

export const JobEventsSchema = t.Array(JobEventDetailsSchema, { minItems: 0, maxItems: 20 })

export const String1024Schema = t.String({ minLength: 1, maxLength: 1024 })

export const HyperParametersSchema = t.Record(t.String(), HyperParametersValueStringSchema, {
  minProperties: 0,
  maxProperties: 100,
})

export const InputConfigListSchema = t.Array(InputFileConfigSchema)

export const InstanceConfigSchema = t.Object(
  {
    instanceCount: t.Optional(t.Intersect([InstanceConfigInstanceCountIntegerSchema, t.Unknown()])),
    instanceType: t.Intersect([InstanceTypeSchema, t.Unknown()]),
    volumeSizeInGb: t.Intersect([InstanceConfigVolumeSizeInGbIntegerSchema, t.Unknown()]),
  },
  {
    description:
      'Configures the resource instances to use while running the Amazon Braket hybrid job on Amazon Braket.',
  },
)

export const GetJobResponseJobNameStringSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,50}$',
  minLength: 1,
  maxLength: 50,
})

export const JobOutputDataConfigSchema = t.Object(
  {
    kmsKeyId: t.Optional(t.Intersect([String2048Schema, t.Unknown()])),
    s3Path: t.Intersect([S3PathSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies the path to the S3 location where you want to store job artifacts and the encryption key used to store them.',
  },
)

export const RoleArnSchema = t.String({
  pattern: '^arn:aws[a-z\\-]*:iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+$',
})

export const JobPrimaryStatusSchema = t.UnionEnum(
  ['QUEUED', 'RUNNING', 'COMPLETED', 'FAILED', 'CANCELLING', 'CANCELLED'],
  { default: undefined },
)

export const JobStoppingConditionSchema = t.Object(
  {
    maxRuntimeInSeconds: t.Optional(
      t.Intersect([JobStoppingConditionMaxRuntimeInSecondsIntegerSchema, t.Unknown()]),
    ),
  },
  { description: 'Specifies limits for how long an Amazon Braket job can run. ' },
)

export const TagsMapSchema = t.Record(t.String(), StringSchema)

export const GetJobResponseSchema = t.Object({
  algorithmSpecification: t.Intersect([AlgorithmSpecificationSchema, t.Unknown()]),
  billableDuration: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  checkpointConfig: t.Optional(t.Intersect([JobCheckpointConfigSchema, t.Unknown()])),
  createdAt: t.Intersect([SyntheticTimestampDateTimeSchema, t.Unknown()]),
  deviceConfig: t.Optional(t.Intersect([DeviceConfigSchema, t.Unknown()])),
  endedAt: t.Optional(t.Intersect([SyntheticTimestampDateTimeSchema, t.Unknown()])),
  events: t.Optional(t.Intersect([JobEventsSchema, t.Unknown()])),
  failureReason: t.Optional(t.Intersect([String1024Schema, t.Unknown()])),
  hyperParameters: t.Optional(t.Intersect([HyperParametersSchema, t.Unknown()])),
  inputDataConfig: t.Optional(t.Intersect([InputConfigListSchema, t.Unknown()])),
  instanceConfig: t.Intersect([InstanceConfigSchema, t.Unknown()]),
  jobArn: t.Intersect([JobArnSchema, t.Unknown()]),
  jobName: t.Intersect([GetJobResponseJobNameStringSchema, t.Unknown()]),
  outputDataConfig: t.Intersect([JobOutputDataConfigSchema, t.Unknown()]),
  roleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
  startedAt: t.Optional(t.Intersect([SyntheticTimestampDateTimeSchema, t.Unknown()])),
  status: t.Intersect([JobPrimaryStatusSchema, t.Unknown()]),
  stoppingCondition: t.Optional(t.Intersect([JobStoppingConditionSchema, t.Unknown()])),
  tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
})

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const QuantumTaskStatusSchema = t.UnionEnum(
  ['CREATED', 'QUEUED', 'RUNNING', 'COMPLETED', 'FAILED', 'CANCELLING', 'CANCELLED'],
  { default: undefined },
)

export const GetQuantumTaskResponseSchema = t.Object({
  createdAt: t.Intersect([SyntheticTimestampDateTimeSchema, t.Unknown()]),
  deviceArn: t.Intersect([DeviceArnSchema, t.Unknown()]),
  deviceParameters: t.Intersect([JsonValueSchema, t.Unknown()]),
  endedAt: t.Optional(t.Intersect([SyntheticTimestampDateTimeSchema, t.Unknown()])),
  failureReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  jobArn: t.Optional(t.Intersect([JobArnSchema, t.Unknown()])),
  outputS3Bucket: t.Intersect([StringSchema, t.Unknown()]),
  outputS3Directory: t.Intersect([StringSchema, t.Unknown()]),
  quantumTaskArn: t.Intersect([QuantumTaskArnSchema, t.Unknown()]),
  shots: t.Intersect([LongSchema, t.Unknown()]),
  status: t.Intersect([QuantumTaskStatusSchema, t.Unknown()]),
  tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
})

export const DeviceSummarySchema = t.Object(
  {
    deviceArn: t.Intersect([DeviceArnSchema, t.Unknown()]),
    deviceName: t.Intersect([StringSchema, t.Unknown()]),
    deviceStatus: t.Intersect([DeviceStatusSchema, t.Unknown()]),
    deviceType: t.Intersect([DeviceTypeSchema, t.Unknown()]),
    providerName: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Includes information about the device.' },
)

export const DeviceSummaryListSchema = t.Array(DeviceSummarySchema)

export const SearchDevicesResponseSchema = t.Object({
  devices: t.Intersect([DeviceSummaryListSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const SearchDevicesFilterNameStringSchema = t.String({ minLength: 1, maxLength: 64 })

export const SearchDevicesFilterValuesListSchema = t.Array(String256Schema, {
  minItems: 1,
  maxItems: 10,
})

export const SearchDevicesFilterSchema = t.Object(
  {
    name: t.Intersect([SearchDevicesFilterNameStringSchema, t.Unknown()]),
    values: t.Intersect([SearchDevicesFilterValuesListSchema, t.Unknown()]),
  },
  { description: 'The filter to use for searching devices.' },
)

export const JobSummarySchema = t.Object(
  {
    createdAt: t.Intersect([SyntheticTimestampDateTimeSchema, t.Unknown()]),
    device: t.Intersect([String256Schema, t.Unknown()]),
    endedAt: t.Optional(t.Intersect([SyntheticTimestampDateTimeSchema, t.Unknown()])),
    jobArn: t.Intersect([JobArnSchema, t.Unknown()]),
    jobName: t.Intersect([StringSchema, t.Unknown()]),
    startedAt: t.Optional(t.Intersect([SyntheticTimestampDateTimeSchema, t.Unknown()])),
    status: t.Intersect([JobPrimaryStatusSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  },
  { description: 'Provides summary information about an Amazon Braket job.' },
)

export const JobSummaryListSchema = t.Array(JobSummarySchema)

export const SearchJobsResponseSchema = t.Object({
  jobs: t.Intersect([JobSummaryListSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const String64Schema = t.String({ minLength: 1, maxLength: 64 })

export const SearchJobsFilterOperatorSchema = t.UnionEnum(
  ['LT', 'LTE', 'EQUAL', 'GT', 'GTE', 'BETWEEN', 'CONTAINS'],
  { default: undefined },
)

export const SearchJobsFilterValuesListSchema = t.Array(String256Schema, {
  minItems: 1,
  maxItems: 10,
})

export const SearchJobsFilterSchema = t.Object(
  {
    name: t.Intersect([String64Schema, t.Unknown()]),
    operator: t.Intersect([SearchJobsFilterOperatorSchema, t.Unknown()]),
    values: t.Intersect([SearchJobsFilterValuesListSchema, t.Unknown()]),
  },
  { description: 'A filter used to search for Amazon Braket jobs.' },
)

export const QuantumTaskSummarySchema = t.Object(
  {
    createdAt: t.Intersect([SyntheticTimestampDateTimeSchema, t.Unknown()]),
    deviceArn: t.Intersect([DeviceArnSchema, t.Unknown()]),
    endedAt: t.Optional(t.Intersect([SyntheticTimestampDateTimeSchema, t.Unknown()])),
    outputS3Bucket: t.Intersect([StringSchema, t.Unknown()]),
    outputS3Directory: t.Intersect([StringSchema, t.Unknown()]),
    quantumTaskArn: t.Intersect([QuantumTaskArnSchema, t.Unknown()]),
    shots: t.Intersect([LongSchema, t.Unknown()]),
    status: t.Intersect([QuantumTaskStatusSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  },
  { description: 'Includes information about a quantum task.' },
)

export const QuantumTaskSummaryListSchema = t.Array(QuantumTaskSummarySchema)

export const SearchQuantumTasksResponseSchema = t.Object({
  nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  quantumTasks: t.Intersect([QuantumTaskSummaryListSchema, t.Unknown()]),
})

export const SearchQuantumTasksFilterOperatorSchema = t.UnionEnum(
  ['LT', 'LTE', 'EQUAL', 'GT', 'GTE', 'BETWEEN'],
  { default: undefined },
)

export const SearchQuantumTasksFilterValuesListSchema = t.Array(String256Schema, {
  minItems: 1,
  maxItems: 10,
})

export const SearchQuantumTasksFilterSchema = t.Object(
  {
    name: t.Intersect([String64Schema, t.Unknown()]),
    operator: t.Intersect([SearchQuantumTasksFilterOperatorSchema, t.Unknown()]),
    values: t.Intersect([SearchQuantumTasksFilterValuesListSchema, t.Unknown()]),
  },
  { description: 'A filter to use to search for tasks.' },
)

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const CancelJobRequestSchema = t.Object({}, { title: 'CancelJobRequest' })

export const CancelQuantumTaskRequestSchema = t.Object(
  { clientToken: t.Intersect([String64Schema, t.Unknown()]) },
  { title: 'CancelQuantumTaskRequest' },
)

export const CreateJobRequestInputDataConfigListSchema = t.Array(InputFileConfigSchema, {
  minItems: 0,
  maxItems: 20,
})

export const CreateJobRequestJobNameStringSchema = t.String({
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,50}$',
  minLength: 1,
  maxLength: 50,
})

export const CreateJobRequestSchema = t.Object(
  {
    algorithmSpecification: t.Intersect([AlgorithmSpecificationSchema, t.Unknown()]),
    checkpointConfig: t.Optional(t.Intersect([JobCheckpointConfigSchema, t.Unknown()])),
    clientToken: t.Intersect([String64Schema, t.Unknown()]),
    deviceConfig: t.Intersect([DeviceConfigSchema, t.Unknown()]),
    hyperParameters: t.Optional(t.Intersect([HyperParametersSchema, t.Unknown()])),
    inputDataConfig: t.Optional(
      t.Intersect([CreateJobRequestInputDataConfigListSchema, t.Unknown()]),
    ),
    instanceConfig: t.Intersect([InstanceConfigSchema, t.Unknown()]),
    jobName: t.Intersect([CreateJobRequestJobNameStringSchema, t.Unknown()]),
    outputDataConfig: t.Intersect([JobOutputDataConfigSchema, t.Unknown()]),
    roleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    stoppingCondition: t.Optional(t.Intersect([JobStoppingConditionSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  },
  { title: 'CreateJobRequest' },
)

export const CreateQuantumTaskRequestDeviceParametersStringSchema = t.String({
  minLength: 1,
  maxLength: 48000,
})

export const JobTokenSchema = t.String({ minLength: 1, maxLength: 128 })

export const CreateQuantumTaskRequestOutputS3BucketStringSchema = t.String({
  minLength: 3,
  maxLength: 63,
})

export const CreateQuantumTaskRequestOutputS3KeyPrefixStringSchema = t.String({
  minLength: 1,
  maxLength: 1024,
})

export const CreateQuantumTaskRequestShotsLongSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
})

export const CreateQuantumTaskRequestSchema = t.Object(
  {
    action: t.Intersect([JsonValueSchema, t.Unknown()]),
    clientToken: t.Intersect([String64Schema, t.Unknown()]),
    deviceArn: t.Intersect([DeviceArnSchema, t.Unknown()]),
    deviceParameters: t.Optional(
      t.Intersect([CreateQuantumTaskRequestDeviceParametersStringSchema, t.Unknown()]),
    ),
    jobToken: t.Optional(t.Intersect([JobTokenSchema, t.Unknown()])),
    outputS3Bucket: t.Intersect([CreateQuantumTaskRequestOutputS3BucketStringSchema, t.Unknown()]),
    outputS3KeyPrefix: t.Intersect([
      CreateQuantumTaskRequestOutputS3KeyPrefixStringSchema,
      t.Unknown(),
    ]),
    shots: t.Intersect([CreateQuantumTaskRequestShotsLongSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  },
  { title: 'CreateQuantumTaskRequest' },
)

export const GetDeviceRequestSchema = t.Object({}, { title: 'GetDeviceRequest' })

export const GetJobRequestSchema = t.Object({}, { title: 'GetJobRequest' })

export const GetQuantumTaskRequestSchema = t.Object({}, { title: 'GetQuantumTaskRequest' })

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const SearchDevicesRequestFiltersListSchema = t.Array(SearchDevicesFilterSchema, {
  minItems: 0,
  maxItems: 10,
})

export const SearchDevicesRequestMaxResultsIntegerSchema = t.Integer({ minimum: 1, maximum: 100 })

export const SearchDevicesRequestSchema = t.Object(
  {
    filters: t.Intersect([SearchDevicesRequestFiltersListSchema, t.Unknown()]),
    maxResults: t.Optional(t.Intersect([SearchDevicesRequestMaxResultsIntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'SearchDevicesRequest' },
)

export const SearchJobsRequestFiltersListSchema = t.Array(SearchJobsFilterSchema, {
  minItems: 0,
  maxItems: 10,
})

export const SearchJobsRequestMaxResultsIntegerSchema = t.Integer({ minimum: 1, maximum: 100 })

export const SearchJobsRequestSchema = t.Object(
  {
    filters: t.Intersect([SearchJobsRequestFiltersListSchema, t.Unknown()]),
    maxResults: t.Optional(t.Intersect([SearchJobsRequestMaxResultsIntegerSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'SearchJobsRequest' },
)

export const SearchQuantumTasksRequestFiltersListSchema = t.Array(SearchQuantumTasksFilterSchema, {
  minItems: 0,
  maxItems: 10,
})

export const SearchQuantumTasksRequestMaxResultsIntegerSchema = t.Integer({
  minimum: 1,
  maximum: 100,
})

export const SearchQuantumTasksRequestSchema = t.Object(
  {
    filters: t.Intersect([SearchQuantumTasksRequestFiltersListSchema, t.Unknown()]),
    maxResults: t.Optional(
      t.Intersect([SearchQuantumTasksRequestMaxResultsIntegerSchema, t.Unknown()]),
    ),
    nextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'SearchQuantumTasksRequest' },
)

export const TagKeysSchema = t.Array(StringSchema)

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagsMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })
