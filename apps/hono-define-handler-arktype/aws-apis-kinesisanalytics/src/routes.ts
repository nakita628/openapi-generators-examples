import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AddApplicationCloudWatchLoggingOptionResponseSchema = type({})

export type AddApplicationCloudWatchLoggingOptionResponse =
  typeof AddApplicationCloudWatchLoggingOptionResponseSchema.infer

export const ApplicationNameSchema = type('string')
  .and(/[a-zA-Z0-9_.-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ApplicationName = typeof ApplicationNameSchema.infer

export const ApplicationVersionIdSchema = type('number.integer >= 1 & number.integer <= 999999999')

export type ApplicationVersionId = typeof ApplicationVersionIdSchema.infer

export const LogStreamARNSchema = type('string')
  .and(/arn:.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type LogStreamARN = typeof LogStreamARNSchema.infer

export const RoleARNSchema = type('string')
  .and(/arn:aws:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type RoleARN = typeof RoleARNSchema.infer

export const CloudWatchLoggingOptionSchema = type({
  LogStreamARN: type(LogStreamARNSchema).and(
    type('unknown').describe('ARN of the CloudWatch log to receive application messages.'),
  ),
  RoleARN: type(RoleARNSchema).and(
    type('unknown').describe(
      'IAM ARN of the role to use to send application messages. Note: To write application messages to CloudWatch, the IAM role that is used must have the <code>PutLogEvents</code> policy action enabled.',
    ),
  ),
}).describe(
  'Provides a description of CloudWatch logging options, including the log stream Amazon Resource Name (ARN) and the role ARN.',
)

export type CloudWatchLoggingOption = typeof CloudWatchLoggingOptionSchema.infer

export const AddApplicationCloudWatchLoggingOptionRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('The Kinesis Analytics application name.'),
  ),
  CurrentApplicationVersionId: type(ApplicationVersionIdSchema).and(
    type('unknown').describe('The version ID of the Kinesis Analytics application.'),
  ),
  CloudWatchLoggingOption: type(CloudWatchLoggingOptionSchema).and(
    type('unknown').describe(
      'Provides the CloudWatch log stream Amazon Resource Name (ARN) and the IAM role ARN. Note: To write application messages to CloudWatch, the IAM role that is used must have the <code>PutLogEvents</code> policy action enabled.',
    ),
  ),
})

export type AddApplicationCloudWatchLoggingOptionRequest =
  typeof AddApplicationCloudWatchLoggingOptionRequestSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ResourceInUseExceptionSchema = type('unknown')

export type ResourceInUseException = typeof ResourceInUseExceptionSchema.infer

export const InvalidArgumentExceptionSchema = type('unknown')

export type InvalidArgumentException = typeof InvalidArgumentExceptionSchema.infer

export const ConcurrentModificationExceptionSchema = type('unknown')

export type ConcurrentModificationException = typeof ConcurrentModificationExceptionSchema.infer

export const UnsupportedOperationExceptionSchema = type('unknown')

export type UnsupportedOperationException = typeof UnsupportedOperationExceptionSchema.infer

export const AddApplicationInputResponseSchema = type({}).describe('<p/>')

export type AddApplicationInputResponse = typeof AddApplicationInputResponseSchema.infer

export const InAppStreamNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type InAppStreamName = typeof InAppStreamNameSchema.infer

export const ResourceARNSchema = type('string')
  .and(/arn:.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ResourceARN = typeof ResourceARNSchema.infer

export const InputLambdaProcessorSchema = type({
  ResourceARN: type(ResourceARNSchema).and(
    type('unknown').describe(
      '<p>The ARN of the <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a> function that operates on records in the stream.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: AWS Lambda</a> </p> </note>',
    ),
  ),
  RoleARN: type(RoleARNSchema).and(
    type('unknown').describe(
      'The ARN of the IAM role that is used to access the AWS Lambda function.',
    ),
  ),
}).describe(
  'An object that contains the Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a> function that is used to preprocess records in the stream, and the ARN of the IAM role that is used to access the AWS Lambda function. ',
)

export type InputLambdaProcessor = typeof InputLambdaProcessorSchema.infer

export const InputProcessingConfigurationSchema = type({
  InputLambdaProcessor: type(InputLambdaProcessorSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputLambdaProcessor.html">InputLambdaProcessor</a> that is used to preprocess the records in the stream before being processed by your application code.',
    ),
  ),
}).describe(
  'Provides a description of a processor that is used to preprocess the records in the stream before being processed by your application code. Currently, the only input processor available is <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a>.',
)

export type InputProcessingConfiguration = typeof InputProcessingConfigurationSchema.infer

export const KinesisStreamsInputSchema = type({
  ResourceARN: type(ResourceARNSchema).and(
    type('unknown').describe('ARN of the input Amazon Kinesis stream to read.'),
  ),
  RoleARN: type(RoleARNSchema).and(
    type('unknown').describe(
      'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream on your behalf. You need to grant the necessary permissions to this role.',
    ),
  ),
}).describe(
  " Identifies an Amazon Kinesis stream as the streaming source. You provide the stream's Amazon Resource Name (ARN) and an IAM role ARN that enables Amazon Kinesis Analytics to access the stream on your behalf.",
)

export type KinesisStreamsInput = typeof KinesisStreamsInputSchema.infer

export const KinesisFirehoseInputSchema = type({
  ResourceARN: type(ResourceARNSchema).and(
    type('unknown').describe('ARN of the input delivery stream.'),
  ),
  RoleARN: type(RoleARNSchema).and(
    type('unknown').describe(
      'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream on your behalf. You need to make sure that the role has the necessary permissions to access the stream.',
    ),
  ),
}).describe(
  " Identifies an Amazon Kinesis Firehose delivery stream as the streaming source. You provide the delivery stream's Amazon Resource Name (ARN) and an IAM role ARN that enables Amazon Kinesis Analytics to access the stream on your behalf.",
)

export type KinesisFirehoseInput = typeof KinesisFirehoseInputSchema.infer

export const InputParallelismCountSchema = type('number.integer >= 1 & number.integer <= 64')

export type InputParallelismCount = typeof InputParallelismCountSchema.infer

export const InputParallelismSchema = type({
  'Count?': type(InputParallelismCountSchema).and(
    type('unknown').describe(
      'Number of in-application streams to create. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/limits.html">Limits</a>. ',
    ),
  ),
}).describe(
  'Describes the number of in-application streams to create for a given streaming source. For information about parallelism, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-input.html">Configuring Application Input</a>. ',
)

export type InputParallelism = typeof InputParallelismSchema.infer

export const RecordFormatTypeSchema = type("'JSON' | 'CSV'")

export type RecordFormatType = typeof RecordFormatTypeSchema.infer

export const RecordRowPathSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type RecordRowPath = typeof RecordRowPathSchema.infer

export const JSONMappingParametersSchema = type({
  RecordRowPath: type(RecordRowPathSchema).and(
    type('unknown').describe('Path to the top-level parent that contains the records.'),
  ),
}).describe(
  'Provides additional mapping information when JSON is the record format on the streaming source.',
)

export type JSONMappingParameters = typeof JSONMappingParametersSchema.infer

export const RecordRowDelimiterSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type RecordRowDelimiter = typeof RecordRowDelimiterSchema.infer

export const RecordColumnDelimiterSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type RecordColumnDelimiter = typeof RecordColumnDelimiterSchema.infer

export const CSVMappingParametersSchema = type({
  RecordRowDelimiter: type(RecordRowDelimiterSchema).and(
    type('unknown').describe(
      "Row delimiter. For example, in a CSV format, <i>'\\n'</i> is the typical row delimiter.",
    ),
  ),
  RecordColumnDelimiter: type(RecordColumnDelimiterSchema).and(
    type('unknown').describe(
      'Column delimiter. For example, in a CSV format, a comma (",") is the typical column delimiter.',
    ),
  ),
}).describe(
  '<p>Provides additional mapping information when the record format uses delimiters, such as CSV. For example, the following sample records use CSV format, where the records use the <i>\'\\n\'</i> as the row delimiter and a comma (",") as the column delimiter: </p> <p> <code>"name1", "address1"</code> </p> <p> <code>"name2", "address2"</code> </p>',
)

export type CSVMappingParameters = typeof CSVMappingParametersSchema.infer

export const MappingParametersSchema = type({
  'JSONMappingParameters?': type(JSONMappingParametersSchema).and(
    type('unknown').describe(
      'Provides additional mapping information when JSON is the record format on the streaming source.',
    ),
  ),
  'CSVMappingParameters?': type(CSVMappingParametersSchema).and(
    type('unknown').describe(
      'Provides additional mapping information when the record format uses delimiters (for example, CSV).',
    ),
  ),
}).describe(
  'When configuring application input at the time of creating or updating an application, provides additional mapping information specific to the record format (such as JSON, CSV, or record fields delimited by some delimiter) on the streaming source.',
)

export type MappingParameters = typeof MappingParametersSchema.infer

export const RecordFormatSchema = type({
  RecordFormatType: type(RecordFormatTypeSchema).and(
    type('unknown').describe('The type of record format.'),
  ),
  'MappingParameters?': type(MappingParametersSchema).and(
    type('unknown').describe(
      'When configuring application input at the time of creating or updating an application, provides additional mapping information specific to the record format (such as JSON, CSV, or record fields delimited by some delimiter) on the streaming source.',
    ),
  ),
}).describe(
  ' Describes the record format and relevant mapping information that should be applied to schematize the records on the stream. ',
)

export type RecordFormat = typeof RecordFormatSchema.infer

export const RecordEncodingSchema = type('string').and(/UTF-8/)

export type RecordEncoding = typeof RecordEncodingSchema.infer

export const RecordColumnNameSchema = type('string')

export type RecordColumnName = typeof RecordColumnNameSchema.infer

export const RecordColumnMappingSchema = type('string')

export type RecordColumnMapping = typeof RecordColumnMappingSchema.infer

export const RecordColumnSqlTypeSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type RecordColumnSqlType = typeof RecordColumnSqlTypeSchema.infer

export const RecordColumnSchema = type({
  Name: type(RecordColumnNameSchema).and(
    type('unknown').describe(
      'Name of the column created in the in-application input stream or reference table.',
    ),
  ),
  'Mapping?': type(RecordColumnMappingSchema).and(
    type('unknown').describe(
      'Reference to the data element in the streaming input or the reference data source. This element is required if the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_RecordFormat.html#analytics-Type-RecordFormat-RecordFormatTypel">RecordFormatType</a> is <code>JSON</code>.',
    ),
  ),
  SqlType: type(RecordColumnSqlTypeSchema).and(
    type('unknown').describe(
      'Type of column created in the in-application input stream or reference table.',
    ),
  ),
}).describe(
  '<p>Describes the mapping of each data element in the streaming source to the corresponding column in the in-application stream.</p> <p>Also used to describe the format of the reference data source.</p>',
)

export type RecordColumn = typeof RecordColumnSchema.infer

export const RecordColumnsSchema = type(type(RecordColumnSchema).array()).and(
  type('1 <= unknown[] <= 1000'),
)

export type RecordColumns = typeof RecordColumnsSchema.infer

export const SourceSchemaSchema = type({
  RecordFormat: type(RecordFormatSchema).and(
    type('unknown').describe('Specifies the format of the records on the streaming source.'),
  ),
  'RecordEncoding?': type(RecordEncodingSchema).and(
    type('unknown').describe(
      'Specifies the encoding of the records in the streaming source. For example, UTF-8.',
    ),
  ),
  RecordColumns: type(RecordColumnsSchema).and(
    type('unknown').describe('A list of <code>RecordColumn</code> objects.'),
  ),
}).describe(
  'Describes the format of the data in the streaming source, and how each data element maps to corresponding columns created in the in-application stream.',
)

export type SourceSchema = typeof SourceSchemaSchema.infer

export const InputSchema = type({
  NamePrefix: type(InAppStreamNameSchema).and(
    type('unknown').describe(
      'Name prefix to use when creating an in-application stream. Suppose that you specify a prefix "MyInApplicationStream." Amazon Kinesis Analytics then creates one or more (as per the <code>InputParallelism</code> count you specified) in-application streams with names "MyInApplicationStream_001," "MyInApplicationStream_002," and so on. ',
    ),
  ),
  'InputProcessingConfiguration?': type(InputProcessingConfigurationSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputProcessingConfiguration.html">InputProcessingConfiguration</a> for the input. An input processor transforms records as they are received from the stream, before the application\'s SQL code executes. Currently, the only input processing configuration available is <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputLambdaProcessor.html">InputLambdaProcessor</a>.',
    ),
  ),
  'KinesisStreamsInput?': type(KinesisStreamsInputSchema).and(
    type('unknown').describe(
      "<p>If the streaming source is an Amazon Kinesis stream, identifies the stream's Amazon Resource Name (ARN) and an IAM role that enables Amazon Kinesis Analytics to access the stream on your behalf.</p> <p>Note: Either <code>KinesisStreamsInput</code> or <code>KinesisFirehoseInput</code> is required.</p>",
    ),
  ),
  'KinesisFirehoseInput?': type(KinesisFirehoseInputSchema).and(
    type('unknown').describe(
      "<p>If the streaming source is an Amazon Kinesis Firehose delivery stream, identifies the delivery stream's ARN and an IAM role that enables Amazon Kinesis Analytics to access the stream on your behalf.</p> <p>Note: Either <code>KinesisStreamsInput</code> or <code>KinesisFirehoseInput</code> is required.</p>",
    ),
  ),
  'InputParallelism?': type(InputParallelismSchema).and(
    type('unknown').describe(
      '<p>Describes the number of in-application streams to create. </p> <p>Data from your source is routed to these in-application input streams.</p> <p> (see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-input.html">Configuring Application Input</a>.</p>',
    ),
  ),
  InputSchema: type(SourceSchemaSchema).and(
    type('unknown').describe(
      '<p>Describes the format of the data in the streaming source, and how each data element maps to corresponding columns in the in-application stream that is being created.</p> <p>Also used to describe the format of the reference data source.</p>',
    ),
  ),
}).describe(
  'When you configure the application input, you specify the streaming source, the in-application stream name that is created, and the mapping between the two. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-input.html">Configuring Application Input</a>. ',
)

