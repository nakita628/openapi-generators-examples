import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const DatasetNameSchema = z
  .string()
  .regex(/^[0-9a-zA-Z_-]{1,200}$/)
  .min(1)
  .max(200)
  .meta({ ref: 'DatasetName' })

export type DatasetName = z.infer<typeof DatasetNameSchema>

export const DatasetArnSchema = z
  .string()
  .regex(/arn:aws(-[^:]+)?:lookoutequipment:[a-zA-Z0-9\-]*:[0-9]{12}:dataset\/.+/)
  .min(20)
  .max(2048)
  .meta({ ref: 'DatasetArn' })

export type DatasetArn = z.infer<typeof DatasetArnSchema>

export const DatasetStatusSchema = z
  .enum(['CREATED', 'INGESTION_IN_PROGRESS', 'ACTIVE'])
  .meta({ ref: 'DatasetStatus' })

export type DatasetStatus = z.infer<typeof DatasetStatusSchema>

export const CreateDatasetResponseSchema = z
  .object({
    DatasetName: z
      .intersection(
        DatasetNameSchema,
        z.any().meta({ description: 'The name of the dataset being created. ' }),
      )
      .exactOptional(),
    DatasetArn: z
      .intersection(
        DatasetArnSchema,
        z
          .any()
          .meta({ description: ' The Amazon Resource Name (ARN) of the dataset being created. ' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        DatasetStatusSchema,
        z
          .any()
          .meta({
            description: 'Indicates the status of the <code>CreateDataset</code> operation. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateDatasetResponse' })

export type CreateDatasetResponse = z.infer<typeof CreateDatasetResponseSchema>

export const InlineDataSchemaSchema = z
  .string()
  .min(1)
  .max(1000000)
  .meta({ ref: 'InlineDataSchema' })

export type InlineDataSchema = z.infer<typeof InlineDataSchemaSchema>

export const DatasetSchemaSchema = z
  .object({
    InlineDataSchema: z
      .intersection(InlineDataSchemaSchema, z.any().meta({ description: ' ' }))
      .exactOptional(),
  })
  .meta({ description: 'Provides information about the data schema used with the given dataset. ' })
  .meta({ ref: 'DatasetSchema' })

export type DatasetSchema = z.infer<typeof DatasetSchemaSchema>

export const NameOrArnSchema = z
  .string()
  .regex(/^[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,2048}$/)
  .min(1)
  .max(2048)
  .meta({ ref: 'NameOrArn' })

export type NameOrArn = z.infer<typeof NameOrArnSchema>

export const IdempotenceTokenSchema = z
  .string()
  .regex(/\p{ASCII}{1,256}/u)
  .min(1)
  .max(256)
  .meta({ ref: 'IdempotenceToken' })

export type IdempotenceToken = z.infer<typeof IdempotenceTokenSchema>

export const TagKeySchema = z
  .string()
  .regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .min(1)
  .max(128)
  .meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/[\s\w+-=\.:\/@]*/)
  .min(0)
  .max(256)
  .meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z.any().meta({ description: 'The key for the specified tag. ' }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z.any().meta({ description: 'The value for the specified tag. ' }),
    ),
  })
  .meta({ description: 'A tag is a key-value pair that can be added to a resource as metadata. ' })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(0).max(200).meta({ ref: 'TagList' })

export type TagList = z.infer<typeof TagListSchema>

export const CreateDatasetRequestSchema = z
  .object({
    DatasetName: z.intersection(
      DatasetNameSchema,
      z.any().meta({ description: 'The name of the dataset being created. ' }),
    ),
    DatasetSchema: z
      .intersection(
        DatasetSchemaSchema,
        z
          .any()
          .meta({
            description:
              'A JSON description of the data that is in each time series dataset, including names, column names, and data types. ',
          }),
      )
      .exactOptional(),
    ServerSideKmsKeyId: z
      .intersection(
        NameOrArnSchema,
        z
          .any()
          .meta({
            description:
              'Provides the identifier of the KMS key used to encrypt dataset data by Amazon Lookout for Equipment. ',
          }),
      )
      .exactOptional(),
    ClientToken: z.intersection(
      IdempotenceTokenSchema,
      z
        .any()
        .meta({
          description:
            ' A unique identifier for the request. If you do not set the client request token, Amazon Lookout for Equipment generates one. ',
        }),
    ),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description: 'Any tags associated with the ingested data described in the dataset. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateDatasetRequest' })

export type CreateDatasetRequest = z.infer<typeof CreateDatasetRequestSchema>

export const ValidationExceptionSchema = z.any().meta({ ref: 'ValidationException' })

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const ConflictExceptionSchema = z.any().meta({ ref: 'ConflictException' })

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const ThrottlingExceptionSchema = z.any().meta({ ref: 'ThrottlingException' })

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z
  .any()
  .meta({ ref: 'ServiceQuotaExceededException' })

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const AccessDeniedExceptionSchema = z.any().meta({ ref: 'AccessDeniedException' })

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const InternalServerExceptionSchema = z.any().meta({ ref: 'InternalServerException' })

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const InferenceSchedulerArnSchema = z
  .string()
  .regex(/arn:aws(-[^:]+)?:lookoutequipment:[a-zA-Z0-9\-]*:[0-9]{12}:inference-scheduler\/.+/)
  .min(20)
  .max(2048)
  .meta({ ref: 'InferenceSchedulerArn' })

export type InferenceSchedulerArn = z.infer<typeof InferenceSchedulerArnSchema>

export const InferenceSchedulerNameSchema = z
  .string()
  .regex(/^[0-9a-zA-Z_-]{1,200}$/)
  .min(1)
  .max(200)
  .meta({ ref: 'InferenceSchedulerName' })

export type InferenceSchedulerName = z.infer<typeof InferenceSchedulerNameSchema>

export const InferenceSchedulerStatusSchema = z
  .enum(['PENDING', 'RUNNING', 'STOPPING', 'STOPPED'])
  .meta({ ref: 'InferenceSchedulerStatus' })

export type InferenceSchedulerStatus = z.infer<typeof InferenceSchedulerStatusSchema>

export const CreateInferenceSchedulerResponseSchema = z
  .object({
    InferenceSchedulerArn: z
      .intersection(
        InferenceSchedulerArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the inference scheduler being created. ',
          }),
      )
      .exactOptional(),
    InferenceSchedulerName: z
      .intersection(
        InferenceSchedulerNameSchema,
        z.any().meta({ description: 'The name of inference scheduler being created. ' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        InferenceSchedulerStatusSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the status of the <code>CreateInferenceScheduler</code> operation. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateInferenceSchedulerResponse' })

export type CreateInferenceSchedulerResponse = z.infer<
  typeof CreateInferenceSchedulerResponseSchema
>

export const ModelNameSchema = z
  .string()
  .regex(/^[0-9a-zA-Z_-]{1,200}$/)
  .min(1)
  .max(200)
  .meta({ ref: 'ModelName' })

export type ModelName = z.infer<typeof ModelNameSchema>

export const DataDelayOffsetInMinutesSchema = z
  .int()
  .min(0)
  .max(60)
  .meta({ ref: 'DataDelayOffsetInMinutes' })

export type DataDelayOffsetInMinutes = z.infer<typeof DataDelayOffsetInMinutesSchema>

export const DataUploadFrequencySchema = z
  .enum(['PT5M', 'PT10M', 'PT15M', 'PT30M', 'PT1H'])
  .meta({ ref: 'DataUploadFrequency' })

export type DataUploadFrequency = z.infer<typeof DataUploadFrequencySchema>

export const S3BucketSchema = z
  .string()
  .regex(/^[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9]$/)
  .min(3)
  .max(63)
  .meta({ ref: 'S3Bucket' })

export type S3Bucket = z.infer<typeof S3BucketSchema>

export const S3PrefixSchema = z
  .string()
  .regex(/(^$)|([\u0009\u000A\u000D\u0020-\u00FF]{1,1023}\/$)/)
  .min(0)
  .max(1024)
  .meta({ ref: 'S3Prefix' })

export type S3Prefix = z.infer<typeof S3PrefixSchema>

export const InferenceS3InputConfigurationSchema = z
  .object({
    Bucket: z.intersection(
      S3BucketSchema,
      z.any().meta({ description: 'The bucket containing the input dataset for the inference. ' }),
    ),
    Prefix: z
      .intersection(
        S3PrefixSchema,
        z
          .any()
          .meta({
            description: 'The prefix for the S3 bucket used for the input data for the inference. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Specifies configuration information for the input data for the inference, including input data S3 location. ',
  })
  .meta({ ref: 'InferenceS3InputConfiguration' })

export type InferenceS3InputConfiguration = z.infer<typeof InferenceS3InputConfigurationSchema>

export const TimeZoneOffsetSchema = z
  .string()
  .regex(/^(\+|\-)[0-9]{2}\:[0-9]{2}$/)
  .meta({ ref: 'TimeZoneOffset' })

export type TimeZoneOffset = z.infer<typeof TimeZoneOffsetSchema>

export const FileNameTimestampFormatSchema = z
  .string()
  .regex(/^EPOCH|yyyy-MM-dd-HH-mm-ss|yyyyMMddHHmmss$/)
  .meta({ ref: 'FileNameTimestampFormat' })

export type FileNameTimestampFormat = z.infer<typeof FileNameTimestampFormatSchema>

export const ComponentTimestampDelimiterSchema = z
  .string()
  .regex(/^(\-|\_|\s)?$/)
  .min(0)
  .max(1)
  .meta({ ref: 'ComponentTimestampDelimiter' })

export type ComponentTimestampDelimiter = z.infer<typeof ComponentTimestampDelimiterSchema>

export const InferenceInputNameConfigurationSchema = z
  .object({
    TimestampFormat: z
      .intersection(
        FileNameTimestampFormatSchema,
        z
          .any()
          .meta({
            description:
              'The format of the timestamp, whether Epoch time, or standard, with or without hyphens (-). ',
          }),
      )
      .exactOptional(),
    ComponentTimestampDelimiter: z
      .intersection(
        ComponentTimestampDelimiterSchema,
        z
          .any()
          .meta({
            description: 'Indicates the delimiter character used between items in the data. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies configuration information for the input data for the inference, including timestamp format and delimiter. ',
  })
  .meta({ ref: 'InferenceInputNameConfiguration' })

export type InferenceInputNameConfiguration = z.infer<typeof InferenceInputNameConfigurationSchema>

export const InferenceInputConfigurationSchema = z
  .object({
    S3InputConfiguration: z
      .intersection(
        InferenceS3InputConfigurationSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies configuration information for the input data for the inference, including Amazon S3 location of input data.',
          }),
      )
      .exactOptional(),
    InputTimeZoneOffset: z
      .intersection(
        TimeZoneOffsetSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the difference between your time zone and Coordinated Universal Time (UTC).',
          }),
      )
      .exactOptional(),
    InferenceInputNameConfiguration: z
      .intersection(
        InferenceInputNameConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Specifies configuration information for the input data for the inference, including timestamp format and delimiter. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies configuration information for the input data for the inference, including Amazon S3 location of input data.. ',
  })
  .meta({ ref: 'InferenceInputConfiguration' })

export type InferenceInputConfiguration = z.infer<typeof InferenceInputConfigurationSchema>

export const InferenceS3OutputConfigurationSchema = z
  .object({
    Bucket: z.intersection(
      S3BucketSchema,
      z
        .any()
        .meta({ description: ' The bucket containing the output results from the inference ' }),
    ),
    Prefix: z
      .intersection(
        S3PrefixSchema,
        z
          .any()
          .meta({
            description:
              ' The prefix for the S3 bucket used for the output results from the inference. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Specifies configuration information for the output results from the inference, including output S3 location. ',
  })
  .meta({ ref: 'InferenceS3OutputConfiguration' })

export type InferenceS3OutputConfiguration = z.infer<typeof InferenceS3OutputConfigurationSchema>

export const InferenceOutputConfigurationSchema = z
  .object({
    S3OutputConfiguration: z.intersection(
      InferenceS3OutputConfigurationSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies configuration information for the output results from for the inference, output S3 location. ',
        }),
    ),
    KmsKeyId: z
      .intersection(
        NameOrArnSchema,
        z
          .any()
          .meta({
            description: 'The ID number for the AWS KMS key used to encrypt the inference output. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Specifies configuration information for the output results from for the inference, including KMS key ID and output S3 location. ',
  })
  .meta({ ref: 'InferenceOutputConfiguration' })

export type InferenceOutputConfiguration = z.infer<typeof InferenceOutputConfigurationSchema>

export const IamRoleArnSchema = z
  .string()
  .regex(/arn:aws(-[^:]+)?:iam::[0-9]{12}:role\/.+/)
  .min(20)
  .max(2048)
  .meta({ ref: 'IamRoleArn' })

export type IamRoleArn = z.infer<typeof IamRoleArnSchema>

export const CreateInferenceSchedulerRequestSchema = z
  .object({
    ModelName: z.intersection(
      ModelNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the previously trained ML model being used to create the inference scheduler. ',
        }),
    ),
    InferenceSchedulerName: z.intersection(
      InferenceSchedulerNameSchema,
      z.any().meta({ description: 'The name of the inference scheduler being created. ' }),
    ),
    DataDelayOffsetInMinutes: z
      .intersection(
        DataDelayOffsetInMinutesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The interval (in minutes) of planned delay at the start of each inference segment. For example, if inference is set to run every ten minutes, the delay is set to five minutes and the time is 09:08. The inference scheduler will wake up at the configured interval (which, without a delay configured, would be 09:10) plus the additional five minute delay time (so 09:15) to check your Amazon S3 bucket. The delay provides a buffer for you to upload data at the same frequency, so that you don\'t have to stop and restart the scheduler when uploading new data.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lookout-for-equipment/latest/ug/understanding-inference-process.html">Understanding the inference process</a>.</p>',
          }),
      )
      .exactOptional(),
    DataUploadFrequency: z.intersection(
      DataUploadFrequencySchema,
      z
        .any()
        .meta({
          description:
            '<p> How often data is uploaded to the source Amazon S3 bucket for the input data. The value chosen is the length of time between data uploads. For instance, if you select 5 minutes, Amazon Lookout for Equipment will upload the real-time data to the source bucket once every 5 minutes. This frequency also determines how often Amazon Lookout for Equipment runs inference on your data.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lookout-for-equipment/latest/ug/understanding-inference-process.html">Understanding the inference process</a>.</p>',
        }),
    ),
    DataInputConfiguration: z.intersection(
      InferenceInputConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Specifies configuration information for the input data for the inference scheduler, including delimiter, format, and dataset location. ',
        }),
    ),
    DataOutputConfiguration: z.intersection(
      InferenceOutputConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Specifies configuration information for the output results for the inference scheduler, including the S3 location for the output. ',
        }),
    ),
    RoleArn: z.intersection(
      IamRoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of a role with permission to access the data source being used for the inference. ',
        }),
    ),
    ServerSideKmsKeyId: z
      .intersection(
        NameOrArnSchema,
        z
          .any()
          .meta({
            description:
              'Provides the identifier of the KMS key used to encrypt inference scheduler data by Amazon Lookout for Equipment. ',
          }),
      )
      .exactOptional(),
    ClientToken: z.intersection(
      IdempotenceTokenSchema,
      z
        .any()
        .meta({
          description:
            ' A unique identifier for the request. If you do not set the client request token, Amazon Lookout for Equipment generates one. ',
        }),
    ),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'Any tags associated with the inference scheduler. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateInferenceSchedulerRequest' })

export type CreateInferenceSchedulerRequest = z.infer<typeof CreateInferenceSchedulerRequestSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const LabelIdSchema = z
  .string()
  .regex(/[A-Fa-f0-9]{0,32}/)
  .max(32)
  .meta({ ref: 'LabelId' })

export type LabelId = z.infer<typeof LabelIdSchema>

export const CreateLabelResponseSchema = z
  .object({
    LabelId: z
      .intersection(
        LabelIdSchema,
        z.any().meta({ description: ' The ID of the label that you have created. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateLabelResponse' })

export type CreateLabelResponse = z.infer<typeof CreateLabelResponseSchema>

export const LabelGroupNameSchema = z
  .string()
  .regex(/^[0-9a-zA-Z_-]{1,200}$/)
  .min(1)
  .max(200)
  .meta({ ref: 'LabelGroupName' })

export type LabelGroupName = z.infer<typeof LabelGroupNameSchema>

export const TimestampSchema = z.iso.datetime({ offset: true }).meta({ ref: 'Timestamp' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const LabelRatingSchema = z
  .enum(['ANOMALY', 'NO_ANOMALY', 'NEUTRAL'])
  .meta({ ref: 'LabelRating' })

export type LabelRating = z.infer<typeof LabelRatingSchema>

export const FaultCodeSchema = z
  .string()
  .regex(/[\P{M}\p{M}]{1,100}/u)
  .min(1)
  .max(100)
  .meta({ ref: 'FaultCode' })

export type FaultCode = z.infer<typeof FaultCodeSchema>

export const CommentsSchema = z
  .string()
  .regex(/[\P{M}\p{M}]{1,2560}/u)
  .min(1)
  .max(2560)
  .meta({ ref: 'Comments' })

export type Comments = z.infer<typeof CommentsSchema>

export const EquipmentSchema = z
  .string()
  .regex(/[\P{M}\p{M}]{1,200}/u)
  .min(1)
  .max(200)
  .meta({ ref: 'Equipment' })

export type Equipment = z.infer<typeof EquipmentSchema>

export const CreateLabelRequestSchema = z
  .object({
    LabelGroupName: z.intersection(
      LabelGroupNameSchema,
      z
        .any()
        .meta({
          description:
            '<p> The name of a group of labels. </p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data. </p>',
        }),
    ),
    StartTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: ' The start time of the labeled event. ' }),
    ),
    EndTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: ' The end time of the labeled event. ' }),
    ),
    Rating: z.intersection(
      LabelRatingSchema,
      z.any().meta({ description: ' Indicates whether a labeled event represents an anomaly. ' }),
    ),
    FaultCode: z
      .intersection(
        FaultCodeSchema,
        z
          .any()
          .meta({
            description:
              '<p> Provides additional information about the label. The fault code must be defined in the FaultCodes attribute of the label group.</p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data. </p>',
          }),
      )
      .exactOptional(),
    Notes: z
      .intersection(
        CommentsSchema,
        z
          .any()
          .meta({
            description:
              '<p> Metadata providing additional information about the label. </p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data.</p>',
          }),
      )
      .exactOptional(),
    Equipment: z
      .intersection(
        EquipmentSchema,
        z
          .any()
          .meta({
            description:
              '<p> Indicates that a label pertains to a particular piece of equipment. </p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data.</p>',
          }),
      )
      .exactOptional(),
    ClientToken: z.intersection(
      IdempotenceTokenSchema,
      z
        .any()
        .meta({
          description:
            ' A unique identifier for the request to create a label. If you do not set the client request token, Lookout for Equipment generates one. ',
        }),
    ),
  })
  .meta({ ref: 'CreateLabelRequest' })

export type CreateLabelRequest = z.infer<typeof CreateLabelRequestSchema>

export const LabelGroupArnSchema = z
  .string()
  .regex(/arn:aws(-[^:]+)?:lookoutequipment:[a-zA-Z0-9\-]*:[0-9]{12}:label-group\/.+/)
  .min(20)
  .max(2048)
  .meta({ ref: 'LabelGroupArn' })

export type LabelGroupArn = z.infer<typeof LabelGroupArnSchema>

export const CreateLabelGroupResponseSchema = z
  .object({
    LabelGroupName: z
      .intersection(
        LabelGroupNameSchema,
        z
          .any()
          .meta({
            description:
              ' The name of the label group that you have created. Data in this field will be retained for service usage. Follow best practices for the security of your data. ',
          }),
      )
      .exactOptional(),
    LabelGroupArn: z
      .intersection(
        LabelGroupArnSchema,
        z.any().meta({ description: ' The ARN of the label group that you have created. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateLabelGroupResponse' })

export type CreateLabelGroupResponse = z.infer<typeof CreateLabelGroupResponseSchema>

export const FaultCodesSchema = z.array(FaultCodeSchema).min(0).max(50).meta({ ref: 'FaultCodes' })

export type FaultCodes = z.infer<typeof FaultCodesSchema>

export const CreateLabelGroupRequestSchema = z
  .object({
    LabelGroupName: z.intersection(
      LabelGroupNameSchema,
      z
        .any()
        .meta({
          description:
            '<p> Names a group of labels.</p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data. </p>',
        }),
    ),
    FaultCodes: z
      .intersection(
        FaultCodesSchema,
        z
          .any()
          .meta({
            description:
              '<p> The acceptable fault codes (indicating the type of anomaly associated with the label) that can be used with this label group.</p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data.</p>',
          }),
      )
      .exactOptional(),
    ClientToken: z.intersection(
      IdempotenceTokenSchema,
      z
        .any()
        .meta({
          description:
            ' A unique identifier for the request to create a label group. If you do not set the client request token, Lookout for Equipment generates one. ',
        }),
    ),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              '<p> Tags that provide metadata about the label group you are creating. </p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateLabelGroupRequest' })

export type CreateLabelGroupRequest = z.infer<typeof CreateLabelGroupRequestSchema>

export const ModelArnSchema = z
  .string()
  .regex(/arn:aws(-[^:]+)?:lookoutequipment:[a-zA-Z0-9\-]*:[0-9]{12}:model\/.+/)
  .min(20)
  .max(2048)
  .meta({ ref: 'ModelArn' })

export type ModelArn = z.infer<typeof ModelArnSchema>

export const ModelStatusSchema = z
  .enum(['IN_PROGRESS', 'SUCCESS', 'FAILED'])
  .meta({ ref: 'ModelStatus' })

export type ModelStatus = z.infer<typeof ModelStatusSchema>

export const CreateModelResponseSchema = z
  .object({
    ModelArn: z
      .intersection(
        ModelArnSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the model being created. ' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ModelStatusSchema,
        z
          .any()
          .meta({
            description: 'Indicates the status of the <code>CreateModel</code> operation. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateModelResponse' })

export type CreateModelResponse = z.infer<typeof CreateModelResponseSchema>

export const DatasetIdentifierSchema = z
  .string()
  .regex(/^[0-9a-zA-Z_-]{1,200}$/)
  .min(1)
  .max(200)
  .meta({ ref: 'DatasetIdentifier' })

export type DatasetIdentifier = z.infer<typeof DatasetIdentifierSchema>

export const LabelsS3InputConfigurationSchema = z
  .object({
    Bucket: z.intersection(
      S3BucketSchema,
      z.any().meta({ description: 'The name of the S3 bucket holding the label data. ' }),
    ),
    Prefix: z
      .intersection(
        S3PrefixSchema,
        z.any().meta({ description: ' The prefix for the S3 bucket used for the label data. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The location information (prefix and bucket name) for the s3 location being used for label data. ',
  })
  .meta({ ref: 'LabelsS3InputConfiguration' })

export type LabelsS3InputConfiguration = z.infer<typeof LabelsS3InputConfigurationSchema>

export const LabelsInputConfigurationSchema = z
  .object({
    S3InputConfiguration: z
      .intersection(
        LabelsS3InputConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Contains location information for the S3 location being used for label data. ',
          }),
      )
      .exactOptional(),
    LabelGroupName: z
      .intersection(
        LabelGroupNameSchema,
        z.any().meta({ description: ' The name of the label group to be used for label data. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the configuration information for the S3 location being used to hold label data. ',
  })
  .meta({ ref: 'LabelsInputConfiguration' })

export type LabelsInputConfiguration = z.infer<typeof LabelsInputConfigurationSchema>

export const TargetSamplingRateSchema = z
  .enum([
    'PT1S',
    'PT5S',
    'PT10S',
    'PT15S',
    'PT30S',
    'PT1M',
    'PT5M',
    'PT10M',
    'PT15M',
    'PT30M',
    'PT1H',
  ])
  .meta({ ref: 'TargetSamplingRate' })

export type TargetSamplingRate = z.infer<typeof TargetSamplingRateSchema>

export const DataPreProcessingConfigurationSchema = z
  .object({
    TargetSamplingRate: z
      .intersection(
        TargetSamplingRateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The sampling rate of the data after post processing by Amazon Lookout for Equipment. For example, if you provide data that has been collected at a 1 second level and you want the system to resample the data at a 1 minute rate before training, the <code>TargetSamplingRate</code> is 1 minute.</p> <p>When providing a value for the <code>TargetSamplingRate</code>, you must attach the prefix "PT" to the rate you want. The value for a 1 second rate is therefore <i>PT1S</i>, the value for a 15 minute rate is <i>PT15M</i>, and the value for a 1 hour rate is <i>PT1H</i> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The configuration is the <code>TargetSamplingRate</code>, which is the sampling rate of the data after post processing by Amazon Lookout for Equipment. For example, if you provide data that has been collected at a 1 second level and you want the system to resample the data at a 1 minute rate before training, the <code>TargetSamplingRate</code> is 1 minute.</p> <p>When providing a value for the <code>TargetSamplingRate</code>, you must attach the prefix "PT" to the rate you want. The value for a 1 second rate is therefore <i>PT1S</i>, the value for a 15 minute rate is <i>PT15M</i>, and the value for a 1 hour rate is <i>PT1H</i> </p>',
  })
  .meta({ ref: 'DataPreProcessingConfiguration' })

export type DataPreProcessingConfiguration = z.infer<typeof DataPreProcessingConfigurationSchema>

export const OffConditionSchema = z.string().min(1).max(2048).meta({ ref: 'OffCondition' })

export type OffCondition = z.infer<typeof OffConditionSchema>

export const CreateModelRequestSchema = z
  .object({
    ModelName: z.intersection(
      ModelNameSchema,
      z.any().meta({ description: 'The name for the ML model to be created.' }),
    ),
    DatasetName: z.intersection(
      DatasetIdentifierSchema,
      z.any().meta({ description: 'The name of the dataset for the ML model being created. ' }),
    ),
    DatasetSchema: z
      .intersection(
        DatasetSchemaSchema,
        z.any().meta({ description: 'The data schema for the ML model being created. ' }),
      )
      .exactOptional(),
    LabelsInputConfiguration: z
      .intersection(
        LabelsInputConfigurationSchema,
        z
          .any()
          .meta({
            description:
              "The input configuration for the labels being used for the ML model that's being created. ",
          }),
      )
      .exactOptional(),
    ClientToken: z.intersection(
      IdempotenceTokenSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the request. If you do not set the client request token, Amazon Lookout for Equipment generates one. ',
        }),
    ),
    TrainingDataStartTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the time reference in the dataset that should be used to begin the subset of training data for the ML model. ',
          }),
      )
      .exactOptional(),
    TrainingDataEndTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the time reference in the dataset that should be used to end the subset of training data for the ML model. ',
          }),
      )
      .exactOptional(),
    EvaluationDataStartTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the time reference in the dataset that should be used to begin the subset of evaluation data for the ML model. ',
          }),
      )
      .exactOptional(),
    EvaluationDataEndTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' Indicates the time reference in the dataset that should be used to end the subset of evaluation data for the ML model. ',
          }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        IamRoleArnSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Resource Name (ARN) of a role with permission to access the data source being used to create the ML model. ',
          }),
      )
      .exactOptional(),
    DataPreProcessingConfiguration: z
      .intersection(
        DataPreProcessingConfigurationSchema,
        z
          .any()
          .meta({
            description:
              '<p>The configuration is the <code>TargetSamplingRate</code>, which is the sampling rate of the data after post processing by Amazon Lookout for Equipment. For example, if you provide data that has been collected at a 1 second level and you want the system to resample the data at a 1 minute rate before training, the <code>TargetSamplingRate</code> is 1 minute.</p> <p>When providing a value for the <code>TargetSamplingRate</code>, you must attach the prefix "PT" to the rate you want. The value for a 1 second rate is therefore <i>PT1S</i>, the value for a 15 minute rate is <i>PT15M</i>, and the value for a 1 hour rate is <i>PT1H</i> </p>',
          }),
      )
      .exactOptional(),
    ServerSideKmsKeyId: z
      .intersection(
        NameOrArnSchema,
        z
          .any()
          .meta({
            description:
              'Provides the identifier of the KMS key used to encrypt model data by Amazon Lookout for Equipment. ',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: ' Any tags associated with the ML model being created. ' }),
      )
      .exactOptional(),
    OffCondition: z
      .intersection(
        OffConditionSchema,
        z
          .any()
          .meta({
            description:
              'Indicates that the asset associated with this sensor has been shut off. As long as this condition is met, Lookout for Equipment will not use data from this asset for training, evaluation, or inference.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateModelRequest' })

export type CreateModelRequest = z.infer<typeof CreateModelRequestSchema>

export const DeleteDatasetRequestSchema = z
  .object({
    DatasetName: z.intersection(
      DatasetIdentifierSchema,
      z.any().meta({ description: 'The name of the dataset to be deleted. ' }),
    ),
  })
  .meta({ ref: 'DeleteDatasetRequest' })

export type DeleteDatasetRequest = z.infer<typeof DeleteDatasetRequestSchema>

export const InferenceSchedulerIdentifierSchema = z
  .string()
  .regex(/^[0-9a-zA-Z_-]{1,200}$/)
  .min(1)
  .max(200)
  .meta({ ref: 'InferenceSchedulerIdentifier' })

export type InferenceSchedulerIdentifier = z.infer<typeof InferenceSchedulerIdentifierSchema>

export const DeleteInferenceSchedulerRequestSchema = z
  .object({
    InferenceSchedulerName: z.intersection(
      InferenceSchedulerIdentifierSchema,
      z.any().meta({ description: 'The name of the inference scheduler to be deleted. ' }),
    ),
  })
  .meta({ ref: 'DeleteInferenceSchedulerRequest' })

export type DeleteInferenceSchedulerRequest = z.infer<typeof DeleteInferenceSchedulerRequestSchema>

export const DeleteLabelRequestSchema = z
  .object({
    LabelGroupName: z.intersection(
      LabelGroupNameSchema,
      z
        .any()
        .meta({
          description:
            ' The name of the label group that contains the label that you want to delete. Data in this field will be retained for service usage. Follow best practices for the security of your data. ',
        }),
    ),
    LabelId: z.intersection(
      LabelIdSchema,
      z.any().meta({ description: ' The ID of the label that you want to delete. ' }),
    ),
  })
  .meta({ ref: 'DeleteLabelRequest' })

export type DeleteLabelRequest = z.infer<typeof DeleteLabelRequestSchema>

export const DeleteLabelGroupRequestSchema = z
  .object({
    LabelGroupName: z.intersection(
      LabelGroupNameSchema,
      z
        .any()
        .meta({
          description:
            ' The name of the label group that you want to delete. Data in this field will be retained for service usage. Follow best practices for the security of your data. ',
        }),
    ),
  })
  .meta({ ref: 'DeleteLabelGroupRequest' })

export type DeleteLabelGroupRequest = z.infer<typeof DeleteLabelGroupRequestSchema>

export const DeleteModelRequestSchema = z
  .object({
    ModelName: z.intersection(
      ModelNameSchema,
      z.any().meta({ description: 'The name of the ML model to be deleted. ' }),
    ),
  })
  .meta({ ref: 'DeleteModelRequest' })

export type DeleteModelRequest = z.infer<typeof DeleteModelRequestSchema>

export const IngestionJobIdSchema = z
  .string()
  .regex(/[A-Fa-f0-9]{0,32}/)
  .max(32)
  .meta({ ref: 'IngestionJobId' })

export type IngestionJobId = z.infer<typeof IngestionJobIdSchema>

export const KeyPatternSchema = z.string().min(1).max(2048).meta({ ref: 'KeyPattern' })

export type KeyPattern = z.infer<typeof KeyPatternSchema>

export const IngestionS3InputConfigurationSchema = z
  .object({
    Bucket: z.intersection(
      S3BucketSchema,
      z
        .any()
        .meta({
          description: 'The name of the S3 bucket used for the input data for the data ingestion. ',
        }),
    ),
    Prefix: z
      .intersection(
        S3PrefixSchema,
        z
          .any()
          .meta({
            description:
              'The prefix for the S3 location being used for the input data for the data ingestion. ',
          }),
      )
      .exactOptional(),
    KeyPattern: z
      .intersection(
        KeyPatternSchema,
        z
          .any()
          .meta({
            description:
              ' Pattern for matching the Amazon S3 files which will be used for ingestion. If no KeyPattern is provided, we will use the default hierarchy file structure, which is same as KeyPattern {prefix}/{component_name}/* ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Specifies S3 configuration information for the input data for the data ingestion job. ',
  })
  .meta({ ref: 'IngestionS3InputConfiguration' })

export type IngestionS3InputConfiguration = z.infer<typeof IngestionS3InputConfigurationSchema>

export const IngestionInputConfigurationSchema = z
  .object({
    S3InputConfiguration: z.intersection(
      IngestionS3InputConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The location information for the S3 bucket used for input data for the data ingestion. ',
        }),
    ),
  })
  .meta({
    description:
      ' Specifies configuration information for the input data for the data ingestion job, including input data S3 location. ',
  })
  .meta({ ref: 'IngestionInputConfiguration' })

export type IngestionInputConfiguration = z.infer<typeof IngestionInputConfigurationSchema>

export const IngestionJobStatusSchema = z
  .enum(['IN_PROGRESS', 'SUCCESS', 'FAILED'])
  .meta({ ref: 'IngestionJobStatus' })

export type IngestionJobStatus = z.infer<typeof IngestionJobStatusSchema>

export const BoundedLengthStringSchema = z
  .string()
  .regex(/[\P{M}\p{M}]{1,5000}/u)
  .min(1)
  .max(5000)
  .meta({ ref: 'BoundedLengthString' })

export type BoundedLengthString = z.infer<typeof BoundedLengthStringSchema>

export const IntegerSchema = z.int().meta({ ref: 'Integer' })

export type Integer = z.infer<typeof IntegerSchema>

export const MissingCompleteSensorDataSchema = z
  .object({
    AffectedSensorCount: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description: ' Indicates the number of sensors that have data missing completely. ',
        }),
    ),
  })
  .meta({
    description:
      ' Entity that comprises information on sensors that have sensor data completely missing. ',
  })
  .meta({ ref: 'MissingCompleteSensorData' })

