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

export const ResourceARNSchema = Type.String({
  ref: 'ResourceARN',
  pattern: 'arn:.*',
  minLength: 1,
  maxLength: 2048,
})

export type ResourceARN = Static<typeof ResourceARNSchema>

export const ApplicationVersionIdSchema = Type.Integer({
  ref: 'ApplicationVersionId',
  minimum: 1,
  maximum: 999999999,
})

export type ApplicationVersionId = Static<typeof ApplicationVersionIdSchema>

export const IdSchema = Type.String({
  ref: 'Id',
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 50,
})

export type Id = Static<typeof IdSchema>

export const LogStreamARNSchema = Type.String({
  ref: 'LogStreamARN',
  pattern: 'arn:.*',
  minLength: 1,
  maxLength: 2048,
})

export type LogStreamARN = Static<typeof LogStreamARNSchema>

export const RoleARNSchema = Type.String({
  ref: 'RoleARN',
  pattern: 'arn:.*',
  minLength: 1,
  maxLength: 2048,
})

export type RoleARN = Static<typeof RoleARNSchema>

export const CloudWatchLoggingOptionDescriptionSchema = Type.Object(
  {
    CloudWatchLoggingOptionId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'The ID of the CloudWatch logging option description.' }),
      ]),
    ),
    LogStreamARN: Type.Intersect([
      LogStreamARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the CloudWatch log to receive application messages.',
      }),
    ]),
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            '<p>The IAM ARN of the role to use to send application messages. </p> <note> <p>Provided for backward compatibility. Applications created with the current API version have an application-level service execution role rather than a resource-level role.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'CloudWatchLoggingOptionDescription',
    description: 'Describes the Amazon CloudWatch logging option.',
  },
)

export type CloudWatchLoggingOptionDescription = Static<
  typeof CloudWatchLoggingOptionDescriptionSchema
>

export const CloudWatchLoggingOptionDescriptionsSchema = Type.Array(
  CloudWatchLoggingOptionDescriptionSchema,
  { ref: 'CloudWatchLoggingOptionDescriptions' },
)

export type CloudWatchLoggingOptionDescriptions = Static<
  typeof CloudWatchLoggingOptionDescriptionsSchema
>

export const AddApplicationCloudWatchLoggingOptionResponseSchema = Type.Object(
  {
    ApplicationARN: Type.Optional(
      Type.Intersect([ResourceARNSchema, Type.Any({ description: "The application's ARN." })]),
    ),
    ApplicationVersionId: Type.Optional(
      Type.Intersect([
        ApplicationVersionIdSchema,
        Type.Any({
          description:
            'The new version ID of the Kinesis Data Analytics application. Kinesis Data Analytics updates the <code>ApplicationVersionId</code> each time you change the CloudWatch logging options. ',
        }),
      ]),
    ),
    CloudWatchLoggingOptionDescriptions: Type.Optional(
      Type.Intersect([
        CloudWatchLoggingOptionDescriptionsSchema,
        Type.Any({
          description:
            'The descriptions of the current CloudWatch logging options for the Kinesis Data Analytics application.',
        }),
      ]),
    ),
  },
  { ref: 'AddApplicationCloudWatchLoggingOptionResponse' },
)

export type AddApplicationCloudWatchLoggingOptionResponse = Static<
  typeof AddApplicationCloudWatchLoggingOptionResponseSchema
>

export const ApplicationNameSchema = Type.String({
  ref: 'ApplicationName',
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 128,
})

export type ApplicationName = Static<typeof ApplicationNameSchema>

export const CloudWatchLoggingOptionSchema = Type.Object(
  {
    LogStreamARN: Type.Intersect([
      LogStreamARNSchema,
      Type.Any({ description: 'The ARN of the CloudWatch log to receive application messages.' }),
    ]),
  },
  {
    ref: 'CloudWatchLoggingOption',
    description:
      'Provides a description of Amazon CloudWatch logging options, including the log stream Amazon Resource Name (ARN). ',
  },
)

export type CloudWatchLoggingOption = Static<typeof CloudWatchLoggingOptionSchema>

export const ConditionalTokenSchema = Type.String({
  ref: 'ConditionalToken',
  pattern: '[a-zA-Z0-9-_+/=]+',
  minLength: 1,
  maxLength: 512,
})

export type ConditionalToken = Static<typeof ConditionalTokenSchema>

export const AddApplicationCloudWatchLoggingOptionRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'The Kinesis Data Analytics application name.' }),
    ]),
    CurrentApplicationVersionId: Type.Optional(
      Type.Intersect([
        ApplicationVersionIdSchema,
        Type.Any({
          description:
            'The version ID of the Kinesis Data Analytics application. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>.You can retrieve the application version ID using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.',
        }),
      ]),
    ),
    CloudWatchLoggingOption: Type.Intersect([
      CloudWatchLoggingOptionSchema,
      Type.Any({
        description: 'Provides the Amazon CloudWatch log stream Amazon Resource Name (ARN). ',
      }),
    ]),
    ConditionalToken: Type.Optional(
      Type.Intersect([
        ConditionalTokenSchema,
        Type.Any({
          description:
            "A value you use to implement strong concurrency for application updates. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You get the application's current <code>ConditionalToken</code> using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.",
        }),
      ]),
    ),
  },
  { ref: 'AddApplicationCloudWatchLoggingOptionRequest' },
)

export type AddApplicationCloudWatchLoggingOptionRequest = Static<
  typeof AddApplicationCloudWatchLoggingOptionRequestSchema
>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ResourceInUseExceptionSchema = Type.Any({ ref: 'ResourceInUseException' })

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const InvalidArgumentExceptionSchema = Type.Any({ ref: 'InvalidArgumentException' })

export type InvalidArgumentException = Static<typeof InvalidArgumentExceptionSchema>

export const ConcurrentModificationExceptionSchema = Type.Any({
  ref: 'ConcurrentModificationException',
})

export type ConcurrentModificationException = Static<typeof ConcurrentModificationExceptionSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const InvalidApplicationConfigurationExceptionSchema = Type.Any({
  ref: 'InvalidApplicationConfigurationException',
})

export type InvalidApplicationConfigurationException = Static<
  typeof InvalidApplicationConfigurationExceptionSchema
>

export const InAppStreamNameSchema = Type.String({
  ref: 'InAppStreamName',
  pattern: '[^-\\s<>&]*',
  minLength: 1,
  maxLength: 32,
})

export type InAppStreamName = Static<typeof InAppStreamNameSchema>

export const InAppStreamNamesSchema = Type.Array(InAppStreamNameSchema, { ref: 'InAppStreamNames' })

export type InAppStreamNames = Static<typeof InAppStreamNamesSchema>

export const InputLambdaProcessorDescriptionSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({
        description:
          '<p>The ARN of the Amazon Lambda function that is used to preprocess the records in the stream.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: Amazon Lambda</a> </p> </note>',
      }),
    ]),
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            '<p>The ARN of the IAM role that is used to access the Amazon Lambda function.</p> <note> <p>Provided for backward compatibility. Applications that are created with the current API version have an application-level service execution role rather than a resource-level role.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'InputLambdaProcessorDescription',
    description:
      'For a SQL-based Kinesis Data Analytics application, an object that contains the Amazon Resource Name (ARN) of the Amazon Lambda function that is used to preprocess records in the stream.',
  },
)

export type InputLambdaProcessorDescription = Static<typeof InputLambdaProcessorDescriptionSchema>

export const InputProcessingConfigurationDescriptionSchema = Type.Object(
  {
    InputLambdaProcessorDescription: Type.Optional(
      Type.Intersect([
        InputLambdaProcessorDescriptionSchema,
        Type.Any({
          description:
            'Provides configuration information about the associated <a>InputLambdaProcessorDescription</a> ',
        }),
      ]),
    ),
  },
  {
    ref: 'InputProcessingConfigurationDescription',
    description:
      'For a SQL-based Kinesis Data Analytics application, provides the configuration information about an input processor. Currently, the only input processor available is <a href="https://docs.aws.amazon.com/lambda/">Amazon Lambda</a>.',
  },
)

export type InputProcessingConfigurationDescription = Static<
  typeof InputProcessingConfigurationDescriptionSchema
>

export const KinesisStreamsInputDescriptionSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the Kinesis data stream.' }),
    ]),
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            '<p>The ARN of the IAM role that Kinesis Data Analytics can assume to access the stream.</p> <note> <p>Provided for backward compatibility. Applications that are created with the current API version have an application-level service execution role rather than a resource-level role.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'KinesisStreamsInputDescription',
    description:
      'For a SQL-based Kinesis Data Analytics application, describes the Kinesis data stream that is configured as the streaming source in the application input configuration. ',
  },
)

export type KinesisStreamsInputDescription = Static<typeof KinesisStreamsInputDescriptionSchema>

export const KinesisFirehoseInputDescriptionSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the delivery stream.' }),
    ]),
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            '<p>The ARN of the IAM role that Kinesis Data Analytics assumes to access the stream.</p> <note> <p>Provided for backward compatibility. Applications that are created with the current API version have an application-level service execution role rather than a resource-level role.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'KinesisFirehoseInputDescription',
    description:
      'Describes the Amazon Kinesis Data Firehose delivery stream that is configured as the streaming source in the application input configuration. ',
  },
)

export type KinesisFirehoseInputDescription = Static<typeof KinesisFirehoseInputDescriptionSchema>

export const RecordFormatTypeSchema = Type.Union([Type.Literal('JSON'), Type.Literal('CSV')], {
  ref: 'RecordFormatType',
})

export type RecordFormatType = Static<typeof RecordFormatTypeSchema>

export const RecordRowPathSchema = Type.String({
  ref: 'RecordRowPath',
  pattern: '^(?=^\\$)(?=^\\S+$).*$',
  minLength: 1,
  maxLength: 65535,
})

export type RecordRowPath = Static<typeof RecordRowPathSchema>

export const JSONMappingParametersSchema = Type.Object(
  {
    RecordRowPath: Type.Intersect([
      RecordRowPathSchema,
      Type.Any({ description: 'The path to the top-level parent that contains the records.' }),
    ]),
  },
  {
    ref: 'JSONMappingParameters',
    description:
      'For a SQL-based Kinesis Data Analytics application, provides additional mapping information when JSON is the record format on the streaming source.',
  },
)

export type JSONMappingParameters = Static<typeof JSONMappingParametersSchema>

export const RecordRowDelimiterSchema = Type.String({
  ref: 'RecordRowDelimiter',
  minLength: 1,
  maxLength: 1024,
})

export type RecordRowDelimiter = Static<typeof RecordRowDelimiterSchema>

export const RecordColumnDelimiterSchema = Type.String({
  ref: 'RecordColumnDelimiter',
  minLength: 1,
  maxLength: 1024,
})

export type RecordColumnDelimiter = Static<typeof RecordColumnDelimiterSchema>

export const CSVMappingParametersSchema = Type.Object(
  {
    RecordRowDelimiter: Type.Intersect([
      RecordRowDelimiterSchema,
      Type.Any({
        description:
          "The row delimiter. For example, in a CSV format, <i>'\\n'</i> is the typical row delimiter.",
      }),
    ]),
    RecordColumnDelimiter: Type.Intersect([
      RecordColumnDelimiterSchema,
      Type.Any({
        description:
          'The column delimiter. For example, in a CSV format, a comma (",") is the typical column delimiter.',
      }),
    ]),
  },
  {
    ref: 'CSVMappingParameters',
    description:
      '<p>For a SQL-based Kinesis Data Analytics application, provides additional mapping information when the record format uses delimiters, such as CSV. For example, the following sample records use CSV format, where the records use the <i>\'\\n\'</i> as the row delimiter and a comma (",") as the column delimiter: </p> <p> <code>"name1", "address1"</code> </p> <p> <code>"name2", "address2"</code> </p>',
  },
)

export type CSVMappingParameters = Static<typeof CSVMappingParametersSchema>

export const MappingParametersSchema = Type.Object(
  {
    JSONMappingParameters: Type.Optional(
      Type.Intersect([
        JSONMappingParametersSchema,
        Type.Any({
          description:
            'Provides additional mapping information when JSON is the record format on the streaming source.',
        }),
      ]),
    ),
    CSVMappingParameters: Type.Optional(
      Type.Intersect([
        CSVMappingParametersSchema,
        Type.Any({
          description:
            'Provides additional mapping information when the record format uses delimiters (for example, CSV).',
        }),
      ]),
    ),
  },
  {
    ref: 'MappingParameters',
    description:
      "When you configure a SQL-based Kinesis Data Analytics application's input at the time of creating or updating an application, provides additional mapping information specific to the record format (such as JSON, CSV, or record fields delimited by some delimiter) on the streaming source.",
  },
)

export type MappingParameters = Static<typeof MappingParametersSchema>

export const RecordFormatSchema = Type.Object(
  {
    RecordFormatType: Type.Intersect([
      RecordFormatTypeSchema,
      Type.Any({ description: 'The type of record format.' }),
    ]),
    MappingParameters: Type.Optional(
      Type.Intersect([
        MappingParametersSchema,
        Type.Any({
          description:
            'When you configure application input at the time of creating or updating an application, provides additional mapping information specific to the record format (such as JSON, CSV, or record fields delimited by some delimiter) on the streaming source.',
        }),
      ]),
    ),
  },
  {
    ref: 'RecordFormat',
    description:
      ' For a SQL-based Kinesis Data Analytics application, describes the record format and relevant mapping information that should be applied to schematize the records on the stream. ',
  },
)

export type RecordFormat = Static<typeof RecordFormatSchema>

export const RecordEncodingSchema = Type.String({
  ref: 'RecordEncoding',
  pattern: 'UTF-8',
  minLength: 5,
  maxLength: 5,
})

export type RecordEncoding = Static<typeof RecordEncodingSchema>

export const RecordColumnNameSchema = Type.String({
  ref: 'RecordColumnName',
  pattern: '[^-\\s<>&]*',
  minLength: 1,
  maxLength: 256,
})

export type RecordColumnName = Static<typeof RecordColumnNameSchema>

export const RecordColumnMappingSchema = Type.String({
  ref: 'RecordColumnMapping',
  minLength: 0,
  maxLength: 65535,
})

export type RecordColumnMapping = Static<typeof RecordColumnMappingSchema>

export const RecordColumnSqlTypeSchema = Type.String({
  ref: 'RecordColumnSqlType',
  minLength: 1,
  maxLength: 100,
})

export type RecordColumnSqlType = Static<typeof RecordColumnSqlTypeSchema>

export const RecordColumnSchema = Type.Object(
  {
    Name: Type.Intersect([
      RecordColumnNameSchema,
      Type.Any({
        description:
          'The name of the column that is created in the in-application input stream or reference table.',
      }),
    ]),
    Mapping: Type.Optional(
      Type.Intersect([
        RecordColumnMappingSchema,
        Type.Any({
          description:
            'A reference to the data element in the streaming input or the reference data source.',
        }),
      ]),
    ),
    SqlType: Type.Intersect([
      RecordColumnSqlTypeSchema,
      Type.Any({
        description:
          'The type of column created in the in-application input stream or reference table.',
      }),
    ]),
  },
  {
    ref: 'RecordColumn',
    description:
      '<p>For a SQL-based Kinesis Data Analytics application, describes the mapping of each data element in the streaming source to the corresponding column in the in-application stream.</p> <p>Also used to describe the format of the reference data source.</p>',
  },
)

export type RecordColumn = Static<typeof RecordColumnSchema>

export const RecordColumnsSchema = Type.Array(RecordColumnSchema, {
  ref: 'RecordColumns',
  minItems: 1,
  maxItems: 1000,
})

export type RecordColumns = Static<typeof RecordColumnsSchema>

export const SourceSchemaSchema = Type.Object(
  {
    RecordFormat: Type.Intersect([
      RecordFormatSchema,
      Type.Any({ description: 'Specifies the format of the records on the streaming source.' }),
    ]),
    RecordEncoding: Type.Optional(
      Type.Intersect([
        RecordEncodingSchema,
        Type.Any({
          description:
            'Specifies the encoding of the records in the streaming source. For example, UTF-8.',
        }),
      ]),
    ),
    RecordColumns: Type.Intersect([
      RecordColumnsSchema,
      Type.Any({ description: 'A list of <code>RecordColumn</code> objects. ' }),
    ]),
  },
  {
    ref: 'SourceSchema',
    description:
      'For a SQL-based Kinesis Data Analytics application, describes the format of the data in the streaming source, and how each data element maps to corresponding columns created in the in-application stream. ',
  },
)

export type SourceSchema = Static<typeof SourceSchemaSchema>

export const InputParallelismCountSchema = Type.Integer({
  ref: 'InputParallelismCount',
  minimum: 1,
  maximum: 64,
})

export type InputParallelismCount = Static<typeof InputParallelismCountSchema>

export const InputParallelismSchema = Type.Object(
  {
    Count: Type.Optional(
      Type.Intersect([
        InputParallelismCountSchema,
        Type.Any({ description: 'The number of in-application streams to create.' }),
      ]),
    ),
  },
  {
    ref: 'InputParallelism',
    description:
      'For a SQL-based Kinesis Data Analytics application, describes the number of in-application streams to create for a given streaming source. ',
  },
)

export type InputParallelism = Static<typeof InputParallelismSchema>

export const InputStartingPositionSchema = Type.Union(
  [Type.Literal('NOW'), Type.Literal('TRIM_HORIZON'), Type.Literal('LAST_STOPPED_POINT')],
  { ref: 'InputStartingPosition' },
)

export type InputStartingPosition = Static<typeof InputStartingPositionSchema>

export const InputStartingPositionConfigurationSchema = Type.Object(
  {
    InputStartingPosition: Type.Optional(
      Type.Intersect([
        InputStartingPositionSchema,
        Type.Any({
          description:
            '<p>The starting position on the stream.</p> <ul> <li> <p> <code>NOW</code> - Start reading just after the most recent record in the stream, and start at the request timestamp that the customer issued.</p> </li> <li> <p> <code>TRIM_HORIZON</code> - Start reading at the last untrimmed record in the stream, which is the oldest record available in the stream. This option is not available for an Amazon Kinesis Data Firehose delivery stream.</p> </li> <li> <p> <code>LAST_STOPPED_POINT</code> - Resume reading from where the application last stopped reading.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'InputStartingPositionConfiguration',
    description: 'Describes the point at which the application reads from the streaming source.',
  },
)

export type InputStartingPositionConfiguration = Static<
  typeof InputStartingPositionConfigurationSchema
>

export const InputDescriptionSchema = Type.Object(
  {
    InputId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The input ID that is associated with the application input. This is the ID that Kinesis Data Analytics assigns to each input configuration that you add to your application. ',
        }),
      ]),
    ),
    NamePrefix: Type.Optional(
      Type.Intersect([
        InAppStreamNameSchema,
        Type.Any({ description: 'The in-application name prefix.' }),
      ]),
    ),
    InAppStreamNames: Type.Optional(
      Type.Intersect([
        InAppStreamNamesSchema,
        Type.Any({
          description:
            'Returns the in-application stream names that are mapped to the stream source. ',
        }),
      ]),
    ),
    InputProcessingConfigurationDescription: Type.Optional(
      Type.Intersect([
        InputProcessingConfigurationDescriptionSchema,
        Type.Any({
          description:
            "The description of the preprocessor that executes on records in this input before the application's code is run. ",
        }),
      ]),
    ),
    KinesisStreamsInputDescription: Type.Optional(
      Type.Intersect([
        KinesisStreamsInputDescriptionSchema,
        Type.Any({
          description:
            "If a Kinesis data stream is configured as a streaming source, provides the Kinesis data stream's Amazon Resource Name (ARN). ",
        }),
      ]),
    ),
    KinesisFirehoseInputDescription: Type.Optional(
      Type.Intersect([
        KinesisFirehoseInputDescriptionSchema,
        Type.Any({
          description:
            "If a Kinesis Data Firehose delivery stream is configured as a streaming source, provides the delivery stream's ARN. ",
        }),
      ]),
    ),
    InputSchema: Type.Optional(
      Type.Intersect([
        SourceSchemaSchema,
        Type.Any({
          description:
            'Describes the format of the data in the streaming source, and how each data element maps to corresponding columns in the in-application stream that is being created. ',
        }),
      ]),
    ),
    InputParallelism: Type.Optional(
      Type.Intersect([
        InputParallelismSchema,
        Type.Any({
          description:
            'Describes the configured parallelism (number of in-application streams mapped to the streaming source). ',
        }),
      ]),
    ),
    InputStartingPositionConfiguration: Type.Optional(
      Type.Intersect([
        InputStartingPositionConfigurationSchema,
        Type.Any({
          description:
            'The point at which the application is configured to read from the input stream.',
        }),
      ]),
    ),
  },
  {
    ref: 'InputDescription',
    description:
      'Describes the application input configuration for a SQL-based Kinesis Data Analytics application. ',
  },
)

export type InputDescription = Static<typeof InputDescriptionSchema>

export const InputDescriptionsSchema = Type.Array(InputDescriptionSchema, {
  ref: 'InputDescriptions',
})

export type InputDescriptions = Static<typeof InputDescriptionsSchema>

export const AddApplicationInputResponseSchema = Type.Object(
  {
    ApplicationARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the application.' }),
      ]),
    ),
    ApplicationVersionId: Type.Optional(
      Type.Intersect([
        ApplicationVersionIdSchema,
        Type.Any({ description: 'Provides the current application version.' }),
      ]),
    ),
    InputDescriptions: Type.Optional(
      Type.Intersect([
        InputDescriptionsSchema,
        Type.Any({ description: 'Describes the application input configuration. ' }),
      ]),
    ),
  },
  { ref: 'AddApplicationInputResponse' },
)

export type AddApplicationInputResponse = Static<typeof AddApplicationInputResponseSchema>

export const InputLambdaProcessorSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({
        description:
          '<p>The ARN of the Amazon Lambda function that operates on records in the stream.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: Amazon Lambda</a> </p> </note>',
      }),
    ]),
  },
  {
    ref: 'InputLambdaProcessor',
    description:
      'An object that contains the Amazon Resource Name (ARN) of the Amazon Lambda function that is used to preprocess records in the stream in a SQL-based Kinesis Data Analytics application. ',
  },
)

export type InputLambdaProcessor = Static<typeof InputLambdaProcessorSchema>

export const InputProcessingConfigurationSchema = Type.Object(
  {
    InputLambdaProcessor: Type.Intersect([
      InputLambdaProcessorSchema,
      Type.Any({
        description:
          'The <a>InputLambdaProcessor</a> that is used to preprocess the records in the stream before being processed by your application code.',
      }),
    ]),
  },
  {
    ref: 'InputProcessingConfiguration',
    description:
      'For a SQL-based Kinesis Data Analytics application, describes a processor that is used to preprocess the records in the stream before being processed by your application code. Currently, the only input processor available is <a href="https://docs.aws.amazon.com/lambda/">Amazon Lambda</a>.',
  },
)

