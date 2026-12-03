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

export const DatasetNameSchema = Type.String({
  ref: 'DatasetName',
  pattern: '^[0-9a-zA-Z_-]{1,200}$',
  minLength: 1,
  maxLength: 200,
})

export type DatasetName = Static<typeof DatasetNameSchema>

export const DatasetArnSchema = Type.String({
  ref: 'DatasetArn',
  pattern: 'arn:aws(-[^:]+)?:lookoutequipment:[a-zA-Z0-9\\-]*:[0-9]{12}:dataset\\/.+',
  minLength: 20,
  maxLength: 2048,
})

export type DatasetArn = Static<typeof DatasetArnSchema>

export const DatasetStatusSchema = Type.Union(
  [Type.Literal('CREATED'), Type.Literal('INGESTION_IN_PROGRESS'), Type.Literal('ACTIVE')],
  { ref: 'DatasetStatus' },
)

export type DatasetStatus = Static<typeof DatasetStatusSchema>

export const CreateDatasetResponseSchema = Type.Object(
  {
    DatasetName: Type.Optional(
      Type.Intersect([
        DatasetNameSchema,
        Type.Any({ description: 'The name of the dataset being created. ' }),
      ]),
    ),
    DatasetArn: Type.Optional(
      Type.Intersect([
        DatasetArnSchema,
        Type.Any({ description: ' The Amazon Resource Name (ARN) of the dataset being created. ' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        DatasetStatusSchema,
        Type.Any({
          description: 'Indicates the status of the <code>CreateDataset</code> operation. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateDatasetResponse' },
)

export type CreateDatasetResponse = Static<typeof CreateDatasetResponseSchema>

export const InlineDataSchemaSchema = Type.String({
  ref: 'InlineDataSchema',
  minLength: 1,
  maxLength: 1000000,
})

export type InlineDataSchema = Static<typeof InlineDataSchemaSchema>

export const DatasetSchemaSchema = Type.Object(
  {
    InlineDataSchema: Type.Optional(
      Type.Intersect([InlineDataSchemaSchema, Type.Any({ description: ' ' })]),
    ),
  },
  {
    ref: 'DatasetSchema',
    description: 'Provides information about the data schema used with the given dataset. ',
  },
)

export type DatasetSchema = Static<typeof DatasetSchemaSchema>

export const NameOrArnSchema = Type.String({
  ref: 'NameOrArn',
  pattern: '^[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,2048}$',
  minLength: 1,
  maxLength: 2048,
})

export type NameOrArn = Static<typeof NameOrArnSchema>

export const IdempotenceTokenSchema = Type.String({
  ref: 'IdempotenceToken',
  pattern: '\\p{ASCII}{1,256}',
  minLength: 1,
  maxLength: 256,
})

export type IdempotenceToken = Static<typeof IdempotenceTokenSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '[\\s\\w+-=\\.:/@]*',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({ description: 'The key for the specified tag. ' }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({ description: 'The value for the specified tag. ' }),
    ]),
  },
  {
    ref: 'Tag',
    description: 'A tag is a key-value pair that can be added to a resource as metadata. ',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 0, maxItems: 200 })

export type TagList = Static<typeof TagListSchema>

export const CreateDatasetRequestSchema = Type.Object(
  {
    DatasetName: Type.Intersect([
      DatasetNameSchema,
      Type.Any({ description: 'The name of the dataset being created. ' }),
    ]),
    DatasetSchema: Type.Optional(
      Type.Intersect([
        DatasetSchemaSchema,
        Type.Any({
          description:
            'A JSON description of the data that is in each time series dataset, including names, column names, and data types. ',
        }),
      ]),
    ),
    ServerSideKmsKeyId: Type.Optional(
      Type.Intersect([
        NameOrArnSchema,
        Type.Any({
          description:
            'Provides the identifier of the KMS key used to encrypt dataset data by Amazon Lookout for Equipment. ',
        }),
      ]),
    ),
    ClientToken: Type.Intersect([
      IdempotenceTokenSchema,
      Type.Any({
        description:
          ' A unique identifier for the request. If you do not set the client request token, Amazon Lookout for Equipment generates one. ',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description: 'Any tags associated with the ingested data described in the dataset. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateDatasetRequest' },
)

export type CreateDatasetRequest = Static<typeof CreateDatasetRequestSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const InferenceSchedulerArnSchema = Type.String({
  ref: 'InferenceSchedulerArn',
  pattern: 'arn:aws(-[^:]+)?:lookoutequipment:[a-zA-Z0-9\\-]*:[0-9]{12}:inference-scheduler\\/.+',
  minLength: 20,
  maxLength: 2048,
})

export type InferenceSchedulerArn = Static<typeof InferenceSchedulerArnSchema>

export const InferenceSchedulerNameSchema = Type.String({
  ref: 'InferenceSchedulerName',
  pattern: '^[0-9a-zA-Z_-]{1,200}$',
  minLength: 1,
  maxLength: 200,
})

export type InferenceSchedulerName = Static<typeof InferenceSchedulerNameSchema>

export const InferenceSchedulerStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('RUNNING'),
    Type.Literal('STOPPING'),
    Type.Literal('STOPPED'),
  ],
  { ref: 'InferenceSchedulerStatus' },
)

export type InferenceSchedulerStatus = Static<typeof InferenceSchedulerStatusSchema>

export const CreateInferenceSchedulerResponseSchema = Type.Object(
  {
    InferenceSchedulerArn: Type.Optional(
      Type.Intersect([
        InferenceSchedulerArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the inference scheduler being created. ',
        }),
      ]),
    ),
    InferenceSchedulerName: Type.Optional(
      Type.Intersect([
        InferenceSchedulerNameSchema,
        Type.Any({ description: 'The name of inference scheduler being created. ' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        InferenceSchedulerStatusSchema,
        Type.Any({
          description:
            'Indicates the status of the <code>CreateInferenceScheduler</code> operation. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateInferenceSchedulerResponse' },
)

export type CreateInferenceSchedulerResponse = Static<typeof CreateInferenceSchedulerResponseSchema>

export const ModelNameSchema = Type.String({
  ref: 'ModelName',
  pattern: '^[0-9a-zA-Z_-]{1,200}$',
  minLength: 1,
  maxLength: 200,
})

export type ModelName = Static<typeof ModelNameSchema>

export const DataDelayOffsetInMinutesSchema = Type.Integer({
  ref: 'DataDelayOffsetInMinutes',
  minimum: 0,
  maximum: 60,
})

export type DataDelayOffsetInMinutes = Static<typeof DataDelayOffsetInMinutesSchema>

export const DataUploadFrequencySchema = Type.Union(
  [
    Type.Literal('PT5M'),
    Type.Literal('PT10M'),
    Type.Literal('PT15M'),
    Type.Literal('PT30M'),
    Type.Literal('PT1H'),
  ],
  { ref: 'DataUploadFrequency' },
)

export type DataUploadFrequency = Static<typeof DataUploadFrequencySchema>

export const S3BucketSchema = Type.String({
  ref: 'S3Bucket',
  pattern: '^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$',
  minLength: 3,
  maxLength: 63,
})

export type S3Bucket = Static<typeof S3BucketSchema>

export const S3PrefixSchema = Type.String({
  ref: 'S3Prefix',
  pattern: '(^$)|([\\u0009\\u000A\\u000D\\u0020-\\u00FF]{1,1023}/$)',
  minLength: 0,
  maxLength: 1024,
})

export type S3Prefix = Static<typeof S3PrefixSchema>

export const InferenceS3InputConfigurationSchema = Type.Object(
  {
    Bucket: Type.Intersect([
      S3BucketSchema,
      Type.Any({ description: 'The bucket containing the input dataset for the inference. ' }),
    ]),
    Prefix: Type.Optional(
      Type.Intersect([
        S3PrefixSchema,
        Type.Any({
          description: 'The prefix for the S3 bucket used for the input data for the inference. ',
        }),
      ]),
    ),
  },
  {
    ref: 'InferenceS3InputConfiguration',
    description:
      ' Specifies configuration information for the input data for the inference, including input data S3 location. ',
  },
)

export type InferenceS3InputConfiguration = Static<typeof InferenceS3InputConfigurationSchema>

export const TimeZoneOffsetSchema = Type.String({
  ref: 'TimeZoneOffset',
  pattern: '^(\\+|\\-)[0-9]{2}\\:[0-9]{2}$',
})

export type TimeZoneOffset = Static<typeof TimeZoneOffsetSchema>

export const FileNameTimestampFormatSchema = Type.String({
  ref: 'FileNameTimestampFormat',
  pattern: '^EPOCH|yyyy-MM-dd-HH-mm-ss|yyyyMMddHHmmss$',
})

export type FileNameTimestampFormat = Static<typeof FileNameTimestampFormatSchema>

export const ComponentTimestampDelimiterSchema = Type.String({
  ref: 'ComponentTimestampDelimiter',
  pattern: '^(\\-|\\_|\\s)?$',
  minLength: 0,
  maxLength: 1,
})

export type ComponentTimestampDelimiter = Static<typeof ComponentTimestampDelimiterSchema>

export const InferenceInputNameConfigurationSchema = Type.Object(
  {
    TimestampFormat: Type.Optional(
      Type.Intersect([
        FileNameTimestampFormatSchema,
        Type.Any({
          description:
            'The format of the timestamp, whether Epoch time, or standard, with or without hyphens (-). ',
        }),
      ]),
    ),
    ComponentTimestampDelimiter: Type.Optional(
      Type.Intersect([
        ComponentTimestampDelimiterSchema,
        Type.Any({
          description: 'Indicates the delimiter character used between items in the data. ',
        }),
      ]),
    ),
  },
  {
    ref: 'InferenceInputNameConfiguration',
    description:
      'Specifies configuration information for the input data for the inference, including timestamp format and delimiter. ',
  },
)

export type InferenceInputNameConfiguration = Static<typeof InferenceInputNameConfigurationSchema>

export const InferenceInputConfigurationSchema = Type.Object(
  {
    S3InputConfiguration: Type.Optional(
      Type.Intersect([
        InferenceS3InputConfigurationSchema,
        Type.Any({
          description:
            ' Specifies configuration information for the input data for the inference, including Amazon S3 location of input data.',
        }),
      ]),
    ),
    InputTimeZoneOffset: Type.Optional(
      Type.Intersect([
        TimeZoneOffsetSchema,
        Type.Any({
          description:
            'Indicates the difference between your time zone and Coordinated Universal Time (UTC).',
        }),
      ]),
    ),
    InferenceInputNameConfiguration: Type.Optional(
      Type.Intersect([
        InferenceInputNameConfigurationSchema,
        Type.Any({
          description:
            'Specifies configuration information for the input data for the inference, including timestamp format and delimiter. ',
        }),
      ]),
    ),
  },
  {
    ref: 'InferenceInputConfiguration',
    description:
      'Specifies configuration information for the input data for the inference, including Amazon S3 location of input data.. ',
  },
)

export type InferenceInputConfiguration = Static<typeof InferenceInputConfigurationSchema>

export const InferenceS3OutputConfigurationSchema = Type.Object(
  {
    Bucket: Type.Intersect([
      S3BucketSchema,
      Type.Any({ description: ' The bucket containing the output results from the inference ' }),
    ]),
    Prefix: Type.Optional(
      Type.Intersect([
        S3PrefixSchema,
        Type.Any({
          description:
            ' The prefix for the S3 bucket used for the output results from the inference. ',
        }),
      ]),
    ),
  },
  {
    ref: 'InferenceS3OutputConfiguration',
    description:
      ' Specifies configuration information for the output results from the inference, including output S3 location. ',
  },
)

export type InferenceS3OutputConfiguration = Static<typeof InferenceS3OutputConfigurationSchema>

export const InferenceOutputConfigurationSchema = Type.Object(
  {
    S3OutputConfiguration: Type.Intersect([
      InferenceS3OutputConfigurationSchema,
      Type.Any({
        description:
          ' Specifies configuration information for the output results from for the inference, output S3 location. ',
      }),
    ]),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        NameOrArnSchema,
        Type.Any({
          description: 'The ID number for the AWS KMS key used to encrypt the inference output. ',
        }),
      ]),
    ),
  },
  {
    ref: 'InferenceOutputConfiguration',
    description:
      ' Specifies configuration information for the output results from for the inference, including KMS key ID and output S3 location. ',
  },
)

export type InferenceOutputConfiguration = Static<typeof InferenceOutputConfigurationSchema>

export const IamRoleArnSchema = Type.String({
  ref: 'IamRoleArn',
  pattern: 'arn:aws(-[^:]+)?:iam::[0-9]{12}:role/.+',
  minLength: 20,
  maxLength: 2048,
})

export type IamRoleArn = Static<typeof IamRoleArnSchema>

export const CreateInferenceSchedulerRequestSchema = Type.Object(
  {
    ModelName: Type.Intersect([
      ModelNameSchema,
      Type.Any({
        description:
          'The name of the previously trained ML model being used to create the inference scheduler. ',
      }),
    ]),
    InferenceSchedulerName: Type.Intersect([
      InferenceSchedulerNameSchema,
      Type.Any({ description: 'The name of the inference scheduler being created. ' }),
    ]),
    DataDelayOffsetInMinutes: Type.Optional(
      Type.Intersect([
        DataDelayOffsetInMinutesSchema,
        Type.Any({
          description:
            '<p>The interval (in minutes) of planned delay at the start of each inference segment. For example, if inference is set to run every ten minutes, the delay is set to five minutes and the time is 09:08. The inference scheduler will wake up at the configured interval (which, without a delay configured, would be 09:10) plus the additional five minute delay time (so 09:15) to check your Amazon S3 bucket. The delay provides a buffer for you to upload data at the same frequency, so that you don\'t have to stop and restart the scheduler when uploading new data.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lookout-for-equipment/latest/ug/understanding-inference-process.html">Understanding the inference process</a>.</p>',
        }),
      ]),
    ),
    DataUploadFrequency: Type.Intersect([
      DataUploadFrequencySchema,
      Type.Any({
        description:
          '<p> How often data is uploaded to the source Amazon S3 bucket for the input data. The value chosen is the length of time between data uploads. For instance, if you select 5 minutes, Amazon Lookout for Equipment will upload the real-time data to the source bucket once every 5 minutes. This frequency also determines how often Amazon Lookout for Equipment runs inference on your data.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lookout-for-equipment/latest/ug/understanding-inference-process.html">Understanding the inference process</a>.</p>',
      }),
    ]),
    DataInputConfiguration: Type.Intersect([
      InferenceInputConfigurationSchema,
      Type.Any({
        description:
          'Specifies configuration information for the input data for the inference scheduler, including delimiter, format, and dataset location. ',
      }),
    ]),
    DataOutputConfiguration: Type.Intersect([
      InferenceOutputConfigurationSchema,
      Type.Any({
        description:
          'Specifies configuration information for the output results for the inference scheduler, including the S3 location for the output. ',
      }),
    ]),
    RoleArn: Type.Intersect([
      IamRoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of a role with permission to access the data source being used for the inference. ',
      }),
    ]),
    ServerSideKmsKeyId: Type.Optional(
      Type.Intersect([
        NameOrArnSchema,
        Type.Any({
          description:
            'Provides the identifier of the KMS key used to encrypt inference scheduler data by Amazon Lookout for Equipment. ',
        }),
      ]),
    ),
    ClientToken: Type.Intersect([
      IdempotenceTokenSchema,
      Type.Any({
        description:
          ' A unique identifier for the request. If you do not set the client request token, Amazon Lookout for Equipment generates one. ',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'Any tags associated with the inference scheduler. ' }),
      ]),
    ),
  },
  { ref: 'CreateInferenceSchedulerRequest' },
)

export type CreateInferenceSchedulerRequest = Static<typeof CreateInferenceSchedulerRequestSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const LabelIdSchema = Type.String({
  ref: 'LabelId',
  pattern: '[A-Fa-f0-9]{0,32}',
  maxLength: 32,
})

export type LabelId = Static<typeof LabelIdSchema>

export const CreateLabelResponseSchema = Type.Object(
  {
    LabelId: Type.Optional(
      Type.Intersect([
        LabelIdSchema,
        Type.Any({ description: ' The ID of the label that you have created. ' }),
      ]),
    ),
  },
  { ref: 'CreateLabelResponse' },
)

export type CreateLabelResponse = Static<typeof CreateLabelResponseSchema>

export const LabelGroupNameSchema = Type.String({
  ref: 'LabelGroupName',
  pattern: '^[0-9a-zA-Z_-]{1,200}$',
  minLength: 1,
  maxLength: 200,
})

export type LabelGroupName = Static<typeof LabelGroupNameSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const LabelRatingSchema = Type.Union(
  [Type.Literal('ANOMALY'), Type.Literal('NO_ANOMALY'), Type.Literal('NEUTRAL')],
  { ref: 'LabelRating' },
)

export type LabelRating = Static<typeof LabelRatingSchema>

export const FaultCodeSchema = Type.String({
  ref: 'FaultCode',
  pattern: '[\\P{M}\\p{M}]{1,100}',
  minLength: 1,
  maxLength: 100,
})

export type FaultCode = Static<typeof FaultCodeSchema>

export const CommentsSchema = Type.String({
  ref: 'Comments',
  pattern: '[\\P{M}\\p{M}]{1,2560}',
  minLength: 1,
  maxLength: 2560,
})

export type Comments = Static<typeof CommentsSchema>

export const EquipmentSchema = Type.String({
  ref: 'Equipment',
  pattern: '[\\P{M}\\p{M}]{1,200}',
  minLength: 1,
  maxLength: 200,
})

export type Equipment = Static<typeof EquipmentSchema>

export const CreateLabelRequestSchema = Type.Object(
  {
    LabelGroupName: Type.Intersect([
      LabelGroupNameSchema,
      Type.Any({
        description:
          '<p> The name of a group of labels. </p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data. </p>',
      }),
    ]),
    StartTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: ' The start time of the labeled event. ' }),
    ]),
    EndTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: ' The end time of the labeled event. ' }),
    ]),
    Rating: Type.Intersect([
      LabelRatingSchema,
      Type.Any({ description: ' Indicates whether a labeled event represents an anomaly. ' }),
    ]),
    FaultCode: Type.Optional(
      Type.Intersect([
        FaultCodeSchema,
        Type.Any({
          description:
            '<p> Provides additional information about the label. The fault code must be defined in the FaultCodes attribute of the label group.</p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data. </p>',
        }),
      ]),
    ),
    Notes: Type.Optional(
      Type.Intersect([
        CommentsSchema,
        Type.Any({
          description:
            '<p> Metadata providing additional information about the label. </p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data.</p>',
        }),
      ]),
    ),
    Equipment: Type.Optional(
      Type.Intersect([
        EquipmentSchema,
        Type.Any({
          description:
            '<p> Indicates that a label pertains to a particular piece of equipment. </p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data.</p>',
        }),
      ]),
    ),
    ClientToken: Type.Intersect([
      IdempotenceTokenSchema,
      Type.Any({
        description:
          ' A unique identifier for the request to create a label. If you do not set the client request token, Lookout for Equipment generates one. ',
      }),
    ]),
  },
  { ref: 'CreateLabelRequest' },
)

