import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const CancellationStatusSchema = v.pipe(
  v.picklist(['CANCELLING', 'CANCELLED']),
  v.metadata({ ref: 'CancellationStatus' }),
)

export type CancellationStatus = v.InferOutput<typeof CancellationStatusSchema>

export const JobArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^arn:aws[a-z\-]*:braket:[a-z0-9\-]*:[0-9]{12}:job\/.*$/)),
  v.metadata({ ref: 'JobArn' }),
)

export type JobArn = v.InferOutput<typeof JobArnSchema>

export const CancelJobResponseSchema = v.pipe(
  v.object({
    cancellationStatus: v.intersect([
      CancellationStatusSchema,
      v.pipe(v.any(), v.description('The status of the job cancellation request.')),
    ]),
    jobArn: v.intersect([
      JobArnSchema,
      v.pipe(v.any(), v.description('The ARN of the Amazon Braket job.')),
    ]),
  }),
  v.metadata({ ref: 'CancelJobResponse' }),
)

export type CancelJobResponse = v.InferOutput<typeof CancelJobResponseSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const InternalServiceExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServiceException' }),
)

export type InternalServiceException = v.InferOutput<typeof InternalServiceExceptionSchema>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const QuantumTaskArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'QuantumTaskArn' }),
)

export type QuantumTaskArn = v.InferOutput<typeof QuantumTaskArnSchema>

export const CancelQuantumTaskResponseSchema = v.pipe(
  v.object({
    cancellationStatus: v.intersect([
      CancellationStatusSchema,
      v.pipe(v.any(), v.description('The status of the cancellation request.')),
    ]),
    quantumTaskArn: v.intersect([
      QuantumTaskArnSchema,
      v.pipe(v.any(), v.description('The ARN of the task.')),
    ]),
  }),
  v.metadata({ ref: 'CancelQuantumTaskResponse' }),
)

export type CancelQuantumTaskResponse = v.InferOutput<typeof CancelQuantumTaskResponseSchema>

export const CreateJobResponseSchema = v.pipe(
  v.object({
    jobArn: v.intersect([
      JobArnSchema,
      v.pipe(v.any(), v.description('The ARN of the Amazon Braket job created.')),
    ]),
  }),
  v.metadata({ ref: 'CreateJobResponse' }),
)

export type CreateJobResponse = v.InferOutput<typeof CreateJobResponseSchema>

export const UriSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/\d{10,14}\.dkr\.ecr.[a-z0-9-]+\.amazonaws\.com\/.+(@sha256)?:.+/),
    v.minCodePoints(1),
    v.maxCodePoints(255),
  ),
  v.metadata({ ref: 'Uri' }),
)

export type Uri = v.InferOutput<typeof UriSchema>

export const ContainerImageSchema = v.pipe(
  v.pipe(
    v.object({
      uri: v.intersect([
        UriSchema,
        v.pipe(v.any(), v.description('The URI locating the container image.')),
      ]),
    }),
    v.description('The container image used to create an Amazon Braket job.'),
  ),
  v.metadata({ ref: 'ContainerImage' }),
)

export type ContainerImage = v.InferOutput<typeof ContainerImageSchema>

export const CompressionTypeSchema = v.pipe(
  v.picklist(['NONE', 'GZIP']),
  v.metadata({ ref: 'CompressionType' }),
)

export type CompressionType = v.InferOutput<typeof CompressionTypeSchema>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'String' }))

export type String = v.InferOutput<typeof StringSchema>

export const S3PathSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(https|s3):\/\/([^\/]+)\/?(.*)$/),
    v.minCodePoints(0),
    v.maxCodePoints(1024),
  ),
  v.metadata({ ref: 'S3Path' }),
)

export type S3Path = v.InferOutput<typeof S3PathSchema>

export const ScriptModeConfigSchema = v.pipe(
  v.pipe(
    v.object({
      compressionType: v.optional(
        v.intersect([
          CompressionTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of compression used by the Python scripts for an Amazon Braket job.',
            ),
          ),
        ]),
      ),
      entryPoint: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The path to the Python script that serves as the entry point for an Amazon Braket job.',
          ),
        ),
      ]),
      s3Uri: v.intersect([
        S3PathSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URI that specifies the S3 path to the Python script module that contains the training script used by an Amazon Braket job.',
          ),
        ),
      ]),
    }),
    v.description(
      'Contains information about the Python scripts used for entry and by an Amazon Braket job.',
    ),
  ),
  v.metadata({ ref: 'ScriptModeConfig' }),
)

export type ScriptModeConfig = v.InferOutput<typeof ScriptModeConfigSchema>

export const String4096Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
  v.metadata({ ref: 'String4096' }),
)

export type String4096 = v.InferOutput<typeof String4096Schema>

export const String256Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'String256' }),
)

export type String256 = v.InferOutput<typeof String256Schema>

export const HyperParametersValueStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2500)),
  v.metadata({ ref: 'HyperParametersValueString' }),
)

export type HyperParametersValueString = v.InferOutput<typeof HyperParametersValueStringSchema>

export const InputFileConfigChannelNameStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Za-z0-9\.\-_]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'InputFileConfigChannelNameString' }),
)

export type InputFileConfigChannelNameString = v.InferOutput<
  typeof InputFileConfigChannelNameStringSchema
>

export const S3DataSourceSchema = v.pipe(
  v.pipe(
    v.object({
      s3Uri: v.intersect([
        S3PathSchema,
        v.pipe(
          v.any(),
          v.description(
            'Depending on the value specified for the <code>S3DataType</code>, identifies either a key name prefix or a manifest that locates the S3 data source.',
          ),
        ),
      ]),
    }),
    v.description('Information about the data stored in Amazon S3 used by the Amazon Braket job.'),
  ),
  v.metadata({ ref: 'S3DataSource' }),
)

export type S3DataSource = v.InferOutput<typeof S3DataSourceSchema>

