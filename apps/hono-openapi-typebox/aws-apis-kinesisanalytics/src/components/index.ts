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

export const AddApplicationCloudWatchLoggingOptionResponseSchema = Type.Object(
  {},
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

export const ApplicationVersionIdSchema = Type.Integer({
  ref: 'ApplicationVersionId',
  minimum: 1,
  maximum: 999999999,
})

export type ApplicationVersionId = Static<typeof ApplicationVersionIdSchema>

export const LogStreamARNSchema = Type.String({
  ref: 'LogStreamARN',
  pattern: 'arn:.*',
  minLength: 1,
  maxLength: 2048,
})

export type LogStreamARN = Static<typeof LogStreamARNSchema>

export const RoleARNSchema = Type.String({
  ref: 'RoleARN',
  pattern: 'arn:aws:iam::\\d{12}:role/?[a-zA-Z_0-9+=,.@\\-_/]+',
  minLength: 1,
  maxLength: 2048,
})

export type RoleARN = Static<typeof RoleARNSchema>

export const CloudWatchLoggingOptionSchema = Type.Object(
  {
    LogStreamARN: Type.Intersect([
      LogStreamARNSchema,
      Type.Any({ description: 'ARN of the CloudWatch log to receive application messages.' }),
    ]),
    RoleARN: Type.Intersect([
      RoleARNSchema,
      Type.Any({
        description:
          'IAM ARN of the role to use to send application messages. Note: To write application messages to CloudWatch, the IAM role that is used must have the <code>PutLogEvents</code> policy action enabled.',
      }),
    ]),
  },
  {
    ref: 'CloudWatchLoggingOption',
    description:
      'Provides a description of CloudWatch logging options, including the log stream Amazon Resource Name (ARN) and the role ARN.',
  },
)

export type CloudWatchLoggingOption = Static<typeof CloudWatchLoggingOptionSchema>

export const AddApplicationCloudWatchLoggingOptionRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'The Kinesis Analytics application name.' }),
    ]),
    CurrentApplicationVersionId: Type.Intersect([
      ApplicationVersionIdSchema,
      Type.Any({ description: 'The version ID of the Kinesis Analytics application.' }),
    ]),
    CloudWatchLoggingOption: Type.Intersect([
      CloudWatchLoggingOptionSchema,
      Type.Any({
        description:
          'Provides the CloudWatch log stream Amazon Resource Name (ARN) and the IAM role ARN. Note: To write application messages to CloudWatch, the IAM role that is used must have the <code>PutLogEvents</code> policy action enabled.',
      }),
    ]),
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

export const UnsupportedOperationExceptionSchema = Type.Any({
  ref: 'UnsupportedOperationException',
})

export type UnsupportedOperationException = Static<typeof UnsupportedOperationExceptionSchema>

export const AddApplicationInputResponseSchema = Type.Object(
  {},
  { ref: 'AddApplicationInputResponse', description: '<p/>' },
)

export type AddApplicationInputResponse = Static<typeof AddApplicationInputResponseSchema>

export const InAppStreamNameSchema = Type.String({
  ref: 'InAppStreamName',
  minLength: 1,
  maxLength: 32,
})

export type InAppStreamName = Static<typeof InAppStreamNameSchema>

export const ResourceARNSchema = Type.String({
  ref: 'ResourceARN',
  pattern: 'arn:.*',
  minLength: 1,
  maxLength: 2048,
})

export type ResourceARN = Static<typeof ResourceARNSchema>

export const InputLambdaProcessorSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({
        description:
          '<p>The ARN of the <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a> function that operates on records in the stream.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: AWS Lambda</a> </p> </note>',
      }),
    ]),
    RoleARN: Type.Intersect([
      RoleARNSchema,
      Type.Any({
        description: 'The ARN of the IAM role that is used to access the AWS Lambda function.',
      }),
    ]),
  },
  {
    ref: 'InputLambdaProcessor',
    description:
      'An object that contains the Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a> function that is used to preprocess records in the stream, and the ARN of the IAM role that is used to access the AWS Lambda function. ',
  },
)

export type InputLambdaProcessor = Static<typeof InputLambdaProcessorSchema>

export const InputProcessingConfigurationSchema = Type.Object(
  {
    InputLambdaProcessor: Type.Intersect([
      InputLambdaProcessorSchema,
      Type.Any({
        description:
          'The <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputLambdaProcessor.html">InputLambdaProcessor</a> that is used to preprocess the records in the stream before being processed by your application code.',
      }),
    ]),
  },
  {
    ref: 'InputProcessingConfiguration',
    description:
      'Provides a description of a processor that is used to preprocess the records in the stream before being processed by your application code. Currently, the only input processor available is <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a>.',
  },
)

export type InputProcessingConfiguration = Static<typeof InputProcessingConfigurationSchema>

export const KinesisStreamsInputSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({ description: 'ARN of the input Amazon Kinesis stream to read.' }),
    ]),
    RoleARN: Type.Intersect([
      RoleARNSchema,
      Type.Any({
        description:
          'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream on your behalf. You need to grant the necessary permissions to this role.',
      }),
    ]),
  },
  {
    ref: 'KinesisStreamsInput',
    description:
      " Identifies an Amazon Kinesis stream as the streaming source. You provide the stream's Amazon Resource Name (ARN) and an IAM role ARN that enables Amazon Kinesis Analytics to access the stream on your behalf.",
  },
)

export type KinesisStreamsInput = Static<typeof KinesisStreamsInputSchema>

export const KinesisFirehoseInputSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({ description: 'ARN of the input delivery stream.' }),
    ]),
    RoleARN: Type.Intersect([
      RoleARNSchema,
      Type.Any({
        description:
          'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream on your behalf. You need to make sure that the role has the necessary permissions to access the stream.',
      }),
    ]),
  },
  {
    ref: 'KinesisFirehoseInput',
    description:
      " Identifies an Amazon Kinesis Firehose delivery stream as the streaming source. You provide the delivery stream's Amazon Resource Name (ARN) and an IAM role ARN that enables Amazon Kinesis Analytics to access the stream on your behalf.",
  },
)

export type KinesisFirehoseInput = Static<typeof KinesisFirehoseInputSchema>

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
        Type.Any({
          description:
            'Number of in-application streams to create. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/limits.html">Limits</a>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'InputParallelism',
    description:
      'Describes the number of in-application streams to create for a given streaming source. For information about parallelism, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-input.html">Configuring Application Input</a>. ',
  },
)

export type InputParallelism = Static<typeof InputParallelismSchema>

export const RecordFormatTypeSchema = Type.Union([Type.Literal('JSON'), Type.Literal('CSV')], {
  ref: 'RecordFormatType',
})

export type RecordFormatType = Static<typeof RecordFormatTypeSchema>

export const RecordRowPathSchema = Type.String({ ref: 'RecordRowPath', minLength: 1 })

export type RecordRowPath = Static<typeof RecordRowPathSchema>

export const JSONMappingParametersSchema = Type.Object(
  {
    RecordRowPath: Type.Intersect([
      RecordRowPathSchema,
      Type.Any({ description: 'Path to the top-level parent that contains the records.' }),
    ]),
  },
  {
    ref: 'JSONMappingParameters',
    description:
      'Provides additional mapping information when JSON is the record format on the streaming source.',
  },
)

export type JSONMappingParameters = Static<typeof JSONMappingParametersSchema>

export const RecordRowDelimiterSchema = Type.String({ ref: 'RecordRowDelimiter', minLength: 1 })

export type RecordRowDelimiter = Static<typeof RecordRowDelimiterSchema>

export const RecordColumnDelimiterSchema = Type.String({
  ref: 'RecordColumnDelimiter',
  minLength: 1,
})

export type RecordColumnDelimiter = Static<typeof RecordColumnDelimiterSchema>

export const CSVMappingParametersSchema = Type.Object(
  {
    RecordRowDelimiter: Type.Intersect([
      RecordRowDelimiterSchema,
      Type.Any({
        description:
          "Row delimiter. For example, in a CSV format, <i>'\\n'</i> is the typical row delimiter.",
      }),
    ]),
    RecordColumnDelimiter: Type.Intersect([
      RecordColumnDelimiterSchema,
      Type.Any({
        description:
          'Column delimiter. For example, in a CSV format, a comma (",") is the typical column delimiter.',
      }),
    ]),
  },
  {
    ref: 'CSVMappingParameters',
    description:
      '<p>Provides additional mapping information when the record format uses delimiters, such as CSV. For example, the following sample records use CSV format, where the records use the <i>\'\\n\'</i> as the row delimiter and a comma (",") as the column delimiter: </p> <p> <code>"name1", "address1"</code> </p> <p> <code>"name2", "address2"</code> </p>',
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
      'When configuring application input at the time of creating or updating an application, provides additional mapping information specific to the record format (such as JSON, CSV, or record fields delimited by some delimiter) on the streaming source.',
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
            'When configuring application input at the time of creating or updating an application, provides additional mapping information specific to the record format (such as JSON, CSV, or record fields delimited by some delimiter) on the streaming source.',
        }),
      ]),
    ),
  },
  {
    ref: 'RecordFormat',
    description:
      ' Describes the record format and relevant mapping information that should be applied to schematize the records on the stream. ',
  },
)

