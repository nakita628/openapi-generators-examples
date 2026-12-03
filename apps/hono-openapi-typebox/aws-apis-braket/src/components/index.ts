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

export const CancellationStatusSchema = Type.Union(
  [Type.Literal('CANCELLING'), Type.Literal('CANCELLED')],
  { ref: 'CancellationStatus' },
)

export type CancellationStatus = Static<typeof CancellationStatusSchema>

export const JobArnSchema = Type.String({
  ref: 'JobArn',
  pattern: '^arn:aws[a-z\\-]*:braket:[a-z0-9\\-]*:[0-9]{12}:job/.*$',
})

export type JobArn = Static<typeof JobArnSchema>

export const CancelJobResponseSchema = Type.Object(
  {
    cancellationStatus: Type.Intersect([
      CancellationStatusSchema,
      Type.Any({ description: 'The status of the job cancellation request.' }),
    ]),
    jobArn: Type.Intersect([
      JobArnSchema,
      Type.Any({ description: 'The ARN of the Amazon Braket job.' }),
    ]),
  },
  { ref: 'CancelJobResponse' },
)

export type CancelJobResponse = Static<typeof CancelJobResponseSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const InternalServiceExceptionSchema = Type.Any({ ref: 'InternalServiceException' })

export type InternalServiceException = Static<typeof InternalServiceExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const QuantumTaskArnSchema = Type.String({
  ref: 'QuantumTaskArn',
  minLength: 1,
  maxLength: 256,
})

export type QuantumTaskArn = Static<typeof QuantumTaskArnSchema>

export const CancelQuantumTaskResponseSchema = Type.Object(
  {
    cancellationStatus: Type.Intersect([
      CancellationStatusSchema,
      Type.Any({ description: 'The status of the cancellation request.' }),
    ]),
    quantumTaskArn: Type.Intersect([
      QuantumTaskArnSchema,
      Type.Any({ description: 'The ARN of the task.' }),
    ]),
  },
  { ref: 'CancelQuantumTaskResponse' },
)

export type CancelQuantumTaskResponse = Static<typeof CancelQuantumTaskResponseSchema>

export const CreateJobResponseSchema = Type.Object(
  {
    jobArn: Type.Intersect([
      JobArnSchema,
      Type.Any({ description: 'The ARN of the Amazon Braket job created.' }),
    ]),
  },
  { ref: 'CreateJobResponse' },
)

export type CreateJobResponse = Static<typeof CreateJobResponseSchema>

export const UriSchema = Type.String({
  ref: 'Uri',
  pattern: '\\d{10,14}\\.dkr\\.ecr.[a-z0-9-]+\\.amazonaws\\.com\\/.+(@sha256)?:.+',
  minLength: 1,
  maxLength: 255,
})

export type Uri = Static<typeof UriSchema>

export const ContainerImageSchema = Type.Object(
  {
    uri: Type.Intersect([
      UriSchema,
      Type.Any({ description: 'The URI locating the container image.' }),
    ]),
  },
  {
    ref: 'ContainerImage',
    description: 'The container image used to create an Amazon Braket job.',
  },
)

export type ContainerImage = Static<typeof ContainerImageSchema>

export const CompressionTypeSchema = Type.Union([Type.Literal('NONE'), Type.Literal('GZIP')], {
  ref: 'CompressionType',
})

export type CompressionType = Static<typeof CompressionTypeSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const S3PathSchema = Type.String({
  ref: 'S3Path',
  pattern: '^(https|s3)://([^/]+)/?(.*)$',
  minLength: 0,
  maxLength: 1024,
})

export type S3Path = Static<typeof S3PathSchema>

export const ScriptModeConfigSchema = Type.Object(
  {
    compressionType: Type.Optional(
      Type.Intersect([
        CompressionTypeSchema,
        Type.Any({
          description:
            'The type of compression used by the Python scripts for an Amazon Braket job.',
        }),
      ]),
    ),
    entryPoint: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The path to the Python script that serves as the entry point for an Amazon Braket job.',
      }),
    ]),
    s3Uri: Type.Intersect([
      S3PathSchema,
      Type.Any({
        description:
          'The URI that specifies the S3 path to the Python script module that contains the training script used by an Amazon Braket job.',
      }),
    ]),
  },
  {
    ref: 'ScriptModeConfig',
    description:
      'Contains information about the Python scripts used for entry and by an Amazon Braket job.',
  },
)

export type ScriptModeConfig = Static<typeof ScriptModeConfigSchema>

export const String4096Schema = Type.String({ ref: 'String4096', minLength: 1, maxLength: 4096 })

export type String4096 = Static<typeof String4096Schema>

export const String256Schema = Type.String({ ref: 'String256', minLength: 1, maxLength: 256 })

export type String256 = Static<typeof String256Schema>

export const HyperParametersValueStringSchema = Type.String({
  ref: 'HyperParametersValueString',
  minLength: 1,
  maxLength: 2500,
})

export type HyperParametersValueString = Static<typeof HyperParametersValueStringSchema>

export const InputFileConfigChannelNameStringSchema = Type.String({
  ref: 'InputFileConfigChannelNameString',
  pattern: '^[A-Za-z0-9\\.\\-_]+$',
  minLength: 1,
  maxLength: 64,
})

export type InputFileConfigChannelNameString = Static<typeof InputFileConfigChannelNameStringSchema>

export const S3DataSourceSchema = Type.Object(
  {
    s3Uri: Type.Intersect([
      S3PathSchema,
      Type.Any({
        description:
          'Depending on the value specified for the <code>S3DataType</code>, identifies either a key name prefix or a manifest that locates the S3 data source.',
      }),
    ]),
  },
  {
    ref: 'S3DataSource',
    description: 'Information about the data stored in Amazon S3 used by the Amazon Braket job.',
  },
)

export type S3DataSource = Static<typeof S3DataSourceSchema>

export const DataSourceSchema = Type.Object(
  {
    s3DataSource: Type.Intersect([
      S3DataSourceSchema,
      Type.Any({
        description:
          'Information about the data stored in Amazon S3 used by the Amazon Braket job.',
      }),
    ]),
  },
  {
    ref: 'DataSource',
    description: 'Information about the source of the data used by the Amazon Braket job.',
  },
)

export type DataSource = Static<typeof DataSourceSchema>