export const DataSourceSchema = v.pipe(
  v.pipe(
    v.object({
      s3DataSource: v.intersect([
        S3DataSourceSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about the data stored in Amazon S3 used by the Amazon Braket job.',
          ),
        ),
      ]),
    }),
    v.description('Information about the source of the data used by the Amazon Braket job.'),
  ),
  v.metadata({ ref: 'DataSource' }),
)

export type DataSource = v.InferOutput<typeof DataSourceSchema>

export const InputFileConfigSchema = v.pipe(
  v.pipe(
    v.object({
      channelName: v.intersect([
        InputFileConfigChannelNameStringSchema,
        v.pipe(
          v.any(),
          v.description('A named input source that an Amazon Braket job can consume.'),
        ),
      ]),
      contentType: v.optional(
        v.intersect([
          String256Schema,
          v.pipe(v.any(), v.description('The MIME type of the data.')),
        ]),
      ),
      dataSource: v.intersect([
        DataSourceSchema,
        v.pipe(v.any(), v.description('The location of the channel data.')),
      ]),
    }),
    v.description(
      'A list of parameters that specify the input channels, type of input data, and where it is located.',
    ),
  ),
  v.metadata({ ref: 'InputFileConfig' }),
)

export type InputFileConfig = v.InferOutput<typeof InputFileConfigSchema>

export const InstanceConfigInstanceCountIntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'InstanceConfigInstanceCountInteger' }),
)

export type InstanceConfigInstanceCountInteger = v.InferOutput<
  typeof InstanceConfigInstanceCountIntegerSchema
>

export const InstanceTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'InstanceType' }),
)

export type InstanceType = v.InferOutput<typeof InstanceTypeSchema>

export const InstanceConfigVolumeSizeInGbIntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'InstanceConfigVolumeSizeInGbInteger' }),
)

export type InstanceConfigVolumeSizeInGbInteger = v.InferOutput<
  typeof InstanceConfigVolumeSizeInGbIntegerSchema
>

export const String2048Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'String2048' }),
)

export type String2048 = v.InferOutput<typeof String2048Schema>

export const JobStoppingConditionMaxRuntimeInSecondsIntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(432000)),
  v.metadata({ ref: 'JobStoppingConditionMaxRuntimeInSecondsInteger' }),
)

export type JobStoppingConditionMaxRuntimeInSecondsInteger = v.InferOutput<
  typeof JobStoppingConditionMaxRuntimeInSecondsIntegerSchema
>

export const DeviceRetiredExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DeviceRetiredException' }),
)

export type DeviceRetiredException = v.InferOutput<typeof DeviceRetiredExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceQuotaExceededException' }),
)

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const CreateQuantumTaskResponseSchema = v.pipe(
  v.object({
    quantumTaskArn: v.intersect([
      QuantumTaskArnSchema,
      v.pipe(v.any(), v.description('The ARN of the task created by the request.')),
    ]),
  }),
  v.metadata({ ref: 'CreateQuantumTaskResponse' }),
)

export type CreateQuantumTaskResponse = v.InferOutput<typeof CreateQuantumTaskResponseSchema>

export const DeviceOfflineExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DeviceOfflineException' }),
)

export type DeviceOfflineException = v.InferOutput<typeof DeviceOfflineExceptionSchema>

export const DeviceArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'DeviceArn' }),
)

export type DeviceArn = v.InferOutput<typeof DeviceArnSchema>

export const JsonValueSchema = v.pipe(v.string(), v.metadata({ ref: 'JsonValue' }))

export type JsonValue = v.InferOutput<typeof JsonValueSchema>

export const DeviceStatusSchema = v.pipe(
  v.picklist(['ONLINE', 'OFFLINE', 'RETIRED']),
  v.metadata({ ref: 'DeviceStatus' }),
)

export type DeviceStatus = v.InferOutput<typeof DeviceStatusSchema>

export const DeviceTypeSchema = v.pipe(
  v.picklist(['QPU', 'SIMULATOR']),
  v.metadata({ ref: 'DeviceType' }),
)

export type DeviceType = v.InferOutput<typeof DeviceTypeSchema>

export const GetDeviceResponseSchema = v.pipe(
  v.object({
    deviceArn: v.intersect([
      DeviceArnSchema,
      v.pipe(v.any(), v.description('The ARN of the device.')),
    ]),
    deviceCapabilities: v.intersect([
      JsonValueSchema,
      v.pipe(v.any(), v.description('Details about the capabilities of the device.')),
    ]),
    deviceName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the device.')),
    ]),
    deviceStatus: v.intersect([
      DeviceStatusSchema,
      v.pipe(v.any(), v.description('The status of the device.')),
    ]),
    deviceType: v.intersect([
      DeviceTypeSchema,
      v.pipe(v.any(), v.description('The type of the device.')),
    ]),
    providerName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the partner company for the device.')),
    ]),
  }),
  v.metadata({ ref: 'GetDeviceResponse' }),
)

export type GetDeviceResponse = v.InferOutput<typeof GetDeviceResponseSchema>

export const AlgorithmSpecificationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        containerImage: v.intersect([
          ContainerImageSchema,
          v.pipe(
            v.any(),
            v.description('The container image used to create an Amazon Braket job.'),
          ),
        ]),
        scriptModeConfig: v.intersect([
          ScriptModeConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configures the paths to the Python scripts used for entry and training.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Defines the Amazon Braket job to be created. Specifies the container image the job uses and the paths to the Python scripts used for entry and training.',
    ),
  ),
  v.metadata({ ref: 'AlgorithmSpecification' }),
)

export type AlgorithmSpecification = v.InferOutput<typeof AlgorithmSpecificationSchema>

export const IntegerSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Integer' }))

export type Integer = v.InferOutput<typeof IntegerSchema>

