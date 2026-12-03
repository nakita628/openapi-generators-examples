import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CancellationStatusSchema = z.enum(['CANCELLING', 'CANCELLED'])

export type CancellationStatus = z.infer<typeof CancellationStatusSchema>

export const JobArnSchema = z
  .string()
  .regex(/^arn:aws[a-z\-]*:braket:[a-z0-9\-]*:[0-9]{12}:job\/.*$/)

export type JobArn = z.infer<typeof JobArnSchema>

export const CancelJobResponseSchema = z.object({
  cancellationStatus: z.intersection(
    CancellationStatusSchema,
    z.any().meta({ description: 'The status of the job cancellation request.' }),
  ),
  jobArn: z.intersection(
    JobArnSchema,
    z.any().meta({ description: 'The ARN of the Amazon Braket job.' }),
  ),
})

export type CancelJobResponse = z.infer<typeof CancelJobResponseSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const InternalServiceExceptionSchema = z.any()

export type InternalServiceException = z.infer<typeof InternalServiceExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const QuantumTaskArnSchema = z.string().min(1).max(256)

export type QuantumTaskArn = z.infer<typeof QuantumTaskArnSchema>

export const CancelQuantumTaskResponseSchema = z.object({
  cancellationStatus: z.intersection(
    CancellationStatusSchema,
    z.any().meta({ description: 'The status of the cancellation request.' }),
  ),
  quantumTaskArn: z.intersection(
    QuantumTaskArnSchema,
    z.any().meta({ description: 'The ARN of the task.' }),
  ),
})

export type CancelQuantumTaskResponse = z.infer<typeof CancelQuantumTaskResponseSchema>

export const CreateJobResponseSchema = z.object({
  jobArn: z.intersection(
    JobArnSchema,
    z.any().meta({ description: 'The ARN of the Amazon Braket job created.' }),
  ),
})

export type CreateJobResponse = z.infer<typeof CreateJobResponseSchema>

export const UriSchema = z
  .string()
  .regex(/\d{10,14}\.dkr\.ecr.[a-z0-9-]+\.amazonaws\.com\/.+(@sha256)?:.+/)
  .min(1)
  .max(255)

export type Uri = z.infer<typeof UriSchema>

export const ContainerImageSchema = z
  .object({
    uri: z.intersection(
      UriSchema,
      z.any().meta({ description: 'The URI locating the container image.' }),
    ),
  })
  .meta({ description: 'The container image used to create an Amazon Braket job.' })

export type ContainerImage = z.infer<typeof ContainerImageSchema>

export const CompressionTypeSchema = z.enum(['NONE', 'GZIP'])

export type CompressionType = z.infer<typeof CompressionTypeSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const S3PathSchema = z
  .string()
  .regex(/^(https|s3):\/\/([^\/]+)\/?(.*)$/)
  .min(0)
  .max(1024)

export type S3Path = z.infer<typeof S3PathSchema>

export const ScriptModeConfigSchema = z
  .object({
    compressionType: z
      .intersection(
        CompressionTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of compression used by the Python scripts for an Amazon Braket job.',
          }),
      )
      .exactOptional(),
    entryPoint: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The path to the Python script that serves as the entry point for an Amazon Braket job.',
        }),
    ),
    s3Uri: z.intersection(
      S3PathSchema,
      z
        .any()
        .meta({
          description:
            'The URI that specifies the S3 path to the Python script module that contains the training script used by an Amazon Braket job.',
        }),
    ),
  })
  .meta({
    description:
      'Contains information about the Python scripts used for entry and by an Amazon Braket job.',
  })

export type ScriptModeConfig = z.infer<typeof ScriptModeConfigSchema>

export const String4096Schema = z.string().min(1).max(4096)

export type String4096 = z.infer<typeof String4096Schema>

export const String256Schema = z.string().min(1).max(256)

export type String256 = z.infer<typeof String256Schema>

export const HyperParametersValueStringSchema = z.string().min(1).max(2500)

export type HyperParametersValueString = z.infer<typeof HyperParametersValueStringSchema>

export const InputFileConfigChannelNameStringSchema = z
  .string()
  .regex(/^[A-Za-z0-9\.\-_]+$/)
  .min(1)
  .max(64)

export type InputFileConfigChannelNameString = z.infer<
  typeof InputFileConfigChannelNameStringSchema
>

export const S3DataSourceSchema = z
  .object({
    s3Uri: z.intersection(
      S3PathSchema,
      z
        .any()
        .meta({
          description:
            'Depending on the value specified for the <code>S3DataType</code>, identifies either a key name prefix or a manifest that locates the S3 data source.',
        }),
    ),
  })
  .meta({
    description: 'Information about the data stored in Amazon S3 used by the Amazon Braket job.',
  })

export type S3DataSource = z.infer<typeof S3DataSourceSchema>

export const DataSourceSchema = z
  .object({
    s3DataSource: z.intersection(
      S3DataSourceSchema,
      z
        .any()
        .meta({
          description:
            'Information about the data stored in Amazon S3 used by the Amazon Braket job.',
        }),
    ),
  })
  .meta({ description: 'Information about the source of the data used by the Amazon Braket job.' })

export type DataSource = z.infer<typeof DataSourceSchema>

export const InputFileConfigSchema = z
  .object({
    channelName: z.intersection(
      InputFileConfigChannelNameStringSchema,
      z.any().meta({ description: 'A named input source that an Amazon Braket job can consume.' }),
    ),
    contentType: z
      .intersection(String256Schema, z.any().meta({ description: 'The MIME type of the data.' }))
      .exactOptional(),
    dataSource: z.intersection(
      DataSourceSchema,
      z.any().meta({ description: 'The location of the channel data.' }),
    ),
  })
  .meta({
    description:
      'A list of parameters that specify the input channels, type of input data, and where it is located.',
  })

export type InputFileConfig = z.infer<typeof InputFileConfigSchema>

export const InstanceConfigInstanceCountIntegerSchema = z.int().min(1)

export type InstanceConfigInstanceCountInteger = z.infer<
  typeof InstanceConfigInstanceCountIntegerSchema
>

export const InstanceTypeSchema = z.enum([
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
])

export type InstanceType = z.infer<typeof InstanceTypeSchema>

export const InstanceConfigVolumeSizeInGbIntegerSchema = z.int().min(1)

export type InstanceConfigVolumeSizeInGbInteger = z.infer<
  typeof InstanceConfigVolumeSizeInGbIntegerSchema
