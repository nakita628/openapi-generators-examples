import { t } from 'elysia'

export const AddApplicationCloudWatchLoggingOptionResponseSchema = t.Object({})

export const ApplicationNameSchema = t.String({
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 128,
})

export const ApplicationVersionIdSchema = t.Integer({ minimum: 1, maximum: 999999999 })

export const LogStreamARNSchema = t.String({ pattern: 'arn:.*', minLength: 1, maxLength: 2048 })

export const RoleARNSchema = t.String({
  pattern: 'arn:aws:iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+',
  minLength: 1,
  maxLength: 2048,
})

export const CloudWatchLoggingOptionSchema = t.Object(
  {
    LogStreamARN: t.Intersect([LogStreamARNSchema, t.Unknown()]),
    RoleARN: t.Intersect([RoleARNSchema, t.Unknown()]),
  },
  {
    description:
      'Provides a description of CloudWatch logging options, including the log stream Amazon Resource Name (ARN) and the role ARN.',
  },
)

export const AddApplicationCloudWatchLoggingOptionRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    CurrentApplicationVersionId: t.Intersect([ApplicationVersionIdSchema, t.Unknown()]),
    CloudWatchLoggingOption: t.Intersect([CloudWatchLoggingOptionSchema, t.Unknown()]),
  },
  { title: 'AddApplicationCloudWatchLoggingOptionRequest' },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ResourceInUseExceptionSchema = t.Unknown()

export const InvalidArgumentExceptionSchema = t.Unknown()

export const ConcurrentModificationExceptionSchema = t.Unknown()

export const UnsupportedOperationExceptionSchema = t.Unknown()

export const AddApplicationInputResponseSchema = t.Object({}, { description: '<p/>' })

export const InAppStreamNameSchema = t.String({ minLength: 1, maxLength: 32 })

export const ResourceARNSchema = t.String({ pattern: 'arn:.*', minLength: 1, maxLength: 2048 })

export const InputLambdaProcessorSchema = t.Object(
  {
    ResourceARN: t.Intersect([ResourceARNSchema, t.Unknown()]),
    RoleARN: t.Intersect([RoleARNSchema, t.Unknown()]),
  },
  {
    description:
      'An object that contains the Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a> function that is used to preprocess records in the stream, and the ARN of the IAM role that is used to access the AWS Lambda function. ',
  },
)

export const InputProcessingConfigurationSchema = t.Object(
  { InputLambdaProcessor: t.Intersect([InputLambdaProcessorSchema, t.Unknown()]) },
  {
    description:
      'Provides a description of a processor that is used to preprocess the records in the stream before being processed by your application code. Currently, the only input processor available is <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a>.',
  },
)

export const KinesisStreamsInputSchema = t.Object(
  {
    ResourceARN: t.Intersect([ResourceARNSchema, t.Unknown()]),
    RoleARN: t.Intersect([RoleARNSchema, t.Unknown()]),
  },
  {
    description:
      " Identifies an Amazon Kinesis stream as the streaming source. You provide the stream's Amazon Resource Name (ARN) and an IAM role ARN that enables Amazon Kinesis Analytics to access the stream on your behalf.",
  },
)

export const KinesisFirehoseInputSchema = t.Object(
  {
    ResourceARN: t.Intersect([ResourceARNSchema, t.Unknown()]),
    RoleARN: t.Intersect([RoleARNSchema, t.Unknown()]),
  },
  {
    description:
      " Identifies an Amazon Kinesis Firehose delivery stream as the streaming source. You provide the delivery stream's Amazon Resource Name (ARN) and an IAM role ARN that enables Amazon Kinesis Analytics to access the stream on your behalf.",
  },
)

export const InputParallelismCountSchema = t.Integer({ minimum: 1, maximum: 64 })

export const InputParallelismSchema = t.Object(
  { Count: t.Optional(t.Intersect([InputParallelismCountSchema, t.Unknown()])) },
  {
    description:
      'Describes the number of in-application streams to create for a given streaming source. For information about parallelism, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-input.html">Configuring Application Input</a>. ',
  },
)

export const RecordFormatTypeSchema = t.UnionEnum(['JSON', 'CSV'], { default: undefined })

export const RecordRowPathSchema = t.String({ minLength: 1 })

export const JSONMappingParametersSchema = t.Object(
  { RecordRowPath: t.Intersect([RecordRowPathSchema, t.Unknown()]) },
  {
    description:
      'Provides additional mapping information when JSON is the record format on the streaming source.',
  },
)

export const RecordRowDelimiterSchema = t.String({ minLength: 1 })

export const RecordColumnDelimiterSchema = t.String({ minLength: 1 })

