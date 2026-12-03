import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DatasetNameSchema = type('string')
  .and(/^[0-9a-zA-Z_-]{1,200}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type DatasetName = typeof DatasetNameSchema.infer

export const DatasetArnSchema = type('string')
  .and(/arn:aws(-[^:]+)?:lookoutequipment:[a-zA-Z0-9\-]*:[0-9]{12}:dataset\/.+/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type DatasetArn = typeof DatasetArnSchema.infer

export const DatasetStatusSchema = type("'CREATED' | 'INGESTION_IN_PROGRESS' | 'ACTIVE'")

export type DatasetStatus = typeof DatasetStatusSchema.infer

export const CreateDatasetResponseSchema = type({
  'DatasetName?': type(DatasetNameSchema).and(
    type('unknown').describe('The name of the dataset being created. '),
  ),
  'DatasetArn?': type(DatasetArnSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the dataset being created. '),
  ),
  'Status?': type(DatasetStatusSchema).and(
    type('unknown').describe('Indicates the status of the <code>CreateDataset</code> operation. '),
  ),
})

export type CreateDatasetResponse = typeof CreateDatasetResponseSchema.infer

export const InlineDataSchemaSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000000 || ctx.mustBe('at most 1000000 characters'))

export type InlineDataSchema = typeof InlineDataSchemaSchema.infer

export const DatasetSchemaSchema = type({
  'InlineDataSchema?': type(InlineDataSchemaSchema).and(type('unknown').describe(' ')),
}).describe('Provides information about the data schema used with the given dataset. ')

export type DatasetSchema = typeof DatasetSchemaSchema.infer

export const NameOrArnSchema = type('string')
  .and(/^[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,2048}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type NameOrArn = typeof NameOrArnSchema.infer

export const IdempotenceTokenSchema = type('string')
  .and(/\p{ASCII}{1,256}/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type IdempotenceToken = typeof IdempotenceTokenSchema.infer

export const TagKeySchema = type('string')
  .and(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/[\s\w+-=\.:\/@]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(type('unknown').describe('The key for the specified tag. ')),
  Value: type(TagValueSchema).and(type('unknown').describe('The value for the specified tag. ')),
}).describe('A tag is a key-value pair that can be added to a resource as metadata. ')

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagList = typeof TagListSchema.infer

export const CreateDatasetRequestSchema = type({
  DatasetName: type(DatasetNameSchema).and(
    type('unknown').describe('The name of the dataset being created. '),
  ),
  'DatasetSchema?': type(DatasetSchemaSchema).and(
    type('unknown').describe(
      'A JSON description of the data that is in each time series dataset, including names, column names, and data types. ',
    ),
  ),
  'ServerSideKmsKeyId?': type(NameOrArnSchema).and(
    type('unknown').describe(
      'Provides the identifier of the KMS key used to encrypt dataset data by Amazon Lookout for Equipment. ',
    ),
  ),
  ClientToken: type(IdempotenceTokenSchema).and(
    type('unknown').describe(
      ' A unique identifier for the request. If you do not set the client request token, Amazon Lookout for Equipment generates one. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Any tags associated with the ingested data described in the dataset. ',
    ),
  ),
})

export type CreateDatasetRequest = typeof CreateDatasetRequestSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const InferenceSchedulerArnSchema = type('string')
  .and(/arn:aws(-[^:]+)?:lookoutequipment:[a-zA-Z0-9\-]*:[0-9]{12}:inference-scheduler\/.+/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type InferenceSchedulerArn = typeof InferenceSchedulerArnSchema.infer

export const InferenceSchedulerNameSchema = type('string')
  .and(/^[0-9a-zA-Z_-]{1,200}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type InferenceSchedulerName = typeof InferenceSchedulerNameSchema.infer

export const InferenceSchedulerStatusSchema = type("'PENDING' | 'RUNNING' | 'STOPPING' | 'STOPPED'")

export type InferenceSchedulerStatus = typeof InferenceSchedulerStatusSchema.infer

export const CreateInferenceSchedulerResponseSchema = type({
  'InferenceSchedulerArn?': type(InferenceSchedulerArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the inference scheduler being created. ',
    ),
  ),
  'InferenceSchedulerName?': type(InferenceSchedulerNameSchema).and(
    type('unknown').describe('The name of inference scheduler being created. '),
  ),
  'Status?': type(InferenceSchedulerStatusSchema).and(
    type('unknown').describe(
      'Indicates the status of the <code>CreateInferenceScheduler</code> operation. ',
    ),
  ),
})

export type CreateInferenceSchedulerResponse = typeof CreateInferenceSchedulerResponseSchema.infer

export const ModelNameSchema = type('string')
  .and(/^[0-9a-zA-Z_-]{1,200}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type ModelName = typeof ModelNameSchema.infer

export const DataDelayOffsetInMinutesSchema = type('number.integer >= 0 & number.integer <= 60')

export type DataDelayOffsetInMinutes = typeof DataDelayOffsetInMinutesSchema.infer

export const DataUploadFrequencySchema = type("'PT5M' | 'PT10M' | 'PT15M' | 'PT30M' | 'PT1H'")

export type DataUploadFrequency = typeof DataUploadFrequencySchema.infer

export const S3BucketSchema = type('string')
  .and(/^[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9]$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type S3Bucket = typeof S3BucketSchema.infer

export const S3PrefixSchema = type('string')
  .and(/(^$)|([\u0009\u000A\u000D\u0020-\u00FF]{1,1023}\/$)/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3Prefix = typeof S3PrefixSchema.infer

export const InferenceS3InputConfigurationSchema = type({
  Bucket: type(S3BucketSchema).and(
    type('unknown').describe('The bucket containing the input dataset for the inference. '),
  ),
  'Prefix?': type(S3PrefixSchema).and(
    type('unknown').describe(
      'The prefix for the S3 bucket used for the input data for the inference. ',
    ),
  ),
}).describe(
  ' Specifies configuration information for the input data for the inference, including input data S3 location. ',
)

export type InferenceS3InputConfiguration = typeof InferenceS3InputConfigurationSchema.infer

export const TimeZoneOffsetSchema = type('string').and(/^(\+|\-)[0-9]{2}\:[0-9]{2}$/)

export type TimeZoneOffset = typeof TimeZoneOffsetSchema.infer

export const FileNameTimestampFormatSchema = type('string').and(
  /^EPOCH|yyyy-MM-dd-HH-mm-ss|yyyyMMddHHmmss$/,
)

export type FileNameTimestampFormat = typeof FileNameTimestampFormatSchema.infer

export const ComponentTimestampDelimiterSchema = type('string')
  .and(/^(\-|\_|\s)?$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'))

export type ComponentTimestampDelimiter = typeof ComponentTimestampDelimiterSchema.infer

export const InferenceInputNameConfigurationSchema = type({
  'TimestampFormat?': type(FileNameTimestampFormatSchema).and(
    type('unknown').describe(
      'The format of the timestamp, whether Epoch time, or standard, with or without hyphens (-). ',
    ),
  ),
  'ComponentTimestampDelimiter?': type(ComponentTimestampDelimiterSchema).and(
    type('unknown').describe('Indicates the delimiter character used between items in the data. '),
  ),
}).describe(
  'Specifies configuration information for the input data for the inference, including timestamp format and delimiter. ',
)

export type InferenceInputNameConfiguration = typeof InferenceInputNameConfigurationSchema.infer

export const InferenceInputConfigurationSchema = type({
  'S3InputConfiguration?': type(InferenceS3InputConfigurationSchema).and(
    type('unknown').describe(
      ' Specifies configuration information for the input data for the inference, including Amazon S3 location of input data.',
    ),
  ),
  'InputTimeZoneOffset?': type(TimeZoneOffsetSchema).and(
    type('unknown').describe(
      'Indicates the difference between your time zone and Coordinated Universal Time (UTC).',
    ),
  ),
  'InferenceInputNameConfiguration?': type(InferenceInputNameConfigurationSchema).and(
    type('unknown').describe(
      'Specifies configuration information for the input data for the inference, including timestamp format and delimiter. ',
    ),
  ),
}).describe(
  'Specifies configuration information for the input data for the inference, including Amazon S3 location of input data.. ',
)

export type InferenceInputConfiguration = typeof InferenceInputConfigurationSchema.infer

export const InferenceS3OutputConfigurationSchema = type({
  Bucket: type(S3BucketSchema).and(
    type('unknown').describe(' The bucket containing the output results from the inference '),
  ),
  'Prefix?': type(S3PrefixSchema).and(
    type('unknown').describe(
      ' The prefix for the S3 bucket used for the output results from the inference. ',
    ),
  ),
}).describe(
  ' Specifies configuration information for the output results from the inference, including output S3 location. ',
)

export type InferenceS3OutputConfiguration = typeof InferenceS3OutputConfigurationSchema.infer

export const InferenceOutputConfigurationSchema = type({
  S3OutputConfiguration: type(InferenceS3OutputConfigurationSchema).and(
    type('unknown').describe(
      ' Specifies configuration information for the output results from for the inference, output S3 location. ',
    ),
  ),
  'KmsKeyId?': type(NameOrArnSchema).and(
    type('unknown').describe(
      'The ID number for the AWS KMS key used to encrypt the inference output. ',
    ),
  ),
}).describe(
  ' Specifies configuration information for the output results from for the inference, including KMS key ID and output S3 location. ',
)

export type InferenceOutputConfiguration = typeof InferenceOutputConfigurationSchema.infer

export const IamRoleArnSchema = type('string')
  .and(/arn:aws(-[^:]+)?:iam::[0-9]{12}:role\/.+/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type IamRoleArn = typeof IamRoleArnSchema.infer

export const CreateInferenceSchedulerRequestSchema = type({
  ModelName: type(ModelNameSchema).and(
    type('unknown').describe(
      'The name of the previously trained ML model being used to create the inference scheduler. ',
    ),
  ),
  InferenceSchedulerName: type(InferenceSchedulerNameSchema).and(
    type('unknown').describe('The name of the inference scheduler being created. '),
  ),
  'DataDelayOffsetInMinutes?': type(DataDelayOffsetInMinutesSchema).and(
    type('unknown').describe(
      '<p>The interval (in minutes) of planned delay at the start of each inference segment. For example, if inference is set to run every ten minutes, the delay is set to five minutes and the time is 09:08. The inference scheduler will wake up at the configured interval (which, without a delay configured, would be 09:10) plus the additional five minute delay time (so 09:15) to check your Amazon S3 bucket. The delay provides a buffer for you to upload data at the same frequency, so that you don\'t have to stop and restart the scheduler when uploading new data.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lookout-for-equipment/latest/ug/understanding-inference-process.html">Understanding the inference process</a>.</p>',
    ),
  ),
  DataUploadFrequency: type(DataUploadFrequencySchema).and(
    type('unknown').describe(
      '<p> How often data is uploaded to the source Amazon S3 bucket for the input data. The value chosen is the length of time between data uploads. For instance, if you select 5 minutes, Amazon Lookout for Equipment will upload the real-time data to the source bucket once every 5 minutes. This frequency also determines how often Amazon Lookout for Equipment runs inference on your data.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lookout-for-equipment/latest/ug/understanding-inference-process.html">Understanding the inference process</a>.</p>',
    ),
  ),
  DataInputConfiguration: type(InferenceInputConfigurationSchema).and(
    type('unknown').describe(
      'Specifies configuration information for the input data for the inference scheduler, including delimiter, format, and dataset location. ',
    ),
  ),
  DataOutputConfiguration: type(InferenceOutputConfigurationSchema).and(
    type('unknown').describe(
      'Specifies configuration information for the output results for the inference scheduler, including the S3 location for the output. ',
    ),
  ),
  RoleArn: type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of a role with permission to access the data source being used for the inference. ',
    ),
  ),
  'ServerSideKmsKeyId?': type(NameOrArnSchema).and(
    type('unknown').describe(
      'Provides the identifier of the KMS key used to encrypt inference scheduler data by Amazon Lookout for Equipment. ',
    ),
  ),
  ClientToken: type(IdempotenceTokenSchema).and(
    type('unknown').describe(
      ' A unique identifier for the request. If you do not set the client request token, Amazon Lookout for Equipment generates one. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('Any tags associated with the inference scheduler. '),
  ),
})

export type CreateInferenceSchedulerRequest = typeof CreateInferenceSchedulerRequestSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const LabelIdSchema = type('string')
  .and(/[A-Fa-f0-9]{0,32}/)
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type LabelId = typeof LabelIdSchema.infer

export const CreateLabelResponseSchema = type({
  'LabelId?': type(LabelIdSchema).and(
    type('unknown').describe(' The ID of the label that you have created. '),
  ),
})

export type CreateLabelResponse = typeof CreateLabelResponseSchema.infer

export const LabelGroupNameSchema = type('string')
  .and(/^[0-9a-zA-Z_-]{1,200}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type LabelGroupName = typeof LabelGroupNameSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const LabelRatingSchema = type("'ANOMALY' | 'NO_ANOMALY' | 'NEUTRAL'")

export type LabelRating = typeof LabelRatingSchema.infer

export const FaultCodeSchema = type('string')
  .and(/[\P{M}\p{M}]{1,100}/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type FaultCode = typeof FaultCodeSchema.infer

export const CommentsSchema = type('string')
  .and(/[\P{M}\p{M}]{1,2560}/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2560 || ctx.mustBe('at most 2560 characters'))

export type Comments = typeof CommentsSchema.infer

export const EquipmentSchema = type('string')
  .and(/[\P{M}\p{M}]{1,200}/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type Equipment = typeof EquipmentSchema.infer

export const CreateLabelRequestSchema = type({
  LabelGroupName: type(LabelGroupNameSchema).and(
    type('unknown').describe(
      '<p> The name of a group of labels. </p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data. </p>',
    ),
  ),
  StartTime: type(TimestampSchema).and(
    type('unknown').describe(' The start time of the labeled event. '),
  ),
  EndTime: type(TimestampSchema).and(
    type('unknown').describe(' The end time of the labeled event. '),
  ),
  Rating: type(LabelRatingSchema).and(
    type('unknown').describe(' Indicates whether a labeled event represents an anomaly. '),
  ),
  'FaultCode?': type(FaultCodeSchema).and(
    type('unknown').describe(
      '<p> Provides additional information about the label. The fault code must be defined in the FaultCodes attribute of the label group.</p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data. </p>',
    ),
  ),
  'Notes?': type(CommentsSchema).and(
    type('unknown').describe(
      '<p> Metadata providing additional information about the label. </p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data.</p>',
    ),
  ),
  'Equipment?': type(EquipmentSchema).and(
    type('unknown').describe(
      '<p> Indicates that a label pertains to a particular piece of equipment. </p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data.</p>',
    ),
  ),
  ClientToken: type(IdempotenceTokenSchema).and(
    type('unknown').describe(
      ' A unique identifier for the request to create a label. If you do not set the client request token, Lookout for Equipment generates one. ',
    ),
  ),
})

export type CreateLabelRequest = typeof CreateLabelRequestSchema.infer

export const LabelGroupArnSchema = type('string')
  .and(/arn:aws(-[^:]+)?:lookoutequipment:[a-zA-Z0-9\-]*:[0-9]{12}:label-group\/.+/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type LabelGroupArn = typeof LabelGroupArnSchema.infer

export const CreateLabelGroupResponseSchema = type({
  'LabelGroupName?': type(LabelGroupNameSchema).and(
    type('unknown').describe(
      ' The name of the label group that you have created. Data in this field will be retained for service usage. Follow best practices for the security of your data. ',
    ),
  ),
  'LabelGroupArn?': type(LabelGroupArnSchema).and(
    type('unknown').describe(' The ARN of the label group that you have created. '),
  ),
})

export type CreateLabelGroupResponse = typeof CreateLabelGroupResponseSchema.infer

export const FaultCodesSchema = type(type(FaultCodeSchema).array()).and(
  type('0 <= unknown[] <= 50'),
)

export type FaultCodes = typeof FaultCodesSchema.infer

export const CreateLabelGroupRequestSchema = type({
  LabelGroupName: type(LabelGroupNameSchema).and(
    type('unknown').describe(
      '<p> Names a group of labels.</p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data. </p>',
    ),
  ),
  'FaultCodes?': type(FaultCodesSchema).and(
    type('unknown').describe(
      '<p> The acceptable fault codes (indicating the type of anomaly associated with the label) that can be used with this label group.</p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data.</p>',
    ),
  ),
  ClientToken: type(IdempotenceTokenSchema).and(
    type('unknown').describe(
      ' A unique identifier for the request to create a label group. If you do not set the client request token, Lookout for Equipment generates one. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p> Tags that provide metadata about the label group you are creating. </p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data.</p>',
    ),
  ),
})

export type CreateLabelGroupRequest = typeof CreateLabelGroupRequestSchema.infer

export const ModelArnSchema = type('string')
  .and(/arn:aws(-[^:]+)?:lookoutequipment:[a-zA-Z0-9\-]*:[0-9]{12}:model\/.+/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ModelArn = typeof ModelArnSchema.infer

export const ModelStatusSchema = type("'IN_PROGRESS' | 'SUCCESS' | 'FAILED'")

export type ModelStatus = typeof ModelStatusSchema.infer

export const CreateModelResponseSchema = type({
  'ModelArn?': type(ModelArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the model being created. '),
  ),
  'Status?': type(ModelStatusSchema).and(
    type('unknown').describe('Indicates the status of the <code>CreateModel</code> operation. '),
  ),
})

export type CreateModelResponse = typeof CreateModelResponseSchema.infer

export const DatasetIdentifierSchema = type('string')
  .and(/^[0-9a-zA-Z_-]{1,200}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type DatasetIdentifier = typeof DatasetIdentifierSchema.infer

export const LabelsS3InputConfigurationSchema = type({
  Bucket: type(S3BucketSchema).and(
    type('unknown').describe('The name of the S3 bucket holding the label data. '),
  ),
  'Prefix?': type(S3PrefixSchema).and(
    type('unknown').describe(' The prefix for the S3 bucket used for the label data. '),
  ),
}).describe(
  'The location information (prefix and bucket name) for the s3 location being used for label data. ',
)

export type LabelsS3InputConfiguration = typeof LabelsS3InputConfigurationSchema.infer

export const LabelsInputConfigurationSchema = type({
  'S3InputConfiguration?': type(LabelsS3InputConfigurationSchema).and(
    type('unknown').describe(
      'Contains location information for the S3 location being used for label data. ',
    ),
  ),
  'LabelGroupName?': type(LabelGroupNameSchema).and(
    type('unknown').describe(' The name of the label group to be used for label data. '),
  ),
}).describe(
  'Contains the configuration information for the S3 location being used to hold label data. ',
)

export type LabelsInputConfiguration = typeof LabelsInputConfigurationSchema.infer

export const TargetSamplingRateSchema = type(
  "'PT1S' | 'PT5S' | 'PT10S' | 'PT15S' | 'PT30S' | 'PT1M' | 'PT5M' | 'PT10M' | 'PT15M' | 'PT30M' | 'PT1H'",
)

export type TargetSamplingRate = typeof TargetSamplingRateSchema.infer

export const DataPreProcessingConfigurationSchema = type({
  'TargetSamplingRate?': type(TargetSamplingRateSchema).and(
    type('unknown').describe(
      '<p>The sampling rate of the data after post processing by Amazon Lookout for Equipment. For example, if you provide data that has been collected at a 1 second level and you want the system to resample the data at a 1 minute rate before training, the <code>TargetSamplingRate</code> is 1 minute.</p> <p>When providing a value for the <code>TargetSamplingRate</code>, you must attach the prefix "PT" to the rate you want. The value for a 1 second rate is therefore <i>PT1S</i>, the value for a 15 minute rate is <i>PT15M</i>, and the value for a 1 hour rate is <i>PT1H</i> </p>',
    ),
  ),
}).describe(
  '<p>The configuration is the <code>TargetSamplingRate</code>, which is the sampling rate of the data after post processing by Amazon Lookout for Equipment. For example, if you provide data that has been collected at a 1 second level and you want the system to resample the data at a 1 minute rate before training, the <code>TargetSamplingRate</code> is 1 minute.</p> <p>When providing a value for the <code>TargetSamplingRate</code>, you must attach the prefix "PT" to the rate you want. The value for a 1 second rate is therefore <i>PT1S</i>, the value for a 15 minute rate is <i>PT15M</i>, and the value for a 1 hour rate is <i>PT1H</i> </p>',
)

export type DataPreProcessingConfiguration = typeof DataPreProcessingConfigurationSchema.infer

export const OffConditionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type OffCondition = typeof OffConditionSchema.infer

export const CreateModelRequestSchema = type({
  ModelName: type(ModelNameSchema).and(
    type('unknown').describe('The name for the ML model to be created.'),
  ),
  DatasetName: type(DatasetIdentifierSchema).and(
    type('unknown').describe('The name of the dataset for the ML model being created. '),
  ),
  'DatasetSchema?': type(DatasetSchemaSchema).and(
    type('unknown').describe('The data schema for the ML model being created. '),
  ),
  'LabelsInputConfiguration?': type(LabelsInputConfigurationSchema).and(
    type('unknown').describe(
      "The input configuration for the labels being used for the ML model that's being created. ",
    ),
  ),
  ClientToken: type(IdempotenceTokenSchema).and(
    type('unknown').describe(
      'A unique identifier for the request. If you do not set the client request token, Amazon Lookout for Equipment generates one. ',
    ),
  ),
  'TrainingDataStartTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'Indicates the time reference in the dataset that should be used to begin the subset of training data for the ML model. ',
    ),
  ),
  'TrainingDataEndTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'Indicates the time reference in the dataset that should be used to end the subset of training data for the ML model. ',
    ),
  ),
  'EvaluationDataStartTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'Indicates the time reference in the dataset that should be used to begin the subset of evaluation data for the ML model. ',
    ),
  ),
  'EvaluationDataEndTime?': type(TimestampSchema).and(
    type('unknown').describe(
      ' Indicates the time reference in the dataset that should be used to end the subset of evaluation data for the ML model. ',
    ),
  ),
  'RoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of a role with permission to access the data source being used to create the ML model. ',
    ),
  ),
  'DataPreProcessingConfiguration?': type(DataPreProcessingConfigurationSchema).and(
    type('unknown').describe(
      '<p>The configuration is the <code>TargetSamplingRate</code>, which is the sampling rate of the data after post processing by Amazon Lookout for Equipment. For example, if you provide data that has been collected at a 1 second level and you want the system to resample the data at a 1 minute rate before training, the <code>TargetSamplingRate</code> is 1 minute.</p> <p>When providing a value for the <code>TargetSamplingRate</code>, you must attach the prefix "PT" to the rate you want. The value for a 1 second rate is therefore <i>PT1S</i>, the value for a 15 minute rate is <i>PT15M</i>, and the value for a 1 hour rate is <i>PT1H</i> </p>',
    ),
  ),
  'ServerSideKmsKeyId?': type(NameOrArnSchema).and(
    type('unknown').describe(
      'Provides the identifier of the KMS key used to encrypt model data by Amazon Lookout for Equipment. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(' Any tags associated with the ML model being created. '),
  ),
  'OffCondition?': type(OffConditionSchema).and(
    type('unknown').describe(
      'Indicates that the asset associated with this sensor has been shut off. As long as this condition is met, Lookout for Equipment will not use data from this asset for training, evaluation, or inference.',
    ),
  ),
})

export type CreateModelRequest = typeof CreateModelRequestSchema.infer

export const DeleteDatasetRequestSchema = type({
  DatasetName: type(DatasetIdentifierSchema).and(
    type('unknown').describe('The name of the dataset to be deleted. '),
  ),
})

export type DeleteDatasetRequest = typeof DeleteDatasetRequestSchema.infer

export const InferenceSchedulerIdentifierSchema = type('string')
  .and(/^[0-9a-zA-Z_-]{1,200}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type InferenceSchedulerIdentifier = typeof InferenceSchedulerIdentifierSchema.infer

export const DeleteInferenceSchedulerRequestSchema = type({
  InferenceSchedulerName: type(InferenceSchedulerIdentifierSchema).and(
    type('unknown').describe('The name of the inference scheduler to be deleted. '),
  ),
})

export type DeleteInferenceSchedulerRequest = typeof DeleteInferenceSchedulerRequestSchema.infer

export const DeleteLabelRequestSchema = type({
  LabelGroupName: type(LabelGroupNameSchema).and(
    type('unknown').describe(
      ' The name of the label group that contains the label that you want to delete. Data in this field will be retained for service usage. Follow best practices for the security of your data. ',
    ),
  ),
  LabelId: type(LabelIdSchema).and(
    type('unknown').describe(' The ID of the label that you want to delete. '),
  ),
})

export type DeleteLabelRequest = typeof DeleteLabelRequestSchema.infer

export const DeleteLabelGroupRequestSchema = type({
  LabelGroupName: type(LabelGroupNameSchema).and(
    type('unknown').describe(
      ' The name of the label group that you want to delete. Data in this field will be retained for service usage. Follow best practices for the security of your data. ',
    ),
  ),
})

export type DeleteLabelGroupRequest = typeof DeleteLabelGroupRequestSchema.infer

export const DeleteModelRequestSchema = type({
  ModelName: type(ModelNameSchema).and(
    type('unknown').describe('The name of the ML model to be deleted. '),
  ),
})

export type DeleteModelRequest = typeof DeleteModelRequestSchema.infer

export const IngestionJobIdSchema = type('string')
  .and(/[A-Fa-f0-9]{0,32}/)
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type IngestionJobId = typeof IngestionJobIdSchema.infer

export const KeyPatternSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type KeyPattern = typeof KeyPatternSchema.infer

export const IngestionS3InputConfigurationSchema = type({
  Bucket: type(S3BucketSchema).and(
    type('unknown').describe(
      'The name of the S3 bucket used for the input data for the data ingestion. ',
    ),
  ),
  'Prefix?': type(S3PrefixSchema).and(
    type('unknown').describe(
      'The prefix for the S3 location being used for the input data for the data ingestion. ',
    ),
  ),
  'KeyPattern?': type(KeyPatternSchema).and(
    type('unknown').describe(
      ' Pattern for matching the Amazon S3 files which will be used for ingestion. If no KeyPattern is provided, we will use the default hierarchy file structure, which is same as KeyPattern {prefix}/{component_name}/* ',
    ),
  ),
}).describe(
  ' Specifies S3 configuration information for the input data for the data ingestion job. ',
)

export type IngestionS3InputConfiguration = typeof IngestionS3InputConfigurationSchema.infer

export const IngestionInputConfigurationSchema = type({
  S3InputConfiguration: type(IngestionS3InputConfigurationSchema).and(
    type('unknown').describe(
      'The location information for the S3 bucket used for input data for the data ingestion. ',
    ),
  ),
}).describe(
  ' Specifies configuration information for the input data for the data ingestion job, including input data S3 location. ',
)

export type IngestionInputConfiguration = typeof IngestionInputConfigurationSchema.infer

export const IngestionJobStatusSchema = type("'IN_PROGRESS' | 'SUCCESS' | 'FAILED'")

export type IngestionJobStatus = typeof IngestionJobStatusSchema.infer

export const BoundedLengthStringSchema = type('string')
  .and(/[\P{M}\p{M}]{1,5000}/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))

export type BoundedLengthString = typeof BoundedLengthStringSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const MissingCompleteSensorDataSchema = type({
  AffectedSensorCount: type(IntegerSchema).and(
    type('unknown').describe(
      ' Indicates the number of sensors that have data missing completely. ',
    ),
  ),
}).describe(
  ' Entity that comprises information on sensors that have sensor data completely missing. ',
)

export type MissingCompleteSensorData = typeof MissingCompleteSensorDataSchema.infer

export const SensorsWithShortDateRangeSchema = type({
  AffectedSensorCount: type(IntegerSchema).and(
    type('unknown').describe(
      ' Indicates the number of sensors that have less than 90 days of data. ',
    ),
  ),
}).describe(' Entity that comprises information on sensors that have shorter date range. ')

export type SensorsWithShortDateRange = typeof SensorsWithShortDateRangeSchema.infer

export const InsufficientSensorDataSchema = type({
  MissingCompleteSensorData: type(MissingCompleteSensorDataSchema).and(
    type('unknown').describe(
      ' Parameter that describes the total number of sensors that have data completely missing for it. ',
    ),
  ),
  SensorsWithShortDateRange: type(SensorsWithShortDateRangeSchema).and(
    type('unknown').describe(
      ' Parameter that describes the total number of sensors that have a short date range of less than 90 days of data overall. ',
    ),
  ),
}).describe(' Entity that comprises aggregated information on sensors having insufficient data. ')

export type InsufficientSensorData = typeof InsufficientSensorDataSchema.infer

export const MissingSensorDataSchema = type({
  AffectedSensorCount: type(IntegerSchema).and(
    type('unknown').describe(
      ' Indicates the number of sensors that have atleast some data missing. ',
    ),
  ),
  TotalNumberOfMissingValues: type(IntegerSchema).and(
    type('unknown').describe(
      ' Indicates the total number of missing values across all the sensors. ',
    ),
  ),
}).describe(' Entity that comprises aggregated information on sensors having missing data. ')

export type MissingSensorData = typeof MissingSensorDataSchema.infer

export const InvalidSensorDataSchema = type({
  AffectedSensorCount: type(IntegerSchema).and(
    type('unknown').describe(
      ' Indicates the number of sensors that have at least some invalid values. ',
    ),
  ),
  TotalNumberOfInvalidValues: type(IntegerSchema).and(
    type('unknown').describe(
      ' Indicates the total number of invalid values across all the sensors. ',
    ),
  ),
}).describe(' Entity that comprises aggregated information on sensors having insufficient data. ')

export type InvalidSensorData = typeof InvalidSensorDataSchema.infer

export const UnsupportedTimestampsSchema = type({
  TotalNumberOfUnsupportedTimestamps: type(IntegerSchema).and(
    type('unknown').describe(
      ' Indicates the total number of unsupported timestamps across the ingested data. ',
    ),
  ),
}).describe(' Entity that comprises information abount unsupported timestamps in the dataset. ')

export type UnsupportedTimestamps = typeof UnsupportedTimestampsSchema.infer

export const DuplicateTimestampsSchema = type({
  TotalNumberOfDuplicateTimestamps: type(IntegerSchema).and(
    type('unknown').describe(' Indicates the total number of duplicate timestamps. '),
  ),
}).describe(' Entity that comprises information abount duplicate timestamps in the dataset. ')

export type DuplicateTimestamps = typeof DuplicateTimestampsSchema.infer

export const DataQualitySummarySchema = type({
  InsufficientSensorData: type(InsufficientSensorDataSchema).and(
    type('unknown').describe(
      ' Parameter that gives information about insufficient data for sensors in the dataset. This includes information about those sensors that have complete data missing and those with a short date range. ',
    ),
  ),
  MissingSensorData: type(MissingSensorDataSchema).and(
    type('unknown').describe(
      ' Parameter that gives information about data that is missing over all the sensors in the input data. ',
    ),
  ),
  InvalidSensorData: type(InvalidSensorDataSchema).and(
    type('unknown').describe(
      ' Parameter that gives information about data that is invalid over all the sensors in the input data. ',
    ),
  ),
  UnsupportedTimestamps: type(UnsupportedTimestampsSchema).and(
    type('unknown').describe(
      ' Parameter that gives information about unsupported timestamps in the input data. ',
    ),
  ),
  DuplicateTimestamps: type(DuplicateTimestampsSchema).and(
    type('unknown').describe(
      ' Parameter that gives information about duplicate timestamps in the input data. ',
    ),
  ),
}).describe(
  ' DataQualitySummary gives aggregated statistics over all the sensors about a completed ingestion job. It primarily gives more information about statistics over different incorrect data like MissingCompleteSensorData, MissingSensorData, UnsupportedDateFormats, InsufficientSensorData, DuplicateTimeStamps. ',
)

export type DataQualitySummary = typeof DataQualitySummarySchema.infer

export const S3KeySchema = type('string')
  .and(/[\P{M}\p{M}]{1,1024}[^\/]$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3Key = typeof S3KeySchema.infer

export const S3ObjectSchema = type({
  Bucket: type(S3BucketSchema).and(
    type('unknown').describe('The name of the specific S3 bucket. '),
  ),
  Key: type(S3KeySchema).and(
    type('unknown').describe(
      'The AWS Key Management Service (AWS KMS) key being used to encrypt the S3 object. Without this key, data in the bucket is not accessible. ',
    ),
  ),
}).describe('Contains information about an S3 bucket. ')

export type S3Object = typeof S3ObjectSchema.infer

export const ListOfDiscardedFilesSchema = type(type(S3ObjectSchema).array()).and(
  type('unknown[] >= 0'),
)

export type ListOfDiscardedFiles = typeof ListOfDiscardedFilesSchema.infer

export const IngestedFilesSummarySchema = type({
  TotalNumberOfFiles: type(IntegerSchema).and(
    type('unknown').describe(
      'Indicates the total number of files that were submitted for ingestion.',
    ),
  ),
  IngestedNumberOfFiles: type(IntegerSchema).and(
    type('unknown').describe('Indicates the number of files that were successfully ingested.'),
  ),
  'DiscardedFiles?': type(ListOfDiscardedFilesSchema).and(
    type('unknown').describe(
      'Indicates the number of files that were discarded. A file could be discarded because its format is invalid (for example, a jpg or pdf) or not readable.',
    ),
  ),
}).describe(
  'Gives statistics about how many files have been ingested, and which files have not been ingested, for a particular ingestion job.',
)

export type IngestedFilesSummary = typeof IngestedFilesSummarySchema.infer

export const DataSizeInBytesSchema = type('number.integer >= 0')

export type DataSizeInBytes = typeof DataSizeInBytesSchema.infer

export const DescribeDataIngestionJobResponseSchema = type({
  'JobId?': type(IngestionJobIdSchema).and(
    type('unknown').describe('Indicates the job ID of the data ingestion job. '),
  ),
  'DatasetArn?': type(DatasetArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the dataset being used in the data ingestion job. ',
    ),
  ),
  'IngestionInputConfiguration?': type(IngestionInputConfigurationSchema).and(
    type('unknown').describe(
      'Specifies the S3 location configuration for the data input for the data ingestion job. ',
    ),
  ),
  'RoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an IAM role with permission to access the data source being ingested. ',
    ),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the data ingestion job was created. '),
  ),
  'Status?': type(IngestionJobStatusSchema).and(
    type('unknown').describe(
      'Indicates the status of the <code>DataIngestionJob</code> operation. ',
    ),
  ),
  'FailedReason?': type(BoundedLengthStringSchema).and(
    type('unknown').describe(
      'Specifies the reason for failure when a data ingestion job has failed. ',
    ),
  ),
  'DataQualitySummary?': type(DataQualitySummarySchema).and(
    type('unknown').describe(
      ' Gives statistics about a completed ingestion job. These statistics primarily relate to quantifying incorrect data such as MissingCompleteSensorData, MissingSensorData, UnsupportedDateFormats, InsufficientSensorData, and DuplicateTimeStamps. ',
    ),
  ),
  'IngestedFilesSummary?': IngestedFilesSummarySchema,
  'StatusDetail?': type(BoundedLengthStringSchema).and(
    type('unknown').describe(
      ' Provides details about status of the ingestion job that is currently in progress. ',
    ),
  ),
  'IngestedDataSize?': type(DataSizeInBytesSchema).and(
    type('unknown').describe(' Indicates the size of the ingested dataset. '),
  ),
  'DataStartTime?': type(TimestampSchema).and(
    type('unknown').describe(
      ' Indicates the earliest timestamp corresponding to data that was successfully ingested during this specific ingestion job. ',
    ),
  ),
  'DataEndTime?': type(TimestampSchema).and(
    type('unknown').describe(
      ' Indicates the latest timestamp corresponding to data that was successfully ingested during this specific ingestion job. ',
    ),
  ),
})

export type DescribeDataIngestionJobResponse = typeof DescribeDataIngestionJobResponseSchema.infer

export const DescribeDataIngestionJobRequestSchema = type({
  JobId: type(IngestionJobIdSchema).and(
    type('unknown').describe('The job ID of the data ingestion job. '),
  ),
})

export type DescribeDataIngestionJobRequest = typeof DescribeDataIngestionJobRequestSchema.infer

export const KmsKeyArnSchema = type('string')
  .and(/arn:aws[a-z\-]*:kms:[a-z0-9\-]*:\d{12}:[\w\-\/]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type KmsKeyArn = typeof KmsKeyArnSchema.infer

export const DescribeDatasetResponseSchema = type({
  'DatasetName?': type(DatasetNameSchema).and(
    type('unknown').describe('The name of the dataset being described. '),
  ),
  'DatasetArn?': type(DatasetArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset being described. '),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'Specifies the time the dataset was created in Lookout for Equipment. ',
    ),
  ),
  'LastUpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe('Specifies the time the dataset was last updated, if it was. '),
  ),
  'Status?': type(DatasetStatusSchema).and(
    type('unknown').describe('Indicates the status of the dataset. '),
  ),
  'Schema?': type(InlineDataSchemaSchema).and(
    type('unknown').describe(
      'A JSON description of the data that is in each time series dataset, including names, column names, and data types. ',
    ),
  ),
  'ServerSideKmsKeyId?': type(KmsKeyArnSchema).and(
    type('unknown').describe(
      'Provides the identifier of the KMS key used to encrypt dataset data by Amazon Lookout for Equipment. ',
    ),
  ),
  'IngestionInputConfiguration?': type(IngestionInputConfigurationSchema).and(
    type('unknown').describe(
      'Specifies the S3 location configuration for the data input for the data ingestion job. ',
    ),
  ),
  'DataQualitySummary?': type(DataQualitySummarySchema).and(
    type('unknown').describe(
      ' Gives statistics associated with the given dataset for the latest successful associated ingestion job id. These statistics primarily relate to quantifying incorrect data such as MissingCompleteSensorData, MissingSensorData, UnsupportedDateFormats, InsufficientSensorData, and DuplicateTimeStamps. ',
    ),
  ),
  'IngestedFilesSummary?': type(IngestedFilesSummarySchema).and(
    type('unknown').describe(
      ' IngestedFilesSummary associated with the given dataset for the latest successful associated ingestion job id. ',
    ),
  ),
  'RoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of the IAM role that you are using for this the data ingestion job. ',
    ),
  ),
  'DataStartTime?': type(TimestampSchema).and(
    type('unknown').describe(
      ' Indicates the earliest timestamp corresponding to data that was successfully ingested during the most recent ingestion of this particular dataset. ',
    ),
  ),
  'DataEndTime?': type(TimestampSchema).and(
    type('unknown').describe(
      ' Indicates the latest timestamp corresponding to data that was successfully ingested during the most recent ingestion of this particular dataset. ',
    ),
  ),
})

export type DescribeDatasetResponse = typeof DescribeDatasetResponseSchema.infer

export const DescribeDatasetRequestSchema = type({
  DatasetName: type(DatasetIdentifierSchema).and(
    type('unknown').describe('The name of the dataset to be described. '),
  ),
})

export type DescribeDatasetRequest = typeof DescribeDatasetRequestSchema.infer

export const LatestInferenceResultSchema = type("'ANOMALOUS' | 'NORMAL'")

export type LatestInferenceResult = typeof LatestInferenceResultSchema.infer

export const DescribeInferenceSchedulerResponseSchema = type({
  'ModelArn?': type(ModelArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the ML model of the inference scheduler being described. ',
    ),
  ),
  'ModelName?': type(ModelNameSchema).and(
    type('unknown').describe(
      'The name of the ML model of the inference scheduler being described. ',
    ),
  ),
  'InferenceSchedulerName?': type(InferenceSchedulerNameSchema).and(
    type('unknown').describe('The name of the inference scheduler being described. '),
  ),
  'InferenceSchedulerArn?': type(InferenceSchedulerArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the inference scheduler being described. ',
    ),
  ),
  'Status?': type(InferenceSchedulerStatusSchema).and(
    type('unknown').describe('Indicates the status of the inference scheduler. '),
  ),
  'DataDelayOffsetInMinutes?': type(DataDelayOffsetInMinutesSchema).and(
    type('unknown').describe(
      " A period of time (in minutes) by which inference on the data is delayed after the data starts. For instance, if you select an offset delay time of five minutes, inference will not begin on the data until the first data measurement after the five minute mark. For example, if five minutes is selected, the inference scheduler will wake up at the configured frequency with the additional five minute delay time to check the customer S3 bucket. The customer can upload data at the same frequency and they don't need to stop and restart the scheduler when uploading new data.",
    ),
  ),
  'DataUploadFrequency?': type(DataUploadFrequencySchema).and(
    type('unknown').describe(
      'Specifies how often data is uploaded to the source S3 bucket for the input data. This value is the length of time between data uploads. For instance, if you select 5 minutes, Amazon Lookout for Equipment will upload the real-time data to the source bucket once every 5 minutes. This frequency also determines how often Amazon Lookout for Equipment starts a scheduled inference on your data. In this example, it starts once every 5 minutes. ',
    ),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe('Specifies the time at which the inference scheduler was created. '),
  ),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'Specifies the time at which the inference scheduler was last updated, if it was. ',
    ),
  ),
  'DataInputConfiguration?': type(InferenceInputConfigurationSchema).and(
    type('unknown').describe(
      ' Specifies configuration information for the input data for the inference scheduler, including delimiter, format, and dataset location. ',
    ),
  ),
  'DataOutputConfiguration?': type(InferenceOutputConfigurationSchema).and(
    type('unknown').describe(
      ' Specifies information for the output results for the inference scheduler, including the output S3 location. ',
    ),
  ),
  'RoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of a role with permission to access the data source for the inference scheduler being described. ',
    ),
  ),
  'ServerSideKmsKeyId?': type(KmsKeyArnSchema).and(
    type('unknown').describe(
      'Provides the identifier of the KMS key used to encrypt inference scheduler data by Amazon Lookout for Equipment. ',
    ),
  ),
  'LatestInferenceResult?': type(LatestInferenceResultSchema).and(
    type('unknown').describe(
      'Indicates whether the latest execution for the inference scheduler was Anomalous (anomalous events found) or Normal (no anomalous events found).',
    ),
  ),
})