export type RecordFormat = Static<typeof RecordFormatSchema>

export const RecordEncodingSchema = Type.String({ ref: 'RecordEncoding', pattern: 'UTF-8' })

export type RecordEncoding = Static<typeof RecordEncodingSchema>

export const RecordColumnNameSchema = Type.String({ ref: 'RecordColumnName' })

export type RecordColumnName = Static<typeof RecordColumnNameSchema>

export const RecordColumnMappingSchema = Type.String({ ref: 'RecordColumnMapping' })

export type RecordColumnMapping = Static<typeof RecordColumnMappingSchema>

export const RecordColumnSqlTypeSchema = Type.String({ ref: 'RecordColumnSqlType', minLength: 1 })

export type RecordColumnSqlType = Static<typeof RecordColumnSqlTypeSchema>

export const RecordColumnSchema = Type.Object(
  {
    Name: Type.Intersect([
      RecordColumnNameSchema,
      Type.Any({
        description:
          'Name of the column created in the in-application input stream or reference table.',
      }),
    ]),
    Mapping: Type.Optional(
      Type.Intersect([
        RecordColumnMappingSchema,
        Type.Any({
          description:
            'Reference to the data element in the streaming input or the reference data source. This element is required if the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_RecordFormat.html#analytics-Type-RecordFormat-RecordFormatTypel">RecordFormatType</a> is <code>JSON</code>.',
        }),
      ]),
    ),
    SqlType: Type.Intersect([
      RecordColumnSqlTypeSchema,
      Type.Any({
        description:
          'Type of column created in the in-application input stream or reference table.',
      }),
    ]),
  },
  {
    ref: 'RecordColumn',
    description:
      '<p>Describes the mapping of each data element in the streaming source to the corresponding column in the in-application stream.</p> <p>Also used to describe the format of the reference data source.</p>',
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
      Type.Any({ description: 'A list of <code>RecordColumn</code> objects.' }),
    ]),
  },
  {
    ref: 'SourceSchema',
    description:
      'Describes the format of the data in the streaming source, and how each data element maps to corresponding columns created in the in-application stream.',
  },
)

export type SourceSchema = Static<typeof SourceSchemaSchema>

export const InputSchema = Type.Object(
  {
    NamePrefix: Type.Intersect([
      InAppStreamNameSchema,
      Type.Any({
        description:
          'Name prefix to use when creating an in-application stream. Suppose that you specify a prefix "MyInApplicationStream." Amazon Kinesis Analytics then creates one or more (as per the <code>InputParallelism</code> count you specified) in-application streams with names "MyInApplicationStream_001," "MyInApplicationStream_002," and so on. ',
      }),
    ]),
    InputProcessingConfiguration: Type.Optional(
      Type.Intersect([
        InputProcessingConfigurationSchema,
        Type.Any({
          description:
            'The <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputProcessingConfiguration.html">InputProcessingConfiguration</a> for the input. An input processor transforms records as they are received from the stream, before the application\'s SQL code executes. Currently, the only input processing configuration available is <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputLambdaProcessor.html">InputLambdaProcessor</a>.',
        }),
      ]),
    ),
    KinesisStreamsInput: Type.Optional(
      Type.Intersect([
        KinesisStreamsInputSchema,
        Type.Any({
          description:
            "<p>If the streaming source is an Amazon Kinesis stream, identifies the stream's Amazon Resource Name (ARN) and an IAM role that enables Amazon Kinesis Analytics to access the stream on your behalf.</p> <p>Note: Either <code>KinesisStreamsInput</code> or <code>KinesisFirehoseInput</code> is required.</p>",
        }),
      ]),
    ),
    KinesisFirehoseInput: Type.Optional(
      Type.Intersect([
        KinesisFirehoseInputSchema,
        Type.Any({
          description:
            "<p>If the streaming source is an Amazon Kinesis Firehose delivery stream, identifies the delivery stream's ARN and an IAM role that enables Amazon Kinesis Analytics to access the stream on your behalf.</p> <p>Note: Either <code>KinesisStreamsInput</code> or <code>KinesisFirehoseInput</code> is required.</p>",
        }),
      ]),
    ),
    InputParallelism: Type.Optional(
      Type.Intersect([
        InputParallelismSchema,
        Type.Any({
          description:
            '<p>Describes the number of in-application streams to create. </p> <p>Data from your source is routed to these in-application input streams.</p> <p> (see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-input.html">Configuring Application Input</a>.</p>',
        }),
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
      'When you configure the application input, you specify the streaming source, the in-application stream name that is created, and the mapping between the two. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-input.html">Configuring Application Input</a>. ',
  },
)

export type Input = Static<typeof InputSchema>

export const AddApplicationInputRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({
        description:
          'Name of your existing Amazon Kinesis Analytics application to which you want to add the streaming source.',
      }),
    ]),
    CurrentApplicationVersionId: Type.Intersect([
      ApplicationVersionIdSchema,
      Type.Any({
        description:
          'Current version of your Amazon Kinesis Analytics application. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to find the current application version.',
      }),
    ]),
    Input: Type.Intersect([
      InputSchema,
      Type.Any({
        description:
          'The <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_Input.html">Input</a> to add.',
      }),
    ]),
  },
  { ref: 'AddApplicationInputRequest', description: '<p/>' },
)

export type AddApplicationInputRequest = Static<typeof AddApplicationInputRequestSchema>

export const CodeValidationExceptionSchema = Type.Any({ ref: 'CodeValidationException' })

export type CodeValidationException = Static<typeof CodeValidationExceptionSchema>

export const AddApplicationInputProcessingConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'AddApplicationInputProcessingConfigurationResponse' },
)

export type AddApplicationInputProcessingConfigurationResponse = Static<
  typeof AddApplicationInputProcessingConfigurationResponseSchema
>

export const IdSchema = Type.String({
  ref: 'Id',
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 50,
})

export type Id = Static<typeof IdSchema>

export const AddApplicationInputProcessingConfigurationRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({
        description:
          'Name of the application to which you want to add the input processing configuration.',
      }),
    ]),
    CurrentApplicationVersionId: Type.Intersect([
      ApplicationVersionIdSchema,
      Type.Any({
        description:
          'Version of the application to which you want to add the input processing configuration. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned.',
      }),
    ]),
    InputId: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The ID of the input configuration to add the input processing configuration to. You can get a list of the input IDs for an application using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation.',
      }),
    ]),
    InputProcessingConfiguration: Type.Intersect([
      InputProcessingConfigurationSchema,
      Type.Any({
        description:
          'The <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputProcessingConfiguration.html">InputProcessingConfiguration</a> to add to the application.',
      }),
    ]),
  },
  { ref: 'AddApplicationInputProcessingConfigurationRequest' },
)

export type AddApplicationInputProcessingConfigurationRequest = Static<
  typeof AddApplicationInputProcessingConfigurationRequestSchema
>

export const AddApplicationOutputResponseSchema = Type.Object(
  {},
  { ref: 'AddApplicationOutputResponse', description: '<p/>' },
)

export type AddApplicationOutputResponse = Static<typeof AddApplicationOutputResponseSchema>

export const KinesisStreamsOutputSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({ description: 'ARN of the destination Amazon Kinesis stream to write to.' }),
    ]),
    RoleARN: Type.Intersect([
      RoleARNSchema,
      Type.Any({
        description:
          'ARN of the IAM role that Amazon Kinesis Analytics can assume to write to the destination stream on your behalf. You need to grant the necessary permissions to this role.',
      }),
    ]),
  },
  {
    ref: 'KinesisStreamsOutput',
    description:
      'When configuring application output, identifies an Amazon Kinesis stream as the destination. You provide the stream Amazon Resource Name (ARN) and also an IAM role ARN that Amazon Kinesis Analytics can use to write to the stream on your behalf.',
  },
)

export type KinesisStreamsOutput = Static<typeof KinesisStreamsOutputSchema>

export const KinesisFirehoseOutputSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({
        description: 'ARN of the destination Amazon Kinesis Firehose delivery stream to write to.',
      }),
    ]),
    RoleARN: Type.Intersect([
      RoleARNSchema,
      Type.Any({
        description:
          'ARN of the IAM role that Amazon Kinesis Analytics can assume to write to the destination stream on your behalf. You need to grant the necessary permissions to this role.',
      }),
    ]),
  },
  {
    ref: 'KinesisFirehoseOutput',
    description:
      'When configuring application output, identifies an Amazon Kinesis Firehose delivery stream as the destination. You provide the stream Amazon Resource Name (ARN) and an IAM role that enables Amazon Kinesis Analytics to write to the stream on your behalf.',
  },
)