export const CSVMappingParametersSchema = t.Object(
  {
    RecordRowDelimiter: t.Intersect([RecordRowDelimiterSchema, t.Unknown()]),
    RecordColumnDelimiter: t.Intersect([RecordColumnDelimiterSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Provides additional mapping information when the record format uses delimiters, such as CSV. For example, the following sample records use CSV format, where the records use the <i>\'\\n\'</i> as the row delimiter and a comma (",") as the column delimiter: </p> <p> <code>"name1", "address1"</code> </p> <p> <code>"name2", "address2"</code> </p>',
  },
)

export const MappingParametersSchema = t.Object(
  {
    JSONMappingParameters: t.Optional(t.Intersect([JSONMappingParametersSchema, t.Unknown()])),
    CSVMappingParameters: t.Optional(t.Intersect([CSVMappingParametersSchema, t.Unknown()])),
  },
  {
    description:
      'When configuring application input at the time of creating or updating an application, provides additional mapping information specific to the record format (such as JSON, CSV, or record fields delimited by some delimiter) on the streaming source.',
  },
)

export const RecordFormatSchema = t.Object(
  {
    RecordFormatType: t.Intersect([RecordFormatTypeSchema, t.Unknown()]),
    MappingParameters: t.Optional(t.Intersect([MappingParametersSchema, t.Unknown()])),
  },
  {
    description:
      ' Describes the record format and relevant mapping information that should be applied to schematize the records on the stream. ',
  },
)

export const RecordEncodingSchema = t.String({ pattern: 'UTF-8' })

export const RecordColumnNameSchema = t.String()

export const RecordColumnMappingSchema = t.String()

export const RecordColumnSqlTypeSchema = t.String({ minLength: 1 })

export const RecordColumnSchema = t.Object(
  {
    Name: t.Intersect([RecordColumnNameSchema, t.Unknown()]),
    Mapping: t.Optional(t.Intersect([RecordColumnMappingSchema, t.Unknown()])),
    SqlType: t.Intersect([RecordColumnSqlTypeSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Describes the mapping of each data element in the streaming source to the corresponding column in the in-application stream.</p> <p>Also used to describe the format of the reference data source.</p>',
  },
)

export const RecordColumnsSchema = t.Array(RecordColumnSchema, { minItems: 1, maxItems: 1000 })

export const SourceSchemaSchema = t.Object(
  {
    RecordFormat: t.Intersect([RecordFormatSchema, t.Unknown()]),
    RecordEncoding: t.Optional(t.Intersect([RecordEncodingSchema, t.Unknown()])),
    RecordColumns: t.Intersect([RecordColumnsSchema, t.Unknown()]),
  },
  {
    description:
      'Describes the format of the data in the streaming source, and how each data element maps to corresponding columns created in the in-application stream.',
  },
)

export const InputSchema = t.Object(
  {
    NamePrefix: t.Intersect([InAppStreamNameSchema, t.Unknown()]),
    InputProcessingConfiguration: t.Optional(
      t.Intersect([InputProcessingConfigurationSchema, t.Unknown()]),
    ),
    KinesisStreamsInput: t.Optional(t.Intersect([KinesisStreamsInputSchema, t.Unknown()])),
    KinesisFirehoseInput: t.Optional(t.Intersect([KinesisFirehoseInputSchema, t.Unknown()])),
    InputParallelism: t.Optional(t.Intersect([InputParallelismSchema, t.Unknown()])),
    InputSchema: t.Intersect([SourceSchemaSchema, t.Unknown()]),
  },
  {
    description:
      'When you configure the application input, you specify the streaming source, the in-application stream name that is created, and the mapping between the two. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-input.html">Configuring Application Input</a>. ',
  },
)

export const AddApplicationInputRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    CurrentApplicationVersionId: t.Intersect([ApplicationVersionIdSchema, t.Unknown()]),
    Input: t.Intersect([InputSchema, t.Unknown()]),
  },
  { title: 'AddApplicationInputRequest', description: '<p/>' },
)

export const CodeValidationExceptionSchema = t.Unknown()

export const AddApplicationInputProcessingConfigurationResponseSchema = t.Object({})

export const IdSchema = t.String({ pattern: '[a-zA-Z0-9_.-]+', minLength: 1, maxLength: 50 })

export const AddApplicationInputProcessingConfigurationRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    CurrentApplicationVersionId: t.Intersect([ApplicationVersionIdSchema, t.Unknown()]),
    InputId: t.Intersect([IdSchema, t.Unknown()]),
    InputProcessingConfiguration: t.Intersect([InputProcessingConfigurationSchema, t.Unknown()]),
  },
  { title: 'AddApplicationInputProcessingConfigurationRequest' },
)

export const AddApplicationOutputResponseSchema = t.Object({}, { description: '<p/>' })

export const KinesisStreamsOutputSchema = t.Object(
  {
    ResourceARN: t.Intersect([ResourceARNSchema, t.Unknown()]),
    RoleARN: t.Intersect([RoleARNSchema, t.Unknown()]),
  },
  {
    description:
      'When configuring application output, identifies an Amazon Kinesis stream as the destination. You provide the stream Amazon Resource Name (ARN) and also an IAM role ARN that Amazon Kinesis Analytics can use to write to the stream on your behalf.',
  },
)