export type Input = typeof InputSchema.infer

export const AddApplicationInputRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe(
      'Name of your existing Amazon Kinesis Analytics application to which you want to add the streaming source.',
    ),
  ),
  CurrentApplicationVersionId: type(ApplicationVersionIdSchema).and(
    type('unknown').describe(
      'Current version of your Amazon Kinesis Analytics application. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to find the current application version.',
    ),
  ),
  Input: type(InputSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_Input.html">Input</a> to add.',
    ),
  ),
}).describe('<p/>')

export type AddApplicationInputRequest = typeof AddApplicationInputRequestSchema.infer

export const CodeValidationExceptionSchema = type('unknown')

export type CodeValidationException = typeof CodeValidationExceptionSchema.infer

export const AddApplicationInputProcessingConfigurationResponseSchema = type({})

export type AddApplicationInputProcessingConfigurationResponse =
  typeof AddApplicationInputProcessingConfigurationResponseSchema.infer

export const IdSchema = type('string')
  .and(/[a-zA-Z0-9_.-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type Id = typeof IdSchema.infer

export const AddApplicationInputProcessingConfigurationRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe(
      'Name of the application to which you want to add the input processing configuration.',
    ),
  ),
  CurrentApplicationVersionId: type(ApplicationVersionIdSchema).and(
    type('unknown').describe(
      'Version of the application to which you want to add the input processing configuration. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned.',
    ),
  ),
  InputId: type(IdSchema).and(
    type('unknown').describe(
      'The ID of the input configuration to add the input processing configuration to. You can get a list of the input IDs for an application using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation.',
    ),
  ),
  InputProcessingConfiguration: type(InputProcessingConfigurationSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputProcessingConfiguration.html">InputProcessingConfiguration</a> to add to the application.',
    ),
  ),
})

export type AddApplicationInputProcessingConfigurationRequest =
  typeof AddApplicationInputProcessingConfigurationRequestSchema.infer

export const AddApplicationOutputResponseSchema = type({}).describe('<p/>')

export type AddApplicationOutputResponse = typeof AddApplicationOutputResponseSchema.infer

export const KinesisStreamsOutputSchema = type({
  ResourceARN: type(ResourceARNSchema).and(
    type('unknown').describe('ARN of the destination Amazon Kinesis stream to write to.'),
  ),
  RoleARN: type(RoleARNSchema).and(
    type('unknown').describe(
      'ARN of the IAM role that Amazon Kinesis Analytics can assume to write to the destination stream on your behalf. You need to grant the necessary permissions to this role.',
    ),
  ),
}).describe(
  'When configuring application output, identifies an Amazon Kinesis stream as the destination. You provide the stream Amazon Resource Name (ARN) and also an IAM role ARN that Amazon Kinesis Analytics can use to write to the stream on your behalf.',
)

export type KinesisStreamsOutput = typeof KinesisStreamsOutputSchema.infer

export const KinesisFirehoseOutputSchema = type({
  ResourceARN: type(ResourceARNSchema).and(
    type('unknown').describe(
      'ARN of the destination Amazon Kinesis Firehose delivery stream to write to.',
    ),
  ),
  RoleARN: type(RoleARNSchema).and(
    type('unknown').describe(
      'ARN of the IAM role that Amazon Kinesis Analytics can assume to write to the destination stream on your behalf. You need to grant the necessary permissions to this role.',
    ),
  ),
}).describe(
  'When configuring application output, identifies an Amazon Kinesis Firehose delivery stream as the destination. You provide the stream Amazon Resource Name (ARN) and an IAM role that enables Amazon Kinesis Analytics to write to the stream on your behalf.',
)

export type KinesisFirehoseOutput = typeof KinesisFirehoseOutputSchema.infer

export const LambdaOutputSchema = type({
  ResourceARN: type(ResourceARNSchema).and(
    type('unknown').describe(
      '<p>Amazon Resource Name (ARN) of the destination Lambda function to write to.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: AWS Lambda</a> </p> </note>',
    ),
  ),
  RoleARN: type(RoleARNSchema).and(
    type('unknown').describe(
      'ARN of the IAM role that Amazon Kinesis Analytics can assume to write to the destination function on your behalf. You need to grant the necessary permissions to this role. ',
    ),
  ),
}).describe(
  'When configuring application output, identifies an AWS Lambda function as the destination. You provide the function Amazon Resource Name (ARN) and also an IAM role ARN that Amazon Kinesis Analytics can use to write to the function on your behalf. ',
)

export type LambdaOutput = typeof LambdaOutputSchema.infer

export const DestinationSchemaSchema = type({
  RecordFormatType: type(RecordFormatTypeSchema).and(
    type('unknown').describe('Specifies the format of the records on the output stream.'),
  ),
}).describe(
  'Describes the data format when records are written to the destination. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-output.html">Configuring Application Output</a>. ',
)

export type DestinationSchema = typeof DestinationSchemaSchema.infer

export const OutputSchema = type({
  Name: type(InAppStreamNameSchema).and(
    type('unknown').describe('Name of the in-application stream.'),
  ),
  'KinesisStreamsOutput?': type(KinesisStreamsOutputSchema).and(
    type('unknown').describe('Identifies an Amazon Kinesis stream as the destination.'),
  ),
  'KinesisFirehoseOutput?': type(KinesisFirehoseOutputSchema).and(
    type('unknown').describe(
      'Identifies an Amazon Kinesis Firehose delivery stream as the destination.',
    ),
  ),
  'LambdaOutput?': type(LambdaOutputSchema).and(
    type('unknown').describe('Identifies an AWS Lambda function as the destination.'),
  ),
  DestinationSchema: type(DestinationSchemaSchema).and(
    type('unknown').describe(
      'Describes the data format when records are written to the destination. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-output.html">Configuring Application Output</a>.',
    ),
  ),
}).describe(
  '<p> Describes application output configuration in which you identify an in-application stream and a destination where you want the in-application stream data to be written. The destination can be an Amazon Kinesis stream or an Amazon Kinesis Firehose delivery stream. </p> <p/> <p>For limits on how many destinations an application can write and other limitations, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/limits.html">Limits</a>. </p>',
)