export type DescribeInferenceSchedulerResponse =
  typeof DescribeInferenceSchedulerResponseSchema.infer

export const DescribeInferenceSchedulerRequestSchema = type({
  InferenceSchedulerName: type(InferenceSchedulerIdentifierSchema).and(
    type('unknown').describe('The name of the inference scheduler being described. '),
  ),
})

export type DescribeInferenceSchedulerRequest = typeof DescribeInferenceSchedulerRequestSchema.infer

export const DescribeLabelResponseSchema = type({
  'LabelGroupName?': type(LabelGroupNameSchema).and(
    type('unknown').describe(' The name of the requested label group. '),
  ),
  'LabelGroupArn?': type(LabelGroupArnSchema).and(
    type('unknown').describe(' The ARN of the requested label group. '),
  ),
  'LabelId?': type(LabelIdSchema).and(type('unknown').describe(' The ID of the requested label. ')),
  'StartTime?': type(TimestampSchema).and(
    type('unknown').describe(' The start time of the requested label. '),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe(' The end time of the requested label. '),
  ),
  'Rating?': type(LabelRatingSchema).and(
    type('unknown').describe(' Indicates whether a labeled event represents an anomaly. '),
  ),
  'FaultCode?': type(FaultCodeSchema).and(
    type('unknown').describe(
      '<p> Indicates the type of anomaly associated with the label. </p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data.</p>',
    ),
  ),
  'Notes?': type(CommentsSchema).and(
    type('unknown').describe(
      '<p>Metadata providing additional information about the label.</p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data.</p>',
    ),
  ),
  'Equipment?': type(EquipmentSchema).and(
    type('unknown').describe(
      ' Indicates that a label pertains to a particular piece of equipment. ',
    ),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe(' The time at which the label was created. '),
  ),
})