export type InputProcessingConfiguration = Static<typeof InputProcessingConfigurationSchema>

export const KinesisStreamsInputSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({ description: 'The ARN of the input Kinesis data stream to read.' }),
    ]),
  },
  {
    ref: 'KinesisStreamsInput',
    description:
      " Identifies a Kinesis data stream as the streaming source. You provide the stream's Amazon Resource Name (ARN).",
  },
)

export type KinesisStreamsInput = Static<typeof KinesisStreamsInputSchema>

export const KinesisFirehoseInputSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the delivery stream.' }),
    ]),
  },
  {
    ref: 'KinesisFirehoseInput',
    description:
      "For a SQL-based Kinesis Data Analytics application, identifies a Kinesis Data Firehose delivery stream as the streaming source. You provide the delivery stream's Amazon Resource Name (ARN).",
  },
)

export type KinesisFirehoseInput = Static<typeof KinesisFirehoseInputSchema>

export const InputSchema = Type.Object(
  {
    NamePrefix: Type.Intersect([
      InAppStreamNameSchema,
      Type.Any({
        description:
          'The name prefix to use when creating an in-application stream. Suppose that you specify a prefix "<code>MyInApplicationStream</code>." Kinesis Data Analytics then creates one or more (as per the <code>InputParallelism</code> count you specified) in-application streams with the names "<code>MyInApplicationStream_001</code>," "<code>MyInApplicationStream_002</code>," and so on. ',
      }),
    ]),
    InputProcessingConfiguration: Type.Optional(
      Type.Intersect([
        InputProcessingConfigurationSchema,
        Type.Any({
          description:
            "The <a>InputProcessingConfiguration</a> for the input. An input processor transforms records as they are received from the stream, before the application's SQL code executes. Currently, the only input processing configuration available is <a>InputLambdaProcessor</a>. ",
        }),
      ]),
    ),
    KinesisStreamsInput: Type.Optional(
      Type.Intersect([
        KinesisStreamsInputSchema,
        Type.Any({
          description:
            "If the streaming source is an Amazon Kinesis data stream, identifies the stream's Amazon Resource Name (ARN). ",
        }),
      ]),
    ),
    KinesisFirehoseInput: Type.Optional(
      Type.Intersect([
        KinesisFirehoseInputSchema,
        Type.Any({
          description:
            "If the streaming source is an Amazon Kinesis Data Firehose delivery stream, identifies the delivery stream's ARN.",
        }),
      ]),
    ),
    InputParallelism: Type.Optional(
      Type.Intersect([
        InputParallelismSchema,
        Type.Any({ description: 'Describes the number of in-application streams to create. ' }),
      ]),
    ),
    InputSchema: Type.Intersect([
      SourceSchemaSchema,
      Type.Any({
        description:
          '<p>Describes the format of the data in the streaming source, and how each data element maps to corresponding columns in the in-application stream that is being created.</p> <p>Also used to describe the format of the reference data source.</p>',
      }),
    ]),
  },
  {
    ref: 'Input',
    description:
      'When you configure the application input for a SQL-based Kinesis Data Analytics application, you specify the streaming source, the in-application stream name that is created, and the mapping between the two. ',
  },
)

export type Input = Static<typeof InputSchema>

export const AddApplicationInputRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({
        description:
          'The name of your existing application to which you want to add the streaming source.',
      }),
    ]),
    CurrentApplicationVersionId: Type.Intersect([
      ApplicationVersionIdSchema,
      Type.Any({
        description:
          'The current version of your application. You must provide the <code>ApplicationVersionID</code> or the <code>ConditionalToken</code>.You can use the <a>DescribeApplication</a> operation to find the current application version.',
      }),
    ]),
    Input: Type.Intersect([InputSchema, Type.Any({ description: 'The <a>Input</a> to add.' })]),
  },
  { ref: 'AddApplicationInputRequest' },
)

export type AddApplicationInputRequest = Static<typeof AddApplicationInputRequestSchema>

export const CodeValidationExceptionSchema = Type.Any({ ref: 'CodeValidationException' })

export type CodeValidationException = Static<typeof CodeValidationExceptionSchema>

export const AddApplicationInputProcessingConfigurationResponseSchema = Type.Object(
  {
    ApplicationARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the application.' }),
      ]),
    ),
    ApplicationVersionId: Type.Optional(
      Type.Intersect([
        ApplicationVersionIdSchema,
        Type.Any({ description: 'Provides the current application version. ' }),
      ]),
    ),
    InputId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({
          description:
            'The input ID that is associated with the application input. This is the ID that Kinesis Data Analytics assigns to each input configuration that you add to your application.',
        }),
      ]),
    ),
    InputProcessingConfigurationDescription: Type.Optional(
      Type.Intersect([
        InputProcessingConfigurationDescriptionSchema,
        Type.Any({
          description:
            "The description of the preprocessor that executes on records in this input before the application's code is run.",
        }),
      ]),
    ),
  },
  { ref: 'AddApplicationInputProcessingConfigurationResponse' },
)

export type AddApplicationInputProcessingConfigurationResponse = Static<
  typeof AddApplicationInputProcessingConfigurationResponseSchema
>

export const AddApplicationInputProcessingConfigurationRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({
        description:
          'The name of the application to which you want to add the input processing configuration.',
      }),
    ]),
    CurrentApplicationVersionId: Type.Intersect([
      ApplicationVersionIdSchema,
      Type.Any({
        description:
          'The version of the application to which you want to add the input processing configuration. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned.',
      }),
    ]),
    InputId: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The ID of the input configuration to add the input processing configuration to. You can get a list of the input IDs for an application using the <a>DescribeApplication</a> operation.',
      }),
    ]),
    InputProcessingConfiguration: Type.Intersect([
      InputProcessingConfigurationSchema,
      Type.Any({
        description: 'The <a>InputProcessingConfiguration</a> to add to the application.',
      }),
    ]),
  },
  { ref: 'AddApplicationInputProcessingConfigurationRequest' },
)

export type AddApplicationInputProcessingConfigurationRequest = Static<
  typeof AddApplicationInputProcessingConfigurationRequestSchema
>

export const KinesisStreamsOutputDescriptionSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the Kinesis data stream.' }),
    ]),
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            '<p>The ARN of the IAM role that Kinesis Data Analytics can assume to access the stream.</p> <note> <p>Provided for backward compatibility. Applications that are created with the current API version have an application-level service execution role rather than a resource-level role.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'KinesisStreamsOutputDescription',
    description:
      "For an SQL-based Kinesis Data Analytics application's output, describes the Kinesis data stream that is configured as its destination. ",
  },
)

export type KinesisStreamsOutputDescription = Static<typeof KinesisStreamsOutputDescriptionSchema>

export const KinesisFirehoseOutputDescriptionSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the delivery stream.' }),
    ]),
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            '<p>The ARN of the IAM role that Kinesis Data Analytics can assume to access the stream.</p> <note> <p>Provided for backward compatibility. Applications that are created with the current API version have an application-level service execution role rather than a resource-level role.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'KinesisFirehoseOutputDescription',
    description:
      "For a SQL-based Kinesis Data Analytics application's output, describes the Kinesis Data Firehose delivery stream that is configured as its destination.",
  },
)

export type KinesisFirehoseOutputDescription = Static<typeof KinesisFirehoseOutputDescriptionSchema>

export const LambdaOutputDescriptionSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the destination Lambda function.',
      }),
    ]),
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            '<p>The ARN of the IAM role that Kinesis Data Analytics can assume to write to the destination function.</p> <note> <p>Provided for backward compatibility. Applications that are created with the current API version have an application-level service execution role rather than a resource-level role.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'LambdaOutputDescription',
    description:
      "For a SQL-based Kinesis Data Analytics application's output, describes the Amazon Lambda function that is configured as its destination. ",
  },
)

export type LambdaOutputDescription = Static<typeof LambdaOutputDescriptionSchema>

export const DestinationSchemaSchema = Type.Object(
  {
    RecordFormatType: Type.Intersect([
      RecordFormatTypeSchema,
      Type.Any({ description: 'Specifies the format of the records on the output stream.' }),
    ]),
  },
  {
    ref: 'DestinationSchema',
    description:
      'Describes the data format when records are written to the destination in a SQL-based Kinesis Data Analytics application. ',
  },
)

export type DestinationSchema = Static<typeof DestinationSchemaSchema>

export const OutputDescriptionSchema = Type.Object(
  {
    OutputId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'A unique identifier for the output configuration.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        InAppStreamNameSchema,
        Type.Any({
          description: 'The name of the in-application stream that is configured as output.',
        }),
      ]),
    ),
    KinesisStreamsOutputDescription: Type.Optional(
      Type.Intersect([
        KinesisStreamsOutputDescriptionSchema,
        Type.Any({
          description:
            'Describes the Kinesis data stream that is configured as the destination where output is written.',
        }),
      ]),
    ),
    KinesisFirehoseOutputDescription: Type.Optional(
      Type.Intersect([
        KinesisFirehoseOutputDescriptionSchema,
        Type.Any({
          description:
            'Describes the Kinesis Data Firehose delivery stream that is configured as the destination where output is written.',
        }),
      ]),
    ),
    LambdaOutputDescription: Type.Optional(
      Type.Intersect([
        LambdaOutputDescriptionSchema,
        Type.Any({
          description:
            'Describes the Lambda function that is configured as the destination where output is written.',
        }),
      ]),
    ),
    DestinationSchema: Type.Optional(
      Type.Intersect([
        DestinationSchemaSchema,
        Type.Any({ description: 'The data format used for writing data to the destination.' }),
      ]),
    ),
  },
  {
    ref: 'OutputDescription',
    description:
      'For a SQL-based Kinesis Data Analytics application, describes the application output configuration, which includes the in-application stream name and the destination where the stream data is written. The destination can be a Kinesis data stream or a Kinesis Data Firehose delivery stream. ',
  },
)

export type OutputDescription = Static<typeof OutputDescriptionSchema>

export const OutputDescriptionsSchema = Type.Array(OutputDescriptionSchema, {
  ref: 'OutputDescriptions',
})

export type OutputDescriptions = Static<typeof OutputDescriptionsSchema>

export const AddApplicationOutputResponseSchema = Type.Object(
  {
    ApplicationARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({ description: 'The application Amazon Resource Name (ARN).' }),
      ]),
    ),
    ApplicationVersionId: Type.Optional(
      Type.Intersect([
        ApplicationVersionIdSchema,
        Type.Any({
          description:
            'The updated application version ID. Kinesis Data Analytics increments this ID when the application is updated.',
        }),
      ]),
    ),
    OutputDescriptions: Type.Optional(
      Type.Intersect([
        OutputDescriptionsSchema,
        Type.Any({
          description:
            'Describes the application output configuration. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-output.html">Configuring Application Output</a>. ',
        }),
      ]),
    ),
  },
  { ref: 'AddApplicationOutputResponse' },
)

export type AddApplicationOutputResponse = Static<typeof AddApplicationOutputResponseSchema>

export const KinesisStreamsOutputSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({ description: 'The ARN of the destination Kinesis data stream to write to.' }),
    ]),
  },
  {
    ref: 'KinesisStreamsOutput',
    description:
      "When you configure a SQL-based Kinesis Data Analytics application's output, identifies a Kinesis data stream as the destination. You provide the stream Amazon Resource Name (ARN). ",
  },
)

export type KinesisStreamsOutput = Static<typeof KinesisStreamsOutputSchema>

export const KinesisFirehoseOutputSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({ description: 'The ARN of the destination delivery stream to write to.' }),
    ]),
  },
  {
    ref: 'KinesisFirehoseOutput',
    description:
      'For a SQL-based Kinesis Data Analytics application, when configuring application output, identifies a Kinesis Data Firehose delivery stream as the destination. You provide the stream Amazon Resource Name (ARN) of the delivery stream. ',
  },
)

export type KinesisFirehoseOutput = Static<typeof KinesisFirehoseOutputSchema>

export const LambdaOutputSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the destination Lambda function to write to.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: Amazon Lambda</a> </p> </note>',
      }),
    ]),
  },
  {
    ref: 'LambdaOutput',
    description:
      "When you configure a SQL-based Kinesis Data Analytics application's output, identifies an Amazon Lambda function as the destination. You provide the function Amazon Resource Name (ARN) of the Lambda function. ",
  },
)

export type LambdaOutput = Static<typeof LambdaOutputSchema>

export const OutputSchema = Type.Object(
  {
    Name: Type.Intersect([
      InAppStreamNameSchema,
      Type.Any({ description: 'The name of the in-application stream.' }),
    ]),
    KinesisStreamsOutput: Type.Optional(
      Type.Intersect([
        KinesisStreamsOutputSchema,
        Type.Any({ description: 'Identifies a Kinesis data stream as the destination.' }),
      ]),
    ),
    KinesisFirehoseOutput: Type.Optional(
      Type.Intersect([
        KinesisFirehoseOutputSchema,
        Type.Any({
          description: 'Identifies a Kinesis Data Firehose delivery stream as the destination.',
        }),
      ]),
    ),
    LambdaOutput: Type.Optional(
      Type.Intersect([
        LambdaOutputSchema,
        Type.Any({ description: 'Identifies an Amazon Lambda function as the destination.' }),
      ]),
    ),
    DestinationSchema: Type.Intersect([
      DestinationSchemaSchema,
      Type.Any({
        description: 'Describes the data format when records are written to the destination. ',
      }),
    ]),
  },
  {
    ref: 'Output',
    description:
      "<p> Describes a SQL-based Kinesis Data Analytics application's output configuration, in which you identify an in-application stream and a destination where you want the in-application stream data to be written. The destination can be a Kinesis data stream or a Kinesis Data Firehose delivery stream. </p> <p/>",
  },
)

export type Output = Static<typeof OutputSchema>

export const AddApplicationOutputRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({
        description:
          'The name of the application to which you want to add the output configuration.',
      }),
    ]),
    CurrentApplicationVersionId: Type.Intersect([
      ApplicationVersionIdSchema,
      Type.Any({
        description:
          'The version of the application to which you want to add the output configuration. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned. ',
      }),
    ]),
    Output: Type.Intersect([
      OutputSchema,
      Type.Any({
        description:
          'An array of objects, each describing one output configuration. In the output configuration, you specify the name of an in-application stream, a destination (that is, a Kinesis data stream, a Kinesis Data Firehose delivery stream, or an Amazon Lambda function), and record the formation to use when writing to the destination.',
      }),
    ]),
  },
  { ref: 'AddApplicationOutputRequest' },
)

export type AddApplicationOutputRequest = Static<typeof AddApplicationOutputRequestSchema>

export const InAppTableNameSchema = Type.String({
  ref: 'InAppTableName',
  minLength: 1,
  maxLength: 32,
})

export type InAppTableName = Static<typeof InAppTableNameSchema>

export const BucketARNSchema = Type.String({
  ref: 'BucketARN',
  pattern: 'arn:.*',
  minLength: 1,
  maxLength: 2048,
})

export type BucketARN = Static<typeof BucketARNSchema>

export const FileKeySchema = Type.String({ ref: 'FileKey', minLength: 1, maxLength: 1024 })

export type FileKey = Static<typeof FileKeySchema>

export const S3ReferenceDataSourceDescriptionSchema = Type.Object(
  {
    BucketARN: Type.Intersect([
      BucketARNSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the S3 bucket.' }),
    ]),
    FileKey: Type.Intersect([
      FileKeySchema,
      Type.Any({ description: 'Amazon S3 object key name.' }),
    ]),
    ReferenceRoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            '<p>The ARN of the IAM role that Kinesis Data Analytics can assume to read the Amazon S3 object on your behalf to populate the in-application reference table. </p> <note> <p>Provided for backward compatibility. Applications that are created with the current API version have an application-level service execution role rather than a resource-level role.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'S3ReferenceDataSourceDescription',
    description:
      'For a SQL-based Kinesis Data Analytics application, provides the bucket name and object key name that stores the reference data.',
  },
)

export type S3ReferenceDataSourceDescription = Static<typeof S3ReferenceDataSourceDescriptionSchema>

export const ReferenceDataSourceDescriptionSchema = Type.Object(
  {
    ReferenceId: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The ID of the reference data source. This is the ID that Kinesis Data Analytics assigns when you add the reference data source to your application using the <a>CreateApplication</a> or <a>UpdateApplication</a> operation.',
      }),
    ]),
    TableName: Type.Intersect([
      InAppTableNameSchema,
      Type.Any({
        description:
          'The in-application table name created by the specific reference data source configuration.',
      }),
    ]),
    S3ReferenceDataSourceDescription: Type.Intersect([
      S3ReferenceDataSourceDescriptionSchema,
      Type.Any({
        description:
          'Provides the Amazon S3 bucket name, the object key name that contains the reference data. ',
      }),
    ]),
    ReferenceSchema: Type.Optional(
      Type.Intersect([
        SourceSchemaSchema,
        Type.Any({
          description:
            'Describes the format of the data in the streaming source, and how each data element maps to corresponding columns created in the in-application stream.',
        }),
      ]),
    ),
  },
  {
    ref: 'ReferenceDataSourceDescription',
    description:
      'For a SQL-based Kinesis Data Analytics application, describes the reference data source configured for an application.',
  },
)

export type ReferenceDataSourceDescription = Static<typeof ReferenceDataSourceDescriptionSchema>

export const ReferenceDataSourceDescriptionsSchema = Type.Array(
  ReferenceDataSourceDescriptionSchema,
  { ref: 'ReferenceDataSourceDescriptions' },
)

export type ReferenceDataSourceDescriptions = Static<typeof ReferenceDataSourceDescriptionsSchema>

export const AddApplicationReferenceDataSourceResponseSchema = Type.Object(
  {
    ApplicationARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({ description: 'The application Amazon Resource Name (ARN).' }),
      ]),
    ),
    ApplicationVersionId: Type.Optional(
      Type.Intersect([
        ApplicationVersionIdSchema,
        Type.Any({
          description:
            'The updated application version ID. Kinesis Data Analytics increments this ID when the application is updated.',
        }),
      ]),
    ),
    ReferenceDataSourceDescriptions: Type.Optional(
      Type.Intersect([
        ReferenceDataSourceDescriptionsSchema,
        Type.Any({
          description: 'Describes reference data sources configured for the application. ',
        }),
      ]),
    ),
  },
  { ref: 'AddApplicationReferenceDataSourceResponse' },
)

export type AddApplicationReferenceDataSourceResponse = Static<
  typeof AddApplicationReferenceDataSourceResponseSchema
>

export const S3ReferenceDataSourceSchema = Type.Object(
  {
    BucketARN: Type.Optional(
      Type.Intersect([
        BucketARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the S3 bucket.' }),
      ]),
    ),
    FileKey: Type.Optional(
      Type.Intersect([
        FileKeySchema,
        Type.Any({ description: 'The object key name containing the reference data.' }),
      ]),
    ),
  },
  {
    ref: 'S3ReferenceDataSource',
    description:
      '<p>For a SQL-based Kinesis Data Analytics application, identifies the Amazon S3 bucket and object that contains the reference data.</p> <p>A Kinesis Data Analytics application loads reference data only once. If the data changes, you call the <a>UpdateApplication</a> operation to trigger reloading of data into your application. </p>',
  },
)

export type S3ReferenceDataSource = Static<typeof S3ReferenceDataSourceSchema>

export const ReferenceDataSourceSchema = Type.Object(
  {
    TableName: Type.Intersect([
      InAppTableNameSchema,
      Type.Any({ description: 'The name of the in-application table to create.' }),
    ]),
    S3ReferenceDataSource: Type.Optional(
      Type.Intersect([
        S3ReferenceDataSourceSchema,
        Type.Any({
          description:
            'Identifies the S3 bucket and object that contains the reference data. A Kinesis Data Analytics application loads reference data only once. If the data changes, you call the <a>UpdateApplication</a> operation to trigger reloading of data into your application. ',
        }),
      ]),
    ),
    ReferenceSchema: Type.Intersect([
      SourceSchemaSchema,
      Type.Any({
        description:
          'Describes the format of the data in the streaming source, and how each data element maps to corresponding columns created in the in-application stream.',
      }),
    ]),
  },
  {
    ref: 'ReferenceDataSource',
    description:
      'For a SQL-based Kinesis Data Analytics application, describes the reference data source by providing the source information (Amazon S3 bucket name and object key name), the resulting in-application table name that is created, and the necessary schema to map the data elements in the Amazon S3 object to the in-application table.',
  },
)

export type ReferenceDataSource = Static<typeof ReferenceDataSourceSchema>

export const AddApplicationReferenceDataSourceRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'The name of an existing application.' }),
    ]),
    CurrentApplicationVersionId: Type.Intersect([
      ApplicationVersionIdSchema,
      Type.Any({
        description:
          'The version of the application for which you are adding the reference data source. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned.',
      }),
    ]),
    ReferenceDataSource: Type.Intersect([
      ReferenceDataSourceSchema,
      Type.Any({
        description:
          'The reference data source can be an object in your Amazon S3 bucket. Kinesis Data Analytics reads the object and copies the data into the in-application table that is created. You provide an S3 bucket, object key name, and the resulting in-application table that is created. ',
      }),
    ]),
  },
  { ref: 'AddApplicationReferenceDataSourceRequest' },
)

export type AddApplicationReferenceDataSourceRequest = Static<
  typeof AddApplicationReferenceDataSourceRequestSchema
>

export const VpcIdSchema = Type.String({ ref: 'VpcId' })

export type VpcId = Static<typeof VpcIdSchema>

export const SubnetIdSchema = Type.String({ ref: 'SubnetId' })

export type SubnetId = Static<typeof SubnetIdSchema>

export const SubnetIdsSchema = Type.Array(SubnetIdSchema, {
  ref: 'SubnetIds',
  minItems: 1,
  maxItems: 16,
})

export type SubnetIds = Static<typeof SubnetIdsSchema>

export const SecurityGroupIdSchema = Type.String({ ref: 'SecurityGroupId' })

export type SecurityGroupId = Static<typeof SecurityGroupIdSchema>

export const SecurityGroupIdsSchema = Type.Array(SecurityGroupIdSchema, {
  ref: 'SecurityGroupIds',
  minItems: 1,
  maxItems: 5,
})

export type SecurityGroupIds = Static<typeof SecurityGroupIdsSchema>