export const InputFileConfigSchema = Type.Object(
  {
    channelName: Type.Intersect([
      InputFileConfigChannelNameStringSchema,
      Type.Any({ description: 'A named input source that an Amazon Braket job can consume.' }),
    ]),
    contentType: Type.Optional(
      Type.Intersect([String256Schema, Type.Any({ description: 'The MIME type of the data.' })]),
    ),
    dataSource: Type.Intersect([
      DataSourceSchema,
      Type.Any({ description: 'The location of the channel data.' }),
    ]),
  },
  {
    ref: 'InputFileConfig',
    description:
      'A list of parameters that specify the input channels, type of input data, and where it is located.',
  },
)

export type InputFileConfig = Static<typeof InputFileConfigSchema>

export const InstanceConfigInstanceCountIntegerSchema = Type.Integer({
  ref: 'InstanceConfigInstanceCountInteger',
  minimum: 1,
})

export type InstanceConfigInstanceCountInteger = Static<
  typeof InstanceConfigInstanceCountIntegerSchema
>

export const InstanceTypeSchema = Type.Union(
  [
    Type.Literal('ml.m4.xlarge'),
    Type.Literal('ml.m4.2xlarge'),
    Type.Literal('ml.m4.4xlarge'),
    Type.Literal('ml.m4.10xlarge'),
    Type.Literal('ml.m4.16xlarge'),
    Type.Literal('ml.g4dn.xlarge'),
    Type.Literal('ml.g4dn.2xlarge'),
    Type.Literal('ml.g4dn.4xlarge'),
    Type.Literal('ml.g4dn.8xlarge'),
    Type.Literal('ml.g4dn.12xlarge'),
    Type.Literal('ml.g4dn.16xlarge'),
    Type.Literal('ml.m5.large'),
    Type.Literal('ml.m5.xlarge'),
    Type.Literal('ml.m5.2xlarge'),
    Type.Literal('ml.m5.4xlarge'),
    Type.Literal('ml.m5.12xlarge'),
    Type.Literal('ml.m5.24xlarge'),
    Type.Literal('ml.c4.xlarge'),
    Type.Literal('ml.c4.2xlarge'),
    Type.Literal('ml.c4.4xlarge'),
    Type.Literal('ml.c4.8xlarge'),
    Type.Literal('ml.p2.xlarge'),
    Type.Literal('ml.p2.8xlarge'),
    Type.Literal('ml.p2.16xlarge'),
    Type.Literal('ml.p3.2xlarge'),
    Type.Literal('ml.p3.8xlarge'),
    Type.Literal('ml.p3.16xlarge'),
    Type.Literal('ml.p3dn.24xlarge'),
    Type.Literal('ml.p4d.24xlarge'),
    Type.Literal('ml.c5.xlarge'),
    Type.Literal('ml.c5.2xlarge'),
    Type.Literal('ml.c5.4xlarge'),
    Type.Literal('ml.c5.9xlarge'),
    Type.Literal('ml.c5.18xlarge'),
    Type.Literal('ml.c5n.xlarge'),
    Type.Literal('ml.c5n.2xlarge'),
    Type.Literal('ml.c5n.4xlarge'),
    Type.Literal('ml.c5n.9xlarge'),
    Type.Literal('ml.c5n.18xlarge'),
  ],
  { ref: 'InstanceType' },
)

export type InstanceType = Static<typeof InstanceTypeSchema>

export const InstanceConfigVolumeSizeInGbIntegerSchema = Type.Integer({
  ref: 'InstanceConfigVolumeSizeInGbInteger',
  minimum: 1,
})

export type InstanceConfigVolumeSizeInGbInteger = Static<
  typeof InstanceConfigVolumeSizeInGbIntegerSchema
>

export const String2048Schema = Type.String({ ref: 'String2048', minLength: 1, maxLength: 2048 })

export type String2048 = Static<typeof String2048Schema>

export const JobStoppingConditionMaxRuntimeInSecondsIntegerSchema = Type.Integer({
  ref: 'JobStoppingConditionMaxRuntimeInSecondsInteger',
  minimum: 1,
  maximum: 432000,
})

export type JobStoppingConditionMaxRuntimeInSecondsInteger = Static<
  typeof JobStoppingConditionMaxRuntimeInSecondsIntegerSchema
>

export const DeviceRetiredExceptionSchema = Type.Any({ ref: 'DeviceRetiredException' })

export type DeviceRetiredException = Static<typeof DeviceRetiredExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const CreateQuantumTaskResponseSchema = Type.Object(
  {
    quantumTaskArn: Type.Intersect([
      QuantumTaskArnSchema,
      Type.Any({ description: 'The ARN of the task created by the request.' }),
    ]),
  },
  { ref: 'CreateQuantumTaskResponse' },
)

export type CreateQuantumTaskResponse = Static<typeof CreateQuantumTaskResponseSchema>

export const DeviceOfflineExceptionSchema = Type.Any({ ref: 'DeviceOfflineException' })

export type DeviceOfflineException = Static<typeof DeviceOfflineExceptionSchema>

export const DeviceArnSchema = Type.String({ ref: 'DeviceArn', minLength: 1, maxLength: 256 })

export type DeviceArn = Static<typeof DeviceArnSchema>

export const JsonValueSchema = Type.String({ ref: 'JsonValue' })

export type JsonValue = Static<typeof JsonValueSchema>

export const DeviceStatusSchema = Type.Union(
  [Type.Literal('ONLINE'), Type.Literal('OFFLINE'), Type.Literal('RETIRED')],
  { ref: 'DeviceStatus' },
)

export type DeviceStatus = Static<typeof DeviceStatusSchema>

export const DeviceTypeSchema = Type.Union([Type.Literal('QPU'), Type.Literal('SIMULATOR')], {
  ref: 'DeviceType',
})

export type DeviceType = Static<typeof DeviceTypeSchema>

export const GetDeviceResponseSchema = Type.Object(
  {
    deviceArn: Type.Intersect([
      DeviceArnSchema,
      Type.Any({ description: 'The ARN of the device.' }),
    ]),
    deviceCapabilities: Type.Intersect([
      JsonValueSchema,
      Type.Any({ description: 'Details about the capabilities of the device.' }),
    ]),
    deviceName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the device.' }),
    ]),
    deviceStatus: Type.Intersect([
      DeviceStatusSchema,
      Type.Any({ description: 'The status of the device.' }),
    ]),
    deviceType: Type.Intersect([
      DeviceTypeSchema,
      Type.Any({ description: 'The type of the device.' }),
    ]),
    providerName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the partner company for the device.' }),
    ]),
  },
  { ref: 'GetDeviceResponse' },
)

