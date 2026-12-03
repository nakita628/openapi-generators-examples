import { t } from 'elysia'

export const ResourceARNSchema = t.String({ pattern: 'arn:.*', minLength: 1, maxLength: 2048 })

export const ApplicationVersionIdSchema = t.Integer({ minimum: 1, maximum: 999999999 })

export const IdSchema = t.String({ pattern: '[a-zA-Z0-9_.-]+', minLength: 1, maxLength: 50 })

export const LogStreamARNSchema = t.String({ pattern: 'arn:.*', minLength: 1, maxLength: 2048 })

export const RoleARNSchema = t.String({ pattern: 'arn:.*', minLength: 1, maxLength: 2048 })

export const CloudWatchLoggingOptionDescriptionSchema = t.Object(
  {
    CloudWatchLoggingOptionId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    LogStreamARN: t.Intersect([LogStreamARNSchema, t.Unknown()]),
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
  },
  { description: 'Describes the Amazon CloudWatch logging option.' },
)

export const CloudWatchLoggingOptionDescriptionsSchema = t.Array(
  CloudWatchLoggingOptionDescriptionSchema,
)

export const AddApplicationCloudWatchLoggingOptionResponseSchema = t.Object({
  ApplicationARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
  ApplicationVersionId: t.Optional(t.Intersect([ApplicationVersionIdSchema, t.Unknown()])),
  CloudWatchLoggingOptionDescriptions: t.Optional(
    t.Intersect([CloudWatchLoggingOptionDescriptionsSchema, t.Unknown()]),
  ),
})

export const ApplicationNameSchema = t.String({
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 128,
})

export const CloudWatchLoggingOptionSchema = t.Object(
  { LogStreamARN: t.Intersect([LogStreamARNSchema, t.Unknown()]) },
  {
    description:
      'Provides a description of Amazon CloudWatch logging options, including the log stream Amazon Resource Name (ARN). ',
  },
)

export const ConditionalTokenSchema = t.String({
  pattern: '[a-zA-Z0-9-_+/=]+',
  minLength: 1,
  maxLength: 512,
})

export const AddApplicationCloudWatchLoggingOptionRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    CurrentApplicationVersionId: t.Optional(t.Intersect([ApplicationVersionIdSchema, t.Unknown()])),
    CloudWatchLoggingOption: t.Intersect([CloudWatchLoggingOptionSchema, t.Unknown()]),
    ConditionalToken: t.Optional(t.Intersect([ConditionalTokenSchema, t.Unknown()])),
  },
  { title: 'AddApplicationCloudWatchLoggingOptionRequest' },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ResourceInUseExceptionSchema = t.Unknown()

export const InvalidArgumentExceptionSchema = t.Unknown()

export const ConcurrentModificationExceptionSchema = t.Unknown()

export const InvalidRequestExceptionSchema = t.Unknown()

export const InvalidApplicationConfigurationExceptionSchema = t.Unknown()

export const InAppStreamNameSchema = t.String({
  pattern: '[^-\\s<>&]*',
  minLength: 1,
  maxLength: 32,
})

export const InAppStreamNamesSchema = t.Array(InAppStreamNameSchema)

export const InputLambdaProcessorDescriptionSchema = t.Object(
  {
    ResourceARN: t.Intersect([ResourceARNSchema, t.Unknown()]),
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
  },
  {
    description:
      'For a SQL-based Kinesis Data Analytics application, an object that contains the Amazon Resource Name (ARN) of the Amazon Lambda function that is used to preprocess records in the stream.',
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
      'For a SQL-based Kinesis Data Analytics application, provides the configuration information about an input processor. Currently, the only input processor available is <a href="https://docs.aws.amazon.com/lambda/">Amazon Lambda</a>.',
  },
)

export const KinesisStreamsInputDescriptionSchema = t.Object(
  {
    ResourceARN: t.Intersect([ResourceARNSchema, t.Unknown()]),
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
  },
  {
    description:
      'For a SQL-based Kinesis Data Analytics application, describes the Kinesis data stream that is configured as the streaming source in the application input configuration. ',
  },
)

export const KinesisFirehoseInputDescriptionSchema = t.Object(
  {
    ResourceARN: t.Intersect([ResourceARNSchema, t.Unknown()]),
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the Amazon Kinesis Data Firehose delivery stream that is configured as the streaming source in the application input configuration. ',
  },
)

export const RecordFormatTypeSchema = t.UnionEnum(['JSON', 'CSV'], { default: undefined })

export const RecordRowPathSchema = t.String({
  pattern: '^(?=^\\$)(?=^\\S+$).*$',
  minLength: 1,
  maxLength: 65535,
})

export const JSONMappingParametersSchema = t.Object(
  { RecordRowPath: t.Intersect([RecordRowPathSchema, t.Unknown()]) },
  {
    description:
      'For a SQL-based Kinesis Data Analytics application, provides additional mapping information when JSON is the record format on the streaming source.',
  },
)

export const RecordRowDelimiterSchema = t.String({ minLength: 1, maxLength: 1024 })

export const RecordColumnDelimiterSchema = t.String({ minLength: 1, maxLength: 1024 })

export const CSVMappingParametersSchema = t.Object(
  {
    RecordRowDelimiter: t.Intersect([RecordRowDelimiterSchema, t.Unknown()]),
    RecordColumnDelimiter: t.Intersect([RecordColumnDelimiterSchema, t.Unknown()]),
  },
  {
    description:
      '<p>For a SQL-based Kinesis Data Analytics application, provides additional mapping information when the record format uses delimiters, such as CSV. For example, the following sample records use CSV format, where the records use the <i>\'\\n\'</i> as the row delimiter and a comma (",") as the column delimiter: </p> <p> <code>"name1", "address1"</code> </p> <p> <code>"name2", "address2"</code> </p>',
  },
)

export const MappingParametersSchema = t.Object(
  {
    JSONMappingParameters: t.Optional(t.Intersect([JSONMappingParametersSchema, t.Unknown()])),
    CSVMappingParameters: t.Optional(t.Intersect([CSVMappingParametersSchema, t.Unknown()])),
  },
  {
    description:
      "When you configure a SQL-based Kinesis Data Analytics application's input at the time of creating or updating an application, provides additional mapping information specific to the record format (such as JSON, CSV, or record fields delimited by some delimiter) on the streaming source.",
  },
)

export const RecordFormatSchema = t.Object(
  {
    RecordFormatType: t.Intersect([RecordFormatTypeSchema, t.Unknown()]),
    MappingParameters: t.Optional(t.Intersect([MappingParametersSchema, t.Unknown()])),
  },
  {
    description:
      ' For a SQL-based Kinesis Data Analytics application, describes the record format and relevant mapping information that should be applied to schematize the records on the stream. ',
  },
)

export const RecordEncodingSchema = t.String({ pattern: 'UTF-8', minLength: 5, maxLength: 5 })

export const RecordColumnNameSchema = t.String({
  pattern: '[^-\\s<>&]*',
  minLength: 1,
  maxLength: 256,
})

export const RecordColumnMappingSchema = t.String({ minLength: 0, maxLength: 65535 })

export const RecordColumnSqlTypeSchema = t.String({ minLength: 1, maxLength: 100 })

export const RecordColumnSchema = t.Object(
  {
    Name: t.Intersect([RecordColumnNameSchema, t.Unknown()]),
    Mapping: t.Optional(t.Intersect([RecordColumnMappingSchema, t.Unknown()])),
    SqlType: t.Intersect([RecordColumnSqlTypeSchema, t.Unknown()]),
  },
  {
    description:
      '<p>For a SQL-based Kinesis Data Analytics application, describes the mapping of each data element in the streaming source to the corresponding column in the in-application stream.</p> <p>Also used to describe the format of the reference data source.</p>',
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
      'For a SQL-based Kinesis Data Analytics application, describes the format of the data in the streaming source, and how each data element maps to corresponding columns created in the in-application stream. ',
  },
)

export const InputParallelismCountSchema = t.Integer({ minimum: 1, maximum: 64 })

export const InputParallelismSchema = t.Object(
  { Count: t.Optional(t.Intersect([InputParallelismCountSchema, t.Unknown()])) },
  {
    description:
      'For a SQL-based Kinesis Data Analytics application, describes the number of in-application streams to create for a given streaming source. ',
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
      'Describes the application input configuration for a SQL-based Kinesis Data Analytics application. ',
  },
)

export const InputDescriptionsSchema = t.Array(InputDescriptionSchema)

export const AddApplicationInputResponseSchema = t.Object({
  ApplicationARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
  ApplicationVersionId: t.Optional(t.Intersect([ApplicationVersionIdSchema, t.Unknown()])),
  InputDescriptions: t.Optional(t.Intersect([InputDescriptionsSchema, t.Unknown()])),
})

export const InputLambdaProcessorSchema = t.Object(
  { ResourceARN: t.Intersect([ResourceARNSchema, t.Unknown()]) },
  {
    description:
      'An object that contains the Amazon Resource Name (ARN) of the Amazon Lambda function that is used to preprocess records in the stream in a SQL-based Kinesis Data Analytics application. ',
  },
)

export const InputProcessingConfigurationSchema = t.Object(
  { InputLambdaProcessor: t.Intersect([InputLambdaProcessorSchema, t.Unknown()]) },
  {
    description:
      'For a SQL-based Kinesis Data Analytics application, describes a processor that is used to preprocess the records in the stream before being processed by your application code. Currently, the only input processor available is <a href="https://docs.aws.amazon.com/lambda/">Amazon Lambda</a>.',
  },
)