export const VpcConfigurationDescriptionSchema = Type.Object(
  {
    VpcConfigurationId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The ID of the VPC configuration.' }),
    ]),
    VpcId: Type.Intersect([
      VpcIdSchema,
      Type.Any({ description: 'The ID of the associated VPC.' }),
    ]),
    SubnetIds: Type.Intersect([
      SubnetIdsSchema,
      Type.Any({
        description:
          'The array of <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_Subnet.html">Subnet</a> IDs used by the VPC configuration.',
      }),
    ]),
    SecurityGroupIds: Type.Intersect([
      SecurityGroupIdsSchema,
      Type.Any({
        description:
          'The array of <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_SecurityGroup.html">SecurityGroup</a> IDs used by the VPC configuration.',
      }),
    ]),
  },
  {
    ref: 'VpcConfigurationDescription',
    description: 'Describes the parameters of a VPC used by the application.',
  },
)

export type VpcConfigurationDescription = Static<typeof VpcConfigurationDescriptionSchema>

export const AddApplicationVpcConfigurationResponseSchema = Type.Object(
  {
    ApplicationARN: Type.Optional(
      Type.Intersect([ResourceARNSchema, Type.Any({ description: 'The ARN of the application.' })]),
    ),
    ApplicationVersionId: Type.Optional(
      Type.Intersect([
        ApplicationVersionIdSchema,
        Type.Any({
          description:
            'Provides the current application version. Kinesis Data Analytics updates the ApplicationVersionId each time you update the application.',
        }),
      ]),
    ),
    VpcConfigurationDescription: Type.Optional(
      Type.Intersect([
        VpcConfigurationDescriptionSchema,
        Type.Any({ description: 'The parameters of the new VPC configuration.' }),
      ]),
    ),
  },
  { ref: 'AddApplicationVpcConfigurationResponse' },
)

export type AddApplicationVpcConfigurationResponse = Static<
  typeof AddApplicationVpcConfigurationResponseSchema
>

export const VpcConfigurationSchema = Type.Object(
  {
    SubnetIds: Type.Intersect([
      SubnetIdsSchema,
      Type.Any({
        description:
          'The array of <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_Subnet.html">Subnet</a> IDs used by the VPC configuration.',
      }),
    ]),
    SecurityGroupIds: Type.Intersect([
      SecurityGroupIdsSchema,
      Type.Any({
        description:
          'The array of <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_SecurityGroup.html">SecurityGroup</a> IDs used by the VPC configuration.',
      }),
    ]),
  },
  {
    ref: 'VpcConfiguration',
    description: 'Describes the parameters of a VPC used by the application.',
  },
)

export type VpcConfiguration = Static<typeof VpcConfigurationSchema>

export const AddApplicationVpcConfigurationRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'The name of an existing application.' }),
    ]),
    CurrentApplicationVersionId: Type.Optional(
      Type.Intersect([
        ApplicationVersionIdSchema,
        Type.Any({
          description:
            'The version of the application to which you want to add the VPC configuration. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.',
        }),
      ]),
    ),
    VpcConfiguration: Type.Intersect([
      VpcConfigurationSchema,
      Type.Any({ description: 'Description of the VPC to add to the application.' }),
    ]),
    ConditionalToken: Type.Optional(
      Type.Intersect([
        ConditionalTokenSchema,
        Type.Any({
          description:
            "A value you use to implement strong concurrency for application updates. You must provide the <code>ApplicationVersionID</code> or the <code>ConditionalToken</code>. You get the application's current <code>ConditionalToken</code> using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.",
        }),
      ]),
    ),
  },
  { ref: 'AddApplicationVpcConfigurationRequest' },
)

export type AddApplicationVpcConfigurationRequest = Static<
  typeof AddApplicationVpcConfigurationRequestSchema
>

export const ApplicationDescriptionSchema = Type.String({
  ref: 'ApplicationDescription',
  minLength: 0,
  maxLength: 1024,
})

export type ApplicationDescription = Static<typeof ApplicationDescriptionSchema>

export const RuntimeEnvironmentSchema = Type.Union(
  [
    Type.Literal('SQL-1_0'),
    Type.Literal('FLINK-1_6'),
    Type.Literal('FLINK-1_8'),
    Type.Literal('ZEPPELIN-FLINK-1_0'),
    Type.Literal('FLINK-1_11'),
    Type.Literal('FLINK-1_13'),
    Type.Literal('ZEPPELIN-FLINK-2_0'),
    Type.Literal('FLINK-1_15'),
  ],
  { ref: 'RuntimeEnvironment' },
)

export type RuntimeEnvironment = Static<typeof RuntimeEnvironmentSchema>

export const ApplicationStatusSchema = Type.Union(
  [
    Type.Literal('DELETING'),
    Type.Literal('STARTING'),
    Type.Literal('STOPPING'),
    Type.Literal('READY'),
    Type.Literal('RUNNING'),
    Type.Literal('UPDATING'),
    Type.Literal('AUTOSCALING'),
    Type.Literal('FORCE_STOPPING'),
    Type.Literal('ROLLING_BACK'),
    Type.Literal('MAINTENANCE'),
    Type.Literal('ROLLED_BACK'),
  ],
  { ref: 'ApplicationStatus' },
)

export type ApplicationStatus = Static<typeof ApplicationStatusSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const SqlApplicationConfigurationDescriptionSchema = Type.Object(
  {
    InputDescriptions: Type.Optional(
      Type.Intersect([
        InputDescriptionsSchema,
        Type.Any({
          description:
            'The array of <a>InputDescription</a> objects describing the input streams used by the application.',
        }),
      ]),
    ),
    OutputDescriptions: Type.Optional(
      Type.Intersect([
        OutputDescriptionsSchema,
        Type.Any({
          description:
            'The array of <a>OutputDescription</a> objects describing the destination streams used by the application.',
        }),
      ]),
    ),
    ReferenceDataSourceDescriptions: Type.Optional(
      Type.Intersect([
        ReferenceDataSourceDescriptionsSchema,
        Type.Any({
          description:
            'The array of <a>ReferenceDataSourceDescription</a> objects describing the reference data sources used by the application.',
        }),
      ]),
    ),
  },
  {
    ref: 'SqlApplicationConfigurationDescription',
    description:
      'Describes the inputs, outputs, and reference data sources for a SQL-based Kinesis Data Analytics application.',
  },
)

export type SqlApplicationConfigurationDescription = Static<
  typeof SqlApplicationConfigurationDescriptionSchema
>

export const CodeContentTypeSchema = Type.Union(
  [Type.Literal('PLAINTEXT'), Type.Literal('ZIPFILE')],
  { ref: 'CodeContentType' },
)

export type CodeContentType = Static<typeof CodeContentTypeSchema>

export const TextContentSchema = Type.String({
  ref: 'TextContent',
  minLength: 0,
  maxLength: 102400,
})

export type TextContent = Static<typeof TextContentSchema>

export const CodeMD5Schema = Type.String({ ref: 'CodeMD5', minLength: 128, maxLength: 128 })

export type CodeMD5 = Static<typeof CodeMD5Schema>

export const CodeSizeSchema = Type.Integer({ ref: 'CodeSize', minimum: 0, maximum: 52428800 })

export type CodeSize = Static<typeof CodeSizeSchema>

export const ObjectVersionSchema = Type.String({
  ref: 'ObjectVersion',
  minLength: 0,
  maxLength: 1024,
})

export type ObjectVersion = Static<typeof ObjectVersionSchema>

export const S3ApplicationCodeLocationDescriptionSchema = Type.Object(
  {
    BucketARN: Type.Intersect([
      BucketARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) for the S3 bucket containing the application code.',
      }),
    ]),
    FileKey: Type.Intersect([
      FileKeySchema,
      Type.Any({ description: 'The file key for the object containing the application code.' }),
    ]),
    ObjectVersion: Type.Optional(
      Type.Intersect([
        ObjectVersionSchema,
        Type.Any({ description: 'The version of the object containing the application code.' }),
      ]),
    ),
  },
  {
    ref: 'S3ApplicationCodeLocationDescription',
    description: "Describes the location of an application's code stored in an S3 bucket.",
  },
)

export type S3ApplicationCodeLocationDescription = Static<
  typeof S3ApplicationCodeLocationDescriptionSchema
>

export const CodeContentDescriptionSchema = Type.Object(
  {
    TextContent: Type.Optional(
      Type.Intersect([TextContentSchema, Type.Any({ description: 'The text-format code' })]),
    ),
    CodeMD5: Type.Optional(
      Type.Intersect([
        CodeMD5Schema,
        Type.Any({ description: 'The checksum that can be used to validate zip-format code.' }),
      ]),
    ),
    CodeSize: Type.Optional(
      Type.Intersect([
        CodeSizeSchema,
        Type.Any({
          description:
            'The size in bytes of the application code. Can be used to validate zip-format code.',
        }),
      ]),
    ),
    S3ApplicationCodeLocationDescription: Type.Optional(
      Type.Intersect([
        S3ApplicationCodeLocationDescriptionSchema,
        Type.Any({
          description:
            'The S3 bucket Amazon Resource Name (ARN), file key, and object version of the application code stored in Amazon S3.',
        }),
      ]),
    ),
  },
  {
    ref: 'CodeContentDescription',
    description: 'Describes details about the code of a Kinesis Data Analytics application.',
  },
)

export type CodeContentDescription = Static<typeof CodeContentDescriptionSchema>

export const ApplicationCodeConfigurationDescriptionSchema = Type.Object(
  {
    CodeContentType: Type.Intersect([
      CodeContentTypeSchema,
      Type.Any({ description: 'Specifies whether the code content is in text or zip format.' }),
    ]),
    CodeContentDescription: Type.Optional(
      Type.Intersect([
        CodeContentDescriptionSchema,
        Type.Any({
          description: 'Describes details about the location and format of the application code.',
        }),
      ]),
    ),
  },
  {
    ref: 'ApplicationCodeConfigurationDescription',
    description: 'Describes code configuration for an application.',
  },
)

export type ApplicationCodeConfigurationDescription = Static<
  typeof ApplicationCodeConfigurationDescriptionSchema
>

export const ApplicationRestoreTypeSchema = Type.Union(
  [
    Type.Literal('SKIP_RESTORE_FROM_SNAPSHOT'),
    Type.Literal('RESTORE_FROM_LATEST_SNAPSHOT'),
    Type.Literal('RESTORE_FROM_CUSTOM_SNAPSHOT'),
  ],
  { ref: 'ApplicationRestoreType' },
)

export type ApplicationRestoreType = Static<typeof ApplicationRestoreTypeSchema>

export const SnapshotNameSchema = Type.String({
  ref: 'SnapshotName',
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 256,
})

export type SnapshotName = Static<typeof SnapshotNameSchema>

export const ApplicationRestoreConfigurationSchema = Type.Object(
  {
    ApplicationRestoreType: Type.Intersect([
      ApplicationRestoreTypeSchema,
      Type.Any({ description: 'Specifies how the application should be restored.' }),
    ]),
    SnapshotName: Type.Optional(
      Type.Intersect([
        SnapshotNameSchema,
        Type.Any({
          description:
            'The identifier of an existing snapshot of application state to use to restart an application. The application uses this value if <code>RESTORE_FROM_CUSTOM_SNAPSHOT</code> is specified for the <code>ApplicationRestoreType</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ApplicationRestoreConfiguration',
    description:
      'Specifies the method and snapshot to use when restarting an application using previously saved application state.',
  },
)

export type ApplicationRestoreConfiguration = Static<typeof ApplicationRestoreConfigurationSchema>

export const BooleanObjectSchema = Type.Boolean({ ref: 'BooleanObject' })

export type BooleanObject = Static<typeof BooleanObjectSchema>

export const FlinkRunConfigurationSchema = Type.Object(
  {
    AllowNonRestoredState: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description:
            '<p>When restoring from a snapshot, specifies whether the runtime is allowed to skip a state that cannot be mapped to the new program. This will happen if the program is updated between snapshots to remove stateful parameters, and state data in the snapshot no longer corresponds to valid application data. For more information, see <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/ops/state/savepoints.html#allowing-non-restored-state"> Allowing Non-Restored State</a> in the <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/">Apache Flink documentation</a>.</p> <note> <p>This value defaults to <code>false</code>. If you update your application without specifying this parameter, <code>AllowNonRestoredState</code> will be set to <code>false</code>, even if it was previously set to <code>true</code>.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'FlinkRunConfiguration',
    description:
      'Describes the starting parameters for a Flink-based Kinesis Data Analytics application.',
  },
)

export type FlinkRunConfiguration = Static<typeof FlinkRunConfigurationSchema>

export const RunConfigurationDescriptionSchema = Type.Object(
  {
    ApplicationRestoreConfigurationDescription: Type.Optional(
      Type.Intersect([
        ApplicationRestoreConfigurationSchema,
        Type.Any({ description: 'Describes the restore behavior of a restarting application.' }),
      ]),
    ),
    FlinkRunConfigurationDescription: Type.Optional(FlinkRunConfigurationSchema),
  },
  {
    ref: 'RunConfigurationDescription',
    description: 'Describes the starting properties for a Kinesis Data Analytics application.',
  },
)

export type RunConfigurationDescription = Static<typeof RunConfigurationDescriptionSchema>

export const ConfigurationTypeSchema = Type.Union(
  [Type.Literal('DEFAULT'), Type.Literal('CUSTOM')],
  { ref: 'ConfigurationType' },
)

export type ConfigurationType = Static<typeof ConfigurationTypeSchema>

export const CheckpointIntervalSchema = Type.Integer({ ref: 'CheckpointInterval', minimum: 1 })

export type CheckpointInterval = Static<typeof CheckpointIntervalSchema>

export const MinPauseBetweenCheckpointsSchema = Type.Integer({
  ref: 'MinPauseBetweenCheckpoints',
  minimum: 0,
})

export type MinPauseBetweenCheckpoints = Static<typeof MinPauseBetweenCheckpointsSchema>

export const CheckpointConfigurationDescriptionSchema = Type.Object(
  {
    ConfigurationType: Type.Optional(
      Type.Intersect([
        ConfigurationTypeSchema,
        Type.Any({
          description:
            '<p>Describes whether the application uses the default checkpointing behavior in Kinesis Data Analytics. </p> <note> <p>If this value is set to <code>DEFAULT</code>, the application will use the following values, even if they are set to other values using APIs or application code:</p> <ul> <li> <p> <b>CheckpointingEnabled:</b> true</p> </li> <li> <p> <b>CheckpointInterval:</b> 60000</p> </li> <li> <p> <b>MinPauseBetweenCheckpoints:</b> 5000</p> </li> </ul> </note>',
        }),
      ]),
    ),
    CheckpointingEnabled: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description:
            '<p>Describes whether checkpointing is enabled for a Flink-based Kinesis Data Analytics application.</p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>CheckpointingEnabled</code> value of <code>true</code>, even if this value is set to another value using this API or in application code.</p> </note>',
        }),
      ]),
    ),
    CheckpointInterval: Type.Optional(
      Type.Intersect([
        CheckpointIntervalSchema,
        Type.Any({
          description:
            '<p>Describes the interval in milliseconds between checkpoint operations. </p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>CheckpointInterval</code> value of 60000, even if this value is set to another value using this API or in application code.</p> </note>',
        }),
      ]),
    ),
    MinPauseBetweenCheckpoints: Type.Optional(
      Type.Intersect([
        MinPauseBetweenCheckpointsSchema,
        Type.Any({
          description:
            '<p>Describes the minimum time in milliseconds after a checkpoint operation completes that a new checkpoint operation can start. </p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>MinPauseBetweenCheckpoints</code> value of 5000, even if this value is set using this API or in application code.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'CheckpointConfigurationDescription',
    description:
      'Describes checkpointing parameters for a Flink-based Kinesis Data Analytics application.',
  },
)

export type CheckpointConfigurationDescription = Static<
  typeof CheckpointConfigurationDescriptionSchema
>

export const MetricsLevelSchema = Type.Union(
  [
    Type.Literal('APPLICATION'),
    Type.Literal('TASK'),
    Type.Literal('OPERATOR'),
    Type.Literal('PARALLELISM'),
  ],
  { ref: 'MetricsLevel' },
)

export type MetricsLevel = Static<typeof MetricsLevelSchema>

export const LogLevelSchema = Type.Union(
  [Type.Literal('INFO'), Type.Literal('WARN'), Type.Literal('ERROR'), Type.Literal('DEBUG')],
  { ref: 'LogLevel' },
)

export type LogLevel = Static<typeof LogLevelSchema>

export const MonitoringConfigurationDescriptionSchema = Type.Object(
  {
    ConfigurationType: Type.Optional(
      Type.Intersect([
        ConfigurationTypeSchema,
        Type.Any({
          description:
            'Describes whether to use the default CloudWatch logging configuration for an application.',
        }),
      ]),
    ),
    MetricsLevel: Type.Optional(
      Type.Intersect([
        MetricsLevelSchema,
        Type.Any({
          description: 'Describes the granularity of the CloudWatch Logs for an application.',
        }),
      ]),
    ),
    LogLevel: Type.Optional(
      Type.Intersect([
        LogLevelSchema,
        Type.Any({
          description: 'Describes the verbosity of the CloudWatch Logs for an application.',
        }),
      ]),
    ),
  },
  {
    ref: 'MonitoringConfigurationDescription',
    description: 'Describes configuration parameters for CloudWatch logging for an application.',
  },
)

export type MonitoringConfigurationDescription = Static<
  typeof MonitoringConfigurationDescriptionSchema
>

export const ParallelismSchema = Type.Integer({ ref: 'Parallelism', minimum: 1 })

export type Parallelism = Static<typeof ParallelismSchema>

export const ParallelismPerKPUSchema = Type.Integer({ ref: 'ParallelismPerKPU', minimum: 1 })

export type ParallelismPerKPU = Static<typeof ParallelismPerKPUSchema>

export const ParallelismConfigurationDescriptionSchema = Type.Object(
  {
    ConfigurationType: Type.Optional(
      Type.Intersect([
        ConfigurationTypeSchema,
        Type.Any({
          description:
            'Describes whether the application uses the default parallelism for the Kinesis Data Analytics service. ',
        }),
      ]),
    ),
    Parallelism: Type.Optional(
      Type.Intersect([
        ParallelismSchema,
        Type.Any({
          description:
            'Describes the initial number of parallel tasks that a Flink-based Kinesis Data Analytics application can perform. If <code>AutoScalingEnabled</code> is set to True, then Kinesis Data Analytics can increase the <code>CurrentParallelism</code> value in response to application load. The service can increase <code>CurrentParallelism</code> up to the maximum parallelism, which is <code>ParalellismPerKPU</code> times the maximum KPUs for the application. The maximum KPUs for an application is 32 by default, and can be increased by requesting a limit increase. If application load is reduced, the service can reduce the <code>CurrentParallelism</code> value down to the <code>Parallelism</code> setting.',
        }),
      ]),
    ),
    ParallelismPerKPU: Type.Optional(
      Type.Intersect([
        ParallelismPerKPUSchema,
        Type.Any({
          description:
            'Describes the number of parallel tasks that a Flink-based Kinesis Data Analytics application can perform per Kinesis Processing Unit (KPU) used by the application.',
        }),
      ]),
    ),
    CurrentParallelism: Type.Optional(
      Type.Intersect([
        ParallelismSchema,
        Type.Any({
          description:
            'Describes the current number of parallel tasks that a Flink-based Kinesis Data Analytics application can perform. If <code>AutoScalingEnabled</code> is set to True, Kinesis Data Analytics can increase this value in response to application load. The service can increase this value up to the maximum parallelism, which is <code>ParalellismPerKPU</code> times the maximum KPUs for the application. The maximum KPUs for an application is 32 by default, and can be increased by requesting a limit increase. If application load is reduced, the service can reduce the <code>CurrentParallelism</code> value down to the <code>Parallelism</code> setting.',
        }),
      ]),
    ),
    AutoScalingEnabled: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description:
            'Describes whether the Kinesis Data Analytics service can increase the parallelism of the application in response to increased throughput.',
        }),
      ]),
    ),
  },
  {
    ref: 'ParallelismConfigurationDescription',
    description:
      'Describes parameters for how a Flink-based Kinesis Data Analytics application executes multiple tasks simultaneously.',
  },
)

export type ParallelismConfigurationDescription = Static<
  typeof ParallelismConfigurationDescriptionSchema
>

export const JobPlanDescriptionSchema = Type.String({ ref: 'JobPlanDescription' })

export type JobPlanDescription = Static<typeof JobPlanDescriptionSchema>

export const FlinkApplicationConfigurationDescriptionSchema = Type.Object(
  {
    CheckpointConfigurationDescription: Type.Optional(
      Type.Intersect([
        CheckpointConfigurationDescriptionSchema,
        Type.Any({
          description:
            "Describes an application's checkpointing configuration. Checkpointing is the process of persisting application state for fault tolerance.",
        }),
      ]),
    ),
    MonitoringConfigurationDescription: Type.Optional(
      Type.Intersect([
        MonitoringConfigurationDescriptionSchema,
        Type.Any({
          description:
            'Describes configuration parameters for Amazon CloudWatch logging for an application.',
        }),
      ]),
    ),
    ParallelismConfigurationDescription: Type.Optional(
      Type.Intersect([
        ParallelismConfigurationDescriptionSchema,
        Type.Any({
          description:
            'Describes parameters for how an application executes multiple tasks simultaneously.',
        }),
      ]),
    ),
    JobPlanDescription: Type.Optional(
      Type.Intersect([
        JobPlanDescriptionSchema,
        Type.Any({
          description:
            'The job plan for an application. For more information about the job plan, see <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/internals/job_scheduling.html">Jobs and Scheduling</a> in the <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/">Apache Flink Documentation</a>. To retrieve the job plan for the application, use the <a>DescribeApplicationRequest$IncludeAdditionalDetails</a> parameter of the <a>DescribeApplication</a> operation.',
        }),
      ]),
    ),
  },
  {
    ref: 'FlinkApplicationConfigurationDescription',
    description:
      'Describes configuration parameters for a Flink-based Kinesis Data Analytics application.',
  },
)

export type FlinkApplicationConfigurationDescription = Static<
  typeof FlinkApplicationConfigurationDescriptionSchema
>

export const PropertyValueSchema = Type.String({
  ref: 'PropertyValue',
  minLength: 1,
  maxLength: 2048,
})

export type PropertyValue = Static<typeof PropertyValueSchema>

export const PropertyMapSchema = Type.Record(Type.String(), PropertyValueSchema, {
  ref: 'PropertyMap',
  minProperties: 1,
  maxProperties: 50,
})

export type PropertyMap = Static<typeof PropertyMapSchema>