export type GetDeviceResponse = Static<typeof GetDeviceResponseSchema>

export const AlgorithmSpecificationSchema = Type.Object(
  {
    containerImage: Type.Optional(
      Type.Intersect([
        ContainerImageSchema,
        Type.Any({ description: 'The container image used to create an Amazon Braket job.' }),
      ]),
    ),
    scriptModeConfig: Type.Optional(
      Type.Intersect([
        ScriptModeConfigSchema,
        Type.Any({
          description: 'Configures the paths to the Python scripts used for entry and training.',
        }),
      ]),
    ),
  },
  {
    ref: 'AlgorithmSpecification',
    description:
      'Defines the Amazon Braket job to be created. Specifies the container image the job uses and the paths to the Python scripts used for entry and training.',
  },
)

export type AlgorithmSpecification = Static<typeof AlgorithmSpecificationSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const JobCheckpointConfigSchema = Type.Object(
  {
    localPath: Type.Optional(
      Type.Intersect([
        String4096Schema,
        Type.Any({
          description:
            '(Optional) The local directory where checkpoints are written. The default directory is <code>/opt/braket/checkpoints/</code>.',
        }),
      ]),
    ),
    s3Uri: Type.Intersect([
      S3PathSchema,
      Type.Any({
        description:
          'Identifies the S3 path where you want Amazon Braket to store checkpoints. For example, <code>s3://bucket-name/key-name-prefix</code>.',
      }),
    ]),
  },
  {
    ref: 'JobCheckpointConfig',
    description: 'Contains information about the output locations for job checkpoint data.',
  },
)

export type JobCheckpointConfig = Static<typeof JobCheckpointConfigSchema>

export const SyntheticTimestampDateTimeSchema = Type.String({
  ref: 'SyntheticTimestamp_date_time',
  format: 'date-time',
})

export type SyntheticTimestampDateTime = Static<typeof SyntheticTimestampDateTimeSchema>

export const DeviceConfigSchema = Type.Object(
  {
    device: Type.Intersect([
      String256Schema,
      Type.Any({
        description:
          'The primary quantum processing unit (QPU) or simulator used to create and run an Amazon Braket job.',
      }),
    ]),
  },
  {
    ref: 'DeviceConfig',
    description:
      'Configures the quantum processing units (QPUs) or simulator used to create and run an Amazon Braket job.',
  },
)

export type DeviceConfig = Static<typeof DeviceConfigSchema>

export const JobEventTypeSchema = Type.Union(
  [
    Type.Literal('WAITING_FOR_PRIORITY'),
    Type.Literal('QUEUED_FOR_EXECUTION'),
    Type.Literal('STARTING_INSTANCE'),
    Type.Literal('DOWNLOADING_DATA'),
    Type.Literal('RUNNING'),
    Type.Literal('DEPRIORITIZED_DUE_TO_INACTIVITY'),
    Type.Literal('UPLOADING_RESULTS'),
    Type.Literal('COMPLETED'),
    Type.Literal('FAILED'),
    Type.Literal('MAX_RUNTIME_EXCEEDED'),
    Type.Literal('CANCELLED'),
  ],
  { ref: 'JobEventType' },
)

export type JobEventType = Static<typeof JobEventTypeSchema>

export const JobEventDetailsMessageStringSchema = Type.String({
  ref: 'JobEventDetailsMessageString',
  minLength: 0,
  maxLength: 2500,
})

export type JobEventDetailsMessageString = Static<typeof JobEventDetailsMessageStringSchema>

export const JobEventDetailsSchema = Type.Object(
  {
    eventType: Type.Optional(
      Type.Intersect([
        JobEventTypeSchema,
        Type.Any({
          description: 'The type of event that occurred related to the Amazon Braket job.',
        }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        JobEventDetailsMessageStringSchema,
        Type.Any({
          description:
            'A message describing the event that occurred related to the Amazon Braket job.',
        }),
      ]),
    ),
    timeOfEvent: Type.Optional(
      Type.Intersect([
        SyntheticTimestampDateTimeSchema,
        Type.Any({
          description: 'TThe type of event that occurred related to the Amazon Braket job.',
        }),
      ]),
    ),
  },
  {
    ref: 'JobEventDetails',
    description:
      'Details about the type and time events occurred related to the Amazon Braket job.',
  },
)

export type JobEventDetails = Static<typeof JobEventDetailsSchema>

export const JobEventsSchema = Type.Array(JobEventDetailsSchema, {
  ref: 'JobEvents',
  minItems: 0,
  maxItems: 20,
})

export type JobEvents = Static<typeof JobEventsSchema>

export const String1024Schema = Type.String({ ref: 'String1024', minLength: 1, maxLength: 1024 })

export type String1024 = Static<typeof String1024Schema>

export const HyperParametersSchema = Type.Record(Type.String(), HyperParametersValueStringSchema, {
  ref: 'HyperParameters',
  minProperties: 0,
  maxProperties: 100,
})

export type HyperParameters = Static<typeof HyperParametersSchema>

export const InputConfigListSchema = Type.Array(InputFileConfigSchema, { ref: 'InputConfigList' })

export type InputConfigList = Static<typeof InputConfigListSchema>

export const InstanceConfigSchema = Type.Object(
  {
    instanceCount: Type.Optional(
      Type.Intersect([
        InstanceConfigInstanceCountIntegerSchema,
        Type.Any({
          description:
            'Configures the number of resource instances to use while running an Amazon Braket job on Amazon Braket. The default value is 1.',
        }),
      ]),
    ),
    instanceType: Type.Intersect([
      InstanceTypeSchema,
      Type.Any({
        description:
          'Configures the type resource instances to use while running an Amazon Braket hybrid job.',
      }),
    ]),
    volumeSizeInGb: Type.Intersect([
      InstanceConfigVolumeSizeInGbIntegerSchema,
      Type.Any({
        description: 'The size of the storage volume, in GB, that user wants to provision.',
      }),
    ]),
  },
  {
    ref: 'InstanceConfig',
    description:
      'Configures the resource instances to use while running the Amazon Braket hybrid job on Amazon Braket.',
  },
)

export type InstanceConfig = Static<typeof InstanceConfigSchema>

export const GetJobResponseJobNameStringSchema = Type.String({
  ref: 'GetJobResponseJobNameString',
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,50}$',
  minLength: 1,
  maxLength: 50,
})