export type MissingCompleteSensorData = z.infer<typeof MissingCompleteSensorDataSchema>

export const SensorsWithShortDateRangeSchema = z
  .object({
    AffectedSensorCount: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description: ' Indicates the number of sensors that have less than 90 days of data. ',
        }),
    ),
  })
  .meta({
    description: ' Entity that comprises information on sensors that have shorter date range. ',
  })
  .meta({ ref: 'SensorsWithShortDateRange' })

export type SensorsWithShortDateRange = z.infer<typeof SensorsWithShortDateRangeSchema>

export const InsufficientSensorDataSchema = z
  .object({
    MissingCompleteSensorData: z.intersection(
      MissingCompleteSensorDataSchema,
      z
        .any()
        .meta({
          description:
            ' Parameter that describes the total number of sensors that have data completely missing for it. ',
        }),
    ),
    SensorsWithShortDateRange: z.intersection(
      SensorsWithShortDateRangeSchema,
      z
        .any()
        .meta({
          description:
            ' Parameter that describes the total number of sensors that have a short date range of less than 90 days of data overall. ',
        }),
    ),
  })
  .meta({
    description:
      ' Entity that comprises aggregated information on sensors having insufficient data. ',
  })
  .meta({ ref: 'InsufficientSensorData' })

export type InsufficientSensorData = z.infer<typeof InsufficientSensorDataSchema>