export const PropertyGroupSchema = Type.Object(
  {
    PropertyGroupId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'Describes the key of an application execution property key-value pair.',
      }),
    ]),
    PropertyMap: Type.Intersect([
      PropertyMapSchema,
      Type.Any({
        description: 'Describes the value of an application execution property key-value pair.',
      }),
    ]),
  },
  { ref: 'PropertyGroup', description: 'Property key-value pairs passed into an application.' },
)

export type PropertyGroup = Static<typeof PropertyGroupSchema>

export const PropertyGroupsSchema = Type.Array(PropertyGroupSchema, {
  ref: 'PropertyGroups',
  maxItems: 50,
})

export type PropertyGroups = Static<typeof PropertyGroupsSchema>

export const EnvironmentPropertyDescriptionsSchema = Type.Object(
  {
    PropertyGroupDescriptions: Type.Optional(
      Type.Intersect([
        PropertyGroupsSchema,
        Type.Any({ description: 'Describes the execution property groups.' }),
      ]),
    ),
  },
  {
    ref: 'EnvironmentPropertyDescriptions',
    description: 'Describes the execution properties for an Apache Flink runtime.',
  },
)

export type EnvironmentPropertyDescriptions = Static<typeof EnvironmentPropertyDescriptionsSchema>

export const ApplicationSnapshotConfigurationDescriptionSchema = Type.Object(
  {
    SnapshotsEnabled: Type.Intersect([
      BooleanObjectSchema,
      Type.Any({
        description:
          'Describes whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
      }),
    ]),
  },
  {
    ref: 'ApplicationSnapshotConfigurationDescription',
    description:
      'Describes whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
  },
)

export type ApplicationSnapshotConfigurationDescription = Static<
  typeof ApplicationSnapshotConfigurationDescriptionSchema
>

export const VpcConfigurationDescriptionsSchema = Type.Array(VpcConfigurationDescriptionSchema, {
  ref: 'VpcConfigurationDescriptions',
})

export type VpcConfigurationDescriptions = Static<typeof VpcConfigurationDescriptionsSchema>

export const ZeppelinMonitoringConfigurationDescriptionSchema = Type.Object(
  {
    LogLevel: Type.Optional(
      Type.Intersect([
        LogLevelSchema,
        Type.Any({
          description: 'Describes the verbosity of the CloudWatch Logs for an application.',
        }),
      ]),
    ),
  },
  {
    ref: 'ZeppelinMonitoringConfigurationDescription',
    description:
      'The monitoring configuration for Apache Zeppelin within a Kinesis Data Analytics Studio notebook.',
  },
)

export type ZeppelinMonitoringConfigurationDescription = Static<
  typeof ZeppelinMonitoringConfigurationDescriptionSchema
>

export const DatabaseARNSchema = Type.String({
  ref: 'DatabaseARN',
  pattern: 'arn:.*',
  minLength: 1,
  maxLength: 2048,
})

export type DatabaseARN = Static<typeof DatabaseARNSchema>

export const GlueDataCatalogConfigurationDescriptionSchema = Type.Object(
  {
    DatabaseARN: Type.Intersect([
      DatabaseARNSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the database.' }),
    ]),
  },
  {
    ref: 'GlueDataCatalogConfigurationDescription',
    description:
      'The configuration of the Glue Data Catalog that you use for Apache Flink SQL queries and table API transforms that you write in an application.',
  },
)

export type GlueDataCatalogConfigurationDescription = Static<
  typeof GlueDataCatalogConfigurationDescriptionSchema
>

export const CatalogConfigurationDescriptionSchema = Type.Object(
  {
    GlueDataCatalogConfigurationDescription: Type.Intersect([
      GlueDataCatalogConfigurationDescriptionSchema,
      Type.Any({
        description:
          'The configuration parameters for the default Amazon Glue database. You use this database for SQL queries that you write in a Kinesis Data Analytics Studio notebook.',
      }),
    ]),
  },
  {
    ref: 'CatalogConfigurationDescription',
    description:
      'The configuration parameters for the default Amazon Glue database. You use this database for Apache Flink SQL queries and table API transforms that you write in a Kinesis Data Analytics Studio notebook.',
  },
)

export type CatalogConfigurationDescription = Static<typeof CatalogConfigurationDescriptionSchema>

export const BasePathSchema = Type.String({
  ref: 'BasePath',
  pattern: "[a-zA-Z0-9/!-_.*'()]+",
  minLength: 1,
  maxLength: 1024,
})

export type BasePath = Static<typeof BasePathSchema>

export const S3ContentBaseLocationDescriptionSchema = Type.Object(
  {
    BucketARN: Type.Intersect([
      BucketARNSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the S3 bucket.' }),
    ]),
    BasePath: Type.Optional(
      Type.Intersect([
        BasePathSchema,
        Type.Any({ description: 'The base path for the S3 bucket.' }),
      ]),
    ),
  },
  {
    ref: 'S3ContentBaseLocationDescription',
    description: 'The description of the S3 base location that holds the application.',
  },
)

export type S3ContentBaseLocationDescription = Static<typeof S3ContentBaseLocationDescriptionSchema>

export const DeployAsApplicationConfigurationDescriptionSchema = Type.Object(
  {
    S3ContentLocationDescription: Type.Intersect([
      S3ContentBaseLocationDescriptionSchema,
      Type.Any({
        description:
          'The location that holds the data required to specify an Amazon Data Analytics application.',
      }),
    ]),
  },
  {
    ref: 'DeployAsApplicationConfigurationDescription',
    description:
      'The configuration information required to deploy an Amazon Data Analytics Studio notebook as an application with durable state.',
  },
)

export type DeployAsApplicationConfigurationDescription = Static<
  typeof DeployAsApplicationConfigurationDescriptionSchema
>

export const ArtifactTypeSchema = Type.Union(
  [Type.Literal('UDF'), Type.Literal('DEPENDENCY_JAR')],
  { ref: 'ArtifactType' },
)

export type ArtifactType = Static<typeof ArtifactTypeSchema>

export const S3ContentLocationSchema = Type.Object(
  {
    BucketARN: Type.Intersect([
      BucketARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) for the S3 bucket containing the application code.',
      }),
    ]),
    FileKey: Type.Intersect([
      FileKeySchema,
      Type.Any({ description: 'The file key for the object containing the application code.' }),
    ]),
    ObjectVersion: Type.Optional(
      Type.Intersect([
        ObjectVersionSchema,
        Type.Any({ description: 'The version of the object containing the application code.' }),
      ]),
    ),
  },
  {
    ref: 'S3ContentLocation',
    description:
      'For a Kinesis Data Analytics application provides a description of an Amazon S3 object, including the Amazon Resource Name (ARN) of the S3 bucket, the name of the Amazon S3 object that contains the data, and the version number of the Amazon S3 object that contains the data. ',
  },
)

export type S3ContentLocation = Static<typeof S3ContentLocationSchema>

export const MavenGroupIdSchema = Type.String({
  ref: 'MavenGroupId',
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 256,
})

export type MavenGroupId = Static<typeof MavenGroupIdSchema>

export const MavenArtifactIdSchema = Type.String({
  ref: 'MavenArtifactId',
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 256,
})

export type MavenArtifactId = Static<typeof MavenArtifactIdSchema>

export const MavenVersionSchema = Type.String({
  ref: 'MavenVersion',
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 256,
})

export type MavenVersion = Static<typeof MavenVersionSchema>

export const MavenReferenceSchema = Type.Object(
  {
    GroupId: Type.Intersect([
      MavenGroupIdSchema,
      Type.Any({ description: 'The group ID of the Maven reference.' }),
    ]),
    ArtifactId: Type.Intersect([
      MavenArtifactIdSchema,
      Type.Any({ description: 'The artifact ID of the Maven reference.' }),
    ]),
    Version: Type.Intersect([
      MavenVersionSchema,
      Type.Any({ description: 'The version of the Maven reference.' }),
    ]),
  },
  {
    ref: 'MavenReference',
    description:
      'The information required to specify a Maven reference. You can use Maven references to specify dependency JAR files.',
  },
)

export type MavenReference = Static<typeof MavenReferenceSchema>

export const CustomArtifactConfigurationDescriptionSchema = Type.Object(
  {
    ArtifactType: Type.Optional(
      Type.Intersect([
        ArtifactTypeSchema,
        Type.Any({
          description:
            ' <code>UDF</code> stands for user-defined functions. This type of artifact must be in an S3 bucket. A <code>DEPENDENCY_JAR</code> can be in either Maven or an S3 bucket.',
        }),
      ]),
    ),
    S3ContentLocationDescription: Type.Optional(S3ContentLocationSchema),
    MavenReferenceDescription: Type.Optional(
      Type.Intersect([
        MavenReferenceSchema,
        Type.Any({
          description: 'The parameters that are required to specify a Maven dependency.',
        }),
      ]),
    ),
  },
  {
    ref: 'CustomArtifactConfigurationDescription',
    description: 'Specifies a dependency JAR or a JAR of user-defined functions.',
  },
)

export type CustomArtifactConfigurationDescription = Static<
  typeof CustomArtifactConfigurationDescriptionSchema
>

export const CustomArtifactsConfigurationDescriptionListSchema = Type.Array(
  CustomArtifactConfigurationDescriptionSchema,
  { ref: 'CustomArtifactsConfigurationDescriptionList', maxItems: 50 },
)

export type CustomArtifactsConfigurationDescriptionList = Static<
  typeof CustomArtifactsConfigurationDescriptionListSchema
>

export const ZeppelinApplicationConfigurationDescriptionSchema = Type.Object(
  {
    MonitoringConfigurationDescription: Type.Intersect([
      ZeppelinMonitoringConfigurationDescriptionSchema,
      Type.Any({
        description: 'The monitoring configuration of a Kinesis Data Analytics Studio notebook.',
      }),
    ]),
    CatalogConfigurationDescription: Type.Optional(
      Type.Intersect([
        CatalogConfigurationDescriptionSchema,
        Type.Any({
          description:
            'The Amazon Glue Data Catalog that is associated with the Kinesis Data Analytics Studio notebook.',
        }),
      ]),
    ),
    DeployAsApplicationConfigurationDescription: Type.Optional(
      Type.Intersect([
        DeployAsApplicationConfigurationDescriptionSchema,
        Type.Any({
          description:
            'The parameters required to deploy a Kinesis Data Analytics Studio notebook as an application with durable state.',
        }),
      ]),
    ),
    CustomArtifactsConfigurationDescription: Type.Optional(
      Type.Intersect([
        CustomArtifactsConfigurationDescriptionListSchema,
        Type.Any({
          description: 'Custom artifacts are dependency JARs and user-defined functions (UDF).',
        }),
      ]),
    ),
  },
  {
    ref: 'ZeppelinApplicationConfigurationDescription',
    description: 'The configuration of a Kinesis Data Analytics Studio notebook.',
  },
)

export type ZeppelinApplicationConfigurationDescription = Static<
  typeof ZeppelinApplicationConfigurationDescriptionSchema
>

export const ApplicationConfigurationDescriptionSchema = Type.Object(
  {
    SqlApplicationConfigurationDescription: Type.Optional(
      Type.Intersect([
        SqlApplicationConfigurationDescriptionSchema,
        Type.Any({
          description:
            'The details about inputs, outputs, and reference data sources for a SQL-based Kinesis Data Analytics application.',
        }),
      ]),
    ),
    ApplicationCodeConfigurationDescription: Type.Optional(
      Type.Intersect([
        ApplicationCodeConfigurationDescriptionSchema,
        Type.Any({
          description:
            'The details about the application code for a Flink-based Kinesis Data Analytics application.',
        }),
      ]),
    ),
    RunConfigurationDescription: Type.Optional(
      Type.Intersect([
        RunConfigurationDescriptionSchema,
        Type.Any({
          description:
            'The details about the starting properties for a Kinesis Data Analytics application.',
        }),
      ]),
    ),
    FlinkApplicationConfigurationDescription: Type.Optional(
      Type.Intersect([
        FlinkApplicationConfigurationDescriptionSchema,
        Type.Any({
          description: 'The details about a Flink-based Kinesis Data Analytics application.',
        }),
      ]),
    ),
    EnvironmentPropertyDescriptions: Type.Optional(
      Type.Intersect([
        EnvironmentPropertyDescriptionsSchema,
        Type.Any({
          description:
            'Describes execution properties for a Flink-based Kinesis Data Analytics application.',
        }),
      ]),
    ),
    ApplicationSnapshotConfigurationDescription: Type.Optional(
      Type.Intersect([
        ApplicationSnapshotConfigurationDescriptionSchema,
        Type.Any({
          description:
            'Describes whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
        }),
      ]),
    ),
    VpcConfigurationDescriptions: Type.Optional(
      Type.Intersect([
        VpcConfigurationDescriptionsSchema,
        Type.Any({
          description:
            'The array of descriptions of VPC configurations available to the application.',
        }),
      ]),
    ),
    ZeppelinApplicationConfigurationDescription: Type.Optional(
      Type.Intersect([
        ZeppelinApplicationConfigurationDescriptionSchema,
        Type.Any({
          description: 'The configuration parameters for a Kinesis Data Analytics Studio notebook.',
        }),
      ]),
    ),
  },
  {
    ref: 'ApplicationConfigurationDescription',
    description:
      'Describes details about the application code and starting parameters for a Kinesis Data Analytics application.',
  },
)

export type ApplicationConfigurationDescription = Static<
  typeof ApplicationConfigurationDescriptionSchema
>

export const ApplicationMaintenanceWindowStartTimeSchema = Type.String({
  ref: 'ApplicationMaintenanceWindowStartTime',
  pattern: '([01][0-9]|2[0-3]):[0-5][0-9]',
  minLength: 5,
  maxLength: 5,
})

export type ApplicationMaintenanceWindowStartTime = Static<
  typeof ApplicationMaintenanceWindowStartTimeSchema
>

export const ApplicationMaintenanceWindowEndTimeSchema = Type.String({
  ref: 'ApplicationMaintenanceWindowEndTime',
  pattern: '([01][0-9]|2[0-3]):[0-5][0-9]',
  minLength: 5,
  maxLength: 5,
})

export type ApplicationMaintenanceWindowEndTime = Static<
  typeof ApplicationMaintenanceWindowEndTimeSchema
>

export const ApplicationMaintenanceConfigurationDescriptionSchema = Type.Object(
  {
    ApplicationMaintenanceWindowStartTime: Type.Intersect([
      ApplicationMaintenanceWindowStartTimeSchema,
      Type.Any({ description: 'The start time for the maintenance window.' }),
    ]),
    ApplicationMaintenanceWindowEndTime: Type.Intersect([
      ApplicationMaintenanceWindowEndTimeSchema,
      Type.Any({ description: 'The end time for the maintenance window.' }),
    ]),
  },
  {
    ref: 'ApplicationMaintenanceConfigurationDescription',
    description: 'The details of the maintenance configuration for the application.',
  },
)

export type ApplicationMaintenanceConfigurationDescription = Static<
  typeof ApplicationMaintenanceConfigurationDescriptionSchema
>

export const ApplicationModeSchema = Type.Union(
  [Type.Literal('STREAMING'), Type.Literal('INTERACTIVE')],
  { ref: 'ApplicationMode' },
)

export type ApplicationMode = Static<typeof ApplicationModeSchema>

export const ApplicationDetailSchema = Type.Object(
  {
    ApplicationARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({ description: 'The ARN of the application.' }),
    ]),
    ApplicationDescription: Type.Optional(
      Type.Intersect([
        ApplicationDescriptionSchema,
        Type.Any({ description: 'The description of the application.' }),
      ]),
    ),
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'The name of the application.' }),
    ]),
    RuntimeEnvironment: Type.Intersect([
      RuntimeEnvironmentSchema,
      Type.Any({ description: 'The runtime environment for the application.' }),
    ]),
    ServiceExecutionRole: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            'Specifies the IAM role that the application uses to access external resources.',
        }),
      ]),
    ),
    ApplicationStatus: Type.Intersect([
      ApplicationStatusSchema,
      Type.Any({ description: 'The status of the application.' }),
    ]),
    ApplicationVersionId: Type.Intersect([
      ApplicationVersionIdSchema,
      Type.Any({
        description:
          'Provides the current application version. Kinesis Data Analytics updates the <code>ApplicationVersionId</code> each time you update the application.',
      }),
    ]),
    CreateTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The current timestamp when the application was created.' }),
      ]),
    ),
    LastUpdateTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The current timestamp when the application was last updated.' }),
      ]),
    ),
    ApplicationConfigurationDescription: Type.Optional(
      Type.Intersect([
        ApplicationConfigurationDescriptionSchema,
        Type.Any({
          description:
            'Describes details about the application code and starting parameters for a Kinesis Data Analytics application.',
        }),
      ]),
    ),
    CloudWatchLoggingOptionDescriptions: Type.Optional(
      Type.Intersect([
        CloudWatchLoggingOptionDescriptionsSchema,
        Type.Any({ description: 'Describes the application Amazon CloudWatch logging options.' }),
      ]),
    ),
    ApplicationMaintenanceConfigurationDescription: Type.Optional(
      Type.Intersect([
        ApplicationMaintenanceConfigurationDescriptionSchema,
        Type.Any({
          description: 'The details of the maintenance configuration for the application.',
        }),
      ]),
    ),
    ApplicationVersionUpdatedFrom: Type.Optional(
      Type.Intersect([
        ApplicationVersionIdSchema,
        Type.Any({
          description:
            'The previous application version before the latest application update. <a>RollbackApplication</a> reverts the application to this version.',
        }),
      ]),
    ),
    ApplicationVersionRolledBackFrom: Type.Optional(
      Type.Intersect([
        ApplicationVersionIdSchema,
        Type.Any({
          description:
            'If you reverted the application using <a>RollbackApplication</a>, the application version when <code>RollbackApplication</code> was called.',
        }),
      ]),
    ),
    ConditionalToken: Type.Optional(
      Type.Intersect([
        ConditionalTokenSchema,
        Type.Any({
          description: 'A value you use to implement strong concurrency for application updates.',
        }),
      ]),
    ),
    ApplicationVersionRolledBackTo: Type.Optional(
      Type.Intersect([
        ApplicationVersionIdSchema,
        Type.Any({ description: 'The version to which you want to roll back the application.' }),
      ]),
    ),
    ApplicationMode: Type.Optional(
      Type.Intersect([
        ApplicationModeSchema,
        Type.Any({
          description:
            'To create a Kinesis Data Analytics Studio notebook, you must set the mode to <code>INTERACTIVE</code>. However, for a Kinesis Data Analytics for Apache Flink application, the mode is optional.',
        }),
      ]),
    ),
  },
  {
    ref: 'ApplicationDetail',
    description:
      'Describes the application, including the application Amazon Resource Name (ARN), status, latest version, and input and output configurations.',
  },
)

export type ApplicationDetail = Static<typeof ApplicationDetailSchema>

export const CreateApplicationResponseSchema = Type.Object(
  {
    ApplicationDetail: Type.Intersect([
      ApplicationDetailSchema,
      Type.Any({
        description:
          'In response to your <code>CreateApplication</code> request, Kinesis Data Analytics returns a response with details of the application it created.',
      }),
    ]),
  },
  { ref: 'CreateApplicationResponse' },
)

export type CreateApplicationResponse = Static<typeof CreateApplicationResponseSchema>

export const InputsSchema = Type.Array(InputSchema, { ref: 'Inputs' })

export type Inputs = Static<typeof InputsSchema>

export const OutputsSchema = Type.Array(OutputSchema, { ref: 'Outputs' })

export type Outputs = Static<typeof OutputsSchema>

export const ReferenceDataSourcesSchema = Type.Array(ReferenceDataSourceSchema, {
  ref: 'ReferenceDataSources',
})

export type ReferenceDataSources = Static<typeof ReferenceDataSourcesSchema>

export const SqlApplicationConfigurationSchema = Type.Object(
  {
    Inputs: Type.Optional(
      Type.Intersect([
        InputsSchema,
        Type.Any({
          description:
            'The array of <a>Input</a> objects describing the input streams used by the application.',
        }),
      ]),
    ),
    Outputs: Type.Optional(
      Type.Intersect([
        OutputsSchema,
        Type.Any({
          description:
            'The array of <a>Output</a> objects describing the destination streams used by the application.',
        }),
      ]),
    ),
    ReferenceDataSources: Type.Optional(
      Type.Intersect([
        ReferenceDataSourcesSchema,
        Type.Any({
          description:
            'The array of <a>ReferenceDataSource</a> objects describing the reference data sources used by the application.',
        }),
      ]),
    ),
  },
  {
    ref: 'SqlApplicationConfiguration',
    description:
      'Describes the inputs, outputs, and reference data sources for a SQL-based Kinesis Data Analytics application.',
  },
)

export type SqlApplicationConfiguration = Static<typeof SqlApplicationConfigurationSchema>

