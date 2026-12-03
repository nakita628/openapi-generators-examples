import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ResourceARNSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'ResourceARN' }),
)

export type ResourceARN = v.InferOutput<typeof ResourceARNSchema>

export const ApplicationVersionIdSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(999999999)),
  v.metadata({ ref: 'ApplicationVersionId' }),
)

export type ApplicationVersionId = v.InferOutput<typeof ApplicationVersionIdSchema>

export const IdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(50)),
  v.metadata({ ref: 'Id' }),
)

export type Id = v.InferOutput<typeof IdSchema>

export const LogStreamARNSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'LogStreamARN' }),
)

export type LogStreamARN = v.InferOutput<typeof LogStreamARNSchema>

export const RoleARNSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'RoleARN' }),
)

export type RoleARN = v.InferOutput<typeof RoleARNSchema>

export const CloudWatchLoggingOptionDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      CloudWatchLoggingOptionId: v.optional(
        v.intersect([
          IdSchema,
          v.pipe(v.any(), v.description('The ID of the CloudWatch logging option description.')),
        ]),
      ),
      LogStreamARN: v.intersect([
        LogStreamARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the CloudWatch log to receive application messages.',
          ),
        ),
      ]),
      RoleARN: v.optional(
        v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The IAM ARN of the role to use to send application messages. </p> <note> <p>Provided for backward compatibility. Applications created with the current API version have an application-level service execution role rather than a resource-level role.</p> </note>',
            ),
          ),
        ]),
      ),
    }),
    v.description('Describes the Amazon CloudWatch logging option.'),
  ),
  v.metadata({ ref: 'CloudWatchLoggingOptionDescription' }),
)

export type CloudWatchLoggingOptionDescription = v.InferOutput<
  typeof CloudWatchLoggingOptionDescriptionSchema
>

export const CloudWatchLoggingOptionDescriptionsSchema = v.pipe(
  v.array(CloudWatchLoggingOptionDescriptionSchema),
  v.metadata({ ref: 'CloudWatchLoggingOptionDescriptions' }),
)

export type CloudWatchLoggingOptionDescriptions = v.InferOutput<
  typeof CloudWatchLoggingOptionDescriptionsSchema
>

export const AddApplicationCloudWatchLoggingOptionResponseSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationARN: v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description("The application's ARN.")),
      ]),
      ApplicationVersionId: v.intersect([
        ApplicationVersionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The new version ID of the Kinesis Data Analytics application. Kinesis Data Analytics updates the <code>ApplicationVersionId</code> each time you change the CloudWatch logging options. ',
          ),
        ),
      ]),
      CloudWatchLoggingOptionDescriptions: v.intersect([
        CloudWatchLoggingOptionDescriptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The descriptions of the current CloudWatch logging options for the Kinesis Data Analytics application.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'AddApplicationCloudWatchLoggingOptionResponse' }),
)

export type AddApplicationCloudWatchLoggingOptionResponse = v.InferOutput<
  typeof AddApplicationCloudWatchLoggingOptionResponseSchema
>

export const ApplicationNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'ApplicationName' }),
)

export type ApplicationName = v.InferOutput<typeof ApplicationNameSchema>

export const CloudWatchLoggingOptionSchema = v.pipe(
  v.pipe(
    v.object({
      LogStreamARN: v.intersect([
        LogStreamARNSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the CloudWatch log to receive application messages.'),
        ),
      ]),
    }),
    v.description(
      'Provides a description of Amazon CloudWatch logging options, including the log stream Amazon Resource Name (ARN). ',
    ),
  ),
  v.metadata({ ref: 'CloudWatchLoggingOption' }),
)

export type CloudWatchLoggingOption = v.InferOutput<typeof CloudWatchLoggingOptionSchema>

export const ConditionalTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_+\/=]+/), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'ConditionalToken' }),
)

export type ConditionalToken = v.InferOutput<typeof ConditionalTokenSchema>

export const AddApplicationCloudWatchLoggingOptionRequestSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(v.any(), v.description('The Kinesis Data Analytics application name.')),
    ]),
    CurrentApplicationVersionId: v.optional(
      v.intersect([
        ApplicationVersionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version ID of the Kinesis Data Analytics application. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>.You can retrieve the application version ID using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.',
          ),
        ),
      ]),
    ),
    CloudWatchLoggingOption: v.intersect([
      CloudWatchLoggingOptionSchema,
      v.pipe(
        v.any(),
        v.description('Provides the Amazon CloudWatch log stream Amazon Resource Name (ARN). '),
      ),
    ]),
    ConditionalToken: v.optional(
      v.intersect([
        ConditionalTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "A value you use to implement strong concurrency for application updates. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You get the application's current <code>ConditionalToken</code> using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'AddApplicationCloudWatchLoggingOptionRequest' }),
)

export type AddApplicationCloudWatchLoggingOptionRequest = v.InferOutput<
  typeof AddApplicationCloudWatchLoggingOptionRequestSchema
>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ResourceInUseExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceInUseException' }),
)

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const InvalidArgumentExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidArgumentException' }),
)

export type InvalidArgumentException = v.InferOutput<typeof InvalidArgumentExceptionSchema>

export const ConcurrentModificationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ConcurrentModificationException' }),
)

export type ConcurrentModificationException = v.InferOutput<
  typeof ConcurrentModificationExceptionSchema
>

export const InvalidRequestExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRequestException' }),
)

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const InvalidApplicationConfigurationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidApplicationConfigurationException' }),
)

export type InvalidApplicationConfigurationException = v.InferOutput<
  typeof InvalidApplicationConfigurationExceptionSchema
>

export const InAppStreamNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[^-\s<>&]*/), v.minCodePoints(1), v.maxCodePoints(32)),
  v.metadata({ ref: 'InAppStreamName' }),
)

export type InAppStreamName = v.InferOutput<typeof InAppStreamNameSchema>

export const InAppStreamNamesSchema = v.pipe(
  v.array(InAppStreamNameSchema),
  v.metadata({ ref: 'InAppStreamNames' }),
)

export type InAppStreamNames = v.InferOutput<typeof InAppStreamNamesSchema>

export const InputLambdaProcessorDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceARN: v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ARN of the Amazon Lambda function that is used to preprocess the records in the stream.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: Amazon Lambda</a> </p> </note>',
          ),
        ),
      ]),
      RoleARN: v.optional(
        v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The ARN of the IAM role that is used to access the Amazon Lambda function.</p> <note> <p>Provided for backward compatibility. Applications that are created with the current API version have an application-level service execution role rather than a resource-level role.</p> </note>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'For a SQL-based Kinesis Data Analytics application, an object that contains the Amazon Resource Name (ARN) of the Amazon Lambda function that is used to preprocess records in the stream.',
    ),
  ),
  v.metadata({ ref: 'InputLambdaProcessorDescription' }),
)

export type InputLambdaProcessorDescription = v.InferOutput<
  typeof InputLambdaProcessorDescriptionSchema
>

export const InputProcessingConfigurationDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        InputLambdaProcessorDescription: v.intersect([
          InputLambdaProcessorDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides configuration information about the associated <a>InputLambdaProcessorDescription</a> ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'For a SQL-based Kinesis Data Analytics application, provides the configuration information about an input processor. Currently, the only input processor available is <a href="https://docs.aws.amazon.com/lambda/">Amazon Lambda</a>.',
    ),
  ),
  v.metadata({ ref: 'InputProcessingConfigurationDescription' }),
)

export type InputProcessingConfigurationDescription = v.InferOutput<
  typeof InputProcessingConfigurationDescriptionSchema
>

export const KinesisStreamsInputDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceARN: v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the Kinesis data stream.'),
        ),
      ]),
      RoleARN: v.optional(
        v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The ARN of the IAM role that Kinesis Data Analytics can assume to access the stream.</p> <note> <p>Provided for backward compatibility. Applications that are created with the current API version have an application-level service execution role rather than a resource-level role.</p> </note>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'For a SQL-based Kinesis Data Analytics application, describes the Kinesis data stream that is configured as the streaming source in the application input configuration. ',
    ),
  ),
  v.metadata({ ref: 'KinesisStreamsInputDescription' }),
)

export type KinesisStreamsInputDescription = v.InferOutput<
  typeof KinesisStreamsInputDescriptionSchema
>

export const KinesisFirehoseInputDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceARN: v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the delivery stream.')),
      ]),
      RoleARN: v.optional(
        v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The ARN of the IAM role that Kinesis Data Analytics assumes to access the stream.</p> <note> <p>Provided for backward compatibility. Applications that are created with the current API version have an application-level service execution role rather than a resource-level role.</p> </note>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Describes the Amazon Kinesis Data Firehose delivery stream that is configured as the streaming source in the application input configuration. ',
    ),
  ),
  v.metadata({ ref: 'KinesisFirehoseInputDescription' }),
)

export type KinesisFirehoseInputDescription = v.InferOutput<
  typeof KinesisFirehoseInputDescriptionSchema
>

export const RecordFormatTypeSchema = v.pipe(
  v.picklist(['JSON', 'CSV']),
  v.metadata({ ref: 'RecordFormatType' }),
)

export type RecordFormatType = v.InferOutput<typeof RecordFormatTypeSchema>

export const RecordRowPathSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(?=^\$)(?=^\S+$).*$/), v.minCodePoints(1), v.maxCodePoints(65535)),
  v.metadata({ ref: 'RecordRowPath' }),
)

export type RecordRowPath = v.InferOutput<typeof RecordRowPathSchema>

export const JSONMappingParametersSchema = v.pipe(
  v.pipe(
    v.object({
      RecordRowPath: v.intersect([
        RecordRowPathSchema,
        v.pipe(
          v.any(),
          v.description('The path to the top-level parent that contains the records.'),
        ),
      ]),
    }),
    v.description(
      'For a SQL-based Kinesis Data Analytics application, provides additional mapping information when JSON is the record format on the streaming source.',
    ),
  ),
  v.metadata({ ref: 'JSONMappingParameters' }),
)

export type JSONMappingParameters = v.InferOutput<typeof JSONMappingParametersSchema>

export const RecordRowDelimiterSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'RecordRowDelimiter' }),
)

export type RecordRowDelimiter = v.InferOutput<typeof RecordRowDelimiterSchema>

export const RecordColumnDelimiterSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'RecordColumnDelimiter' }),
)

export type RecordColumnDelimiter = v.InferOutput<typeof RecordColumnDelimiterSchema>

export const CSVMappingParametersSchema = v.pipe(
  v.pipe(
    v.object({
      RecordRowDelimiter: v.intersect([
        RecordRowDelimiterSchema,
        v.pipe(
          v.any(),
          v.description(
            "The row delimiter. For example, in a CSV format, <i>'\\n'</i> is the typical row delimiter.",
          ),
        ),
      ]),
      RecordColumnDelimiter: v.intersect([
        RecordColumnDelimiterSchema,
        v.pipe(
          v.any(),
          v.description(
            'The column delimiter. For example, in a CSV format, a comma (",") is the typical column delimiter.',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>For a SQL-based Kinesis Data Analytics application, provides additional mapping information when the record format uses delimiters, such as CSV. For example, the following sample records use CSV format, where the records use the <i>\'\\n\'</i> as the row delimiter and a comma (",") as the column delimiter: </p> <p> <code>"name1", "address1"</code> </p> <p> <code>"name2", "address2"</code> </p>',
    ),
  ),
  v.metadata({ ref: 'CSVMappingParameters' }),
)

export type CSVMappingParameters = v.InferOutput<typeof CSVMappingParametersSchema>

export const MappingParametersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        JSONMappingParameters: v.intersect([
          JSONMappingParametersSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides additional mapping information when JSON is the record format on the streaming source.',
            ),
          ),
        ]),
        CSVMappingParameters: v.intersect([
          CSVMappingParametersSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides additional mapping information when the record format uses delimiters (for example, CSV).',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "When you configure a SQL-based Kinesis Data Analytics application's input at the time of creating or updating an application, provides additional mapping information specific to the record format (such as JSON, CSV, or record fields delimited by some delimiter) on the streaming source.",
    ),
  ),
  v.metadata({ ref: 'MappingParameters' }),
)

export type MappingParameters = v.InferOutput<typeof MappingParametersSchema>

export const RecordFormatSchema = v.pipe(
  v.pipe(
    v.object({
      RecordFormatType: v.intersect([
        RecordFormatTypeSchema,
        v.pipe(v.any(), v.description('The type of record format.')),
      ]),
      MappingParameters: v.optional(
        v.intersect([
          MappingParametersSchema,
          v.pipe(
            v.any(),
            v.description(
              'When you configure application input at the time of creating or updating an application, provides additional mapping information specific to the record format (such as JSON, CSV, or record fields delimited by some delimiter) on the streaming source.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      ' For a SQL-based Kinesis Data Analytics application, describes the record format and relevant mapping information that should be applied to schematize the records on the stream. ',
    ),
  ),
  v.metadata({ ref: 'RecordFormat' }),
)

export type RecordFormat = v.InferOutput<typeof RecordFormatSchema>

export const RecordEncodingSchema = v.pipe(
  v.pipe(v.string(), v.regex(/UTF-8/), v.codePoints(5)),
  v.metadata({ ref: 'RecordEncoding' }),
)

export type RecordEncoding = v.InferOutput<typeof RecordEncodingSchema>

export const RecordColumnNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[^-\s<>&]*/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'RecordColumnName' }),
)

export type RecordColumnName = v.InferOutput<typeof RecordColumnNameSchema>

export const RecordColumnMappingSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(65535)),
  v.metadata({ ref: 'RecordColumnMapping' }),
)

export type RecordColumnMapping = v.InferOutput<typeof RecordColumnMappingSchema>

export const RecordColumnSqlTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'RecordColumnSqlType' }),
)

export type RecordColumnSqlType = v.InferOutput<typeof RecordColumnSqlTypeSchema>

export const RecordColumnSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        RecordColumnNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the column that is created in the in-application input stream or reference table.',
          ),
        ),
      ]),
      Mapping: v.optional(
        v.intersect([
          RecordColumnMappingSchema,
          v.pipe(
            v.any(),
            v.description(
              'A reference to the data element in the streaming input or the reference data source.',
            ),
          ),
        ]),
      ),
      SqlType: v.intersect([
        RecordColumnSqlTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of column created in the in-application input stream or reference table.',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>For a SQL-based Kinesis Data Analytics application, describes the mapping of each data element in the streaming source to the corresponding column in the in-application stream.</p> <p>Also used to describe the format of the reference data source.</p>',
    ),
  ),
  v.metadata({ ref: 'RecordColumn' }),
)

export type RecordColumn = v.InferOutput<typeof RecordColumnSchema>

export const RecordColumnsSchema = v.pipe(
  v.pipe(v.array(RecordColumnSchema), v.minLength(1), v.maxLength(1000)),
  v.metadata({ ref: 'RecordColumns' }),
)

export type RecordColumns = v.InferOutput<typeof RecordColumnsSchema>

export const SourceSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      RecordFormat: v.intersect([
        RecordFormatSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the format of the records on the streaming source.'),
        ),
      ]),
      RecordEncoding: v.optional(
        v.intersect([
          RecordEncodingSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the encoding of the records in the streaming source. For example, UTF-8.',
            ),
          ),
        ]),
      ),
      RecordColumns: v.intersect([
        RecordColumnsSchema,
        v.pipe(v.any(), v.description('A list of <code>RecordColumn</code> objects. ')),
      ]),
    }),
    v.description(
      'For a SQL-based Kinesis Data Analytics application, describes the format of the data in the streaming source, and how each data element maps to corresponding columns created in the in-application stream. ',
    ),
  ),
  v.metadata({ ref: 'SourceSchema' }),
)

export type SourceSchema = v.InferOutput<typeof SourceSchemaSchema>

export const InputParallelismCountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)),
  v.metadata({ ref: 'InputParallelismCount' }),
)

export type InputParallelismCount = v.InferOutput<typeof InputParallelismCountSchema>

export const InputParallelismSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Count: v.intersect([
          InputParallelismCountSchema,
          v.pipe(v.any(), v.description('The number of in-application streams to create.')),
        ]),
      }),
    ),
    v.description(
      'For a SQL-based Kinesis Data Analytics application, describes the number of in-application streams to create for a given streaming source. ',
    ),
  ),
  v.metadata({ ref: 'InputParallelism' }),
)

export type InputParallelism = v.InferOutput<typeof InputParallelismSchema>

export const InputStartingPositionSchema = v.pipe(
  v.picklist(['NOW', 'TRIM_HORIZON', 'LAST_STOPPED_POINT']),
  v.metadata({ ref: 'InputStartingPosition' }),
)

export type InputStartingPosition = v.InferOutput<typeof InputStartingPositionSchema>

export const InputStartingPositionConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        InputStartingPosition: v.intersect([
          InputStartingPositionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The starting position on the stream.</p> <ul> <li> <p> <code>NOW</code> - Start reading just after the most recent record in the stream, and start at the request timestamp that the customer issued.</p> </li> <li> <p> <code>TRIM_HORIZON</code> - Start reading at the last untrimmed record in the stream, which is the oldest record available in the stream. This option is not available for an Amazon Kinesis Data Firehose delivery stream.</p> </li> <li> <p> <code>LAST_STOPPED_POINT</code> - Resume reading from where the application last stopped reading.</p> </li> </ul>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes the point at which the application reads from the streaming source.'),
  ),
  v.metadata({ ref: 'InputStartingPositionConfiguration' }),
)

export type InputStartingPositionConfiguration = v.InferOutput<
  typeof InputStartingPositionConfigurationSchema
>

export const InputDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        InputId: v.intersect([
          IdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The input ID that is associated with the application input. This is the ID that Kinesis Data Analytics assigns to each input configuration that you add to your application. ',
            ),
          ),
        ]),
        NamePrefix: v.intersect([
          InAppStreamNameSchema,
          v.pipe(v.any(), v.description('The in-application name prefix.')),
        ]),
        InAppStreamNames: v.intersect([
          InAppStreamNamesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Returns the in-application stream names that are mapped to the stream source. ',
            ),
          ),
        ]),
        InputProcessingConfigurationDescription: v.intersect([
          InputProcessingConfigurationDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              "The description of the preprocessor that executes on records in this input before the application's code is run. ",
            ),
          ),
        ]),
        KinesisStreamsInputDescription: v.intersect([
          KinesisStreamsInputDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              "If a Kinesis data stream is configured as a streaming source, provides the Kinesis data stream's Amazon Resource Name (ARN). ",
            ),
          ),
        ]),
        KinesisFirehoseInputDescription: v.intersect([
          KinesisFirehoseInputDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              "If a Kinesis Data Firehose delivery stream is configured as a streaming source, provides the delivery stream's ARN. ",
            ),
          ),
        ]),
        InputSchema: v.intersect([
          SourceSchemaSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the format of the data in the streaming source, and how each data element maps to corresponding columns in the in-application stream that is being created. ',
            ),
          ),
        ]),
        InputParallelism: v.intersect([
          InputParallelismSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the configured parallelism (number of in-application streams mapped to the streaming source). ',
            ),
          ),
        ]),
        InputStartingPositionConfiguration: v.intersect([
          InputStartingPositionConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The point at which the application is configured to read from the input stream.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes the application input configuration for a SQL-based Kinesis Data Analytics application. ',
    ),
  ),
  v.metadata({ ref: 'InputDescription' }),
)

export type InputDescription = v.InferOutput<typeof InputDescriptionSchema>

export const InputDescriptionsSchema = v.pipe(
  v.array(InputDescriptionSchema),
  v.metadata({ ref: 'InputDescriptions' }),
)

export type InputDescriptions = v.InferOutput<typeof InputDescriptionsSchema>

export const AddApplicationInputResponseSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationARN: v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the application.')),
      ]),
      ApplicationVersionId: v.intersect([
        ApplicationVersionIdSchema,
        v.pipe(v.any(), v.description('Provides the current application version.')),
      ]),
      InputDescriptions: v.intersect([
        InputDescriptionsSchema,
        v.pipe(v.any(), v.description('Describes the application input configuration. ')),
      ]),
    }),
  ),
  v.metadata({ ref: 'AddApplicationInputResponse' }),
)

export type AddApplicationInputResponse = v.InferOutput<typeof AddApplicationInputResponseSchema>

export const InputLambdaProcessorSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceARN: v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ARN of the Amazon Lambda function that operates on records in the stream.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: Amazon Lambda</a> </p> </note>',
          ),
        ),
      ]),
    }),
    v.description(
      'An object that contains the Amazon Resource Name (ARN) of the Amazon Lambda function that is used to preprocess records in the stream in a SQL-based Kinesis Data Analytics application. ',
    ),
  ),
  v.metadata({ ref: 'InputLambdaProcessor' }),
)

export type InputLambdaProcessor = v.InferOutput<typeof InputLambdaProcessorSchema>