export type DescribeLabelResponse = typeof DescribeLabelResponseSchema.infer

export const DescribeLabelRequestSchema = type({
  LabelGroupName: type(LabelGroupNameSchema).and(
    type('unknown').describe(' Returns the name of the group containing the label. '),
  ),
  LabelId: type(LabelIdSchema).and(type('unknown').describe(' Returns the ID of the label. ')),
})

export type DescribeLabelRequest = typeof DescribeLabelRequestSchema.infer

export const DescribeLabelGroupResponseSchema = type({
  'LabelGroupName?': type(LabelGroupNameSchema).and(
    type('unknown').describe(' The name of the label group. '),
  ),
  'LabelGroupArn?': type(LabelGroupArnSchema).and(
    type('unknown').describe(' The ARN of the label group. '),
  ),
  'FaultCodes?': type(FaultCodesSchema).and(
    type('unknown').describe(
      ' Codes indicating the type of anomaly associated with the labels in the lagbel group. ',
    ),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe(' The time at which the label group was created. '),
  ),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(' The time at which the label group was updated. '),
  ),
})

export type DescribeLabelGroupResponse = typeof DescribeLabelGroupResponseSchema.infer

export const DescribeLabelGroupRequestSchema = type({
  LabelGroupName: type(LabelGroupNameSchema).and(
    type('unknown').describe(' Returns the name of the label group. '),
  ),
})

