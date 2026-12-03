import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AddApplicationCloudWatchLoggingOptionResponseSchema = v.pipe(
  v.partial(v.object({})),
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

export const ApplicationVersionIdSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(999999999)),
  v.metadata({ ref: 'ApplicationVersionId' }),
)

export type ApplicationVersionId = v.InferOutput<typeof ApplicationVersionIdSchema>

export const LogStreamARNSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'LogStreamARN' }),
)

export type LogStreamARN = v.InferOutput<typeof LogStreamARNSchema>

export const RoleARNSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/arn:aws:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/),
    v.minCodePoints(1),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'RoleARN' }),
)

export type RoleARN = v.InferOutput<typeof RoleARNSchema>

export const CloudWatchLoggingOptionSchema = v.pipe(
  v.pipe(
    v.object({
      LogStreamARN: v.intersect([
        LogStreamARNSchema,
        v.pipe(
          v.any(),
          v.description('ARN of the CloudWatch log to receive application messages.'),
        ),
      ]),
      RoleARN: v.intersect([
        RoleARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'IAM ARN of the role to use to send application messages. Note: To write application messages to CloudWatch, the IAM role that is used must have the <code>PutLogEvents</code> policy action enabled.',
          ),
        ),
      ]),
    }),
    v.description(
      'Provides a description of CloudWatch logging options, including the log stream Amazon Resource Name (ARN) and the role ARN.',
    ),
  ),
  v.metadata({ ref: 'CloudWatchLoggingOption' }),
)

export type CloudWatchLoggingOption = v.InferOutput<typeof CloudWatchLoggingOptionSchema>

export const AddApplicationCloudWatchLoggingOptionRequestSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(v.any(), v.description('The Kinesis Analytics application name.')),
    ]),
    CurrentApplicationVersionId: v.intersect([
      ApplicationVersionIdSchema,
      v.pipe(v.any(), v.description('The version ID of the Kinesis Analytics application.')),
    ]),
    CloudWatchLoggingOption: v.intersect([
      CloudWatchLoggingOptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Provides the CloudWatch log stream Amazon Resource Name (ARN) and the IAM role ARN. Note: To write application messages to CloudWatch, the IAM role that is used must have the <code>PutLogEvents</code> policy action enabled.',
        ),
      ),
    ]),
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

export const UnsupportedOperationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnsupportedOperationException' }),
)

export type UnsupportedOperationException = v.InferOutput<
  typeof UnsupportedOperationExceptionSchema
>

export const AddApplicationInputResponseSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('<p/>')),
  v.metadata({ ref: 'AddApplicationInputResponse' }),
)

export type AddApplicationInputResponse = v.InferOutput<typeof AddApplicationInputResponseSchema>

export const InAppStreamNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
  v.metadata({ ref: 'InAppStreamName' }),
)

export type InAppStreamName = v.InferOutput<typeof InAppStreamNameSchema>

export const ResourceARNSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'ResourceARN' }),
)

export type ResourceARN = v.InferOutput<typeof ResourceARNSchema>

export const InputLambdaProcessorSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceARN: v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ARN of the <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a> function that operates on records in the stream.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: AWS Lambda</a> </p> </note>',
          ),
        ),
      ]),
      RoleARN: v.intersect([
        RoleARNSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the IAM role that is used to access the AWS Lambda function.'),
        ),
      ]),
    }),
    v.description(
      'An object that contains the Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a> function that is used to preprocess records in the stream, and the ARN of the IAM role that is used to access the AWS Lambda function. ',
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
            'The <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputLambdaProcessor.html">InputLambdaProcessor</a> that is used to preprocess the records in the stream before being processed by your application code.',
          ),
        ),
      ]),
    }),
    v.description(
      'Provides a description of a processor that is used to preprocess the records in the stream before being processed by your application code. Currently, the only input processor available is <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a>.',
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
        v.pipe(v.any(), v.description('ARN of the input Amazon Kinesis stream to read.')),
      ]),
      RoleARN: v.intersect([
        RoleARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream on your behalf. You need to grant the necessary permissions to this role.',
          ),
        ),
      ]),
    }),
    v.description(
      " Identifies an Amazon Kinesis stream as the streaming source. You provide the stream's Amazon Resource Name (ARN) and an IAM role ARN that enables Amazon Kinesis Analytics to access the stream on your behalf.",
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
        v.pipe(v.any(), v.description('ARN of the input delivery stream.')),
      ]),
      RoleARN: v.intersect([
        RoleARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream on your behalf. You need to make sure that the role has the necessary permissions to access the stream.',
          ),
        ),
      ]),
    }),
    v.description(
      " Identifies an Amazon Kinesis Firehose delivery stream as the streaming source. You provide the delivery stream's Amazon Resource Name (ARN) and an IAM role ARN that enables Amazon Kinesis Analytics to access the stream on your behalf.",
    ),
  ),
  v.metadata({ ref: 'KinesisFirehoseInput' }),
)

export type KinesisFirehoseInput = v.InferOutput<typeof KinesisFirehoseInputSchema>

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
          v.pipe(
            v.any(),
            v.description(
              'Number of in-application streams to create. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/limits.html">Limits</a>. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes the number of in-application streams to create for a given streaming source. For information about parallelism, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-input.html">Configuring Application Input</a>. ',
    ),
  ),
  v.metadata({ ref: 'InputParallelism' }),
)

export type InputParallelism = v.InferOutput<typeof InputParallelismSchema>

export const RecordFormatTypeSchema = v.pipe(
  v.picklist(['JSON', 'CSV']),
  v.metadata({ ref: 'RecordFormatType' }),
)

export type RecordFormatType = v.InferOutput<typeof RecordFormatTypeSchema>

export const RecordRowPathSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'RecordRowPath' }),
)

export type RecordRowPath = v.InferOutput<typeof RecordRowPathSchema>

export const JSONMappingParametersSchema = v.pipe(
  v.pipe(
    v.object({
      RecordRowPath: v.intersect([
        RecordRowPathSchema,
        v.pipe(v.any(), v.description('Path to the top-level parent that contains the records.')),
      ]),
    }),
    v.description(
      'Provides additional mapping information when JSON is the record format on the streaming source.',
    ),
  ),
  v.metadata({ ref: 'JSONMappingParameters' }),
)

export type JSONMappingParameters = v.InferOutput<typeof JSONMappingParametersSchema>

export const RecordRowDelimiterSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'RecordRowDelimiter' }),
)

export type RecordRowDelimiter = v.InferOutput<typeof RecordRowDelimiterSchema>

export const RecordColumnDelimiterSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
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
            "Row delimiter. For example, in a CSV format, <i>'\\n'</i> is the typical row delimiter.",
          ),
        ),
      ]),
      RecordColumnDelimiter: v.intersect([
        RecordColumnDelimiterSchema,
        v.pipe(
          v.any(),
          v.description(
            'Column delimiter. For example, in a CSV format, a comma (",") is the typical column delimiter.',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>Provides additional mapping information when the record format uses delimiters, such as CSV. For example, the following sample records use CSV format, where the records use the <i>\'\\n\'</i> as the row delimiter and a comma (",") as the column delimiter: </p> <p> <code>"name1", "address1"</code> </p> <p> <code>"name2", "address2"</code> </p>',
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
      'When configuring application input at the time of creating or updating an application, provides additional mapping information specific to the record format (such as JSON, CSV, or record fields delimited by some delimiter) on the streaming source.',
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
              'When configuring application input at the time of creating or updating an application, provides additional mapping information specific to the record format (such as JSON, CSV, or record fields delimited by some delimiter) on the streaming source.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      ' Describes the record format and relevant mapping information that should be applied to schematize the records on the stream. ',
    ),
  ),
  v.metadata({ ref: 'RecordFormat' }),
)

export type RecordFormat = v.InferOutput<typeof RecordFormatSchema>

export const RecordEncodingSchema = v.pipe(
  v.pipe(v.string(), v.regex(/UTF-8/)),
  v.metadata({ ref: 'RecordEncoding' }),
)

export type RecordEncoding = v.InferOutput<typeof RecordEncodingSchema>

export const RecordColumnNameSchema = v.pipe(v.string(), v.metadata({ ref: 'RecordColumnName' }))

export type RecordColumnName = v.InferOutput<typeof RecordColumnNameSchema>

export const RecordColumnMappingSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'RecordColumnMapping' }),
)