export type Output = typeof OutputSchema.infer

export const AddApplicationOutputRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe(
      'Name of the application to which you want to add the output configuration.',
    ),
  ),
  CurrentApplicationVersionId: type(ApplicationVersionIdSchema).and(
    type('unknown').describe(
      'Version of the application to which you want to add the output configuration. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned. ',
    ),
  ),
  Output: type(OutputSchema).and(
    type('unknown').describe(
      'An array of objects, each describing one output configuration. In the output configuration, you specify the name of an in-application stream, a destination (that is, an Amazon Kinesis stream, an Amazon Kinesis Firehose delivery stream, or an AWS Lambda function), and record the formation to use when writing to the destination.',
    ),
  ),
}).describe('<p/>')

export type AddApplicationOutputRequest = typeof AddApplicationOutputRequestSchema.infer

export const AddApplicationReferenceDataSourceResponseSchema = type({}).describe('<p/>')

export type AddApplicationReferenceDataSourceResponse =
  typeof AddApplicationReferenceDataSourceResponseSchema.infer

export const InAppTableNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type InAppTableName = typeof InAppTableNameSchema.infer

export const BucketARNSchema = type('string')
  .and(/arn:.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type BucketARN = typeof BucketARNSchema.infer

export const FileKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type FileKey = typeof FileKeySchema.infer

export const S3ReferenceDataSourceSchema = type({
  BucketARN: type(BucketARNSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the S3 bucket.'),
  ),
  FileKey: type(FileKeySchema).and(
    type('unknown').describe('Object key name containing reference data.'),
  ),
  ReferenceRoleARN: type(RoleARNSchema).and(
    type('unknown').describe(
      'ARN of the IAM role that the service can assume to read data on your behalf. This role must have permission for the <code>s3:GetObject</code> action on the object and trust policy that allows Amazon Kinesis Analytics service principal to assume this role.',
    ),
  ),
}).describe(
  '<p>Identifies the S3 bucket and object that contains the reference data. Also identifies the IAM role Amazon Kinesis Analytics can assume to read this object on your behalf.</p> <p>An Amazon Kinesis Analytics application loads reference data only once. If the data changes, you call the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_UpdateApplication.html">UpdateApplication</a> operation to trigger reloading of data into your application.</p>',
)

export type S3ReferenceDataSource = typeof S3ReferenceDataSourceSchema.infer

export const ReferenceDataSourceSchema = type({
  TableName: type(InAppTableNameSchema).and(
    type('unknown').describe('Name of the in-application table to create.'),
  ),
  'S3ReferenceDataSource?': type(S3ReferenceDataSourceSchema).and(
    type('unknown').describe(
      'Identifies the S3 bucket and object that contains the reference data. Also identifies the IAM role Amazon Kinesis Analytics can assume to read this object on your behalf. An Amazon Kinesis Analytics application loads reference data only once. If the data changes, you call the <code>UpdateApplication</code> operation to trigger reloading of data into your application. ',
    ),
  ),
  ReferenceSchema: type(SourceSchemaSchema).and(
    type('unknown').describe(
      'Describes the format of the data in the streaming source, and how each data element maps to corresponding columns created in the in-application stream.',
    ),
  ),
}).describe(
  'Describes the reference data source by providing the source information (S3 bucket name and object key name), the resulting in-application table name that is created, and the necessary schema to map the data elements in the Amazon S3 object to the in-application table.',
)

export type ReferenceDataSource = typeof ReferenceDataSourceSchema.infer

export const AddApplicationReferenceDataSourceRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('Name of an existing application.'),
  ),
  CurrentApplicationVersionId: type(ApplicationVersionIdSchema).and(
    type('unknown').describe(
      'Version of the application for which you are adding the reference data source. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned.',
    ),
  ),
  ReferenceDataSource: type(ReferenceDataSourceSchema).and(
    type('unknown').describe(
      'The reference data source can be an object in your Amazon S3 bucket. Amazon Kinesis Analytics reads the object and copies the data into the in-application table that is created. You provide an S3 bucket, object key name, and the resulting in-application table that is created. You must also provide an IAM role with the necessary permissions that Amazon Kinesis Analytics can assume to read the object from your S3 bucket on your behalf.',
    ),
  ),
}).describe('<p/>')

export type AddApplicationReferenceDataSourceRequest =
  typeof AddApplicationReferenceDataSourceRequestSchema.infer

export const ApplicationStatusSchema = type(
  "'DELETING' | 'STARTING' | 'STOPPING' | 'READY' | 'RUNNING' | 'UPDATING'",
)

export type ApplicationStatus = typeof ApplicationStatusSchema.infer

export const ApplicationSummarySchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('Name of the application.'),
  ),
  ApplicationARN: type(ResourceARNSchema).and(type('unknown').describe('ARN of the application.')),
  ApplicationStatus: type(ApplicationStatusSchema).and(
    type('unknown').describe('Status of the application.'),
  ),
}).describe(
  '<note> <p>This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see <a href="/kinesisanalytics/latest/apiv2/Welcome.html">Amazon Kinesis Data Analytics API V2 Documentation</a>.</p> </note> <p>Provides application summary information, including the application Amazon Resource Name (ARN), name, and status.</p>',
)

export type ApplicationSummary = typeof ApplicationSummarySchema.infer

export const CreateApplicationResponseSchema = type({
  ApplicationSummary: type(ApplicationSummarySchema).and(
    type('unknown').describe(
      'In response to your <code>CreateApplication</code> request, Amazon Kinesis Analytics returns a response with a summary of the application it created, including the application Amazon Resource Name (ARN), name, and status.',
    ),
  ),
}).describe('TBD')

export type CreateApplicationResponse = typeof CreateApplicationResponseSchema.infer

export const ApplicationDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ApplicationDescription = typeof ApplicationDescriptionSchema.infer

export const InputsSchema = type(InputSchema).array()

export type Inputs = typeof InputsSchema.infer

export const OutputsSchema = type(OutputSchema).array()

export type Outputs = typeof OutputsSchema.infer

export const CloudWatchLoggingOptionsSchema = type(CloudWatchLoggingOptionSchema).array()

export type CloudWatchLoggingOptions = typeof CloudWatchLoggingOptionsSchema.infer

export const ApplicationCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 102400 || ctx.mustBe('at most 102400 characters'))

export type ApplicationCode = typeof ApplicationCodeSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(type('unknown').describe('The key of the key-value tag.')),
  'Value?': type(TagValueSchema).and(
    type('unknown').describe('The value of the key-value tag. The value is optional.'),
  ),
}).describe(
  'A key-value pair (the value is optional) that you can define and assign to AWS resources. If you specify a tag that already exists, the tag value is replaced with the value that you specify in the request. Note that the maximum number of application tags includes system tags. The maximum number of user-defined application tags is 50. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-tagging.html">Using Tagging</a>.',
)

export type Tag = typeof TagSchema.infer

export const TagsSchema = type(type(TagSchema).array()).and(type('1 <= unknown[] <= 200'))

export type Tags = typeof TagsSchema.infer

export const CreateApplicationRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe(
      'Name of your Amazon Kinesis Analytics application (for example, <code>sample-app</code>).',
    ),
  ),
  'ApplicationDescription?': type(ApplicationDescriptionSchema).and(
    type('unknown').describe('Summary description of the application.'),
  ),
  'Inputs?': type(InputsSchema).and(
    type('unknown').describe(
      '<p>Use this parameter to configure the application input.</p> <p>You can configure your application to receive input from a single streaming source. In this configuration, you map this streaming source to an in-application stream that is created. Your application code can then query the in-application stream like a table (you can think of it as a constantly updating table).</p> <p>For the streaming source, you provide its Amazon Resource Name (ARN) and format of data on the stream (for example, JSON, CSV, etc.). You also must provide an IAM role that Amazon Kinesis Analytics can assume to read this stream on your behalf.</p> <p>To create the in-application stream, you need to specify a schema to transform your data into a schematized version used in SQL. In the schema, you provide the necessary mapping of the data elements in the streaming source to record columns in the in-app stream.</p>',
    ),
  ),
  'Outputs?': type(OutputsSchema).and(
    type('unknown').describe(
      '<p>You can configure application output to write data from any of the in-application streams to up to three destinations.</p> <p>These destinations can be Amazon Kinesis streams, Amazon Kinesis Firehose delivery streams, AWS Lambda destinations, or any combination of the three.</p> <p>In the configuration, you specify the in-application stream name, the destination stream or Lambda function Amazon Resource Name (ARN), and the format to use when writing data. You must also provide an IAM role that Amazon Kinesis Analytics can assume to write to the destination stream or Lambda function on your behalf.</p> <p>In the output configuration, you also provide the output stream or Lambda function ARN. For stream destinations, you provide the format of data in the stream (for example, JSON, CSV). You also must provide an IAM role that Amazon Kinesis Analytics can assume to write to the stream or Lambda function on your behalf.</p>',
    ),
  ),
  'CloudWatchLoggingOptions?': type(CloudWatchLoggingOptionsSchema).and(
    type('unknown').describe(
      'Use this parameter to configure a CloudWatch log stream to monitor application configuration errors. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/cloudwatch-logs.html">Working with Amazon CloudWatch Logs</a>.',
    ),
  ),
  'ApplicationCode?': type(ApplicationCodeSchema).and(
    type('unknown').describe(
      '<p>One or more SQL statements that read input data, transform it, and generate output. For example, you can write a SQL statement that reads data from one in-application stream, generates a running average of the number of advertisement clicks by vendor, and insert resulting rows in another in-application stream using pumps. For more information about the typical pattern, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-app-code.html">Application Code</a>. </p> <p>You can provide such series of SQL statements, where output of one statement can be used as the input for the next statement. You store intermediate results by creating in-application streams and pumps.</p> <p>Note that the application code must create the streams with names specified in the <code>Outputs</code>. For example, if your <code>Outputs</code> defines output streams named <code>ExampleOutputStream1</code> and <code>ExampleOutputStream2</code>, then your application code must create these streams. </p>',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A list of one or more tags to assign to the application. A tag is a key-value pair that identifies an application. Note that the maximum number of application tags includes system tags. The maximum number of user-defined application tags is 50. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-tagging.html">Using Tagging</a>.',
    ),
  ),
}).describe('TBD')