export type DescribeLabelGroupRequest = typeof DescribeLabelGroupRequestSchema.infer

export const ModelMetricsSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50000 || ctx.mustBe('at most 50000 characters'))

export type ModelMetrics = typeof ModelMetricsSchema.infer

export const DescribeModelResponseSchema = type({
  'ModelName?': type(ModelNameSchema).and(
    type('unknown').describe('The name of the ML model being described. '),
  ),
  'ModelArn?': type(ModelArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the ML model being described. '),
  ),
  'DatasetName?': type(DatasetNameSchema).and(
    type('unknown').describe('The name of the dataset being used by the ML being described. '),
  ),
  'DatasetArn?': type(DatasetArnSchema).and(
    type('unknown').describe(
      'The Amazon Resouce Name (ARN) of the dataset used to create the ML model being described. ',
    ),
  ),
  'Schema?': type(InlineDataSchemaSchema).and(
    type('unknown').describe(
      'A JSON description of the data that is in each time series dataset, including names, column names, and data types. ',
    ),
  ),
  'LabelsInputConfiguration?': type(LabelsInputConfigurationSchema).and(
    type('unknown').describe(
      'Specifies configuration information about the labels input, including its S3 location. ',
    ),
  ),
  'TrainingDataStartTime?': type(TimestampSchema).and(
    type('unknown').describe(
      ' Indicates the time reference in the dataset that was used to begin the subset of training data for the ML model. ',
    ),
  ),
  'TrainingDataEndTime?': type(TimestampSchema).and(
    type('unknown').describe(
      ' Indicates the time reference in the dataset that was used to end the subset of training data for the ML model. ',
    ),
  ),
  'EvaluationDataStartTime?': type(TimestampSchema).and(
    type('unknown').describe(
      ' Indicates the time reference in the dataset that was used to begin the subset of evaluation data for the ML model. ',
    ),
  ),
  'EvaluationDataEndTime?': type(TimestampSchema).and(
    type('unknown').describe(
      ' Indicates the time reference in the dataset that was used to end the subset of evaluation data for the ML model. ',
    ),
  ),
  'RoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of a role with permission to access the data source for the ML model being described. ',
    ),
  ),
  'DataPreProcessingConfiguration?': type(DataPreProcessingConfigurationSchema).and(
    type('unknown').describe(
      '<p>The configuration is the <code>TargetSamplingRate</code>, which is the sampling rate of the data after post processing by Amazon Lookout for Equipment. For example, if you provide data that has been collected at a 1 second level and you want the system to resample the data at a 1 minute rate before training, the <code>TargetSamplingRate</code> is 1 minute.</p> <p>When providing a value for the <code>TargetSamplingRate</code>, you must attach the prefix "PT" to the rate you want. The value for a 1 second rate is therefore <i>PT1S</i>, the value for a 15 minute rate is <i>PT15M</i>, and the value for a 1 hour rate is <i>PT1H</i> </p>',
    ),
  ),
  'Status?': type(ModelStatusSchema).and(
    type('unknown').describe(
      'Specifies the current status of the model being described. Status describes the status of the most recent action of the model. ',
    ),
  ),
  'TrainingExecutionStartTime?': type(TimestampSchema).and(
    type('unknown').describe('Indicates the time at which the training of the ML model began. '),
  ),
  'TrainingExecutionEndTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'Indicates the time at which the training of the ML model was completed. ',
    ),
  ),
  'FailedReason?': type(BoundedLengthStringSchema).and(
    type('unknown').describe(
      'If the training of the ML model failed, this indicates the reason for that failure. ',
    ),
  ),
  'ModelMetrics?': type(ModelMetricsSchema).and(
    type('unknown').describe(
      "The Model Metrics show an aggregated summary of the model's performance within the evaluation time range. This is the JSON content of the metrics created when evaluating the model. ",
    ),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'Indicates the last time the ML model was updated. The type of update is not specified. ',
    ),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe('Indicates the time and date at which the ML model was created. '),
  ),
  'ServerSideKmsKeyId?': type(KmsKeyArnSchema).and(
    type('unknown').describe(
      'Provides the identifier of the KMS key used to encrypt model data by Amazon Lookout for Equipment. ',
    ),
  ),
  'OffCondition?': type(OffConditionSchema).and(
    type('unknown').describe(
      'Indicates that the asset associated with this sensor has been shut off. As long as this condition is met, Lookout for Equipment will not use data from this asset for training, evaluation, or inference.',
    ),
  ),
})