export const KinesisFirehoseOutputSchema = t.Object(
  {
    ResourceARN: t.Intersect([ResourceARNSchema, t.Unknown()]),
    RoleARN: t.Intersect([RoleARNSchema, t.Unknown()]),
  },
  {
    description:
      'When configuring application output, identifies an Amazon Kinesis Firehose delivery stream as the destination. You provide the stream Amazon Resource Name (ARN) and an IAM role that enables Amazon Kinesis Analytics to write to the stream on your behalf.',
  },
)

export const LambdaOutputSchema = t.Object(
  {
    ResourceARN: t.Intersect([ResourceARNSchema, t.Unknown()]),
    RoleARN: t.Intersect([RoleARNSchema, t.Unknown()]),
  },
  {
    description:
      'When configuring application output, identifies an AWS Lambda function as the destination. You provide the function Amazon Resource Name (ARN) and also an IAM role ARN that Amazon Kinesis Analytics can use to write to the function on your behalf. ',
  },
)

export const DestinationSchemaSchema = t.Object(
  { RecordFormatType: t.Intersect([RecordFormatTypeSchema, t.Unknown()]) },
  {
    description:
      'Describes the data format when records are written to the destination. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-output.html">Configuring Application Output</a>. ',
  },
)

export const OutputSchema = t.Object(
  {
    Name: t.Intersect([InAppStreamNameSchema, t.Unknown()]),
    KinesisStreamsOutput: t.Optional(t.Intersect([KinesisStreamsOutputSchema, t.Unknown()])),
    KinesisFirehoseOutput: t.Optional(t.Intersect([KinesisFirehoseOutputSchema, t.Unknown()])),
    LambdaOutput: t.Optional(t.Intersect([LambdaOutputSchema, t.Unknown()])),
    DestinationSchema: t.Intersect([DestinationSchemaSchema, t.Unknown()]),
  },
  {
    description:
      '<p> Describes application output configuration in which you identify an in-application stream and a destination where you want the in-application stream data to be written. The destination can be an Amazon Kinesis stream or an Amazon Kinesis Firehose delivery stream. </p> <p/> <p>For limits on how many destinations an application can write and other limitations, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/limits.html">Limits</a>. </p>',
  },
)

export const AddApplicationOutputRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    CurrentApplicationVersionId: t.Intersect([ApplicationVersionIdSchema, t.Unknown()]),
    Output: t.Intersect([OutputSchema, t.Unknown()]),
  },
  { title: 'AddApplicationOutputRequest', description: '<p/>' },
)

export const AddApplicationReferenceDataSourceResponseSchema = t.Object({}, { description: '<p/>' })

export const InAppTableNameSchema = t.String({ minLength: 1, maxLength: 32 })

export const BucketARNSchema = t.String({ pattern: 'arn:.*', minLength: 1, maxLength: 2048 })

export const FileKeySchema = t.String({ minLength: 1, maxLength: 1024 })

export const S3ReferenceDataSourceSchema = t.Object(
  {
    BucketARN: t.Intersect([BucketARNSchema, t.Unknown()]),
    FileKey: t.Intersect([FileKeySchema, t.Unknown()]),
    ReferenceRoleARN: t.Intersect([RoleARNSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Identifies the S3 bucket and object that contains the reference data. Also identifies the IAM role Amazon Kinesis Analytics can assume to read this object on your behalf.</p> <p>An Amazon Kinesis Analytics application loads reference data only once. If the data changes, you call the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_UpdateApplication.html">UpdateApplication</a> operation to trigger reloading of data into your application.</p>',
  },
)

export const ReferenceDataSourceSchema = t.Object(
  {
    TableName: t.Intersect([InAppTableNameSchema, t.Unknown()]),
    S3ReferenceDataSource: t.Optional(t.Intersect([S3ReferenceDataSourceSchema, t.Unknown()])),
    ReferenceSchema: t.Intersect([SourceSchemaSchema, t.Unknown()]),
  },
  {
    description:
      'Describes the reference data source by providing the source information (S3 bucket name and object key name), the resulting in-application table name that is created, and the necessary schema to map the data elements in the Amazon S3 object to the in-application table.',
  },
)

export const AddApplicationReferenceDataSourceRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    CurrentApplicationVersionId: t.Intersect([ApplicationVersionIdSchema, t.Unknown()]),
    ReferenceDataSource: t.Intersect([ReferenceDataSourceSchema, t.Unknown()]),
  },
  { title: 'AddApplicationReferenceDataSourceRequest', description: '<p/>' },
)

export const ApplicationStatusSchema = t.UnionEnum(
  ['DELETING', 'STARTING', 'STOPPING', 'READY', 'RUNNING', 'UPDATING'],
  { default: undefined },
)

export const ApplicationSummarySchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    ApplicationARN: t.Intersect([ResourceARNSchema, t.Unknown()]),
    ApplicationStatus: t.Intersect([ApplicationStatusSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see <a href="/kinesisanalytics/latest/apiv2/Welcome.html">Amazon Kinesis Data Analytics API V2 Documentation</a>.</p> </note> <p>Provides application summary information, including the application Amazon Resource Name (ARN), name, and status.</p>',
  },
)

