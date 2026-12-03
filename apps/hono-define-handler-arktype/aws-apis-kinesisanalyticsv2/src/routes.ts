import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ResourceARNSchema = type('string')
  .and(/arn:.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ResourceARN = typeof ResourceARNSchema.infer

export const ApplicationVersionIdSchema = type('number.integer >= 1 & number.integer <= 999999999')

export type ApplicationVersionId = typeof ApplicationVersionIdSchema.infer

export const IdSchema = type('string')
  .and(/[a-zA-Z0-9_.-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type Id = typeof IdSchema.infer

export const LogStreamARNSchema = type('string')
  .and(/arn:.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type LogStreamARN = typeof LogStreamARNSchema.infer

export const RoleARNSchema = type('string')
  .and(/arn:.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type RoleARN = typeof RoleARNSchema.infer

export const CloudWatchLoggingOptionDescriptionSchema = type({
  'CloudWatchLoggingOptionId?': type(IdSchema).and(
    type('unknown').describe('The ID of the CloudWatch logging option description.'),
  ),
  LogStreamARN: type(LogStreamARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the CloudWatch log to receive application messages.',
    ),
  ),
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      '<p>The IAM ARN of the role to use to send application messages. </p> <note> <p>Provided for backward compatibility. Applications created with the current API version have an application-level service execution role rather than a resource-level role.</p> </note>',
    ),
  ),
}).describe('Describes the Amazon CloudWatch logging option.')

export type CloudWatchLoggingOptionDescription =
  typeof CloudWatchLoggingOptionDescriptionSchema.infer

export const CloudWatchLoggingOptionDescriptionsSchema = type(
  CloudWatchLoggingOptionDescriptionSchema,
).array()

export type CloudWatchLoggingOptionDescriptions =
  typeof CloudWatchLoggingOptionDescriptionsSchema.infer

export const AddApplicationCloudWatchLoggingOptionResponseSchema = type({
  'ApplicationARN?': type(ResourceARNSchema).and(
    type('unknown').describe("The application's ARN."),
  ),
  'ApplicationVersionId?': type(ApplicationVersionIdSchema).and(
    type('unknown').describe(
      'The new version ID of the Kinesis Data Analytics application. Kinesis Data Analytics updates the <code>ApplicationVersionId</code> each time you change the CloudWatch logging options. ',
    ),
  ),
  'CloudWatchLoggingOptionDescriptions?': type(CloudWatchLoggingOptionDescriptionsSchema).and(
    type('unknown').describe(
      'The descriptions of the current CloudWatch logging options for the Kinesis Data Analytics application.',
    ),
  ),
})

export type AddApplicationCloudWatchLoggingOptionResponse =
  typeof AddApplicationCloudWatchLoggingOptionResponseSchema.infer

export const ApplicationNameSchema = type('string')
  .and(/[a-zA-Z0-9_.-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ApplicationName = typeof ApplicationNameSchema.infer

export const CloudWatchLoggingOptionSchema = type({
  LogStreamARN: type(LogStreamARNSchema).and(
    type('unknown').describe('The ARN of the CloudWatch log to receive application messages.'),
  ),
}).describe(
  'Provides a description of Amazon CloudWatch logging options, including the log stream Amazon Resource Name (ARN). ',
)

export type CloudWatchLoggingOption = typeof CloudWatchLoggingOptionSchema.infer

export const ConditionalTokenSchema = type('string')
  .and(/[a-zA-Z0-9-_+\/=]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ConditionalToken = typeof ConditionalTokenSchema.infer

export const AddApplicationCloudWatchLoggingOptionRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('The Kinesis Data Analytics application name.'),
  ),
  'CurrentApplicationVersionId?': type(ApplicationVersionIdSchema).and(
    type('unknown').describe(
      'The version ID of the Kinesis Data Analytics application. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>.You can retrieve the application version ID using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.',
    ),
  ),
  CloudWatchLoggingOption: type(CloudWatchLoggingOptionSchema).and(
    type('unknown').describe(
      'Provides the Amazon CloudWatch log stream Amazon Resource Name (ARN). ',
    ),
  ),
  'ConditionalToken?': type(ConditionalTokenSchema).and(
    type('unknown').describe(
      "A value you use to implement strong concurrency for application updates. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You get the application's current <code>ConditionalToken</code> using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.",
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

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const InvalidApplicationConfigurationExceptionSchema = type('unknown')

export type InvalidApplicationConfigurationException =
  typeof InvalidApplicationConfigurationExceptionSchema.infer

export const InAppStreamNameSchema = type('string')
  .and(/[^-\s<>&]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type InAppStreamName = typeof InAppStreamNameSchema.infer

export const InAppStreamNamesSchema = type(InAppStreamNameSchema).array()

export type InAppStreamNames = typeof InAppStreamNamesSchema.infer

export const InputLambdaProcessorDescriptionSchema = type({
  ResourceARN: type(ResourceARNSchema).and(
    type('unknown').describe(
      '<p>The ARN of the Amazon Lambda function that is used to preprocess the records in the stream.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: Amazon Lambda</a> </p> </note>',
    ),
  ),
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      '<p>The ARN of the IAM role that is used to access the Amazon Lambda function.</p> <note> <p>Provided for backward compatibility. Applications that are created with the current API version have an application-level service execution role rather than a resource-level role.</p> </note>',
    ),
  ),
}).describe(
  'For a SQL-based Kinesis Data Analytics application, an object that contains the Amazon Resource Name (ARN) of the Amazon Lambda function that is used to preprocess records in the stream.',
)

export type InputLambdaProcessorDescription = typeof InputLambdaProcessorDescriptionSchema.infer

export const InputProcessingConfigurationDescriptionSchema = type({
  'InputLambdaProcessorDescription?': type(InputLambdaProcessorDescriptionSchema).and(
    type('unknown').describe(
      'Provides configuration information about the associated <a>InputLambdaProcessorDescription</a> ',
    ),
  ),
}).describe(
  'For a SQL-based Kinesis Data Analytics application, provides the configuration information about an input processor. Currently, the only input processor available is <a href="https://docs.aws.amazon.com/lambda/">Amazon Lambda</a>.',
)

export type InputProcessingConfigurationDescription =
  typeof InputProcessingConfigurationDescriptionSchema.infer

export const KinesisStreamsInputDescriptionSchema = type({
  ResourceARN: type(ResourceARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Kinesis data stream.'),
  ),
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      '<p>The ARN of the IAM role that Kinesis Data Analytics can assume to access the stream.</p> <note> <p>Provided for backward compatibility. Applications that are created with the current API version have an application-level service execution role rather than a resource-level role.</p> </note>',
    ),
  ),
}).describe(
  'For a SQL-based Kinesis Data Analytics application, describes the Kinesis data stream that is configured as the streaming source in the application input configuration. ',
)

export type KinesisStreamsInputDescription = typeof KinesisStreamsInputDescriptionSchema.infer

export const KinesisFirehoseInputDescriptionSchema = type({
  ResourceARN: type(ResourceARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the delivery stream.'),
  ),
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      '<p>The ARN of the IAM role that Kinesis Data Analytics assumes to access the stream.</p> <note> <p>Provided for backward compatibility. Applications that are created with the current API version have an application-level service execution role rather than a resource-level role.</p> </note>',
    ),
  ),
}).describe(
  'Describes the Amazon Kinesis Data Firehose delivery stream that is configured as the streaming source in the application input configuration. ',
)

export type KinesisFirehoseInputDescription = typeof KinesisFirehoseInputDescriptionSchema.infer

export const RecordFormatTypeSchema = type("'JSON' | 'CSV'")

export type RecordFormatType = typeof RecordFormatTypeSchema.infer

export const RecordRowPathSchema = type('string')
  .and(/^(?=^\$)(?=^\S+$).*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))

export type RecordRowPath = typeof RecordRowPathSchema.infer

export const JSONMappingParametersSchema = type({
  RecordRowPath: type(RecordRowPathSchema).and(
    type('unknown').describe('The path to the top-level parent that contains the records.'),
  ),
}).describe(
  'For a SQL-based Kinesis Data Analytics application, provides additional mapping information when JSON is the record format on the streaming source.',
)

export type JSONMappingParameters = typeof JSONMappingParametersSchema.infer

export const RecordRowDelimiterSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type RecordRowDelimiter = typeof RecordRowDelimiterSchema.infer

export const RecordColumnDelimiterSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type RecordColumnDelimiter = typeof RecordColumnDelimiterSchema.infer

export const CSVMappingParametersSchema = type({
  RecordRowDelimiter: type(RecordRowDelimiterSchema).and(
    type('unknown').describe(
      "The row delimiter. For example, in a CSV format, <i>'\\n'</i> is the typical row delimiter.",
    ),
  ),
  RecordColumnDelimiter: type(RecordColumnDelimiterSchema).and(
    type('unknown').describe(
      'The column delimiter. For example, in a CSV format, a comma (",") is the typical column delimiter.',
    ),
  ),
}).describe(
  '<p>For a SQL-based Kinesis Data Analytics application, provides additional mapping information when the record format uses delimiters, such as CSV. For example, the following sample records use CSV format, where the records use the <i>\'\\n\'</i> as the row delimiter and a comma (",") as the column delimiter: </p> <p> <code>"name1", "address1"</code> </p> <p> <code>"name2", "address2"</code> </p>',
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
  "When you configure a SQL-based Kinesis Data Analytics application's input at the time of creating or updating an application, provides additional mapping information specific to the record format (such as JSON, CSV, or record fields delimited by some delimiter) on the streaming source.",
)

export type MappingParameters = typeof MappingParametersSchema.infer

export const RecordFormatSchema = type({
  RecordFormatType: type(RecordFormatTypeSchema).and(
    type('unknown').describe('The type of record format.'),
  ),
  'MappingParameters?': type(MappingParametersSchema).and(
    type('unknown').describe(
      'When you configure application input at the time of creating or updating an application, provides additional mapping information specific to the record format (such as JSON, CSV, or record fields delimited by some delimiter) on the streaming source.',
    ),
  ),
}).describe(
  ' For a SQL-based Kinesis Data Analytics application, describes the record format and relevant mapping information that should be applied to schematize the records on the stream. ',
)

export type RecordFormat = typeof RecordFormatSchema.infer

export const RecordEncodingSchema = type('string')
  .and(/UTF-8/)
  .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters'))

export type RecordEncoding = typeof RecordEncodingSchema.infer

export const RecordColumnNameSchema = type('string')
  .and(/[^-\s<>&]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type RecordColumnName = typeof RecordColumnNameSchema.infer

export const RecordColumnMappingSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))

export type RecordColumnMapping = typeof RecordColumnMappingSchema.infer

export const RecordColumnSqlTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type RecordColumnSqlType = typeof RecordColumnSqlTypeSchema.infer

export const RecordColumnSchema = type({
  Name: type(RecordColumnNameSchema).and(
    type('unknown').describe(
      'The name of the column that is created in the in-application input stream or reference table.',
    ),
  ),
  'Mapping?': type(RecordColumnMappingSchema).and(
    type('unknown').describe(
      'A reference to the data element in the streaming input or the reference data source.',
    ),
  ),
  SqlType: type(RecordColumnSqlTypeSchema).and(
    type('unknown').describe(
      'The type of column created in the in-application input stream or reference table.',
    ),
  ),
}).describe(
  '<p>For a SQL-based Kinesis Data Analytics application, describes the mapping of each data element in the streaming source to the corresponding column in the in-application stream.</p> <p>Also used to describe the format of the reference data source.</p>',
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
    type('unknown').describe('A list of <code>RecordColumn</code> objects. '),
  ),
}).describe(
  'For a SQL-based Kinesis Data Analytics application, describes the format of the data in the streaming source, and how each data element maps to corresponding columns created in the in-application stream. ',
)

export type SourceSchema = typeof SourceSchemaSchema.infer

export const InputParallelismCountSchema = type('number.integer >= 1 & number.integer <= 64')

export type InputParallelismCount = typeof InputParallelismCountSchema.infer

export const InputParallelismSchema = type({
  'Count?': type(InputParallelismCountSchema).and(
    type('unknown').describe('The number of in-application streams to create.'),
  ),
}).describe(
  'For a SQL-based Kinesis Data Analytics application, describes the number of in-application streams to create for a given streaming source. ',
)

export type InputParallelism = typeof InputParallelismSchema.infer

export const InputStartingPositionSchema = type("'NOW' | 'TRIM_HORIZON' | 'LAST_STOPPED_POINT'")

export type InputStartingPosition = typeof InputStartingPositionSchema.infer

export const InputStartingPositionConfigurationSchema = type({
  'InputStartingPosition?': type(InputStartingPositionSchema).and(
    type('unknown').describe(
      '<p>The starting position on the stream.</p> <ul> <li> <p> <code>NOW</code> - Start reading just after the most recent record in the stream, and start at the request timestamp that the customer issued.</p> </li> <li> <p> <code>TRIM_HORIZON</code> - Start reading at the last untrimmed record in the stream, which is the oldest record available in the stream. This option is not available for an Amazon Kinesis Data Firehose delivery stream.</p> </li> <li> <p> <code>LAST_STOPPED_POINT</code> - Resume reading from where the application last stopped reading.</p> </li> </ul>',
    ),
  ),
}).describe('Describes the point at which the application reads from the streaming source.')

export type InputStartingPositionConfiguration =
  typeof InputStartingPositionConfigurationSchema.infer

export const InputDescriptionSchema = type({
  'InputId?': type(IdSchema).and(
    type('unknown').describe(
      'The input ID that is associated with the application input. This is the ID that Kinesis Data Analytics assigns to each input configuration that you add to your application. ',
    ),
  ),
  'NamePrefix?': type(InAppStreamNameSchema).and(
    type('unknown').describe('The in-application name prefix.'),
  ),
  'InAppStreamNames?': type(InAppStreamNamesSchema).and(
    type('unknown').describe(
      'Returns the in-application stream names that are mapped to the stream source. ',
    ),
  ),
  'InputProcessingConfigurationDescription?': type(
    InputProcessingConfigurationDescriptionSchema,
  ).and(
    type('unknown').describe(
      "The description of the preprocessor that executes on records in this input before the application's code is run. ",
    ),
  ),
  'KinesisStreamsInputDescription?': type(KinesisStreamsInputDescriptionSchema).and(
    type('unknown').describe(
      "If a Kinesis data stream is configured as a streaming source, provides the Kinesis data stream's Amazon Resource Name (ARN). ",
    ),
  ),
  'KinesisFirehoseInputDescription?': type(KinesisFirehoseInputDescriptionSchema).and(
    type('unknown').describe(
      "If a Kinesis Data Firehose delivery stream is configured as a streaming source, provides the delivery stream's ARN. ",
    ),
  ),
  'InputSchema?': type(SourceSchemaSchema).and(
    type('unknown').describe(
      'Describes the format of the data in the streaming source, and how each data element maps to corresponding columns in the in-application stream that is being created. ',
    ),
  ),
  'InputParallelism?': type(InputParallelismSchema).and(
    type('unknown').describe(
      'Describes the configured parallelism (number of in-application streams mapped to the streaming source). ',
    ),
  ),
  'InputStartingPositionConfiguration?': type(InputStartingPositionConfigurationSchema).and(
    type('unknown').describe(
      'The point at which the application is configured to read from the input stream.',
    ),
  ),
}).describe(
  'Describes the application input configuration for a SQL-based Kinesis Data Analytics application. ',
)

export type InputDescription = typeof InputDescriptionSchema.infer

export const InputDescriptionsSchema = type(InputDescriptionSchema).array()

export type InputDescriptions = typeof InputDescriptionsSchema.infer

export const AddApplicationInputResponseSchema = type({
  'ApplicationARN?': type(ResourceARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the application.'),
  ),
  'ApplicationVersionId?': type(ApplicationVersionIdSchema).and(
    type('unknown').describe('Provides the current application version.'),
  ),
  'InputDescriptions?': type(InputDescriptionsSchema).and(
    type('unknown').describe('Describes the application input configuration. '),
  ),
})

export type AddApplicationInputResponse = typeof AddApplicationInputResponseSchema.infer

export const InputLambdaProcessorSchema = type({
  ResourceARN: type(ResourceARNSchema).and(
    type('unknown').describe(
      '<p>The ARN of the Amazon Lambda function that operates on records in the stream.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: Amazon Lambda</a> </p> </note>',
    ),
  ),
}).describe(
  'An object that contains the Amazon Resource Name (ARN) of the Amazon Lambda function that is used to preprocess records in the stream in a SQL-based Kinesis Data Analytics application. ',
)

export type InputLambdaProcessor = typeof InputLambdaProcessorSchema.infer

export const InputProcessingConfigurationSchema = type({
  InputLambdaProcessor: type(InputLambdaProcessorSchema).and(
    type('unknown').describe(
      'The <a>InputLambdaProcessor</a> that is used to preprocess the records in the stream before being processed by your application code.',
    ),
  ),
}).describe(
  'For a SQL-based Kinesis Data Analytics application, describes a processor that is used to preprocess the records in the stream before being processed by your application code. Currently, the only input processor available is <a href="https://docs.aws.amazon.com/lambda/">Amazon Lambda</a>.',
)

export type InputProcessingConfiguration = typeof InputProcessingConfigurationSchema.infer

export const KinesisStreamsInputSchema = type({
  ResourceARN: type(ResourceARNSchema).and(
    type('unknown').describe('The ARN of the input Kinesis data stream to read.'),
  ),
}).describe(
  " Identifies a Kinesis data stream as the streaming source. You provide the stream's Amazon Resource Name (ARN).",
)

export type KinesisStreamsInput = typeof KinesisStreamsInputSchema.infer

export const KinesisFirehoseInputSchema = type({
  ResourceARN: type(ResourceARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the delivery stream.'),
  ),
}).describe(
  "For a SQL-based Kinesis Data Analytics application, identifies a Kinesis Data Firehose delivery stream as the streaming source. You provide the delivery stream's Amazon Resource Name (ARN).",
)

export type KinesisFirehoseInput = typeof KinesisFirehoseInputSchema.infer

export const InputSchema = type({
  NamePrefix: type(InAppStreamNameSchema).and(
    type('unknown').describe(
      'The name prefix to use when creating an in-application stream. Suppose that you specify a prefix "<code>MyInApplicationStream</code>." Kinesis Data Analytics then creates one or more (as per the <code>InputParallelism</code> count you specified) in-application streams with the names "<code>MyInApplicationStream_001</code>," "<code>MyInApplicationStream_002</code>," and so on. ',
    ),
  ),
  'InputProcessingConfiguration?': type(InputProcessingConfigurationSchema).and(
    type('unknown').describe(
      "The <a>InputProcessingConfiguration</a> for the input. An input processor transforms records as they are received from the stream, before the application's SQL code executes. Currently, the only input processing configuration available is <a>InputLambdaProcessor</a>. ",
    ),
  ),
  'KinesisStreamsInput?': type(KinesisStreamsInputSchema).and(
    type('unknown').describe(
      "If the streaming source is an Amazon Kinesis data stream, identifies the stream's Amazon Resource Name (ARN). ",
    ),
  ),
  'KinesisFirehoseInput?': type(KinesisFirehoseInputSchema).and(
    type('unknown').describe(
      "If the streaming source is an Amazon Kinesis Data Firehose delivery stream, identifies the delivery stream's ARN.",
    ),
  ),
  'InputParallelism?': type(InputParallelismSchema).and(
    type('unknown').describe('Describes the number of in-application streams to create. '),
  ),
  InputSchema: type(SourceSchemaSchema).and(
    type('unknown').describe(
      '<p>Describes the format of the data in the streaming source, and how each data element maps to corresponding columns in the in-application stream that is being created.</p> <p>Also used to describe the format of the reference data source.</p>',
    ),
  ),
}).describe(
  'When you configure the application input for a SQL-based Kinesis Data Analytics application, you specify the streaming source, the in-application stream name that is created, and the mapping between the two. ',
)