export const JobCheckpointConfigSchema = v.pipe(
  v.pipe(
    v.object({
      localPath: v.optional(
        v.intersect([
          String4096Schema,
          v.pipe(
            v.any(),
            v.description(
              '(Optional) The local directory where checkpoints are written. The default directory is <code>/opt/braket/checkpoints/</code>.',
            ),
          ),
        ]),
      ),
      s3Uri: v.intersect([
        S3PathSchema,
        v.pipe(
          v.any(),
          v.description(
            'Identifies the S3 path where you want Amazon Braket to store checkpoints. For example, <code>s3://bucket-name/key-name-prefix</code>.',
          ),
        ),
      ]),
    }),
    v.description('Contains information about the output locations for job checkpoint data.'),
  ),
  v.metadata({ ref: 'JobCheckpointConfig' }),
)

export type JobCheckpointConfig = v.InferOutput<typeof JobCheckpointConfigSchema>

export const SyntheticTimestampDateTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'SyntheticTimestamp_date_time' }),
)

export type SyntheticTimestampDateTime = v.InferOutput<typeof SyntheticTimestampDateTimeSchema>

export const DeviceConfigSchema = v.pipe(
  v.pipe(
    v.object({
      device: v.intersect([
        String256Schema,
        v.pipe(
          v.any(),
          v.description(
            'The primary quantum processing unit (QPU) or simulator used to create and run an Amazon Braket job.',
          ),
        ),
      ]),
    }),
    v.description(
      'Configures the quantum processing units (QPUs) or simulator used to create and run an Amazon Braket job.',
    ),
  ),
  v.metadata({ ref: 'DeviceConfig' }),
)

export type DeviceConfig = v.InferOutput<typeof DeviceConfigSchema>

export const JobEventTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'JobEventType' }),
)

export type JobEventType = v.InferOutput<typeof JobEventTypeSchema>

export const JobEventDetailsMessageStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2500)),
  v.metadata({ ref: 'JobEventDetailsMessageString' }),
)

export type JobEventDetailsMessageString = v.InferOutput<typeof JobEventDetailsMessageStringSchema>

export const JobEventDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        eventType: v.intersect([
          JobEventTypeSchema,
          v.pipe(
            v.any(),
            v.description('The type of event that occurred related to the Amazon Braket job.'),
          ),
        ]),
        message: v.intersect([
          JobEventDetailsMessageStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A message describing the event that occurred related to the Amazon Braket job.',
            ),
          ),
        ]),
        timeOfEvent: v.intersect([
          SyntheticTimestampDateTimeSchema,
          v.pipe(
            v.any(),
            v.description('TThe type of event that occurred related to the Amazon Braket job.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Details about the type and time events occurred related to the Amazon Braket job.',
    ),
  ),
  v.metadata({ ref: 'JobEventDetails' }),
)

export type JobEventDetails = v.InferOutput<typeof JobEventDetailsSchema>

export const JobEventsSchema = v.pipe(
  v.pipe(v.array(JobEventDetailsSchema), v.minLength(0), v.maxLength(20)),
  v.metadata({ ref: 'JobEvents' }),
)

export type JobEvents = v.InferOutput<typeof JobEventsSchema>

export const String1024Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'String1024' }),
)

export type String1024 = v.InferOutput<typeof String1024Schema>

export const HyperParametersSchema = v.pipe(
  v.record(v.string(), HyperParametersValueStringSchema),
  v.metadata({ ref: 'HyperParameters' }),
)

export type HyperParameters = v.InferOutput<typeof HyperParametersSchema>

export const InputConfigListSchema = v.pipe(
  v.array(InputFileConfigSchema),
  v.metadata({ ref: 'InputConfigList' }),
)

export type InputConfigList = v.InferOutput<typeof InputConfigListSchema>

export const InstanceConfigSchema = v.pipe(
  v.pipe(
    v.object({
      instanceCount: v.optional(
        v.intersect([
          InstanceConfigInstanceCountIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'Configures the number of resource instances to use while running an Amazon Braket job on Amazon Braket. The default value is 1.',
            ),
          ),
        ]),
      ),
      instanceType: v.intersect([
        InstanceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configures the type resource instances to use while running an Amazon Braket hybrid job.',
          ),
        ),
      ]),
      volumeSizeInGb: v.intersect([
        InstanceConfigVolumeSizeInGbIntegerSchema,
        v.pipe(
          v.any(),
          v.description('The size of the storage volume, in GB, that user wants to provision.'),
        ),
      ]),
    }),
    v.description(
      'Configures the resource instances to use while running the Amazon Braket hybrid job on Amazon Braket.',
    ),
  ),
  v.metadata({ ref: 'InstanceConfig' }),
)

export type InstanceConfig = v.InferOutput<typeof InstanceConfigSchema>

export const GetJobResponseJobNameStringSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,50}$/),
    v.minCodePoints(1),
    v.maxCodePoints(50),
  ),
  v.metadata({ ref: 'GetJobResponseJobNameString' }),
)

export type GetJobResponseJobNameString = v.InferOutput<typeof GetJobResponseJobNameStringSchema>

export const JobOutputDataConfigSchema = v.pipe(
  v.pipe(
    v.object({
      kmsKeyId: v.optional(
        v.intersect([
          String2048Schema,
          v.pipe(
            v.any(),
            v.description(
              'The AWS Key Management Service (AWS KMS) key that Amazon Braket uses to encrypt the job training artifacts at rest using Amazon S3 server-side encryption.',
            ),
          ),
        ]),
      ),
      s3Path: v.intersect([
        S3PathSchema,
        v.pipe(
          v.any(),
          v.description(
            'Identifies the S3 path where you want Amazon Braket to store the job training artifacts. For example, <code>s3://bucket-name/key-name-prefix</code>.',
          ),
        ),
      ]),
    }),
    v.description(
      'Specifies the path to the S3 location where you want to store job artifacts and the encryption key used to store them.',
    ),
  ),
  v.metadata({ ref: 'JobOutputDataConfig' }),
)

export type JobOutputDataConfig = v.InferOutput<typeof JobOutputDataConfigSchema>