export const CheckpointConfigurationSchema = Type.Object(
  {
    ConfigurationType: Type.Intersect([
      ConfigurationTypeSchema,
      Type.Any({
        description:
          "<p>Describes whether the application uses Kinesis Data Analytics' default checkpointing behavior. You must set this property to <code>CUSTOM</code> in order to set the <code>CheckpointingEnabled</code>, <code>CheckpointInterval</code>, or <code>MinPauseBetweenCheckpoints</code> parameters.</p> <note> <p>If this value is set to <code>DEFAULT</code>, the application will use the following values, even if they are set to other values using APIs or application code:</p> <ul> <li> <p> <b>CheckpointingEnabled:</b> true</p> </li> <li> <p> <b>CheckpointInterval:</b> 60000</p> </li> <li> <p> <b>MinPauseBetweenCheckpoints:</b> 5000</p> </li> </ul> </note>",
      }),
    ]),
    CheckpointingEnabled: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description:
            '<p>Describes whether checkpointing is enabled for a Flink-based Kinesis Data Analytics application.</p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>CheckpointingEnabled</code> value of <code>true</code>, even if this value is set to another value using this API or in application code.</p> </note>',
        }),
      ]),
    ),
    CheckpointInterval: Type.Optional(
      Type.Intersect([
        CheckpointIntervalSchema,
        Type.Any({
          description:
            '<p>Describes the interval in milliseconds between checkpoint operations. </p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>CheckpointInterval</code> value of 60000, even if this value is set to another value using this API or in application code.</p> </note>',
        }),
      ]),
    ),
    MinPauseBetweenCheckpoints: Type.Optional(
      Type.Intersect([
        MinPauseBetweenCheckpointsSchema,
        Type.Any({
          description:
            '<p>Describes the minimum time in milliseconds after a checkpoint operation completes that a new checkpoint operation can start. If a checkpoint operation takes longer than the <code>CheckpointInterval</code>, the application otherwise performs continual checkpoint operations. For more information, see <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/ops/state/large_state_tuning.html#tuning-checkpointing"> Tuning Checkpointing</a> in the <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/">Apache Flink Documentation</a>.</p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>MinPauseBetweenCheckpoints</code> value of 5000, even if this value is set using this API or in application code.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'CheckpointConfiguration',
    description:
      'Describes an application\'s checkpointing configuration. Checkpointing is the process of persisting application state for fault tolerance. For more information, see <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/concepts/programming-model.html#checkpoints-for-fault-tolerance"> Checkpoints for Fault Tolerance</a> in the <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/">Apache Flink Documentation</a>.',
  },
)

export type CheckpointConfiguration = Static<typeof CheckpointConfigurationSchema>

export const MonitoringConfigurationSchema = Type.Object(
  {
    ConfigurationType: Type.Intersect([
      ConfigurationTypeSchema,
      Type.Any({
        description:
          'Describes whether to use the default CloudWatch logging configuration for an application. You must set this property to <code>CUSTOM</code> in order to set the <code>LogLevel</code> or <code>MetricsLevel</code> parameters.',
      }),
    ]),
    MetricsLevel: Type.Optional(
      Type.Intersect([
        MetricsLevelSchema,
        Type.Any({
          description:
            'Describes the granularity of the CloudWatch Logs for an application. The <code>Parallelism</code> level is not recommended for applications with a Parallelism over 64 due to excessive costs.',
        }),
      ]),
    ),
    LogLevel: Type.Optional(
      Type.Intersect([
        LogLevelSchema,
        Type.Any({
          description: 'Describes the verbosity of the CloudWatch Logs for an application.',
        }),
      ]),
    ),
  },
  {
    ref: 'MonitoringConfiguration',
    description:
      'Describes configuration parameters for Amazon CloudWatch logging for an application. For more information about CloudWatch logging, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/java/monitoring-overview.html">Monitoring</a>.',
  },
)

export type MonitoringConfiguration = Static<typeof MonitoringConfigurationSchema>

export const ParallelismConfigurationSchema = Type.Object(
  {
    ConfigurationType: Type.Intersect([
      ConfigurationTypeSchema,
      Type.Any({
        description:
          "Describes whether the application uses the default parallelism for the Kinesis Data Analytics service. You must set this property to <code>CUSTOM</code> in order to change your application's <code>AutoScalingEnabled</code>, <code>Parallelism</code>, or <code>ParallelismPerKPU</code> properties.",
      }),
    ]),
    Parallelism: Type.Optional(
      Type.Intersect([
        ParallelismSchema,
        Type.Any({
          description:
            'Describes the initial number of parallel tasks that a Flink-based Kinesis Data Analytics application can perform. If <code>AutoScalingEnabled</code> is set to True, Kinesis Data Analytics increases the <code>CurrentParallelism</code> value in response to application load. The service can increase the <code>CurrentParallelism</code> value up to the maximum parallelism, which is <code>ParalellismPerKPU</code> times the maximum KPUs for the application. The maximum KPUs for an application is 32 by default, and can be increased by requesting a limit increase. If application load is reduced, the service can reduce the <code>CurrentParallelism</code> value down to the <code>Parallelism</code> setting.',
        }),
      ]),
    ),
    ParallelismPerKPU: Type.Optional(
      Type.Intersect([
        ParallelismPerKPUSchema,
        Type.Any({
          description:
            'Describes the number of parallel tasks that a Flink-based Kinesis Data Analytics application can perform per Kinesis Processing Unit (KPU) used by the application. For more information about KPUs, see <a href="http://aws.amazon.com/kinesis/data-analytics/pricing/">Amazon Kinesis Data Analytics Pricing</a>.',
        }),
      ]),
    ),
    AutoScalingEnabled: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description:
            'Describes whether the Kinesis Data Analytics service can increase the parallelism of the application in response to increased throughput.',
        }),
      ]),
    ),
  },
  {
    ref: 'ParallelismConfiguration',
    description:
      'Describes parameters for how a Flink-based Kinesis Data Analytics application executes multiple tasks simultaneously. For more information about parallelism, see <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/dev/parallel.html">Parallel Execution</a> in the <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/">Apache Flink Documentation</a>.',
  },
)

export type ParallelismConfiguration = Static<typeof ParallelismConfigurationSchema>

export const FlinkApplicationConfigurationSchema = Type.Object(
  {
    CheckpointConfiguration: Type.Optional(
      Type.Intersect([
        CheckpointConfigurationSchema,
        Type.Any({
          description:
            'Describes an application\'s checkpointing configuration. Checkpointing is the process of persisting application state for fault tolerance. For more information, see <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/concepts/programming-model.html#checkpoints-for-fault-tolerance"> Checkpoints for Fault Tolerance</a> in the <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/">Apache Flink Documentation</a>. ',
        }),
      ]),
    ),
    MonitoringConfiguration: Type.Optional(
      Type.Intersect([
        MonitoringConfigurationSchema,
        Type.Any({
          description:
            'Describes configuration parameters for Amazon CloudWatch logging for an application.',
        }),
      ]),
    ),
    ParallelismConfiguration: Type.Optional(
      Type.Intersect([
        ParallelismConfigurationSchema,
        Type.Any({
          description:
            'Describes parameters for how an application executes multiple tasks simultaneously.',
        }),
      ]),
    ),
  },
  {
    ref: 'FlinkApplicationConfiguration',
    description:
      'Describes configuration parameters for a Flink-based Kinesis Data Analytics application or a Studio notebook.',
  },
)

export type FlinkApplicationConfiguration = Static<typeof FlinkApplicationConfigurationSchema>

export const EnvironmentPropertiesSchema = Type.Object(
  {
    PropertyGroups: Type.Intersect([
      PropertyGroupsSchema,
      Type.Any({ description: 'Describes the execution property groups.' }),
    ]),
  },
  {
    ref: 'EnvironmentProperties',
    description:
      'Describes execution properties for a Flink-based Kinesis Data Analytics application.',
  },
)

export type EnvironmentProperties = Static<typeof EnvironmentPropertiesSchema>

export const ZipFileContentSchema = Type.String({
  ref: 'ZipFileContent',
  minLength: 0,
  maxLength: 52428800,
})

export type ZipFileContent = Static<typeof ZipFileContentSchema>

export const CodeContentSchema = Type.Object(
  {
    TextContent: Type.Optional(
      Type.Intersect([
        TextContentSchema,
        Type.Any({
          description: 'The text-format code for a Flink-based Kinesis Data Analytics application.',
        }),
      ]),
    ),
    ZipFileContent: Type.Optional(
      Type.Intersect([
        ZipFileContentSchema,
        Type.Any({
          description: 'The zip-format code for a Flink-based Kinesis Data Analytics application.',
        }),
      ]),
    ),
    S3ContentLocation: Type.Optional(
      Type.Intersect([
        S3ContentLocationSchema,
        Type.Any({
          description: 'Information about the Amazon S3 bucket that contains the application code.',
        }),
      ]),
    ),
  },
  {
    ref: 'CodeContent',
    description:
      'Specifies either the application code, or the location of the application code, for a Flink-based Kinesis Data Analytics application. ',
  },
)

export type CodeContent = Static<typeof CodeContentSchema>

export const ApplicationCodeConfigurationSchema = Type.Object(
  {
    CodeContent: Type.Optional(
      Type.Intersect([
        CodeContentSchema,
        Type.Any({ description: 'The location and type of the application code.' }),
      ]),
    ),
    CodeContentType: Type.Intersect([
      CodeContentTypeSchema,
      Type.Any({ description: 'Specifies whether the code content is in text or zip format.' }),
    ]),
  },
  {
    ref: 'ApplicationCodeConfiguration',
    description: 'Describes code configuration for an application.',
  },
)

export type ApplicationCodeConfiguration = Static<typeof ApplicationCodeConfigurationSchema>

export const ApplicationSnapshotConfigurationSchema = Type.Object(
  {
    SnapshotsEnabled: Type.Intersect([
      BooleanObjectSchema,
      Type.Any({
        description:
          'Describes whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
      }),
    ]),
  },
  {
    ref: 'ApplicationSnapshotConfiguration',
    description:
      'Describes whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
  },
)

export type ApplicationSnapshotConfiguration = Static<typeof ApplicationSnapshotConfigurationSchema>

export const VpcConfigurationsSchema = Type.Array(VpcConfigurationSchema, {
  ref: 'VpcConfigurations',
})

export type VpcConfigurations = Static<typeof VpcConfigurationsSchema>

export const ZeppelinMonitoringConfigurationSchema = Type.Object(
  {
    LogLevel: Type.Intersect([
      LogLevelSchema,
      Type.Any({ description: 'The verbosity of the CloudWatch Logs for an application.' }),
    ]),
  },
  {
    ref: 'ZeppelinMonitoringConfiguration',
    description:
      'Describes configuration parameters for Amazon CloudWatch logging for a Kinesis Data Analytics Studio notebook. For more information about CloudWatch logging, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/java/monitoring-overview.html">Monitoring</a>.',
  },
)

export type ZeppelinMonitoringConfiguration = Static<typeof ZeppelinMonitoringConfigurationSchema>

export const GlueDataCatalogConfigurationSchema = Type.Object(
  {
    DatabaseARN: Type.Intersect([
      DatabaseARNSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the database.' }),
    ]),
  },
  {
    ref: 'GlueDataCatalogConfiguration',
    description:
      'The configuration of the Glue Data Catalog that you use for Apache Flink SQL queries and table API transforms that you write in an application.',
  },
)

export type GlueDataCatalogConfiguration = Static<typeof GlueDataCatalogConfigurationSchema>

export const CatalogConfigurationSchema = Type.Object(
  {
    GlueDataCatalogConfiguration: Type.Intersect([
      GlueDataCatalogConfigurationSchema,
      Type.Any({
        description:
          'The configuration parameters for the default Amazon Glue database. You use this database for Apache Flink SQL queries and table API transforms that you write in a Kinesis Data Analytics Studio notebook.',
      }),
    ]),
  },
  {
    ref: 'CatalogConfiguration',
    description:
      'The configuration parameters for the default Amazon Glue database. You use this database for SQL queries that you write in a Kinesis Data Analytics Studio notebook.',
  },
)

export type CatalogConfiguration = Static<typeof CatalogConfigurationSchema>

export const S3ContentBaseLocationSchema = Type.Object(
  {
    BucketARN: Type.Intersect([
      BucketARNSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the S3 bucket.' }),
    ]),
    BasePath: Type.Optional(
      Type.Intersect([
        BasePathSchema,
        Type.Any({ description: 'The base path for the S3 bucket.' }),
      ]),
    ),
  },
  {
    ref: 'S3ContentBaseLocation',
    description: 'The S3 bucket that holds the application information.',
  },
)

export type S3ContentBaseLocation = Static<typeof S3ContentBaseLocationSchema>

export const DeployAsApplicationConfigurationSchema = Type.Object(
  {
    S3ContentLocation: Type.Intersect([
      S3ContentBaseLocationSchema,
      Type.Any({
        description:
          'The description of an Amazon S3 object that contains the Amazon Data Analytics application, including the Amazon Resource Name (ARN) of the S3 bucket, the name of the Amazon S3 object that contains the data, and the version number of the Amazon S3 object that contains the data. ',
      }),
    ]),
  },
  {
    ref: 'DeployAsApplicationConfiguration',
    description:
      'The information required to deploy a Kinesis Data Analytics Studio notebook as an application with durable state.',
  },
)

export type DeployAsApplicationConfiguration = Static<typeof DeployAsApplicationConfigurationSchema>

export const CustomArtifactConfigurationSchema = Type.Object(
  {
    ArtifactType: Type.Intersect([
      ArtifactTypeSchema,
      Type.Any({
        description:
          ' <code>UDF</code> stands for user-defined functions. This type of artifact must be in an S3 bucket. A <code>DEPENDENCY_JAR</code> can be in either Maven or an S3 bucket.',
      }),
    ]),
    S3ContentLocation: Type.Optional(S3ContentLocationSchema),
    MavenReference: Type.Optional(
      Type.Intersect([
        MavenReferenceSchema,
        Type.Any({ description: 'The parameters required to fully specify a Maven reference.' }),
      ]),
    ),
  },
  {
    ref: 'CustomArtifactConfiguration',
    description:
      'Specifies dependency JARs, as well as JAR files that contain user-defined functions (UDF).',
  },
)

export type CustomArtifactConfiguration = Static<typeof CustomArtifactConfigurationSchema>

export const CustomArtifactsConfigurationListSchema = Type.Array(
  CustomArtifactConfigurationSchema,
  { ref: 'CustomArtifactsConfigurationList', maxItems: 50 },
)

export type CustomArtifactsConfigurationList = Static<typeof CustomArtifactsConfigurationListSchema>

export const ZeppelinApplicationConfigurationSchema = Type.Object(
  {
    MonitoringConfiguration: Type.Optional(
      Type.Intersect([
        ZeppelinMonitoringConfigurationSchema,
        Type.Any({
          description: 'The monitoring configuration of a Kinesis Data Analytics Studio notebook.',
        }),
      ]),
    ),
    CatalogConfiguration: Type.Optional(
      Type.Intersect([
        CatalogConfigurationSchema,
        Type.Any({
          description:
            'The Amazon Glue Data Catalog that you use in queries in a Kinesis Data Analytics Studio notebook.',
        }),
      ]),
    ),
    DeployAsApplicationConfiguration: Type.Optional(
      Type.Intersect([
        DeployAsApplicationConfigurationSchema,
        Type.Any({
          description:
            'The information required to deploy a Kinesis Data Analytics Studio notebook as an application with durable state.',
        }),
      ]),
    ),
    CustomArtifactsConfiguration: Type.Optional(
      Type.Intersect([
        CustomArtifactsConfigurationListSchema,
        Type.Any({
          description: 'Custom artifacts are dependency JARs and user-defined functions (UDF).',
        }),
      ]),
    ),
  },
  {
    ref: 'ZeppelinApplicationConfiguration',
    description: 'The configuration of a Kinesis Data Analytics Studio notebook.',
  },
)

export type ZeppelinApplicationConfiguration = Static<typeof ZeppelinApplicationConfigurationSchema>

export const ApplicationConfigurationSchema = Type.Object(
  {
    SqlApplicationConfiguration: Type.Optional(
      Type.Intersect([
        SqlApplicationConfigurationSchema,
        Type.Any({
          description:
            'The creation and update parameters for a SQL-based Kinesis Data Analytics application.',
        }),
      ]),
    ),
    FlinkApplicationConfiguration: Type.Optional(
      Type.Intersect([
        FlinkApplicationConfigurationSchema,
        Type.Any({
          description:
            'The creation and update parameters for a Flink-based Kinesis Data Analytics application.',
        }),
      ]),
    ),
    EnvironmentProperties: Type.Optional(
      Type.Intersect([
        EnvironmentPropertiesSchema,
        Type.Any({
          description:
            'Describes execution properties for a Flink-based Kinesis Data Analytics application.',
        }),
      ]),
    ),
    ApplicationCodeConfiguration: Type.Optional(
      Type.Intersect([
        ApplicationCodeConfigurationSchema,
        Type.Any({
          description:
            'The code location and type parameters for a Flink-based Kinesis Data Analytics application.',
        }),
      ]),
    ),
    ApplicationSnapshotConfiguration: Type.Optional(
      Type.Intersect([
        ApplicationSnapshotConfigurationSchema,
        Type.Any({
          description:
            'Describes whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
        }),
      ]),
    ),
    VpcConfigurations: Type.Optional(
      Type.Intersect([
        VpcConfigurationsSchema,
        Type.Any({
          description:
            'The array of descriptions of VPC configurations available to the application.',
        }),
      ]),
    ),
    ZeppelinApplicationConfiguration: Type.Optional(
      Type.Intersect([
        ZeppelinApplicationConfigurationSchema,
        Type.Any({
          description: 'The configuration parameters for a Kinesis Data Analytics Studio notebook.',
        }),
      ]),
    ),
  },
  {
    ref: 'ApplicationConfiguration',
    description: 'Specifies the creation parameters for a Kinesis Data Analytics application.',
  },
)

export type ApplicationConfiguration = Static<typeof ApplicationConfigurationSchema>

export const CloudWatchLoggingOptionsSchema = Type.Array(CloudWatchLoggingOptionSchema, {
  ref: 'CloudWatchLoggingOptions',
})

export type CloudWatchLoggingOptions = Static<typeof CloudWatchLoggingOptionsSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([TagKeySchema, Type.Any({ description: 'The key of the key-value tag.' })]),
    Value: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({ description: 'The value of the key-value tag. The value is optional.' }),
      ]),
    ),
  },
  {
    ref: 'Tag',
    description:
      'A key-value pair (the value is optional) that you can define and assign to Amazon resources. If you specify a tag that already exists, the tag value is replaced with the value that you specify in the request. Note that the maximum number of application tags includes system tags. The maximum number of user-defined application tags is 50. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/java/how-tagging.html">Using Tagging</a>.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagsSchema = Type.Array(TagSchema, { ref: 'Tags', minItems: 1, maxItems: 200 })

export type Tags = Static<typeof TagsSchema>

export const CreateApplicationRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({
        description: 'The name of your application (for example, <code>sample-app</code>).',
      }),
    ]),
    ApplicationDescription: Type.Optional(
      Type.Intersect([
        ApplicationDescriptionSchema,
        Type.Any({ description: 'A summary description of the application.' }),
      ]),
    ),
    RuntimeEnvironment: Type.Intersect([
      RuntimeEnvironmentSchema,
      Type.Any({ description: 'The runtime environment for the application.' }),
    ]),
    ServiceExecutionRole: Type.Intersect([
      RoleARNSchema,
      Type.Any({
        description:
          'The IAM role used by the application to access Kinesis data streams, Kinesis Data Firehose delivery streams, Amazon S3 objects, and other external resources.',
      }),
    ]),
    ApplicationConfiguration: Type.Optional(
      Type.Intersect([
        ApplicationConfigurationSchema,
        Type.Any({ description: 'Use this parameter to configure the application.' }),
      ]),
    ),
    CloudWatchLoggingOptions: Type.Optional(
      Type.Intersect([
        CloudWatchLoggingOptionsSchema,
        Type.Any({
          description:
            'Use this parameter to configure an Amazon CloudWatch log stream to monitor application configuration errors. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A list of one or more tags to assign to the application. A tag is a key-value pair that identifies an application. Note that the maximum number of application tags includes system tags. The maximum number of user-defined application tags is 50. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/java/how-tagging.html">Using Tagging</a>.',
        }),
      ]),
    ),
    ApplicationMode: Type.Optional(
      Type.Intersect([
        ApplicationModeSchema,
        Type.Any({
          description:
            'Use the <code>STREAMING</code> mode to create a Kinesis Data Analytics For Flink application. To create a Kinesis Data Analytics Studio notebook, use the <code>INTERACTIVE</code> mode.',
        }),
      ]),
    ),
  },
  { ref: 'CreateApplicationRequest' },
)

export type CreateApplicationRequest = Static<typeof CreateApplicationRequestSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const TooManyTagsExceptionSchema = Type.Any({ ref: 'TooManyTagsException' })

export type TooManyTagsException = Static<typeof TooManyTagsExceptionSchema>

export const UnsupportedOperationExceptionSchema = Type.Any({
  ref: 'UnsupportedOperationException',
})

export type UnsupportedOperationException = Static<typeof UnsupportedOperationExceptionSchema>

export const AuthorizedUrlSchema = Type.String({
  ref: 'AuthorizedUrl',
  minLength: 1,
  maxLength: 2048,
})

export type AuthorizedUrl = Static<typeof AuthorizedUrlSchema>

export const CreateApplicationPresignedUrlResponseSchema = Type.Object(
  {
    AuthorizedUrl: Type.Optional(
      Type.Intersect([AuthorizedUrlSchema, Type.Any({ description: 'The URL of the extension.' })]),
    ),
  },
  { ref: 'CreateApplicationPresignedUrlResponse' },
)

export type CreateApplicationPresignedUrlResponse = Static<
  typeof CreateApplicationPresignedUrlResponseSchema
>

export const UrlTypeSchema = Type.Union(
  [Type.Literal('FLINK_DASHBOARD_URL'), Type.Literal('ZEPPELIN_UI_URL')],
  { ref: 'UrlType' },
)

export type UrlType = Static<typeof UrlTypeSchema>

export const SessionExpirationDurationInSecondsSchema = Type.Integer({
  ref: 'SessionExpirationDurationInSeconds',
  minimum: 1800,
  maximum: 43200,
})

export type SessionExpirationDurationInSeconds = Static<
  typeof SessionExpirationDurationInSecondsSchema
>

export const CreateApplicationPresignedUrlRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'The name of the application.' }),
    ]),
    UrlType: Type.Intersect([
      UrlTypeSchema,
      Type.Any({
        description:
          'The type of the extension for which to create and return a URL. Currently, the only valid extension URL type is <code>FLINK_DASHBOARD_URL</code>. ',
      }),
    ]),
    SessionExpirationDurationInSeconds: Type.Optional(
      Type.Intersect([
        SessionExpirationDurationInSecondsSchema,
        Type.Any({
          description: 'The duration in seconds for which the returned URL will be valid.',
        }),
      ]),
    ),
  },
  { ref: 'CreateApplicationPresignedUrlRequest' },
)

export type CreateApplicationPresignedUrlRequest = Static<
  typeof CreateApplicationPresignedUrlRequestSchema
>

export const CreateApplicationSnapshotResponseSchema = Type.Object(
  {},
  { ref: 'CreateApplicationSnapshotResponse' },
)

export type CreateApplicationSnapshotResponse = Static<
  typeof CreateApplicationSnapshotResponseSchema
>

export const CreateApplicationSnapshotRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'The name of an existing application' }),
    ]),
    SnapshotName: Type.Intersect([
      SnapshotNameSchema,
      Type.Any({ description: 'An identifier for the application snapshot.' }),
    ]),
  },
  { ref: 'CreateApplicationSnapshotRequest' },
)

export type CreateApplicationSnapshotRequest = Static<typeof CreateApplicationSnapshotRequestSchema>

export const DeleteApplicationResponseSchema = Type.Object({}, { ref: 'DeleteApplicationResponse' })

export type DeleteApplicationResponse = Static<typeof DeleteApplicationResponseSchema>

export const DeleteApplicationRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'The name of the application to delete.' }),
    ]),
    CreateTimestamp: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'Use the <code>DescribeApplication</code> operation to get this value.',
      }),
    ]),
  },
  { ref: 'DeleteApplicationRequest' },
)

export type DeleteApplicationRequest = Static<typeof DeleteApplicationRequestSchema>