>

export const String2048Schema = z.string().min(1).max(2048)

export type String2048 = z.infer<typeof String2048Schema>

export const JobStoppingConditionMaxRuntimeInSecondsIntegerSchema = z.int().min(1).max(432000)

export type JobStoppingConditionMaxRuntimeInSecondsInteger = z.infer<
  typeof JobStoppingConditionMaxRuntimeInSecondsIntegerSchema
>

export const DeviceRetiredExceptionSchema = z.any()

export type DeviceRetiredException = z.infer<typeof DeviceRetiredExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const CreateQuantumTaskResponseSchema = z.object({
  quantumTaskArn: z.intersection(
    QuantumTaskArnSchema,
    z.any().meta({ description: 'The ARN of the task created by the request.' }),
  ),
})

export type CreateQuantumTaskResponse = z.infer<typeof CreateQuantumTaskResponseSchema>

export const DeviceOfflineExceptionSchema = z.any()

export type DeviceOfflineException = z.infer<typeof DeviceOfflineExceptionSchema>

export const DeviceArnSchema = z.string().min(1).max(256)

export type DeviceArn = z.infer<typeof DeviceArnSchema>

export const JsonValueSchema = z.string()

export type JsonValue = z.infer<typeof JsonValueSchema>

export const DeviceStatusSchema = z.enum(['ONLINE', 'OFFLINE', 'RETIRED'])

export type DeviceStatus = z.infer<typeof DeviceStatusSchema>

export const DeviceTypeSchema = z.enum(['QPU', 'SIMULATOR'])

export type DeviceType = z.infer<typeof DeviceTypeSchema>

export const GetDeviceResponseSchema = z.object({
  deviceArn: z.intersection(
    DeviceArnSchema,
    z.any().meta({ description: 'The ARN of the device.' }),
  ),
  deviceCapabilities: z.intersection(
    JsonValueSchema,
    z.any().meta({ description: 'Details about the capabilities of the device.' }),
  ),
  deviceName: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the device.' }),
  ),
  deviceStatus: z.intersection(
    DeviceStatusSchema,
    z.any().meta({ description: 'The status of the device.' }),
  ),
  deviceType: z.intersection(
    DeviceTypeSchema,
    z.any().meta({ description: 'The type of the device.' }),
  ),
  providerName: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The name of the partner company for the device.' }),
  ),
})

export type GetDeviceResponse = z.infer<typeof GetDeviceResponseSchema>