export const MissingSensorDataSchema = z
  .object({
    AffectedSensorCount: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description: ' Indicates the number of sensors that have atleast some data missing. ',
        }),
    ),
    TotalNumberOfMissingValues: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description: ' Indicates the total number of missing values across all the sensors. ',
        }),
    ),
  })
  .meta({
    description: ' Entity that comprises aggregated information on sensors having missing data. ',
  })
  .meta({ ref: 'MissingSensorData' })

export type MissingSensorData = z.infer<typeof MissingSensorDataSchema>

export const InvalidSensorDataSchema = z
  .object({
    AffectedSensorCount: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description: ' Indicates the number of sensors that have at least some invalid values. ',
        }),
    ),
    TotalNumberOfInvalidValues: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description: ' Indicates the total number of invalid values across all the sensors. ',
        }),
    ),
  })
  .meta({
    description:
      ' Entity that comprises aggregated information on sensors having insufficient data. ',
  })
  .meta({ ref: 'InvalidSensorData' })

export type InvalidSensorData = z.infer<typeof InvalidSensorDataSchema>

export const UnsupportedTimestampsSchema = z
  .object({
    TotalNumberOfUnsupportedTimestamps: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            ' Indicates the total number of unsupported timestamps across the ingested data. ',
        }),
    ),
  })
  .meta({
    description:
      ' Entity that comprises information abount unsupported timestamps in the dataset. ',
  })
  .meta({ ref: 'UnsupportedTimestamps' })

export type UnsupportedTimestamps = z.infer<typeof UnsupportedTimestampsSchema>

export const DuplicateTimestampsSchema = z
  .object({
    TotalNumberOfDuplicateTimestamps: z.intersection(
      IntegerSchema,
      z.any().meta({ description: ' Indicates the total number of duplicate timestamps. ' }),
    ),
  })
  .meta({
    description: ' Entity that comprises information abount duplicate timestamps in the dataset. ',
  })
  .meta({ ref: 'DuplicateTimestamps' })