export type GetJobResponseJobNameString = Static<typeof GetJobResponseJobNameStringSchema>

export const JobOutputDataConfigSchema = Type.Object(
  {
    kmsKeyId: Type.Optional(
      Type.Intersect([
        String2048Schema,
        Type.Any({
          description:
            'The AWS Key Management Service (AWS KMS) key that Amazon Braket uses to encrypt the job training artifacts at rest using Amazon S3 server-side encryption.',
        }),
      ]),
    ),
    s3Path: Type.Intersect([
      S3PathSchema,
      Type.Any({
        description:
          'Identifies the S3 path where you want Amazon Braket to store the job training artifacts. For example, <code>s3://bucket-name/key-name-prefix</code>.',
      }),
    ]),
  },
  {
    ref: 'JobOutputDataConfig',
    description:
      'Specifies the path to the S3 location where you want to store job artifacts and the encryption key used to store them.',
  },
)

export type JobOutputDataConfig = Static<typeof JobOutputDataConfigSchema>

export const RoleArnSchema = Type.String({
  ref: 'RoleArn',
  pattern: '^arn:aws[a-z\\-]*:iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+$',
})

export type RoleArn = Static<typeof RoleArnSchema>

export const JobPrimaryStatusSchema = Type.Union(
  [
    Type.Literal('QUEUED'),
    Type.Literal('RUNNING'),
    Type.Literal('COMPLETED'),
    Type.Literal('FAILED'),
    Type.Literal('CANCELLING'),
    Type.Literal('CANCELLED'),
  ],
  { ref: 'JobPrimaryStatus' },
)

export type JobPrimaryStatus = Static<typeof JobPrimaryStatusSchema>

export const JobStoppingConditionSchema = Type.Object(
  {
    maxRuntimeInSeconds: Type.Optional(
      Type.Intersect([
        JobStoppingConditionMaxRuntimeInSecondsIntegerSchema,
        Type.Any({
          description: 'The maximum length of time, in seconds, that an Amazon Braket job can run.',
        }),
      ]),
    ),
  },
  {
    ref: 'JobStoppingCondition',
    description: 'Specifies limits for how long an Amazon Braket job can run. ',
  },
)

export type JobStoppingCondition = Static<typeof JobStoppingConditionSchema>

export const TagsMapSchema = Type.Record(Type.String(), StringSchema, { ref: 'TagsMap' })

export type TagsMap = Static<typeof TagsMapSchema>

export const GetJobResponseSchema = Type.Object(
  {
    algorithmSpecification: Type.Intersect([
      AlgorithmSpecificationSchema,
      Type.Any({
        description:
          'Definition of the Amazon Braket job created. Specifies the container image the job uses, information about the Python scripts used for entry and training, and the user-defined metrics used to evaluation the job.',
      }),
    ]),
    billableDuration: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The billable time the Amazon Braket job used to complete.' }),
      ]),
    ),
    checkpointConfig: Type.Optional(
      Type.Intersect([
        JobCheckpointConfigSchema,
        Type.Any({
          description: 'Information about the output locations for job checkpoint data.',
        }),
      ]),
    ),
    createdAt: Type.Intersect([
      SyntheticTimestampDateTimeSchema,
      Type.Any({ description: 'The date and time that the Amazon Braket job was created.' }),
    ]),
    deviceConfig: Type.Optional(
      Type.Intersect([
        DeviceConfigSchema,
        Type.Any({
          description:
            'The quantum processing unit (QPU) or simulator used to run the Amazon Braket job.',
        }),
      ]),
    ),
    endedAt: Type.Optional(
      Type.Intersect([
        SyntheticTimestampDateTimeSchema,
        Type.Any({ description: 'The date and time that the Amazon Braket job ended.' }),
      ]),
    ),
    events: Type.Optional(
      Type.Intersect([
        JobEventsSchema,
        Type.Any({
          description:
            'Details about the type and time events occurred related to the Amazon Braket job.',
        }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([
        String1024Schema,
        Type.Any({
          description: 'A description of the reason why an Amazon Braket job failed, if it failed.',
        }),
      ]),
    ),
    hyperParameters: Type.Optional(
      Type.Intersect([
        HyperParametersSchema,
        Type.Any({
          description:
            'Algorithm-specific parameters used by an Amazon Braket job that influence the quality of the traiing job. The values are set with a string of JSON key:value pairs, where the key is the name of the hyperparameter and the value is the value of th hyperparameter.',
        }),
      ]),
    ),
    inputDataConfig: Type.Optional(
      Type.Intersect([
        InputConfigListSchema,
        Type.Any({
          description:
            'A list of parameters that specify the name and type of input data and where it is located.',
        }),
      ]),
    ),
    instanceConfig: Type.Intersect([
      InstanceConfigSchema,
      Type.Any({
        description: 'The resource instances to use while running the hybrid job on Amazon Braket.',
      }),
    ]),
    jobArn: Type.Intersect([
      JobArnSchema,
      Type.Any({ description: 'The ARN of the Amazon Braket job.' }),
    ]),
    jobName: Type.Intersect([
      GetJobResponseJobNameStringSchema,
      Type.Any({ description: 'The name of the Amazon Braket job.' }),
    ]),
    outputDataConfig: Type.Intersect([
      JobOutputDataConfigSchema,
      Type.Any({
        description:
          'The path to the S3 location where job artifacts are stored and the encryption key used to store them there.',
      }),
    ]),
    roleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of an IAM role that Amazon Braket can assume to perform tasks on behalf of a user. It can access user resources, run an Amazon Braket job container on behalf of user, and output resources to the s3 buckets of a user.',
      }),
    ]),
    startedAt: Type.Optional(
      Type.Intersect([
        SyntheticTimestampDateTimeSchema,
        Type.Any({ description: 'The date and time that the Amazon Braket job was started.' }),
      ]),
    ),
    status: Type.Intersect([
      JobPrimaryStatusSchema,
      Type.Any({ description: 'The status of the Amazon Braket job.' }),
    ]),
    stoppingCondition: Type.Optional(
      Type.Intersect([
        JobStoppingConditionSchema,
        Type.Any({
          description: 'The user-defined criteria that specifies when to stop a job running.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({
          description:
            'A tag object that consists of a key and an optional value, used to manage metadata for Amazon Braket resources.',
        }),
      ]),
    ),
  },
  { ref: 'GetJobResponse' },
)