export type CreateLabelRequest = Static<typeof CreateLabelRequestSchema>

export const LabelGroupArnSchema = Type.String({
  ref: 'LabelGroupArn',
  pattern: 'arn:aws(-[^:]+)?:lookoutequipment:[a-zA-Z0-9\\-]*:[0-9]{12}:label-group\\/.+',
  minLength: 20,
  maxLength: 2048,
})

export type LabelGroupArn = Static<typeof LabelGroupArnSchema>

export const CreateLabelGroupResponseSchema = Type.Object(
  {
    LabelGroupName: Type.Optional(
      Type.Intersect([
        LabelGroupNameSchema,
        Type.Any({
          description:
            ' The name of the label group that you have created. Data in this field will be retained for service usage. Follow best practices for the security of your data. ',
        }),
      ]),
    ),
    LabelGroupArn: Type.Optional(
      Type.Intersect([
        LabelGroupArnSchema,
        Type.Any({ description: ' The ARN of the label group that you have created. ' }),
      ]),
    ),
  },
  { ref: 'CreateLabelGroupResponse' },
)

export type CreateLabelGroupResponse = Static<typeof CreateLabelGroupResponseSchema>

export const FaultCodesSchema = Type.Array(FaultCodeSchema, {
  ref: 'FaultCodes',
  minItems: 0,
  maxItems: 50,
})

export type FaultCodes = Static<typeof FaultCodesSchema>

export const CreateLabelGroupRequestSchema = Type.Object(
  {
    LabelGroupName: Type.Intersect([
      LabelGroupNameSchema,
      Type.Any({
        description:
          '<p> Names a group of labels.</p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data. </p>',
      }),
    ]),
    FaultCodes: Type.Optional(
      Type.Intersect([
        FaultCodesSchema,
        Type.Any({
          description:
            '<p> The acceptable fault codes (indicating the type of anomaly associated with the label) that can be used with this label group.</p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data.</p>',
        }),
      ]),
    ),
    ClientToken: Type.Intersect([
      IdempotenceTokenSchema,
      Type.Any({
        description:
          ' A unique identifier for the request to create a label group. If you do not set the client request token, Lookout for Equipment generates one. ',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p> Tags that provide metadata about the label group you are creating. </p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateLabelGroupRequest' },
)

export type CreateLabelGroupRequest = Static<typeof CreateLabelGroupRequestSchema>

export const ModelArnSchema = Type.String({
  ref: 'ModelArn',
  pattern: 'arn:aws(-[^:]+)?:lookoutequipment:[a-zA-Z0-9\\-]*:[0-9]{12}:model\\/.+',
  minLength: 20,
  maxLength: 2048,
})

export type ModelArn = Static<typeof ModelArnSchema>

export const ModelStatusSchema = Type.Union(
  [Type.Literal('IN_PROGRESS'), Type.Literal('SUCCESS'), Type.Literal('FAILED')],
  { ref: 'ModelStatus' },
)

export type ModelStatus = Static<typeof ModelStatusSchema>

export const CreateModelResponseSchema = Type.Object(
  {
    ModelArn: Type.Optional(
      Type.Intersect([
        ModelArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the model being created. ' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ModelStatusSchema,
        Type.Any({
          description: 'Indicates the status of the <code>CreateModel</code> operation. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateModelResponse' },
)

export type CreateModelResponse = Static<typeof CreateModelResponseSchema>

export const DatasetIdentifierSchema = Type.String({
  ref: 'DatasetIdentifier',
  pattern: '^[0-9a-zA-Z_-]{1,200}$',
  minLength: 1,
  maxLength: 200,
})

export type DatasetIdentifier = Static<typeof DatasetIdentifierSchema>

export const LabelsS3InputConfigurationSchema = Type.Object(
  {
    Bucket: Type.Intersect([
      S3BucketSchema,
      Type.Any({ description: 'The name of the S3 bucket holding the label data. ' }),
    ]),
    Prefix: Type.Optional(
      Type.Intersect([
        S3PrefixSchema,
        Type.Any({ description: ' The prefix for the S3 bucket used for the label data. ' }),
      ]),
    ),
  },
  {
    ref: 'LabelsS3InputConfiguration',
    description:
      'The location information (prefix and bucket name) for the s3 location being used for label data. ',
  },
)

export type LabelsS3InputConfiguration = Static<typeof LabelsS3InputConfigurationSchema>

export const LabelsInputConfigurationSchema = Type.Object(
  {
    S3InputConfiguration: Type.Optional(
      Type.Intersect([
        LabelsS3InputConfigurationSchema,
        Type.Any({
          description:
            'Contains location information for the S3 location being used for label data. ',
        }),
      ]),
    ),
    LabelGroupName: Type.Optional(
      Type.Intersect([
        LabelGroupNameSchema,
        Type.Any({ description: ' The name of the label group to be used for label data. ' }),
      ]),
    ),
  },
  {
    ref: 'LabelsInputConfiguration',
    description:
      'Contains the configuration information for the S3 location being used to hold label data. ',
  },
)

export type LabelsInputConfiguration = Static<typeof LabelsInputConfigurationSchema>

export const TargetSamplingRateSchema = Type.Union(
  [
    Type.Literal('PT1S'),
    Type.Literal('PT5S'),
    Type.Literal('PT10S'),
    Type.Literal('PT15S'),
    Type.Literal('PT30S'),
    Type.Literal('PT1M'),
    Type.Literal('PT5M'),
    Type.Literal('PT10M'),
    Type.Literal('PT15M'),
    Type.Literal('PT30M'),
    Type.Literal('PT1H'),
  ],
  { ref: 'TargetSamplingRate' },
)

export type TargetSamplingRate = Static<typeof TargetSamplingRateSchema>

export const DataPreProcessingConfigurationSchema = Type.Object(
  {
    TargetSamplingRate: Type.Optional(
      Type.Intersect([
        TargetSamplingRateSchema,
        Type.Any({
          description:
            '<p>The sampling rate of the data after post processing by Amazon Lookout for Equipment. For example, if you provide data that has been collected at a 1 second level and you want the system to resample the data at a 1 minute rate before training, the <code>TargetSamplingRate</code> is 1 minute.</p> <p>When providing a value for the <code>TargetSamplingRate</code>, you must attach the prefix "PT" to the rate you want. The value for a 1 second rate is therefore <i>PT1S</i>, the value for a 15 minute rate is <i>PT15M</i>, and the value for a 1 hour rate is <i>PT1H</i> </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'DataPreProcessingConfiguration',
    description:
      '<p>The configuration is the <code>TargetSamplingRate</code>, which is the sampling rate of the data after post processing by Amazon Lookout for Equipment. For example, if you provide data that has been collected at a 1 second level and you want the system to resample the data at a 1 minute rate before training, the <code>TargetSamplingRate</code> is 1 minute.</p> <p>When providing a value for the <code>TargetSamplingRate</code>, you must attach the prefix "PT" to the rate you want. The value for a 1 second rate is therefore <i>PT1S</i>, the value for a 15 minute rate is <i>PT15M</i>, and the value for a 1 hour rate is <i>PT1H</i> </p>',
  },
)

export type DataPreProcessingConfiguration = Static<typeof DataPreProcessingConfigurationSchema>

export const OffConditionSchema = Type.String({
  ref: 'OffCondition',
  minLength: 1,
  maxLength: 2048,
})

export type OffCondition = Static<typeof OffConditionSchema>

export const CreateModelRequestSchema = Type.Object(
  {
    ModelName: Type.Intersect([
      ModelNameSchema,
      Type.Any({ description: 'The name for the ML model to be created.' }),
    ]),
    DatasetName: Type.Intersect([
      DatasetIdentifierSchema,
      Type.Any({ description: 'The name of the dataset for the ML model being created. ' }),
    ]),
    DatasetSchema: Type.Optional(
      Type.Intersect([
        DatasetSchemaSchema,
        Type.Any({ description: 'The data schema for the ML model being created. ' }),
      ]),
    ),
    LabelsInputConfiguration: Type.Optional(
      Type.Intersect([
        LabelsInputConfigurationSchema,
        Type.Any({
          description:
            "The input configuration for the labels being used for the ML model that's being created. ",
        }),
      ]),
    ),
    ClientToken: Type.Intersect([
      IdempotenceTokenSchema,
      Type.Any({
        description:
          'A unique identifier for the request. If you do not set the client request token, Amazon Lookout for Equipment generates one. ',
      }),
    ]),
    TrainingDataStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Indicates the time reference in the dataset that should be used to begin the subset of training data for the ML model. ',
        }),
      ]),
    ),
    TrainingDataEndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Indicates the time reference in the dataset that should be used to end the subset of training data for the ML model. ',
        }),
      ]),
    ),
    EvaluationDataStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Indicates the time reference in the dataset that should be used to begin the subset of evaluation data for the ML model. ',
        }),
      ]),
    ),
    EvaluationDataEndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' Indicates the time reference in the dataset that should be used to end the subset of evaluation data for the ML model. ',
        }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            ' The Amazon Resource Name (ARN) of a role with permission to access the data source being used to create the ML model. ',
        }),
      ]),
    ),
    DataPreProcessingConfiguration: Type.Optional(
      Type.Intersect([
        DataPreProcessingConfigurationSchema,
        Type.Any({
          description:
            '<p>The configuration is the <code>TargetSamplingRate</code>, which is the sampling rate of the data after post processing by Amazon Lookout for Equipment. For example, if you provide data that has been collected at a 1 second level and you want the system to resample the data at a 1 minute rate before training, the <code>TargetSamplingRate</code> is 1 minute.</p> <p>When providing a value for the <code>TargetSamplingRate</code>, you must attach the prefix "PT" to the rate you want. The value for a 1 second rate is therefore <i>PT1S</i>, the value for a 15 minute rate is <i>PT15M</i>, and the value for a 1 hour rate is <i>PT1H</i> </p>',
        }),
      ]),
    ),
    ServerSideKmsKeyId: Type.Optional(
      Type.Intersect([
        NameOrArnSchema,
        Type.Any({
          description:
            'Provides the identifier of the KMS key used to encrypt model data by Amazon Lookout for Equipment. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: ' Any tags associated with the ML model being created. ' }),
      ]),
    ),
    OffCondition: Type.Optional(
      Type.Intersect([
        OffConditionSchema,
        Type.Any({
          description:
            'Indicates that the asset associated with this sensor has been shut off. As long as this condition is met, Lookout for Equipment will not use data from this asset for training, evaluation, or inference.',
        }),
      ]),
    ),
  },
  { ref: 'CreateModelRequest' },
)