export const RoleArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^arn:aws[a-z\-]*:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/)),
  v.metadata({ ref: 'RoleArn' }),
)

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const JobPrimaryStatusSchema = v.pipe(
  v.picklist(['QUEUED', 'RUNNING', 'COMPLETED', 'FAILED', 'CANCELLING', 'CANCELLED']),
  v.metadata({ ref: 'JobPrimaryStatus' }),
)

export type JobPrimaryStatus = v.InferOutput<typeof JobPrimaryStatusSchema>

export const JobStoppingConditionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        maxRuntimeInSeconds: v.intersect([
          JobStoppingConditionMaxRuntimeInSecondsIntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum length of time, in seconds, that an Amazon Braket job can run.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Specifies limits for how long an Amazon Braket job can run. '),
  ),
  v.metadata({ ref: 'JobStoppingCondition' }),
)

export type JobStoppingCondition = v.InferOutput<typeof JobStoppingConditionSchema>

export const TagsMapSchema = v.pipe(
  v.record(v.string(), StringSchema),
  v.metadata({ ref: 'TagsMap' }),
)

export type TagsMap = v.InferOutput<typeof TagsMapSchema>

export const GetJobResponseSchema = v.pipe(
  v.object({
    algorithmSpecification: v.intersect([
      AlgorithmSpecificationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Definition of the Amazon Braket job created. Specifies the container image the job uses, information about the Python scripts used for entry and training, and the user-defined metrics used to evaluation the job.',
        ),
      ),
    ]),
    billableDuration: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The billable time the Amazon Braket job used to complete.')),
      ]),
    ),
    checkpointConfig: v.optional(
      v.intersect([
        JobCheckpointConfigSchema,
        v.pipe(
          v.any(),
          v.description('Information about the output locations for job checkpoint data.'),
        ),
      ]),
    ),
    createdAt: v.intersect([
      SyntheticTimestampDateTimeSchema,
      v.pipe(v.any(), v.description('The date and time that the Amazon Braket job was created.')),
    ]),
    deviceConfig: v.optional(
      v.intersect([
        DeviceConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The quantum processing unit (QPU) or simulator used to run the Amazon Braket job.',
          ),
        ),
      ]),
    ),
    endedAt: v.optional(
      v.intersect([
        SyntheticTimestampDateTimeSchema,
        v.pipe(v.any(), v.description('The date and time that the Amazon Braket job ended.')),
      ]),
    ),
    events: v.optional(
      v.intersect([
        JobEventsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Details about the type and time events occurred related to the Amazon Braket job.',
          ),
        ),
      ]),
    ),
    failureReason: v.optional(
      v.intersect([
        String1024Schema,
        v.pipe(
          v.any(),
          v.description(
            'A description of the reason why an Amazon Braket job failed, if it failed.',
          ),
        ),
      ]),
    ),
    hyperParameters: v.optional(
      v.intersect([
        HyperParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Algorithm-specific parameters used by an Amazon Braket job that influence the quality of the traiing job. The values are set with a string of JSON key:value pairs, where the key is the name of the hyperparameter and the value is the value of th hyperparameter.',
          ),
        ),
      ]),
    ),
    inputDataConfig: v.optional(
      v.intersect([
        InputConfigListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of parameters that specify the name and type of input data and where it is located.',
          ),
        ),
      ]),
    ),
    instanceConfig: v.intersect([
      InstanceConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'The resource instances to use while running the hybrid job on Amazon Braket.',
        ),
      ),
    ]),
    jobArn: v.intersect([
      JobArnSchema,
      v.pipe(v.any(), v.description('The ARN of the Amazon Braket job.')),
    ]),
    jobName: v.intersect([
      GetJobResponseJobNameStringSchema,
      v.pipe(v.any(), v.description('The name of the Amazon Braket job.')),
    ]),
    outputDataConfig: v.intersect([
      JobOutputDataConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'The path to the S3 location where job artifacts are stored and the encryption key used to store them there.',
        ),
      ),
    ]),
    roleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of an IAM role that Amazon Braket can assume to perform tasks on behalf of a user. It can access user resources, run an Amazon Braket job container on behalf of user, and output resources to the s3 buckets of a user.',
        ),
      ),
    ]),
    startedAt: v.optional(
      v.intersect([
        SyntheticTimestampDateTimeSchema,
        v.pipe(v.any(), v.description('The date and time that the Amazon Braket job was started.')),
      ]),
    ),
    status: v.intersect([
      JobPrimaryStatusSchema,
      v.pipe(v.any(), v.description('The status of the Amazon Braket job.')),
    ]),
    stoppingCondition: v.optional(
      v.intersect([
        JobStoppingConditionSchema,
        v.pipe(
          v.any(),
          v.description('The user-defined criteria that specifies when to stop a job running.'),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagsMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'A tag object that consists of a key and an optional value, used to manage metadata for Amazon Braket resources.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetJobResponse' }),
)

export type GetJobResponse = v.InferOutput<typeof GetJobResponseSchema>

export const LongSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Long' }))

export type Long = v.InferOutput<typeof LongSchema>

export const QuantumTaskStatusSchema = v.pipe(
  v.picklist(['CREATED', 'QUEUED', 'RUNNING', 'COMPLETED', 'FAILED', 'CANCELLING', 'CANCELLED']),
  v.metadata({ ref: 'QuantumTaskStatus' }),
)

export type QuantumTaskStatus = v.InferOutput<typeof QuantumTaskStatusSchema>

export const GetQuantumTaskResponseSchema = v.pipe(
  v.object({
    createdAt: v.intersect([
      SyntheticTimestampDateTimeSchema,
      v.pipe(v.any(), v.description('The time at which the task was created.')),
    ]),
    deviceArn: v.intersect([
      DeviceArnSchema,
      v.pipe(v.any(), v.description('The ARN of the device the task was run on.')),
    ]),
    deviceParameters: v.intersect([
      JsonValueSchema,
      v.pipe(v.any(), v.description('The parameters for the device on which the task ran.')),
    ]),
    endedAt: v.optional(
      v.intersect([
        SyntheticTimestampDateTimeSchema,
        v.pipe(v.any(), v.description('The time at which the task ended.')),
      ]),
    ),
    failureReason: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The reason that a task failed.'))]),
    ),
    jobArn: v.optional(
      v.intersect([
        JobArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the Amazon Braket job associated with the quantum task.'),
        ),
      ]),
    ),
    outputS3Bucket: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The S3 bucket where task results are stored.')),
    ]),
    outputS3Directory: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The folder in the S3 bucket where task results are stored.')),
    ]),
    quantumTaskArn: v.intersect([
      QuantumTaskArnSchema,
      v.pipe(v.any(), v.description('The ARN of the task.')),
    ]),
    shots: v.intersect([
      LongSchema,
      v.pipe(v.any(), v.description('The number of shots used in the task.')),
    ]),
    status: v.intersect([
      QuantumTaskStatusSchema,
      v.pipe(v.any(), v.description('The status of the task.')),
    ]),
    tags: v.optional(
      v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description('The tags that belong to this task.')),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetQuantumTaskResponse' }),
)

