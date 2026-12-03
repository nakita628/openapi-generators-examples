import { t } from 'elysia'

export const DatasetNameSchema = t.String({
  pattern: '^[0-9a-zA-Z_-]{1,200}$',
  minLength: 1,
  maxLength: 200,
})

export const DatasetArnSchema = t.String({
  pattern: 'arn:aws(-[^:]+)?:lookoutequipment:[a-zA-Z0-9\\-]*:[0-9]{12}:dataset\\/.+',
  minLength: 20,
  maxLength: 2048,
})

export const DatasetStatusSchema = t.UnionEnum(['CREATED', 'INGESTION_IN_PROGRESS', 'ACTIVE'], {
  default: undefined,
})

export const CreateDatasetResponseSchema = t.Object({
  DatasetName: t.Optional(t.Intersect([DatasetNameSchema, t.Unknown()])),
  DatasetArn: t.Optional(t.Intersect([DatasetArnSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([DatasetStatusSchema, t.Unknown()])),
})

export const InlineDataSchemaSchema = t.String({ minLength: 1, maxLength: 1000000 })

export const DatasetSchemaSchema = t.Object(
  { InlineDataSchema: t.Optional(t.Intersect([InlineDataSchemaSchema, t.Unknown()])) },
  { description: 'Provides information about the data schema used with the given dataset. ' },
)

export const NameOrArnSchema = t.String({
  pattern: '^[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,2048}$',
  minLength: 1,
  maxLength: 2048,
})

export const IdempotenceTokenSchema = t.String({
  pattern: '\\p{ASCII}{1,256}',
  minLength: 1,
  maxLength: 256,
})

export const TagKeySchema = t.String({
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({
  pattern: '[\\s\\w+-=\\.:/@]*',
  minLength: 0,
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  { description: 'A tag is a key-value pair that can be added to a resource as metadata. ' },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 200 })

export const CreateDatasetRequestSchema = t.Object(
  {
    DatasetName: t.Intersect([DatasetNameSchema, t.Unknown()]),
    DatasetSchema: t.Optional(t.Intersect([DatasetSchemaSchema, t.Unknown()])),
    ServerSideKmsKeyId: t.Optional(t.Intersect([NameOrArnSchema, t.Unknown()])),
    ClientToken: t.Intersect([IdempotenceTokenSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateDatasetRequest' },
)

export const ValidationExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const InferenceSchedulerArnSchema = t.String({
  pattern: 'arn:aws(-[^:]+)?:lookoutequipment:[a-zA-Z0-9\\-]*:[0-9]{12}:inference-scheduler\\/.+',
  minLength: 20,
  maxLength: 2048,
})

export const InferenceSchedulerNameSchema = t.String({
  pattern: '^[0-9a-zA-Z_-]{1,200}$',
  minLength: 1,
  maxLength: 200,
})

export const InferenceSchedulerStatusSchema = t.UnionEnum(
  ['PENDING', 'RUNNING', 'STOPPING', 'STOPPED'],
  { default: undefined },
)

export const CreateInferenceSchedulerResponseSchema = t.Object({
  InferenceSchedulerArn: t.Optional(t.Intersect([InferenceSchedulerArnSchema, t.Unknown()])),
  InferenceSchedulerName: t.Optional(t.Intersect([InferenceSchedulerNameSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([InferenceSchedulerStatusSchema, t.Unknown()])),
})

export const ModelNameSchema = t.String({
  pattern: '^[0-9a-zA-Z_-]{1,200}$',
  minLength: 1,
  maxLength: 200,
})

export const DataDelayOffsetInMinutesSchema = t.Integer({ minimum: 0, maximum: 60 })

export const DataUploadFrequencySchema = t.UnionEnum(['PT5M', 'PT10M', 'PT15M', 'PT30M', 'PT1H'], {
  default: undefined,
})

export const S3BucketSchema = t.String({
  pattern: '^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$',
  minLength: 3,
  maxLength: 63,
})

export const S3PrefixSchema = t.String({
  pattern: '(^$)|([\\u0009\\u000A\\u000D\\u0020-\\u00FF]{1,1023}/$)',
  minLength: 0,
  maxLength: 1024,
})

export const InferenceS3InputConfigurationSchema = t.Object(
  {
    Bucket: t.Intersect([S3BucketSchema, t.Unknown()]),
    Prefix: t.Optional(t.Intersect([S3PrefixSchema, t.Unknown()])),
  },
  {
    description:
      ' Specifies configuration information for the input data for the inference, including input data S3 location. ',
  },
)

export const TimeZoneOffsetSchema = t.String({ pattern: '^(\\+|\\-)[0-9]{2}\\:[0-9]{2}$' })

export const FileNameTimestampFormatSchema = t.String({
  pattern: '^EPOCH|yyyy-MM-dd-HH-mm-ss|yyyyMMddHHmmss$',
})

export const ComponentTimestampDelimiterSchema = t.String({
  pattern: '^(\\-|\\_|\\s)?$',
  minLength: 0,
  maxLength: 1,
})

export const InferenceInputNameConfigurationSchema = t.Object(
  {
    TimestampFormat: t.Optional(t.Intersect([FileNameTimestampFormatSchema, t.Unknown()])),
    ComponentTimestampDelimiter: t.Optional(
      t.Intersect([ComponentTimestampDelimiterSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Specifies configuration information for the input data for the inference, including timestamp format and delimiter. ',
  },
)

export const InferenceInputConfigurationSchema = t.Object(
  {
    S3InputConfiguration: t.Optional(
      t.Intersect([InferenceS3InputConfigurationSchema, t.Unknown()]),
    ),
    InputTimeZoneOffset: t.Optional(t.Intersect([TimeZoneOffsetSchema, t.Unknown()])),
    InferenceInputNameConfiguration: t.Optional(
      t.Intersect([InferenceInputNameConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Specifies configuration information for the input data for the inference, including Amazon S3 location of input data.. ',
  },
)

export const InferenceS3OutputConfigurationSchema = t.Object(
  {
    Bucket: t.Intersect([S3BucketSchema, t.Unknown()]),
    Prefix: t.Optional(t.Intersect([S3PrefixSchema, t.Unknown()])),
  },
  {
    description:
      ' Specifies configuration information for the output results from the inference, including output S3 location. ',
  },
)

export const InferenceOutputConfigurationSchema = t.Object(
  {
    S3OutputConfiguration: t.Intersect([InferenceS3OutputConfigurationSchema, t.Unknown()]),
    KmsKeyId: t.Optional(t.Intersect([NameOrArnSchema, t.Unknown()])),
  },
  {
    description:
      ' Specifies configuration information for the output results from for the inference, including KMS key ID and output S3 location. ',
  },
)

export const IamRoleArnSchema = t.String({
  pattern: 'arn:aws(-[^:]+)?:iam::[0-9]{12}:role/.+',
  minLength: 20,
  maxLength: 2048,
})

export const CreateInferenceSchedulerRequestSchema = t.Object(
  {
    ModelName: t.Intersect([ModelNameSchema, t.Unknown()]),
    InferenceSchedulerName: t.Intersect([InferenceSchedulerNameSchema, t.Unknown()]),
    DataDelayOffsetInMinutes: t.Optional(
      t.Intersect([DataDelayOffsetInMinutesSchema, t.Unknown()]),
    ),
    DataUploadFrequency: t.Intersect([DataUploadFrequencySchema, t.Unknown()]),
    DataInputConfiguration: t.Intersect([InferenceInputConfigurationSchema, t.Unknown()]),
    DataOutputConfiguration: t.Intersect([InferenceOutputConfigurationSchema, t.Unknown()]),
    RoleArn: t.Intersect([IamRoleArnSchema, t.Unknown()]),
    ServerSideKmsKeyId: t.Optional(t.Intersect([NameOrArnSchema, t.Unknown()])),
    ClientToken: t.Intersect([IdempotenceTokenSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateInferenceSchedulerRequest' },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const LabelIdSchema = t.String({ pattern: '[A-Fa-f0-9]{0,32}', maxLength: 32 })

export const CreateLabelResponseSchema = t.Object({
  LabelId: t.Optional(t.Intersect([LabelIdSchema, t.Unknown()])),
})

export const LabelGroupNameSchema = t.String({
  pattern: '^[0-9a-zA-Z_-]{1,200}$',
  minLength: 1,
  maxLength: 200,
})

export const TimestampSchema = t.Date()

export const LabelRatingSchema = t.UnionEnum(['ANOMALY', 'NO_ANOMALY', 'NEUTRAL'], {
  default: undefined,
})

export const FaultCodeSchema = t.String({
  pattern: '[\\P{M}\\p{M}]{1,100}',
  minLength: 1,
  maxLength: 100,
})

export const CommentsSchema = t.String({
  pattern: '[\\P{M}\\p{M}]{1,2560}',
  minLength: 1,
  maxLength: 2560,
})

export const EquipmentSchema = t.String({
  pattern: '[\\P{M}\\p{M}]{1,200}',
  minLength: 1,
  maxLength: 200,
})

export const CreateLabelRequestSchema = t.Object(
  {
    LabelGroupName: t.Intersect([LabelGroupNameSchema, t.Unknown()]),
    StartTime: t.Intersect([TimestampSchema, t.Unknown()]),
    EndTime: t.Intersect([TimestampSchema, t.Unknown()]),
    Rating: t.Intersect([LabelRatingSchema, t.Unknown()]),
    FaultCode: t.Optional(t.Intersect([FaultCodeSchema, t.Unknown()])),
    Notes: t.Optional(t.Intersect([CommentsSchema, t.Unknown()])),
    Equipment: t.Optional(t.Intersect([EquipmentSchema, t.Unknown()])),
    ClientToken: t.Intersect([IdempotenceTokenSchema, t.Unknown()]),
  },
  { title: 'CreateLabelRequest' },
)

export const LabelGroupArnSchema = t.String({
  pattern: 'arn:aws(-[^:]+)?:lookoutequipment:[a-zA-Z0-9\\-]*:[0-9]{12}:label-group\\/.+',
  minLength: 20,
  maxLength: 2048,
})

export const CreateLabelGroupResponseSchema = t.Object({
  LabelGroupName: t.Optional(t.Intersect([LabelGroupNameSchema, t.Unknown()])),
  LabelGroupArn: t.Optional(t.Intersect([LabelGroupArnSchema, t.Unknown()])),
})

export const FaultCodesSchema = t.Array(FaultCodeSchema, { minItems: 0, maxItems: 50 })

export const CreateLabelGroupRequestSchema = t.Object(
  {
    LabelGroupName: t.Intersect([LabelGroupNameSchema, t.Unknown()]),
    FaultCodes: t.Optional(t.Intersect([FaultCodesSchema, t.Unknown()])),
    ClientToken: t.Intersect([IdempotenceTokenSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateLabelGroupRequest' },
)

export const ModelArnSchema = t.String({
  pattern: 'arn:aws(-[^:]+)?:lookoutequipment:[a-zA-Z0-9\\-]*:[0-9]{12}:model\\/.+',
  minLength: 20,
  maxLength: 2048,
})

export const ModelStatusSchema = t.UnionEnum(['IN_PROGRESS', 'SUCCESS', 'FAILED'], {
  default: undefined,
})

export const CreateModelResponseSchema = t.Object({
  ModelArn: t.Optional(t.Intersect([ModelArnSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([ModelStatusSchema, t.Unknown()])),
})

export const DatasetIdentifierSchema = t.String({
  pattern: '^[0-9a-zA-Z_-]{1,200}$',
  minLength: 1,
  maxLength: 200,
})

export const LabelsS3InputConfigurationSchema = t.Object(
  {
    Bucket: t.Intersect([S3BucketSchema, t.Unknown()]),
    Prefix: t.Optional(t.Intersect([S3PrefixSchema, t.Unknown()])),
  },
  {
    description:
      'The location information (prefix and bucket name) for the s3 location being used for label data. ',
  },
)

export const LabelsInputConfigurationSchema = t.Object(
  {
    S3InputConfiguration: t.Optional(t.Intersect([LabelsS3InputConfigurationSchema, t.Unknown()])),
    LabelGroupName: t.Optional(t.Intersect([LabelGroupNameSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the configuration information for the S3 location being used to hold label data. ',
  },
)

export const TargetSamplingRateSchema = t.UnionEnum(
  ['PT1S', 'PT5S', 'PT10S', 'PT15S', 'PT30S', 'PT1M', 'PT5M', 'PT10M', 'PT15M', 'PT30M', 'PT1H'],
  { default: undefined },
)

export const DataPreProcessingConfigurationSchema = t.Object(
  { TargetSamplingRate: t.Optional(t.Intersect([TargetSamplingRateSchema, t.Unknown()])) },
  {
    description:
      '<p>The configuration is the <code>TargetSamplingRate</code>, which is the sampling rate of the data after post processing by Amazon Lookout for Equipment. For example, if you provide data that has been collected at a 1 second level and you want the system to resample the data at a 1 minute rate before training, the <code>TargetSamplingRate</code> is 1 minute.</p> <p>When providing a value for the <code>TargetSamplingRate</code>, you must attach the prefix "PT" to the rate you want. The value for a 1 second rate is therefore <i>PT1S</i>, the value for a 15 minute rate is <i>PT15M</i>, and the value for a 1 hour rate is <i>PT1H</i> </p>',
  },
)

export const OffConditionSchema = t.String({ minLength: 1, maxLength: 2048 })

export const CreateModelRequestSchema = t.Object(
  {
    ModelName: t.Intersect([ModelNameSchema, t.Unknown()]),
    DatasetName: t.Intersect([DatasetIdentifierSchema, t.Unknown()]),
    DatasetSchema: t.Optional(t.Intersect([DatasetSchemaSchema, t.Unknown()])),
    LabelsInputConfiguration: t.Optional(
      t.Intersect([LabelsInputConfigurationSchema, t.Unknown()]),
    ),
    ClientToken: t.Intersect([IdempotenceTokenSchema, t.Unknown()]),
    TrainingDataStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    TrainingDataEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EvaluationDataStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EvaluationDataEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    DataPreProcessingConfiguration: t.Optional(
      t.Intersect([DataPreProcessingConfigurationSchema, t.Unknown()]),
    ),
    ServerSideKmsKeyId: t.Optional(t.Intersect([NameOrArnSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    OffCondition: t.Optional(t.Intersect([OffConditionSchema, t.Unknown()])),
  },
  { title: 'CreateModelRequest' },
)

export const DeleteDatasetRequestSchema = t.Object(
  { DatasetName: t.Intersect([DatasetIdentifierSchema, t.Unknown()]) },
  { title: 'DeleteDatasetRequest' },
)

export const InferenceSchedulerIdentifierSchema = t.String({
  pattern: '^[0-9a-zA-Z_-]{1,200}$',
  minLength: 1,
  maxLength: 200,
})

export const DeleteInferenceSchedulerRequestSchema = t.Object(
  { InferenceSchedulerName: t.Intersect([InferenceSchedulerIdentifierSchema, t.Unknown()]) },
  { title: 'DeleteInferenceSchedulerRequest' },
)

export const DeleteLabelRequestSchema = t.Object(
  {
    LabelGroupName: t.Intersect([LabelGroupNameSchema, t.Unknown()]),
    LabelId: t.Intersect([LabelIdSchema, t.Unknown()]),
  },
  { title: 'DeleteLabelRequest' },
)

export const DeleteLabelGroupRequestSchema = t.Object(
  { LabelGroupName: t.Intersect([LabelGroupNameSchema, t.Unknown()]) },
  { title: 'DeleteLabelGroupRequest' },
)

export const DeleteModelRequestSchema = t.Object(
  { ModelName: t.Intersect([ModelNameSchema, t.Unknown()]) },
  { title: 'DeleteModelRequest' },
)

export const IngestionJobIdSchema = t.String({ pattern: '[A-Fa-f0-9]{0,32}', maxLength: 32 })

export const KeyPatternSchema = t.String({ minLength: 1, maxLength: 2048 })

export const IngestionS3InputConfigurationSchema = t.Object(
  {
    Bucket: t.Intersect([S3BucketSchema, t.Unknown()]),
    Prefix: t.Optional(t.Intersect([S3PrefixSchema, t.Unknown()])),
    KeyPattern: t.Optional(t.Intersect([KeyPatternSchema, t.Unknown()])),
  },
  {
    description:
      ' Specifies S3 configuration information for the input data for the data ingestion job. ',
  },
)

export const IngestionInputConfigurationSchema = t.Object(
  { S3InputConfiguration: t.Intersect([IngestionS3InputConfigurationSchema, t.Unknown()]) },
  {
    description:
      ' Specifies configuration information for the input data for the data ingestion job, including input data S3 location. ',
  },
)

export const IngestionJobStatusSchema = t.UnionEnum(['IN_PROGRESS', 'SUCCESS', 'FAILED'], {
  default: undefined,
})

export const BoundedLengthStringSchema = t.String({
  pattern: '[\\P{M}\\p{M}]{1,5000}',
  minLength: 1,
  maxLength: 5000,
})

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const MissingCompleteSensorDataSchema = t.Object(
  { AffectedSensorCount: t.Intersect([IntegerSchema, t.Unknown()]) },
  {
    description:
      ' Entity that comprises information on sensors that have sensor data completely missing. ',
  },
)

export const SensorsWithShortDateRangeSchema = t.Object(
  { AffectedSensorCount: t.Intersect([IntegerSchema, t.Unknown()]) },
  { description: ' Entity that comprises information on sensors that have shorter date range. ' },
)

export const InsufficientSensorDataSchema = t.Object(
  {
    MissingCompleteSensorData: t.Intersect([MissingCompleteSensorDataSchema, t.Unknown()]),
    SensorsWithShortDateRange: t.Intersect([SensorsWithShortDateRangeSchema, t.Unknown()]),
  },
  {
    description:
      ' Entity that comprises aggregated information on sensors having insufficient data. ',
  },
)

export const MissingSensorDataSchema = t.Object(
  {
    AffectedSensorCount: t.Intersect([IntegerSchema, t.Unknown()]),
    TotalNumberOfMissingValues: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  { description: ' Entity that comprises aggregated information on sensors having missing data. ' },
)

export const InvalidSensorDataSchema = t.Object(
  {
    AffectedSensorCount: t.Intersect([IntegerSchema, t.Unknown()]),
    TotalNumberOfInvalidValues: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  {
    description:
      ' Entity that comprises aggregated information on sensors having insufficient data. ',
  },
)

export const UnsupportedTimestampsSchema = t.Object(
  { TotalNumberOfUnsupportedTimestamps: t.Intersect([IntegerSchema, t.Unknown()]) },
  {
    description:
      ' Entity that comprises information abount unsupported timestamps in the dataset. ',
  },
)

export const DuplicateTimestampsSchema = t.Object(
  { TotalNumberOfDuplicateTimestamps: t.Intersect([IntegerSchema, t.Unknown()]) },
  {
    description: ' Entity that comprises information abount duplicate timestamps in the dataset. ',
  },
)

export const DataQualitySummarySchema = t.Object(
  {
    InsufficientSensorData: t.Intersect([InsufficientSensorDataSchema, t.Unknown()]),
    MissingSensorData: t.Intersect([MissingSensorDataSchema, t.Unknown()]),
    InvalidSensorData: t.Intersect([InvalidSensorDataSchema, t.Unknown()]),
    UnsupportedTimestamps: t.Intersect([UnsupportedTimestampsSchema, t.Unknown()]),
    DuplicateTimestamps: t.Intersect([DuplicateTimestampsSchema, t.Unknown()]),
  },
  {
    description:
      ' DataQualitySummary gives aggregated statistics over all the sensors about a completed ingestion job. It primarily gives more information about statistics over different incorrect data like MissingCompleteSensorData, MissingSensorData, UnsupportedDateFormats, InsufficientSensorData, DuplicateTimeStamps. ',
  },
)

export const S3KeySchema = t.String({
  pattern: '[\\P{M}\\p{M}]{1,1024}[^/]$',
  minLength: 1,
  maxLength: 1024,
})

export const S3ObjectSchema = t.Object(
  {
    Bucket: t.Intersect([S3BucketSchema, t.Unknown()]),
    Key: t.Intersect([S3KeySchema, t.Unknown()]),
  },
  { description: 'Contains information about an S3 bucket. ' },
)

export const ListOfDiscardedFilesSchema = t.Array(S3ObjectSchema, { minItems: 0 })

export const IngestedFilesSummarySchema = t.Object(
  {
    TotalNumberOfFiles: t.Intersect([IntegerSchema, t.Unknown()]),
    IngestedNumberOfFiles: t.Intersect([IntegerSchema, t.Unknown()]),
    DiscardedFiles: t.Optional(t.Intersect([ListOfDiscardedFilesSchema, t.Unknown()])),
  },
  {
    description:
      'Gives statistics about how many files have been ingested, and which files have not been ingested, for a particular ingestion job.',
  },
)

export const DataSizeInBytesSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const DescribeDataIngestionJobResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([IngestionJobIdSchema, t.Unknown()])),
  DatasetArn: t.Optional(t.Intersect([DatasetArnSchema, t.Unknown()])),
  IngestionInputConfiguration: t.Optional(
    t.Intersect([IngestionInputConfigurationSchema, t.Unknown()]),
  ),
  RoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([IngestionJobStatusSchema, t.Unknown()])),
  FailedReason: t.Optional(t.Intersect([BoundedLengthStringSchema, t.Unknown()])),
  DataQualitySummary: t.Optional(t.Intersect([DataQualitySummarySchema, t.Unknown()])),
  IngestedFilesSummary: t.Optional(IngestedFilesSummarySchema),
  StatusDetail: t.Optional(t.Intersect([BoundedLengthStringSchema, t.Unknown()])),
  IngestedDataSize: t.Optional(t.Intersect([DataSizeInBytesSchema, t.Unknown()])),
  DataStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  DataEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const DescribeDataIngestionJobRequestSchema = t.Object(
  { JobId: t.Intersect([IngestionJobIdSchema, t.Unknown()]) },
  { title: 'DescribeDataIngestionJobRequest' },
)

export const KmsKeyArnSchema = t.String({
  pattern: 'arn:aws[a-z\\-]*:kms:[a-z0-9\\-]*:\\d{12}:[\\w\\-\\/]+',
  minLength: 1,
  maxLength: 1024,
})

export const DescribeDatasetResponseSchema = t.Object({
  DatasetName: t.Optional(t.Intersect([DatasetNameSchema, t.Unknown()])),
  DatasetArn: t.Optional(t.Intersect([DatasetArnSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastUpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([DatasetStatusSchema, t.Unknown()])),
  Schema: t.Optional(t.Intersect([InlineDataSchemaSchema, t.Unknown()])),
  ServerSideKmsKeyId: t.Optional(t.Intersect([KmsKeyArnSchema, t.Unknown()])),
  IngestionInputConfiguration: t.Optional(
    t.Intersect([IngestionInputConfigurationSchema, t.Unknown()]),
  ),
  DataQualitySummary: t.Optional(t.Intersect([DataQualitySummarySchema, t.Unknown()])),
  IngestedFilesSummary: t.Optional(t.Intersect([IngestedFilesSummarySchema, t.Unknown()])),
  RoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
  DataStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  DataEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const DescribeDatasetRequestSchema = t.Object(
  { DatasetName: t.Intersect([DatasetIdentifierSchema, t.Unknown()]) },
  { title: 'DescribeDatasetRequest' },
)

export const LatestInferenceResultSchema = t.UnionEnum(['ANOMALOUS', 'NORMAL'], {
  default: undefined,
})

export const DescribeInferenceSchedulerResponseSchema = t.Object({
  ModelArn: t.Optional(t.Intersect([ModelArnSchema, t.Unknown()])),
  ModelName: t.Optional(t.Intersect([ModelNameSchema, t.Unknown()])),
  InferenceSchedulerName: t.Optional(t.Intersect([InferenceSchedulerNameSchema, t.Unknown()])),
  InferenceSchedulerArn: t.Optional(t.Intersect([InferenceSchedulerArnSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([InferenceSchedulerStatusSchema, t.Unknown()])),
  DataDelayOffsetInMinutes: t.Optional(t.Intersect([DataDelayOffsetInMinutesSchema, t.Unknown()])),
  DataUploadFrequency: t.Optional(t.Intersect([DataUploadFrequencySchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  DataInputConfiguration: t.Optional(t.Intersect([InferenceInputConfigurationSchema, t.Unknown()])),
  DataOutputConfiguration: t.Optional(
    t.Intersect([InferenceOutputConfigurationSchema, t.Unknown()]),
  ),
  RoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
  ServerSideKmsKeyId: t.Optional(t.Intersect([KmsKeyArnSchema, t.Unknown()])),
  LatestInferenceResult: t.Optional(t.Intersect([LatestInferenceResultSchema, t.Unknown()])),
})

export const DescribeInferenceSchedulerRequestSchema = t.Object(
  { InferenceSchedulerName: t.Intersect([InferenceSchedulerIdentifierSchema, t.Unknown()]) },
  { title: 'DescribeInferenceSchedulerRequest' },
)

export const DescribeLabelResponseSchema = t.Object({
  LabelGroupName: t.Optional(t.Intersect([LabelGroupNameSchema, t.Unknown()])),
  LabelGroupArn: t.Optional(t.Intersect([LabelGroupArnSchema, t.Unknown()])),
  LabelId: t.Optional(t.Intersect([LabelIdSchema, t.Unknown()])),
  StartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Rating: t.Optional(t.Intersect([LabelRatingSchema, t.Unknown()])),
  FaultCode: t.Optional(t.Intersect([FaultCodeSchema, t.Unknown()])),
  Notes: t.Optional(t.Intersect([CommentsSchema, t.Unknown()])),
  Equipment: t.Optional(t.Intersect([EquipmentSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const DescribeLabelRequestSchema = t.Object(
  {
    LabelGroupName: t.Intersect([LabelGroupNameSchema, t.Unknown()]),
    LabelId: t.Intersect([LabelIdSchema, t.Unknown()]),
  },
  { title: 'DescribeLabelRequest' },
)

export const DescribeLabelGroupResponseSchema = t.Object({
  LabelGroupName: t.Optional(t.Intersect([LabelGroupNameSchema, t.Unknown()])),
  LabelGroupArn: t.Optional(t.Intersect([LabelGroupArnSchema, t.Unknown()])),
  FaultCodes: t.Optional(t.Intersect([FaultCodesSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const DescribeLabelGroupRequestSchema = t.Object(
  { LabelGroupName: t.Intersect([LabelGroupNameSchema, t.Unknown()]) },
  { title: 'DescribeLabelGroupRequest' },
)

export const ModelMetricsSchema = t.String({ minLength: 1, maxLength: 50000 })

export const DescribeModelResponseSchema = t.Object({
  ModelName: t.Optional(t.Intersect([ModelNameSchema, t.Unknown()])),
  ModelArn: t.Optional(t.Intersect([ModelArnSchema, t.Unknown()])),
  DatasetName: t.Optional(t.Intersect([DatasetNameSchema, t.Unknown()])),
  DatasetArn: t.Optional(t.Intersect([DatasetArnSchema, t.Unknown()])),
  Schema: t.Optional(t.Intersect([InlineDataSchemaSchema, t.Unknown()])),
  LabelsInputConfiguration: t.Optional(t.Intersect([LabelsInputConfigurationSchema, t.Unknown()])),
  TrainingDataStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  TrainingDataEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  EvaluationDataStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  EvaluationDataEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  RoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
  DataPreProcessingConfiguration: t.Optional(
    t.Intersect([DataPreProcessingConfigurationSchema, t.Unknown()]),
  ),
  Status: t.Optional(t.Intersect([ModelStatusSchema, t.Unknown()])),
  TrainingExecutionStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  TrainingExecutionEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  FailedReason: t.Optional(t.Intersect([BoundedLengthStringSchema, t.Unknown()])),
  ModelMetrics: t.Optional(t.Intersect([ModelMetricsSchema, t.Unknown()])),
  LastUpdatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  ServerSideKmsKeyId: t.Optional(t.Intersect([KmsKeyArnSchema, t.Unknown()])),
  OffCondition: t.Optional(t.Intersect([OffConditionSchema, t.Unknown()])),
})

export const DescribeModelRequestSchema = t.Object(
  { ModelName: t.Intersect([ModelNameSchema, t.Unknown()]) },
  { title: 'DescribeModelRequest' },
)

export const NextTokenSchema = t.String({ pattern: '\\p{ASCII}{0,8192}', maxLength: 8192 })

export const DataIngestionJobSummarySchema = t.Object(
  {
    JobId: t.Optional(t.Intersect([IngestionJobIdSchema, t.Unknown()])),
    DatasetName: t.Optional(t.Intersect([DatasetNameSchema, t.Unknown()])),
    DatasetArn: t.Optional(t.Intersect([DatasetArnSchema, t.Unknown()])),
    IngestionInputConfiguration: t.Optional(
      t.Intersect([IngestionInputConfigurationSchema, t.Unknown()]),
    ),
    Status: t.Optional(t.Intersect([IngestionJobStatusSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about a specified data ingestion job, including dataset information, data ingestion configuration, and status. ',
  },
)

export const DataIngestionJobSummariesSchema = t.Array(DataIngestionJobSummarySchema)

export const ListDataIngestionJobsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  DataIngestionJobSummaries: t.Optional(
    t.Intersect([DataIngestionJobSummariesSchema, t.Unknown()]),
  ),
})

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 500 })

export const ListDataIngestionJobsRequestSchema = t.Object(
  {
    DatasetName: t.Optional(t.Intersect([DatasetNameSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([IngestionJobStatusSchema, t.Unknown()])),
  },
  { title: 'ListDataIngestionJobsRequest' },
)

export const DatasetSummarySchema = t.Object(
  {
    DatasetName: t.Optional(t.Intersect([DatasetNameSchema, t.Unknown()])),
    DatasetArn: t.Optional(t.Intersect([DatasetArnSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([DatasetStatusSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the specific data set, including name, ARN, and status. ',
  },
)

export const DatasetSummariesSchema = t.Array(DatasetSummarySchema)

export const ListDatasetsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  DatasetSummaries: t.Optional(t.Intersect([DatasetSummariesSchema, t.Unknown()])),
})

export const ListDatasetsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    DatasetNameBeginsWith: t.Optional(t.Intersect([DatasetNameSchema, t.Unknown()])),
  },
  { title: 'ListDatasetsRequest' },
)

export const EventDurationInSecondsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const InferenceEventSummarySchema = t.Object(
  {
    InferenceSchedulerArn: t.Optional(t.Intersect([InferenceSchedulerArnSchema, t.Unknown()])),
    InferenceSchedulerName: t.Optional(t.Intersect([InferenceSchedulerNameSchema, t.Unknown()])),
    EventStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EventEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Diagnostics: t.Optional(t.Intersect([ModelMetricsSchema, t.Unknown()])),
    EventDurationInSeconds: t.Optional(t.Intersect([EventDurationInSecondsSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the specific inference event, including start and end time, diagnostics information, event duration and so on.',
  },
)

export const InferenceEventSummariesSchema = t.Array(InferenceEventSummarySchema)

export const ListInferenceEventsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  InferenceEventSummaries: t.Optional(t.Intersect([InferenceEventSummariesSchema, t.Unknown()])),
})

export const ListInferenceEventsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    InferenceSchedulerName: t.Intersect([InferenceSchedulerIdentifierSchema, t.Unknown()]),
    IntervalStartTime: t.Intersect([TimestampSchema, t.Unknown()]),
    IntervalEndTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { title: 'ListInferenceEventsRequest' },
)

export const InferenceExecutionStatusSchema = t.UnionEnum(['IN_PROGRESS', 'SUCCESS', 'FAILED'], {
  default: undefined,
})

export const InferenceExecutionSummarySchema = t.Object(
  {
    ModelName: t.Optional(t.Intersect([ModelNameSchema, t.Unknown()])),
    ModelArn: t.Optional(t.Intersect([ModelArnSchema, t.Unknown()])),
    InferenceSchedulerName: t.Optional(t.Intersect([InferenceSchedulerNameSchema, t.Unknown()])),
    InferenceSchedulerArn: t.Optional(t.Intersect([InferenceSchedulerArnSchema, t.Unknown()])),
    ScheduledStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DataStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DataEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DataInputConfiguration: t.Optional(
      t.Intersect([InferenceInputConfigurationSchema, t.Unknown()]),
    ),
    DataOutputConfiguration: t.Optional(
      t.Intersect([InferenceOutputConfigurationSchema, t.Unknown()]),
    ),
    CustomerResultObject: t.Optional(t.Intersect([S3ObjectSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([InferenceExecutionStatusSchema, t.Unknown()])),
    FailedReason: t.Optional(t.Intersect([BoundedLengthStringSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the specific inference execution, including input and output data configuration, inference scheduling information, status, and so on. ',
  },
)

export const InferenceExecutionSummariesSchema = t.Array(InferenceExecutionSummarySchema)

export const ListInferenceExecutionsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  InferenceExecutionSummaries: t.Optional(
    t.Intersect([InferenceExecutionSummariesSchema, t.Unknown()]),
  ),
})

export const ListInferenceExecutionsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    InferenceSchedulerName: t.Intersect([InferenceSchedulerIdentifierSchema, t.Unknown()]),
    DataStartTimeAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DataEndTimeBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([InferenceExecutionStatusSchema, t.Unknown()])),
  },
  { title: 'ListInferenceExecutionsRequest' },
)

export const InferenceSchedulerSummarySchema = t.Object(
  {
    ModelName: t.Optional(t.Intersect([ModelNameSchema, t.Unknown()])),
    ModelArn: t.Optional(t.Intersect([ModelArnSchema, t.Unknown()])),
    InferenceSchedulerName: t.Optional(t.Intersect([InferenceSchedulerNameSchema, t.Unknown()])),
    InferenceSchedulerArn: t.Optional(t.Intersect([InferenceSchedulerArnSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([InferenceSchedulerStatusSchema, t.Unknown()])),
    DataDelayOffsetInMinutes: t.Optional(
      t.Intersect([DataDelayOffsetInMinutesSchema, t.Unknown()]),
    ),
    DataUploadFrequency: t.Optional(t.Intersect([DataUploadFrequencySchema, t.Unknown()])),
    LatestInferenceResult: t.Optional(t.Intersect([LatestInferenceResultSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the specific inference scheduler, including data delay offset, model name and ARN, status, and so on. ',
  },
)

export const InferenceSchedulerSummariesSchema = t.Array(InferenceSchedulerSummarySchema)

export const ListInferenceSchedulersResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  InferenceSchedulerSummaries: t.Optional(
    t.Intersect([InferenceSchedulerSummariesSchema, t.Unknown()]),
  ),
})

export const ListInferenceSchedulersRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    InferenceSchedulerNameBeginsWith: t.Optional(
      t.Intersect([InferenceSchedulerIdentifierSchema, t.Unknown()]),
    ),
    ModelName: t.Optional(t.Intersect([ModelNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([InferenceSchedulerStatusSchema, t.Unknown()])),
  },
  { title: 'ListInferenceSchedulersRequest' },
)

export const LabelGroupSummarySchema = t.Object(
  {
    LabelGroupName: t.Optional(t.Intersect([LabelGroupNameSchema, t.Unknown()])),
    LabelGroupArn: t.Optional(t.Intersect([LabelGroupArnSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    UpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: ' Contains information about the label group. ' },
)

export const LabelGroupSummariesSchema = t.Array(LabelGroupSummarySchema)

export const ListLabelGroupsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  LabelGroupSummaries: t.Optional(t.Intersect([LabelGroupSummariesSchema, t.Unknown()])),
})

export const ListLabelGroupsRequestSchema = t.Object(
  {
    LabelGroupNameBeginsWith: t.Optional(t.Intersect([LabelGroupNameSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListLabelGroupsRequest' },
)

export const LabelSummarySchema = t.Object(
  {
    LabelGroupName: t.Optional(t.Intersect([LabelGroupNameSchema, t.Unknown()])),
    LabelId: t.Optional(t.Intersect([LabelIdSchema, t.Unknown()])),
    LabelGroupArn: t.Optional(t.Intersect([LabelGroupArnSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Rating: t.Optional(t.Intersect([LabelRatingSchema, t.Unknown()])),
    FaultCode: t.Optional(t.Intersect([FaultCodeSchema, t.Unknown()])),
    Equipment: t.Optional(t.Intersect([EquipmentSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: ' Information about the label. ' },
)

export const LabelSummariesSchema = t.Array(LabelSummarySchema)

export const ListLabelsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  LabelSummaries: t.Optional(t.Intersect([LabelSummariesSchema, t.Unknown()])),
})

export const ListLabelsRequestSchema = t.Object(
  {
    LabelGroupName: t.Intersect([LabelGroupNameSchema, t.Unknown()]),
    IntervalStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    IntervalEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    FaultCode: t.Optional(t.Intersect([FaultCodeSchema, t.Unknown()])),
    Equipment: t.Optional(t.Intersect([EquipmentSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListLabelsRequest' },
)

export const ModelSummarySchema = t.Object(
  {
    ModelName: t.Optional(t.Intersect([ModelNameSchema, t.Unknown()])),
    ModelArn: t.Optional(t.Intersect([ModelArnSchema, t.Unknown()])),
    DatasetName: t.Optional(t.Intersect([DatasetNameSchema, t.Unknown()])),
    DatasetArn: t.Optional(t.Intersect([DatasetArnSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ModelStatusSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the specified ML model, including dataset and model names and ARNs, as well as status. ',
  },
)

export const ModelSummariesSchema = t.Array(ModelSummarySchema)

export const ListModelsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  ModelSummaries: t.Optional(t.Intersect([ModelSummariesSchema, t.Unknown()])),
})

export const ListModelsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ModelStatusSchema, t.Unknown()])),
    ModelNameBeginsWith: t.Optional(t.Intersect([ModelNameSchema, t.Unknown()])),
    DatasetNameBeginsWith: t.Optional(t.Intersect([DatasetNameSchema, t.Unknown()])),
  },
  { title: 'ListModelsRequest' },
)

export const ComponentNameSchema = t.String({
  pattern: '^[0-9a-zA-Z._\\-]{1,200}$',
  minLength: 1,
  maxLength: 200,
})

export const SensorNameSchema = t.String({
  pattern: '^[0-9a-zA-Z:#$.\\-_]{1,200}$',
  minLength: 1,
  maxLength: 200,
})

export const BooleanSchema = t.Boolean()

export const FloatSchema = t.Number({ format: 'float' })

export const CountPercentSchema = t.Object(
  {
    Count: t.Intersect([IntegerSchema, t.Unknown()]),
    Percentage: t.Intersect([FloatSchema, t.Unknown()]),
  },
  { description: ' Entity that comprises information of count and percentage. ' },
)

export const StatisticalIssueStatusSchema = t.UnionEnum(
  ['POTENTIAL_ISSUE_DETECTED', 'NO_ISSUE_DETECTED'],
  { default: undefined },
)

export const CategoricalValuesSchema = t.Object(
  {
    Status: t.Intersect([StatisticalIssueStatusSchema, t.Unknown()]),
    NumberOfCategory: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: ' Entity that comprises information on categorical values in data. ' },
)

export const MultipleOperatingModesSchema = t.Object(
  { Status: t.Intersect([StatisticalIssueStatusSchema, t.Unknown()]) },
  { description: ' Entity that comprises information on operating modes in data. ' },
)

export const LargeTimestampGapsSchema = t.Object(
  {
    Status: t.Intersect([StatisticalIssueStatusSchema, t.Unknown()]),
    NumberOfLargeTimestampGaps: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MaxTimestampGapInDays: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      ' Entity that comprises information on large gaps between consecutive timestamps in data. ',
  },
)

export const MonotonicitySchema = t.UnionEnum(['DECREASING', 'INCREASING', 'STATIC'], {
  default: undefined,
})

export const MonotonicValuesSchema = t.Object(
  {
    Status: t.Intersect([StatisticalIssueStatusSchema, t.Unknown()]),
    Monotonicity: t.Optional(t.Intersect([MonotonicitySchema, t.Unknown()])),
  },
  { description: ' Entity that comprises information on monotonic values in the data. ' },
)

export const SensorStatisticsSummarySchema = t.Object(
  {
    ComponentName: t.Optional(t.Intersect([ComponentNameSchema, t.Unknown()])),
    SensorName: t.Optional(t.Intersect([SensorNameSchema, t.Unknown()])),
    DataExists: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MissingValues: t.Optional(t.Intersect([CountPercentSchema, t.Unknown()])),
    InvalidValues: t.Optional(t.Intersect([CountPercentSchema, t.Unknown()])),
    InvalidDateEntries: t.Optional(t.Intersect([CountPercentSchema, t.Unknown()])),
    DuplicateTimestamps: t.Optional(t.Intersect([CountPercentSchema, t.Unknown()])),
    CategoricalValues: t.Optional(t.Intersect([CategoricalValuesSchema, t.Unknown()])),
    MultipleOperatingModes: t.Optional(t.Intersect([MultipleOperatingModesSchema, t.Unknown()])),
    LargeTimestampGaps: t.Optional(t.Intersect([LargeTimestampGapsSchema, t.Unknown()])),
    MonotonicValues: t.Optional(t.Intersect([MonotonicValuesSchema, t.Unknown()])),
    DataStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DataEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      ' Summary of ingestion statistics like whether data exists, number of missing values, number of invalid values and so on related to the particular sensor. ',
  },
)

export const SensorStatisticsSummariesSchema = t.Array(SensorStatisticsSummarySchema)

export const ListSensorStatisticsResponseSchema = t.Object({
  SensorStatisticsSummaries: t.Optional(
    t.Intersect([SensorStatisticsSummariesSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListSensorStatisticsRequestSchema = t.Object(
  {
    DatasetName: t.Intersect([DatasetNameSchema, t.Unknown()]),
    IngestionJobId: t.Optional(t.Intersect([IngestionJobIdSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListSensorStatisticsRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const AmazonResourceArnSchema = t.String({ minLength: 1, maxLength: 1011 })

export const ListTagsForResourceRequestSchema = t.Object(
  { ResourceArn: t.Intersect([AmazonResourceArnSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const StartDataIngestionJobResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([IngestionJobIdSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([IngestionJobStatusSchema, t.Unknown()])),
})

export const StartDataIngestionJobRequestSchema = t.Object(
  {
    DatasetName: t.Intersect([DatasetIdentifierSchema, t.Unknown()]),
    IngestionInputConfiguration: t.Intersect([IngestionInputConfigurationSchema, t.Unknown()]),
    RoleArn: t.Intersect([IamRoleArnSchema, t.Unknown()]),
    ClientToken: t.Intersect([IdempotenceTokenSchema, t.Unknown()]),
  },
  { title: 'StartDataIngestionJobRequest' },
)

export const StartInferenceSchedulerResponseSchema = t.Object({
  ModelArn: t.Optional(t.Intersect([ModelArnSchema, t.Unknown()])),
  ModelName: t.Optional(t.Intersect([ModelNameSchema, t.Unknown()])),
  InferenceSchedulerName: t.Optional(t.Intersect([InferenceSchedulerNameSchema, t.Unknown()])),
  InferenceSchedulerArn: t.Optional(t.Intersect([InferenceSchedulerArnSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([InferenceSchedulerStatusSchema, t.Unknown()])),
})

export const StartInferenceSchedulerRequestSchema = t.Object(
  { InferenceSchedulerName: t.Intersect([InferenceSchedulerIdentifierSchema, t.Unknown()]) },
  { title: 'StartInferenceSchedulerRequest' },
)

export const StopInferenceSchedulerResponseSchema = t.Object({
  ModelArn: t.Optional(t.Intersect([ModelArnSchema, t.Unknown()])),
  ModelName: t.Optional(t.Intersect([ModelNameSchema, t.Unknown()])),
  InferenceSchedulerName: t.Optional(t.Intersect([InferenceSchedulerNameSchema, t.Unknown()])),
  InferenceSchedulerArn: t.Optional(t.Intersect([InferenceSchedulerArnSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([InferenceSchedulerStatusSchema, t.Unknown()])),
})

export const StopInferenceSchedulerRequestSchema = t.Object(
  { InferenceSchedulerName: t.Intersect([InferenceSchedulerIdentifierSchema, t.Unknown()]) },
  { title: 'StopInferenceSchedulerRequest' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([AmazonResourceArnSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceResponseSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 200 })

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([AmazonResourceArnSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateInferenceSchedulerRequestSchema = t.Object(
  {
    InferenceSchedulerName: t.Intersect([InferenceSchedulerIdentifierSchema, t.Unknown()]),
    DataDelayOffsetInMinutes: t.Optional(
      t.Intersect([DataDelayOffsetInMinutesSchema, t.Unknown()]),
    ),
    DataUploadFrequency: t.Optional(t.Intersect([DataUploadFrequencySchema, t.Unknown()])),
    DataInputConfiguration: t.Optional(
      t.Intersect([InferenceInputConfigurationSchema, t.Unknown()]),
    ),
    DataOutputConfiguration: t.Optional(
      t.Intersect([InferenceOutputConfigurationSchema, t.Unknown()]),
    ),
    RoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
  },
  { title: 'UpdateInferenceSchedulerRequest' },
)

export const UpdateLabelGroupRequestSchema = t.Object(
  {
    LabelGroupName: t.Intersect([LabelGroupNameSchema, t.Unknown()]),
    FaultCodes: t.Optional(t.Intersect([FaultCodesSchema, t.Unknown()])),
  },
  { title: 'UpdateLabelGroupRequest' },
)