export type CreateModelRequest = Static<typeof CreateModelRequestSchema>

export const DeleteDatasetRequestSchema = Type.Object(
  {
    DatasetName: Type.Intersect([
      DatasetIdentifierSchema,
      Type.Any({ description: 'The name of the dataset to be deleted. ' }),
    ]),
  },
  { ref: 'DeleteDatasetRequest' },
)

export type DeleteDatasetRequest = Static<typeof DeleteDatasetRequestSchema>

export const InferenceSchedulerIdentifierSchema = Type.String({
  ref: 'InferenceSchedulerIdentifier',
  pattern: '^[0-9a-zA-Z_-]{1,200}$',
  minLength: 1,
  maxLength: 200,
})

export type InferenceSchedulerIdentifier = Static<typeof InferenceSchedulerIdentifierSchema>

export const DeleteInferenceSchedulerRequestSchema = Type.Object(
  {
    InferenceSchedulerName: Type.Intersect([
      InferenceSchedulerIdentifierSchema,
      Type.Any({ description: 'The name of the inference scheduler to be deleted. ' }),
    ]),
  },
  { ref: 'DeleteInferenceSchedulerRequest' },
)

export type DeleteInferenceSchedulerRequest = Static<typeof DeleteInferenceSchedulerRequestSchema>

export const DeleteLabelRequestSchema = Type.Object(
  {
    LabelGroupName: Type.Intersect([
      LabelGroupNameSchema,
      Type.Any({
        description:
          ' The name of the label group that contains the label that you want to delete. Data in this field will be retained for service usage. Follow best practices for the security of your data. ',
      }),
    ]),
    LabelId: Type.Intersect([
      LabelIdSchema,
      Type.Any({ description: ' The ID of the label that you want to delete. ' }),
    ]),
  },
  { ref: 'DeleteLabelRequest' },
)

export type DeleteLabelRequest = Static<typeof DeleteLabelRequestSchema>

export const DeleteLabelGroupRequestSchema = Type.Object(
  {
    LabelGroupName: Type.Intersect([
      LabelGroupNameSchema,
      Type.Any({
        description:
          ' The name of the label group that you want to delete. Data in this field will be retained for service usage. Follow best practices for the security of your data. ',
      }),
    ]),
  },
  { ref: 'DeleteLabelGroupRequest' },
)

export type DeleteLabelGroupRequest = Static<typeof DeleteLabelGroupRequestSchema>

export const DeleteModelRequestSchema = Type.Object(
  {
    ModelName: Type.Intersect([
      ModelNameSchema,
      Type.Any({ description: 'The name of the ML model to be deleted. ' }),
    ]),
  },
  { ref: 'DeleteModelRequest' },
)

export type DeleteModelRequest = Static<typeof DeleteModelRequestSchema>

export const IngestionJobIdSchema = Type.String({
  ref: 'IngestionJobId',
  pattern: '[A-Fa-f0-9]{0,32}',
  maxLength: 32,
})

export type IngestionJobId = Static<typeof IngestionJobIdSchema>

export const KeyPatternSchema = Type.String({ ref: 'KeyPattern', minLength: 1, maxLength: 2048 })

export type KeyPattern = Static<typeof KeyPatternSchema>

export const IngestionS3InputConfigurationSchema = Type.Object(
  {
    Bucket: Type.Intersect([
      S3BucketSchema,
      Type.Any({
        description: 'The name of the S3 bucket used for the input data for the data ingestion. ',
      }),
    ]),
    Prefix: Type.Optional(
      Type.Intersect([
        S3PrefixSchema,
        Type.Any({
          description:
            'The prefix for the S3 location being used for the input data for the data ingestion. ',
        }),
      ]),
    ),
    KeyPattern: Type.Optional(
      Type.Intersect([
        KeyPatternSchema,
        Type.Any({
          description:
            ' Pattern for matching the Amazon S3 files which will be used for ingestion. If no KeyPattern is provided, we will use the default hierarchy file structure, which is same as KeyPattern {prefix}/{component_name}/* ',
        }),
      ]),
    ),
  },
  {
    ref: 'IngestionS3InputConfiguration',
    description:
      ' Specifies S3 configuration information for the input data for the data ingestion job. ',
  },
)

export type IngestionS3InputConfiguration = Static<typeof IngestionS3InputConfigurationSchema>

export const IngestionInputConfigurationSchema = Type.Object(
  {
    S3InputConfiguration: Type.Intersect([
      IngestionS3InputConfigurationSchema,
      Type.Any({
        description:
          'The location information for the S3 bucket used for input data for the data ingestion. ',
      }),
    ]),
  },
  {
    ref: 'IngestionInputConfiguration',
    description:
      ' Specifies configuration information for the input data for the data ingestion job, including input data S3 location. ',
  },
)

export type IngestionInputConfiguration = Static<typeof IngestionInputConfigurationSchema>

export const IngestionJobStatusSchema = Type.Union(
  [Type.Literal('IN_PROGRESS'), Type.Literal('SUCCESS'), Type.Literal('FAILED')],
  { ref: 'IngestionJobStatus' },
)

export type IngestionJobStatus = Static<typeof IngestionJobStatusSchema>

export const BoundedLengthStringSchema = Type.String({
  ref: 'BoundedLengthString',
  pattern: '[\\P{M}\\p{M}]{1,5000}',
  minLength: 1,
  maxLength: 5000,
})

export type BoundedLengthString = Static<typeof BoundedLengthStringSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const MissingCompleteSensorDataSchema = Type.Object(
  {
    AffectedSensorCount: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description: ' Indicates the number of sensors that have data missing completely. ',
      }),
    ]),
  },
  {
    ref: 'MissingCompleteSensorData',
    description:
      ' Entity that comprises information on sensors that have sensor data completely missing. ',
  },
)

export type MissingCompleteSensorData = Static<typeof MissingCompleteSensorDataSchema>

export const SensorsWithShortDateRangeSchema = Type.Object(
  {
    AffectedSensorCount: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description: ' Indicates the number of sensors that have less than 90 days of data. ',
      }),
    ]),
  },
  {
    ref: 'SensorsWithShortDateRange',
    description: ' Entity that comprises information on sensors that have shorter date range. ',
  },
)

export type SensorsWithShortDateRange = Static<typeof SensorsWithShortDateRangeSchema>

export const InsufficientSensorDataSchema = Type.Object(
  {
    MissingCompleteSensorData: Type.Intersect([
      MissingCompleteSensorDataSchema,
      Type.Any({
        description:
          ' Parameter that describes the total number of sensors that have data completely missing for it. ',
      }),
    ]),
    SensorsWithShortDateRange: Type.Intersect([
      SensorsWithShortDateRangeSchema,
      Type.Any({
        description:
          ' Parameter that describes the total number of sensors that have a short date range of less than 90 days of data overall. ',
      }),
    ]),
  },
  {
    ref: 'InsufficientSensorData',
    description:
      ' Entity that comprises aggregated information on sensors having insufficient data. ',
  },
)

export type InsufficientSensorData = Static<typeof InsufficientSensorDataSchema>

export const MissingSensorDataSchema = Type.Object(
  {
    AffectedSensorCount: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description: ' Indicates the number of sensors that have atleast some data missing. ',
      }),
    ]),
    TotalNumberOfMissingValues: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description: ' Indicates the total number of missing values across all the sensors. ',
      }),
    ]),
  },
  {
    ref: 'MissingSensorData',
    description: ' Entity that comprises aggregated information on sensors having missing data. ',
  },
)

export type MissingSensorData = Static<typeof MissingSensorDataSchema>

export const InvalidSensorDataSchema = Type.Object(
  {
    AffectedSensorCount: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description: ' Indicates the number of sensors that have at least some invalid values. ',
      }),
    ]),
    TotalNumberOfInvalidValues: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description: ' Indicates the total number of invalid values across all the sensors. ',
      }),
    ]),
  },
  {
    ref: 'InvalidSensorData',
    description:
      ' Entity that comprises aggregated information on sensors having insufficient data. ',
  },
)

export type InvalidSensorData = Static<typeof InvalidSensorDataSchema>

export const UnsupportedTimestampsSchema = Type.Object(
  {
    TotalNumberOfUnsupportedTimestamps: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          ' Indicates the total number of unsupported timestamps across the ingested data. ',
      }),
    ]),
  },
  {
    ref: 'UnsupportedTimestamps',
    description:
      ' Entity that comprises information abount unsupported timestamps in the dataset. ',
  },
)

export type UnsupportedTimestamps = Static<typeof UnsupportedTimestampsSchema>

export const DuplicateTimestampsSchema = Type.Object(
  {
    TotalNumberOfDuplicateTimestamps: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: ' Indicates the total number of duplicate timestamps. ' }),
    ]),
  },
  {
    ref: 'DuplicateTimestamps',
    description: ' Entity that comprises information abount duplicate timestamps in the dataset. ',
  },
)

export type DuplicateTimestamps = Static<typeof DuplicateTimestampsSchema>