export type GetQuantumTaskResponse = v.InferOutput<typeof GetQuantumTaskResponseSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      tags: v.intersect([
        TagsMapSchema,
        v.pipe(
          v.any(),
          v.description('Displays the key, value pairs of tags associated with this resource.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const DeviceSummarySchema = v.pipe(
  v.pipe(
    v.object({
      deviceArn: v.intersect([
        DeviceArnSchema,
        v.pipe(v.any(), v.description('The ARN of the device.')),
      ]),
      deviceName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the device.')),
      ]),
      deviceStatus: v.intersect([
        DeviceStatusSchema,
        v.pipe(v.any(), v.description('The status of the device.')),
      ]),
      deviceType: v.intersect([
        DeviceTypeSchema,
        v.pipe(v.any(), v.description('The type of the device.')),
      ]),
      providerName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The provider of the device.')),
      ]),
    }),
    v.description('Includes information about the device.'),
  ),
  v.metadata({ ref: 'DeviceSummary' }),
)

export type DeviceSummary = v.InferOutput<typeof DeviceSummarySchema>

export const DeviceSummaryListSchema = v.pipe(
  v.array(DeviceSummarySchema),
  v.metadata({ ref: 'DeviceSummaryList' }),
)

export type DeviceSummaryList = v.InferOutput<typeof DeviceSummaryListSchema>

export const SearchDevicesResponseSchema = v.pipe(
  v.object({
    devices: v.intersect([
      DeviceSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of <code>DeviceSummary</code> objects for devices that match the specified filter values.',
        ),
      ),
    ]),
    nextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token used for pagination of results, or null if there are no additional results. Use the token value in a subsequent request to continue results where the previous request ended.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'SearchDevicesResponse' }),
)

export type SearchDevicesResponse = v.InferOutput<typeof SearchDevicesResponseSchema>

export const SearchDevicesFilterNameStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'SearchDevicesFilterNameString' }),
)

export type SearchDevicesFilterNameString = v.InferOutput<
  typeof SearchDevicesFilterNameStringSchema
>

export const SearchDevicesFilterValuesListSchema = v.pipe(
  v.pipe(v.array(String256Schema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'SearchDevicesFilterValuesList' }),
)

export type SearchDevicesFilterValuesList = v.InferOutput<
  typeof SearchDevicesFilterValuesListSchema
>

export const SearchDevicesFilterSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        SearchDevicesFilterNameStringSchema,
        v.pipe(v.any(), v.description('The name to use to filter results.')),
      ]),
      values: v.intersect([
        SearchDevicesFilterValuesListSchema,
        v.pipe(v.any(), v.description('The values to use to filter results.')),
      ]),
    }),
    v.description('The filter to use for searching devices.'),
  ),
  v.metadata({ ref: 'SearchDevicesFilter' }),
)

export type SearchDevicesFilter = v.InferOutput<typeof SearchDevicesFilterSchema>

export const JobSummarySchema = v.pipe(
  v.pipe(
    v.object({
      createdAt: v.intersect([
        SyntheticTimestampDateTimeSchema,
        v.pipe(v.any(), v.description('The date and time that the Amazon Braket job was created.')),
      ]),
      device: v.intersect([
        String256Schema,
        v.pipe(
          v.any(),
          v.description(
            'Provides summary information about the primary device used by an Amazon Braket job.',
          ),
        ),
      ]),
      endedAt: v.optional(
        v.intersect([
          SyntheticTimestampDateTimeSchema,
          v.pipe(v.any(), v.description('The date and time that the Amazon Braket job ended.')),
        ]),
      ),
      jobArn: v.intersect([
        JobArnSchema,
        v.pipe(v.any(), v.description('The ARN of the Amazon Braket job.')),
      ]),
      jobName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the Amazon Braket job.')),
      ]),
      startedAt: v.optional(
        v.intersect([
          SyntheticTimestampDateTimeSchema,
          v.pipe(
            v.any(),
            v.description('The date and time that the Amazon Braket job was started.'),
          ),
        ]),
      ),
      status: v.intersect([
        JobPrimaryStatusSchema,
        v.pipe(v.any(), v.description('The status of the Amazon Braket job.')),
      ]),
      tags: v.optional(
        v.intersect([
          TagsMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'A tag object that consists of a key and an optional value, used to manage metadata for Amazon Braket resources.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Provides summary information about an Amazon Braket job.'),
  ),
  v.metadata({ ref: 'JobSummary' }),
)

export type JobSummary = v.InferOutput<typeof JobSummarySchema>

export const JobSummaryListSchema = v.pipe(
  v.array(JobSummarySchema),
  v.metadata({ ref: 'JobSummaryList' }),
)

export type JobSummaryList = v.InferOutput<typeof JobSummaryListSchema>

export const SearchJobsResponseSchema = v.pipe(
  v.object({
    jobs: v.intersect([
      JobSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of <code>JobSummary</code> objects for devices that match the specified filter values.',
        ),
      ),
    ]),
    nextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token used for pagination of results, or <code>null</code> if there are no additional results. Use the token value in a subsequent request to continue results where the previous request ended.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'SearchJobsResponse' }),
)