export const AlgorithmSpecificationSchema = z
  .object({
    containerImage: z
      .intersection(
        ContainerImageSchema,
        z.any().meta({ description: 'The container image used to create an Amazon Braket job.' }),
      )
      .exactOptional(),
    scriptModeConfig: z
      .intersection(
        ScriptModeConfigSchema,
        z
          .any()
          .meta({
            description: 'Configures the paths to the Python scripts used for entry and training.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Defines the Amazon Braket job to be created. Specifies the container image the job uses and the paths to the Python scripts used for entry and training.',
  })

export type AlgorithmSpecification = z.infer<typeof AlgorithmSpecificationSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const JobCheckpointConfigSchema = z
  .object({
    localPath: z
      .intersection(
        String4096Schema,
        z
          .any()
          .meta({
            description:
              '(Optional) The local directory where checkpoints are written. The default directory is <code>/opt/braket/checkpoints/</code>.',
          }),
      )
      .exactOptional(),
    s3Uri: z.intersection(
      S3PathSchema,
      z
        .any()
        .meta({
          description:
            'Identifies the S3 path where you want Amazon Braket to store checkpoints. For example, <code>s3://bucket-name/key-name-prefix</code>.',
        }),
    ),
  })
  .meta({ description: 'Contains information about the output locations for job checkpoint data.' })

export type JobCheckpointConfig = z.infer<typeof JobCheckpointConfigSchema>

export const SyntheticTimestampDateTimeSchema = z.iso.datetime({ offset: true })

export type SyntheticTimestampDateTime = z.infer<typeof SyntheticTimestampDateTimeSchema>

export const DeviceConfigSchema = z
  .object({
    device: z.intersection(
      String256Schema,
      z
        .any()
        .meta({
          description:
            'The primary quantum processing unit (QPU) or simulator used to create and run an Amazon Braket job.',
        }),
    ),
  })
  .meta({
    description:
      'Configures the quantum processing units (QPUs) or simulator used to create and run an Amazon Braket job.',
  })

export type DeviceConfig = z.infer<typeof DeviceConfigSchema>

export const JobEventTypeSchema = z.enum([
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
])

export type JobEventType = z.infer<typeof JobEventTypeSchema>

export const JobEventDetailsMessageStringSchema = z.string().min(0).max(2500)

export type JobEventDetailsMessageString = z.infer<typeof JobEventDetailsMessageStringSchema>

export const JobEventDetailsSchema = z
  .object({
    eventType: z
      .intersection(
        JobEventTypeSchema,
        z
          .any()
          .meta({
            description: 'The type of event that occurred related to the Amazon Braket job.',
          }),
      )
      .exactOptional(),
    message: z
      .intersection(
        JobEventDetailsMessageStringSchema,
        z
          .any()
          .meta({
            description:
              'A message describing the event that occurred related to the Amazon Braket job.',
          }),
      )
      .exactOptional(),
    timeOfEvent: z
      .intersection(
        SyntheticTimestampDateTimeSchema,
        z
          .any()
          .meta({
            description: 'TThe type of event that occurred related to the Amazon Braket job.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details about the type and time events occurred related to the Amazon Braket job.',
  })

export type JobEventDetails = z.infer<typeof JobEventDetailsSchema>

export const JobEventsSchema = z.array(JobEventDetailsSchema).min(0).max(20)

export type JobEvents = z.infer<typeof JobEventsSchema>

export const String1024Schema = z.string().min(1).max(1024)

export type String1024 = z.infer<typeof String1024Schema>

export const HyperParametersSchema = z.record(z.string(), HyperParametersValueStringSchema)

export type HyperParameters = z.infer<typeof HyperParametersSchema>

export const InputConfigListSchema = z.array(InputFileConfigSchema)

export type InputConfigList = z.infer<typeof InputConfigListSchema>

export const InstanceConfigSchema = z
  .object({
    instanceCount: z
      .intersection(
        InstanceConfigInstanceCountIntegerSchema,
        z
          .any()
          .meta({
            description:
              'Configures the number of resource instances to use while running an Amazon Braket job on Amazon Braket. The default value is 1.',
          }),
      )
      .exactOptional(),
    instanceType: z.intersection(
      InstanceTypeSchema,
      z
        .any()
        .meta({
          description:
            'Configures the type resource instances to use while running an Amazon Braket hybrid job.',
        }),
    ),
    volumeSizeInGb: z.intersection(
      InstanceConfigVolumeSizeInGbIntegerSchema,
      z
        .any()
        .meta({
          description: 'The size of the storage volume, in GB, that user wants to provision.',
        }),
    ),
  })
  .meta({
    description:
      'Configures the resource instances to use while running the Amazon Braket hybrid job on Amazon Braket.',
  })

export type InstanceConfig = z.infer<typeof InstanceConfigSchema>

export const GetJobResponseJobNameStringSchema = z
  .string()
  .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,50}$/)
  .min(1)
  .max(50)

export type GetJobResponseJobNameString = z.infer<typeof GetJobResponseJobNameStringSchema>

export const JobOutputDataConfigSchema = z
  .object({
    kmsKeyId: z
      .intersection(
        String2048Schema,
        z
          .any()
          .meta({
            description:
              'The AWS Key Management Service (AWS KMS) key that Amazon Braket uses to encrypt the job training artifacts at rest using Amazon S3 server-side encryption.',
          }),
      )
      .exactOptional(),
    s3Path: z.intersection(
      S3PathSchema,
      z
        .any()
        .meta({
          description:
            'Identifies the S3 path where you want Amazon Braket to store the job training artifacts. For example, <code>s3://bucket-name/key-name-prefix</code>.',
        }),
    ),
  })
  .meta({
    description:
      'Specifies the path to the S3 location where you want to store job artifacts and the encryption key used to store them.',
  })

export type JobOutputDataConfig = z.infer<typeof JobOutputDataConfigSchema>

export const RoleArnSchema = z
  .string()
  .regex(/^arn:aws[a-z\-]*:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/)

export type RoleArn = z.infer<typeof RoleArnSchema>

export const JobPrimaryStatusSchema = z.enum([
  'QUEUED',
  'RUNNING',
  'COMPLETED',
  'FAILED',
  'CANCELLING',
  'CANCELLED',
])

export type JobPrimaryStatus = z.infer<typeof JobPrimaryStatusSchema>

export const JobStoppingConditionSchema = z
  .object({
    maxRuntimeInSeconds: z
      .intersection(
        JobStoppingConditionMaxRuntimeInSecondsIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum length of time, in seconds, that an Amazon Braket job can run.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies limits for how long an Amazon Braket job can run. ' })

export type JobStoppingCondition = z.infer<typeof JobStoppingConditionSchema>

export const TagsMapSchema = z.record(z.string(), StringSchema)

export type TagsMap = z.infer<typeof TagsMapSchema>

export const GetJobResponseSchema = z.object({
  algorithmSpecification: z.intersection(
    AlgorithmSpecificationSchema,
    z
      .any()
      .meta({
        description:
          'Definition of the Amazon Braket job created. Specifies the container image the job uses, information about the Python scripts used for entry and training, and the user-defined metrics used to evaluation the job.',
      }),
  ),
  billableDuration: z
    .intersection(
      IntegerSchema,
      z.any().meta({ description: 'The billable time the Amazon Braket job used to complete.' }),
    )
    .exactOptional(),
  checkpointConfig: z
    .intersection(
      JobCheckpointConfigSchema,
      z
        .any()
        .meta({ description: 'Information about the output locations for job checkpoint data.' }),
    )
    .exactOptional(),
  createdAt: z.intersection(
    SyntheticTimestampDateTimeSchema,
    z.any().meta({ description: 'The date and time that the Amazon Braket job was created.' }),
  ),
  deviceConfig: z
    .intersection(
      DeviceConfigSchema,
      z
        .any()
        .meta({
          description:
            'The quantum processing unit (QPU) or simulator used to run the Amazon Braket job.',
        }),
    )
    .exactOptional(),
  endedAt: z
    .intersection(
      SyntheticTimestampDateTimeSchema,
      z.any().meta({ description: 'The date and time that the Amazon Braket job ended.' }),
    )
    .exactOptional(),
  events: z
    .intersection(
      JobEventsSchema,
      z
        .any()
        .meta({
          description:
            'Details about the type and time events occurred related to the Amazon Braket job.',
        }),
    )
    .exactOptional(),
  failureReason: z
    .intersection(
      String1024Schema,
      z
        .any()
        .meta({
          description: 'A description of the reason why an Amazon Braket job failed, if it failed.',
        }),
    )
    .exactOptional(),
  hyperParameters: z
    .intersection(
      HyperParametersSchema,
      z
        .any()
        .meta({
          description:
            'Algorithm-specific parameters used by an Amazon Braket job that influence the quality of the traiing job. The values are set with a string of JSON key:value pairs, where the key is the name of the hyperparameter and the value is the value of th hyperparameter.',
        }),
    )
    .exactOptional(),
  inputDataConfig: z
    .intersection(
      InputConfigListSchema,
      z
        .any()
        .meta({
          description:
            'A list of parameters that specify the name and type of input data and where it is located.',
        }),
    )
    .exactOptional(),
  instanceConfig: z.intersection(
    InstanceConfigSchema,
    z
      .any()
      .meta({
        description: 'The resource instances to use while running the hybrid job on Amazon Braket.',
      }),
  ),
  jobArn: z.intersection(
    JobArnSchema,
    z.any().meta({ description: 'The ARN of the Amazon Braket job.' }),
  ),
  jobName: z.intersection(
    GetJobResponseJobNameStringSchema,
    z.any().meta({ description: 'The name of the Amazon Braket job.' }),
  ),
  outputDataConfig: z.intersection(
    JobOutputDataConfigSchema,
    z
      .any()
      .meta({
        description:
          'The path to the S3 location where job artifacts are stored and the encryption key used to store them there.',
      }),
  ),
  roleArn: z.intersection(
    RoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of an IAM role that Amazon Braket can assume to perform tasks on behalf of a user. It can access user resources, run an Amazon Braket job container on behalf of user, and output resources to the s3 buckets of a user.',
      }),
  ),
  startedAt: z
    .intersection(
      SyntheticTimestampDateTimeSchema,
      z.any().meta({ description: 'The date and time that the Amazon Braket job was started.' }),
    )
    .exactOptional(),
  status: z.intersection(
    JobPrimaryStatusSchema,
    z.any().meta({ description: 'The status of the Amazon Braket job.' }),
  ),
  stoppingCondition: z
    .intersection(
      JobStoppingConditionSchema,
      z
        .any()
        .meta({
          description: 'The user-defined criteria that specifies when to stop a job running.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagsMapSchema,
      z
        .any()
        .meta({
          description:
            'A tag object that consists of a key and an optional value, used to manage metadata for Amazon Braket resources.',
        }),
    )
    .exactOptional(),
})

export type GetJobResponse = z.infer<typeof GetJobResponseSchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const QuantumTaskStatusSchema = z.enum([
  'CREATED',
  'QUEUED',
  'RUNNING',
  'COMPLETED',
  'FAILED',
  'CANCELLING',
  'CANCELLED',
])

export type QuantumTaskStatus = z.infer<typeof QuantumTaskStatusSchema>

export const GetQuantumTaskResponseSchema = z.object({
  createdAt: z.intersection(
    SyntheticTimestampDateTimeSchema,
    z.any().meta({ description: 'The time at which the task was created.' }),
  ),
  deviceArn: z.intersection(
    DeviceArnSchema,
    z.any().meta({ description: 'The ARN of the device the task was run on.' }),
  ),
  deviceParameters: z.intersection(
    JsonValueSchema,
    z.any().meta({ description: 'The parameters for the device on which the task ran.' }),
  ),
  endedAt: z
    .intersection(
      SyntheticTimestampDateTimeSchema,
      z.any().meta({ description: 'The time at which the task ended.' }),
    )
    .exactOptional(),
  failureReason: z
    .intersection(StringSchema, z.any().meta({ description: 'The reason that a task failed.' }))
    .exactOptional(),
  jobArn: z
    .intersection(
      JobArnSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the Amazon Braket job associated with the quantum task.',
        }),
    )
    .exactOptional(),
  outputS3Bucket: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The S3 bucket where task results are stored.' }),
  ),
  outputS3Directory: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The folder in the S3 bucket where task results are stored.' }),
  ),
  quantumTaskArn: z.intersection(
    QuantumTaskArnSchema,
    z.any().meta({ description: 'The ARN of the task.' }),
  ),
  shots: z.intersection(
    LongSchema,
    z.any().meta({ description: 'The number of shots used in the task.' }),
  ),
  status: z.intersection(
    QuantumTaskStatusSchema,
    z.any().meta({ description: 'The status of the task.' }),
  ),
  tags: z
    .intersection(
      TagsMapSchema,
      z.any().meta({ description: 'The tags that belong to this task.' }),
    )
    .exactOptional(),
})

export type GetQuantumTaskResponse = z.infer<typeof GetQuantumTaskResponseSchema>

export const ListTagsForResourceResponseSchema = z.object({
  tags: z
    .intersection(
      TagsMapSchema,
      z
        .any()
        .meta({
          description: 'Displays the key, value pairs of tags associated with this resource.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const DeviceSummarySchema = z
  .object({
    deviceArn: z.intersection(
      DeviceArnSchema,
      z.any().meta({ description: 'The ARN of the device.' }),
    ),
    deviceName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the device.' }),
    ),
    deviceStatus: z.intersection(
      DeviceStatusSchema,
      z.any().meta({ description: 'The status of the device.' }),
    ),
    deviceType: z.intersection(
      DeviceTypeSchema,
      z.any().meta({ description: 'The type of the device.' }),
    ),
    providerName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The provider of the device.' }),
    ),
  })
  .meta({ description: 'Includes information about the device.' })

export type DeviceSummary = z.infer<typeof DeviceSummarySchema>

export const DeviceSummaryListSchema = z.array(DeviceSummarySchema)

export type DeviceSummaryList = z.infer<typeof DeviceSummaryListSchema>

export const SearchDevicesResponseSchema = z.object({
  devices: z.intersection(
    DeviceSummaryListSchema,
    z
      .any()
      .meta({
        description:
          'An array of <code>DeviceSummary</code> objects for devices that match the specified filter values.',
      }),
  ),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A token used for pagination of results, or null if there are no additional results. Use the token value in a subsequent request to continue results where the previous request ended.',
        }),
    )
    .exactOptional(),
})

export type SearchDevicesResponse = z.infer<typeof SearchDevicesResponseSchema>

export const SearchDevicesFilterNameStringSchema = z.string().min(1).max(64)

export type SearchDevicesFilterNameString = z.infer<typeof SearchDevicesFilterNameStringSchema>

export const SearchDevicesFilterValuesListSchema = z.array(String256Schema).min(1).max(10)

export type SearchDevicesFilterValuesList = z.infer<typeof SearchDevicesFilterValuesListSchema>

export const SearchDevicesFilterSchema = z
  .object({
    name: z.intersection(
      SearchDevicesFilterNameStringSchema,
      z.any().meta({ description: 'The name to use to filter results.' }),
    ),
    values: z.intersection(
      SearchDevicesFilterValuesListSchema,
      z.any().meta({ description: 'The values to use to filter results.' }),
    ),
  })
  .meta({ description: 'The filter to use for searching devices.' })

export type SearchDevicesFilter = z.infer<typeof SearchDevicesFilterSchema>

export const JobSummarySchema = z
  .object({
    createdAt: z.intersection(
      SyntheticTimestampDateTimeSchema,
      z.any().meta({ description: 'The date and time that the Amazon Braket job was created.' }),
    ),
    device: z.intersection(
      String256Schema,
      z
        .any()
        .meta({
          description:
            'Provides summary information about the primary device used by an Amazon Braket job.',
        }),
    ),
    endedAt: z
      .intersection(
        SyntheticTimestampDateTimeSchema,
        z.any().meta({ description: 'The date and time that the Amazon Braket job ended.' }),
      )
      .exactOptional(),
    jobArn: z.intersection(
      JobArnSchema,
      z.any().meta({ description: 'The ARN of the Amazon Braket job.' }),
    ),
    jobName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the Amazon Braket job.' }),
    ),
    startedAt: z
      .intersection(
        SyntheticTimestampDateTimeSchema,
        z.any().meta({ description: 'The date and time that the Amazon Braket job was started.' }),
      )
      .exactOptional(),
    status: z.intersection(
      JobPrimaryStatusSchema,
      z.any().meta({ description: 'The status of the Amazon Braket job.' }),
    ),
    tags: z
      .intersection(
        TagsMapSchema,
        z
          .any()
          .meta({
            description:
              'A tag object that consists of a key and an optional value, used to manage metadata for Amazon Braket resources.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides summary information about an Amazon Braket job.' })

export type JobSummary = z.infer<typeof JobSummarySchema>

export const JobSummaryListSchema = z.array(JobSummarySchema)

export type JobSummaryList = z.infer<typeof JobSummaryListSchema>

export const SearchJobsResponseSchema = z.object({
  jobs: z.intersection(
    JobSummaryListSchema,
    z
      .any()
      .meta({
        description:
          'An array of <code>JobSummary</code> objects for devices that match the specified filter values.',
      }),
  ),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A token used for pagination of results, or <code>null</code> if there are no additional results. Use the token value in a subsequent request to continue results where the previous request ended.',
        }),
    )
    .exactOptional(),
})

export type SearchJobsResponse = z.infer<typeof SearchJobsResponseSchema>

export const String64Schema = z.string().min(1).max(64)

export type String64 = z.infer<typeof String64Schema>

export const SearchJobsFilterOperatorSchema = z.enum([
  'LT',
  'LTE',
  'EQUAL',
  'GT',
  'GTE',
  'BETWEEN',
  'CONTAINS',
])

export type SearchJobsFilterOperator = z.infer<typeof SearchJobsFilterOperatorSchema>

export const SearchJobsFilterValuesListSchema = z.array(String256Schema).min(1).max(10)

export type SearchJobsFilterValuesList = z.infer<typeof SearchJobsFilterValuesListSchema>

export const SearchJobsFilterSchema = z
  .object({
    name: z.intersection(
      String64Schema,
      z.any().meta({ description: 'The name to use for the jobs filter.' }),
    ),
    operator: z.intersection(
      SearchJobsFilterOperatorSchema,
      z.any().meta({ description: 'An operator to use for the jobs filter.' }),
    ),
    values: z.intersection(
      SearchJobsFilterValuesListSchema,
      z.any().meta({ description: 'The values to use for the jobs filter.' }),
    ),
  })
  .meta({ description: 'A filter used to search for Amazon Braket jobs.' })

export type SearchJobsFilter = z.infer<typeof SearchJobsFilterSchema>

export const QuantumTaskSummarySchema = z
  .object({
    createdAt: z.intersection(
      SyntheticTimestampDateTimeSchema,
      z.any().meta({ description: 'The time at which the task was created.' }),
    ),
    deviceArn: z.intersection(
      DeviceArnSchema,
      z.any().meta({ description: 'The ARN of the device the task ran on.' }),
    ),
    endedAt: z
      .intersection(
        SyntheticTimestampDateTimeSchema,
        z.any().meta({ description: 'The time at which the task finished.' }),
      )
      .exactOptional(),
    outputS3Bucket: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The S3 bucket where the task result file is stored..' }),
    ),
    outputS3Directory: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'The folder in the S3 bucket where the task result file is stored.' }),
    ),
    quantumTaskArn: z.intersection(
      QuantumTaskArnSchema,
      z.any().meta({ description: 'The ARN of the task.' }),
    ),
    shots: z.intersection(
      LongSchema,
      z.any().meta({ description: 'The shots used for the task.' }),
    ),
    status: z.intersection(
      QuantumTaskStatusSchema,
      z.any().meta({ description: 'The status of the task.' }),
    ),
    tags: z
      .intersection(
        TagsMapSchema,
        z
          .any()
          .meta({
            description: 'Displays the key, value pairs of tags associated with this quantum task.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Includes information about a quantum task.' })

export type QuantumTaskSummary = z.infer<typeof QuantumTaskSummarySchema>

export const QuantumTaskSummaryListSchema = z.array(QuantumTaskSummarySchema)

export type QuantumTaskSummaryList = z.infer<typeof QuantumTaskSummaryListSchema>

export const SearchQuantumTasksResponseSchema = z.object({
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A token used for pagination of results, or null if there are no additional results. Use the token value in a subsequent request to continue results where the previous request ended.',
        }),
    )
    .exactOptional(),
  quantumTasks: z.intersection(
    QuantumTaskSummaryListSchema,
    z
      .any()
      .meta({
        description:
          'An array of <code>QuantumTaskSummary</code> objects for tasks that match the specified filters.',
      }),
  ),
})