export type Input = typeof InputSchema.infer

export const AddApplicationInputRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe(
      'The name of your existing application to which you want to add the streaming source.',
    ),
  ),
  CurrentApplicationVersionId: type(ApplicationVersionIdSchema).and(
    type('unknown').describe(
      'The current version of your application. You must provide the <code>ApplicationVersionID</code> or the <code>ConditionalToken</code>.You can use the <a>DescribeApplication</a> operation to find the current application version.',
    ),
  ),
  Input: type(InputSchema).and(type('unknown').describe('The <a>Input</a> to add.')),
})

export type AddApplicationInputRequest = typeof AddApplicationInputRequestSchema.infer

export const CodeValidationExceptionSchema = type('unknown')

export type CodeValidationException = typeof CodeValidationExceptionSchema.infer

export const AddApplicationInputProcessingConfigurationResponseSchema = type({
  'ApplicationARN?': type(ResourceARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the application.'),
  ),
  'ApplicationVersionId?': type(ApplicationVersionIdSchema).and(
    type('unknown').describe('Provides the current application version. '),
  ),
  'InputId?': type(IdSchema).and(
    type('unknown').describe(
      'The input ID that is associated with the application input. This is the ID that Kinesis Data Analytics assigns to each input configuration that you add to your application.',
    ),
  ),
  'InputProcessingConfigurationDescription?': type(
    InputProcessingConfigurationDescriptionSchema,
  ).and(
    type('unknown').describe(
      "The description of the preprocessor that executes on records in this input before the application's code is run.",
    ),
  ),
})

export type AddApplicationInputProcessingConfigurationResponse =
  typeof AddApplicationInputProcessingConfigurationResponseSchema.infer

export const AddApplicationInputProcessingConfigurationRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe(
      'The name of the application to which you want to add the input processing configuration.',
    ),
  ),
  CurrentApplicationVersionId: type(ApplicationVersionIdSchema).and(
    type('unknown').describe(
      'The version of the application to which you want to add the input processing configuration. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned.',
    ),
  ),
  InputId: type(IdSchema).and(
    type('unknown').describe(
      'The ID of the input configuration to add the input processing configuration to. You can get a list of the input IDs for an application using the <a>DescribeApplication</a> operation.',
    ),
  ),
  InputProcessingConfiguration: type(InputProcessingConfigurationSchema).and(
    type('unknown').describe('The <a>InputProcessingConfiguration</a> to add to the application.'),
  ),
})

export type AddApplicationInputProcessingConfigurationRequest =
  typeof AddApplicationInputProcessingConfigurationRequestSchema.infer

export const KinesisStreamsOutputDescriptionSchema = type({
  ResourceARN: type(ResourceARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Kinesis data stream.'),
  ),
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      '<p>The ARN of the IAM role that Kinesis Data Analytics can assume to access the stream.</p> <note> <p>Provided for backward compatibility. Applications that are created with the current API version have an application-level service execution role rather than a resource-level role.</p> </note>',
    ),
  ),
}).describe(
  "For an SQL-based Kinesis Data Analytics application's output, describes the Kinesis data stream that is configured as its destination. ",
)

export type KinesisStreamsOutputDescription = typeof KinesisStreamsOutputDescriptionSchema.infer

export const KinesisFirehoseOutputDescriptionSchema = type({
  ResourceARN: type(ResourceARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the delivery stream.'),
  ),
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      '<p>The ARN of the IAM role that Kinesis Data Analytics can assume to access the stream.</p> <note> <p>Provided for backward compatibility. Applications that are created with the current API version have an application-level service execution role rather than a resource-level role.</p> </note>',
    ),
  ),
}).describe(
  "For a SQL-based Kinesis Data Analytics application's output, describes the Kinesis Data Firehose delivery stream that is configured as its destination.",
)

export type KinesisFirehoseOutputDescription = typeof KinesisFirehoseOutputDescriptionSchema.infer

export const LambdaOutputDescriptionSchema = type({
  ResourceARN: type(ResourceARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the destination Lambda function.'),
  ),
  'RoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      '<p>The ARN of the IAM role that Kinesis Data Analytics can assume to write to the destination function.</p> <note> <p>Provided for backward compatibility. Applications that are created with the current API version have an application-level service execution role rather than a resource-level role.</p> </note>',
    ),
  ),
}).describe(
  "For a SQL-based Kinesis Data Analytics application's output, describes the Amazon Lambda function that is configured as its destination. ",
)

export type LambdaOutputDescription = typeof LambdaOutputDescriptionSchema.infer

export const DestinationSchemaSchema = type({
  RecordFormatType: type(RecordFormatTypeSchema).and(
    type('unknown').describe('Specifies the format of the records on the output stream.'),
  ),
}).describe(
  'Describes the data format when records are written to the destination in a SQL-based Kinesis Data Analytics application. ',
)

export type DestinationSchema = typeof DestinationSchemaSchema.infer

export const OutputDescriptionSchema = type({
  'OutputId?': type(IdSchema).and(
    type('unknown').describe('A unique identifier for the output configuration.'),
  ),
  'Name?': type(InAppStreamNameSchema).and(
    type('unknown').describe('The name of the in-application stream that is configured as output.'),
  ),
  'KinesisStreamsOutputDescription?': type(KinesisStreamsOutputDescriptionSchema).and(
    type('unknown').describe(
      'Describes the Kinesis data stream that is configured as the destination where output is written.',
    ),
  ),
  'KinesisFirehoseOutputDescription?': type(KinesisFirehoseOutputDescriptionSchema).and(
    type('unknown').describe(
      'Describes the Kinesis Data Firehose delivery stream that is configured as the destination where output is written.',
    ),
  ),
  'LambdaOutputDescription?': type(LambdaOutputDescriptionSchema).and(
    type('unknown').describe(
      'Describes the Lambda function that is configured as the destination where output is written.',
    ),
  ),
  'DestinationSchema?': type(DestinationSchemaSchema).and(
    type('unknown').describe('The data format used for writing data to the destination.'),
  ),
}).describe(
  'For a SQL-based Kinesis Data Analytics application, describes the application output configuration, which includes the in-application stream name and the destination where the stream data is written. The destination can be a Kinesis data stream or a Kinesis Data Firehose delivery stream. ',
)

export type OutputDescription = typeof OutputDescriptionSchema.infer

export const OutputDescriptionsSchema = type(OutputDescriptionSchema).array()

export type OutputDescriptions = typeof OutputDescriptionsSchema.infer

export const AddApplicationOutputResponseSchema = type({
  'ApplicationARN?': type(ResourceARNSchema).and(
    type('unknown').describe('The application Amazon Resource Name (ARN).'),
  ),
  'ApplicationVersionId?': type(ApplicationVersionIdSchema).and(
    type('unknown').describe(
      'The updated application version ID. Kinesis Data Analytics increments this ID when the application is updated.',
    ),
  ),
  'OutputDescriptions?': type(OutputDescriptionsSchema).and(
    type('unknown').describe(
      'Describes the application output configuration. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-output.html">Configuring Application Output</a>. ',
    ),
  ),
})

export type AddApplicationOutputResponse = typeof AddApplicationOutputResponseSchema.infer

export const KinesisStreamsOutputSchema = type({
  ResourceARN: type(ResourceARNSchema).and(
    type('unknown').describe('The ARN of the destination Kinesis data stream to write to.'),
  ),
}).describe(
  "When you configure a SQL-based Kinesis Data Analytics application's output, identifies a Kinesis data stream as the destination. You provide the stream Amazon Resource Name (ARN). ",
)

export type KinesisStreamsOutput = typeof KinesisStreamsOutputSchema.infer

export const KinesisFirehoseOutputSchema = type({
  ResourceARN: type(ResourceARNSchema).and(
    type('unknown').describe('The ARN of the destination delivery stream to write to.'),
  ),
}).describe(
  'For a SQL-based Kinesis Data Analytics application, when configuring application output, identifies a Kinesis Data Firehose delivery stream as the destination. You provide the stream Amazon Resource Name (ARN) of the delivery stream. ',
)

export type KinesisFirehoseOutput = typeof KinesisFirehoseOutputSchema.infer

export const LambdaOutputSchema = type({
  ResourceARN: type(ResourceARNSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the destination Lambda function to write to.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: Amazon Lambda</a> </p> </note>',
    ),
  ),
}).describe(
  "When you configure a SQL-based Kinesis Data Analytics application's output, identifies an Amazon Lambda function as the destination. You provide the function Amazon Resource Name (ARN) of the Lambda function. ",
)

export type LambdaOutput = typeof LambdaOutputSchema.infer

export const OutputSchema = type({
  Name: type(InAppStreamNameSchema).and(
    type('unknown').describe('The name of the in-application stream.'),
  ),
  'KinesisStreamsOutput?': type(KinesisStreamsOutputSchema).and(
    type('unknown').describe('Identifies a Kinesis data stream as the destination.'),
  ),
  'KinesisFirehoseOutput?': type(KinesisFirehoseOutputSchema).and(
    type('unknown').describe(
      'Identifies a Kinesis Data Firehose delivery stream as the destination.',
    ),
  ),
  'LambdaOutput?': type(LambdaOutputSchema).and(
    type('unknown').describe('Identifies an Amazon Lambda function as the destination.'),
  ),
  DestinationSchema: type(DestinationSchemaSchema).and(
    type('unknown').describe(
      'Describes the data format when records are written to the destination. ',
    ),
  ),
}).describe(
  "<p> Describes a SQL-based Kinesis Data Analytics application's output configuration, in which you identify an in-application stream and a destination where you want the in-application stream data to be written. The destination can be a Kinesis data stream or a Kinesis Data Firehose delivery stream. </p> <p/>",
)

export type Output = typeof OutputSchema.infer

export const AddApplicationOutputRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe(
      'The name of the application to which you want to add the output configuration.',
    ),
  ),
  CurrentApplicationVersionId: type(ApplicationVersionIdSchema).and(
    type('unknown').describe(
      'The version of the application to which you want to add the output configuration. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned. ',
    ),
  ),
  Output: type(OutputSchema).and(
    type('unknown').describe(
      'An array of objects, each describing one output configuration. In the output configuration, you specify the name of an in-application stream, a destination (that is, a Kinesis data stream, a Kinesis Data Firehose delivery stream, or an Amazon Lambda function), and record the formation to use when writing to the destination.',
    ),
  ),
})

export type AddApplicationOutputRequest = typeof AddApplicationOutputRequestSchema.infer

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

export const S3ReferenceDataSourceDescriptionSchema = type({
  BucketARN: type(BucketARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the S3 bucket.'),
  ),
  FileKey: type(FileKeySchema).and(type('unknown').describe('Amazon S3 object key name.')),
  'ReferenceRoleARN?': type(RoleARNSchema).and(
    type('unknown').describe(
      '<p>The ARN of the IAM role that Kinesis Data Analytics can assume to read the Amazon S3 object on your behalf to populate the in-application reference table. </p> <note> <p>Provided for backward compatibility. Applications that are created with the current API version have an application-level service execution role rather than a resource-level role.</p> </note>',
    ),
  ),
}).describe(
  'For a SQL-based Kinesis Data Analytics application, provides the bucket name and object key name that stores the reference data.',
)

export type S3ReferenceDataSourceDescription = typeof S3ReferenceDataSourceDescriptionSchema.infer

export const ReferenceDataSourceDescriptionSchema = type({
  ReferenceId: type(IdSchema).and(
    type('unknown').describe(
      'The ID of the reference data source. This is the ID that Kinesis Data Analytics assigns when you add the reference data source to your application using the <a>CreateApplication</a> or <a>UpdateApplication</a> operation.',
    ),
  ),
  TableName: type(InAppTableNameSchema).and(
    type('unknown').describe(
      'The in-application table name created by the specific reference data source configuration.',
    ),
  ),
  S3ReferenceDataSourceDescription: type(S3ReferenceDataSourceDescriptionSchema).and(
    type('unknown').describe(
      'Provides the Amazon S3 bucket name, the object key name that contains the reference data. ',
    ),
  ),
  'ReferenceSchema?': type(SourceSchemaSchema).and(
    type('unknown').describe(
      'Describes the format of the data in the streaming source, and how each data element maps to corresponding columns created in the in-application stream.',
    ),
  ),
}).describe(
  'For a SQL-based Kinesis Data Analytics application, describes the reference data source configured for an application.',
)

export type ReferenceDataSourceDescription = typeof ReferenceDataSourceDescriptionSchema.infer

export const ReferenceDataSourceDescriptionsSchema = type(
  ReferenceDataSourceDescriptionSchema,
).array()

export type ReferenceDataSourceDescriptions = typeof ReferenceDataSourceDescriptionsSchema.infer

export const AddApplicationReferenceDataSourceResponseSchema = type({
  'ApplicationARN?': type(ResourceARNSchema).and(
    type('unknown').describe('The application Amazon Resource Name (ARN).'),
  ),
  'ApplicationVersionId?': type(ApplicationVersionIdSchema).and(
    type('unknown').describe(
      'The updated application version ID. Kinesis Data Analytics increments this ID when the application is updated.',
    ),
  ),
  'ReferenceDataSourceDescriptions?': type(ReferenceDataSourceDescriptionsSchema).and(
    type('unknown').describe('Describes reference data sources configured for the application. '),
  ),
})

export type AddApplicationReferenceDataSourceResponse =
  typeof AddApplicationReferenceDataSourceResponseSchema.infer

export const S3ReferenceDataSourceSchema = type({
  'BucketARN?': type(BucketARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the S3 bucket.'),
  ),
  'FileKey?': type(FileKeySchema).and(
    type('unknown').describe('The object key name containing the reference data.'),
  ),
}).describe(
  '<p>For a SQL-based Kinesis Data Analytics application, identifies the Amazon S3 bucket and object that contains the reference data.</p> <p>A Kinesis Data Analytics application loads reference data only once. If the data changes, you call the <a>UpdateApplication</a> operation to trigger reloading of data into your application. </p>',
)

export type S3ReferenceDataSource = typeof S3ReferenceDataSourceSchema.infer

export const ReferenceDataSourceSchema = type({
  TableName: type(InAppTableNameSchema).and(
    type('unknown').describe('The name of the in-application table to create.'),
  ),
  'S3ReferenceDataSource?': type(S3ReferenceDataSourceSchema).and(
    type('unknown').describe(
      'Identifies the S3 bucket and object that contains the reference data. A Kinesis Data Analytics application loads reference data only once. If the data changes, you call the <a>UpdateApplication</a> operation to trigger reloading of data into your application. ',
    ),
  ),
  ReferenceSchema: type(SourceSchemaSchema).and(
    type('unknown').describe(
      'Describes the format of the data in the streaming source, and how each data element maps to corresponding columns created in the in-application stream.',
    ),
  ),
}).describe(
  'For a SQL-based Kinesis Data Analytics application, describes the reference data source by providing the source information (Amazon S3 bucket name and object key name), the resulting in-application table name that is created, and the necessary schema to map the data elements in the Amazon S3 object to the in-application table.',
)

export type ReferenceDataSource = typeof ReferenceDataSourceSchema.infer

export const AddApplicationReferenceDataSourceRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('The name of an existing application.'),
  ),
  CurrentApplicationVersionId: type(ApplicationVersionIdSchema).and(
    type('unknown').describe(
      'The version of the application for which you are adding the reference data source. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned.',
    ),
  ),
  ReferenceDataSource: type(ReferenceDataSourceSchema).and(
    type('unknown').describe(
      'The reference data source can be an object in your Amazon S3 bucket. Kinesis Data Analytics reads the object and copies the data into the in-application table that is created. You provide an S3 bucket, object key name, and the resulting in-application table that is created. ',
    ),
  ),
})

export type AddApplicationReferenceDataSourceRequest =
  typeof AddApplicationReferenceDataSourceRequestSchema.infer

export const VpcIdSchema = type('string')

export type VpcId = typeof VpcIdSchema.infer

export const SubnetIdSchema = type('string')

export type SubnetId = typeof SubnetIdSchema.infer

export const SubnetIdsSchema = type(type(SubnetIdSchema).array()).and(type('1 <= unknown[] <= 16'))

export type SubnetIds = typeof SubnetIdsSchema.infer

export const SecurityGroupIdSchema = type('string')

export type SecurityGroupId = typeof SecurityGroupIdSchema.infer

export const SecurityGroupIdsSchema = type(type(SecurityGroupIdSchema).array()).and(
  type('1 <= unknown[] <= 5'),
)

export type SecurityGroupIds = typeof SecurityGroupIdsSchema.infer

export const VpcConfigurationDescriptionSchema = type({
  VpcConfigurationId: type(IdSchema).and(
    type('unknown').describe('The ID of the VPC configuration.'),
  ),
  VpcId: type(VpcIdSchema).and(type('unknown').describe('The ID of the associated VPC.')),
  SubnetIds: type(SubnetIdsSchema).and(
    type('unknown').describe(
      'The array of <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_Subnet.html">Subnet</a> IDs used by the VPC configuration.',
    ),
  ),
  SecurityGroupIds: type(SecurityGroupIdsSchema).and(
    type('unknown').describe(
      'The array of <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_SecurityGroup.html">SecurityGroup</a> IDs used by the VPC configuration.',
    ),
  ),
}).describe('Describes the parameters of a VPC used by the application.')

export type VpcConfigurationDescription = typeof VpcConfigurationDescriptionSchema.infer

export const AddApplicationVpcConfigurationResponseSchema = type({
  'ApplicationARN?': type(ResourceARNSchema).and(
    type('unknown').describe('The ARN of the application.'),
  ),
  'ApplicationVersionId?': type(ApplicationVersionIdSchema).and(
    type('unknown').describe(
      'Provides the current application version. Kinesis Data Analytics updates the ApplicationVersionId each time you update the application.',
    ),
  ),
  'VpcConfigurationDescription?': type(VpcConfigurationDescriptionSchema).and(
    type('unknown').describe('The parameters of the new VPC configuration.'),
  ),
})

export type AddApplicationVpcConfigurationResponse =
  typeof AddApplicationVpcConfigurationResponseSchema.infer

export const VpcConfigurationSchema = type({
  SubnetIds: type(SubnetIdsSchema).and(
    type('unknown').describe(
      'The array of <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_Subnet.html">Subnet</a> IDs used by the VPC configuration.',
    ),
  ),
  SecurityGroupIds: type(SecurityGroupIdsSchema).and(
    type('unknown').describe(
      'The array of <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_SecurityGroup.html">SecurityGroup</a> IDs used by the VPC configuration.',
    ),
  ),
}).describe('Describes the parameters of a VPC used by the application.')

export type VpcConfiguration = typeof VpcConfigurationSchema.infer

export const AddApplicationVpcConfigurationRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('The name of an existing application.'),
  ),
  'CurrentApplicationVersionId?': type(ApplicationVersionIdSchema).and(
    type('unknown').describe(
      'The version of the application to which you want to add the VPC configuration. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.',
    ),
  ),
  VpcConfiguration: type(VpcConfigurationSchema).and(
    type('unknown').describe('Description of the VPC to add to the application.'),
  ),
  'ConditionalToken?': type(ConditionalTokenSchema).and(
    type('unknown').describe(
      "A value you use to implement strong concurrency for application updates. You must provide the <code>ApplicationVersionID</code> or the <code>ConditionalToken</code>. You get the application's current <code>ConditionalToken</code> using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.",
    ),
  ),
})

export type AddApplicationVpcConfigurationRequest =
  typeof AddApplicationVpcConfigurationRequestSchema.infer

export const ApplicationDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ApplicationDescription = typeof ApplicationDescriptionSchema.infer

export const RuntimeEnvironmentSchema = type(
  "'SQL-1_0' | 'FLINK-1_6' | 'FLINK-1_8' | 'ZEPPELIN-FLINK-1_0' | 'FLINK-1_11' | 'FLINK-1_13' | 'ZEPPELIN-FLINK-2_0' | 'FLINK-1_15'",
)

export type RuntimeEnvironment = typeof RuntimeEnvironmentSchema.infer

export const ApplicationStatusSchema = type(
  "'DELETING' | 'STARTING' | 'STOPPING' | 'READY' | 'RUNNING' | 'UPDATING' | 'AUTOSCALING' | 'FORCE_STOPPING' | 'ROLLING_BACK' | 'MAINTENANCE' | 'ROLLED_BACK'",
)

export type ApplicationStatus = typeof ApplicationStatusSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const SqlApplicationConfigurationDescriptionSchema = type({
  'InputDescriptions?': type(InputDescriptionsSchema).and(
    type('unknown').describe(
      'The array of <a>InputDescription</a> objects describing the input streams used by the application.',
    ),
  ),
  'OutputDescriptions?': type(OutputDescriptionsSchema).and(
    type('unknown').describe(
      'The array of <a>OutputDescription</a> objects describing the destination streams used by the application.',
    ),
  ),
  'ReferenceDataSourceDescriptions?': type(ReferenceDataSourceDescriptionsSchema).and(
    type('unknown').describe(
      'The array of <a>ReferenceDataSourceDescription</a> objects describing the reference data sources used by the application.',
    ),
  ),
}).describe(
  'Describes the inputs, outputs, and reference data sources for a SQL-based Kinesis Data Analytics application.',
)

export type SqlApplicationConfigurationDescription =
  typeof SqlApplicationConfigurationDescriptionSchema.infer

export const CodeContentTypeSchema = type("'PLAINTEXT' | 'ZIPFILE'")

export type CodeContentType = typeof CodeContentTypeSchema.infer

export const TextContentSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 102400 || ctx.mustBe('at most 102400 characters'))

export type TextContent = typeof TextContentSchema.infer

export const CodeMD5Schema = type('string').narrow(
  (data, ctx) => [...data].length === 128 || ctx.mustBe('exactly 128 characters'),
)

export type CodeMD5 = typeof CodeMD5Schema.infer

export const CodeSizeSchema = type('number.integer >= 0 & number.integer <= 52428800')

export type CodeSize = typeof CodeSizeSchema.infer

export const ObjectVersionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ObjectVersion = typeof ObjectVersionSchema.infer

export const S3ApplicationCodeLocationDescriptionSchema = type({
  BucketARN: type(BucketARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the S3 bucket containing the application code.',
    ),
  ),
  FileKey: type(FileKeySchema).and(
    type('unknown').describe('The file key for the object containing the application code.'),
  ),
  'ObjectVersion?': type(ObjectVersionSchema).and(
    type('unknown').describe('The version of the object containing the application code.'),
  ),
}).describe("Describes the location of an application's code stored in an S3 bucket.")

export type S3ApplicationCodeLocationDescription =
  typeof S3ApplicationCodeLocationDescriptionSchema.infer

export const CodeContentDescriptionSchema = type({
  'TextContent?': type(TextContentSchema).and(type('unknown').describe('The text-format code')),
  'CodeMD5?': type(CodeMD5Schema).and(
    type('unknown').describe('The checksum that can be used to validate zip-format code.'),
  ),
  'CodeSize?': type(CodeSizeSchema).and(
    type('unknown').describe(
      'The size in bytes of the application code. Can be used to validate zip-format code.',
    ),
  ),
  'S3ApplicationCodeLocationDescription?': type(S3ApplicationCodeLocationDescriptionSchema).and(
    type('unknown').describe(
      'The S3 bucket Amazon Resource Name (ARN), file key, and object version of the application code stored in Amazon S3.',
    ),
  ),
}).describe('Describes details about the code of a Kinesis Data Analytics application.')

export type CodeContentDescription = typeof CodeContentDescriptionSchema.infer

export const ApplicationCodeConfigurationDescriptionSchema = type({
  CodeContentType: type(CodeContentTypeSchema).and(
    type('unknown').describe('Specifies whether the code content is in text or zip format.'),
  ),
  'CodeContentDescription?': type(CodeContentDescriptionSchema).and(
    type('unknown').describe(
      'Describes details about the location and format of the application code.',
    ),
  ),
}).describe('Describes code configuration for an application.')

export type ApplicationCodeConfigurationDescription =
  typeof ApplicationCodeConfigurationDescriptionSchema.infer

export const ApplicationRestoreTypeSchema = type(
  "'SKIP_RESTORE_FROM_SNAPSHOT' | 'RESTORE_FROM_LATEST_SNAPSHOT' | 'RESTORE_FROM_CUSTOM_SNAPSHOT'",
)

export type ApplicationRestoreType = typeof ApplicationRestoreTypeSchema.infer

export const SnapshotNameSchema = type('string')
  .and(/[a-zA-Z0-9_.-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type SnapshotName = typeof SnapshotNameSchema.infer

export const ApplicationRestoreConfigurationSchema = type({
  ApplicationRestoreType: type(ApplicationRestoreTypeSchema).and(
    type('unknown').describe('Specifies how the application should be restored.'),
  ),
  'SnapshotName?': type(SnapshotNameSchema).and(
    type('unknown').describe(
      'The identifier of an existing snapshot of application state to use to restart an application. The application uses this value if <code>RESTORE_FROM_CUSTOM_SNAPSHOT</code> is specified for the <code>ApplicationRestoreType</code>.',
    ),
  ),
}).describe(
  'Specifies the method and snapshot to use when restarting an application using previously saved application state.',
)

export type ApplicationRestoreConfiguration = typeof ApplicationRestoreConfigurationSchema.infer

export const BooleanObjectSchema = type('boolean')

export type BooleanObject = typeof BooleanObjectSchema.infer

export const FlinkRunConfigurationSchema = type({
  'AllowNonRestoredState?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      '<p>When restoring from a snapshot, specifies whether the runtime is allowed to skip a state that cannot be mapped to the new program. This will happen if the program is updated between snapshots to remove stateful parameters, and state data in the snapshot no longer corresponds to valid application data. For more information, see <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/ops/state/savepoints.html#allowing-non-restored-state"> Allowing Non-Restored State</a> in the <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/">Apache Flink documentation</a>.</p> <note> <p>This value defaults to <code>false</code>. If you update your application without specifying this parameter, <code>AllowNonRestoredState</code> will be set to <code>false</code>, even if it was previously set to <code>true</code>.</p> </note>',
    ),
  ),
}).describe(
  'Describes the starting parameters for a Flink-based Kinesis Data Analytics application.',
)

export type FlinkRunConfiguration = typeof FlinkRunConfigurationSchema.infer

export const RunConfigurationDescriptionSchema = type({
  'ApplicationRestoreConfigurationDescription?': type(ApplicationRestoreConfigurationSchema).and(
    type('unknown').describe('Describes the restore behavior of a restarting application.'),
  ),
  'FlinkRunConfigurationDescription?': FlinkRunConfigurationSchema,
}).describe('Describes the starting properties for a Kinesis Data Analytics application.')

export type RunConfigurationDescription = typeof RunConfigurationDescriptionSchema.infer

export const ConfigurationTypeSchema = type("'DEFAULT' | 'CUSTOM'")

export type ConfigurationType = typeof ConfigurationTypeSchema.infer

export const CheckpointIntervalSchema = type('number.integer >= 1')

export type CheckpointInterval = typeof CheckpointIntervalSchema.infer

export const MinPauseBetweenCheckpointsSchema = type('number.integer >= 0')

export type MinPauseBetweenCheckpoints = typeof MinPauseBetweenCheckpointsSchema.infer

export const CheckpointConfigurationDescriptionSchema = type({
  'ConfigurationType?': type(ConfigurationTypeSchema).and(
    type('unknown').describe(
      '<p>Describes whether the application uses the default checkpointing behavior in Kinesis Data Analytics. </p> <note> <p>If this value is set to <code>DEFAULT</code>, the application will use the following values, even if they are set to other values using APIs or application code:</p> <ul> <li> <p> <b>CheckpointingEnabled:</b> true</p> </li> <li> <p> <b>CheckpointInterval:</b> 60000</p> </li> <li> <p> <b>MinPauseBetweenCheckpoints:</b> 5000</p> </li> </ul> </note>',
    ),
  ),
  'CheckpointingEnabled?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      '<p>Describes whether checkpointing is enabled for a Flink-based Kinesis Data Analytics application.</p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>CheckpointingEnabled</code> value of <code>true</code>, even if this value is set to another value using this API or in application code.</p> </note>',
    ),
  ),
  'CheckpointInterval?': type(CheckpointIntervalSchema).and(
    type('unknown').describe(
      '<p>Describes the interval in milliseconds between checkpoint operations. </p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>CheckpointInterval</code> value of 60000, even if this value is set to another value using this API or in application code.</p> </note>',
    ),
  ),
  'MinPauseBetweenCheckpoints?': type(MinPauseBetweenCheckpointsSchema).and(
    type('unknown').describe(
      '<p>Describes the minimum time in milliseconds after a checkpoint operation completes that a new checkpoint operation can start. </p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>MinPauseBetweenCheckpoints</code> value of 5000, even if this value is set using this API or in application code.</p> </note>',
    ),
  ),
}).describe(
  'Describes checkpointing parameters for a Flink-based Kinesis Data Analytics application.',
)

export type CheckpointConfigurationDescription =
  typeof CheckpointConfigurationDescriptionSchema.infer

export const MetricsLevelSchema = type("'APPLICATION' | 'TASK' | 'OPERATOR' | 'PARALLELISM'")

export type MetricsLevel = typeof MetricsLevelSchema.infer

export const LogLevelSchema = type("'INFO' | 'WARN' | 'ERROR' | 'DEBUG'")

export type LogLevel = typeof LogLevelSchema.infer

export const MonitoringConfigurationDescriptionSchema = type({
  'ConfigurationType?': type(ConfigurationTypeSchema).and(
    type('unknown').describe(
      'Describes whether to use the default CloudWatch logging configuration for an application.',
    ),
  ),
  'MetricsLevel?': type(MetricsLevelSchema).and(
    type('unknown').describe(
      'Describes the granularity of the CloudWatch Logs for an application.',
    ),
  ),
  'LogLevel?': type(LogLevelSchema).and(
    type('unknown').describe('Describes the verbosity of the CloudWatch Logs for an application.'),
  ),
}).describe('Describes configuration parameters for CloudWatch logging for an application.')

export type MonitoringConfigurationDescription =
  typeof MonitoringConfigurationDescriptionSchema.infer

export const ParallelismSchema = type('number.integer >= 1')

export type Parallelism = typeof ParallelismSchema.infer

export const ParallelismPerKPUSchema = type('number.integer >= 1')

export type ParallelismPerKPU = typeof ParallelismPerKPUSchema.infer

export const ParallelismConfigurationDescriptionSchema = type({
  'ConfigurationType?': type(ConfigurationTypeSchema).and(
    type('unknown').describe(
      'Describes whether the application uses the default parallelism for the Kinesis Data Analytics service. ',
    ),
  ),
  'Parallelism?': type(ParallelismSchema).and(
    type('unknown').describe(
      'Describes the initial number of parallel tasks that a Flink-based Kinesis Data Analytics application can perform. If <code>AutoScalingEnabled</code> is set to True, then Kinesis Data Analytics can increase the <code>CurrentParallelism</code> value in response to application load. The service can increase <code>CurrentParallelism</code> up to the maximum parallelism, which is <code>ParalellismPerKPU</code> times the maximum KPUs for the application. The maximum KPUs for an application is 32 by default, and can be increased by requesting a limit increase. If application load is reduced, the service can reduce the <code>CurrentParallelism</code> value down to the <code>Parallelism</code> setting.',
    ),
  ),
  'ParallelismPerKPU?': type(ParallelismPerKPUSchema).and(
    type('unknown').describe(
      'Describes the number of parallel tasks that a Flink-based Kinesis Data Analytics application can perform per Kinesis Processing Unit (KPU) used by the application.',
    ),
  ),
  'CurrentParallelism?': type(ParallelismSchema).and(
    type('unknown').describe(
      'Describes the current number of parallel tasks that a Flink-based Kinesis Data Analytics application can perform. If <code>AutoScalingEnabled</code> is set to True, Kinesis Data Analytics can increase this value in response to application load. The service can increase this value up to the maximum parallelism, which is <code>ParalellismPerKPU</code> times the maximum KPUs for the application. The maximum KPUs for an application is 32 by default, and can be increased by requesting a limit increase. If application load is reduced, the service can reduce the <code>CurrentParallelism</code> value down to the <code>Parallelism</code> setting.',
    ),
  ),
  'AutoScalingEnabled?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      'Describes whether the Kinesis Data Analytics service can increase the parallelism of the application in response to increased throughput.',
    ),
  ),
}).describe(
  'Describes parameters for how a Flink-based Kinesis Data Analytics application executes multiple tasks simultaneously.',
)

export type ParallelismConfigurationDescription =
  typeof ParallelismConfigurationDescriptionSchema.infer

export const JobPlanDescriptionSchema = type('string')

export type JobPlanDescription = typeof JobPlanDescriptionSchema.infer

export const FlinkApplicationConfigurationDescriptionSchema = type({
  'CheckpointConfigurationDescription?': type(CheckpointConfigurationDescriptionSchema).and(
    type('unknown').describe(
      "Describes an application's checkpointing configuration. Checkpointing is the process of persisting application state for fault tolerance.",
    ),
  ),
  'MonitoringConfigurationDescription?': type(MonitoringConfigurationDescriptionSchema).and(
    type('unknown').describe(
      'Describes configuration parameters for Amazon CloudWatch logging for an application.',
    ),
  ),
  'ParallelismConfigurationDescription?': type(ParallelismConfigurationDescriptionSchema).and(
    type('unknown').describe(
      'Describes parameters for how an application executes multiple tasks simultaneously.',
    ),
  ),
  'JobPlanDescription?': type(JobPlanDescriptionSchema).and(
    type('unknown').describe(
      'The job plan for an application. For more information about the job plan, see <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/internals/job_scheduling.html">Jobs and Scheduling</a> in the <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/">Apache Flink Documentation</a>. To retrieve the job plan for the application, use the <a>DescribeApplicationRequest$IncludeAdditionalDetails</a> parameter of the <a>DescribeApplication</a> operation.',
    ),
  ),
}).describe(
  'Describes configuration parameters for a Flink-based Kinesis Data Analytics application.',
)

export type FlinkApplicationConfigurationDescription =
  typeof FlinkApplicationConfigurationDescriptionSchema.infer

export const PropertyValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type PropertyValue = typeof PropertyValueSchema.infer

export const PropertyMapSchema = type({ '[string]': PropertyValueSchema })

export type PropertyMap = typeof PropertyMapSchema.infer

export const PropertyGroupSchema = type({
  PropertyGroupId: type(IdSchema).and(
    type('unknown').describe(
      'Describes the key of an application execution property key-value pair.',
    ),
  ),
  PropertyMap: type(PropertyMapSchema).and(
    type('unknown').describe(
      'Describes the value of an application execution property key-value pair.',
    ),
  ),
}).describe('Property key-value pairs passed into an application.')

export type PropertyGroup = typeof PropertyGroupSchema.infer

export const PropertyGroupsSchema = type(type(PropertyGroupSchema).array()).and(
  type('unknown[] <= 50'),
)

export type PropertyGroups = typeof PropertyGroupsSchema.infer

export const EnvironmentPropertyDescriptionsSchema = type({
  'PropertyGroupDescriptions?': type(PropertyGroupsSchema).and(
    type('unknown').describe('Describes the execution property groups.'),
  ),
}).describe('Describes the execution properties for an Apache Flink runtime.')

export type EnvironmentPropertyDescriptions = typeof EnvironmentPropertyDescriptionsSchema.infer

export const ApplicationSnapshotConfigurationDescriptionSchema = type({
  SnapshotsEnabled: type(BooleanObjectSchema).and(
    type('unknown').describe(
      'Describes whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
    ),
  ),
}).describe(
  'Describes whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
)

export type ApplicationSnapshotConfigurationDescription =
  typeof ApplicationSnapshotConfigurationDescriptionSchema.infer

export const VpcConfigurationDescriptionsSchema = type(VpcConfigurationDescriptionSchema).array()

export type VpcConfigurationDescriptions = typeof VpcConfigurationDescriptionsSchema.infer

export const ZeppelinMonitoringConfigurationDescriptionSchema = type({
  'LogLevel?': type(LogLevelSchema).and(
    type('unknown').describe('Describes the verbosity of the CloudWatch Logs for an application.'),
  ),
}).describe(
  'The monitoring configuration for Apache Zeppelin within a Kinesis Data Analytics Studio notebook.',
)

export type ZeppelinMonitoringConfigurationDescription =
  typeof ZeppelinMonitoringConfigurationDescriptionSchema.infer