export type GetJobResponse = Static<typeof GetJobResponseSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const QuantumTaskStatusSchema = Type.Union(
  [
    Type.Literal('CREATED'),
    Type.Literal('QUEUED'),
    Type.Literal('RUNNING'),
    Type.Literal('COMPLETED'),
    Type.Literal('FAILED'),
    Type.Literal('CANCELLING'),
    Type.Literal('CANCELLED'),
  ],
  { ref: 'QuantumTaskStatus' },
)

export type QuantumTaskStatus = Static<typeof QuantumTaskStatusSchema>

export const GetQuantumTaskResponseSchema = Type.Object(
  {
    createdAt: Type.Intersect([
      SyntheticTimestampDateTimeSchema,
      Type.Any({ description: 'The time at which the task was created.' }),
    ]),
    deviceArn: Type.Intersect([
      DeviceArnSchema,
      Type.Any({ description: 'The ARN of the device the task was run on.' }),
    ]),
    deviceParameters: Type.Intersect([
      JsonValueSchema,
      Type.Any({ description: 'The parameters for the device on which the task ran.' }),
    ]),
    endedAt: Type.Optional(
      Type.Intersect([
        SyntheticTimestampDateTimeSchema,
        Type.Any({ description: 'The time at which the task ended.' }),
      ]),
    ),
    failureReason: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The reason that a task failed.' })]),
    ),
    jobArn: Type.Optional(
      Type.Intersect([
        JobArnSchema,
        Type.Any({
          description: 'The ARN of the Amazon Braket job associated with the quantum task.',
        }),
      ]),
    ),
    outputS3Bucket: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The S3 bucket where task results are stored.' }),
    ]),
    outputS3Directory: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The folder in the S3 bucket where task results are stored.' }),
    ]),
    quantumTaskArn: Type.Intersect([
      QuantumTaskArnSchema,
      Type.Any({ description: 'The ARN of the task.' }),
    ]),
    shots: Type.Intersect([
      LongSchema,
      Type.Any({ description: 'The number of shots used in the task.' }),
    ]),
    status: Type.Intersect([
      QuantumTaskStatusSchema,
      Type.Any({ description: 'The status of the task.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: 'The tags that belong to this task.' }),
      ]),
    ),
  },
  { ref: 'GetQuantumTaskResponse' },
)

export type GetQuantumTaskResponse = Static<typeof GetQuantumTaskResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({
          description: 'Displays the key, value pairs of tags associated with this resource.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const DeviceSummarySchema = Type.Object(
  {
    deviceArn: Type.Intersect([
      DeviceArnSchema,
      Type.Any({ description: 'The ARN of the device.' }),
    ]),
    deviceName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the device.' }),
    ]),
    deviceStatus: Type.Intersect([
      DeviceStatusSchema,
      Type.Any({ description: 'The status of the device.' }),
    ]),
    deviceType: Type.Intersect([
      DeviceTypeSchema,
      Type.Any({ description: 'The type of the device.' }),
    ]),
    providerName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The provider of the device.' }),
    ]),
  },
  { ref: 'DeviceSummary', description: 'Includes information about the device.' },
)

export type DeviceSummary = Static<typeof DeviceSummarySchema>

export const DeviceSummaryListSchema = Type.Array(DeviceSummarySchema, { ref: 'DeviceSummaryList' })

export type DeviceSummaryList = Static<typeof DeviceSummaryListSchema>

export const SearchDevicesResponseSchema = Type.Object(
  {
    devices: Type.Intersect([
      DeviceSummaryListSchema,
      Type.Any({
        description:
          'An array of <code>DeviceSummary</code> objects for devices that match the specified filter values.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A token used for pagination of results, or null if there are no additional results. Use the token value in a subsequent request to continue results where the previous request ended.',
        }),
      ]),
    ),
  },
  { ref: 'SearchDevicesResponse' },
)

export type SearchDevicesResponse = Static<typeof SearchDevicesResponseSchema>

export const SearchDevicesFilterNameStringSchema = Type.String({
  ref: 'SearchDevicesFilterNameString',
  minLength: 1,
  maxLength: 64,
})

export type SearchDevicesFilterNameString = Static<typeof SearchDevicesFilterNameStringSchema>

export const SearchDevicesFilterValuesListSchema = Type.Array(String256Schema, {
  ref: 'SearchDevicesFilterValuesList',
  minItems: 1,
  maxItems: 10,
})

export type SearchDevicesFilterValuesList = Static<typeof SearchDevicesFilterValuesListSchema>

export const SearchDevicesFilterSchema = Type.Object(
  {
    name: Type.Intersect([
      SearchDevicesFilterNameStringSchema,
      Type.Any({ description: 'The name to use to filter results.' }),
    ]),
    values: Type.Intersect([
      SearchDevicesFilterValuesListSchema,
      Type.Any({ description: 'The values to use to filter results.' }),
    ]),
  },
  { ref: 'SearchDevicesFilter', description: 'The filter to use for searching devices.' },
)

export type SearchDevicesFilter = Static<typeof SearchDevicesFilterSchema>

export const JobSummarySchema = Type.Object(
  {
    createdAt: Type.Intersect([
      SyntheticTimestampDateTimeSchema,
      Type.Any({ description: 'The date and time that the Amazon Braket job was created.' }),
    ]),
    device: Type.Intersect([
      String256Schema,
      Type.Any({
        description:
          'Provides summary information about the primary device used by an Amazon Braket job.',
      }),
    ]),
    endedAt: Type.Optional(
      Type.Intersect([
        SyntheticTimestampDateTimeSchema,
        Type.Any({ description: 'The date and time that the Amazon Braket job ended.' }),
      ]),
    ),
    jobArn: Type.Intersect([
      JobArnSchema,
      Type.Any({ description: 'The ARN of the Amazon Braket job.' }),
    ]),
    jobName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The name of the Amazon Braket job.' }),
    ]),
    startedAt: Type.Optional(
      Type.Intersect([
        SyntheticTimestampDateTimeSchema,
        Type.Any({ description: 'The date and time that the Amazon Braket job was started.' }),
      ]),
    ),
    status: Type.Intersect([
      JobPrimaryStatusSchema,
      Type.Any({ description: 'The status of the Amazon Braket job.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({
          description:
            'A tag object that consists of a key and an optional value, used to manage metadata for Amazon Braket resources.',
        }),
      ]),
    ),
  },
  { ref: 'JobSummary', description: 'Provides summary information about an Amazon Braket job.' },
)