export type DescribeModelResponse = typeof DescribeModelResponseSchema.infer

export const DescribeModelRequestSchema = type({
  ModelName: type(ModelNameSchema).and(
    type('unknown').describe('The name of the ML model to be described. '),
  ),
})

export type DescribeModelRequest = typeof DescribeModelRequestSchema.infer

export const NextTokenSchema = type('string')
  .and(/\p{ASCII}{0,8192}/u)
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const DataIngestionJobSummarySchema = type({
  'JobId?': type(IngestionJobIdSchema).and(
    type('unknown').describe('Indicates the job ID of the data ingestion job. '),
  ),
  'DatasetName?': type(DatasetNameSchema).and(
    type('unknown').describe('The name of the dataset used for the data ingestion job. '),
  ),
  'DatasetArn?': type(DatasetArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the dataset used in the data ingestion job. ',
    ),
  ),
  'IngestionInputConfiguration?': type(IngestionInputConfigurationSchema).and(
    type('unknown').describe(
      ' Specifies information for the input data for the data inference job, including data Amazon S3 location parameters. ',
    ),
  ),
  'Status?': type(IngestionJobStatusSchema).and(
    type('unknown').describe('Indicates the status of the data ingestion job. '),
  ),
}).describe(
  'Provides information about a specified data ingestion job, including dataset information, data ingestion configuration, and status. ',
)

export type DataIngestionJobSummary = typeof DataIngestionJobSummarySchema.infer

export const DataIngestionJobSummariesSchema = type(DataIngestionJobSummarySchema).array()

export type DataIngestionJobSummaries = typeof DataIngestionJobSummariesSchema.infer

export const ListDataIngestionJobsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' An opaque pagination token indicating where to continue the listing of data ingestion jobs. ',
    ),
  ),
  'DataIngestionJobSummaries?': type(DataIngestionJobSummariesSchema).and(
    type('unknown').describe(
      'Specifies information about the specific data ingestion job, including dataset name and status. ',
    ),
  ),
})

export type ListDataIngestionJobsResponse = typeof ListDataIngestionJobsResponseSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 500')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListDataIngestionJobsRequestSchema = type({
  'DatasetName?': type(DatasetNameSchema).and(
    type('unknown').describe('The name of the dataset being used for the data ingestion job. '),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An opaque pagination token indicating where to continue the listing of data ingestion jobs. ',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(' Specifies the maximum number of data ingestion jobs to list. '),
  ),
  'Status?': type(IngestionJobStatusSchema).and(
    type('unknown').describe('Indicates the status of the data ingestion job. '),
  ),
})

export type ListDataIngestionJobsRequest = typeof ListDataIngestionJobsRequestSchema.infer

export const DatasetSummarySchema = type({
  'DatasetName?': type(DatasetNameSchema).and(
    type('unknown').describe('The name of the dataset. '),
  ),
  'DatasetArn?': type(DatasetArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the specified dataset. '),
  ),
  'Status?': type(DatasetStatusSchema).and(
    type('unknown').describe('Indicates the status of the dataset. '),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time at which the dataset was created in Amazon Lookout for Equipment. ',
    ),
  ),
}).describe('Contains information about the specific data set, including name, ARN, and status. ')

export type DatasetSummary = typeof DatasetSummarySchema.infer

export const DatasetSummariesSchema = type(DatasetSummarySchema).array()

export type DatasetSummaries = typeof DatasetSummariesSchema.infer

export const ListDatasetsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' An opaque pagination token indicating where to continue the listing of datasets. ',
    ),
  ),
  'DatasetSummaries?': type(DatasetSummariesSchema).and(
    type('unknown').describe(
      'Provides information about the specified dataset, including creation time, dataset ARN, and status. ',
    ),
  ),
})

export type ListDatasetsResponse = typeof ListDatasetsResponseSchema.infer

export const ListDatasetsRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' An opaque pagination token indicating where to continue the listing of datasets. ',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(' Specifies the maximum number of datasets to list. '),
  ),
  'DatasetNameBeginsWith?': type(DatasetNameSchema).and(
    type('unknown').describe('The beginning of the name of the datasets to be listed. '),
  ),
})

export type ListDatasetsRequest = typeof ListDatasetsRequestSchema.infer

export const EventDurationInSecondsSchema = type('number.integer >= 0')

export type EventDurationInSeconds = typeof EventDurationInSecondsSchema.infer

export const InferenceEventSummarySchema = type({
  'InferenceSchedulerArn?': type(InferenceSchedulerArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of the inference scheduler being used for the inference event. ',
    ),
  ),
  'InferenceSchedulerName?': type(InferenceSchedulerNameSchema).and(
    type('unknown').describe(
      'The name of the inference scheduler being used for the inference events. ',
    ),
  ),
  'EventStartTime?': type(TimestampSchema).and(
    type('unknown').describe('Indicates the starting time of an inference event. '),
  ),
  'EventEndTime?': type(TimestampSchema).and(
    type('unknown').describe('Indicates the ending time of an inference event. '),
  ),
  'Diagnostics?': type(ModelMetricsSchema).and(
    type('unknown').describe(
      ' An array which specifies the names and values of all sensors contributing to an inference event.',
    ),
  ),
  'EventDurationInSeconds?': type(EventDurationInSecondsSchema).and(
    type('unknown').describe(' Indicates the size of an inference event in seconds. '),
  ),
}).describe(
  'Contains information about the specific inference event, including start and end time, diagnostics information, event duration and so on.',
)

export type InferenceEventSummary = typeof InferenceEventSummarySchema.infer

export const InferenceEventSummariesSchema = type(InferenceEventSummarySchema).array()

export type InferenceEventSummaries = typeof InferenceEventSummariesSchema.infer

export const ListInferenceEventsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An opaque pagination token indicating where to continue the listing of inference executions. ',
    ),
  ),
  'InferenceEventSummaries?': type(InferenceEventSummariesSchema).and(
    type('unknown').describe(
      'Provides an array of information about the individual inference events returned from the <code>ListInferenceEvents</code> operation, including scheduler used, event start time, event end time, diagnostics, and so on. ',
    ),
  ),
})

export type ListInferenceEventsResponse = typeof ListInferenceEventsResponseSchema.infer

export const ListInferenceEventsRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An opaque pagination token indicating where to continue the listing of inference events.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('Specifies the maximum number of inference events to list. '),
  ),
  InferenceSchedulerName: type(InferenceSchedulerIdentifierSchema).and(
    type('unknown').describe(
      'The name of the inference scheduler for the inference events listed. ',
    ),
  ),
  IntervalStartTime: type(TimestampSchema).and(
    type('unknown').describe(
      ' Lookout for Equipment will return all the inference events with an end time equal to or greater than the start time given.',
    ),
  ),
  IntervalEndTime: type(TimestampSchema).and(
    type('unknown').describe(
      'Returns all the inference events with an end start time equal to or greater than less than the end time given',
    ),
  ),
})

export type ListInferenceEventsRequest = typeof ListInferenceEventsRequestSchema.infer

export const InferenceExecutionStatusSchema = type("'IN_PROGRESS' | 'SUCCESS' | 'FAILED'")

export type InferenceExecutionStatus = typeof InferenceExecutionStatusSchema.infer