export const KinesisStreamsInputSchema = t.Object(
  { ResourceARN: t.Intersect([ResourceARNSchema, t.Unknown()]) },
  {
    description:
      " Identifies a Kinesis data stream as the streaming source. You provide the stream's Amazon Resource Name (ARN).",
  },
)

export const KinesisFirehoseInputSchema = t.Object(
  { ResourceARN: t.Intersect([ResourceARNSchema, t.Unknown()]) },
  {
    description:
      "For a SQL-based Kinesis Data Analytics application, identifies a Kinesis Data Firehose delivery stream as the streaming source. You provide the delivery stream's Amazon Resource Name (ARN).",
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
      'When you configure the application input for a SQL-based Kinesis Data Analytics application, you specify the streaming source, the in-application stream name that is created, and the mapping between the two. ',
  },
)

export const AddApplicationInputRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    CurrentApplicationVersionId: t.Intersect([ApplicationVersionIdSchema, t.Unknown()]),
    Input: t.Intersect([InputSchema, t.Unknown()]),
  },
  { title: 'AddApplicationInputRequest' },
)

export const CodeValidationExceptionSchema = t.Unknown()

export const AddApplicationInputProcessingConfigurationResponseSchema = t.Object({
  ApplicationARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
  ApplicationVersionId: t.Optional(t.Intersect([ApplicationVersionIdSchema, t.Unknown()])),
  InputId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
  InputProcessingConfigurationDescription: t.Optional(
    t.Intersect([InputProcessingConfigurationDescriptionSchema, t.Unknown()]),
  ),
})

export const AddApplicationInputProcessingConfigurationRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    CurrentApplicationVersionId: t.Intersect([ApplicationVersionIdSchema, t.Unknown()]),
    InputId: t.Intersect([IdSchema, t.Unknown()]),
    InputProcessingConfiguration: t.Intersect([InputProcessingConfigurationSchema, t.Unknown()]),
  },
  { title: 'AddApplicationInputProcessingConfigurationRequest' },
)

export const KinesisStreamsOutputDescriptionSchema = t.Object(
  {
    ResourceARN: t.Intersect([ResourceARNSchema, t.Unknown()]),
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
  },
  {
    description:
      "For an SQL-based Kinesis Data Analytics application's output, describes the Kinesis data stream that is configured as its destination. ",
  },
)

export const KinesisFirehoseOutputDescriptionSchema = t.Object(
  {
    ResourceARN: t.Intersect([ResourceARNSchema, t.Unknown()]),
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
  },
  {
    description:
      "For a SQL-based Kinesis Data Analytics application's output, describes the Kinesis Data Firehose delivery stream that is configured as its destination.",
  },
)

export const LambdaOutputDescriptionSchema = t.Object(
  {
    ResourceARN: t.Intersect([ResourceARNSchema, t.Unknown()]),
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
  },
  {
    description:
      "For a SQL-based Kinesis Data Analytics application's output, describes the Amazon Lambda function that is configured as its destination. ",
  },
)

export const DestinationSchemaSchema = t.Object(
  { RecordFormatType: t.Intersect([RecordFormatTypeSchema, t.Unknown()]) },
  {
    description:
      'Describes the data format when records are written to the destination in a SQL-based Kinesis Data Analytics application. ',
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
      'For a SQL-based Kinesis Data Analytics application, describes the application output configuration, which includes the in-application stream name and the destination where the stream data is written. The destination can be a Kinesis data stream or a Kinesis Data Firehose delivery stream. ',
  },
)

export const OutputDescriptionsSchema = t.Array(OutputDescriptionSchema)

export const AddApplicationOutputResponseSchema = t.Object({
  ApplicationARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
  ApplicationVersionId: t.Optional(t.Intersect([ApplicationVersionIdSchema, t.Unknown()])),
  OutputDescriptions: t.Optional(t.Intersect([OutputDescriptionsSchema, t.Unknown()])),
})

export const KinesisStreamsOutputSchema = t.Object(
  { ResourceARN: t.Intersect([ResourceARNSchema, t.Unknown()]) },
  {
    description:
      "When you configure a SQL-based Kinesis Data Analytics application's output, identifies a Kinesis data stream as the destination. You provide the stream Amazon Resource Name (ARN). ",
  },
)

export const KinesisFirehoseOutputSchema = t.Object(
  { ResourceARN: t.Intersect([ResourceARNSchema, t.Unknown()]) },
  {
    description:
      'For a SQL-based Kinesis Data Analytics application, when configuring application output, identifies a Kinesis Data Firehose delivery stream as the destination. You provide the stream Amazon Resource Name (ARN) of the delivery stream. ',
  },
)

export const LambdaOutputSchema = t.Object(
  { ResourceARN: t.Intersect([ResourceARNSchema, t.Unknown()]) },
  {
    description:
      "When you configure a SQL-based Kinesis Data Analytics application's output, identifies an Amazon Lambda function as the destination. You provide the function Amazon Resource Name (ARN) of the Lambda function. ",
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
      "<p> Describes a SQL-based Kinesis Data Analytics application's output configuration, in which you identify an in-application stream and a destination where you want the in-application stream data to be written. The destination can be a Kinesis data stream or a Kinesis Data Firehose delivery stream. </p> <p/>",
  },
)

export const AddApplicationOutputRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    CurrentApplicationVersionId: t.Intersect([ApplicationVersionIdSchema, t.Unknown()]),
    Output: t.Intersect([OutputSchema, t.Unknown()]),
  },
  { title: 'AddApplicationOutputRequest' },
)

export const InAppTableNameSchema = t.String({ minLength: 1, maxLength: 32 })

export const BucketARNSchema = t.String({ pattern: 'arn:.*', minLength: 1, maxLength: 2048 })

export const FileKeySchema = t.String({ minLength: 1, maxLength: 1024 })

export const S3ReferenceDataSourceDescriptionSchema = t.Object(
  {
    BucketARN: t.Intersect([BucketARNSchema, t.Unknown()]),
    FileKey: t.Intersect([FileKeySchema, t.Unknown()]),
    ReferenceRoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
  },
  {
    description:
      'For a SQL-based Kinesis Data Analytics application, provides the bucket name and object key name that stores the reference data.',
  },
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
  {
    description:
      'For a SQL-based Kinesis Data Analytics application, describes the reference data source configured for an application.',
  },
)

export const ReferenceDataSourceDescriptionsSchema = t.Array(ReferenceDataSourceDescriptionSchema)

export const AddApplicationReferenceDataSourceResponseSchema = t.Object({
  ApplicationARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
  ApplicationVersionId: t.Optional(t.Intersect([ApplicationVersionIdSchema, t.Unknown()])),
  ReferenceDataSourceDescriptions: t.Optional(
    t.Intersect([ReferenceDataSourceDescriptionsSchema, t.Unknown()]),
  ),
})

export const S3ReferenceDataSourceSchema = t.Object(
  {
    BucketARN: t.Optional(t.Intersect([BucketARNSchema, t.Unknown()])),
    FileKey: t.Optional(t.Intersect([FileKeySchema, t.Unknown()])),
  },
  {
    description:
      '<p>For a SQL-based Kinesis Data Analytics application, identifies the Amazon S3 bucket and object that contains the reference data.</p> <p>A Kinesis Data Analytics application loads reference data only once. If the data changes, you call the <a>UpdateApplication</a> operation to trigger reloading of data into your application. </p>',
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
      'For a SQL-based Kinesis Data Analytics application, describes the reference data source by providing the source information (Amazon S3 bucket name and object key name), the resulting in-application table name that is created, and the necessary schema to map the data elements in the Amazon S3 object to the in-application table.',
  },
)

export const AddApplicationReferenceDataSourceRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    CurrentApplicationVersionId: t.Intersect([ApplicationVersionIdSchema, t.Unknown()]),
    ReferenceDataSource: t.Intersect([ReferenceDataSourceSchema, t.Unknown()]),
  },
  { title: 'AddApplicationReferenceDataSourceRequest' },
)

export const VpcIdSchema = t.String()

export const SubnetIdSchema = t.String()

export const SubnetIdsSchema = t.Array(SubnetIdSchema, { minItems: 1, maxItems: 16 })

export const SecurityGroupIdSchema = t.String()

export const SecurityGroupIdsSchema = t.Array(SecurityGroupIdSchema, { minItems: 1, maxItems: 5 })

export const VpcConfigurationDescriptionSchema = t.Object(
  {
    VpcConfigurationId: t.Intersect([IdSchema, t.Unknown()]),
    VpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
    SubnetIds: t.Intersect([SubnetIdsSchema, t.Unknown()]),
    SecurityGroupIds: t.Intersect([SecurityGroupIdsSchema, t.Unknown()]),
  },
  { description: 'Describes the parameters of a VPC used by the application.' },
)

export const AddApplicationVpcConfigurationResponseSchema = t.Object({
  ApplicationARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
  ApplicationVersionId: t.Optional(t.Intersect([ApplicationVersionIdSchema, t.Unknown()])),
  VpcConfigurationDescription: t.Optional(
    t.Intersect([VpcConfigurationDescriptionSchema, t.Unknown()]),
  ),
})

export const VpcConfigurationSchema = t.Object(
  {
    SubnetIds: t.Intersect([SubnetIdsSchema, t.Unknown()]),
    SecurityGroupIds: t.Intersect([SecurityGroupIdsSchema, t.Unknown()]),
  },
  { description: 'Describes the parameters of a VPC used by the application.' },
)

export const AddApplicationVpcConfigurationRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    CurrentApplicationVersionId: t.Optional(t.Intersect([ApplicationVersionIdSchema, t.Unknown()])),
    VpcConfiguration: t.Intersect([VpcConfigurationSchema, t.Unknown()]),
    ConditionalToken: t.Optional(t.Intersect([ConditionalTokenSchema, t.Unknown()])),
  },
  { title: 'AddApplicationVpcConfigurationRequest' },
)

