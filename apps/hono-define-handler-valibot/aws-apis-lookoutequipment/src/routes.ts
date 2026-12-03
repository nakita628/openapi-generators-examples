import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DatasetNameSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-zA-Z_-]{1,200}$/),
  v.minCodePoints(1),
  v.maxCodePoints(200),
)

export type DatasetName = v.InferOutput<typeof DatasetNameSchema>

export const DatasetArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws(-[^:]+)?:lookoutequipment:[a-zA-Z0-9\-]*:[0-9]{12}:dataset\/.+/),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type DatasetArn = v.InferOutput<typeof DatasetArnSchema>

export const DatasetStatusSchema = v.picklist(['CREATED', 'INGESTION_IN_PROGRESS', 'ACTIVE'])

export type DatasetStatus = v.InferOutput<typeof DatasetStatusSchema>

export const CreateDatasetResponseSchema = v.partial(
  v.object({
    DatasetName: v.intersect([
      DatasetNameSchema,
      v.pipe(v.any(), v.description('The name of the dataset being created. ')),
    ]),
    DatasetArn: v.intersect([
      DatasetArnSchema,
      v.pipe(
        v.any(),
        v.description(' The Amazon Resource Name (ARN) of the dataset being created. '),
      ),
    ]),
    Status: v.intersect([
      DatasetStatusSchema,
      v.pipe(
        v.any(),
        v.description('Indicates the status of the <code>CreateDataset</code> operation. '),
      ),
    ]),
  }),
)

export type CreateDatasetResponse = v.InferOutput<typeof CreateDatasetResponseSchema>

export const InlineDataSchemaSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1000000),
)

export type InlineDataSchema = v.InferOutput<typeof InlineDataSchemaSchema>

export const DatasetSchemaSchema = v.pipe(
  v.partial(
    v.object({
      InlineDataSchema: v.intersect([InlineDataSchemaSchema, v.pipe(v.any(), v.description(' '))]),
    }),
  ),
  v.description('Provides information about the data schema used with the given dataset. '),
)

export type DatasetSchema = v.InferOutput<typeof DatasetSchemaSchema>

export const NameOrArnSchema = v.pipe(
  v.string(),
  v.regex(/^[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,2048}$/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type NameOrArn = v.InferOutput<typeof NameOrArnSchema>

export const IdempotenceTokenSchema = v.pipe(
  v.string(),
  v.regex(/\p{ASCII}{1,256}/u),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type IdempotenceToken = v.InferOutput<typeof IdempotenceTokenSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/[\s\w+-=\.:\/@]*/),
  v.minCodePoints(0),
  v.maxCodePoints(256),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([
      TagKeySchema,
      v.pipe(v.any(), v.description('The key for the specified tag. ')),
    ]),
    Value: v.intersect([
      TagValueSchema,
      v.pipe(v.any(), v.description('The value for the specified tag. ')),
    ]),
  }),
  v.description('A tag is a key-value pair that can be added to a resource as metadata. '),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200))

export type TagList = v.InferOutput<typeof TagListSchema>

export const CreateDatasetRequestSchema = v.object({
  DatasetName: v.intersect([
    DatasetNameSchema,
    v.pipe(v.any(), v.description('The name of the dataset being created. ')),
  ]),
  DatasetSchema: v.optional(
    v.intersect([
      DatasetSchemaSchema,
      v.pipe(
        v.any(),
        v.description(
          'A JSON description of the data that is in each time series dataset, including names, column names, and data types. ',
        ),
      ),
    ]),
  ),
  ServerSideKmsKeyId: v.optional(
    v.intersect([
      NameOrArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'Provides the identifier of the KMS key used to encrypt dataset data by Amazon Lookout for Equipment. ',
        ),
      ),
    ]),
  ),
  ClientToken: v.intersect([
    IdempotenceTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        ' A unique identifier for the request. If you do not set the client request token, Amazon Lookout for Equipment generates one. ',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description('Any tags associated with the ingested data described in the dataset. '),
      ),
    ]),
  ),
})

export type CreateDatasetRequest = v.InferOutput<typeof CreateDatasetRequestSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const InferenceSchedulerArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws(-[^:]+)?:lookoutequipment:[a-zA-Z0-9\-]*:[0-9]{12}:inference-scheduler\/.+/),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type InferenceSchedulerArn = v.InferOutput<typeof InferenceSchedulerArnSchema>

export const InferenceSchedulerNameSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-zA-Z_-]{1,200}$/),
  v.minCodePoints(1),
  v.maxCodePoints(200),
)

export type InferenceSchedulerName = v.InferOutput<typeof InferenceSchedulerNameSchema>

export const InferenceSchedulerStatusSchema = v.picklist([
  'PENDING',
  'RUNNING',
  'STOPPING',
  'STOPPED',
])

export type InferenceSchedulerStatus = v.InferOutput<typeof InferenceSchedulerStatusSchema>

export const CreateInferenceSchedulerResponseSchema = v.partial(
  v.object({
    InferenceSchedulerArn: v.intersect([
      InferenceSchedulerArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the inference scheduler being created. '),
      ),
    ]),
    InferenceSchedulerName: v.intersect([
      InferenceSchedulerNameSchema,
      v.pipe(v.any(), v.description('The name of inference scheduler being created. ')),
    ]),
    Status: v.intersect([
      InferenceSchedulerStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates the status of the <code>CreateInferenceScheduler</code> operation. ',
        ),
      ),
    ]),
  }),
)

export type CreateInferenceSchedulerResponse = v.InferOutput<
  typeof CreateInferenceSchedulerResponseSchema
>

export const ModelNameSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-zA-Z_-]{1,200}$/),
  v.minCodePoints(1),
  v.maxCodePoints(200),
)

export type ModelName = v.InferOutput<typeof ModelNameSchema>

export const DataDelayOffsetInMinutesSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(60),
)

export type DataDelayOffsetInMinutes = v.InferOutput<typeof DataDelayOffsetInMinutesSchema>

export const DataUploadFrequencySchema = v.picklist(['PT5M', 'PT10M', 'PT15M', 'PT30M', 'PT1H'])

export type DataUploadFrequency = v.InferOutput<typeof DataUploadFrequencySchema>

export const S3BucketSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9]$/),
  v.minCodePoints(3),
  v.maxCodePoints(63),
)

export type S3Bucket = v.InferOutput<typeof S3BucketSchema>

export const S3PrefixSchema = v.pipe(
  v.string(),
  v.regex(/(^$)|([\u0009\u000A\u000D\u0020-\u00FF]{1,1023}\/$)/),
  v.minCodePoints(0),
  v.maxCodePoints(1024),
)

export type S3Prefix = v.InferOutput<typeof S3PrefixSchema>

export const InferenceS3InputConfigurationSchema = v.pipe(
  v.object({
    Bucket: v.intersect([
      S3BucketSchema,
      v.pipe(v.any(), v.description('The bucket containing the input dataset for the inference. ')),
    ]),
    Prefix: v.optional(
      v.intersect([
        S3PrefixSchema,
        v.pipe(
          v.any(),
          v.description('The prefix for the S3 bucket used for the input data for the inference. '),
        ),
      ]),
    ),
  }),
  v.description(
    ' Specifies configuration information for the input data for the inference, including input data S3 location. ',
  ),
)

export type InferenceS3InputConfiguration = v.InferOutput<
  typeof InferenceS3InputConfigurationSchema
>

export const TimeZoneOffsetSchema = v.pipe(v.string(), v.regex(/^(\+|\-)[0-9]{2}\:[0-9]{2}$/))

export type TimeZoneOffset = v.InferOutput<typeof TimeZoneOffsetSchema>

export const FileNameTimestampFormatSchema = v.pipe(
  v.string(),
  v.regex(/^EPOCH|yyyy-MM-dd-HH-mm-ss|yyyyMMddHHmmss$/),
)

export type FileNameTimestampFormat = v.InferOutput<typeof FileNameTimestampFormatSchema>

export const ComponentTimestampDelimiterSchema = v.pipe(
  v.string(),
  v.regex(/^(\-|\_|\s)?$/),
  v.minCodePoints(0),
  v.maxCodePoints(1),
)

export type ComponentTimestampDelimiter = v.InferOutput<typeof ComponentTimestampDelimiterSchema>

export const InferenceInputNameConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      TimestampFormat: v.intersect([
        FileNameTimestampFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The format of the timestamp, whether Epoch time, or standard, with or without hyphens (-). ',
          ),
        ),
      ]),
      ComponentTimestampDelimiter: v.intersect([
        ComponentTimestampDelimiterSchema,
        v.pipe(
          v.any(),
          v.description('Indicates the delimiter character used between items in the data. '),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies configuration information for the input data for the inference, including timestamp format and delimiter. ',
  ),
)

export type InferenceInputNameConfiguration = v.InferOutput<
  typeof InferenceInputNameConfigurationSchema
>

export const InferenceInputConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      S3InputConfiguration: v.intersect([
        InferenceS3InputConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies configuration information for the input data for the inference, including Amazon S3 location of input data.',
          ),
        ),
      ]),
      InputTimeZoneOffset: v.intersect([
        TimeZoneOffsetSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the difference between your time zone and Coordinated Universal Time (UTC).',
          ),
        ),
      ]),
      InferenceInputNameConfiguration: v.intersect([
        InferenceInputNameConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies configuration information for the input data for the inference, including timestamp format and delimiter. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies configuration information for the input data for the inference, including Amazon S3 location of input data.. ',
  ),
)

export type InferenceInputConfiguration = v.InferOutput<typeof InferenceInputConfigurationSchema>

export const InferenceS3OutputConfigurationSchema = v.pipe(
  v.object({
    Bucket: v.intersect([
      S3BucketSchema,
      v.pipe(
        v.any(),
        v.description(' The bucket containing the output results from the inference '),
      ),
    ]),
    Prefix: v.optional(
      v.intersect([
        S3PrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The prefix for the S3 bucket used for the output results from the inference. ',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    ' Specifies configuration information for the output results from the inference, including output S3 location. ',
  ),
)

export type InferenceS3OutputConfiguration = v.InferOutput<
  typeof InferenceS3OutputConfigurationSchema
>

export const InferenceOutputConfigurationSchema = v.pipe(
  v.object({
    S3OutputConfiguration: v.intersect([
      InferenceS3OutputConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies configuration information for the output results from for the inference, output S3 location. ',
        ),
      ),
    ]),
    KmsKeyId: v.optional(
      v.intersect([
        NameOrArnSchema,
        v.pipe(
          v.any(),
          v.description('The ID number for the AWS KMS key used to encrypt the inference output. '),
        ),
      ]),
    ),
  }),
  v.description(
    ' Specifies configuration information for the output results from for the inference, including KMS key ID and output S3 location. ',
  ),
)

export type InferenceOutputConfiguration = v.InferOutput<typeof InferenceOutputConfigurationSchema>

export const IamRoleArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws(-[^:]+)?:iam::[0-9]{12}:role\/.+/),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type IamRoleArn = v.InferOutput<typeof IamRoleArnSchema>

export const CreateInferenceSchedulerRequestSchema = v.object({
  ModelName: v.intersect([
    ModelNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the previously trained ML model being used to create the inference scheduler. ',
      ),
    ),
  ]),
  InferenceSchedulerName: v.intersect([
    InferenceSchedulerNameSchema,
    v.pipe(v.any(), v.description('The name of the inference scheduler being created. ')),
  ]),
  DataDelayOffsetInMinutes: v.optional(
    v.intersect([
      DataDelayOffsetInMinutesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The interval (in minutes) of planned delay at the start of each inference segment. For example, if inference is set to run every ten minutes, the delay is set to five minutes and the time is 09:08. The inference scheduler will wake up at the configured interval (which, without a delay configured, would be 09:10) plus the additional five minute delay time (so 09:15) to check your Amazon S3 bucket. The delay provides a buffer for you to upload data at the same frequency, so that you don\'t have to stop and restart the scheduler when uploading new data.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lookout-for-equipment/latest/ug/understanding-inference-process.html">Understanding the inference process</a>.</p>',
        ),
      ),
    ]),
  ),
  DataUploadFrequency: v.intersect([
    DataUploadFrequencySchema,
    v.pipe(
      v.any(),
      v.description(
        '<p> How often data is uploaded to the source Amazon S3 bucket for the input data. The value chosen is the length of time between data uploads. For instance, if you select 5 minutes, Amazon Lookout for Equipment will upload the real-time data to the source bucket once every 5 minutes. This frequency also determines how often Amazon Lookout for Equipment runs inference on your data.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lookout-for-equipment/latest/ug/understanding-inference-process.html">Understanding the inference process</a>.</p>',
      ),
    ),
  ]),
  DataInputConfiguration: v.intersect([
    InferenceInputConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies configuration information for the input data for the inference scheduler, including delimiter, format, and dataset location. ',
      ),
    ),
  ]),
  DataOutputConfiguration: v.intersect([
    InferenceOutputConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies configuration information for the output results for the inference scheduler, including the S3 location for the output. ',
      ),
    ),
  ]),
  RoleArn: v.intersect([
    IamRoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of a role with permission to access the data source being used for the inference. ',
      ),
    ),
  ]),
  ServerSideKmsKeyId: v.optional(
    v.intersect([
      NameOrArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'Provides the identifier of the KMS key used to encrypt inference scheduler data by Amazon Lookout for Equipment. ',
        ),
      ),
    ]),
  ),
  ClientToken: v.intersect([
    IdempotenceTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        ' A unique identifier for the request. If you do not set the client request token, Amazon Lookout for Equipment generates one. ',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('Any tags associated with the inference scheduler. ')),
    ]),
  ),
})

