import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CancellationStatusSchema = type("'CANCELLING' | 'CANCELLED'")

export type CancellationStatus = typeof CancellationStatusSchema.infer

export const JobArnSchema = type('string').and(
  /^arn:aws[a-z\-]*:braket:[a-z0-9\-]*:[0-9]{12}:job\/.*$/,
)

export type JobArn = typeof JobArnSchema.infer

export const CancelJobResponseSchema = type({
  cancellationStatus: type(CancellationStatusSchema).and(
    type('unknown').describe('The status of the job cancellation request.'),
  ),
  jobArn: type(JobArnSchema).and(type('unknown').describe('The ARN of the Amazon Braket job.')),
})

export type CancelJobResponse = typeof CancelJobResponseSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const InternalServiceExceptionSchema = type('unknown')

export type InternalServiceException = typeof InternalServiceExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const QuantumTaskArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type QuantumTaskArn = typeof QuantumTaskArnSchema.infer

export const CancelQuantumTaskResponseSchema = type({
  cancellationStatus: type(CancellationStatusSchema).and(
    type('unknown').describe('The status of the cancellation request.'),
  ),
  quantumTaskArn: type(QuantumTaskArnSchema).and(type('unknown').describe('The ARN of the task.')),
})

export type CancelQuantumTaskResponse = typeof CancelQuantumTaskResponseSchema.infer

export const CreateJobResponseSchema = type({
  jobArn: type(JobArnSchema).and(
    type('unknown').describe('The ARN of the Amazon Braket job created.'),
  ),
})

export type CreateJobResponse = typeof CreateJobResponseSchema.infer