export const ApplicationDescriptionSchema = t.String({ minLength: 0, maxLength: 1024 })

export const RuntimeEnvironmentSchema = t.UnionEnum(
  [
    'SQL-1_0',
    'FLINK-1_6',
    'FLINK-1_8',
    'ZEPPELIN-FLINK-1_0',
    'FLINK-1_11',
    'FLINK-1_13',
    'ZEPPELIN-FLINK-2_0',
    'FLINK-1_15',
  ],
  { default: undefined },
)

export const ApplicationStatusSchema = t.UnionEnum(
  [
    'DELETING',
    'STARTING',
    'STOPPING',
    'READY',
    'RUNNING',
    'UPDATING',
    'AUTOSCALING',
    'FORCE_STOPPING',
    'ROLLING_BACK',
    'MAINTENANCE',
    'ROLLED_BACK',
  ],
  { default: undefined },
)

export const TimestampSchema = t.Date()

export const SqlApplicationConfigurationDescriptionSchema = t.Object(
  {
    InputDescriptions: t.Optional(t.Intersect([InputDescriptionsSchema, t.Unknown()])),
    OutputDescriptions: t.Optional(t.Intersect([OutputDescriptionsSchema, t.Unknown()])),
    ReferenceDataSourceDescriptions: t.Optional(
      t.Intersect([ReferenceDataSourceDescriptionsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Describes the inputs, outputs, and reference data sources for a SQL-based Kinesis Data Analytics application.',
  },
)

export const CodeContentTypeSchema = t.UnionEnum(['PLAINTEXT', 'ZIPFILE'], { default: undefined })

export const TextContentSchema = t.String({ minLength: 0, maxLength: 102400 })

export const CodeMD5Schema = t.String({ minLength: 128, maxLength: 128 })

export const CodeSizeSchema = t.Integer({ minimum: 0, maximum: 52428800 })

export const ObjectVersionSchema = t.String({ minLength: 0, maxLength: 1024 })

export const S3ApplicationCodeLocationDescriptionSchema = t.Object(
  {
    BucketARN: t.Intersect([BucketARNSchema, t.Unknown()]),
    FileKey: t.Intersect([FileKeySchema, t.Unknown()]),
    ObjectVersion: t.Optional(t.Intersect([ObjectVersionSchema, t.Unknown()])),
  },
  { description: "Describes the location of an application's code stored in an S3 bucket." },
)

export const CodeContentDescriptionSchema = t.Object(
  {
    TextContent: t.Optional(t.Intersect([TextContentSchema, t.Unknown()])),
    CodeMD5: t.Optional(t.Intersect([CodeMD5Schema, t.Unknown()])),
    CodeSize: t.Optional(t.Intersect([CodeSizeSchema, t.Unknown()])),
    S3ApplicationCodeLocationDescription: t.Optional(
      t.Intersect([S3ApplicationCodeLocationDescriptionSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes details about the code of a Kinesis Data Analytics application.' },
)

export const ApplicationCodeConfigurationDescriptionSchema = t.Object(
  {
    CodeContentType: t.Intersect([CodeContentTypeSchema, t.Unknown()]),
    CodeContentDescription: t.Optional(t.Intersect([CodeContentDescriptionSchema, t.Unknown()])),
  },
  { description: 'Describes code configuration for an application.' },
)

export const ApplicationRestoreTypeSchema = t.UnionEnum(
  ['SKIP_RESTORE_FROM_SNAPSHOT', 'RESTORE_FROM_LATEST_SNAPSHOT', 'RESTORE_FROM_CUSTOM_SNAPSHOT'],
  { default: undefined },
)

export const SnapshotNameSchema = t.String({
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 256,
})

export const ApplicationRestoreConfigurationSchema = t.Object(
  {
    ApplicationRestoreType: t.Intersect([ApplicationRestoreTypeSchema, t.Unknown()]),
    SnapshotName: t.Optional(t.Intersect([SnapshotNameSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the method and snapshot to use when restarting an application using previously saved application state.',
  },
)

export const BooleanObjectSchema = t.Boolean()

export const FlinkRunConfigurationSchema = t.Object(
  { AllowNonRestoredState: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])) },
  {
    description:
      'Describes the starting parameters for a Flink-based Kinesis Data Analytics application.',
  },
)

export const RunConfigurationDescriptionSchema = t.Object(
  {
    ApplicationRestoreConfigurationDescription: t.Optional(
      t.Intersect([ApplicationRestoreConfigurationSchema, t.Unknown()]),
    ),
    FlinkRunConfigurationDescription: t.Optional(FlinkRunConfigurationSchema),
  },
  { description: 'Describes the starting properties for a Kinesis Data Analytics application.' },
)

export const ConfigurationTypeSchema = t.UnionEnum(['DEFAULT', 'CUSTOM'], { default: undefined })

export const CheckpointIntervalSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const MinPauseBetweenCheckpointsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const CheckpointConfigurationDescriptionSchema = t.Object(
  {
    ConfigurationType: t.Optional(t.Intersect([ConfigurationTypeSchema, t.Unknown()])),
    CheckpointingEnabled: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    CheckpointInterval: t.Optional(t.Intersect([CheckpointIntervalSchema, t.Unknown()])),
    MinPauseBetweenCheckpoints: t.Optional(
      t.Intersect([MinPauseBetweenCheckpointsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Describes checkpointing parameters for a Flink-based Kinesis Data Analytics application.',
  },
)

export const MetricsLevelSchema = t.UnionEnum(['APPLICATION', 'TASK', 'OPERATOR', 'PARALLELISM'], {
  default: undefined,
})

export const LogLevelSchema = t.UnionEnum(['INFO', 'WARN', 'ERROR', 'DEBUG'], {
  default: undefined,
})

export const MonitoringConfigurationDescriptionSchema = t.Object(
  {
    ConfigurationType: t.Optional(t.Intersect([ConfigurationTypeSchema, t.Unknown()])),
    MetricsLevel: t.Optional(t.Intersect([MetricsLevelSchema, t.Unknown()])),
    LogLevel: t.Optional(t.Intersect([LogLevelSchema, t.Unknown()])),
  },
  { description: 'Describes configuration parameters for CloudWatch logging for an application.' },
)

export const ParallelismSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const ParallelismPerKPUSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const ParallelismConfigurationDescriptionSchema = t.Object(
  {
    ConfigurationType: t.Optional(t.Intersect([ConfigurationTypeSchema, t.Unknown()])),
    Parallelism: t.Optional(t.Intersect([ParallelismSchema, t.Unknown()])),
    ParallelismPerKPU: t.Optional(t.Intersect([ParallelismPerKPUSchema, t.Unknown()])),
    CurrentParallelism: t.Optional(t.Intersect([ParallelismSchema, t.Unknown()])),
    AutoScalingEnabled: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
  },
  {
    description:
      'Describes parameters for how a Flink-based Kinesis Data Analytics application executes multiple tasks simultaneously.',
  },
)

export const JobPlanDescriptionSchema = t.String()

export const FlinkApplicationConfigurationDescriptionSchema = t.Object(
  {
    CheckpointConfigurationDescription: t.Optional(
      t.Intersect([CheckpointConfigurationDescriptionSchema, t.Unknown()]),
    ),
    MonitoringConfigurationDescription: t.Optional(
      t.Intersect([MonitoringConfigurationDescriptionSchema, t.Unknown()]),
    ),
    ParallelismConfigurationDescription: t.Optional(
      t.Intersect([ParallelismConfigurationDescriptionSchema, t.Unknown()]),
    ),
    JobPlanDescription: t.Optional(t.Intersect([JobPlanDescriptionSchema, t.Unknown()])),
  },
  {
    description:
      'Describes configuration parameters for a Flink-based Kinesis Data Analytics application.',
  },
)

export const PropertyValueSchema = t.String({ minLength: 1, maxLength: 2048 })

export const PropertyMapSchema = t.Record(t.String(), PropertyValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export const PropertyGroupSchema = t.Object(
  {
    PropertyGroupId: t.Intersect([IdSchema, t.Unknown()]),
    PropertyMap: t.Intersect([PropertyMapSchema, t.Unknown()]),
  },
  { description: 'Property key-value pairs passed into an application.' },
)

export const PropertyGroupsSchema = t.Array(PropertyGroupSchema, { maxItems: 50 })

export const EnvironmentPropertyDescriptionsSchema = t.Object(
  { PropertyGroupDescriptions: t.Optional(t.Intersect([PropertyGroupsSchema, t.Unknown()])) },
  { description: 'Describes the execution properties for an Apache Flink runtime.' },
)

export const ApplicationSnapshotConfigurationDescriptionSchema = t.Object(
  { SnapshotsEnabled: t.Intersect([BooleanObjectSchema, t.Unknown()]) },
  {
    description:
      'Describes whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
  },
)

export const VpcConfigurationDescriptionsSchema = t.Array(VpcConfigurationDescriptionSchema)

export const ZeppelinMonitoringConfigurationDescriptionSchema = t.Object(
  { LogLevel: t.Optional(t.Intersect([LogLevelSchema, t.Unknown()])) },
  {
    description:
      'The monitoring configuration for Apache Zeppelin within a Kinesis Data Analytics Studio notebook.',
  },
)

export const DatabaseARNSchema = t.String({ pattern: 'arn:.*', minLength: 1, maxLength: 2048 })

export const GlueDataCatalogConfigurationDescriptionSchema = t.Object(
  { DatabaseARN: t.Intersect([DatabaseARNSchema, t.Unknown()]) },
  {
    description:
      'The configuration of the Glue Data Catalog that you use for Apache Flink SQL queries and table API transforms that you write in an application.',
  },
)

export const CatalogConfigurationDescriptionSchema = t.Object(
  {
    GlueDataCatalogConfigurationDescription: t.Intersect([
      GlueDataCatalogConfigurationDescriptionSchema,
      t.Unknown(),
    ]),
  },
  {
    description:
      'The configuration parameters for the default Amazon Glue database. You use this database for Apache Flink SQL queries and table API transforms that you write in a Kinesis Data Analytics Studio notebook.',
  },
)

export const BasePathSchema = t.String({
  pattern: "[a-zA-Z0-9/!-_.*'()]+",
  minLength: 1,
  maxLength: 1024,
})

export const S3ContentBaseLocationDescriptionSchema = t.Object(
  {
    BucketARN: t.Intersect([BucketARNSchema, t.Unknown()]),
    BasePath: t.Optional(t.Intersect([BasePathSchema, t.Unknown()])),
  },
  { description: 'The description of the S3 base location that holds the application.' },
)

export const DeployAsApplicationConfigurationDescriptionSchema = t.Object(
  {
    S3ContentLocationDescription: t.Intersect([
      S3ContentBaseLocationDescriptionSchema,
      t.Unknown(),
    ]),
  },
  {
    description:
      'The configuration information required to deploy an Amazon Data Analytics Studio notebook as an application with durable state.',
  },
)

export const ArtifactTypeSchema = t.UnionEnum(['UDF', 'DEPENDENCY_JAR'], { default: undefined })

export const S3ContentLocationSchema = t.Object(
  {
    BucketARN: t.Intersect([BucketARNSchema, t.Unknown()]),
    FileKey: t.Intersect([FileKeySchema, t.Unknown()]),
    ObjectVersion: t.Optional(t.Intersect([ObjectVersionSchema, t.Unknown()])),
  },
  {
    description:
      'For a Kinesis Data Analytics application provides a description of an Amazon S3 object, including the Amazon Resource Name (ARN) of the S3 bucket, the name of the Amazon S3 object that contains the data, and the version number of the Amazon S3 object that contains the data. ',
  },
)

export const MavenGroupIdSchema = t.String({
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 256,
})

export const MavenArtifactIdSchema = t.String({
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 256,
})

export const MavenVersionSchema = t.String({
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 256,
})

export const MavenReferenceSchema = t.Object(
  {
    GroupId: t.Intersect([MavenGroupIdSchema, t.Unknown()]),
    ArtifactId: t.Intersect([MavenArtifactIdSchema, t.Unknown()]),
    Version: t.Intersect([MavenVersionSchema, t.Unknown()]),
  },
  {
    description:
      'The information required to specify a Maven reference. You can use Maven references to specify dependency JAR files.',
  },
)

export const CustomArtifactConfigurationDescriptionSchema = t.Object(
  {
    ArtifactType: t.Optional(t.Intersect([ArtifactTypeSchema, t.Unknown()])),
    S3ContentLocationDescription: t.Optional(S3ContentLocationSchema),
    MavenReferenceDescription: t.Optional(t.Intersect([MavenReferenceSchema, t.Unknown()])),
  },
  { description: 'Specifies a dependency JAR or a JAR of user-defined functions.' },
)

export const CustomArtifactsConfigurationDescriptionListSchema = t.Array(
  CustomArtifactConfigurationDescriptionSchema,
  { maxItems: 50 },
)

export const ZeppelinApplicationConfigurationDescriptionSchema = t.Object(
  {
    MonitoringConfigurationDescription: t.Intersect([
      ZeppelinMonitoringConfigurationDescriptionSchema,
      t.Unknown(),
    ]),
    CatalogConfigurationDescription: t.Optional(
      t.Intersect([CatalogConfigurationDescriptionSchema, t.Unknown()]),
    ),
    DeployAsApplicationConfigurationDescription: t.Optional(
      t.Intersect([DeployAsApplicationConfigurationDescriptionSchema, t.Unknown()]),
    ),
    CustomArtifactsConfigurationDescription: t.Optional(
      t.Intersect([CustomArtifactsConfigurationDescriptionListSchema, t.Unknown()]),
    ),
  },
  { description: 'The configuration of a Kinesis Data Analytics Studio notebook.' },
)

export const ApplicationConfigurationDescriptionSchema = t.Object(
  {
    SqlApplicationConfigurationDescription: t.Optional(
      t.Intersect([SqlApplicationConfigurationDescriptionSchema, t.Unknown()]),
    ),
    ApplicationCodeConfigurationDescription: t.Optional(
      t.Intersect([ApplicationCodeConfigurationDescriptionSchema, t.Unknown()]),
    ),
    RunConfigurationDescription: t.Optional(
      t.Intersect([RunConfigurationDescriptionSchema, t.Unknown()]),
    ),
    FlinkApplicationConfigurationDescription: t.Optional(
      t.Intersect([FlinkApplicationConfigurationDescriptionSchema, t.Unknown()]),
    ),
    EnvironmentPropertyDescriptions: t.Optional(
      t.Intersect([EnvironmentPropertyDescriptionsSchema, t.Unknown()]),
    ),
    ApplicationSnapshotConfigurationDescription: t.Optional(
      t.Intersect([ApplicationSnapshotConfigurationDescriptionSchema, t.Unknown()]),
    ),
    VpcConfigurationDescriptions: t.Optional(
      t.Intersect([VpcConfigurationDescriptionsSchema, t.Unknown()]),
    ),
    ZeppelinApplicationConfigurationDescription: t.Optional(
      t.Intersect([ZeppelinApplicationConfigurationDescriptionSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Describes details about the application code and starting parameters for a Kinesis Data Analytics application.',
  },
)

export const ApplicationMaintenanceWindowStartTimeSchema = t.String({
  pattern: '([01][0-9]|2[0-3]):[0-5][0-9]',
  minLength: 5,
  maxLength: 5,
})

export const ApplicationMaintenanceWindowEndTimeSchema = t.String({
  pattern: '([01][0-9]|2[0-3]):[0-5][0-9]',
  minLength: 5,
  maxLength: 5,
})

export const ApplicationMaintenanceConfigurationDescriptionSchema = t.Object(
  {
    ApplicationMaintenanceWindowStartTime: t.Intersect([
      ApplicationMaintenanceWindowStartTimeSchema,
      t.Unknown(),
    ]),
    ApplicationMaintenanceWindowEndTime: t.Intersect([
      ApplicationMaintenanceWindowEndTimeSchema,
      t.Unknown(),
    ]),
  },
  { description: 'The details of the maintenance configuration for the application.' },
)

export const ApplicationModeSchema = t.UnionEnum(['STREAMING', 'INTERACTIVE'], {
  default: undefined,
})

export const ApplicationDetailSchema = t.Object(
  {
    ApplicationARN: t.Intersect([ResourceARNSchema, t.Unknown()]),
    ApplicationDescription: t.Optional(t.Intersect([ApplicationDescriptionSchema, t.Unknown()])),
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    RuntimeEnvironment: t.Intersect([RuntimeEnvironmentSchema, t.Unknown()]),
    ServiceExecutionRole: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
    ApplicationStatus: t.Intersect([ApplicationStatusSchema, t.Unknown()]),
    ApplicationVersionId: t.Intersect([ApplicationVersionIdSchema, t.Unknown()]),
    CreateTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdateTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ApplicationConfigurationDescription: t.Optional(
      t.Intersect([ApplicationConfigurationDescriptionSchema, t.Unknown()]),
    ),
    CloudWatchLoggingOptionDescriptions: t.Optional(
      t.Intersect([CloudWatchLoggingOptionDescriptionsSchema, t.Unknown()]),
    ),
    ApplicationMaintenanceConfigurationDescription: t.Optional(
      t.Intersect([ApplicationMaintenanceConfigurationDescriptionSchema, t.Unknown()]),
    ),
    ApplicationVersionUpdatedFrom: t.Optional(
      t.Intersect([ApplicationVersionIdSchema, t.Unknown()]),
    ),
    ApplicationVersionRolledBackFrom: t.Optional(
      t.Intersect([ApplicationVersionIdSchema, t.Unknown()]),
    ),
    ConditionalToken: t.Optional(t.Intersect([ConditionalTokenSchema, t.Unknown()])),
    ApplicationVersionRolledBackTo: t.Optional(
      t.Intersect([ApplicationVersionIdSchema, t.Unknown()]),
    ),
    ApplicationMode: t.Optional(t.Intersect([ApplicationModeSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the application, including the application Amazon Resource Name (ARN), status, latest version, and input and output configurations.',
  },
)

export const CreateApplicationResponseSchema = t.Object({
  ApplicationDetail: t.Intersect([ApplicationDetailSchema, t.Unknown()]),
})

export const InputsSchema = t.Array(InputSchema)

export const OutputsSchema = t.Array(OutputSchema)

export const ReferenceDataSourcesSchema = t.Array(ReferenceDataSourceSchema)

export const SqlApplicationConfigurationSchema = t.Object(
  {
    Inputs: t.Optional(t.Intersect([InputsSchema, t.Unknown()])),
    Outputs: t.Optional(t.Intersect([OutputsSchema, t.Unknown()])),
    ReferenceDataSources: t.Optional(t.Intersect([ReferenceDataSourcesSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the inputs, outputs, and reference data sources for a SQL-based Kinesis Data Analytics application.',
  },
)

export const CheckpointConfigurationSchema = t.Object(
  {
    ConfigurationType: t.Intersect([ConfigurationTypeSchema, t.Unknown()]),
    CheckpointingEnabled: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    CheckpointInterval: t.Optional(t.Intersect([CheckpointIntervalSchema, t.Unknown()])),
    MinPauseBetweenCheckpoints: t.Optional(
      t.Intersect([MinPauseBetweenCheckpointsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Describes an application\'s checkpointing configuration. Checkpointing is the process of persisting application state for fault tolerance. For more information, see <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/concepts/programming-model.html#checkpoints-for-fault-tolerance"> Checkpoints for Fault Tolerance</a> in the <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/">Apache Flink Documentation</a>.',
  },
)

export const MonitoringConfigurationSchema = t.Object(
  {
    ConfigurationType: t.Intersect([ConfigurationTypeSchema, t.Unknown()]),
    MetricsLevel: t.Optional(t.Intersect([MetricsLevelSchema, t.Unknown()])),
    LogLevel: t.Optional(t.Intersect([LogLevelSchema, t.Unknown()])),
  },
  {
    description:
      'Describes configuration parameters for Amazon CloudWatch logging for an application. For more information about CloudWatch logging, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/java/monitoring-overview.html">Monitoring</a>.',
  },
)

export const ParallelismConfigurationSchema = t.Object(
  {
    ConfigurationType: t.Intersect([ConfigurationTypeSchema, t.Unknown()]),
    Parallelism: t.Optional(t.Intersect([ParallelismSchema, t.Unknown()])),
    ParallelismPerKPU: t.Optional(t.Intersect([ParallelismPerKPUSchema, t.Unknown()])),
    AutoScalingEnabled: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
  },
  {
    description:
      'Describes parameters for how a Flink-based Kinesis Data Analytics application executes multiple tasks simultaneously. For more information about parallelism, see <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/dev/parallel.html">Parallel Execution</a> in the <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/">Apache Flink Documentation</a>.',
  },
)

export const FlinkApplicationConfigurationSchema = t.Object(
  {
    CheckpointConfiguration: t.Optional(t.Intersect([CheckpointConfigurationSchema, t.Unknown()])),
    MonitoringConfiguration: t.Optional(t.Intersect([MonitoringConfigurationSchema, t.Unknown()])),
    ParallelismConfiguration: t.Optional(
      t.Intersect([ParallelismConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Describes configuration parameters for a Flink-based Kinesis Data Analytics application or a Studio notebook.',
  },
)

export const EnvironmentPropertiesSchema = t.Object(
  { PropertyGroups: t.Intersect([PropertyGroupsSchema, t.Unknown()]) },
  {
    description:
      'Describes execution properties for a Flink-based Kinesis Data Analytics application.',
  },
)

export const ZipFileContentSchema = t.String({ minLength: 0, maxLength: 52428800 })

export const CodeContentSchema = t.Object(
  {
    TextContent: t.Optional(t.Intersect([TextContentSchema, t.Unknown()])),
    ZipFileContent: t.Optional(t.Intersect([ZipFileContentSchema, t.Unknown()])),
    S3ContentLocation: t.Optional(t.Intersect([S3ContentLocationSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies either the application code, or the location of the application code, for a Flink-based Kinesis Data Analytics application. ',
  },
)

export const ApplicationCodeConfigurationSchema = t.Object(
  {
    CodeContent: t.Optional(t.Intersect([CodeContentSchema, t.Unknown()])),
    CodeContentType: t.Intersect([CodeContentTypeSchema, t.Unknown()]),
  },
  { description: 'Describes code configuration for an application.' },
)

export const ApplicationSnapshotConfigurationSchema = t.Object(
  { SnapshotsEnabled: t.Intersect([BooleanObjectSchema, t.Unknown()]) },
  {
    description:
      'Describes whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
  },
)

export const VpcConfigurationsSchema = t.Array(VpcConfigurationSchema)

export const ZeppelinMonitoringConfigurationSchema = t.Object(
  { LogLevel: t.Intersect([LogLevelSchema, t.Unknown()]) },
  {
    description:
      'Describes configuration parameters for Amazon CloudWatch logging for a Kinesis Data Analytics Studio notebook. For more information about CloudWatch logging, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/java/monitoring-overview.html">Monitoring</a>.',
  },
)

export const GlueDataCatalogConfigurationSchema = t.Object(
  { DatabaseARN: t.Intersect([DatabaseARNSchema, t.Unknown()]) },
  {
    description:
      'The configuration of the Glue Data Catalog that you use for Apache Flink SQL queries and table API transforms that you write in an application.',
  },
)

export const CatalogConfigurationSchema = t.Object(
  { GlueDataCatalogConfiguration: t.Intersect([GlueDataCatalogConfigurationSchema, t.Unknown()]) },
  {
    description:
      'The configuration parameters for the default Amazon Glue database. You use this database for SQL queries that you write in a Kinesis Data Analytics Studio notebook.',
  },
)

export const S3ContentBaseLocationSchema = t.Object(
  {
    BucketARN: t.Intersect([BucketARNSchema, t.Unknown()]),
    BasePath: t.Optional(t.Intersect([BasePathSchema, t.Unknown()])),
  },
  { description: 'The S3 bucket that holds the application information.' },
)

export const DeployAsApplicationConfigurationSchema = t.Object(
  { S3ContentLocation: t.Intersect([S3ContentBaseLocationSchema, t.Unknown()]) },
  {
    description:
      'The information required to deploy a Kinesis Data Analytics Studio notebook as an application with durable state.',
  },
)

export const CustomArtifactConfigurationSchema = t.Object(
  {
    ArtifactType: t.Intersect([ArtifactTypeSchema, t.Unknown()]),
    S3ContentLocation: t.Optional(S3ContentLocationSchema),
    MavenReference: t.Optional(t.Intersect([MavenReferenceSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies dependency JARs, as well as JAR files that contain user-defined functions (UDF).',
  },
)

export const CustomArtifactsConfigurationListSchema = t.Array(CustomArtifactConfigurationSchema, {
  maxItems: 50,
})

export const ZeppelinApplicationConfigurationSchema = t.Object(
  {
    MonitoringConfiguration: t.Optional(
      t.Intersect([ZeppelinMonitoringConfigurationSchema, t.Unknown()]),
    ),
    CatalogConfiguration: t.Optional(t.Intersect([CatalogConfigurationSchema, t.Unknown()])),
    DeployAsApplicationConfiguration: t.Optional(
      t.Intersect([DeployAsApplicationConfigurationSchema, t.Unknown()]),
    ),
    CustomArtifactsConfiguration: t.Optional(
      t.Intersect([CustomArtifactsConfigurationListSchema, t.Unknown()]),
    ),
  },
  { description: 'The configuration of a Kinesis Data Analytics Studio notebook.' },
)

export const ApplicationConfigurationSchema = t.Object(
  {
    SqlApplicationConfiguration: t.Optional(
      t.Intersect([SqlApplicationConfigurationSchema, t.Unknown()]),
    ),
    FlinkApplicationConfiguration: t.Optional(
      t.Intersect([FlinkApplicationConfigurationSchema, t.Unknown()]),
    ),
    EnvironmentProperties: t.Optional(t.Intersect([EnvironmentPropertiesSchema, t.Unknown()])),
    ApplicationCodeConfiguration: t.Optional(
      t.Intersect([ApplicationCodeConfigurationSchema, t.Unknown()]),
    ),
    ApplicationSnapshotConfiguration: t.Optional(
      t.Intersect([ApplicationSnapshotConfigurationSchema, t.Unknown()]),
    ),
    VpcConfigurations: t.Optional(t.Intersect([VpcConfigurationsSchema, t.Unknown()])),
    ZeppelinApplicationConfiguration: t.Optional(
      t.Intersect([ZeppelinApplicationConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'Specifies the creation parameters for a Kinesis Data Analytics application.' },
)

export const CloudWatchLoggingOptionsSchema = t.Array(CloudWatchLoggingOptionSchema)

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  {
    description:
      'A key-value pair (the value is optional) that you can define and assign to Amazon resources. If you specify a tag that already exists, the tag value is replaced with the value that you specify in the request. Note that the maximum number of application tags includes system tags. The maximum number of user-defined application tags is 50. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/java/how-tagging.html">Using Tagging</a>.',
  },
)

export const TagsSchema = t.Array(TagSchema, { minItems: 1, maxItems: 200 })

export const CreateApplicationRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    ApplicationDescription: t.Optional(t.Intersect([ApplicationDescriptionSchema, t.Unknown()])),
    RuntimeEnvironment: t.Intersect([RuntimeEnvironmentSchema, t.Unknown()]),
    ServiceExecutionRole: t.Intersect([RoleARNSchema, t.Unknown()]),
    ApplicationConfiguration: t.Optional(
      t.Intersect([ApplicationConfigurationSchema, t.Unknown()]),
    ),
    CloudWatchLoggingOptions: t.Optional(
      t.Intersect([CloudWatchLoggingOptionsSchema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    ApplicationMode: t.Optional(t.Intersect([ApplicationModeSchema, t.Unknown()])),
  },
  { title: 'CreateApplicationRequest' },
)

export const LimitExceededExceptionSchema = t.Unknown()

export const TooManyTagsExceptionSchema = t.Unknown()

export const UnsupportedOperationExceptionSchema = t.Unknown()

export const AuthorizedUrlSchema = t.String({ minLength: 1, maxLength: 2048 })

export const CreateApplicationPresignedUrlResponseSchema = t.Object({
  AuthorizedUrl: t.Optional(t.Intersect([AuthorizedUrlSchema, t.Unknown()])),
})

export const UrlTypeSchema = t.UnionEnum(['FLINK_DASHBOARD_URL', 'ZEPPELIN_UI_URL'], {
  default: undefined,
})

export const SessionExpirationDurationInSecondsSchema = t.Integer({ minimum: 1800, maximum: 43200 })

export const CreateApplicationPresignedUrlRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    UrlType: t.Intersect([UrlTypeSchema, t.Unknown()]),
    SessionExpirationDurationInSeconds: t.Optional(
      t.Intersect([SessionExpirationDurationInSecondsSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateApplicationPresignedUrlRequest' },
)

export const CreateApplicationSnapshotResponseSchema = t.Object({})

export const CreateApplicationSnapshotRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    SnapshotName: t.Intersect([SnapshotNameSchema, t.Unknown()]),
  },
  { title: 'CreateApplicationSnapshotRequest' },
)

export const DeleteApplicationResponseSchema = t.Object({})

export const DeleteApplicationRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    CreateTimestamp: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { title: 'DeleteApplicationRequest' },
)

export const DeleteApplicationCloudWatchLoggingOptionResponseSchema = t.Object({
  ApplicationARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
  ApplicationVersionId: t.Optional(t.Intersect([ApplicationVersionIdSchema, t.Unknown()])),
  CloudWatchLoggingOptionDescriptions: t.Optional(
    t.Intersect([CloudWatchLoggingOptionDescriptionsSchema, t.Unknown()]),
  ),
})

export const DeleteApplicationCloudWatchLoggingOptionRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    CurrentApplicationVersionId: t.Optional(t.Intersect([ApplicationVersionIdSchema, t.Unknown()])),
    CloudWatchLoggingOptionId: t.Intersect([IdSchema, t.Unknown()]),
    ConditionalToken: t.Optional(t.Intersect([ConditionalTokenSchema, t.Unknown()])),
  },
  { title: 'DeleteApplicationCloudWatchLoggingOptionRequest' },
)

export const DeleteApplicationInputProcessingConfigurationResponseSchema = t.Object({
  ApplicationARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
  ApplicationVersionId: t.Optional(t.Intersect([ApplicationVersionIdSchema, t.Unknown()])),
})

export const DeleteApplicationInputProcessingConfigurationRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    CurrentApplicationVersionId: t.Intersect([ApplicationVersionIdSchema, t.Unknown()]),
    InputId: t.Intersect([IdSchema, t.Unknown()]),
  },
  { title: 'DeleteApplicationInputProcessingConfigurationRequest' },
)

export const DeleteApplicationOutputResponseSchema = t.Object({
  ApplicationARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
  ApplicationVersionId: t.Optional(t.Intersect([ApplicationVersionIdSchema, t.Unknown()])),
})

export const DeleteApplicationOutputRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    CurrentApplicationVersionId: t.Intersect([ApplicationVersionIdSchema, t.Unknown()]),
    OutputId: t.Intersect([IdSchema, t.Unknown()]),
  },
  { title: 'DeleteApplicationOutputRequest' },
)

export const DeleteApplicationReferenceDataSourceResponseSchema = t.Object({
  ApplicationARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
  ApplicationVersionId: t.Optional(t.Intersect([ApplicationVersionIdSchema, t.Unknown()])),
})

export const DeleteApplicationReferenceDataSourceRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    CurrentApplicationVersionId: t.Intersect([ApplicationVersionIdSchema, t.Unknown()]),
    ReferenceId: t.Intersect([IdSchema, t.Unknown()]),
  },
  { title: 'DeleteApplicationReferenceDataSourceRequest' },
)

export const DeleteApplicationSnapshotResponseSchema = t.Object({})

export const DeleteApplicationSnapshotRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    SnapshotName: t.Intersect([SnapshotNameSchema, t.Unknown()]),
    SnapshotCreationTimestamp: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { title: 'DeleteApplicationSnapshotRequest' },
)

export const DeleteApplicationVpcConfigurationResponseSchema = t.Object({
  ApplicationARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
  ApplicationVersionId: t.Optional(t.Intersect([ApplicationVersionIdSchema, t.Unknown()])),
})

export const DeleteApplicationVpcConfigurationRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    CurrentApplicationVersionId: t.Optional(t.Intersect([ApplicationVersionIdSchema, t.Unknown()])),
    VpcConfigurationId: t.Intersect([IdSchema, t.Unknown()]),
    ConditionalToken: t.Optional(t.Intersect([ConditionalTokenSchema, t.Unknown()])),
  },
  { title: 'DeleteApplicationVpcConfigurationRequest' },
)

export const DescribeApplicationResponseSchema = t.Object({
  ApplicationDetail: t.Intersect([ApplicationDetailSchema, t.Unknown()]),
})

export const DescribeApplicationRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    IncludeAdditionalDetails: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
  },
  { title: 'DescribeApplicationRequest' },
)

export const SnapshotStatusSchema = t.UnionEnum(['CREATING', 'READY', 'DELETING', 'FAILED'], {
  default: undefined,
})

export const SnapshotDetailsSchema = t.Object(
  {
    SnapshotName: t.Intersect([SnapshotNameSchema, t.Unknown()]),
    SnapshotStatus: t.Intersect([SnapshotStatusSchema, t.Unknown()]),
    ApplicationVersionId: t.Intersect([ApplicationVersionIdSchema, t.Unknown()]),
    SnapshotCreationTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Provides details about a snapshot of application state.' },
)

export const DescribeApplicationSnapshotResponseSchema = t.Object({
  SnapshotDetails: t.Intersect([SnapshotDetailsSchema, t.Unknown()]),
})

export const DescribeApplicationSnapshotRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    SnapshotName: t.Intersect([SnapshotNameSchema, t.Unknown()]),
  },
  { title: 'DescribeApplicationSnapshotRequest' },
)

export const DescribeApplicationVersionResponseSchema = t.Object({
  ApplicationVersionDetail: t.Optional(ApplicationDetailSchema),
})

export const DescribeApplicationVersionRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    ApplicationVersionId: t.Intersect([ApplicationVersionIdSchema, t.Unknown()]),
  },
  { title: 'DescribeApplicationVersionRequest' },
)

export const ParsedInputRecordFieldSchema = t.String()

export const ParsedInputRecordSchema = t.Array(ParsedInputRecordFieldSchema)

export const ParsedInputRecordsSchema = t.Array(ParsedInputRecordSchema)

export const ProcessedInputRecordSchema = t.String()

export const ProcessedInputRecordsSchema = t.Array(ProcessedInputRecordSchema)

export const RawInputRecordSchema = t.String()

export const RawInputRecordsSchema = t.Array(RawInputRecordSchema)

export const DiscoverInputSchemaResponseSchema = t.Object({
  InputSchema: t.Optional(t.Intersect([SourceSchemaSchema, t.Unknown()])),
  ParsedInputRecords: t.Optional(t.Intersect([ParsedInputRecordsSchema, t.Unknown()])),
  ProcessedInputRecords: t.Optional(t.Intersect([ProcessedInputRecordsSchema, t.Unknown()])),
  RawInputRecords: t.Optional(t.Intersect([RawInputRecordsSchema, t.Unknown()])),
})

export const S3ConfigurationSchema = t.Object(
  {
    BucketARN: t.Intersect([BucketARNSchema, t.Unknown()]),
    FileKey: t.Intersect([FileKeySchema, t.Unknown()]),
  },
  {
    description:
      'For a SQL-based Kinesis Data Analytics application, provides a description of an Amazon S3 data source, including the Amazon Resource Name (ARN) of the S3 bucket and the name of the Amazon S3 object that contains the data.',
  },
)

export const DiscoverInputSchemaRequestSchema = t.Object(
  {
    ResourceARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    ServiceExecutionRole: t.Intersect([RoleARNSchema, t.Unknown()]),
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

export const SnapshotSummariesSchema = t.Array(SnapshotDetailsSchema)

export const NextTokenSchema = t.String({ minLength: 1, maxLength: 512 })

export const ListApplicationSnapshotsResponseSchema = t.Object({
  SnapshotSummaries: t.Optional(t.Intersect([SnapshotSummariesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListSnapshotsInputLimitSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListApplicationSnapshotsRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    Limit: t.Optional(t.Intersect([ListSnapshotsInputLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListApplicationSnapshotsRequest' },
)

export const ApplicationVersionSummarySchema = t.Object(
  {
    ApplicationVersionId: t.Intersect([ApplicationVersionIdSchema, t.Unknown()]),
    ApplicationStatus: t.Intersect([ApplicationStatusSchema, t.Unknown()]),
  },
  { description: 'The summary of the application version.' },
)

export const ApplicationVersionSummariesSchema = t.Array(ApplicationVersionSummarySchema)

export const ListApplicationVersionsResponseSchema = t.Object({
  ApplicationVersionSummaries: t.Optional(
    t.Intersect([ApplicationVersionSummariesSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListApplicationVersionsInputLimitSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListApplicationVersionsRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    Limit: t.Optional(t.Intersect([ListApplicationVersionsInputLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListApplicationVersionsRequest' },
)

export const ApplicationSummarySchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    ApplicationARN: t.Intersect([ResourceARNSchema, t.Unknown()]),
    ApplicationStatus: t.Intersect([ApplicationStatusSchema, t.Unknown()]),
    ApplicationVersionId: t.Intersect([ApplicationVersionIdSchema, t.Unknown()]),
    RuntimeEnvironment: t.Intersect([RuntimeEnvironmentSchema, t.Unknown()]),
    ApplicationMode: t.Optional(t.Intersect([ApplicationModeSchema, t.Unknown()])),
  },
  {
    description:
      'Provides application summary information, including the application Amazon Resource Name (ARN), name, and status.',
  },
)

export const ApplicationSummariesSchema = t.Array(ApplicationSummarySchema)

export const ListApplicationsResponseSchema = t.Object({
  ApplicationSummaries: t.Intersect([ApplicationSummariesSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([ApplicationNameSchema, t.Unknown()])),
})

export const ListApplicationsInputLimitSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListApplicationsRequestSchema = t.Object(
  {
    Limit: t.Optional(t.Intersect([ListApplicationsInputLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([ApplicationNameSchema, t.Unknown()])),
  },
  { title: 'ListApplicationsRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const KinesisAnalyticsARNSchema = t.String({
  pattern: 'arn:.*',
  minLength: 1,
  maxLength: 2048,
})

export const ListTagsForResourceRequestSchema = t.Object(
  { ResourceARN: t.Intersect([KinesisAnalyticsARNSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const RollbackApplicationResponseSchema = t.Object({
  ApplicationDetail: ApplicationDetailSchema,
})

export const RollbackApplicationRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    CurrentApplicationVersionId: t.Intersect([ApplicationVersionIdSchema, t.Unknown()]),
  },
  { title: 'RollbackApplicationRequest' },
)

export const StartApplicationResponseSchema = t.Object({})

export const SqlRunConfigurationSchema = t.Object(
  {
    InputId: t.Intersect([IdSchema, t.Unknown()]),
    InputStartingPositionConfiguration: t.Intersect([
      InputStartingPositionConfigurationSchema,
      t.Unknown(),
    ]),
  },
  {
    description:
      'Describes the starting parameters for a SQL-based Kinesis Data Analytics application.',
  },
)

export const SqlRunConfigurationsSchema = t.Array(SqlRunConfigurationSchema)

export const RunConfigurationSchema = t.Object(
  {
    FlinkRunConfiguration: t.Optional(t.Intersect([FlinkRunConfigurationSchema, t.Unknown()])),
    SqlRunConfigurations: t.Optional(t.Intersect([SqlRunConfigurationsSchema, t.Unknown()])),
    ApplicationRestoreConfiguration: t.Optional(
      t.Intersect([ApplicationRestoreConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes the starting parameters for an Kinesis Data Analytics application.' },
)

export const StartApplicationRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    RunConfiguration: t.Optional(t.Intersect([RunConfigurationSchema, t.Unknown()])),
  },
  { title: 'StartApplicationRequest' },
)

export const StopApplicationResponseSchema = t.Object({})

export const StopApplicationRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    Force: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
  },
  { title: 'StopApplicationRequest' },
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

export const UpdateApplicationResponseSchema = t.Object({
  ApplicationDetail: t.Intersect([ApplicationDetailSchema, t.Unknown()]),
})

export const InputLambdaProcessorUpdateSchema = t.Object(
  { ResourceARNUpdate: t.Intersect([ResourceARNSchema, t.Unknown()]) },
  {
    description:
      'For a SQL-based Kinesis Data Analytics application, represents an update to the <a>InputLambdaProcessor</a> that is used to preprocess the records in the stream.',
  },
)

export const InputProcessingConfigurationUpdateSchema = t.Object(
  { InputLambdaProcessorUpdate: t.Intersect([InputLambdaProcessorUpdateSchema, t.Unknown()]) },
  {
    description:
      'For a SQL-based Kinesis Data Analytics application, describes updates to an <a>InputProcessingConfiguration</a>.',
  },
)

export const KinesisStreamsInputUpdateSchema = t.Object(
  { ResourceARNUpdate: t.Intersect([ResourceARNSchema, t.Unknown()]) },
  {
    description:
      'When you update the input configuration for a SQL-based Kinesis Data Analytics application, provides information about a Kinesis stream as the streaming source.',
  },
)

export const KinesisFirehoseInputUpdateSchema = t.Object(
  { ResourceARNUpdate: t.Intersect([ResourceARNSchema, t.Unknown()]) },
  {
    description:
      'For a SQL-based Kinesis Data Analytics application, when updating application input configuration, provides information about a Kinesis Data Firehose delivery stream as the streaming source.',
  },
)

export const InputSchemaUpdateSchema = t.Object(
  {
    RecordFormatUpdate: t.Optional(t.Intersect([RecordFormatSchema, t.Unknown()])),
    RecordEncodingUpdate: t.Optional(t.Intersect([RecordEncodingSchema, t.Unknown()])),
    RecordColumnUpdates: t.Optional(t.Intersect([RecordColumnsSchema, t.Unknown()])),
  },
  {
    description:
      "Describes updates for an SQL-based Kinesis Data Analytics application's input schema.",
  },
)

export const InputParallelismUpdateSchema = t.Object(
  { CountUpdate: t.Intersect([InputParallelismCountSchema, t.Unknown()]) },
  {
    description:
      'For a SQL-based Kinesis Data Analytics application, provides updates to the parallelism count.',
  },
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
      'For a SQL-based Kinesis Data Analytics application, describes updates to a specific input configuration (identified by the <code>InputId</code> of an application). ',
  },
)

export const InputUpdatesSchema = t.Array(InputUpdateSchema)

export const KinesisStreamsOutputUpdateSchema = t.Object(
  { ResourceARNUpdate: t.Intersect([ResourceARNSchema, t.Unknown()]) },
  {
    description:
      "When you update a SQL-based Kinesis Data Analytics application's output configuration using the <a>UpdateApplication</a> operation, provides information about a Kinesis data stream that is configured as the destination.",
  },
)

export const KinesisFirehoseOutputUpdateSchema = t.Object(
  { ResourceARNUpdate: t.Intersect([ResourceARNSchema, t.Unknown()]) },
  {
    description:
      'For a SQL-based Kinesis Data Analytics application, when updating an output configuration using the <a>UpdateApplication</a> operation, provides information about a Kinesis Data Firehose delivery stream that is configured as the destination.',
  },
)

export const LambdaOutputUpdateSchema = t.Object(
  { ResourceARNUpdate: t.Intersect([ResourceARNSchema, t.Unknown()]) },
  {
    description:
      "When you update an SQL-based Kinesis Data Analytics application's output configuration using the <a>UpdateApplication</a> operation, provides information about an Amazon Lambda function that is configured as the destination.",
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
      ' For a SQL-based Kinesis Data Analytics application, describes updates to the output configuration identified by the <code>OutputId</code>. ',
  },
)

export const OutputUpdatesSchema = t.Array(OutputUpdateSchema)

export const S3ReferenceDataSourceUpdateSchema = t.Object(
  {
    BucketARNUpdate: t.Optional(t.Intersect([BucketARNSchema, t.Unknown()])),
    FileKeyUpdate: t.Optional(t.Intersect([FileKeySchema, t.Unknown()])),
  },
  {
    description:
      'For a SQL-based Kinesis Data Analytics application, describes the Amazon S3 bucket name and object key name for an in-application reference table. ',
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
      'When you update a reference data source configuration for a SQL-based Kinesis Data Analytics application, this object provides all the updated values (such as the source bucket name and object key name), the in-application table name that is created, and updated mapping information that maps the data in the Amazon S3 object to the in-application reference table that is created.',
  },
)

export const ReferenceDataSourceUpdatesSchema = t.Array(ReferenceDataSourceUpdateSchema)

export const SqlApplicationConfigurationUpdateSchema = t.Object(
  {
    InputUpdates: t.Optional(t.Intersect([InputUpdatesSchema, t.Unknown()])),
    OutputUpdates: t.Optional(t.Intersect([OutputUpdatesSchema, t.Unknown()])),
    ReferenceDataSourceUpdates: t.Optional(
      t.Intersect([ReferenceDataSourceUpdatesSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Describes updates to the input streams, destination streams, and reference data sources for a SQL-based Kinesis Data Analytics application.',
  },
)

export const S3ContentLocationUpdateSchema = t.Object(
  {
    BucketARNUpdate: t.Optional(t.Intersect([BucketARNSchema, t.Unknown()])),
    FileKeyUpdate: t.Optional(t.Intersect([FileKeySchema, t.Unknown()])),
    ObjectVersionUpdate: t.Optional(t.Intersect([ObjectVersionSchema, t.Unknown()])),
  },
  {
    description: 'Describes an update for the Amazon S3 code content location for an application.',
  },
)

export const CodeContentUpdateSchema = t.Object(
  {
    TextContentUpdate: t.Optional(t.Intersect([TextContentSchema, t.Unknown()])),
    ZipFileContentUpdate: t.Optional(t.Intersect([ZipFileContentSchema, t.Unknown()])),
    S3ContentLocationUpdate: t.Optional(t.Intersect([S3ContentLocationUpdateSchema, t.Unknown()])),
  },
  {
    description:
      'Describes an update to the code of an application. Not supported for Apache Zeppelin.',
  },
)

export const ApplicationCodeConfigurationUpdateSchema = t.Object(
  {
    CodeContentTypeUpdate: t.Optional(t.Intersect([CodeContentTypeSchema, t.Unknown()])),
    CodeContentUpdate: t.Optional(t.Intersect([CodeContentUpdateSchema, t.Unknown()])),
  },
  {
    description:
      'Describes code configuration updates for an application. This is supported for a Flink-based Kinesis Data Analytics application or a SQL-based Kinesis Data Analytics application.',
  },
)

export const CheckpointConfigurationUpdateSchema = t.Object(
  {
    ConfigurationTypeUpdate: t.Optional(t.Intersect([ConfigurationTypeSchema, t.Unknown()])),
    CheckpointingEnabledUpdate: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    CheckpointIntervalUpdate: t.Optional(t.Intersect([CheckpointIntervalSchema, t.Unknown()])),
    MinPauseBetweenCheckpointsUpdate: t.Optional(
      t.Intersect([MinPauseBetweenCheckpointsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Describes updates to the checkpointing parameters for a Flink-based Kinesis Data Analytics application.',
  },
)

export const MonitoringConfigurationUpdateSchema = t.Object(
  {
    ConfigurationTypeUpdate: t.Optional(t.Intersect([ConfigurationTypeSchema, t.Unknown()])),
    MetricsLevelUpdate: t.Optional(t.Intersect([MetricsLevelSchema, t.Unknown()])),
    LogLevelUpdate: t.Optional(t.Intersect([LogLevelSchema, t.Unknown()])),
  },
  {
    description:
      'Describes updates to configuration parameters for Amazon CloudWatch logging for an application.',
  },
)

export const ParallelismConfigurationUpdateSchema = t.Object(
  {
    ConfigurationTypeUpdate: t.Optional(t.Intersect([ConfigurationTypeSchema, t.Unknown()])),
    ParallelismUpdate: t.Optional(t.Intersect([ParallelismSchema, t.Unknown()])),
    ParallelismPerKPUUpdate: t.Optional(t.Intersect([ParallelismPerKPUSchema, t.Unknown()])),
    AutoScalingEnabledUpdate: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
  },
  {
    description:
      'Describes updates to parameters for how an application executes multiple tasks simultaneously.',
  },
)

export const FlinkApplicationConfigurationUpdateSchema = t.Object(
  {
    CheckpointConfigurationUpdate: t.Optional(
      t.Intersect([CheckpointConfigurationUpdateSchema, t.Unknown()]),
    ),
    MonitoringConfigurationUpdate: t.Optional(
      t.Intersect([MonitoringConfigurationUpdateSchema, t.Unknown()]),
    ),
    ParallelismConfigurationUpdate: t.Optional(
      t.Intersect([ParallelismConfigurationUpdateSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Describes updates to the configuration parameters for a Flink-based Kinesis Data Analytics application.',
  },
)

export const EnvironmentPropertyUpdatesSchema = t.Object(
  { PropertyGroups: t.Intersect([PropertyGroupsSchema, t.Unknown()]) },
  {
    description:
      'Describes updates to the execution property groups for a Flink-based Kinesis Data Analytics application or a Studio notebook.',
  },
)

export const ApplicationSnapshotConfigurationUpdateSchema = t.Object(
  { SnapshotsEnabledUpdate: t.Intersect([BooleanObjectSchema, t.Unknown()]) },
  {
    description:
      'Describes updates to whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
  },
)

export const VpcConfigurationUpdateSchema = t.Object(
  {
    VpcConfigurationId: t.Intersect([IdSchema, t.Unknown()]),
    SubnetIdUpdates: t.Optional(t.Intersect([SubnetIdsSchema, t.Unknown()])),
    SecurityGroupIdUpdates: t.Optional(t.Intersect([SecurityGroupIdsSchema, t.Unknown()])),
  },
  { description: 'Describes updates to the VPC configuration used by the application.' },
)

export const VpcConfigurationUpdatesSchema = t.Array(VpcConfigurationUpdateSchema)

export const ZeppelinMonitoringConfigurationUpdateSchema = t.Object(
  { LogLevelUpdate: t.Intersect([LogLevelSchema, t.Unknown()]) },
  {
    description:
      'Updates to the monitoring configuration for Apache Zeppelin within a Kinesis Data Analytics Studio notebook.',
  },
)

export const GlueDataCatalogConfigurationUpdateSchema = t.Object(
  { DatabaseARNUpdate: t.Intersect([DatabaseARNSchema, t.Unknown()]) },
  {
    description:
      'Updates to the configuration of the Glue Data Catalog that you use for SQL queries that you write in a Kinesis Data Analytics Studio notebook.',
  },
)

export const CatalogConfigurationUpdateSchema = t.Object(
  {
    GlueDataCatalogConfigurationUpdate: t.Intersect([
      GlueDataCatalogConfigurationUpdateSchema,
      t.Unknown(),
    ]),
  },
  {
    description:
      'Updates to the configuration parameters for the default Amazon Glue database. You use this database for SQL queries that you write in a Kinesis Data Analytics Studio notebook.',
  },
)

export const S3ContentBaseLocationUpdateSchema = t.Object(
  {
    BucketARNUpdate: t.Optional(t.Intersect([BucketARNSchema, t.Unknown()])),
    BasePathUpdate: t.Optional(t.Intersect([BasePathSchema, t.Unknown()])),
  },
  {
    description:
      'The information required to update the S3 base location that holds the application.',
  },
)

export const DeployAsApplicationConfigurationUpdateSchema = t.Object(
  {
    S3ContentLocationUpdate: t.Optional(
      t.Intersect([S3ContentBaseLocationUpdateSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Updates to the configuration information required to deploy an Amazon Data Analytics Studio notebook as an application with durable state.',
  },
)

export const ZeppelinApplicationConfigurationUpdateSchema = t.Object(
  {
    MonitoringConfigurationUpdate: t.Optional(
      t.Intersect([ZeppelinMonitoringConfigurationUpdateSchema, t.Unknown()]),
    ),
    CatalogConfigurationUpdate: t.Optional(
      t.Intersect([CatalogConfigurationUpdateSchema, t.Unknown()]),
    ),
    DeployAsApplicationConfigurationUpdate: t.Optional(
      DeployAsApplicationConfigurationUpdateSchema,
    ),
    CustomArtifactsConfigurationUpdate: t.Optional(
      t.Intersect([CustomArtifactsConfigurationListSchema, t.Unknown()]),
    ),
  },
  { description: 'Updates to the configuration of Kinesis Data Analytics Studio notebook.' },
)

export const ApplicationConfigurationUpdateSchema = t.Object(
  {
    SqlApplicationConfigurationUpdate: t.Optional(
      t.Intersect([SqlApplicationConfigurationUpdateSchema, t.Unknown()]),
    ),
    ApplicationCodeConfigurationUpdate: t.Optional(
      t.Intersect([ApplicationCodeConfigurationUpdateSchema, t.Unknown()]),
    ),
    FlinkApplicationConfigurationUpdate: t.Optional(
      t.Intersect([FlinkApplicationConfigurationUpdateSchema, t.Unknown()]),
    ),
    EnvironmentPropertyUpdates: t.Optional(
      t.Intersect([EnvironmentPropertyUpdatesSchema, t.Unknown()]),
    ),
    ApplicationSnapshotConfigurationUpdate: t.Optional(
      t.Intersect([ApplicationSnapshotConfigurationUpdateSchema, t.Unknown()]),
    ),
    VpcConfigurationUpdates: t.Optional(t.Intersect([VpcConfigurationUpdatesSchema, t.Unknown()])),
    ZeppelinApplicationConfigurationUpdate: t.Optional(
      t.Intersect([ZeppelinApplicationConfigurationUpdateSchema, t.Unknown()]),
    ),
  },
  { description: "Describes updates to an application's configuration." },
)

export const RunConfigurationUpdateSchema = t.Object(
  {
    FlinkRunConfiguration: t.Optional(t.Intersect([FlinkRunConfigurationSchema, t.Unknown()])),
    ApplicationRestoreConfiguration: t.Optional(
      t.Intersect([ApplicationRestoreConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Describes the updates to the starting parameters for a Kinesis Data Analytics application.',
  },
)

export const CloudWatchLoggingOptionUpdateSchema = t.Object(
  {
    CloudWatchLoggingOptionId: t.Intersect([IdSchema, t.Unknown()]),
    LogStreamARNUpdate: t.Optional(t.Intersect([LogStreamARNSchema, t.Unknown()])),
  },
  { description: 'Describes the Amazon CloudWatch logging option updates.' },
)

export const CloudWatchLoggingOptionUpdatesSchema = t.Array(CloudWatchLoggingOptionUpdateSchema)

export const UpdateApplicationRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    CurrentApplicationVersionId: t.Optional(t.Intersect([ApplicationVersionIdSchema, t.Unknown()])),
    ApplicationConfigurationUpdate: t.Optional(
      t.Intersect([ApplicationConfigurationUpdateSchema, t.Unknown()]),
    ),
    ServiceExecutionRoleUpdate: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
    RunConfigurationUpdate: t.Optional(t.Intersect([RunConfigurationUpdateSchema, t.Unknown()])),
    CloudWatchLoggingOptionUpdates: t.Optional(
      t.Intersect([CloudWatchLoggingOptionUpdatesSchema, t.Unknown()]),
    ),
    ConditionalToken: t.Optional(t.Intersect([ConditionalTokenSchema, t.Unknown()])),
  },
  { title: 'UpdateApplicationRequest' },
)

export const UpdateApplicationMaintenanceConfigurationResponseSchema = t.Object({
  ApplicationARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
  ApplicationMaintenanceConfigurationDescription: t.Optional(
    t.Intersect([ApplicationMaintenanceConfigurationDescriptionSchema, t.Unknown()]),
  ),
})

export const ApplicationMaintenanceConfigurationUpdateSchema = t.Object(
  {
    ApplicationMaintenanceWindowStartTimeUpdate: t.Intersect([
      ApplicationMaintenanceWindowStartTimeSchema,
      t.Unknown(),
    ]),
  },
  { description: 'Describes the updated maintenance configuration for the application.' },
)

export const UpdateApplicationMaintenanceConfigurationRequestSchema = t.Object(
  {
    ApplicationName: t.Intersect([ApplicationNameSchema, t.Unknown()]),
    ApplicationMaintenanceConfigurationUpdate: t.Intersect([
      ApplicationMaintenanceConfigurationUpdateSchema,
      t.Unknown(),
    ]),
  },
  { title: 'UpdateApplicationMaintenanceConfigurationRequest' },
)

export const PropertyKeySchema = t.String({ minLength: 1, maxLength: 2048 })