export type CreateInferenceSchedulerRequest = v.InferOutput<
  typeof CreateInferenceSchedulerRequestSchema
>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const LabelIdSchema = v.pipe(v.string(), v.regex(/[A-Fa-f0-9]{0,32}/), v.maxCodePoints(32))

export type LabelId = v.InferOutput<typeof LabelIdSchema>

export const CreateLabelResponseSchema = v.partial(
  v.object({
    LabelId: v.intersect([
      LabelIdSchema,
      v.pipe(v.any(), v.description(' The ID of the label that you have created. ')),
    ]),
  }),
)

export type CreateLabelResponse = v.InferOutput<typeof CreateLabelResponseSchema>

export const LabelGroupNameSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-zA-Z_-]{1,200}$/),
  v.minCodePoints(1),
  v.maxCodePoints(200),
)

export type LabelGroupName = v.InferOutput<typeof LabelGroupNameSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const LabelRatingSchema = v.picklist(['ANOMALY', 'NO_ANOMALY', 'NEUTRAL'])

export type LabelRating = v.InferOutput<typeof LabelRatingSchema>

export const FaultCodeSchema = v.pipe(
  v.string(),
  v.regex(/[\P{M}\p{M}]{1,100}/u),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type FaultCode = v.InferOutput<typeof FaultCodeSchema>

export const CommentsSchema = v.pipe(
  v.string(),
  v.regex(/[\P{M}\p{M}]{1,2560}/u),
  v.minCodePoints(1),
  v.maxCodePoints(2560),
)

export type Comments = v.InferOutput<typeof CommentsSchema>

export const EquipmentSchema = v.pipe(
  v.string(),
  v.regex(/[\P{M}\p{M}]{1,200}/u),
  v.minCodePoints(1),
  v.maxCodePoints(200),
)

export type Equipment = v.InferOutput<typeof EquipmentSchema>

export const CreateLabelRequestSchema = v.object({
  LabelGroupName: v.intersect([
    LabelGroupNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p> The name of a group of labels. </p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data. </p>',
      ),
    ),
  ]),
  StartTime: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description(' The start time of the labeled event. ')),
  ]),
  EndTime: v.intersect([
    TimestampSchema,
    v.pipe(v.any(), v.description(' The end time of the labeled event. ')),
  ]),
  Rating: v.intersect([
    LabelRatingSchema,
    v.pipe(v.any(), v.description(' Indicates whether a labeled event represents an anomaly. ')),
  ]),
  FaultCode: v.optional(
    v.intersect([
      FaultCodeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> Provides additional information about the label. The fault code must be defined in the FaultCodes attribute of the label group.</p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data. </p>',
        ),
      ),
    ]),
  ),
  Notes: v.optional(
    v.intersect([
      CommentsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> Metadata providing additional information about the label. </p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data.</p>',
        ),
      ),
    ]),
  ),
  Equipment: v.optional(
    v.intersect([
      EquipmentSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> Indicates that a label pertains to a particular piece of equipment. </p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data.</p>',
        ),
      ),
    ]),
  ),
  ClientToken: v.intersect([
    IdempotenceTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        ' A unique identifier for the request to create a label. If you do not set the client request token, Lookout for Equipment generates one. ',
      ),
    ),
  ]),
})

export type CreateLabelRequest = v.InferOutput<typeof CreateLabelRequestSchema>

export const LabelGroupArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws(-[^:]+)?:lookoutequipment:[a-zA-Z0-9\-]*:[0-9]{12}:label-group\/.+/),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type LabelGroupArn = v.InferOutput<typeof LabelGroupArnSchema>

export const CreateLabelGroupResponseSchema = v.partial(
  v.object({
    LabelGroupName: v.intersect([
      LabelGroupNameSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The name of the label group that you have created. Data in this field will be retained for service usage. Follow best practices for the security of your data. ',
        ),
      ),
    ]),
    LabelGroupArn: v.intersect([
      LabelGroupArnSchema,
      v.pipe(v.any(), v.description(' The ARN of the label group that you have created. ')),
    ]),
  }),
)

export type CreateLabelGroupResponse = v.InferOutput<typeof CreateLabelGroupResponseSchema>

export const FaultCodesSchema = v.pipe(v.array(FaultCodeSchema), v.minLength(0), v.maxLength(50))

export type FaultCodes = v.InferOutput<typeof FaultCodesSchema>

export const CreateLabelGroupRequestSchema = v.object({
  LabelGroupName: v.intersect([
    LabelGroupNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p> Names a group of labels.</p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data. </p>',
      ),
    ),
  ]),
  FaultCodes: v.optional(
    v.intersect([
      FaultCodesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The acceptable fault codes (indicating the type of anomaly associated with the label) that can be used with this label group.</p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data.</p>',
        ),
      ),
    ]),
  ),
  ClientToken: v.intersect([
    IdempotenceTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        ' A unique identifier for the request to create a label group. If you do not set the client request token, Lookout for Equipment generates one. ',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> Tags that provide metadata about the label group you are creating. </p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data.</p>',
        ),
      ),
    ]),
  ),
})

export type CreateLabelGroupRequest = v.InferOutput<typeof CreateLabelGroupRequestSchema>

export const ModelArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws(-[^:]+)?:lookoutequipment:[a-zA-Z0-9\-]*:[0-9]{12}:model\/.+/),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type ModelArn = v.InferOutput<typeof ModelArnSchema>

export const ModelStatusSchema = v.picklist(['IN_PROGRESS', 'SUCCESS', 'FAILED'])

export type ModelStatus = v.InferOutput<typeof ModelStatusSchema>

export const CreateModelResponseSchema = v.partial(
  v.object({
    ModelArn: v.intersect([
      ModelArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the model being created. ')),
    ]),
    Status: v.intersect([
      ModelStatusSchema,
      v.pipe(
        v.any(),
        v.description('Indicates the status of the <code>CreateModel</code> operation. '),
      ),
    ]),
  }),
)

export type CreateModelResponse = v.InferOutput<typeof CreateModelResponseSchema>

export const DatasetIdentifierSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-zA-Z_-]{1,200}$/),
  v.minCodePoints(1),
  v.maxCodePoints(200),
)

export type DatasetIdentifier = v.InferOutput<typeof DatasetIdentifierSchema>

export const LabelsS3InputConfigurationSchema = v.pipe(
  v.object({
    Bucket: v.intersect([
      S3BucketSchema,
      v.pipe(v.any(), v.description('The name of the S3 bucket holding the label data. ')),
    ]),
    Prefix: v.optional(
      v.intersect([
        S3PrefixSchema,
        v.pipe(v.any(), v.description(' The prefix for the S3 bucket used for the label data. ')),
      ]),
    ),
  }),
  v.description(
    'The location information (prefix and bucket name) for the s3 location being used for label data. ',
  ),
)

export type LabelsS3InputConfiguration = v.InferOutput<typeof LabelsS3InputConfigurationSchema>

export const LabelsInputConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      S3InputConfiguration: v.intersect([
        LabelsS3InputConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains location information for the S3 location being used for label data. ',
          ),
        ),
      ]),
      LabelGroupName: v.intersect([
        LabelGroupNameSchema,
        v.pipe(v.any(), v.description(' The name of the label group to be used for label data. ')),
      ]),
    }),
  ),
  v.description(
    'Contains the configuration information for the S3 location being used to hold label data. ',
  ),
)

export type LabelsInputConfiguration = v.InferOutput<typeof LabelsInputConfigurationSchema>

export const TargetSamplingRateSchema = v.picklist([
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

export type TargetSamplingRate = v.InferOutput<typeof TargetSamplingRateSchema>

export const DataPreProcessingConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      TargetSamplingRate: v.intersect([
        TargetSamplingRateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The sampling rate of the data after post processing by Amazon Lookout for Equipment. For example, if you provide data that has been collected at a 1 second level and you want the system to resample the data at a 1 minute rate before training, the <code>TargetSamplingRate</code> is 1 minute.</p> <p>When providing a value for the <code>TargetSamplingRate</code>, you must attach the prefix "PT" to the rate you want. The value for a 1 second rate is therefore <i>PT1S</i>, the value for a 15 minute rate is <i>PT15M</i>, and the value for a 1 hour rate is <i>PT1H</i> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The configuration is the <code>TargetSamplingRate</code>, which is the sampling rate of the data after post processing by Amazon Lookout for Equipment. For example, if you provide data that has been collected at a 1 second level and you want the system to resample the data at a 1 minute rate before training, the <code>TargetSamplingRate</code> is 1 minute.</p> <p>When providing a value for the <code>TargetSamplingRate</code>, you must attach the prefix "PT" to the rate you want. The value for a 1 second rate is therefore <i>PT1S</i>, the value for a 15 minute rate is <i>PT15M</i>, and the value for a 1 hour rate is <i>PT1H</i> </p>',
  ),
)

export type DataPreProcessingConfiguration = v.InferOutput<
  typeof DataPreProcessingConfigurationSchema
>

export const OffConditionSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type OffCondition = v.InferOutput<typeof OffConditionSchema>

export const CreateModelRequestSchema = v.object({
  ModelName: v.intersect([
    ModelNameSchema,
    v.pipe(v.any(), v.description('The name for the ML model to be created.')),
  ]),
  DatasetName: v.intersect([
    DatasetIdentifierSchema,
    v.pipe(v.any(), v.description('The name of the dataset for the ML model being created. ')),
  ]),
  DatasetSchema: v.optional(
    v.intersect([
      DatasetSchemaSchema,
      v.pipe(v.any(), v.description('The data schema for the ML model being created. ')),
    ]),
  ),
  LabelsInputConfiguration: v.optional(
    v.intersect([
      LabelsInputConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          "The input configuration for the labels being used for the ML model that's being created. ",
        ),
      ),
    ]),
  ),
  ClientToken: v.intersect([
    IdempotenceTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the request. If you do not set the client request token, Amazon Lookout for Equipment generates one. ',
      ),
    ),
  ]),
  TrainingDataStartTime: v.optional(
    v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates the time reference in the dataset that should be used to begin the subset of training data for the ML model. ',
        ),
      ),
    ]),
  ),
  TrainingDataEndTime: v.optional(
    v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates the time reference in the dataset that should be used to end the subset of training data for the ML model. ',
        ),
      ),
    ]),
  ),
  EvaluationDataStartTime: v.optional(
    v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates the time reference in the dataset that should be used to begin the subset of evaluation data for the ML model. ',
        ),
      ),
    ]),
  ),
  EvaluationDataEndTime: v.optional(
    v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Indicates the time reference in the dataset that should be used to end the subset of evaluation data for the ML model. ',
        ),
      ),
    ]),
  ),
  RoleArn: v.optional(
    v.intersect([
      IamRoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The Amazon Resource Name (ARN) of a role with permission to access the data source being used to create the ML model. ',
        ),
      ),
    ]),
  ),
  DataPreProcessingConfiguration: v.optional(
    v.intersect([
      DataPreProcessingConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The configuration is the <code>TargetSamplingRate</code>, which is the sampling rate of the data after post processing by Amazon Lookout for Equipment. For example, if you provide data that has been collected at a 1 second level and you want the system to resample the data at a 1 minute rate before training, the <code>TargetSamplingRate</code> is 1 minute.</p> <p>When providing a value for the <code>TargetSamplingRate</code>, you must attach the prefix "PT" to the rate you want. The value for a 1 second rate is therefore <i>PT1S</i>, the value for a 15 minute rate is <i>PT15M</i>, and the value for a 1 hour rate is <i>PT1H</i> </p>',
        ),
      ),
    ]),
  ),
  ServerSideKmsKeyId: v.optional(
    v.intersect([
      NameOrArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'Provides the identifier of the KMS key used to encrypt model data by Amazon Lookout for Equipment. ',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description(' Any tags associated with the ML model being created. ')),
    ]),
  ),
  OffCondition: v.optional(
    v.intersect([
      OffConditionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates that the asset associated with this sensor has been shut off. As long as this condition is met, Lookout for Equipment will not use data from this asset for training, evaluation, or inference.',
        ),
      ),
    ]),
  ),
})