export const DataQualitySummarySchema = Type.Object(
  {
    InsufficientSensorData: Type.Intersect([
      InsufficientSensorDataSchema,
      Type.Any({
        description:
          ' Parameter that gives information about insufficient data for sensors in the dataset. This includes information about those sensors that have complete data missing and those with a short date range. ',
      }),
    ]),
    MissingSensorData: Type.Intersect([
      MissingSensorDataSchema,
      Type.Any({
        description:
          ' Parameter that gives information about data that is missing over all the sensors in the input data. ',
      }),
    ]),
    InvalidSensorData: Type.Intersect([
      InvalidSensorDataSchema,
      Type.Any({
        description:
          ' Parameter that gives information about data that is invalid over all the sensors in the input data. ',
      }),
    ]),
    UnsupportedTimestamps: Type.Intersect([
      UnsupportedTimestampsSchema,
      Type.Any({
        description:
          ' Parameter that gives information about unsupported timestamps in the input data. ',
      }),
    ]),
    DuplicateTimestamps: Type.Intersect([
      DuplicateTimestampsSchema,
      Type.Any({
        description:
          ' Parameter that gives information about duplicate timestamps in the input data. ',
      }),
    ]),
  },
  {
    ref: 'DataQualitySummary',
    description:
      ' DataQualitySummary gives aggregated statistics over all the sensors about a completed ingestion job. It primarily gives more information about statistics over different incorrect data like MissingCompleteSensorData, MissingSensorData, UnsupportedDateFormats, InsufficientSensorData, DuplicateTimeStamps. ',
  },
)

export type DataQualitySummary = Static<typeof DataQualitySummarySchema>

export const S3KeySchema = Type.String({
  ref: 'S3Key',
  pattern: '[\\P{M}\\p{M}]{1,1024}[^/]$',
  minLength: 1,
  maxLength: 1024,
})

export type S3Key = Static<typeof S3KeySchema>

export const S3ObjectSchema = Type.Object(
  {
    Bucket: Type.Intersect([
      S3BucketSchema,
      Type.Any({ description: 'The name of the specific S3 bucket. ' }),
    ]),
    Key: Type.Intersect([
      S3KeySchema,
      Type.Any({
        description:
          'The AWS Key Management Service (AWS KMS) key being used to encrypt the S3 object. Without this key, data in the bucket is not accessible. ',
      }),
    ]),
  },
  { ref: 'S3Object', description: 'Contains information about an S3 bucket. ' },
)

export type S3Object = Static<typeof S3ObjectSchema>

export const ListOfDiscardedFilesSchema = Type.Array(S3ObjectSchema, {
  ref: 'ListOfDiscardedFiles',
  minItems: 0,
})

export type ListOfDiscardedFiles = Static<typeof ListOfDiscardedFilesSchema>

export const IngestedFilesSummarySchema = Type.Object(
  {
    TotalNumberOfFiles: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description: 'Indicates the total number of files that were submitted for ingestion.',
      }),
    ]),
    IngestedNumberOfFiles: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'Indicates the number of files that were successfully ingested.' }),
    ]),
    DiscardedFiles: Type.Optional(
      Type.Intersect([
        ListOfDiscardedFilesSchema,
        Type.Any({
          description:
            'Indicates the number of files that were discarded. A file could be discarded because its format is invalid (for example, a jpg or pdf) or not readable.',
        }),
      ]),
    ),
  },
  {
    ref: 'IngestedFilesSummary',
    description:
      'Gives statistics about how many files have been ingested, and which files have not been ingested, for a particular ingestion job.',
  },
)

export type IngestedFilesSummary = Static<typeof IngestedFilesSummarySchema>

export const DataSizeInBytesSchema = Type.Integer({ ref: 'DataSizeInBytes', minimum: 0 })

export type DataSizeInBytes = Static<typeof DataSizeInBytesSchema>

export const DescribeDataIngestionJobResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        IngestionJobIdSchema,
        Type.Any({ description: 'Indicates the job ID of the data ingestion job. ' }),
      ]),
    ),
    DatasetArn: Type.Optional(
      Type.Intersect([
        DatasetArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the dataset being used in the data ingestion job. ',
        }),
      ]),
    ),
    IngestionInputConfiguration: Type.Optional(
      Type.Intersect([
        IngestionInputConfigurationSchema,
        Type.Any({
          description:
            'Specifies the S3 location configuration for the data input for the data ingestion job. ',
        }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an IAM role with permission to access the data source being ingested. ',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the data ingestion job was created. ' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        IngestionJobStatusSchema,
        Type.Any({
          description: 'Indicates the status of the <code>DataIngestionJob</code> operation. ',
        }),
      ]),
    ),
    FailedReason: Type.Optional(
      Type.Intersect([
        BoundedLengthStringSchema,
        Type.Any({
          description: 'Specifies the reason for failure when a data ingestion job has failed. ',
        }),
      ]),
    ),
    DataQualitySummary: Type.Optional(
      Type.Intersect([
        DataQualitySummarySchema,
        Type.Any({
          description:
            ' Gives statistics about a completed ingestion job. These statistics primarily relate to quantifying incorrect data such as MissingCompleteSensorData, MissingSensorData, UnsupportedDateFormats, InsufficientSensorData, and DuplicateTimeStamps. ',
        }),
      ]),
    ),
    IngestedFilesSummary: Type.Optional(IngestedFilesSummarySchema),
    StatusDetail: Type.Optional(
      Type.Intersect([
        BoundedLengthStringSchema,
        Type.Any({
          description:
            ' Provides details about status of the ingestion job that is currently in progress. ',
        }),
      ]),
    ),
    IngestedDataSize: Type.Optional(
      Type.Intersect([
        DataSizeInBytesSchema,
        Type.Any({ description: ' Indicates the size of the ingested dataset. ' }),
      ]),
    ),
    DataStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' Indicates the earliest timestamp corresponding to data that was successfully ingested during this specific ingestion job. ',
        }),
      ]),
    ),
    DataEndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' Indicates the latest timestamp corresponding to data that was successfully ingested during this specific ingestion job. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDataIngestionJobResponse' },
)

export type DescribeDataIngestionJobResponse = Static<typeof DescribeDataIngestionJobResponseSchema>

export const DescribeDataIngestionJobRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      IngestionJobIdSchema,
      Type.Any({ description: 'The job ID of the data ingestion job. ' }),
    ]),
  },
  { ref: 'DescribeDataIngestionJobRequest' },
)

export type DescribeDataIngestionJobRequest = Static<typeof DescribeDataIngestionJobRequestSchema>

export const KmsKeyArnSchema = Type.String({
  ref: 'KmsKeyArn',
  pattern: 'arn:aws[a-z\\-]*:kms:[a-z0-9\\-]*:\\d{12}:[\\w\\-\\/]+',
  minLength: 1,
  maxLength: 1024,
})

export type KmsKeyArn = Static<typeof KmsKeyArnSchema>

export const DescribeDatasetResponseSchema = Type.Object(
  {
    DatasetName: Type.Optional(
      Type.Intersect([
        DatasetNameSchema,
        Type.Any({ description: 'The name of the dataset being described. ' }),
      ]),
    ),
    DatasetArn: Type.Optional(
      Type.Intersect([
        DatasetArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the dataset being described. ',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'Specifies the time the dataset was created in Lookout for Equipment. ',
        }),
      ]),
    ),
    LastUpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Specifies the time the dataset was last updated, if it was. ' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        DatasetStatusSchema,
        Type.Any({ description: 'Indicates the status of the dataset. ' }),
      ]),
    ),
    Schema: Type.Optional(
      Type.Intersect([
        InlineDataSchemaSchema,
        Type.Any({
          description:
            'A JSON description of the data that is in each time series dataset, including names, column names, and data types. ',
        }),
      ]),
    ),
    ServerSideKmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyArnSchema,
        Type.Any({
          description:
            'Provides the identifier of the KMS key used to encrypt dataset data by Amazon Lookout for Equipment. ',
        }),
      ]),
    ),
    IngestionInputConfiguration: Type.Optional(
      Type.Intersect([
        IngestionInputConfigurationSchema,
        Type.Any({
          description:
            'Specifies the S3 location configuration for the data input for the data ingestion job. ',
        }),
      ]),
    ),
    DataQualitySummary: Type.Optional(
      Type.Intersect([
        DataQualitySummarySchema,
        Type.Any({
          description:
            ' Gives statistics associated with the given dataset for the latest successful associated ingestion job id. These statistics primarily relate to quantifying incorrect data such as MissingCompleteSensorData, MissingSensorData, UnsupportedDateFormats, InsufficientSensorData, and DuplicateTimeStamps. ',
        }),
      ]),
    ),
    IngestedFilesSummary: Type.Optional(
      Type.Intersect([
        IngestedFilesSummarySchema,
        Type.Any({
          description:
            ' IngestedFilesSummary associated with the given dataset for the latest successful associated ingestion job id. ',
        }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            ' The Amazon Resource Name (ARN) of the IAM role that you are using for this the data ingestion job. ',
        }),
      ]),
    ),
    DataStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' Indicates the earliest timestamp corresponding to data that was successfully ingested during the most recent ingestion of this particular dataset. ',
        }),
      ]),
    ),
    DataEndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' Indicates the latest timestamp corresponding to data that was successfully ingested during the most recent ingestion of this particular dataset. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDatasetResponse' },
)

export type DescribeDatasetResponse = Static<typeof DescribeDatasetResponseSchema>

export const DescribeDatasetRequestSchema = Type.Object(
  {
    DatasetName: Type.Intersect([
      DatasetIdentifierSchema,
      Type.Any({ description: 'The name of the dataset to be described. ' }),
    ]),
  },
  { ref: 'DescribeDatasetRequest' },
)

export type DescribeDatasetRequest = Static<typeof DescribeDatasetRequestSchema>

export const LatestInferenceResultSchema = Type.Union(
  [Type.Literal('ANOMALOUS'), Type.Literal('NORMAL')],
  { ref: 'LatestInferenceResult' },
)

export type LatestInferenceResult = Static<typeof LatestInferenceResultSchema>

export const DescribeInferenceSchedulerResponseSchema = Type.Object(
  {
    ModelArn: Type.Optional(
      Type.Intersect([
        ModelArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the ML model of the inference scheduler being described. ',
        }),
      ]),
    ),
    ModelName: Type.Optional(
      Type.Intersect([
        ModelNameSchema,
        Type.Any({
          description: 'The name of the ML model of the inference scheduler being described. ',
        }),
      ]),
    ),
    InferenceSchedulerName: Type.Optional(
      Type.Intersect([
        InferenceSchedulerNameSchema,
        Type.Any({ description: 'The name of the inference scheduler being described. ' }),
      ]),
    ),
    InferenceSchedulerArn: Type.Optional(
      Type.Intersect([
        InferenceSchedulerArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the inference scheduler being described. ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        InferenceSchedulerStatusSchema,
        Type.Any({ description: 'Indicates the status of the inference scheduler. ' }),
      ]),
    ),
    DataDelayOffsetInMinutes: Type.Optional(
      Type.Intersect([
        DataDelayOffsetInMinutesSchema,
        Type.Any({
          description:
            " A period of time (in minutes) by which inference on the data is delayed after the data starts. For instance, if you select an offset delay time of five minutes, inference will not begin on the data until the first data measurement after the five minute mark. For example, if five minutes is selected, the inference scheduler will wake up at the configured frequency with the additional five minute delay time to check the customer S3 bucket. The customer can upload data at the same frequency and they don't need to stop and restart the scheduler when uploading new data.",
        }),
      ]),
    ),
    DataUploadFrequency: Type.Optional(
      Type.Intersect([
        DataUploadFrequencySchema,
        Type.Any({
          description:
            'Specifies how often data is uploaded to the source S3 bucket for the input data. This value is the length of time between data uploads. For instance, if you select 5 minutes, Amazon Lookout for Equipment will upload the real-time data to the source bucket once every 5 minutes. This frequency also determines how often Amazon Lookout for Equipment starts a scheduled inference on your data. In this example, it starts once every 5 minutes. ',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'Specifies the time at which the inference scheduler was created. ',
        }),
      ]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Specifies the time at which the inference scheduler was last updated, if it was. ',
        }),
      ]),
    ),
    DataInputConfiguration: Type.Optional(
      Type.Intersect([
        InferenceInputConfigurationSchema,
        Type.Any({
          description:
            ' Specifies configuration information for the input data for the inference scheduler, including delimiter, format, and dataset location. ',
        }),
      ]),
    ),
    DataOutputConfiguration: Type.Optional(
      Type.Intersect([
        InferenceOutputConfigurationSchema,
        Type.Any({
          description:
            ' Specifies information for the output results for the inference scheduler, including the output S3 location. ',
        }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            ' The Amazon Resource Name (ARN) of a role with permission to access the data source for the inference scheduler being described. ',
        }),
      ]),
    ),
    ServerSideKmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyArnSchema,
        Type.Any({
          description:
            'Provides the identifier of the KMS key used to encrypt inference scheduler data by Amazon Lookout for Equipment. ',
        }),
      ]),
    ),
    LatestInferenceResult: Type.Optional(
      Type.Intersect([
        LatestInferenceResultSchema,
        Type.Any({
          description:
            'Indicates whether the latest execution for the inference scheduler was Anomalous (anomalous events found) or Normal (no anomalous events found).',
        }),
      ]),
    ),
  },
  { ref: 'DescribeInferenceSchedulerResponse' },
)