export const DeleteApplicationCloudWatchLoggingOptionResponseSchema = Type.Object(
  {
    ApplicationARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({ description: "The application's Amazon Resource Name (ARN)." }),
      ]),
    ),
    ApplicationVersionId: Type.Optional(
      Type.Intersect([
        ApplicationVersionIdSchema,
        Type.Any({
          description:
            'The version ID of the application. Kinesis Data Analytics updates the <code>ApplicationVersionId</code> each time you change the CloudWatch logging options.',
        }),
      ]),
    ),
    CloudWatchLoggingOptionDescriptions: Type.Optional(
      Type.Intersect([
        CloudWatchLoggingOptionDescriptionsSchema,
        Type.Any({
          description:
            'The descriptions of the remaining CloudWatch logging options for the application.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteApplicationCloudWatchLoggingOptionResponse' },
)

export type DeleteApplicationCloudWatchLoggingOptionResponse = Static<
  typeof DeleteApplicationCloudWatchLoggingOptionResponseSchema
>

export const DeleteApplicationCloudWatchLoggingOptionRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'The application name.' }),
    ]),
    CurrentApplicationVersionId: Type.Optional(
      Type.Intersect([
        ApplicationVersionIdSchema,
        Type.Any({
          description:
            'The version ID of the application. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You can retrieve the application version ID using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.',
        }),
      ]),
    ),
    CloudWatchLoggingOptionId: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The <code>CloudWatchLoggingOptionId</code> of the Amazon CloudWatch logging option to delete. You can get the <code>CloudWatchLoggingOptionId</code> by using the <a>DescribeApplication</a> operation. ',
      }),
    ]),
    ConditionalToken: Type.Optional(
      Type.Intersect([
        ConditionalTokenSchema,
        Type.Any({
          description:
            "A value you use to implement strong concurrency for application updates. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You get the application's current <code>ConditionalToken</code> using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.",
        }),
      ]),
    ),
  },
  { ref: 'DeleteApplicationCloudWatchLoggingOptionRequest' },
)

export type DeleteApplicationCloudWatchLoggingOptionRequest = Static<
  typeof DeleteApplicationCloudWatchLoggingOptionRequestSchema
>

export const DeleteApplicationInputProcessingConfigurationResponseSchema = Type.Object(
  {
    ApplicationARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the application.' }),
      ]),
    ),
    ApplicationVersionId: Type.Optional(
      Type.Intersect([
        ApplicationVersionIdSchema,
        Type.Any({ description: 'The current application version ID.' }),
      ]),
    ),
  },
  { ref: 'DeleteApplicationInputProcessingConfigurationResponse' },
)

export type DeleteApplicationInputProcessingConfigurationResponse = Static<
  typeof DeleteApplicationInputProcessingConfigurationResponseSchema
>

export const DeleteApplicationInputProcessingConfigurationRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'The name of the application.' }),
    ]),
    CurrentApplicationVersionId: Type.Intersect([
      ApplicationVersionIdSchema,
      Type.Any({
        description:
          'The application version. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned. ',
      }),
    ]),
    InputId: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The ID of the input configuration from which to delete the input processing configuration. You can get a list of the input IDs for an application by using the <a>DescribeApplication</a> operation.',
      }),
    ]),
  },
  { ref: 'DeleteApplicationInputProcessingConfigurationRequest' },
)

export type DeleteApplicationInputProcessingConfigurationRequest = Static<
  typeof DeleteApplicationInputProcessingConfigurationRequestSchema
>

export const DeleteApplicationOutputResponseSchema = Type.Object(
  {
    ApplicationARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({ description: 'The application Amazon Resource Name (ARN).' }),
      ]),
    ),
    ApplicationVersionId: Type.Optional(
      Type.Intersect([
        ApplicationVersionIdSchema,
        Type.Any({ description: 'The current application version ID.' }),
      ]),
    ),
  },
  { ref: 'DeleteApplicationOutputResponse' },
)

export type DeleteApplicationOutputResponse = Static<typeof DeleteApplicationOutputResponseSchema>

export const DeleteApplicationOutputRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'The application name.' }),
    ]),
    CurrentApplicationVersionId: Type.Intersect([
      ApplicationVersionIdSchema,
      Type.Any({
        description:
          'The application version. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned. ',
      }),
    ]),
    OutputId: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The ID of the configuration to delete. Each output configuration that is added to the application (either when the application is created or later) using the <a>AddApplicationOutput</a> operation has a unique ID. You need to provide the ID to uniquely identify the output configuration that you want to delete from the application configuration. You can use the <a>DescribeApplication</a> operation to get the specific <code>OutputId</code>. ',
      }),
    ]),
  },
  { ref: 'DeleteApplicationOutputRequest' },
)

export type DeleteApplicationOutputRequest = Static<typeof DeleteApplicationOutputRequestSchema>

export const DeleteApplicationReferenceDataSourceResponseSchema = Type.Object(
  {
    ApplicationARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({ description: 'The application Amazon Resource Name (ARN).' }),
      ]),
    ),
    ApplicationVersionId: Type.Optional(
      Type.Intersect([
        ApplicationVersionIdSchema,
        Type.Any({ description: 'The updated version ID of the application.' }),
      ]),
    ),
  },
  { ref: 'DeleteApplicationReferenceDataSourceResponse' },
)

export type DeleteApplicationReferenceDataSourceResponse = Static<
  typeof DeleteApplicationReferenceDataSourceResponseSchema
>

export const DeleteApplicationReferenceDataSourceRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'The name of an existing application.' }),
    ]),
    CurrentApplicationVersionId: Type.Intersect([
      ApplicationVersionIdSchema,
      Type.Any({
        description:
          'The current application version. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned.',
      }),
    ]),
    ReferenceId: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The ID of the reference data source. When you add a reference data source to your application using the <a>AddApplicationReferenceDataSource</a>, Kinesis Data Analytics assigns an ID. You can use the <a>DescribeApplication</a> operation to get the reference ID. ',
      }),
    ]),
  },
  { ref: 'DeleteApplicationReferenceDataSourceRequest' },
)

export type DeleteApplicationReferenceDataSourceRequest = Static<
  typeof DeleteApplicationReferenceDataSourceRequestSchema
>

export const DeleteApplicationSnapshotResponseSchema = Type.Object(
  {},
  { ref: 'DeleteApplicationSnapshotResponse' },
)

export type DeleteApplicationSnapshotResponse = Static<
  typeof DeleteApplicationSnapshotResponseSchema
>

export const DeleteApplicationSnapshotRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'The name of an existing application.' }),
    ]),
    SnapshotName: Type.Intersect([
      SnapshotNameSchema,
      Type.Any({ description: 'The identifier for the snapshot delete.' }),
    ]),
    SnapshotCreationTimestamp: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The creation timestamp of the application snapshot to delete. You can retrieve this value using or .',
      }),
    ]),
  },
  { ref: 'DeleteApplicationSnapshotRequest' },
)

export type DeleteApplicationSnapshotRequest = Static<typeof DeleteApplicationSnapshotRequestSchema>

export const DeleteApplicationVpcConfigurationResponseSchema = Type.Object(
  {
    ApplicationARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({ description: 'The ARN of the Kinesis Data Analytics application.' }),
      ]),
    ),
    ApplicationVersionId: Type.Optional(
      Type.Intersect([
        ApplicationVersionIdSchema,
        Type.Any({ description: 'The updated version ID of the application.' }),
      ]),
    ),
  },
  { ref: 'DeleteApplicationVpcConfigurationResponse' },
)

export type DeleteApplicationVpcConfigurationResponse = Static<
  typeof DeleteApplicationVpcConfigurationResponseSchema
>

export const DeleteApplicationVpcConfigurationRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'The name of an existing application.' }),
    ]),
    CurrentApplicationVersionId: Type.Optional(
      Type.Intersect([
        ApplicationVersionIdSchema,
        Type.Any({
          description:
            'The current application version ID. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You can retrieve the application version ID using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.',
        }),
      ]),
    ),
    VpcConfigurationId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The ID of the VPC configuration to delete.' }),
    ]),
    ConditionalToken: Type.Optional(
      Type.Intersect([
        ConditionalTokenSchema,
        Type.Any({
          description:
            "A value you use to implement strong concurrency for application updates. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You get the application's current <code>ConditionalToken</code> using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.",
        }),
      ]),
    ),
  },
  { ref: 'DeleteApplicationVpcConfigurationRequest' },
)

export type DeleteApplicationVpcConfigurationRequest = Static<
  typeof DeleteApplicationVpcConfigurationRequestSchema
>

export const DescribeApplicationResponseSchema = Type.Object(
  {
    ApplicationDetail: Type.Intersect([
      ApplicationDetailSchema,
      Type.Any({
        description:
          "Provides a description of the application, such as the application's Amazon Resource Name (ARN), status, and latest version.",
      }),
    ]),
  },
  { ref: 'DescribeApplicationResponse' },
)

export type DescribeApplicationResponse = Static<typeof DescribeApplicationResponseSchema>

export const DescribeApplicationRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'The name of the application.' }),
    ]),
    IncludeAdditionalDetails: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description:
            "Displays verbose information about a Kinesis Data Analytics application, including the application's job plan.",
        }),
      ]),
    ),
  },
  { ref: 'DescribeApplicationRequest' },
)

export type DescribeApplicationRequest = Static<typeof DescribeApplicationRequestSchema>

export const SnapshotStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('READY'),
    Type.Literal('DELETING'),
    Type.Literal('FAILED'),
  ],
  { ref: 'SnapshotStatus' },
)

export type SnapshotStatus = Static<typeof SnapshotStatusSchema>

export const SnapshotDetailsSchema = Type.Object(
  {
    SnapshotName: Type.Intersect([
      SnapshotNameSchema,
      Type.Any({ description: 'The identifier for the application snapshot.' }),
    ]),
    SnapshotStatus: Type.Intersect([
      SnapshotStatusSchema,
      Type.Any({ description: 'The status of the application snapshot.' }),
    ]),
    ApplicationVersionId: Type.Intersect([
      ApplicationVersionIdSchema,
      Type.Any({
        description: 'The current application version ID when the snapshot was created.',
      }),
    ]),
    SnapshotCreationTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The timestamp of the application snapshot.' }),
      ]),
    ),
  },
  {
    ref: 'SnapshotDetails',
    description: 'Provides details about a snapshot of application state.',
  },
)

export type SnapshotDetails = Static<typeof SnapshotDetailsSchema>

export const DescribeApplicationSnapshotResponseSchema = Type.Object(
  {
    SnapshotDetails: Type.Intersect([
      SnapshotDetailsSchema,
      Type.Any({ description: 'An object containing information about the application snapshot.' }),
    ]),
  },
  { ref: 'DescribeApplicationSnapshotResponse' },
)

export type DescribeApplicationSnapshotResponse = Static<
  typeof DescribeApplicationSnapshotResponseSchema
>

export const DescribeApplicationSnapshotRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'The name of an existing application.' }),
    ]),
    SnapshotName: Type.Intersect([
      SnapshotNameSchema,
      Type.Any({
        description:
          'The identifier of an application snapshot. You can retrieve this value using .',
      }),
    ]),
  },
  { ref: 'DescribeApplicationSnapshotRequest' },
)

export type DescribeApplicationSnapshotRequest = Static<
  typeof DescribeApplicationSnapshotRequestSchema
>

export const DescribeApplicationVersionResponseSchema = Type.Object(
  { ApplicationVersionDetail: Type.Optional(ApplicationDetailSchema) },
  { ref: 'DescribeApplicationVersionResponse' },
)

export type DescribeApplicationVersionResponse = Static<
  typeof DescribeApplicationVersionResponseSchema
>

export const DescribeApplicationVersionRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({
        description:
          'The name of the application for which you want to get the version description.',
      }),
    ]),
    ApplicationVersionId: Type.Intersect([
      ApplicationVersionIdSchema,
      Type.Any({
        description: 'The ID of the application version for which you want to get the description.',
      }),
    ]),
  },
  { ref: 'DescribeApplicationVersionRequest' },
)

export type DescribeApplicationVersionRequest = Static<
  typeof DescribeApplicationVersionRequestSchema
>

export const ParsedInputRecordFieldSchema = Type.String({ ref: 'ParsedInputRecordField' })

export type ParsedInputRecordField = Static<typeof ParsedInputRecordFieldSchema>

export const ParsedInputRecordSchema = Type.Array(ParsedInputRecordFieldSchema, {
  ref: 'ParsedInputRecord',
})

export type ParsedInputRecord = Static<typeof ParsedInputRecordSchema>

export const ParsedInputRecordsSchema = Type.Array(ParsedInputRecordSchema, {
  ref: 'ParsedInputRecords',
})

export type ParsedInputRecords = Static<typeof ParsedInputRecordsSchema>

export const ProcessedInputRecordSchema = Type.String({ ref: 'ProcessedInputRecord' })

export type ProcessedInputRecord = Static<typeof ProcessedInputRecordSchema>

export const ProcessedInputRecordsSchema = Type.Array(ProcessedInputRecordSchema, {
  ref: 'ProcessedInputRecords',
})

export type ProcessedInputRecords = Static<typeof ProcessedInputRecordsSchema>

export const RawInputRecordSchema = Type.String({ ref: 'RawInputRecord' })

export type RawInputRecord = Static<typeof RawInputRecordSchema>

export const RawInputRecordsSchema = Type.Array(RawInputRecordSchema, { ref: 'RawInputRecords' })

export type RawInputRecords = Static<typeof RawInputRecordsSchema>

export const DiscoverInputSchemaResponseSchema = Type.Object(
  {
    InputSchema: Type.Optional(
      Type.Intersect([
        SourceSchemaSchema,
        Type.Any({
          description:
            'The schema inferred from the streaming source. It identifies the format of the data in the streaming source and how each data element maps to corresponding columns in the in-application stream that you can create.',
        }),
      ]),
    ),
    ParsedInputRecords: Type.Optional(
      Type.Intersect([
        ParsedInputRecordsSchema,
        Type.Any({
          description:
            'An array of elements, where each element corresponds to a row in a stream record (a stream record can have more than one row).',
        }),
      ]),
    ),
    ProcessedInputRecords: Type.Optional(
      Type.Intersect([
        ProcessedInputRecordsSchema,
        Type.Any({
          description:
            'The stream data that was modified by the processor specified in the <code>InputProcessingConfiguration</code> parameter.',
        }),
      ]),
    ),
    RawInputRecords: Type.Optional(
      Type.Intersect([
        RawInputRecordsSchema,
        Type.Any({ description: 'The raw stream data that was sampled to infer the schema.' }),
      ]),
    ),
  },
  { ref: 'DiscoverInputSchemaResponse' },
)

export type DiscoverInputSchemaResponse = Static<typeof DiscoverInputSchemaResponseSchema>

export const S3ConfigurationSchema = Type.Object(
  {
    BucketARN: Type.Intersect([
      BucketARNSchema,
      Type.Any({ description: 'The ARN of the S3 bucket that contains the data.' }),
    ]),
    FileKey: Type.Intersect([
      FileKeySchema,
      Type.Any({ description: 'The name of the object that contains the data.' }),
    ]),
  },
  {
    ref: 'S3Configuration',
    description:
      'For a SQL-based Kinesis Data Analytics application, provides a description of an Amazon S3 data source, including the Amazon Resource Name (ARN) of the S3 bucket and the name of the Amazon S3 object that contains the data.',
  },
)

export type S3Configuration = Static<typeof S3ConfigurationSchema>

export const DiscoverInputSchemaRequestSchema = Type.Object(
  {
    ResourceARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the streaming source.' }),
      ]),
    ),
    ServiceExecutionRole: Type.Intersect([
      RoleARNSchema,
      Type.Any({ description: 'The ARN of the role that is used to access the streaming source.' }),
    ]),
    InputStartingPositionConfiguration: Type.Optional(
      Type.Intersect([
        InputStartingPositionConfigurationSchema,
        Type.Any({
          description:
            'The point at which you want Kinesis Data Analytics to start reading records from the specified streaming source discovery purposes.',
        }),
      ]),
    ),
    S3Configuration: Type.Optional(
      Type.Intersect([
        S3ConfigurationSchema,
        Type.Any({
          description:
            'Specify this parameter to discover a schema from data in an Amazon S3 object.',
        }),
      ]),
    ),
    InputProcessingConfiguration: Type.Optional(
      Type.Intersect([
        InputProcessingConfigurationSchema,
        Type.Any({
          description:
            'The <a>InputProcessingConfiguration</a> to use to preprocess the records before discovering the schema of the records.',
        }),
      ]),
    ),
  },
  { ref: 'DiscoverInputSchemaRequest' },
)

export type DiscoverInputSchemaRequest = Static<typeof DiscoverInputSchemaRequestSchema>

export const UnableToDetectSchemaExceptionSchema = Type.Any({
  ref: 'UnableToDetectSchemaException',
})

export type UnableToDetectSchemaException = Static<typeof UnableToDetectSchemaExceptionSchema>

export const ResourceProvisionedThroughputExceededExceptionSchema = Type.Any({
  ref: 'ResourceProvisionedThroughputExceededException',
})

export type ResourceProvisionedThroughputExceededException = Static<
  typeof ResourceProvisionedThroughputExceededExceptionSchema
>

export const ServiceUnavailableExceptionSchema = Type.Any({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = Static<typeof ServiceUnavailableExceptionSchema>

export const SnapshotSummariesSchema = Type.Array(SnapshotDetailsSchema, {
  ref: 'SnapshotSummaries',
})

export type SnapshotSummaries = Static<typeof SnapshotSummariesSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken', minLength: 1, maxLength: 512 })

export type NextToken = Static<typeof NextTokenSchema>

export const ListApplicationSnapshotsResponseSchema = Type.Object(
  {
    SnapshotSummaries: Type.Optional(
      Type.Intersect([
        SnapshotSummariesSchema,
        Type.Any({
          description:
            'A collection of objects containing information about the application snapshots.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token for the next set of results, or <code>null</code> if there are no additional results.',
        }),
      ]),
    ),
  },
  { ref: 'ListApplicationSnapshotsResponse' },
)

export type ListApplicationSnapshotsResponse = Static<typeof ListApplicationSnapshotsResponseSchema>

export const ListSnapshotsInputLimitSchema = Type.Integer({
  ref: 'ListSnapshotsInputLimit',
  minimum: 1,
  maximum: 50,
})

export type ListSnapshotsInputLimit = Static<typeof ListSnapshotsInputLimitSchema>

export const ListApplicationSnapshotsRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'The name of an existing application.' }),
    ]),
    Limit: Type.Optional(
      Type.Intersect([
        ListSnapshotsInputLimitSchema,
        Type.Any({ description: 'The maximum number of application snapshots to list.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "Use this parameter if you receive a <code>NextToken</code> response in a previous request that indicates that there is more output available. Set it to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from. ",
        }),
      ]),
    ),
  },
  { ref: 'ListApplicationSnapshotsRequest' },
)

export type ListApplicationSnapshotsRequest = Static<typeof ListApplicationSnapshotsRequestSchema>

export const ApplicationVersionSummarySchema = Type.Object(
  {
    ApplicationVersionId: Type.Intersect([
      ApplicationVersionIdSchema,
      Type.Any({
        description:
          'The ID of the application version. Kinesis Data Analytics updates the <code>ApplicationVersionId</code> each time you update the application.',
      }),
    ]),
    ApplicationStatus: Type.Intersect([
      ApplicationStatusSchema,
      Type.Any({ description: 'The status of the application.' }),
    ]),
  },
  { ref: 'ApplicationVersionSummary', description: 'The summary of the application version.' },
)

export type ApplicationVersionSummary = Static<typeof ApplicationVersionSummarySchema>

export const ApplicationVersionSummariesSchema = Type.Array(ApplicationVersionSummarySchema, {
  ref: 'ApplicationVersionSummaries',
})

export type ApplicationVersionSummaries = Static<typeof ApplicationVersionSummariesSchema>

export const ListApplicationVersionsResponseSchema = Type.Object(
  {
    ApplicationVersionSummaries: Type.Optional(
      Type.Intersect([
        ApplicationVersionSummariesSchema,
        Type.Any({
          description:
            '<p>A list of the application versions and the associated configuration summaries. The list includes application versions that were rolled back.</p> <p>To get the complete description of a specific application version, invoke the <a>DescribeApplicationVersion</a> operation.</p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The pagination token for the next set of results, or <code>null</code> if there are no additional results. To retrieve the next set of items, pass this token into a subsequent invocation of this operation. For more information about pagination, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/pagination.html">Using the Amazon Command Line Interface\'s Pagination Options</a>.',
        }),
      ]),
    ),
  },
  { ref: 'ListApplicationVersionsResponse' },
)

export type ListApplicationVersionsResponse = Static<typeof ListApplicationVersionsResponseSchema>

export const ListApplicationVersionsInputLimitSchema = Type.Integer({
  ref: 'ListApplicationVersionsInputLimit',
  minimum: 1,
  maximum: 50,
})

export type ListApplicationVersionsInputLimit = Static<
  typeof ListApplicationVersionsInputLimitSchema
>

export const ListApplicationVersionsRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({
        description: 'The name of the application for which you want to list all versions.',
      }),
    ]),
    Limit: Type.Optional(
      Type.Intersect([
        ListApplicationVersionsInputLimitSchema,
        Type.Any({
          description:
            'The maximum number of versions to list in this invocation of the operation.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If a previous invocation of this operation returned a pagination token, pass it into this value to retrieve the next set of results. For more information about pagination, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/pagination.html">Using the Amazon Command Line Interface\'s Pagination Options</a>.',
        }),
      ]),
    ),
  },
  { ref: 'ListApplicationVersionsRequest' },
)

export type ListApplicationVersionsRequest = Static<typeof ListApplicationVersionsRequestSchema>