export const UriSchema = type('string')
  .and(/\d{10,14}\.dkr\.ecr.[a-z0-9-]+\.amazonaws\.com\/.+(@sha256)?:.+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type Uri = typeof UriSchema.infer

export const ContainerImageSchema = type({
  uri: type(UriSchema).and(type('unknown').describe('The URI locating the container image.')),
}).describe('The container image used to create an Amazon Braket job.')

export type ContainerImage = typeof ContainerImageSchema.infer

export const CompressionTypeSchema = type("'NONE' | 'GZIP'")

export type CompressionType = typeof CompressionTypeSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const S3PathSchema = type('string')
  .and(/^(https|s3):\/\/([^\/]+)\/?(.*)$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3Path = typeof S3PathSchema.infer

export const ScriptModeConfigSchema = type({
  'compressionType?': type(CompressionTypeSchema).and(
    type('unknown').describe(
      'The type of compression used by the Python scripts for an Amazon Braket job.',
    ),
  ),
  entryPoint: type(StringSchema).and(
    type('unknown').describe(
      'The path to the Python script that serves as the entry point for an Amazon Braket job.',
    ),
  ),
  s3Uri: type(S3PathSchema).and(
    type('unknown').describe(
      'The URI that specifies the S3 path to the Python script module that contains the training script used by an Amazon Braket job.',
    ),
  ),
}).describe(
  'Contains information about the Python scripts used for entry and by an Amazon Braket job.',
)

export type ScriptModeConfig = typeof ScriptModeConfigSchema.infer

export const String4096Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type String4096 = typeof String4096Schema.infer

export const String256Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type String256 = typeof String256Schema.infer

export const HyperParametersValueStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2500 || ctx.mustBe('at most 2500 characters'))

export type HyperParametersValueString = typeof HyperParametersValueStringSchema.infer

export const InputFileConfigChannelNameStringSchema = type('string')
  .and(/^[A-Za-z0-9\.\-_]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type InputFileConfigChannelNameString = typeof InputFileConfigChannelNameStringSchema.infer

export const S3DataSourceSchema = type({
  s3Uri: type(S3PathSchema).and(
    type('unknown').describe(
      'Depending on the value specified for the <code>S3DataType</code>, identifies either a key name prefix or a manifest that locates the S3 data source.',
    ),
  ),
}).describe('Information about the data stored in Amazon S3 used by the Amazon Braket job.')

export type S3DataSource = typeof S3DataSourceSchema.infer

export const DataSourceSchema = type({
  s3DataSource: type(S3DataSourceSchema).and(
    type('unknown').describe(
      'Information about the data stored in Amazon S3 used by the Amazon Braket job.',
    ),
  ),
}).describe('Information about the source of the data used by the Amazon Braket job.')

export type DataSource = typeof DataSourceSchema.infer

export const InputFileConfigSchema = type({
  channelName: type(InputFileConfigChannelNameStringSchema).and(
    type('unknown').describe('A named input source that an Amazon Braket job can consume.'),
  ),
  'contentType?': type(String256Schema).and(type('unknown').describe('The MIME type of the data.')),
  dataSource: type(DataSourceSchema).and(
    type('unknown').describe('The location of the channel data.'),
  ),
}).describe(
  'A list of parameters that specify the input channels, type of input data, and where it is located.',
)

export type InputFileConfig = typeof InputFileConfigSchema.infer

export const InstanceConfigInstanceCountIntegerSchema = type('number.integer >= 1')

export type InstanceConfigInstanceCountInteger =
  typeof InstanceConfigInstanceCountIntegerSchema.infer

export const InstanceTypeSchema = type.enumerated(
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
)

export type InstanceType = typeof InstanceTypeSchema.infer

export const InstanceConfigVolumeSizeInGbIntegerSchema = type('number.integer >= 1')

export type InstanceConfigVolumeSizeInGbInteger =
  typeof InstanceConfigVolumeSizeInGbIntegerSchema.infer

export const String2048Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type String2048 = typeof String2048Schema.infer

export const JobStoppingConditionMaxRuntimeInSecondsIntegerSchema = type(
  'number.integer >= 1 & number.integer <= 432000',
)

export type JobStoppingConditionMaxRuntimeInSecondsInteger =
  typeof JobStoppingConditionMaxRuntimeInSecondsIntegerSchema.infer

export const DeviceRetiredExceptionSchema = type('unknown')

export type DeviceRetiredException = typeof DeviceRetiredExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const CreateQuantumTaskResponseSchema = type({
  quantumTaskArn: type(QuantumTaskArnSchema).and(
    type('unknown').describe('The ARN of the task created by the request.'),
  ),
})

export type CreateQuantumTaskResponse = typeof CreateQuantumTaskResponseSchema.infer

export const DeviceOfflineExceptionSchema = type('unknown')

export type DeviceOfflineException = typeof DeviceOfflineExceptionSchema.infer

export const DeviceArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DeviceArn = typeof DeviceArnSchema.infer

export const JsonValueSchema = type('string')

export type JsonValue = typeof JsonValueSchema.infer

export const DeviceStatusSchema = type("'ONLINE' | 'OFFLINE' | 'RETIRED'")

export type DeviceStatus = typeof DeviceStatusSchema.infer

export const DeviceTypeSchema = type("'QPU' | 'SIMULATOR'")

export type DeviceType = typeof DeviceTypeSchema.infer

export const GetDeviceResponseSchema = type({
  deviceArn: type(DeviceArnSchema).and(type('unknown').describe('The ARN of the device.')),
  deviceCapabilities: type(JsonValueSchema).and(
    type('unknown').describe('Details about the capabilities of the device.'),
  ),
  deviceName: type(StringSchema).and(type('unknown').describe('The name of the device.')),
  deviceStatus: type(DeviceStatusSchema).and(type('unknown').describe('The status of the device.')),
  deviceType: type(DeviceTypeSchema).and(type('unknown').describe('The type of the device.')),
  providerName: type(StringSchema).and(
    type('unknown').describe('The name of the partner company for the device.'),
  ),
})

export type GetDeviceResponse = typeof GetDeviceResponseSchema.infer

export const AlgorithmSpecificationSchema = type({
  'containerImage?': type(ContainerImageSchema).and(
    type('unknown').describe('The container image used to create an Amazon Braket job.'),
  ),
  'scriptModeConfig?': type(ScriptModeConfigSchema).and(
    type('unknown').describe(
      'Configures the paths to the Python scripts used for entry and training.',
    ),
  ),
}).describe(
  'Defines the Amazon Braket job to be created. Specifies the container image the job uses and the paths to the Python scripts used for entry and training.',
)

export type AlgorithmSpecification = typeof AlgorithmSpecificationSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const JobCheckpointConfigSchema = type({
  'localPath?': type(String4096Schema).and(
    type('unknown').describe(
      '(Optional) The local directory where checkpoints are written. The default directory is <code>/opt/braket/checkpoints/</code>.',
    ),
  ),
  s3Uri: type(S3PathSchema).and(
    type('unknown').describe(
      'Identifies the S3 path where you want Amazon Braket to store checkpoints. For example, <code>s3://bucket-name/key-name-prefix</code>.',
    ),
  ),
}).describe('Contains information about the output locations for job checkpoint data.')

export type JobCheckpointConfig = typeof JobCheckpointConfigSchema.infer

export const SyntheticTimestampDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type SyntheticTimestampDateTime = typeof SyntheticTimestampDateTimeSchema.infer

export const DeviceConfigSchema = type({
  device: type(String256Schema).and(
    type('unknown').describe(
      'The primary quantum processing unit (QPU) or simulator used to create and run an Amazon Braket job.',
    ),
  ),
}).describe(
  'Configures the quantum processing units (QPUs) or simulator used to create and run an Amazon Braket job.',
)

export type DeviceConfig = typeof DeviceConfigSchema.infer

export const JobEventTypeSchema = type(
  "'WAITING_FOR_PRIORITY' | 'QUEUED_FOR_EXECUTION' | 'STARTING_INSTANCE' | 'DOWNLOADING_DATA' | 'RUNNING' | 'DEPRIORITIZED_DUE_TO_INACTIVITY' | 'UPLOADING_RESULTS' | 'COMPLETED' | 'FAILED' | 'MAX_RUNTIME_EXCEEDED' | 'CANCELLED'",
)

export type JobEventType = typeof JobEventTypeSchema.infer

export const JobEventDetailsMessageStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2500 || ctx.mustBe('at most 2500 characters'))

export type JobEventDetailsMessageString = typeof JobEventDetailsMessageStringSchema.infer

export const JobEventDetailsSchema = type({
  'eventType?': type(JobEventTypeSchema).and(
    type('unknown').describe('The type of event that occurred related to the Amazon Braket job.'),
  ),
  'message?': type(JobEventDetailsMessageStringSchema).and(
    type('unknown').describe(
      'A message describing the event that occurred related to the Amazon Braket job.',
    ),
  ),
  'timeOfEvent?': type(SyntheticTimestampDateTimeSchema).and(
    type('unknown').describe('TThe type of event that occurred related to the Amazon Braket job.'),
  ),
}).describe('Details about the type and time events occurred related to the Amazon Braket job.')

export type JobEventDetails = typeof JobEventDetailsSchema.infer

export const JobEventsSchema = type(type(JobEventDetailsSchema).array()).and(
  type('0 <= unknown[] <= 20'),
)

export type JobEvents = typeof JobEventsSchema.infer

export const String1024Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type String1024 = typeof String1024Schema.infer

export const HyperParametersSchema = type({ '[string]': HyperParametersValueStringSchema })

export type HyperParameters = typeof HyperParametersSchema.infer

export const InputConfigListSchema = type(InputFileConfigSchema).array()

export type InputConfigList = typeof InputConfigListSchema.infer

export const InstanceConfigSchema = type({
  'instanceCount?': type(InstanceConfigInstanceCountIntegerSchema).and(
    type('unknown').describe(
      'Configures the number of resource instances to use while running an Amazon Braket job on Amazon Braket. The default value is 1.',
    ),
  ),
  instanceType: type(InstanceTypeSchema).and(
    type('unknown').describe(
      'Configures the type resource instances to use while running an Amazon Braket hybrid job.',
    ),
  ),
  volumeSizeInGb: type(InstanceConfigVolumeSizeInGbIntegerSchema).and(
    type('unknown').describe(
      'The size of the storage volume, in GB, that user wants to provision.',
    ),
  ),
}).describe(
  'Configures the resource instances to use while running the Amazon Braket hybrid job on Amazon Braket.',
)

export type InstanceConfig = typeof InstanceConfigSchema.infer

export const GetJobResponseJobNameStringSchema = type('string')
  .and(/^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,50}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type GetJobResponseJobNameString = typeof GetJobResponseJobNameStringSchema.infer

export const JobOutputDataConfigSchema = type({
  'kmsKeyId?': type(String2048Schema).and(
    type('unknown').describe(
      'The AWS Key Management Service (AWS KMS) key that Amazon Braket uses to encrypt the job training artifacts at rest using Amazon S3 server-side encryption.',
    ),
  ),
  s3Path: type(S3PathSchema).and(
    type('unknown').describe(
      'Identifies the S3 path where you want Amazon Braket to store the job training artifacts. For example, <code>s3://bucket-name/key-name-prefix</code>.',
    ),
  ),
}).describe(
  'Specifies the path to the S3 location where you want to store job artifacts and the encryption key used to store them.',
)

export type JobOutputDataConfig = typeof JobOutputDataConfigSchema.infer

export const RoleArnSchema = type('string').and(
  /^arn:aws[a-z\-]*:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/,
)

export type RoleArn = typeof RoleArnSchema.infer

export const JobPrimaryStatusSchema = type(
  "'QUEUED' | 'RUNNING' | 'COMPLETED' | 'FAILED' | 'CANCELLING' | 'CANCELLED'",
)

export type JobPrimaryStatus = typeof JobPrimaryStatusSchema.infer

export const JobStoppingConditionSchema = type({
  'maxRuntimeInSeconds?': type(JobStoppingConditionMaxRuntimeInSecondsIntegerSchema).and(
    type('unknown').describe(
      'The maximum length of time, in seconds, that an Amazon Braket job can run.',
    ),
  ),
}).describe('Specifies limits for how long an Amazon Braket job can run. ')

export type JobStoppingCondition = typeof JobStoppingConditionSchema.infer

export const TagsMapSchema = type({ '[string]': StringSchema })

export type TagsMap = typeof TagsMapSchema.infer

export const GetJobResponseSchema = type({
  algorithmSpecification: type(AlgorithmSpecificationSchema).and(
    type('unknown').describe(
      'Definition of the Amazon Braket job created. Specifies the container image the job uses, information about the Python scripts used for entry and training, and the user-defined metrics used to evaluation the job.',
    ),
  ),
  'billableDuration?': type(IntegerSchema).and(
    type('unknown').describe('The billable time the Amazon Braket job used to complete.'),
  ),
  'checkpointConfig?': type(JobCheckpointConfigSchema).and(
    type('unknown').describe('Information about the output locations for job checkpoint data.'),
  ),
  createdAt: type(SyntheticTimestampDateTimeSchema).and(
    type('unknown').describe('The date and time that the Amazon Braket job was created.'),
  ),
  'deviceConfig?': type(DeviceConfigSchema).and(
    type('unknown').describe(
      'The quantum processing unit (QPU) or simulator used to run the Amazon Braket job.',
    ),
  ),
  'endedAt?': type(SyntheticTimestampDateTimeSchema).and(
    type('unknown').describe('The date and time that the Amazon Braket job ended.'),
  ),
  'events?': type(JobEventsSchema).and(
    type('unknown').describe(
      'Details about the type and time events occurred related to the Amazon Braket job.',
    ),
  ),
  'failureReason?': type(String1024Schema).and(
    type('unknown').describe(
      'A description of the reason why an Amazon Braket job failed, if it failed.',
    ),
  ),
  'hyperParameters?': type(HyperParametersSchema).and(
    type('unknown').describe(
      'Algorithm-specific parameters used by an Amazon Braket job that influence the quality of the traiing job. The values are set with a string of JSON key:value pairs, where the key is the name of the hyperparameter and the value is the value of th hyperparameter.',
    ),
  ),
  'inputDataConfig?': type(InputConfigListSchema).and(
    type('unknown').describe(
      'A list of parameters that specify the name and type of input data and where it is located.',
    ),
  ),
  instanceConfig: type(InstanceConfigSchema).and(
    type('unknown').describe(
      'The resource instances to use while running the hybrid job on Amazon Braket.',
    ),
  ),
  jobArn: type(JobArnSchema).and(type('unknown').describe('The ARN of the Amazon Braket job.')),
  jobName: type(GetJobResponseJobNameStringSchema).and(
    type('unknown').describe('The name of the Amazon Braket job.'),
  ),
  outputDataConfig: type(JobOutputDataConfigSchema).and(
    type('unknown').describe(
      'The path to the S3 location where job artifacts are stored and the encryption key used to store them there.',
    ),
  ),
  roleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an IAM role that Amazon Braket can assume to perform tasks on behalf of a user. It can access user resources, run an Amazon Braket job container on behalf of user, and output resources to the s3 buckets of a user.',
    ),
  ),
  'startedAt?': type(SyntheticTimestampDateTimeSchema).and(
    type('unknown').describe('The date and time that the Amazon Braket job was started.'),
  ),
  status: type(JobPrimaryStatusSchema).and(
    type('unknown').describe('The status of the Amazon Braket job.'),
  ),
  'stoppingCondition?': type(JobStoppingConditionSchema).and(
    type('unknown').describe(
      'The user-defined criteria that specifies when to stop a job running.',
    ),
  ),
  'tags?': type(TagsMapSchema).and(
    type('unknown').describe(
      'A tag object that consists of a key and an optional value, used to manage metadata for Amazon Braket resources.',
    ),
  ),
})