export const InputProcessingConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      InputLambdaProcessor: v.intersect([
        InputLambdaProcessorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a>InputLambdaProcessor</a> that is used to preprocess the records in the stream before being processed by your application code.',
          ),
        ),
      ]),
    }),
    v.description(
      'For a SQL-based Kinesis Data Analytics application, describes a processor that is used to preprocess the records in the stream before being processed by your application code. Currently, the only input processor available is <a href="https://docs.aws.amazon.com/lambda/">Amazon Lambda</a>.',
    ),
  ),
  v.metadata({ ref: 'InputProcessingConfiguration' }),
)

export type InputProcessingConfiguration = v.InferOutput<typeof InputProcessingConfigurationSchema>

export const KinesisStreamsInputSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceARN: v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description('The ARN of the input Kinesis data stream to read.')),
      ]),
    }),
    v.description(
      " Identifies a Kinesis data stream as the streaming source. You provide the stream's Amazon Resource Name (ARN).",
    ),
  ),
  v.metadata({ ref: 'KinesisStreamsInput' }),
)

export type KinesisStreamsInput = v.InferOutput<typeof KinesisStreamsInputSchema>

export const KinesisFirehoseInputSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceARN: v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the delivery stream.')),
      ]),
    }),
    v.description(
      "For a SQL-based Kinesis Data Analytics application, identifies a Kinesis Data Firehose delivery stream as the streaming source. You provide the delivery stream's Amazon Resource Name (ARN).",
    ),
  ),
  v.metadata({ ref: 'KinesisFirehoseInput' }),
)

export type KinesisFirehoseInput = v.InferOutput<typeof KinesisFirehoseInputSchema>

export const InputSchema = v.pipe(
  v.pipe(
    v.object({
      NamePrefix: v.intersect([
        InAppStreamNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name prefix to use when creating an in-application stream. Suppose that you specify a prefix "<code>MyInApplicationStream</code>." Kinesis Data Analytics then creates one or more (as per the <code>InputParallelism</code> count you specified) in-application streams with the names "<code>MyInApplicationStream_001</code>," "<code>MyInApplicationStream_002</code>," and so on. ',
          ),
        ),
      ]),
      InputProcessingConfiguration: v.optional(
        v.intersect([
          InputProcessingConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              "The <a>InputProcessingConfiguration</a> for the input. An input processor transforms records as they are received from the stream, before the application's SQL code executes. Currently, the only input processing configuration available is <a>InputLambdaProcessor</a>. ",
            ),
          ),
        ]),
      ),
      KinesisStreamsInput: v.optional(
        v.intersect([
          KinesisStreamsInputSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the streaming source is an Amazon Kinesis data stream, identifies the stream's Amazon Resource Name (ARN). ",
            ),
          ),
        ]),
      ),
      KinesisFirehoseInput: v.optional(
        v.intersect([
          KinesisFirehoseInputSchema,
          v.pipe(
            v.any(),
            v.description(
              "If the streaming source is an Amazon Kinesis Data Firehose delivery stream, identifies the delivery stream's ARN.",
            ),
          ),
        ]),
      ),
      InputParallelism: v.optional(
        v.intersect([
          InputParallelismSchema,
          v.pipe(
            v.any(),
            v.description('Describes the number of in-application streams to create. '),
          ),
        ]),
      ),
      InputSchema: v.intersect([
        SourceSchemaSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Describes the format of the data in the streaming source, and how each data element maps to corresponding columns in the in-application stream that is being created.</p> <p>Also used to describe the format of the reference data source.</p>',
          ),
        ),
      ]),
    }),
    v.description(
      'When you configure the application input for a SQL-based Kinesis Data Analytics application, you specify the streaming source, the in-application stream name that is created, and the mapping between the two. ',
    ),
  ),
  v.metadata({ ref: 'Input' }),
)

export type Input = v.InferOutput<typeof InputSchema>

export const AddApplicationInputRequestSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of your existing application to which you want to add the streaming source.',
        ),
      ),
    ]),
    CurrentApplicationVersionId: v.intersect([
      ApplicationVersionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The current version of your application. You must provide the <code>ApplicationVersionID</code> or the <code>ConditionalToken</code>.You can use the <a>DescribeApplication</a> operation to find the current application version.',
        ),
      ),
    ]),
    Input: v.intersect([InputSchema, v.pipe(v.any(), v.description('The <a>Input</a> to add.'))]),
  }),
  v.metadata({ ref: 'AddApplicationInputRequest' }),
)

export type AddApplicationInputRequest = v.InferOutput<typeof AddApplicationInputRequestSchema>

export const CodeValidationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CodeValidationException' }),
)

export type CodeValidationException = v.InferOutput<typeof CodeValidationExceptionSchema>

export const AddApplicationInputProcessingConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationARN: v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the application.')),
      ]),
      ApplicationVersionId: v.intersect([
        ApplicationVersionIdSchema,
        v.pipe(v.any(), v.description('Provides the current application version. ')),
      ]),
      InputId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The input ID that is associated with the application input. This is the ID that Kinesis Data Analytics assigns to each input configuration that you add to your application.',
          ),
        ),
      ]),
      InputProcessingConfigurationDescription: v.intersect([
        InputProcessingConfigurationDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            "The description of the preprocessor that executes on records in this input before the application's code is run.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'AddApplicationInputProcessingConfigurationResponse' }),
)

export type AddApplicationInputProcessingConfigurationResponse = v.InferOutput<
  typeof AddApplicationInputProcessingConfigurationResponseSchema
>

export const AddApplicationInputProcessingConfigurationRequestSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the application to which you want to add the input processing configuration.',
        ),
      ),
    ]),
    CurrentApplicationVersionId: v.intersect([
      ApplicationVersionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version of the application to which you want to add the input processing configuration. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned.',
        ),
      ),
    ]),
    InputId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the input configuration to add the input processing configuration to. You can get a list of the input IDs for an application using the <a>DescribeApplication</a> operation.',
        ),
      ),
    ]),
    InputProcessingConfiguration: v.intersect([
      InputProcessingConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The <a>InputProcessingConfiguration</a> to add to the application.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'AddApplicationInputProcessingConfigurationRequest' }),
)

export type AddApplicationInputProcessingConfigurationRequest = v.InferOutput<
  typeof AddApplicationInputProcessingConfigurationRequestSchema
>

export const KinesisStreamsOutputDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceARN: v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the Kinesis data stream.'),
        ),
      ]),
      RoleARN: v.optional(
        v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The ARN of the IAM role that Kinesis Data Analytics can assume to access the stream.</p> <note> <p>Provided for backward compatibility. Applications that are created with the current API version have an application-level service execution role rather than a resource-level role.</p> </note>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      "For an SQL-based Kinesis Data Analytics application's output, describes the Kinesis data stream that is configured as its destination. ",
    ),
  ),
  v.metadata({ ref: 'KinesisStreamsOutputDescription' }),
)

export type KinesisStreamsOutputDescription = v.InferOutput<
  typeof KinesisStreamsOutputDescriptionSchema
>

export const KinesisFirehoseOutputDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceARN: v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the delivery stream.')),
      ]),
      RoleARN: v.optional(
        v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The ARN of the IAM role that Kinesis Data Analytics can assume to access the stream.</p> <note> <p>Provided for backward compatibility. Applications that are created with the current API version have an application-level service execution role rather than a resource-level role.</p> </note>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      "For a SQL-based Kinesis Data Analytics application's output, describes the Kinesis Data Firehose delivery stream that is configured as its destination.",
    ),
  ),
  v.metadata({ ref: 'KinesisFirehoseOutputDescription' }),
)

export type KinesisFirehoseOutputDescription = v.InferOutput<
  typeof KinesisFirehoseOutputDescriptionSchema
>

export const LambdaOutputDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceARN: v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the destination Lambda function.'),
        ),
      ]),
      RoleARN: v.optional(
        v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The ARN of the IAM role that Kinesis Data Analytics can assume to write to the destination function.</p> <note> <p>Provided for backward compatibility. Applications that are created with the current API version have an application-level service execution role rather than a resource-level role.</p> </note>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      "For a SQL-based Kinesis Data Analytics application's output, describes the Amazon Lambda function that is configured as its destination. ",
    ),
  ),
  v.metadata({ ref: 'LambdaOutputDescription' }),
)

export type LambdaOutputDescription = v.InferOutput<typeof LambdaOutputDescriptionSchema>

export const DestinationSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      RecordFormatType: v.intersect([
        RecordFormatTypeSchema,
        v.pipe(v.any(), v.description('Specifies the format of the records on the output stream.')),
      ]),
    }),
    v.description(
      'Describes the data format when records are written to the destination in a SQL-based Kinesis Data Analytics application. ',
    ),
  ),
  v.metadata({ ref: 'DestinationSchema' }),
)

export type DestinationSchema = v.InferOutput<typeof DestinationSchemaSchema>

export const OutputDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OutputId: v.intersect([
          IdSchema,
          v.pipe(v.any(), v.description('A unique identifier for the output configuration.')),
        ]),
        Name: v.intersect([
          InAppStreamNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the in-application stream that is configured as output.'),
          ),
        ]),
        KinesisStreamsOutputDescription: v.intersect([
          KinesisStreamsOutputDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the Kinesis data stream that is configured as the destination where output is written.',
            ),
          ),
        ]),
        KinesisFirehoseOutputDescription: v.intersect([
          KinesisFirehoseOutputDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the Kinesis Data Firehose delivery stream that is configured as the destination where output is written.',
            ),
          ),
        ]),
        LambdaOutputDescription: v.intersect([
          LambdaOutputDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the Lambda function that is configured as the destination where output is written.',
            ),
          ),
        ]),
        DestinationSchema: v.intersect([
          DestinationSchemaSchema,
          v.pipe(
            v.any(),
            v.description('The data format used for writing data to the destination.'),
          ),
        ]),
      }),
    ),
    v.description(
      'For a SQL-based Kinesis Data Analytics application, describes the application output configuration, which includes the in-application stream name and the destination where the stream data is written. The destination can be a Kinesis data stream or a Kinesis Data Firehose delivery stream. ',
    ),
  ),
  v.metadata({ ref: 'OutputDescription' }),
)

export type OutputDescription = v.InferOutput<typeof OutputDescriptionSchema>

export const OutputDescriptionsSchema = v.pipe(
  v.array(OutputDescriptionSchema),
  v.metadata({ ref: 'OutputDescriptions' }),
)

export type OutputDescriptions = v.InferOutput<typeof OutputDescriptionsSchema>

export const AddApplicationOutputResponseSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationARN: v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description('The application Amazon Resource Name (ARN).')),
      ]),
      ApplicationVersionId: v.intersect([
        ApplicationVersionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The updated application version ID. Kinesis Data Analytics increments this ID when the application is updated.',
          ),
        ),
      ]),
      OutputDescriptions: v.intersect([
        OutputDescriptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the application output configuration. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-output.html">Configuring Application Output</a>. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'AddApplicationOutputResponse' }),
)

export type AddApplicationOutputResponse = v.InferOutput<typeof AddApplicationOutputResponseSchema>

export const KinesisStreamsOutputSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceARN: v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the destination Kinesis data stream to write to.'),
        ),
      ]),
    }),
    v.description(
      "When you configure a SQL-based Kinesis Data Analytics application's output, identifies a Kinesis data stream as the destination. You provide the stream Amazon Resource Name (ARN). ",
    ),
  ),
  v.metadata({ ref: 'KinesisStreamsOutput' }),
)

export type KinesisStreamsOutput = v.InferOutput<typeof KinesisStreamsOutputSchema>

export const KinesisFirehoseOutputSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceARN: v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description('The ARN of the destination delivery stream to write to.')),
      ]),
    }),
    v.description(
      'For a SQL-based Kinesis Data Analytics application, when configuring application output, identifies a Kinesis Data Firehose delivery stream as the destination. You provide the stream Amazon Resource Name (ARN) of the delivery stream. ',
    ),
  ),
  v.metadata({ ref: 'KinesisFirehoseOutput' }),
)

export type KinesisFirehoseOutput = v.InferOutput<typeof KinesisFirehoseOutputSchema>

export const LambdaOutputSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceARN: v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the destination Lambda function to write to.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: Amazon Lambda</a> </p> </note>',
          ),
        ),
      ]),
    }),
    v.description(
      "When you configure a SQL-based Kinesis Data Analytics application's output, identifies an Amazon Lambda function as the destination. You provide the function Amazon Resource Name (ARN) of the Lambda function. ",
    ),
  ),
  v.metadata({ ref: 'LambdaOutput' }),
)

export type LambdaOutput = v.InferOutput<typeof LambdaOutputSchema>

export const OutputSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        InAppStreamNameSchema,
        v.pipe(v.any(), v.description('The name of the in-application stream.')),
      ]),
      KinesisStreamsOutput: v.optional(
        v.intersect([
          KinesisStreamsOutputSchema,
          v.pipe(v.any(), v.description('Identifies a Kinesis data stream as the destination.')),
        ]),
      ),
      KinesisFirehoseOutput: v.optional(
        v.intersect([
          KinesisFirehoseOutputSchema,
          v.pipe(
            v.any(),
            v.description('Identifies a Kinesis Data Firehose delivery stream as the destination.'),
          ),
        ]),
      ),
      LambdaOutput: v.optional(
        v.intersect([
          LambdaOutputSchema,
          v.pipe(
            v.any(),
            v.description('Identifies an Amazon Lambda function as the destination.'),
          ),
        ]),
      ),
      DestinationSchema: v.intersect([
        DestinationSchemaSchema,
        v.pipe(
          v.any(),
          v.description('Describes the data format when records are written to the destination. '),
        ),
      ]),
    }),
    v.description(
      "<p> Describes a SQL-based Kinesis Data Analytics application's output configuration, in which you identify an in-application stream and a destination where you want the in-application stream data to be written. The destination can be a Kinesis data stream or a Kinesis Data Firehose delivery stream. </p> <p/>",
    ),
  ),
  v.metadata({ ref: 'Output' }),
)

export type Output = v.InferOutput<typeof OutputSchema>

export const AddApplicationOutputRequestSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the application to which you want to add the output configuration.',
        ),
      ),
    ]),
    CurrentApplicationVersionId: v.intersect([
      ApplicationVersionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version of the application to which you want to add the output configuration. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned. ',
        ),
      ),
    ]),
    Output: v.intersect([
      OutputSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of objects, each describing one output configuration. In the output configuration, you specify the name of an in-application stream, a destination (that is, a Kinesis data stream, a Kinesis Data Firehose delivery stream, or an Amazon Lambda function), and record the formation to use when writing to the destination.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'AddApplicationOutputRequest' }),
)

export type AddApplicationOutputRequest = v.InferOutput<typeof AddApplicationOutputRequestSchema>

export const InAppTableNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
  v.metadata({ ref: 'InAppTableName' }),
)

export type InAppTableName = v.InferOutput<typeof InAppTableNameSchema>

export const BucketARNSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'BucketARN' }),
)

export type BucketARN = v.InferOutput<typeof BucketARNSchema>

export const FileKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'FileKey' }),
)

export type FileKey = v.InferOutput<typeof FileKeySchema>

export const S3ReferenceDataSourceDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      BucketARN: v.intersect([
        BucketARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the S3 bucket.')),
      ]),
      FileKey: v.intersect([
        FileKeySchema,
        v.pipe(v.any(), v.description('Amazon S3 object key name.')),
      ]),
      ReferenceRoleARN: v.optional(
        v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The ARN of the IAM role that Kinesis Data Analytics can assume to read the Amazon S3 object on your behalf to populate the in-application reference table. </p> <note> <p>Provided for backward compatibility. Applications that are created with the current API version have an application-level service execution role rather than a resource-level role.</p> </note>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'For a SQL-based Kinesis Data Analytics application, provides the bucket name and object key name that stores the reference data.',
    ),
  ),
  v.metadata({ ref: 'S3ReferenceDataSourceDescription' }),
)

export type S3ReferenceDataSourceDescription = v.InferOutput<
  typeof S3ReferenceDataSourceDescriptionSchema
>

export const ReferenceDataSourceDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      ReferenceId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the reference data source. This is the ID that Kinesis Data Analytics assigns when you add the reference data source to your application using the <a>CreateApplication</a> or <a>UpdateApplication</a> operation.',
          ),
        ),
      ]),
      TableName: v.intersect([
        InAppTableNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The in-application table name created by the specific reference data source configuration.',
          ),
        ),
      ]),
      S3ReferenceDataSourceDescription: v.intersect([
        S3ReferenceDataSourceDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the Amazon S3 bucket name, the object key name that contains the reference data. ',
          ),
        ),
      ]),
      ReferenceSchema: v.optional(
        v.intersect([
          SourceSchemaSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the format of the data in the streaming source, and how each data element maps to corresponding columns created in the in-application stream.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'For a SQL-based Kinesis Data Analytics application, describes the reference data source configured for an application.',
    ),
  ),
  v.metadata({ ref: 'ReferenceDataSourceDescription' }),
)

export type ReferenceDataSourceDescription = v.InferOutput<
  typeof ReferenceDataSourceDescriptionSchema
>

export const ReferenceDataSourceDescriptionsSchema = v.pipe(
  v.array(ReferenceDataSourceDescriptionSchema),
  v.metadata({ ref: 'ReferenceDataSourceDescriptions' }),
)

export type ReferenceDataSourceDescriptions = v.InferOutput<
  typeof ReferenceDataSourceDescriptionsSchema
>

export const AddApplicationReferenceDataSourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationARN: v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description('The application Amazon Resource Name (ARN).')),
      ]),
      ApplicationVersionId: v.intersect([
        ApplicationVersionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The updated application version ID. Kinesis Data Analytics increments this ID when the application is updated.',
          ),
        ),
      ]),
      ReferenceDataSourceDescriptions: v.intersect([
        ReferenceDataSourceDescriptionsSchema,
        v.pipe(
          v.any(),
          v.description('Describes reference data sources configured for the application. '),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'AddApplicationReferenceDataSourceResponse' }),
)

export type AddApplicationReferenceDataSourceResponse = v.InferOutput<
  typeof AddApplicationReferenceDataSourceResponseSchema
>

export const S3ReferenceDataSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BucketARN: v.intersect([
          BucketARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the S3 bucket.')),
        ]),
        FileKey: v.intersect([
          FileKeySchema,
          v.pipe(v.any(), v.description('The object key name containing the reference data.')),
        ]),
      }),
    ),
    v.description(
      '<p>For a SQL-based Kinesis Data Analytics application, identifies the Amazon S3 bucket and object that contains the reference data.</p> <p>A Kinesis Data Analytics application loads reference data only once. If the data changes, you call the <a>UpdateApplication</a> operation to trigger reloading of data into your application. </p>',
    ),
  ),
  v.metadata({ ref: 'S3ReferenceDataSource' }),
)

export type S3ReferenceDataSource = v.InferOutput<typeof S3ReferenceDataSourceSchema>

export const ReferenceDataSourceSchema = v.pipe(
  v.pipe(
    v.object({
      TableName: v.intersect([
        InAppTableNameSchema,
        v.pipe(v.any(), v.description('The name of the in-application table to create.')),
      ]),
      S3ReferenceDataSource: v.optional(
        v.intersect([
          S3ReferenceDataSourceSchema,
          v.pipe(
            v.any(),
            v.description(
              'Identifies the S3 bucket and object that contains the reference data. A Kinesis Data Analytics application loads reference data only once. If the data changes, you call the <a>UpdateApplication</a> operation to trigger reloading of data into your application. ',
            ),
          ),
        ]),
      ),
      ReferenceSchema: v.intersect([
        SourceSchemaSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the format of the data in the streaming source, and how each data element maps to corresponding columns created in the in-application stream.',
          ),
        ),
      ]),
    }),
    v.description(
      'For a SQL-based Kinesis Data Analytics application, describes the reference data source by providing the source information (Amazon S3 bucket name and object key name), the resulting in-application table name that is created, and the necessary schema to map the data elements in the Amazon S3 object to the in-application table.',
    ),
  ),
  v.metadata({ ref: 'ReferenceDataSource' }),
)

export type ReferenceDataSource = v.InferOutput<typeof ReferenceDataSourceSchema>

export const AddApplicationReferenceDataSourceRequestSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(v.any(), v.description('The name of an existing application.')),
    ]),
    CurrentApplicationVersionId: v.intersect([
      ApplicationVersionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version of the application for which you are adding the reference data source. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned.',
        ),
      ),
    ]),
    ReferenceDataSource: v.intersect([
      ReferenceDataSourceSchema,
      v.pipe(
        v.any(),
        v.description(
          'The reference data source can be an object in your Amazon S3 bucket. Kinesis Data Analytics reads the object and copies the data into the in-application table that is created. You provide an S3 bucket, object key name, and the resulting in-application table that is created. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'AddApplicationReferenceDataSourceRequest' }),
)

export type AddApplicationReferenceDataSourceRequest = v.InferOutput<
  typeof AddApplicationReferenceDataSourceRequestSchema
>

export const VpcIdSchema = v.pipe(v.string(), v.metadata({ ref: 'VpcId' }))

export type VpcId = v.InferOutput<typeof VpcIdSchema>

export const SubnetIdSchema = v.pipe(v.string(), v.metadata({ ref: 'SubnetId' }))

export type SubnetId = v.InferOutput<typeof SubnetIdSchema>

export const SubnetIdsSchema = v.pipe(
  v.pipe(v.array(SubnetIdSchema), v.minLength(1), v.maxLength(16)),
  v.metadata({ ref: 'SubnetIds' }),
)

export type SubnetIds = v.InferOutput<typeof SubnetIdsSchema>

export const SecurityGroupIdSchema = v.pipe(v.string(), v.metadata({ ref: 'SecurityGroupId' }))

export type SecurityGroupId = v.InferOutput<typeof SecurityGroupIdSchema>

export const SecurityGroupIdsSchema = v.pipe(
  v.pipe(v.array(SecurityGroupIdSchema), v.minLength(1), v.maxLength(5)),
  v.metadata({ ref: 'SecurityGroupIds' }),
)

export type SecurityGroupIds = v.InferOutput<typeof SecurityGroupIdsSchema>

export const VpcConfigurationDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      VpcConfigurationId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The ID of the VPC configuration.')),
      ]),
      VpcId: v.intersect([
        VpcIdSchema,
        v.pipe(v.any(), v.description('The ID of the associated VPC.')),
      ]),
      SubnetIds: v.intersect([
        SubnetIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The array of <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_Subnet.html">Subnet</a> IDs used by the VPC configuration.',
          ),
        ),
      ]),
      SecurityGroupIds: v.intersect([
        SecurityGroupIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The array of <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_SecurityGroup.html">SecurityGroup</a> IDs used by the VPC configuration.',
          ),
        ),
      ]),
    }),
    v.description('Describes the parameters of a VPC used by the application.'),
  ),
  v.metadata({ ref: 'VpcConfigurationDescription' }),
)

export type VpcConfigurationDescription = v.InferOutput<typeof VpcConfigurationDescriptionSchema>

export const AddApplicationVpcConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationARN: v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description('The ARN of the application.')),
      ]),
      ApplicationVersionId: v.intersect([
        ApplicationVersionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the current application version. Kinesis Data Analytics updates the ApplicationVersionId each time you update the application.',
          ),
        ),
      ]),
      VpcConfigurationDescription: v.intersect([
        VpcConfigurationDescriptionSchema,
        v.pipe(v.any(), v.description('The parameters of the new VPC configuration.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'AddApplicationVpcConfigurationResponse' }),
)

export type AddApplicationVpcConfigurationResponse = v.InferOutput<
  typeof AddApplicationVpcConfigurationResponseSchema
>

export const VpcConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      SubnetIds: v.intersect([
        SubnetIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The array of <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_Subnet.html">Subnet</a> IDs used by the VPC configuration.',
          ),
        ),
      ]),
      SecurityGroupIds: v.intersect([
        SecurityGroupIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The array of <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_SecurityGroup.html">SecurityGroup</a> IDs used by the VPC configuration.',
          ),
        ),
      ]),
    }),
    v.description('Describes the parameters of a VPC used by the application.'),
  ),
  v.metadata({ ref: 'VpcConfiguration' }),
)

export type VpcConfiguration = v.InferOutput<typeof VpcConfigurationSchema>

export const AddApplicationVpcConfigurationRequestSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(v.any(), v.description('The name of an existing application.')),
    ]),
    CurrentApplicationVersionId: v.optional(
      v.intersect([
        ApplicationVersionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version of the application to which you want to add the VPC configuration. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.',
          ),
        ),
      ]),
    ),
    VpcConfiguration: v.intersect([
      VpcConfigurationSchema,
      v.pipe(v.any(), v.description('Description of the VPC to add to the application.')),
    ]),
    ConditionalToken: v.optional(
      v.intersect([
        ConditionalTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "A value you use to implement strong concurrency for application updates. You must provide the <code>ApplicationVersionID</code> or the <code>ConditionalToken</code>. You get the application's current <code>ConditionalToken</code> using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'AddApplicationVpcConfigurationRequest' }),
)

export type AddApplicationVpcConfigurationRequest = v.InferOutput<
  typeof AddApplicationVpcConfigurationRequestSchema
>

export const ApplicationDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ApplicationDescription' }),
)

export type ApplicationDescription = v.InferOutput<typeof ApplicationDescriptionSchema>

export const RuntimeEnvironmentSchema = v.pipe(
  v.picklist([
    'SQL-1_0',
    'FLINK-1_6',
    'FLINK-1_8',
    'ZEPPELIN-FLINK-1_0',
    'FLINK-1_11',
    'FLINK-1_13',
    'ZEPPELIN-FLINK-2_0',
    'FLINK-1_15',
  ]),
  v.metadata({ ref: 'RuntimeEnvironment' }),
)

export type RuntimeEnvironment = v.InferOutput<typeof RuntimeEnvironmentSchema>

export const ApplicationStatusSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ApplicationStatus' }),
)

export type ApplicationStatus = v.InferOutput<typeof ApplicationStatusSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const SqlApplicationConfigurationDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        InputDescriptions: v.intersect([
          InputDescriptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The array of <a>InputDescription</a> objects describing the input streams used by the application.',
            ),
          ),
        ]),
        OutputDescriptions: v.intersect([
          OutputDescriptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The array of <a>OutputDescription</a> objects describing the destination streams used by the application.',
            ),
          ),
        ]),
        ReferenceDataSourceDescriptions: v.intersect([
          ReferenceDataSourceDescriptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The array of <a>ReferenceDataSourceDescription</a> objects describing the reference data sources used by the application.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes the inputs, outputs, and reference data sources for a SQL-based Kinesis Data Analytics application.',
    ),
  ),
  v.metadata({ ref: 'SqlApplicationConfigurationDescription' }),
)

export type SqlApplicationConfigurationDescription = v.InferOutput<
  typeof SqlApplicationConfigurationDescriptionSchema
>

export const CodeContentTypeSchema = v.pipe(
  v.picklist(['PLAINTEXT', 'ZIPFILE']),
  v.metadata({ ref: 'CodeContentType' }),
)

export type CodeContentType = v.InferOutput<typeof CodeContentTypeSchema>

export const TextContentSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(102400)),
  v.metadata({ ref: 'TextContent' }),
)

export type TextContent = v.InferOutput<typeof TextContentSchema>

export const CodeMD5Schema = v.pipe(
  v.pipe(v.string(), v.codePoints(128)),
  v.metadata({ ref: 'CodeMD5' }),
)

export type CodeMD5 = v.InferOutput<typeof CodeMD5Schema>

export const CodeSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(52428800)),
  v.metadata({ ref: 'CodeSize' }),
)

export type CodeSize = v.InferOutput<typeof CodeSizeSchema>

export const ObjectVersionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ObjectVersion' }),
)

export type ObjectVersion = v.InferOutput<typeof ObjectVersionSchema>

export const S3ApplicationCodeLocationDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      BucketARN: v.intersect([
        BucketARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for the S3 bucket containing the application code.',
          ),
        ),
      ]),
      FileKey: v.intersect([
        FileKeySchema,
        v.pipe(
          v.any(),
          v.description('The file key for the object containing the application code.'),
        ),
      ]),
      ObjectVersion: v.optional(
        v.intersect([
          ObjectVersionSchema,
          v.pipe(
            v.any(),
            v.description('The version of the object containing the application code.'),
          ),
        ]),
      ),
    }),
    v.description("Describes the location of an application's code stored in an S3 bucket."),
  ),
  v.metadata({ ref: 'S3ApplicationCodeLocationDescription' }),
)

export type S3ApplicationCodeLocationDescription = v.InferOutput<
  typeof S3ApplicationCodeLocationDescriptionSchema
>

export const CodeContentDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TextContent: v.intersect([
          TextContentSchema,
          v.pipe(v.any(), v.description('The text-format code')),
        ]),
        CodeMD5: v.intersect([
          CodeMD5Schema,
          v.pipe(
            v.any(),
            v.description('The checksum that can be used to validate zip-format code.'),
          ),
        ]),
        CodeSize: v.intersect([
          CodeSizeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The size in bytes of the application code. Can be used to validate zip-format code.',
            ),
          ),
        ]),
        S3ApplicationCodeLocationDescription: v.intersect([
          S3ApplicationCodeLocationDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The S3 bucket Amazon Resource Name (ARN), file key, and object version of the application code stored in Amazon S3.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes details about the code of a Kinesis Data Analytics application.'),
  ),
  v.metadata({ ref: 'CodeContentDescription' }),
)

export type CodeContentDescription = v.InferOutput<typeof CodeContentDescriptionSchema>

export const ApplicationCodeConfigurationDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      CodeContentType: v.intersect([
        CodeContentTypeSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether the code content is in text or zip format.'),
        ),
      ]),
      CodeContentDescription: v.optional(
        v.intersect([
          CodeContentDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes details about the location and format of the application code.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Describes code configuration for an application.'),
  ),
  v.metadata({ ref: 'ApplicationCodeConfigurationDescription' }),
)

export type ApplicationCodeConfigurationDescription = v.InferOutput<
  typeof ApplicationCodeConfigurationDescriptionSchema
>

export const ApplicationRestoreTypeSchema = v.pipe(
  v.picklist([
    'SKIP_RESTORE_FROM_SNAPSHOT',
    'RESTORE_FROM_LATEST_SNAPSHOT',
    'RESTORE_FROM_CUSTOM_SNAPSHOT',
  ]),
  v.metadata({ ref: 'ApplicationRestoreType' }),
)

export type ApplicationRestoreType = v.InferOutput<typeof ApplicationRestoreTypeSchema>

export const SnapshotNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'SnapshotName' }),
)

export type SnapshotName = v.InferOutput<typeof SnapshotNameSchema>

export const ApplicationRestoreConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      ApplicationRestoreType: v.intersect([
        ApplicationRestoreTypeSchema,
        v.pipe(v.any(), v.description('Specifies how the application should be restored.')),
      ]),
      SnapshotName: v.optional(
        v.intersect([
          SnapshotNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of an existing snapshot of application state to use to restart an application. The application uses this value if <code>RESTORE_FROM_CUSTOM_SNAPSHOT</code> is specified for the <code>ApplicationRestoreType</code>.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Specifies the method and snapshot to use when restarting an application using previously saved application state.',
    ),
  ),
  v.metadata({ ref: 'ApplicationRestoreConfiguration' }),
)

export type ApplicationRestoreConfiguration = v.InferOutput<
  typeof ApplicationRestoreConfigurationSchema
>

export const BooleanObjectSchema = v.pipe(v.boolean(), v.metadata({ ref: 'BooleanObject' }))

export type BooleanObject = v.InferOutput<typeof BooleanObjectSchema>

export const FlinkRunConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AllowNonRestoredState: v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>When restoring from a snapshot, specifies whether the runtime is allowed to skip a state that cannot be mapped to the new program. This will happen if the program is updated between snapshots to remove stateful parameters, and state data in the snapshot no longer corresponds to valid application data. For more information, see <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/ops/state/savepoints.html#allowing-non-restored-state"> Allowing Non-Restored State</a> in the <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/">Apache Flink documentation</a>.</p> <note> <p>This value defaults to <code>false</code>. If you update your application without specifying this parameter, <code>AllowNonRestoredState</code> will be set to <code>false</code>, even if it was previously set to <code>true</code>.</p> </note>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes the starting parameters for a Flink-based Kinesis Data Analytics application.',
    ),
  ),
  v.metadata({ ref: 'FlinkRunConfiguration' }),
)

export type FlinkRunConfiguration = v.InferOutput<typeof FlinkRunConfigurationSchema>

export const RunConfigurationDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ApplicationRestoreConfigurationDescription: v.intersect([
          ApplicationRestoreConfigurationSchema,
          v.pipe(
            v.any(),
            v.description('Describes the restore behavior of a restarting application.'),
          ),
        ]),
        FlinkRunConfigurationDescription: FlinkRunConfigurationSchema,
      }),
    ),
    v.description('Describes the starting properties for a Kinesis Data Analytics application.'),
  ),
  v.metadata({ ref: 'RunConfigurationDescription' }),
)

export type RunConfigurationDescription = v.InferOutput<typeof RunConfigurationDescriptionSchema>

export const ConfigurationTypeSchema = v.pipe(
  v.picklist(['DEFAULT', 'CUSTOM']),
  v.metadata({ ref: 'ConfigurationType' }),
)

export type ConfigurationType = v.InferOutput<typeof ConfigurationTypeSchema>

export const CheckpointIntervalSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'CheckpointInterval' }),
)

export type CheckpointInterval = v.InferOutput<typeof CheckpointIntervalSchema>

export const MinPauseBetweenCheckpointsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'MinPauseBetweenCheckpoints' }),
)

export type MinPauseBetweenCheckpoints = v.InferOutput<typeof MinPauseBetweenCheckpointsSchema>

export const CheckpointConfigurationDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConfigurationType: v.intersect([
          ConfigurationTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Describes whether the application uses the default checkpointing behavior in Kinesis Data Analytics. </p> <note> <p>If this value is set to <code>DEFAULT</code>, the application will use the following values, even if they are set to other values using APIs or application code:</p> <ul> <li> <p> <b>CheckpointingEnabled:</b> true</p> </li> <li> <p> <b>CheckpointInterval:</b> 60000</p> </li> <li> <p> <b>MinPauseBetweenCheckpoints:</b> 5000</p> </li> </ul> </note>',
            ),
          ),
        ]),
        CheckpointingEnabled: v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Describes whether checkpointing is enabled for a Flink-based Kinesis Data Analytics application.</p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>CheckpointingEnabled</code> value of <code>true</code>, even if this value is set to another value using this API or in application code.</p> </note>',
            ),
          ),
        ]),
        CheckpointInterval: v.intersect([
          CheckpointIntervalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Describes the interval in milliseconds between checkpoint operations. </p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>CheckpointInterval</code> value of 60000, even if this value is set to another value using this API or in application code.</p> </note>',
            ),
          ),
        ]),
        MinPauseBetweenCheckpoints: v.intersect([
          MinPauseBetweenCheckpointsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Describes the minimum time in milliseconds after a checkpoint operation completes that a new checkpoint operation can start. </p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>MinPauseBetweenCheckpoints</code> value of 5000, even if this value is set using this API or in application code.</p> </note>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes checkpointing parameters for a Flink-based Kinesis Data Analytics application.',
    ),
  ),
  v.metadata({ ref: 'CheckpointConfigurationDescription' }),
)

export type CheckpointConfigurationDescription = v.InferOutput<
  typeof CheckpointConfigurationDescriptionSchema
>

export const MetricsLevelSchema = v.pipe(
  v.picklist(['APPLICATION', 'TASK', 'OPERATOR', 'PARALLELISM']),
  v.metadata({ ref: 'MetricsLevel' }),
)

export type MetricsLevel = v.InferOutput<typeof MetricsLevelSchema>

export const LogLevelSchema = v.pipe(
  v.picklist(['INFO', 'WARN', 'ERROR', 'DEBUG']),
  v.metadata({ ref: 'LogLevel' }),
)

export type LogLevel = v.InferOutput<typeof LogLevelSchema>

export const MonitoringConfigurationDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConfigurationType: v.intersect([
          ConfigurationTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes whether to use the default CloudWatch logging configuration for an application.',
            ),
          ),
        ]),
        MetricsLevel: v.intersect([
          MetricsLevelSchema,
          v.pipe(
            v.any(),
            v.description('Describes the granularity of the CloudWatch Logs for an application.'),
          ),
        ]),
        LogLevel: v.intersect([
          LogLevelSchema,
          v.pipe(
            v.any(),
            v.description('Describes the verbosity of the CloudWatch Logs for an application.'),
          ),
        ]),
      }),
    ),
    v.description('Describes configuration parameters for CloudWatch logging for an application.'),
  ),
  v.metadata({ ref: 'MonitoringConfigurationDescription' }),
)

export type MonitoringConfigurationDescription = v.InferOutput<
  typeof MonitoringConfigurationDescriptionSchema
>

export const ParallelismSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'Parallelism' }),
)

export type Parallelism = v.InferOutput<typeof ParallelismSchema>

export const ParallelismPerKPUSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'ParallelismPerKPU' }),
)

export type ParallelismPerKPU = v.InferOutput<typeof ParallelismPerKPUSchema>

export const ParallelismConfigurationDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConfigurationType: v.intersect([
          ConfigurationTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes whether the application uses the default parallelism for the Kinesis Data Analytics service. ',
            ),
          ),
        ]),
        Parallelism: v.intersect([
          ParallelismSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the initial number of parallel tasks that a Flink-based Kinesis Data Analytics application can perform. If <code>AutoScalingEnabled</code> is set to True, then Kinesis Data Analytics can increase the <code>CurrentParallelism</code> value in response to application load. The service can increase <code>CurrentParallelism</code> up to the maximum parallelism, which is <code>ParalellismPerKPU</code> times the maximum KPUs for the application. The maximum KPUs for an application is 32 by default, and can be increased by requesting a limit increase. If application load is reduced, the service can reduce the <code>CurrentParallelism</code> value down to the <code>Parallelism</code> setting.',
            ),
          ),
        ]),
        ParallelismPerKPU: v.intersect([
          ParallelismPerKPUSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the number of parallel tasks that a Flink-based Kinesis Data Analytics application can perform per Kinesis Processing Unit (KPU) used by the application.',
            ),
          ),
        ]),
        CurrentParallelism: v.intersect([
          ParallelismSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the current number of parallel tasks that a Flink-based Kinesis Data Analytics application can perform. If <code>AutoScalingEnabled</code> is set to True, Kinesis Data Analytics can increase this value in response to application load. The service can increase this value up to the maximum parallelism, which is <code>ParalellismPerKPU</code> times the maximum KPUs for the application. The maximum KPUs for an application is 32 by default, and can be increased by requesting a limit increase. If application load is reduced, the service can reduce the <code>CurrentParallelism</code> value down to the <code>Parallelism</code> setting.',
            ),
          ),
        ]),
        AutoScalingEnabled: v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes whether the Kinesis Data Analytics service can increase the parallelism of the application in response to increased throughput.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes parameters for how a Flink-based Kinesis Data Analytics application executes multiple tasks simultaneously.',
    ),
  ),
  v.metadata({ ref: 'ParallelismConfigurationDescription' }),
)

export type ParallelismConfigurationDescription = v.InferOutput<
  typeof ParallelismConfigurationDescriptionSchema
>

export const JobPlanDescriptionSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'JobPlanDescription' }),
)

export type JobPlanDescription = v.InferOutput<typeof JobPlanDescriptionSchema>

export const FlinkApplicationConfigurationDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CheckpointConfigurationDescription: v.intersect([
          CheckpointConfigurationDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              "Describes an application's checkpointing configuration. Checkpointing is the process of persisting application state for fault tolerance.",
            ),
          ),
        ]),
        MonitoringConfigurationDescription: v.intersect([
          MonitoringConfigurationDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes configuration parameters for Amazon CloudWatch logging for an application.',
            ),
          ),
        ]),
        ParallelismConfigurationDescription: v.intersect([
          ParallelismConfigurationDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes parameters for how an application executes multiple tasks simultaneously.',
            ),
          ),
        ]),
        JobPlanDescription: v.intersect([
          JobPlanDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The job plan for an application. For more information about the job plan, see <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/internals/job_scheduling.html">Jobs and Scheduling</a> in the <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/">Apache Flink Documentation</a>. To retrieve the job plan for the application, use the <a>DescribeApplicationRequest$IncludeAdditionalDetails</a> parameter of the <a>DescribeApplication</a> operation.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes configuration parameters for a Flink-based Kinesis Data Analytics application.',
    ),
  ),
  v.metadata({ ref: 'FlinkApplicationConfigurationDescription' }),
)

export type FlinkApplicationConfigurationDescription = v.InferOutput<
  typeof FlinkApplicationConfigurationDescriptionSchema
>

export const PropertyValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'PropertyValue' }),
)

export type PropertyValue = v.InferOutput<typeof PropertyValueSchema>

export const PropertyMapSchema = v.pipe(
  v.record(v.string(), PropertyValueSchema),
  v.metadata({ ref: 'PropertyMap' }),
)

export type PropertyMap = v.InferOutput<typeof PropertyMapSchema>

export const PropertyGroupSchema = v.pipe(
  v.pipe(
    v.object({
      PropertyGroupId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('Describes the key of an application execution property key-value pair.'),
        ),
      ]),
      PropertyMap: v.intersect([
        PropertyMapSchema,
        v.pipe(
          v.any(),
          v.description('Describes the value of an application execution property key-value pair.'),
        ),
      ]),
    }),
    v.description('Property key-value pairs passed into an application.'),
  ),
  v.metadata({ ref: 'PropertyGroup' }),
)