export type RecordColumnMapping = v.InferOutput<typeof RecordColumnMappingSchema>

export const RecordColumnSqlTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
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
            'Name of the column created in the in-application input stream or reference table.',
          ),
        ),
      ]),
      Mapping: v.optional(
        v.intersect([
          RecordColumnMappingSchema,
          v.pipe(
            v.any(),
            v.description(
              'Reference to the data element in the streaming input or the reference data source. This element is required if the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_RecordFormat.html#analytics-Type-RecordFormat-RecordFormatTypel">RecordFormatType</a> is <code>JSON</code>.',
            ),
          ),
        ]),
      ),
      SqlType: v.intersect([
        RecordColumnSqlTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Type of column created in the in-application input stream or reference table.',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>Describes the mapping of each data element in the streaming source to the corresponding column in the in-application stream.</p> <p>Also used to describe the format of the reference data source.</p>',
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
        v.pipe(v.any(), v.description('A list of <code>RecordColumn</code> objects.')),
      ]),
    }),
    v.description(
      'Describes the format of the data in the streaming source, and how each data element maps to corresponding columns created in the in-application stream.',
    ),
  ),
  v.metadata({ ref: 'SourceSchema' }),
)

export type SourceSchema = v.InferOutput<typeof SourceSchemaSchema>

export const InputSchema = v.pipe(
  v.pipe(
    v.object({
      NamePrefix: v.intersect([
        InAppStreamNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Name prefix to use when creating an in-application stream. Suppose that you specify a prefix "MyInApplicationStream." Amazon Kinesis Analytics then creates one or more (as per the <code>InputParallelism</code> count you specified) in-application streams with names "MyInApplicationStream_001," "MyInApplicationStream_002," and so on. ',
          ),
        ),
      ]),
      InputProcessingConfiguration: v.optional(
        v.intersect([
          InputProcessingConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputProcessingConfiguration.html">InputProcessingConfiguration</a> for the input. An input processor transforms records as they are received from the stream, before the application\'s SQL code executes. Currently, the only input processing configuration available is <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputLambdaProcessor.html">InputLambdaProcessor</a>.',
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
              "<p>If the streaming source is an Amazon Kinesis stream, identifies the stream's Amazon Resource Name (ARN) and an IAM role that enables Amazon Kinesis Analytics to access the stream on your behalf.</p> <p>Note: Either <code>KinesisStreamsInput</code> or <code>KinesisFirehoseInput</code> is required.</p>",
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
              "<p>If the streaming source is an Amazon Kinesis Firehose delivery stream, identifies the delivery stream's ARN and an IAM role that enables Amazon Kinesis Analytics to access the stream on your behalf.</p> <p>Note: Either <code>KinesisStreamsInput</code> or <code>KinesisFirehoseInput</code> is required.</p>",
            ),
          ),
        ]),
      ),
      InputParallelism: v.optional(
        v.intersect([
          InputParallelismSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Describes the number of in-application streams to create. </p> <p>Data from your source is routed to these in-application input streams.</p> <p> (see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-input.html">Configuring Application Input</a>.</p>',
            ),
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
      'When you configure the application input, you specify the streaming source, the in-application stream name that is created, and the mapping between the two. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-input.html">Configuring Application Input</a>. ',
    ),
  ),
  v.metadata({ ref: 'Input' }),
)

export type Input = v.InferOutput<typeof InputSchema>

export const AddApplicationInputRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ApplicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Name of your existing Amazon Kinesis Analytics application to which you want to add the streaming source.',
          ),
        ),
      ]),
      CurrentApplicationVersionId: v.intersect([
        ApplicationVersionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Current version of your Amazon Kinesis Analytics application. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to find the current application version.',
          ),
        ),
      ]),
      Input: v.intersect([
        InputSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_Input.html">Input</a> to add.',
          ),
        ),
      ]),
    }),
    v.description('<p/>'),
  ),
  v.metadata({ ref: 'AddApplicationInputRequest' }),
)

export type AddApplicationInputRequest = v.InferOutput<typeof AddApplicationInputRequestSchema>

export const CodeValidationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CodeValidationException' }),
)

export type CodeValidationException = v.InferOutput<typeof CodeValidationExceptionSchema>

export const AddApplicationInputProcessingConfigurationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AddApplicationInputProcessingConfigurationResponse' }),
)

export type AddApplicationInputProcessingConfigurationResponse = v.InferOutput<
  typeof AddApplicationInputProcessingConfigurationResponseSchema
>

export const IdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(50)),
  v.metadata({ ref: 'Id' }),
)

export type Id = v.InferOutput<typeof IdSchema>

export const AddApplicationInputProcessingConfigurationRequestSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'Name of the application to which you want to add the input processing configuration.',
        ),
      ),
    ]),
    CurrentApplicationVersionId: v.intersect([
      ApplicationVersionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'Version of the application to which you want to add the input processing configuration. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned.',
        ),
      ),
    ]),
    InputId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the input configuration to add the input processing configuration to. You can get a list of the input IDs for an application using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation.',
        ),
      ),
    ]),
    InputProcessingConfiguration: v.intersect([
      InputProcessingConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputProcessingConfiguration.html">InputProcessingConfiguration</a> to add to the application.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'AddApplicationInputProcessingConfigurationRequest' }),
)

export type AddApplicationInputProcessingConfigurationRequest = v.InferOutput<
  typeof AddApplicationInputProcessingConfigurationRequestSchema
>

export const AddApplicationOutputResponseSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('<p/>')),
  v.metadata({ ref: 'AddApplicationOutputResponse' }),
)

export type AddApplicationOutputResponse = v.InferOutput<typeof AddApplicationOutputResponseSchema>

export const KinesisStreamsOutputSchema = v.pipe(
  v.pipe(
    v.object({
      ResourceARN: v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description('ARN of the destination Amazon Kinesis stream to write to.')),
      ]),
      RoleARN: v.intersect([
        RoleARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'ARN of the IAM role that Amazon Kinesis Analytics can assume to write to the destination stream on your behalf. You need to grant the necessary permissions to this role.',
          ),
        ),
      ]),
    }),
    v.description(
      'When configuring application output, identifies an Amazon Kinesis stream as the destination. You provide the stream Amazon Resource Name (ARN) and also an IAM role ARN that Amazon Kinesis Analytics can use to write to the stream on your behalf.',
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
        v.pipe(
          v.any(),
          v.description(
            'ARN of the destination Amazon Kinesis Firehose delivery stream to write to.',
          ),
        ),
      ]),
      RoleARN: v.intersect([
        RoleARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'ARN of the IAM role that Amazon Kinesis Analytics can assume to write to the destination stream on your behalf. You need to grant the necessary permissions to this role.',
          ),
        ),
      ]),
    }),
    v.description(
      'When configuring application output, identifies an Amazon Kinesis Firehose delivery stream as the destination. You provide the stream Amazon Resource Name (ARN) and an IAM role that enables Amazon Kinesis Analytics to write to the stream on your behalf.',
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
            '<p>Amazon Resource Name (ARN) of the destination Lambda function to write to.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: AWS Lambda</a> </p> </note>',
          ),
        ),
      ]),
      RoleARN: v.intersect([
        RoleARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'ARN of the IAM role that Amazon Kinesis Analytics can assume to write to the destination function on your behalf. You need to grant the necessary permissions to this role. ',
          ),
        ),
      ]),
    }),
    v.description(
      'When configuring application output, identifies an AWS Lambda function as the destination. You provide the function Amazon Resource Name (ARN) and also an IAM role ARN that Amazon Kinesis Analytics can use to write to the function on your behalf. ',
    ),
  ),
  v.metadata({ ref: 'LambdaOutput' }),
)

export type LambdaOutput = v.InferOutput<typeof LambdaOutputSchema>