export type DescribeInferenceSchedulerResponse = Static<
  typeof DescribeInferenceSchedulerResponseSchema
>

export const DescribeInferenceSchedulerRequestSchema = Type.Object(
  {
    InferenceSchedulerName: Type.Intersect([
      InferenceSchedulerIdentifierSchema,
      Type.Any({ description: 'The name of the inference scheduler being described. ' }),
    ]),
  },
  { ref: 'DescribeInferenceSchedulerRequest' },
)

export type DescribeInferenceSchedulerRequest = Static<
  typeof DescribeInferenceSchedulerRequestSchema
>

export const DescribeLabelResponseSchema = Type.Object(
  {
    LabelGroupName: Type.Optional(
      Type.Intersect([
        LabelGroupNameSchema,
        Type.Any({ description: ' The name of the requested label group. ' }),
      ]),
    ),
    LabelGroupArn: Type.Optional(
      Type.Intersect([
        LabelGroupArnSchema,
        Type.Any({ description: ' The ARN of the requested label group. ' }),
      ]),
    ),
    LabelId: Type.Optional(
      Type.Intersect([
        LabelIdSchema,
        Type.Any({ description: ' The ID of the requested label. ' }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The start time of the requested label. ' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The end time of the requested label. ' }),
      ]),
    ),
    Rating: Type.Optional(
      Type.Intersect([
        LabelRatingSchema,
        Type.Any({ description: ' Indicates whether a labeled event represents an anomaly. ' }),
      ]),
    ),
    FaultCode: Type.Optional(
      Type.Intersect([
        FaultCodeSchema,
        Type.Any({
          description:
            '<p> Indicates the type of anomaly associated with the label. </p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data.</p>',
        }),
      ]),
    ),
    Notes: Type.Optional(
      Type.Intersect([
        CommentsSchema,
        Type.Any({
          description:
            '<p>Metadata providing additional information about the label.</p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data.</p>',
        }),
      ]),
    ),
    Equipment: Type.Optional(
      Type.Intersect([
        EquipmentSchema,
        Type.Any({
          description: ' Indicates that a label pertains to a particular piece of equipment. ',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The time at which the label was created. ' }),
      ]),
    ),
  },
  { ref: 'DescribeLabelResponse' },
)

export type DescribeLabelResponse = Static<typeof DescribeLabelResponseSchema>

export const DescribeLabelRequestSchema = Type.Object(
  {
    LabelGroupName: Type.Intersect([
      LabelGroupNameSchema,
      Type.Any({ description: ' Returns the name of the group containing the label. ' }),
    ]),
    LabelId: Type.Intersect([
      LabelIdSchema,
      Type.Any({ description: ' Returns the ID of the label. ' }),
    ]),
  },
  { ref: 'DescribeLabelRequest' },
)

export type DescribeLabelRequest = Static<typeof DescribeLabelRequestSchema>

export const DescribeLabelGroupResponseSchema = Type.Object(
  {
    LabelGroupName: Type.Optional(
      Type.Intersect([
        LabelGroupNameSchema,
        Type.Any({ description: ' The name of the label group. ' }),
      ]),
    ),
    LabelGroupArn: Type.Optional(
      Type.Intersect([
        LabelGroupArnSchema,
        Type.Any({ description: ' The ARN of the label group. ' }),
      ]),
    ),
    FaultCodes: Type.Optional(
      Type.Intersect([
        FaultCodesSchema,
        Type.Any({
          description:
            ' Codes indicating the type of anomaly associated with the labels in the lagbel group. ',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The time at which the label group was created. ' }),
      ]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The time at which the label group was updated. ' }),
      ]),
    ),
  },
  { ref: 'DescribeLabelGroupResponse' },
)

export type DescribeLabelGroupResponse = Static<typeof DescribeLabelGroupResponseSchema>

export const DescribeLabelGroupRequestSchema = Type.Object(
  {
    LabelGroupName: Type.Intersect([
      LabelGroupNameSchema,
      Type.Any({ description: ' Returns the name of the label group. ' }),
    ]),
  },
  { ref: 'DescribeLabelGroupRequest' },
)

export type DescribeLabelGroupRequest = Static<typeof DescribeLabelGroupRequestSchema>

export const ModelMetricsSchema = Type.String({
  ref: 'ModelMetrics',
  minLength: 1,
  maxLength: 50000,
})

export type ModelMetrics = Static<typeof ModelMetricsSchema>

export const DescribeModelResponseSchema = Type.Object(
  {
    ModelName: Type.Optional(
      Type.Intersect([
        ModelNameSchema,
        Type.Any({ description: 'The name of the ML model being described. ' }),
      ]),
    ),
    ModelArn: Type.Optional(
      Type.Intersect([
        ModelArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the ML model being described. ',
        }),
      ]),
    ),
    DatasetName: Type.Optional(
      Type.Intersect([
        DatasetNameSchema,
        Type.Any({ description: 'The name of the dataset being used by the ML being described. ' }),
      ]),
    ),
    DatasetArn: Type.Optional(
      Type.Intersect([
        DatasetArnSchema,
        Type.Any({
          description:
            'The Amazon Resouce Name (ARN) of the dataset used to create the ML model being described. ',
        }),
      ]),
    ),
    Schema: Type.Optional(
      Type.Intersect([
        InlineDataSchemaSchema,
        Type.Any({
          description:
            'A JSON description of the data that is in each time series dataset, including names, column names, and data types. ',
        }),
      ]),
    ),
    LabelsInputConfiguration: Type.Optional(
      Type.Intersect([
        LabelsInputConfigurationSchema,
        Type.Any({
          description:
            'Specifies configuration information about the labels input, including its S3 location. ',
        }),
      ]),
    ),
    TrainingDataStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' Indicates the time reference in the dataset that was used to begin the subset of training data for the ML model. ',
        }),
      ]),
    ),
    TrainingDataEndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' Indicates the time reference in the dataset that was used to end the subset of training data for the ML model. ',
        }),
      ]),
    ),
    EvaluationDataStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' Indicates the time reference in the dataset that was used to begin the subset of evaluation data for the ML model. ',
        }),
      ]),
    ),
    EvaluationDataEndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' Indicates the time reference in the dataset that was used to end the subset of evaluation data for the ML model. ',
        }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            ' The Amazon Resource Name (ARN) of a role with permission to access the data source for the ML model being described. ',
        }),
      ]),
    ),
    DataPreProcessingConfiguration: Type.Optional(
      Type.Intersect([
        DataPreProcessingConfigurationSchema,
        Type.Any({
          description:
            '<p>The configuration is the <code>TargetSamplingRate</code>, which is the sampling rate of the data after post processing by Amazon Lookout for Equipment. For example, if you provide data that has been collected at a 1 second level and you want the system to resample the data at a 1 minute rate before training, the <code>TargetSamplingRate</code> is 1 minute.</p> <p>When providing a value for the <code>TargetSamplingRate</code>, you must attach the prefix "PT" to the rate you want. The value for a 1 second rate is therefore <i>PT1S</i>, the value for a 15 minute rate is <i>PT15M</i>, and the value for a 1 hour rate is <i>PT1H</i> </p>',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ModelStatusSchema,
        Type.Any({
          description:
            'Specifies the current status of the model being described. Status describes the status of the most recent action of the model. ',
        }),
      ]),
    ),
    TrainingExecutionStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'Indicates the time at which the training of the ML model began. ',
        }),
      ]),
    ),
    TrainingExecutionEndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'Indicates the time at which the training of the ML model was completed. ',
        }),
      ]),
    ),
    FailedReason: Type.Optional(
      Type.Intersect([
        BoundedLengthStringSchema,
        Type.Any({
          description:
            'If the training of the ML model failed, this indicates the reason for that failure. ',
        }),
      ]),
    ),
    ModelMetrics: Type.Optional(
      Type.Intersect([
        ModelMetricsSchema,
        Type.Any({
          description:
            "The Model Metrics show an aggregated summary of the model's performance within the evaluation time range. This is the JSON content of the metrics created when evaluating the model. ",
        }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Indicates the last time the ML model was updated. The type of update is not specified. ',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'Indicates the time and date at which the ML model was created. ',
        }),
      ]),
    ),
    ServerSideKmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyArnSchema,
        Type.Any({
          description:
            'Provides the identifier of the KMS key used to encrypt model data by Amazon Lookout for Equipment. ',
        }),
      ]),
    ),
    OffCondition: Type.Optional(
      Type.Intersect([
        OffConditionSchema,
        Type.Any({
          description:
            'Indicates that the asset associated with this sensor has been shut off. As long as this condition is met, Lookout for Equipment will not use data from this asset for training, evaluation, or inference.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeModelResponse' },
)

export type DescribeModelResponse = Static<typeof DescribeModelResponseSchema>

export const DescribeModelRequestSchema = Type.Object(
  {
    ModelName: Type.Intersect([
      ModelNameSchema,
      Type.Any({ description: 'The name of the ML model to be described. ' }),
    ]),
  },
  { ref: 'DescribeModelRequest' },
)

export type DescribeModelRequest = Static<typeof DescribeModelRequestSchema>

export const NextTokenSchema = Type.String({
  ref: 'NextToken',
  pattern: '\\p{ASCII}{0,8192}',
  maxLength: 8192,
})

export type NextToken = Static<typeof NextTokenSchema>

export const DataIngestionJobSummarySchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        IngestionJobIdSchema,
        Type.Any({ description: 'Indicates the job ID of the data ingestion job. ' }),
      ]),
    ),
    DatasetName: Type.Optional(
      Type.Intersect([
        DatasetNameSchema,
        Type.Any({ description: 'The name of the dataset used for the data ingestion job. ' }),
      ]),
    ),
    DatasetArn: Type.Optional(
      Type.Intersect([
        DatasetArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the dataset used in the data ingestion job. ',
        }),
      ]),
    ),
    IngestionInputConfiguration: Type.Optional(
      Type.Intersect([
        IngestionInputConfigurationSchema,
        Type.Any({
          description:
            ' Specifies information for the input data for the data inference job, including data Amazon S3 location parameters. ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        IngestionJobStatusSchema,
        Type.Any({ description: 'Indicates the status of the data ingestion job. ' }),
      ]),
    ),
  },
  {
    ref: 'DataIngestionJobSummary',
    description:
      'Provides information about a specified data ingestion job, including dataset information, data ingestion configuration, and status. ',
  },
)

export type DataIngestionJobSummary = Static<typeof DataIngestionJobSummarySchema>

export const DataIngestionJobSummariesSchema = Type.Array(DataIngestionJobSummarySchema, {
  ref: 'DataIngestionJobSummaries',
})

export type DataIngestionJobSummaries = Static<typeof DataIngestionJobSummariesSchema>

export const ListDataIngestionJobsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' An opaque pagination token indicating where to continue the listing of data ingestion jobs. ',
        }),
      ]),
    ),
    DataIngestionJobSummaries: Type.Optional(
      Type.Intersect([
        DataIngestionJobSummariesSchema,
        Type.Any({
          description:
            'Specifies information about the specific data ingestion job, including dataset name and status. ',
        }),
      ]),
    ),
  },
  { ref: 'ListDataIngestionJobsResponse' },
)

export type ListDataIngestionJobsResponse = Static<typeof ListDataIngestionJobsResponseSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 500 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListDataIngestionJobsRequestSchema = Type.Object(
  {
    DatasetName: Type.Optional(
      Type.Intersect([
        DatasetNameSchema,
        Type.Any({
          description: 'The name of the dataset being used for the data ingestion job. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An opaque pagination token indicating where to continue the listing of data ingestion jobs. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: ' Specifies the maximum number of data ingestion jobs to list. ' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        IngestionJobStatusSchema,
        Type.Any({ description: 'Indicates the status of the data ingestion job. ' }),
      ]),
    ),
  },
  { ref: 'ListDataIngestionJobsRequest' },
)

export type ListDataIngestionJobsRequest = Static<typeof ListDataIngestionJobsRequestSchema>

export const DatasetSummarySchema = Type.Object(
  {
    DatasetName: Type.Optional(
      Type.Intersect([DatasetNameSchema, Type.Any({ description: 'The name of the dataset. ' })]),
    ),
    DatasetArn: Type.Optional(
      Type.Intersect([
        DatasetArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the specified dataset. ' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        DatasetStatusSchema,
        Type.Any({ description: 'Indicates the status of the dataset. ' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time at which the dataset was created in Amazon Lookout for Equipment. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DatasetSummary',
    description:
      'Contains information about the specific data set, including name, ARN, and status. ',
  },
)

export type DatasetSummary = Static<typeof DatasetSummarySchema>

export const DatasetSummariesSchema = Type.Array(DatasetSummarySchema, { ref: 'DatasetSummaries' })

export type DatasetSummaries = Static<typeof DatasetSummariesSchema>

export const ListDatasetsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' An opaque pagination token indicating where to continue the listing of datasets. ',
        }),
      ]),
    ),
    DatasetSummaries: Type.Optional(
      Type.Intersect([
        DatasetSummariesSchema,
        Type.Any({
          description:
            'Provides information about the specified dataset, including creation time, dataset ARN, and status. ',
        }),
      ]),
    ),
  },
  { ref: 'ListDatasetsResponse' },
)