export type SearchQuantumTasksResponse = z.infer<typeof SearchQuantumTasksResponseSchema>

export const SearchQuantumTasksFilterOperatorSchema = z.enum([
  'LT',
  'LTE',
  'EQUAL',
  'GT',
  'GTE',
  'BETWEEN',
])

export type SearchQuantumTasksFilterOperator = z.infer<
  typeof SearchQuantumTasksFilterOperatorSchema
>

export const SearchQuantumTasksFilterValuesListSchema = z.array(String256Schema).min(1).max(10)

export type SearchQuantumTasksFilterValuesList = z.infer<
  typeof SearchQuantumTasksFilterValuesListSchema
>

export const SearchQuantumTasksFilterSchema = z
  .object({
    name: z.intersection(
      String64Schema,
      z.any().meta({ description: 'The name of the device used for the task.' }),
    ),
    operator: z.intersection(
      SearchQuantumTasksFilterOperatorSchema,
      z.any().meta({ description: 'An operator to use in the filter.' }),
    ),
    values: z.intersection(
      SearchQuantumTasksFilterValuesListSchema,
      z.any().meta({ description: 'The values to use for the filter.' }),
    ),
  })
  .meta({ description: 'A filter to use to search for tasks.' })

export type SearchQuantumTasksFilter = z.infer<typeof SearchQuantumTasksFilterSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const CancelJobRequestSchema = z.object({})