export const DatabaseARNSchema = type('string')
  .and(/arn:.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type DatabaseARN = typeof DatabaseARNSchema.infer

export const GlueDataCatalogConfigurationDescriptionSchema = type({
  DatabaseARN: type(DatabaseARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the database.'),
  ),
}).describe(
  'The configuration of the Glue Data Catalog that you use for Apache Flink SQL queries and table API transforms that you write in an application.',
)

export type GlueDataCatalogConfigurationDescription =
  typeof GlueDataCatalogConfigurationDescriptionSchema.infer

export const CatalogConfigurationDescriptionSchema = type({
  GlueDataCatalogConfigurationDescription: type(GlueDataCatalogConfigurationDescriptionSchema).and(
    type('unknown').describe(
      'The configuration parameters for the default Amazon Glue database. You use this database for SQL queries that you write in a Kinesis Data Analytics Studio notebook.',
    ),
  ),
}).describe(
  'The configuration parameters for the default Amazon Glue database. You use this database for Apache Flink SQL queries and table API transforms that you write in a Kinesis Data Analytics Studio notebook.',
)

export type CatalogConfigurationDescription = typeof CatalogConfigurationDescriptionSchema.infer

export const BasePathSchema = type('string')
  .and(/[a-zA-Z0-9\/!-_.*'()]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type BasePath = typeof BasePathSchema.infer

export const S3ContentBaseLocationDescriptionSchema = type({
  BucketARN: type(BucketARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the S3 bucket.'),
  ),
  'BasePath?': type(BasePathSchema).and(
    type('unknown').describe('The base path for the S3 bucket.'),
  ),
}).describe('The description of the S3 base location that holds the application.')

export type S3ContentBaseLocationDescription = typeof S3ContentBaseLocationDescriptionSchema.infer

export const DeployAsApplicationConfigurationDescriptionSchema = type({
  S3ContentLocationDescription: type(S3ContentBaseLocationDescriptionSchema).and(
    type('unknown').describe(
      'The location that holds the data required to specify an Amazon Data Analytics application.',
    ),
  ),
}).describe(
  'The configuration information required to deploy an Amazon Data Analytics Studio notebook as an application with durable state.',
)

export type DeployAsApplicationConfigurationDescription =
  typeof DeployAsApplicationConfigurationDescriptionSchema.infer

export const ArtifactTypeSchema = type("'UDF' | 'DEPENDENCY_JAR'")

export type ArtifactType = typeof ArtifactTypeSchema.infer

export const S3ContentLocationSchema = type({
  BucketARN: type(BucketARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the S3 bucket containing the application code.',
    ),
  ),
  FileKey: type(FileKeySchema).and(
    type('unknown').describe('The file key for the object containing the application code.'),
  ),
  'ObjectVersion?': type(ObjectVersionSchema).and(
    type('unknown').describe('The version of the object containing the application code.'),
  ),
}).describe(
  'For a Kinesis Data Analytics application provides a description of an Amazon S3 object, including the Amazon Resource Name (ARN) of the S3 bucket, the name of the Amazon S3 object that contains the data, and the version number of the Amazon S3 object that contains the data. ',
)

export type S3ContentLocation = typeof S3ContentLocationSchema.infer

export const MavenGroupIdSchema = type('string')
  .and(/[a-zA-Z0-9_.-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type MavenGroupId = typeof MavenGroupIdSchema.infer

export const MavenArtifactIdSchema = type('string')
  .and(/[a-zA-Z0-9_.-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type MavenArtifactId = typeof MavenArtifactIdSchema.infer

export const MavenVersionSchema = type('string')
  .and(/[a-zA-Z0-9_.-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type MavenVersion = typeof MavenVersionSchema.infer

export const MavenReferenceSchema = type({
  GroupId: type(MavenGroupIdSchema).and(
    type('unknown').describe('The group ID of the Maven reference.'),
  ),
  ArtifactId: type(MavenArtifactIdSchema).and(
    type('unknown').describe('The artifact ID of the Maven reference.'),
  ),
  Version: type(MavenVersionSchema).and(
    type('unknown').describe('The version of the Maven reference.'),
  ),
}).describe(
  'The information required to specify a Maven reference. You can use Maven references to specify dependency JAR files.',
)

export type MavenReference = typeof MavenReferenceSchema.infer

export const CustomArtifactConfigurationDescriptionSchema = type({
  'ArtifactType?': type(ArtifactTypeSchema).and(
    type('unknown').describe(
      ' <code>UDF</code> stands for user-defined functions. This type of artifact must be in an S3 bucket. A <code>DEPENDENCY_JAR</code> can be in either Maven or an S3 bucket.',
    ),
  ),
  'S3ContentLocationDescription?': S3ContentLocationSchema,
  'MavenReferenceDescription?': type(MavenReferenceSchema).and(
    type('unknown').describe('The parameters that are required to specify a Maven dependency.'),
  ),
}).describe('Specifies a dependency JAR or a JAR of user-defined functions.')

export type CustomArtifactConfigurationDescription =
  typeof CustomArtifactConfigurationDescriptionSchema.infer

export const CustomArtifactsConfigurationDescriptionListSchema = type(
  type(CustomArtifactConfigurationDescriptionSchema).array(),
).and(type('unknown[] <= 50'))

export type CustomArtifactsConfigurationDescriptionList =
  typeof CustomArtifactsConfigurationDescriptionListSchema.infer

export const ZeppelinApplicationConfigurationDescriptionSchema = type({
  MonitoringConfigurationDescription: type(ZeppelinMonitoringConfigurationDescriptionSchema).and(
    type('unknown').describe(
      'The monitoring configuration of a Kinesis Data Analytics Studio notebook.',
    ),
  ),
  'CatalogConfigurationDescription?': type(CatalogConfigurationDescriptionSchema).and(
    type('unknown').describe(
      'The Amazon Glue Data Catalog that is associated with the Kinesis Data Analytics Studio notebook.',
    ),
  ),
  'DeployAsApplicationConfigurationDescription?': type(
    DeployAsApplicationConfigurationDescriptionSchema,
  ).and(
    type('unknown').describe(
      'The parameters required to deploy a Kinesis Data Analytics Studio notebook as an application with durable state.',
    ),
  ),
  'CustomArtifactsConfigurationDescription?': type(
    CustomArtifactsConfigurationDescriptionListSchema,
  ).and(
    type('unknown').describe(
      'Custom artifacts are dependency JARs and user-defined functions (UDF).',
    ),
  ),
}).describe('The configuration of a Kinesis Data Analytics Studio notebook.')

export type ZeppelinApplicationConfigurationDescription =
  typeof ZeppelinApplicationConfigurationDescriptionSchema.infer

export const ApplicationConfigurationDescriptionSchema = type({
  'SqlApplicationConfigurationDescription?': type(SqlApplicationConfigurationDescriptionSchema).and(
    type('unknown').describe(
      'The details about inputs, outputs, and reference data sources for a SQL-based Kinesis Data Analytics application.',
    ),
  ),
  'ApplicationCodeConfigurationDescription?': type(
    ApplicationCodeConfigurationDescriptionSchema,
  ).and(
    type('unknown').describe(
      'The details about the application code for a Flink-based Kinesis Data Analytics application.',
    ),
  ),
  'RunConfigurationDescription?': type(RunConfigurationDescriptionSchema).and(
    type('unknown').describe(
      'The details about the starting properties for a Kinesis Data Analytics application.',
    ),
  ),
  'FlinkApplicationConfigurationDescription?': type(
    FlinkApplicationConfigurationDescriptionSchema,
  ).and(
    type('unknown').describe('The details about a Flink-based Kinesis Data Analytics application.'),
  ),
  'EnvironmentPropertyDescriptions?': type(EnvironmentPropertyDescriptionsSchema).and(
    type('unknown').describe(
      'Describes execution properties for a Flink-based Kinesis Data Analytics application.',
    ),
  ),
  'ApplicationSnapshotConfigurationDescription?': type(
    ApplicationSnapshotConfigurationDescriptionSchema,
  ).and(
    type('unknown').describe(
      'Describes whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
    ),
  ),
  'VpcConfigurationDescriptions?': type(VpcConfigurationDescriptionsSchema).and(
    type('unknown').describe(
      'The array of descriptions of VPC configurations available to the application.',
    ),
  ),
  'ZeppelinApplicationConfigurationDescription?': type(
    ZeppelinApplicationConfigurationDescriptionSchema,
  ).and(
    type('unknown').describe(
      'The configuration parameters for a Kinesis Data Analytics Studio notebook.',
    ),
  ),
}).describe(
  'Describes details about the application code and starting parameters for a Kinesis Data Analytics application.',
)

export type ApplicationConfigurationDescription =
  typeof ApplicationConfigurationDescriptionSchema.infer

export const ApplicationMaintenanceWindowStartTimeSchema = type('string')
  .and(/([01][0-9]|2[0-3]):[0-5][0-9]/)
  .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters'))

export type ApplicationMaintenanceWindowStartTime =
  typeof ApplicationMaintenanceWindowStartTimeSchema.infer

export const ApplicationMaintenanceWindowEndTimeSchema = type('string')
  .and(/([01][0-9]|2[0-3]):[0-5][0-9]/)
  .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters'))

export type ApplicationMaintenanceWindowEndTime =
  typeof ApplicationMaintenanceWindowEndTimeSchema.infer

export const ApplicationMaintenanceConfigurationDescriptionSchema = type({
  ApplicationMaintenanceWindowStartTime: type(ApplicationMaintenanceWindowStartTimeSchema).and(
    type('unknown').describe('The start time for the maintenance window.'),
  ),
  ApplicationMaintenanceWindowEndTime: type(ApplicationMaintenanceWindowEndTimeSchema).and(
    type('unknown').describe('The end time for the maintenance window.'),
  ),
}).describe('The details of the maintenance configuration for the application.')

export type ApplicationMaintenanceConfigurationDescription =
  typeof ApplicationMaintenanceConfigurationDescriptionSchema.infer

export const ApplicationModeSchema = type("'STREAMING' | 'INTERACTIVE'")

export type ApplicationMode = typeof ApplicationModeSchema.infer

export const ApplicationDetailSchema = type({
  ApplicationARN: type(ResourceARNSchema).and(
    type('unknown').describe('The ARN of the application.'),
  ),
  'ApplicationDescription?': type(ApplicationDescriptionSchema).and(
    type('unknown').describe('The description of the application.'),
  ),
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('The name of the application.'),
  ),
  RuntimeEnvironment: type(RuntimeEnvironmentSchema).and(
    type('unknown').describe('The runtime environment for the application.'),
  ),
  'ServiceExecutionRole?': type(RoleARNSchema).and(
    type('unknown').describe(
      'Specifies the IAM role that the application uses to access external resources.',
    ),
  ),
  ApplicationStatus: type(ApplicationStatusSchema).and(
    type('unknown').describe('The status of the application.'),
  ),
  ApplicationVersionId: type(ApplicationVersionIdSchema).and(
    type('unknown').describe(
      'Provides the current application version. Kinesis Data Analytics updates the <code>ApplicationVersionId</code> each time you update the application.',
    ),
  ),
  'CreateTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The current timestamp when the application was created.'),
  ),
  'LastUpdateTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The current timestamp when the application was last updated.'),
  ),
  'ApplicationConfigurationDescription?': type(ApplicationConfigurationDescriptionSchema).and(
    type('unknown').describe(
      'Describes details about the application code and starting parameters for a Kinesis Data Analytics application.',
    ),
  ),
  'CloudWatchLoggingOptionDescriptions?': type(CloudWatchLoggingOptionDescriptionsSchema).and(
    type('unknown').describe('Describes the application Amazon CloudWatch logging options.'),
  ),
  'ApplicationMaintenanceConfigurationDescription?': type(
    ApplicationMaintenanceConfigurationDescriptionSchema,
  ).and(
    type('unknown').describe('The details of the maintenance configuration for the application.'),
  ),
  'ApplicationVersionUpdatedFrom?': type(ApplicationVersionIdSchema).and(
    type('unknown').describe(
      'The previous application version before the latest application update. <a>RollbackApplication</a> reverts the application to this version.',
    ),
  ),
  'ApplicationVersionRolledBackFrom?': type(ApplicationVersionIdSchema).and(
    type('unknown').describe(
      'If you reverted the application using <a>RollbackApplication</a>, the application version when <code>RollbackApplication</code> was called.',
    ),
  ),
  'ConditionalToken?': type(ConditionalTokenSchema).and(
    type('unknown').describe(
      'A value you use to implement strong concurrency for application updates.',
    ),
  ),
  'ApplicationVersionRolledBackTo?': type(ApplicationVersionIdSchema).and(
    type('unknown').describe('The version to which you want to roll back the application.'),
  ),
  'ApplicationMode?': type(ApplicationModeSchema).and(
    type('unknown').describe(
      'To create a Kinesis Data Analytics Studio notebook, you must set the mode to <code>INTERACTIVE</code>. However, for a Kinesis Data Analytics for Apache Flink application, the mode is optional.',
    ),
  ),
}).describe(
  'Describes the application, including the application Amazon Resource Name (ARN), status, latest version, and input and output configurations.',
)

export type ApplicationDetail = typeof ApplicationDetailSchema.infer

export const CreateApplicationResponseSchema = type({
  ApplicationDetail: type(ApplicationDetailSchema).and(
    type('unknown').describe(
      'In response to your <code>CreateApplication</code> request, Kinesis Data Analytics returns a response with details of the application it created.',
    ),
  ),
})

export type CreateApplicationResponse = typeof CreateApplicationResponseSchema.infer

export const InputsSchema = type(InputSchema).array()

export type Inputs = typeof InputsSchema.infer

export const OutputsSchema = type(OutputSchema).array()

export type Outputs = typeof OutputsSchema.infer

export const ReferenceDataSourcesSchema = type(ReferenceDataSourceSchema).array()

export type ReferenceDataSources = typeof ReferenceDataSourcesSchema.infer

export const SqlApplicationConfigurationSchema = type({
  'Inputs?': type(InputsSchema).and(
    type('unknown').describe(
      'The array of <a>Input</a> objects describing the input streams used by the application.',
    ),
  ),
  'Outputs?': type(OutputsSchema).and(
    type('unknown').describe(
      'The array of <a>Output</a> objects describing the destination streams used by the application.',
    ),
  ),
  'ReferenceDataSources?': type(ReferenceDataSourcesSchema).and(
    type('unknown').describe(
      'The array of <a>ReferenceDataSource</a> objects describing the reference data sources used by the application.',
    ),
  ),
}).describe(
  'Describes the inputs, outputs, and reference data sources for a SQL-based Kinesis Data Analytics application.',
)

export type SqlApplicationConfiguration = typeof SqlApplicationConfigurationSchema.infer

export const CheckpointConfigurationSchema = type({
  ConfigurationType: type(ConfigurationTypeSchema).and(
    type('unknown').describe(
      "<p>Describes whether the application uses Kinesis Data Analytics' default checkpointing behavior. You must set this property to <code>CUSTOM</code> in order to set the <code>CheckpointingEnabled</code>, <code>CheckpointInterval</code>, or <code>MinPauseBetweenCheckpoints</code> parameters.</p> <note> <p>If this value is set to <code>DEFAULT</code>, the application will use the following values, even if they are set to other values using APIs or application code:</p> <ul> <li> <p> <b>CheckpointingEnabled:</b> true</p> </li> <li> <p> <b>CheckpointInterval:</b> 60000</p> </li> <li> <p> <b>MinPauseBetweenCheckpoints:</b> 5000</p> </li> </ul> </note>",
    ),
  ),
  'CheckpointingEnabled?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      '<p>Describes whether checkpointing is enabled for a Flink-based Kinesis Data Analytics application.</p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>CheckpointingEnabled</code> value of <code>true</code>, even if this value is set to another value using this API or in application code.</p> </note>',
    ),
  ),
  'CheckpointInterval?': type(CheckpointIntervalSchema).and(
    type('unknown').describe(
      '<p>Describes the interval in milliseconds between checkpoint operations. </p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>CheckpointInterval</code> value of 60000, even if this value is set to another value using this API or in application code.</p> </note>',
    ),
  ),
  'MinPauseBetweenCheckpoints?': type(MinPauseBetweenCheckpointsSchema).and(
    type('unknown').describe(
      '<p>Describes the minimum time in milliseconds after a checkpoint operation completes that a new checkpoint operation can start. If a checkpoint operation takes longer than the <code>CheckpointInterval</code>, the application otherwise performs continual checkpoint operations. For more information, see <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/ops/state/large_state_tuning.html#tuning-checkpointing"> Tuning Checkpointing</a> in the <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/">Apache Flink Documentation</a>.</p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>MinPauseBetweenCheckpoints</code> value of 5000, even if this value is set using this API or in application code.</p> </note>',
    ),
  ),
}).describe(
  'Describes an application\'s checkpointing configuration. Checkpointing is the process of persisting application state for fault tolerance. For more information, see <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/concepts/programming-model.html#checkpoints-for-fault-tolerance"> Checkpoints for Fault Tolerance</a> in the <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/">Apache Flink Documentation</a>.',
)

export type CheckpointConfiguration = typeof CheckpointConfigurationSchema.infer

export const MonitoringConfigurationSchema = type({
  ConfigurationType: type(ConfigurationTypeSchema).and(
    type('unknown').describe(
      'Describes whether to use the default CloudWatch logging configuration for an application. You must set this property to <code>CUSTOM</code> in order to set the <code>LogLevel</code> or <code>MetricsLevel</code> parameters.',
    ),
  ),
  'MetricsLevel?': type(MetricsLevelSchema).and(
    type('unknown').describe(
      'Describes the granularity of the CloudWatch Logs for an application. The <code>Parallelism</code> level is not recommended for applications with a Parallelism over 64 due to excessive costs.',
    ),
  ),
  'LogLevel?': type(LogLevelSchema).and(
    type('unknown').describe('Describes the verbosity of the CloudWatch Logs for an application.'),
  ),
}).describe(
  'Describes configuration parameters for Amazon CloudWatch logging for an application. For more information about CloudWatch logging, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/java/monitoring-overview.html">Monitoring</a>.',
)

export type MonitoringConfiguration = typeof MonitoringConfigurationSchema.infer

export const ParallelismConfigurationSchema = type({
  ConfigurationType: type(ConfigurationTypeSchema).and(
    type('unknown').describe(
      "Describes whether the application uses the default parallelism for the Kinesis Data Analytics service. You must set this property to <code>CUSTOM</code> in order to change your application's <code>AutoScalingEnabled</code>, <code>Parallelism</code>, or <code>ParallelismPerKPU</code> properties.",
    ),
  ),
  'Parallelism?': type(ParallelismSchema).and(
    type('unknown').describe(
      'Describes the initial number of parallel tasks that a Flink-based Kinesis Data Analytics application can perform. If <code>AutoScalingEnabled</code> is set to True, Kinesis Data Analytics increases the <code>CurrentParallelism</code> value in response to application load. The service can increase the <code>CurrentParallelism</code> value up to the maximum parallelism, which is <code>ParalellismPerKPU</code> times the maximum KPUs for the application. The maximum KPUs for an application is 32 by default, and can be increased by requesting a limit increase. If application load is reduced, the service can reduce the <code>CurrentParallelism</code> value down to the <code>Parallelism</code> setting.',
    ),
  ),
  'ParallelismPerKPU?': type(ParallelismPerKPUSchema).and(
    type('unknown').describe(
      'Describes the number of parallel tasks that a Flink-based Kinesis Data Analytics application can perform per Kinesis Processing Unit (KPU) used by the application. For more information about KPUs, see <a href="http://aws.amazon.com/kinesis/data-analytics/pricing/">Amazon Kinesis Data Analytics Pricing</a>.',
    ),
  ),
  'AutoScalingEnabled?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      'Describes whether the Kinesis Data Analytics service can increase the parallelism of the application in response to increased throughput.',
    ),
  ),
}).describe(
  'Describes parameters for how a Flink-based Kinesis Data Analytics application executes multiple tasks simultaneously. For more information about parallelism, see <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/dev/parallel.html">Parallel Execution</a> in the <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/">Apache Flink Documentation</a>.',
)

export type ParallelismConfiguration = typeof ParallelismConfigurationSchema.infer

export const FlinkApplicationConfigurationSchema = type({
  'CheckpointConfiguration?': type(CheckpointConfigurationSchema).and(
    type('unknown').describe(
      'Describes an application\'s checkpointing configuration. Checkpointing is the process of persisting application state for fault tolerance. For more information, see <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/concepts/programming-model.html#checkpoints-for-fault-tolerance"> Checkpoints for Fault Tolerance</a> in the <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/">Apache Flink Documentation</a>. ',
    ),
  ),
  'MonitoringConfiguration?': type(MonitoringConfigurationSchema).and(
    type('unknown').describe(
      'Describes configuration parameters for Amazon CloudWatch logging for an application.',
    ),
  ),
  'ParallelismConfiguration?': type(ParallelismConfigurationSchema).and(
    type('unknown').describe(
      'Describes parameters for how an application executes multiple tasks simultaneously.',
    ),
  ),
}).describe(
  'Describes configuration parameters for a Flink-based Kinesis Data Analytics application or a Studio notebook.',
)