export type DuplicateTimestamps = z.infer<typeof DuplicateTimestampsSchema>

export const DataQualitySummarySchema = z
  .object({
    InsufficientSensorData: z.intersection(
      InsufficientSensorDataSchema,
      z
        .any()
        .meta({
          description:
            ' Parameter that gives information about insufficient data for sensors in the dataset. This includes information about those sensors that have complete data missing and those with a short date range. ',
        }),
    ),
    MissingSensorData: z.intersection(
      MissingSensorDataSchema,
      z
        .any()
        .meta({
          description:
            ' Parameter that gives information about data that is missing over all the sensors in the input data. ',
        }),
    ),
    InvalidSensorData: z.intersection(
      InvalidSensorDataSchema,
      z
        .any()
        .meta({
          description:
            ' Parameter that gives information about data that is invalid over all the sensors in the input data. ',
        }),
    ),
    UnsupportedTimestamps: z.intersection(
      UnsupportedTimestampsSchema,
      z
        .any()
        .meta({
          description:
            ' Parameter that gives information about unsupported timestamps in the input data. ',
        }),
    ),
    DuplicateTimestamps: z.intersection(
      DuplicateTimestampsSchema,
      z
        .any()
        .meta({
          description:
            ' Parameter that gives information about duplicate timestamps in the input data. ',
        }),
    ),
  })
  .meta({
    description:
      ' DataQualitySummary gives aggregated statistics over all the sensors about a completed ingestion job. It primarily gives more information about statistics over different incorrect data like MissingCompleteSensorData, MissingSensorData, UnsupportedDateFormats, InsufficientSensorData, DuplicateTimeStamps. ',
  })
  .meta({ ref: 'DataQualitySummary' })

export type DataQualitySummary = z.infer<typeof DataQualitySummarySchema>

export const S3KeySchema = z
  .string()
  .regex(/[\P{M}\p{M}]{1,1024}[^\/]$/u)
  .min(1)
  .max(1024)
  .meta({ ref: 'S3Key' })

export type S3Key = z.infer<typeof S3KeySchema>

export const S3ObjectSchema = z
  .object({
    Bucket: z.intersection(
      S3BucketSchema,
      z.any().meta({ description: 'The name of the specific S3 bucket. ' }),
    ),
    Key: z.intersection(
      S3KeySchema,
      z
        .any()
        .meta({
          description:
            'The AWS Key Management Service (AWS KMS) key being used to encrypt the S3 object. Without this key, data in the bucket is not accessible. ',
        }),
    ),
  })
  .meta({ description: 'Contains information about an S3 bucket. ' })
  .meta({ ref: 'S3Object' })

export type S3Object = z.infer<typeof S3ObjectSchema>

export const ListOfDiscardedFilesSchema = z
  .array(S3ObjectSchema)
  .min(0)
  .meta({ ref: 'ListOfDiscardedFiles' })

export type ListOfDiscardedFiles = z.infer<typeof ListOfDiscardedFilesSchema>

export const IngestedFilesSummarySchema = z
  .object({
    TotalNumberOfFiles: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description: 'Indicates the total number of files that were submitted for ingestion.',
        }),
    ),
    IngestedNumberOfFiles: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({ description: 'Indicates the number of files that were successfully ingested.' }),
    ),
    DiscardedFiles: z
      .intersection(
        ListOfDiscardedFilesSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the number of files that were discarded. A file could be discarded because its format is invalid (for example, a jpg or pdf) or not readable.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Gives statistics about how many files have been ingested, and which files have not been ingested, for a particular ingestion job.',
  })
  .meta({ ref: 'IngestedFilesSummary' })

export type IngestedFilesSummary = z.infer<typeof IngestedFilesSummarySchema>

export const DataSizeInBytesSchema = z.int().min(0).meta({ ref: 'DataSizeInBytes' })

export type DataSizeInBytes = z.infer<typeof DataSizeInBytesSchema>

export const DescribeDataIngestionJobResponseSchema = z
  .object({
    JobId: z
      .intersection(
        IngestionJobIdSchema,
        z.any().meta({ description: 'Indicates the job ID of the data ingestion job. ' }),
      )
      .exactOptional(),
    DatasetArn: z
      .intersection(
        DatasetArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the dataset being used in the data ingestion job. ',
          }),
      )
      .exactOptional(),
    IngestionInputConfiguration: z
      .intersection(
        IngestionInputConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the S3 location configuration for the data input for the data ingestion job. ',
          }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        IamRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an IAM role with permission to access the data source being ingested. ',
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which the data ingestion job was created. ' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        IngestionJobStatusSchema,
        z
          .any()
          .meta({
            description: 'Indicates the status of the <code>DataIngestionJob</code> operation. ',
          }),
      )
      .exactOptional(),
    FailedReason: z
      .intersection(
        BoundedLengthStringSchema,
        z
          .any()
          .meta({
            description: 'Specifies the reason for failure when a data ingestion job has failed. ',
          }),
      )
      .exactOptional(),
    DataQualitySummary: z
      .intersection(
        DataQualitySummarySchema,
        z
          .any()
          .meta({
            description:
              ' Gives statistics about a completed ingestion job. These statistics primarily relate to quantifying incorrect data such as MissingCompleteSensorData, MissingSensorData, UnsupportedDateFormats, InsufficientSensorData, and DuplicateTimeStamps. ',
          }),
      )
      .exactOptional(),
    IngestedFilesSummary: IngestedFilesSummarySchema.exactOptional(),
    StatusDetail: z
      .intersection(
        BoundedLengthStringSchema,
        z
          .any()
          .meta({
            description:
              ' Provides details about status of the ingestion job that is currently in progress. ',
          }),
      )
      .exactOptional(),
    IngestedDataSize: z
      .intersection(
        DataSizeInBytesSchema,
        z.any().meta({ description: ' Indicates the size of the ingested dataset. ' }),
      )
      .exactOptional(),
    DataStartTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' Indicates the earliest timestamp corresponding to data that was successfully ingested during this specific ingestion job. ',
          }),
      )
      .exactOptional(),
    DataEndTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' Indicates the latest timestamp corresponding to data that was successfully ingested during this specific ingestion job. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeDataIngestionJobResponse' })

export type DescribeDataIngestionJobResponse = z.infer<
  typeof DescribeDataIngestionJobResponseSchema
>

export const DescribeDataIngestionJobRequestSchema = z
  .object({
    JobId: z.intersection(
      IngestionJobIdSchema,
      z.any().meta({ description: 'The job ID of the data ingestion job. ' }),
    ),
  })
  .meta({ ref: 'DescribeDataIngestionJobRequest' })

export type DescribeDataIngestionJobRequest = z.infer<typeof DescribeDataIngestionJobRequestSchema>

export const KmsKeyArnSchema = z
  .string()
  .regex(/arn:aws[a-z\-]*:kms:[a-z0-9\-]*:\d{12}:[\w\-\/]+/)
  .min(1)
  .max(1024)
  .meta({ ref: 'KmsKeyArn' })

export type KmsKeyArn = z.infer<typeof KmsKeyArnSchema>

export const DescribeDatasetResponseSchema = z
  .object({
    DatasetName: z
      .intersection(
        DatasetNameSchema,
        z.any().meta({ description: 'The name of the dataset being described. ' }),
      )
      .exactOptional(),
    DatasetArn: z
      .intersection(
        DatasetArnSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the dataset being described. ' }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'Specifies the time the dataset was created in Lookout for Equipment. ',
          }),
      )
      .exactOptional(),
    LastUpdatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'Specifies the time the dataset was last updated, if it was. ' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        DatasetStatusSchema,
        z.any().meta({ description: 'Indicates the status of the dataset. ' }),
      )
      .exactOptional(),
    Schema: z
      .intersection(
        InlineDataSchemaSchema,
        z
          .any()
          .meta({
            description:
              'A JSON description of the data that is in each time series dataset, including names, column names, and data types. ',
          }),
      )
      .exactOptional(),
    ServerSideKmsKeyId: z
      .intersection(
        KmsKeyArnSchema,
        z
          .any()
          .meta({
            description:
              'Provides the identifier of the KMS key used to encrypt dataset data by Amazon Lookout for Equipment. ',
          }),
      )
      .exactOptional(),
    IngestionInputConfiguration: z
      .intersection(
        IngestionInputConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the S3 location configuration for the data input for the data ingestion job. ',
          }),
      )
      .exactOptional(),
    DataQualitySummary: z
      .intersection(
        DataQualitySummarySchema,
        z
          .any()
          .meta({
            description:
              ' Gives statistics associated with the given dataset for the latest successful associated ingestion job id. These statistics primarily relate to quantifying incorrect data such as MissingCompleteSensorData, MissingSensorData, UnsupportedDateFormats, InsufficientSensorData, and DuplicateTimeStamps. ',
          }),
      )
      .exactOptional(),
    IngestedFilesSummary: z
      .intersection(
        IngestedFilesSummarySchema,
        z
          .any()
          .meta({
            description:
              ' IngestedFilesSummary associated with the given dataset for the latest successful associated ingestion job id. ',
          }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        IamRoleArnSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Resource Name (ARN) of the IAM role that you are using for this the data ingestion job. ',
          }),
      )
      .exactOptional(),
    DataStartTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' Indicates the earliest timestamp corresponding to data that was successfully ingested during the most recent ingestion of this particular dataset. ',
          }),
      )
      .exactOptional(),
    DataEndTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' Indicates the latest timestamp corresponding to data that was successfully ingested during the most recent ingestion of this particular dataset. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeDatasetResponse' })

export type DescribeDatasetResponse = z.infer<typeof DescribeDatasetResponseSchema>

export const DescribeDatasetRequestSchema = z
  .object({
    DatasetName: z.intersection(
      DatasetIdentifierSchema,
      z.any().meta({ description: 'The name of the dataset to be described. ' }),
    ),
  })
  .meta({ ref: 'DescribeDatasetRequest' })

export type DescribeDatasetRequest = z.infer<typeof DescribeDatasetRequestSchema>

export const LatestInferenceResultSchema = z
  .enum(['ANOMALOUS', 'NORMAL'])
  .meta({ ref: 'LatestInferenceResult' })

export type LatestInferenceResult = z.infer<typeof LatestInferenceResultSchema>

export const DescribeInferenceSchedulerResponseSchema = z
  .object({
    ModelArn: z
      .intersection(
        ModelArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the ML model of the inference scheduler being described. ',
          }),
      )
      .exactOptional(),
    ModelName: z
      .intersection(
        ModelNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the ML model of the inference scheduler being described. ',
          }),
      )
      .exactOptional(),
    InferenceSchedulerName: z
      .intersection(
        InferenceSchedulerNameSchema,
        z.any().meta({ description: 'The name of the inference scheduler being described. ' }),
      )
      .exactOptional(),
    InferenceSchedulerArn: z
      .intersection(
        InferenceSchedulerArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the inference scheduler being described. ',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        InferenceSchedulerStatusSchema,
        z.any().meta({ description: 'Indicates the status of the inference scheduler. ' }),
      )
      .exactOptional(),
    DataDelayOffsetInMinutes: z
      .intersection(
        DataDelayOffsetInMinutesSchema,
        z
          .any()
          .meta({
            description:
              " A period of time (in minutes) by which inference on the data is delayed after the data starts. For instance, if you select an offset delay time of five minutes, inference will not begin on the data until the first data measurement after the five minute mark. For example, if five minutes is selected, the inference scheduler will wake up at the configured frequency with the additional five minute delay time to check the customer S3 bucket. The customer can upload data at the same frequency and they don't need to stop and restart the scheduler when uploading new data.",
          }),
      )
      .exactOptional(),
    DataUploadFrequency: z
      .intersection(
        DataUploadFrequencySchema,
        z
          .any()
          .meta({
            description:
              'Specifies how often data is uploaded to the source S3 bucket for the input data. This value is the length of time between data uploads. For instance, if you select 5 minutes, Amazon Lookout for Equipment will upload the real-time data to the source bucket once every 5 minutes. This frequency also determines how often Amazon Lookout for Equipment starts a scheduled inference on your data. In this example, it starts once every 5 minutes. ',
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'Specifies the time at which the inference scheduler was created. ',
          }),
      )
      .exactOptional(),
    UpdatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the time at which the inference scheduler was last updated, if it was. ',
          }),
      )
      .exactOptional(),
    DataInputConfiguration: z
      .intersection(
        InferenceInputConfigurationSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies configuration information for the input data for the inference scheduler, including delimiter, format, and dataset location. ',
          }),
      )
      .exactOptional(),
    DataOutputConfiguration: z
      .intersection(
        InferenceOutputConfigurationSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies information for the output results for the inference scheduler, including the output S3 location. ',
          }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        IamRoleArnSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Resource Name (ARN) of a role with permission to access the data source for the inference scheduler being described. ',
          }),
      )
      .exactOptional(),
    ServerSideKmsKeyId: z
      .intersection(
        KmsKeyArnSchema,
        z
          .any()
          .meta({
            description:
              'Provides the identifier of the KMS key used to encrypt inference scheduler data by Amazon Lookout for Equipment. ',
          }),
      )
      .exactOptional(),
    LatestInferenceResult: z
      .intersection(
        LatestInferenceResultSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the latest execution for the inference scheduler was Anomalous (anomalous events found) or Normal (no anomalous events found).',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeInferenceSchedulerResponse' })

export type DescribeInferenceSchedulerResponse = z.infer<
  typeof DescribeInferenceSchedulerResponseSchema
>

export const DescribeInferenceSchedulerRequestSchema = z
  .object({
    InferenceSchedulerName: z.intersection(
      InferenceSchedulerIdentifierSchema,
      z.any().meta({ description: 'The name of the inference scheduler being described. ' }),
    ),
  })
  .meta({ ref: 'DescribeInferenceSchedulerRequest' })

export type DescribeInferenceSchedulerRequest = z.infer<
  typeof DescribeInferenceSchedulerRequestSchema
>

export const DescribeLabelResponseSchema = z
  .object({
    LabelGroupName: z
      .intersection(
        LabelGroupNameSchema,
        z.any().meta({ description: ' The name of the requested label group. ' }),
      )
      .exactOptional(),
    LabelGroupArn: z
      .intersection(
        LabelGroupArnSchema,
        z.any().meta({ description: ' The ARN of the requested label group. ' }),
      )
      .exactOptional(),
    LabelId: z
      .intersection(
        LabelIdSchema,
        z.any().meta({ description: ' The ID of the requested label. ' }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The start time of the requested label. ' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The end time of the requested label. ' }),
      )
      .exactOptional(),
    Rating: z
      .intersection(
        LabelRatingSchema,
        z.any().meta({ description: ' Indicates whether a labeled event represents an anomaly. ' }),
      )
      .exactOptional(),
    FaultCode: z
      .intersection(
        FaultCodeSchema,
        z
          .any()
          .meta({
            description:
              '<p> Indicates the type of anomaly associated with the label. </p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data.</p>',
          }),
      )
      .exactOptional(),
    Notes: z
      .intersection(
        CommentsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Metadata providing additional information about the label.</p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data.</p>',
          }),
      )
      .exactOptional(),
    Equipment: z
      .intersection(
        EquipmentSchema,
        z
          .any()
          .meta({
            description: ' Indicates that a label pertains to a particular piece of equipment. ',
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The time at which the label was created. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeLabelResponse' })

export type DescribeLabelResponse = z.infer<typeof DescribeLabelResponseSchema>

export const DescribeLabelRequestSchema = z
  .object({
    LabelGroupName: z.intersection(
      LabelGroupNameSchema,
      z.any().meta({ description: ' Returns the name of the group containing the label. ' }),
    ),
    LabelId: z.intersection(
      LabelIdSchema,
      z.any().meta({ description: ' Returns the ID of the label. ' }),
    ),
  })
  .meta({ ref: 'DescribeLabelRequest' })

export type DescribeLabelRequest = z.infer<typeof DescribeLabelRequestSchema>

export const DescribeLabelGroupResponseSchema = z
  .object({
    LabelGroupName: z
      .intersection(
        LabelGroupNameSchema,
        z.any().meta({ description: ' The name of the label group. ' }),
      )
      .exactOptional(),
    LabelGroupArn: z
      .intersection(
        LabelGroupArnSchema,
        z.any().meta({ description: ' The ARN of the label group. ' }),
      )
      .exactOptional(),
    FaultCodes: z
      .intersection(
        FaultCodesSchema,
        z
          .any()
          .meta({
            description:
              ' Codes indicating the type of anomaly associated with the labels in the lagbel group. ',
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The time at which the label group was created. ' }),
      )
      .exactOptional(),
    UpdatedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The time at which the label group was updated. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeLabelGroupResponse' })

export type DescribeLabelGroupResponse = z.infer<typeof DescribeLabelGroupResponseSchema>

export const DescribeLabelGroupRequestSchema = z
  .object({
    LabelGroupName: z.intersection(
      LabelGroupNameSchema,
      z.any().meta({ description: ' Returns the name of the label group. ' }),
    ),
  })
  .meta({ ref: 'DescribeLabelGroupRequest' })

export type DescribeLabelGroupRequest = z.infer<typeof DescribeLabelGroupRequestSchema>

export const ModelMetricsSchema = z.string().min(1).max(50000).meta({ ref: 'ModelMetrics' })

export type ModelMetrics = z.infer<typeof ModelMetricsSchema>

export const DescribeModelResponseSchema = z
  .object({
    ModelName: z
      .intersection(
        ModelNameSchema,
        z.any().meta({ description: 'The name of the ML model being described. ' }),
      )
      .exactOptional(),
    ModelArn: z
      .intersection(
        ModelArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the ML model being described. ',
          }),
      )
      .exactOptional(),
    DatasetName: z
      .intersection(
        DatasetNameSchema,
        z
          .any()
          .meta({ description: 'The name of the dataset being used by the ML being described. ' }),
      )
      .exactOptional(),
    DatasetArn: z
      .intersection(
        DatasetArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resouce Name (ARN) of the dataset used to create the ML model being described. ',
          }),
      )
      .exactOptional(),
    Schema: z
      .intersection(
        InlineDataSchemaSchema,
        z
          .any()
          .meta({
            description:
              'A JSON description of the data that is in each time series dataset, including names, column names, and data types. ',
          }),
      )
      .exactOptional(),
    LabelsInputConfiguration: z
      .intersection(
        LabelsInputConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Specifies configuration information about the labels input, including its S3 location. ',
          }),
      )
      .exactOptional(),
    TrainingDataStartTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' Indicates the time reference in the dataset that was used to begin the subset of training data for the ML model. ',
          }),
      )
      .exactOptional(),
    TrainingDataEndTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' Indicates the time reference in the dataset that was used to end the subset of training data for the ML model. ',
          }),
      )
      .exactOptional(),
    EvaluationDataStartTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' Indicates the time reference in the dataset that was used to begin the subset of evaluation data for the ML model. ',
          }),
      )
      .exactOptional(),
    EvaluationDataEndTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' Indicates the time reference in the dataset that was used to end the subset of evaluation data for the ML model. ',
          }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        IamRoleArnSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Resource Name (ARN) of a role with permission to access the data source for the ML model being described. ',
          }),
      )
      .exactOptional(),
    DataPreProcessingConfiguration: z
      .intersection(
        DataPreProcessingConfigurationSchema,
        z
          .any()
          .meta({
            description:
              '<p>The configuration is the <code>TargetSamplingRate</code>, which is the sampling rate of the data after post processing by Amazon Lookout for Equipment. For example, if you provide data that has been collected at a 1 second level and you want the system to resample the data at a 1 minute rate before training, the <code>TargetSamplingRate</code> is 1 minute.</p> <p>When providing a value for the <code>TargetSamplingRate</code>, you must attach the prefix "PT" to the rate you want. The value for a 1 second rate is therefore <i>PT1S</i>, the value for a 15 minute rate is <i>PT15M</i>, and the value for a 1 hour rate is <i>PT1H</i> </p>',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ModelStatusSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the current status of the model being described. Status describes the status of the most recent action of the model. ',
          }),
      )
      .exactOptional(),
    TrainingExecutionStartTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'Indicates the time at which the training of the ML model began. ',
          }),
      )
      .exactOptional(),
    TrainingExecutionEndTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'Indicates the time at which the training of the ML model was completed. ',
          }),
      )
      .exactOptional(),
    FailedReason: z
      .intersection(
        BoundedLengthStringSchema,
        z
          .any()
          .meta({
            description:
              'If the training of the ML model failed, this indicates the reason for that failure. ',
          }),
      )
      .exactOptional(),
    ModelMetrics: z
      .intersection(
        ModelMetricsSchema,
        z
          .any()
          .meta({
            description:
              "The Model Metrics show an aggregated summary of the model's performance within the evaluation time range. This is the JSON content of the metrics created when evaluating the model. ",
          }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the last time the ML model was updated. The type of update is not specified. ',
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'Indicates the time and date at which the ML model was created. ' }),
      )
      .exactOptional(),
    ServerSideKmsKeyId: z
      .intersection(
        KmsKeyArnSchema,
        z
          .any()
          .meta({
            description:
              'Provides the identifier of the KMS key used to encrypt model data by Amazon Lookout for Equipment. ',
          }),
      )
      .exactOptional(),
    OffCondition: z
      .intersection(
        OffConditionSchema,
        z
          .any()
          .meta({
            description:
              'Indicates that the asset associated with this sensor has been shut off. As long as this condition is met, Lookout for Equipment will not use data from this asset for training, evaluation, or inference.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeModelResponse' })

export type DescribeModelResponse = z.infer<typeof DescribeModelResponseSchema>

export const DescribeModelRequestSchema = z
  .object({
    ModelName: z.intersection(
      ModelNameSchema,
      z.any().meta({ description: 'The name of the ML model to be described. ' }),
    ),
  })
  .meta({ ref: 'DescribeModelRequest' })

export type DescribeModelRequest = z.infer<typeof DescribeModelRequestSchema>

export const NextTokenSchema = z
  .string()
  .regex(/\p{ASCII}{0,8192}/u)
  .max(8192)
  .meta({ ref: 'NextToken' })

export type NextToken = z.infer<typeof NextTokenSchema>

export const DataIngestionJobSummarySchema = z
  .object({
    JobId: z
      .intersection(
        IngestionJobIdSchema,
        z.any().meta({ description: 'Indicates the job ID of the data ingestion job. ' }),
      )
      .exactOptional(),
    DatasetName: z
      .intersection(
        DatasetNameSchema,
        z.any().meta({ description: 'The name of the dataset used for the data ingestion job. ' }),
      )
      .exactOptional(),
    DatasetArn: z
      .intersection(
        DatasetArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the dataset used in the data ingestion job. ',
          }),
      )
      .exactOptional(),
    IngestionInputConfiguration: z
      .intersection(
        IngestionInputConfigurationSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies information for the input data for the data inference job, including data Amazon S3 location parameters. ',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        IngestionJobStatusSchema,
        z.any().meta({ description: 'Indicates the status of the data ingestion job. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about a specified data ingestion job, including dataset information, data ingestion configuration, and status. ',
  })
  .meta({ ref: 'DataIngestionJobSummary' })

export type DataIngestionJobSummary = z.infer<typeof DataIngestionJobSummarySchema>

export const DataIngestionJobSummariesSchema = z
  .array(DataIngestionJobSummarySchema)
  .meta({ ref: 'DataIngestionJobSummaries' })

export type DataIngestionJobSummaries = z.infer<typeof DataIngestionJobSummariesSchema>

export const ListDataIngestionJobsResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              ' An opaque pagination token indicating where to continue the listing of data ingestion jobs. ',
          }),
      )
      .exactOptional(),
    DataIngestionJobSummaries: z
      .intersection(
        DataIngestionJobSummariesSchema,
        z
          .any()
          .meta({
            description:
              'Specifies information about the specific data ingestion job, including dataset name and status. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDataIngestionJobsResponse' })

export type ListDataIngestionJobsResponse = z.infer<typeof ListDataIngestionJobsResponseSchema>

export const MaxResultsSchema = z.int().min(1).max(500).meta({ ref: 'MaxResults' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListDataIngestionJobsRequestSchema = z
  .object({
    DatasetName: z
      .intersection(
        DatasetNameSchema,
        z
          .any()
          .meta({ description: 'The name of the dataset being used for the data ingestion job. ' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An opaque pagination token indicating where to continue the listing of data ingestion jobs. ',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({ description: ' Specifies the maximum number of data ingestion jobs to list. ' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        IngestionJobStatusSchema,
        z.any().meta({ description: 'Indicates the status of the data ingestion job. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDataIngestionJobsRequest' })

export type ListDataIngestionJobsRequest = z.infer<typeof ListDataIngestionJobsRequestSchema>

export const DatasetSummarySchema = z
  .object({
    DatasetName: z
      .intersection(DatasetNameSchema, z.any().meta({ description: 'The name of the dataset. ' }))
      .exactOptional(),
    DatasetArn: z
      .intersection(
        DatasetArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the specified dataset. ' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        DatasetStatusSchema,
        z.any().meta({ description: 'Indicates the status of the dataset. ' }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time at which the dataset was created in Amazon Lookout for Equipment. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the specific data set, including name, ARN, and status. ',
  })
  .meta({ ref: 'DatasetSummary' })

export type DatasetSummary = z.infer<typeof DatasetSummarySchema>

export const DatasetSummariesSchema = z
  .array(DatasetSummarySchema)
  .meta({ ref: 'DatasetSummaries' })

export type DatasetSummaries = z.infer<typeof DatasetSummariesSchema>

export const ListDatasetsResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              ' An opaque pagination token indicating where to continue the listing of datasets. ',
          }),
      )
      .exactOptional(),
    DatasetSummaries: z
      .intersection(
        DatasetSummariesSchema,
        z
          .any()
          .meta({
            description:
              'Provides information about the specified dataset, including creation time, dataset ARN, and status. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDatasetsResponse' })

export type ListDatasetsResponse = z.infer<typeof ListDatasetsResponseSchema>

export const ListDatasetsRequestSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              ' An opaque pagination token indicating where to continue the listing of datasets. ',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z.any().meta({ description: ' Specifies the maximum number of datasets to list. ' }),
      )
      .exactOptional(),
    DatasetNameBeginsWith: z
      .intersection(
        DatasetNameSchema,
        z.any().meta({ description: 'The beginning of the name of the datasets to be listed. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDatasetsRequest' })

export type ListDatasetsRequest = z.infer<typeof ListDatasetsRequestSchema>

export const EventDurationInSecondsSchema = z.int().min(0).meta({ ref: 'EventDurationInSeconds' })

export type EventDurationInSeconds = z.infer<typeof EventDurationInSecondsSchema>

export const InferenceEventSummarySchema = z
  .object({
    InferenceSchedulerArn: z
      .intersection(
        InferenceSchedulerArnSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Resource Name (ARN) of the inference scheduler being used for the inference event. ',
          }),
      )
      .exactOptional(),
    InferenceSchedulerName: z
      .intersection(
        InferenceSchedulerNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the inference scheduler being used for the inference events. ',
          }),
      )
      .exactOptional(),
    EventStartTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'Indicates the starting time of an inference event. ' }),
      )
      .exactOptional(),
    EventEndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'Indicates the ending time of an inference event. ' }),
      )
      .exactOptional(),
    Diagnostics: z
      .intersection(
        ModelMetricsSchema,
        z
          .any()
          .meta({
            description:
              ' An array which specifies the names and values of all sensors contributing to an inference event.',
          }),
      )
      .exactOptional(),
    EventDurationInSeconds: z
      .intersection(
        EventDurationInSecondsSchema,
        z.any().meta({ description: ' Indicates the size of an inference event in seconds. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the specific inference event, including start and end time, diagnostics information, event duration and so on.',
  })
  .meta({ ref: 'InferenceEventSummary' })

export type InferenceEventSummary = z.infer<typeof InferenceEventSummarySchema>

export const InferenceEventSummariesSchema = z
  .array(InferenceEventSummarySchema)
  .meta({ ref: 'InferenceEventSummaries' })

export type InferenceEventSummaries = z.infer<typeof InferenceEventSummariesSchema>

export const ListInferenceEventsResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An opaque pagination token indicating where to continue the listing of inference executions. ',
          }),
      )
      .exactOptional(),
    InferenceEventSummaries: z
      .intersection(
        InferenceEventSummariesSchema,
        z
          .any()
          .meta({
            description:
              'Provides an array of information about the individual inference events returned from the <code>ListInferenceEvents</code> operation, including scheduler used, event start time, event end time, diagnostics, and so on. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListInferenceEventsResponse' })

export type ListInferenceEventsResponse = z.infer<typeof ListInferenceEventsResponseSchema>

export const ListInferenceEventsRequestSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An opaque pagination token indicating where to continue the listing of inference events.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z.any().meta({ description: 'Specifies the maximum number of inference events to list. ' }),
      )
      .exactOptional(),
    InferenceSchedulerName: z.intersection(
      InferenceSchedulerIdentifierSchema,
      z
        .any()
        .meta({
          description: 'The name of the inference scheduler for the inference events listed. ',
        }),
    ),
    IntervalStartTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            ' Lookout for Equipment will return all the inference events with an end time equal to or greater than the start time given.',
        }),
    ),
    IntervalEndTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'Returns all the inference events with an end start time equal to or greater than less than the end time given',
        }),
    ),
  })
  .meta({ ref: 'ListInferenceEventsRequest' })