export const DestinationSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      RecordFormatType: v.intersect([
        RecordFormatTypeSchema,
        v.pipe(v.any(), v.description('Specifies the format of the records on the output stream.')),
      ]),
    }),
    v.description(
      'Describes the data format when records are written to the destination. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-output.html">Configuring Application Output</a>. ',
    ),
  ),
  v.metadata({ ref: 'DestinationSchema' }),
)

export type DestinationSchema = v.InferOutput<typeof DestinationSchemaSchema>

export const OutputSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        InAppStreamNameSchema,
        v.pipe(v.any(), v.description('Name of the in-application stream.')),
      ]),
      KinesisStreamsOutput: v.optional(
        v.intersect([
          KinesisStreamsOutputSchema,
          v.pipe(v.any(), v.description('Identifies an Amazon Kinesis stream as the destination.')),
        ]),
      ),
      KinesisFirehoseOutput: v.optional(
        v.intersect([
          KinesisFirehoseOutputSchema,
          v.pipe(
            v.any(),
            v.description(
              'Identifies an Amazon Kinesis Firehose delivery stream as the destination.',
            ),
          ),
        ]),
      ),
      LambdaOutput: v.optional(
        v.intersect([
          LambdaOutputSchema,
          v.pipe(v.any(), v.description('Identifies an AWS Lambda function as the destination.')),
        ]),
      ),
      DestinationSchema: v.intersect([
        DestinationSchemaSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the data format when records are written to the destination. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-output.html">Configuring Application Output</a>.',
          ),
        ),
      ]),
    }),
    v.description(
      '<p> Describes application output configuration in which you identify an in-application stream and a destination where you want the in-application stream data to be written. The destination can be an Amazon Kinesis stream or an Amazon Kinesis Firehose delivery stream. </p> <p/> <p>For limits on how many destinations an application can write and other limitations, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/limits.html">Limits</a>. </p>',
    ),
  ),
  v.metadata({ ref: 'Output' }),
)

export type Output = v.InferOutput<typeof OutputSchema>

export const AddApplicationOutputRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ApplicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Name of the application to which you want to add the output configuration.',
          ),
        ),
      ]),
      CurrentApplicationVersionId: v.intersect([
        ApplicationVersionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Version of the application to which you want to add the output configuration. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned. ',
          ),
        ),
      ]),
      Output: v.intersect([
        OutputSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of objects, each describing one output configuration. In the output configuration, you specify the name of an in-application stream, a destination (that is, an Amazon Kinesis stream, an Amazon Kinesis Firehose delivery stream, or an AWS Lambda function), and record the formation to use when writing to the destination.',
          ),
        ),
      ]),
    }),
    v.description('<p/>'),
  ),
  v.metadata({ ref: 'AddApplicationOutputRequest' }),
)

export type AddApplicationOutputRequest = v.InferOutput<typeof AddApplicationOutputRequestSchema>

export const AddApplicationReferenceDataSourceResponseSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('<p/>')),
  v.metadata({ ref: 'AddApplicationReferenceDataSourceResponse' }),
)

export type AddApplicationReferenceDataSourceResponse = v.InferOutput<
  typeof AddApplicationReferenceDataSourceResponseSchema
>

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

export const S3ReferenceDataSourceSchema = v.pipe(
  v.pipe(
    v.object({
      BucketARN: v.intersect([
        BucketARNSchema,
        v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the S3 bucket.')),
      ]),
      FileKey: v.intersect([
        FileKeySchema,
        v.pipe(v.any(), v.description('Object key name containing reference data.')),
      ]),
      ReferenceRoleARN: v.intersect([
        RoleARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'ARN of the IAM role that the service can assume to read data on your behalf. This role must have permission for the <code>s3:GetObject</code> action on the object and trust policy that allows Amazon Kinesis Analytics service principal to assume this role.',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>Identifies the S3 bucket and object that contains the reference data. Also identifies the IAM role Amazon Kinesis Analytics can assume to read this object on your behalf.</p> <p>An Amazon Kinesis Analytics application loads reference data only once. If the data changes, you call the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_UpdateApplication.html">UpdateApplication</a> operation to trigger reloading of data into your application.</p>',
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
        v.pipe(v.any(), v.description('Name of the in-application table to create.')),
      ]),
      S3ReferenceDataSource: v.optional(
        v.intersect([
          S3ReferenceDataSourceSchema,
          v.pipe(
            v.any(),
            v.description(
              'Identifies the S3 bucket and object that contains the reference data. Also identifies the IAM role Amazon Kinesis Analytics can assume to read this object on your behalf. An Amazon Kinesis Analytics application loads reference data only once. If the data changes, you call the <code>UpdateApplication</code> operation to trigger reloading of data into your application. ',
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
      'Describes the reference data source by providing the source information (S3 bucket name and object key name), the resulting in-application table name that is created, and the necessary schema to map the data elements in the Amazon S3 object to the in-application table.',
    ),
  ),
  v.metadata({ ref: 'ReferenceDataSource' }),
)

export type ReferenceDataSource = v.InferOutput<typeof ReferenceDataSourceSchema>

export const AddApplicationReferenceDataSourceRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ApplicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(v.any(), v.description('Name of an existing application.')),
      ]),
      CurrentApplicationVersionId: v.intersect([
        ApplicationVersionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Version of the application for which you are adding the reference data source. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned.',
          ),
        ),
      ]),
      ReferenceDataSource: v.intersect([
        ReferenceDataSourceSchema,
        v.pipe(
          v.any(),
          v.description(
            'The reference data source can be an object in your Amazon S3 bucket. Amazon Kinesis Analytics reads the object and copies the data into the in-application table that is created. You provide an S3 bucket, object key name, and the resulting in-application table that is created. You must also provide an IAM role with the necessary permissions that Amazon Kinesis Analytics can assume to read the object from your S3 bucket on your behalf.',
          ),
        ),
      ]),
    }),
    v.description('<p/>'),
  ),
  v.metadata({ ref: 'AddApplicationReferenceDataSourceRequest' }),
)

export type AddApplicationReferenceDataSourceRequest = v.InferOutput<
  typeof AddApplicationReferenceDataSourceRequestSchema
>

export const ApplicationStatusSchema = v.pipe(
  v.picklist(['DELETING', 'STARTING', 'STOPPING', 'READY', 'RUNNING', 'UPDATING']),
  v.metadata({ ref: 'ApplicationStatus' }),
)

export type ApplicationStatus = v.InferOutput<typeof ApplicationStatusSchema>

export const ApplicationSummarySchema = v.pipe(
  v.pipe(
    v.object({
      ApplicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(v.any(), v.description('Name of the application.')),
      ]),
      ApplicationARN: v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description('ARN of the application.')),
      ]),
      ApplicationStatus: v.intersect([
        ApplicationStatusSchema,
        v.pipe(v.any(), v.description('Status of the application.')),
      ]),
    }),
    v.description(
      '<note> <p>This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see <a href="/kinesisanalytics/latest/apiv2/Welcome.html">Amazon Kinesis Data Analytics API V2 Documentation</a>.</p> </note> <p>Provides application summary information, including the application Amazon Resource Name (ARN), name, and status.</p>',
    ),
  ),
  v.metadata({ ref: 'ApplicationSummary' }),
)

export type ApplicationSummary = v.InferOutput<typeof ApplicationSummarySchema>

export const CreateApplicationResponseSchema = v.pipe(
  v.pipe(
    v.object({
      ApplicationSummary: v.intersect([
        ApplicationSummarySchema,
        v.pipe(
          v.any(),
          v.description(
            'In response to your <code>CreateApplication</code> request, Amazon Kinesis Analytics returns a response with a summary of the application it created, including the application Amazon Resource Name (ARN), name, and status.',
          ),
        ),
      ]),
    }),
    v.description('TBD'),
  ),
  v.metadata({ ref: 'CreateApplicationResponse' }),
)

export type CreateApplicationResponse = v.InferOutput<typeof CreateApplicationResponseSchema>

export const ApplicationDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ApplicationDescription' }),
)