export type KinesisFirehoseOutput = Static<typeof KinesisFirehoseOutputSchema>

export const LambdaOutputSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({
        description:
          '<p>Amazon Resource Name (ARN) of the destination Lambda function to write to.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: AWS Lambda</a> </p> </note>',
      }),
    ]),
    RoleARN: Type.Intersect([
      RoleARNSchema,
      Type.Any({
        description:
          'ARN of the IAM role that Amazon Kinesis Analytics can assume to write to the destination function on your behalf. You need to grant the necessary permissions to this role. ',
      }),
    ]),
  },
  {
    ref: 'LambdaOutput',
    description:
      'When configuring application output, identifies an AWS Lambda function as the destination. You provide the function Amazon Resource Name (ARN) and also an IAM role ARN that Amazon Kinesis Analytics can use to write to the function on your behalf. ',
  },
)

export type LambdaOutput = Static<typeof LambdaOutputSchema>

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
      'Describes the data format when records are written to the destination. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-output.html">Configuring Application Output</a>. ',
  },
)

export type DestinationSchema = Static<typeof DestinationSchemaSchema>

export const OutputSchema = Type.Object(
  {
    Name: Type.Intersect([
      InAppStreamNameSchema,
      Type.Any({ description: 'Name of the in-application stream.' }),
    ]),
    KinesisStreamsOutput: Type.Optional(
      Type.Intersect([
        KinesisStreamsOutputSchema,
        Type.Any({ description: 'Identifies an Amazon Kinesis stream as the destination.' }),
      ]),
    ),
    KinesisFirehoseOutput: Type.Optional(
      Type.Intersect([
        KinesisFirehoseOutputSchema,
        Type.Any({
          description: 'Identifies an Amazon Kinesis Firehose delivery stream as the destination.',
        }),
      ]),
    ),
    LambdaOutput: Type.Optional(
      Type.Intersect([
        LambdaOutputSchema,
        Type.Any({ description: 'Identifies an AWS Lambda function as the destination.' }),
      ]),
    ),
    DestinationSchema: Type.Intersect([
      DestinationSchemaSchema,
      Type.Any({
        description:
          'Describes the data format when records are written to the destination. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-output.html">Configuring Application Output</a>.',
      }),
    ]),
  },
  {
    ref: 'Output',
    description:
      '<p> Describes application output configuration in which you identify an in-application stream and a destination where you want the in-application stream data to be written. The destination can be an Amazon Kinesis stream or an Amazon Kinesis Firehose delivery stream. </p> <p/> <p>For limits on how many destinations an application can write and other limitations, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/limits.html">Limits</a>. </p>',
  },
)

export type Output = Static<typeof OutputSchema>

export const AddApplicationOutputRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({
        description: 'Name of the application to which you want to add the output configuration.',
      }),
    ]),
    CurrentApplicationVersionId: Type.Intersect([
      ApplicationVersionIdSchema,
      Type.Any({
        description:
          'Version of the application to which you want to add the output configuration. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned. ',
      }),
    ]),
    Output: Type.Intersect([
      OutputSchema,
      Type.Any({
        description:
          'An array of objects, each describing one output configuration. In the output configuration, you specify the name of an in-application stream, a destination (that is, an Amazon Kinesis stream, an Amazon Kinesis Firehose delivery stream, or an AWS Lambda function), and record the formation to use when writing to the destination.',
      }),
    ]),
  },
  { ref: 'AddApplicationOutputRequest', description: '<p/>' },
)

export type AddApplicationOutputRequest = Static<typeof AddApplicationOutputRequestSchema>

export const AddApplicationReferenceDataSourceResponseSchema = Type.Object(
  {},
  { ref: 'AddApplicationReferenceDataSourceResponse', description: '<p/>' },
)

export type AddApplicationReferenceDataSourceResponse = Static<
  typeof AddApplicationReferenceDataSourceResponseSchema
>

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

export const S3ReferenceDataSourceSchema = Type.Object(
  {
    BucketARN: Type.Intersect([
      BucketARNSchema,
      Type.Any({ description: 'Amazon Resource Name (ARN) of the S3 bucket.' }),
    ]),
    FileKey: Type.Intersect([
      FileKeySchema,
      Type.Any({ description: 'Object key name containing reference data.' }),
    ]),
    ReferenceRoleARN: Type.Intersect([
      RoleARNSchema,
      Type.Any({
        description:
          'ARN of the IAM role that the service can assume to read data on your behalf. This role must have permission for the <code>s3:GetObject</code> action on the object and trust policy that allows Amazon Kinesis Analytics service principal to assume this role.',
      }),
    ]),
  },
  {
    ref: 'S3ReferenceDataSource',
    description:
      '<p>Identifies the S3 bucket and object that contains the reference data. Also identifies the IAM role Amazon Kinesis Analytics can assume to read this object on your behalf.</p> <p>An Amazon Kinesis Analytics application loads reference data only once. If the data changes, you call the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_UpdateApplication.html">UpdateApplication</a> operation to trigger reloading of data into your application.</p>',
  },
)

export type S3ReferenceDataSource = Static<typeof S3ReferenceDataSourceSchema>

export const ReferenceDataSourceSchema = Type.Object(
  {
    TableName: Type.Intersect([
      InAppTableNameSchema,
      Type.Any({ description: 'Name of the in-application table to create.' }),
    ]),
    S3ReferenceDataSource: Type.Optional(
      Type.Intersect([
        S3ReferenceDataSourceSchema,
        Type.Any({
          description:
            'Identifies the S3 bucket and object that contains the reference data. Also identifies the IAM role Amazon Kinesis Analytics can assume to read this object on your behalf. An Amazon Kinesis Analytics application loads reference data only once. If the data changes, you call the <code>UpdateApplication</code> operation to trigger reloading of data into your application. ',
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
      'Describes the reference data source by providing the source information (S3 bucket name and object key name), the resulting in-application table name that is created, and the necessary schema to map the data elements in the Amazon S3 object to the in-application table.',
  },
)

export type ReferenceDataSource = Static<typeof ReferenceDataSourceSchema>

export const AddApplicationReferenceDataSourceRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'Name of an existing application.' }),
    ]),
    CurrentApplicationVersionId: Type.Intersect([
      ApplicationVersionIdSchema,
      Type.Any({
        description:
          'Version of the application for which you are adding the reference data source. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned.',
      }),
    ]),
    ReferenceDataSource: Type.Intersect([
      ReferenceDataSourceSchema,
      Type.Any({
        description:
          'The reference data source can be an object in your Amazon S3 bucket. Amazon Kinesis Analytics reads the object and copies the data into the in-application table that is created. You provide an S3 bucket, object key name, and the resulting in-application table that is created. You must also provide an IAM role with the necessary permissions that Amazon Kinesis Analytics can assume to read the object from your S3 bucket on your behalf.',
      }),
    ]),
  },
  { ref: 'AddApplicationReferenceDataSourceRequest', description: '<p/>' },
)

export type AddApplicationReferenceDataSourceRequest = Static<
  typeof AddApplicationReferenceDataSourceRequestSchema
>

export const ApplicationStatusSchema = Type.Union(
  [
    Type.Literal('DELETING'),
    Type.Literal('STARTING'),
    Type.Literal('STOPPING'),
    Type.Literal('READY'),
    Type.Literal('RUNNING'),
    Type.Literal('UPDATING'),
  ],
  { ref: 'ApplicationStatus' },
)

export type ApplicationStatus = Static<typeof ApplicationStatusSchema>

export const ApplicationSummarySchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'Name of the application.' }),
    ]),
    ApplicationARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({ description: 'ARN of the application.' }),
    ]),
    ApplicationStatus: Type.Intersect([
      ApplicationStatusSchema,
      Type.Any({ description: 'Status of the application.' }),
    ]),
  },
  {
    ref: 'ApplicationSummary',
    description:
      '<note> <p>This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see <a href="/kinesisanalytics/latest/apiv2/Welcome.html">Amazon Kinesis Data Analytics API V2 Documentation</a>.</p> </note> <p>Provides application summary information, including the application Amazon Resource Name (ARN), name, and status.</p>',
  },
)

export type ApplicationSummary = Static<typeof ApplicationSummarySchema>

export const CreateApplicationResponseSchema = Type.Object(
  {
    ApplicationSummary: Type.Intersect([
      ApplicationSummarySchema,
      Type.Any({
        description:
          'In response to your <code>CreateApplication</code> request, Amazon Kinesis Analytics returns a response with a summary of the application it created, including the application Amazon Resource Name (ARN), name, and status.',
      }),
    ]),
  },
  { ref: 'CreateApplicationResponse', description: 'TBD' },
)

export type CreateApplicationResponse = Static<typeof CreateApplicationResponseSchema>

export const ApplicationDescriptionSchema = Type.String({
  ref: 'ApplicationDescription',
  minLength: 0,
  maxLength: 1024,
})

export type ApplicationDescription = Static<typeof ApplicationDescriptionSchema>