export type CreateApplicationRequest = typeof CreateApplicationRequestSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const TooManyTagsExceptionSchema = type('unknown')

export type TooManyTagsException = typeof TooManyTagsExceptionSchema.infer

export const DeleteApplicationResponseSchema = type({}).describe('<p/>')

export type DeleteApplicationResponse = typeof DeleteApplicationResponseSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const DeleteApplicationRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('Name of the Amazon Kinesis Analytics application to delete.'),
  ),
  CreateTimestamp: type(TimestampSchema).and(
    type('unknown').describe(
      ' You can use the <code>DescribeApplication</code> operation to get this value. ',
    ),
  ),
}).describe('<p/>')

export type DeleteApplicationRequest = typeof DeleteApplicationRequestSchema.infer

export const DeleteApplicationCloudWatchLoggingOptionResponseSchema = type({})

export type DeleteApplicationCloudWatchLoggingOptionResponse =
  typeof DeleteApplicationCloudWatchLoggingOptionResponseSchema.infer

export const DeleteApplicationCloudWatchLoggingOptionRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('The Kinesis Analytics application name.'),
  ),
  CurrentApplicationVersionId: type(ApplicationVersionIdSchema).and(
    type('unknown').describe('The version ID of the Kinesis Analytics application.'),
  ),
  CloudWatchLoggingOptionId: type(IdSchema).and(
    type('unknown').describe(
      'The <code>CloudWatchLoggingOptionId</code> of the CloudWatch logging option to delete. You can get the <code>CloudWatchLoggingOptionId</code> by using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation. ',
    ),
  ),
})

export type DeleteApplicationCloudWatchLoggingOptionRequest =
  typeof DeleteApplicationCloudWatchLoggingOptionRequestSchema.infer

export const DeleteApplicationInputProcessingConfigurationResponseSchema = type({})

export type DeleteApplicationInputProcessingConfigurationResponse =
  typeof DeleteApplicationInputProcessingConfigurationResponseSchema.infer

export const DeleteApplicationInputProcessingConfigurationRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('The Kinesis Analytics application name.'),
  ),
  CurrentApplicationVersionId: type(ApplicationVersionIdSchema).and(
    type('unknown').describe('The version ID of the Kinesis Analytics application.'),
  ),
  InputId: type(IdSchema).and(
    type('unknown').describe(
      'The ID of the input configuration from which to delete the input processing configuration. You can get a list of the input IDs for an application by using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation.',
    ),
  ),
})

export type DeleteApplicationInputProcessingConfigurationRequest =
  typeof DeleteApplicationInputProcessingConfigurationRequestSchema.infer

export const DeleteApplicationOutputResponseSchema = type({}).describe('<p/>')

export type DeleteApplicationOutputResponse = typeof DeleteApplicationOutputResponseSchema.infer

export const DeleteApplicationOutputRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('Amazon Kinesis Analytics application name.'),
  ),
  CurrentApplicationVersionId: type(ApplicationVersionIdSchema).and(
    type('unknown').describe(
      'Amazon Kinesis Analytics application version. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned. ',
    ),
  ),
  OutputId: type(IdSchema).and(
    type('unknown').describe(
      'The ID of the configuration to delete. Each output configuration that is added to the application, either when the application is created or later using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_AddApplicationOutput.html">AddApplicationOutput</a> operation, has a unique ID. You need to provide the ID to uniquely identify the output configuration that you want to delete from the application configuration. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get the specific <code>OutputId</code>. ',
    ),
  ),
}).describe('<p/>')

export type DeleteApplicationOutputRequest = typeof DeleteApplicationOutputRequestSchema.infer

export const DeleteApplicationReferenceDataSourceResponseSchema = type({})

export type DeleteApplicationReferenceDataSourceResponse =
  typeof DeleteApplicationReferenceDataSourceResponseSchema.infer

export const DeleteApplicationReferenceDataSourceRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('Name of an existing application.'),
  ),
  CurrentApplicationVersionId: type(ApplicationVersionIdSchema).and(
    type('unknown').describe(
      'Version of the application. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned.',
    ),
  ),
  ReferenceId: type(IdSchema).and(
    type('unknown').describe(
      'ID of the reference data source. When you add a reference data source to your application using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_AddApplicationReferenceDataSource.html">AddApplicationReferenceDataSource</a>, Amazon Kinesis Analytics assigns an ID. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get the reference ID. ',
    ),
  ),
})

export type DeleteApplicationReferenceDataSourceRequest =
  typeof DeleteApplicationReferenceDataSourceRequestSchema.infer

export const InAppStreamNamesSchema = type(InAppStreamNameSchema).array()

export type InAppStreamNames = typeof InAppStreamNamesSchema.infer

export const InputLambdaProcessorDescriptionSchema = type({
  'ResourceARN?': type(ResourceARNSchema).and(
    type('unknown').describe(
      'The ARN of the <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a> function that is used to preprocess the records in the stream.',
    ),
  ),
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      'The ARN of the IAM role that is used to access the AWS Lambda function.',
    ),
  ),
}).describe(
  'An object that contains the Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a> function that is used to preprocess records in the stream, and the ARN of the IAM role that is used to access the AWS Lambda expression.',
)

export type InputLambdaProcessorDescription = typeof InputLambdaProcessorDescriptionSchema.infer

export const InputProcessingConfigurationDescriptionSchema = type({
  'InputLambdaProcessorDescription?': type(InputLambdaProcessorDescriptionSchema).and(
    type('unknown').describe(
      'Provides configuration information about the associated <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputLambdaProcessorDescription.html">InputLambdaProcessorDescription</a>.',
    ),
  ),
}).describe(
  'Provides configuration information about an input processor. Currently, the only input processor available is <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a>.',
)

export type InputProcessingConfigurationDescription =
  typeof InputProcessingConfigurationDescriptionSchema.infer

export const KinesisStreamsInputDescriptionSchema = type({
  'ResourceARN?': type(ResourceARNSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the Amazon Kinesis stream.'),
  ),
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream.',
    ),
  ),
}).describe(
  ' Describes the Amazon Kinesis stream that is configured as the streaming source in the application input configuration. ',
)

export type KinesisStreamsInputDescription = typeof KinesisStreamsInputDescriptionSchema.infer

export const KinesisFirehoseInputDescriptionSchema = type({
  'ResourceARN?': type(ResourceARNSchema).and(
    type('unknown').describe(
      'Amazon Resource Name (ARN) of the Amazon Kinesis Firehose delivery stream.',
    ),
  ),
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      'ARN of the IAM role that Amazon Kinesis Analytics assumes to access the stream.',
    ),
  ),
}).describe(
  ' Describes the Amazon Kinesis Firehose delivery stream that is configured as the streaming source in the application input configuration. ',
)

export type KinesisFirehoseInputDescription = typeof KinesisFirehoseInputDescriptionSchema.infer

export const InputStartingPositionSchema = type("'NOW' | 'TRIM_HORIZON' | 'LAST_STOPPED_POINT'")

export type InputStartingPosition = typeof InputStartingPositionSchema.infer

export const InputStartingPositionConfigurationSchema = type({
  'InputStartingPosition?': type(InputStartingPositionSchema).and(
    type('unknown').describe(
      '<p>The starting position on the stream.</p> <ul> <li> <p> <code>NOW</code> - Start reading just after the most recent record in the stream, start at the request time stamp that the customer issued.</p> </li> <li> <p> <code>TRIM_HORIZON</code> - Start reading at the last untrimmed record in the stream, which is the oldest record available in the stream. This option is not available for an Amazon Kinesis Firehose delivery stream.</p> </li> <li> <p> <code>LAST_STOPPED_POINT</code> - Resume reading from where the application last stopped reading.</p> </li> </ul>',
    ),
  ),
}).describe('Describes the point at which the application reads from the streaming source.')

export type InputStartingPositionConfiguration =
  typeof InputStartingPositionConfigurationSchema.infer

export const InputDescriptionSchema = type({
  'InputId?': type(IdSchema).and(
    type('unknown').describe(
      'Input ID associated with the application input. This is the ID that Amazon Kinesis Analytics assigns to each input configuration you add to your application. ',
    ),
  ),
  'NamePrefix?': type(InAppStreamNameSchema).and(
    type('unknown').describe('In-application name prefix.'),
  ),
  'InAppStreamNames?': type(InAppStreamNamesSchema).and(
    type('unknown').describe(
      'Returns the in-application stream names that are mapped to the stream source.',
    ),
  ),
  'InputProcessingConfigurationDescription?': type(
    InputProcessingConfigurationDescriptionSchema,
  ).and(
    type('unknown').describe(
      "The description of the preprocessor that executes on records in this input before the application's code is run.",
    ),
  ),
  'KinesisStreamsInputDescription?': type(KinesisStreamsInputDescriptionSchema).and(
    type('unknown').describe(
      "If an Amazon Kinesis stream is configured as streaming source, provides Amazon Kinesis stream's Amazon Resource Name (ARN) and an IAM role that enables Amazon Kinesis Analytics to access the stream on your behalf.",
    ),
  ),
  'KinesisFirehoseInputDescription?': type(KinesisFirehoseInputDescriptionSchema).and(
    type('unknown').describe(
      "If an Amazon Kinesis Firehose delivery stream is configured as a streaming source, provides the delivery stream's ARN and an IAM role that enables Amazon Kinesis Analytics to access the stream on your behalf.",
    ),
  ),
  'InputSchema?': type(SourceSchemaSchema).and(
    type('unknown').describe(
      'Describes the format of the data in the streaming source, and how each data element maps to corresponding columns in the in-application stream that is being created. ',
    ),
  ),
  'InputParallelism?': type(InputParallelismSchema).and(
    type('unknown').describe(
      'Describes the configured parallelism (number of in-application streams mapped to the streaming source).',
    ),
  ),
  'InputStartingPositionConfiguration?': type(InputStartingPositionConfigurationSchema).and(
    type('unknown').describe(
      'Point at which the application is configured to read from the input stream.',
    ),
  ),
}).describe(
  'Describes the application input configuration. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-input.html">Configuring Application Input</a>. ',
)