export type ApplicationDescription = v.InferOutput<typeof ApplicationDescriptionSchema>

export const InputsSchema = v.pipe(v.array(InputSchema), v.metadata({ ref: 'Inputs' }))

export type Inputs = v.InferOutput<typeof InputsSchema>

export const OutputsSchema = v.pipe(v.array(OutputSchema), v.metadata({ ref: 'Outputs' }))

export type Outputs = v.InferOutput<typeof OutputsSchema>

export const CloudWatchLoggingOptionsSchema = v.pipe(
  v.array(CloudWatchLoggingOptionSchema),
  v.metadata({ ref: 'CloudWatchLoggingOptions' }),
)

export type CloudWatchLoggingOptions = v.InferOutput<typeof CloudWatchLoggingOptionsSchema>

export const ApplicationCodeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(102400)),
  v.metadata({ ref: 'ApplicationCode' }),
)

export type ApplicationCode = v.InferOutput<typeof ApplicationCodeSchema>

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
      'A key-value pair (the value is optional) that you can define and assign to AWS resources. If you specify a tag that already exists, the tag value is replaced with the value that you specify in the request. Note that the maximum number of application tags includes system tags. The maximum number of user-defined application tags is 50. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-tagging.html">Using Tagging</a>.',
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
  v.pipe(
    v.object({
      ApplicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Name of your Amazon Kinesis Analytics application (for example, <code>sample-app</code>).',
          ),
        ),
      ]),
      ApplicationDescription: v.optional(
        v.intersect([
          ApplicationDescriptionSchema,
          v.pipe(v.any(), v.description('Summary description of the application.')),
        ]),
      ),
      Inputs: v.optional(
        v.intersect([
          InputsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Use this parameter to configure the application input.</p> <p>You can configure your application to receive input from a single streaming source. In this configuration, you map this streaming source to an in-application stream that is created. Your application code can then query the in-application stream like a table (you can think of it as a constantly updating table).</p> <p>For the streaming source, you provide its Amazon Resource Name (ARN) and format of data on the stream (for example, JSON, CSV, etc.). You also must provide an IAM role that Amazon Kinesis Analytics can assume to read this stream on your behalf.</p> <p>To create the in-application stream, you need to specify a schema to transform your data into a schematized version used in SQL. In the schema, you provide the necessary mapping of the data elements in the streaming source to record columns in the in-app stream.</p>',
            ),
          ),
        ]),
      ),
      Outputs: v.optional(
        v.intersect([
          OutputsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>You can configure application output to write data from any of the in-application streams to up to three destinations.</p> <p>These destinations can be Amazon Kinesis streams, Amazon Kinesis Firehose delivery streams, AWS Lambda destinations, or any combination of the three.</p> <p>In the configuration, you specify the in-application stream name, the destination stream or Lambda function Amazon Resource Name (ARN), and the format to use when writing data. You must also provide an IAM role that Amazon Kinesis Analytics can assume to write to the destination stream or Lambda function on your behalf.</p> <p>In the output configuration, you also provide the output stream or Lambda function ARN. For stream destinations, you provide the format of data in the stream (for example, JSON, CSV). You also must provide an IAM role that Amazon Kinesis Analytics can assume to write to the stream or Lambda function on your behalf.</p>',
            ),
          ),
        ]),
      ),
      CloudWatchLoggingOptions: v.optional(
        v.intersect([
          CloudWatchLoggingOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Use this parameter to configure a CloudWatch log stream to monitor application configuration errors. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/cloudwatch-logs.html">Working with Amazon CloudWatch Logs</a>.',
            ),
          ),
        ]),
      ),
      ApplicationCode: v.optional(
        v.intersect([
          ApplicationCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>One or more SQL statements that read input data, transform it, and generate output. For example, you can write a SQL statement that reads data from one in-application stream, generates a running average of the number of advertisement clicks by vendor, and insert resulting rows in another in-application stream using pumps. For more information about the typical pattern, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-app-code.html">Application Code</a>. </p> <p>You can provide such series of SQL statements, where output of one statement can be used as the input for the next statement. You store intermediate results by creating in-application streams and pumps.</p> <p>Note that the application code must create the streams with names specified in the <code>Outputs</code>. For example, if your <code>Outputs</code> defines output streams named <code>ExampleOutputStream1</code> and <code>ExampleOutputStream2</code>, then your application code must create these streams. </p>',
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
              'A list of one or more tags to assign to the application. A tag is a key-value pair that identifies an application. Note that the maximum number of application tags includes system tags. The maximum number of user-defined application tags is 50. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-tagging.html">Using Tagging</a>.',
            ),
          ),
        ]),
      ),
    }),
    v.description('TBD'),
  ),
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

export const DeleteApplicationResponseSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('<p/>')),
  v.metadata({ ref: 'DeleteApplicationResponse' }),
)

export type DeleteApplicationResponse = v.InferOutput<typeof DeleteApplicationResponseSchema>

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

export const DeleteApplicationRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ApplicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(
          v.any(),
          v.description('Name of the Amazon Kinesis Analytics application to delete.'),
        ),
      ]),
      CreateTimestamp: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' You can use the <code>DescribeApplication</code> operation to get this value. ',
          ),
        ),
      ]),
    }),
    v.description('<p/>'),
  ),
  v.metadata({ ref: 'DeleteApplicationRequest' }),
)

export type DeleteApplicationRequest = v.InferOutput<typeof DeleteApplicationRequestSchema>

export const DeleteApplicationCloudWatchLoggingOptionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteApplicationCloudWatchLoggingOptionResponse' }),
)

export type DeleteApplicationCloudWatchLoggingOptionResponse = v.InferOutput<
  typeof DeleteApplicationCloudWatchLoggingOptionResponseSchema
>

export const DeleteApplicationCloudWatchLoggingOptionRequestSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(v.any(), v.description('The Kinesis Analytics application name.')),
    ]),
    CurrentApplicationVersionId: v.intersect([
      ApplicationVersionIdSchema,
      v.pipe(v.any(), v.description('The version ID of the Kinesis Analytics application.')),
    ]),
    CloudWatchLoggingOptionId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>CloudWatchLoggingOptionId</code> of the CloudWatch logging option to delete. You can get the <code>CloudWatchLoggingOptionId</code> by using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteApplicationCloudWatchLoggingOptionRequest' }),
)

export type DeleteApplicationCloudWatchLoggingOptionRequest = v.InferOutput<
  typeof DeleteApplicationCloudWatchLoggingOptionRequestSchema
>

export const DeleteApplicationInputProcessingConfigurationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteApplicationInputProcessingConfigurationResponse' }),
)

export type DeleteApplicationInputProcessingConfigurationResponse = v.InferOutput<
  typeof DeleteApplicationInputProcessingConfigurationResponseSchema
>

export const DeleteApplicationInputProcessingConfigurationRequestSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(v.any(), v.description('The Kinesis Analytics application name.')),
    ]),
    CurrentApplicationVersionId: v.intersect([
      ApplicationVersionIdSchema,
      v.pipe(v.any(), v.description('The version ID of the Kinesis Analytics application.')),
    ]),
    InputId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the input configuration from which to delete the input processing configuration. You can get a list of the input IDs for an application by using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation.',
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
  v.pipe(v.partial(v.object({})), v.description('<p/>')),
  v.metadata({ ref: 'DeleteApplicationOutputResponse' }),
)

export type DeleteApplicationOutputResponse = v.InferOutput<
  typeof DeleteApplicationOutputResponseSchema
>

export const DeleteApplicationOutputRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ApplicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(v.any(), v.description('Amazon Kinesis Analytics application name.')),
      ]),
      CurrentApplicationVersionId: v.intersect([
        ApplicationVersionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amazon Kinesis Analytics application version. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned. ',
          ),
        ),
      ]),
      OutputId: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the configuration to delete. Each output configuration that is added to the application, either when the application is created or later using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_AddApplicationOutput.html">AddApplicationOutput</a> operation, has a unique ID. You need to provide the ID to uniquely identify the output configuration that you want to delete from the application configuration. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get the specific <code>OutputId</code>. ',
          ),
        ),
      ]),
    }),
    v.description('<p/>'),
  ),
  v.metadata({ ref: 'DeleteApplicationOutputRequest' }),
)