export const CreateApplicationResponseSchema = t.Object(
  { ApplicationSummary: t.Intersect([ApplicationSummarySchema, t.Unknown()]) },
  { description: 'TBD' },
)

export const ApplicationDescriptionSchema = t.String({ minLength: 0, maxLength: 1024 })

export const InputsSchema = t.Array(InputSchema)

export const OutputsSchema = t.Array(OutputSchema)

export const CloudWatchLoggingOptionsSchema = t.Array(CloudWatchLoggingOptionSchema)

export const ApplicationCodeSchema = t.String({ minLength: 0, maxLength: 102400 })

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  {
    description:
      'A key-value pair (the value is optional) that you can define and assign to AWS resources. If you specify a tag that already exists, the tag value is replaced with the value that you specify in the request. Note that the maximum number of application tags includes system tags. The maximum number of user-defined application tags is 50. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-tagging.html">Using Tagging</a>.',
  },
)

export const TagsSchema = t.Array(TagSchema, { minItems: 1, maxItems: 200 })

export const CreateApplicationRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    ApplicationDescription: t.Optional(t.Intersect([ApplicationDescriptionSchema, t.Unknown()])),
    Inputs: t.Optional(t.Intersect([InputsSchema, t.Unknown()])),
    Outputs: t.Optional(t.Intersect([OutputsSchema, t.Unknown()])),
    CloudWatchLoggingOptions: t.Optional(
      t.Intersect([CloudWatchLoggingOptionsSchema, t.Unknown()]),
    ),
    ApplicationCode: t.Optional(t.Intersect([ApplicationCodeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateApplicationRequest', description: 'TBD' },
)

export const LimitExceededExceptionSchema = t.Unknown()

export const TooManyTagsExceptionSchema = t.Unknown()

export const DeleteApplicationResponseSchema = t.Object({}, { description: '<p/>' })

export const TimestampSchema = t.Date()

export const DeleteApplicationRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    CreateTimestamp: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { title: 'DeleteApplicationRequest', description: '<p/>' },
)

export const DeleteApplicationCloudWatchLoggingOptionResponseSchema = t.Object({})

export const DeleteApplicationCloudWatchLoggingOptionRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    CurrentApplicationVersionId: t.Intersect([ApplicationVersionIdSchema, t.Unknown()]),
    CloudWatchLoggingOptionId: t.Intersect([IdSchema, t.Unknown()]),
  },
  { title: 'DeleteApplicationCloudWatchLoggingOptionRequest' },
)

export const DeleteApplicationInputProcessingConfigurationResponseSchema = t.Object({})

export const DeleteApplicationInputProcessingConfigurationRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    CurrentApplicationVersionId: t.Intersect([ApplicationVersionIdSchema, t.Unknown()]),
    InputId: t.Intersect([IdSchema, t.Unknown()]),
  },
  { title: 'DeleteApplicationInputProcessingConfigurationRequest' },
)

export const DeleteApplicationOutputResponseSchema = t.Object({}, { description: '<p/>' })

export const DeleteApplicationOutputRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    CurrentApplicationVersionId: t.Intersect([ApplicationVersionIdSchema, t.Unknown()]),
    OutputId: t.Intersect([IdSchema, t.Unknown()]),
  },
  { title: 'DeleteApplicationOutputRequest', description: '<p/>' },
)

export const DeleteApplicationReferenceDataSourceResponseSchema = t.Object({})

export const DeleteApplicationReferenceDataSourceRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    CurrentApplicationVersionId: t.Intersect([ApplicationVersionIdSchema, t.Unknown()]),
    ReferenceId: t.Intersect([IdSchema, t.Unknown()]),
  },
  { title: 'DeleteApplicationReferenceDataSourceRequest' },
)

export const InAppStreamNamesSchema = t.Array(InAppStreamNameSchema)

export const InputLambdaProcessorDescriptionSchema = t.Object(
  {
    ResourceARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
  },
  {
    description:
      'An object that contains the Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a> function that is used to preprocess records in the stream, and the ARN of the IAM role that is used to access the AWS Lambda expression.',
  },
)