export type SearchJobsResponse = v.InferOutput<typeof SearchJobsResponseSchema>

export const String64Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'String64' }),
)

export type String64 = v.InferOutput<typeof String64Schema>

export const SearchJobsFilterOperatorSchema = v.pipe(
  v.picklist(['LT', 'LTE', 'EQUAL', 'GT', 'GTE', 'BETWEEN', 'CONTAINS']),
  v.metadata({ ref: 'SearchJobsFilterOperator' }),
)

export type SearchJobsFilterOperator = v.InferOutput<typeof SearchJobsFilterOperatorSchema>

export const SearchJobsFilterValuesListSchema = v.pipe(
  v.pipe(v.array(String256Schema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'SearchJobsFilterValuesList' }),
)

export type SearchJobsFilterValuesList = v.InferOutput<typeof SearchJobsFilterValuesListSchema>

export const SearchJobsFilterSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        String64Schema,
        v.pipe(v.any(), v.description('The name to use for the jobs filter.')),
      ]),
      operator: v.intersect([
        SearchJobsFilterOperatorSchema,
        v.pipe(v.any(), v.description('An operator to use for the jobs filter.')),
      ]),
      values: v.intersect([
        SearchJobsFilterValuesListSchema,
        v.pipe(v.any(), v.description('The values to use for the jobs filter.')),
      ]),
    }),
    v.description('A filter used to search for Amazon Braket jobs.'),
  ),
  v.metadata({ ref: 'SearchJobsFilter' }),
)

export type SearchJobsFilter = v.InferOutput<typeof SearchJobsFilterSchema>

export const QuantumTaskSummarySchema = v.pipe(
  v.pipe(
    v.object({
      createdAt: v.intersect([
        SyntheticTimestampDateTimeSchema,
        v.pipe(v.any(), v.description('The time at which the task was created.')),
      ]),
      deviceArn: v.intersect([
        DeviceArnSchema,
        v.pipe(v.any(), v.description('The ARN of the device the task ran on.')),
      ]),
      endedAt: v.optional(
        v.intersect([
          SyntheticTimestampDateTimeSchema,
          v.pipe(v.any(), v.description('The time at which the task finished.')),
        ]),
      ),
      outputS3Bucket: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The S3 bucket where the task result file is stored..')),
      ]),
      outputS3Directory: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The folder in the S3 bucket where the task result file is stored.'),
        ),
      ]),
      quantumTaskArn: v.intersect([
        QuantumTaskArnSchema,
        v.pipe(v.any(), v.description('The ARN of the task.')),
      ]),
      shots: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The shots used for the task.')),
      ]),
      status: v.intersect([
        QuantumTaskStatusSchema,
        v.pipe(v.any(), v.description('The status of the task.')),
      ]),
      tags: v.optional(
        v.intersect([
          TagsMapSchema,
          v.pipe(
            v.any(),
            v.description(
              'Displays the key, value pairs of tags associated with this quantum task.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Includes information about a quantum task.'),
  ),
  v.metadata({ ref: 'QuantumTaskSummary' }),
)

export type QuantumTaskSummary = v.InferOutput<typeof QuantumTaskSummarySchema>

export const QuantumTaskSummaryListSchema = v.pipe(
  v.array(QuantumTaskSummarySchema),
  v.metadata({ ref: 'QuantumTaskSummaryList' }),
)

export type QuantumTaskSummaryList = v.InferOutput<typeof QuantumTaskSummaryListSchema>

export const SearchQuantumTasksResponseSchema = v.pipe(
  v.object({
    nextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token used for pagination of results, or null if there are no additional results. Use the token value in a subsequent request to continue results where the previous request ended.',
          ),
        ),
      ]),
    ),
    quantumTasks: v.intersect([
      QuantumTaskSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of <code>QuantumTaskSummary</code> objects for tasks that match the specified filters.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'SearchQuantumTasksResponse' }),
)

export type SearchQuantumTasksResponse = v.InferOutput<typeof SearchQuantumTasksResponseSchema>

export const SearchQuantumTasksFilterOperatorSchema = v.pipe(
  v.picklist(['LT', 'LTE', 'EQUAL', 'GT', 'GTE', 'BETWEEN']),
  v.metadata({ ref: 'SearchQuantumTasksFilterOperator' }),
)

export type SearchQuantumTasksFilterOperator = v.InferOutput<
  typeof SearchQuantumTasksFilterOperatorSchema
>

export const SearchQuantumTasksFilterValuesListSchema = v.pipe(
  v.pipe(v.array(String256Schema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'SearchQuantumTasksFilterValuesList' }),
)

export type SearchQuantumTasksFilterValuesList = v.InferOutput<
  typeof SearchQuantumTasksFilterValuesListSchema
>

export const SearchQuantumTasksFilterSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        String64Schema,
        v.pipe(v.any(), v.description('The name of the device used for the task.')),
      ]),
      operator: v.intersect([
        SearchQuantumTasksFilterOperatorSchema,
        v.pipe(v.any(), v.description('An operator to use in the filter.')),
      ]),
      values: v.intersect([
        SearchQuantumTasksFilterValuesListSchema,
        v.pipe(v.any(), v.description('The values to use for the filter.')),
      ]),
    }),
    v.description('A filter to use to search for tasks.'),
  ),
  v.metadata({ ref: 'SearchQuantumTasksFilter' }),
)

export type SearchQuantumTasksFilter = v.InferOutput<typeof SearchQuantumTasksFilterSchema>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const CancelJobRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CancelJobRequest' }),
)

export type CancelJobRequest = v.InferOutput<typeof CancelJobRequestSchema>