export type DeleteApplicationOutputRequest = v.InferOutput<
  typeof DeleteApplicationOutputRequestSchema
>

export const DeleteApplicationReferenceDataSourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteApplicationReferenceDataSourceResponse' }),
)

export type DeleteApplicationReferenceDataSourceResponse = v.InferOutput<
  typeof DeleteApplicationReferenceDataSourceResponseSchema
>

export const DeleteApplicationReferenceDataSourceRequestSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(v.any(), v.description('Name of an existing application.')),
    ]),
    CurrentApplicationVersionId: v.intersect([
      ApplicationVersionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'Version of the application. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned.',
        ),
      ),
    ]),
    ReferenceId: v.intersect([
      IdSchema,
      v.pipe(
        v.any(),
        v.description(
          'ID of the reference data source. When you add a reference data source to your application using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_AddApplicationReferenceDataSource.html">AddApplicationReferenceDataSource</a>, Amazon Kinesis Analytics assigns an ID. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get the reference ID. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteApplicationReferenceDataSourceRequest' }),
)

export type DeleteApplicationReferenceDataSourceRequest = v.InferOutput<
  typeof DeleteApplicationReferenceDataSourceRequestSchema
>

export const InAppStreamNamesSchema = v.pipe(
  v.array(InAppStreamNameSchema),
  v.metadata({ ref: 'InAppStreamNames' }),
)

export type InAppStreamNames = v.InferOutput<typeof InAppStreamNamesSchema>

export const InputLambdaProcessorDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceARN: v.intersect([
          ResourceARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a> function that is used to preprocess the records in the stream.',
            ),
          ),
        ]),
        RoleARN: v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the IAM role that is used to access the AWS Lambda function.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'An object that contains the Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a> function that is used to preprocess records in the stream, and the ARN of the IAM role that is used to access the AWS Lambda expression.',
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
              'Provides configuration information about the associated <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputLambdaProcessorDescription.html">InputLambdaProcessorDescription</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Provides configuration information about an input processor. Currently, the only input processor available is <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a>.',
    ),
  ),
  v.metadata({ ref: 'InputProcessingConfigurationDescription' }),
)

export type InputProcessingConfigurationDescription = v.InferOutput<
  typeof InputProcessingConfigurationDescriptionSchema
>

export const KinesisStreamsInputDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceARN: v.intersect([
          ResourceARNSchema,
          v.pipe(
            v.any(),
            v.description('Amazon Resource Name (ARN) of the Amazon Kinesis stream.'),
          ),
        ]),
        RoleARN: v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Describes the Amazon Kinesis stream that is configured as the streaming source in the application input configuration. ',
    ),
  ),
  v.metadata({ ref: 'KinesisStreamsInputDescription' }),
)

export type KinesisStreamsInputDescription = v.InferOutput<
  typeof KinesisStreamsInputDescriptionSchema
>

export const KinesisFirehoseInputDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceARN: v.intersect([
          ResourceARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'Amazon Resource Name (ARN) of the Amazon Kinesis Firehose delivery stream.',
            ),
          ),
        ]),
        RoleARN: v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'ARN of the IAM role that Amazon Kinesis Analytics assumes to access the stream.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' Describes the Amazon Kinesis Firehose delivery stream that is configured as the streaming source in the application input configuration. ',
    ),
  ),
  v.metadata({ ref: 'KinesisFirehoseInputDescription' }),
)

export type KinesisFirehoseInputDescription = v.InferOutput<
  typeof KinesisFirehoseInputDescriptionSchema
>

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
              '<p>The starting position on the stream.</p> <ul> <li> <p> <code>NOW</code> - Start reading just after the most recent record in the stream, start at the request time stamp that the customer issued.</p> </li> <li> <p> <code>TRIM_HORIZON</code> - Start reading at the last untrimmed record in the stream, which is the oldest record available in the stream. This option is not available for an Amazon Kinesis Firehose delivery stream.</p> </li> <li> <p> <code>LAST_STOPPED_POINT</code> - Resume reading from where the application last stopped reading.</p> </li> </ul>',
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
              'Input ID associated with the application input. This is the ID that Amazon Kinesis Analytics assigns to each input configuration you add to your application. ',
            ),
          ),
        ]),
        NamePrefix: v.intersect([
          InAppStreamNameSchema,
          v.pipe(v.any(), v.description('In-application name prefix.')),
        ]),
        InAppStreamNames: v.intersect([
          InAppStreamNamesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Returns the in-application stream names that are mapped to the stream source.',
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
        KinesisStreamsInputDescription: v.intersect([
          KinesisStreamsInputDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              "If an Amazon Kinesis stream is configured as streaming source, provides Amazon Kinesis stream's Amazon Resource Name (ARN) and an IAM role that enables Amazon Kinesis Analytics to access the stream on your behalf.",
            ),
          ),
        ]),
        KinesisFirehoseInputDescription: v.intersect([
          KinesisFirehoseInputDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              "If an Amazon Kinesis Firehose delivery stream is configured as a streaming source, provides the delivery stream's ARN and an IAM role that enables Amazon Kinesis Analytics to access the stream on your behalf.",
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
              'Describes the configured parallelism (number of in-application streams mapped to the streaming source).',
            ),
          ),
        ]),
        InputStartingPositionConfiguration: v.intersect([
          InputStartingPositionConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Point at which the application is configured to read from the input stream.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes the application input configuration. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-input.html">Configuring Application Input</a>. ',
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

export const KinesisStreamsOutputDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceARN: v.intersect([
          ResourceARNSchema,
          v.pipe(
            v.any(),
            v.description('Amazon Resource Name (ARN) of the Amazon Kinesis stream.'),
          ),
        ]),
        RoleARN: v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' For an application output, describes the Amazon Kinesis stream configured as its destination. ',
    ),
  ),
  v.metadata({ ref: 'KinesisStreamsOutputDescription' }),
)

export type KinesisStreamsOutputDescription = v.InferOutput<
  typeof KinesisStreamsOutputDescriptionSchema
>

export const KinesisFirehoseOutputDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceARN: v.intersect([
          ResourceARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'Amazon Resource Name (ARN) of the Amazon Kinesis Firehose delivery stream.',
            ),
          ),
        ]),
        RoleARN: v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' For an application output, describes the Amazon Kinesis Firehose delivery stream configured as its destination. ',
    ),
  ),
  v.metadata({ ref: 'KinesisFirehoseOutputDescription' }),
)

export type KinesisFirehoseOutputDescription = v.InferOutput<
  typeof KinesisFirehoseOutputDescriptionSchema
>

export const LambdaOutputDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceARN: v.intersect([
          ResourceARNSchema,
          v.pipe(
            v.any(),
            v.description('Amazon Resource Name (ARN) of the destination Lambda function.'),
          ),
        ]),
        RoleARN: v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'ARN of the IAM role that Amazon Kinesis Analytics can assume to write to the destination function.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'For an application output, describes the AWS Lambda function configured as its destination. ',
    ),
  ),
  v.metadata({ ref: 'LambdaOutputDescription' }),
)