export const InferenceExecutionSummarySchema = type({
  'ModelName?': type(ModelNameSchema).and(
    type('unknown').describe('The name of the ML model being used for the inference execution. '),
  ),
  'ModelArn?': type(ModelArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the ML model used for the inference execution. ',
    ),
  ),
  'InferenceSchedulerName?': type(InferenceSchedulerNameSchema).and(
    type('unknown').describe(
      'The name of the inference scheduler being used for the inference execution. ',
    ),
  ),
  'InferenceSchedulerArn?': type(InferenceSchedulerArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of the inference scheduler being used for the inference execution. ',
    ),
  ),
  'ScheduledStartTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'Indicates the start time at which the inference scheduler began the specific inference execution. ',
    ),
  ),
  'DataStartTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'Indicates the time reference in the dataset at which the inference execution began. ',
    ),
  ),
  'DataEndTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'Indicates the time reference in the dataset at which the inference execution stopped. ',
    ),
  ),
  'DataInputConfiguration?': type(InferenceInputConfigurationSchema).and(
    type('unknown').describe(
      ' Specifies configuration information for the input data for the inference scheduler, including delimiter, format, and dataset location. ',
    ),
  ),
  'DataOutputConfiguration?': type(InferenceOutputConfigurationSchema).and(
    type('unknown').describe(
      ' Specifies configuration information for the output results from for the inference execution, including the output Amazon S3 location. ',
    ),
  ),
  'CustomerResultObject?': type(S3ObjectSchema).and(type('unknown').describe(' ')),
  'Status?': type(InferenceExecutionStatusSchema).and(
    type('unknown').describe('Indicates the status of the inference execution. '),
  ),
  'FailedReason?': type(BoundedLengthStringSchema).and(
    type('unknown').describe(
      ' Specifies the reason for failure when an inference execution has failed. ',
    ),
  ),
}).describe(
  'Contains information about the specific inference execution, including input and output data configuration, inference scheduling information, status, and so on. ',
)

export type InferenceExecutionSummary = typeof InferenceExecutionSummarySchema.infer

export const InferenceExecutionSummariesSchema = type(InferenceExecutionSummarySchema).array()

export type InferenceExecutionSummaries = typeof InferenceExecutionSummariesSchema.infer

export const ListInferenceExecutionsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' An opaque pagination token indicating where to continue the listing of inference executions. ',
    ),
  ),
  'InferenceExecutionSummaries?': type(InferenceExecutionSummariesSchema).and(
    type('unknown').describe(
      'Provides an array of information about the individual inference executions returned from the <code>ListInferenceExecutions</code> operation, including model used, inference scheduler, data configuration, and so on. ',
    ),
  ),
})

export type ListInferenceExecutionsResponse = typeof ListInferenceExecutionsResponseSchema.infer

export const ListInferenceExecutionsRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An opaque pagination token indicating where to continue the listing of inference executions.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('Specifies the maximum number of inference executions to list. '),
  ),
  InferenceSchedulerName: type(InferenceSchedulerIdentifierSchema).and(
    type('unknown').describe(
      'The name of the inference scheduler for the inference execution listed. ',
    ),
  ),
  'DataStartTimeAfter?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time reference in the inferenced dataset after which Amazon Lookout for Equipment started the inference execution. ',
    ),
  ),
  'DataEndTimeBefore?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time reference in the inferenced dataset before which Amazon Lookout for Equipment stopped the inference execution. ',
    ),
  ),
  'Status?': type(InferenceExecutionStatusSchema).and(
    type('unknown').describe('The status of the inference execution. '),
  ),
})

export type ListInferenceExecutionsRequest = typeof ListInferenceExecutionsRequestSchema.infer

export const InferenceSchedulerSummarySchema = type({
  'ModelName?': type(ModelNameSchema).and(
    type('unknown').describe('The name of the ML model used for the inference scheduler. '),
  ),
  'ModelArn?': type(ModelArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of the ML model used by the inference scheduler. ',
    ),
  ),
  'InferenceSchedulerName?': type(InferenceSchedulerNameSchema).and(
    type('unknown').describe('The name of the inference scheduler. '),
  ),
  'InferenceSchedulerArn?': type(InferenceSchedulerArnSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the inference scheduler. '),
  ),
  'Status?': type(InferenceSchedulerStatusSchema).and(
    type('unknown').describe('Indicates the status of the inference scheduler. '),
  ),
  'DataDelayOffsetInMinutes?': type(DataDelayOffsetInMinutesSchema).and(
    type('unknown').describe(
      "A period of time (in minutes) by which inference on the data is delayed after the data starts. For instance, if an offset delay time of five minutes was selected, inference will not begin on the data until the first data measurement after the five minute mark. For example, if five minutes is selected, the inference scheduler will wake up at the configured frequency with the additional five minute delay time to check the customer S3 bucket. The customer can upload data at the same frequency and they don't need to stop and restart the scheduler when uploading new data. ",
    ),
  ),
  'DataUploadFrequency?': type(DataUploadFrequencySchema).and(
    type('unknown').describe(
      'How often data is uploaded to the source S3 bucket for the input data. This value is the length of time between data uploads. For instance, if you select 5 minutes, Amazon Lookout for Equipment will upload the real-time data to the source bucket once every 5 minutes. This frequency also determines how often Amazon Lookout for Equipment starts a scheduled inference on your data. In this example, it starts once every 5 minutes. ',
    ),
  ),
  'LatestInferenceResult?': type(LatestInferenceResultSchema).and(
    type('unknown').describe(
      'Indicates whether the latest execution for the inference scheduler was Anomalous (anomalous events found) or Normal (no anomalous events found).',
    ),
  ),
}).describe(
  'Contains information about the specific inference scheduler, including data delay offset, model name and ARN, status, and so on. ',
)

export type InferenceSchedulerSummary = typeof InferenceSchedulerSummarySchema.infer

export const InferenceSchedulerSummariesSchema = type(InferenceSchedulerSummarySchema).array()

export type InferenceSchedulerSummaries = typeof InferenceSchedulerSummariesSchema.infer

export const ListInferenceSchedulersResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' An opaque pagination token indicating where to continue the listing of inference schedulers. ',
    ),
  ),
  'InferenceSchedulerSummaries?': type(InferenceSchedulerSummariesSchema).and(
    type('unknown').describe(
      'Provides information about the specified inference scheduler, including data upload frequency, model name and ARN, and status. ',
    ),
  ),
})

export type ListInferenceSchedulersResponse = typeof ListInferenceSchedulersResponseSchema.infer

export const ListInferenceSchedulersRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' An opaque pagination token indicating where to continue the listing of inference schedulers. ',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(' Specifies the maximum number of inference schedulers to list. '),
  ),
  'InferenceSchedulerNameBeginsWith?': type(InferenceSchedulerIdentifierSchema).and(
    type('unknown').describe(
      'The beginning of the name of the inference schedulers to be listed. ',
    ),
  ),
  'ModelName?': type(ModelNameSchema).and(
    type('unknown').describe(
      'The name of the ML model used by the inference scheduler to be listed. ',
    ),
  ),
  'Status?': type(InferenceSchedulerStatusSchema).and(
    type('unknown').describe('Specifies the current status of the inference schedulers to list.'),
  ),
})

export type ListInferenceSchedulersRequest = typeof ListInferenceSchedulersRequestSchema.infer

export const LabelGroupSummarySchema = type({
  'LabelGroupName?': type(LabelGroupNameSchema).and(
    type('unknown').describe(' The name of the label group. '),
  ),
  'LabelGroupArn?': type(LabelGroupArnSchema).and(
    type('unknown').describe(' The ARN of the label group. '),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe(' The time at which the label group was created. '),
  ),
  'UpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(' The time at which the label group was updated. '),
  ),
}).describe(' Contains information about the label group. ')

export type LabelGroupSummary = typeof LabelGroupSummarySchema.infer

export const LabelGroupSummariesSchema = type(LabelGroupSummarySchema).array()

export type LabelGroupSummaries = typeof LabelGroupSummariesSchema.infer

export const ListLabelGroupsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' An opaque pagination token indicating where to continue the listing of label groups. ',
    ),
  ),
  'LabelGroupSummaries?': type(LabelGroupSummariesSchema).and(
    type('unknown').describe(' A summary of the label groups. '),
  ),
})

export type ListLabelGroupsResponse = typeof ListLabelGroupsResponseSchema.infer

export const ListLabelGroupsRequestSchema = type({
  'LabelGroupNameBeginsWith?': type(LabelGroupNameSchema).and(
    type('unknown').describe(' The beginning of the name of the label groups to be listed. '),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' An opaque pagination token indicating where to continue the listing of label groups. ',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(' Specifies the maximum number of label groups to list. '),
  ),
})

export type ListLabelGroupsRequest = typeof ListLabelGroupsRequestSchema.infer

export const LabelSummarySchema = type({
  'LabelGroupName?': type(LabelGroupNameSchema).and(
    type('unknown').describe(' The name of the label group. '),
  ),
  'LabelId?': type(LabelIdSchema).and(type('unknown').describe(' The ID of the label. ')),
  'LabelGroupArn?': type(LabelGroupArnSchema).and(
    type('unknown').describe(' The ARN of the label group. '),
  ),
  'StartTime?': type(TimestampSchema).and(
    type('unknown').describe(' The timestamp indicating the start of the label. '),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe(' The timestamp indicating the end of the label. '),
  ),
  'Rating?': type(LabelRatingSchema).and(
    type('unknown').describe(' Indicates whether a labeled event represents an anomaly. '),
  ),
  'FaultCode?': type(FaultCodeSchema).and(
    type('unknown').describe(
      '<p> Indicates the type of anomaly associated with the label. </p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data.</p>',
    ),
  ),
  'Equipment?': type(EquipmentSchema).and(
    type('unknown').describe(
      ' Indicates that a label pertains to a particular piece of equipment. ',
    ),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe(' The time at which the label was created. '),
  ),
}).describe(' Information about the label. ')

export type LabelSummary = typeof LabelSummarySchema.infer

export const LabelSummariesSchema = type(LabelSummarySchema).array()

export type LabelSummaries = typeof LabelSummariesSchema.infer

export const ListLabelsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' An opaque pagination token indicating where to continue the listing of datasets. ',
    ),
  ),
  'LabelSummaries?': type(LabelSummariesSchema).and(
    type('unknown').describe(' A summary of the items in the label group. '),
  ),
})

export type ListLabelsResponse = typeof ListLabelsResponseSchema.infer

export const ListLabelsRequestSchema = type({
  LabelGroupName: type(LabelGroupNameSchema).and(
    type('unknown').describe(' Retruns the name of the label group. '),
  ),
  'IntervalStartTime?': type(TimestampSchema).and(
    type('unknown').describe(
      ' Returns all the labels with a end time equal to or later than the start time given. ',
    ),
  ),
  'IntervalEndTime?': type(TimestampSchema).and(
    type('unknown').describe(
      ' Returns all labels with a start time earlier than the end time given. ',
    ),
  ),
  'FaultCode?': type(FaultCodeSchema).and(
    type('unknown').describe(' Returns labels with a particular fault code. '),
  ),
  'Equipment?': type(EquipmentSchema).and(
    type('unknown').describe(' Lists the labels that pertain to a particular piece of equipment. '),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' An opaque pagination token indicating where to continue the listing of label groups. ',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(' Specifies the maximum number of labels to list. '),
  ),
})

export type ListLabelsRequest = typeof ListLabelsRequestSchema.infer

export const ModelSummarySchema = type({
  'ModelName?': type(ModelNameSchema).and(type('unknown').describe('The name of the ML model. ')),
  'ModelArn?': type(ModelArnSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the ML model. '),
  ),
  'DatasetName?': type(DatasetNameSchema).and(
    type('unknown').describe('The name of the dataset being used for the ML model. '),
  ),
  'DatasetArn?': type(DatasetArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of the dataset used to create the model. ',
    ),
  ),
  'Status?': type(ModelStatusSchema).and(
    type('unknown').describe('Indicates the status of the ML model. '),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the specific model was created. '),
  ),
}).describe(
  'Provides information about the specified ML model, including dataset and model names and ARNs, as well as status. ',
)