export const CancelQuantumTaskRequestSchema = v.pipe(
  v.object({
    clientToken: v.intersect([
      String64Schema,
      v.pipe(v.any(), v.description('The client token associated with the request.')),
    ]),
  }),
  v.metadata({ ref: 'CancelQuantumTaskRequest' }),
)

export type CancelQuantumTaskRequest = v.InferOutput<typeof CancelQuantumTaskRequestSchema>

export const CreateJobRequestInputDataConfigListSchema = v.pipe(
  v.pipe(v.array(InputFileConfigSchema), v.minLength(0), v.maxLength(20)),
  v.metadata({ ref: 'CreateJobRequestInputDataConfigList' }),
)

export type CreateJobRequestInputDataConfigList = v.InferOutput<
  typeof CreateJobRequestInputDataConfigListSchema
>

export const CreateJobRequestJobNameStringSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,50}$/),
    v.minCodePoints(1),
    v.maxCodePoints(50),
  ),
  v.metadata({ ref: 'CreateJobRequestJobNameString' }),
)

export type CreateJobRequestJobNameString = v.InferOutput<
  typeof CreateJobRequestJobNameStringSchema
>

export const CreateJobRequestSchema = v.pipe(
  v.object({
    algorithmSpecification: v.intersect([
      AlgorithmSpecificationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Definition of the Amazon Braket job to be created. Specifies the container image the job uses and information about the Python scripts used for entry and training.',
        ),
      ),
    ]),
    checkpointConfig: v.optional(
      v.intersect([
        JobCheckpointConfigSchema,
        v.pipe(
          v.any(),
          v.description('Information about the output locations for job checkpoint data.'),
        ),
      ]),
    ),
    clientToken: v.intersect([
      String64Schema,
      v.pipe(
        v.any(),
        v.description('A unique token that guarantees that the call to this API is idempotent.'),
      ),
    ]),
    deviceConfig: v.intersect([
      DeviceConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'The quantum processing unit (QPU) or simulator used to create an Amazon Braket job.',
        ),
      ),
    ]),
    hyperParameters: v.optional(
      v.intersect([
        HyperParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'Algorithm-specific parameters used by an Amazon Braket job that influence the quality of the training job. The values are set with a string of JSON key:value pairs, where the key is the name of the hyperparameter and the value is the value of th hyperparameter.',
          ),
        ),
      ]),
    ),
    inputDataConfig: v.optional(
      v.intersect([
        CreateJobRequestInputDataConfigListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of parameters that specify the name and type of input data and where it is located.',
          ),
        ),
      ]),
    ),
    instanceConfig: v.intersect([
      InstanceConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Configuration of the resource instances to use while running the hybrid job on Amazon Braket.',
        ),
      ),
    ]),
    jobName: v.intersect([
      CreateJobRequestJobNameStringSchema,
      v.pipe(v.any(), v.description('The name of the Amazon Braket job.')),
    ]),
    outputDataConfig: v.intersect([
      JobOutputDataConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'The path to the S3 location where you want to store job artifacts and the encryption key used to store them.',
        ),
      ),
    ]),
    roleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          "The Amazon Resource Name (ARN) of an IAM role that Amazon Braket can assume to perform tasks on behalf of a user. It can access user resources, run an Amazon Braket job container on behalf of user, and output resources to the users' s3 buckets.",
        ),
      ),
    ]),
    stoppingCondition: v.optional(
      v.intersect([
        JobStoppingConditionSchema,
        v.pipe(
          v.any(),
          v.description(' The user-defined criteria that specifies when a job stops running.'),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagsMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'A tag object that consists of a key and an optional value, used to manage metadata for Amazon Braket resources.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateJobRequest' }),
)

export type CreateJobRequest = v.InferOutput<typeof CreateJobRequestSchema>

export const CreateQuantumTaskRequestDeviceParametersStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(48000)),
  v.metadata({ ref: 'CreateQuantumTaskRequestDeviceParametersString' }),
)

export type CreateQuantumTaskRequestDeviceParametersString = v.InferOutput<
  typeof CreateQuantumTaskRequestDeviceParametersStringSchema
>

export const JobTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'JobToken' }),
)

export type JobToken = v.InferOutput<typeof JobTokenSchema>

export const CreateQuantumTaskRequestOutputS3BucketStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(63)),
  v.metadata({ ref: 'CreateQuantumTaskRequestOutputS3BucketString' }),
)

export type CreateQuantumTaskRequestOutputS3BucketString = v.InferOutput<
  typeof CreateQuantumTaskRequestOutputS3BucketStringSchema
>

export const CreateQuantumTaskRequestOutputS3KeyPrefixStringSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'CreateQuantumTaskRequestOutputS3KeyPrefixString' }),
)

export type CreateQuantumTaskRequestOutputS3KeyPrefixString = v.InferOutput<
  typeof CreateQuantumTaskRequestOutputS3KeyPrefixStringSchema
>

export const CreateQuantumTaskRequestShotsLongSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'CreateQuantumTaskRequestShotsLong' }),
)

export type CreateQuantumTaskRequestShotsLong = v.InferOutput<
  typeof CreateQuantumTaskRequestShotsLongSchema
>