export type FlinkApplicationConfiguration = typeof FlinkApplicationConfigurationSchema.infer

export const EnvironmentPropertiesSchema = type({
  PropertyGroups: type(PropertyGroupsSchema).and(
    type('unknown').describe('Describes the execution property groups.'),
  ),
}).describe('Describes execution properties for a Flink-based Kinesis Data Analytics application.')

export type EnvironmentProperties = typeof EnvironmentPropertiesSchema.infer

export const ZipFileContentSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 52428800 || ctx.mustBe('at most 52428800 characters'))

export type ZipFileContent = typeof ZipFileContentSchema.infer

export const CodeContentSchema = type({
  'TextContent?': type(TextContentSchema).and(
    type('unknown').describe(
      'The text-format code for a Flink-based Kinesis Data Analytics application.',
    ),
  ),
  'ZipFileContent?': type(ZipFileContentSchema).and(
    type('unknown').describe(
      'The zip-format code for a Flink-based Kinesis Data Analytics application.',
    ),
  ),
  'S3ContentLocation?': type(S3ContentLocationSchema).and(
    type('unknown').describe(
      'Information about the Amazon S3 bucket that contains the application code.',
    ),
  ),
}).describe(
  'Specifies either the application code, or the location of the application code, for a Flink-based Kinesis Data Analytics application. ',
)

export type CodeContent = typeof CodeContentSchema.infer

export const ApplicationCodeConfigurationSchema = type({
  'CodeContent?': type(CodeContentSchema).and(
    type('unknown').describe('The location and type of the application code.'),
  ),
  CodeContentType: type(CodeContentTypeSchema).and(
    type('unknown').describe('Specifies whether the code content is in text or zip format.'),
  ),
}).describe('Describes code configuration for an application.')

export type ApplicationCodeConfiguration = typeof ApplicationCodeConfigurationSchema.infer

export const ApplicationSnapshotConfigurationSchema = type({
  SnapshotsEnabled: type(BooleanObjectSchema).and(
    type('unknown').describe(
      'Describes whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
    ),
  ),
}).describe(
  'Describes whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
)

export type ApplicationSnapshotConfiguration = typeof ApplicationSnapshotConfigurationSchema.infer

export const VpcConfigurationsSchema = type(VpcConfigurationSchema).array()

export type VpcConfigurations = typeof VpcConfigurationsSchema.infer

export const ZeppelinMonitoringConfigurationSchema = type({
  LogLevel: type(LogLevelSchema).and(
    type('unknown').describe('The verbosity of the CloudWatch Logs for an application.'),
  ),
}).describe(
  'Describes configuration parameters for Amazon CloudWatch logging for a Kinesis Data Analytics Studio notebook. For more information about CloudWatch logging, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/java/monitoring-overview.html">Monitoring</a>.',
)

export type ZeppelinMonitoringConfiguration = typeof ZeppelinMonitoringConfigurationSchema.infer

export const GlueDataCatalogConfigurationSchema = type({
  DatabaseARN: type(DatabaseARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the database.'),
  ),
}).describe(
  'The configuration of the Glue Data Catalog that you use for Apache Flink SQL queries and table API transforms that you write in an application.',
)

export type GlueDataCatalogConfiguration = typeof GlueDataCatalogConfigurationSchema.infer

export const CatalogConfigurationSchema = type({
  GlueDataCatalogConfiguration: type(GlueDataCatalogConfigurationSchema).and(
    type('unknown').describe(
      'The configuration parameters for the default Amazon Glue database. You use this database for Apache Flink SQL queries and table API transforms that you write in a Kinesis Data Analytics Studio notebook.',
    ),
  ),
}).describe(
  'The configuration parameters for the default Amazon Glue database. You use this database for SQL queries that you write in a Kinesis Data Analytics Studio notebook.',
)

export type CatalogConfiguration = typeof CatalogConfigurationSchema.infer

export const S3ContentBaseLocationSchema = type({
  BucketARN: type(BucketARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the S3 bucket.'),
  ),
  'BasePath?': type(BasePathSchema).and(
    type('unknown').describe('The base path for the S3 bucket.'),
  ),
}).describe('The S3 bucket that holds the application information.')

export type S3ContentBaseLocation = typeof S3ContentBaseLocationSchema.infer

export const DeployAsApplicationConfigurationSchema = type({
  S3ContentLocation: type(S3ContentBaseLocationSchema).and(
    type('unknown').describe(
      'The description of an Amazon S3 object that contains the Amazon Data Analytics application, including the Amazon Resource Name (ARN) of the S3 bucket, the name of the Amazon S3 object that contains the data, and the version number of the Amazon S3 object that contains the data. ',
    ),
  ),
}).describe(
  'The information required to deploy a Kinesis Data Analytics Studio notebook as an application with durable state.',
)

export type DeployAsApplicationConfiguration = typeof DeployAsApplicationConfigurationSchema.infer

export const CustomArtifactConfigurationSchema = type({
  ArtifactType: type(ArtifactTypeSchema).and(
    type('unknown').describe(
      ' <code>UDF</code> stands for user-defined functions. This type of artifact must be in an S3 bucket. A <code>DEPENDENCY_JAR</code> can be in either Maven or an S3 bucket.',
    ),
  ),
  'S3ContentLocation?': S3ContentLocationSchema,
  'MavenReference?': type(MavenReferenceSchema).and(
    type('unknown').describe('The parameters required to fully specify a Maven reference.'),
  ),
}).describe(
  'Specifies dependency JARs, as well as JAR files that contain user-defined functions (UDF).',
)

export type CustomArtifactConfiguration = typeof CustomArtifactConfigurationSchema.infer

export const CustomArtifactsConfigurationListSchema = type(
  type(CustomArtifactConfigurationSchema).array(),
).and(type('unknown[] <= 50'))

export type CustomArtifactsConfigurationList = typeof CustomArtifactsConfigurationListSchema.infer

export const ZeppelinApplicationConfigurationSchema = type({
  'MonitoringConfiguration?': type(ZeppelinMonitoringConfigurationSchema).and(
    type('unknown').describe(
      'The monitoring configuration of a Kinesis Data Analytics Studio notebook.',
    ),
  ),
  'CatalogConfiguration?': type(CatalogConfigurationSchema).and(
    type('unknown').describe(
      'The Amazon Glue Data Catalog that you use in queries in a Kinesis Data Analytics Studio notebook.',
    ),
  ),
  'DeployAsApplicationConfiguration?': type(DeployAsApplicationConfigurationSchema).and(
    type('unknown').describe(
      'The information required to deploy a Kinesis Data Analytics Studio notebook as an application with durable state.',
    ),
  ),
  'CustomArtifactsConfiguration?': type(CustomArtifactsConfigurationListSchema).and(
    type('unknown').describe(
      'Custom artifacts are dependency JARs and user-defined functions (UDF).',
    ),
  ),
}).describe('The configuration of a Kinesis Data Analytics Studio notebook.')

export type ZeppelinApplicationConfiguration = typeof ZeppelinApplicationConfigurationSchema.infer

export const ApplicationConfigurationSchema = type({
  'SqlApplicationConfiguration?': type(SqlApplicationConfigurationSchema).and(
    type('unknown').describe(
      'The creation and update parameters for a SQL-based Kinesis Data Analytics application.',
    ),
  ),
  'FlinkApplicationConfiguration?': type(FlinkApplicationConfigurationSchema).and(
    type('unknown').describe(
      'The creation and update parameters for a Flink-based Kinesis Data Analytics application.',
    ),
  ),
  'EnvironmentProperties?': type(EnvironmentPropertiesSchema).and(
    type('unknown').describe(
      'Describes execution properties for a Flink-based Kinesis Data Analytics application.',
    ),
  ),
  'ApplicationCodeConfiguration?': type(ApplicationCodeConfigurationSchema).and(
    type('unknown').describe(
      'The code location and type parameters for a Flink-based Kinesis Data Analytics application.',
    ),
  ),
  'ApplicationSnapshotConfiguration?': type(ApplicationSnapshotConfigurationSchema).and(
    type('unknown').describe(
      'Describes whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
    ),
  ),
  'VpcConfigurations?': type(VpcConfigurationsSchema).and(
    type('unknown').describe(
      'The array of descriptions of VPC configurations available to the application.',
    ),
  ),
  'ZeppelinApplicationConfiguration?': type(ZeppelinApplicationConfigurationSchema).and(
    type('unknown').describe(
      'The configuration parameters for a Kinesis Data Analytics Studio notebook.',
    ),
  ),
}).describe('Specifies the creation parameters for a Kinesis Data Analytics application.')

export type ApplicationConfiguration = typeof ApplicationConfigurationSchema.infer

export const CloudWatchLoggingOptionsSchema = type(CloudWatchLoggingOptionSchema).array()

export type CloudWatchLoggingOptions = typeof CloudWatchLoggingOptionsSchema.infer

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
  'A key-value pair (the value is optional) that you can define and assign to Amazon resources. If you specify a tag that already exists, the tag value is replaced with the value that you specify in the request. Note that the maximum number of application tags includes system tags. The maximum number of user-defined application tags is 50. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/java/how-tagging.html">Using Tagging</a>.',
)

export type Tag = typeof TagSchema.infer

export const TagsSchema = type(type(TagSchema).array()).and(type('1 <= unknown[] <= 200'))

export type Tags = typeof TagsSchema.infer

export const CreateApplicationRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe(
      'The name of your application (for example, <code>sample-app</code>).',
    ),
  ),
  'ApplicationDescription?': type(ApplicationDescriptionSchema).and(
    type('unknown').describe('A summary description of the application.'),
  ),
  RuntimeEnvironment: type(RuntimeEnvironmentSchema).and(
    type('unknown').describe('The runtime environment for the application.'),
  ),
  ServiceExecutionRole: type(RoleARNSchema).and(
    type('unknown').describe(
      'The IAM role used by the application to access Kinesis data streams, Kinesis Data Firehose delivery streams, Amazon S3 objects, and other external resources.',
    ),
  ),
  'ApplicationConfiguration?': type(ApplicationConfigurationSchema).and(
    type('unknown').describe('Use this parameter to configure the application.'),
  ),
  'CloudWatchLoggingOptions?': type(CloudWatchLoggingOptionsSchema).and(
    type('unknown').describe(
      'Use this parameter to configure an Amazon CloudWatch log stream to monitor application configuration errors. ',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'A list of one or more tags to assign to the application. A tag is a key-value pair that identifies an application. Note that the maximum number of application tags includes system tags. The maximum number of user-defined application tags is 50. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/java/how-tagging.html">Using Tagging</a>.',
    ),
  ),
  'ApplicationMode?': type(ApplicationModeSchema).and(
    type('unknown').describe(
      'Use the <code>STREAMING</code> mode to create a Kinesis Data Analytics For Flink application. To create a Kinesis Data Analytics Studio notebook, use the <code>INTERACTIVE</code> mode.',
    ),
  ),
})

export type CreateApplicationRequest = typeof CreateApplicationRequestSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const TooManyTagsExceptionSchema = type('unknown')

export type TooManyTagsException = typeof TooManyTagsExceptionSchema.infer

export const UnsupportedOperationExceptionSchema = type('unknown')

export type UnsupportedOperationException = typeof UnsupportedOperationExceptionSchema.infer

export const AuthorizedUrlSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type AuthorizedUrl = typeof AuthorizedUrlSchema.infer

export const CreateApplicationPresignedUrlResponseSchema = type({
  'AuthorizedUrl?': type(AuthorizedUrlSchema).and(
    type('unknown').describe('The URL of the extension.'),
  ),
})

export type CreateApplicationPresignedUrlResponse =
  typeof CreateApplicationPresignedUrlResponseSchema.infer

export const UrlTypeSchema = type("'FLINK_DASHBOARD_URL' | 'ZEPPELIN_UI_URL'")

export type UrlType = typeof UrlTypeSchema.infer

export const SessionExpirationDurationInSecondsSchema = type(
  'number.integer >= 1800 & number.integer <= 43200',
)

export type SessionExpirationDurationInSeconds =
  typeof SessionExpirationDurationInSecondsSchema.infer

export const CreateApplicationPresignedUrlRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('The name of the application.'),
  ),
  UrlType: type(UrlTypeSchema).and(
    type('unknown').describe(
      'The type of the extension for which to create and return a URL. Currently, the only valid extension URL type is <code>FLINK_DASHBOARD_URL</code>. ',
    ),
  ),
  'SessionExpirationDurationInSeconds?': type(SessionExpirationDurationInSecondsSchema).and(
    type('unknown').describe('The duration in seconds for which the returned URL will be valid.'),
  ),
})

export type CreateApplicationPresignedUrlRequest =
  typeof CreateApplicationPresignedUrlRequestSchema.infer

export const CreateApplicationSnapshotResponseSchema = type({})

export type CreateApplicationSnapshotResponse = typeof CreateApplicationSnapshotResponseSchema.infer

export const CreateApplicationSnapshotRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('The name of an existing application'),
  ),
  SnapshotName: type(SnapshotNameSchema).and(
    type('unknown').describe('An identifier for the application snapshot.'),
  ),
})

export type CreateApplicationSnapshotRequest = typeof CreateApplicationSnapshotRequestSchema.infer

export const DeleteApplicationResponseSchema = type({})

export type DeleteApplicationResponse = typeof DeleteApplicationResponseSchema.infer

export const DeleteApplicationRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('The name of the application to delete.'),
  ),
  CreateTimestamp: type(TimestampSchema).and(
    type('unknown').describe(
      'Use the <code>DescribeApplication</code> operation to get this value.',
    ),
  ),
})

export type DeleteApplicationRequest = typeof DeleteApplicationRequestSchema.infer

export const DeleteApplicationCloudWatchLoggingOptionResponseSchema = type({
  'ApplicationARN?': type(ResourceARNSchema).and(
    type('unknown').describe("The application's Amazon Resource Name (ARN)."),
  ),
  'ApplicationVersionId?': type(ApplicationVersionIdSchema).and(
    type('unknown').describe(
      'The version ID of the application. Kinesis Data Analytics updates the <code>ApplicationVersionId</code> each time you change the CloudWatch logging options.',
    ),
  ),
  'CloudWatchLoggingOptionDescriptions?': type(CloudWatchLoggingOptionDescriptionsSchema).and(
    type('unknown').describe(
      'The descriptions of the remaining CloudWatch logging options for the application.',
    ),
  ),
})

export type DeleteApplicationCloudWatchLoggingOptionResponse =
  typeof DeleteApplicationCloudWatchLoggingOptionResponseSchema.infer

export const DeleteApplicationCloudWatchLoggingOptionRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('The application name.'),
  ),
  'CurrentApplicationVersionId?': type(ApplicationVersionIdSchema).and(
    type('unknown').describe(
      'The version ID of the application. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You can retrieve the application version ID using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.',
    ),
  ),
  CloudWatchLoggingOptionId: type(IdSchema).and(
    type('unknown').describe(
      'The <code>CloudWatchLoggingOptionId</code> of the Amazon CloudWatch logging option to delete. You can get the <code>CloudWatchLoggingOptionId</code> by using the <a>DescribeApplication</a> operation. ',
    ),
  ),
  'ConditionalToken?': type(ConditionalTokenSchema).and(
    type('unknown').describe(
      "A value you use to implement strong concurrency for application updates. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You get the application's current <code>ConditionalToken</code> using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.",
    ),
  ),
})

export type DeleteApplicationCloudWatchLoggingOptionRequest =
  typeof DeleteApplicationCloudWatchLoggingOptionRequestSchema.infer

export const DeleteApplicationInputProcessingConfigurationResponseSchema = type({
  'ApplicationARN?': type(ResourceARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the application.'),
  ),
  'ApplicationVersionId?': type(ApplicationVersionIdSchema).and(
    type('unknown').describe('The current application version ID.'),
  ),
})

export type DeleteApplicationInputProcessingConfigurationResponse =
  typeof DeleteApplicationInputProcessingConfigurationResponseSchema.infer

export const DeleteApplicationInputProcessingConfigurationRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('The name of the application.'),
  ),
  CurrentApplicationVersionId: type(ApplicationVersionIdSchema).and(
    type('unknown').describe(
      'The application version. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned. ',
    ),
  ),
  InputId: type(IdSchema).and(
    type('unknown').describe(
      'The ID of the input configuration from which to delete the input processing configuration. You can get a list of the input IDs for an application by using the <a>DescribeApplication</a> operation.',
    ),
  ),
})

export type DeleteApplicationInputProcessingConfigurationRequest =
  typeof DeleteApplicationInputProcessingConfigurationRequestSchema.infer

export const DeleteApplicationOutputResponseSchema = type({
  'ApplicationARN?': type(ResourceARNSchema).and(
    type('unknown').describe('The application Amazon Resource Name (ARN).'),
  ),
  'ApplicationVersionId?': type(ApplicationVersionIdSchema).and(
    type('unknown').describe('The current application version ID.'),
  ),
})

export type DeleteApplicationOutputResponse = typeof DeleteApplicationOutputResponseSchema.infer

export const DeleteApplicationOutputRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('The application name.'),
  ),
  CurrentApplicationVersionId: type(ApplicationVersionIdSchema).and(
    type('unknown').describe(
      'The application version. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned. ',
    ),
  ),
  OutputId: type(IdSchema).and(
    type('unknown').describe(
      'The ID of the configuration to delete. Each output configuration that is added to the application (either when the application is created or later) using the <a>AddApplicationOutput</a> operation has a unique ID. You need to provide the ID to uniquely identify the output configuration that you want to delete from the application configuration. You can use the <a>DescribeApplication</a> operation to get the specific <code>OutputId</code>. ',
    ),
  ),
})

export type DeleteApplicationOutputRequest = typeof DeleteApplicationOutputRequestSchema.infer

export const DeleteApplicationReferenceDataSourceResponseSchema = type({
  'ApplicationARN?': type(ResourceARNSchema).and(
    type('unknown').describe('The application Amazon Resource Name (ARN).'),
  ),
  'ApplicationVersionId?': type(ApplicationVersionIdSchema).and(
    type('unknown').describe('The updated version ID of the application.'),
  ),
})

export type DeleteApplicationReferenceDataSourceResponse =
  typeof DeleteApplicationReferenceDataSourceResponseSchema.infer

export const DeleteApplicationReferenceDataSourceRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('The name of an existing application.'),
  ),
  CurrentApplicationVersionId: type(ApplicationVersionIdSchema).and(
    type('unknown').describe(
      'The current application version. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned.',
    ),
  ),
  ReferenceId: type(IdSchema).and(
    type('unknown').describe(
      'The ID of the reference data source. When you add a reference data source to your application using the <a>AddApplicationReferenceDataSource</a>, Kinesis Data Analytics assigns an ID. You can use the <a>DescribeApplication</a> operation to get the reference ID. ',
    ),
  ),
})

export type DeleteApplicationReferenceDataSourceRequest =
  typeof DeleteApplicationReferenceDataSourceRequestSchema.infer

export const DeleteApplicationSnapshotResponseSchema = type({})

export type DeleteApplicationSnapshotResponse = typeof DeleteApplicationSnapshotResponseSchema.infer

export const DeleteApplicationSnapshotRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('The name of an existing application.'),
  ),
  SnapshotName: type(SnapshotNameSchema).and(
    type('unknown').describe('The identifier for the snapshot delete.'),
  ),
  SnapshotCreationTimestamp: type(TimestampSchema).and(
    type('unknown').describe(
      'The creation timestamp of the application snapshot to delete. You can retrieve this value using or .',
    ),
  ),
})