export const InputsSchema = Type.Array(InputSchema, { ref: 'Inputs' })

export type Inputs = Static<typeof InputsSchema>

export const OutputsSchema = Type.Array(OutputSchema, { ref: 'Outputs' })

export type Outputs = Static<typeof OutputsSchema>

export const CloudWatchLoggingOptionsSchema = Type.Array(CloudWatchLoggingOptionSchema, {
  ref: 'CloudWatchLoggingOptions',
})

export type CloudWatchLoggingOptions = Static<typeof CloudWatchLoggingOptionsSchema>

export const ApplicationCodeSchema = Type.String({
  ref: 'ApplicationCode',
  minLength: 0,
  maxLength: 102400,
})

export type ApplicationCode = Static<typeof ApplicationCodeSchema>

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
      'A key-value pair (the value is optional) that you can define and assign to AWS resources. If you specify a tag that already exists, the tag value is replaced with the value that you specify in the request. Note that the maximum number of application tags includes system tags. The maximum number of user-defined application tags is 50. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-tagging.html">Using Tagging</a>.',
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
        description:
          'Name of your Amazon Kinesis Analytics application (for example, <code>sample-app</code>).',
      }),
    ]),
    ApplicationDescription: Type.Optional(
      Type.Intersect([
        ApplicationDescriptionSchema,
        Type.Any({ description: 'Summary description of the application.' }),
      ]),
    ),
    Inputs: Type.Optional(
      Type.Intersect([
        InputsSchema,
        Type.Any({
          description:
            '<p>Use this parameter to configure the application input.</p> <p>You can configure your application to receive input from a single streaming source. In this configuration, you map this streaming source to an in-application stream that is created. Your application code can then query the in-application stream like a table (you can think of it as a constantly updating table).</p> <p>For the streaming source, you provide its Amazon Resource Name (ARN) and format of data on the stream (for example, JSON, CSV, etc.). You also must provide an IAM role that Amazon Kinesis Analytics can assume to read this stream on your behalf.</p> <p>To create the in-application stream, you need to specify a schema to transform your data into a schematized version used in SQL. In the schema, you provide the necessary mapping of the data elements in the streaming source to record columns in the in-app stream.</p>',
        }),
      ]),
    ),
    Outputs: Type.Optional(
      Type.Intersect([
        OutputsSchema,
        Type.Any({
          description:
            '<p>You can configure application output to write data from any of the in-application streams to up to three destinations.</p> <p>These destinations can be Amazon Kinesis streams, Amazon Kinesis Firehose delivery streams, AWS Lambda destinations, or any combination of the three.</p> <p>In the configuration, you specify the in-application stream name, the destination stream or Lambda function Amazon Resource Name (ARN), and the format to use when writing data. You must also provide an IAM role that Amazon Kinesis Analytics can assume to write to the destination stream or Lambda function on your behalf.</p> <p>In the output configuration, you also provide the output stream or Lambda function ARN. For stream destinations, you provide the format of data in the stream (for example, JSON, CSV). You also must provide an IAM role that Amazon Kinesis Analytics can assume to write to the stream or Lambda function on your behalf.</p>',
        }),
      ]),
    ),
    CloudWatchLoggingOptions: Type.Optional(
      Type.Intersect([
        CloudWatchLoggingOptionsSchema,
        Type.Any({
          description:
            'Use this parameter to configure a CloudWatch log stream to monitor application configuration errors. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/cloudwatch-logs.html">Working with Amazon CloudWatch Logs</a>.',
        }),
      ]),
    ),
    ApplicationCode: Type.Optional(
      Type.Intersect([
        ApplicationCodeSchema,
        Type.Any({
          description:
            '<p>One or more SQL statements that read input data, transform it, and generate output. For example, you can write a SQL statement that reads data from one in-application stream, generates a running average of the number of advertisement clicks by vendor, and insert resulting rows in another in-application stream using pumps. For more information about the typical pattern, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-app-code.html">Application Code</a>. </p> <p>You can provide such series of SQL statements, where output of one statement can be used as the input for the next statement. You store intermediate results by creating in-application streams and pumps.</p> <p>Note that the application code must create the streams with names specified in the <code>Outputs</code>. For example, if your <code>Outputs</code> defines output streams named <code>ExampleOutputStream1</code> and <code>ExampleOutputStream2</code>, then your application code must create these streams. </p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A list of one or more tags to assign to the application. A tag is a key-value pair that identifies an application. Note that the maximum number of application tags includes system tags. The maximum number of user-defined application tags is 50. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-tagging.html">Using Tagging</a>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateApplicationRequest', description: 'TBD' },
)

export type CreateApplicationRequest = Static<typeof CreateApplicationRequestSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const TooManyTagsExceptionSchema = Type.Any({ ref: 'TooManyTagsException' })

export type TooManyTagsException = Static<typeof TooManyTagsExceptionSchema>

export const DeleteApplicationResponseSchema = Type.Object(
  {},
  { ref: 'DeleteApplicationResponse', description: '<p/>' },
)

export type DeleteApplicationResponse = Static<typeof DeleteApplicationResponseSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const DeleteApplicationRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'Name of the Amazon Kinesis Analytics application to delete.' }),
    ]),
    CreateTimestamp: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          ' You can use the <code>DescribeApplication</code> operation to get this value. ',
      }),
    ]),
  },
  { ref: 'DeleteApplicationRequest', description: '<p/>' },
)

export type DeleteApplicationRequest = Static<typeof DeleteApplicationRequestSchema>

export const DeleteApplicationCloudWatchLoggingOptionResponseSchema = Type.Object(
  {},
  { ref: 'DeleteApplicationCloudWatchLoggingOptionResponse' },
)

export type DeleteApplicationCloudWatchLoggingOptionResponse = Static<
  typeof DeleteApplicationCloudWatchLoggingOptionResponseSchema
>

export const DeleteApplicationCloudWatchLoggingOptionRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'The Kinesis Analytics application name.' }),
    ]),
    CurrentApplicationVersionId: Type.Intersect([
      ApplicationVersionIdSchema,
      Type.Any({ description: 'The version ID of the Kinesis Analytics application.' }),
    ]),
    CloudWatchLoggingOptionId: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The <code>CloudWatchLoggingOptionId</code> of the CloudWatch logging option to delete. You can get the <code>CloudWatchLoggingOptionId</code> by using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation. ',
      }),
    ]),
  },
  { ref: 'DeleteApplicationCloudWatchLoggingOptionRequest' },
)

export type DeleteApplicationCloudWatchLoggingOptionRequest = Static<
  typeof DeleteApplicationCloudWatchLoggingOptionRequestSchema
>

export const DeleteApplicationInputProcessingConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'DeleteApplicationInputProcessingConfigurationResponse' },
)

export type DeleteApplicationInputProcessingConfigurationResponse = Static<
  typeof DeleteApplicationInputProcessingConfigurationResponseSchema
>

export const DeleteApplicationInputProcessingConfigurationRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'The Kinesis Analytics application name.' }),
    ]),
    CurrentApplicationVersionId: Type.Intersect([
      ApplicationVersionIdSchema,
      Type.Any({ description: 'The version ID of the Kinesis Analytics application.' }),
    ]),
    InputId: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The ID of the input configuration from which to delete the input processing configuration. You can get a list of the input IDs for an application by using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation.',
      }),
    ]),
  },
  { ref: 'DeleteApplicationInputProcessingConfigurationRequest' },
)

export type DeleteApplicationInputProcessingConfigurationRequest = Static<
  typeof DeleteApplicationInputProcessingConfigurationRequestSchema
>

export const DeleteApplicationOutputResponseSchema = Type.Object(
  {},
  { ref: 'DeleteApplicationOutputResponse', description: '<p/>' },
)

export type DeleteApplicationOutputResponse = Static<typeof DeleteApplicationOutputResponseSchema>

export const DeleteApplicationOutputRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'Amazon Kinesis Analytics application name.' }),
    ]),
    CurrentApplicationVersionId: Type.Intersect([
      ApplicationVersionIdSchema,
      Type.Any({
        description:
          'Amazon Kinesis Analytics application version. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned. ',
      }),
    ]),
    OutputId: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'The ID of the configuration to delete. Each output configuration that is added to the application, either when the application is created or later using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_AddApplicationOutput.html">AddApplicationOutput</a> operation, has a unique ID. You need to provide the ID to uniquely identify the output configuration that you want to delete from the application configuration. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get the specific <code>OutputId</code>. ',
      }),
    ]),
  },
  { ref: 'DeleteApplicationOutputRequest', description: '<p/>' },
)

export type DeleteApplicationOutputRequest = Static<typeof DeleteApplicationOutputRequestSchema>

export const DeleteApplicationReferenceDataSourceResponseSchema = Type.Object(
  {},
  { ref: 'DeleteApplicationReferenceDataSourceResponse' },
)