export type ListDatasetsResponse = Static<typeof ListDatasetsResponseSchema>

export const ListDatasetsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' An opaque pagination token indicating where to continue the listing of datasets. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: ' Specifies the maximum number of datasets to list. ' }),
      ]),
    ),
    DatasetNameBeginsWith: Type.Optional(
      Type.Intersect([
        DatasetNameSchema,
        Type.Any({ description: 'The beginning of the name of the datasets to be listed. ' }),
      ]),
    ),
  },
  { ref: 'ListDatasetsRequest' },
)

export type ListDatasetsRequest = Static<typeof ListDatasetsRequestSchema>

export const EventDurationInSecondsSchema = Type.Integer({
  ref: 'EventDurationInSeconds',
  minimum: 0,
})

export type EventDurationInSeconds = Static<typeof EventDurationInSecondsSchema>

export const InferenceEventSummarySchema = Type.Object(
  {
    InferenceSchedulerArn: Type.Optional(
      Type.Intersect([
        InferenceSchedulerArnSchema,
        Type.Any({
          description:
            ' The Amazon Resource Name (ARN) of the inference scheduler being used for the inference event. ',
        }),
      ]),
    ),
    InferenceSchedulerName: Type.Optional(
      Type.Intersect([
        InferenceSchedulerNameSchema,
        Type.Any({
          description: 'The name of the inference scheduler being used for the inference events. ',
        }),
      ]),
    ),
    EventStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Indicates the starting time of an inference event. ' }),
      ]),
    ),
    EventEndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Indicates the ending time of an inference event. ' }),
      ]),
    ),
    Diagnostics: Type.Optional(
      Type.Intersect([
        ModelMetricsSchema,
        Type.Any({
          description:
            ' An array which specifies the names and values of all sensors contributing to an inference event.',
        }),
      ]),
    ),
    EventDurationInSeconds: Type.Optional(
      Type.Intersect([
        EventDurationInSecondsSchema,
        Type.Any({ description: ' Indicates the size of an inference event in seconds. ' }),
      ]),
    ),
  },
  {
    ref: 'InferenceEventSummary',
    description:
      'Contains information about the specific inference event, including start and end time, diagnostics information, event duration and so on.',
  },
)

export type InferenceEventSummary = Static<typeof InferenceEventSummarySchema>

export const InferenceEventSummariesSchema = Type.Array(InferenceEventSummarySchema, {
  ref: 'InferenceEventSummaries',
})

export type InferenceEventSummaries = Static<typeof InferenceEventSummariesSchema>

export const ListInferenceEventsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An opaque pagination token indicating where to continue the listing of inference executions. ',
        }),
      ]),
    ),
    InferenceEventSummaries: Type.Optional(
      Type.Intersect([
        InferenceEventSummariesSchema,
        Type.Any({
          description:
            'Provides an array of information about the individual inference events returned from the <code>ListInferenceEvents</code> operation, including scheduler used, event start time, event end time, diagnostics, and so on. ',
        }),
      ]),
    ),
  },
  { ref: 'ListInferenceEventsResponse' },
)

export type ListInferenceEventsResponse = Static<typeof ListInferenceEventsResponseSchema>

export const ListInferenceEventsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An opaque pagination token indicating where to continue the listing of inference events.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'Specifies the maximum number of inference events to list. ' }),
      ]),
    ),
    InferenceSchedulerName: Type.Intersect([
      InferenceSchedulerIdentifierSchema,
      Type.Any({
        description: 'The name of the inference scheduler for the inference events listed. ',
      }),
    ]),
    IntervalStartTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          ' Lookout for Equipment will return all the inference events with an end time equal to or greater than the start time given.',
      }),
    ]),
    IntervalEndTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'Returns all the inference events with an end start time equal to or greater than less than the end time given',
      }),
    ]),
  },
  { ref: 'ListInferenceEventsRequest' },
)

export type ListInferenceEventsRequest = Static<typeof ListInferenceEventsRequestSchema>

export const InferenceExecutionStatusSchema = Type.Union(
  [Type.Literal('IN_PROGRESS'), Type.Literal('SUCCESS'), Type.Literal('FAILED')],
  { ref: 'InferenceExecutionStatus' },
)

export type InferenceExecutionStatus = Static<typeof InferenceExecutionStatusSchema>

export const InferenceExecutionSummarySchema = Type.Object(
  {
    ModelName: Type.Optional(
      Type.Intersect([
        ModelNameSchema,
        Type.Any({
          description: 'The name of the ML model being used for the inference execution. ',
        }),
      ]),
    ),
    ModelArn: Type.Optional(
      Type.Intersect([
        ModelArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the ML model used for the inference execution. ',
        }),
      ]),
    ),
    InferenceSchedulerName: Type.Optional(
      Type.Intersect([
        InferenceSchedulerNameSchema,
        Type.Any({
          description:
            'The name of the inference scheduler being used for the inference execution. ',
        }),
      ]),
    ),
    InferenceSchedulerArn: Type.Optional(
      Type.Intersect([
        InferenceSchedulerArnSchema,
        Type.Any({
          description:
            ' The Amazon Resource Name (ARN) of the inference scheduler being used for the inference execution. ',
        }),
      ]),
    ),
    ScheduledStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Indicates the start time at which the inference scheduler began the specific inference execution. ',
        }),
      ]),
    ),
    DataStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Indicates the time reference in the dataset at which the inference execution began. ',
        }),
      ]),
    ),
    DataEndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Indicates the time reference in the dataset at which the inference execution stopped. ',
        }),
      ]),
    ),
    DataInputConfiguration: Type.Optional(
      Type.Intersect([
        InferenceInputConfigurationSchema,
        Type.Any({
          description:
            ' Specifies configuration information for the input data for the inference scheduler, including delimiter, format, and dataset location. ',
        }),
      ]),
    ),
    DataOutputConfiguration: Type.Optional(
      Type.Intersect([
        InferenceOutputConfigurationSchema,
        Type.Any({
          description:
            ' Specifies configuration information for the output results from for the inference execution, including the output Amazon S3 location. ',
        }),
      ]),
    ),
    CustomerResultObject: Type.Optional(
      Type.Intersect([S3ObjectSchema, Type.Any({ description: ' ' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        InferenceExecutionStatusSchema,
        Type.Any({ description: 'Indicates the status of the inference execution. ' }),
      ]),
    ),
    FailedReason: Type.Optional(
      Type.Intersect([
        BoundedLengthStringSchema,
        Type.Any({
          description: ' Specifies the reason for failure when an inference execution has failed. ',
        }),
      ]),
    ),
  },
  {
    ref: 'InferenceExecutionSummary',
    description:
      'Contains information about the specific inference execution, including input and output data configuration, inference scheduling information, status, and so on. ',
  },
)

export type InferenceExecutionSummary = Static<typeof InferenceExecutionSummarySchema>

export const InferenceExecutionSummariesSchema = Type.Array(InferenceExecutionSummarySchema, {
  ref: 'InferenceExecutionSummaries',
})

export type InferenceExecutionSummaries = Static<typeof InferenceExecutionSummariesSchema>

export const ListInferenceExecutionsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' An opaque pagination token indicating where to continue the listing of inference executions. ',
        }),
      ]),
    ),
    InferenceExecutionSummaries: Type.Optional(
      Type.Intersect([
        InferenceExecutionSummariesSchema,
        Type.Any({
          description:
            'Provides an array of information about the individual inference executions returned from the <code>ListInferenceExecutions</code> operation, including model used, inference scheduler, data configuration, and so on. ',
        }),
      ]),
    ),
  },
  { ref: 'ListInferenceExecutionsResponse' },
)

export type ListInferenceExecutionsResponse = Static<typeof ListInferenceExecutionsResponseSchema>

export const ListInferenceExecutionsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An opaque pagination token indicating where to continue the listing of inference executions.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'Specifies the maximum number of inference executions to list. ' }),
      ]),
    ),
    InferenceSchedulerName: Type.Intersect([
      InferenceSchedulerIdentifierSchema,
      Type.Any({
        description: 'The name of the inference scheduler for the inference execution listed. ',
      }),
    ]),
    DataStartTimeAfter: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time reference in the inferenced dataset after which Amazon Lookout for Equipment started the inference execution. ',
        }),
      ]),
    ),
    DataEndTimeBefore: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time reference in the inferenced dataset before which Amazon Lookout for Equipment stopped the inference execution. ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        InferenceExecutionStatusSchema,
        Type.Any({ description: 'The status of the inference execution. ' }),
      ]),
    ),
  },
  { ref: 'ListInferenceExecutionsRequest' },
)

export type ListInferenceExecutionsRequest = Static<typeof ListInferenceExecutionsRequestSchema>

export const InferenceSchedulerSummarySchema = Type.Object(
  {
    ModelName: Type.Optional(
      Type.Intersect([
        ModelNameSchema,
        Type.Any({ description: 'The name of the ML model used for the inference scheduler. ' }),
      ]),
    ),
    ModelArn: Type.Optional(
      Type.Intersect([
        ModelArnSchema,
        Type.Any({
          description:
            ' The Amazon Resource Name (ARN) of the ML model used by the inference scheduler. ',
        }),
      ]),
    ),
    InferenceSchedulerName: Type.Optional(
      Type.Intersect([
        InferenceSchedulerNameSchema,
        Type.Any({ description: 'The name of the inference scheduler. ' }),
      ]),
    ),
    InferenceSchedulerArn: Type.Optional(
      Type.Intersect([
        InferenceSchedulerArnSchema,
        Type.Any({ description: ' The Amazon Resource Name (ARN) of the inference scheduler. ' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        InferenceSchedulerStatusSchema,
        Type.Any({ description: 'Indicates the status of the inference scheduler. ' }),
      ]),
    ),
    DataDelayOffsetInMinutes: Type.Optional(
      Type.Intersect([
        DataDelayOffsetInMinutesSchema,
        Type.Any({
          description:
            "A period of time (in minutes) by which inference on the data is delayed after the data starts. For instance, if an offset delay time of five minutes was selected, inference will not begin on the data until the first data measurement after the five minute mark. For example, if five minutes is selected, the inference scheduler will wake up at the configured frequency with the additional five minute delay time to check the customer S3 bucket. The customer can upload data at the same frequency and they don't need to stop and restart the scheduler when uploading new data. ",
        }),
      ]),
    ),
    DataUploadFrequency: Type.Optional(
      Type.Intersect([
        DataUploadFrequencySchema,
        Type.Any({
          description:
            'How often data is uploaded to the source S3 bucket for the input data. This value is the length of time between data uploads. For instance, if you select 5 minutes, Amazon Lookout for Equipment will upload the real-time data to the source bucket once every 5 minutes. This frequency also determines how often Amazon Lookout for Equipment starts a scheduled inference on your data. In this example, it starts once every 5 minutes. ',
        }),
      ]),
    ),
    LatestInferenceResult: Type.Optional(
      Type.Intersect([
        LatestInferenceResultSchema,
        Type.Any({
          description:
            'Indicates whether the latest execution for the inference scheduler was Anomalous (anomalous events found) or Normal (no anomalous events found).',
        }),
      ]),
    ),
  },
  {
    ref: 'InferenceSchedulerSummary',
    description:
      'Contains information about the specific inference scheduler, including data delay offset, model name and ARN, status, and so on. ',
  },
)

export type InferenceSchedulerSummary = Static<typeof InferenceSchedulerSummarySchema>

export const InferenceSchedulerSummariesSchema = Type.Array(InferenceSchedulerSummarySchema, {
  ref: 'InferenceSchedulerSummaries',
})

export type InferenceSchedulerSummaries = Static<typeof InferenceSchedulerSummariesSchema>

export const ListInferenceSchedulersResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' An opaque pagination token indicating where to continue the listing of inference schedulers. ',
        }),
      ]),
    ),
    InferenceSchedulerSummaries: Type.Optional(
      Type.Intersect([
        InferenceSchedulerSummariesSchema,
        Type.Any({
          description:
            'Provides information about the specified inference scheduler, including data upload frequency, model name and ARN, and status. ',
        }),
      ]),
    ),
  },
  { ref: 'ListInferenceSchedulersResponse' },
)

export type ListInferenceSchedulersResponse = Static<typeof ListInferenceSchedulersResponseSchema>