export type DeleteApplicationSnapshotRequest = typeof DeleteApplicationSnapshotRequestSchema.infer

export const DeleteApplicationVpcConfigurationResponseSchema = type({
  'ApplicationARN?': type(ResourceARNSchema).and(
    type('unknown').describe('The ARN of the Kinesis Data Analytics application.'),
  ),
  'ApplicationVersionId?': type(ApplicationVersionIdSchema).and(
    type('unknown').describe('The updated version ID of the application.'),
  ),
})

export type DeleteApplicationVpcConfigurationResponse =
  typeof DeleteApplicationVpcConfigurationResponseSchema.infer

export const DeleteApplicationVpcConfigurationRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('The name of an existing application.'),
  ),
  'CurrentApplicationVersionId?': type(ApplicationVersionIdSchema).and(
    type('unknown').describe(
      'The current application version ID. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You can retrieve the application version ID using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.',
    ),
  ),
  VpcConfigurationId: type(IdSchema).and(
    type('unknown').describe('The ID of the VPC configuration to delete.'),
  ),
  'ConditionalToken?': type(ConditionalTokenSchema).and(
    type('unknown').describe(
      "A value you use to implement strong concurrency for application updates. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You get the application's current <code>ConditionalToken</code> using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.",
    ),
  ),
})

export type DeleteApplicationVpcConfigurationRequest =
  typeof DeleteApplicationVpcConfigurationRequestSchema.infer

export const DescribeApplicationResponseSchema = type({
  ApplicationDetail: type(ApplicationDetailSchema).and(
    type('unknown').describe(
      "Provides a description of the application, such as the application's Amazon Resource Name (ARN), status, and latest version.",
    ),
  ),
})

export type DescribeApplicationResponse = typeof DescribeApplicationResponseSchema.infer

export const DescribeApplicationRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('The name of the application.'),
  ),
  'IncludeAdditionalDetails?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      "Displays verbose information about a Kinesis Data Analytics application, including the application's job plan.",
    ),
  ),
})

export type DescribeApplicationRequest = typeof DescribeApplicationRequestSchema.infer

export const SnapshotStatusSchema = type("'CREATING' | 'READY' | 'DELETING' | 'FAILED'")

export type SnapshotStatus = typeof SnapshotStatusSchema.infer

export const SnapshotDetailsSchema = type({
  SnapshotName: type(SnapshotNameSchema).and(
    type('unknown').describe('The identifier for the application snapshot.'),
  ),
  SnapshotStatus: type(SnapshotStatusSchema).and(
    type('unknown').describe('The status of the application snapshot.'),
  ),
  ApplicationVersionId: type(ApplicationVersionIdSchema).and(
    type('unknown').describe('The current application version ID when the snapshot was created.'),
  ),
  'SnapshotCreationTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The timestamp of the application snapshot.'),
  ),
}).describe('Provides details about a snapshot of application state.')

export type SnapshotDetails = typeof SnapshotDetailsSchema.infer

export const DescribeApplicationSnapshotResponseSchema = type({
  SnapshotDetails: type(SnapshotDetailsSchema).and(
    type('unknown').describe('An object containing information about the application snapshot.'),
  ),
})

export type DescribeApplicationSnapshotResponse =
  typeof DescribeApplicationSnapshotResponseSchema.infer

export const DescribeApplicationSnapshotRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('The name of an existing application.'),
  ),
  SnapshotName: type(SnapshotNameSchema).and(
    type('unknown').describe(
      'The identifier of an application snapshot. You can retrieve this value using .',
    ),
  ),
})

export type DescribeApplicationSnapshotRequest =
  typeof DescribeApplicationSnapshotRequestSchema.infer

export const DescribeApplicationVersionResponseSchema = type({
  'ApplicationVersionDetail?': ApplicationDetailSchema,
})

export type DescribeApplicationVersionResponse =
  typeof DescribeApplicationVersionResponseSchema.infer

export const DescribeApplicationVersionRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe(
      'The name of the application for which you want to get the version description.',
    ),
  ),
  ApplicationVersionId: type(ApplicationVersionIdSchema).and(
    type('unknown').describe(
      'The ID of the application version for which you want to get the description.',
    ),
  ),
})

export type DescribeApplicationVersionRequest = typeof DescribeApplicationVersionRequestSchema.infer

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
      'The schema inferred from the streaming source. It identifies the format of the data in the streaming source and how each data element maps to corresponding columns in the in-application stream that you can create.',
    ),
  ),
  'ParsedInputRecords?': type(ParsedInputRecordsSchema).and(
    type('unknown').describe(
      'An array of elements, where each element corresponds to a row in a stream record (a stream record can have more than one row).',
    ),
  ),
  'ProcessedInputRecords?': type(ProcessedInputRecordsSchema).and(
    type('unknown').describe(
      'The stream data that was modified by the processor specified in the <code>InputProcessingConfiguration</code> parameter.',
    ),
  ),
  'RawInputRecords?': type(RawInputRecordsSchema).and(
    type('unknown').describe('The raw stream data that was sampled to infer the schema.'),
  ),
})

export type DiscoverInputSchemaResponse = typeof DiscoverInputSchemaResponseSchema.infer

export const S3ConfigurationSchema = type({
  BucketARN: type(BucketARNSchema).and(
    type('unknown').describe('The ARN of the S3 bucket that contains the data.'),
  ),
  FileKey: type(FileKeySchema).and(
    type('unknown').describe('The name of the object that contains the data.'),
  ),
}).describe(
  'For a SQL-based Kinesis Data Analytics application, provides a description of an Amazon S3 data source, including the Amazon Resource Name (ARN) of the S3 bucket and the name of the Amazon S3 object that contains the data.',
)

export type S3Configuration = typeof S3ConfigurationSchema.infer

export const DiscoverInputSchemaRequestSchema = type({
  'ResourceARN?': type(ResourceARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the streaming source.'),
  ),
  ServiceExecutionRole: type(RoleARNSchema).and(
    type('unknown').describe('The ARN of the role that is used to access the streaming source.'),
  ),
  'InputStartingPositionConfiguration?': type(InputStartingPositionConfigurationSchema).and(
    type('unknown').describe(
      'The point at which you want Kinesis Data Analytics to start reading records from the specified streaming source discovery purposes.',
    ),
  ),
  'S3Configuration?': type(S3ConfigurationSchema).and(
    type('unknown').describe(
      'Specify this parameter to discover a schema from data in an Amazon S3 object.',
    ),
  ),
  'InputProcessingConfiguration?': type(InputProcessingConfigurationSchema).and(
    type('unknown').describe(
      'The <a>InputProcessingConfiguration</a> to use to preprocess the records before discovering the schema of the records.',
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

export const SnapshotSummariesSchema = type(SnapshotDetailsSchema).array()

export type SnapshotSummaries = typeof SnapshotSummariesSchema.infer

export const NextTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const ListApplicationSnapshotsResponseSchema = type({
  'SnapshotSummaries?': type(SnapshotSummariesSchema).and(
    type('unknown').describe(
      'A collection of objects containing information about the application snapshots.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or <code>null</code> if there are no additional results.',
    ),
  ),
})

export type ListApplicationSnapshotsResponse = typeof ListApplicationSnapshotsResponseSchema.infer

export const ListSnapshotsInputLimitSchema = type('number.integer >= 1 & number.integer <= 50')

export type ListSnapshotsInputLimit = typeof ListSnapshotsInputLimitSchema.infer

export const ListApplicationSnapshotsRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('The name of an existing application.'),
  ),
  'Limit?': type(ListSnapshotsInputLimitSchema).and(
    type('unknown').describe('The maximum number of application snapshots to list.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "Use this parameter if you receive a <code>NextToken</code> response in a previous request that indicates that there is more output available. Set it to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from. ",
    ),
  ),
})

export type ListApplicationSnapshotsRequest = typeof ListApplicationSnapshotsRequestSchema.infer

export const ApplicationVersionSummarySchema = type({
  ApplicationVersionId: type(ApplicationVersionIdSchema).and(
    type('unknown').describe(
      'The ID of the application version. Kinesis Data Analytics updates the <code>ApplicationVersionId</code> each time you update the application.',
    ),
  ),
  ApplicationStatus: type(ApplicationStatusSchema).and(
    type('unknown').describe('The status of the application.'),
  ),
}).describe('The summary of the application version.')

export type ApplicationVersionSummary = typeof ApplicationVersionSummarySchema.infer

export const ApplicationVersionSummariesSchema = type(ApplicationVersionSummarySchema).array()

export type ApplicationVersionSummaries = typeof ApplicationVersionSummariesSchema.infer

export const ListApplicationVersionsResponseSchema = type({
  'ApplicationVersionSummaries?': type(ApplicationVersionSummariesSchema).and(
    type('unknown').describe(
      '<p>A list of the application versions and the associated configuration summaries. The list includes application versions that were rolled back.</p> <p>To get the complete description of a specific application version, invoke the <a>DescribeApplicationVersion</a> operation.</p>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The pagination token for the next set of results, or <code>null</code> if there are no additional results. To retrieve the next set of items, pass this token into a subsequent invocation of this operation. For more information about pagination, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/pagination.html">Using the Amazon Command Line Interface\'s Pagination Options</a>.',
    ),
  ),
})

export type ListApplicationVersionsResponse = typeof ListApplicationVersionsResponseSchema.infer

export const ListApplicationVersionsInputLimitSchema = type(
  'number.integer >= 1 & number.integer <= 50',
)

export type ListApplicationVersionsInputLimit = typeof ListApplicationVersionsInputLimitSchema.infer

export const ListApplicationVersionsRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe(
      'The name of the application for which you want to list all versions.',
    ),
  ),
  'Limit?': type(ListApplicationVersionsInputLimitSchema).and(
    type('unknown').describe(
      'The maximum number of versions to list in this invocation of the operation.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If a previous invocation of this operation returned a pagination token, pass it into this value to retrieve the next set of results. For more information about pagination, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/pagination.html">Using the Amazon Command Line Interface\'s Pagination Options</a>.',
    ),
  ),
})

export type ListApplicationVersionsRequest = typeof ListApplicationVersionsRequestSchema.infer

export const ApplicationSummarySchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('The name of the application.'),
  ),
  ApplicationARN: type(ResourceARNSchema).and(
    type('unknown').describe('The ARN of the application.'),
  ),
  ApplicationStatus: type(ApplicationStatusSchema).and(
    type('unknown').describe('The status of the application.'),
  ),
  ApplicationVersionId: type(ApplicationVersionIdSchema).and(
    type('unknown').describe('Provides the current application version.'),
  ),
  RuntimeEnvironment: type(RuntimeEnvironmentSchema).and(
    type('unknown').describe('The runtime environment for the application.'),
  ),
  'ApplicationMode?': type(ApplicationModeSchema).and(
    type('unknown').describe(
      'For a Kinesis Data Analytics for Apache Flink application, the mode is <code>STREAMING</code>. For a Kinesis Data Analytics Studio notebook, it is <code>INTERACTIVE</code>.',
    ),
  ),
}).describe(
  'Provides application summary information, including the application Amazon Resource Name (ARN), name, and status.',
)

export type ApplicationSummary = typeof ApplicationSummarySchema.infer

export const ApplicationSummariesSchema = type(ApplicationSummarySchema).array()

export type ApplicationSummaries = typeof ApplicationSummariesSchema.infer

export const ListApplicationsResponseSchema = type({
  ApplicationSummaries: type(ApplicationSummariesSchema).and(
    type('unknown').describe('A list of <code>ApplicationSummary</code> objects.'),
  ),
  'NextToken?': type(ApplicationNameSchema).and(
    type('unknown').describe(
      'The pagination token for the next set of results, or <code>null</code> if there are no additional results. Pass this token into a subsequent command to retrieve the next set of items For more information about pagination, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/pagination.html">Using the Amazon Command Line Interface\'s Pagination Options</a>.',
    ),
  ),
})

export type ListApplicationsResponse = typeof ListApplicationsResponseSchema.infer

export const ListApplicationsInputLimitSchema = type('number.integer >= 1 & number.integer <= 50')

export type ListApplicationsInputLimit = typeof ListApplicationsInputLimitSchema.infer

export const ListApplicationsRequestSchema = type({
  'Limit?': type(ListApplicationsInputLimitSchema).and(
    type('unknown').describe('The maximum number of applications to list.'),
  ),
  'NextToken?': type(ApplicationNameSchema).and(
    type('unknown').describe(
      'If a previous command returned a pagination token, pass it into this value to retrieve the next set of results. For more information about pagination, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/pagination.html">Using the Amazon Command Line Interface\'s Pagination Options</a>.',
    ),
  ),
})

export type ListApplicationsRequest = typeof ListApplicationsRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('The key-value tags assigned to the application.'),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const KinesisAnalyticsARNSchema = type('string')
  .and(/arn:.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type KinesisAnalyticsARN = typeof KinesisAnalyticsARNSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceARN: type(KinesisAnalyticsARNSchema).and(
    type('unknown').describe('The ARN of the application for which to retrieve tags.'),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const RollbackApplicationResponseSchema = type({
  ApplicationDetail: ApplicationDetailSchema,
})

export type RollbackApplicationResponse = typeof RollbackApplicationResponseSchema.infer

export const RollbackApplicationRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('The name of the application.'),
  ),
  CurrentApplicationVersionId: type(ApplicationVersionIdSchema).and(
    type('unknown').describe(
      'The current application version ID. You can retrieve the application version ID using <a>DescribeApplication</a>.',
    ),
  ),
})

export type RollbackApplicationRequest = typeof RollbackApplicationRequestSchema.infer

export const StartApplicationResponseSchema = type({})

export type StartApplicationResponse = typeof StartApplicationResponseSchema.infer

export const SqlRunConfigurationSchema = type({
  InputId: type(IdSchema).and(
    type('unknown').describe(
      'The input source ID. You can get this ID by calling the <a>DescribeApplication</a> operation. ',
    ),
  ),
  InputStartingPositionConfiguration: type(InputStartingPositionConfigurationSchema).and(
    type('unknown').describe(
      'The point at which you want the application to start processing records from the streaming source. ',
    ),
  ),
}).describe('Describes the starting parameters for a SQL-based Kinesis Data Analytics application.')

export type SqlRunConfiguration = typeof SqlRunConfigurationSchema.infer

export const SqlRunConfigurationsSchema = type(SqlRunConfigurationSchema).array()

export type SqlRunConfigurations = typeof SqlRunConfigurationsSchema.infer

export const RunConfigurationSchema = type({
  'FlinkRunConfiguration?': type(FlinkRunConfigurationSchema).and(
    type('unknown').describe(
      'Describes the starting parameters for a Flink-based Kinesis Data Analytics application.',
    ),
  ),
  'SqlRunConfigurations?': type(SqlRunConfigurationsSchema).and(
    type('unknown').describe(
      'Describes the starting parameters for a SQL-based Kinesis Data Analytics application application.',
    ),
  ),
  'ApplicationRestoreConfiguration?': type(ApplicationRestoreConfigurationSchema).and(
    type('unknown').describe('Describes the restore behavior of a restarting application.'),
  ),
}).describe('Describes the starting parameters for an Kinesis Data Analytics application.')

export type RunConfiguration = typeof RunConfigurationSchema.infer

export const StartApplicationRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('The name of the application.'),
  ),
  'RunConfiguration?': type(RunConfigurationSchema).and(
    type('unknown').describe(
      'Identifies the run configuration (start parameters) of a Kinesis Data Analytics application.',
    ),
  ),
})

export type StartApplicationRequest = typeof StartApplicationRequestSchema.infer

export const StopApplicationResponseSchema = type({})

export type StopApplicationResponse = typeof StopApplicationResponseSchema.infer

export const StopApplicationRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('The name of the running application to stop.'),
  ),
  'Force?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      "<p>Set to <code>true</code> to force the application to stop. If you set <code>Force</code> to <code>true</code>, Kinesis Data Analytics stops the application without taking a snapshot. </p> <note> <p>Force-stopping your application may lead to data loss or duplication. To prevent data loss or duplicate processing of data during application restarts, we recommend you to take frequent snapshots of your application.</p> </note> <p>You can only force stop a Flink-based Kinesis Data Analytics application. You can't force stop a SQL-based Kinesis Data Analytics application.</p> <p>The application must be in the <code>STARTING</code>, <code>UPDATING</code>, <code>STOPPING</code>, <code>AUTOSCALING</code>, or <code>RUNNING</code> status. </p>",
    ),
  ),
})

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
      'The ARN of the Kinesis Data Analytics application from which to remove the tags.',
    ),
  ),
  TagKeys: type(TagKeysSchema).and(
    type('unknown').describe('A list of keys of tags to remove from the specified application.'),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateApplicationResponseSchema = type({
  ApplicationDetail: type(ApplicationDetailSchema).and(
    type('unknown').describe('Describes application updates.'),
  ),
})

export type UpdateApplicationResponse = typeof UpdateApplicationResponseSchema.infer

export const InputLambdaProcessorUpdateSchema = type({
  ResourceARNUpdate: type(ResourceARNSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the new Amazon Lambda function that is used to preprocess the records in the stream.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: Amazon Lambda</a> </p> </note>',
    ),
  ),
}).describe(
  'For a SQL-based Kinesis Data Analytics application, represents an update to the <a>InputLambdaProcessor</a> that is used to preprocess the records in the stream.',
)

export type InputLambdaProcessorUpdate = typeof InputLambdaProcessorUpdateSchema.infer

export const InputProcessingConfigurationUpdateSchema = type({
  InputLambdaProcessorUpdate: type(InputLambdaProcessorUpdateSchema).and(
    type('unknown').describe('Provides update information for an <a>InputLambdaProcessor</a>.'),
  ),
}).describe(
  'For a SQL-based Kinesis Data Analytics application, describes updates to an <a>InputProcessingConfiguration</a>.',
)

export type InputProcessingConfigurationUpdate =
  typeof InputProcessingConfigurationUpdateSchema.infer

export const KinesisStreamsInputUpdateSchema = type({
  ResourceARNUpdate: type(ResourceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the input Kinesis data stream to read.',
    ),
  ),
}).describe(
  'When you update the input configuration for a SQL-based Kinesis Data Analytics application, provides information about a Kinesis stream as the streaming source.',
)

export type KinesisStreamsInputUpdate = typeof KinesisStreamsInputUpdateSchema.infer

export const KinesisFirehoseInputUpdateSchema = type({
  ResourceARNUpdate: type(ResourceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the input delivery stream to read.',
    ),
  ),
}).describe(
  'For a SQL-based Kinesis Data Analytics application, when updating application input configuration, provides information about a Kinesis Data Firehose delivery stream as the streaming source.',
)

export type KinesisFirehoseInputUpdate = typeof KinesisFirehoseInputUpdateSchema.infer

export const InputSchemaUpdateSchema = type({
  'RecordFormatUpdate?': type(RecordFormatSchema).and(
    type('unknown').describe('Specifies the format of the records on the streaming source.'),
  ),
  'RecordEncodingUpdate?': type(RecordEncodingSchema).and(
    type('unknown').describe(
      'Specifies the encoding of the records in the streaming source; for example, UTF-8.',
    ),
  ),
  'RecordColumnUpdates?': type(RecordColumnsSchema).and(
    type('unknown').describe(
      'A list of <code>RecordColumn</code> objects. Each object describes the mapping of the streaming source element to the corresponding column in the in-application stream.',
    ),
  ),
}).describe("Describes updates for an SQL-based Kinesis Data Analytics application's input schema.")