export type PropertyGroup = v.InferOutput<typeof PropertyGroupSchema>

export const PropertyGroupsSchema = v.pipe(
  v.pipe(v.array(PropertyGroupSchema), v.maxLength(50)),
  v.metadata({ ref: 'PropertyGroups' }),
)

export type PropertyGroups = v.InferOutput<typeof PropertyGroupsSchema>

export const EnvironmentPropertyDescriptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        PropertyGroupDescriptions: v.intersect([
          PropertyGroupsSchema,
          v.pipe(v.any(), v.description('Describes the execution property groups.')),
        ]),
      }),
    ),
    v.description('Describes the execution properties for an Apache Flink runtime.'),
  ),
  v.metadata({ ref: 'EnvironmentPropertyDescriptions' }),
)

export type EnvironmentPropertyDescriptions = v.InferOutput<
  typeof EnvironmentPropertyDescriptionsSchema
>

export const ApplicationSnapshotConfigurationDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      SnapshotsEnabled: v.intersect([
        BooleanObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
          ),
        ),
      ]),
    }),
    v.description(
      'Describes whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
    ),
  ),
  v.metadata({ ref: 'ApplicationSnapshotConfigurationDescription' }),
)

export type ApplicationSnapshotConfigurationDescription = v.InferOutput<
  typeof ApplicationSnapshotConfigurationDescriptionSchema
>

export const VpcConfigurationDescriptionsSchema = v.pipe(
  v.array(VpcConfigurationDescriptionSchema),
  v.metadata({ ref: 'VpcConfigurationDescriptions' }),
)

export type VpcConfigurationDescriptions = v.InferOutput<typeof VpcConfigurationDescriptionsSchema>

export const ZeppelinMonitoringConfigurationDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        LogLevel: v.intersect([
          LogLevelSchema,
          v.pipe(
            v.any(),
            v.description('Describes the verbosity of the CloudWatch Logs for an application.'),
          ),
        ]),
      }),
    ),
    v.description(
      'The monitoring configuration for Apache Zeppelin within a Kinesis Data Analytics Studio notebook.',
    ),
  ),
  v.metadata({ ref: 'ZeppelinMonitoringConfigurationDescription' }),
)

export type ZeppelinMonitoringConfigurationDescription = v.InferOutput<
  typeof ZeppelinMonitoringConfigurationDescriptionSchema
>

export const DatabaseARNSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'DatabaseARN' }),
)

export type DatabaseARN = v.InferOutput<typeof DatabaseARNSchema>

export const GlueDataCatalogConfigurationDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      DatabaseARN: v.intersect([
        DatabaseARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the database.')),
      ]),
    }),
    v.description(
      'The configuration of the Glue Data Catalog that you use for Apache Flink SQL queries and table API transforms that you write in an application.',
    ),
  ),
  v.metadata({ ref: 'GlueDataCatalogConfigurationDescription' }),
)

export type GlueDataCatalogConfigurationDescription = v.InferOutput<
  typeof GlueDataCatalogConfigurationDescriptionSchema
>

export const CatalogConfigurationDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      GlueDataCatalogConfigurationDescription: v.intersect([
        GlueDataCatalogConfigurationDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration parameters for the default Amazon Glue database. You use this database for SQL queries that you write in a Kinesis Data Analytics Studio notebook.',
          ),
        ),
      ]),
    }),
    v.description(
      'The configuration parameters for the default Amazon Glue database. You use this database for Apache Flink SQL queries and table API transforms that you write in a Kinesis Data Analytics Studio notebook.',
    ),
  ),
  v.metadata({ ref: 'CatalogConfigurationDescription' }),
)

export type CatalogConfigurationDescription = v.InferOutput<
  typeof CatalogConfigurationDescriptionSchema
>

export const BasePathSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9\/!-_.*'()]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'BasePath' }),
)

export type BasePath = v.InferOutput<typeof BasePathSchema>

export const S3ContentBaseLocationDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      BucketARN: v.intersect([
        BucketARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the S3 bucket.')),
      ]),
      BasePath: v.optional(
        v.intersect([
          BasePathSchema,
          v.pipe(v.any(), v.description('The base path for the S3 bucket.')),
        ]),
      ),
    }),
    v.description('The description of the S3 base location that holds the application.'),
  ),
  v.metadata({ ref: 'S3ContentBaseLocationDescription' }),
)

export type S3ContentBaseLocationDescription = v.InferOutput<
  typeof S3ContentBaseLocationDescriptionSchema
>

export const DeployAsApplicationConfigurationDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      S3ContentLocationDescription: v.intersect([
        S3ContentBaseLocationDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The location that holds the data required to specify an Amazon Data Analytics application.',
          ),
        ),
      ]),
    }),
    v.description(
      'The configuration information required to deploy an Amazon Data Analytics Studio notebook as an application with durable state.',
    ),
  ),
  v.metadata({ ref: 'DeployAsApplicationConfigurationDescription' }),
)

export type DeployAsApplicationConfigurationDescription = v.InferOutput<
  typeof DeployAsApplicationConfigurationDescriptionSchema
>

export const ArtifactTypeSchema = v.pipe(
  v.picklist(['UDF', 'DEPENDENCY_JAR']),
  v.metadata({ ref: 'ArtifactType' }),
)

export type ArtifactType = v.InferOutput<typeof ArtifactTypeSchema>

export const S3ContentLocationSchema = v.pipe(
  v.pipe(
    v.object({
      BucketARN: v.intersect([
        BucketARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for the S3 bucket containing the application code.',
          ),
        ),
      ]),
      FileKey: v.intersect([
        FileKeySchema,
        v.pipe(
          v.any(),
          v.description('The file key for the object containing the application code.'),
        ),
      ]),
      ObjectVersion: v.optional(
        v.intersect([
          ObjectVersionSchema,
          v.pipe(
            v.any(),
            v.description('The version of the object containing the application code.'),
          ),
        ]),
      ),
    }),
    v.description(
      'For a Kinesis Data Analytics application provides a description of an Amazon S3 object, including the Amazon Resource Name (ARN) of the S3 bucket, the name of the Amazon S3 object that contains the data, and the version number of the Amazon S3 object that contains the data. ',
    ),
  ),
  v.metadata({ ref: 'S3ContentLocation' }),
)

export type S3ContentLocation = v.InferOutput<typeof S3ContentLocationSchema>

export const MavenGroupIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'MavenGroupId' }),
)

export type MavenGroupId = v.InferOutput<typeof MavenGroupIdSchema>

export const MavenArtifactIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'MavenArtifactId' }),
)

export type MavenArtifactId = v.InferOutput<typeof MavenArtifactIdSchema>

export const MavenVersionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'MavenVersion' }),
)

export type MavenVersion = v.InferOutput<typeof MavenVersionSchema>

export const MavenReferenceSchema = v.pipe(
  v.pipe(
    v.object({
      GroupId: v.intersect([
        MavenGroupIdSchema,
        v.pipe(v.any(), v.description('The group ID of the Maven reference.')),
      ]),
      ArtifactId: v.intersect([
        MavenArtifactIdSchema,
        v.pipe(v.any(), v.description('The artifact ID of the Maven reference.')),
      ]),
      Version: v.intersect([
        MavenVersionSchema,
        v.pipe(v.any(), v.description('The version of the Maven reference.')),
      ]),
    }),
    v.description(
      'The information required to specify a Maven reference. You can use Maven references to specify dependency JAR files.',
    ),
  ),
  v.metadata({ ref: 'MavenReference' }),
)

export type MavenReference = v.InferOutput<typeof MavenReferenceSchema>

export const CustomArtifactConfigurationDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ArtifactType: v.intersect([
          ArtifactTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <code>UDF</code> stands for user-defined functions. This type of artifact must be in an S3 bucket. A <code>DEPENDENCY_JAR</code> can be in either Maven or an S3 bucket.',
            ),
          ),
        ]),
        S3ContentLocationDescription: S3ContentLocationSchema,
        MavenReferenceDescription: v.intersect([
          MavenReferenceSchema,
          v.pipe(
            v.any(),
            v.description('The parameters that are required to specify a Maven dependency.'),
          ),
        ]),
      }),
    ),
    v.description('Specifies a dependency JAR or a JAR of user-defined functions.'),
  ),
  v.metadata({ ref: 'CustomArtifactConfigurationDescription' }),
)

export type CustomArtifactConfigurationDescription = v.InferOutput<
  typeof CustomArtifactConfigurationDescriptionSchema
>

export const CustomArtifactsConfigurationDescriptionListSchema = v.pipe(
  v.pipe(v.array(CustomArtifactConfigurationDescriptionSchema), v.maxLength(50)),
  v.metadata({ ref: 'CustomArtifactsConfigurationDescriptionList' }),
)

export type CustomArtifactsConfigurationDescriptionList = v.InferOutput<
  typeof CustomArtifactsConfigurationDescriptionListSchema
>

export const ZeppelinApplicationConfigurationDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      MonitoringConfigurationDescription: v.intersect([
        ZeppelinMonitoringConfigurationDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The monitoring configuration of a Kinesis Data Analytics Studio notebook.',
          ),
        ),
      ]),
      CatalogConfigurationDescription: v.optional(
        v.intersect([
          CatalogConfigurationDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Glue Data Catalog that is associated with the Kinesis Data Analytics Studio notebook.',
            ),
          ),
        ]),
      ),
      DeployAsApplicationConfigurationDescription: v.optional(
        v.intersect([
          DeployAsApplicationConfigurationDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The parameters required to deploy a Kinesis Data Analytics Studio notebook as an application with durable state.',
            ),
          ),
        ]),
      ),
      CustomArtifactsConfigurationDescription: v.optional(
        v.intersect([
          CustomArtifactsConfigurationDescriptionListSchema,
          v.pipe(
            v.any(),
            v.description('Custom artifacts are dependency JARs and user-defined functions (UDF).'),
          ),
        ]),
      ),
    }),
    v.description('The configuration of a Kinesis Data Analytics Studio notebook.'),
  ),
  v.metadata({ ref: 'ZeppelinApplicationConfigurationDescription' }),
)

export type ZeppelinApplicationConfigurationDescription = v.InferOutput<
  typeof ZeppelinApplicationConfigurationDescriptionSchema
>

export const ApplicationConfigurationDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SqlApplicationConfigurationDescription: v.intersect([
          SqlApplicationConfigurationDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The details about inputs, outputs, and reference data sources for a SQL-based Kinesis Data Analytics application.',
            ),
          ),
        ]),
        ApplicationCodeConfigurationDescription: v.intersect([
          ApplicationCodeConfigurationDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The details about the application code for a Flink-based Kinesis Data Analytics application.',
            ),
          ),
        ]),
        RunConfigurationDescription: v.intersect([
          RunConfigurationDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The details about the starting properties for a Kinesis Data Analytics application.',
            ),
          ),
        ]),
        FlinkApplicationConfigurationDescription: v.intersect([
          FlinkApplicationConfigurationDescriptionSchema,
          v.pipe(
            v.any(),
            v.description('The details about a Flink-based Kinesis Data Analytics application.'),
          ),
        ]),
        EnvironmentPropertyDescriptions: v.intersect([
          EnvironmentPropertyDescriptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes execution properties for a Flink-based Kinesis Data Analytics application.',
            ),
          ),
        ]),
        ApplicationSnapshotConfigurationDescription: v.intersect([
          ApplicationSnapshotConfigurationDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
            ),
          ),
        ]),
        VpcConfigurationDescriptions: v.intersect([
          VpcConfigurationDescriptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The array of descriptions of VPC configurations available to the application.',
            ),
          ),
        ]),
        ZeppelinApplicationConfigurationDescription: v.intersect([
          ZeppelinApplicationConfigurationDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The configuration parameters for a Kinesis Data Analytics Studio notebook.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes details about the application code and starting parameters for a Kinesis Data Analytics application.',
    ),
  ),
  v.metadata({ ref: 'ApplicationConfigurationDescription' }),
)

export type ApplicationConfigurationDescription = v.InferOutput<
  typeof ApplicationConfigurationDescriptionSchema
>

export const ApplicationMaintenanceWindowStartTimeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/([01][0-9]|2[0-3]):[0-5][0-9]/), v.codePoints(5)),
  v.metadata({ ref: 'ApplicationMaintenanceWindowStartTime' }),
)

export type ApplicationMaintenanceWindowStartTime = v.InferOutput<
  typeof ApplicationMaintenanceWindowStartTimeSchema
>

export const ApplicationMaintenanceWindowEndTimeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/([01][0-9]|2[0-3]):[0-5][0-9]/), v.codePoints(5)),
  v.metadata({ ref: 'ApplicationMaintenanceWindowEndTime' }),
)

export type ApplicationMaintenanceWindowEndTime = v.InferOutput<
  typeof ApplicationMaintenanceWindowEndTimeSchema
>

export const ApplicationMaintenanceConfigurationDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      ApplicationMaintenanceWindowStartTime: v.intersect([
        ApplicationMaintenanceWindowStartTimeSchema,
        v.pipe(v.any(), v.description('The start time for the maintenance window.')),
      ]),
      ApplicationMaintenanceWindowEndTime: v.intersect([
        ApplicationMaintenanceWindowEndTimeSchema,
        v.pipe(v.any(), v.description('The end time for the maintenance window.')),
      ]),
    }),
    v.description('The details of the maintenance configuration for the application.'),
  ),
  v.metadata({ ref: 'ApplicationMaintenanceConfigurationDescription' }),
)

export type ApplicationMaintenanceConfigurationDescription = v.InferOutput<
  typeof ApplicationMaintenanceConfigurationDescriptionSchema
>

export const ApplicationModeSchema = v.pipe(
  v.picklist(['STREAMING', 'INTERACTIVE']),
  v.metadata({ ref: 'ApplicationMode' }),
)

export type ApplicationMode = v.InferOutput<typeof ApplicationModeSchema>

export const ApplicationDetailSchema = v.pipe(
  v.pipe(
    v.object({
      ApplicationARN: v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description('The ARN of the application.')),
      ]),
      ApplicationDescription: v.optional(
        v.intersect([
          ApplicationDescriptionSchema,
          v.pipe(v.any(), v.description('The description of the application.')),
        ]),
      ),
      ApplicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(v.any(), v.description('The name of the application.')),
      ]),
      RuntimeEnvironment: v.intersect([
        RuntimeEnvironmentSchema,
        v.pipe(v.any(), v.description('The runtime environment for the application.')),
      ]),
      ServiceExecutionRole: v.optional(
        v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the IAM role that the application uses to access external resources.',
            ),
          ),
        ]),
      ),
      ApplicationStatus: v.intersect([
        ApplicationStatusSchema,
        v.pipe(v.any(), v.description('The status of the application.')),
      ]),
      ApplicationVersionId: v.intersect([
        ApplicationVersionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the current application version. Kinesis Data Analytics updates the <code>ApplicationVersionId</code> each time you update the application.',
          ),
        ),
      ]),
      CreateTimestamp: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The current timestamp when the application was created.')),
        ]),
      ),
      LastUpdateTimestamp: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The current timestamp when the application was last updated.'),
          ),
        ]),
      ),
      ApplicationConfigurationDescription: v.optional(
        v.intersect([
          ApplicationConfigurationDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes details about the application code and starting parameters for a Kinesis Data Analytics application.',
            ),
          ),
        ]),
      ),
      CloudWatchLoggingOptionDescriptions: v.optional(
        v.intersect([
          CloudWatchLoggingOptionDescriptionsSchema,
          v.pipe(
            v.any(),
            v.description('Describes the application Amazon CloudWatch logging options.'),
          ),
        ]),
      ),
      ApplicationMaintenanceConfigurationDescription: v.optional(
        v.intersect([
          ApplicationMaintenanceConfigurationDescriptionSchema,
          v.pipe(
            v.any(),
            v.description('The details of the maintenance configuration for the application.'),
          ),
        ]),
      ),
      ApplicationVersionUpdatedFrom: v.optional(
        v.intersect([
          ApplicationVersionIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The previous application version before the latest application update. <a>RollbackApplication</a> reverts the application to this version.',
            ),
          ),
        ]),
      ),
      ApplicationVersionRolledBackFrom: v.optional(
        v.intersect([
          ApplicationVersionIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'If you reverted the application using <a>RollbackApplication</a>, the application version when <code>RollbackApplication</code> was called.',
            ),
          ),
        ]),
      ),
      ConditionalToken: v.optional(
        v.intersect([
          ConditionalTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'A value you use to implement strong concurrency for application updates.',
            ),
          ),
        ]),
      ),
      ApplicationVersionRolledBackTo: v.optional(
        v.intersect([
          ApplicationVersionIdSchema,
          v.pipe(
            v.any(),
            v.description('The version to which you want to roll back the application.'),
          ),
        ]),
      ),
      ApplicationMode: v.optional(
        v.intersect([
          ApplicationModeSchema,
          v.pipe(
            v.any(),
            v.description(
              'To create a Kinesis Data Analytics Studio notebook, you must set the mode to <code>INTERACTIVE</code>. However, for a Kinesis Data Analytics for Apache Flink application, the mode is optional.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Describes the application, including the application Amazon Resource Name (ARN), status, latest version, and input and output configurations.',
    ),
  ),
  v.metadata({ ref: 'ApplicationDetail' }),
)

export type ApplicationDetail = v.InferOutput<typeof ApplicationDetailSchema>

export const CreateApplicationResponseSchema = v.pipe(
  v.object({
    ApplicationDetail: v.intersect([
      ApplicationDetailSchema,
      v.pipe(
        v.any(),
        v.description(
          'In response to your <code>CreateApplication</code> request, Kinesis Data Analytics returns a response with details of the application it created.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateApplicationResponse' }),
)

export type CreateApplicationResponse = v.InferOutput<typeof CreateApplicationResponseSchema>

export const InputsSchema = v.pipe(v.array(InputSchema), v.metadata({ ref: 'Inputs' }))

export type Inputs = v.InferOutput<typeof InputsSchema>

export const OutputsSchema = v.pipe(v.array(OutputSchema), v.metadata({ ref: 'Outputs' }))

export type Outputs = v.InferOutput<typeof OutputsSchema>

export const ReferenceDataSourcesSchema = v.pipe(
  v.array(ReferenceDataSourceSchema),
  v.metadata({ ref: 'ReferenceDataSources' }),
)

export type ReferenceDataSources = v.InferOutput<typeof ReferenceDataSourcesSchema>

export const SqlApplicationConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Inputs: v.intersect([
          InputsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The array of <a>Input</a> objects describing the input streams used by the application.',
            ),
          ),
        ]),
        Outputs: v.intersect([
          OutputsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The array of <a>Output</a> objects describing the destination streams used by the application.',
            ),
          ),
        ]),
        ReferenceDataSources: v.intersect([
          ReferenceDataSourcesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The array of <a>ReferenceDataSource</a> objects describing the reference data sources used by the application.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes the inputs, outputs, and reference data sources for a SQL-based Kinesis Data Analytics application.',
    ),
  ),
  v.metadata({ ref: 'SqlApplicationConfiguration' }),
)

export type SqlApplicationConfiguration = v.InferOutput<typeof SqlApplicationConfigurationSchema>

export const CheckpointConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      ConfigurationType: v.intersect([
        ConfigurationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Describes whether the application uses Kinesis Data Analytics' default checkpointing behavior. You must set this property to <code>CUSTOM</code> in order to set the <code>CheckpointingEnabled</code>, <code>CheckpointInterval</code>, or <code>MinPauseBetweenCheckpoints</code> parameters.</p> <note> <p>If this value is set to <code>DEFAULT</code>, the application will use the following values, even if they are set to other values using APIs or application code:</p> <ul> <li> <p> <b>CheckpointingEnabled:</b> true</p> </li> <li> <p> <b>CheckpointInterval:</b> 60000</p> </li> <li> <p> <b>MinPauseBetweenCheckpoints:</b> 5000</p> </li> </ul> </note>",
          ),
        ),
      ]),
      CheckpointingEnabled: v.optional(
        v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Describes whether checkpointing is enabled for a Flink-based Kinesis Data Analytics application.</p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>CheckpointingEnabled</code> value of <code>true</code>, even if this value is set to another value using this API or in application code.</p> </note>',
            ),
          ),
        ]),
      ),
      CheckpointInterval: v.optional(
        v.intersect([
          CheckpointIntervalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Describes the interval in milliseconds between checkpoint operations. </p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>CheckpointInterval</code> value of 60000, even if this value is set to another value using this API or in application code.</p> </note>',
            ),
          ),
        ]),
      ),
      MinPauseBetweenCheckpoints: v.optional(
        v.intersect([
          MinPauseBetweenCheckpointsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Describes the minimum time in milliseconds after a checkpoint operation completes that a new checkpoint operation can start. If a checkpoint operation takes longer than the <code>CheckpointInterval</code>, the application otherwise performs continual checkpoint operations. For more information, see <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/ops/state/large_state_tuning.html#tuning-checkpointing"> Tuning Checkpointing</a> in the <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/">Apache Flink Documentation</a>.</p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>MinPauseBetweenCheckpoints</code> value of 5000, even if this value is set using this API or in application code.</p> </note>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Describes an application\'s checkpointing configuration. Checkpointing is the process of persisting application state for fault tolerance. For more information, see <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/concepts/programming-model.html#checkpoints-for-fault-tolerance"> Checkpoints for Fault Tolerance</a> in the <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/">Apache Flink Documentation</a>.',
    ),
  ),
  v.metadata({ ref: 'CheckpointConfiguration' }),
)