export type DeleteApplicationReferenceDataSourceResponse = Static<
  typeof DeleteApplicationReferenceDataSourceResponseSchema
>

export const DeleteApplicationReferenceDataSourceRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'Name of an existing application.' }),
    ]),
    CurrentApplicationVersionId: Type.Intersect([
      ApplicationVersionIdSchema,
      Type.Any({
        description:
          'Version of the application. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned.',
      }),
    ]),
    ReferenceId: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'ID of the reference data source. When you add a reference data source to your application using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_AddApplicationReferenceDataSource.html">AddApplicationReferenceDataSource</a>, Amazon Kinesis Analytics assigns an ID. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get the reference ID. ',
      }),
    ]),
  },
  { ref: 'DeleteApplicationReferenceDataSourceRequest' },
)

export type DeleteApplicationReferenceDataSourceRequest = Static<
  typeof DeleteApplicationReferenceDataSourceRequestSchema
>

export const InAppStreamNamesSchema = Type.Array(InAppStreamNameSchema, { ref: 'InAppStreamNames' })

export type InAppStreamNames = Static<typeof InAppStreamNamesSchema>

export const InputLambdaProcessorDescriptionSchema = Type.Object(
  {
    ResourceARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({
          description:
            'The ARN of the <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a> function that is used to preprocess the records in the stream.',
        }),
      ]),
    ),
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description: 'The ARN of the IAM role that is used to access the AWS Lambda function.',
        }),
      ]),
    ),
  },
  {
    ref: 'InputLambdaProcessorDescription',
    description:
      'An object that contains the Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a> function that is used to preprocess records in the stream, and the ARN of the IAM role that is used to access the AWS Lambda expression.',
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
            'Provides configuration information about the associated <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputLambdaProcessorDescription.html">InputLambdaProcessorDescription</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'InputProcessingConfigurationDescription',
    description:
      'Provides configuration information about an input processor. Currently, the only input processor available is <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a>.',
  },
)

export type InputProcessingConfigurationDescription = Static<
  typeof InputProcessingConfigurationDescriptionSchema
>

export const KinesisStreamsInputDescriptionSchema = Type.Object(
  {
    ResourceARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({ description: 'Amazon Resource Name (ARN) of the Amazon Kinesis stream.' }),
      ]),
    ),
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream.',
        }),
      ]),
    ),
  },
  {
    ref: 'KinesisStreamsInputDescription',
    description:
      ' Describes the Amazon Kinesis stream that is configured as the streaming source in the application input configuration. ',
  },
)

export type KinesisStreamsInputDescription = Static<typeof KinesisStreamsInputDescriptionSchema>

export const KinesisFirehoseInputDescriptionSchema = Type.Object(
  {
    ResourceARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({
          description: 'Amazon Resource Name (ARN) of the Amazon Kinesis Firehose delivery stream.',
        }),
      ]),
    ),
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            'ARN of the IAM role that Amazon Kinesis Analytics assumes to access the stream.',
        }),
      ]),
    ),
  },
  {
    ref: 'KinesisFirehoseInputDescription',
    description:
      ' Describes the Amazon Kinesis Firehose delivery stream that is configured as the streaming source in the application input configuration. ',
  },
)

export type KinesisFirehoseInputDescription = Static<typeof KinesisFirehoseInputDescriptionSchema>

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
            '<p>The starting position on the stream.</p> <ul> <li> <p> <code>NOW</code> - Start reading just after the most recent record in the stream, start at the request time stamp that the customer issued.</p> </li> <li> <p> <code>TRIM_HORIZON</code> - Start reading at the last untrimmed record in the stream, which is the oldest record available in the stream. This option is not available for an Amazon Kinesis Firehose delivery stream.</p> </li> <li> <p> <code>LAST_STOPPED_POINT</code> - Resume reading from where the application last stopped reading.</p> </li> </ul>',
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
            'Input ID associated with the application input. This is the ID that Amazon Kinesis Analytics assigns to each input configuration you add to your application. ',
        }),
      ]),
    ),
    NamePrefix: Type.Optional(
      Type.Intersect([
        InAppStreamNameSchema,
        Type.Any({ description: 'In-application name prefix.' }),
      ]),
    ),
    InAppStreamNames: Type.Optional(
      Type.Intersect([
        InAppStreamNamesSchema,
        Type.Any({
          description:
            'Returns the in-application stream names that are mapped to the stream source.',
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
    KinesisStreamsInputDescription: Type.Optional(
      Type.Intersect([
        KinesisStreamsInputDescriptionSchema,
        Type.Any({
          description:
            "If an Amazon Kinesis stream is configured as streaming source, provides Amazon Kinesis stream's Amazon Resource Name (ARN) and an IAM role that enables Amazon Kinesis Analytics to access the stream on your behalf.",
        }),
      ]),
    ),
    KinesisFirehoseInputDescription: Type.Optional(
      Type.Intersect([
        KinesisFirehoseInputDescriptionSchema,
        Type.Any({
          description:
            "If an Amazon Kinesis Firehose delivery stream is configured as a streaming source, provides the delivery stream's ARN and an IAM role that enables Amazon Kinesis Analytics to access the stream on your behalf.",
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
            'Describes the configured parallelism (number of in-application streams mapped to the streaming source).',
        }),
      ]),
    ),
    InputStartingPositionConfiguration: Type.Optional(
      Type.Intersect([
        InputStartingPositionConfigurationSchema,
        Type.Any({
          description:
            'Point at which the application is configured to read from the input stream.',
        }),
      ]),
    ),
  },
  {
    ref: 'InputDescription',
    description:
      'Describes the application input configuration. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-input.html">Configuring Application Input</a>. ',
  },
)

export type InputDescription = Static<typeof InputDescriptionSchema>

export const InputDescriptionsSchema = Type.Array(InputDescriptionSchema, {
  ref: 'InputDescriptions',
})

export type InputDescriptions = Static<typeof InputDescriptionsSchema>

export const KinesisStreamsOutputDescriptionSchema = Type.Object(
  {
    ResourceARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({ description: 'Amazon Resource Name (ARN) of the Amazon Kinesis stream.' }),
      ]),
    ),
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream.',
        }),
      ]),
    ),
  },
  {
    ref: 'KinesisStreamsOutputDescription',
    description:
      ' For an application output, describes the Amazon Kinesis stream configured as its destination. ',
  },
)

export type KinesisStreamsOutputDescription = Static<typeof KinesisStreamsOutputDescriptionSchema>

export const KinesisFirehoseOutputDescriptionSchema = Type.Object(
  {
    ResourceARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({
          description: 'Amazon Resource Name (ARN) of the Amazon Kinesis Firehose delivery stream.',
        }),
      ]),
    ),
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream.',
        }),
      ]),
    ),
  },
  {
    ref: 'KinesisFirehoseOutputDescription',
    description:
      ' For an application output, describes the Amazon Kinesis Firehose delivery stream configured as its destination. ',
  },
)

export type KinesisFirehoseOutputDescription = Static<typeof KinesisFirehoseOutputDescriptionSchema>

export const LambdaOutputDescriptionSchema = Type.Object(
  {
    ResourceARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({ description: 'Amazon Resource Name (ARN) of the destination Lambda function.' }),
      ]),
    ),
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            'ARN of the IAM role that Amazon Kinesis Analytics can assume to write to the destination function.',
        }),
      ]),
    ),
  },
  {
    ref: 'LambdaOutputDescription',
    description:
      'For an application output, describes the AWS Lambda function configured as its destination. ',
  },
)

export type LambdaOutputDescription = Static<typeof LambdaOutputDescriptionSchema>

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
        Type.Any({ description: 'Name of the in-application stream configured as output.' }),
      ]),
    ),
    KinesisStreamsOutputDescription: Type.Optional(
      Type.Intersect([
        KinesisStreamsOutputDescriptionSchema,
        Type.Any({
          description:
            'Describes Amazon Kinesis stream configured as the destination where output is written.',
        }),
      ]),
    ),
    KinesisFirehoseOutputDescription: Type.Optional(
      Type.Intersect([
        KinesisFirehoseOutputDescriptionSchema,
        Type.Any({
          description:
            'Describes the Amazon Kinesis Firehose delivery stream configured as the destination where output is written.',
        }),
      ]),
    ),
    LambdaOutputDescription: Type.Optional(
      Type.Intersect([
        LambdaOutputDescriptionSchema,
        Type.Any({
          description:
            'Describes the AWS Lambda function configured as the destination where output is written.',
        }),
      ]),
    ),
    DestinationSchema: Type.Optional(
      Type.Intersect([
        DestinationSchemaSchema,
        Type.Any({ description: 'Data format used for writing data to the destination.' }),
      ]),
    ),
  },
  {
    ref: 'OutputDescription',
    description:
      'Describes the application output configuration, which includes the in-application stream name and the destination where the stream data is written. The destination can be an Amazon Kinesis stream or an Amazon Kinesis Firehose delivery stream. ',
  },
)