export const ApplicationSummarySchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'The name of the application.' }),
    ]),
    ApplicationARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({ description: 'The ARN of the application.' }),
    ]),
    ApplicationStatus: Type.Intersect([
      ApplicationStatusSchema,
      Type.Any({ description: 'The status of the application.' }),
    ]),
    ApplicationVersionId: Type.Intersect([
      ApplicationVersionIdSchema,
      Type.Any({ description: 'Provides the current application version.' }),
    ]),
    RuntimeEnvironment: Type.Intersect([
      RuntimeEnvironmentSchema,
      Type.Any({ description: 'The runtime environment for the application.' }),
    ]),
    ApplicationMode: Type.Optional(
      Type.Intersect([
        ApplicationModeSchema,
        Type.Any({
          description:
            'For a Kinesis Data Analytics for Apache Flink application, the mode is <code>STREAMING</code>. For a Kinesis Data Analytics Studio notebook, it is <code>INTERACTIVE</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ApplicationSummary',
    description:
      'Provides application summary information, including the application Amazon Resource Name (ARN), name, and status.',
  },
)

export type ApplicationSummary = Static<typeof ApplicationSummarySchema>

export const ApplicationSummariesSchema = Type.Array(ApplicationSummarySchema, {
  ref: 'ApplicationSummaries',
})

export type ApplicationSummaries = Static<typeof ApplicationSummariesSchema>

export const ListApplicationsResponseSchema = Type.Object(
  {
    ApplicationSummaries: Type.Intersect([
      ApplicationSummariesSchema,
      Type.Any({ description: 'A list of <code>ApplicationSummary</code> objects.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        ApplicationNameSchema,
        Type.Any({
          description:
            'The pagination token for the next set of results, or <code>null</code> if there are no additional results. Pass this token into a subsequent command to retrieve the next set of items For more information about pagination, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/pagination.html">Using the Amazon Command Line Interface\'s Pagination Options</a>.',
        }),
      ]),
    ),
  },
  { ref: 'ListApplicationsResponse' },
)

export type ListApplicationsResponse = Static<typeof ListApplicationsResponseSchema>

export const ListApplicationsInputLimitSchema = Type.Integer({
  ref: 'ListApplicationsInputLimit',
  minimum: 1,
  maximum: 50,
})

export type ListApplicationsInputLimit = Static<typeof ListApplicationsInputLimitSchema>

export const ListApplicationsRequestSchema = Type.Object(
  {
    Limit: Type.Optional(
      Type.Intersect([
        ListApplicationsInputLimitSchema,
        Type.Any({ description: 'The maximum number of applications to list.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        ApplicationNameSchema,
        Type.Any({
          description:
            'If a previous command returned a pagination token, pass it into this value to retrieve the next set of results. For more information about pagination, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/pagination.html">Using the Amazon Command Line Interface\'s Pagination Options</a>.',
        }),
      ]),
    ),
  },
  { ref: 'ListApplicationsRequest' },
)

export type ListApplicationsRequest = Static<typeof ListApplicationsRequestSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'The key-value tags assigned to the application.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const KinesisAnalyticsARNSchema = Type.String({
  ref: 'KinesisAnalyticsARN',
  pattern: 'arn:.*',
  minLength: 1,
  maxLength: 2048,
})

export type KinesisAnalyticsARN = Static<typeof KinesisAnalyticsARNSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      KinesisAnalyticsARNSchema,
      Type.Any({ description: 'The ARN of the application for which to retrieve tags.' }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const RollbackApplicationResponseSchema = Type.Object(
  { ApplicationDetail: ApplicationDetailSchema },
  { ref: 'RollbackApplicationResponse' },
)

export type RollbackApplicationResponse = Static<typeof RollbackApplicationResponseSchema>

export const RollbackApplicationRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'The name of the application.' }),
    ]),
    CurrentApplicationVersionId: Type.Intersect([
      ApplicationVersionIdSchema,
      Type.Any({
        description:
          'The current application version ID. You can retrieve the application version ID using <a>DescribeApplication</a>.',
      }),
    ]),
  },
  { ref: 'RollbackApplicationRequest' },
)

export type RollbackApplicationRequest = Static<typeof RollbackApplicationRequestSchema>

export const StartApplicationResponseSchema = Type.Object({}, { ref: 'StartApplicationResponse' })

export type StartApplicationResponse = Static<typeof StartApplicationResponseSchema>

export const SqlRunConfigurationSchema = Type.Object(
  {
    InputId: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The input source ID. You can get this ID by calling the <a>DescribeApplication</a> operation. ',
      }),
    ]),
    InputStartingPositionConfiguration: Type.Intersect([
      InputStartingPositionConfigurationSchema,
      Type.Any({
        description:
          'The point at which you want the application to start processing records from the streaming source. ',
      }),
    ]),
  },
  {
    ref: 'SqlRunConfiguration',
    description:
      'Describes the starting parameters for a SQL-based Kinesis Data Analytics application.',
  },
)

export type SqlRunConfiguration = Static<typeof SqlRunConfigurationSchema>

export const SqlRunConfigurationsSchema = Type.Array(SqlRunConfigurationSchema, {
  ref: 'SqlRunConfigurations',
})

export type SqlRunConfigurations = Static<typeof SqlRunConfigurationsSchema>

export const RunConfigurationSchema = Type.Object(
  {
    FlinkRunConfiguration: Type.Optional(
      Type.Intersect([
        FlinkRunConfigurationSchema,
        Type.Any({
          description:
            'Describes the starting parameters for a Flink-based Kinesis Data Analytics application.',
        }),
      ]),
    ),
    SqlRunConfigurations: Type.Optional(
      Type.Intersect([
        SqlRunConfigurationsSchema,
        Type.Any({
          description:
            'Describes the starting parameters for a SQL-based Kinesis Data Analytics application application.',
        }),
      ]),
    ),
    ApplicationRestoreConfiguration: Type.Optional(
      Type.Intersect([
        ApplicationRestoreConfigurationSchema,
        Type.Any({ description: 'Describes the restore behavior of a restarting application.' }),
      ]),
    ),
  },
  {
    ref: 'RunConfiguration',
    description: 'Describes the starting parameters for an Kinesis Data Analytics application.',
  },
)

export type RunConfiguration = Static<typeof RunConfigurationSchema>

export const StartApplicationRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'The name of the application.' }),
    ]),
    RunConfiguration: Type.Optional(
      Type.Intersect([
        RunConfigurationSchema,
        Type.Any({
          description:
            'Identifies the run configuration (start parameters) of a Kinesis Data Analytics application.',
        }),
      ]),
    ),
  },
  { ref: 'StartApplicationRequest' },
)

export type StartApplicationRequest = Static<typeof StartApplicationRequestSchema>

export const StopApplicationResponseSchema = Type.Object({}, { ref: 'StopApplicationResponse' })

export type StopApplicationResponse = Static<typeof StopApplicationResponseSchema>

export const StopApplicationRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'The name of the running application to stop.' }),
    ]),
    Force: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description:
            "<p>Set to <code>true</code> to force the application to stop. If you set <code>Force</code> to <code>true</code>, Kinesis Data Analytics stops the application without taking a snapshot. </p> <note> <p>Force-stopping your application may lead to data loss or duplication. To prevent data loss or duplicate processing of data during application restarts, we recommend you to take frequent snapshots of your application.</p> </note> <p>You can only force stop a Flink-based Kinesis Data Analytics application. You can't force stop a SQL-based Kinesis Data Analytics application.</p> <p>The application must be in the <code>STARTING</code>, <code>UPDATING</code>, <code>STOPPING</code>, <code>AUTOSCALING</code>, or <code>RUNNING</code> status. </p>",
        }),
      ]),
    ),
  },
  { ref: 'StopApplicationRequest' },
)

export type StopApplicationRequest = Static<typeof StopApplicationRequestSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      KinesisAnalyticsARNSchema,
      Type.Any({ description: 'The ARN of the application to assign the tags.' }),
    ]),
    Tags: Type.Intersect([
      TagsSchema,
      Type.Any({ description: 'The key-value tags to assign to the application.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeysSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeys',
  minItems: 1,
  maxItems: 200,
})

export type TagKeys = Static<typeof TagKeysSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      KinesisAnalyticsARNSchema,
      Type.Any({
        description:
          'The ARN of the Kinesis Data Analytics application from which to remove the tags.',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeysSchema,
      Type.Any({ description: 'A list of keys of tags to remove from the specified application.' }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateApplicationResponseSchema = Type.Object(
  {
    ApplicationDetail: Type.Intersect([
      ApplicationDetailSchema,
      Type.Any({ description: 'Describes application updates.' }),
    ]),
  },
  { ref: 'UpdateApplicationResponse' },
)

export type UpdateApplicationResponse = Static<typeof UpdateApplicationResponseSchema>

export const InputLambdaProcessorUpdateSchema = Type.Object(
  {
    ResourceARNUpdate: Type.Intersect([
      ResourceARNSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the new Amazon Lambda function that is used to preprocess the records in the stream.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: Amazon Lambda</a> </p> </note>',
      }),
    ]),
  },
  {
    ref: 'InputLambdaProcessorUpdate',
    description:
      'For a SQL-based Kinesis Data Analytics application, represents an update to the <a>InputLambdaProcessor</a> that is used to preprocess the records in the stream.',
  },
)

export type InputLambdaProcessorUpdate = Static<typeof InputLambdaProcessorUpdateSchema>

export const InputProcessingConfigurationUpdateSchema = Type.Object(
  {
    InputLambdaProcessorUpdate: Type.Intersect([
      InputLambdaProcessorUpdateSchema,
      Type.Any({ description: 'Provides update information for an <a>InputLambdaProcessor</a>.' }),
    ]),
  },
  {
    ref: 'InputProcessingConfigurationUpdate',
    description:
      'For a SQL-based Kinesis Data Analytics application, describes updates to an <a>InputProcessingConfiguration</a>.',
  },
)

export type InputProcessingConfigurationUpdate = Static<
  typeof InputProcessingConfigurationUpdateSchema
>

export const KinesisStreamsInputUpdateSchema = Type.Object(
  {
    ResourceARNUpdate: Type.Intersect([
      ResourceARNSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the input Kinesis data stream to read.',
      }),
    ]),
  },
  {
    ref: 'KinesisStreamsInputUpdate',
    description:
      'When you update the input configuration for a SQL-based Kinesis Data Analytics application, provides information about a Kinesis stream as the streaming source.',
  },
)

export type KinesisStreamsInputUpdate = Static<typeof KinesisStreamsInputUpdateSchema>

export const KinesisFirehoseInputUpdateSchema = Type.Object(
  {
    ResourceARNUpdate: Type.Intersect([
      ResourceARNSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the input delivery stream to read.',
      }),
    ]),
  },
  {
    ref: 'KinesisFirehoseInputUpdate',
    description:
      'For a SQL-based Kinesis Data Analytics application, when updating application input configuration, provides information about a Kinesis Data Firehose delivery stream as the streaming source.',
  },
)

export type KinesisFirehoseInputUpdate = Static<typeof KinesisFirehoseInputUpdateSchema>

export const InputSchemaUpdateSchema = Type.Object(
  {
    RecordFormatUpdate: Type.Optional(
      Type.Intersect([
        RecordFormatSchema,
        Type.Any({ description: 'Specifies the format of the records on the streaming source.' }),
      ]),
    ),
    RecordEncodingUpdate: Type.Optional(
      Type.Intersect([
        RecordEncodingSchema,
        Type.Any({
          description:
            'Specifies the encoding of the records in the streaming source; for example, UTF-8.',
        }),
      ]),
    ),
    RecordColumnUpdates: Type.Optional(
      Type.Intersect([
        RecordColumnsSchema,
        Type.Any({
          description:
            'A list of <code>RecordColumn</code> objects. Each object describes the mapping of the streaming source element to the corresponding column in the in-application stream.',
        }),
      ]),
    ),
  },
  {
    ref: 'InputSchemaUpdate',
    description:
      "Describes updates for an SQL-based Kinesis Data Analytics application's input schema.",
  },
)

export type InputSchemaUpdate = Static<typeof InputSchemaUpdateSchema>

export const InputParallelismUpdateSchema = Type.Object(
  {
    CountUpdate: Type.Intersect([
      InputParallelismCountSchema,
      Type.Any({
        description:
          'The number of in-application streams to create for the specified streaming source.',
      }),
    ]),
  },
  {
    ref: 'InputParallelismUpdate',
    description:
      'For a SQL-based Kinesis Data Analytics application, provides updates to the parallelism count.',
  },
)

export type InputParallelismUpdate = Static<typeof InputParallelismUpdateSchema>

export const InputUpdateSchema = Type.Object(
  {
    InputId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The input ID of the application input to be updated.' }),
    ]),
    NamePrefixUpdate: Type.Optional(
      Type.Intersect([
        InAppStreamNameSchema,
        Type.Any({
          description:
            'The name prefix for in-application streams that Kinesis Data Analytics creates for the specific streaming source.',
        }),
      ]),
    ),
    InputProcessingConfigurationUpdate: Type.Optional(
      Type.Intersect([
        InputProcessingConfigurationUpdateSchema,
        Type.Any({ description: 'Describes updates to an <a>InputProcessingConfiguration</a>.' }),
      ]),
    ),
    KinesisStreamsInputUpdate: Type.Optional(
      Type.Intersect([
        KinesisStreamsInputUpdateSchema,
        Type.Any({
          description:
            'If a Kinesis data stream is the streaming source to be updated, provides an updated stream Amazon Resource Name (ARN).',
        }),
      ]),
    ),
    KinesisFirehoseInputUpdate: Type.Optional(
      Type.Intersect([
        KinesisFirehoseInputUpdateSchema,
        Type.Any({
          description:
            'If a Kinesis Data Firehose delivery stream is the streaming source to be updated, provides an updated stream ARN.',
        }),
      ]),
    ),
    InputSchemaUpdate: Type.Optional(
      Type.Intersect([
        InputSchemaUpdateSchema,
        Type.Any({
          description:
            'Describes the data format on the streaming source, and how record elements on the streaming source map to columns of the in-application stream that is created.',
        }),
      ]),
    ),
    InputParallelismUpdate: Type.Optional(
      Type.Intersect([
        InputParallelismUpdateSchema,
        Type.Any({
          description:
            'Describes the parallelism updates (the number of in-application streams Kinesis Data Analytics creates for the specific streaming source).',
        }),
      ]),
    ),
  },
  {
    ref: 'InputUpdate',
    description:
      'For a SQL-based Kinesis Data Analytics application, describes updates to a specific input configuration (identified by the <code>InputId</code> of an application). ',
  },
)

export type InputUpdate = Static<typeof InputUpdateSchema>

export const InputUpdatesSchema = Type.Array(InputUpdateSchema, { ref: 'InputUpdates' })

export type InputUpdates = Static<typeof InputUpdatesSchema>

export const KinesisStreamsOutputUpdateSchema = Type.Object(
  {
    ResourceARNUpdate: Type.Intersect([
      ResourceARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Kinesis data stream where you want to write the output.',
      }),
    ]),
  },
  {
    ref: 'KinesisStreamsOutputUpdate',
    description:
      "When you update a SQL-based Kinesis Data Analytics application's output configuration using the <a>UpdateApplication</a> operation, provides information about a Kinesis data stream that is configured as the destination.",
  },
)

export type KinesisStreamsOutputUpdate = Static<typeof KinesisStreamsOutputUpdateSchema>

export const KinesisFirehoseOutputUpdateSchema = Type.Object(
  {
    ResourceARNUpdate: Type.Intersect([
      ResourceARNSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the delivery stream to write to. ',
      }),
    ]),
  },
  {
    ref: 'KinesisFirehoseOutputUpdate',
    description:
      'For a SQL-based Kinesis Data Analytics application, when updating an output configuration using the <a>UpdateApplication</a> operation, provides information about a Kinesis Data Firehose delivery stream that is configured as the destination.',
  },
)

export type KinesisFirehoseOutputUpdate = Static<typeof KinesisFirehoseOutputUpdateSchema>

export const LambdaOutputUpdateSchema = Type.Object(
  {
    ResourceARNUpdate: Type.Intersect([
      ResourceARNSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the destination Amazon Lambda function.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: Amazon Lambda</a> </p> </note>',
      }),
    ]),
  },
  {
    ref: 'LambdaOutputUpdate',
    description:
      "When you update an SQL-based Kinesis Data Analytics application's output configuration using the <a>UpdateApplication</a> operation, provides information about an Amazon Lambda function that is configured as the destination.",
  },
)

export type LambdaOutputUpdate = Static<typeof LambdaOutputUpdateSchema>

export const OutputUpdateSchema = Type.Object(
  {
    OutputId: Type.Intersect([
      IdSchema,
      Type.Any({
        description: 'Identifies the specific output configuration that you want to update.',
      }),
    ]),
    NameUpdate: Type.Optional(
      Type.Intersect([
        InAppStreamNameSchema,
        Type.Any({
          description:
            'If you want to specify a different in-application stream for this output configuration, use this field to specify the new in-application stream name.',
        }),
      ]),
    ),
    KinesisStreamsOutputUpdate: Type.Optional(
      Type.Intersect([
        KinesisStreamsOutputUpdateSchema,
        Type.Any({
          description: 'Describes a Kinesis data stream as the destination for the output.',
        }),
      ]),
    ),
    KinesisFirehoseOutputUpdate: Type.Optional(
      Type.Intersect([
        KinesisFirehoseOutputUpdateSchema,
        Type.Any({
          description:
            'Describes a Kinesis Data Firehose delivery stream as the destination for the output.',
        }),
      ]),
    ),
    LambdaOutputUpdate: Type.Optional(
      Type.Intersect([
        LambdaOutputUpdateSchema,
        Type.Any({
          description: 'Describes an Amazon Lambda function as the destination for the output.',
        }),
      ]),
    ),
    DestinationSchemaUpdate: Type.Optional(
      Type.Intersect([
        DestinationSchemaSchema,
        Type.Any({
          description: 'Describes the data format when records are written to the destination. ',
        }),
      ]),
    ),
  },
  {
    ref: 'OutputUpdate',
    description:
      ' For a SQL-based Kinesis Data Analytics application, describes updates to the output configuration identified by the <code>OutputId</code>. ',
  },
)

export type OutputUpdate = Static<typeof OutputUpdateSchema>

export const OutputUpdatesSchema = Type.Array(OutputUpdateSchema, { ref: 'OutputUpdates' })

export type OutputUpdates = Static<typeof OutputUpdatesSchema>

export const S3ReferenceDataSourceUpdateSchema = Type.Object(
  {
    BucketARNUpdate: Type.Optional(
      Type.Intersect([
        BucketARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the S3 bucket.' }),
      ]),
    ),
    FileKeyUpdate: Type.Optional(
      Type.Intersect([FileKeySchema, Type.Any({ description: 'The object key name.' })]),
    ),
  },
  {
    ref: 'S3ReferenceDataSourceUpdate',
    description:
      'For a SQL-based Kinesis Data Analytics application, describes the Amazon S3 bucket name and object key name for an in-application reference table. ',
  },
)

export type S3ReferenceDataSourceUpdate = Static<typeof S3ReferenceDataSourceUpdateSchema>