export type LambdaOutputDescription = v.InferOutput<typeof LambdaOutputDescriptionSchema>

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
          v.pipe(v.any(), v.description('Name of the in-application stream configured as output.')),
        ]),
        KinesisStreamsOutputDescription: v.intersect([
          KinesisStreamsOutputDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes Amazon Kinesis stream configured as the destination where output is written.',
            ),
          ),
        ]),
        KinesisFirehoseOutputDescription: v.intersect([
          KinesisFirehoseOutputDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the Amazon Kinesis Firehose delivery stream configured as the destination where output is written.',
            ),
          ),
        ]),
        LambdaOutputDescription: v.intersect([
          LambdaOutputDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the AWS Lambda function configured as the destination where output is written.',
            ),
          ),
        ]),
        DestinationSchema: v.intersect([
          DestinationSchemaSchema,
          v.pipe(v.any(), v.description('Data format used for writing data to the destination.')),
        ]),
      }),
    ),
    v.description(
      'Describes the application output configuration, which includes the in-application stream name and the destination where the stream data is written. The destination can be an Amazon Kinesis stream or an Amazon Kinesis Firehose delivery stream. ',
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

export const S3ReferenceDataSourceDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      BucketARN: v.intersect([
        BucketARNSchema,
        v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the S3 bucket.')),
      ]),
      FileKey: v.intersect([
        FileKeySchema,
        v.pipe(v.any(), v.description('Amazon S3 object key name.')),
      ]),
      ReferenceRoleARN: v.intersect([
        RoleARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'ARN of the IAM role that Amazon Kinesis Analytics can assume to read the Amazon S3 object on your behalf to populate the in-application reference table.',
          ),
        ),
      ]),
    }),
    v.description('Provides the bucket name and object key name that stores the reference data.'),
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
            'ID of the reference data source. This is the ID that Amazon Kinesis Analytics assigns when you add the reference data source to your application using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_AddApplicationReferenceDataSource.html">AddApplicationReferenceDataSource</a> operation.',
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
            'Provides the S3 bucket name, the object key name that contains the reference data. It also provides the Amazon Resource Name (ARN) of the IAM role that Amazon Kinesis Analytics can assume to read the Amazon S3 object and populate the in-application reference table.',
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
    v.description('Describes the reference data source configured for an application.'),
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

export const CloudWatchLoggingOptionDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      CloudWatchLoggingOptionId: v.optional(
        v.intersect([
          IdSchema,
          v.pipe(v.any(), v.description('ID of the CloudWatch logging option description.')),
        ]),
      ),
      LogStreamARN: v.intersect([
        LogStreamARNSchema,
        v.pipe(
          v.any(),
          v.description('ARN of the CloudWatch log to receive application messages.'),
        ),
      ]),
      RoleARN: v.intersect([
        RoleARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'IAM ARN of the role to use to send application messages. Note: To write application messages to CloudWatch, the IAM role used must have the <code>PutLogEvents</code> policy action enabled.',
          ),
        ),
      ]),
    }),
    v.description('Description of the CloudWatch logging option.'),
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

export const ApplicationDetailSchema = v.pipe(
  v.pipe(
    v.object({
      ApplicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(v.any(), v.description('Name of the application.')),
      ]),
      ApplicationDescription: v.optional(
        v.intersect([
          ApplicationDescriptionSchema,
          v.pipe(v.any(), v.description('Description of the application.')),
        ]),
      ),
      ApplicationARN: v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description('ARN of the application.')),
      ]),
      ApplicationStatus: v.intersect([
        ApplicationStatusSchema,
        v.pipe(v.any(), v.description('Status of the application.')),
      ]),
      CreateTimestamp: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('Time stamp when the application version was created.')),
        ]),
      ),
      LastUpdateTimestamp: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('Time stamp when the application was last updated.')),
        ]),
      ),
      InputDescriptions: v.optional(
        v.intersect([
          InputDescriptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the application input configuration. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-input.html">Configuring Application Input</a>. ',
            ),
          ),
        ]),
      ),
      OutputDescriptions: v.optional(
        v.intersect([
          OutputDescriptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the application output configuration. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-output.html">Configuring Application Output</a>. ',
            ),
          ),
        ]),
      ),
      ReferenceDataSourceDescriptions: v.optional(
        v.intersect([
          ReferenceDataSourceDescriptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes reference data sources configured for the application. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-input.html">Configuring Application Input</a>. ',
            ),
          ),
        ]),
      ),
      CloudWatchLoggingOptionDescriptions: v.optional(
        v.intersect([
          CloudWatchLoggingOptionDescriptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the CloudWatch log streams that are configured to receive application messages. For more information about using CloudWatch log streams with Amazon Kinesis Analytics applications, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/cloudwatch-logs.html">Working with Amazon CloudWatch Logs</a>. ',
            ),
          ),
        ]),
      ),
      ApplicationCode: v.optional(
        v.intersect([
          ApplicationCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Returns the application code that you provided to perform data analysis on any of the in-application streams in your application.',
            ),
          ),
        ]),
      ),
      ApplicationVersionId: v.intersect([
        ApplicationVersionIdSchema,
        v.pipe(v.any(), v.description('Provides the current application version.')),
      ]),
    }),
    v.description(
      '<note> <p>This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see <a href="/kinesisanalytics/latest/apiv2/Welcome.html">Amazon Kinesis Data Analytics API V2 Documentation</a>.</p> </note> <p>Provides a description of the application, including the application Amazon Resource Name (ARN), status, latest version, and input and output configuration.</p>',
    ),
  ),
  v.metadata({ ref: 'ApplicationDetail' }),
)

export type ApplicationDetail = v.InferOutput<typeof ApplicationDetailSchema>

export const DescribeApplicationResponseSchema = v.pipe(
  v.pipe(
    v.object({
      ApplicationDetail: v.intersect([
        ApplicationDetailSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides a description of the application, such as the application Amazon Resource Name (ARN), status, latest version, and input and output configuration details.',
          ),
        ),
      ]),
    }),
    v.description('<p/>'),
  ),
  v.metadata({ ref: 'DescribeApplicationResponse' }),
)

export type DescribeApplicationResponse = v.InferOutput<typeof DescribeApplicationResponseSchema>

export const DescribeApplicationRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ApplicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(v.any(), v.description('Name of the application.')),
      ]),
    }),
    v.description('<p/>'),
  ),
  v.metadata({ ref: 'DescribeApplicationRequest' }),
)

export type DescribeApplicationRequest = v.InferOutput<typeof DescribeApplicationRequestSchema>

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
  v.pipe(
    v.partial(
      v.object({
        InputSchema: v.intersect([
          SourceSchemaSchema,
          v.pipe(
            v.any(),
            v.description(
              'Schema inferred from the streaming source. It identifies the format of the data in the streaming source and how each data element maps to corresponding columns in the in-application stream that you can create.',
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
              'Stream data that was modified by the processor specified in the <code>InputProcessingConfiguration</code> parameter.',
            ),
          ),
        ]),
        RawInputRecords: v.intersect([
          RawInputRecordsSchema,
          v.pipe(v.any(), v.description('Raw stream data that was sampled to infer the schema.')),
        ]),
      }),
    ),
    v.description('<p/>'),
  ),
  v.metadata({ ref: 'DiscoverInputSchemaResponse' }),
)

export type DiscoverInputSchemaResponse = v.InferOutput<typeof DiscoverInputSchemaResponseSchema>

export const S3ConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      RoleARN: v.intersect([
        RoleARNSchema,
        v.pipe(v.any(), v.description('IAM ARN of the role used to access the data.')),
      ]),
      BucketARN: v.intersect([
        BucketARNSchema,
        v.pipe(v.any(), v.description('ARN of the S3 bucket that contains the data.')),
      ]),
      FileKey: v.intersect([
        FileKeySchema,
        v.pipe(v.any(), v.description('The name of the object that contains the data.')),
      ]),
    }),
    v.description(
      'Provides a description of an Amazon S3 data source, including the Amazon Resource Name (ARN) of the S3 bucket, the ARN of the IAM role that is used to access the bucket, and the name of the Amazon S3 object that contains the data.',
    ),
  ),
  v.metadata({ ref: 'S3Configuration' }),
)

export type S3Configuration = v.InferOutput<typeof S3ConfigurationSchema>

export const DiscoverInputSchemaRequestSchema = v.pipe(
  v.partial(
    v.object({
      ResourceARN: v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the streaming source.')),
      ]),
      RoleARN: v.intersect([
        RoleARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream on your behalf.',
          ),
        ),
      ]),
      InputStartingPositionConfiguration: v.intersect([
        InputStartingPositionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Point at which you want Amazon Kinesis Analytics to start reading records from the specified streaming source discovery purposes.',
          ),
        ),
      ]),
      S3Configuration: v.intersect([
        S3ConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specify this parameter to discover a schema from data in an Amazon S3 object.',
          ),
        ),
      ]),
      InputProcessingConfiguration: v.intersect([
        InputProcessingConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputProcessingConfiguration.html">InputProcessingConfiguration</a> to use to preprocess the records before discovering the schema of the records.',
          ),
        ),
      ]),
    }),
  ),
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