export type JobSummary = Static<typeof JobSummarySchema>

export const JobSummaryListSchema = Type.Array(JobSummarySchema, { ref: 'JobSummaryList' })

export type JobSummaryList = Static<typeof JobSummaryListSchema>

export const SearchJobsResponseSchema = Type.Object(
  {
    jobs: Type.Intersect([
      JobSummaryListSchema,
      Type.Any({
        description:
          'An array of <code>JobSummary</code> objects for devices that match the specified filter values.',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A token used for pagination of results, or <code>null</code> if there are no additional results. Use the token value in a subsequent request to continue results where the previous request ended.',
        }),
      ]),
    ),
  },
  { ref: 'SearchJobsResponse' },
)

export type SearchJobsResponse = Static<typeof SearchJobsResponseSchema>

export const String64Schema = Type.String({ ref: 'String64', minLength: 1, maxLength: 64 })

export type String64 = Static<typeof String64Schema>

export const SearchJobsFilterOperatorSchema = Type.Union(
  [
    Type.Literal('LT'),
    Type.Literal('LTE'),
    Type.Literal('EQUAL'),
    Type.Literal('GT'),
    Type.Literal('GTE'),
    Type.Literal('BETWEEN'),
    Type.Literal('CONTAINS'),
  ],
  { ref: 'SearchJobsFilterOperator' },
)

export type SearchJobsFilterOperator = Static<typeof SearchJobsFilterOperatorSchema>

export const SearchJobsFilterValuesListSchema = Type.Array(String256Schema, {
  ref: 'SearchJobsFilterValuesList',
  minItems: 1,
  maxItems: 10,
})

export type SearchJobsFilterValuesList = Static<typeof SearchJobsFilterValuesListSchema>

export const SearchJobsFilterSchema = Type.Object(
  {
    name: Type.Intersect([
      String64Schema,
      Type.Any({ description: 'The name to use for the jobs filter.' }),
    ]),
    operator: Type.Intersect([
      SearchJobsFilterOperatorSchema,
      Type.Any({ description: 'An operator to use for the jobs filter.' }),
    ]),
    values: Type.Intersect([
      SearchJobsFilterValuesListSchema,
      Type.Any({ description: 'The values to use for the jobs filter.' }),
    ]),
  },
  { ref: 'SearchJobsFilter', description: 'A filter used to search for Amazon Braket jobs.' },
)

export type SearchJobsFilter = Static<typeof SearchJobsFilterSchema>

export const QuantumTaskSummarySchema = Type.Object(
  {
    createdAt: Type.Intersect([
      SyntheticTimestampDateTimeSchema,
      Type.Any({ description: 'The time at which the task was created.' }),
    ]),
    deviceArn: Type.Intersect([
      DeviceArnSchema,
      Type.Any({ description: 'The ARN of the device the task ran on.' }),
    ]),
    endedAt: Type.Optional(
      Type.Intersect([
        SyntheticTimestampDateTimeSchema,
        Type.Any({ description: 'The time at which the task finished.' }),
      ]),
    ),
    outputS3Bucket: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The S3 bucket where the task result file is stored..' }),
    ]),
    outputS3Directory: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The folder in the S3 bucket where the task result file is stored.',
      }),
    ]),
    quantumTaskArn: Type.Intersect([
      QuantumTaskArnSchema,
      Type.Any({ description: 'The ARN of the task.' }),
    ]),
    shots: Type.Intersect([LongSchema, Type.Any({ description: 'The shots used for the task.' })]),
    status: Type.Intersect([
      QuantumTaskStatusSchema,
      Type.Any({ description: 'The status of the task.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({
          description: 'Displays the key, value pairs of tags associated with this quantum task.',
        }),
      ]),
    ),
  },
  { ref: 'QuantumTaskSummary', description: 'Includes information about a quantum task.' },
)

export type QuantumTaskSummary = Static<typeof QuantumTaskSummarySchema>

export const QuantumTaskSummaryListSchema = Type.Array(QuantumTaskSummarySchema, {
  ref: 'QuantumTaskSummaryList',
})

export type QuantumTaskSummaryList = Static<typeof QuantumTaskSummaryListSchema>

export const SearchQuantumTasksResponseSchema = Type.Object(
  {
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A token used for pagination of results, or null if there are no additional results. Use the token value in a subsequent request to continue results where the previous request ended.',
        }),
      ]),
    ),
    quantumTasks: Type.Intersect([
      QuantumTaskSummaryListSchema,
      Type.Any({
        description:
          'An array of <code>QuantumTaskSummary</code> objects for tasks that match the specified filters.',
      }),
    ]),
  },
  { ref: 'SearchQuantumTasksResponse' },
)

export type SearchQuantumTasksResponse = Static<typeof SearchQuantumTasksResponseSchema>

export const SearchQuantumTasksFilterOperatorSchema = Type.Union(
  [
    Type.Literal('LT'),
    Type.Literal('LTE'),
    Type.Literal('EQUAL'),
    Type.Literal('GT'),
    Type.Literal('GTE'),
    Type.Literal('BETWEEN'),
  ],
  { ref: 'SearchQuantumTasksFilterOperator' },
)

export type SearchQuantumTasksFilterOperator = Static<typeof SearchQuantumTasksFilterOperatorSchema>

export const SearchQuantumTasksFilterValuesListSchema = Type.Array(String256Schema, {
  ref: 'SearchQuantumTasksFilterValuesList',
  minItems: 1,
  maxItems: 10,
})

export type SearchQuantumTasksFilterValuesList = Static<
  typeof SearchQuantumTasksFilterValuesListSchema
>

export const SearchQuantumTasksFilterSchema = Type.Object(
  {
    name: Type.Intersect([
      String64Schema,
      Type.Any({ description: 'The name of the device used for the task.' }),
    ]),
    operator: Type.Intersect([
      SearchQuantumTasksFilterOperatorSchema,
      Type.Any({ description: 'An operator to use in the filter.' }),
    ]),
    values: Type.Intersect([
      SearchQuantumTasksFilterValuesListSchema,
      Type.Any({ description: 'The values to use for the filter.' }),
    ]),
  },
  { ref: 'SearchQuantumTasksFilter', description: 'A filter to use to search for tasks.' },
)