export type CreateModelRequest = v.InferOutput<typeof CreateModelRequestSchema>

export const DeleteDatasetRequestSchema = v.object({
  DatasetName: v.intersect([
    DatasetIdentifierSchema,
    v.pipe(v.any(), v.description('The name of the dataset to be deleted. ')),
  ]),
})

export type DeleteDatasetRequest = v.InferOutput<typeof DeleteDatasetRequestSchema>

export const InferenceSchedulerIdentifierSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-zA-Z_-]{1,200}$/),
  v.minCodePoints(1),
  v.maxCodePoints(200),
)

export type InferenceSchedulerIdentifier = v.InferOutput<typeof InferenceSchedulerIdentifierSchema>

export const DeleteInferenceSchedulerRequestSchema = v.object({
  InferenceSchedulerName: v.intersect([
    InferenceSchedulerIdentifierSchema,
    v.pipe(v.any(), v.description('The name of the inference scheduler to be deleted. ')),
  ]),
})

export type DeleteInferenceSchedulerRequest = v.InferOutput<
  typeof DeleteInferenceSchedulerRequestSchema
>

export const DeleteLabelRequestSchema = v.object({
  LabelGroupName: v.intersect([
    LabelGroupNameSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The name of the label group that contains the label that you want to delete. Data in this field will be retained for service usage. Follow best practices for the security of your data. ',
      ),
    ),
  ]),
  LabelId: v.intersect([
    LabelIdSchema,
    v.pipe(v.any(), v.description(' The ID of the label that you want to delete. ')),
  ]),
})

export type DeleteLabelRequest = v.InferOutput<typeof DeleteLabelRequestSchema>

export const DeleteLabelGroupRequestSchema = v.object({
  LabelGroupName: v.intersect([
    LabelGroupNameSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The name of the label group that you want to delete. Data in this field will be retained for service usage. Follow best practices for the security of your data. ',
      ),
    ),
  ]),
})

export type DeleteLabelGroupRequest = v.InferOutput<typeof DeleteLabelGroupRequestSchema>

export const DeleteModelRequestSchema = v.object({
  ModelName: v.intersect([
    ModelNameSchema,
    v.pipe(v.any(), v.description('The name of the ML model to be deleted. ')),
  ]),
})

export type DeleteModelRequest = v.InferOutput<typeof DeleteModelRequestSchema>

export const IngestionJobIdSchema = v.pipe(
  v.string(),
  v.regex(/[A-Fa-f0-9]{0,32}/),
  v.maxCodePoints(32),
)

export type IngestionJobId = v.InferOutput<typeof IngestionJobIdSchema>

export const KeyPatternSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type KeyPattern = v.InferOutput<typeof KeyPatternSchema>