export type OutputDescription = Static<typeof OutputDescriptionSchema>

export const OutputDescriptionsSchema = Type.Array(OutputDescriptionSchema, {
  ref: 'OutputDescriptions',
})

export type OutputDescriptions = Static<typeof OutputDescriptionsSchema>

export const S3ReferenceDataSourceDescriptionSchema = Type.Object(
  {
    BucketARN: Type.Intersect([
      BucketARNSchema,
      Type.Any({ description: 'Amazon Resource Name (ARN) of the S3 bucket.' }),
    ]),
    FileKey: Type.Intersect([
      FileKeySchema,
      Type.Any({ description: 'Amazon S3 object key name.' }),
    ]),
    ReferenceRoleARN: Type.Intersect([
      RoleARNSchema,
      Type.Any({
        description:
          'ARN of the IAM role that Amazon Kinesis Analytics can assume to read the Amazon S3 object on your behalf to populate the in-application reference table.',
      }),
    ]),
  },
  {
    ref: 'S3ReferenceDataSourceDescription',
    description: 'Provides the bucket name and object key name that stores the reference data.',
  },
)

export type S3ReferenceDataSourceDescription = Static<typeof S3ReferenceDataSourceDescriptionSchema>

export const ReferenceDataSourceDescriptionSchema = Type.Object(
  {
    ReferenceId: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'ID of the reference data source. This is the ID that Amazon Kinesis Analytics assigns when you add the reference data source to your application using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_AddApplicationReferenceDataSource.html">AddApplicationReferenceDataSource</a> operation.',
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
          'Provides the S3 bucket name, the object key name that contains the reference data. It also provides the Amazon Resource Name (ARN) of the IAM role that Amazon Kinesis Analytics can assume to read the Amazon S3 object and populate the in-application reference table.',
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
    description: 'Describes the reference data source configured for an application.',
  },
)

export type ReferenceDataSourceDescription = Static<typeof ReferenceDataSourceDescriptionSchema>

export const ReferenceDataSourceDescriptionsSchema = Type.Array(
  ReferenceDataSourceDescriptionSchema,
  { ref: 'ReferenceDataSourceDescriptions' },
)

export type ReferenceDataSourceDescriptions = Static<typeof ReferenceDataSourceDescriptionsSchema>

export const CloudWatchLoggingOptionDescriptionSchema = Type.Object(
  {
    CloudWatchLoggingOptionId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'ID of the CloudWatch logging option description.' }),
      ]),
    ),
    LogStreamARN: Type.Intersect([
      LogStreamARNSchema,
      Type.Any({ description: 'ARN of the CloudWatch log to receive application messages.' }),
    ]),
    RoleARN: Type.Intersect([
      RoleARNSchema,
      Type.Any({
        description:
          'IAM ARN of the role to use to send application messages. Note: To write application messages to CloudWatch, the IAM role used must have the <code>PutLogEvents</code> policy action enabled.',
      }),
    ]),
  },
  {
    ref: 'CloudWatchLoggingOptionDescription',
    description: 'Description of the CloudWatch logging option.',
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

export const ApplicationDetailSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'Name of the application.' }),
    ]),
    ApplicationDescription: Type.Optional(
      Type.Intersect([
        ApplicationDescriptionSchema,
        Type.Any({ description: 'Description of the application.' }),
      ]),
    ),
    ApplicationARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({ description: 'ARN of the application.' }),
    ]),
    ApplicationStatus: Type.Intersect([
      ApplicationStatusSchema,
      Type.Any({ description: 'Status of the application.' }),
    ]),
    CreateTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Time stamp when the application version was created.' }),
      ]),
    ),
    LastUpdateTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Time stamp when the application was last updated.' }),
      ]),
    ),
    InputDescriptions: Type.Optional(
      Type.Intersect([
        InputDescriptionsSchema,
        Type.Any({
          description:
            'Describes the application input configuration. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-input.html">Configuring Application Input</a>. ',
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
    ReferenceDataSourceDescriptions: Type.Optional(
      Type.Intersect([
        ReferenceDataSourceDescriptionsSchema,
        Type.Any({
          description:
            'Describes reference data sources configured for the application. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-input.html">Configuring Application Input</a>. ',
        }),
      ]),
    ),
    CloudWatchLoggingOptionDescriptions: Type.Optional(
      Type.Intersect([
        CloudWatchLoggingOptionDescriptionsSchema,
        Type.Any({
          description:
            'Describes the CloudWatch log streams that are configured to receive application messages. For more information about using CloudWatch log streams with Amazon Kinesis Analytics applications, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/cloudwatch-logs.html">Working with Amazon CloudWatch Logs</a>. ',
        }),
      ]),
    ),
    ApplicationCode: Type.Optional(
      Type.Intersect([
        ApplicationCodeSchema,
        Type.Any({
          description:
            'Returns the application code that you provided to perform data analysis on any of the in-application streams in your application.',
        }),
      ]),
    ),
    ApplicationVersionId: Type.Intersect([
      ApplicationVersionIdSchema,
      Type.Any({ description: 'Provides the current application version.' }),
    ]),
  },
  {
    ref: 'ApplicationDetail',
    description:
      '<note> <p>This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see <a href="/kinesisanalytics/latest/apiv2/Welcome.html">Amazon Kinesis Data Analytics API V2 Documentation</a>.</p> </note> <p>Provides a description of the application, including the application Amazon Resource Name (ARN), status, latest version, and input and output configuration.</p>',
  },
)

export type ApplicationDetail = Static<typeof ApplicationDetailSchema>

export const DescribeApplicationResponseSchema = Type.Object(
  {
    ApplicationDetail: Type.Intersect([
      ApplicationDetailSchema,
      Type.Any({
        description:
          'Provides a description of the application, such as the application Amazon Resource Name (ARN), status, latest version, and input and output configuration details.',
      }),
    ]),
  },
  { ref: 'DescribeApplicationResponse', description: '<p/>' },
)

export type DescribeApplicationResponse = Static<typeof DescribeApplicationResponseSchema>

export const DescribeApplicationRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'Name of the application.' }),
    ]),
  },
  { ref: 'DescribeApplicationRequest', description: '<p/>' },
)

export type DescribeApplicationRequest = Static<typeof DescribeApplicationRequestSchema>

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
            'Schema inferred from the streaming source. It identifies the format of the data in the streaming source and how each data element maps to corresponding columns in the in-application stream that you can create.',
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
            'Stream data that was modified by the processor specified in the <code>InputProcessingConfiguration</code> parameter.',
        }),
      ]),
    ),
    RawInputRecords: Type.Optional(
      Type.Intersect([
        RawInputRecordsSchema,
        Type.Any({ description: 'Raw stream data that was sampled to infer the schema.' }),
      ]),
    ),
  },
  { ref: 'DiscoverInputSchemaResponse', description: '<p/>' },
)

export type DiscoverInputSchemaResponse = Static<typeof DiscoverInputSchemaResponseSchema>

export const S3ConfigurationSchema = Type.Object(
  {
    RoleARN: Type.Intersect([
      RoleARNSchema,
      Type.Any({ description: 'IAM ARN of the role used to access the data.' }),
    ]),
    BucketARN: Type.Intersect([
      BucketARNSchema,
      Type.Any({ description: 'ARN of the S3 bucket that contains the data.' }),
    ]),
    FileKey: Type.Intersect([
      FileKeySchema,
      Type.Any({ description: 'The name of the object that contains the data.' }),
    ]),
  },
  {
    ref: 'S3Configuration',
    description:
      'Provides a description of an Amazon S3 data source, including the Amazon Resource Name (ARN) of the S3 bucket, the ARN of the IAM role that is used to access the bucket, and the name of the Amazon S3 object that contains the data.',
  },
)

export type S3Configuration = Static<typeof S3ConfigurationSchema>