export type InputSchemaUpdate = typeof InputSchemaUpdateSchema.infer

export const InputParallelismUpdateSchema = type({
  CountUpdate: type(InputParallelismCountSchema).and(
    type('unknown').describe(
      'The number of in-application streams to create for the specified streaming source.',
    ),
  ),
}).describe(
  'For a SQL-based Kinesis Data Analytics application, provides updates to the parallelism count.',
)

export type InputParallelismUpdate = typeof InputParallelismUpdateSchema.infer

export const InputUpdateSchema = type({
  InputId: type(IdSchema).and(
    type('unknown').describe('The input ID of the application input to be updated.'),
  ),
  'NamePrefixUpdate?': type(InAppStreamNameSchema).and(
    type('unknown').describe(
      'The name prefix for in-application streams that Kinesis Data Analytics creates for the specific streaming source.',
    ),
  ),
  'InputProcessingConfigurationUpdate?': type(InputProcessingConfigurationUpdateSchema).and(
    type('unknown').describe('Describes updates to an <a>InputProcessingConfiguration</a>.'),
  ),
  'KinesisStreamsInputUpdate?': type(KinesisStreamsInputUpdateSchema).and(
    type('unknown').describe(
      'If a Kinesis data stream is the streaming source to be updated, provides an updated stream Amazon Resource Name (ARN).',
    ),
  ),
  'KinesisFirehoseInputUpdate?': type(KinesisFirehoseInputUpdateSchema).and(
    type('unknown').describe(
      'If a Kinesis Data Firehose delivery stream is the streaming source to be updated, provides an updated stream ARN.',
    ),
  ),
  'InputSchemaUpdate?': type(InputSchemaUpdateSchema).and(
    type('unknown').describe(
      'Describes the data format on the streaming source, and how record elements on the streaming source map to columns of the in-application stream that is created.',
    ),
  ),
  'InputParallelismUpdate?': type(InputParallelismUpdateSchema).and(
    type('unknown').describe(
      'Describes the parallelism updates (the number of in-application streams Kinesis Data Analytics creates for the specific streaming source).',
    ),
  ),
}).describe(
  'For a SQL-based Kinesis Data Analytics application, describes updates to a specific input configuration (identified by the <code>InputId</code> of an application). ',
)

export type InputUpdate = typeof InputUpdateSchema.infer

export const InputUpdatesSchema = type(InputUpdateSchema).array()

export type InputUpdates = typeof InputUpdatesSchema.infer

export const KinesisStreamsOutputUpdateSchema = type({
  ResourceARNUpdate: type(ResourceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Kinesis data stream where you want to write the output.',
    ),
  ),
}).describe(
  "When you update a SQL-based Kinesis Data Analytics application's output configuration using the <a>UpdateApplication</a> operation, provides information about a Kinesis data stream that is configured as the destination.",
)

export type KinesisStreamsOutputUpdate = typeof KinesisStreamsOutputUpdateSchema.infer

export const KinesisFirehoseOutputUpdateSchema = type({
  ResourceARNUpdate: type(ResourceARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the delivery stream to write to. '),
  ),
}).describe(
  'For a SQL-based Kinesis Data Analytics application, when updating an output configuration using the <a>UpdateApplication</a> operation, provides information about a Kinesis Data Firehose delivery stream that is configured as the destination.',
)

export type KinesisFirehoseOutputUpdate = typeof KinesisFirehoseOutputUpdateSchema.infer

export const LambdaOutputUpdateSchema = type({
  ResourceARNUpdate: type(ResourceARNSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the destination Amazon Lambda function.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: Amazon Lambda</a> </p> </note>',
    ),
  ),
}).describe(
  "When you update an SQL-based Kinesis Data Analytics application's output configuration using the <a>UpdateApplication</a> operation, provides information about an Amazon Lambda function that is configured as the destination.",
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
    type('unknown').describe('Describes a Kinesis data stream as the destination for the output.'),
  ),
  'KinesisFirehoseOutputUpdate?': type(KinesisFirehoseOutputUpdateSchema).and(
    type('unknown').describe(
      'Describes a Kinesis Data Firehose delivery stream as the destination for the output.',
    ),
  ),
  'LambdaOutputUpdate?': type(LambdaOutputUpdateSchema).and(
    type('unknown').describe(
      'Describes an Amazon Lambda function as the destination for the output.',
    ),
  ),
  'DestinationSchemaUpdate?': type(DestinationSchemaSchema).and(
    type('unknown').describe(
      'Describes the data format when records are written to the destination. ',
    ),
  ),
}).describe(
  ' For a SQL-based Kinesis Data Analytics application, describes updates to the output configuration identified by the <code>OutputId</code>. ',
)

export type OutputUpdate = typeof OutputUpdateSchema.infer

export const OutputUpdatesSchema = type(OutputUpdateSchema).array()

export type OutputUpdates = typeof OutputUpdatesSchema.infer

export const S3ReferenceDataSourceUpdateSchema = type({
  'BucketARNUpdate?': type(BucketARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the S3 bucket.'),
  ),
  'FileKeyUpdate?': type(FileKeySchema).and(type('unknown').describe('The object key name.')),
}).describe(
  'For a SQL-based Kinesis Data Analytics application, describes the Amazon S3 bucket name and object key name for an in-application reference table. ',
)

export type S3ReferenceDataSourceUpdate = typeof S3ReferenceDataSourceUpdateSchema.infer

export const ReferenceDataSourceUpdateSchema = type({
  ReferenceId: type(IdSchema).and(
    type('unknown').describe(
      'The ID of the reference data source that is being updated. You can use the <a>DescribeApplication</a> operation to get this value.',
    ),
  ),
  'TableNameUpdate?': type(InAppTableNameSchema).and(
    type('unknown').describe('The in-application table name that is created by this update.'),
  ),
  'S3ReferenceDataSourceUpdate?': type(S3ReferenceDataSourceUpdateSchema).and(
    type('unknown').describe(
      'Describes the S3 bucket name, object key name, and IAM role that Kinesis Data Analytics can assume to read the Amazon S3 object on your behalf and populate the in-application reference table.',
    ),
  ),
  'ReferenceSchemaUpdate?': type(SourceSchemaSchema).and(
    type('unknown').describe(
      'Describes the format of the data in the streaming source, and how each data element maps to corresponding columns created in the in-application stream. ',
    ),
  ),
}).describe(
  'When you update a reference data source configuration for a SQL-based Kinesis Data Analytics application, this object provides all the updated values (such as the source bucket name and object key name), the in-application table name that is created, and updated mapping information that maps the data in the Amazon S3 object to the in-application reference table that is created.',
)

export type ReferenceDataSourceUpdate = typeof ReferenceDataSourceUpdateSchema.infer

export const ReferenceDataSourceUpdatesSchema = type(ReferenceDataSourceUpdateSchema).array()

export type ReferenceDataSourceUpdates = typeof ReferenceDataSourceUpdatesSchema.infer

export const SqlApplicationConfigurationUpdateSchema = type({
  'InputUpdates?': type(InputUpdatesSchema).and(
    type('unknown').describe(
      'The array of <a>InputUpdate</a> objects describing the new input streams used by the application.',
    ),
  ),
  'OutputUpdates?': type(OutputUpdatesSchema).and(
    type('unknown').describe(
      'The array of <a>OutputUpdate</a> objects describing the new destination streams used by the application.',
    ),
  ),
  'ReferenceDataSourceUpdates?': type(ReferenceDataSourceUpdatesSchema).and(
    type('unknown').describe(
      'The array of <a>ReferenceDataSourceUpdate</a> objects describing the new reference data sources used by the application.',
    ),
  ),
}).describe(
  'Describes updates to the input streams, destination streams, and reference data sources for a SQL-based Kinesis Data Analytics application.',
)

export type SqlApplicationConfigurationUpdate = typeof SqlApplicationConfigurationUpdateSchema.infer

export const S3ContentLocationUpdateSchema = type({
  'BucketARNUpdate?': type(BucketARNSchema).and(
    type('unknown').describe(
      'The new Amazon Resource Name (ARN) for the S3 bucket containing the application code.',
    ),
  ),
  'FileKeyUpdate?': type(FileKeySchema).and(
    type('unknown').describe('The new file key for the object containing the application code.'),
  ),
  'ObjectVersionUpdate?': type(ObjectVersionSchema).and(
    type('unknown').describe('The new version of the object containing the application code.'),
  ),
}).describe('Describes an update for the Amazon S3 code content location for an application.')

export type S3ContentLocationUpdate = typeof S3ContentLocationUpdateSchema.infer

export const CodeContentUpdateSchema = type({
  'TextContentUpdate?': type(TextContentSchema).and(
    type('unknown').describe('Describes an update to the text code for an application.'),
  ),
  'ZipFileContentUpdate?': type(ZipFileContentSchema).and(
    type('unknown').describe('Describes an update to the zipped code for an application.'),
  ),
  'S3ContentLocationUpdate?': type(S3ContentLocationUpdateSchema).and(
    type('unknown').describe('Describes an update to the location of code for an application.'),
  ),
}).describe('Describes an update to the code of an application. Not supported for Apache Zeppelin.')

export type CodeContentUpdate = typeof CodeContentUpdateSchema.infer

export const ApplicationCodeConfigurationUpdateSchema = type({
  'CodeContentTypeUpdate?': type(CodeContentTypeSchema).and(
    type('unknown').describe('Describes updates to the code content type.'),
  ),
  'CodeContentUpdate?': type(CodeContentUpdateSchema).and(
    type('unknown').describe('Describes updates to the code content of an application.'),
  ),
}).describe(
  'Describes code configuration updates for an application. This is supported for a Flink-based Kinesis Data Analytics application or a SQL-based Kinesis Data Analytics application.',
)

export type ApplicationCodeConfigurationUpdate =
  typeof ApplicationCodeConfigurationUpdateSchema.infer

export const CheckpointConfigurationUpdateSchema = type({
  'ConfigurationTypeUpdate?': type(ConfigurationTypeSchema).and(
    type('unknown').describe(
      '<p>Describes updates to whether the application uses the default checkpointing behavior of Kinesis Data Analytics. You must set this property to <code>CUSTOM</code> in order to set the <code>CheckpointingEnabled</code>, <code>CheckpointInterval</code>, or <code>MinPauseBetweenCheckpoints</code> parameters. </p> <note> <p>If this value is set to <code>DEFAULT</code>, the application will use the following values, even if they are set to other values using APIs or application code:</p> <ul> <li> <p> <b>CheckpointingEnabled:</b> true</p> </li> <li> <p> <b>CheckpointInterval:</b> 60000</p> </li> <li> <p> <b>MinPauseBetweenCheckpoints:</b> 5000</p> </li> </ul> </note>',
    ),
  ),
  'CheckpointingEnabledUpdate?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      '<p>Describes updates to whether checkpointing is enabled for an application.</p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>CheckpointingEnabled</code> value of <code>true</code>, even if this value is set to another value using this API or in application code.</p> </note>',
    ),
  ),
  'CheckpointIntervalUpdate?': type(CheckpointIntervalSchema).and(
    type('unknown').describe(
      '<p>Describes updates to the interval in milliseconds between checkpoint operations.</p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>CheckpointInterval</code> value of 60000, even if this value is set to another value using this API or in application code.</p> </note>',
    ),
  ),
  'MinPauseBetweenCheckpointsUpdate?': type(MinPauseBetweenCheckpointsSchema).and(
    type('unknown').describe(
      '<p>Describes updates to the minimum time in milliseconds after a checkpoint operation completes that a new checkpoint operation can start.</p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>MinPauseBetweenCheckpoints</code> value of 5000, even if this value is set using this API or in application code.</p> </note>',
    ),
  ),
}).describe(
  'Describes updates to the checkpointing parameters for a Flink-based Kinesis Data Analytics application.',
)

export type CheckpointConfigurationUpdate = typeof CheckpointConfigurationUpdateSchema.infer

export const MonitoringConfigurationUpdateSchema = type({
  'ConfigurationTypeUpdate?': type(ConfigurationTypeSchema).and(
    type('unknown').describe(
      'Describes updates to whether to use the default CloudWatch logging configuration for an application. You must set this property to <code>CUSTOM</code> in order to set the <code>LogLevel</code> or <code>MetricsLevel</code> parameters.',
    ),
  ),
  'MetricsLevelUpdate?': type(MetricsLevelSchema).and(
    type('unknown').describe(
      'Describes updates to the granularity of the CloudWatch Logs for an application. The <code>Parallelism</code> level is not recommended for applications with a Parallelism over 64 due to excessive costs.',
    ),
  ),
  'LogLevelUpdate?': type(LogLevelSchema).and(
    type('unknown').describe(
      'Describes updates to the verbosity of the CloudWatch Logs for an application.',
    ),
  ),
}).describe(
  'Describes updates to configuration parameters for Amazon CloudWatch logging for an application.',
)

export type MonitoringConfigurationUpdate = typeof MonitoringConfigurationUpdateSchema.infer

export const ParallelismConfigurationUpdateSchema = type({
  'ConfigurationTypeUpdate?': type(ConfigurationTypeSchema).and(
    type('unknown').describe(
      "Describes updates to whether the application uses the default parallelism for the Kinesis Data Analytics service, or if a custom parallelism is used. You must set this property to <code>CUSTOM</code> in order to change your application's <code>AutoScalingEnabled</code>, <code>Parallelism</code>, or <code>ParallelismPerKPU</code> properties.",
    ),
  ),
  'ParallelismUpdate?': type(ParallelismSchema).and(
    type('unknown').describe(
      'Describes updates to the initial number of parallel tasks an application can perform. If <code>AutoScalingEnabled</code> is set to True, then Kinesis Data Analytics can increase the <code>CurrentParallelism</code> value in response to application load. The service can increase <code>CurrentParallelism</code> up to the maximum parallelism, which is <code>ParalellismPerKPU</code> times the maximum KPUs for the application. The maximum KPUs for an application is 32 by default, and can be increased by requesting a limit increase. If application load is reduced, the service will reduce <code>CurrentParallelism</code> down to the <code>Parallelism</code> setting.',
    ),
  ),
  'ParallelismPerKPUUpdate?': type(ParallelismPerKPUSchema).and(
    type('unknown').describe(
      'Describes updates to the number of parallel tasks an application can perform per Kinesis Processing Unit (KPU) used by the application.',
    ),
  ),
  'AutoScalingEnabledUpdate?': type(BooleanObjectSchema).and(
    type('unknown').describe(
      'Describes updates to whether the Kinesis Data Analytics service can increase the parallelism of a Flink-based Kinesis Data Analytics application in response to increased throughput.',
    ),
  ),
}).describe(
  'Describes updates to parameters for how an application executes multiple tasks simultaneously.',
)

export type ParallelismConfigurationUpdate = typeof ParallelismConfigurationUpdateSchema.infer

export const FlinkApplicationConfigurationUpdateSchema = type({
  'CheckpointConfigurationUpdate?': type(CheckpointConfigurationUpdateSchema).and(
    type('unknown').describe(
      "Describes updates to an application's checkpointing configuration. Checkpointing is the process of persisting application state for fault tolerance.",
    ),
  ),
  'MonitoringConfigurationUpdate?': type(MonitoringConfigurationUpdateSchema).and(
    type('unknown').describe(
      'Describes updates to the configuration parameters for Amazon CloudWatch logging for an application.',
    ),
  ),
  'ParallelismConfigurationUpdate?': type(ParallelismConfigurationUpdateSchema).and(
    type('unknown').describe(
      'Describes updates to the parameters for how an application executes multiple tasks simultaneously.',
    ),
  ),
}).describe(
  'Describes updates to the configuration parameters for a Flink-based Kinesis Data Analytics application.',
)

export type FlinkApplicationConfigurationUpdate =
  typeof FlinkApplicationConfigurationUpdateSchema.infer

export const EnvironmentPropertyUpdatesSchema = type({
  PropertyGroups: type(PropertyGroupsSchema).and(
    type('unknown').describe('Describes updates to the execution property groups.'),
  ),
}).describe(
  'Describes updates to the execution property groups for a Flink-based Kinesis Data Analytics application or a Studio notebook.',
)

export type EnvironmentPropertyUpdates = typeof EnvironmentPropertyUpdatesSchema.infer

export const ApplicationSnapshotConfigurationUpdateSchema = type({
  SnapshotsEnabledUpdate: type(BooleanObjectSchema).and(
    type('unknown').describe(
      'Describes updates to whether snapshots are enabled for an application.',
    ),
  ),
}).describe(
  'Describes updates to whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
)

export type ApplicationSnapshotConfigurationUpdate =
  typeof ApplicationSnapshotConfigurationUpdateSchema.infer

export const VpcConfigurationUpdateSchema = type({
  VpcConfigurationId: type(IdSchema).and(
    type('unknown').describe('Describes an update to the ID of the VPC configuration.'),
  ),
  'SubnetIdUpdates?': type(SubnetIdsSchema).and(
    type('unknown').describe(
      'Describes updates to the array of <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_Subnet.html">Subnet</a> IDs used by the VPC configuration.',
    ),
  ),
  'SecurityGroupIdUpdates?': type(SecurityGroupIdsSchema).and(
    type('unknown').describe(
      'Describes updates to the array of <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_SecurityGroup.html">SecurityGroup</a> IDs used by the VPC configuration.',
    ),
  ),
}).describe('Describes updates to the VPC configuration used by the application.')

export type VpcConfigurationUpdate = typeof VpcConfigurationUpdateSchema.infer

export const VpcConfigurationUpdatesSchema = type(VpcConfigurationUpdateSchema).array()

export type VpcConfigurationUpdates = typeof VpcConfigurationUpdatesSchema.infer

export const ZeppelinMonitoringConfigurationUpdateSchema = type({
  LogLevelUpdate: type(LogLevelSchema).and(
    type('unknown').describe(
      'Updates to the logging level for Apache Zeppelin within a Kinesis Data Analytics Studio notebook.',
    ),
  ),
}).describe(
  'Updates to the monitoring configuration for Apache Zeppelin within a Kinesis Data Analytics Studio notebook.',
)

export type ZeppelinMonitoringConfigurationUpdate =
  typeof ZeppelinMonitoringConfigurationUpdateSchema.infer

export const GlueDataCatalogConfigurationUpdateSchema = type({
  DatabaseARNUpdate: type(DatabaseARNSchema).and(
    type('unknown').describe('The updated Amazon Resource Name (ARN) of the database.'),
  ),
}).describe(
  'Updates to the configuration of the Glue Data Catalog that you use for SQL queries that you write in a Kinesis Data Analytics Studio notebook.',
)

export type GlueDataCatalogConfigurationUpdate =
  typeof GlueDataCatalogConfigurationUpdateSchema.infer

export const CatalogConfigurationUpdateSchema = type({
  GlueDataCatalogConfigurationUpdate: type(GlueDataCatalogConfigurationUpdateSchema).and(
    type('unknown').describe(
      'Updates to the configuration parameters for the default Amazon Glue database. You use this database for SQL queries that you write in a Kinesis Data Analytics Studio notebook.',
    ),
  ),
}).describe(
  'Updates to the configuration parameters for the default Amazon Glue database. You use this database for SQL queries that you write in a Kinesis Data Analytics Studio notebook.',
)

export type CatalogConfigurationUpdate = typeof CatalogConfigurationUpdateSchema.infer