export type CheckpointConfiguration = v.InferOutput<typeof CheckpointConfigurationSchema>

export const MonitoringConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      ConfigurationType: v.intersect([
        ConfigurationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes whether to use the default CloudWatch logging configuration for an application. You must set this property to <code>CUSTOM</code> in order to set the <code>LogLevel</code> or <code>MetricsLevel</code> parameters.',
          ),
        ),
      ]),
      MetricsLevel: v.optional(
        v.intersect([
          MetricsLevelSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the granularity of the CloudWatch Logs for an application. The <code>Parallelism</code> level is not recommended for applications with a Parallelism over 64 due to excessive costs.',
            ),
          ),
        ]),
      ),
      LogLevel: v.optional(
        v.intersect([
          LogLevelSchema,
          v.pipe(
            v.any(),
            v.description('Describes the verbosity of the CloudWatch Logs for an application.'),
          ),
        ]),
      ),
    }),
    v.description(
      'Describes configuration parameters for Amazon CloudWatch logging for an application. For more information about CloudWatch logging, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/java/monitoring-overview.html">Monitoring</a>.',
    ),
  ),
  v.metadata({ ref: 'MonitoringConfiguration' }),
)

export type MonitoringConfiguration = v.InferOutput<typeof MonitoringConfigurationSchema>

export const ParallelismConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      ConfigurationType: v.intersect([
        ConfigurationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "Describes whether the application uses the default parallelism for the Kinesis Data Analytics service. You must set this property to <code>CUSTOM</code> in order to change your application's <code>AutoScalingEnabled</code>, <code>Parallelism</code>, or <code>ParallelismPerKPU</code> properties.",
          ),
        ),
      ]),
      Parallelism: v.optional(
        v.intersect([
          ParallelismSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the initial number of parallel tasks that a Flink-based Kinesis Data Analytics application can perform. If <code>AutoScalingEnabled</code> is set to True, Kinesis Data Analytics increases the <code>CurrentParallelism</code> value in response to application load. The service can increase the <code>CurrentParallelism</code> value up to the maximum parallelism, which is <code>ParalellismPerKPU</code> times the maximum KPUs for the application. The maximum KPUs for an application is 32 by default, and can be increased by requesting a limit increase. If application load is reduced, the service can reduce the <code>CurrentParallelism</code> value down to the <code>Parallelism</code> setting.',
            ),
          ),
        ]),
      ),
      ParallelismPerKPU: v.optional(
        v.intersect([
          ParallelismPerKPUSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the number of parallel tasks that a Flink-based Kinesis Data Analytics application can perform per Kinesis Processing Unit (KPU) used by the application. For more information about KPUs, see <a href="http://aws.amazon.com/kinesis/data-analytics/pricing/">Amazon Kinesis Data Analytics Pricing</a>.',
            ),
          ),
        ]),
      ),
      AutoScalingEnabled: v.optional(
        v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes whether the Kinesis Data Analytics service can increase the parallelism of the application in response to increased throughput.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Describes parameters for how a Flink-based Kinesis Data Analytics application executes multiple tasks simultaneously. For more information about parallelism, see <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/dev/parallel.html">Parallel Execution</a> in the <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/">Apache Flink Documentation</a>.',
    ),
  ),
  v.metadata({ ref: 'ParallelismConfiguration' }),
)

export type ParallelismConfiguration = v.InferOutput<typeof ParallelismConfigurationSchema>

export const FlinkApplicationConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CheckpointConfiguration: v.intersect([
          CheckpointConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes an application\'s checkpointing configuration. Checkpointing is the process of persisting application state for fault tolerance. For more information, see <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/concepts/programming-model.html#checkpoints-for-fault-tolerance"> Checkpoints for Fault Tolerance</a> in the <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/">Apache Flink Documentation</a>. ',
            ),
          ),
        ]),
        MonitoringConfiguration: v.intersect([
          MonitoringConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes configuration parameters for Amazon CloudWatch logging for an application.',
            ),
          ),
        ]),
        ParallelismConfiguration: v.intersect([
          ParallelismConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes parameters for how an application executes multiple tasks simultaneously.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes configuration parameters for a Flink-based Kinesis Data Analytics application or a Studio notebook.',
    ),
  ),
  v.metadata({ ref: 'FlinkApplicationConfiguration' }),
)

export type FlinkApplicationConfiguration = v.InferOutput<
  typeof FlinkApplicationConfigurationSchema
>

export const EnvironmentPropertiesSchema = v.pipe(
  v.pipe(
    v.object({
      PropertyGroups: v.intersect([
        PropertyGroupsSchema,
        v.pipe(v.any(), v.description('Describes the execution property groups.')),
      ]),
    }),
    v.description(
      'Describes execution properties for a Flink-based Kinesis Data Analytics application.',
    ),
  ),
  v.metadata({ ref: 'EnvironmentProperties' }),
)

export type EnvironmentProperties = v.InferOutput<typeof EnvironmentPropertiesSchema>

export const ZipFileContentSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(52428800)),
  v.metadata({ ref: 'ZipFileContent' }),
)

export type ZipFileContent = v.InferOutput<typeof ZipFileContentSchema>

export const CodeContentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TextContent: v.intersect([
          TextContentSchema,
          v.pipe(
            v.any(),
            v.description(
              'The text-format code for a Flink-based Kinesis Data Analytics application.',
            ),
          ),
        ]),
        ZipFileContent: v.intersect([
          ZipFileContentSchema,
          v.pipe(
            v.any(),
            v.description(
              'The zip-format code for a Flink-based Kinesis Data Analytics application.',
            ),
          ),
        ]),
        S3ContentLocation: v.intersect([
          S3ContentLocationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about the Amazon S3 bucket that contains the application code.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Specifies either the application code, or the location of the application code, for a Flink-based Kinesis Data Analytics application. ',
    ),
  ),
  v.metadata({ ref: 'CodeContent' }),
)

export type CodeContent = v.InferOutput<typeof CodeContentSchema>

export const ApplicationCodeConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      CodeContent: v.optional(
        v.intersect([
          CodeContentSchema,
          v.pipe(v.any(), v.description('The location and type of the application code.')),
        ]),
      ),
      CodeContentType: v.intersect([
        CodeContentTypeSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether the code content is in text or zip format.'),
        ),
      ]),
    }),
    v.description('Describes code configuration for an application.'),
  ),
  v.metadata({ ref: 'ApplicationCodeConfiguration' }),
)

export type ApplicationCodeConfiguration = v.InferOutput<typeof ApplicationCodeConfigurationSchema>

export const ApplicationSnapshotConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      SnapshotsEnabled: v.intersect([
        BooleanObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
          ),
        ),
      ]),
    }),
    v.description(
      'Describes whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
    ),
  ),
  v.metadata({ ref: 'ApplicationSnapshotConfiguration' }),
)

export type ApplicationSnapshotConfiguration = v.InferOutput<
  typeof ApplicationSnapshotConfigurationSchema
>

export const VpcConfigurationsSchema = v.pipe(
  v.array(VpcConfigurationSchema),
  v.metadata({ ref: 'VpcConfigurations' }),
)

export type VpcConfigurations = v.InferOutput<typeof VpcConfigurationsSchema>

export const ZeppelinMonitoringConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      LogLevel: v.intersect([
        LogLevelSchema,
        v.pipe(v.any(), v.description('The verbosity of the CloudWatch Logs for an application.')),
      ]),
    }),
    v.description(
      'Describes configuration parameters for Amazon CloudWatch logging for a Kinesis Data Analytics Studio notebook. For more information about CloudWatch logging, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/java/monitoring-overview.html">Monitoring</a>.',
    ),
  ),
  v.metadata({ ref: 'ZeppelinMonitoringConfiguration' }),
)

export type ZeppelinMonitoringConfiguration = v.InferOutput<
  typeof ZeppelinMonitoringConfigurationSchema
>

export const GlueDataCatalogConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      DatabaseARN: v.intersect([
        DatabaseARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the database.')),
      ]),
    }),
    v.description(
      'The configuration of the Glue Data Catalog that you use for Apache Flink SQL queries and table API transforms that you write in an application.',
    ),
  ),
  v.metadata({ ref: 'GlueDataCatalogConfiguration' }),
)

export type GlueDataCatalogConfiguration = v.InferOutput<typeof GlueDataCatalogConfigurationSchema>

export const CatalogConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      GlueDataCatalogConfiguration: v.intersect([
        GlueDataCatalogConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration parameters for the default Amazon Glue database. You use this database for Apache Flink SQL queries and table API transforms that you write in a Kinesis Data Analytics Studio notebook.',
          ),
        ),
      ]),
    }),
    v.description(
      'The configuration parameters for the default Amazon Glue database. You use this database for SQL queries that you write in a Kinesis Data Analytics Studio notebook.',
    ),
  ),
  v.metadata({ ref: 'CatalogConfiguration' }),
)

export type CatalogConfiguration = v.InferOutput<typeof CatalogConfigurationSchema>

export const S3ContentBaseLocationSchema = v.pipe(
  v.pipe(
    v.object({
      BucketARN: v.intersect([
        BucketARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the S3 bucket.')),
      ]),
      BasePath: v.optional(
        v.intersect([
          BasePathSchema,
          v.pipe(v.any(), v.description('The base path for the S3 bucket.')),
        ]),
      ),
    }),
    v.description('The S3 bucket that holds the application information.'),
  ),
  v.metadata({ ref: 'S3ContentBaseLocation' }),
)

export type S3ContentBaseLocation = v.InferOutput<typeof S3ContentBaseLocationSchema>

export const DeployAsApplicationConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      S3ContentLocation: v.intersect([
        S3ContentBaseLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The description of an Amazon S3 object that contains the Amazon Data Analytics application, including the Amazon Resource Name (ARN) of the S3 bucket, the name of the Amazon S3 object that contains the data, and the version number of the Amazon S3 object that contains the data. ',
          ),
        ),
      ]),
    }),
    v.description(
      'The information required to deploy a Kinesis Data Analytics Studio notebook as an application with durable state.',
    ),
  ),
  v.metadata({ ref: 'DeployAsApplicationConfiguration' }),
)

export type DeployAsApplicationConfiguration = v.InferOutput<
  typeof DeployAsApplicationConfigurationSchema
>

export const CustomArtifactConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      ArtifactType: v.intersect([
        ArtifactTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' <code>UDF</code> stands for user-defined functions. This type of artifact must be in an S3 bucket. A <code>DEPENDENCY_JAR</code> can be in either Maven or an S3 bucket.',
          ),
        ),
      ]),
      S3ContentLocation: v.optional(S3ContentLocationSchema),
      MavenReference: v.optional(
        v.intersect([
          MavenReferenceSchema,
          v.pipe(
            v.any(),
            v.description('The parameters required to fully specify a Maven reference.'),
          ),
        ]),
      ),
    }),
    v.description(
      'Specifies dependency JARs, as well as JAR files that contain user-defined functions (UDF).',
    ),
  ),
  v.metadata({ ref: 'CustomArtifactConfiguration' }),
)

export type CustomArtifactConfiguration = v.InferOutput<typeof CustomArtifactConfigurationSchema>

export const CustomArtifactsConfigurationListSchema = v.pipe(
  v.pipe(v.array(CustomArtifactConfigurationSchema), v.maxLength(50)),
  v.metadata({ ref: 'CustomArtifactsConfigurationList' }),
)

export type CustomArtifactsConfigurationList = v.InferOutput<
  typeof CustomArtifactsConfigurationListSchema
>

export const ZeppelinApplicationConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MonitoringConfiguration: v.intersect([
          ZeppelinMonitoringConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The monitoring configuration of a Kinesis Data Analytics Studio notebook.',
            ),
          ),
        ]),
        CatalogConfiguration: v.intersect([
          CatalogConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Glue Data Catalog that you use in queries in a Kinesis Data Analytics Studio notebook.',
            ),
          ),
        ]),
        DeployAsApplicationConfiguration: v.intersect([
          DeployAsApplicationConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The information required to deploy a Kinesis Data Analytics Studio notebook as an application with durable state.',
            ),
          ),
        ]),
        CustomArtifactsConfiguration: v.intersect([
          CustomArtifactsConfigurationListSchema,
          v.pipe(
            v.any(),
            v.description('Custom artifacts are dependency JARs and user-defined functions (UDF).'),
          ),
        ]),
      }),
    ),
    v.description('The configuration of a Kinesis Data Analytics Studio notebook.'),
  ),
  v.metadata({ ref: 'ZeppelinApplicationConfiguration' }),
)

export type ZeppelinApplicationConfiguration = v.InferOutput<
  typeof ZeppelinApplicationConfigurationSchema
>

export const ApplicationConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SqlApplicationConfiguration: v.intersect([
          SqlApplicationConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The creation and update parameters for a SQL-based Kinesis Data Analytics application.',
            ),
          ),
        ]),
        FlinkApplicationConfiguration: v.intersect([
          FlinkApplicationConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The creation and update parameters for a Flink-based Kinesis Data Analytics application.',
            ),
          ),
        ]),
        EnvironmentProperties: v.intersect([
          EnvironmentPropertiesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes execution properties for a Flink-based Kinesis Data Analytics application.',
            ),
          ),
        ]),
        ApplicationCodeConfiguration: v.intersect([
          ApplicationCodeConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The code location and type parameters for a Flink-based Kinesis Data Analytics application.',
            ),
          ),
        ]),
        ApplicationSnapshotConfiguration: v.intersect([
          ApplicationSnapshotConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
            ),
          ),
        ]),
        VpcConfigurations: v.intersect([
          VpcConfigurationsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The array of descriptions of VPC configurations available to the application.',
            ),
          ),
        ]),
        ZeppelinApplicationConfiguration: v.intersect([
          ZeppelinApplicationConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The configuration parameters for a Kinesis Data Analytics Studio notebook.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Specifies the creation parameters for a Kinesis Data Analytics application.'),
  ),
  v.metadata({ ref: 'ApplicationConfiguration' }),
)

export type ApplicationConfiguration = v.InferOutput<typeof ApplicationConfigurationSchema>

export const CloudWatchLoggingOptionsSchema = v.pipe(
  v.array(CloudWatchLoggingOptionSchema),
  v.metadata({ ref: 'CloudWatchLoggingOptions' }),
)

export type CloudWatchLoggingOptions = v.InferOutput<typeof CloudWatchLoggingOptionsSchema>

export const TagKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([
        TagKeySchema,
        v.pipe(v.any(), v.description('The key of the key-value tag.')),
      ]),
      Value: v.optional(
        v.intersect([
          TagValueSchema,
          v.pipe(v.any(), v.description('The value of the key-value tag. The value is optional.')),
        ]),
      ),
    }),
    v.description(
      'A key-value pair (the value is optional) that you can define and assign to Amazon resources. If you specify a tag that already exists, the tag value is replaced with the value that you specify in the request. Note that the maximum number of application tags includes system tags. The maximum number of user-defined application tags is 50. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/java/how-tagging.html">Using Tagging</a>.',
    ),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagsSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(200)),
  v.metadata({ ref: 'Tags' }),
)

export type Tags = v.InferOutput<typeof TagsSchema>

export const CreateApplicationRequestSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of your application (for example, <code>sample-app</code>).'),
      ),
    ]),
    ApplicationDescription: v.optional(
      v.intersect([
        ApplicationDescriptionSchema,
        v.pipe(v.any(), v.description('A summary description of the application.')),
      ]),
    ),
    RuntimeEnvironment: v.intersect([
      RuntimeEnvironmentSchema,
      v.pipe(v.any(), v.description('The runtime environment for the application.')),
    ]),
    ServiceExecutionRole: v.intersect([
      RoleARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The IAM role used by the application to access Kinesis data streams, Kinesis Data Firehose delivery streams, Amazon S3 objects, and other external resources.',
        ),
      ),
    ]),
    ApplicationConfiguration: v.optional(
      v.intersect([
        ApplicationConfigurationSchema,
        v.pipe(v.any(), v.description('Use this parameter to configure the application.')),
      ]),
    ),
    CloudWatchLoggingOptions: v.optional(
      v.intersect([
        CloudWatchLoggingOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Use this parameter to configure an Amazon CloudWatch log stream to monitor application configuration errors. ',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of one or more tags to assign to the application. A tag is a key-value pair that identifies an application. Note that the maximum number of application tags includes system tags. The maximum number of user-defined application tags is 50. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/java/how-tagging.html">Using Tagging</a>.',
          ),
        ),
      ]),
    ),
    ApplicationMode: v.optional(
      v.intersect([
        ApplicationModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Use the <code>STREAMING</code> mode to create a Kinesis Data Analytics For Flink application. To create a Kinesis Data Analytics Studio notebook, use the <code>INTERACTIVE</code> mode.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateApplicationRequest' }),
)

export type CreateApplicationRequest = v.InferOutput<typeof CreateApplicationRequestSchema>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const TooManyTagsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyTagsException' }),
)

export type TooManyTagsException = v.InferOutput<typeof TooManyTagsExceptionSchema>

export const UnsupportedOperationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnsupportedOperationException' }),
)

export type UnsupportedOperationException = v.InferOutput<
  typeof UnsupportedOperationExceptionSchema
>

export const AuthorizedUrlSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'AuthorizedUrl' }),
)

export type AuthorizedUrl = v.InferOutput<typeof AuthorizedUrlSchema>

export const CreateApplicationPresignedUrlResponseSchema = v.pipe(
  v.partial(
    v.object({
      AuthorizedUrl: v.intersect([
        AuthorizedUrlSchema,
        v.pipe(v.any(), v.description('The URL of the extension.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateApplicationPresignedUrlResponse' }),
)

export type CreateApplicationPresignedUrlResponse = v.InferOutput<
  typeof CreateApplicationPresignedUrlResponseSchema
>

export const UrlTypeSchema = v.pipe(
  v.picklist(['FLINK_DASHBOARD_URL', 'ZEPPELIN_UI_URL']),
  v.metadata({ ref: 'UrlType' }),
)

export type UrlType = v.InferOutput<typeof UrlTypeSchema>

export const SessionExpirationDurationInSecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1800), v.maxValue(43200)),
  v.metadata({ ref: 'SessionExpirationDurationInSeconds' }),
)

export type SessionExpirationDurationInSeconds = v.InferOutput<
  typeof SessionExpirationDurationInSecondsSchema
>

export const CreateApplicationPresignedUrlRequestSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(v.any(), v.description('The name of the application.')),
    ]),
    UrlType: v.intersect([
      UrlTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of the extension for which to create and return a URL. Currently, the only valid extension URL type is <code>FLINK_DASHBOARD_URL</code>. ',
        ),
      ),
    ]),
    SessionExpirationDurationInSeconds: v.optional(
      v.intersect([
        SessionExpirationDurationInSecondsSchema,
        v.pipe(
          v.any(),
          v.description('The duration in seconds for which the returned URL will be valid.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateApplicationPresignedUrlRequest' }),
)

export type CreateApplicationPresignedUrlRequest = v.InferOutput<
  typeof CreateApplicationPresignedUrlRequestSchema
>

export const CreateApplicationSnapshotResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'CreateApplicationSnapshotResponse' }),
)

export type CreateApplicationSnapshotResponse = v.InferOutput<
  typeof CreateApplicationSnapshotResponseSchema
>

export const CreateApplicationSnapshotRequestSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(v.any(), v.description('The name of an existing application')),
    ]),
    SnapshotName: v.intersect([
      SnapshotNameSchema,
      v.pipe(v.any(), v.description('An identifier for the application snapshot.')),
    ]),
  }),
  v.metadata({ ref: 'CreateApplicationSnapshotRequest' }),
)

export type CreateApplicationSnapshotRequest = v.InferOutput<
  typeof CreateApplicationSnapshotRequestSchema
>

export const DeleteApplicationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteApplicationResponse' }),
)

export type DeleteApplicationResponse = v.InferOutput<typeof DeleteApplicationResponseSchema>

export const DeleteApplicationRequestSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(v.any(), v.description('The name of the application to delete.')),
    ]),
    CreateTimestamp: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('Use the <code>DescribeApplication</code> operation to get this value.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteApplicationRequest' }),
)