export type CancelJobRequest = z.infer<typeof CancelJobRequestSchema>

export const CancelQuantumTaskRequestSchema = z.object({
  clientToken: z.intersection(
    String64Schema,
    z.any().meta({ description: 'The client token associated with the request.' }),
  ),
})

export type CancelQuantumTaskRequest = z.infer<typeof CancelQuantumTaskRequestSchema>

export const CreateJobRequestInputDataConfigListSchema = z
  .array(InputFileConfigSchema)
  .min(0)
  .max(20)

export type CreateJobRequestInputDataConfigList = z.infer<
  typeof CreateJobRequestInputDataConfigListSchema
>

export const CreateJobRequestJobNameStringSchema = z
  .string()
  .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,50}$/)
  .min(1)
  .max(50)

export type CreateJobRequestJobNameString = z.infer<typeof CreateJobRequestJobNameStringSchema>

export const CreateJobRequestSchema = z.object({
  algorithmSpecification: z.intersection(
    AlgorithmSpecificationSchema,
    z
      .any()
      .meta({
        description:
          'Definition of the Amazon Braket job to be created. Specifies the container image the job uses and information about the Python scripts used for entry and training.',
      }),
  ),
  checkpointConfig: z
    .intersection(
      JobCheckpointConfigSchema,
      z
        .any()
        .meta({ description: 'Information about the output locations for job checkpoint data.' }),
    )
    .exactOptional(),
  clientToken: z.intersection(
    String64Schema,
    z
      .any()
      .meta({
        description: 'A unique token that guarantees that the call to this API is idempotent.',
      }),
  ),
  deviceConfig: z.intersection(
    DeviceConfigSchema,
    z
      .any()
      .meta({
        description:
          'The quantum processing unit (QPU) or simulator used to create an Amazon Braket job.',
      }),
  ),
  hyperParameters: z
    .intersection(
      HyperParametersSchema,
      z
        .any()
        .meta({
          description:
            'Algorithm-specific parameters used by an Amazon Braket job that influence the quality of the training job. The values are set with a string of JSON key:value pairs, where the key is the name of the hyperparameter and the value is the value of th hyperparameter.',
        }),
    )
    .exactOptional(),
  inputDataConfig: z
    .intersection(
      CreateJobRequestInputDataConfigListSchema,
      z
        .any()
        .meta({
          description:
            'A list of parameters that specify the name and type of input data and where it is located.',
        }),
    )
    .exactOptional(),
  instanceConfig: z.intersection(
    InstanceConfigSchema,
    z
      .any()
      .meta({
        description:
          'Configuration of the resource instances to use while running the hybrid job on Amazon Braket.',
      }),
  ),
  jobName: z.intersection(
    CreateJobRequestJobNameStringSchema,
    z.any().meta({ description: 'The name of the Amazon Braket job.' }),
  ),
  outputDataConfig: z.intersection(
    JobOutputDataConfigSchema,
    z
      .any()
      .meta({
        description:
          'The path to the S3 location where you want to store job artifacts and the encryption key used to store them.',
      }),
  ),
  roleArn: z.intersection(
    RoleArnSchema,
    z
      .any()
      .meta({
        description:
          "The Amazon Resource Name (ARN) of an IAM role that Amazon Braket can assume to perform tasks on behalf of a user. It can access user resources, run an Amazon Braket job container on behalf of user, and output resources to the users' s3 buckets.",
      }),
  ),
  stoppingCondition: z
    .intersection(
      JobStoppingConditionSchema,
      z
        .any()
        .meta({
          description: ' The user-defined criteria that specifies when a job stops running.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagsMapSchema,
      z
        .any()
        .meta({
          description:
            'A tag object that consists of a key and an optional value, used to manage metadata for Amazon Braket resources.',
        }),
    )
    .exactOptional(),
})

export type CreateJobRequest = z.infer<typeof CreateJobRequestSchema>

export const CreateQuantumTaskRequestDeviceParametersStringSchema = z.string().min(1).max(48000)

export type CreateQuantumTaskRequestDeviceParametersString = z.infer<
  typeof CreateQuantumTaskRequestDeviceParametersStringSchema
>

export const JobTokenSchema = z.string().min(1).max(128)

export type JobToken = z.infer<typeof JobTokenSchema>

export const CreateQuantumTaskRequestOutputS3BucketStringSchema = z.string().min(3).max(63)

export type CreateQuantumTaskRequestOutputS3BucketString = z.infer<
  typeof CreateQuantumTaskRequestOutputS3BucketStringSchema
>

export const CreateQuantumTaskRequestOutputS3KeyPrefixStringSchema = z.string().min(1).max(1024)

export type CreateQuantumTaskRequestOutputS3KeyPrefixString = z.infer<
  typeof CreateQuantumTaskRequestOutputS3KeyPrefixStringSchema
>

export const CreateQuantumTaskRequestShotsLongSchema = z.int().min(0)

export type CreateQuantumTaskRequestShotsLong = z.infer<
  typeof CreateQuantumTaskRequestShotsLongSchema
>

export const CreateQuantumTaskRequestSchema = z.object({
  action: z.intersection(
    JsonValueSchema,
    z.any().meta({ description: 'The action associated with the task.' }),
  ),
  clientToken: z.intersection(
    String64Schema,
    z.any().meta({ description: 'The client token associated with the request.' }),
  ),
  deviceArn: z.intersection(
    DeviceArnSchema,
    z.any().meta({ description: 'The ARN of the device to run the task on.' }),
  ),
  deviceParameters: z
    .intersection(
      CreateQuantumTaskRequestDeviceParametersStringSchema,
      z.any().meta({ description: 'The parameters for the device to run the task on.' }),
    )
    .exactOptional(),
  jobToken: z
    .intersection(
      JobTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for an Amazon Braket job that associates it with the quantum task.',
        }),
    )
    .exactOptional(),
  outputS3Bucket: z.intersection(
    CreateQuantumTaskRequestOutputS3BucketStringSchema,
    z.any().meta({ description: 'The S3 bucket to store task result files in.' }),
  ),
  outputS3KeyPrefix: z.intersection(
    CreateQuantumTaskRequestOutputS3KeyPrefixStringSchema,
    z
      .any()
      .meta({
        description: 'The key prefix for the location in the S3 bucket to store task results in.',
      }),
  ),
  shots: z.intersection(
    CreateQuantumTaskRequestShotsLongSchema,
    z.any().meta({ description: 'The number of shots to use for the task.' }),
  ),
  tags: z
    .intersection(
      TagsMapSchema,
      z.any().meta({ description: "Tags to be added to the quantum task you're creating." }),
    )
    .exactOptional(),
})