export type SearchQuantumTasksFilter = Static<typeof SearchQuantumTasksFilterSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const CancelJobRequestSchema = Type.Object({}, { ref: 'CancelJobRequest' })

export type CancelJobRequest = Static<typeof CancelJobRequestSchema>

export const CancelQuantumTaskRequestSchema = Type.Object(
  {
    clientToken: Type.Intersect([
      String64Schema,
      Type.Any({ description: 'The client token associated with the request.' }),
    ]),
  },
  { ref: 'CancelQuantumTaskRequest' },
)

export type CancelQuantumTaskRequest = Static<typeof CancelQuantumTaskRequestSchema>

export const CreateJobRequestInputDataConfigListSchema = Type.Array(InputFileConfigSchema, {
  ref: 'CreateJobRequestInputDataConfigList',
  minItems: 0,
  maxItems: 20,
})

export type CreateJobRequestInputDataConfigList = Static<
  typeof CreateJobRequestInputDataConfigListSchema
>

export const CreateJobRequestJobNameStringSchema = Type.String({
  ref: 'CreateJobRequestJobNameString',
  pattern: '^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,50}$',
  minLength: 1,
  maxLength: 50,
})

export type CreateJobRequestJobNameString = Static<typeof CreateJobRequestJobNameStringSchema>

export const CreateJobRequestSchema = Type.Object(
  {
    algorithmSpecification: Type.Intersect([
      AlgorithmSpecificationSchema,
      Type.Any({
        description:
          'Definition of the Amazon Braket job to be created. Specifies the container image the job uses and information about the Python scripts used for entry and training.',
      }),
    ]),
    checkpointConfig: Type.Optional(
      Type.Intersect([
        JobCheckpointConfigSchema,
        Type.Any({
          description: 'Information about the output locations for job checkpoint data.',
        }),
      ]),
    ),
    clientToken: Type.Intersect([
      String64Schema,
      Type.Any({
        description: 'A unique token that guarantees that the call to this API is idempotent.',
      }),
    ]),
    deviceConfig: Type.Intersect([
      DeviceConfigSchema,
      Type.Any({
        description:
          'The quantum processing unit (QPU) or simulator used to create an Amazon Braket job.',
      }),
    ]),
    hyperParameters: Type.Optional(
      Type.Intersect([
        HyperParametersSchema,
        Type.Any({
          description:
            'Algorithm-specific parameters used by an Amazon Braket job that influence the quality of the training job. The values are set with a string of JSON key:value pairs, where the key is the name of the hyperparameter and the value is the value of th hyperparameter.',
        }),
      ]),
    ),
    inputDataConfig: Type.Optional(
      Type.Intersect([
        CreateJobRequestInputDataConfigListSchema,
        Type.Any({
          description:
            'A list of parameters that specify the name and type of input data and where it is located.',
        }),
      ]),
    ),
    instanceConfig: Type.Intersect([
      InstanceConfigSchema,
      Type.Any({
        description:
          'Configuration of the resource instances to use while running the hybrid job on Amazon Braket.',
      }),
    ]),
    jobName: Type.Intersect([
      CreateJobRequestJobNameStringSchema,
      Type.Any({ description: 'The name of the Amazon Braket job.' }),
    ]),
    outputDataConfig: Type.Intersect([
      JobOutputDataConfigSchema,
      Type.Any({
        description:
          'The path to the S3 location where you want to store job artifacts and the encryption key used to store them.',
      }),
    ]),
    roleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          "The Amazon Resource Name (ARN) of an IAM role that Amazon Braket can assume to perform tasks on behalf of a user. It can access user resources, run an Amazon Braket job container on behalf of user, and output resources to the users' s3 buckets.",
      }),
    ]),
    stoppingCondition: Type.Optional(
      Type.Intersect([
        JobStoppingConditionSchema,
        Type.Any({
          description: ' The user-defined criteria that specifies when a job stops running.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({
          description:
            'A tag object that consists of a key and an optional value, used to manage metadata for Amazon Braket resources.',
        }),
      ]),
    ),
  },
  { ref: 'CreateJobRequest' },
)

export type CreateJobRequest = Static<typeof CreateJobRequestSchema>

export const CreateQuantumTaskRequestDeviceParametersStringSchema = Type.String({
  ref: 'CreateQuantumTaskRequestDeviceParametersString',
  minLength: 1,
  maxLength: 48000,
})

export type CreateQuantumTaskRequestDeviceParametersString = Static<
  typeof CreateQuantumTaskRequestDeviceParametersStringSchema
>

export const JobTokenSchema = Type.String({ ref: 'JobToken', minLength: 1, maxLength: 128 })

export type JobToken = Static<typeof JobTokenSchema>

export const CreateQuantumTaskRequestOutputS3BucketStringSchema = Type.String({
  ref: 'CreateQuantumTaskRequestOutputS3BucketString',
  minLength: 3,
  maxLength: 63,
})

export type CreateQuantumTaskRequestOutputS3BucketString = Static<
  typeof CreateQuantumTaskRequestOutputS3BucketStringSchema
>

export const CreateQuantumTaskRequestOutputS3KeyPrefixStringSchema = Type.String({
  ref: 'CreateQuantumTaskRequestOutputS3KeyPrefixString',
  minLength: 1,
  maxLength: 1024,
})

export type CreateQuantumTaskRequestOutputS3KeyPrefixString = Static<
  typeof CreateQuantumTaskRequestOutputS3KeyPrefixStringSchema
>

export const CreateQuantumTaskRequestShotsLongSchema = Type.Integer({
  ref: 'CreateQuantumTaskRequestShotsLong',
  minimum: 0,
})

export type CreateQuantumTaskRequestShotsLong = Static<
  typeof CreateQuantumTaskRequestShotsLongSchema
>