export const ListInferenceSchedulersRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' An opaque pagination token indicating where to continue the listing of inference schedulers. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description: ' Specifies the maximum number of inference schedulers to list. ',
        }),
      ]),
    ),
    InferenceSchedulerNameBeginsWith: Type.Optional(
      Type.Intersect([
        InferenceSchedulerIdentifierSchema,
        Type.Any({
          description: 'The beginning of the name of the inference schedulers to be listed. ',
        }),
      ]),
    ),
    ModelName: Type.Optional(
      Type.Intersect([
        ModelNameSchema,
        Type.Any({
          description: 'The name of the ML model used by the inference scheduler to be listed. ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        InferenceSchedulerStatusSchema,
        Type.Any({
          description: 'Specifies the current status of the inference schedulers to list.',
        }),
      ]),
    ),
  },
  { ref: 'ListInferenceSchedulersRequest' },
)

export type ListInferenceSchedulersRequest = Static<typeof ListInferenceSchedulersRequestSchema>

export const LabelGroupSummarySchema = Type.Object(
  {
    LabelGroupName: Type.Optional(
      Type.Intersect([
        LabelGroupNameSchema,
        Type.Any({ description: ' The name of the label group. ' }),
      ]),
    ),
    LabelGroupArn: Type.Optional(
      Type.Intersect([
        LabelGroupArnSchema,
        Type.Any({ description: ' The ARN of the label group. ' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The time at which the label group was created. ' }),
      ]),
    ),
    UpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The time at which the label group was updated. ' }),
      ]),
    ),
  },
  { ref: 'LabelGroupSummary', description: ' Contains information about the label group. ' },
)

export type LabelGroupSummary = Static<typeof LabelGroupSummarySchema>

export const LabelGroupSummariesSchema = Type.Array(LabelGroupSummarySchema, {
  ref: 'LabelGroupSummaries',
})

export type LabelGroupSummaries = Static<typeof LabelGroupSummariesSchema>

export const ListLabelGroupsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' An opaque pagination token indicating where to continue the listing of label groups. ',
        }),
      ]),
    ),
    LabelGroupSummaries: Type.Optional(
      Type.Intersect([
        LabelGroupSummariesSchema,
        Type.Any({ description: ' A summary of the label groups. ' }),
      ]),
    ),
  },
  { ref: 'ListLabelGroupsResponse' },
)

export type ListLabelGroupsResponse = Static<typeof ListLabelGroupsResponseSchema>

export const ListLabelGroupsRequestSchema = Type.Object(
  {
    LabelGroupNameBeginsWith: Type.Optional(
      Type.Intersect([
        LabelGroupNameSchema,
        Type.Any({ description: ' The beginning of the name of the label groups to be listed. ' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' An opaque pagination token indicating where to continue the listing of label groups. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: ' Specifies the maximum number of label groups to list. ' }),
      ]),
    ),
  },
  { ref: 'ListLabelGroupsRequest' },
)

export type ListLabelGroupsRequest = Static<typeof ListLabelGroupsRequestSchema>

export const LabelSummarySchema = Type.Object(
  {
    LabelGroupName: Type.Optional(
      Type.Intersect([
        LabelGroupNameSchema,
        Type.Any({ description: ' The name of the label group. ' }),
      ]),
    ),
    LabelId: Type.Optional(
      Type.Intersect([LabelIdSchema, Type.Any({ description: ' The ID of the label. ' })]),
    ),
    LabelGroupArn: Type.Optional(
      Type.Intersect([
        LabelGroupArnSchema,
        Type.Any({ description: ' The ARN of the label group. ' }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The timestamp indicating the start of the label. ' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The timestamp indicating the end of the label. ' }),
      ]),
    ),
    Rating: Type.Optional(
      Type.Intersect([
        LabelRatingSchema,
        Type.Any({ description: ' Indicates whether a labeled event represents an anomaly. ' }),
      ]),
    ),
    FaultCode: Type.Optional(
      Type.Intersect([
        FaultCodeSchema,
        Type.Any({
          description:
            '<p> Indicates the type of anomaly associated with the label. </p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data.</p>',
        }),
      ]),
    ),
    Equipment: Type.Optional(
      Type.Intersect([
        EquipmentSchema,
        Type.Any({
          description: ' Indicates that a label pertains to a particular piece of equipment. ',
        }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The time at which the label was created. ' }),
      ]),
    ),
  },
  { ref: 'LabelSummary', description: ' Information about the label. ' },
)

export type LabelSummary = Static<typeof LabelSummarySchema>

export const LabelSummariesSchema = Type.Array(LabelSummarySchema, { ref: 'LabelSummaries' })

export type LabelSummaries = Static<typeof LabelSummariesSchema>

export const ListLabelsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' An opaque pagination token indicating where to continue the listing of datasets. ',
        }),
      ]),
    ),
    LabelSummaries: Type.Optional(
      Type.Intersect([
        LabelSummariesSchema,
        Type.Any({ description: ' A summary of the items in the label group. ' }),
      ]),
    ),
  },
  { ref: 'ListLabelsResponse' },
)

export type ListLabelsResponse = Static<typeof ListLabelsResponseSchema>

export const ListLabelsRequestSchema = Type.Object(
  {
    LabelGroupName: Type.Intersect([
      LabelGroupNameSchema,
      Type.Any({ description: ' Retruns the name of the label group. ' }),
    ]),
    IntervalStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' Returns all the labels with a end time equal to or later than the start time given. ',
        }),
      ]),
    ),
    IntervalEndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: ' Returns all labels with a start time earlier than the end time given. ',
        }),
      ]),
    ),
    FaultCode: Type.Optional(
      Type.Intersect([
        FaultCodeSchema,
        Type.Any({ description: ' Returns labels with a particular fault code. ' }),
      ]),
    ),
    Equipment: Type.Optional(
      Type.Intersect([
        EquipmentSchema,
        Type.Any({
          description: ' Lists the labels that pertain to a particular piece of equipment. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' An opaque pagination token indicating where to continue the listing of label groups. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: ' Specifies the maximum number of labels to list. ' }),
      ]),
    ),
  },
  { ref: 'ListLabelsRequest' },
)

export type ListLabelsRequest = Static<typeof ListLabelsRequestSchema>

export const ModelSummarySchema = Type.Object(
  {
    ModelName: Type.Optional(
      Type.Intersect([ModelNameSchema, Type.Any({ description: 'The name of the ML model. ' })]),
    ),
    ModelArn: Type.Optional(
      Type.Intersect([
        ModelArnSchema,
        Type.Any({ description: ' The Amazon Resource Name (ARN) of the ML model. ' }),
      ]),
    ),
    DatasetName: Type.Optional(
      Type.Intersect([
        DatasetNameSchema,
        Type.Any({ description: 'The name of the dataset being used for the ML model. ' }),
      ]),
    ),
    DatasetArn: Type.Optional(
      Type.Intersect([
        DatasetArnSchema,
        Type.Any({
          description: ' The Amazon Resource Name (ARN) of the dataset used to create the model. ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ModelStatusSchema,
        Type.Any({ description: 'Indicates the status of the ML model. ' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the specific model was created. ' }),
      ]),
    ),
  },
  {
    ref: 'ModelSummary',
    description:
      'Provides information about the specified ML model, including dataset and model names and ARNs, as well as status. ',
  },
)

export type ModelSummary = Static<typeof ModelSummarySchema>

export const ModelSummariesSchema = Type.Array(ModelSummarySchema, { ref: 'ModelSummaries' })

export type ModelSummaries = Static<typeof ModelSummariesSchema>

export const ListModelsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' An opaque pagination token indicating where to continue the listing of ML models. ',
        }),
      ]),
    ),
    ModelSummaries: Type.Optional(
      Type.Intersect([
        ModelSummariesSchema,
        Type.Any({
          description:
            'Provides information on the specified model, including created time, model and dataset ARNs, and status. ',
        }),
      ]),
    ),
  },
  { ref: 'ListModelsResponse' },
)

export type ListModelsResponse = Static<typeof ListModelsResponseSchema>

export const ListModelsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' An opaque pagination token indicating where to continue the listing of ML models. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: ' Specifies the maximum number of ML models to list. ' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ModelStatusSchema,
        Type.Any({ description: 'The status of the ML model. ' }),
      ]),
    ),
    ModelNameBeginsWith: Type.Optional(
      Type.Intersect([
        ModelNameSchema,
        Type.Any({ description: 'The beginning of the name of the ML models being listed. ' }),
      ]),
    ),
    DatasetNameBeginsWith: Type.Optional(
      Type.Intersect([
        DatasetNameSchema,
        Type.Any({
          description: 'The beginning of the name of the dataset of the ML models to be listed. ',
        }),
      ]),
    ),
  },
  { ref: 'ListModelsRequest' },
)

export type ListModelsRequest = Static<typeof ListModelsRequestSchema>

export const ComponentNameSchema = Type.String({
  ref: 'ComponentName',
  pattern: '^[0-9a-zA-Z._\\-]{1,200}$',
  minLength: 1,
  maxLength: 200,
})

export type ComponentName = Static<typeof ComponentNameSchema>

export const SensorNameSchema = Type.String({
  ref: 'SensorName',
  pattern: '^[0-9a-zA-Z:#$.\\-_]{1,200}$',
  minLength: 1,
  maxLength: 200,
})

export type SensorName = Static<typeof SensorNameSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const FloatSchema = Type.Number({ ref: 'Float' })

export type Float = Static<typeof FloatSchema>

export const CountPercentSchema = Type.Object(
  {
    Count: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: ' Indicates the count of occurences of the given statistic. ' }),
    ]),
    Percentage: Type.Intersect([
      FloatSchema,
      Type.Any({ description: ' Indicates the percentage of occurances of the given statistic. ' }),
    ]),
  },
  {
    ref: 'CountPercent',
    description: ' Entity that comprises information of count and percentage. ',
  },
)

export type CountPercent = Static<typeof CountPercentSchema>

export const StatisticalIssueStatusSchema = Type.Union(
  [Type.Literal('POTENTIAL_ISSUE_DETECTED'), Type.Literal('NO_ISSUE_DETECTED')],
  { ref: 'StatisticalIssueStatus' },
)

export type StatisticalIssueStatus = Static<typeof StatisticalIssueStatusSchema>

export const CategoricalValuesSchema = Type.Object(
  {
    Status: Type.Intersect([
      StatisticalIssueStatusSchema,
      Type.Any({
        description:
          ' Indicates whether there is a potential data issue related to categorical values. ',
      }),
    ]),
    NumberOfCategory: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: ' Indicates the number of categories in the data. ' }),
      ]),
    ),
  },
  {
    ref: 'CategoricalValues',
    description: ' Entity that comprises information on categorical values in data. ',
  },
)

export type CategoricalValues = Static<typeof CategoricalValuesSchema>

export const MultipleOperatingModesSchema = Type.Object(
  {
    Status: Type.Intersect([
      StatisticalIssueStatusSchema,
      Type.Any({
        description:
          ' Indicates whether there is a potential data issue related to having multiple operating modes. ',
      }),
    ]),
  },
  {
    ref: 'MultipleOperatingModes',
    description: ' Entity that comprises information on operating modes in data. ',
  },
)

export type MultipleOperatingModes = Static<typeof MultipleOperatingModesSchema>

export const LargeTimestampGapsSchema = Type.Object(
  {
    Status: Type.Intersect([
      StatisticalIssueStatusSchema,
      Type.Any({
        description:
          ' Indicates whether there is a potential data issue related to large gaps in timestamps. ',
      }),
    ]),
    NumberOfLargeTimestampGaps: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: ' Indicates the number of large timestamp gaps, if there are any. ',
        }),
      ]),
    ),
    MaxTimestampGapInDays: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: ' Indicates the size of the largest timestamp gap, in days. ' }),
      ]),
    ),
  },
  {
    ref: 'LargeTimestampGaps',
    description:
      ' Entity that comprises information on large gaps between consecutive timestamps in data. ',
  },
)

export type LargeTimestampGaps = Static<typeof LargeTimestampGapsSchema>

export const MonotonicitySchema = Type.Union(
  [Type.Literal('DECREASING'), Type.Literal('INCREASING'), Type.Literal('STATIC')],
  { ref: 'Monotonicity' },
)

export type Monotonicity = Static<typeof MonotonicitySchema>

export const MonotonicValuesSchema = Type.Object(
  {
    Status: Type.Intersect([
      StatisticalIssueStatusSchema,
      Type.Any({
        description:
          ' Indicates whether there is a potential data issue related to having monotonic values. ',
      }),
    ]),
    Monotonicity: Type.Optional(
      Type.Intersect([
        MonotonicitySchema,
        Type.Any({
          description:
            ' Indicates the monotonicity of values. Can be INCREASING, DECREASING, or STATIC. ',
        }),
      ]),
    ),
  },
  {
    ref: 'MonotonicValues',
    description: ' Entity that comprises information on monotonic values in the data. ',
  },
)

export type MonotonicValues = Static<typeof MonotonicValuesSchema>