export const DiscoverInputSchemaRequestSchema = Type.Object(
  {
    ResourceARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({ description: 'Amazon Resource Name (ARN) of the streaming source.' }),
      ]),
    ),
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream on your behalf.',
        }),
      ]),
    ),
    InputStartingPositionConfiguration: Type.Optional(
      Type.Intersect([
        InputStartingPositionConfigurationSchema,
        Type.Any({
          description:
            'Point at which you want Amazon Kinesis Analytics to start reading records from the specified streaming source discovery purposes.',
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
            'The <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputProcessingConfiguration.html">InputProcessingConfiguration</a> to use to preprocess the records before discovering the schema of the records.',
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

export const ApplicationSummariesSchema = Type.Array(ApplicationSummarySchema, {
  ref: 'ApplicationSummaries',
})

export type ApplicationSummaries = Static<typeof ApplicationSummariesSchema>

export const BooleanObjectSchema = Type.Boolean({ ref: 'BooleanObject' })

export type BooleanObject = Static<typeof BooleanObjectSchema>

export const ListApplicationsResponseSchema = Type.Object(
  {
    ApplicationSummaries: Type.Intersect([
      ApplicationSummariesSchema,
      Type.Any({ description: 'List of <code>ApplicationSummary</code> objects. ' }),
    ]),
    HasMoreApplications: Type.Intersect([
      BooleanObjectSchema,
      Type.Any({ description: 'Returns true if there are more applications to retrieve.' }),
    ]),
  },
  { ref: 'ListApplicationsResponse', description: '<p/>' },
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
        Type.Any({ description: 'Maximum number of applications to list.' }),
      ]),
    ),
    ExclusiveStartApplicationName: Type.Optional(
      Type.Intersect([
        ApplicationNameSchema,
        Type.Any({
          description:
            "Name of the application to start the list with. When using pagination to retrieve the list, you don't need to specify this parameter in the first request. However, in subsequent requests, you add the last application name from the previous response to get the next page of applications.",
        }),
      ]),
    ),
  },
  { ref: 'ListApplicationsRequest', description: '<p/>' },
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
  pattern:
    'arn:aws:kinesisanalytics:[a-z]\\{2\\}-[a-z]\\+-\\d\\{1\\}\\+:\\d\\{12\\}\\+:application/[a-zA-Z0-9_.-]\\{1,128\\}',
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

export const StartApplicationResponseSchema = Type.Object(
  {},
  { ref: 'StartApplicationResponse', description: '<p/>' },
)

export type StartApplicationResponse = Static<typeof StartApplicationResponseSchema>

export const InputConfigurationSchema = Type.Object(
  {
    Id: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'Input source ID. You can get this ID by calling the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation.',
      }),
    ]),
    InputStartingPositionConfiguration: Type.Intersect([
      InputStartingPositionConfigurationSchema,
      Type.Any({
        description:
          'Point at which you want the application to start processing records from the streaming source.',
      }),
    ]),
  },
  {
    ref: 'InputConfiguration',
    description:
      'When you start your application, you provide this configuration, which identifies the input source and the point in the input source at which you want the application to start processing records.',
  },
)

export type InputConfiguration = Static<typeof InputConfigurationSchema>

export const InputConfigurationsSchema = Type.Array(InputConfigurationSchema, {
  ref: 'InputConfigurations',
})

export type InputConfigurations = Static<typeof InputConfigurationsSchema>

export const StartApplicationRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'Name of the application.' }),
    ]),
    InputConfigurations: Type.Intersect([
      InputConfigurationsSchema,
      Type.Any({
        description:
          'Identifies the specific input, by ID, that the application starts consuming. Amazon Kinesis Analytics starts reading the streaming source associated with the input. You can also specify where in the streaming source you want Amazon Kinesis Analytics to start reading.',
      }),
    ]),
  },
  { ref: 'StartApplicationRequest', description: '<p/>' },
)

export type StartApplicationRequest = Static<typeof StartApplicationRequestSchema>

export const InvalidApplicationConfigurationExceptionSchema = Type.Any({
  ref: 'InvalidApplicationConfigurationException',
})

export type InvalidApplicationConfigurationException = Static<
  typeof InvalidApplicationConfigurationExceptionSchema
>

export const StopApplicationResponseSchema = Type.Object(
  {},
  { ref: 'StopApplicationResponse', description: '<p/>' },
)

export type StopApplicationResponse = Static<typeof StopApplicationResponseSchema>

export const StopApplicationRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'Name of the running application to stop.' }),
    ]),
  },
  { ref: 'StopApplicationRequest', description: '<p/>' },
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
        description: 'The ARN of the Kinesis Analytics application from which to remove the tags.',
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

export const UpdateApplicationResponseSchema = Type.Object({}, { ref: 'UpdateApplicationResponse' })

export type UpdateApplicationResponse = Static<typeof UpdateApplicationResponseSchema>

export const InputLambdaProcessorUpdateSchema = Type.Object(
  {
    ResourceARNUpdate: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the new <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a> function that is used to preprocess the records in the stream.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: AWS Lambda</a> </p> </note>',
        }),
      ]),
    ),
    RoleARNUpdate: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            'The ARN of the new IAM role that is used to access the AWS Lambda function.',
        }),
      ]),
    ),
  },
  {
    ref: 'InputLambdaProcessorUpdate',
    description:
      'Represents an update to the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputLambdaProcessor.html">InputLambdaProcessor</a> that is used to preprocess the records in the stream.',
  },
)

export type InputLambdaProcessorUpdate = Static<typeof InputLambdaProcessorUpdateSchema>

export const InputProcessingConfigurationUpdateSchema = Type.Object(
  {
    InputLambdaProcessorUpdate: Type.Intersect([
      InputLambdaProcessorUpdateSchema,
      Type.Any({
        description:
          'Provides update information for an <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputLambdaProcessor.html">InputLambdaProcessor</a>.',
      }),
    ]),
  },
  {
    ref: 'InputProcessingConfigurationUpdate',
    description:
      'Describes updates to an <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputProcessingConfiguration.html">InputProcessingConfiguration</a>. ',
  },
)

export type InputProcessingConfigurationUpdate = Static<
  typeof InputProcessingConfigurationUpdateSchema
>

export const KinesisStreamsInputUpdateSchema = Type.Object(
  {
    ResourceARNUpdate: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({
          description: 'Amazon Resource Name (ARN) of the input Amazon Kinesis stream to read.',
        }),
      ]),
    ),
    RoleARNUpdate: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream on your behalf. You need to grant the necessary permissions to this role.',
        }),
      ]),
    ),
  },
  {
    ref: 'KinesisStreamsInputUpdate',
    description:
      'When updating application input configuration, provides information about an Amazon Kinesis stream as the streaming source.',
  },
)

export type KinesisStreamsInputUpdate = Static<typeof KinesisStreamsInputUpdateSchema>

export const KinesisFirehoseInputUpdateSchema = Type.Object(
  {
    ResourceARNUpdate: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({
          description:
            'Amazon Resource Name (ARN) of the input Amazon Kinesis Firehose delivery stream to read.',
        }),
      ]),
    ),
    RoleARNUpdate: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream on your behalf. You need to grant the necessary permissions to this role.',
        }),
      ]),
    ),
  },
  {
    ref: 'KinesisFirehoseInputUpdate',
    description:
      'When updating application input configuration, provides information about an Amazon Kinesis Firehose delivery stream as the streaming source.',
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
            'Specifies the encoding of the records in the streaming source. For example, UTF-8.',
        }),
      ]),
    ),
    RecordColumnUpdates: Type.Optional(
      Type.Intersect([
        RecordColumnsSchema,
        Type.Any({
          description:
            'A list of <code>RecordColumn</code> objects. Each object describes the mapping of the streaming source element to the corresponding column in the in-application stream. ',
        }),
      ]),
    ),
  },
  {
    ref: 'InputSchemaUpdate',
    description: "Describes updates for the application's input schema.",
  },
)

export type InputSchemaUpdate = Static<typeof InputSchemaUpdateSchema>

export const InputParallelismUpdateSchema = Type.Object(
  {
    CountUpdate: Type.Optional(
      Type.Intersect([
        InputParallelismCountSchema,
        Type.Any({
          description:
            'Number of in-application streams to create for the specified streaming source.',
        }),
      ]),
    ),
  },
  { ref: 'InputParallelismUpdate', description: 'Provides updates to the parallelism count.' },
)

export type InputParallelismUpdate = Static<typeof InputParallelismUpdateSchema>

export const InputUpdateSchema = Type.Object(
  {
    InputId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'Input ID of the application input to be updated.' }),
    ]),
    NamePrefixUpdate: Type.Optional(
      Type.Intersect([
        InAppStreamNameSchema,
        Type.Any({
          description:
            'Name prefix for in-application streams that Amazon Kinesis Analytics creates for the specific streaming source.',
        }),
      ]),
    ),
    InputProcessingConfigurationUpdate: Type.Optional(
      Type.Intersect([
        InputProcessingConfigurationUpdateSchema,
        Type.Any({ description: 'Describes updates for an input processing configuration.' }),
      ]),
    ),
    KinesisStreamsInputUpdate: Type.Optional(
      Type.Intersect([
        KinesisStreamsInputUpdateSchema,
        Type.Any({
          description:
            'If an Amazon Kinesis stream is the streaming source to be updated, provides an updated stream Amazon Resource Name (ARN) and IAM role ARN.',
        }),
      ]),
    ),
    KinesisFirehoseInputUpdate: Type.Optional(
      Type.Intersect([
        KinesisFirehoseInputUpdateSchema,
        Type.Any({
          description:
            'If an Amazon Kinesis Firehose delivery stream is the streaming source to be updated, provides an updated stream ARN and IAM role ARN.',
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
            'Describes the parallelism updates (the number in-application streams Amazon Kinesis Analytics creates for the specific streaming source).',
        }),
      ]),
    ),
  },
  {
    ref: 'InputUpdate',
    description:
      'Describes updates to a specific input configuration (identified by the <code>InputId</code> of an application). ',
  },
)