export const ApplicationSummariesSchema = v.pipe(
  v.array(ApplicationSummarySchema),
  v.metadata({ ref: 'ApplicationSummaries' }),
)

export type ApplicationSummaries = v.InferOutput<typeof ApplicationSummariesSchema>

export const BooleanObjectSchema = v.pipe(v.boolean(), v.metadata({ ref: 'BooleanObject' }))

export type BooleanObject = v.InferOutput<typeof BooleanObjectSchema>

export const ListApplicationsResponseSchema = v.pipe(
  v.pipe(
    v.object({
      ApplicationSummaries: v.intersect([
        ApplicationSummariesSchema,
        v.pipe(v.any(), v.description('List of <code>ApplicationSummary</code> objects. ')),
      ]),
      HasMoreApplications: v.intersect([
        BooleanObjectSchema,
        v.pipe(v.any(), v.description('Returns true if there are more applications to retrieve.')),
      ]),
    }),
    v.description('<p/>'),
  ),
  v.metadata({ ref: 'ListApplicationsResponse' }),
)

export type ListApplicationsResponse = v.InferOutput<typeof ListApplicationsResponseSchema>

export const ListApplicationsInputLimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
  v.metadata({ ref: 'ListApplicationsInputLimit' }),
)

export type ListApplicationsInputLimit = v.InferOutput<typeof ListApplicationsInputLimitSchema>

export const ListApplicationsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Limit: v.intersect([
          ListApplicationsInputLimitSchema,
          v.pipe(v.any(), v.description('Maximum number of applications to list.')),
        ]),
        ExclusiveStartApplicationName: v.intersect([
          ApplicationNameSchema,
          v.pipe(
            v.any(),
            v.description(
              "Name of the application to start the list with. When using pagination to retrieve the list, you don't need to specify this parameter in the first request. However, in subsequent requests, you add the last application name from the previous response to get the next page of applications.",
            ),
          ),
        ]),
      }),
    ),
    v.description('<p/>'),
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
  v.pipe(
    v.string(),
    v.regex(
      /arn:aws:kinesisanalytics:[a-z]\{2\}-[a-z]\+-\d\{1\}\+:\d\{12\}\+:application\/[a-zA-Z0-9_.-]\{1,128\}/,
    ),
    v.minCodePoints(1),
    v.maxCodePoints(2048),
  ),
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

export const StartApplicationResponseSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('<p/>')),
  v.metadata({ ref: 'StartApplicationResponse' }),
)

export type StartApplicationResponse = v.InferOutput<typeof StartApplicationResponseSchema>

export const InputConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Input source ID. You can get this ID by calling the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation.',
          ),
        ),
      ]),
      InputStartingPositionConfiguration: v.intersect([
        InputStartingPositionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Point at which you want the application to start processing records from the streaming source.',
          ),
        ),
      ]),
    }),
    v.description(
      'When you start your application, you provide this configuration, which identifies the input source and the point in the input source at which you want the application to start processing records.',
    ),
  ),
  v.metadata({ ref: 'InputConfiguration' }),
)

export type InputConfiguration = v.InferOutput<typeof InputConfigurationSchema>

export const InputConfigurationsSchema = v.pipe(
  v.array(InputConfigurationSchema),
  v.metadata({ ref: 'InputConfigurations' }),
)

export type InputConfigurations = v.InferOutput<typeof InputConfigurationsSchema>

export const StartApplicationRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ApplicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(v.any(), v.description('Name of the application.')),
      ]),
      InputConfigurations: v.intersect([
        InputConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Identifies the specific input, by ID, that the application starts consuming. Amazon Kinesis Analytics starts reading the streaming source associated with the input. You can also specify where in the streaming source you want Amazon Kinesis Analytics to start reading.',
          ),
        ),
      ]),
    }),
    v.description('<p/>'),
  ),
  v.metadata({ ref: 'StartApplicationRequest' }),
)

export type StartApplicationRequest = v.InferOutput<typeof StartApplicationRequestSchema>

export const InvalidApplicationConfigurationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidApplicationConfigurationException' }),
)

export type InvalidApplicationConfigurationException = v.InferOutput<
  typeof InvalidApplicationConfigurationExceptionSchema
>

export const StopApplicationResponseSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('<p/>')),
  v.metadata({ ref: 'StopApplicationResponse' }),
)

export type StopApplicationResponse = v.InferOutput<typeof StopApplicationResponseSchema>

export const StopApplicationRequestSchema = v.pipe(
  v.pipe(
    v.object({
      ApplicationName: v.intersect([
        ApplicationNameSchema,
        v.pipe(v.any(), v.description('Name of the running application to stop.')),
      ]),
    }),
    v.description('<p/>'),
  ),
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
          'The ARN of the Kinesis Analytics application from which to remove the tags.',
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
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateApplicationResponse' }),
)

export type UpdateApplicationResponse = v.InferOutput<typeof UpdateApplicationResponseSchema>

export const InputLambdaProcessorUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceARNUpdate: v.intersect([
          ResourceARNSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon Resource Name (ARN) of the new <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a> function that is used to preprocess the records in the stream.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: AWS Lambda</a> </p> </note>',
            ),
          ),
        ]),
        RoleARNUpdate: v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the new IAM role that is used to access the AWS Lambda function.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Represents an update to the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputLambdaProcessor.html">InputLambdaProcessor</a> that is used to preprocess the records in the stream.',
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
          v.description(
            'Provides update information for an <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputLambdaProcessor.html">InputLambdaProcessor</a>.',
          ),
        ),
      ]),
    }),
    v.description(
      'Describes updates to an <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputProcessingConfiguration.html">InputProcessingConfiguration</a>. ',
    ),
  ),
  v.metadata({ ref: 'InputProcessingConfigurationUpdate' }),
)

export type InputProcessingConfigurationUpdate = v.InferOutput<
  typeof InputProcessingConfigurationUpdateSchema
>

export const KinesisStreamsInputUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceARNUpdate: v.intersect([
          ResourceARNSchema,
          v.pipe(
            v.any(),
            v.description('Amazon Resource Name (ARN) of the input Amazon Kinesis stream to read.'),
          ),
        ]),
        RoleARNUpdate: v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream on your behalf. You need to grant the necessary permissions to this role.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'When updating application input configuration, provides information about an Amazon Kinesis stream as the streaming source.',
    ),
  ),
  v.metadata({ ref: 'KinesisStreamsInputUpdate' }),
)

export type KinesisStreamsInputUpdate = v.InferOutput<typeof KinesisStreamsInputUpdateSchema>

export const KinesisFirehoseInputUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceARNUpdate: v.intersect([
          ResourceARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'Amazon Resource Name (ARN) of the input Amazon Kinesis Firehose delivery stream to read.',
            ),
          ),
        ]),
        RoleARNUpdate: v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream on your behalf. You need to grant the necessary permissions to this role.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'When updating application input configuration, provides information about an Amazon Kinesis Firehose delivery stream as the streaming source.',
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
              'Specifies the encoding of the records in the streaming source. For example, UTF-8.',
            ),
          ),
        ]),
        RecordColumnUpdates: v.intersect([
          RecordColumnsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of <code>RecordColumn</code> objects. Each object describes the mapping of the streaming source element to the corresponding column in the in-application stream. ',
            ),
          ),
        ]),
      }),
    ),
    v.description("Describes updates for the application's input schema."),
  ),
  v.metadata({ ref: 'InputSchemaUpdate' }),
)

export type InputSchemaUpdate = v.InferOutput<typeof InputSchemaUpdateSchema>