export const SensorStatisticsSummarySchema = Type.Object(
  {
    ComponentName: Type.Optional(
      Type.Intersect([
        ComponentNameSchema,
        Type.Any({
          description:
            ' Name of the component to which the particular sensor belongs for which the statistics belong to. ',
        }),
      ]),
    ),
    SensorName: Type.Optional(
      Type.Intersect([
        SensorNameSchema,
        Type.Any({ description: ' Name of the sensor that the statistics belong to. ' }),
      ]),
    ),
    DataExists: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            ' Parameter that indicates whether data exists for the sensor that the statistics belong to. ',
        }),
      ]),
    ),
    MissingValues: Type.Optional(
      Type.Intersect([
        CountPercentSchema,
        Type.Any({
          description:
            ' Parameter that describes the total number of, and percentage of, values that are missing for the sensor that the statistics belong to. ',
        }),
      ]),
    ),
    InvalidValues: Type.Optional(
      Type.Intersect([
        CountPercentSchema,
        Type.Any({
          description:
            ' Parameter that describes the total number of, and percentage of, values that are invalid for the sensor that the statistics belong to. ',
        }),
      ]),
    ),
    InvalidDateEntries: Type.Optional(
      Type.Intersect([
        CountPercentSchema,
        Type.Any({
          description:
            ' Parameter that describes the total number of invalid date entries associated with the sensor that the statistics belong to. ',
        }),
      ]),
    ),
    DuplicateTimestamps: Type.Optional(
      Type.Intersect([
        CountPercentSchema,
        Type.Any({
          description:
            ' Parameter that describes the total number of duplicate timestamp records associated with the sensor that the statistics belong to. ',
        }),
      ]),
    ),
    CategoricalValues: Type.Optional(
      Type.Intersect([
        CategoricalValuesSchema,
        Type.Any({
          description:
            ' Parameter that describes potential risk about whether data associated with the sensor is categorical. ',
        }),
      ]),
    ),
    MultipleOperatingModes: Type.Optional(
      Type.Intersect([
        MultipleOperatingModesSchema,
        Type.Any({
          description:
            ' Parameter that describes potential risk about whether data associated with the sensor has more than one operating mode. ',
        }),
      ]),
    ),
    LargeTimestampGaps: Type.Optional(
      Type.Intersect([
        LargeTimestampGapsSchema,
        Type.Any({
          description:
            ' Parameter that describes potential risk about whether data associated with the sensor contains one or more large gaps between consecutive timestamps. ',
        }),
      ]),
    ),
    MonotonicValues: Type.Optional(
      Type.Intersect([
        MonotonicValuesSchema,
        Type.Any({
          description:
            ' Parameter that describes potential risk about whether data associated with the sensor is mostly monotonic. ',
        }),
      ]),
    ),
    DataStartTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' Indicates the time reference to indicate the beginning of valid data associated with the sensor that the statistics belong to. ',
        }),
      ]),
    ),
    DataEndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' Indicates the time reference to indicate the end of valid data associated with the sensor that the statistics belong to. ',
        }),
      ]),
    ),
  },
  {
    ref: 'SensorStatisticsSummary',
    description:
      ' Summary of ingestion statistics like whether data exists, number of missing values, number of invalid values and so on related to the particular sensor. ',
  },
)

export type SensorStatisticsSummary = Static<typeof SensorStatisticsSummarySchema>

export const SensorStatisticsSummariesSchema = Type.Array(SensorStatisticsSummarySchema, {
  ref: 'SensorStatisticsSummaries',
})

export type SensorStatisticsSummaries = Static<typeof SensorStatisticsSummariesSchema>

export const ListSensorStatisticsResponseSchema = Type.Object(
  {
    SensorStatisticsSummaries: Type.Optional(
      Type.Intersect([
        SensorStatisticsSummariesSchema,
        Type.Any({
          description:
            'Provides ingestion-based statistics regarding the specified sensor with respect to various validation types, such as whether data exists, the number and percentage of missing values, and the number and percentage of duplicate timestamps. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An opaque pagination token indicating where to continue the listing of sensor statistics. ',
        }),
      ]),
    ),
  },
  { ref: 'ListSensorStatisticsResponse' },
)

export type ListSensorStatisticsResponse = Static<typeof ListSensorStatisticsResponseSchema>

export const ListSensorStatisticsRequestSchema = Type.Object(
  {
    DatasetName: Type.Intersect([
      DatasetNameSchema,
      Type.Any({
        description: ' The name of the dataset associated with the list of Sensor Statistics. ',
      }),
    ]),
    IngestionJobId: Type.Optional(
      Type.Intersect([
        IngestionJobIdSchema,
        Type.Any({
          description:
            ' The ingestion job id associated with the list of Sensor Statistics. To get sensor statistics for a particular ingestion job id, both dataset name and ingestion job id must be submitted as inputs. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description: 'Specifies the maximum number of sensors for which to retrieve statistics. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An opaque pagination token indicating where to continue the listing of sensor statistics. ',
        }),
      ]),
    ),
  },
  { ref: 'ListSensorStatisticsRequest' },
)

export type ListSensorStatisticsRequest = Static<typeof ListSensorStatisticsRequestSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: ' Any tags associated with the resource. ' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceArnSchema = Type.String({
  ref: 'AmazonResourceArn',
  minLength: 1,
  maxLength: 1011,
})

export type AmazonResourceArn = Static<typeof AmazonResourceArnSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      AmazonResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource (such as the dataset or model) that is the focus of the <code>ListTagsForResource</code> operation. ',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const StartDataIngestionJobResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        IngestionJobIdSchema,
        Type.Any({ description: 'Indicates the job ID of the data ingestion job. ' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        IngestionJobStatusSchema,
        Type.Any({
          description: 'Indicates the status of the <code>StartDataIngestionJob</code> operation. ',
        }),
      ]),
    ),
  },
  { ref: 'StartDataIngestionJobResponse' },
)

export type StartDataIngestionJobResponse = Static<typeof StartDataIngestionJobResponseSchema>

export const StartDataIngestionJobRequestSchema = Type.Object(
  {
    DatasetName: Type.Intersect([
      DatasetIdentifierSchema,
      Type.Any({ description: 'The name of the dataset being used by the data ingestion job. ' }),
    ]),
    IngestionInputConfiguration: Type.Intersect([
      IngestionInputConfigurationSchema,
      Type.Any({
        description:
          ' Specifies information for the input data for the data ingestion job, including dataset S3 location. ',
      }),
    ]),
    RoleArn: Type.Intersect([
      IamRoleArnSchema,
      Type.Any({
        description:
          ' The Amazon Resource Name (ARN) of a role with permission to access the data source for the data ingestion job. ',
      }),
    ]),
    ClientToken: Type.Intersect([
      IdempotenceTokenSchema,
      Type.Any({
        description:
          ' A unique identifier for the request. If you do not set the client request token, Amazon Lookout for Equipment generates one. ',
      }),
    ]),
  },
  { ref: 'StartDataIngestionJobRequest' },
)

export type StartDataIngestionJobRequest = Static<typeof StartDataIngestionJobRequestSchema>

export const StartInferenceSchedulerResponseSchema = Type.Object(
  {
    ModelArn: Type.Optional(
      Type.Intersect([
        ModelArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the ML model being used by the inference scheduler. ',
        }),
      ]),
    ),
    ModelName: Type.Optional(
      Type.Intersect([
        ModelNameSchema,
        Type.Any({
          description: 'The name of the ML model being used by the inference scheduler. ',
        }),
      ]),
    ),
    InferenceSchedulerName: Type.Optional(
      Type.Intersect([
        InferenceSchedulerNameSchema,
        Type.Any({ description: 'The name of the inference scheduler being started. ' }),
      ]),
    ),
    InferenceSchedulerArn: Type.Optional(
      Type.Intersect([
        InferenceSchedulerArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the inference scheduler being started. ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        InferenceSchedulerStatusSchema,
        Type.Any({ description: 'Indicates the status of the inference scheduler. ' }),
      ]),
    ),
  },
  { ref: 'StartInferenceSchedulerResponse' },
)

export type StartInferenceSchedulerResponse = Static<typeof StartInferenceSchedulerResponseSchema>

export const StartInferenceSchedulerRequestSchema = Type.Object(
  {
    InferenceSchedulerName: Type.Intersect([
      InferenceSchedulerIdentifierSchema,
      Type.Any({ description: 'The name of the inference scheduler to be started. ' }),
    ]),
  },
  { ref: 'StartInferenceSchedulerRequest' },
)

export type StartInferenceSchedulerRequest = Static<typeof StartInferenceSchedulerRequestSchema>

export const StopInferenceSchedulerResponseSchema = Type.Object(
  {
    ModelArn: Type.Optional(
      Type.Intersect([
        ModelArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the ML model used by the inference scheduler being stopped. ',
        }),
      ]),
    ),
    ModelName: Type.Optional(
      Type.Intersect([
        ModelNameSchema,
        Type.Any({
          description: 'The name of the ML model used by the inference scheduler being stopped. ',
        }),
      ]),
    ),
    InferenceSchedulerName: Type.Optional(
      Type.Intersect([
        InferenceSchedulerNameSchema,
        Type.Any({ description: 'The name of the inference scheduler being stopped. ' }),
      ]),
    ),
    InferenceSchedulerArn: Type.Optional(
      Type.Intersect([
        InferenceSchedulerArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the inference schedule being stopped. ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        InferenceSchedulerStatusSchema,
        Type.Any({ description: 'Indicates the status of the inference scheduler. ' }),
      ]),
    ),
  },
  { ref: 'StopInferenceSchedulerResponse' },
)

export type StopInferenceSchedulerResponse = Static<typeof StopInferenceSchedulerResponseSchema>

export const StopInferenceSchedulerRequestSchema = Type.Object(
  {
    InferenceSchedulerName: Type.Intersect([
      InferenceSchedulerIdentifierSchema,
      Type.Any({ description: 'The name of the inference scheduler to be stopped. ' }),
    ]),
  },
  { ref: 'StopInferenceSchedulerRequest' },
)

export type StopInferenceSchedulerRequest = Static<typeof StopInferenceSchedulerRequestSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      AmazonResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the specific resource to which the tag should be associated. ',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          'The tag or tags to be associated with a specific resource. Both the tag key and value are specified. ',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 0,
  maxItems: 200,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      AmazonResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource to which the tag is currently associated. ',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({
        description: 'Specifies the key of the tag to be removed from a specified resource. ',
      }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateInferenceSchedulerRequestSchema = Type.Object(
  {
    InferenceSchedulerName: Type.Intersect([
      InferenceSchedulerIdentifierSchema,
      Type.Any({ description: 'The name of the inference scheduler to be updated. ' }),
    ]),
    DataDelayOffsetInMinutes: Type.Optional(
      Type.Intersect([
        DataDelayOffsetInMinutesSchema,
        Type.Any({
          description:
            " A period of time (in minutes) by which inference on the data is delayed after the data starts. For instance, if you select an offset delay time of five minutes, inference will not begin on the data until the first data measurement after the five minute mark. For example, if five minutes is selected, the inference scheduler will wake up at the configured frequency with the additional five minute delay time to check the customer S3 bucket. The customer can upload data at the same frequency and they don't need to stop and restart the scheduler when uploading new data.",
        }),
      ]),
    ),
    DataUploadFrequency: Type.Optional(
      Type.Intersect([
        DataUploadFrequencySchema,
        Type.Any({
          description:
            'How often data is uploaded to the source S3 bucket for the input data. The value chosen is the length of time between data uploads. For instance, if you select 5 minutes, Amazon Lookout for Equipment will upload the real-time data to the source bucket once every 5 minutes. This frequency also determines how often Amazon Lookout for Equipment starts a scheduled inference on your data. In this example, it starts once every 5 minutes. ',
        }),
      ]),
    ),
    DataInputConfiguration: Type.Optional(
      Type.Intersect([
        InferenceInputConfigurationSchema,
        Type.Any({
          description:
            ' Specifies information for the input data for the inference scheduler, including delimiter, format, and dataset location. ',
        }),
      ]),
    ),
    DataOutputConfiguration: Type.Optional(
      Type.Intersect([
        InferenceOutputConfigurationSchema,
        Type.Any({
          description:
            ' Specifies information for the output results from the inference scheduler, including the output S3 location. ',
        }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            ' The Amazon Resource Name (ARN) of a role with permission to access the data source for the inference scheduler. ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateInferenceSchedulerRequest' },
)

export type UpdateInferenceSchedulerRequest = Static<typeof UpdateInferenceSchedulerRequestSchema>

export const UpdateLabelGroupRequestSchema = Type.Object(
  {
    LabelGroupName: Type.Intersect([
      LabelGroupNameSchema,
      Type.Any({ description: ' The name of the label group to be updated. ' }),
    ]),
    FaultCodes: Type.Optional(
      Type.Intersect([
        FaultCodesSchema,
        Type.Any({
          description:
            '<p> Updates the code indicating the type of anomaly associated with the label. </p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateLabelGroupRequest' },
)

export type UpdateLabelGroupRequest = Static<typeof UpdateLabelGroupRequestSchema>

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