export type GetJobResponse = typeof GetJobResponseSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const QuantumTaskStatusSchema = type(
  "'CREATED' | 'QUEUED' | 'RUNNING' | 'COMPLETED' | 'FAILED' | 'CANCELLING' | 'CANCELLED'",
)

export type QuantumTaskStatus = typeof QuantumTaskStatusSchema.infer

export const GetQuantumTaskResponseSchema = type({
  createdAt: type(SyntheticTimestampDateTimeSchema).and(
    type('unknown').describe('The time at which the task was created.'),
  ),
  deviceArn: type(DeviceArnSchema).and(
    type('unknown').describe('The ARN of the device the task was run on.'),
  ),
  deviceParameters: type(JsonValueSchema).and(
    type('unknown').describe('The parameters for the device on which the task ran.'),
  ),
  'endedAt?': type(SyntheticTimestampDateTimeSchema).and(
    type('unknown').describe('The time at which the task ended.'),
  ),
  'failureReason?': type(StringSchema).and(
    type('unknown').describe('The reason that a task failed.'),
  ),
  'jobArn?': type(JobArnSchema).and(
    type('unknown').describe('The ARN of the Amazon Braket job associated with the quantum task.'),
  ),
  outputS3Bucket: type(StringSchema).and(
    type('unknown').describe('The S3 bucket where task results are stored.'),
  ),
  outputS3Directory: type(StringSchema).and(
    type('unknown').describe('The folder in the S3 bucket where task results are stored.'),
  ),
  quantumTaskArn: type(QuantumTaskArnSchema).and(type('unknown').describe('The ARN of the task.')),
  shots: type(LongSchema).and(type('unknown').describe('The number of shots used in the task.')),
  status: type(QuantumTaskStatusSchema).and(type('unknown').describe('The status of the task.')),
  'tags?': type(TagsMapSchema).and(type('unknown').describe('The tags that belong to this task.')),
})