export type DeleteApplicationRequest = v.InferOutput<typeof DeleteApplicationRequestSchema>

export const DeleteApplicationCloudWatchLoggingOptionResponseSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationARN: v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description("The application's Amazon Resource Name (ARN).")),
      ]),
      ApplicationVersionId: v.intersect([
        ApplicationVersionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version ID of the application. Kinesis Data Analytics updates the <code>ApplicationVersionId</code> each time you change the CloudWatch logging options.',
          ),
        ),
      ]),
      CloudWatchLoggingOptionDescriptions: v.intersect([
        CloudWatchLoggingOptionDescriptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The descriptions of the remaining CloudWatch logging options for the application.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteApplicationCloudWatchLoggingOptionResponse' }),
)

export type DeleteApplicationCloudWatchLoggingOptionResponse = v.InferOutput<
  typeof DeleteApplicationCloudWatchLoggingOptionResponseSchema
>

export const DeleteApplicationCloudWatchLoggingOptionRequestSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(v.any(), v.description('The application name.')),
    ]),
    CurrentApplicationVersionId: v.optional(
      v.intersect([
        ApplicationVersionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version ID of the application. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You can retrieve the application version ID using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.',
          ),
        ),
      ]),
    ),
    CloudWatchLoggingOptionId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>CloudWatchLoggingOptionId</code> of the Amazon CloudWatch logging option to delete. You can get the <code>CloudWatchLoggingOptionId</code> by using the <a>DescribeApplication</a> operation. ',
        ),
      ),
    ]),
    ConditionalToken: v.optional(
      v.intersect([
        ConditionalTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "A value you use to implement strong concurrency for application updates. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You get the application's current <code>ConditionalToken</code> using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DeleteApplicationCloudWatchLoggingOptionRequest' }),
)

export type DeleteApplicationCloudWatchLoggingOptionRequest = v.InferOutput<
  typeof DeleteApplicationCloudWatchLoggingOptionRequestSchema
>

export const DeleteApplicationInputProcessingConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationARN: v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the application.')),
      ]),
      ApplicationVersionId: v.intersect([
        ApplicationVersionIdSchema,
        v.pipe(v.any(), v.description('The current application version ID.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteApplicationInputProcessingConfigurationResponse' }),
)

export type DeleteApplicationInputProcessingConfigurationResponse = v.InferOutput<
  typeof DeleteApplicationInputProcessingConfigurationResponseSchema
>

export const DeleteApplicationInputProcessingConfigurationRequestSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(v.any(), v.description('The name of the application.')),
    ]),
    CurrentApplicationVersionId: v.intersect([
      ApplicationVersionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The application version. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned. ',
        ),
      ),
    ]),
    InputId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the input configuration from which to delete the input processing configuration. You can get a list of the input IDs for an application by using the <a>DescribeApplication</a> operation.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteApplicationInputProcessingConfigurationRequest' }),
)

export type DeleteApplicationInputProcessingConfigurationRequest = v.InferOutput<
  typeof DeleteApplicationInputProcessingConfigurationRequestSchema
>

export const DeleteApplicationOutputResponseSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationARN: v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description('The application Amazon Resource Name (ARN).')),
      ]),
      ApplicationVersionId: v.intersect([
        ApplicationVersionIdSchema,
        v.pipe(v.any(), v.description('The current application version ID.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteApplicationOutputResponse' }),
)

export type DeleteApplicationOutputResponse = v.InferOutput<
  typeof DeleteApplicationOutputResponseSchema
>

export const DeleteApplicationOutputRequestSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(v.any(), v.description('The application name.')),
    ]),
    CurrentApplicationVersionId: v.intersect([
      ApplicationVersionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The application version. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned. ',
        ),
      ),
    ]),
    OutputId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the configuration to delete. Each output configuration that is added to the application (either when the application is created or later) using the <a>AddApplicationOutput</a> operation has a unique ID. You need to provide the ID to uniquely identify the output configuration that you want to delete from the application configuration. You can use the <a>DescribeApplication</a> operation to get the specific <code>OutputId</code>. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteApplicationOutputRequest' }),
)

export type DeleteApplicationOutputRequest = v.InferOutput<
  typeof DeleteApplicationOutputRequestSchema
>

export const DeleteApplicationReferenceDataSourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationARN: v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description('The application Amazon Resource Name (ARN).')),
      ]),
      ApplicationVersionId: v.intersect([
        ApplicationVersionIdSchema,
        v.pipe(v.any(), v.description('The updated version ID of the application.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteApplicationReferenceDataSourceResponse' }),
)

export type DeleteApplicationReferenceDataSourceResponse = v.InferOutput<
  typeof DeleteApplicationReferenceDataSourceResponseSchema
>

export const DeleteApplicationReferenceDataSourceRequestSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(v.any(), v.description('The name of an existing application.')),
    ]),
    CurrentApplicationVersionId: v.intersect([
      ApplicationVersionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The current application version. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned.',
        ),
      ),
    ]),
    ReferenceId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the reference data source. When you add a reference data source to your application using the <a>AddApplicationReferenceDataSource</a>, Kinesis Data Analytics assigns an ID. You can use the <a>DescribeApplication</a> operation to get the reference ID. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteApplicationReferenceDataSourceRequest' }),
)

export type DeleteApplicationReferenceDataSourceRequest = v.InferOutput<
  typeof DeleteApplicationReferenceDataSourceRequestSchema
>

export const DeleteApplicationSnapshotResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteApplicationSnapshotResponse' }),
)

export type DeleteApplicationSnapshotResponse = v.InferOutput<
  typeof DeleteApplicationSnapshotResponseSchema
>

export const DeleteApplicationSnapshotRequestSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(v.any(), v.description('The name of an existing application.')),
    ]),
    SnapshotName: v.intersect([
      SnapshotNameSchema,
      v.pipe(v.any(), v.description('The identifier for the snapshot delete.')),
    ]),
    SnapshotCreationTimestamp: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The creation timestamp of the application snapshot to delete. You can retrieve this value using or .',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteApplicationSnapshotRequest' }),
)

export type DeleteApplicationSnapshotRequest = v.InferOutput<
  typeof DeleteApplicationSnapshotRequestSchema
>

export const DeleteApplicationVpcConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationARN: v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description('The ARN of the Kinesis Data Analytics application.')),
      ]),
      ApplicationVersionId: v.intersect([
        ApplicationVersionIdSchema,
        v.pipe(v.any(), v.description('The updated version ID of the application.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteApplicationVpcConfigurationResponse' }),
)

export type DeleteApplicationVpcConfigurationResponse = v.InferOutput<
  typeof DeleteApplicationVpcConfigurationResponseSchema
>

export const DeleteApplicationVpcConfigurationRequestSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(v.any(), v.description('The name of an existing application.')),
    ]),
    CurrentApplicationVersionId: v.optional(
      v.intersect([
        ApplicationVersionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current application version ID. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You can retrieve the application version ID using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.',
          ),
        ),
      ]),
    ),
    VpcConfigurationId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('The ID of the VPC configuration to delete.')),
    ]),
    ConditionalToken: v.optional(
      v.intersect([
        ConditionalTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "A value you use to implement strong concurrency for application updates. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You get the application's current <code>ConditionalToken</code> using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DeleteApplicationVpcConfigurationRequest' }),
)

export type DeleteApplicationVpcConfigurationRequest = v.InferOutput<
  typeof DeleteApplicationVpcConfigurationRequestSchema
>

export const DescribeApplicationResponseSchema = v.pipe(
  v.object({
    ApplicationDetail: v.intersect([
      ApplicationDetailSchema,
      v.pipe(
        v.any(),
        v.description(
          "Provides a description of the application, such as the application's Amazon Resource Name (ARN), status, and latest version.",
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeApplicationResponse' }),
)

export type DescribeApplicationResponse = v.InferOutput<typeof DescribeApplicationResponseSchema>

export const DescribeApplicationRequestSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(v.any(), v.description('The name of the application.')),
    ]),
    IncludeAdditionalDetails: v.optional(
      v.intersect([
        BooleanObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            "Displays verbose information about a Kinesis Data Analytics application, including the application's job plan.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeApplicationRequest' }),
)

export type DescribeApplicationRequest = v.InferOutput<typeof DescribeApplicationRequestSchema>

export const SnapshotStatusSchema = v.pipe(
  v.picklist(['CREATING', 'READY', 'DELETING', 'FAILED']),
  v.metadata({ ref: 'SnapshotStatus' }),
)

export type SnapshotStatus = v.InferOutput<typeof SnapshotStatusSchema>

export const SnapshotDetailsSchema = v.pipe(
  v.pipe(
    v.object({
      SnapshotName: v.intersect([
        SnapshotNameSchema,
        v.pipe(v.any(), v.description('The identifier for the application snapshot.')),
      ]),
      SnapshotStatus: v.intersect([
        SnapshotStatusSchema,
        v.pipe(v.any(), v.description('The status of the application snapshot.')),
      ]),
      ApplicationVersionId: v.intersect([
        ApplicationVersionIdSchema,
        v.pipe(
          v.any(),
          v.description('The current application version ID when the snapshot was created.'),
        ),
      ]),
      SnapshotCreationTimestamp: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The timestamp of the application snapshot.')),
        ]),
      ),
    }),
    v.description('Provides details about a snapshot of application state.'),
  ),
  v.metadata({ ref: 'SnapshotDetails' }),
)

export type SnapshotDetails = v.InferOutput<typeof SnapshotDetailsSchema>

export const DescribeApplicationSnapshotResponseSchema = v.pipe(
  v.object({
    SnapshotDetails: v.intersect([
      SnapshotDetailsSchema,
      v.pipe(
        v.any(),
        v.description('An object containing information about the application snapshot.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeApplicationSnapshotResponse' }),
)

export type DescribeApplicationSnapshotResponse = v.InferOutput<
  typeof DescribeApplicationSnapshotResponseSchema
>

export const DescribeApplicationSnapshotRequestSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(v.any(), v.description('The name of an existing application.')),
    ]),
    SnapshotName: v.intersect([
      SnapshotNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of an application snapshot. You can retrieve this value using .',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeApplicationSnapshotRequest' }),
)

export type DescribeApplicationSnapshotRequest = v.InferOutput<
  typeof DescribeApplicationSnapshotRequestSchema
>

export const DescribeApplicationVersionResponseSchema = v.pipe(
  v.partial(v.object({ ApplicationVersionDetail: ApplicationDetailSchema })),
  v.metadata({ ref: 'DescribeApplicationVersionResponse' }),
)

export type DescribeApplicationVersionResponse = v.InferOutput<
  typeof DescribeApplicationVersionResponseSchema
>

export const DescribeApplicationVersionRequestSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the application for which you want to get the version description.',
        ),
      ),
    ]),
    ApplicationVersionId: v.intersect([
      ApplicationVersionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the application version for which you want to get the description.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeApplicationVersionRequest' }),
)

export type DescribeApplicationVersionRequest = v.InferOutput<
  typeof DescribeApplicationVersionRequestSchema
>

export const ParsedInputRecordFieldSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ParsedInputRecordField' }),
)

export type ParsedInputRecordField = v.InferOutput<typeof ParsedInputRecordFieldSchema>

export const ParsedInputRecordSchema = v.pipe(
  v.array(ParsedInputRecordFieldSchema),
  v.metadata({ ref: 'ParsedInputRecord' }),
)

export type ParsedInputRecord = v.InferOutput<typeof ParsedInputRecordSchema>

export const ParsedInputRecordsSchema = v.pipe(
  v.array(ParsedInputRecordSchema),
  v.metadata({ ref: 'ParsedInputRecords' }),
)

export type ParsedInputRecords = v.InferOutput<typeof ParsedInputRecordsSchema>

export const ProcessedInputRecordSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'ProcessedInputRecord' }),
)

export type ProcessedInputRecord = v.InferOutput<typeof ProcessedInputRecordSchema>

export const ProcessedInputRecordsSchema = v.pipe(
  v.array(ProcessedInputRecordSchema),
  v.metadata({ ref: 'ProcessedInputRecords' }),
)

export type ProcessedInputRecords = v.InferOutput<typeof ProcessedInputRecordsSchema>

export const RawInputRecordSchema = v.pipe(v.string(), v.metadata({ ref: 'RawInputRecord' }))

export type RawInputRecord = v.InferOutput<typeof RawInputRecordSchema>

export const RawInputRecordsSchema = v.pipe(
  v.array(RawInputRecordSchema),
  v.metadata({ ref: 'RawInputRecords' }),
)

export type RawInputRecords = v.InferOutput<typeof RawInputRecordsSchema>

export const DiscoverInputSchemaResponseSchema = v.pipe(
  v.partial(
    v.object({
      InputSchema: v.intersect([
        SourceSchemaSchema,
        v.pipe(
          v.any(),
          v.description(
            'The schema inferred from the streaming source. It identifies the format of the data in the streaming source and how each data element maps to corresponding columns in the in-application stream that you can create.',
          ),
        ),
      ]),
      ParsedInputRecords: v.intersect([
        ParsedInputRecordsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of elements, where each element corresponds to a row in a stream record (a stream record can have more than one row).',
          ),
        ),
      ]),
      ProcessedInputRecords: v.intersect([
        ProcessedInputRecordsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The stream data that was modified by the processor specified in the <code>InputProcessingConfiguration</code> parameter.',
          ),
        ),
      ]),
      RawInputRecords: v.intersect([
        RawInputRecordsSchema,
        v.pipe(v.any(), v.description('The raw stream data that was sampled to infer the schema.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DiscoverInputSchemaResponse' }),
)

export type DiscoverInputSchemaResponse = v.InferOutput<typeof DiscoverInputSchemaResponseSchema>

export const S3ConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      BucketARN: v.intersect([
        BucketARNSchema,
        v.pipe(v.any(), v.description('The ARN of the S3 bucket that contains the data.')),
      ]),
      FileKey: v.intersect([
        FileKeySchema,
        v.pipe(v.any(), v.description('The name of the object that contains the data.')),
      ]),
    }),
    v.description(
      'For a SQL-based Kinesis Data Analytics application, provides a description of an Amazon S3 data source, including the Amazon Resource Name (ARN) of the S3 bucket and the name of the Amazon S3 object that contains the data.',
    ),
  ),
  v.metadata({ ref: 'S3Configuration' }),
)

export type S3Configuration = v.InferOutput<typeof S3ConfigurationSchema>

export const DiscoverInputSchemaRequestSchema = v.pipe(
  v.object({
    ResourceARN: v.optional(
      v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the streaming source.')),
      ]),
    ),
    ServiceExecutionRole: v.intersect([
      RoleARNSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the role that is used to access the streaming source.'),
      ),
    ]),
    InputStartingPositionConfiguration: v.optional(
      v.intersect([
        InputStartingPositionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The point at which you want Kinesis Data Analytics to start reading records from the specified streaming source discovery purposes.',
          ),
        ),
      ]),
    ),
    S3Configuration: v.optional(
      v.intersect([
        S3ConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specify this parameter to discover a schema from data in an Amazon S3 object.',
          ),
        ),
      ]),
    ),
    InputProcessingConfiguration: v.optional(
      v.intersect([
        InputProcessingConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a>InputProcessingConfiguration</a> to use to preprocess the records before discovering the schema of the records.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DiscoverInputSchemaRequest' }),
)

export type DiscoverInputSchemaRequest = v.InferOutput<typeof DiscoverInputSchemaRequestSchema>

export const UnableToDetectSchemaExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnableToDetectSchemaException' }),
)

export type UnableToDetectSchemaException = v.InferOutput<
  typeof UnableToDetectSchemaExceptionSchema
>

export const ResourceProvisionedThroughputExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceProvisionedThroughputExceededException' }),
)

export type ResourceProvisionedThroughputExceededException = v.InferOutput<
  typeof ResourceProvisionedThroughputExceededExceptionSchema
>

export const ServiceUnavailableExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceUnavailableException' }),
)

export type ServiceUnavailableException = v.InferOutput<typeof ServiceUnavailableExceptionSchema>

export const SnapshotSummariesSchema = v.pipe(
  v.array(SnapshotDetailsSchema),
  v.metadata({ ref: 'SnapshotSummaries' }),
)

export type SnapshotSummaries = v.InferOutput<typeof SnapshotSummariesSchema>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListApplicationSnapshotsResponseSchema = v.pipe(
  v.partial(
    v.object({
      SnapshotSummaries: v.intersect([
        SnapshotSummariesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A collection of objects containing information about the application snapshots.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of results, or <code>null</code> if there are no additional results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListApplicationSnapshotsResponse' }),
)

export type ListApplicationSnapshotsResponse = v.InferOutput<
  typeof ListApplicationSnapshotsResponseSchema
>

export const ListSnapshotsInputLimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
  v.metadata({ ref: 'ListSnapshotsInputLimit' }),
)

export type ListSnapshotsInputLimit = v.InferOutput<typeof ListSnapshotsInputLimitSchema>

export const ListApplicationSnapshotsRequestSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(v.any(), v.description('The name of an existing application.')),
    ]),
    Limit: v.optional(
      v.intersect([
        ListSnapshotsInputLimitSchema,
        v.pipe(v.any(), v.description('The maximum number of application snapshots to list.')),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "Use this parameter if you receive a <code>NextToken</code> response in a previous request that indicates that there is more output available. Set it to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from. ",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListApplicationSnapshotsRequest' }),
)

export type ListApplicationSnapshotsRequest = v.InferOutput<
  typeof ListApplicationSnapshotsRequestSchema
>

export const ApplicationVersionSummarySchema = v.pipe(
  v.pipe(
    v.object({
      ApplicationVersionId: v.intersect([
        ApplicationVersionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the application version. Kinesis Data Analytics updates the <code>ApplicationVersionId</code> each time you update the application.',
          ),
        ),
      ]),
      ApplicationStatus: v.intersect([
        ApplicationStatusSchema,
        v.pipe(v.any(), v.description('The status of the application.')),
      ]),
    }),
    v.description('The summary of the application version.'),
  ),
  v.metadata({ ref: 'ApplicationVersionSummary' }),
)

export type ApplicationVersionSummary = v.InferOutput<typeof ApplicationVersionSummarySchema>

export const ApplicationVersionSummariesSchema = v.pipe(
  v.array(ApplicationVersionSummarySchema),
  v.metadata({ ref: 'ApplicationVersionSummaries' }),
)

export type ApplicationVersionSummaries = v.InferOutput<typeof ApplicationVersionSummariesSchema>

export const ListApplicationVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationVersionSummaries: v.intersect([
        ApplicationVersionSummariesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of the application versions and the associated configuration summaries. The list includes application versions that were rolled back.</p> <p>To get the complete description of a specific application version, invoke the <a>DescribeApplicationVersion</a> operation.</p>',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token for the next set of results, or <code>null</code> if there are no additional results. To retrieve the next set of items, pass this token into a subsequent invocation of this operation. For more information about pagination, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/pagination.html">Using the Amazon Command Line Interface\'s Pagination Options</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListApplicationVersionsResponse' }),
)

export type ListApplicationVersionsResponse = v.InferOutput<
  typeof ListApplicationVersionsResponseSchema
>

export const ListApplicationVersionsInputLimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
  v.metadata({ ref: 'ListApplicationVersionsInputLimit' }),
)

export type ListApplicationVersionsInputLimit = v.InferOutput<
  typeof ListApplicationVersionsInputLimitSchema
>

export const ListApplicationVersionsRequestSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the application for which you want to list all versions.'),
      ),
    ]),
    Limit: v.optional(
      v.intersect([
        ListApplicationVersionsInputLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of versions to list in this invocation of the operation.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If a previous invocation of this operation returned a pagination token, pass it into this value to retrieve the next set of results. For more information about pagination, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/pagination.html">Using the Amazon Command Line Interface\'s Pagination Options</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListApplicationVersionsRequest' }),
)

export type ListApplicationVersionsRequest = v.InferOutput<
  typeof ListApplicationVersionsRequestSchema
>

export const ApplicationSummarySchema = v.pipe(
  v.pipe(
    v.object({
      ApplicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(v.any(), v.description('The name of the application.')),
      ]),
      ApplicationARN: v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description('The ARN of the application.')),
      ]),
      ApplicationStatus: v.intersect([
        ApplicationStatusSchema,
        v.pipe(v.any(), v.description('The status of the application.')),
      ]),
      ApplicationVersionId: v.intersect([
        ApplicationVersionIdSchema,
        v.pipe(v.any(), v.description('Provides the current application version.')),
      ]),
      RuntimeEnvironment: v.intersect([
        RuntimeEnvironmentSchema,
        v.pipe(v.any(), v.description('The runtime environment for the application.')),
      ]),
      ApplicationMode: v.optional(
        v.intersect([
          ApplicationModeSchema,
          v.pipe(
            v.any(),
            v.description(
              'For a Kinesis Data Analytics for Apache Flink application, the mode is <code>STREAMING</code>. For a Kinesis Data Analytics Studio notebook, it is <code>INTERACTIVE</code>.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Provides application summary information, including the application Amazon Resource Name (ARN), name, and status.',
    ),
  ),
  v.metadata({ ref: 'ApplicationSummary' }),
)

export type ApplicationSummary = v.InferOutput<typeof ApplicationSummarySchema>

export const ApplicationSummariesSchema = v.pipe(
  v.array(ApplicationSummarySchema),
  v.metadata({ ref: 'ApplicationSummaries' }),
)

export type ApplicationSummaries = v.InferOutput<typeof ApplicationSummariesSchema>

export const ListApplicationsResponseSchema = v.pipe(
  v.object({
    ApplicationSummaries: v.intersect([
      ApplicationSummariesSchema,
      v.pipe(v.any(), v.description('A list of <code>ApplicationSummary</code> objects.')),
    ]),
    NextToken: v.optional(
      v.intersect([
        ApplicationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token for the next set of results, or <code>null</code> if there are no additional results. Pass this token into a subsequent command to retrieve the next set of items For more information about pagination, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/pagination.html">Using the Amazon Command Line Interface\'s Pagination Options</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListApplicationsResponse' }),
)

export type ListApplicationsResponse = v.InferOutput<typeof ListApplicationsResponseSchema>

export const ListApplicationsInputLimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
  v.metadata({ ref: 'ListApplicationsInputLimit' }),
)

export type ListApplicationsInputLimit = v.InferOutput<typeof ListApplicationsInputLimitSchema>

export const ListApplicationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      Limit: v.intersect([
        ListApplicationsInputLimitSchema,
        v.pipe(v.any(), v.description('The maximum number of applications to list.')),
      ]),
      NextToken: v.intersect([
        ApplicationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'If a previous command returned a pagination token, pass it into this value to retrieve the next set of results. For more information about pagination, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/pagination.html">Using the Amazon Command Line Interface\'s Pagination Options</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListApplicationsRequest' }),
)

export type ListApplicationsRequest = v.InferOutput<typeof ListApplicationsRequestSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('The key-value tags assigned to the application.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const KinesisAnalyticsARNSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'KinesisAnalyticsARN' }),
)

export type KinesisAnalyticsARN = v.InferOutput<typeof KinesisAnalyticsARNSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.object({
    ResourceARN: v.intersect([
      KinesisAnalyticsARNSchema,
      v.pipe(v.any(), v.description('The ARN of the application for which to retrieve tags.')),
    ]),
  }),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const RollbackApplicationResponseSchema = v.pipe(
  v.object({ ApplicationDetail: ApplicationDetailSchema }),
  v.metadata({ ref: 'RollbackApplicationResponse' }),
)

export type RollbackApplicationResponse = v.InferOutput<typeof RollbackApplicationResponseSchema>

export const RollbackApplicationRequestSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(v.any(), v.description('The name of the application.')),
    ]),
    CurrentApplicationVersionId: v.intersect([
      ApplicationVersionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The current application version ID. You can retrieve the application version ID using <a>DescribeApplication</a>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'RollbackApplicationRequest' }),
)

export type RollbackApplicationRequest = v.InferOutput<typeof RollbackApplicationRequestSchema>

export const StartApplicationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StartApplicationResponse' }),
)

export type StartApplicationResponse = v.InferOutput<typeof StartApplicationResponseSchema>

export const SqlRunConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      InputId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The input source ID. You can get this ID by calling the <a>DescribeApplication</a> operation. ',
          ),
        ),
      ]),
      InputStartingPositionConfiguration: v.intersect([
        InputStartingPositionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The point at which you want the application to start processing records from the streaming source. ',
          ),
        ),
      ]),
    }),
    v.description(
      'Describes the starting parameters for a SQL-based Kinesis Data Analytics application.',
    ),
  ),
  v.metadata({ ref: 'SqlRunConfiguration' }),
)

export type SqlRunConfiguration = v.InferOutput<typeof SqlRunConfigurationSchema>

export const SqlRunConfigurationsSchema = v.pipe(
  v.array(SqlRunConfigurationSchema),
  v.metadata({ ref: 'SqlRunConfigurations' }),
)

export type SqlRunConfigurations = v.InferOutput<typeof SqlRunConfigurationsSchema>

export const RunConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FlinkRunConfiguration: v.intersect([
          FlinkRunConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the starting parameters for a Flink-based Kinesis Data Analytics application.',
            ),
          ),
        ]),
        SqlRunConfigurations: v.intersect([
          SqlRunConfigurationsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the starting parameters for a SQL-based Kinesis Data Analytics application application.',
            ),
          ),
        ]),
        ApplicationRestoreConfiguration: v.intersect([
          ApplicationRestoreConfigurationSchema,
          v.pipe(
            v.any(),
            v.description('Describes the restore behavior of a restarting application.'),
          ),
        ]),
      }),
    ),
    v.description('Describes the starting parameters for an Kinesis Data Analytics application.'),
  ),
  v.metadata({ ref: 'RunConfiguration' }),
)

export type RunConfiguration = v.InferOutput<typeof RunConfigurationSchema>

export const StartApplicationRequestSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(v.any(), v.description('The name of the application.')),
    ]),
    RunConfiguration: v.optional(
      v.intersect([
        RunConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Identifies the run configuration (start parameters) of a Kinesis Data Analytics application.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartApplicationRequest' }),
)

export type StartApplicationRequest = v.InferOutput<typeof StartApplicationRequestSchema>

export const StopApplicationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StopApplicationResponse' }),
)

export type StopApplicationResponse = v.InferOutput<typeof StopApplicationResponseSchema>

export const StopApplicationRequestSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(v.any(), v.description('The name of the running application to stop.')),
    ]),
    Force: v.optional(
      v.intersect([
        BooleanObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Set to <code>true</code> to force the application to stop. If you set <code>Force</code> to <code>true</code>, Kinesis Data Analytics stops the application without taking a snapshot. </p> <note> <p>Force-stopping your application may lead to data loss or duplication. To prevent data loss or duplicate processing of data during application restarts, we recommend you to take frequent snapshots of your application.</p> </note> <p>You can only force stop a Flink-based Kinesis Data Analytics application. You can't force stop a SQL-based Kinesis Data Analytics application.</p> <p>The application must be in the <code>STARTING</code>, <code>UPDATING</code>, <code>STOPPING</code>, <code>AUTOSCALING</code>, or <code>RUNNING</code> status. </p>",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StopApplicationRequest' }),
)

export type StopApplicationRequest = v.InferOutput<typeof StopApplicationRequestSchema>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    ResourceARN: v.intersect([
      KinesisAnalyticsARNSchema,
      v.pipe(v.any(), v.description('The ARN of the application to assign the tags.')),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('The key-value tags to assign to the application.')),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeysSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(200)),
  v.metadata({ ref: 'TagKeys' }),
)

export type TagKeys = v.InferOutput<typeof TagKeysSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.object({
    ResourceARN: v.intersect([
      KinesisAnalyticsARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the Kinesis Data Analytics application from which to remove the tags.',
        ),
      ),
    ]),
    TagKeys: v.intersect([
      TagKeysSchema,
      v.pipe(
        v.any(),
        v.description('A list of keys of tags to remove from the specified application.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateApplicationResponseSchema = v.pipe(
  v.object({
    ApplicationDetail: v.intersect([
      ApplicationDetailSchema,
      v.pipe(v.any(), v.description('Describes application updates.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateApplicationResponse' }),
)

export type UpdateApplicationResponse = v.InferOutput<typeof UpdateApplicationResponseSchema>

export const InputLambdaProcessorUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceARNUpdate: v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the new Amazon Lambda function that is used to preprocess the records in the stream.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: Amazon Lambda</a> </p> </note>',
          ),
        ),
      ]),
    }),
    v.description(
      'For a SQL-based Kinesis Data Analytics application, represents an update to the <a>InputLambdaProcessor</a> that is used to preprocess the records in the stream.',
    ),
  ),
  v.metadata({ ref: 'InputLambdaProcessorUpdate' }),
)

export type InputLambdaProcessorUpdate = v.InferOutput<typeof InputLambdaProcessorUpdateSchema>

export const InputProcessingConfigurationUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      InputLambdaProcessorUpdate: v.intersect([
        InputLambdaProcessorUpdateSchema,
        v.pipe(
          v.any(),
          v.description('Provides update information for an <a>InputLambdaProcessor</a>.'),
        ),
      ]),
    }),
    v.description(
      'For a SQL-based Kinesis Data Analytics application, describes updates to an <a>InputProcessingConfiguration</a>.',
    ),
  ),
  v.metadata({ ref: 'InputProcessingConfigurationUpdate' }),
)

export type InputProcessingConfigurationUpdate = v.InferOutput<
  typeof InputProcessingConfigurationUpdateSchema
>

export const KinesisStreamsInputUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceARNUpdate: v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the input Kinesis data stream to read.'),
        ),
      ]),
    }),
    v.description(
      'When you update the input configuration for a SQL-based Kinesis Data Analytics application, provides information about a Kinesis stream as the streaming source.',
    ),
  ),
  v.metadata({ ref: 'KinesisStreamsInputUpdate' }),
)

export type KinesisStreamsInputUpdate = v.InferOutput<typeof KinesisStreamsInputUpdateSchema>

export const KinesisFirehoseInputUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceARNUpdate: v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the input delivery stream to read.'),
        ),
      ]),
    }),
    v.description(
      'For a SQL-based Kinesis Data Analytics application, when updating application input configuration, provides information about a Kinesis Data Firehose delivery stream as the streaming source.',
    ),
  ),
  v.metadata({ ref: 'KinesisFirehoseInputUpdate' }),
)

export type KinesisFirehoseInputUpdate = v.InferOutput<typeof KinesisFirehoseInputUpdateSchema>

export const InputSchemaUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RecordFormatUpdate: v.intersect([
          RecordFormatSchema,
          v.pipe(
            v.any(),
            v.description('Specifies the format of the records on the streaming source.'),
          ),
        ]),
        RecordEncodingUpdate: v.intersect([
          RecordEncodingSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the encoding of the records in the streaming source; for example, UTF-8.',
            ),
          ),
        ]),
        RecordColumnUpdates: v.intersect([
          RecordColumnsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>RecordColumn</code> objects. Each object describes the mapping of the streaming source element to the corresponding column in the in-application stream.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "Describes updates for an SQL-based Kinesis Data Analytics application's input schema.",
    ),
  ),
  v.metadata({ ref: 'InputSchemaUpdate' }),
)

export type InputSchemaUpdate = v.InferOutput<typeof InputSchemaUpdateSchema>

export const InputParallelismUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      CountUpdate: v.intersect([
        InputParallelismCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of in-application streams to create for the specified streaming source.',
          ),
        ),
      ]),
    }),
    v.description(
      'For a SQL-based Kinesis Data Analytics application, provides updates to the parallelism count.',
    ),
  ),
  v.metadata({ ref: 'InputParallelismUpdate' }),
)

export type InputParallelismUpdate = v.InferOutput<typeof InputParallelismUpdateSchema>

export const InputUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      InputId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The input ID of the application input to be updated.')),
      ]),
      NamePrefixUpdate: v.optional(
        v.intersect([
          InAppStreamNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name prefix for in-application streams that Kinesis Data Analytics creates for the specific streaming source.',
            ),
          ),
        ]),
      ),
      InputProcessingConfigurationUpdate: v.optional(
        v.intersect([
          InputProcessingConfigurationUpdateSchema,
          v.pipe(
            v.any(),
            v.description('Describes updates to an <a>InputProcessingConfiguration</a>.'),
          ),
        ]),
      ),
      KinesisStreamsInputUpdate: v.optional(
        v.intersect([
          KinesisStreamsInputUpdateSchema,
          v.pipe(
            v.any(),
            v.description(
              'If a Kinesis data stream is the streaming source to be updated, provides an updated stream Amazon Resource Name (ARN).',
            ),
          ),
        ]),
      ),
      KinesisFirehoseInputUpdate: v.optional(
        v.intersect([
          KinesisFirehoseInputUpdateSchema,
          v.pipe(
            v.any(),
            v.description(
              'If a Kinesis Data Firehose delivery stream is the streaming source to be updated, provides an updated stream ARN.',
            ),
          ),
        ]),
      ),
      InputSchemaUpdate: v.optional(
        v.intersect([
          InputSchemaUpdateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the data format on the streaming source, and how record elements on the streaming source map to columns of the in-application stream that is created.',
            ),
          ),
        ]),
      ),
      InputParallelismUpdate: v.optional(
        v.intersect([
          InputParallelismUpdateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the parallelism updates (the number of in-application streams Kinesis Data Analytics creates for the specific streaming source).',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'For a SQL-based Kinesis Data Analytics application, describes updates to a specific input configuration (identified by the <code>InputId</code> of an application). ',
    ),
  ),
  v.metadata({ ref: 'InputUpdate' }),
)

export type InputUpdate = v.InferOutput<typeof InputUpdateSchema>

export const InputUpdatesSchema = v.pipe(
  v.array(InputUpdateSchema),
  v.metadata({ ref: 'InputUpdates' }),
)

export type InputUpdates = v.InferOutput<typeof InputUpdatesSchema>

export const KinesisStreamsOutputUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceARNUpdate: v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Kinesis data stream where you want to write the output.',
          ),
        ),
      ]),
    }),
    v.description(
      "When you update a SQL-based Kinesis Data Analytics application's output configuration using the <a>UpdateApplication</a> operation, provides information about a Kinesis data stream that is configured as the destination.",
    ),
  ),
  v.metadata({ ref: 'KinesisStreamsOutputUpdate' }),
)

export type KinesisStreamsOutputUpdate = v.InferOutput<typeof KinesisStreamsOutputUpdateSchema>

export const KinesisFirehoseOutputUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceARNUpdate: v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the delivery stream to write to. '),
        ),
      ]),
    }),
    v.description(
      'For a SQL-based Kinesis Data Analytics application, when updating an output configuration using the <a>UpdateApplication</a> operation, provides information about a Kinesis Data Firehose delivery stream that is configured as the destination.',
    ),
  ),
  v.metadata({ ref: 'KinesisFirehoseOutputUpdate' }),
)

export type KinesisFirehoseOutputUpdate = v.InferOutput<typeof KinesisFirehoseOutputUpdateSchema>

export const LambdaOutputUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceARNUpdate: v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the destination Amazon Lambda function.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: Amazon Lambda</a> </p> </note>',
          ),
        ),
      ]),
    }),
    v.description(
      "When you update an SQL-based Kinesis Data Analytics application's output configuration using the <a>UpdateApplication</a> operation, provides information about an Amazon Lambda function that is configured as the destination.",
    ),
  ),
  v.metadata({ ref: 'LambdaOutputUpdate' }),
)

export type LambdaOutputUpdate = v.InferOutput<typeof LambdaOutputUpdateSchema>

export const OutputUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      OutputId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description('Identifies the specific output configuration that you want to update.'),
        ),
      ]),
      NameUpdate: v.optional(
        v.intersect([
          InAppStreamNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'If you want to specify a different in-application stream for this output configuration, use this field to specify the new in-application stream name.',
            ),
          ),
        ]),
      ),
      KinesisStreamsOutputUpdate: v.optional(
        v.intersect([
          KinesisStreamsOutputUpdateSchema,
          v.pipe(
            v.any(),
            v.description('Describes a Kinesis data stream as the destination for the output.'),
          ),
        ]),
      ),
      KinesisFirehoseOutputUpdate: v.optional(
        v.intersect([
          KinesisFirehoseOutputUpdateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes a Kinesis Data Firehose delivery stream as the destination for the output.',
            ),
          ),
        ]),
      ),
      LambdaOutputUpdate: v.optional(
        v.intersect([
          LambdaOutputUpdateSchema,
          v.pipe(
            v.any(),
            v.description('Describes an Amazon Lambda function as the destination for the output.'),
          ),
        ]),
      ),
      DestinationSchemaUpdate: v.optional(
        v.intersect([
          DestinationSchemaSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the data format when records are written to the destination. ',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      ' For a SQL-based Kinesis Data Analytics application, describes updates to the output configuration identified by the <code>OutputId</code>. ',
    ),
  ),
  v.metadata({ ref: 'OutputUpdate' }),
)

export type OutputUpdate = v.InferOutput<typeof OutputUpdateSchema>

export const OutputUpdatesSchema = v.pipe(
  v.array(OutputUpdateSchema),
  v.metadata({ ref: 'OutputUpdates' }),
)

export type OutputUpdates = v.InferOutput<typeof OutputUpdatesSchema>

export const S3ReferenceDataSourceUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BucketARNUpdate: v.intersect([
          BucketARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the S3 bucket.')),
        ]),
        FileKeyUpdate: v.intersect([
          FileKeySchema,
          v.pipe(v.any(), v.description('The object key name.')),
        ]),
      }),
    ),
    v.description(
      'For a SQL-based Kinesis Data Analytics application, describes the Amazon S3 bucket name and object key name for an in-application reference table. ',
    ),
  ),
  v.metadata({ ref: 'S3ReferenceDataSourceUpdate' }),
)

export type S3ReferenceDataSourceUpdate = v.InferOutput<typeof S3ReferenceDataSourceUpdateSchema>

export const ReferenceDataSourceUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      ReferenceId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the reference data source that is being updated. You can use the <a>DescribeApplication</a> operation to get this value.',
          ),
        ),
      ]),
      TableNameUpdate: v.optional(
        v.intersect([
          InAppTableNameSchema,
          v.pipe(
            v.any(),
            v.description('The in-application table name that is created by this update.'),
          ),
        ]),
      ),
      S3ReferenceDataSourceUpdate: v.optional(
        v.intersect([
          S3ReferenceDataSourceUpdateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the S3 bucket name, object key name, and IAM role that Kinesis Data Analytics can assume to read the Amazon S3 object on your behalf and populate the in-application reference table.',
            ),
          ),
        ]),
      ),
      ReferenceSchemaUpdate: v.optional(
        v.intersect([
          SourceSchemaSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the format of the data in the streaming source, and how each data element maps to corresponding columns created in the in-application stream. ',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'When you update a reference data source configuration for a SQL-based Kinesis Data Analytics application, this object provides all the updated values (such as the source bucket name and object key name), the in-application table name that is created, and updated mapping information that maps the data in the Amazon S3 object to the in-application reference table that is created.',
    ),
  ),
  v.metadata({ ref: 'ReferenceDataSourceUpdate' }),
)

export type ReferenceDataSourceUpdate = v.InferOutput<typeof ReferenceDataSourceUpdateSchema>

export const ReferenceDataSourceUpdatesSchema = v.pipe(
  v.array(ReferenceDataSourceUpdateSchema),
  v.metadata({ ref: 'ReferenceDataSourceUpdates' }),
)

export type ReferenceDataSourceUpdates = v.InferOutput<typeof ReferenceDataSourceUpdatesSchema>

export const SqlApplicationConfigurationUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        InputUpdates: v.intersect([
          InputUpdatesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The array of <a>InputUpdate</a> objects describing the new input streams used by the application.',
            ),
          ),
        ]),
        OutputUpdates: v.intersect([
          OutputUpdatesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The array of <a>OutputUpdate</a> objects describing the new destination streams used by the application.',
            ),
          ),
        ]),
        ReferenceDataSourceUpdates: v.intersect([
          ReferenceDataSourceUpdatesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The array of <a>ReferenceDataSourceUpdate</a> objects describing the new reference data sources used by the application.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes updates to the input streams, destination streams, and reference data sources for a SQL-based Kinesis Data Analytics application.',
    ),
  ),
  v.metadata({ ref: 'SqlApplicationConfigurationUpdate' }),
)

export type SqlApplicationConfigurationUpdate = v.InferOutput<
  typeof SqlApplicationConfigurationUpdateSchema
>