export type ModelSummary = typeof ModelSummarySchema.infer

export const ModelSummariesSchema = type(ModelSummarySchema).array()

export type ModelSummaries = typeof ModelSummariesSchema.infer

export const ListModelsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' An opaque pagination token indicating where to continue the listing of ML models. ',
    ),
  ),
  'ModelSummaries?': type(ModelSummariesSchema).and(
    type('unknown').describe(
      'Provides information on the specified model, including created time, model and dataset ARNs, and status. ',
    ),
  ),
})

export type ListModelsResponse = typeof ListModelsResponseSchema.infer

export const ListModelsRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' An opaque pagination token indicating where to continue the listing of ML models. ',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(' Specifies the maximum number of ML models to list. '),
  ),
  'Status?': type(ModelStatusSchema).and(type('unknown').describe('The status of the ML model. ')),
  'ModelNameBeginsWith?': type(ModelNameSchema).and(
    type('unknown').describe('The beginning of the name of the ML models being listed. '),
  ),
  'DatasetNameBeginsWith?': type(DatasetNameSchema).and(
    type('unknown').describe(
      'The beginning of the name of the dataset of the ML models to be listed. ',
    ),
  ),
})

export type ListModelsRequest = typeof ListModelsRequestSchema.infer

export const ComponentNameSchema = type('string')
  .and(/^[0-9a-zA-Z._\-]{1,200}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type ComponentName = typeof ComponentNameSchema.infer

export const SensorNameSchema = type('string')
  .and(/^[0-9a-zA-Z:#$.\-_]{1,200}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type SensorName = typeof SensorNameSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const FloatSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)

export type Float = typeof FloatSchema.infer

export const CountPercentSchema = type({
  Count: type(IntegerSchema).and(
    type('unknown').describe(' Indicates the count of occurences of the given statistic. '),
  ),
  Percentage: type(FloatSchema).and(
    type('unknown').describe(' Indicates the percentage of occurances of the given statistic. '),
  ),
}).describe(' Entity that comprises information of count and percentage. ')

export type CountPercent = typeof CountPercentSchema.infer

export const StatisticalIssueStatusSchema = type("'POTENTIAL_ISSUE_DETECTED' | 'NO_ISSUE_DETECTED'")

export type StatisticalIssueStatus = typeof StatisticalIssueStatusSchema.infer

export const CategoricalValuesSchema = type({
  Status: type(StatisticalIssueStatusSchema).and(
    type('unknown').describe(
      ' Indicates whether there is a potential data issue related to categorical values. ',
    ),
  ),
  'NumberOfCategory?': type(IntegerSchema).and(
    type('unknown').describe(' Indicates the number of categories in the data. '),
  ),
}).describe(' Entity that comprises information on categorical values in data. ')

export type CategoricalValues = typeof CategoricalValuesSchema.infer

export const MultipleOperatingModesSchema = type({
  Status: type(StatisticalIssueStatusSchema).and(
    type('unknown').describe(
      ' Indicates whether there is a potential data issue related to having multiple operating modes. ',
    ),
  ),
}).describe(' Entity that comprises information on operating modes in data. ')

export type MultipleOperatingModes = typeof MultipleOperatingModesSchema.infer

export const LargeTimestampGapsSchema = type({
  Status: type(StatisticalIssueStatusSchema).and(
    type('unknown').describe(
      ' Indicates whether there is a potential data issue related to large gaps in timestamps. ',
    ),
  ),
  'NumberOfLargeTimestampGaps?': type(IntegerSchema).and(
    type('unknown').describe(' Indicates the number of large timestamp gaps, if there are any. '),
  ),
  'MaxTimestampGapInDays?': type(IntegerSchema).and(
    type('unknown').describe(' Indicates the size of the largest timestamp gap, in days. '),
  ),
}).describe(
  ' Entity that comprises information on large gaps between consecutive timestamps in data. ',
)

export type LargeTimestampGaps = typeof LargeTimestampGapsSchema.infer

export const MonotonicitySchema = type("'DECREASING' | 'INCREASING' | 'STATIC'")

export type Monotonicity = typeof MonotonicitySchema.infer

export const MonotonicValuesSchema = type({
  Status: type(StatisticalIssueStatusSchema).and(
    type('unknown').describe(
      ' Indicates whether there is a potential data issue related to having monotonic values. ',
    ),
  ),
  'Monotonicity?': type(MonotonicitySchema).and(
    type('unknown').describe(
      ' Indicates the monotonicity of values. Can be INCREASING, DECREASING, or STATIC. ',
    ),
  ),
}).describe(' Entity that comprises information on monotonic values in the data. ')

export type MonotonicValues = typeof MonotonicValuesSchema.infer

export const SensorStatisticsSummarySchema = type({
  'ComponentName?': type(ComponentNameSchema).and(
    type('unknown').describe(
      ' Name of the component to which the particular sensor belongs for which the statistics belong to. ',
    ),
  ),
  'SensorName?': type(SensorNameSchema).and(
    type('unknown').describe(' Name of the sensor that the statistics belong to. '),
  ),
  'DataExists?': type(BooleanSchema).and(
    type('unknown').describe(
      ' Parameter that indicates whether data exists for the sensor that the statistics belong to. ',
    ),
  ),
  'MissingValues?': type(CountPercentSchema).and(
    type('unknown').describe(
      ' Parameter that describes the total number of, and percentage of, values that are missing for the sensor that the statistics belong to. ',
    ),
  ),
  'InvalidValues?': type(CountPercentSchema).and(
    type('unknown').describe(
      ' Parameter that describes the total number of, and percentage of, values that are invalid for the sensor that the statistics belong to. ',
    ),
  ),
  'InvalidDateEntries?': type(CountPercentSchema).and(
    type('unknown').describe(
      ' Parameter that describes the total number of invalid date entries associated with the sensor that the statistics belong to. ',
    ),
  ),
  'DuplicateTimestamps?': type(CountPercentSchema).and(
    type('unknown').describe(
      ' Parameter that describes the total number of duplicate timestamp records associated with the sensor that the statistics belong to. ',
    ),
  ),
  'CategoricalValues?': type(CategoricalValuesSchema).and(
    type('unknown').describe(
      ' Parameter that describes potential risk about whether data associated with the sensor is categorical. ',
    ),
  ),
  'MultipleOperatingModes?': type(MultipleOperatingModesSchema).and(
    type('unknown').describe(
      ' Parameter that describes potential risk about whether data associated with the sensor has more than one operating mode. ',
    ),
  ),
  'LargeTimestampGaps?': type(LargeTimestampGapsSchema).and(
    type('unknown').describe(
      ' Parameter that describes potential risk about whether data associated with the sensor contains one or more large gaps between consecutive timestamps. ',
    ),
  ),
  'MonotonicValues?': type(MonotonicValuesSchema).and(
    type('unknown').describe(
      ' Parameter that describes potential risk about whether data associated with the sensor is mostly monotonic. ',
    ),
  ),
  'DataStartTime?': type(TimestampSchema).and(
    type('unknown').describe(
      ' Indicates the time reference to indicate the beginning of valid data associated with the sensor that the statistics belong to. ',
    ),
  ),
  'DataEndTime?': type(TimestampSchema).and(
    type('unknown').describe(
      ' Indicates the time reference to indicate the end of valid data associated with the sensor that the statistics belong to. ',
    ),
  ),
}).describe(
  ' Summary of ingestion statistics like whether data exists, number of missing values, number of invalid values and so on related to the particular sensor. ',
)

export type SensorStatisticsSummary = typeof SensorStatisticsSummarySchema.infer

export const SensorStatisticsSummariesSchema = type(SensorStatisticsSummarySchema).array()

export type SensorStatisticsSummaries = typeof SensorStatisticsSummariesSchema.infer

export const ListSensorStatisticsResponseSchema = type({
  'SensorStatisticsSummaries?': type(SensorStatisticsSummariesSchema).and(
    type('unknown').describe(
      'Provides ingestion-based statistics regarding the specified sensor with respect to various validation types, such as whether data exists, the number and percentage of missing values, and the number and percentage of duplicate timestamps. ',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An opaque pagination token indicating where to continue the listing of sensor statistics. ',
    ),
  ),
})

export type ListSensorStatisticsResponse = typeof ListSensorStatisticsResponseSchema.infer

export const ListSensorStatisticsRequestSchema = type({
  DatasetName: type(DatasetNameSchema).and(
    type('unknown').describe(
      ' The name of the dataset associated with the list of Sensor Statistics. ',
    ),
  ),
  'IngestionJobId?': type(IngestionJobIdSchema).and(
    type('unknown').describe(
      ' The ingestion job id associated with the list of Sensor Statistics. To get sensor statistics for a particular ingestion job id, both dataset name and ingestion job id must be submitted as inputs. ',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Specifies the maximum number of sensors for which to retrieve statistics. ',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An opaque pagination token indicating where to continue the listing of sensor statistics. ',
    ),
  ),
})

export type ListSensorStatisticsRequest = typeof ListSensorStatisticsRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(' Any tags associated with the resource. '),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const AmazonResourceArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))

export type AmazonResourceArn = typeof AmazonResourceArnSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceArn: type(AmazonResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource (such as the dataset or model) that is the focus of the <code>ListTagsForResource</code> operation. ',
    ),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const StartDataIngestionJobResponseSchema = type({
  'JobId?': type(IngestionJobIdSchema).and(
    type('unknown').describe('Indicates the job ID of the data ingestion job. '),
  ),
  'Status?': type(IngestionJobStatusSchema).and(
    type('unknown').describe(
      'Indicates the status of the <code>StartDataIngestionJob</code> operation. ',
    ),
  ),
})

export type StartDataIngestionJobResponse = typeof StartDataIngestionJobResponseSchema.infer

export const StartDataIngestionJobRequestSchema = type({
  DatasetName: type(DatasetIdentifierSchema).and(
    type('unknown').describe('The name of the dataset being used by the data ingestion job. '),
  ),
  IngestionInputConfiguration: type(IngestionInputConfigurationSchema).and(
    type('unknown').describe(
      ' Specifies information for the input data for the data ingestion job, including dataset S3 location. ',
    ),
  ),
  RoleArn: type(IamRoleArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of a role with permission to access the data source for the data ingestion job. ',
    ),
  ),
  ClientToken: type(IdempotenceTokenSchema).and(
    type('unknown').describe(
      ' A unique identifier for the request. If you do not set the client request token, Amazon Lookout for Equipment generates one. ',
    ),
  ),
})

export type StartDataIngestionJobRequest = typeof StartDataIngestionJobRequestSchema.infer

export const StartInferenceSchedulerResponseSchema = type({
  'ModelArn?': type(ModelArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the ML model being used by the inference scheduler. ',
    ),
  ),
  'ModelName?': type(ModelNameSchema).and(
    type('unknown').describe('The name of the ML model being used by the inference scheduler. '),
  ),
  'InferenceSchedulerName?': type(InferenceSchedulerNameSchema).and(
    type('unknown').describe('The name of the inference scheduler being started. '),
  ),
  'InferenceSchedulerArn?': type(InferenceSchedulerArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the inference scheduler being started. ',
    ),
  ),
  'Status?': type(InferenceSchedulerStatusSchema).and(
    type('unknown').describe('Indicates the status of the inference scheduler. '),
  ),
})

export type StartInferenceSchedulerResponse = typeof StartInferenceSchedulerResponseSchema.infer