export const InputParallelismUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CountUpdate: v.intersect([
          InputParallelismCountSchema,
          v.pipe(
            v.any(),
            v.description(
              'Number of in-application streams to create for the specified streaming source.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Provides updates to the parallelism count.'),
  ),
  v.metadata({ ref: 'InputParallelismUpdate' }),
)

export type InputParallelismUpdate = v.InferOutput<typeof InputParallelismUpdateSchema>

export const InputUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      InputId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('Input ID of the application input to be updated.')),
      ]),
      NamePrefixUpdate: v.optional(
        v.intersect([
          InAppStreamNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'Name prefix for in-application streams that Amazon Kinesis Analytics creates for the specific streaming source.',
            ),
          ),
        ]),
      ),
      InputProcessingConfigurationUpdate: v.optional(
        v.intersect([
          InputProcessingConfigurationUpdateSchema,
          v.pipe(
            v.any(),
            v.description('Describes updates for an input processing configuration.'),
          ),
        ]),
      ),
      KinesisStreamsInputUpdate: v.optional(
        v.intersect([
          KinesisStreamsInputUpdateSchema,
          v.pipe(
            v.any(),
            v.description(
              'If an Amazon Kinesis stream is the streaming source to be updated, provides an updated stream Amazon Resource Name (ARN) and IAM role ARN.',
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
              'If an Amazon Kinesis Firehose delivery stream is the streaming source to be updated, provides an updated stream ARN and IAM role ARN.',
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
              'Describes the parallelism updates (the number in-application streams Amazon Kinesis Analytics creates for the specific streaming source).',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Describes updates to a specific input configuration (identified by the <code>InputId</code> of an application). ',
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
    v.partial(
      v.object({
        ResourceARNUpdate: v.intersect([
          ResourceARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'Amazon Resource Name (ARN) of the Amazon Kinesis stream where you want to write the output.',
            ),
          ),
        ]),
        RoleARNUpdate: v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream on your behalf. You need to grant the necessary permissions to this role.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' When updating an output configuration using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_UpdateApplication.html">UpdateApplication</a> operation, provides information about an Amazon Kinesis stream configured as the destination. ',
    ),
  ),
  v.metadata({ ref: 'KinesisStreamsOutputUpdate' }),
)

export type KinesisStreamsOutputUpdate = v.InferOutput<typeof KinesisStreamsOutputUpdateSchema>

export const KinesisFirehoseOutputUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceARNUpdate: v.intersect([
          ResourceARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'Amazon Resource Name (ARN) of the Amazon Kinesis Firehose delivery stream to write to.',
            ),
          ),
        ]),
        RoleARNUpdate: v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream on your behalf. You need to grant the necessary permissions to this role.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' When updating an output configuration using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_UpdateApplication.html">UpdateApplication</a> operation, provides information about an Amazon Kinesis Firehose delivery stream configured as the destination. ',
    ),
  ),
  v.metadata({ ref: 'KinesisFirehoseOutputUpdate' }),
)

export type KinesisFirehoseOutputUpdate = v.InferOutput<typeof KinesisFirehoseOutputUpdateSchema>

export const LambdaOutputUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ResourceARNUpdate: v.intersect([
          ResourceARNSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Amazon Resource Name (ARN) of the destination Lambda function.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: AWS Lambda</a> </p> </note>',
            ),
          ),
        ]),
        RoleARNUpdate: v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'ARN of the IAM role that Amazon Kinesis Analytics can assume to write to the destination function on your behalf. You need to grant the necessary permissions to this role. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'When updating an output configuration using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_UpdateApplication.html">UpdateApplication</a> operation, provides information about an AWS Lambda function configured as the destination.',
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
            v.description('Describes an Amazon Kinesis stream as the destination for the output.'),
          ),
        ]),
      ),
      KinesisFirehoseOutputUpdate: v.optional(
        v.intersect([
          KinesisFirehoseOutputUpdateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes an Amazon Kinesis Firehose delivery stream as the destination for the output.',
            ),
          ),
        ]),
      ),
      LambdaOutputUpdate: v.optional(
        v.intersect([
          LambdaOutputUpdateSchema,
          v.pipe(
            v.any(),
            v.description('Describes an AWS Lambda function as the destination for the output.'),
          ),
        ]),
      ),
      DestinationSchemaUpdate: v.optional(
        v.intersect([
          DestinationSchemaSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the data format when records are written to the destination. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-output.html">Configuring Application Output</a>.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      ' Describes updates to the output configuration identified by the <code>OutputId</code>. ',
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
          v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the S3 bucket.')),
        ]),
        FileKeyUpdate: v.intersect([
          FileKeySchema,
          v.pipe(v.any(), v.description('Object key name.')),
        ]),
        ReferenceRoleARNUpdate: v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'ARN of the IAM role that Amazon Kinesis Analytics can assume to read the Amazon S3 object and populate the in-application.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes the S3 bucket name, object key name, and IAM role that Amazon Kinesis Analytics can assume to read the Amazon S3 object on your behalf and populate the in-application reference table.',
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
            'ID of the reference data source being updated. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get this value.',
          ),
        ),
      ]),
      TableNameUpdate: v.optional(
        v.intersect([
          InAppTableNameSchema,
          v.pipe(
            v.any(),
            v.description('In-application table name that is created by this update.'),
          ),
        ]),
      ),
      S3ReferenceDataSourceUpdate: v.optional(
        v.intersect([
          S3ReferenceDataSourceUpdateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the S3 bucket name, object key name, and IAM role that Amazon Kinesis Analytics can assume to read the Amazon S3 object on your behalf and populate the in-application reference table.',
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
      'When you update a reference data source configuration for an application, this object provides all the updated values (such as the source bucket name and object key name), the in-application table name that is created, and updated mapping information that maps the data in the Amazon S3 object to the in-application reference table that is created.',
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

export const CloudWatchLoggingOptionUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      CloudWatchLoggingOptionId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('ID of the CloudWatch logging option to update')),
      ]),
      LogStreamARNUpdate: v.optional(
        v.intersect([
          LogStreamARNSchema,
          v.pipe(
            v.any(),
            v.description('ARN of the CloudWatch log to receive application messages.'),
          ),
        ]),
      ),
      RoleARNUpdate: v.optional(
        v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'IAM ARN of the role to use to send application messages. Note: To write application messages to CloudWatch, the IAM role used must have the <code>PutLogEvents</code> policy action enabled.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Describes CloudWatch logging option updates.'),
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

export const ApplicationUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        InputUpdates: v.intersect([
          InputUpdatesSchema,
          v.pipe(v.any(), v.description('Describes application input configuration updates.')),
        ]),
        ApplicationCodeUpdate: v.intersect([
          ApplicationCodeSchema,
          v.pipe(v.any(), v.description('Describes application code updates.')),
        ]),
        OutputUpdates: v.intersect([
          OutputUpdatesSchema,
          v.pipe(v.any(), v.description('Describes application output configuration updates.')),
        ]),
        ReferenceDataSourceUpdates: v.intersect([
          ReferenceDataSourceUpdatesSchema,
          v.pipe(v.any(), v.description('Describes application reference data source updates.')),
        ]),
        CloudWatchLoggingOptionUpdates: v.intersect([
          CloudWatchLoggingOptionUpdatesSchema,
          v.pipe(
            v.any(),
            v.description('Describes application CloudWatch logging option updates.'),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes updates to apply to an existing Amazon Kinesis Analytics application.',
    ),
  ),
  v.metadata({ ref: 'ApplicationUpdate' }),
)

export type ApplicationUpdate = v.InferOutput<typeof ApplicationUpdateSchema>

export const UpdateApplicationRequestSchema = v.pipe(
  v.object({
    ApplicationName: v.intersect([
      ApplicationNameSchema,
      v.pipe(v.any(), v.description('Name of the Amazon Kinesis Analytics application to update.')),
    ]),
    CurrentApplicationVersionId: v.intersect([
      ApplicationVersionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The current application version ID. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get this value.',
        ),
      ),
    ]),
    ApplicationUpdate: v.intersect([
      ApplicationUpdateSchema,
      v.pipe(v.any(), v.description('Describes application updates.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateApplicationRequest' }),
)

export type UpdateApplicationRequest = v.InferOutput<typeof UpdateApplicationRequestSchema>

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