export type CreateQuantumTaskRequest = z.infer<typeof CreateQuantumTaskRequestSchema>

export const GetDeviceRequestSchema = z.object({})

export type GetDeviceRequest = z.infer<typeof GetDeviceRequestSchema>

export const GetJobRequestSchema = z.object({})

export type GetJobRequest = z.infer<typeof GetJobRequestSchema>

export const GetQuantumTaskRequestSchema = z.object({})

export type GetQuantumTaskRequest = z.infer<typeof GetQuantumTaskRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const SearchDevicesRequestFiltersListSchema = z
  .array(SearchDevicesFilterSchema)
  .min(0)
  .max(10)

export type SearchDevicesRequestFiltersList = z.infer<typeof SearchDevicesRequestFiltersListSchema>

export const SearchDevicesRequestMaxResultsIntegerSchema = z.int().min(1).max(100)

export type SearchDevicesRequestMaxResultsInteger = z.infer<
  typeof SearchDevicesRequestMaxResultsIntegerSchema
>

export const SearchDevicesRequestSchema = z.object({
  filters: z.intersection(
    SearchDevicesRequestFiltersListSchema,
    z.any().meta({ description: 'The filter values to use to search for a device.' }),
  ),
  maxResults: z
    .intersection(
      SearchDevicesRequestMaxResultsIntegerSchema,
      z.any().meta({ description: 'The maximum number of results to return in the response.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A token used for pagination of results returned in the response. Use the token returned from the previous request continue results where the previous request ended.',
        }),
    )
    .exactOptional(),
})