export const IngestionS3InputConfigurationSchema = v.pipe(
  v.object({
    Bucket: v.intersect([
      S3BucketSchema,
      v.pipe(
        v.any(),
        v.description('The name of the S3 bucket used for the input data for the data ingestion. '),
      ),
    ]),
    Prefix: v.optional(
      v.intersect([
        S3PrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            'The prefix for the S3 location being used for the input data for the data ingestion. ',
          ),
        ),
      ]),
    ),
    KeyPattern: v.optional(
      v.intersect([
        KeyPatternSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Pattern for matching the Amazon S3 files which will be used for ingestion. If no KeyPattern is provided, we will use the default hierarchy file structure, which is same as KeyPattern {prefix}/{component_name}/* ',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    ' Specifies S3 configuration information for the input data for the data ingestion job. ',
  ),
)

export type IngestionS3InputConfiguration = v.InferOutput<
  typeof IngestionS3InputConfigurationSchema
>

export const IngestionInputConfigurationSchema = v.pipe(
  v.object({
    S3InputConfiguration: v.intersect([
      IngestionS3InputConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The location information for the S3 bucket used for input data for the data ingestion. ',
        ),
      ),
    ]),
  }),
  v.description(
    ' Specifies configuration information for the input data for the data ingestion job, including input data S3 location. ',
  ),
)

export type IngestionInputConfiguration = v.InferOutput<typeof IngestionInputConfigurationSchema>

export const IngestionJobStatusSchema = v.picklist(['IN_PROGRESS', 'SUCCESS', 'FAILED'])

export type IngestionJobStatus = v.InferOutput<typeof IngestionJobStatusSchema>

export const BoundedLengthStringSchema = v.pipe(
  v.string(),
  v.regex(/[\P{M}\p{M}]{1,5000}/u),
  v.minCodePoints(1),
  v.maxCodePoints(5000),
)

export type BoundedLengthString = v.InferOutput<typeof BoundedLengthStringSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const MissingCompleteSensorDataSchema = v.pipe(
  v.object({
    AffectedSensorCount: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(' Indicates the number of sensors that have data missing completely. '),
      ),
    ]),
  }),
  v.description(
    ' Entity that comprises information on sensors that have sensor data completely missing. ',
  ),
)

export type MissingCompleteSensorData = v.InferOutput<typeof MissingCompleteSensorDataSchema>

export const SensorsWithShortDateRangeSchema = v.pipe(
  v.object({
    AffectedSensorCount: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(' Indicates the number of sensors that have less than 90 days of data. '),
      ),
    ]),
  }),
  v.description(' Entity that comprises information on sensors that have shorter date range. '),
)

export type SensorsWithShortDateRange = v.InferOutput<typeof SensorsWithShortDateRangeSchema>

export const InsufficientSensorDataSchema = v.pipe(
  v.object({
    MissingCompleteSensorData: v.intersect([
      MissingCompleteSensorDataSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Parameter that describes the total number of sensors that have data completely missing for it. ',
        ),
      ),
    ]),
    SensorsWithShortDateRange: v.intersect([
      SensorsWithShortDateRangeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Parameter that describes the total number of sensors that have a short date range of less than 90 days of data overall. ',
        ),
      ),
    ]),
  }),
  v.description(
    ' Entity that comprises aggregated information on sensors having insufficient data. ',
  ),
)

export type InsufficientSensorData = v.InferOutput<typeof InsufficientSensorDataSchema>

export const MissingSensorDataSchema = v.pipe(
  v.object({
    AffectedSensorCount: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(' Indicates the number of sensors that have atleast some data missing. '),
      ),
    ]),
    TotalNumberOfMissingValues: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(' Indicates the total number of missing values across all the sensors. '),
      ),
    ]),
  }),
  v.description(' Entity that comprises aggregated information on sensors having missing data. '),
)

export type MissingSensorData = v.InferOutput<typeof MissingSensorDataSchema>

export const InvalidSensorDataSchema = v.pipe(
  v.object({
    AffectedSensorCount: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(' Indicates the number of sensors that have at least some invalid values. '),
      ),
    ]),
    TotalNumberOfInvalidValues: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(' Indicates the total number of invalid values across all the sensors. '),
      ),
    ]),
  }),
  v.description(
    ' Entity that comprises aggregated information on sensors having insufficient data. ',
  ),
)

export type InvalidSensorData = v.InferOutput<typeof InvalidSensorDataSchema>

export const UnsupportedTimestampsSchema = v.pipe(
  v.object({
    TotalNumberOfUnsupportedTimestamps: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Indicates the total number of unsupported timestamps across the ingested data. ',
        ),
      ),
    ]),
  }),
  v.description(
    ' Entity that comprises information abount unsupported timestamps in the dataset. ',
  ),
)

export type UnsupportedTimestamps = v.InferOutput<typeof UnsupportedTimestampsSchema>

export const DuplicateTimestampsSchema = v.pipe(
  v.object({
    TotalNumberOfDuplicateTimestamps: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description(' Indicates the total number of duplicate timestamps. ')),
    ]),
  }),
  v.description(' Entity that comprises information abount duplicate timestamps in the dataset. '),
)

export type DuplicateTimestamps = v.InferOutput<typeof DuplicateTimestampsSchema>

export const DataQualitySummarySchema = v.pipe(
  v.object({
    InsufficientSensorData: v.intersect([
      InsufficientSensorDataSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Parameter that gives information about insufficient data for sensors in the dataset. This includes information about those sensors that have complete data missing and those with a short date range. ',
        ),
      ),
    ]),
    MissingSensorData: v.intersect([
      MissingSensorDataSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Parameter that gives information about data that is missing over all the sensors in the input data. ',
        ),
      ),
    ]),
    InvalidSensorData: v.intersect([
      InvalidSensorDataSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Parameter that gives information about data that is invalid over all the sensors in the input data. ',
        ),
      ),
    ]),
    UnsupportedTimestamps: v.intersect([
      UnsupportedTimestampsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Parameter that gives information about unsupported timestamps in the input data. ',
        ),
      ),
    ]),
    DuplicateTimestamps: v.intersect([
      DuplicateTimestampsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Parameter that gives information about duplicate timestamps in the input data. ',
        ),
      ),
    ]),
  }),
  v.description(
    ' DataQualitySummary gives aggregated statistics over all the sensors about a completed ingestion job. It primarily gives more information about statistics over different incorrect data like MissingCompleteSensorData, MissingSensorData, UnsupportedDateFormats, InsufficientSensorData, DuplicateTimeStamps. ',
  ),
)

export type DataQualitySummary = v.InferOutput<typeof DataQualitySummarySchema>

export const S3KeySchema = v.pipe(
  v.string(),
  v.regex(/[\P{M}\p{M}]{1,1024}[^\/]$/u),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type S3Key = v.InferOutput<typeof S3KeySchema>

export const S3ObjectSchema = v.pipe(
  v.object({
    Bucket: v.intersect([
      S3BucketSchema,
      v.pipe(v.any(), v.description('The name of the specific S3 bucket. ')),
    ]),
    Key: v.intersect([
      S3KeySchema,
      v.pipe(
        v.any(),
        v.description(
          'The AWS Key Management Service (AWS KMS) key being used to encrypt the S3 object. Without this key, data in the bucket is not accessible. ',
        ),
      ),
    ]),
  }),
  v.description('Contains information about an S3 bucket. '),
)

export type S3Object = v.InferOutput<typeof S3ObjectSchema>

export const ListOfDiscardedFilesSchema = v.pipe(v.array(S3ObjectSchema), v.minLength(0))

export type ListOfDiscardedFiles = v.InferOutput<typeof ListOfDiscardedFilesSchema>

export const IngestedFilesSummarySchema = v.pipe(
  v.object({
    TotalNumberOfFiles: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description('Indicates the total number of files that were submitted for ingestion.'),
      ),
    ]),
    IngestedNumberOfFiles: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description('Indicates the number of files that were successfully ingested.'),
      ),
    ]),
    DiscardedFiles: v.optional(
      v.intersect([
        ListOfDiscardedFilesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the number of files that were discarded. A file could be discarded because its format is invalid (for example, a jpg or pdf) or not readable.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Gives statistics about how many files have been ingested, and which files have not been ingested, for a particular ingestion job.',
  ),
)

export type IngestedFilesSummary = v.InferOutput<typeof IngestedFilesSummarySchema>

export const DataSizeInBytesSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type DataSizeInBytes = v.InferOutput<typeof DataSizeInBytesSchema>

export const DescribeDataIngestionJobResponseSchema = v.partial(
  v.object({
    JobId: v.intersect([
      IngestionJobIdSchema,
      v.pipe(v.any(), v.description('Indicates the job ID of the data ingestion job. ')),
    ]),
    DatasetArn: v.intersect([
      DatasetArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the dataset being used in the data ingestion job. ',
        ),
      ),
    ]),
    IngestionInputConfiguration: v.intersect([
      IngestionInputConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the S3 location configuration for the data input for the data ingestion job. ',
        ),
      ),
    ]),
    RoleArn: v.intersect([
      IamRoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of an IAM role with permission to access the data source being ingested. ',
        ),
      ),
    ]),
    CreatedAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time at which the data ingestion job was created. ')),
    ]),
    Status: v.intersect([
      IngestionJobStatusSchema,
      v.pipe(
        v.any(),
        v.description('Indicates the status of the <code>DataIngestionJob</code> operation. '),
      ),
    ]),
    FailedReason: v.intersect([
      BoundedLengthStringSchema,
      v.pipe(
        v.any(),
        v.description('Specifies the reason for failure when a data ingestion job has failed. '),
      ),
    ]),
    DataQualitySummary: v.intersect([
      DataQualitySummarySchema,
      v.pipe(
        v.any(),
        v.description(
          ' Gives statistics about a completed ingestion job. These statistics primarily relate to quantifying incorrect data such as MissingCompleteSensorData, MissingSensorData, UnsupportedDateFormats, InsufficientSensorData, and DuplicateTimeStamps. ',
        ),
      ),
    ]),
    IngestedFilesSummary: IngestedFilesSummarySchema,
    StatusDetail: v.intersect([
      BoundedLengthStringSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Provides details about status of the ingestion job that is currently in progress. ',
        ),
      ),
    ]),
    IngestedDataSize: v.intersect([
      DataSizeInBytesSchema,
      v.pipe(v.any(), v.description(' Indicates the size of the ingested dataset. ')),
    ]),
    DataStartTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Indicates the earliest timestamp corresponding to data that was successfully ingested during this specific ingestion job. ',
        ),
      ),
    ]),
    DataEndTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Indicates the latest timestamp corresponding to data that was successfully ingested during this specific ingestion job. ',
        ),
      ),
    ]),
  }),
)

export type DescribeDataIngestionJobResponse = v.InferOutput<
  typeof DescribeDataIngestionJobResponseSchema
>

export const DescribeDataIngestionJobRequestSchema = v.object({
  JobId: v.intersect([
    IngestionJobIdSchema,
    v.pipe(v.any(), v.description('The job ID of the data ingestion job. ')),
  ]),
})

export type DescribeDataIngestionJobRequest = v.InferOutput<
  typeof DescribeDataIngestionJobRequestSchema
>

export const KmsKeyArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws[a-z\-]*:kms:[a-z0-9\-]*:\d{12}:[\w\-\/]+/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type KmsKeyArn = v.InferOutput<typeof KmsKeyArnSchema>

export const DescribeDatasetResponseSchema = v.partial(
  v.object({
    DatasetName: v.intersect([
      DatasetNameSchema,
      v.pipe(v.any(), v.description('The name of the dataset being described. ')),
    ]),
    DatasetArn: v.intersect([
      DatasetArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the dataset being described. '),
      ),
    ]),
    CreatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('Specifies the time the dataset was created in Lookout for Equipment. '),
      ),
    ]),
    LastUpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('Specifies the time the dataset was last updated, if it was. '),
      ),
    ]),
    Status: v.intersect([
      DatasetStatusSchema,
      v.pipe(v.any(), v.description('Indicates the status of the dataset. ')),
    ]),
    Schema: v.intersect([
      InlineDataSchemaSchema,
      v.pipe(
        v.any(),
        v.description(
          'A JSON description of the data that is in each time series dataset, including names, column names, and data types. ',
        ),
      ),
    ]),
    ServerSideKmsKeyId: v.intersect([
      KmsKeyArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'Provides the identifier of the KMS key used to encrypt dataset data by Amazon Lookout for Equipment. ',
        ),
      ),
    ]),
    IngestionInputConfiguration: v.intersect([
      IngestionInputConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the S3 location configuration for the data input for the data ingestion job. ',
        ),
      ),
    ]),
    DataQualitySummary: v.intersect([
      DataQualitySummarySchema,
      v.pipe(
        v.any(),
        v.description(
          ' Gives statistics associated with the given dataset for the latest successful associated ingestion job id. These statistics primarily relate to quantifying incorrect data such as MissingCompleteSensorData, MissingSensorData, UnsupportedDateFormats, InsufficientSensorData, and DuplicateTimeStamps. ',
        ),
      ),
    ]),
    IngestedFilesSummary: v.intersect([
      IngestedFilesSummarySchema,
      v.pipe(
        v.any(),
        v.description(
          ' IngestedFilesSummary associated with the given dataset for the latest successful associated ingestion job id. ',
        ),
      ),
    ]),
    RoleArn: v.intersect([
      IamRoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The Amazon Resource Name (ARN) of the IAM role that you are using for this the data ingestion job. ',
        ),
      ),
    ]),
    DataStartTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Indicates the earliest timestamp corresponding to data that was successfully ingested during the most recent ingestion of this particular dataset. ',
        ),
      ),
    ]),
    DataEndTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Indicates the latest timestamp corresponding to data that was successfully ingested during the most recent ingestion of this particular dataset. ',
        ),
      ),
    ]),
  }),
)

export type DescribeDatasetResponse = v.InferOutput<typeof DescribeDatasetResponseSchema>

export const DescribeDatasetRequestSchema = v.object({
  DatasetName: v.intersect([
    DatasetIdentifierSchema,
    v.pipe(v.any(), v.description('The name of the dataset to be described. ')),
  ]),
})

export type DescribeDatasetRequest = v.InferOutput<typeof DescribeDatasetRequestSchema>

export const LatestInferenceResultSchema = v.picklist(['ANOMALOUS', 'NORMAL'])

export type LatestInferenceResult = v.InferOutput<typeof LatestInferenceResultSchema>

export const DescribeInferenceSchedulerResponseSchema = v.partial(
  v.object({
    ModelArn: v.intersect([
      ModelArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the ML model of the inference scheduler being described. ',
        ),
      ),
    ]),
    ModelName: v.intersect([
      ModelNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the ML model of the inference scheduler being described. '),
      ),
    ]),
    InferenceSchedulerName: v.intersect([
      InferenceSchedulerNameSchema,
      v.pipe(v.any(), v.description('The name of the inference scheduler being described. ')),
    ]),
    InferenceSchedulerArn: v.intersect([
      InferenceSchedulerArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the inference scheduler being described. ',
        ),
      ),
    ]),
    Status: v.intersect([
      InferenceSchedulerStatusSchema,
      v.pipe(v.any(), v.description('Indicates the status of the inference scheduler. ')),
    ]),
    DataDelayOffsetInMinutes: v.intersect([
      DataDelayOffsetInMinutesSchema,
      v.pipe(
        v.any(),
        v.description(
          " A period of time (in minutes) by which inference on the data is delayed after the data starts. For instance, if you select an offset delay time of five minutes, inference will not begin on the data until the first data measurement after the five minute mark. For example, if five minutes is selected, the inference scheduler will wake up at the configured frequency with the additional five minute delay time to check the customer S3 bucket. The customer can upload data at the same frequency and they don't need to stop and restart the scheduler when uploading new data.",
        ),
      ),
    ]),
    DataUploadFrequency: v.intersect([
      DataUploadFrequencySchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies how often data is uploaded to the source S3 bucket for the input data. This value is the length of time between data uploads. For instance, if you select 5 minutes, Amazon Lookout for Equipment will upload the real-time data to the source bucket once every 5 minutes. This frequency also determines how often Amazon Lookout for Equipment starts a scheduled inference on your data. In this example, it starts once every 5 minutes. ',
        ),
      ),
    ]),
    CreatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('Specifies the time at which the inference scheduler was created. '),
      ),
    ]),
    UpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the time at which the inference scheduler was last updated, if it was. ',
        ),
      ),
    ]),
    DataInputConfiguration: v.intersect([
      InferenceInputConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies configuration information for the input data for the inference scheduler, including delimiter, format, and dataset location. ',
        ),
      ),
    ]),
    DataOutputConfiguration: v.intersect([
      InferenceOutputConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies information for the output results for the inference scheduler, including the output S3 location. ',
        ),
      ),
    ]),
    RoleArn: v.intersect([
      IamRoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The Amazon Resource Name (ARN) of a role with permission to access the data source for the inference scheduler being described. ',
        ),
      ),
    ]),
    ServerSideKmsKeyId: v.intersect([
      KmsKeyArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'Provides the identifier of the KMS key used to encrypt inference scheduler data by Amazon Lookout for Equipment. ',
        ),
      ),
    ]),
    LatestInferenceResult: v.intersect([
      LatestInferenceResultSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether the latest execution for the inference scheduler was Anomalous (anomalous events found) or Normal (no anomalous events found).',
        ),
      ),
    ]),
  }),
)

export type DescribeInferenceSchedulerResponse = v.InferOutput<
  typeof DescribeInferenceSchedulerResponseSchema
>

export const DescribeInferenceSchedulerRequestSchema = v.object({
  InferenceSchedulerName: v.intersect([
    InferenceSchedulerIdentifierSchema,
    v.pipe(v.any(), v.description('The name of the inference scheduler being described. ')),
  ]),
})

export type DescribeInferenceSchedulerRequest = v.InferOutput<
  typeof DescribeInferenceSchedulerRequestSchema
>

export const DescribeLabelResponseSchema = v.partial(
  v.object({
    LabelGroupName: v.intersect([
      LabelGroupNameSchema,
      v.pipe(v.any(), v.description(' The name of the requested label group. ')),
    ]),
    LabelGroupArn: v.intersect([
      LabelGroupArnSchema,
      v.pipe(v.any(), v.description(' The ARN of the requested label group. ')),
    ]),
    LabelId: v.intersect([
      LabelIdSchema,
      v.pipe(v.any(), v.description(' The ID of the requested label. ')),
    ]),
    StartTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description(' The start time of the requested label. ')),
    ]),
    EndTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description(' The end time of the requested label. ')),
    ]),
    Rating: v.intersect([
      LabelRatingSchema,
      v.pipe(v.any(), v.description(' Indicates whether a labeled event represents an anomaly. ')),
    ]),
    FaultCode: v.intersect([
      FaultCodeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> Indicates the type of anomaly associated with the label. </p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data.</p>',
        ),
      ),
    ]),
    Notes: v.intersect([
      CommentsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Metadata providing additional information about the label.</p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data.</p>',
        ),
      ),
    ]),
    Equipment: v.intersect([
      EquipmentSchema,
      v.pipe(
        v.any(),
        v.description(' Indicates that a label pertains to a particular piece of equipment. '),
      ),
    ]),
    CreatedAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description(' The time at which the label was created. ')),
    ]),
  }),
)

export type DescribeLabelResponse = v.InferOutput<typeof DescribeLabelResponseSchema>

export const DescribeLabelRequestSchema = v.object({
  LabelGroupName: v.intersect([
    LabelGroupNameSchema,
    v.pipe(v.any(), v.description(' Returns the name of the group containing the label. ')),
  ]),
  LabelId: v.intersect([
    LabelIdSchema,
    v.pipe(v.any(), v.description(' Returns the ID of the label. ')),
  ]),
})

export type DescribeLabelRequest = v.InferOutput<typeof DescribeLabelRequestSchema>

export const DescribeLabelGroupResponseSchema = v.partial(
  v.object({
    LabelGroupName: v.intersect([
      LabelGroupNameSchema,
      v.pipe(v.any(), v.description(' The name of the label group. ')),
    ]),
    LabelGroupArn: v.intersect([
      LabelGroupArnSchema,
      v.pipe(v.any(), v.description(' The ARN of the label group. ')),
    ]),
    FaultCodes: v.intersect([
      FaultCodesSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Codes indicating the type of anomaly associated with the labels in the lagbel group. ',
        ),
      ),
    ]),
    CreatedAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description(' The time at which the label group was created. ')),
    ]),
    UpdatedAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description(' The time at which the label group was updated. ')),
    ]),
  }),
)

export type DescribeLabelGroupResponse = v.InferOutput<typeof DescribeLabelGroupResponseSchema>

export const DescribeLabelGroupRequestSchema = v.object({
  LabelGroupName: v.intersect([
    LabelGroupNameSchema,
    v.pipe(v.any(), v.description(' Returns the name of the label group. ')),
  ]),
})

export type DescribeLabelGroupRequest = v.InferOutput<typeof DescribeLabelGroupRequestSchema>

export const ModelMetricsSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50000))

export type ModelMetrics = v.InferOutput<typeof ModelMetricsSchema>

export const DescribeModelResponseSchema = v.partial(
  v.object({
    ModelName: v.intersect([
      ModelNameSchema,
      v.pipe(v.any(), v.description('The name of the ML model being described. ')),
    ]),
    ModelArn: v.intersect([
      ModelArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the ML model being described. '),
      ),
    ]),
    DatasetName: v.intersect([
      DatasetNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the dataset being used by the ML being described. '),
      ),
    ]),
    DatasetArn: v.intersect([
      DatasetArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resouce Name (ARN) of the dataset used to create the ML model being described. ',
        ),
      ),
    ]),
    Schema: v.intersect([
      InlineDataSchemaSchema,
      v.pipe(
        v.any(),
        v.description(
          'A JSON description of the data that is in each time series dataset, including names, column names, and data types. ',
        ),
      ),
    ]),
    LabelsInputConfiguration: v.intersect([
      LabelsInputConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies configuration information about the labels input, including its S3 location. ',
        ),
      ),
    ]),
    TrainingDataStartTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Indicates the time reference in the dataset that was used to begin the subset of training data for the ML model. ',
        ),
      ),
    ]),
    TrainingDataEndTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Indicates the time reference in the dataset that was used to end the subset of training data for the ML model. ',
        ),
      ),
    ]),
    EvaluationDataStartTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Indicates the time reference in the dataset that was used to begin the subset of evaluation data for the ML model. ',
        ),
      ),
    ]),
    EvaluationDataEndTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Indicates the time reference in the dataset that was used to end the subset of evaluation data for the ML model. ',
        ),
      ),
    ]),
    RoleArn: v.intersect([
      IamRoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The Amazon Resource Name (ARN) of a role with permission to access the data source for the ML model being described. ',
        ),
      ),
    ]),
    DataPreProcessingConfiguration: v.intersect([
      DataPreProcessingConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The configuration is the <code>TargetSamplingRate</code>, which is the sampling rate of the data after post processing by Amazon Lookout for Equipment. For example, if you provide data that has been collected at a 1 second level and you want the system to resample the data at a 1 minute rate before training, the <code>TargetSamplingRate</code> is 1 minute.</p> <p>When providing a value for the <code>TargetSamplingRate</code>, you must attach the prefix "PT" to the rate you want. The value for a 1 second rate is therefore <i>PT1S</i>, the value for a 15 minute rate is <i>PT15M</i>, and the value for a 1 hour rate is <i>PT1H</i> </p>',
        ),
      ),
    ]),
    Status: v.intersect([
      ModelStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the current status of the model being described. Status describes the status of the most recent action of the model. ',
        ),
      ),
    ]),
    TrainingExecutionStartTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('Indicates the time at which the training of the ML model began. '),
      ),
    ]),
    TrainingExecutionEndTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('Indicates the time at which the training of the ML model was completed. '),
      ),
    ]),
    FailedReason: v.intersect([
      BoundedLengthStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the training of the ML model failed, this indicates the reason for that failure. ',
        ),
      ),
    ]),
    ModelMetrics: v.intersect([
      ModelMetricsSchema,
      v.pipe(
        v.any(),
        v.description(
          "The Model Metrics show an aggregated summary of the model's performance within the evaluation time range. This is the JSON content of the metrics created when evaluating the model. ",
        ),
      ),
    ]),
    LastUpdatedTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates the last time the ML model was updated. The type of update is not specified. ',
        ),
      ),
    ]),
    CreatedAt: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('Indicates the time and date at which the ML model was created. '),
      ),
    ]),
    ServerSideKmsKeyId: v.intersect([
      KmsKeyArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'Provides the identifier of the KMS key used to encrypt model data by Amazon Lookout for Equipment. ',
        ),
      ),
    ]),
    OffCondition: v.intersect([
      OffConditionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates that the asset associated with this sensor has been shut off. As long as this condition is met, Lookout for Equipment will not use data from this asset for training, evaluation, or inference.',
        ),
      ),
    ]),
  }),
)

export type DescribeModelResponse = v.InferOutput<typeof DescribeModelResponseSchema>

export const DescribeModelRequestSchema = v.object({
  ModelName: v.intersect([
    ModelNameSchema,
    v.pipe(v.any(), v.description('The name of the ML model to be described. ')),
  ]),
})

export type DescribeModelRequest = v.InferOutput<typeof DescribeModelRequestSchema>

export const NextTokenSchema = v.pipe(
  v.string(),
  v.regex(/\p{ASCII}{0,8192}/u),
  v.maxCodePoints(8192),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const DataIngestionJobSummarySchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        IngestionJobIdSchema,
        v.pipe(v.any(), v.description('Indicates the job ID of the data ingestion job. ')),
      ]),
      DatasetName: v.intersect([
        DatasetNameSchema,
        v.pipe(v.any(), v.description('The name of the dataset used for the data ingestion job. ')),
      ]),
      DatasetArn: v.intersect([
        DatasetArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the dataset used in the data ingestion job. ',
          ),
        ),
      ]),
      IngestionInputConfiguration: v.intersect([
        IngestionInputConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies information for the input data for the data inference job, including data Amazon S3 location parameters. ',
          ),
        ),
      ]),
      Status: v.intersect([
        IngestionJobStatusSchema,
        v.pipe(v.any(), v.description('Indicates the status of the data ingestion job. ')),
      ]),
    }),
  ),
  v.description(
    'Provides information about a specified data ingestion job, including dataset information, data ingestion configuration, and status. ',
  ),
)

export type DataIngestionJobSummary = v.InferOutput<typeof DataIngestionJobSummarySchema>

export const DataIngestionJobSummariesSchema = v.array(DataIngestionJobSummarySchema)

export type DataIngestionJobSummaries = v.InferOutput<typeof DataIngestionJobSummariesSchema>

export const ListDataIngestionJobsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An opaque pagination token indicating where to continue the listing of data ingestion jobs. ',
        ),
      ),
    ]),
    DataIngestionJobSummaries: v.intersect([
      DataIngestionJobSummariesSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies information about the specific data ingestion job, including dataset name and status. ',
        ),
      ),
    ]),
  }),
)

export type ListDataIngestionJobsResponse = v.InferOutput<
  typeof ListDataIngestionJobsResponseSchema
>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListDataIngestionJobsRequestSchema = v.partial(
  v.object({
    DatasetName: v.intersect([
      DatasetNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the dataset being used for the data ingestion job. '),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An opaque pagination token indicating where to continue the listing of data ingestion jobs. ',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(' Specifies the maximum number of data ingestion jobs to list. '),
      ),
    ]),
    Status: v.intersect([
      IngestionJobStatusSchema,
      v.pipe(v.any(), v.description('Indicates the status of the data ingestion job. ')),
    ]),
  }),
)

export type ListDataIngestionJobsRequest = v.InferOutput<typeof ListDataIngestionJobsRequestSchema>

export const DatasetSummarySchema = v.pipe(
  v.partial(
    v.object({
      DatasetName: v.intersect([
        DatasetNameSchema,
        v.pipe(v.any(), v.description('The name of the dataset. ')),
      ]),
      DatasetArn: v.intersect([
        DatasetArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the specified dataset. ')),
      ]),
      Status: v.intersect([
        DatasetStatusSchema,
        v.pipe(v.any(), v.description('Indicates the status of the dataset. ')),
      ]),
      CreatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time at which the dataset was created in Amazon Lookout for Equipment. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about the specific data set, including name, ARN, and status. ',
  ),
)

export type DatasetSummary = v.InferOutput<typeof DatasetSummarySchema>

export const DatasetSummariesSchema = v.array(DatasetSummarySchema)

export type DatasetSummaries = v.InferOutput<typeof DatasetSummariesSchema>

export const ListDatasetsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An opaque pagination token indicating where to continue the listing of datasets. ',
        ),
      ),
    ]),
    DatasetSummaries: v.intersect([
      DatasetSummariesSchema,
      v.pipe(
        v.any(),
        v.description(
          'Provides information about the specified dataset, including creation time, dataset ARN, and status. ',
        ),
      ),
    ]),
  }),
)

export type ListDatasetsResponse = v.InferOutput<typeof ListDatasetsResponseSchema>

export const ListDatasetsRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An opaque pagination token indicating where to continue the listing of datasets. ',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description(' Specifies the maximum number of datasets to list. ')),
    ]),
    DatasetNameBeginsWith: v.intersect([
      DatasetNameSchema,
      v.pipe(v.any(), v.description('The beginning of the name of the datasets to be listed. ')),
    ]),
  }),
)

export type ListDatasetsRequest = v.InferOutput<typeof ListDatasetsRequestSchema>

export const EventDurationInSecondsSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type EventDurationInSeconds = v.InferOutput<typeof EventDurationInSecondsSchema>

export const InferenceEventSummarySchema = v.pipe(
  v.partial(
    v.object({
      InferenceSchedulerArn: v.intersect([
        InferenceSchedulerArnSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The Amazon Resource Name (ARN) of the inference scheduler being used for the inference event. ',
          ),
        ),
      ]),
      InferenceSchedulerName: v.intersect([
        InferenceSchedulerNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the inference scheduler being used for the inference events. ',
          ),
        ),
      ]),
      EventStartTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('Indicates the starting time of an inference event. ')),
      ]),
      EventEndTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('Indicates the ending time of an inference event. ')),
      ]),
      Diagnostics: v.intersect([
        ModelMetricsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An array which specifies the names and values of all sensors contributing to an inference event.',
          ),
        ),
      ]),
      EventDurationInSeconds: v.intersect([
        EventDurationInSecondsSchema,
        v.pipe(v.any(), v.description(' Indicates the size of an inference event in seconds. ')),
      ]),
    }),
  ),
  v.description(
    'Contains information about the specific inference event, including start and end time, diagnostics information, event duration and so on.',
  ),
)

export type InferenceEventSummary = v.InferOutput<typeof InferenceEventSummarySchema>

export const InferenceEventSummariesSchema = v.array(InferenceEventSummarySchema)

export type InferenceEventSummaries = v.InferOutput<typeof InferenceEventSummariesSchema>

export const ListInferenceEventsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An opaque pagination token indicating where to continue the listing of inference executions. ',
        ),
      ),
    ]),
    InferenceEventSummaries: v.intersect([
      InferenceEventSummariesSchema,
      v.pipe(
        v.any(),
        v.description(
          'Provides an array of information about the individual inference events returned from the <code>ListInferenceEvents</code> operation, including scheduler used, event start time, event end time, diagnostics, and so on. ',
        ),
      ),
    ]),
  }),
)

export type ListInferenceEventsResponse = v.InferOutput<typeof ListInferenceEventsResponseSchema>

export const ListInferenceEventsRequestSchema = v.object({
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An opaque pagination token indicating where to continue the listing of inference events.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('Specifies the maximum number of inference events to list. ')),
    ]),
  ),
  InferenceSchedulerName: v.intersect([
    InferenceSchedulerIdentifierSchema,
    v.pipe(
      v.any(),
      v.description('The name of the inference scheduler for the inference events listed. '),
    ),
  ]),
  IntervalStartTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        ' Lookout for Equipment will return all the inference events with an end time equal to or greater than the start time given.',
      ),
    ),
  ]),
  IntervalEndTime: v.intersect([
    TimestampSchema,
    v.pipe(
      v.any(),
      v.description(
        'Returns all the inference events with an end start time equal to or greater than less than the end time given',
      ),
    ),
  ]),
})

export type ListInferenceEventsRequest = v.InferOutput<typeof ListInferenceEventsRequestSchema>

export const InferenceExecutionStatusSchema = v.picklist(['IN_PROGRESS', 'SUCCESS', 'FAILED'])

export type InferenceExecutionStatus = v.InferOutput<typeof InferenceExecutionStatusSchema>

export const InferenceExecutionSummarySchema = v.pipe(
  v.partial(
    v.object({
      ModelName: v.intersect([
        ModelNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the ML model being used for the inference execution. '),
        ),
      ]),
      ModelArn: v.intersect([
        ModelArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the ML model used for the inference execution. ',
          ),
        ),
      ]),
      InferenceSchedulerName: v.intersect([
        InferenceSchedulerNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the inference scheduler being used for the inference execution. ',
          ),
        ),
      ]),
      InferenceSchedulerArn: v.intersect([
        InferenceSchedulerArnSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The Amazon Resource Name (ARN) of the inference scheduler being used for the inference execution. ',
          ),
        ),
      ]),
      ScheduledStartTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the start time at which the inference scheduler began the specific inference execution. ',
          ),
        ),
      ]),
      DataStartTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the time reference in the dataset at which the inference execution began. ',
          ),
        ),
      ]),
      DataEndTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the time reference in the dataset at which the inference execution stopped. ',
          ),
        ),
      ]),
      DataInputConfiguration: v.intersect([
        InferenceInputConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies configuration information for the input data for the inference scheduler, including delimiter, format, and dataset location. ',
          ),
        ),
      ]),
      DataOutputConfiguration: v.intersect([
        InferenceOutputConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies configuration information for the output results from for the inference execution, including the output Amazon S3 location. ',
          ),
        ),
      ]),
      CustomerResultObject: v.intersect([S3ObjectSchema, v.pipe(v.any(), v.description(' '))]),
      Status: v.intersect([
        InferenceExecutionStatusSchema,
        v.pipe(v.any(), v.description('Indicates the status of the inference execution. ')),
      ]),
      FailedReason: v.intersect([
        BoundedLengthStringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Specifies the reason for failure when an inference execution has failed. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about the specific inference execution, including input and output data configuration, inference scheduling information, status, and so on. ',
  ),
)

export type InferenceExecutionSummary = v.InferOutput<typeof InferenceExecutionSummarySchema>

export const InferenceExecutionSummariesSchema = v.array(InferenceExecutionSummarySchema)

export type InferenceExecutionSummaries = v.InferOutput<typeof InferenceExecutionSummariesSchema>

export const ListInferenceExecutionsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An opaque pagination token indicating where to continue the listing of inference executions. ',
        ),
      ),
    ]),
    InferenceExecutionSummaries: v.intersect([
      InferenceExecutionSummariesSchema,
      v.pipe(
        v.any(),
        v.description(
          'Provides an array of information about the individual inference executions returned from the <code>ListInferenceExecutions</code> operation, including model used, inference scheduler, data configuration, and so on. ',
        ),
      ),
    ]),
  }),
)

export type ListInferenceExecutionsResponse = v.InferOutput<
  typeof ListInferenceExecutionsResponseSchema
>

export const ListInferenceExecutionsRequestSchema = v.object({
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An opaque pagination token indicating where to continue the listing of inference executions.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('Specifies the maximum number of inference executions to list. '),
      ),
    ]),
  ),
  InferenceSchedulerName: v.intersect([
    InferenceSchedulerIdentifierSchema,
    v.pipe(
      v.any(),
      v.description('The name of the inference scheduler for the inference execution listed. '),
    ),
  ]),
  DataStartTimeAfter: v.optional(
    v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time reference in the inferenced dataset after which Amazon Lookout for Equipment started the inference execution. ',
        ),
      ),
    ]),
  ),
  DataEndTimeBefore: v.optional(
    v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time reference in the inferenced dataset before which Amazon Lookout for Equipment stopped the inference execution. ',
        ),
      ),
    ]),
  ),
  Status: v.optional(
    v.intersect([
      InferenceExecutionStatusSchema,
      v.pipe(v.any(), v.description('The status of the inference execution. ')),
    ]),
  ),
})

export type ListInferenceExecutionsRequest = v.InferOutput<
  typeof ListInferenceExecutionsRequestSchema
>

export const InferenceSchedulerSummarySchema = v.pipe(
  v.partial(
    v.object({
      ModelName: v.intersect([
        ModelNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the ML model used for the inference scheduler. '),
        ),
      ]),
      ModelArn: v.intersect([
        ModelArnSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The Amazon Resource Name (ARN) of the ML model used by the inference scheduler. ',
          ),
        ),
      ]),
      InferenceSchedulerName: v.intersect([
        InferenceSchedulerNameSchema,
        v.pipe(v.any(), v.description('The name of the inference scheduler. ')),
      ]),
      InferenceSchedulerArn: v.intersect([
        InferenceSchedulerArnSchema,
        v.pipe(
          v.any(),
          v.description(' The Amazon Resource Name (ARN) of the inference scheduler. '),
        ),
      ]),
      Status: v.intersect([
        InferenceSchedulerStatusSchema,
        v.pipe(v.any(), v.description('Indicates the status of the inference scheduler. ')),
      ]),
      DataDelayOffsetInMinutes: v.intersect([
        DataDelayOffsetInMinutesSchema,
        v.pipe(
          v.any(),
          v.description(
            "A period of time (in minutes) by which inference on the data is delayed after the data starts. For instance, if an offset delay time of five minutes was selected, inference will not begin on the data until the first data measurement after the five minute mark. For example, if five minutes is selected, the inference scheduler will wake up at the configured frequency with the additional five minute delay time to check the customer S3 bucket. The customer can upload data at the same frequency and they don't need to stop and restart the scheduler when uploading new data. ",
          ),
        ),
      ]),
      DataUploadFrequency: v.intersect([
        DataUploadFrequencySchema,
        v.pipe(
          v.any(),
          v.description(
            'How often data is uploaded to the source S3 bucket for the input data. This value is the length of time between data uploads. For instance, if you select 5 minutes, Amazon Lookout for Equipment will upload the real-time data to the source bucket once every 5 minutes. This frequency also determines how often Amazon Lookout for Equipment starts a scheduled inference on your data. In this example, it starts once every 5 minutes. ',
          ),
        ),
      ]),
      LatestInferenceResult: v.intersect([
        LatestInferenceResultSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the latest execution for the inference scheduler was Anomalous (anomalous events found) or Normal (no anomalous events found).',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains information about the specific inference scheduler, including data delay offset, model name and ARN, status, and so on. ',
  ),
)

export type InferenceSchedulerSummary = v.InferOutput<typeof InferenceSchedulerSummarySchema>

export const InferenceSchedulerSummariesSchema = v.array(InferenceSchedulerSummarySchema)

export type InferenceSchedulerSummaries = v.InferOutput<typeof InferenceSchedulerSummariesSchema>

export const ListInferenceSchedulersResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An opaque pagination token indicating where to continue the listing of inference schedulers. ',
        ),
      ),
    ]),
    InferenceSchedulerSummaries: v.intersect([
      InferenceSchedulerSummariesSchema,
      v.pipe(
        v.any(),
        v.description(
          'Provides information about the specified inference scheduler, including data upload frequency, model name and ARN, and status. ',
        ),
      ),
    ]),
  }),
)

export type ListInferenceSchedulersResponse = v.InferOutput<
  typeof ListInferenceSchedulersResponseSchema
>

export const ListInferenceSchedulersRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An opaque pagination token indicating where to continue the listing of inference schedulers. ',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(' Specifies the maximum number of inference schedulers to list. '),
      ),
    ]),
    InferenceSchedulerNameBeginsWith: v.intersect([
      InferenceSchedulerIdentifierSchema,
      v.pipe(
        v.any(),
        v.description('The beginning of the name of the inference schedulers to be listed. '),
      ),
    ]),
    ModelName: v.intersect([
      ModelNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the ML model used by the inference scheduler to be listed. '),
      ),
    ]),
    Status: v.intersect([
      InferenceSchedulerStatusSchema,
      v.pipe(
        v.any(),
        v.description('Specifies the current status of the inference schedulers to list.'),
      ),
    ]),
  }),
)

export type ListInferenceSchedulersRequest = v.InferOutput<
  typeof ListInferenceSchedulersRequestSchema
>

export const LabelGroupSummarySchema = v.pipe(
  v.partial(
    v.object({
      LabelGroupName: v.intersect([
        LabelGroupNameSchema,
        v.pipe(v.any(), v.description(' The name of the label group. ')),
      ]),
      LabelGroupArn: v.intersect([
        LabelGroupArnSchema,
        v.pipe(v.any(), v.description(' The ARN of the label group. ')),
      ]),
      CreatedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description(' The time at which the label group was created. ')),
      ]),
      UpdatedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description(' The time at which the label group was updated. ')),
      ]),
    }),
  ),
  v.description(' Contains information about the label group. '),
)

export type LabelGroupSummary = v.InferOutput<typeof LabelGroupSummarySchema>

export const LabelGroupSummariesSchema = v.array(LabelGroupSummarySchema)

export type LabelGroupSummaries = v.InferOutput<typeof LabelGroupSummariesSchema>

export const ListLabelGroupsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An opaque pagination token indicating where to continue the listing of label groups. ',
        ),
      ),
    ]),
    LabelGroupSummaries: v.intersect([
      LabelGroupSummariesSchema,
      v.pipe(v.any(), v.description(' A summary of the label groups. ')),
    ]),
  }),
)

export type ListLabelGroupsResponse = v.InferOutput<typeof ListLabelGroupsResponseSchema>

export const ListLabelGroupsRequestSchema = v.partial(
  v.object({
    LabelGroupNameBeginsWith: v.intersect([
      LabelGroupNameSchema,
      v.pipe(
        v.any(),
        v.description(' The beginning of the name of the label groups to be listed. '),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An opaque pagination token indicating where to continue the listing of label groups. ',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description(' Specifies the maximum number of label groups to list. ')),
    ]),
  }),
)

export type ListLabelGroupsRequest = v.InferOutput<typeof ListLabelGroupsRequestSchema>

export const LabelSummarySchema = v.pipe(
  v.partial(
    v.object({
      LabelGroupName: v.intersect([
        LabelGroupNameSchema,
        v.pipe(v.any(), v.description(' The name of the label group. ')),
      ]),
      LabelId: v.intersect([
        LabelIdSchema,
        v.pipe(v.any(), v.description(' The ID of the label. ')),
      ]),
      LabelGroupArn: v.intersect([
        LabelGroupArnSchema,
        v.pipe(v.any(), v.description(' The ARN of the label group. ')),
      ]),
      StartTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description(' The timestamp indicating the start of the label. ')),
      ]),
      EndTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description(' The timestamp indicating the end of the label. ')),
      ]),
      Rating: v.intersect([
        LabelRatingSchema,
        v.pipe(
          v.any(),
          v.description(' Indicates whether a labeled event represents an anomaly. '),
        ),
      ]),
      FaultCode: v.intersect([
        FaultCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> Indicates the type of anomaly associated with the label. </p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data.</p>',
          ),
        ),
      ]),
      Equipment: v.intersect([
        EquipmentSchema,
        v.pipe(
          v.any(),
          v.description(' Indicates that a label pertains to a particular piece of equipment. '),
        ),
      ]),
      CreatedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description(' The time at which the label was created. ')),
      ]),
    }),
  ),
  v.description(' Information about the label. '),
)

export type LabelSummary = v.InferOutput<typeof LabelSummarySchema>

export const LabelSummariesSchema = v.array(LabelSummarySchema)

export type LabelSummaries = v.InferOutput<typeof LabelSummariesSchema>

export const ListLabelsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An opaque pagination token indicating where to continue the listing of datasets. ',
        ),
      ),
    ]),
    LabelSummaries: v.intersect([
      LabelSummariesSchema,
      v.pipe(v.any(), v.description(' A summary of the items in the label group. ')),
    ]),
  }),
)

export type ListLabelsResponse = v.InferOutput<typeof ListLabelsResponseSchema>

export const ListLabelsRequestSchema = v.object({
  LabelGroupName: v.intersect([
    LabelGroupNameSchema,
    v.pipe(v.any(), v.description(' Retruns the name of the label group. ')),
  ]),
  IntervalStartTime: v.optional(
    v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Returns all the labels with a end time equal to or later than the start time given. ',
        ),
      ),
    ]),
  ),
  IntervalEndTime: v.optional(
    v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(' Returns all labels with a start time earlier than the end time given. '),
      ),
    ]),
  ),
  FaultCode: v.optional(
    v.intersect([
      FaultCodeSchema,
      v.pipe(v.any(), v.description(' Returns labels with a particular fault code. ')),
    ]),
  ),
  Equipment: v.optional(
    v.intersect([
      EquipmentSchema,
      v.pipe(
        v.any(),
        v.description(' Lists the labels that pertain to a particular piece of equipment. '),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An opaque pagination token indicating where to continue the listing of label groups. ',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description(' Specifies the maximum number of labels to list. ')),
    ]),
  ),
})

export type ListLabelsRequest = v.InferOutput<typeof ListLabelsRequestSchema>

export const ModelSummarySchema = v.pipe(
  v.partial(
    v.object({
      ModelName: v.intersect([
        ModelNameSchema,
        v.pipe(v.any(), v.description('The name of the ML model. ')),
      ]),
      ModelArn: v.intersect([
        ModelArnSchema,
        v.pipe(v.any(), v.description(' The Amazon Resource Name (ARN) of the ML model. ')),
      ]),
      DatasetName: v.intersect([
        DatasetNameSchema,
        v.pipe(v.any(), v.description('The name of the dataset being used for the ML model. ')),
      ]),
      DatasetArn: v.intersect([
        DatasetArnSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The Amazon Resource Name (ARN) of the dataset used to create the model. ',
          ),
        ),
      ]),
      Status: v.intersect([
        ModelStatusSchema,
        v.pipe(v.any(), v.description('Indicates the status of the ML model. ')),
      ]),
      CreatedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time at which the specific model was created. ')),
      ]),
    }),
  ),
  v.description(
    'Provides information about the specified ML model, including dataset and model names and ARNs, as well as status. ',
  ),
)

export type ModelSummary = v.InferOutput<typeof ModelSummarySchema>

export const ModelSummariesSchema = v.array(ModelSummarySchema)

export type ModelSummaries = v.InferOutput<typeof ModelSummariesSchema>

export const ListModelsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An opaque pagination token indicating where to continue the listing of ML models. ',
        ),
      ),
    ]),
    ModelSummaries: v.intersect([
      ModelSummariesSchema,
      v.pipe(
        v.any(),
        v.description(
          'Provides information on the specified model, including created time, model and dataset ARNs, and status. ',
        ),
      ),
    ]),
  }),
)

export type ListModelsResponse = v.InferOutput<typeof ListModelsResponseSchema>

export const ListModelsRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An opaque pagination token indicating where to continue the listing of ML models. ',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description(' Specifies the maximum number of ML models to list. ')),
    ]),
    Status: v.intersect([
      ModelStatusSchema,
      v.pipe(v.any(), v.description('The status of the ML model. ')),
    ]),
    ModelNameBeginsWith: v.intersect([
      ModelNameSchema,
      v.pipe(v.any(), v.description('The beginning of the name of the ML models being listed. ')),
    ]),
    DatasetNameBeginsWith: v.intersect([
      DatasetNameSchema,
      v.pipe(
        v.any(),
        v.description('The beginning of the name of the dataset of the ML models to be listed. '),
      ),
    ]),
  }),
)

export type ListModelsRequest = v.InferOutput<typeof ListModelsRequestSchema>

export const ComponentNameSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-zA-Z._\-]{1,200}$/),
  v.minCodePoints(1),
  v.maxCodePoints(200),
)

export type ComponentName = v.InferOutput<typeof ComponentNameSchema>

export const SensorNameSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-zA-Z:#$.\-_]{1,200}$/),
  v.minCodePoints(1),
  v.maxCodePoints(200),
)

export type SensorName = v.InferOutput<typeof SensorNameSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const FloatSchema = v.pipe(
  v.number(),
  v.minValue(-3.4028234663852886e38),
  v.maxValue(3.4028234663852886e38),
)

export type Float = v.InferOutput<typeof FloatSchema>

export const CountPercentSchema = v.pipe(
  v.object({
    Count: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description(' Indicates the count of occurences of the given statistic. ')),
    ]),
    Percentage: v.intersect([
      FloatSchema,
      v.pipe(
        v.any(),
        v.description(' Indicates the percentage of occurances of the given statistic. '),
      ),
    ]),
  }),
  v.description(' Entity that comprises information of count and percentage. '),
)

export type CountPercent = v.InferOutput<typeof CountPercentSchema>

export const StatisticalIssueStatusSchema = v.picklist([
  'POTENTIAL_ISSUE_DETECTED',
  'NO_ISSUE_DETECTED',
])

export type StatisticalIssueStatus = v.InferOutput<typeof StatisticalIssueStatusSchema>

export const CategoricalValuesSchema = v.pipe(
  v.object({
    Status: v.intersect([
      StatisticalIssueStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Indicates whether there is a potential data issue related to categorical values. ',
        ),
      ),
    ]),
    NumberOfCategory: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description(' Indicates the number of categories in the data. ')),
      ]),
    ),
  }),
  v.description(' Entity that comprises information on categorical values in data. '),
)

export type CategoricalValues = v.InferOutput<typeof CategoricalValuesSchema>

export const MultipleOperatingModesSchema = v.pipe(
  v.object({
    Status: v.intersect([
      StatisticalIssueStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Indicates whether there is a potential data issue related to having multiple operating modes. ',
        ),
      ),
    ]),
  }),
  v.description(' Entity that comprises information on operating modes in data. '),
)

export type MultipleOperatingModes = v.InferOutput<typeof MultipleOperatingModesSchema>

export const LargeTimestampGapsSchema = v.pipe(
  v.object({
    Status: v.intersect([
      StatisticalIssueStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Indicates whether there is a potential data issue related to large gaps in timestamps. ',
        ),
      ),
    ]),
    NumberOfLargeTimestampGaps: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(' Indicates the number of large timestamp gaps, if there are any. '),
        ),
      ]),
    ),
    MaxTimestampGapInDays: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(' Indicates the size of the largest timestamp gap, in days. '),
        ),
      ]),
    ),
  }),
  v.description(
    ' Entity that comprises information on large gaps between consecutive timestamps in data. ',
  ),
)

export type LargeTimestampGaps = v.InferOutput<typeof LargeTimestampGapsSchema>

export const MonotonicitySchema = v.picklist(['DECREASING', 'INCREASING', 'STATIC'])

export type Monotonicity = v.InferOutput<typeof MonotonicitySchema>

export const MonotonicValuesSchema = v.pipe(
  v.object({
    Status: v.intersect([
      StatisticalIssueStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Indicates whether there is a potential data issue related to having monotonic values. ',
        ),
      ),
    ]),
    Monotonicity: v.optional(
      v.intersect([
        MonotonicitySchema,
        v.pipe(
          v.any(),
          v.description(
            ' Indicates the monotonicity of values. Can be INCREASING, DECREASING, or STATIC. ',
          ),
        ),
      ]),
    ),
  }),
  v.description(' Entity that comprises information on monotonic values in the data. '),
)

export type MonotonicValues = v.InferOutput<typeof MonotonicValuesSchema>

export const SensorStatisticsSummarySchema = v.pipe(
  v.partial(
    v.object({
      ComponentName: v.intersect([
        ComponentNameSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Name of the component to which the particular sensor belongs for which the statistics belong to. ',
          ),
        ),
      ]),
      SensorName: v.intersect([
        SensorNameSchema,
        v.pipe(v.any(), v.description(' Name of the sensor that the statistics belong to. ')),
      ]),
      DataExists: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Parameter that indicates whether data exists for the sensor that the statistics belong to. ',
          ),
        ),
      ]),
      MissingValues: v.intersect([
        CountPercentSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Parameter that describes the total number of, and percentage of, values that are missing for the sensor that the statistics belong to. ',
          ),
        ),
      ]),
      InvalidValues: v.intersect([
        CountPercentSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Parameter that describes the total number of, and percentage of, values that are invalid for the sensor that the statistics belong to. ',
          ),
        ),
      ]),
      InvalidDateEntries: v.intersect([
        CountPercentSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Parameter that describes the total number of invalid date entries associated with the sensor that the statistics belong to. ',
          ),
        ),
      ]),
      DuplicateTimestamps: v.intersect([
        CountPercentSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Parameter that describes the total number of duplicate timestamp records associated with the sensor that the statistics belong to. ',
          ),
        ),
      ]),
      CategoricalValues: v.intersect([
        CategoricalValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Parameter that describes potential risk about whether data associated with the sensor is categorical. ',
          ),
        ),
      ]),
      MultipleOperatingModes: v.intersect([
        MultipleOperatingModesSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Parameter that describes potential risk about whether data associated with the sensor has more than one operating mode. ',
          ),
        ),
      ]),
      LargeTimestampGaps: v.intersect([
        LargeTimestampGapsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Parameter that describes potential risk about whether data associated with the sensor contains one or more large gaps between consecutive timestamps. ',
          ),
        ),
      ]),
      MonotonicValues: v.intersect([
        MonotonicValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Parameter that describes potential risk about whether data associated with the sensor is mostly monotonic. ',
          ),
        ),
      ]),
      DataStartTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Indicates the time reference to indicate the beginning of valid data associated with the sensor that the statistics belong to. ',
          ),
        ),
      ]),
      DataEndTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Indicates the time reference to indicate the end of valid data associated with the sensor that the statistics belong to. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' Summary of ingestion statistics like whether data exists, number of missing values, number of invalid values and so on related to the particular sensor. ',
  ),
)

export type SensorStatisticsSummary = v.InferOutput<typeof SensorStatisticsSummarySchema>

export const SensorStatisticsSummariesSchema = v.array(SensorStatisticsSummarySchema)

export type SensorStatisticsSummaries = v.InferOutput<typeof SensorStatisticsSummariesSchema>

export const ListSensorStatisticsResponseSchema = v.partial(
  v.object({
    SensorStatisticsSummaries: v.intersect([
      SensorStatisticsSummariesSchema,
      v.pipe(
        v.any(),
        v.description(
          'Provides ingestion-based statistics regarding the specified sensor with respect to various validation types, such as whether data exists, the number and percentage of missing values, and the number and percentage of duplicate timestamps. ',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An opaque pagination token indicating where to continue the listing of sensor statistics. ',
        ),
      ),
    ]),
  }),
)

export type ListSensorStatisticsResponse = v.InferOutput<typeof ListSensorStatisticsResponseSchema>

export const ListSensorStatisticsRequestSchema = v.object({
  DatasetName: v.intersect([
    DatasetNameSchema,
    v.pipe(
      v.any(),
      v.description(' The name of the dataset associated with the list of Sensor Statistics. '),
    ),
  ]),
  IngestionJobId: v.optional(
    v.intersect([
      IngestionJobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The ingestion job id associated with the list of Sensor Statistics. To get sensor statistics for a particular ingestion job id, both dataset name and ingestion job id must be submitted as inputs. ',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('Specifies the maximum number of sensors for which to retrieve statistics. '),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An opaque pagination token indicating where to continue the listing of sensor statistics. ',
        ),
      ),
    ]),
  ),
})

export type ListSensorStatisticsRequest = v.InferOutput<typeof ListSensorStatisticsRequestSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description(' Any tags associated with the resource. ')),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const AmazonResourceArnSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011))

export type AmazonResourceArn = v.InferOutput<typeof AmazonResourceArnSchema>

export const ListTagsForResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    AmazonResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the resource (such as the dataset or model) that is the focus of the <code>ListTagsForResource</code> operation. ',
      ),
    ),
  ]),
})

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const StartDataIngestionJobResponseSchema = v.partial(
  v.object({
    JobId: v.intersect([
      IngestionJobIdSchema,
      v.pipe(v.any(), v.description('Indicates the job ID of the data ingestion job. ')),
    ]),
    Status: v.intersect([
      IngestionJobStatusSchema,
      v.pipe(
        v.any(),
        v.description('Indicates the status of the <code>StartDataIngestionJob</code> operation. '),
      ),
    ]),
  }),
)

export type StartDataIngestionJobResponse = v.InferOutput<
  typeof StartDataIngestionJobResponseSchema
>

export const StartDataIngestionJobRequestSchema = v.object({
  DatasetName: v.intersect([
    DatasetIdentifierSchema,
    v.pipe(
      v.any(),
      v.description('The name of the dataset being used by the data ingestion job. '),
    ),
  ]),
  IngestionInputConfiguration: v.intersect([
    IngestionInputConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        ' Specifies information for the input data for the data ingestion job, including dataset S3 location. ',
      ),
    ),
  ]),
  RoleArn: v.intersect([
    IamRoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The Amazon Resource Name (ARN) of a role with permission to access the data source for the data ingestion job. ',
      ),
    ),
  ]),
  ClientToken: v.intersect([
    IdempotenceTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        ' A unique identifier for the request. If you do not set the client request token, Amazon Lookout for Equipment generates one. ',
      ),
    ),
  ]),
})

export type StartDataIngestionJobRequest = v.InferOutput<typeof StartDataIngestionJobRequestSchema>

export const StartInferenceSchedulerResponseSchema = v.partial(
  v.object({
    ModelArn: v.intersect([
      ModelArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the ML model being used by the inference scheduler. ',
        ),
      ),
    ]),
    ModelName: v.intersect([
      ModelNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the ML model being used by the inference scheduler. '),
      ),
    ]),
    InferenceSchedulerName: v.intersect([
      InferenceSchedulerNameSchema,
      v.pipe(v.any(), v.description('The name of the inference scheduler being started. ')),
    ]),
    InferenceSchedulerArn: v.intersect([
      InferenceSchedulerArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the inference scheduler being started. '),
      ),
    ]),
    Status: v.intersect([
      InferenceSchedulerStatusSchema,
      v.pipe(v.any(), v.description('Indicates the status of the inference scheduler. ')),
    ]),
  }),
)

export type StartInferenceSchedulerResponse = v.InferOutput<
  typeof StartInferenceSchedulerResponseSchema
>

export const StartInferenceSchedulerRequestSchema = v.object({
  InferenceSchedulerName: v.intersect([
    InferenceSchedulerIdentifierSchema,
    v.pipe(v.any(), v.description('The name of the inference scheduler to be started. ')),
  ]),
})

export type StartInferenceSchedulerRequest = v.InferOutput<
  typeof StartInferenceSchedulerRequestSchema
>

export const StopInferenceSchedulerResponseSchema = v.partial(
  v.object({
    ModelArn: v.intersect([
      ModelArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the ML model used by the inference scheduler being stopped. ',
        ),
      ),
    ]),
    ModelName: v.intersect([
      ModelNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the ML model used by the inference scheduler being stopped. '),
      ),
    ]),
    InferenceSchedulerName: v.intersect([
      InferenceSchedulerNameSchema,
      v.pipe(v.any(), v.description('The name of the inference scheduler being stopped. ')),
    ]),
    InferenceSchedulerArn: v.intersect([
      InferenceSchedulerArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the inference schedule being stopped. '),
      ),
    ]),
    Status: v.intersect([
      InferenceSchedulerStatusSchema,
      v.pipe(v.any(), v.description('Indicates the status of the inference scheduler. ')),
    ]),
  }),
)

export type StopInferenceSchedulerResponse = v.InferOutput<
  typeof StopInferenceSchedulerResponseSchema
>

export const StopInferenceSchedulerRequestSchema = v.object({
  InferenceSchedulerName: v.intersect([
    InferenceSchedulerIdentifierSchema,
    v.pipe(v.any(), v.description('The name of the inference scheduler to be stopped. ')),
  ]),
})

export type StopInferenceSchedulerRequest = v.InferOutput<
  typeof StopInferenceSchedulerRequestSchema
>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    AmazonResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the specific resource to which the tag should be associated. ',
      ),
    ),
  ]),
  Tags: v.intersect([
    TagListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The tag or tags to be associated with a specific resource. Both the tag key and value are specified. ',
      ),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    AmazonResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the resource to which the tag is currently associated. ',
      ),
    ),
  ]),
  TagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(
      v.any(),
      v.description('Specifies the key of the tag to be removed from a specified resource. '),
    ),
  ]),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateInferenceSchedulerRequestSchema = v.object({
  InferenceSchedulerName: v.intersect([
    InferenceSchedulerIdentifierSchema,
    v.pipe(v.any(), v.description('The name of the inference scheduler to be updated. ')),
  ]),
  DataDelayOffsetInMinutes: v.optional(
    v.intersect([
      DataDelayOffsetInMinutesSchema,
      v.pipe(
        v.any(),
        v.description(
          " A period of time (in minutes) by which inference on the data is delayed after the data starts. For instance, if you select an offset delay time of five minutes, inference will not begin on the data until the first data measurement after the five minute mark. For example, if five minutes is selected, the inference scheduler will wake up at the configured frequency with the additional five minute delay time to check the customer S3 bucket. The customer can upload data at the same frequency and they don't need to stop and restart the scheduler when uploading new data.",
        ),
      ),
    ]),
  ),
  DataUploadFrequency: v.optional(
    v.intersect([
      DataUploadFrequencySchema,
      v.pipe(
        v.any(),
        v.description(
          'How often data is uploaded to the source S3 bucket for the input data. The value chosen is the length of time between data uploads. For instance, if you select 5 minutes, Amazon Lookout for Equipment will upload the real-time data to the source bucket once every 5 minutes. This frequency also determines how often Amazon Lookout for Equipment starts a scheduled inference on your data. In this example, it starts once every 5 minutes. ',
        ),
      ),
    ]),
  ),
  DataInputConfiguration: v.optional(
    v.intersect([
      InferenceInputConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies information for the input data for the inference scheduler, including delimiter, format, and dataset location. ',
        ),
      ),
    ]),
  ),
  DataOutputConfiguration: v.optional(
    v.intersect([
      InferenceOutputConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies information for the output results from the inference scheduler, including the output S3 location. ',
        ),
      ),
    ]),
  ),
  RoleArn: v.optional(
    v.intersect([
      IamRoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The Amazon Resource Name (ARN) of a role with permission to access the data source for the inference scheduler. ',
        ),
      ),
    ]),
  ),
})

export type UpdateInferenceSchedulerRequest = v.InferOutput<
  typeof UpdateInferenceSchedulerRequestSchema
>

export const UpdateLabelGroupRequestSchema = v.object({
  LabelGroupName: v.intersect([
    LabelGroupNameSchema,
    v.pipe(v.any(), v.description(' The name of the label group to be updated. ')),
  ]),
  FaultCodes: v.optional(
    v.intersect([
      FaultCodesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> Updates the code indicating the type of anomaly associated with the label. </p> <p>Data in this field will be retained for service usage. Follow best practices for the security of your data.</p>',
        ),
      ),
    ]),
  ),
})

export type UpdateLabelGroupRequest = v.InferOutput<typeof UpdateLabelGroupRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateDatasetHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.CreateDataset'),
  }),
  json: CreateDatasetRequestSchema,
  response: CreateDatasetResponseSchema,
})

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateInferenceSchedulerHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.CreateInferenceScheduler'),
    }),
    json: CreateInferenceSchedulerRequestSchema,
    response: CreateInferenceSchedulerResponseSchema,
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabelHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.CreateLabel'),
  }),
  json: CreateLabelRequestSchema,
  response: CreateLabelResponseSchema,
})

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabelGroupHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.CreateLabelGroup'),
    }),
    json: CreateLabelGroupRequestSchema,
    response: CreateLabelGroupResponseSchema,
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateModelHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.CreateModel'),
  }),
  json: CreateModelRequestSchema,
  response: CreateModelResponseSchema,
})

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteDatasetHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.DeleteDataset'),
  }),
  json: DeleteDatasetRequestSchema,
})

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteInferenceSchedulerHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.DeleteInferenceScheduler'),
    }),
    json: DeleteInferenceSchedulerRequestSchema,
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabelHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.DeleteLabel'),
  }),
  json: DeleteLabelRequestSchema,
})

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabelGroupHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.DeleteLabelGroup'),
    }),
    json: DeleteLabelGroupRequestSchema,
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteModelHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.DeleteModel'),
  }),
  json: DeleteModelRequestSchema,
})

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDataIngestionJobHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.DescribeDataIngestionJob'),
    }),
    json: DescribeDataIngestionJobRequestSchema,
    response: DescribeDataIngestionJobResponseSchema,
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDatasetHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.DescribeDataset'),
    }),
    json: DescribeDatasetRequestSchema,
    response: DescribeDatasetResponseSchema,
  },
)

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeInferenceSchedulerHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.DescribeInferenceScheduler'),
    }),
    json: DescribeInferenceSchedulerRequestSchema,
    response: DescribeInferenceSchedulerResponseSchema,
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabelHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.DescribeLabel'),
  }),
  json: DescribeLabelRequestSchema,
  response: DescribeLabelResponseSchema,
})

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeLabelGroupHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.DescribeLabelGroup'),
    }),
    json: DescribeLabelGroupRequestSchema,
    response: DescribeLabelGroupResponseSchema,
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeModelHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.DescribeModel'),
  }),
  json: DescribeModelRequestSchema,
  response: DescribeModelResponseSchema,
})

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceListDataIngestionJobsHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.ListDataIngestionJobs'),
    }),
    json: ListDataIngestionJobsRequestSchema,
    response: ListDataIngestionJobsResponseSchema,
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceListDatasetsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.ListDatasets'),
  }),
  json: ListDatasetsRequestSchema,
  response: ListDatasetsResponseSchema,
})

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceEventsHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.ListInferenceEvents'),
    }),
    json: ListInferenceEventsRequestSchema,
    response: ListInferenceEventsResponseSchema,
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceExecutionsHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.ListInferenceExecutions'),
    }),
    json: ListInferenceExecutionsRequestSchema,
    response: ListInferenceExecutionsResponseSchema,
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceSchedulersHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.ListInferenceSchedulers'),
    }),
    json: ListInferenceSchedulersRequestSchema,
    response: ListInferenceSchedulersResponseSchema,
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceListLabelGroupsHandler = defineHandler(
  {
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.ListLabelGroups'),
    }),
    json: ListLabelGroupsRequestSchema,
    response: ListLabelGroupsResponseSchema,
  },
)

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceListLabelsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.ListLabels'),
  }),
  json: ListLabelsRequestSchema,
  response: ListLabelsResponseSchema,
})

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceListModelsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.ListModels'),
  }),
  json: ListModelsRequestSchema,
  response: ListModelsResponseSchema,
})

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceListSensorStatisticsHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.ListSensorStatistics'),
    }),
    json: ListSensorStatisticsRequestSchema,
    response: ListSensorStatisticsResponseSchema,
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceListTagsForResourceHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.ListTagsForResource'),
    }),
    json: ListTagsForResourceRequestSchema,
    response: ListTagsForResourceResponseSchema,
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceStartDataIngestionJobHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.StartDataIngestionJob'),
    }),
    json: StartDataIngestionJobRequestSchema,
    response: StartDataIngestionJobResponseSchema,
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceStartInferenceSchedulerHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.StartInferenceScheduler'),
    }),
    json: StartInferenceSchedulerRequestSchema,
    response: StartInferenceSchedulerResponseSchema,
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceStopInferenceSchedulerHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.StopInferenceScheduler'),
    }),
    json: StopInferenceSchedulerRequestSchema,
    response: StopInferenceSchedulerResponseSchema,
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceTagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceUntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceUpdateInferenceSchedulerHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.UpdateInferenceScheduler'),
    }),
    json: UpdateInferenceSchedulerRequestSchema,
  })

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceUpdateLabelGroupHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLookoutEquipmentFrontendService.UpdateLabelGroup'),
    }),
    json: UpdateLabelGroupRequestSchema,
  })