export type InputDescription = typeof InputDescriptionSchema.infer

export const InputDescriptionsSchema = type(InputDescriptionSchema).array()

export type InputDescriptions = typeof InputDescriptionsSchema.infer

export const KinesisStreamsOutputDescriptionSchema = type({
  'ResourceARN?': type(ResourceARNSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the Amazon Kinesis stream.'),
  ),
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream.',
    ),
  ),
}).describe(
  ' For an application output, describes the Amazon Kinesis stream configured as its destination. ',
)

export type KinesisStreamsOutputDescription = typeof KinesisStreamsOutputDescriptionSchema.infer

export const KinesisFirehoseOutputDescriptionSchema = type({
  'ResourceARN?': type(ResourceARNSchema).and(
    type('unknown').describe(
      'Amazon Resource Name (ARN) of the Amazon Kinesis Firehose delivery stream.',
    ),
  ),
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream.',
    ),
  ),
}).describe(
  ' For an application output, describes the Amazon Kinesis Firehose delivery stream configured as its destination. ',
)

export type KinesisFirehoseOutputDescription = typeof KinesisFirehoseOutputDescriptionSchema.infer

export const LambdaOutputDescriptionSchema = type({
  'ResourceARN?': type(ResourceARNSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the destination Lambda function.'),
  ),
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      'ARN of the IAM role that Amazon Kinesis Analytics can assume to write to the destination function.',
    ),
  ),
}).describe(
  'For an application output, describes the AWS Lambda function configured as its destination. ',
)

export type LambdaOutputDescription = typeof LambdaOutputDescriptionSchema.infer

export const OutputDescriptionSchema = type({
  'OutputId?': type(IdSchema).and(
    type('unknown').describe('A unique identifier for the output configuration.'),
  ),
  'Name?': type(InAppStreamNameSchema).and(
    type('unknown').describe('Name of the in-application stream configured as output.'),
  ),
  'KinesisStreamsOutputDescription?': type(KinesisStreamsOutputDescriptionSchema).and(
    type('unknown').describe(
      'Describes Amazon Kinesis stream configured as the destination where output is written.',
    ),
  ),
  'KinesisFirehoseOutputDescription?': type(KinesisFirehoseOutputDescriptionSchema).and(
    type('unknown').describe(
      'Describes the Amazon Kinesis Firehose delivery stream configured as the destination where output is written.',
    ),
  ),
  'LambdaOutputDescription?': type(LambdaOutputDescriptionSchema).and(
    type('unknown').describe(
      'Describes the AWS Lambda function configured as the destination where output is written.',
    ),
  ),
  'DestinationSchema?': type(DestinationSchemaSchema).and(
    type('unknown').describe('Data format used for writing data to the destination.'),
  ),
}).describe(
  'Describes the application output configuration, which includes the in-application stream name and the destination where the stream data is written. The destination can be an Amazon Kinesis stream or an Amazon Kinesis Firehose delivery stream. ',
)

export type OutputDescription = typeof OutputDescriptionSchema.infer

export const OutputDescriptionsSchema = type(OutputDescriptionSchema).array()

export type OutputDescriptions = typeof OutputDescriptionsSchema.infer

export const S3ReferenceDataSourceDescriptionSchema = type({
  BucketARN: type(BucketARNSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the S3 bucket.'),
  ),
  FileKey: type(FileKeySchema).and(type('unknown').describe('Amazon S3 object key name.')),
  ReferenceRoleARN: type(RoleARNSchema).and(
    type('unknown').describe(
      'ARN of the IAM role that Amazon Kinesis Analytics can assume to read the Amazon S3 object on your behalf to populate the in-application reference table.',
    ),
  ),
}).describe('Provides the bucket name and object key name that stores the reference data.')

export type S3ReferenceDataSourceDescription = typeof S3ReferenceDataSourceDescriptionSchema.infer

export const ReferenceDataSourceDescriptionSchema = type({
  ReferenceId: type(IdSchema).and(
    type('unknown').describe(
      'ID of the reference data source. This is the ID that Amazon Kinesis Analytics assigns when you add the reference data source to your application using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_AddApplicationReferenceDataSource.html">AddApplicationReferenceDataSource</a> operation.',
    ),
  ),
  TableName: type(InAppTableNameSchema).and(
    type('unknown').describe(
      'The in-application table name created by the specific reference data source configuration.',
    ),
  ),
  S3ReferenceDataSourceDescription: type(S3ReferenceDataSourceDescriptionSchema).and(
    type('unknown').describe(
      'Provides the S3 bucket name, the object key name that contains the reference data. It also provides the Amazon Resource Name (ARN) of the IAM role that Amazon Kinesis Analytics can assume to read the Amazon S3 object and populate the in-application reference table.',
    ),
  ),
  'ReferenceSchema?': type(SourceSchemaSchema).and(
    type('unknown').describe(
      'Describes the format of the data in the streaming source, and how each data element maps to corresponding columns created in the in-application stream.',
    ),
  ),
}).describe('Describes the reference data source configured for an application.')

export type ReferenceDataSourceDescription = typeof ReferenceDataSourceDescriptionSchema.infer

export const ReferenceDataSourceDescriptionsSchema = type(
  ReferenceDataSourceDescriptionSchema,
).array()

export type ReferenceDataSourceDescriptions = typeof ReferenceDataSourceDescriptionsSchema.infer

export const CloudWatchLoggingOptionDescriptionSchema = type({
  'CloudWatchLoggingOptionId?': type(IdSchema).and(
    type('unknown').describe('ID of the CloudWatch logging option description.'),
  ),
  LogStreamARN: type(LogStreamARNSchema).and(
    type('unknown').describe('ARN of the CloudWatch log to receive application messages.'),
  ),
  RoleARN: type(RoleARNSchema).and(
    type('unknown').describe(
      'IAM ARN of the role to use to send application messages. Note: To write application messages to CloudWatch, the IAM role used must have the <code>PutLogEvents</code> policy action enabled.',
    ),
  ),
}).describe('Description of the CloudWatch logging option.')

export type CloudWatchLoggingOptionDescription =
  typeof CloudWatchLoggingOptionDescriptionSchema.infer

export const CloudWatchLoggingOptionDescriptionsSchema = type(
  CloudWatchLoggingOptionDescriptionSchema,
).array()

export type CloudWatchLoggingOptionDescriptions =
  typeof CloudWatchLoggingOptionDescriptionsSchema.infer

export const ApplicationDetailSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('Name of the application.'),
  ),
  'ApplicationDescription?': type(ApplicationDescriptionSchema).and(
    type('unknown').describe('Description of the application.'),
  ),
  ApplicationARN: type(ResourceARNSchema).and(type('unknown').describe('ARN of the application.')),
  ApplicationStatus: type(ApplicationStatusSchema).and(
    type('unknown').describe('Status of the application.'),
  ),
  'CreateTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('Time stamp when the application version was created.'),
  ),
  'LastUpdateTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('Time stamp when the application was last updated.'),
  ),
  'InputDescriptions?': type(InputDescriptionsSchema).and(
    type('unknown').describe(
      'Describes the application input configuration. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-input.html">Configuring Application Input</a>. ',
    ),
  ),
  'OutputDescriptions?': type(OutputDescriptionsSchema).and(
    type('unknown').describe(
      'Describes the application output configuration. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-output.html">Configuring Application Output</a>. ',
    ),
  ),
  'ReferenceDataSourceDescriptions?': type(ReferenceDataSourceDescriptionsSchema).and(
    type('unknown').describe(
      'Describes reference data sources configured for the application. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-input.html">Configuring Application Input</a>. ',
    ),
  ),
  'CloudWatchLoggingOptionDescriptions?': type(CloudWatchLoggingOptionDescriptionsSchema).and(
    type('unknown').describe(
      'Describes the CloudWatch log streams that are configured to receive application messages. For more information about using CloudWatch log streams with Amazon Kinesis Analytics applications, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/cloudwatch-logs.html">Working with Amazon CloudWatch Logs</a>. ',
    ),
  ),
  'ApplicationCode?': type(ApplicationCodeSchema).and(
    type('unknown').describe(
      'Returns the application code that you provided to perform data analysis on any of the in-application streams in your application.',
    ),
  ),
  ApplicationVersionId: type(ApplicationVersionIdSchema).and(
    type('unknown').describe('Provides the current application version.'),
  ),
}).describe(
  '<note> <p>This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see <a href="/kinesisanalytics/latest/apiv2/Welcome.html">Amazon Kinesis Data Analytics API V2 Documentation</a>.</p> </note> <p>Provides a description of the application, including the application Amazon Resource Name (ARN), status, latest version, and input and output configuration.</p>',
)

export type ApplicationDetail = typeof ApplicationDetailSchema.infer

export const DescribeApplicationResponseSchema = type({
  ApplicationDetail: type(ApplicationDetailSchema).and(
    type('unknown').describe(
      'Provides a description of the application, such as the application Amazon Resource Name (ARN), status, latest version, and input and output configuration details.',
    ),
  ),
}).describe('<p/>')

export type DescribeApplicationResponse = typeof DescribeApplicationResponseSchema.infer

export const DescribeApplicationRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('Name of the application.'),
  ),
}).describe('<p/>')