export type SearchDevicesRequest = z.infer<typeof SearchDevicesRequestSchema>

export const SearchJobsRequestFiltersListSchema = z.array(SearchJobsFilterSchema).min(0).max(10)

export type SearchJobsRequestFiltersList = z.infer<typeof SearchJobsRequestFiltersListSchema>

export const SearchJobsRequestMaxResultsIntegerSchema = z.int().min(1).max(100)

export type SearchJobsRequestMaxResultsInteger = z.infer<
  typeof SearchJobsRequestMaxResultsIntegerSchema
>

export const SearchJobsRequestSchema = z.object({
  filters: z.intersection(
    SearchJobsRequestFiltersListSchema,
    z.any().meta({ description: 'The filter values to use when searching for a job.' }),
  ),
  maxResults: z
    .intersection(
      SearchJobsRequestMaxResultsIntegerSchema,
      z.any().meta({ description: 'The maximum number of results to return in the response.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A token used for pagination of results returned in the response. Use the token returned from the previous request to continue results where the previous request ended.',
        }),
    )
    .exactOptional(),
})

export type SearchJobsRequest = z.infer<typeof SearchJobsRequestSchema>

export const SearchQuantumTasksRequestFiltersListSchema = z
  .array(SearchQuantumTasksFilterSchema)
  .min(0)
  .max(10)

export type SearchQuantumTasksRequestFiltersList = z.infer<
  typeof SearchQuantumTasksRequestFiltersListSchema
>

export const SearchQuantumTasksRequestMaxResultsIntegerSchema = z.int().min(1).max(100)

export type SearchQuantumTasksRequestMaxResultsInteger = z.infer<
  typeof SearchQuantumTasksRequestMaxResultsIntegerSchema
>

export const SearchQuantumTasksRequestSchema = z.object({
  filters: z.intersection(
    SearchQuantumTasksRequestFiltersListSchema,
    z.any().meta({ description: 'Array of <code>SearchQuantumTasksFilter</code> objects.' }),
  ),
  maxResults: z
    .intersection(
      SearchQuantumTasksRequestMaxResultsIntegerSchema,
      z.any().meta({ description: 'Maximum number of results to return in the response.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A token used for pagination of results returned in the response. Use the token returned from the previous request continue results where the previous request ended.',
        }),
    )
    .exactOptional(),
})

export type SearchQuantumTasksRequest = z.infer<typeof SearchQuantumTasksRequestSchema>

export const TagKeysSchema = z.array(StringSchema)

export type TagKeys = z.infer<typeof TagKeysSchema>