export type ListInferenceEventsRequest = z.infer<typeof ListInferenceEventsRequestSchema>

export const InferenceExecutionStatusSchema = z
  .enum(['IN_PROGRESS', 'SUCCESS', 'FAILED'])
  .meta({ ref: 'InferenceExecutionStatus' })

export type InferenceExecutionStatus = z.infer<typeof InferenceExecutionStatusSchema>

export const InferenceExecutionSummarySchema = z
  .object({
    ModelName: z
      .intersection(
        ModelNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the ML model being used for the inference execution. ',
          }),
      )
      .exactOptional(),
    ModelArn: z
      .intersection(
        ModelArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the ML model used for the inference execution. ',
          }),
      )
      .exactOptional(),
    InferenceSchedulerName: z
      .intersection(
        InferenceSchedulerNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the inference scheduler being used for the inference execution. ',
          }),
      )
      .exactOptional(),
    InferenceSchedulerArn: z
      .intersection(
        InferenceSchedulerArnSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Resource Name (ARN) of the inference scheduler being used for the inference execution. ',
          }),
      )
      .exactOptional(),
    ScheduledStartTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the start time at which the inference scheduler began the specific inference execution. ',
          }),
      )
      .exactOptional(),
    DataStartTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the time reference in the dataset at which the inference execution began. ',
          }),
      )
      .exactOptional(),
    DataEndTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the time reference in the dataset at which the inference execution stopped. ',
          }),
      )
      .exactOptional(),
    DataInputConfiguration: z
      .intersection(
        InferenceInputConfigurationSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies configuration information for the input data for the inference scheduler, including delimiter, format, and dataset location. ',
          }),
      )
      .exactOptional(),
    DataOutputConfiguration: z
      .intersection(
        InferenceOutputConfigurationSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies configuration information for the output results from for the inference execution, including the output Amazon S3 location. ',
          }),
      )
      .exactOptional(),
    CustomerResultObject: z
      .intersection(S3ObjectSchema, z.any().meta({ description: ' ' }))
      .exactOptional(),
    Status: z
      .intersection(
        InferenceExecutionStatusSchema,
        z.any().meta({ description: 'Indicates the status of the inference execution. ' }),
      )
      .exactOptional(),
    FailedReason: z
      .intersection(
        BoundedLengthStringSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies the reason for failure when an inference execution has failed. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the specific inference execution, including input and output data configuration, inference scheduling information, status, and so on. ',
  })
  .meta({ ref: 'InferenceExecutionSummary' })

export type InferenceExecutionSummary = z.infer<typeof InferenceExecutionSummarySchema>

export const InferenceExecutionSummariesSchema = z
  .array(InferenceExecutionSummarySchema)
  .meta({ ref: 'InferenceExecutionSummaries' })

export type InferenceExecutionSummaries = z.infer<typeof InferenceExecutionSummariesSchema>

export const ListInferenceExecutionsResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              ' An opaque pagination token indicating where to continue the listing of inference executions. ',
          }),
      )
      .exactOptional(),
    InferenceExecutionSummaries: z
      .intersection(
        InferenceExecutionSummariesSchema,
        z
          .any()
          .meta({
            description:
              'Provides an array of information about the individual inference executions returned from the <code>ListInferenceExecutions</code> operation, including model used, inference scheduler, data configuration, and so on. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListInferenceExecutionsResponse' })

export type ListInferenceExecutionsResponse = z.infer<typeof ListInferenceExecutionsResponseSchema>

export const ListInferenceExecutionsRequestSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An opaque pagination token indicating where to continue the listing of inference executions.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({ description: 'Specifies the maximum number of inference executions to list. ' }),
      )
      .exactOptional(),
    InferenceSchedulerName: z.intersection(
      InferenceSchedulerIdentifierSchema,
      z
        .any()
        .meta({
          description: 'The name of the inference scheduler for the inference execution listed. ',
        }),
    ),
    DataStartTimeAfter: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time reference in the inferenced dataset after which Amazon Lookout for Equipment started the inference execution. ',
          }),
      )
      .exactOptional(),
    DataEndTimeBefore: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time reference in the inferenced dataset before which Amazon Lookout for Equipment stopped the inference execution. ',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        InferenceExecutionStatusSchema,
        z.any().meta({ description: 'The status of the inference execution. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListInferenceExecutionsRequest' })

export type ListInferenceExecutionsRequest = z.infer<typeof ListInferenceExecutionsRequestSchema>