export type DescribeApplicationRequest = typeof DescribeApplicationRequestSchema.infer

export const ParsedInputRecordFieldSchema = type('string')

export type ParsedInputRecordField = typeof ParsedInputRecordFieldSchema.infer

export const ParsedInputRecordSchema = type(ParsedInputRecordFieldSchema).array()

export type ParsedInputRecord = typeof ParsedInputRecordSchema.infer

export const ParsedInputRecordsSchema = type(ParsedInputRecordSchema).array()

export type ParsedInputRecords = typeof ParsedInputRecordsSchema.infer

export const ProcessedInputRecordSchema = type('string')

export type ProcessedInputRecord = typeof ProcessedInputRecordSchema.infer

export const ProcessedInputRecordsSchema = type(ProcessedInputRecordSchema).array()

export type ProcessedInputRecords = typeof ProcessedInputRecordsSchema.infer

export const RawInputRecordSchema = type('string')

export type RawInputRecord = typeof RawInputRecordSchema.infer

export const RawInputRecordsSchema = type(RawInputRecordSchema).array()

export type RawInputRecords = typeof RawInputRecordsSchema.infer

export const DiscoverInputSchemaResponseSchema = type({
  'InputSchema?': type(SourceSchemaSchema).and(
    type('unknown').describe(
      'Schema inferred from the streaming source. It identifies the format of the data in the streaming source and how each data element maps to corresponding columns in the in-application stream that you can create.',
    ),
  ),
  'ParsedInputRecords?': type(ParsedInputRecordsSchema).and(
    type('unknown').describe(
      'An array of elements, where each element corresponds to a row in a stream record (a stream record can have more than one row).',
    ),
  ),
  'ProcessedInputRecords?': type(ProcessedInputRecordsSchema).and(
    type('unknown').describe(
      'Stream data that was modified by the processor specified in the <code>InputProcessingConfiguration</code> parameter.',
    ),
  ),
  'RawInputRecords?': type(RawInputRecordsSchema).and(
    type('unknown').describe('Raw stream data that was sampled to infer the schema.'),
  ),
}).describe('<p/>')

export type DiscoverInputSchemaResponse = typeof DiscoverInputSchemaResponseSchema.infer

export const S3ConfigurationSchema = type({
  RoleARN: type(RoleARNSchema).and(
    type('unknown').describe('IAM ARN of the role used to access the data.'),
  ),
  BucketARN: type(BucketARNSchema).and(
    type('unknown').describe('ARN of the S3 bucket that contains the data.'),
  ),
  FileKey: type(FileKeySchema).and(
    type('unknown').describe('The name of the object that contains the data.'),
  ),
}).describe(
  'Provides a description of an Amazon S3 data source, including the Amazon Resource Name (ARN) of the S3 bucket, the ARN of the IAM role that is used to access the bucket, and the name of the Amazon S3 object that contains the data.',
)

export type S3Configuration = typeof S3ConfigurationSchema.infer

export const DiscoverInputSchemaRequestSchema = type({
  'ResourceARN?': type(ResourceARNSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the streaming source.'),
  ),
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream on your behalf.',
    ),
  ),
  'InputStartingPositionConfiguration?': type(InputStartingPositionConfigurationSchema).and(
    type('unknown').describe(
      'Point at which you want Amazon Kinesis Analytics to start reading records from the specified streaming source discovery purposes.',
    ),
  ),
  'S3Configuration?': type(S3ConfigurationSchema).and(
    type('unknown').describe(
      'Specify this parameter to discover a schema from data in an Amazon S3 object.',
    ),
  ),
  'InputProcessingConfiguration?': type(InputProcessingConfigurationSchema).and(
    type('unknown').describe(
      'The <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputProcessingConfiguration.html">InputProcessingConfiguration</a> to use to preprocess the records before discovering the schema of the records.',
    ),
  ),
})

export type DiscoverInputSchemaRequest = typeof DiscoverInputSchemaRequestSchema.infer

export const UnableToDetectSchemaExceptionSchema = type('unknown')

export type UnableToDetectSchemaException = typeof UnableToDetectSchemaExceptionSchema.infer

export const ResourceProvisionedThroughputExceededExceptionSchema = type('unknown')

export type ResourceProvisionedThroughputExceededException =
  typeof ResourceProvisionedThroughputExceededExceptionSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown')

export type ServiceUnavailableException = typeof ServiceUnavailableExceptionSchema.infer

export const ApplicationSummariesSchema = type(ApplicationSummarySchema).array()

export type ApplicationSummaries = typeof ApplicationSummariesSchema.infer

export const BooleanObjectSchema = type('boolean')

export type BooleanObject = typeof BooleanObjectSchema.infer

export const ListApplicationsResponseSchema = type({
  ApplicationSummaries: type(ApplicationSummariesSchema).and(
    type('unknown').describe('List of <code>ApplicationSummary</code> objects. '),
  ),
  HasMoreApplications: type(BooleanObjectSchema).and(
    type('unknown').describe('Returns true if there are more applications to retrieve.'),
  ),
}).describe('<p/>')

export type ListApplicationsResponse = typeof ListApplicationsResponseSchema.infer

export const ListApplicationsInputLimitSchema = type('number.integer >= 1 & number.integer <= 50')

export type ListApplicationsInputLimit = typeof ListApplicationsInputLimitSchema.infer

export const ListApplicationsRequestSchema = type({
  'Limit?': type(ListApplicationsInputLimitSchema).and(
    type('unknown').describe('Maximum number of applications to list.'),
  ),
  'ExclusiveStartApplicationName?': type(ApplicationNameSchema).and(
    type('unknown').describe(
      "Name of the application to start the list with. When using pagination to retrieve the list, you don't need to specify this parameter in the first request. However, in subsequent requests, you add the last application name from the previous response to get the next page of applications.",
    ),
  ),
}).describe('<p/>')

export type ListApplicationsRequest = typeof ListApplicationsRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('The key-value tags assigned to the application.'),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const KinesisAnalyticsARNSchema = type('string')
  .and(
    /arn:aws:kinesisanalytics:[a-z]\{2\}-[a-z]\+-\d\{1\}\+:\d\{12\}\+:application\/[a-zA-Z0-9_.-]\{1,128\}/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type KinesisAnalyticsARN = typeof KinesisAnalyticsARNSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceARN: type(KinesisAnalyticsARNSchema).and(
    type('unknown').describe('The ARN of the application for which to retrieve tags.'),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const StartApplicationResponseSchema = type({}).describe('<p/>')

export type StartApplicationResponse = typeof StartApplicationResponseSchema.infer

export const InputConfigurationSchema = type({
  Id: type(IdSchema).and(
    type('unknown').describe(
      'Input source ID. You can get this ID by calling the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation.',
    ),
  ),
  InputStartingPositionConfiguration: type(InputStartingPositionConfigurationSchema).and(
    type('unknown').describe(
      'Point at which you want the application to start processing records from the streaming source.',
    ),
  ),
}).describe(
  'When you start your application, you provide this configuration, which identifies the input source and the point in the input source at which you want the application to start processing records.',
)

export type InputConfiguration = typeof InputConfigurationSchema.infer

export const InputConfigurationsSchema = type(InputConfigurationSchema).array()

export type InputConfigurations = typeof InputConfigurationsSchema.infer

export const StartApplicationRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('Name of the application.'),
  ),
  InputConfigurations: type(InputConfigurationsSchema).and(
    type('unknown').describe(
      'Identifies the specific input, by ID, that the application starts consuming. Amazon Kinesis Analytics starts reading the streaming source associated with the input. You can also specify where in the streaming source you want Amazon Kinesis Analytics to start reading.',
    ),
  ),
}).describe('<p/>')

export type StartApplicationRequest = typeof StartApplicationRequestSchema.infer

export const InvalidApplicationConfigurationExceptionSchema = type('unknown')

export type InvalidApplicationConfigurationException =
  typeof InvalidApplicationConfigurationExceptionSchema.infer

export const StopApplicationResponseSchema = type({}).describe('<p/>')

export type StopApplicationResponse = typeof StopApplicationResponseSchema.infer

export const StopApplicationRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('Name of the running application to stop.'),
  ),
}).describe('<p/>')