export const InputProcessingConfigurationDescriptionSchema = t.Object(
  {
    InputLambdaProcessorDescription: t.Optional(
      t.Intersect([InputLambdaProcessorDescriptionSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Provides configuration information about an input processor. Currently, the only input processor available is <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a>.',
  },
)

export const KinesisStreamsInputDescriptionSchema = t.Object(
  {
    ResourceARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
  },
  {
    description:
      ' Describes the Amazon Kinesis stream that is configured as the streaming source in the application input configuration. ',
  },
)

export const KinesisFirehoseInputDescriptionSchema = t.Object(
  {
    ResourceARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
  },
  {
    description:
      ' Describes the Amazon Kinesis Firehose delivery stream that is configured as the streaming source in the application input configuration. ',
  },
)

export const InputStartingPositionSchema = t.UnionEnum(
  ['NOW', 'TRIM_HORIZON', 'LAST_STOPPED_POINT'],
  { default: undefined },
)

export const InputStartingPositionConfigurationSchema = t.Object(
  { InputStartingPosition: t.Optional(t.Intersect([InputStartingPositionSchema, t.Unknown()])) },
  { description: 'Describes the point at which the application reads from the streaming source.' },
)

export const InputDescriptionSchema = t.Object(
  {
    InputId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    NamePrefix: t.Optional(t.Intersect([InAppStreamNameSchema, t.Unknown()])),
    InAppStreamNames: t.Optional(t.Intersect([InAppStreamNamesSchema, t.Unknown()])),
    InputProcessingConfigurationDescription: t.Optional(
      t.Intersect([InputProcessingConfigurationDescriptionSchema, t.Unknown()]),
    ),
    KinesisStreamsInputDescription: t.Optional(
      t.Intersect([KinesisStreamsInputDescriptionSchema, t.Unknown()]),
    ),
    KinesisFirehoseInputDescription: t.Optional(
      t.Intersect([KinesisFirehoseInputDescriptionSchema, t.Unknown()]),
    ),
    InputSchema: t.Optional(t.Intersect([SourceSchemaSchema, t.Unknown()])),
    InputParallelism: t.Optional(t.Intersect([InputParallelismSchema, t.Unknown()])),
    InputStartingPositionConfiguration: t.Optional(
      t.Intersect([InputStartingPositionConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Describes the application input configuration. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-input.html">Configuring Application Input</a>. ',
  },
)

export const InputDescriptionsSchema = t.Array(InputDescriptionSchema)

export const KinesisStreamsOutputDescriptionSchema = t.Object(
  {
    ResourceARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
  },
  {
    description:
      ' For an application output, describes the Amazon Kinesis stream configured as its destination. ',
  },
)

export const KinesisFirehoseOutputDescriptionSchema = t.Object(
  {
    ResourceARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
  },
  {
    description:
      ' For an application output, describes the Amazon Kinesis Firehose delivery stream configured as its destination. ',
  },
)

export const LambdaOutputDescriptionSchema = t.Object(
  {
    ResourceARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
  },
  {
    description:
      'For an application output, describes the AWS Lambda function configured as its destination. ',
  },
)

export const OutputDescriptionSchema = t.Object(
  {
    OutputId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([InAppStreamNameSchema, t.Unknown()])),
    KinesisStreamsOutputDescription: t.Optional(
      t.Intersect([KinesisStreamsOutputDescriptionSchema, t.Unknown()]),
    ),
    KinesisFirehoseOutputDescription: t.Optional(
      t.Intersect([KinesisFirehoseOutputDescriptionSchema, t.Unknown()]),
    ),
    LambdaOutputDescription: t.Optional(t.Intersect([LambdaOutputDescriptionSchema, t.Unknown()])),
    DestinationSchema: t.Optional(t.Intersect([DestinationSchemaSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the application output configuration, which includes the in-application stream name and the destination where the stream data is written. The destination can be an Amazon Kinesis stream or an Amazon Kinesis Firehose delivery stream. ',
  },
)

export const OutputDescriptionsSchema = t.Array(OutputDescriptionSchema)

export const S3ReferenceDataSourceDescriptionSchema = t.Object(
  {
    BucketARN: t.Intersect([BucketARNSchema, t.Unknown()]),
    FileKey: t.Intersect([FileKeySchema, t.Unknown()]),
    ReferenceRoleARN: t.Intersect([RoleARNSchema, t.Unknown()]),
  },
  { description: 'Provides the bucket name and object key name that stores the reference data.' },
)

export const ReferenceDataSourceDescriptionSchema = t.Object(
  {
    ReferenceId: t.Intersect([IdSchema, t.Unknown()]),
    TableName: t.Intersect([InAppTableNameSchema, t.Unknown()]),
    S3ReferenceDataSourceDescription: t.Intersect([
      S3ReferenceDataSourceDescriptionSchema,
      t.Unknown(),
    ]),
    ReferenceSchema: t.Optional(t.Intersect([SourceSchemaSchema, t.Unknown()])),
  },
  { description: 'Describes the reference data source configured for an application.' },
)

export const ReferenceDataSourceDescriptionsSchema = t.Array(ReferenceDataSourceDescriptionSchema)

export const CloudWatchLoggingOptionDescriptionSchema = t.Object(
  {
    CloudWatchLoggingOptionId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    LogStreamARN: t.Intersect([LogStreamARNSchema, t.Unknown()]),
    RoleARN: t.Intersect([RoleARNSchema, t.Unknown()]),
  },
  { description: 'Description of the CloudWatch logging option.' },
)

export const CloudWatchLoggingOptionDescriptionsSchema = t.Array(
  CloudWatchLoggingOptionDescriptionSchema,
)

export const ApplicationDetailSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    ApplicationDescription: t.Optional(t.Intersect([ApplicationDescriptionSchema, t.Unknown()])),
    ApplicationARN: t.Intersect([ResourceARNSchema, t.Unknown()]),
    ApplicationStatus: t.Intersect([ApplicationStatusSchema, t.Unknown()]),
    CreateTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdateTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    InputDescriptions: t.Optional(t.Intersect([InputDescriptionsSchema, t.Unknown()])),
    OutputDescriptions: t.Optional(t.Intersect([OutputDescriptionsSchema, t.Unknown()])),
    ReferenceDataSourceDescriptions: t.Optional(
      t.Intersect([ReferenceDataSourceDescriptionsSchema, t.Unknown()]),
    ),
    CloudWatchLoggingOptionDescriptions: t.Optional(
      t.Intersect([CloudWatchLoggingOptionDescriptionsSchema, t.Unknown()]),
    ),
    ApplicationCode: t.Optional(t.Intersect([ApplicationCodeSchema, t.Unknown()])),
    ApplicationVersionId: t.Intersect([ApplicationVersionIdSchema, t.Unknown()]),
  },
  {
    description:
      '<note> <p>This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see <a href="/kinesisanalytics/latest/apiv2/Welcome.html">Amazon Kinesis Data Analytics API V2 Documentation</a>.</p> </note> <p>Provides a description of the application, including the application Amazon Resource Name (ARN), status, latest version, and input and output configuration.</p>',
  },
)

export const DescribeApplicationResponseSchema = t.Object(
  { ApplicationDetail: t.Intersect([ApplicationDetailSchema, t.Unknown()]) },
  { description: '<p/>' },
)

export const DescribeApplicationRequestSchema = t.Object(
  { ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]) },
  { title: 'DescribeApplicationRequest', description: '<p/>' },
)

export const ParsedInputRecordFieldSchema = t.String()

export const ParsedInputRecordSchema = t.Array(ParsedInputRecordFieldSchema)

export const ParsedInputRecordsSchema = t.Array(ParsedInputRecordSchema)

export const ProcessedInputRecordSchema = t.String()

export const ProcessedInputRecordsSchema = t.Array(ProcessedInputRecordSchema)

export const RawInputRecordSchema = t.String()

export const RawInputRecordsSchema = t.Array(RawInputRecordSchema)

export const DiscoverInputSchemaResponseSchema = t.Object(
  {
    InputSchema: t.Optional(t.Intersect([SourceSchemaSchema, t.Unknown()])),
    ParsedInputRecords: t.Optional(t.Intersect([ParsedInputRecordsSchema, t.Unknown()])),
    ProcessedInputRecords: t.Optional(t.Intersect([ProcessedInputRecordsSchema, t.Unknown()])),
    RawInputRecords: t.Optional(t.Intersect([RawInputRecordsSchema, t.Unknown()])),
  },
  { description: '<p/>' },
)

export const S3ConfigurationSchema = t.Object(
  {
    RoleARN: t.Intersect([RoleARNSchema, t.Unknown()]),
    BucketARN: t.Intersect([BucketARNSchema, t.Unknown()]),
    FileKey: t.Intersect([FileKeySchema, t.Unknown()]),
  },
  {
    description:
      'Provides a description of an Amazon S3 data source, including the Amazon Resource Name (ARN) of the S3 bucket, the ARN of the IAM role that is used to access the bucket, and the name of the Amazon S3 object that contains the data.',
  },
)

export const DiscoverInputSchemaRequestSchema = t.Object(
  {
    ResourceARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
    InputStartingPositionConfiguration: t.Optional(
      t.Intersect([InputStartingPositionConfigurationSchema, t.Unknown()]),
    ),
    S3Configuration: t.Optional(t.Intersect([S3ConfigurationSchema, t.Unknown()])),
    InputProcessingConfiguration: t.Optional(
      t.Intersect([InputProcessingConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'DiscoverInputSchemaRequest' },
)

export const UnableToDetectSchemaExceptionSchema = t.Unknown()

export const ResourceProvisionedThroughputExceededExceptionSchema = t.Unknown()

export const ServiceUnavailableExceptionSchema = t.Unknown()

export const ApplicationSummariesSchema = t.Array(ApplicationSummarySchema)

export const BooleanObjectSchema = t.Boolean()

export const ListApplicationsResponseSchema = t.Object(
  {
    ApplicationSummaries: t.Intersect([ApplicationSummariesSchema, t.Unknown()]),
    HasMoreApplications: t.Intersect([BooleanObjectSchema, t.Unknown()]),
  },
  { description: '<p/>' },
)

export const ListApplicationsInputLimitSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListApplicationsRequestSchema = t.Object(
  {
    Limit: t.Optional(t.Intersect([ListApplicationsInputLimitSchema, t.Unknown()])),
    ExclusiveStartApplicationName: t.Optional(t.Intersect([ApplicationNameSchema, t.Unknown()])),
  },
  { title: 'ListApplicationsRequest', description: '<p/>' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const KinesisAnalyticsARNSchema = t.String({
  pattern:
    'arn:aws:kinesisanalytics:[a-z]\\{2\\}-[a-z]\\+-\\d\\{1\\}\\+:\\d\\{12\\}\\+:application/[a-zA-Z0-9_.-]\\{1,128\\}',
  minLength: 1,
  maxLength: 2048,
})

export const ListTagsForResourceRequestSchema = t.Object(
  { ResourceARN: t.Intersect([KinesisAnalyticsARNSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const StartApplicationResponseSchema = t.Object({}, { description: '<p/>' })

export const InputConfigurationSchema = t.Object(
  {
    Id: t.Intersect([IdSchema, t.Unknown()]),
    InputStartingPositionConfiguration: t.Intersect([
      InputStartingPositionConfigurationSchema,
      t.Unknown(),
    ]),
  },
  {
    description:
      'When you start your application, you provide this configuration, which identifies the input source and the point in the input source at which you want the application to start processing records.',
  },
)

export const InputConfigurationsSchema = t.Array(InputConfigurationSchema)

export const StartApplicationRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    InputConfigurations: t.Intersect([InputConfigurationsSchema, t.Unknown()]),
  },
  { title: 'StartApplicationRequest', description: '<p/>' },
)

export const InvalidApplicationConfigurationExceptionSchema = t.Unknown()

export const StopApplicationResponseSchema = t.Object({}, { description: '<p/>' })

export const StopApplicationRequestSchema = t.Object(
  { ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]) },
  { title: 'StopApplicationRequest', description: '<p/>' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([KinesisAnalyticsARNSchema, t.Unknown()]),
    Tags: t.Intersect([TagsSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceResponseSchema = t.Object({})

export const TagKeysSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 200 })

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceARN: t.Intersect([KinesisAnalyticsARNSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeysSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateApplicationResponseSchema = t.Object({})

export const InputLambdaProcessorUpdateSchema = t.Object(
  {
    ResourceARNUpdate: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    RoleARNUpdate: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
  },
  {
    description:
      'Represents an update to the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputLambdaProcessor.html">InputLambdaProcessor</a> that is used to preprocess the records in the stream.',
  },
)

export const InputProcessingConfigurationUpdateSchema = t.Object(
  { InputLambdaProcessorUpdate: t.Intersect([InputLambdaProcessorUpdateSchema, t.Unknown()]) },
  {
    description:
      'Describes updates to an <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputProcessingConfiguration.html">InputProcessingConfiguration</a>. ',
  },
)

export const KinesisStreamsInputUpdateSchema = t.Object(
  {
    ResourceARNUpdate: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    RoleARNUpdate: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
  },
  {
    description:
      'When updating application input configuration, provides information about an Amazon Kinesis stream as the streaming source.',
  },
)

export const KinesisFirehoseInputUpdateSchema = t.Object(
  {
    ResourceARNUpdate: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    RoleARNUpdate: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
  },
  {
    description:
      'When updating application input configuration, provides information about an Amazon Kinesis Firehose delivery stream as the streaming source.',
  },
)

export const InputSchemaUpdateSchema = t.Object(
  {
    RecordFormatUpdate: t.Optional(t.Intersect([RecordFormatSchema, t.Unknown()])),
    RecordEncodingUpdate: t.Optional(t.Intersect([RecordEncodingSchema, t.Unknown()])),
    RecordColumnUpdates: t.Optional(t.Intersect([RecordColumnsSchema, t.Unknown()])),
  },
  { description: "Describes updates for the application's input schema." },
)

export const InputParallelismUpdateSchema = t.Object(
  { CountUpdate: t.Optional(t.Intersect([InputParallelismCountSchema, t.Unknown()])) },
  { description: 'Provides updates to the parallelism count.' },
)

export const InputUpdateSchema = t.Object(
  {
    InputId: t.Intersect([IdSchema, t.Unknown()]),
    NamePrefixUpdate: t.Optional(t.Intersect([InAppStreamNameSchema, t.Unknown()])),
    InputProcessingConfigurationUpdate: t.Optional(
      t.Intersect([InputProcessingConfigurationUpdateSchema, t.Unknown()]),
    ),
    KinesisStreamsInputUpdate: t.Optional(
      t.Intersect([KinesisStreamsInputUpdateSchema, t.Unknown()]),
    ),
    KinesisFirehoseInputUpdate: t.Optional(
      t.Intersect([KinesisFirehoseInputUpdateSchema, t.Unknown()]),
    ),
    InputSchemaUpdate: t.Optional(t.Intersect([InputSchemaUpdateSchema, t.Unknown()])),
    InputParallelismUpdate: t.Optional(t.Intersect([InputParallelismUpdateSchema, t.Unknown()])),
  },
  {
    description:
      'Describes updates to a specific input configuration (identified by the <code>InputId</code> of an application). ',
  },
)

export const InputUpdatesSchema = t.Array(InputUpdateSchema)

export const KinesisStreamsOutputUpdateSchema = t.Object(
  {
    ResourceARNUpdate: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    RoleARNUpdate: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
  },
  {
    description:
      ' When updating an output configuration using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_UpdateApplication.html">UpdateApplication</a> operation, provides information about an Amazon Kinesis stream configured as the destination. ',
  },
)

export const KinesisFirehoseOutputUpdateSchema = t.Object(
  {
    ResourceARNUpdate: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    RoleARNUpdate: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
  },
  {
    description:
      ' When updating an output configuration using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_UpdateApplication.html">UpdateApplication</a> operation, provides information about an Amazon Kinesis Firehose delivery stream configured as the destination. ',
  },
)

export const LambdaOutputUpdateSchema = t.Object(
  {
    ResourceARNUpdate: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    RoleARNUpdate: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
  },
  {
    description:
      'When updating an output configuration using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_UpdateApplication.html">UpdateApplication</a> operation, provides information about an AWS Lambda function configured as the destination.',
  },
)

export const OutputUpdateSchema = t.Object(
  {
    OutputId: t.Intersect([IdSchema, t.Unknown()]),
    NameUpdate: t.Optional(t.Intersect([InAppStreamNameSchema, t.Unknown()])),
    KinesisStreamsOutputUpdate: t.Optional(
      t.Intersect([KinesisStreamsOutputUpdateSchema, t.Unknown()]),
    ),
    KinesisFirehoseOutputUpdate: t.Optional(
      t.Intersect([KinesisFirehoseOutputUpdateSchema, t.Unknown()]),
    ),
    LambdaOutputUpdate: t.Optional(t.Intersect([LambdaOutputUpdateSchema, t.Unknown()])),
    DestinationSchemaUpdate: t.Optional(t.Intersect([DestinationSchemaSchema, t.Unknown()])),
  },
  {
    description:
      ' Describes updates to the output configuration identified by the <code>OutputId</code>. ',
  },
)

export const OutputUpdatesSchema = t.Array(OutputUpdateSchema)

export const S3ReferenceDataSourceUpdateSchema = t.Object(
  {
    BucketARNUpdate: t.Optional(t.Intersect([BucketARNSchema, t.Unknown()])),
    FileKeyUpdate: t.Optional(t.Intersect([FileKeySchema, t.Unknown()])),
    ReferenceRoleARNUpdate: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the S3 bucket name, object key name, and IAM role that Amazon Kinesis Analytics can assume to read the Amazon S3 object on your behalf and populate the in-application reference table.',
  },
)

export const ReferenceDataSourceUpdateSchema = t.Object(
  {
    ReferenceId: t.Intersect([IdSchema, t.Unknown()]),
    TableNameUpdate: t.Optional(t.Intersect([InAppTableNameSchema, t.Unknown()])),
    S3ReferenceDataSourceUpdate: t.Optional(
      t.Intersect([S3ReferenceDataSourceUpdateSchema, t.Unknown()]),
    ),
    ReferenceSchemaUpdate: t.Optional(t.Intersect([SourceSchemaSchema, t.Unknown()])),
  },
  {
    description:
      'When you update a reference data source configuration for an application, this object provides all the updated values (such as the source bucket name and object key name), the in-application table name that is created, and updated mapping information that maps the data in the Amazon S3 object to the in-application reference table that is created.',
  },
)

export const ReferenceDataSourceUpdatesSchema = t.Array(ReferenceDataSourceUpdateSchema)

export const CloudWatchLoggingOptionUpdateSchema = t.Object(
  {
    CloudWatchLoggingOptionId: t.Intersect([IdSchema, t.Unknown()]),
    LogStreamARNUpdate: t.Optional(t.Intersect([LogStreamARNSchema, t.Unknown()])),
    RoleARNUpdate: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
  },
  { description: 'Describes CloudWatch logging option updates.' },
)

export const CloudWatchLoggingOptionUpdatesSchema = t.Array(CloudWatchLoggingOptionUpdateSchema)

export const ApplicationUpdateSchema = t.Object(
  {
    InputUpdates: t.Optional(t.Intersect([InputUpdatesSchema, t.Unknown()])),
    ApplicationCodeUpdate: t.Optional(t.Intersect([ApplicationCodeSchema, t.Unknown()])),
    OutputUpdates: t.Optional(t.Intersect([OutputUpdatesSchema, t.Unknown()])),
    ReferenceDataSourceUpdates: t.Optional(
      t.Intersect([ReferenceDataSourceUpdatesSchema, t.Unknown()]),
    ),
    CloudWatchLoggingOptionUpdates: t.Optional(
      t.Intersect([CloudWatchLoggingOptionUpdatesSchema, t.Unknown()]),
    ),
  },
  {
    description: 'Describes updates to apply to an existing Amazon Kinesis Analytics application.',
  },
)

export const UpdateApplicationRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    CurrentApplicationVersionId: t.Intersect([ApplicationVersionIdSchema, t.Unknown()]),
    ApplicationUpdate: t.Intersect([ApplicationUpdateSchema, t.Unknown()]),
  },
  { title: 'UpdateApplicationRequest' },
)