export const StartInferenceSchedulerRequestSchema = type({
  InferenceSchedulerName: type(InferenceSchedulerIdentifierSchema).and(
    type('unknown').describe('The name of the inference scheduler to be started. '),
  ),
})

export type StartInferenceSchedulerRequest = typeof StartInferenceSchedulerRequestSchema.infer

export const StopInferenceSchedulerResponseSchema = type({
  'ModelArn?': type(ModelArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the ML model used by the inference scheduler being stopped. ',
    ),
  ),
  'ModelName?': type(ModelNameSchema).and(
    type('unknown').describe(
      'The name of the ML model used by the inference scheduler being stopped. ',
    ),
  ),
  'InferenceSchedulerName?': type(InferenceSchedulerNameSchema).and(
    type('unknown').describe('The name of the inference scheduler being stopped. '),
  ),
  'InferenceSchedulerArn?': type(InferenceSchedulerArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the inference schedule being stopped. ',
    ),
  ),
  'Status?': type(InferenceSchedulerStatusSchema).and(
    type('unknown').describe('Indicates the status of the inference scheduler. '),
  ),
})

export type StopInferenceSchedulerResponse = typeof StopInferenceSchedulerResponseSchema.infer

export const StopInferenceSchedulerRequestSchema = type({
  InferenceSchedulerName: type(InferenceSchedulerIdentifierSchema).and(
    type('unknown').describe('The name of the inference scheduler to be stopped. '),
  ),
})

export type StopInferenceSchedulerRequest = typeof StopInferenceSchedulerRequestSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceArn: type(AmazonResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the specific resource to which the tag should be associated. ',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe(
      'The tag or tags to be associated with a specific resource. Both the tag key and value are specified. ',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceArn: type(AmazonResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource to which the tag is currently associated. ',
    ),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe(
      'Specifies the key of the tag to be removed from a specified resource. ',
    ),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateInferenceSchedulerRequestSchema = type({
  InferenceSchedulerName: type(InferenceSchedulerIdentifierSchema).and(
    type('unknown').describe('The name of the inference scheduler to be updated. '),
  ),
  'DataDelayOffsetInMinutes?': type(DataDelayOffsetInMinutesSchema).and(
    type('unknown').describe(
      " A period of time (in minutes) by which inference on the data is delayed after the data starts. For instance, if you select an offset delay time of five minutes, inference will not begin on the data until the first data measurement after the five minute mark. For example, if five minutes is selected, the inference scheduler will wake up at the configured frequency with the additional five minute delay time to check the customer S3 bucket. The customer can upload data at the same frequency and they don't need to stop and restart the scheduler when uploading new data.",
    ),
  ),
  'DataUploadFrequency?': type(DataUploadFrequencySchema).and(
    type('unknown').describe(
      'How often data is uploaded to the source S3 bucket for the input data. The value chosen is the length of time between data uploads. For instance, if you select 5 minutes, Amazon Lookout for Equipment will upload the real-time data to the source bucket once every 5 minutes. This frequency also determines how often Amazon Lookout for Equipment starts a scheduled inference on your data. In this example, it starts once every 5 minutes. ',
    ),
  ),
  'DataInputConfiguration?': type(InferenceInputConfigurationSchema).and(
    type('unknown').describe(
      ' Specifies information for the input data for the inference scheduler, including delimiter, format, and dataset location. ',
    ),
  ),
  'DataOutputConfiguration?': type(InferenceOutputConfigurationSchema).and(
    type('unknown').describe(
      ' Specifies information for the output results from the inference scheduler, including the output S3 location. ',
    ),
  ),
  'RoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of a role with permission to access the data source for the inference scheduler. ',
    ),
  ),
})

export type UpdateInferenceSchedulerRequest = typeof UpdateInferenceSchedulerRequestSchema.infer

export const UpdateLabelGroupRequestSchema = type({
  LabelGroupName: type(LabelGroupNameSchema).and(
    type('unknown').describe(' The name of the label group to be updated. '),
  ),
  'FaultCodes?': type(FaultCodesSchema).and(
    type('unknown').describe(
      '<p> Updates the code indicating the type of anomaly associated with the label. </p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data.</p>',
    ),
  ),
})

export type UpdateLabelGroupRequest = typeof UpdateLabelGroupRequestSchema.infer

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

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateDatasetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLookoutEquipmentFrontendService.CreateDataset'",
    })['~standard'],
  },
  json: { '~standard': CreateDatasetRequestSchema['~standard'] },
  response: { '~standard': CreateDatasetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateInferenceSchedulerHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLookoutEquipmentFrontendService.CreateInferenceScheduler'",
      })['~standard'],
    },
    json: { '~standard': CreateInferenceSchedulerRequestSchema['~standard'] },
    response: { '~standard': CreateInferenceSchedulerResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLookoutEquipmentFrontendService.CreateLabel'",
    })['~standard'],
  },
  json: { '~standard': CreateLabelRequestSchema['~standard'] },
  response: { '~standard': CreateLabelResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabelGroupHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLookoutEquipmentFrontendService.CreateLabelGroup'",
      })['~standard'],
    },
    json: { '~standard': CreateLabelGroupRequestSchema['~standard'] },
    response: { '~standard': CreateLabelGroupResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateModelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLookoutEquipmentFrontendService.CreateModel'",
    })['~standard'],
  },
  json: { '~standard': CreateModelRequestSchema['~standard'] },
  response: { '~standard': CreateModelResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteDatasetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLookoutEquipmentFrontendService.DeleteDataset'",
    })['~standard'],
  },
  json: { '~standard': DeleteDatasetRequestSchema['~standard'] },
})

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteInferenceSchedulerHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLookoutEquipmentFrontendService.DeleteInferenceScheduler'",
      })['~standard'],
    },
    json: { '~standard': DeleteInferenceSchedulerRequestSchema['~standard'] },
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLookoutEquipmentFrontendService.DeleteLabel'",
    })['~standard'],
  },
  json: { '~standard': DeleteLabelRequestSchema['~standard'] },
})

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabelGroupHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLookoutEquipmentFrontendService.DeleteLabelGroup'",
      })['~standard'],
    },
    json: { '~standard': DeleteLabelGroupRequestSchema['~standard'] },
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteModelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLookoutEquipmentFrontendService.DeleteModel'",
    })['~standard'],
  },
  json: { '~standard': DeleteModelRequestSchema['~standard'] },
})

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDataIngestionJobHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLookoutEquipmentFrontendService.DescribeDataIngestionJob'",
      })['~standard'],
    },
    json: { '~standard': DescribeDataIngestionJobRequestSchema['~standard'] },
    response: { '~standard': DescribeDataIngestionJobResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDatasetHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLookoutEquipmentFrontendService.DescribeDataset'",
      })['~standard'],
    },
    json: { '~standard': DescribeDatasetRequestSchema['~standard'] },
    response: { '~standard': DescribeDatasetResponseSchema['~standard'] },
  },
)

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeInferenceSchedulerHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLookoutEquipmentFrontendService.DescribeInferenceScheduler'",
      })['~standard'],
    },
    json: { '~standard': DescribeInferenceSchedulerRequestSchema['~standard'] },
    response: { '~standard': DescribeInferenceSchedulerResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLookoutEquipmentFrontendService.DescribeLabel'",
    })['~standard'],
  },
  json: { '~standard': DescribeLabelRequestSchema['~standard'] },
  response: { '~standard': DescribeLabelResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabelGroupHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLookoutEquipmentFrontendService.DescribeLabelGroup'",
      })['~standard'],
    },
    json: { '~standard': DescribeLabelGroupRequestSchema['~standard'] },
    response: { '~standard': DescribeLabelGroupResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeModelHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLookoutEquipmentFrontendService.DescribeModel'",
    })['~standard'],
  },
  json: { '~standard': DescribeModelRequestSchema['~standard'] },
  response: { '~standard': DescribeModelResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceListDataIngestionJobsHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLookoutEquipmentFrontendService.ListDataIngestionJobs'",
      })['~standard'],
    },
    json: { '~standard': ListDataIngestionJobsRequestSchema['~standard'] },
    response: { '~standard': ListDataIngestionJobsResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceListDatasetsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLookoutEquipmentFrontendService.ListDatasets'",
    })['~standard'],
  },
  json: { '~standard': ListDatasetsRequestSchema['~standard'] },
  response: { '~standard': ListDatasetsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceEventsHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLookoutEquipmentFrontendService.ListInferenceEvents'",
      })['~standard'],
    },
    json: { '~standard': ListInferenceEventsRequestSchema['~standard'] },
    response: { '~standard': ListInferenceEventsResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceExecutionsHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLookoutEquipmentFrontendService.ListInferenceExecutions'",
      })['~standard'],
    },
    json: { '~standard': ListInferenceExecutionsRequestSchema['~standard'] },
    response: { '~standard': ListInferenceExecutionsResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceSchedulersHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLookoutEquipmentFrontendService.ListInferenceSchedulers'",
      })['~standard'],
    },
    json: { '~standard': ListInferenceSchedulersRequestSchema['~standard'] },
    response: { '~standard': ListInferenceSchedulersResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceListLabelGroupsHandler = defineHandler(
  {
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLookoutEquipmentFrontendService.ListLabelGroups'",
      })['~standard'],
    },
    json: { '~standard': ListLabelGroupsRequestSchema['~standard'] },
    response: { '~standard': ListLabelGroupsResponseSchema['~standard'] },
  },
)

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceListLabelsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLookoutEquipmentFrontendService.ListLabels'",
    })['~standard'],
  },
  json: { '~standard': ListLabelsRequestSchema['~standard'] },
  response: { '~standard': ListLabelsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceListModelsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLookoutEquipmentFrontendService.ListModels'",
    })['~standard'],
  },
  json: { '~standard': ListModelsRequestSchema['~standard'] },
  response: { '~standard': ListModelsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceListSensorStatisticsHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLookoutEquipmentFrontendService.ListSensorStatistics'",
      })['~standard'],
    },
    json: { '~standard': ListSensorStatisticsRequestSchema['~standard'] },
    response: { '~standard': ListSensorStatisticsResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceListTagsForResourceHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLookoutEquipmentFrontendService.ListTagsForResource'",
      })['~standard'],
    },
    json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
    response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceStartDataIngestionJobHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLookoutEquipmentFrontendService.StartDataIngestionJob'",
      })['~standard'],
    },
    json: { '~standard': StartDataIngestionJobRequestSchema['~standard'] },
    response: { '~standard': StartDataIngestionJobResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceStartInferenceSchedulerHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLookoutEquipmentFrontendService.StartInferenceScheduler'",
      })['~standard'],
    },
    json: { '~standard': StartInferenceSchedulerRequestSchema['~standard'] },
    response: { '~standard': StartInferenceSchedulerResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceStopInferenceSchedulerHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLookoutEquipmentFrontendService.StopInferenceScheduler'",
      })['~standard'],
    },
    json: { '~standard': StopInferenceSchedulerRequestSchema['~standard'] },
    response: { '~standard': StopInferenceSchedulerResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceTagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLookoutEquipmentFrontendService.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceUntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLookoutEquipmentFrontendService.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceUpdateInferenceSchedulerHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLookoutEquipmentFrontendService.UpdateInferenceScheduler'",
      })['~standard'],
    },
    json: { '~standard': UpdateInferenceSchedulerRequestSchema['~standard'] },
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceUpdateLabelGroupHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLookoutEquipmentFrontendService.UpdateLabelGroup'",
      })['~standard'],
    },
    json: { '~standard': UpdateLabelGroupRequestSchema['~standard'] },
  })