export type StopApplicationRequest = typeof StopApplicationRequestSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceARN: type(KinesisAnalyticsARNSchema).and(
    type('unknown').describe('The ARN of the application to assign the tags.'),
  ),
  Tags: type(TagsSchema).and(
    type('unknown').describe('The key-value tags to assign to the application.'),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeysSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 200'))

export type TagKeys = typeof TagKeysSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceARN: type(KinesisAnalyticsARNSchema).and(
    type('unknown').describe(
      'The ARN of the Kinesis Analytics application from which to remove the tags.',
    ),
  ),
  TagKeys: type(TagKeysSchema).and(
    type('unknown').describe('A list of keys of tags to remove from the specified application.'),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateApplicationResponseSchema = type({})

export type UpdateApplicationResponse = typeof UpdateApplicationResponseSchema.infer

export const InputLambdaProcessorUpdateSchema = type({
  'ResourceARNUpdate?': type(ResourceARNSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the new <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a> function that is used to preprocess the records in the stream.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: AWS Lambda</a> </p> </note>',
    ),
  ),
  'RoleARNUpdate?': type(RoleARNSchema).and(
    type('unknown').describe(
      'The ARN of the new IAM role that is used to access the AWS Lambda function.',
    ),
  ),
}).describe(
  'Represents an update to the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputLambdaProcessor.html">InputLambdaProcessor</a> that is used to preprocess the records in the stream.',
)

export type InputLambdaProcessorUpdate = typeof InputLambdaProcessorUpdateSchema.infer

export const InputProcessingConfigurationUpdateSchema = type({
  InputLambdaProcessorUpdate: type(InputLambdaProcessorUpdateSchema).and(
    type('unknown').describe(
      'Provides update information for an <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputLambdaProcessor.html">InputLambdaProcessor</a>.',
    ),
  ),
}).describe(
  'Describes updates to an <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputProcessingConfiguration.html">InputProcessingConfiguration</a>. ',
)

export type InputProcessingConfigurationUpdate =
  typeof InputProcessingConfigurationUpdateSchema.infer

export const KinesisStreamsInputUpdateSchema = type({
  'ResourceARNUpdate?': type(ResourceARNSchema).and(
    type('unknown').describe(
      'Amazon Resource Name (ARN) of the input Amazon Kinesis stream to read.',
    ),
  ),
  'RoleARNUpdate?': type(RoleARNSchema).and(
    type('unknown').describe(
      'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream on your behalf. You need to grant the necessary permissions to this role.',
    ),
  ),
}).describe(
  'When updating application input configuration, provides information about an Amazon Kinesis stream as the streaming source.',
)

export type KinesisStreamsInputUpdate = typeof KinesisStreamsInputUpdateSchema.infer

export const KinesisFirehoseInputUpdateSchema = type({
  'ResourceARNUpdate?': type(ResourceARNSchema).and(
    type('unknown').describe(
      'Amazon Resource Name (ARN) of the input Amazon Kinesis Firehose delivery stream to read.',
    ),
  ),
  'RoleARNUpdate?': type(RoleARNSchema).and(
    type('unknown').describe(
      'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream on your behalf. You need to grant the necessary permissions to this role.',
    ),
  ),
}).describe(
  'When updating application input configuration, provides information about an Amazon Kinesis Firehose delivery stream as the streaming source.',
)

export type KinesisFirehoseInputUpdate = typeof KinesisFirehoseInputUpdateSchema.infer

export const InputSchemaUpdateSchema = type({
  'RecordFormatUpdate?': type(RecordFormatSchema).and(
    type('unknown').describe('Specifies the format of the records on the streaming source.'),
  ),
  'RecordEncodingUpdate?': type(RecordEncodingSchema).and(
    type('unknown').describe(
      'Specifies the encoding of the records in the streaming source. For example, UTF-8.',
    ),
  ),
  'RecordColumnUpdates?': type(RecordColumnsSchema).and(
    type('unknown').describe(
      'A list of <code>RecordColumn</code> objects. Each object describes the mapping of the streaming source element to the corresponding column in the in-application stream. ',
    ),
  ),
}).describe("Describes updates for the application's input schema.")

export type InputSchemaUpdate = typeof InputSchemaUpdateSchema.infer

export const InputParallelismUpdateSchema = type({
  'CountUpdate?': type(InputParallelismCountSchema).and(
    type('unknown').describe(
      'Number of in-application streams to create for the specified streaming source.',
    ),
  ),
}).describe('Provides updates to the parallelism count.')

export type InputParallelismUpdate = typeof InputParallelismUpdateSchema.infer

export const InputUpdateSchema = type({
  InputId: type(IdSchema).and(
    type('unknown').describe('Input ID of the application input to be updated.'),
  ),
  'NamePrefixUpdate?': type(InAppStreamNameSchema).and(
    type('unknown').describe(
      'Name prefix for in-application streams that Amazon Kinesis Analytics creates for the specific streaming source.',
    ),
  ),
  'InputProcessingConfigurationUpdate?': type(InputProcessingConfigurationUpdateSchema).and(
    type('unknown').describe('Describes updates for an input processing configuration.'),
  ),
  'KinesisStreamsInputUpdate?': type(KinesisStreamsInputUpdateSchema).and(
    type('unknown').describe(
      'If an Amazon Kinesis stream is the streaming source to be updated, provides an updated stream Amazon Resource Name (ARN) and IAM role ARN.',
    ),
  ),
  'KinesisFirehoseInputUpdate?': type(KinesisFirehoseInputUpdateSchema).and(
    type('unknown').describe(
      'If an Amazon Kinesis Firehose delivery stream is the streaming source to be updated, provides an updated stream ARN and IAM role ARN.',
    ),
  ),
  'InputSchemaUpdate?': type(InputSchemaUpdateSchema).and(
    type('unknown').describe(
      'Describes the data format on the streaming source, and how record elements on the streaming source map to columns of the in-application stream that is created.',
    ),
  ),
  'InputParallelismUpdate?': type(InputParallelismUpdateSchema).and(
    type('unknown').describe(
      'Describes the parallelism updates (the number in-application streams Amazon Kinesis Analytics creates for the specific streaming source).',
    ),
  ),
}).describe(
  'Describes updates to a specific input configuration (identified by the <code>InputId</code> of an application). ',
)

export type InputUpdate = typeof InputUpdateSchema.infer

export const InputUpdatesSchema = type(InputUpdateSchema).array()

export type InputUpdates = typeof InputUpdatesSchema.infer

export const KinesisStreamsOutputUpdateSchema = type({
  'ResourceARNUpdate?': type(ResourceARNSchema).and(
    type('unknown').describe(
      'Amazon Resource Name (ARN) of the Amazon Kinesis stream where you want to write the output.',
    ),
  ),
  'RoleARNUpdate?': type(RoleARNSchema).and(
    type('unknown').describe(
      'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream on your behalf. You need to grant the necessary permissions to this role.',
    ),
  ),
}).describe(
  ' When updating an output configuration using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_UpdateApplication.html">UpdateApplication</a> operation, provides information about an Amazon Kinesis stream configured as the destination. ',
)

export type KinesisStreamsOutputUpdate = typeof KinesisStreamsOutputUpdateSchema.infer

export const KinesisFirehoseOutputUpdateSchema = type({
  'ResourceARNUpdate?': type(ResourceARNSchema).and(
    type('unknown').describe(
      'Amazon Resource Name (ARN) of the Amazon Kinesis Firehose delivery stream to write to.',
    ),
  ),
  'RoleARNUpdate?': type(RoleARNSchema).and(
    type('unknown').describe(
      'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream on your behalf. You need to grant the necessary permissions to this role.',
    ),
  ),
}).describe(
  ' When updating an output configuration using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_UpdateApplication.html">UpdateApplication</a> operation, provides information about an Amazon Kinesis Firehose delivery stream configured as the destination. ',
)

export type KinesisFirehoseOutputUpdate = typeof KinesisFirehoseOutputUpdateSchema.infer

export const LambdaOutputUpdateSchema = type({
  'ResourceARNUpdate?': type(ResourceARNSchema).and(
    type('unknown').describe(
      '<p>Amazon Resource Name (ARN) of the destination Lambda function.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: AWS Lambda</a> </p> </note>',
    ),
  ),
  'RoleARNUpdate?': type(RoleARNSchema).and(
    type('unknown').describe(
      'ARN of the IAM role that Amazon Kinesis Analytics can assume to write to the destination function on your behalf. You need to grant the necessary permissions to this role. ',
    ),
  ),
}).describe(
  'When updating an output configuration using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_UpdateApplication.html">UpdateApplication</a> operation, provides information about an AWS Lambda function configured as the destination.',
)

export type LambdaOutputUpdate = typeof LambdaOutputUpdateSchema.infer

export const OutputUpdateSchema = type({
  OutputId: type(IdSchema).and(
    type('unknown').describe(
      'Identifies the specific output configuration that you want to update.',
    ),
  ),
  'NameUpdate?': type(InAppStreamNameSchema).and(
    type('unknown').describe(
      'If you want to specify a different in-application stream for this output configuration, use this field to specify the new in-application stream name.',
    ),
  ),
  'KinesisStreamsOutputUpdate?': type(KinesisStreamsOutputUpdateSchema).and(
    type('unknown').describe(
      'Describes an Amazon Kinesis stream as the destination for the output.',
    ),
  ),
  'KinesisFirehoseOutputUpdate?': type(KinesisFirehoseOutputUpdateSchema).and(
    type('unknown').describe(
      'Describes an Amazon Kinesis Firehose delivery stream as the destination for the output.',
    ),
  ),
  'LambdaOutputUpdate?': type(LambdaOutputUpdateSchema).and(
    type('unknown').describe('Describes an AWS Lambda function as the destination for the output.'),
  ),
  'DestinationSchemaUpdate?': type(DestinationSchemaSchema).and(
    type('unknown').describe(
      'Describes the data format when records are written to the destination. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-output.html">Configuring Application Output</a>.',
    ),
  ),
}).describe(
  ' Describes updates to the output configuration identified by the <code>OutputId</code>. ',
)

export type OutputUpdate = typeof OutputUpdateSchema.infer

export const OutputUpdatesSchema = type(OutputUpdateSchema).array()

export type OutputUpdates = typeof OutputUpdatesSchema.infer

export const S3ReferenceDataSourceUpdateSchema = type({
  'BucketARNUpdate?': type(BucketARNSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the S3 bucket.'),
  ),
  'FileKeyUpdate?': type(FileKeySchema).and(type('unknown').describe('Object key name.')),
  'ReferenceRoleARNUpdate?': type(RoleARNSchema).and(
    type('unknown').describe(
      'ARN of the IAM role that Amazon Kinesis Analytics can assume to read the Amazon S3 object and populate the in-application.',
    ),
  ),
}).describe(
  'Describes the S3 bucket name, object key name, and IAM role that Amazon Kinesis Analytics can assume to read the Amazon S3 object on your behalf and populate the in-application reference table.',
)

export type S3ReferenceDataSourceUpdate = typeof S3ReferenceDataSourceUpdateSchema.infer

export const ReferenceDataSourceUpdateSchema = type({
  ReferenceId: type(IdSchema).and(
    type('unknown').describe(
      'ID of the reference data source being updated. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get this value.',
    ),
  ),
  'TableNameUpdate?': type(InAppTableNameSchema).and(
    type('unknown').describe('In-application table name that is created by this update.'),
  ),
  'S3ReferenceDataSourceUpdate?': type(S3ReferenceDataSourceUpdateSchema).and(
    type('unknown').describe(
      'Describes the S3 bucket name, object key name, and IAM role that Amazon Kinesis Analytics can assume to read the Amazon S3 object on your behalf and populate the in-application reference table.',
    ),
  ),
  'ReferenceSchemaUpdate?': type(SourceSchemaSchema).and(
    type('unknown').describe(
      'Describes the format of the data in the streaming source, and how each data element maps to corresponding columns created in the in-application stream. ',
    ),
  ),
}).describe(
  'When you update a reference data source configuration for an application, this object provides all the updated values (such as the source bucket name and object key name), the in-application table name that is created, and updated mapping information that maps the data in the Amazon S3 object to the in-application reference table that is created.',
)

export type ReferenceDataSourceUpdate = typeof ReferenceDataSourceUpdateSchema.infer

export const ReferenceDataSourceUpdatesSchema = type(ReferenceDataSourceUpdateSchema).array()

export type ReferenceDataSourceUpdates = typeof ReferenceDataSourceUpdatesSchema.infer

export const CloudWatchLoggingOptionUpdateSchema = type({
  CloudWatchLoggingOptionId: type(IdSchema).and(
    type('unknown').describe('ID of the CloudWatch logging option to update'),
  ),
  'LogStreamARNUpdate?': type(LogStreamARNSchema).and(
    type('unknown').describe('ARN of the CloudWatch log to receive application messages.'),
  ),
  'RoleARNUpdate?': type(RoleARNSchema).and(
    type('unknown').describe(
      'IAM ARN of the role to use to send application messages. Note: To write application messages to CloudWatch, the IAM role used must have the <code>PutLogEvents</code> policy action enabled.',
    ),
  ),
}).describe('Describes CloudWatch logging option updates.')

export type CloudWatchLoggingOptionUpdate = typeof CloudWatchLoggingOptionUpdateSchema.infer

export const CloudWatchLoggingOptionUpdatesSchema = type(
  CloudWatchLoggingOptionUpdateSchema,
).array()

export type CloudWatchLoggingOptionUpdates = typeof CloudWatchLoggingOptionUpdatesSchema.infer

export const ApplicationUpdateSchema = type({
  'InputUpdates?': type(InputUpdatesSchema).and(
    type('unknown').describe('Describes application input configuration updates.'),
  ),
  'ApplicationCodeUpdate?': type(ApplicationCodeSchema).and(
    type('unknown').describe('Describes application code updates.'),
  ),
  'OutputUpdates?': type(OutputUpdatesSchema).and(
    type('unknown').describe('Describes application output configuration updates.'),
  ),
  'ReferenceDataSourceUpdates?': type(ReferenceDataSourceUpdatesSchema).and(
    type('unknown').describe('Describes application reference data source updates.'),
  ),
  'CloudWatchLoggingOptionUpdates?': type(CloudWatchLoggingOptionUpdatesSchema).and(
    type('unknown').describe('Describes application CloudWatch logging option updates.'),
  ),
}).describe('Describes updates to apply to an existing Amazon Kinesis Analytics application.')

export type ApplicationUpdate = typeof ApplicationUpdateSchema.infer

export const UpdateApplicationRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('Name of the Amazon Kinesis Analytics application to update.'),
  ),
  CurrentApplicationVersionId: type(ApplicationVersionIdSchema).and(
    type('unknown').describe(
      'The current application version ID. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get this value.',
    ),
  ),
  ApplicationUpdate: type(ApplicationUpdateSchema).and(
    type('unknown').describe('Describes application updates.'),
  ),
})