export type GetQuantumTaskResponse = typeof GetQuantumTaskResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagsMapSchema).and(
    type('unknown').describe(
      'Displays the key, value pairs of tags associated with this resource.',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const DeviceSummarySchema = type({
  deviceArn: type(DeviceArnSchema).and(type('unknown').describe('The ARN of the device.')),
  deviceName: type(StringSchema).and(type('unknown').describe('The name of the device.')),
  deviceStatus: type(DeviceStatusSchema).and(type('unknown').describe('The status of the device.')),
  deviceType: type(DeviceTypeSchema).and(type('unknown').describe('The type of the device.')),
  providerName: type(StringSchema).and(type('unknown').describe('The provider of the device.')),
}).describe('Includes information about the device.')

export type DeviceSummary = typeof DeviceSummarySchema.infer

export const DeviceSummaryListSchema = type(DeviceSummarySchema).array()

export type DeviceSummaryList = typeof DeviceSummaryListSchema.infer

export const SearchDevicesResponseSchema = type({
  devices: type(DeviceSummaryListSchema).and(
    type('unknown').describe(
      'An array of <code>DeviceSummary</code> objects for devices that match the specified filter values.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'A token used for pagination of results, or null if there are no additional results. Use the token value in a subsequent request to continue results where the previous request ended.',
    ),
  ),
})

export type SearchDevicesResponse = typeof SearchDevicesResponseSchema.infer

export const SearchDevicesFilterNameStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type SearchDevicesFilterNameString = typeof SearchDevicesFilterNameStringSchema.infer

export const SearchDevicesFilterValuesListSchema = type(type(String256Schema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type SearchDevicesFilterValuesList = typeof SearchDevicesFilterValuesListSchema.infer

export const SearchDevicesFilterSchema = type({
  name: type(SearchDevicesFilterNameStringSchema).and(
    type('unknown').describe('The name to use to filter results.'),
  ),
  values: type(SearchDevicesFilterValuesListSchema).and(
    type('unknown').describe('The values to use to filter results.'),
  ),
}).describe('The filter to use for searching devices.')

export type SearchDevicesFilter = typeof SearchDevicesFilterSchema.infer

export const JobSummarySchema = type({
  createdAt: type(SyntheticTimestampDateTimeSchema).and(
    type('unknown').describe('The date and time that the Amazon Braket job was created.'),
  ),
  device: type(String256Schema).and(
    type('unknown').describe(
      'Provides summary information about the primary device used by an Amazon Braket job.',
    ),
  ),
  'endedAt?': type(SyntheticTimestampDateTimeSchema).and(
    type('unknown').describe('The date and time that the Amazon Braket job ended.'),
  ),
  jobArn: type(JobArnSchema).and(type('unknown').describe('The ARN of the Amazon Braket job.')),
  jobName: type(StringSchema).and(type('unknown').describe('The name of the Amazon Braket job.')),
  'startedAt?': type(SyntheticTimestampDateTimeSchema).and(
    type('unknown').describe('The date and time that the Amazon Braket job was started.'),
  ),
  status: type(JobPrimaryStatusSchema).and(
    type('unknown').describe('The status of the Amazon Braket job.'),
  ),
  'tags?': type(TagsMapSchema).and(
    type('unknown').describe(
      'A tag object that consists of a key and an optional value, used to manage metadata for Amazon Braket resources.',
    ),
  ),
}).describe('Provides summary information about an Amazon Braket job.')

export type JobSummary = typeof JobSummarySchema.infer

export const JobSummaryListSchema = type(JobSummarySchema).array()

export type JobSummaryList = typeof JobSummaryListSchema.infer

export const SearchJobsResponseSchema = type({
  jobs: type(JobSummaryListSchema).and(
    type('unknown').describe(
      'An array of <code>JobSummary</code> objects for devices that match the specified filter values.',
    ),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'A token used for pagination of results, or <code>null</code> if there are no additional results. Use the token value in a subsequent request to continue results where the previous request ended.',
    ),
  ),
})

export type SearchJobsResponse = typeof SearchJobsResponseSchema.infer

export const String64Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type String64 = typeof String64Schema.infer

export const SearchJobsFilterOperatorSchema = type(
  "'LT' | 'LTE' | 'EQUAL' | 'GT' | 'GTE' | 'BETWEEN' | 'CONTAINS'",
)

export type SearchJobsFilterOperator = typeof SearchJobsFilterOperatorSchema.infer

export const SearchJobsFilterValuesListSchema = type(type(String256Schema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type SearchJobsFilterValuesList = typeof SearchJobsFilterValuesListSchema.infer

export const SearchJobsFilterSchema = type({
  name: type(String64Schema).and(type('unknown').describe('The name to use for the jobs filter.')),
  operator: type(SearchJobsFilterOperatorSchema).and(
    type('unknown').describe('An operator to use for the jobs filter.'),
  ),
  values: type(SearchJobsFilterValuesListSchema).and(
    type('unknown').describe('The values to use for the jobs filter.'),
  ),
}).describe('A filter used to search for Amazon Braket jobs.')

export type SearchJobsFilter = typeof SearchJobsFilterSchema.infer

export const QuantumTaskSummarySchema = type({
  createdAt: type(SyntheticTimestampDateTimeSchema).and(
    type('unknown').describe('The time at which the task was created.'),
  ),
  deviceArn: type(DeviceArnSchema).and(
    type('unknown').describe('The ARN of the device the task ran on.'),
  ),
  'endedAt?': type(SyntheticTimestampDateTimeSchema).and(
    type('unknown').describe('The time at which the task finished.'),
  ),
  outputS3Bucket: type(StringSchema).and(
    type('unknown').describe('The S3 bucket where the task result file is stored..'),
  ),
  outputS3Directory: type(StringSchema).and(
    type('unknown').describe('The folder in the S3 bucket where the task result file is stored.'),
  ),
  quantumTaskArn: type(QuantumTaskArnSchema).and(type('unknown').describe('The ARN of the task.')),
  shots: type(LongSchema).and(type('unknown').describe('The shots used for the task.')),
  status: type(QuantumTaskStatusSchema).and(type('unknown').describe('The status of the task.')),
  'tags?': type(TagsMapSchema).and(
    type('unknown').describe(
      'Displays the key, value pairs of tags associated with this quantum task.',
    ),
  ),
}).describe('Includes information about a quantum task.')

export type QuantumTaskSummary = typeof QuantumTaskSummarySchema.infer

export const QuantumTaskSummaryListSchema = type(QuantumTaskSummarySchema).array()

export type QuantumTaskSummaryList = typeof QuantumTaskSummaryListSchema.infer

export const SearchQuantumTasksResponseSchema = type({
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'A token used for pagination of results, or null if there are no additional results. Use the token value in a subsequent request to continue results where the previous request ended.',
    ),
  ),
  quantumTasks: type(QuantumTaskSummaryListSchema).and(
    type('unknown').describe(
      'An array of <code>QuantumTaskSummary</code> objects for tasks that match the specified filters.',
    ),
  ),
})

export type SearchQuantumTasksResponse = typeof SearchQuantumTasksResponseSchema.infer

export const SearchQuantumTasksFilterOperatorSchema = type(
  "'LT' | 'LTE' | 'EQUAL' | 'GT' | 'GTE' | 'BETWEEN'",
)

export type SearchQuantumTasksFilterOperator = typeof SearchQuantumTasksFilterOperatorSchema.infer

export const SearchQuantumTasksFilterValuesListSchema = type(type(String256Schema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type SearchQuantumTasksFilterValuesList =
  typeof SearchQuantumTasksFilterValuesListSchema.infer

export const SearchQuantumTasksFilterSchema = type({
  name: type(String64Schema).and(
    type('unknown').describe('The name of the device used for the task.'),
  ),
  operator: type(SearchQuantumTasksFilterOperatorSchema).and(
    type('unknown').describe('An operator to use in the filter.'),
  ),
  values: type(SearchQuantumTasksFilterValuesListSchema).and(
    type('unknown').describe('The values to use for the filter.'),
  ),
}).describe('A filter to use to search for tasks.')

export type SearchQuantumTasksFilter = typeof SearchQuantumTasksFilterSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const CancelJobRequestSchema = type({})

export type CancelJobRequest = typeof CancelJobRequestSchema.infer

export const CancelQuantumTaskRequestSchema = type({
  clientToken: type(String64Schema).and(
    type('unknown').describe('The client token associated with the request.'),
  ),
})

export type CancelQuantumTaskRequest = typeof CancelQuantumTaskRequestSchema.infer

export const CreateJobRequestInputDataConfigListSchema = type(
  type(InputFileConfigSchema).array(),
).and(type('0 <= unknown[] <= 20'))

export type CreateJobRequestInputDataConfigList =
  typeof CreateJobRequestInputDataConfigListSchema.infer

export const CreateJobRequestJobNameStringSchema = type('string')
  .and(/^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,50}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type CreateJobRequestJobNameString = typeof CreateJobRequestJobNameStringSchema.infer

export const CreateJobRequestSchema = type({
  algorithmSpecification: type(AlgorithmSpecificationSchema).and(
    type('unknown').describe(
      'Definition of the Amazon Braket job to be created. Specifies the container image the job uses and information about the Python scripts used for entry and training.',
    ),
  ),
  'checkpointConfig?': type(JobCheckpointConfigSchema).and(
    type('unknown').describe('Information about the output locations for job checkpoint data.'),
  ),
  clientToken: type(String64Schema).and(
    type('unknown').describe(
      'A unique token that guarantees that the call to this API is idempotent.',
    ),
  ),
  deviceConfig: type(DeviceConfigSchema).and(
    type('unknown').describe(
      'The quantum processing unit (QPU) or simulator used to create an Amazon Braket job.',
    ),
  ),
  'hyperParameters?': type(HyperParametersSchema).and(
    type('unknown').describe(
      'Algorithm-specific parameters used by an Amazon Braket job that influence the quality of the training job. The values are set with a string of JSON key:value pairs, where the key is the name of the hyperparameter and the value is the value of th hyperparameter.',
    ),
  ),
  'inputDataConfig?': type(CreateJobRequestInputDataConfigListSchema).and(
    type('unknown').describe(
      'A list of parameters that specify the name and type of input data and where it is located.',
    ),
  ),
  instanceConfig: type(InstanceConfigSchema).and(
    type('unknown').describe(
      'Configuration of the resource instances to use while running the hybrid job on Amazon Braket.',
    ),
  ),
  jobName: type(CreateJobRequestJobNameStringSchema).and(
    type('unknown').describe('The name of the Amazon Braket job.'),
  ),
  outputDataConfig: type(JobOutputDataConfigSchema).and(
    type('unknown').describe(
      'The path to the S3 location where you want to store job artifacts and the encryption key used to store them.',
    ),
  ),
  roleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of an IAM role that Amazon Braket can assume to perform tasks on behalf of a user. It can access user resources, run an Amazon Braket job container on behalf of user, and output resources to the users' s3 buckets.",
    ),
  ),
  'stoppingCondition?': type(JobStoppingConditionSchema).and(
    type('unknown').describe(' The user-defined criteria that specifies when a job stops running.'),
  ),
  'tags?': type(TagsMapSchema).and(
    type('unknown').describe(
      'A tag object that consists of a key and an optional value, used to manage metadata for Amazon Braket resources.',
    ),
  ),
})

export type CreateJobRequest = typeof CreateJobRequestSchema.infer

export const CreateQuantumTaskRequestDeviceParametersStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 48000 || ctx.mustBe('at most 48000 characters'))

export type CreateQuantumTaskRequestDeviceParametersString =
  typeof CreateQuantumTaskRequestDeviceParametersStringSchema.infer

export const JobTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type JobToken = typeof JobTokenSchema.infer

export const CreateQuantumTaskRequestOutputS3BucketStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type CreateQuantumTaskRequestOutputS3BucketString =
  typeof CreateQuantumTaskRequestOutputS3BucketStringSchema.infer

export const CreateQuantumTaskRequestOutputS3KeyPrefixStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type CreateQuantumTaskRequestOutputS3KeyPrefixString =
  typeof CreateQuantumTaskRequestOutputS3KeyPrefixStringSchema.infer

export const CreateQuantumTaskRequestShotsLongSchema = type('number.integer >= 0')

export type CreateQuantumTaskRequestShotsLong = typeof CreateQuantumTaskRequestShotsLongSchema.infer

export const CreateQuantumTaskRequestSchema = type({
  action: type(JsonValueSchema).and(
    type('unknown').describe('The action associated with the task.'),
  ),
  clientToken: type(String64Schema).and(
    type('unknown').describe('The client token associated with the request.'),
  ),
  deviceArn: type(DeviceArnSchema).and(
    type('unknown').describe('The ARN of the device to run the task on.'),
  ),
  'deviceParameters?': type(CreateQuantumTaskRequestDeviceParametersStringSchema).and(
    type('unknown').describe('The parameters for the device to run the task on.'),
  ),
  'jobToken?': type(JobTokenSchema).and(
    type('unknown').describe(
      'The token for an Amazon Braket job that associates it with the quantum task.',
    ),
  ),
  outputS3Bucket: type(CreateQuantumTaskRequestOutputS3BucketStringSchema).and(
    type('unknown').describe('The S3 bucket to store task result files in.'),
  ),
  outputS3KeyPrefix: type(CreateQuantumTaskRequestOutputS3KeyPrefixStringSchema).and(
    type('unknown').describe(
      'The key prefix for the location in the S3 bucket to store task results in.',
    ),
  ),
  shots: type(CreateQuantumTaskRequestShotsLongSchema).and(
    type('unknown').describe('The number of shots to use for the task.'),
  ),
  'tags?': type(TagsMapSchema).and(
    type('unknown').describe("Tags to be added to the quantum task you're creating."),
  ),
})

export type CreateQuantumTaskRequest = typeof CreateQuantumTaskRequestSchema.infer

export const GetDeviceRequestSchema = type({})

export type GetDeviceRequest = typeof GetDeviceRequestSchema.infer

export const GetJobRequestSchema = type({})

export type GetJobRequest = typeof GetJobRequestSchema.infer

export const GetQuantumTaskRequestSchema = type({})

export type GetQuantumTaskRequest = typeof GetQuantumTaskRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const SearchDevicesRequestFiltersListSchema = type(
  type(SearchDevicesFilterSchema).array(),
).and(type('0 <= unknown[] <= 10'))

export type SearchDevicesRequestFiltersList = typeof SearchDevicesRequestFiltersListSchema.infer

export const SearchDevicesRequestMaxResultsIntegerSchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type SearchDevicesRequestMaxResultsInteger =
  typeof SearchDevicesRequestMaxResultsIntegerSchema.infer

export const SearchDevicesRequestSchema = type({
  filters: type(SearchDevicesRequestFiltersListSchema).and(
    type('unknown').describe('The filter values to use to search for a device.'),
  ),
  'maxResults?': type(SearchDevicesRequestMaxResultsIntegerSchema).and(
    type('unknown').describe('The maximum number of results to return in the response.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'A token used for pagination of results returned in the response. Use the token returned from the previous request continue results where the previous request ended.',
    ),
  ),
})

export type SearchDevicesRequest = typeof SearchDevicesRequestSchema.infer

export const SearchJobsRequestFiltersListSchema = type(type(SearchJobsFilterSchema).array()).and(
  type('0 <= unknown[] <= 10'),
)

export type SearchJobsRequestFiltersList = typeof SearchJobsRequestFiltersListSchema.infer

export const SearchJobsRequestMaxResultsIntegerSchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type SearchJobsRequestMaxResultsInteger =
  typeof SearchJobsRequestMaxResultsIntegerSchema.infer

export const SearchJobsRequestSchema = type({
  filters: type(SearchJobsRequestFiltersListSchema).and(
    type('unknown').describe('The filter values to use when searching for a job.'),
  ),
  'maxResults?': type(SearchJobsRequestMaxResultsIntegerSchema).and(
    type('unknown').describe('The maximum number of results to return in the response.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'A token used for pagination of results returned in the response. Use the token returned from the previous request to continue results where the previous request ended.',
    ),
  ),
})

export type SearchJobsRequest = typeof SearchJobsRequestSchema.infer

export const SearchQuantumTasksRequestFiltersListSchema = type(
  type(SearchQuantumTasksFilterSchema).array(),
).and(type('0 <= unknown[] <= 10'))

export type SearchQuantumTasksRequestFiltersList =
  typeof SearchQuantumTasksRequestFiltersListSchema.infer

export const SearchQuantumTasksRequestMaxResultsIntegerSchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type SearchQuantumTasksRequestMaxResultsInteger =
  typeof SearchQuantumTasksRequestMaxResultsIntegerSchema.infer

export const SearchQuantumTasksRequestSchema = type({
  filters: type(SearchQuantumTasksRequestFiltersListSchema).and(
    type('unknown').describe('Array of <code>SearchQuantumTasksFilter</code> objects.'),
  ),
  'maxResults?': type(SearchQuantumTasksRequestMaxResultsIntegerSchema).and(
    type('unknown').describe('Maximum number of results to return in the response.'),
  ),
  'nextToken?': type(StringSchema).and(
    type('unknown').describe(
      'A token used for pagination of results returned in the response. Use the token returned from the previous request continue results where the previous request ended.',
    ),
  ),
})

export type SearchQuantumTasksRequest = typeof SearchQuantumTasksRequestSchema.infer

export const TagKeysSchema = type(StringSchema).array()

export type TagKeys = typeof TagKeysSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagsMapSchema).and(
    type('unknown').describe('Specify the tags to add to the resource.'),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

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

export const putJobJobArnCancelHandler = defineHandler({
  param: {
    '~standard': type({
      jobArn: type('string').and(/^arn:aws[a-z\-]*:braket:[a-z0-9\-]*:[0-9]{12}:job\/.*$/),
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
  response: { '~standard': CancelJobResponseSchema['~standard'] },
})

export const postJobHandler = defineHandler({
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
      algorithmSpecification: type({
        'containerImage?': type(ContainerImageSchema).and(
          type('unknown').describe('The container image used to create an Amazon Braket job.'),
        ),
        'scriptModeConfig?': type(ScriptModeConfigSchema).and(
          type('unknown').describe(
            'Configures the paths to the Python scripts used for entry and training.',
          ),
        ),
      }).describe(
        'Defines the Amazon Braket job to be created. Specifies the container image the job uses and the paths to the Python scripts used for entry and training.',
      ),
      'checkpointConfig?': type({
        'localPath?': type(String4096Schema).and(
          type('unknown').describe(
            '(Optional) The local directory where checkpoints are written. The default directory is <code>/opt/braket/checkpoints/</code>.',
          ),
        ),
        's3Uri?': type(S3PathSchema).and(
          type('unknown').describe(
            'Identifies the S3 path where you want Amazon Braket to store checkpoints. For example, <code>s3://bucket-name/key-name-prefix</code>.',
          ),
        ),
      }).describe('Contains information about the output locations for job checkpoint data.'),
      clientToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('A unique token that guarantees that the call to this API is idempotent.'),
      deviceConfig: type({
        'device?': type(String256Schema).and(
          type('unknown').describe(
            'The primary quantum processing unit (QPU) or simulator used to create and run an Amazon Braket job.',
          ),
        ),
      }).describe(
        'Configures the quantum processing units (QPUs) or simulator used to create and run an Amazon Braket job.',
      ),
      'hyperParameters?': type({ '[string]': HyperParametersValueStringSchema }).describe(
        'Algorithm-specific parameters used by an Amazon Braket job that influence the quality of the training job. The values are set with a string of JSON key:value pairs, where the key is the name of the hyperparameter and the value is the value of th hyperparameter.',
      ),
      'inputDataConfig?': type(type(InputFileConfigSchema).array())
        .and(type('0 <= unknown[] <= 20'))
        .describe(
          'A list of parameters that specify the name and type of input data and where it is located.',
        ),
      instanceConfig: type({
        'instanceCount?': type(InstanceConfigInstanceCountIntegerSchema).and(
          type('unknown').describe(
            'Configures the number of resource instances to use while running an Amazon Braket job on Amazon Braket. The default value is 1.',
          ),
        ),
        'instanceType?': type(InstanceTypeSchema).and(
          type('unknown').describe(
            'Configures the type resource instances to use while running an Amazon Braket hybrid job.',
          ),
        ),
        'volumeSizeInGb?': type(InstanceConfigVolumeSizeInGbIntegerSchema).and(
          type('unknown').describe(
            'The size of the storage volume, in GB, that user wants to provision.',
          ),
        ),
      }).describe(
        'Configures the resource instances to use while running the Amazon Braket hybrid job on Amazon Braket.',
      ),
      jobName: type('string')
        .and(/^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,50}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The name of the Amazon Braket job.'),
      outputDataConfig: type({
        'kmsKeyId?': type(String2048Schema).and(
          type('unknown').describe(
            'The AWS Key Management Service (AWS KMS) key that Amazon Braket uses to encrypt the job training artifacts at rest using Amazon S3 server-side encryption.',
          ),
        ),
        's3Path?': type(S3PathSchema).and(
          type('unknown').describe(
            'Identifies the S3 path where you want Amazon Braket to store the job training artifacts. For example, <code>s3://bucket-name/key-name-prefix</code>.',
          ),
        ),
      }).describe(
        'Specifies the path to the S3 location where you want to store job artifacts and the encryption key used to store them.',
      ),
      roleArn: type('string')
        .and(/^arn:aws[a-z\-]*:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/)
        .describe(
          "The Amazon Resource Name (ARN) of an IAM role that Amazon Braket can assume to perform tasks on behalf of a user. It can access user resources, run an Amazon Braket job container on behalf of user, and output resources to the users' s3 buckets.",
        ),
      'stoppingCondition?': type({
        'maxRuntimeInSeconds?': type(JobStoppingConditionMaxRuntimeInSecondsIntegerSchema).and(
          type('unknown').describe(
            'The maximum length of time, in seconds, that an Amazon Braket job can run.',
          ),
        ),
      }).describe('Specifies limits for how long an Amazon Braket job can run. '),
      'tags?': type({ '[string]': StringSchema }).describe(
        'A tag object that consists of a key and an optional value, used to manage metadata for Amazon Braket resources.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateJobResponseSchema['~standard'] },
})

export const getJobJobArnHandler = defineHandler({
  param: {
    '~standard': type({
      jobArn: type('string').and(/^arn:aws[a-z\-]*:braket:[a-z0-9\-]*:[0-9]{12}:job\/.*$/),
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
  response: { '~standard': GetJobResponseSchema['~standard'] },
})

export const putQuantumTaskQuantumTaskArnCancelHandler = defineHandler({
  param: {
    '~standard': type({
      quantumTaskArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
      clientToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The client token associated with the request.'),
    })['~standard'],
  },
  response: { '~standard': CancelQuantumTaskResponseSchema['~standard'] },
})

export const postQuantumTaskHandler = defineHandler({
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
      action: type('string').describe('The action associated with the task.'),
      clientToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The client token associated with the request.'),
      deviceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ARN of the device to run the task on.'),
      'deviceParameters?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 48000 || ctx.mustBe('at most 48000 characters'))
        .describe('The parameters for the device to run the task on.'),
      'jobToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The token for an Amazon Braket job that associates it with the quantum task.'),
      outputS3Bucket: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('The S3 bucket to store task result files in.'),
      outputS3KeyPrefix: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The key prefix for the location in the S3 bucket to store task results in.'),
      shots: type('number.integer >= 0').describe('The number of shots to use for the task.'),
      'tags?': type({ '[string]': StringSchema }).describe(
        "Tags to be added to the quantum task you're creating.",
      ),
    })['~standard'],
  },
  response: { '~standard': CreateQuantumTaskResponseSchema['~standard'] },
})

export const getQuantumTaskQuantumTaskArnHandler = defineHandler({
  param: {
    '~standard': type({
      quantumTaskArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
  response: { '~standard': GetQuantumTaskResponseSchema['~standard'] },
})

export const getDeviceDeviceArnHandler = defineHandler({
  param: {
    '~standard': type({
      deviceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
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
  response: { '~standard': GetDeviceResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: { '~standard': type({ resourceArn: 'string' })['~standard'] },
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
  param: { '~standard': type({ resourceArn: 'string' })['~standard'] },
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
      tags: type({ '[string]': StringSchema }).describe('Specify the tags to add to the resource.'),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: { '~standard': type({ resourceArn: 'string' })['~standard'] },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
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
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postDevicesHandler = defineHandler({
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
      filters: type(type(SearchDevicesFilterSchema).array())
        .and(type('0 <= unknown[] <= 10'))
        .describe('The filter values to use to search for a device.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The maximum number of results to return in the response.',
      ),
      'nextToken?': type('string').describe(
        'A token used for pagination of results returned in the response. Use the token returned from the previous request continue results where the previous request ended.',
      ),
    })['~standard'],
  },
  response: { '~standard': SearchDevicesResponseSchema['~standard'] },
})

export const postJobsHandler = defineHandler({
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
      filters: type(type(SearchJobsFilterSchema).array())
        .and(type('0 <= unknown[] <= 10'))
        .describe('The filter values to use when searching for a job.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The maximum number of results to return in the response.',
      ),
      'nextToken?': type('string').describe(
        'A token used for pagination of results returned in the response. Use the token returned from the previous request to continue results where the previous request ended.',
      ),
    })['~standard'],
  },
  response: { '~standard': SearchJobsResponseSchema['~standard'] },
})

export const postQuantumTasksHandler = defineHandler({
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
      filters: type(type(SearchQuantumTasksFilterSchema).array())
        .and(type('0 <= unknown[] <= 10'))
        .describe('Array of <code>SearchQuantumTasksFilter</code> objects.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'Maximum number of results to return in the response.',
      ),
      'nextToken?': type('string').describe(
        'A token used for pagination of results returned in the response. Use the token returned from the previous request continue results where the previous request ended.',
      ),
    })['~standard'],
  },
  response: { '~standard': SearchQuantumTasksResponseSchema['~standard'] },
})