export const CreateQuantumTaskRequestSchema = v.pipe(
  v.object({
    action: v.intersect([
      JsonValueSchema,
      v.pipe(v.any(), v.description('The action associated with the task.')),
    ]),
    clientToken: v.intersect([
      String64Schema,
      v.pipe(v.any(), v.description('The client token associated with the request.')),
    ]),
    deviceArn: v.intersect([
      DeviceArnSchema,
      v.pipe(v.any(), v.description('The ARN of the device to run the task on.')),
    ]),
    deviceParameters: v.optional(
      v.intersect([
        CreateQuantumTaskRequestDeviceParametersStringSchema,
        v.pipe(v.any(), v.description('The parameters for the device to run the task on.')),
      ]),
    ),
    jobToken: v.optional(
      v.intersect([
        JobTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for an Amazon Braket job that associates it with the quantum task.',
          ),
        ),
      ]),
    ),
    outputS3Bucket: v.intersect([
      CreateQuantumTaskRequestOutputS3BucketStringSchema,
      v.pipe(v.any(), v.description('The S3 bucket to store task result files in.')),
    ]),
    outputS3KeyPrefix: v.intersect([
      CreateQuantumTaskRequestOutputS3KeyPrefixStringSchema,
      v.pipe(
        v.any(),
        v.description('The key prefix for the location in the S3 bucket to store task results in.'),
      ),
    ]),
    shots: v.intersect([
      CreateQuantumTaskRequestShotsLongSchema,
      v.pipe(v.any(), v.description('The number of shots to use for the task.')),
    ]),
    tags: v.optional(
      v.intersect([
        TagsMapSchema,
        v.pipe(v.any(), v.description("Tags to be added to the quantum task you're creating.")),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateQuantumTaskRequest' }),
)

export type CreateQuantumTaskRequest = v.InferOutput<typeof CreateQuantumTaskRequestSchema>

export const GetDeviceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetDeviceRequest' }),
)

export type GetDeviceRequest = v.InferOutput<typeof GetDeviceRequestSchema>

export const GetJobRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetJobRequest' }),
)

export type GetJobRequest = v.InferOutput<typeof GetJobRequestSchema>

export const GetQuantumTaskRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetQuantumTaskRequest' }),
)

export type GetQuantumTaskRequest = v.InferOutput<typeof GetQuantumTaskRequestSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const SearchDevicesRequestFiltersListSchema = v.pipe(
  v.pipe(v.array(SearchDevicesFilterSchema), v.minLength(0), v.maxLength(10)),
  v.metadata({ ref: 'SearchDevicesRequestFiltersList' }),
)

export type SearchDevicesRequestFiltersList = v.InferOutput<
  typeof SearchDevicesRequestFiltersListSchema
>

export const SearchDevicesRequestMaxResultsIntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'SearchDevicesRequestMaxResultsInteger' }),
)

export type SearchDevicesRequestMaxResultsInteger = v.InferOutput<
  typeof SearchDevicesRequestMaxResultsIntegerSchema
>

export const SearchDevicesRequestSchema = v.pipe(
  v.object({
    filters: v.intersect([
      SearchDevicesRequestFiltersListSchema,
      v.pipe(v.any(), v.description('The filter values to use to search for a device.')),
    ]),
    maxResults: v.optional(
      v.intersect([
        SearchDevicesRequestMaxResultsIntegerSchema,
        v.pipe(v.any(), v.description('The maximum number of results to return in the response.')),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token used for pagination of results returned in the response. Use the token returned from the previous request continue results where the previous request ended.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'SearchDevicesRequest' }),
)

export type SearchDevicesRequest = v.InferOutput<typeof SearchDevicesRequestSchema>

export const SearchJobsRequestFiltersListSchema = v.pipe(
  v.pipe(v.array(SearchJobsFilterSchema), v.minLength(0), v.maxLength(10)),
  v.metadata({ ref: 'SearchJobsRequestFiltersList' }),
)

export type SearchJobsRequestFiltersList = v.InferOutput<typeof SearchJobsRequestFiltersListSchema>

export const SearchJobsRequestMaxResultsIntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'SearchJobsRequestMaxResultsInteger' }),
)

export type SearchJobsRequestMaxResultsInteger = v.InferOutput<
  typeof SearchJobsRequestMaxResultsIntegerSchema
>

export const SearchJobsRequestSchema = v.pipe(
  v.object({
    filters: v.intersect([
      SearchJobsRequestFiltersListSchema,
      v.pipe(v.any(), v.description('The filter values to use when searching for a job.')),
    ]),
    maxResults: v.optional(
      v.intersect([
        SearchJobsRequestMaxResultsIntegerSchema,
        v.pipe(v.any(), v.description('The maximum number of results to return in the response.')),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token used for pagination of results returned in the response. Use the token returned from the previous request to continue results where the previous request ended.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'SearchJobsRequest' }),
)

export type SearchJobsRequest = v.InferOutput<typeof SearchJobsRequestSchema>

export const SearchQuantumTasksRequestFiltersListSchema = v.pipe(
  v.pipe(v.array(SearchQuantumTasksFilterSchema), v.minLength(0), v.maxLength(10)),
  v.metadata({ ref: 'SearchQuantumTasksRequestFiltersList' }),
)

export type SearchQuantumTasksRequestFiltersList = v.InferOutput<
  typeof SearchQuantumTasksRequestFiltersListSchema
>

export const SearchQuantumTasksRequestMaxResultsIntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'SearchQuantumTasksRequestMaxResultsInteger' }),
)

export type SearchQuantumTasksRequestMaxResultsInteger = v.InferOutput<
  typeof SearchQuantumTasksRequestMaxResultsIntegerSchema
>

export const SearchQuantumTasksRequestSchema = v.pipe(
  v.object({
    filters: v.intersect([
      SearchQuantumTasksRequestFiltersListSchema,
      v.pipe(v.any(), v.description('Array of <code>SearchQuantumTasksFilter</code> objects.')),
    ]),
    maxResults: v.optional(
      v.intersect([
        SearchQuantumTasksRequestMaxResultsIntegerSchema,
        v.pipe(v.any(), v.description('Maximum number of results to return in the response.')),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A token used for pagination of results returned in the response. Use the token returned from the previous request continue results where the previous request ended.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'SearchQuantumTasksRequest' }),
)

export type SearchQuantumTasksRequest = v.InferOutput<typeof SearchQuantumTasksRequestSchema>

export const TagKeysSchema = v.pipe(v.array(StringSchema), v.metadata({ ref: 'TagKeys' }))

export type TagKeys = v.InferOutput<typeof TagKeysSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    tags: v.intersect([
      TagsMapSchema,
      v.pipe(v.any(), v.description('Specify the tags to add to the resource.')),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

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