export const TagResourceRequestSchema = z.object({
  tags: z.intersection(
    TagsMapSchema,
    z.any().meta({ description: 'Specify the tags to add to the resource.' }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const putJobJobArnCancelHandler = defineHandler({
  param: z.object({
    jobArn: z.string().regex(/^arn:aws[a-z\-]*:braket:[a-z0-9\-]*:[0-9]{12}:job\/.*$/),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: CancelJobResponseSchema,
})

export const postJobHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    algorithmSpecification: z
      .object({
        containerImage: z
          .intersection(
            ContainerImageSchema,
            z
              .any()
              .meta({ description: 'The container image used to create an Amazon Braket job.' }),
          )
          .exactOptional(),
        scriptModeConfig: z
          .intersection(
            ScriptModeConfigSchema,
            z
              .any()
              .meta({
                description:
                  'Configures the paths to the Python scripts used for entry and training.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Defines the Amazon Braket job to be created. Specifies the container image the job uses and the paths to the Python scripts used for entry and training.',
      }),
    checkpointConfig: z
      .object({
        localPath: z
          .intersection(
            String4096Schema,
            z
              .any()
              .meta({
                description:
                  '(Optional) The local directory where checkpoints are written. The default directory is <code>/opt/braket/checkpoints/</code>.',
              }),
          )
          .exactOptional(),
        s3Uri: z
          .intersection(
            S3PathSchema,
            z
              .any()
              .meta({
                description:
                  'Identifies the S3 path where you want Amazon Braket to store checkpoints. For example, <code>s3://bucket-name/key-name-prefix</code>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description: 'Contains information about the output locations for job checkpoint data.',
      })
      .exactOptional(),
    clientToken: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description: 'A unique token that guarantees that the call to this API is idempotent.',
      }),
    deviceConfig: z
      .object({
        device: z
          .intersection(
            String256Schema,
            z
              .any()
              .meta({
                description:
                  'The primary quantum processing unit (QPU) or simulator used to create and run an Amazon Braket job.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Configures the quantum processing units (QPUs) or simulator used to create and run an Amazon Braket job.',
      }),
    hyperParameters: z
      .record(z.string(), HyperParametersValueStringSchema)
      .meta({
        description:
          'Algorithm-specific parameters used by an Amazon Braket job that influence the quality of the training job. The values are set with a string of JSON key:value pairs, where the key is the name of the hyperparameter and the value is the value of th hyperparameter.',
      })
      .exactOptional(),
    inputDataConfig: z
      .array(InputFileConfigSchema)
      .min(0)
      .max(20)
      .meta({
        description:
          'A list of parameters that specify the name and type of input data and where it is located.',
      })
      .exactOptional(),
    instanceConfig: z
      .object({
        instanceCount: z
          .intersection(
            InstanceConfigInstanceCountIntegerSchema,
            z
              .any()
              .meta({
                description:
                  'Configures the number of resource instances to use while running an Amazon Braket job on Amazon Braket. The default value is 1.',
              }),
          )
          .exactOptional(),
        instanceType: z
          .intersection(
            InstanceTypeSchema,
            z
              .any()
              .meta({
                description:
                  'Configures the type resource instances to use while running an Amazon Braket hybrid job.',
              }),
          )
          .exactOptional(),
        volumeSizeInGb: z
          .intersection(
            InstanceConfigVolumeSizeInGbIntegerSchema,
            z
              .any()
              .meta({
                description: 'The size of the storage volume, in GB, that user wants to provision.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Configures the resource instances to use while running the Amazon Braket hybrid job on Amazon Braket.',
      }),
    jobName: z
      .string()
      .regex(/^[a-zA-Z0-9](-*[a-zA-Z0-9]){0,50}$/)
      .min(1)
      .max(50)
      .meta({ description: 'The name of the Amazon Braket job.' }),
    outputDataConfig: z
      .object({
        kmsKeyId: z
          .intersection(
            String2048Schema,
            z
              .any()
              .meta({
                description:
                  'The AWS Key Management Service (AWS KMS) key that Amazon Braket uses to encrypt the job training artifacts at rest using Amazon S3 server-side encryption.',
              }),
          )
          .exactOptional(),
        s3Path: z
          .intersection(
            S3PathSchema,
            z
              .any()
              .meta({
                description:
                  'Identifies the S3 path where you want Amazon Braket to store the job training artifacts. For example, <code>s3://bucket-name/key-name-prefix</code>.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the path to the S3 location where you want to store job artifacts and the encryption key used to store them.',
      }),
    roleArn: z
      .string()
      .regex(/^arn:aws[a-z\-]*:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+$/)
      .meta({
        description:
          "The Amazon Resource Name (ARN) of an IAM role that Amazon Braket can assume to perform tasks on behalf of a user. It can access user resources, run an Amazon Braket job container on behalf of user, and output resources to the users' s3 buckets.",
      }),
    stoppingCondition: z
      .object({
        maxRuntimeInSeconds: z
          .intersection(
            JobStoppingConditionMaxRuntimeInSecondsIntegerSchema,
            z
              .any()
              .meta({
                description:
                  'The maximum length of time, in seconds, that an Amazon Braket job can run.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Specifies limits for how long an Amazon Braket job can run. ' })
      .exactOptional(),
    tags: z
      .record(z.string(), StringSchema)
      .meta({
        description:
          'A tag object that consists of a key and an optional value, used to manage metadata for Amazon Braket resources.',
      })
      .exactOptional(),
  }),
  response: CreateJobResponseSchema,
})

export const getJobJobArnHandler = defineHandler({
  param: z.object({
    jobArn: z.string().regex(/^arn:aws[a-z\-]*:braket:[a-z0-9\-]*:[0-9]{12}:job\/.*$/),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetJobResponseSchema,
})

export const putQuantumTaskQuantumTaskArnCancelHandler = defineHandler({
  param: z.object({ quantumTaskArn: z.string().min(1).max(256) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    clientToken: z
      .string()
      .min(1)
      .max(64)
      .meta({ description: 'The client token associated with the request.' }),
  }),
  response: CancelQuantumTaskResponseSchema,
})

export const postQuantumTaskHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    action: z.string().meta({ description: 'The action associated with the task.' }),
    clientToken: z
      .string()
      .min(1)
      .max(64)
      .meta({ description: 'The client token associated with the request.' }),
    deviceArn: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'The ARN of the device to run the task on.' }),
    deviceParameters: z
      .string()
      .min(1)
      .max(48000)
      .meta({ description: 'The parameters for the device to run the task on.' })
      .exactOptional(),
    jobToken: z
      .string()
      .min(1)
      .max(128)
      .meta({
        description: 'The token for an Amazon Braket job that associates it with the quantum task.',
      })
      .exactOptional(),
    outputS3Bucket: z
      .string()
      .min(3)
      .max(63)
      .meta({ description: 'The S3 bucket to store task result files in.' }),
    outputS3KeyPrefix: z
      .string()
      .min(1)
      .max(1024)
      .meta({
        description: 'The key prefix for the location in the S3 bucket to store task results in.',
      }),
    shots: z.int().min(0).meta({ description: 'The number of shots to use for the task.' }),
    tags: z
      .record(z.string(), StringSchema)
      .meta({ description: "Tags to be added to the quantum task you're creating." })
      .exactOptional(),
  }),
  response: CreateQuantumTaskResponseSchema,
})

export const getQuantumTaskQuantumTaskArnHandler = defineHandler({
  param: z.object({ quantumTaskArn: z.string().min(1).max(256) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetQuantumTaskResponseSchema,
})

export const getDeviceDeviceArnHandler = defineHandler({
  param: z.object({ deviceArn: z.string().min(1).max(256) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetDeviceResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: z.object({ resourceArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: z.object({ resourceArn: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    tags: z
      .record(z.string(), StringSchema)
      .meta({ description: 'Specify the tags to add to the resource.' }),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: z.object({ resourceArn: z.string() }),
  query: z.object({
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(StringSchema),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: UntagResourceResponseSchema,
})

export const postDevicesHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    filters: z
      .array(SearchDevicesFilterSchema)
      .min(0)
      .max(10)
      .meta({ description: 'The filter values to use to search for a device.' }),
    maxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'The maximum number of results to return in the response.' })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          'A token used for pagination of results returned in the response. Use the token returned from the previous request continue results where the previous request ended.',
      })
      .exactOptional(),
  }),
  response: SearchDevicesResponseSchema,
})

export const postJobsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    filters: z
      .array(SearchJobsFilterSchema)
      .min(0)
      .max(10)
      .meta({ description: 'The filter values to use when searching for a job.' }),
    maxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'The maximum number of results to return in the response.' })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          'A token used for pagination of results returned in the response. Use the token returned from the previous request to continue results where the previous request ended.',
      })
      .exactOptional(),
  }),
  response: SearchJobsResponseSchema,
})

export const postQuantumTasksHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    filters: z
      .array(SearchQuantumTasksFilterSchema)
      .min(0)
      .max(10)
      .meta({ description: 'Array of <code>SearchQuantumTasksFilter</code> objects.' }),
    maxResults: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'Maximum number of results to return in the response.' })
      .exactOptional(),
    nextToken: z
      .string()
      .meta({
        description:
          'A token used for pagination of results returned in the response. Use the token returned from the previous request continue results where the previous request ended.',
      })
      .exactOptional(),
  }),
  response: SearchQuantumTasksResponseSchema,
})