export const S3ContentLocationUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BucketARNUpdate: v.intersect([
          BucketARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'The new Amazon Resource Name (ARN) for the S3 bucket containing the application code.',
            ),
          ),
        ]),
        FileKeyUpdate: v.intersect([
          FileKeySchema,
          v.pipe(
            v.any(),
            v.description('The new file key for the object containing the application code.'),
          ),
        ]),
        ObjectVersionUpdate: v.intersect([
          ObjectVersionSchema,
          v.pipe(
            v.any(),
            v.description('The new version of the object containing the application code.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes an update for the Amazon S3 code content location for an application.',
    ),
  ),
  v.metadata({ ref: 'S3ContentLocationUpdate' }),
)

export type S3ContentLocationUpdate = v.InferOutput<typeof S3ContentLocationUpdateSchema>

export const CodeContentUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TextContentUpdate: v.intersect([
          TextContentSchema,
          v.pipe(
            v.any(),
            v.description('Describes an update to the text code for an application.'),
          ),
        ]),
        ZipFileContentUpdate: v.intersect([
          ZipFileContentSchema,
          v.pipe(
            v.any(),
            v.description('Describes an update to the zipped code for an application.'),
          ),
        ]),
        S3ContentLocationUpdate: v.intersect([
          S3ContentLocationUpdateSchema,
          v.pipe(
            v.any(),
            v.description('Describes an update to the location of code for an application.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes an update to the code of an application. Not supported for Apache Zeppelin.',
    ),
  ),
  v.metadata({ ref: 'CodeContentUpdate' }),
)

export type CodeContentUpdate = v.InferOutput<typeof CodeContentUpdateSchema>

export const ApplicationCodeConfigurationUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CodeContentTypeUpdate: v.intersect([
          CodeContentTypeSchema,
          v.pipe(v.any(), v.description('Describes updates to the code content type.')),
        ]),
        CodeContentUpdate: v.intersect([
          CodeContentUpdateSchema,
          v.pipe(
            v.any(),
            v.description('Describes updates to the code content of an application.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes code configuration updates for an application. This is supported for a Flink-based Kinesis Data Analytics application or a SQL-based Kinesis Data Analytics application.',
    ),
  ),
  v.metadata({ ref: 'ApplicationCodeConfigurationUpdate' }),
)

export type ApplicationCodeConfigurationUpdate = v.InferOutput<
  typeof ApplicationCodeConfigurationUpdateSchema
>

export const CheckpointConfigurationUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConfigurationTypeUpdate: v.intersect([
          ConfigurationTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Describes updates to whether the application uses the default checkpointing behavior of Kinesis Data Analytics. You must set this property to <code>CUSTOM</code> in order to set the <code>CheckpointingEnabled</code>, <code>CheckpointInterval</code>, or <code>MinPauseBetweenCheckpoints</code> parameters. </p> <note> <p>If this value is set to <code>DEFAULT</code>, the application will use the following values, even if they are set to other values using APIs or application code:</p> <ul> <li> <p> <b>CheckpointingEnabled:</b> true</p> </li> <li> <p> <b>CheckpointInterval:</b> 60000</p> </li> <li> <p> <b>MinPauseBetweenCheckpoints:</b> 5000</p> </li> </ul> </note>',
            ),
          ),
        ]),
        CheckpointingEnabledUpdate: v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Describes updates to whether checkpointing is enabled for an application.</p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>CheckpointingEnabled</code> value of <code>true</code>, even if this value is set to another value using this API or in application code.</p> </note>',
            ),
          ),
        ]),
        CheckpointIntervalUpdate: v.intersect([
          CheckpointIntervalSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Describes updates to the interval in milliseconds between checkpoint operations.</p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>CheckpointInterval</code> value of 60000, even if this value is set to another value using this API or in application code.</p> </note>',
            ),
          ),
        ]),
        MinPauseBetweenCheckpointsUpdate: v.intersect([
          MinPauseBetweenCheckpointsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Describes updates to the minimum time in milliseconds after a checkpoint operation completes that a new checkpoint operation can start.</p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>MinPauseBetweenCheckpoints</code> value of 5000, even if this value is set using this API or in application code.</p> </note>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes updates to the checkpointing parameters for a Flink-based Kinesis Data Analytics application.',
    ),
  ),
  v.metadata({ ref: 'CheckpointConfigurationUpdate' }),
)

export type CheckpointConfigurationUpdate = v.InferOutput<
  typeof CheckpointConfigurationUpdateSchema
>

export const MonitoringConfigurationUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConfigurationTypeUpdate: v.intersect([
          ConfigurationTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes updates to whether to use the default CloudWatch logging configuration for an application. You must set this property to <code>CUSTOM</code> in order to set the <code>LogLevel</code> or <code>MetricsLevel</code> parameters.',
            ),
          ),
        ]),
        MetricsLevelUpdate: v.intersect([
          MetricsLevelSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes updates to the granularity of the CloudWatch Logs for an application. The <code>Parallelism</code> level is not recommended for applications with a Parallelism over 64 due to excessive costs.',
            ),
          ),
        ]),
        LogLevelUpdate: v.intersect([
          LogLevelSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes updates to the verbosity of the CloudWatch Logs for an application.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes updates to configuration parameters for Amazon CloudWatch logging for an application.',
    ),
  ),
  v.metadata({ ref: 'MonitoringConfigurationUpdate' }),
)

export type MonitoringConfigurationUpdate = v.InferOutput<
  typeof MonitoringConfigurationUpdateSchema
>

export const ParallelismConfigurationUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConfigurationTypeUpdate: v.intersect([
          ConfigurationTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              "Describes updates to whether the application uses the default parallelism for the Kinesis Data Analytics service, or if a custom parallelism is used. You must set this property to <code>CUSTOM</code> in order to change your application's <code>AutoScalingEnabled</code>, <code>Parallelism</code>, or <code>ParallelismPerKPU</code> properties.",
            ),
          ),
        ]),
        ParallelismUpdate: v.intersect([
          ParallelismSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes updates to the initial number of parallel tasks an application can perform. If <code>AutoScalingEnabled</code> is set to True, then Kinesis Data Analytics can increase the <code>CurrentParallelism</code> value in response to application load. The service can increase <code>CurrentParallelism</code> up to the maximum parallelism, which is <code>ParalellismPerKPU</code> times the maximum KPUs for the application. The maximum KPUs for an application is 32 by default, and can be increased by requesting a limit increase. If application load is reduced, the service will reduce <code>CurrentParallelism</code> down to the <code>Parallelism</code> setting.',
            ),
          ),
        ]),
        ParallelismPerKPUUpdate: v.intersect([
          ParallelismPerKPUSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes updates to the number of parallel tasks an application can perform per Kinesis Processing Unit (KPU) used by the application.',
            ),
          ),
        ]),
        AutoScalingEnabledUpdate: v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes updates to whether the Kinesis Data Analytics service can increase the parallelism of a Flink-based Kinesis Data Analytics application in response to increased throughput.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes updates to parameters for how an application executes multiple tasks simultaneously.',
    ),
  ),
  v.metadata({ ref: 'ParallelismConfigurationUpdate' }),
)

export type ParallelismConfigurationUpdate = v.InferOutput<
  typeof ParallelismConfigurationUpdateSchema
>

export const FlinkApplicationConfigurationUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CheckpointConfigurationUpdate: v.intersect([
          CheckpointConfigurationUpdateSchema,
          v.pipe(
            v.any(),
            v.description(
              "Describes updates to an application's checkpointing configuration. Checkpointing is the process of persisting application state for fault tolerance.",
            ),
          ),
        ]),
        MonitoringConfigurationUpdate: v.intersect([
          MonitoringConfigurationUpdateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes updates to the configuration parameters for Amazon CloudWatch logging for an application.',
            ),
          ),
        ]),
        ParallelismConfigurationUpdate: v.intersect([
          ParallelismConfigurationUpdateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes updates to the parameters for how an application executes multiple tasks simultaneously.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes updates to the configuration parameters for a Flink-based Kinesis Data Analytics application.',
    ),
  ),
  v.metadata({ ref: 'FlinkApplicationConfigurationUpdate' }),
)

export type FlinkApplicationConfigurationUpdate = v.InferOutput<
  typeof FlinkApplicationConfigurationUpdateSchema
>

export const EnvironmentPropertyUpdatesSchema = v.pipe(
  v.pipe(
    v.object({
      PropertyGroups: v.intersect([
        PropertyGroupsSchema,
        v.pipe(v.any(), v.description('Describes updates to the execution property groups.')),
      ]),
    }),
    v.description(
      'Describes updates to the execution property groups for a Flink-based Kinesis Data Analytics application or a Studio notebook.',
    ),
  ),
  v.metadata({ ref: 'EnvironmentPropertyUpdates' }),
)

export type EnvironmentPropertyUpdates = v.InferOutput<typeof EnvironmentPropertyUpdatesSchema>

export const ApplicationSnapshotConfigurationUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      SnapshotsEnabledUpdate: v.intersect([
        BooleanObjectSchema,
        v.pipe(
          v.any(),
          v.description('Describes updates to whether snapshots are enabled for an application.'),
        ),
      ]),
    }),
    v.description(
      'Describes updates to whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
    ),
  ),
  v.metadata({ ref: 'ApplicationSnapshotConfigurationUpdate' }),
)

export type ApplicationSnapshotConfigurationUpdate = v.InferOutput<
  typeof ApplicationSnapshotConfigurationUpdateSchema
>

export const VpcConfigurationUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      VpcConfigurationId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('Describes an update to the ID of the VPC configuration.')),
      ]),
      SubnetIdUpdates: v.optional(
        v.intersect([
          SubnetIdsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes updates to the array of <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_Subnet.html">Subnet</a> IDs used by the VPC configuration.',
            ),
          ),
        ]),
      ),
      SecurityGroupIdUpdates: v.optional(
        v.intersect([
          SecurityGroupIdsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes updates to the array of <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_SecurityGroup.html">SecurityGroup</a> IDs used by the VPC configuration.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Describes updates to the VPC configuration used by the application.'),
  ),
  v.metadata({ ref: 'VpcConfigurationUpdate' }),
)

export type VpcConfigurationUpdate = v.InferOutput<typeof VpcConfigurationUpdateSchema>

export const VpcConfigurationUpdatesSchema = v.pipe(
  v.array(VpcConfigurationUpdateSchema),
  v.metadata({ ref: 'VpcConfigurationUpdates' }),
)

export type VpcConfigurationUpdates = v.InferOutput<typeof VpcConfigurationUpdatesSchema>

export const ZeppelinMonitoringConfigurationUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      LogLevelUpdate: v.intersect([
        LogLevelSchema,
        v.pipe(
          v.any(),
          v.description(
            'Updates to the logging level for Apache Zeppelin within a Kinesis Data Analytics Studio notebook.',
          ),
        ),
      ]),
    }),
    v.description(
      'Updates to the monitoring configuration for Apache Zeppelin within a Kinesis Data Analytics Studio notebook.',
    ),
  ),
  v.metadata({ ref: 'ZeppelinMonitoringConfigurationUpdate' }),
)

export type ZeppelinMonitoringConfigurationUpdate = v.InferOutput<
  typeof ZeppelinMonitoringConfigurationUpdateSchema
>

export const GlueDataCatalogConfigurationUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      DatabaseARNUpdate: v.intersect([
        DatabaseARNSchema,
        v.pipe(v.any(), v.description('The updated Amazon Resource Name (ARN) of the database.')),
      ]),
    }),
    v.description(
      'Updates to the configuration of the Glue Data Catalog that you use for SQL queries that you write in a Kinesis Data Analytics Studio notebook.',
    ),
  ),
  v.metadata({ ref: 'GlueDataCatalogConfigurationUpdate' }),
)

export type GlueDataCatalogConfigurationUpdate = v.InferOutput<
  typeof GlueDataCatalogConfigurationUpdateSchema
>

export const CatalogConfigurationUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      GlueDataCatalogConfigurationUpdate: v.intersect([
        GlueDataCatalogConfigurationUpdateSchema,
        v.pipe(
          v.any(),
          v.description(
            'Updates to the configuration parameters for the default Amazon Glue database. You use this database for SQL queries that you write in a Kinesis Data Analytics Studio notebook.',
          ),
        ),
      ]),
    }),
    v.description(
      'Updates to the configuration parameters for the default Amazon Glue database. You use this database for SQL queries that you write in a Kinesis Data Analytics Studio notebook.',
    ),
  ),
  v.metadata({ ref: 'CatalogConfigurationUpdate' }),
)

export type CatalogConfigurationUpdate = v.InferOutput<typeof CatalogConfigurationUpdateSchema>

export const S3ContentBaseLocationUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BucketARNUpdate: v.intersect([
          BucketARNSchema,
          v.pipe(
            v.any(),
            v.description('The updated Amazon Resource Name (ARN) of the S3 bucket.'),
          ),
        ]),
        BasePathUpdate: v.intersect([
          BasePathSchema,
          v.pipe(v.any(), v.description('The updated S3 bucket path.')),
        ]),
      }),
    ),
    v.description(
      'The information required to update the S3 base location that holds the application.',
    ),
  ),
  v.metadata({ ref: 'S3ContentBaseLocationUpdate' }),
)

export type S3ContentBaseLocationUpdate = v.InferOutput<typeof S3ContentBaseLocationUpdateSchema>

export const DeployAsApplicationConfigurationUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        S3ContentLocationUpdate: v.intersect([
          S3ContentBaseLocationUpdateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Updates to the location that holds the data required to specify an Amazon Data Analytics application.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Updates to the configuration information required to deploy an Amazon Data Analytics Studio notebook as an application with durable state.',
    ),
  ),
  v.metadata({ ref: 'DeployAsApplicationConfigurationUpdate' }),
)

export type DeployAsApplicationConfigurationUpdate = v.InferOutput<
  typeof DeployAsApplicationConfigurationUpdateSchema
>

export const ZeppelinApplicationConfigurationUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MonitoringConfigurationUpdate: v.intersect([
          ZeppelinMonitoringConfigurationUpdateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Updates to the monitoring configuration of a Kinesis Data Analytics Studio notebook.',
            ),
          ),
        ]),
        CatalogConfigurationUpdate: v.intersect([
          CatalogConfigurationUpdateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Updates to the configuration of the Amazon Glue Data Catalog that is associated with the Kinesis Data Analytics Studio notebook.',
            ),
          ),
        ]),
        DeployAsApplicationConfigurationUpdate: DeployAsApplicationConfigurationUpdateSchema,
        CustomArtifactsConfigurationUpdate: v.intersect([
          CustomArtifactsConfigurationListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Updates to the customer artifacts. Custom artifacts are dependency JAR files and user-defined functions (UDF).',
            ),
          ),
        ]),
      }),
    ),
    v.description('Updates to the configuration of Kinesis Data Analytics Studio notebook.'),
  ),
  v.metadata({ ref: 'ZeppelinApplicationConfigurationUpdate' }),
)

export type ZeppelinApplicationConfigurationUpdate = v.InferOutput<
  typeof ZeppelinApplicationConfigurationUpdateSchema
>

export const ApplicationConfigurationUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SqlApplicationConfigurationUpdate: v.intersect([
          SqlApplicationConfigurationUpdateSchema,
          v.pipe(
            v.any(),
            v.description(
              "Describes updates to a SQL-based Kinesis Data Analytics application's configuration.",
            ),
          ),
        ]),
        ApplicationCodeConfigurationUpdate: v.intersect([
          ApplicationCodeConfigurationUpdateSchema,
          v.pipe(
            v.any(),
            v.description("Describes updates to an application's code configuration."),
          ),
        ]),
        FlinkApplicationConfigurationUpdate: v.intersect([
          FlinkApplicationConfigurationUpdateSchema,
          v.pipe(
            v.any(),
            v.description(
              "Describes updates to a Flink-based Kinesis Data Analytics application's configuration.",
            ),
          ),
        ]),
        EnvironmentPropertyUpdates: v.intersect([
          EnvironmentPropertyUpdatesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes updates to the environment properties for a Flink-based Kinesis Data Analytics application.',
            ),
          ),
        ]),
        ApplicationSnapshotConfigurationUpdate: v.intersect([
          ApplicationSnapshotConfigurationUpdateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
            ),
          ),
        ]),
        VpcConfigurationUpdates: v.intersect([
          VpcConfigurationUpdatesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Updates to the array of descriptions of VPC configurations available to the application.',
            ),
          ),
        ]),
        ZeppelinApplicationConfigurationUpdate: v.intersect([
          ZeppelinApplicationConfigurationUpdateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Updates to the configuration of a Kinesis Data Analytics Studio notebook.',
            ),
          ),
        ]),
      }),
    ),
    v.description("Describes updates to an application's configuration."),
  ),
  v.metadata({ ref: 'ApplicationConfigurationUpdate' }),
)

export type ApplicationConfigurationUpdate = v.InferOutput<
  typeof ApplicationConfigurationUpdateSchema
>

export const RunConfigurationUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FlinkRunConfiguration: v.intersect([
          FlinkRunConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the starting parameters for a Flink-based Kinesis Data Analytics application.',
            ),
          ),
        ]),
        ApplicationRestoreConfiguration: v.intersect([
          ApplicationRestoreConfigurationSchema,
          v.pipe(
            v.any(),
            v.description('Describes updates to the restore behavior of a restarting application.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes the updates to the starting parameters for a Kinesis Data Analytics application.',
    ),
  ),
  v.metadata({ ref: 'RunConfigurationUpdate' }),
)

export type RunConfigurationUpdate = v.InferOutput<typeof RunConfigurationUpdateSchema>

export const CloudWatchLoggingOptionUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      CloudWatchLoggingOptionId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('The ID of the CloudWatch logging option to update')),
      ]),
      LogStreamARNUpdate: v.optional(
        v.intersect([
          LogStreamARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the CloudWatch log to receive application messages.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Describes the Amazon CloudWatch logging option updates.'),
  ),
  v.metadata({ ref: 'CloudWatchLoggingOptionUpdate' }),
)

export type CloudWatchLoggingOptionUpdate = v.InferOutput<
  typeof CloudWatchLoggingOptionUpdateSchema
>

export const CloudWatchLoggingOptionUpdatesSchema = v.pipe(
  v.array(CloudWatchLoggingOptionUpdateSchema),
  v.metadata({ ref: 'CloudWatchLoggingOptionUpdates' }),
)

export type CloudWatchLoggingOptionUpdates = v.InferOutput<
  typeof CloudWatchLoggingOptionUpdatesSchema
>

export const UpdateApplicationRequestSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(v.any(), v.description('The name of the application to update.')),
    ]),
    CurrentApplicationVersionId: v.optional(
      v.intersect([
        ApplicationVersionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current application version ID. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>.You can retrieve the application version ID using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.',
          ),
        ),
      ]),
    ),
    ApplicationConfigurationUpdate: v.optional(
      v.intersect([
        ApplicationConfigurationUpdateSchema,
        v.pipe(v.any(), v.description('Describes application configuration updates.')),
      ]),
    ),
    ServiceExecutionRoleUpdate: v.optional(
      v.intersect([
        RoleARNSchema,
        v.pipe(v.any(), v.description('Describes updates to the service execution role.')),
      ]),
    ),
    RunConfigurationUpdate: v.optional(
      v.intersect([
        RunConfigurationUpdateSchema,
        v.pipe(
          v.any(),
          v.description("Describes updates to the application's starting parameters."),
        ),
      ]),
    ),
    CloudWatchLoggingOptionUpdates: v.optional(
      v.intersect([
        CloudWatchLoggingOptionUpdatesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes application Amazon CloudWatch logging option updates. You can only update existing CloudWatch logging options with this action. To add a new CloudWatch logging option, use <a>AddApplicationCloudWatchLoggingOption</a>.',
          ),
        ),
      ]),
    ),
    ConditionalToken: v.optional(
      v.intersect([
        ConditionalTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            "A value you use to implement strong concurrency for application updates. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You get the application's current <code>ConditionalToken</code> using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateApplicationRequest' }),
)

export type UpdateApplicationRequest = v.InferOutput<typeof UpdateApplicationRequestSchema>

export const UpdateApplicationMaintenanceConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      ApplicationARN: v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the application.')),
      ]),
      ApplicationMaintenanceConfigurationDescription: v.intersect([
        ApplicationMaintenanceConfigurationDescriptionSchema,
        v.pipe(
          v.any(),
          v.description('The application maintenance configuration description after the update.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateApplicationMaintenanceConfigurationResponse' }),
)

export type UpdateApplicationMaintenanceConfigurationResponse = v.InferOutput<
  typeof UpdateApplicationMaintenanceConfigurationResponseSchema
>

export const ApplicationMaintenanceConfigurationUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      ApplicationMaintenanceWindowStartTimeUpdate: v.intersect([
        ApplicationMaintenanceWindowStartTimeSchema,
        v.pipe(v.any(), v.description('The updated start time for the maintenance window.')),
      ]),
    }),
    v.description('Describes the updated maintenance configuration for the application.'),
  ),
  v.metadata({ ref: 'ApplicationMaintenanceConfigurationUpdate' }),
)

export type ApplicationMaintenanceConfigurationUpdate = v.InferOutput<
  typeof ApplicationMaintenanceConfigurationUpdateSchema
>

export const UpdateApplicationMaintenanceConfigurationRequestSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the application for which you want to update the maintenance configuration.',
        ),
      ),
    ]),
    ApplicationMaintenanceConfigurationUpdate: v.intersect([
      ApplicationMaintenanceConfigurationUpdateSchema,
      v.pipe(v.any(), v.description('Describes the application maintenance configuration update.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateApplicationMaintenanceConfigurationRequest' }),
)

export type UpdateApplicationMaintenanceConfigurationRequest = v.InferOutput<
  typeof UpdateApplicationMaintenanceConfigurationRequestSchema
>

export const PropertyKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'PropertyKey' }),
)

export type PropertyKey = v.InferOutput<typeof PropertyKeySchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