export const ReferenceDataSourceUpdateSchema = Type.Object(
  {
    ReferenceId: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The ID of the reference data source that is being updated. You can use the <a>DescribeApplication</a> operation to get this value.',
      }),
    ]),
    TableNameUpdate: Type.Optional(
      Type.Intersect([
        InAppTableNameSchema,
        Type.Any({ description: 'The in-application table name that is created by this update.' }),
      ]),
    ),
    S3ReferenceDataSourceUpdate: Type.Optional(
      Type.Intersect([
        S3ReferenceDataSourceUpdateSchema,
        Type.Any({
          description:
            'Describes the S3 bucket name, object key name, and IAM role that Kinesis Data Analytics can assume to read the Amazon S3 object on your behalf and populate the in-application reference table.',
        }),
      ]),
    ),
    ReferenceSchemaUpdate: Type.Optional(
      Type.Intersect([
        SourceSchemaSchema,
        Type.Any({
          description:
            'Describes the format of the data in the streaming source, and how each data element maps to corresponding columns created in the in-application stream. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ReferenceDataSourceUpdate',
    description:
      'When you update a reference data source configuration for a SQL-based Kinesis Data Analytics application, this object provides all the updated values (such as the source bucket name and object key name), the in-application table name that is created, and updated mapping information that maps the data in the Amazon S3 object to the in-application reference table that is created.',
  },
)

export type ReferenceDataSourceUpdate = Static<typeof ReferenceDataSourceUpdateSchema>

export const ReferenceDataSourceUpdatesSchema = Type.Array(ReferenceDataSourceUpdateSchema, {
  ref: 'ReferenceDataSourceUpdates',
})

export type ReferenceDataSourceUpdates = Static<typeof ReferenceDataSourceUpdatesSchema>

export const SqlApplicationConfigurationUpdateSchema = Type.Object(
  {
    InputUpdates: Type.Optional(
      Type.Intersect([
        InputUpdatesSchema,
        Type.Any({
          description:
            'The array of <a>InputUpdate</a> objects describing the new input streams used by the application.',
        }),
      ]),
    ),
    OutputUpdates: Type.Optional(
      Type.Intersect([
        OutputUpdatesSchema,
        Type.Any({
          description:
            'The array of <a>OutputUpdate</a> objects describing the new destination streams used by the application.',
        }),
      ]),
    ),
    ReferenceDataSourceUpdates: Type.Optional(
      Type.Intersect([
        ReferenceDataSourceUpdatesSchema,
        Type.Any({
          description:
            'The array of <a>ReferenceDataSourceUpdate</a> objects describing the new reference data sources used by the application.',
        }),
      ]),
    ),
  },
  {
    ref: 'SqlApplicationConfigurationUpdate',
    description:
      'Describes updates to the input streams, destination streams, and reference data sources for a SQL-based Kinesis Data Analytics application.',
  },
)

export type SqlApplicationConfigurationUpdate = Static<
  typeof SqlApplicationConfigurationUpdateSchema
>

export const S3ContentLocationUpdateSchema = Type.Object(
  {
    BucketARNUpdate: Type.Optional(
      Type.Intersect([
        BucketARNSchema,
        Type.Any({
          description:
            'The new Amazon Resource Name (ARN) for the S3 bucket containing the application code.',
        }),
      ]),
    ),
    FileKeyUpdate: Type.Optional(
      Type.Intersect([
        FileKeySchema,
        Type.Any({
          description: 'The new file key for the object containing the application code.',
        }),
      ]),
    ),
    ObjectVersionUpdate: Type.Optional(
      Type.Intersect([
        ObjectVersionSchema,
        Type.Any({ description: 'The new version of the object containing the application code.' }),
      ]),
    ),
  },
  {
    ref: 'S3ContentLocationUpdate',
    description: 'Describes an update for the Amazon S3 code content location for an application.',
  },
)

export type S3ContentLocationUpdate = Static<typeof S3ContentLocationUpdateSchema>

export const CodeContentUpdateSchema = Type.Object(
  {
    TextContentUpdate: Type.Optional(
      Type.Intersect([
        TextContentSchema,
        Type.Any({ description: 'Describes an update to the text code for an application.' }),
      ]),
    ),
    ZipFileContentUpdate: Type.Optional(
      Type.Intersect([
        ZipFileContentSchema,
        Type.Any({ description: 'Describes an update to the zipped code for an application.' }),
      ]),
    ),
    S3ContentLocationUpdate: Type.Optional(
      Type.Intersect([
        S3ContentLocationUpdateSchema,
        Type.Any({
          description: 'Describes an update to the location of code for an application.',
        }),
      ]),
    ),
  },
  {
    ref: 'CodeContentUpdate',
    description:
      'Describes an update to the code of an application. Not supported for Apache Zeppelin.',
  },
)

export type CodeContentUpdate = Static<typeof CodeContentUpdateSchema>

export const ApplicationCodeConfigurationUpdateSchema = Type.Object(
  {
    CodeContentTypeUpdate: Type.Optional(
      Type.Intersect([
        CodeContentTypeSchema,
        Type.Any({ description: 'Describes updates to the code content type.' }),
      ]),
    ),
    CodeContentUpdate: Type.Optional(
      Type.Intersect([
        CodeContentUpdateSchema,
        Type.Any({ description: 'Describes updates to the code content of an application.' }),
      ]),
    ),
  },
  {
    ref: 'ApplicationCodeConfigurationUpdate',
    description:
      'Describes code configuration updates for an application. This is supported for a Flink-based Kinesis Data Analytics application or a SQL-based Kinesis Data Analytics application.',
  },
)

export type ApplicationCodeConfigurationUpdate = Static<
  typeof ApplicationCodeConfigurationUpdateSchema
>

export const CheckpointConfigurationUpdateSchema = Type.Object(
  {
    ConfigurationTypeUpdate: Type.Optional(
      Type.Intersect([
        ConfigurationTypeSchema,
        Type.Any({
          description:
            '<p>Describes updates to whether the application uses the default checkpointing behavior of Kinesis Data Analytics. You must set this property to <code>CUSTOM</code> in order to set the <code>CheckpointingEnabled</code>, <code>CheckpointInterval</code>, or <code>MinPauseBetweenCheckpoints</code> parameters. </p> <note> <p>If this value is set to <code>DEFAULT</code>, the application will use the following values, even if they are set to other values using APIs or application code:</p> <ul> <li> <p> <b>CheckpointingEnabled:</b> true</p> </li> <li> <p> <b>CheckpointInterval:</b> 60000</p> </li> <li> <p> <b>MinPauseBetweenCheckpoints:</b> 5000</p> </li> </ul> </note>',
        }),
      ]),
    ),
    CheckpointingEnabledUpdate: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description:
            '<p>Describes updates to whether checkpointing is enabled for an application.</p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>CheckpointingEnabled</code> value of <code>true</code>, even if this value is set to another value using this API or in application code.</p> </note>',
        }),
      ]),
    ),
    CheckpointIntervalUpdate: Type.Optional(
      Type.Intersect([
        CheckpointIntervalSchema,
        Type.Any({
          description:
            '<p>Describes updates to the interval in milliseconds between checkpoint operations.</p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>CheckpointInterval</code> value of 60000, even if this value is set to another value using this API or in application code.</p> </note>',
        }),
      ]),
    ),
    MinPauseBetweenCheckpointsUpdate: Type.Optional(
      Type.Intersect([
        MinPauseBetweenCheckpointsSchema,
        Type.Any({
          description:
            '<p>Describes updates to the minimum time in milliseconds after a checkpoint operation completes that a new checkpoint operation can start.</p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>MinPauseBetweenCheckpoints</code> value of 5000, even if this value is set using this API or in application code.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'CheckpointConfigurationUpdate',
    description:
      'Describes updates to the checkpointing parameters for a Flink-based Kinesis Data Analytics application.',
  },
)

export type CheckpointConfigurationUpdate = Static<typeof CheckpointConfigurationUpdateSchema>

export const MonitoringConfigurationUpdateSchema = Type.Object(
  {
    ConfigurationTypeUpdate: Type.Optional(
      Type.Intersect([
        ConfigurationTypeSchema,
        Type.Any({
          description:
            'Describes updates to whether to use the default CloudWatch logging configuration for an application. You must set this property to <code>CUSTOM</code> in order to set the <code>LogLevel</code> or <code>MetricsLevel</code> parameters.',
        }),
      ]),
    ),
    MetricsLevelUpdate: Type.Optional(
      Type.Intersect([
        MetricsLevelSchema,
        Type.Any({
          description:
            'Describes updates to the granularity of the CloudWatch Logs for an application. The <code>Parallelism</code> level is not recommended for applications with a Parallelism over 64 due to excessive costs.',
        }),
      ]),
    ),
    LogLevelUpdate: Type.Optional(
      Type.Intersect([
        LogLevelSchema,
        Type.Any({
          description:
            'Describes updates to the verbosity of the CloudWatch Logs for an application.',
        }),
      ]),
    ),
  },
  {
    ref: 'MonitoringConfigurationUpdate',
    description:
      'Describes updates to configuration parameters for Amazon CloudWatch logging for an application.',
  },
)

export type MonitoringConfigurationUpdate = Static<typeof MonitoringConfigurationUpdateSchema>

export const ParallelismConfigurationUpdateSchema = Type.Object(
  {
    ConfigurationTypeUpdate: Type.Optional(
      Type.Intersect([
        ConfigurationTypeSchema,
        Type.Any({
          description:
            "Describes updates to whether the application uses the default parallelism for the Kinesis Data Analytics service, or if a custom parallelism is used. You must set this property to <code>CUSTOM</code> in order to change your application's <code>AutoScalingEnabled</code>, <code>Parallelism</code>, or <code>ParallelismPerKPU</code> properties.",
        }),
      ]),
    ),
    ParallelismUpdate: Type.Optional(
      Type.Intersect([
        ParallelismSchema,
        Type.Any({
          description:
            'Describes updates to the initial number of parallel tasks an application can perform. If <code>AutoScalingEnabled</code> is set to True, then Kinesis Data Analytics can increase the <code>CurrentParallelism</code> value in response to application load. The service can increase <code>CurrentParallelism</code> up to the maximum parallelism, which is <code>ParalellismPerKPU</code> times the maximum KPUs for the application. The maximum KPUs for an application is 32 by default, and can be increased by requesting a limit increase. If application load is reduced, the service will reduce <code>CurrentParallelism</code> down to the <code>Parallelism</code> setting.',
        }),
      ]),
    ),
    ParallelismPerKPUUpdate: Type.Optional(
      Type.Intersect([
        ParallelismPerKPUSchema,
        Type.Any({
          description:
            'Describes updates to the number of parallel tasks an application can perform per Kinesis Processing Unit (KPU) used by the application.',
        }),
      ]),
    ),
    AutoScalingEnabledUpdate: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description:
            'Describes updates to whether the Kinesis Data Analytics service can increase the parallelism of a Flink-based Kinesis Data Analytics application in response to increased throughput.',
        }),
      ]),
    ),
  },
  {
    ref: 'ParallelismConfigurationUpdate',
    description:
      'Describes updates to parameters for how an application executes multiple tasks simultaneously.',
  },
)

export type ParallelismConfigurationUpdate = Static<typeof ParallelismConfigurationUpdateSchema>

export const FlinkApplicationConfigurationUpdateSchema = Type.Object(
  {
    CheckpointConfigurationUpdate: Type.Optional(
      Type.Intersect([
        CheckpointConfigurationUpdateSchema,
        Type.Any({
          description:
            "Describes updates to an application's checkpointing configuration. Checkpointing is the process of persisting application state for fault tolerance.",
        }),
      ]),
    ),
    MonitoringConfigurationUpdate: Type.Optional(
      Type.Intersect([
        MonitoringConfigurationUpdateSchema,
        Type.Any({
          description:
            'Describes updates to the configuration parameters for Amazon CloudWatch logging for an application.',
        }),
      ]),
    ),
    ParallelismConfigurationUpdate: Type.Optional(
      Type.Intersect([
        ParallelismConfigurationUpdateSchema,
        Type.Any({
          description:
            'Describes updates to the parameters for how an application executes multiple tasks simultaneously.',
        }),
      ]),
    ),
  },
  {
    ref: 'FlinkApplicationConfigurationUpdate',
    description:
      'Describes updates to the configuration parameters for a Flink-based Kinesis Data Analytics application.',
  },
)

export type FlinkApplicationConfigurationUpdate = Static<
  typeof FlinkApplicationConfigurationUpdateSchema
>

export const EnvironmentPropertyUpdatesSchema = Type.Object(
  {
    PropertyGroups: Type.Intersect([
      PropertyGroupsSchema,
      Type.Any({ description: 'Describes updates to the execution property groups.' }),
    ]),
  },
  {
    ref: 'EnvironmentPropertyUpdates',
    description:
      'Describes updates to the execution property groups for a Flink-based Kinesis Data Analytics application or a Studio notebook.',
  },
)

export type EnvironmentPropertyUpdates = Static<typeof EnvironmentPropertyUpdatesSchema>

export const ApplicationSnapshotConfigurationUpdateSchema = Type.Object(
  {
    SnapshotsEnabledUpdate: Type.Intersect([
      BooleanObjectSchema,
      Type.Any({
        description: 'Describes updates to whether snapshots are enabled for an application.',
      }),
    ]),
  },
  {
    ref: 'ApplicationSnapshotConfigurationUpdate',
    description:
      'Describes updates to whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
  },
)

export type ApplicationSnapshotConfigurationUpdate = Static<
  typeof ApplicationSnapshotConfigurationUpdateSchema
>

export const VpcConfigurationUpdateSchema = Type.Object(
  {
    VpcConfigurationId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'Describes an update to the ID of the VPC configuration.' }),
    ]),
    SubnetIdUpdates: Type.Optional(
      Type.Intersect([
        SubnetIdsSchema,
        Type.Any({
          description:
            'Describes updates to the array of <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_Subnet.html">Subnet</a> IDs used by the VPC configuration.',
        }),
      ]),
    ),
    SecurityGroupIdUpdates: Type.Optional(
      Type.Intersect([
        SecurityGroupIdsSchema,
        Type.Any({
          description:
            'Describes updates to the array of <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_SecurityGroup.html">SecurityGroup</a> IDs used by the VPC configuration.',
        }),
      ]),
    ),
  },
  {
    ref: 'VpcConfigurationUpdate',
    description: 'Describes updates to the VPC configuration used by the application.',
  },
)

export type VpcConfigurationUpdate = Static<typeof VpcConfigurationUpdateSchema>

export const VpcConfigurationUpdatesSchema = Type.Array(VpcConfigurationUpdateSchema, {
  ref: 'VpcConfigurationUpdates',
})

export type VpcConfigurationUpdates = Static<typeof VpcConfigurationUpdatesSchema>

export const ZeppelinMonitoringConfigurationUpdateSchema = Type.Object(
  {
    LogLevelUpdate: Type.Intersect([
      LogLevelSchema,
      Type.Any({
        description:
          'Updates to the logging level for Apache Zeppelin within a Kinesis Data Analytics Studio notebook.',
      }),
    ]),
  },
  {
    ref: 'ZeppelinMonitoringConfigurationUpdate',
    description:
      'Updates to the monitoring configuration for Apache Zeppelin within a Kinesis Data Analytics Studio notebook.',
  },
)

export type ZeppelinMonitoringConfigurationUpdate = Static<
  typeof ZeppelinMonitoringConfigurationUpdateSchema
>

export const GlueDataCatalogConfigurationUpdateSchema = Type.Object(
  {
    DatabaseARNUpdate: Type.Intersect([
      DatabaseARNSchema,
      Type.Any({ description: 'The updated Amazon Resource Name (ARN) of the database.' }),
    ]),
  },
  {
    ref: 'GlueDataCatalogConfigurationUpdate',
    description:
      'Updates to the configuration of the Glue Data Catalog that you use for SQL queries that you write in a Kinesis Data Analytics Studio notebook.',
  },
)

export type GlueDataCatalogConfigurationUpdate = Static<
  typeof GlueDataCatalogConfigurationUpdateSchema
>

export const CatalogConfigurationUpdateSchema = Type.Object(
  {
    GlueDataCatalogConfigurationUpdate: Type.Intersect([
      GlueDataCatalogConfigurationUpdateSchema,
      Type.Any({
        description:
          'Updates to the configuration parameters for the default Amazon Glue database. You use this database for SQL queries that you write in a Kinesis Data Analytics Studio notebook.',
      }),
    ]),
  },
  {
    ref: 'CatalogConfigurationUpdate',
    description:
      'Updates to the configuration parameters for the default Amazon Glue database. You use this database for SQL queries that you write in a Kinesis Data Analytics Studio notebook.',
  },
)

export type CatalogConfigurationUpdate = Static<typeof CatalogConfigurationUpdateSchema>

export const S3ContentBaseLocationUpdateSchema = Type.Object(
  {
    BucketARNUpdate: Type.Optional(
      Type.Intersect([
        BucketARNSchema,
        Type.Any({ description: 'The updated Amazon Resource Name (ARN) of the S3 bucket.' }),
      ]),
    ),
    BasePathUpdate: Type.Optional(
      Type.Intersect([BasePathSchema, Type.Any({ description: 'The updated S3 bucket path.' })]),
    ),
  },
  {
    ref: 'S3ContentBaseLocationUpdate',
    description:
      'The information required to update the S3 base location that holds the application.',
  },
)

export type S3ContentBaseLocationUpdate = Static<typeof S3ContentBaseLocationUpdateSchema>

export const DeployAsApplicationConfigurationUpdateSchema = Type.Object(
  {
    S3ContentLocationUpdate: Type.Optional(
      Type.Intersect([
        S3ContentBaseLocationUpdateSchema,
        Type.Any({
          description:
            'Updates to the location that holds the data required to specify an Amazon Data Analytics application.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeployAsApplicationConfigurationUpdate',
    description:
      'Updates to the configuration information required to deploy an Amazon Data Analytics Studio notebook as an application with durable state.',
  },
)

export type DeployAsApplicationConfigurationUpdate = Static<
  typeof DeployAsApplicationConfigurationUpdateSchema
>

export const ZeppelinApplicationConfigurationUpdateSchema = Type.Object(
  {
    MonitoringConfigurationUpdate: Type.Optional(
      Type.Intersect([
        ZeppelinMonitoringConfigurationUpdateSchema,
        Type.Any({
          description:
            'Updates to the monitoring configuration of a Kinesis Data Analytics Studio notebook.',
        }),
      ]),
    ),
    CatalogConfigurationUpdate: Type.Optional(
      Type.Intersect([
        CatalogConfigurationUpdateSchema,
        Type.Any({
          description:
            'Updates to the configuration of the Amazon Glue Data Catalog that is associated with the Kinesis Data Analytics Studio notebook.',
        }),
      ]),
    ),
    DeployAsApplicationConfigurationUpdate: Type.Optional(
      DeployAsApplicationConfigurationUpdateSchema,
    ),
    CustomArtifactsConfigurationUpdate: Type.Optional(
      Type.Intersect([
        CustomArtifactsConfigurationListSchema,
        Type.Any({
          description:
            'Updates to the customer artifacts. Custom artifacts are dependency JAR files and user-defined functions (UDF).',
        }),
      ]),
    ),
  },
  {
    ref: 'ZeppelinApplicationConfigurationUpdate',
    description: 'Updates to the configuration of Kinesis Data Analytics Studio notebook.',
  },
)

export type ZeppelinApplicationConfigurationUpdate = Static<
  typeof ZeppelinApplicationConfigurationUpdateSchema
>

export const ApplicationConfigurationUpdateSchema = Type.Object(
  {
    SqlApplicationConfigurationUpdate: Type.Optional(
      Type.Intersect([
        SqlApplicationConfigurationUpdateSchema,
        Type.Any({
          description:
            "Describes updates to a SQL-based Kinesis Data Analytics application's configuration.",
        }),
      ]),
    ),
    ApplicationCodeConfigurationUpdate: Type.Optional(
      Type.Intersect([
        ApplicationCodeConfigurationUpdateSchema,
        Type.Any({ description: "Describes updates to an application's code configuration." }),
      ]),
    ),
    FlinkApplicationConfigurationUpdate: Type.Optional(
      Type.Intersect([
        FlinkApplicationConfigurationUpdateSchema,
        Type.Any({
          description:
            "Describes updates to a Flink-based Kinesis Data Analytics application's configuration.",
        }),
      ]),
    ),
    EnvironmentPropertyUpdates: Type.Optional(
      Type.Intersect([
        EnvironmentPropertyUpdatesSchema,
        Type.Any({
          description:
            'Describes updates to the environment properties for a Flink-based Kinesis Data Analytics application.',
        }),
      ]),
    ),
    ApplicationSnapshotConfigurationUpdate: Type.Optional(
      Type.Intersect([
        ApplicationSnapshotConfigurationUpdateSchema,
        Type.Any({
          description:
            'Describes whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
        }),
      ]),
    ),
    VpcConfigurationUpdates: Type.Optional(
      Type.Intersect([
        VpcConfigurationUpdatesSchema,
        Type.Any({
          description:
            'Updates to the array of descriptions of VPC configurations available to the application.',
        }),
      ]),
    ),
    ZeppelinApplicationConfigurationUpdate: Type.Optional(
      Type.Intersect([
        ZeppelinApplicationConfigurationUpdateSchema,
        Type.Any({
          description: 'Updates to the configuration of a Kinesis Data Analytics Studio notebook.',
        }),
      ]),
    ),
  },
  {
    ref: 'ApplicationConfigurationUpdate',
    description: "Describes updates to an application's configuration.",
  },
)

export type ApplicationConfigurationUpdate = Static<typeof ApplicationConfigurationUpdateSchema>

export const RunConfigurationUpdateSchema = Type.Object(
  {
    FlinkRunConfiguration: Type.Optional(
      Type.Intersect([
        FlinkRunConfigurationSchema,
        Type.Any({
          description:
            'Describes the starting parameters for a Flink-based Kinesis Data Analytics application.',
        }),
      ]),
    ),
    ApplicationRestoreConfiguration: Type.Optional(
      Type.Intersect([
        ApplicationRestoreConfigurationSchema,
        Type.Any({
          description: 'Describes updates to the restore behavior of a restarting application.',
        }),
      ]),
    ),
  },
  {
    ref: 'RunConfigurationUpdate',
    description:
      'Describes the updates to the starting parameters for a Kinesis Data Analytics application.',
  },
)

export type RunConfigurationUpdate = Static<typeof RunConfigurationUpdateSchema>

export const CloudWatchLoggingOptionUpdateSchema = Type.Object(
  {
    CloudWatchLoggingOptionId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'The ID of the CloudWatch logging option to update' }),
    ]),
    LogStreamARNUpdate: Type.Optional(
      Type.Intersect([
        LogStreamARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the CloudWatch log to receive application messages.',
        }),
      ]),
    ),
  },
  {
    ref: 'CloudWatchLoggingOptionUpdate',
    description: 'Describes the Amazon CloudWatch logging option updates.',
  },
)

export type CloudWatchLoggingOptionUpdate = Static<typeof CloudWatchLoggingOptionUpdateSchema>

export const CloudWatchLoggingOptionUpdatesSchema = Type.Array(
  CloudWatchLoggingOptionUpdateSchema,
  { ref: 'CloudWatchLoggingOptionUpdates' },
)

export type CloudWatchLoggingOptionUpdates = Static<typeof CloudWatchLoggingOptionUpdatesSchema>

export const UpdateApplicationRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'The name of the application to update.' }),
    ]),
    CurrentApplicationVersionId: Type.Optional(
      Type.Intersect([
        ApplicationVersionIdSchema,
        Type.Any({
          description:
            'The current application version ID. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>.You can retrieve the application version ID using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.',
        }),
      ]),
    ),
    ApplicationConfigurationUpdate: Type.Optional(
      Type.Intersect([
        ApplicationConfigurationUpdateSchema,
        Type.Any({ description: 'Describes application configuration updates.' }),
      ]),
    ),
    ServiceExecutionRoleUpdate: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({ description: 'Describes updates to the service execution role.' }),
      ]),
    ),
    RunConfigurationUpdate: Type.Optional(
      Type.Intersect([
        RunConfigurationUpdateSchema,
        Type.Any({ description: "Describes updates to the application's starting parameters." }),
      ]),
    ),
    CloudWatchLoggingOptionUpdates: Type.Optional(
      Type.Intersect([
        CloudWatchLoggingOptionUpdatesSchema,
        Type.Any({
          description:
            'Describes application Amazon CloudWatch logging option updates. You can only update existing CloudWatch logging options with this action. To add a new CloudWatch logging option, use <a>AddApplicationCloudWatchLoggingOption</a>.',
        }),
      ]),
    ),
    ConditionalToken: Type.Optional(
      Type.Intersect([
        ConditionalTokenSchema,
        Type.Any({
          description:
            "A value you use to implement strong concurrency for application updates. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You get the application's current <code>ConditionalToken</code> using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.",
        }),
      ]),
    ),
  },
  { ref: 'UpdateApplicationRequest' },
)

export type UpdateApplicationRequest = Static<typeof UpdateApplicationRequestSchema>

export const UpdateApplicationMaintenanceConfigurationResponseSchema = Type.Object(
  {
    ApplicationARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the application.' }),
      ]),
    ),
    ApplicationMaintenanceConfigurationDescription: Type.Optional(
      Type.Intersect([
        ApplicationMaintenanceConfigurationDescriptionSchema,
        Type.Any({
          description: 'The application maintenance configuration description after the update.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateApplicationMaintenanceConfigurationResponse' },
)

export type UpdateApplicationMaintenanceConfigurationResponse = Static<
  typeof UpdateApplicationMaintenanceConfigurationResponseSchema
>

export const ApplicationMaintenanceConfigurationUpdateSchema = Type.Object(
  {
    ApplicationMaintenanceWindowStartTimeUpdate: Type.Intersect([
      ApplicationMaintenanceWindowStartTimeSchema,
      Type.Any({ description: 'The updated start time for the maintenance window.' }),
    ]),
  },
  {
    ref: 'ApplicationMaintenanceConfigurationUpdate',
    description: 'Describes the updated maintenance configuration for the application.',
  },
)

export type ApplicationMaintenanceConfigurationUpdate = Static<
  typeof ApplicationMaintenanceConfigurationUpdateSchema
>

export const UpdateApplicationMaintenanceConfigurationRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({
        description:
          'The name of the application for which you want to update the maintenance configuration.',
      }),
    ]),
    ApplicationMaintenanceConfigurationUpdate: Type.Intersect([
      ApplicationMaintenanceConfigurationUpdateSchema,
      Type.Any({ description: 'Describes the application maintenance configuration update.' }),
    ]),
  },
  { ref: 'UpdateApplicationMaintenanceConfigurationRequest' },
)

export type UpdateApplicationMaintenanceConfigurationRequest = Static<
  typeof UpdateApplicationMaintenanceConfigurationRequestSchema
>

export const PropertyKeySchema = Type.String({ ref: 'PropertyKey', minLength: 1, maxLength: 2048 })

export type PropertyKey = Static<typeof PropertyKeySchema>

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