export const S3ContentBaseLocationUpdateSchema = type({
  'BucketARNUpdate?': type(BucketARNSchema).and(
    type('unknown').describe('The updated Amazon Resource Name (ARN) of the S3 bucket.'),
  ),
  'BasePathUpdate?': type(BasePathSchema).and(
    type('unknown').describe('The updated S3 bucket path.'),
  ),
}).describe('The information required to update the S3 base location that holds the application.')

export type S3ContentBaseLocationUpdate = typeof S3ContentBaseLocationUpdateSchema.infer

export const DeployAsApplicationConfigurationUpdateSchema = type({
  'S3ContentLocationUpdate?': type(S3ContentBaseLocationUpdateSchema).and(
    type('unknown').describe(
      'Updates to the location that holds the data required to specify an Amazon Data Analytics application.',
    ),
  ),
}).describe(
  'Updates to the configuration information required to deploy an Amazon Data Analytics Studio notebook as an application with durable state.',
)

export type DeployAsApplicationConfigurationUpdate =
  typeof DeployAsApplicationConfigurationUpdateSchema.infer

export const ZeppelinApplicationConfigurationUpdateSchema = type({
  'MonitoringConfigurationUpdate?': type(ZeppelinMonitoringConfigurationUpdateSchema).and(
    type('unknown').describe(
      'Updates to the monitoring configuration of a Kinesis Data Analytics Studio notebook.',
    ),
  ),
  'CatalogConfigurationUpdate?': type(CatalogConfigurationUpdateSchema).and(
    type('unknown').describe(
      'Updates to the configuration of the Amazon Glue Data Catalog that is associated with the Kinesis Data Analytics Studio notebook.',
    ),
  ),
  'DeployAsApplicationConfigurationUpdate?': DeployAsApplicationConfigurationUpdateSchema,
  'CustomArtifactsConfigurationUpdate?': type(CustomArtifactsConfigurationListSchema).and(
    type('unknown').describe(
      'Updates to the customer artifacts. Custom artifacts are dependency JAR files and user-defined functions (UDF).',
    ),
  ),
}).describe('Updates to the configuration of Kinesis Data Analytics Studio notebook.')

export type ZeppelinApplicationConfigurationUpdate =
  typeof ZeppelinApplicationConfigurationUpdateSchema.infer

export const ApplicationConfigurationUpdateSchema = type({
  'SqlApplicationConfigurationUpdate?': type(SqlApplicationConfigurationUpdateSchema).and(
    type('unknown').describe(
      "Describes updates to a SQL-based Kinesis Data Analytics application's configuration.",
    ),
  ),
  'ApplicationCodeConfigurationUpdate?': type(ApplicationCodeConfigurationUpdateSchema).and(
    type('unknown').describe("Describes updates to an application's code configuration."),
  ),
  'FlinkApplicationConfigurationUpdate?': type(FlinkApplicationConfigurationUpdateSchema).and(
    type('unknown').describe(
      "Describes updates to a Flink-based Kinesis Data Analytics application's configuration.",
    ),
  ),
  'EnvironmentPropertyUpdates?': type(EnvironmentPropertyUpdatesSchema).and(
    type('unknown').describe(
      'Describes updates to the environment properties for a Flink-based Kinesis Data Analytics application.',
    ),
  ),
  'ApplicationSnapshotConfigurationUpdate?': type(ApplicationSnapshotConfigurationUpdateSchema).and(
    type('unknown').describe(
      'Describes whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
    ),
  ),
  'VpcConfigurationUpdates?': type(VpcConfigurationUpdatesSchema).and(
    type('unknown').describe(
      'Updates to the array of descriptions of VPC configurations available to the application.',
    ),
  ),
  'ZeppelinApplicationConfigurationUpdate?': type(ZeppelinApplicationConfigurationUpdateSchema).and(
    type('unknown').describe(
      'Updates to the configuration of a Kinesis Data Analytics Studio notebook.',
    ),
  ),
}).describe("Describes updates to an application's configuration.")

export type ApplicationConfigurationUpdate = typeof ApplicationConfigurationUpdateSchema.infer

export const RunConfigurationUpdateSchema = type({
  'FlinkRunConfiguration?': type(FlinkRunConfigurationSchema).and(
    type('unknown').describe(
      'Describes the starting parameters for a Flink-based Kinesis Data Analytics application.',
    ),
  ),
  'ApplicationRestoreConfiguration?': type(ApplicationRestoreConfigurationSchema).and(
    type('unknown').describe(
      'Describes updates to the restore behavior of a restarting application.',
    ),
  ),
}).describe(
  'Describes the updates to the starting parameters for a Kinesis Data Analytics application.',
)

export type RunConfigurationUpdate = typeof RunConfigurationUpdateSchema.infer

export const CloudWatchLoggingOptionUpdateSchema = type({
  CloudWatchLoggingOptionId: type(IdSchema).and(
    type('unknown').describe('The ID of the CloudWatch logging option to update'),
  ),
  'LogStreamARNUpdate?': type(LogStreamARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the CloudWatch log to receive application messages.',
    ),
  ),
}).describe('Describes the Amazon CloudWatch logging option updates.')

export type CloudWatchLoggingOptionUpdate = typeof CloudWatchLoggingOptionUpdateSchema.infer

export const CloudWatchLoggingOptionUpdatesSchema = type(
  CloudWatchLoggingOptionUpdateSchema,
).array()

export type CloudWatchLoggingOptionUpdates = typeof CloudWatchLoggingOptionUpdatesSchema.infer

export const UpdateApplicationRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe('The name of the application to update.'),
  ),
  'CurrentApplicationVersionId?': type(ApplicationVersionIdSchema).and(
    type('unknown').describe(
      'The current application version ID. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>.You can retrieve the application version ID using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.',
    ),
  ),
  'ApplicationConfigurationUpdate?': type(ApplicationConfigurationUpdateSchema).and(
    type('unknown').describe('Describes application configuration updates.'),
  ),
  'ServiceExecutionRoleUpdate?': type(RoleARNSchema).and(
    type('unknown').describe('Describes updates to the service execution role.'),
  ),
  'RunConfigurationUpdate?': type(RunConfigurationUpdateSchema).and(
    type('unknown').describe("Describes updates to the application's starting parameters."),
  ),
  'CloudWatchLoggingOptionUpdates?': type(CloudWatchLoggingOptionUpdatesSchema).and(
    type('unknown').describe(
      'Describes application Amazon CloudWatch logging option updates. You can only update existing CloudWatch logging options with this action. To add a new CloudWatch logging option, use <a>AddApplicationCloudWatchLoggingOption</a>.',
    ),
  ),
  'ConditionalToken?': type(ConditionalTokenSchema).and(
    type('unknown').describe(
      "A value you use to implement strong concurrency for application updates. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You get the application's current <code>ConditionalToken</code> using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.",
    ),
  ),
})

export type UpdateApplicationRequest = typeof UpdateApplicationRequestSchema.infer

export const UpdateApplicationMaintenanceConfigurationResponseSchema = type({
  'ApplicationARN?': type(ResourceARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the application.'),
  ),
  'ApplicationMaintenanceConfigurationDescription?': type(
    ApplicationMaintenanceConfigurationDescriptionSchema,
  ).and(
    type('unknown').describe(
      'The application maintenance configuration description after the update.',
    ),
  ),
})

export type UpdateApplicationMaintenanceConfigurationResponse =
  typeof UpdateApplicationMaintenanceConfigurationResponseSchema.infer

export const ApplicationMaintenanceConfigurationUpdateSchema = type({
  ApplicationMaintenanceWindowStartTimeUpdate: type(
    ApplicationMaintenanceWindowStartTimeSchema,
  ).and(type('unknown').describe('The updated start time for the maintenance window.')),
}).describe('Describes the updated maintenance configuration for the application.')

export type ApplicationMaintenanceConfigurationUpdate =
  typeof ApplicationMaintenanceConfigurationUpdateSchema.infer

export const UpdateApplicationMaintenanceConfigurationRequestSchema = type({
  ApplicationName: type(ApplicationNameSchema).and(
    type('unknown').describe(
      'The name of the application for which you want to update the maintenance configuration.',
    ),
  ),
  ApplicationMaintenanceConfigurationUpdate: type(
    ApplicationMaintenanceConfigurationUpdateSchema,
  ).and(type('unknown').describe('Describes the application maintenance configuration update.')),
})

export type UpdateApplicationMaintenanceConfigurationRequest =
  typeof UpdateApplicationMaintenanceConfigurationRequestSchema.infer

export const PropertyKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type PropertyKey = typeof PropertyKeySchema.infer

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

export const postXAmzTargetKinesisAnalytics20180523AddApplicationCloudWatchLoggingOptionHandler =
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
        'x-amz-target': "'KinesisAnalytics_20180523.AddApplicationCloudWatchLoggingOption'",
      })['~standard'],
    },
    json: { '~standard': AddApplicationCloudWatchLoggingOptionRequestSchema['~standard'] },
    response: { '~standard': AddApplicationCloudWatchLoggingOptionResponseSchema['~standard'] },
  })

export const postXAmzTargetKinesisAnalytics20180523AddApplicationInputHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'KinesisAnalytics_20180523.AddApplicationInput'",
    })['~standard'],
  },
  json: { '~standard': AddApplicationInputRequestSchema['~standard'] },
  response: { '~standard': AddApplicationInputResponseSchema['~standard'] },
})

export const postXAmzTargetKinesisAnalytics20180523AddApplicationInputProcessingConfigurationHandler =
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
        'x-amz-target': "'KinesisAnalytics_20180523.AddApplicationInputProcessingConfiguration'",
      })['~standard'],
    },
    json: { '~standard': AddApplicationInputProcessingConfigurationRequestSchema['~standard'] },
    response: {
      '~standard': AddApplicationInputProcessingConfigurationResponseSchema['~standard'],
    },
  })

export const postXAmzTargetKinesisAnalytics20180523AddApplicationOutputHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'KinesisAnalytics_20180523.AddApplicationOutput'",
    })['~standard'],
  },
  json: { '~standard': AddApplicationOutputRequestSchema['~standard'] },
  response: { '~standard': AddApplicationOutputResponseSchema['~standard'] },
})

export const postXAmzTargetKinesisAnalytics20180523AddApplicationReferenceDataSourceHandler =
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
        'x-amz-target': "'KinesisAnalytics_20180523.AddApplicationReferenceDataSource'",
      })['~standard'],
    },
    json: { '~standard': AddApplicationReferenceDataSourceRequestSchema['~standard'] },
    response: { '~standard': AddApplicationReferenceDataSourceResponseSchema['~standard'] },
  })

export const postXAmzTargetKinesisAnalytics20180523AddApplicationVpcConfigurationHandler =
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
        'x-amz-target': "'KinesisAnalytics_20180523.AddApplicationVpcConfiguration'",
      })['~standard'],
    },
    json: { '~standard': AddApplicationVpcConfigurationRequestSchema['~standard'] },
    response: { '~standard': AddApplicationVpcConfigurationResponseSchema['~standard'] },
  })

export const postXAmzTargetKinesisAnalytics20180523CreateApplicationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'KinesisAnalytics_20180523.CreateApplication'",
    })['~standard'],
  },
  json: { '~standard': CreateApplicationRequestSchema['~standard'] },
  response: { '~standard': CreateApplicationResponseSchema['~standard'] },
})

export const postXAmzTargetKinesisAnalytics20180523CreateApplicationPresignedUrlHandler =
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
        'x-amz-target': "'KinesisAnalytics_20180523.CreateApplicationPresignedUrl'",
      })['~standard'],
    },
    json: { '~standard': CreateApplicationPresignedUrlRequestSchema['~standard'] },
    response: { '~standard': CreateApplicationPresignedUrlResponseSchema['~standard'] },
  })

export const postXAmzTargetKinesisAnalytics20180523CreateApplicationSnapshotHandler = defineHandler(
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
        'x-amz-target': "'KinesisAnalytics_20180523.CreateApplicationSnapshot'",
      })['~standard'],
    },
    json: { '~standard': CreateApplicationSnapshotRequestSchema['~standard'] },
    response: { '~standard': CreateApplicationSnapshotResponseSchema['~standard'] },
  },
)

export const postXAmzTargetKinesisAnalytics20180523DeleteApplicationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'KinesisAnalytics_20180523.DeleteApplication'",
    })['~standard'],
  },
  json: { '~standard': DeleteApplicationRequestSchema['~standard'] },
  response: { '~standard': DeleteApplicationResponseSchema['~standard'] },
})

export const postXAmzTargetKinesisAnalytics20180523DeleteApplicationCloudWatchLoggingOptionHandler =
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
        'x-amz-target': "'KinesisAnalytics_20180523.DeleteApplicationCloudWatchLoggingOption'",
      })['~standard'],
    },
    json: { '~standard': DeleteApplicationCloudWatchLoggingOptionRequestSchema['~standard'] },
    response: { '~standard': DeleteApplicationCloudWatchLoggingOptionResponseSchema['~standard'] },
  })

export const postXAmzTargetKinesisAnalytics20180523DeleteApplicationInputProcessingConfigurationHandler =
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
        'x-amz-target': "'KinesisAnalytics_20180523.DeleteApplicationInputProcessingConfiguration'",
      })['~standard'],
    },
    json: { '~standard': DeleteApplicationInputProcessingConfigurationRequestSchema['~standard'] },
    response: {
      '~standard': DeleteApplicationInputProcessingConfigurationResponseSchema['~standard'],
    },
  })

export const postXAmzTargetKinesisAnalytics20180523DeleteApplicationOutputHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'KinesisAnalytics_20180523.DeleteApplicationOutput'",
    })['~standard'],
  },
  json: { '~standard': DeleteApplicationOutputRequestSchema['~standard'] },
  response: { '~standard': DeleteApplicationOutputResponseSchema['~standard'] },
})

export const postXAmzTargetKinesisAnalytics20180523DeleteApplicationReferenceDataSourceHandler =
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
        'x-amz-target': "'KinesisAnalytics_20180523.DeleteApplicationReferenceDataSource'",
      })['~standard'],
    },
    json: { '~standard': DeleteApplicationReferenceDataSourceRequestSchema['~standard'] },
    response: { '~standard': DeleteApplicationReferenceDataSourceResponseSchema['~standard'] },
  })

export const postXAmzTargetKinesisAnalytics20180523DeleteApplicationSnapshotHandler = defineHandler(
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
        'x-amz-target': "'KinesisAnalytics_20180523.DeleteApplicationSnapshot'",
      })['~standard'],
    },
    json: { '~standard': DeleteApplicationSnapshotRequestSchema['~standard'] },
    response: { '~standard': DeleteApplicationSnapshotResponseSchema['~standard'] },
  },
)

export const postXAmzTargetKinesisAnalytics20180523DeleteApplicationVpcConfigurationHandler =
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
        'x-amz-target': "'KinesisAnalytics_20180523.DeleteApplicationVpcConfiguration'",
      })['~standard'],
    },
    json: { '~standard': DeleteApplicationVpcConfigurationRequestSchema['~standard'] },
    response: { '~standard': DeleteApplicationVpcConfigurationResponseSchema['~standard'] },
  })

export const postXAmzTargetKinesisAnalytics20180523DescribeApplicationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'KinesisAnalytics_20180523.DescribeApplication'",
    })['~standard'],
  },
  json: { '~standard': DescribeApplicationRequestSchema['~standard'] },
  response: { '~standard': DescribeApplicationResponseSchema['~standard'] },
})

export const postXAmzTargetKinesisAnalytics20180523DescribeApplicationSnapshotHandler =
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
        'x-amz-target': "'KinesisAnalytics_20180523.DescribeApplicationSnapshot'",
      })['~standard'],
    },
    json: { '~standard': DescribeApplicationSnapshotRequestSchema['~standard'] },
    response: { '~standard': DescribeApplicationSnapshotResponseSchema['~standard'] },
  })

export const postXAmzTargetKinesisAnalytics20180523DescribeApplicationVersionHandler =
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
        'x-amz-target': "'KinesisAnalytics_20180523.DescribeApplicationVersion'",
      })['~standard'],
    },
    json: { '~standard': DescribeApplicationVersionRequestSchema['~standard'] },
    response: { '~standard': DescribeApplicationVersionResponseSchema['~standard'] },
  })

export const postXAmzTargetKinesisAnalytics20180523DiscoverInputSchemaHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'KinesisAnalytics_20180523.DiscoverInputSchema'",
    })['~standard'],
  },
  json: { '~standard': DiscoverInputSchemaRequestSchema['~standard'] },
  response: { '~standard': DiscoverInputSchemaResponseSchema['~standard'] },
})

export const postXAmzTargetKinesisAnalytics20180523ListApplicationSnapshotsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'KinesisAnalytics_20180523.ListApplicationSnapshots'",
    })['~standard'],
  },
  json: { '~standard': ListApplicationSnapshotsRequestSchema['~standard'] },
  response: { '~standard': ListApplicationSnapshotsResponseSchema['~standard'] },
})

export const postXAmzTargetKinesisAnalytics20180523ListApplicationVersionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'KinesisAnalytics_20180523.ListApplicationVersions'",
    })['~standard'],
  },
  json: { '~standard': ListApplicationVersionsRequestSchema['~standard'] },
  response: { '~standard': ListApplicationVersionsResponseSchema['~standard'] },
})

export const postXAmzTargetKinesisAnalytics20180523ListApplicationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'KinesisAnalytics_20180523.ListApplications'",
    })['~standard'],
  },
  json: { '~standard': ListApplicationsRequestSchema['~standard'] },
  response: { '~standard': ListApplicationsResponseSchema['~standard'] },
})

export const postXAmzTargetKinesisAnalytics20180523ListTagsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'KinesisAnalytics_20180523.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetKinesisAnalytics20180523RollbackApplicationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'KinesisAnalytics_20180523.RollbackApplication'",
    })['~standard'],
  },
  json: { '~standard': RollbackApplicationRequestSchema['~standard'] },
  response: { '~standard': RollbackApplicationResponseSchema['~standard'] },
})

export const postXAmzTargetKinesisAnalytics20180523StartApplicationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'KinesisAnalytics_20180523.StartApplication'",
    })['~standard'],
  },
  json: { '~standard': StartApplicationRequestSchema['~standard'] },
  response: { '~standard': StartApplicationResponseSchema['~standard'] },
})

export const postXAmzTargetKinesisAnalytics20180523StopApplicationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'KinesisAnalytics_20180523.StopApplication'",
    })['~standard'],
  },
  json: { '~standard': StopApplicationRequestSchema['~standard'] },
  response: { '~standard': StopApplicationResponseSchema['~standard'] },
})

export const postXAmzTargetKinesisAnalytics20180523TagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'KinesisAnalytics_20180523.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetKinesisAnalytics20180523UntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'KinesisAnalytics_20180523.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetKinesisAnalytics20180523UpdateApplicationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'KinesisAnalytics_20180523.UpdateApplication'",
    })['~standard'],
  },
  json: { '~standard': UpdateApplicationRequestSchema['~standard'] },
  response: { '~standard': UpdateApplicationResponseSchema['~standard'] },
})

export const postXAmzTargetKinesisAnalytics20180523UpdateApplicationMaintenanceConfigurationHandler =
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
        'x-amz-target': "'KinesisAnalytics_20180523.UpdateApplicationMaintenanceConfiguration'",
      })['~standard'],
    },
    json: { '~standard': UpdateApplicationMaintenanceConfigurationRequestSchema['~standard'] },
    response: { '~standard': UpdateApplicationMaintenanceConfigurationResponseSchema['~standard'] },
  })