export const CreateQuantumTaskRequestSchema = Type.Object(
  {
    action: Type.Intersect([
      JsonValueSchema,
      Type.Any({ description: 'The action associated with the task.' }),
    ]),
    clientToken: Type.Intersect([
      String64Schema,
      Type.Any({ description: 'The client token associated with the request.' }),
    ]),
    deviceArn: Type.Intersect([
      DeviceArnSchema,
      Type.Any({ description: 'The ARN of the device to run the task on.' }),
    ]),
    deviceParameters: Type.Optional(
      Type.Intersect([
        CreateQuantumTaskRequestDeviceParametersStringSchema,
        Type.Any({ description: 'The parameters for the device to run the task on.' }),
      ]),
    ),
    jobToken: Type.Optional(
      Type.Intersect([
        JobTokenSchema,
        Type.Any({
          description:
            'The token for an Amazon Braket job that associates it with the quantum task.',
        }),
      ]),
    ),
    outputS3Bucket: Type.Intersect([
      CreateQuantumTaskRequestOutputS3BucketStringSchema,
      Type.Any({ description: 'The S3 bucket to store task result files in.' }),
    ]),
    outputS3KeyPrefix: Type.Intersect([
      CreateQuantumTaskRequestOutputS3KeyPrefixStringSchema,
      Type.Any({
        description: 'The key prefix for the location in the S3 bucket to store task results in.',
      }),
    ]),
    shots: Type.Intersect([
      CreateQuantumTaskRequestShotsLongSchema,
      Type.Any({ description: 'The number of shots to use for the task.' }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        TagsMapSchema,
        Type.Any({ description: "Tags to be added to the quantum task you're creating." }),
      ]),
    ),
  },
  { ref: 'CreateQuantumTaskRequest' },
)

export type CreateQuantumTaskRequest = Static<typeof CreateQuantumTaskRequestSchema>

export const GetDeviceRequestSchema = Type.Object({}, { ref: 'GetDeviceRequest' })

export type GetDeviceRequest = Static<typeof GetDeviceRequestSchema>

export const GetJobRequestSchema = Type.Object({}, { ref: 'GetJobRequest' })

export type GetJobRequest = Static<typeof GetJobRequestSchema>

export const GetQuantumTaskRequestSchema = Type.Object({}, { ref: 'GetQuantumTaskRequest' })

export type GetQuantumTaskRequest = Static<typeof GetQuantumTaskRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const SearchDevicesRequestFiltersListSchema = Type.Array(SearchDevicesFilterSchema, {
  ref: 'SearchDevicesRequestFiltersList',
  minItems: 0,
  maxItems: 10,
})

export type SearchDevicesRequestFiltersList = Static<typeof SearchDevicesRequestFiltersListSchema>

export const SearchDevicesRequestMaxResultsIntegerSchema = Type.Integer({
  ref: 'SearchDevicesRequestMaxResultsInteger',
  minimum: 1,
  maximum: 100,
})

export type SearchDevicesRequestMaxResultsInteger = Static<
  typeof SearchDevicesRequestMaxResultsIntegerSchema
>

export const SearchDevicesRequestSchema = Type.Object(
  {
    filters: Type.Intersect([
      SearchDevicesRequestFiltersListSchema,
      Type.Any({ description: 'The filter values to use to search for a device.' }),
    ]),
    maxResults: Type.Optional(
      Type.Intersect([
        SearchDevicesRequestMaxResultsIntegerSchema,
        Type.Any({ description: 'The maximum number of results to return in the response.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A token used for pagination of results returned in the response. Use the token returned from the previous request continue results where the previous request ended.',
        }),
      ]),
    ),
  },
  { ref: 'SearchDevicesRequest' },
)

export type SearchDevicesRequest = Static<typeof SearchDevicesRequestSchema>

export const SearchJobsRequestFiltersListSchema = Type.Array(SearchJobsFilterSchema, {
  ref: 'SearchJobsRequestFiltersList',
  minItems: 0,
  maxItems: 10,
})

export type SearchJobsRequestFiltersList = Static<typeof SearchJobsRequestFiltersListSchema>

export const SearchJobsRequestMaxResultsIntegerSchema = Type.Integer({
  ref: 'SearchJobsRequestMaxResultsInteger',
  minimum: 1,
  maximum: 100,
})

export type SearchJobsRequestMaxResultsInteger = Static<
  typeof SearchJobsRequestMaxResultsIntegerSchema
>

export const SearchJobsRequestSchema = Type.Object(
  {
    filters: Type.Intersect([
      SearchJobsRequestFiltersListSchema,
      Type.Any({ description: 'The filter values to use when searching for a job.' }),
    ]),
    maxResults: Type.Optional(
      Type.Intersect([
        SearchJobsRequestMaxResultsIntegerSchema,
        Type.Any({ description: 'The maximum number of results to return in the response.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A token used for pagination of results returned in the response. Use the token returned from the previous request to continue results where the previous request ended.',
        }),
      ]),
    ),
  },
  { ref: 'SearchJobsRequest' },
)

export type SearchJobsRequest = Static<typeof SearchJobsRequestSchema>

export const SearchQuantumTasksRequestFiltersListSchema = Type.Array(
  SearchQuantumTasksFilterSchema,
  { ref: 'SearchQuantumTasksRequestFiltersList', minItems: 0, maxItems: 10 },
)

export type SearchQuantumTasksRequestFiltersList = Static<
  typeof SearchQuantumTasksRequestFiltersListSchema
>

export const SearchQuantumTasksRequestMaxResultsIntegerSchema = Type.Integer({
  ref: 'SearchQuantumTasksRequestMaxResultsInteger',
  minimum: 1,
  maximum: 100,
})

export type SearchQuantumTasksRequestMaxResultsInteger = Static<
  typeof SearchQuantumTasksRequestMaxResultsIntegerSchema
>

export const SearchQuantumTasksRequestSchema = Type.Object(
  {
    filters: Type.Intersect([
      SearchQuantumTasksRequestFiltersListSchema,
      Type.Any({ description: 'Array of <code>SearchQuantumTasksFilter</code> objects.' }),
    ]),
    maxResults: Type.Optional(
      Type.Intersect([
        SearchQuantumTasksRequestMaxResultsIntegerSchema,
        Type.Any({ description: 'Maximum number of results to return in the response.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A token used for pagination of results returned in the response. Use the token returned from the previous request continue results where the previous request ended.',
        }),
      ]),
    ),
  },
  { ref: 'SearchQuantumTasksRequest' },
)

export type SearchQuantumTasksRequest = Static<typeof SearchQuantumTasksRequestSchema>

export const TagKeysSchema = Type.Array(StringSchema, { ref: 'TagKeys' })

export type TagKeys = Static<typeof TagKeysSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagsMapSchema,
      Type.Any({ description: 'Specify the tags to add to the resource.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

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