export const InferenceSchedulerSummarySchema = z
  .object({
    ModelName: z
      .intersection(
        ModelNameSchema,
        z
          .any()
          .meta({ description: 'The name of the ML model used for the inference scheduler. ' }),
      )
      .exactOptional(),
    ModelArn: z
      .intersection(
        ModelArnSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Resource Name (ARN) of the ML model used by the inference scheduler. ',
          }),
      )
      .exactOptional(),
    InferenceSchedulerName: z
      .intersection(
        InferenceSchedulerNameSchema,
        z.any().meta({ description: 'The name of the inference scheduler. ' }),
      )
      .exactOptional(),
    InferenceSchedulerArn: z
      .intersection(
        InferenceSchedulerArnSchema,
        z
          .any()
          .meta({ description: ' The Amazon Resource Name (ARN) of the inference scheduler. ' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        InferenceSchedulerStatusSchema,
        z.any().meta({ description: 'Indicates the status of the inference scheduler. ' }),
      )
      .exactOptional(),
    DataDelayOffsetInMinutes: z
      .intersection(
        DataDelayOffsetInMinutesSchema,
        z
          .any()
          .meta({
            description:
              "A period of time (in minutes) by which inference on the data is delayed after the data starts. For instance, if an offset delay time of five minutes was selected, inference will not begin on the data until the first data measurement after the five minute mark. For example, if five minutes is selected, the inference scheduler will wake up at the configured frequency with the additional five minute delay time to check the customer S3 bucket. The customer can upload data at the same frequency and they don't need to stop and restart the scheduler when uploading new data. ",
          }),
      )
      .exactOptional(),
    DataUploadFrequency: z
      .intersection(
        DataUploadFrequencySchema,
        z
          .any()
          .meta({
            description:
              'How often data is uploaded to the source S3 bucket for the input data. This value is the length of time between data uploads. For instance, if you select 5 minutes, Amazon Lookout for Equipment will upload the real-time data to the source bucket once every 5 minutes. This frequency also determines how often Amazon Lookout for Equipment starts a scheduled inference on your data. In this example, it starts once every 5 minutes. ',
          }),
      )
      .exactOptional(),
    LatestInferenceResult: z
      .intersection(
        LatestInferenceResultSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether the latest execution for the inference scheduler was Anomalous (anomalous events found) or Normal (no anomalous events found).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the specific inference scheduler, including data delay offset, model name and ARN, status, and so on. ',
  })
  .meta({ ref: 'InferenceSchedulerSummary' })

export type InferenceSchedulerSummary = z.infer<typeof InferenceSchedulerSummarySchema>

export const InferenceSchedulerSummariesSchema = z
  .array(InferenceSchedulerSummarySchema)
  .meta({ ref: 'InferenceSchedulerSummaries' })

export type InferenceSchedulerSummaries = z.infer<typeof InferenceSchedulerSummariesSchema>

export const ListInferenceSchedulersResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              ' An opaque pagination token indicating where to continue the listing of inference schedulers. ',
          }),
      )
      .exactOptional(),
    InferenceSchedulerSummaries: z
      .intersection(
        InferenceSchedulerSummariesSchema,
        z
          .any()
          .meta({
            description:
              'Provides information about the specified inference scheduler, including data upload frequency, model name and ARN, and status. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListInferenceSchedulersResponse' })

export type ListInferenceSchedulersResponse = z.infer<typeof ListInferenceSchedulersResponseSchema>

export const ListInferenceSchedulersRequestSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              ' An opaque pagination token indicating where to continue the listing of inference schedulers. ',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({ description: ' Specifies the maximum number of inference schedulers to list. ' }),
      )
      .exactOptional(),
    InferenceSchedulerNameBeginsWith: z
      .intersection(
        InferenceSchedulerIdentifierSchema,
        z
          .any()
          .meta({
            description: 'The beginning of the name of the inference schedulers to be listed. ',
          }),
      )
      .exactOptional(),
    ModelName: z
      .intersection(
        ModelNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the ML model used by the inference scheduler to be listed. ',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        InferenceSchedulerStatusSchema,
        z
          .any()
          .meta({
            description: 'Specifies the current status of the inference schedulers to list.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListInferenceSchedulersRequest' })

export type ListInferenceSchedulersRequest = z.infer<typeof ListInferenceSchedulersRequestSchema>

export const LabelGroupSummarySchema = z
  .object({
    LabelGroupName: z
      .intersection(
        LabelGroupNameSchema,
        z.any().meta({ description: ' The name of the label group. ' }),
      )
      .exactOptional(),
    LabelGroupArn: z
      .intersection(
        LabelGroupArnSchema,
        z.any().meta({ description: ' The ARN of the label group. ' }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The time at which the label group was created. ' }),
      )
      .exactOptional(),
    UpdatedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The time at which the label group was updated. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Contains information about the label group. ' })
  .meta({ ref: 'LabelGroupSummary' })

export type LabelGroupSummary = z.infer<typeof LabelGroupSummarySchema>

export const LabelGroupSummariesSchema = z
  .array(LabelGroupSummarySchema)
  .meta({ ref: 'LabelGroupSummaries' })

export type LabelGroupSummaries = z.infer<typeof LabelGroupSummariesSchema>

export const ListLabelGroupsResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              ' An opaque pagination token indicating where to continue the listing of label groups. ',
          }),
      )
      .exactOptional(),
    LabelGroupSummaries: z
      .intersection(
        LabelGroupSummariesSchema,
        z.any().meta({ description: ' A summary of the label groups. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListLabelGroupsResponse' })

export type ListLabelGroupsResponse = z.infer<typeof ListLabelGroupsResponseSchema>

export const ListLabelGroupsRequestSchema = z
  .object({
    LabelGroupNameBeginsWith: z
      .intersection(
        LabelGroupNameSchema,
        z
          .any()
          .meta({ description: ' The beginning of the name of the label groups to be listed. ' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              ' An opaque pagination token indicating where to continue the listing of label groups. ',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z.any().meta({ description: ' Specifies the maximum number of label groups to list. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListLabelGroupsRequest' })

export type ListLabelGroupsRequest = z.infer<typeof ListLabelGroupsRequestSchema>

export const LabelSummarySchema = z
  .object({
    LabelGroupName: z
      .intersection(
        LabelGroupNameSchema,
        z.any().meta({ description: ' The name of the label group. ' }),
      )
      .exactOptional(),
    LabelId: z
      .intersection(LabelIdSchema, z.any().meta({ description: ' The ID of the label. ' }))
      .exactOptional(),
    LabelGroupArn: z
      .intersection(
        LabelGroupArnSchema,
        z.any().meta({ description: ' The ARN of the label group. ' }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The timestamp indicating the start of the label. ' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The timestamp indicating the end of the label. ' }),
      )
      .exactOptional(),
    Rating: z
      .intersection(
        LabelRatingSchema,
        z.any().meta({ description: ' Indicates whether a labeled event represents an anomaly. ' }),
      )
      .exactOptional(),
    FaultCode: z
      .intersection(
        FaultCodeSchema,
        z
          .any()
          .meta({
            description:
              '<p> Indicates the type of anomaly associated with the label. </p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data.</p>',
          }),
      )
      .exactOptional(),
    Equipment: z
      .intersection(
        EquipmentSchema,
        z
          .any()
          .meta({
            description: ' Indicates that a label pertains to a particular piece of equipment. ',
          }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The time at which the label was created. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Information about the label. ' })
  .meta({ ref: 'LabelSummary' })

export type LabelSummary = z.infer<typeof LabelSummarySchema>

export const LabelSummariesSchema = z.array(LabelSummarySchema).meta({ ref: 'LabelSummaries' })

export type LabelSummaries = z.infer<typeof LabelSummariesSchema>

export const ListLabelsResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              ' An opaque pagination token indicating where to continue the listing of datasets. ',
          }),
      )
      .exactOptional(),
    LabelSummaries: z
      .intersection(
        LabelSummariesSchema,
        z.any().meta({ description: ' A summary of the items in the label group. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListLabelsResponse' })

export type ListLabelsResponse = z.infer<typeof ListLabelsResponseSchema>

export const ListLabelsRequestSchema = z
  .object({
    LabelGroupName: z.intersection(
      LabelGroupNameSchema,
      z.any().meta({ description: ' Retruns the name of the label group. ' }),
    ),
    IntervalStartTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' Returns all the labels with a end time equal to or later than the start time given. ',
          }),
      )
      .exactOptional(),
    IntervalEndTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: ' Returns all labels with a start time earlier than the end time given. ',
          }),
      )
      .exactOptional(),
    FaultCode: z
      .intersection(
        FaultCodeSchema,
        z.any().meta({ description: ' Returns labels with a particular fault code. ' }),
      )
      .exactOptional(),
    Equipment: z
      .intersection(
        EquipmentSchema,
        z
          .any()
          .meta({
            description: ' Lists the labels that pertain to a particular piece of equipment. ',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              ' An opaque pagination token indicating where to continue the listing of label groups. ',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z.any().meta({ description: ' Specifies the maximum number of labels to list. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListLabelsRequest' })

export type ListLabelsRequest = z.infer<typeof ListLabelsRequestSchema>

export const ModelSummarySchema = z
  .object({
    ModelName: z
      .intersection(ModelNameSchema, z.any().meta({ description: 'The name of the ML model. ' }))
      .exactOptional(),
    ModelArn: z
      .intersection(
        ModelArnSchema,
        z.any().meta({ description: ' The Amazon Resource Name (ARN) of the ML model. ' }),
      )
      .exactOptional(),
    DatasetName: z
      .intersection(
        DatasetNameSchema,
        z.any().meta({ description: 'The name of the dataset being used for the ML model. ' }),
      )
      .exactOptional(),
    DatasetArn: z
      .intersection(
        DatasetArnSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Resource Name (ARN) of the dataset used to create the model. ',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ModelStatusSchema,
        z.any().meta({ description: 'Indicates the status of the ML model. ' }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which the specific model was created. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the specified ML model, including dataset and model names and ARNs, as well as status. ',
  })
  .meta({ ref: 'ModelSummary' })

export type ModelSummary = z.infer<typeof ModelSummarySchema>

export const ModelSummariesSchema = z.array(ModelSummarySchema).meta({ ref: 'ModelSummaries' })

export type ModelSummaries = z.infer<typeof ModelSummariesSchema>

export const ListModelsResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              ' An opaque pagination token indicating where to continue the listing of ML models. ',
          }),
      )
      .exactOptional(),
    ModelSummaries: z
      .intersection(
        ModelSummariesSchema,
        z
          .any()
          .meta({
            description:
              'Provides information on the specified model, including created time, model and dataset ARNs, and status. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListModelsResponse' })

export type ListModelsResponse = z.infer<typeof ListModelsResponseSchema>

export const ListModelsRequestSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              ' An opaque pagination token indicating where to continue the listing of ML models. ',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z.any().meta({ description: ' Specifies the maximum number of ML models to list. ' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ModelStatusSchema,
        z.any().meta({ description: 'The status of the ML model. ' }),
      )
      .exactOptional(),
    ModelNameBeginsWith: z
      .intersection(
        ModelNameSchema,
        z.any().meta({ description: 'The beginning of the name of the ML models being listed. ' }),
      )
      .exactOptional(),
    DatasetNameBeginsWith: z
      .intersection(
        DatasetNameSchema,
        z
          .any()
          .meta({
            description: 'The beginning of the name of the dataset of the ML models to be listed. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListModelsRequest' })

export type ListModelsRequest = z.infer<typeof ListModelsRequestSchema>

export const ComponentNameSchema = z
  .string()
  .regex(/^[0-9a-zA-Z._\-]{1,200}$/)
  .min(1)
  .max(200)
  .meta({ ref: 'ComponentName' })

export type ComponentName = z.infer<typeof ComponentNameSchema>

export const SensorNameSchema = z
  .string()
  .regex(/^[0-9a-zA-Z:#$.\-_]{1,200}$/)
  .min(1)
  .max(200)
  .meta({ ref: 'SensorName' })

export type SensorName = z.infer<typeof SensorNameSchema>

export const BooleanSchema = z.boolean().meta({ ref: 'Boolean' })

export type Boolean = z.infer<typeof BooleanSchema>

export const FloatSchema = z.float32().meta({ ref: 'Float' })

export type Float = z.infer<typeof FloatSchema>

export const CountPercentSchema = z
  .object({
    Count: z.intersection(
      IntegerSchema,
      z.any().meta({ description: ' Indicates the count of occurences of the given statistic. ' }),
    ),
    Percentage: z.intersection(
      FloatSchema,
      z
        .any()
        .meta({ description: ' Indicates the percentage of occurances of the given statistic. ' }),
    ),
  })
  .meta({ description: ' Entity that comprises information of count and percentage. ' })
  .meta({ ref: 'CountPercent' })

export type CountPercent = z.infer<typeof CountPercentSchema>

export const StatisticalIssueStatusSchema = z
  .enum(['POTENTIAL_ISSUE_DETECTED', 'NO_ISSUE_DETECTED'])
  .meta({ ref: 'StatisticalIssueStatus' })

export type StatisticalIssueStatus = z.infer<typeof StatisticalIssueStatusSchema>

export const CategoricalValuesSchema = z
  .object({
    Status: z.intersection(
      StatisticalIssueStatusSchema,
      z
        .any()
        .meta({
          description:
            ' Indicates whether there is a potential data issue related to categorical values. ',
        }),
    ),
    NumberOfCategory: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: ' Indicates the number of categories in the data. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Entity that comprises information on categorical values in data. ' })
  .meta({ ref: 'CategoricalValues' })

export type CategoricalValues = z.infer<typeof CategoricalValuesSchema>

export const MultipleOperatingModesSchema = z
  .object({
    Status: z.intersection(
      StatisticalIssueStatusSchema,
      z
        .any()
        .meta({
          description:
            ' Indicates whether there is a potential data issue related to having multiple operating modes. ',
        }),
    ),
  })
  .meta({ description: ' Entity that comprises information on operating modes in data. ' })
  .meta({ ref: 'MultipleOperatingModes' })

export type MultipleOperatingModes = z.infer<typeof MultipleOperatingModesSchema>

export const LargeTimestampGapsSchema = z
  .object({
    Status: z.intersection(
      StatisticalIssueStatusSchema,
      z
        .any()
        .meta({
          description:
            ' Indicates whether there is a potential data issue related to large gaps in timestamps. ',
        }),
    ),
    NumberOfLargeTimestampGaps: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: ' Indicates the number of large timestamp gaps, if there are any. ',
          }),
      )
      .exactOptional(),
    MaxTimestampGapInDays: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: ' Indicates the size of the largest timestamp gap, in days. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Entity that comprises information on large gaps between consecutive timestamps in data. ',
  })
  .meta({ ref: 'LargeTimestampGaps' })

export type LargeTimestampGaps = z.infer<typeof LargeTimestampGapsSchema>

export const MonotonicitySchema = z
  .enum(['DECREASING', 'INCREASING', 'STATIC'])
  .meta({ ref: 'Monotonicity' })

export type Monotonicity = z.infer<typeof MonotonicitySchema>

export const MonotonicValuesSchema = z
  .object({
    Status: z.intersection(
      StatisticalIssueStatusSchema,
      z
        .any()
        .meta({
          description:
            ' Indicates whether there is a potential data issue related to having monotonic values. ',
        }),
    ),
    Monotonicity: z
      .intersection(
        MonotonicitySchema,
        z
          .any()
          .meta({
            description:
              ' Indicates the monotonicity of values. Can be INCREASING, DECREASING, or STATIC. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Entity that comprises information on monotonic values in the data. ' })
  .meta({ ref: 'MonotonicValues' })

export type MonotonicValues = z.infer<typeof MonotonicValuesSchema>

export const SensorStatisticsSummarySchema = z
  .object({
    ComponentName: z
      .intersection(
        ComponentNameSchema,
        z
          .any()
          .meta({
            description:
              ' Name of the component to which the particular sensor belongs for which the statistics belong to. ',
          }),
      )
      .exactOptional(),
    SensorName: z
      .intersection(
        SensorNameSchema,
        z.any().meta({ description: ' Name of the sensor that the statistics belong to. ' }),
      )
      .exactOptional(),
    DataExists: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              ' Parameter that indicates whether data exists for the sensor that the statistics belong to. ',
          }),
      )
      .exactOptional(),
    MissingValues: z
      .intersection(
        CountPercentSchema,
        z
          .any()
          .meta({
            description:
              ' Parameter that describes the total number of, and percentage of, values that are missing for the sensor that the statistics belong to. ',
          }),
      )
      .exactOptional(),
    InvalidValues: z
      .intersection(
        CountPercentSchema,
        z
          .any()
          .meta({
            description:
              ' Parameter that describes the total number of, and percentage of, values that are invalid for the sensor that the statistics belong to. ',
          }),
      )
      .exactOptional(),
    InvalidDateEntries: z
      .intersection(
        CountPercentSchema,
        z
          .any()
          .meta({
            description:
              ' Parameter that describes the total number of invalid date entries associated with the sensor that the statistics belong to. ',
          }),
      )
      .exactOptional(),
    DuplicateTimestamps: z
      .intersection(
        CountPercentSchema,
        z
          .any()
          .meta({
            description:
              ' Parameter that describes the total number of duplicate timestamp records associated with the sensor that the statistics belong to. ',
          }),
      )
      .exactOptional(),
    CategoricalValues: z
      .intersection(
        CategoricalValuesSchema,
        z
          .any()
          .meta({
            description:
              ' Parameter that describes potential risk about whether data associated with the sensor is categorical. ',
          }),
      )
      .exactOptional(),
    MultipleOperatingModes: z
      .intersection(
        MultipleOperatingModesSchema,
        z
          .any()
          .meta({
            description:
              ' Parameter that describes potential risk about whether data associated with the sensor has more than one operating mode. ',
          }),
      )
      .exactOptional(),
    LargeTimestampGaps: z
      .intersection(
        LargeTimestampGapsSchema,
        z
          .any()
          .meta({
            description:
              ' Parameter that describes potential risk about whether data associated with the sensor contains one or more large gaps between consecutive timestamps. ',
          }),
      )
      .exactOptional(),
    MonotonicValues: z
      .intersection(
        MonotonicValuesSchema,
        z
          .any()
          .meta({
            description:
              ' Parameter that describes potential risk about whether data associated with the sensor is mostly monotonic. ',
          }),
      )
      .exactOptional(),
    DataStartTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' Indicates the time reference to indicate the beginning of valid data associated with the sensor that the statistics belong to. ',
          }),
      )
      .exactOptional(),
    DataEndTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' Indicates the time reference to indicate the end of valid data associated with the sensor that the statistics belong to. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Summary of ingestion statistics like whether data exists, number of missing values, number of invalid values and so on related to the particular sensor. ',
  })
  .meta({ ref: 'SensorStatisticsSummary' })

export type SensorStatisticsSummary = z.infer<typeof SensorStatisticsSummarySchema>

export const SensorStatisticsSummariesSchema = z
  .array(SensorStatisticsSummarySchema)
  .meta({ ref: 'SensorStatisticsSummaries' })

export type SensorStatisticsSummaries = z.infer<typeof SensorStatisticsSummariesSchema>

export const ListSensorStatisticsResponseSchema = z
  .object({
    SensorStatisticsSummaries: z
      .intersection(
        SensorStatisticsSummariesSchema,
        z
          .any()
          .meta({
            description:
              'Provides ingestion-based statistics regarding the specified sensor with respect to various validation types, such as whether data exists, the number and percentage of missing values, and the number and percentage of duplicate timestamps. ',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An opaque pagination token indicating where to continue the listing of sensor statistics. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListSensorStatisticsResponse' })

export type ListSensorStatisticsResponse = z.infer<typeof ListSensorStatisticsResponseSchema>

export const ListSensorStatisticsRequestSchema = z
  .object({
    DatasetName: z.intersection(
      DatasetNameSchema,
      z
        .any()
        .meta({
          description: ' The name of the dataset associated with the list of Sensor Statistics. ',
        }),
    ),
    IngestionJobId: z
      .intersection(
        IngestionJobIdSchema,
        z
          .any()
          .meta({
            description:
              ' The ingestion job id associated with the list of Sensor Statistics. To get sensor statistics for a particular ingestion job id, both dataset name and ingestion job id must be submitted as inputs. ',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the maximum number of sensors for which to retrieve statistics. ',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An opaque pagination token indicating where to continue the listing of sensor statistics. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListSensorStatisticsRequest' })

export type ListSensorStatisticsRequest = z.infer<typeof ListSensorStatisticsRequestSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: ' Any tags associated with the resource. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceArnSchema = z
  .string()
  .min(1)
  .max(1011)
  .meta({ ref: 'AmazonResourceArn' })

export type AmazonResourceArn = z.infer<typeof AmazonResourceArnSchema>

export const ListTagsForResourceRequestSchema = z
  .object({
    ResourceArn: z.intersection(
      AmazonResourceArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the resource (such as the dataset or model) that is the focus of the <code>ListTagsForResource</code> operation. ',
        }),
    ),
  })
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const StartDataIngestionJobResponseSchema = z
  .object({
    JobId: z
      .intersection(
        IngestionJobIdSchema,
        z.any().meta({ description: 'Indicates the job ID of the data ingestion job. ' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        IngestionJobStatusSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the status of the <code>StartDataIngestionJob</code> operation. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartDataIngestionJobResponse' })

export type StartDataIngestionJobResponse = z.infer<typeof StartDataIngestionJobResponseSchema>

export const StartDataIngestionJobRequestSchema = z
  .object({
    DatasetName: z.intersection(
      DatasetIdentifierSchema,
      z
        .any()
        .meta({ description: 'The name of the dataset being used by the data ingestion job. ' }),
    ),
    IngestionInputConfiguration: z.intersection(
      IngestionInputConfigurationSchema,
      z
        .any()
        .meta({
          description:
            ' Specifies information for the input data for the data ingestion job, including dataset S3 location. ',
        }),
    ),
    RoleArn: z.intersection(
      IamRoleArnSchema,
      z
        .any()
        .meta({
          description:
            ' The Amazon Resource Name (ARN) of a role with permission to access the data source for the data ingestion job. ',
        }),
    ),
    ClientToken: z.intersection(
      IdempotenceTokenSchema,
      z
        .any()
        .meta({
          description:
            ' A unique identifier for the request. If you do not set the client request token, Amazon Lookout for Equipment generates one. ',
        }),
    ),
  })
  .meta({ ref: 'StartDataIngestionJobRequest' })

export type StartDataIngestionJobRequest = z.infer<typeof StartDataIngestionJobRequestSchema>

export const StartInferenceSchedulerResponseSchema = z
  .object({
    ModelArn: z
      .intersection(
        ModelArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the ML model being used by the inference scheduler. ',
          }),
      )
      .exactOptional(),
    ModelName: z
      .intersection(
        ModelNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the ML model being used by the inference scheduler. ',
          }),
      )
      .exactOptional(),
    InferenceSchedulerName: z
      .intersection(
        InferenceSchedulerNameSchema,
        z.any().meta({ description: 'The name of the inference scheduler being started. ' }),
      )
      .exactOptional(),
    InferenceSchedulerArn: z
      .intersection(
        InferenceSchedulerArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the inference scheduler being started. ',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        InferenceSchedulerStatusSchema,
        z.any().meta({ description: 'Indicates the status of the inference scheduler. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartInferenceSchedulerResponse' })

export type StartInferenceSchedulerResponse = z.infer<typeof StartInferenceSchedulerResponseSchema>

export const StartInferenceSchedulerRequestSchema = z
  .object({
    InferenceSchedulerName: z.intersection(
      InferenceSchedulerIdentifierSchema,
      z.any().meta({ description: 'The name of the inference scheduler to be started. ' }),
    ),
  })
  .meta({ ref: 'StartInferenceSchedulerRequest' })

export type StartInferenceSchedulerRequest = z.infer<typeof StartInferenceSchedulerRequestSchema>

export const StopInferenceSchedulerResponseSchema = z
  .object({
    ModelArn: z
      .intersection(
        ModelArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the ML model used by the inference scheduler being stopped. ',
          }),
      )
      .exactOptional(),
    ModelName: z
      .intersection(
        ModelNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the ML model used by the inference scheduler being stopped. ',
          }),
      )
      .exactOptional(),
    InferenceSchedulerName: z
      .intersection(
        InferenceSchedulerNameSchema,
        z.any().meta({ description: 'The name of the inference scheduler being stopped. ' }),
      )
      .exactOptional(),
    InferenceSchedulerArn: z
      .intersection(
        InferenceSchedulerArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the inference schedule being stopped. ',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        InferenceSchedulerStatusSchema,
        z.any().meta({ description: 'Indicates the status of the inference scheduler. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StopInferenceSchedulerResponse' })

export type StopInferenceSchedulerResponse = z.infer<typeof StopInferenceSchedulerResponseSchema>

export const StopInferenceSchedulerRequestSchema = z
  .object({
    InferenceSchedulerName: z.intersection(
      InferenceSchedulerIdentifierSchema,
      z.any().meta({ description: 'The name of the inference scheduler to be stopped. ' }),
    ),
  })
  .meta({ ref: 'StopInferenceSchedulerRequest' })

export type StopInferenceSchedulerRequest = z.infer<typeof StopInferenceSchedulerRequestSchema>

export const TagResourceResponseSchema = z.object({}).meta({ ref: 'TagResourceResponse' })

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z
  .object({
    ResourceArn: z.intersection(
      AmazonResourceArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the specific resource to which the tag should be associated. ',
        }),
    ),
    Tags: z.intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'The tag or tags to be associated with a specific resource. Both the tag key and value are specified. ',
        }),
    ),
  })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({}).meta({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(200).meta({ ref: 'TagKeyList' })

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z
  .object({
    ResourceArn: z.intersection(
      AmazonResourceArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the resource to which the tag is currently associated. ',
        }),
    ),
    TagKeys: z.intersection(
      TagKeyListSchema,
      z
        .any()
        .meta({
          description: 'Specifies the key of the tag to be removed from a specified resource. ',
        }),
    ),
  })
  .meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateInferenceSchedulerRequestSchema = z
  .object({
    InferenceSchedulerName: z.intersection(
      InferenceSchedulerIdentifierSchema,
      z.any().meta({ description: 'The name of the inference scheduler to be updated. ' }),
    ),
    DataDelayOffsetInMinutes: z
      .intersection(
        DataDelayOffsetInMinutesSchema,
        z
          .any()
          .meta({
            description:
              " A period of time (in minutes) by which inference on the data is delayed after the data starts. For instance, if you select an offset delay time of five minutes, inference will not begin on the data until the first data measurement after the five minute mark. For example, if five minutes is selected, the inference scheduler will wake up at the configured frequency with the additional five minute delay time to check the customer S3 bucket. The customer can upload data at the same frequency and they don't need to stop and restart the scheduler when uploading new data.",
          }),
      )
      .exactOptional(),
    DataUploadFrequency: z
      .intersection(
        DataUploadFrequencySchema,
        z
          .any()
          .meta({
            description:
              'How often data is uploaded to the source S3 bucket for the input data. The value chosen is the length of time between data uploads. For instance, if you select 5 minutes, Amazon Lookout for Equipment will upload the real-time data to the source bucket once every 5 minutes. This frequency also determines how often Amazon Lookout for Equipment starts a scheduled inference on your data. In this example, it starts once every 5 minutes. ',
          }),
      )
      .exactOptional(),
    DataInputConfiguration: z
      .intersection(
        InferenceInputConfigurationSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies information for the input data for the inference scheduler, including delimiter, format, and dataset location. ',
          }),
      )
      .exactOptional(),
    DataOutputConfiguration: z
      .intersection(
        InferenceOutputConfigurationSchema,
        z
          .any()
          .meta({
            description:
              ' Specifies information for the output results from the inference scheduler, including the output S3 location. ',
          }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        IamRoleArnSchema,
        z
          .any()
          .meta({
            description:
              ' The Amazon Resource Name (ARN) of a role with permission to access the data source for the inference scheduler. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateInferenceSchedulerRequest' })

export type UpdateInferenceSchedulerRequest = z.infer<typeof UpdateInferenceSchedulerRequestSchema>

export const UpdateLabelGroupRequestSchema = z
  .object({
    LabelGroupName: z.intersection(
      LabelGroupNameSchema,
      z.any().meta({ description: ' The name of the label group to be updated. ' }),
    ),
    FaultCodes: z
      .intersection(
        FaultCodesSchema,
        z
          .any()
          .meta({
            description:
              '<p> Updates the code indicating the type of anomaly associated with the label. </p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateLabelGroupRequest' })

export type UpdateLabelGroupRequest = z.infer<typeof UpdateLabelGroupRequestSchema>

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