export type UpdateApplicationRequest = typeof UpdateApplicationRequestSchema.infer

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

export const postXAmzTargetKinesisAnalytics20150814AddApplicationCloudWatchLoggingOptionHandler =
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
        'x-amz-target': "'KinesisAnalytics_20150814.AddApplicationCloudWatchLoggingOption'",
      })['~standard'],
    },
    json: { '~standard': AddApplicationCloudWatchLoggingOptionRequestSchema['~standard'] },
    response: { '~standard': AddApplicationCloudWatchLoggingOptionResponseSchema['~standard'] },
  })

export const postXAmzTargetKinesisAnalytics20150814AddApplicationInputHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'KinesisAnalytics_20150814.AddApplicationInput'",
    })['~standard'],
  },
  json: { '~standard': AddApplicationInputRequestSchema['~standard'] },
  response: { '~standard': AddApplicationInputResponseSchema['~standard'] },
})

export const postXAmzTargetKinesisAnalytics20150814AddApplicationInputProcessingConfigurationHandler =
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
        'x-amz-target': "'KinesisAnalytics_20150814.AddApplicationInputProcessingConfiguration'",
      })['~standard'],
    },
    json: { '~standard': AddApplicationInputProcessingConfigurationRequestSchema['~standard'] },
    response: {
      '~standard': AddApplicationInputProcessingConfigurationResponseSchema['~standard'],
    },
  })

export const postXAmzTargetKinesisAnalytics20150814AddApplicationOutputHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'KinesisAnalytics_20150814.AddApplicationOutput'",
    })['~standard'],
  },
  json: { '~standard': AddApplicationOutputRequestSchema['~standard'] },
  response: { '~standard': AddApplicationOutputResponseSchema['~standard'] },
})

export const postXAmzTargetKinesisAnalytics20150814AddApplicationReferenceDataSourceHandler =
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
        'x-amz-target': "'KinesisAnalytics_20150814.AddApplicationReferenceDataSource'",
      })['~standard'],
    },
    json: { '~standard': AddApplicationReferenceDataSourceRequestSchema['~standard'] },
    response: { '~standard': AddApplicationReferenceDataSourceResponseSchema['~standard'] },
  })

export const postXAmzTargetKinesisAnalytics20150814CreateApplicationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'KinesisAnalytics_20150814.CreateApplication'",
    })['~standard'],
  },
  json: { '~standard': CreateApplicationRequestSchema['~standard'] },
  response: { '~standard': CreateApplicationResponseSchema['~standard'] },
})

export const postXAmzTargetKinesisAnalytics20150814DeleteApplicationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'KinesisAnalytics_20150814.DeleteApplication'",
    })['~standard'],
  },
  json: { '~standard': DeleteApplicationRequestSchema['~standard'] },
  response: { '~standard': DeleteApplicationResponseSchema['~standard'] },
})

export const postXAmzTargetKinesisAnalytics20150814DeleteApplicationCloudWatchLoggingOptionHandler =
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
        'x-amz-target': "'KinesisAnalytics_20150814.DeleteApplicationCloudWatchLoggingOption'",
      })['~standard'],
    },
    json: { '~standard': DeleteApplicationCloudWatchLoggingOptionRequestSchema['~standard'] },
    response: { '~standard': DeleteApplicationCloudWatchLoggingOptionResponseSchema['~standard'] },
  })

export const postXAmzTargetKinesisAnalytics20150814DeleteApplicationInputProcessingConfigurationHandler =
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
        'x-amz-target': "'KinesisAnalytics_20150814.DeleteApplicationInputProcessingConfiguration'",
      })['~standard'],
    },
    json: { '~standard': DeleteApplicationInputProcessingConfigurationRequestSchema['~standard'] },
    response: {
      '~standard': DeleteApplicationInputProcessingConfigurationResponseSchema['~standard'],
    },
  })

export const postXAmzTargetKinesisAnalytics20150814DeleteApplicationOutputHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'KinesisAnalytics_20150814.DeleteApplicationOutput'",
    })['~standard'],
  },
  json: { '~standard': DeleteApplicationOutputRequestSchema['~standard'] },
  response: { '~standard': DeleteApplicationOutputResponseSchema['~standard'] },
})

export const postXAmzTargetKinesisAnalytics20150814DeleteApplicationReferenceDataSourceHandler =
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
        'x-amz-target': "'KinesisAnalytics_20150814.DeleteApplicationReferenceDataSource'",
      })['~standard'],
    },
    json: { '~standard': DeleteApplicationReferenceDataSourceRequestSchema['~standard'] },
    response: { '~standard': DeleteApplicationReferenceDataSourceResponseSchema['~standard'] },
  })

export const postXAmzTargetKinesisAnalytics20150814DescribeApplicationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'KinesisAnalytics_20150814.DescribeApplication'",
    })['~standard'],
  },
  json: { '~standard': DescribeApplicationRequestSchema['~standard'] },
  response: { '~standard': DescribeApplicationResponseSchema['~standard'] },
})

export const postXAmzTargetKinesisAnalytics20150814DiscoverInputSchemaHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'KinesisAnalytics_20150814.DiscoverInputSchema'",
    })['~standard'],
  },
  json: { '~standard': DiscoverInputSchemaRequestSchema['~standard'] },
  response: { '~standard': DiscoverInputSchemaResponseSchema['~standard'] },
})

export const postXAmzTargetKinesisAnalytics20150814ListApplicationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'KinesisAnalytics_20150814.ListApplications'",
    })['~standard'],
  },
  json: { '~standard': ListApplicationsRequestSchema['~standard'] },
  response: { '~standard': ListApplicationsResponseSchema['~standard'] },
})

export const postXAmzTargetKinesisAnalytics20150814ListTagsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'KinesisAnalytics_20150814.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetKinesisAnalytics20150814StartApplicationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'KinesisAnalytics_20150814.StartApplication'",
    })['~standard'],
  },
  json: { '~standard': StartApplicationRequestSchema['~standard'] },
  response: { '~standard': StartApplicationResponseSchema['~standard'] },
})

export const postXAmzTargetKinesisAnalytics20150814StopApplicationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'KinesisAnalytics_20150814.StopApplication'",
    })['~standard'],
  },
  json: { '~standard': StopApplicationRequestSchema['~standard'] },
  response: { '~standard': StopApplicationResponseSchema['~standard'] },
})

export const postXAmzTargetKinesisAnalytics20150814TagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'KinesisAnalytics_20150814.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetKinesisAnalytics20150814UntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'KinesisAnalytics_20150814.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetKinesisAnalytics20150814UpdateApplicationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'KinesisAnalytics_20150814.UpdateApplication'",
    })['~standard'],
  },
  json: { '~standard': UpdateApplicationRequestSchema['~standard'] },
  response: { '~standard': UpdateApplicationResponseSchema['~standard'] },
})