export type InputUpdate = Static<typeof InputUpdateSchema>

export const InputUpdatesSchema = Type.Array(InputUpdateSchema, { ref: 'InputUpdates' })

export type InputUpdates = Static<typeof InputUpdatesSchema>

export const KinesisStreamsOutputUpdateSchema = Type.Object(
  {
    ResourceARNUpdate: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({
          description:
            'Amazon Resource Name (ARN) of the Amazon Kinesis stream where you want to write the output.',
        }),
      ]),
    ),
    RoleARNUpdate: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream on your behalf. You need to grant the necessary permissions to this role.',
        }),
      ]),
    ),
  },
  {
    ref: 'KinesisStreamsOutputUpdate',
    description:
      ' When updating an output configuration using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_UpdateApplication.html">UpdateApplication</a> operation, provides information about an Amazon Kinesis stream configured as the destination. ',
  },
)

export type KinesisStreamsOutputUpdate = Static<typeof KinesisStreamsOutputUpdateSchema>

export const KinesisFirehoseOutputUpdateSchema = Type.Object(
  {
    ResourceARNUpdate: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({
          description:
            'Amazon Resource Name (ARN) of the Amazon Kinesis Firehose delivery stream to write to.',
        }),
      ]),
    ),
    RoleARNUpdate: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream on your behalf. You need to grant the necessary permissions to this role.',
        }),
      ]),
    ),
  },
  {
    ref: 'KinesisFirehoseOutputUpdate',
    description:
      ' When updating an output configuration using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_UpdateApplication.html">UpdateApplication</a> operation, provides information about an Amazon Kinesis Firehose delivery stream configured as the destination. ',
  },
)

export type KinesisFirehoseOutputUpdate = Static<typeof KinesisFirehoseOutputUpdateSchema>

export const LambdaOutputUpdateSchema = Type.Object(
  {
    ResourceARNUpdate: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({
          description:
            '<p>Amazon Resource Name (ARN) of the destination Lambda function.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: AWS Lambda</a> </p> </note>',
        }),
      ]),
    ),
    RoleARNUpdate: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            'ARN of the IAM role that Amazon Kinesis Analytics can assume to write to the destination function on your behalf. You need to grant the necessary permissions to this role. ',
        }),
      ]),
    ),
  },
  {
    ref: 'LambdaOutputUpdate',
    description:
      'When updating an output configuration using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_UpdateApplication.html">UpdateApplication</a> operation, provides information about an AWS Lambda function configured as the destination.',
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
          description: 'Describes an Amazon Kinesis stream as the destination for the output.',
        }),
      ]),
    ),
    KinesisFirehoseOutputUpdate: Type.Optional(
      Type.Intersect([
        KinesisFirehoseOutputUpdateSchema,
        Type.Any({
          description:
            'Describes an Amazon Kinesis Firehose delivery stream as the destination for the output.',
        }),
      ]),
    ),
    LambdaOutputUpdate: Type.Optional(
      Type.Intersect([
        LambdaOutputUpdateSchema,
        Type.Any({
          description: 'Describes an AWS Lambda function as the destination for the output.',
        }),
      ]),
    ),
    DestinationSchemaUpdate: Type.Optional(
      Type.Intersect([
        DestinationSchemaSchema,
        Type.Any({
          description:
            'Describes the data format when records are written to the destination. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-output.html">Configuring Application Output</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'OutputUpdate',
    description:
      ' Describes updates to the output configuration identified by the <code>OutputId</code>. ',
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
        Type.Any({ description: 'Amazon Resource Name (ARN) of the S3 bucket.' }),
      ]),
    ),
    FileKeyUpdate: Type.Optional(
      Type.Intersect([FileKeySchema, Type.Any({ description: 'Object key name.' })]),
    ),
    ReferenceRoleARNUpdate: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            'ARN of the IAM role that Amazon Kinesis Analytics can assume to read the Amazon S3 object and populate the in-application.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3ReferenceDataSourceUpdate',
    description:
      'Describes the S3 bucket name, object key name, and IAM role that Amazon Kinesis Analytics can assume to read the Amazon S3 object on your behalf and populate the in-application reference table.',
  },
)

export type S3ReferenceDataSourceUpdate = Static<typeof S3ReferenceDataSourceUpdateSchema>

export const ReferenceDataSourceUpdateSchema = Type.Object(
  {
    ReferenceId: Type.Intersect([
      IdSchema,
      Type.Any({
        description:
          'ID of the reference data source being updated. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get this value.',
      }),
    ]),
    TableNameUpdate: Type.Optional(
      Type.Intersect([
        InAppTableNameSchema,
        Type.Any({ description: 'In-application table name that is created by this update.' }),
      ]),
    ),
    S3ReferenceDataSourceUpdate: Type.Optional(
      Type.Intersect([
        S3ReferenceDataSourceUpdateSchema,
        Type.Any({
          description:
            'Describes the S3 bucket name, object key name, and IAM role that Amazon Kinesis Analytics can assume to read the Amazon S3 object on your behalf and populate the in-application reference table.',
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
      'When you update a reference data source configuration for an application, this object provides all the updated values (such as the source bucket name and object key name), the in-application table name that is created, and updated mapping information that maps the data in the Amazon S3 object to the in-application reference table that is created.',
  },
)

export type ReferenceDataSourceUpdate = Static<typeof ReferenceDataSourceUpdateSchema>

export const ReferenceDataSourceUpdatesSchema = Type.Array(ReferenceDataSourceUpdateSchema, {
  ref: 'ReferenceDataSourceUpdates',
})

export type ReferenceDataSourceUpdates = Static<typeof ReferenceDataSourceUpdatesSchema>

export const CloudWatchLoggingOptionUpdateSchema = Type.Object(
  {
    CloudWatchLoggingOptionId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'ID of the CloudWatch logging option to update' }),
    ]),
    LogStreamARNUpdate: Type.Optional(
      Type.Intersect([
        LogStreamARNSchema,
        Type.Any({ description: 'ARN of the CloudWatch log to receive application messages.' }),
      ]),
    ),
    RoleARNUpdate: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            'IAM ARN of the role to use to send application messages. Note: To write application messages to CloudWatch, the IAM role used must have the <code>PutLogEvents</code> policy action enabled.',
        }),
      ]),
    ),
  },
  {
    ref: 'CloudWatchLoggingOptionUpdate',
    description: 'Describes CloudWatch logging option updates.',
  },
)

export type CloudWatchLoggingOptionUpdate = Static<typeof CloudWatchLoggingOptionUpdateSchema>

export const CloudWatchLoggingOptionUpdatesSchema = Type.Array(
  CloudWatchLoggingOptionUpdateSchema,
  { ref: 'CloudWatchLoggingOptionUpdates' },
)

export type CloudWatchLoggingOptionUpdates = Static<typeof CloudWatchLoggingOptionUpdatesSchema>

export const ApplicationUpdateSchema = Type.Object(
  {
    InputUpdates: Type.Optional(
      Type.Intersect([
        InputUpdatesSchema,
        Type.Any({ description: 'Describes application input configuration updates.' }),
      ]),
    ),
    ApplicationCodeUpdate: Type.Optional(
      Type.Intersect([
        ApplicationCodeSchema,
        Type.Any({ description: 'Describes application code updates.' }),
      ]),
    ),
    OutputUpdates: Type.Optional(
      Type.Intersect([
        OutputUpdatesSchema,
        Type.Any({ description: 'Describes application output configuration updates.' }),
      ]),
    ),
    ReferenceDataSourceUpdates: Type.Optional(
      Type.Intersect([
        ReferenceDataSourceUpdatesSchema,
        Type.Any({ description: 'Describes application reference data source updates.' }),
      ]),
    ),
    CloudWatchLoggingOptionUpdates: Type.Optional(
      Type.Intersect([
        CloudWatchLoggingOptionUpdatesSchema,
        Type.Any({ description: 'Describes application CloudWatch logging option updates.' }),
      ]),
    ),
  },
  {
    ref: 'ApplicationUpdate',
    description: 'Describes updates to apply to an existing Amazon Kinesis Analytics application.',
  },
)

export type ApplicationUpdate = Static<typeof ApplicationUpdateSchema>

export const UpdateApplicationRequestSchema = Type.Object(
  {
    ApplicationName: Type.Intersect([
      ApplicationNameSchema,
      Type.Any({ description: 'Name of the Amazon Kinesis Analytics application to update.' }),
    ]),
    CurrentApplicationVersionId: Type.Intersect([
      ApplicationVersionIdSchema,
      Type.Any({
        description:
          'The current application version ID. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get this value.',
      }),
    ]),
    ApplicationUpdate: Type.Intersect([
      ApplicationUpdateSchema,
      Type.Any({ description: 'Describes application updates.' }),
    ]),
  },
  { ref: 'UpdateApplicationRequest' },
)

export type UpdateApplicationRequest = Static<typeof UpdateApplicationRequestSchema>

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
