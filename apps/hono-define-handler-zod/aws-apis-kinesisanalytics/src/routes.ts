import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AddApplicationCloudWatchLoggingOptionResponseSchema = z.object({})

export type AddApplicationCloudWatchLoggingOptionResponse = z.infer<
  typeof AddApplicationCloudWatchLoggingOptionResponseSchema
>

export const ApplicationNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.-]+/)
  .min(1)
  .max(128)

export type ApplicationName = z.infer<typeof ApplicationNameSchema>

export const ApplicationVersionIdSchema = z.int().min(1).max(999999999)

export type ApplicationVersionId = z.infer<typeof ApplicationVersionIdSchema>

export const LogStreamARNSchema = z
  .string()
  .regex(/arn:.*/)
  .min(1)
  .max(2048)

export type LogStreamARN = z.infer<typeof LogStreamARNSchema>

export const RoleARNSchema = z
  .string()
  .regex(/arn:aws:iam::\d{12}:role\/?[a-zA-Z_0-9+=,.@\-_\/]+/)
  .min(1)
  .max(2048)

export type RoleARN = z.infer<typeof RoleARNSchema>

export const CloudWatchLoggingOptionSchema = z
  .object({
    LogStreamARN: z.intersection(
      LogStreamARNSchema,
      z.any().meta({ description: 'ARN of the CloudWatch log to receive application messages.' }),
    ),
    RoleARN: z.intersection(
      RoleARNSchema,
      z
        .any()
        .meta({
          description:
            'IAM ARN of the role to use to send application messages. Note: To write application messages to CloudWatch, the IAM role that is used must have the <code>PutLogEvents</code> policy action enabled.',
        }),
    ),
  })
  .meta({
    description:
      'Provides a description of CloudWatch logging options, including the log stream Amazon Resource Name (ARN) and the role ARN.',
  })

export type CloudWatchLoggingOption = z.infer<typeof CloudWatchLoggingOptionSchema>

export const AddApplicationCloudWatchLoggingOptionRequestSchema = z.object({
  ApplicationName: z.intersection(
    ApplicationNameSchema,
    z.any().meta({ description: 'The Kinesis Analytics application name.' }),
  ),
  CurrentApplicationVersionId: z.intersection(
    ApplicationVersionIdSchema,
    z.any().meta({ description: 'The version ID of the Kinesis Analytics application.' }),
  ),
  CloudWatchLoggingOption: z.intersection(
    CloudWatchLoggingOptionSchema,
    z
      .any()
      .meta({
        description:
          'Provides the CloudWatch log stream Amazon Resource Name (ARN) and the IAM role ARN. Note: To write application messages to CloudWatch, the IAM role that is used must have the <code>PutLogEvents</code> policy action enabled.',
      }),
  ),
})

export type AddApplicationCloudWatchLoggingOptionRequest = z.infer<
  typeof AddApplicationCloudWatchLoggingOptionRequestSchema
>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ResourceInUseExceptionSchema = z.any()

export type ResourceInUseException = z.infer<typeof ResourceInUseExceptionSchema>

export const InvalidArgumentExceptionSchema = z.any()

export type InvalidArgumentException = z.infer<typeof InvalidArgumentExceptionSchema>

export const ConcurrentModificationExceptionSchema = z.any()

export type ConcurrentModificationException = z.infer<typeof ConcurrentModificationExceptionSchema>

export const UnsupportedOperationExceptionSchema = z.any()

export type UnsupportedOperationException = z.infer<typeof UnsupportedOperationExceptionSchema>

export const AddApplicationInputResponseSchema = z.object({}).meta({ description: '<p/>' })

export type AddApplicationInputResponse = z.infer<typeof AddApplicationInputResponseSchema>

export const InAppStreamNameSchema = z.string().min(1).max(32)

export type InAppStreamName = z.infer<typeof InAppStreamNameSchema>

export const ResourceARNSchema = z
  .string()
  .regex(/arn:.*/)
  .min(1)
  .max(2048)

export type ResourceARN = z.infer<typeof ResourceARNSchema>

export const InputLambdaProcessorSchema = z
  .object({
    ResourceARN: z.intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ARN of the <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a> function that operates on records in the stream.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: AWS Lambda</a> </p> </note>',
        }),
    ),
    RoleARN: z.intersection(
      RoleARNSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the IAM role that is used to access the AWS Lambda function.',
        }),
    ),
  })
  .meta({
    description:
      'An object that contains the Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a> function that is used to preprocess records in the stream, and the ARN of the IAM role that is used to access the AWS Lambda function. ',
  })

export type InputLambdaProcessor = z.infer<typeof InputLambdaProcessorSchema>

export const InputProcessingConfigurationSchema = z
  .object({
    InputLambdaProcessor: z.intersection(
      InputLambdaProcessorSchema,
      z
        .any()
        .meta({
          description:
            'The <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputLambdaProcessor.html">InputLambdaProcessor</a> that is used to preprocess the records in the stream before being processed by your application code.',
        }),
    ),
  })
  .meta({
    description:
      'Provides a description of a processor that is used to preprocess the records in the stream before being processed by your application code. Currently, the only input processor available is <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a>.',
  })

export type InputProcessingConfiguration = z.infer<typeof InputProcessingConfigurationSchema>

export const KinesisStreamsInputSchema = z
  .object({
    ResourceARN: z.intersection(
      ResourceARNSchema,
      z.any().meta({ description: 'ARN of the input Amazon Kinesis stream to read.' }),
    ),
    RoleARN: z.intersection(
      RoleARNSchema,
      z
        .any()
        .meta({
          description:
            'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream on your behalf. You need to grant the necessary permissions to this role.',
        }),
    ),
  })
  .meta({
    description:
      " Identifies an Amazon Kinesis stream as the streaming source. You provide the stream's Amazon Resource Name (ARN) and an IAM role ARN that enables Amazon Kinesis Analytics to access the stream on your behalf.",
  })

export type KinesisStreamsInput = z.infer<typeof KinesisStreamsInputSchema>

export const KinesisFirehoseInputSchema = z
  .object({
    ResourceARN: z.intersection(
      ResourceARNSchema,
      z.any().meta({ description: 'ARN of the input delivery stream.' }),
    ),
    RoleARN: z.intersection(
      RoleARNSchema,
      z
        .any()
        .meta({
          description:
            'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream on your behalf. You need to make sure that the role has the necessary permissions to access the stream.',
        }),
    ),
  })
  .meta({
    description:
      " Identifies an Amazon Kinesis Firehose delivery stream as the streaming source. You provide the delivery stream's Amazon Resource Name (ARN) and an IAM role ARN that enables Amazon Kinesis Analytics to access the stream on your behalf.",
  })

export type KinesisFirehoseInput = z.infer<typeof KinesisFirehoseInputSchema>

export const InputParallelismCountSchema = z.int().min(1).max(64)

export type InputParallelismCount = z.infer<typeof InputParallelismCountSchema>

export const InputParallelismSchema = z
  .object({
    Count: z
      .intersection(
        InputParallelismCountSchema,
        z
          .any()
          .meta({
            description:
              'Number of in-application streams to create. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/limits.html">Limits</a>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the number of in-application streams to create for a given streaming source. For information about parallelism, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-input.html">Configuring Application Input</a>. ',
  })

export type InputParallelism = z.infer<typeof InputParallelismSchema>

export const RecordFormatTypeSchema = z.enum(['JSON', 'CSV'])

export type RecordFormatType = z.infer<typeof RecordFormatTypeSchema>

export const RecordRowPathSchema = z.string().min(1)

export type RecordRowPath = z.infer<typeof RecordRowPathSchema>

export const JSONMappingParametersSchema = z
  .object({
    RecordRowPath: z.intersection(
      RecordRowPathSchema,
      z.any().meta({ description: 'Path to the top-level parent that contains the records.' }),
    ),
  })
  .meta({
    description:
      'Provides additional mapping information when JSON is the record format on the streaming source.',
  })

export type JSONMappingParameters = z.infer<typeof JSONMappingParametersSchema>

export const RecordRowDelimiterSchema = z.string().min(1)

export type RecordRowDelimiter = z.infer<typeof RecordRowDelimiterSchema>

export const RecordColumnDelimiterSchema = z.string().min(1)

export type RecordColumnDelimiter = z.infer<typeof RecordColumnDelimiterSchema>

export const CSVMappingParametersSchema = z
  .object({
    RecordRowDelimiter: z.intersection(
      RecordRowDelimiterSchema,
      z
        .any()
        .meta({
          description:
            "Row delimiter. For example, in a CSV format, <i>'\\n'</i> is the typical row delimiter.",
        }),
    ),
    RecordColumnDelimiter: z.intersection(
      RecordColumnDelimiterSchema,
      z
        .any()
        .meta({
          description:
            'Column delimiter. For example, in a CSV format, a comma (",") is the typical column delimiter.',
        }),
    ),
  })
  .meta({
    description:
      '<p>Provides additional mapping information when the record format uses delimiters, such as CSV. For example, the following sample records use CSV format, where the records use the <i>\'\\n\'</i> as the row delimiter and a comma (",") as the column delimiter: </p> <p> <code>"name1", "address1"</code> </p> <p> <code>"name2", "address2"</code> </p>',
  })

export type CSVMappingParameters = z.infer<typeof CSVMappingParametersSchema>

export const MappingParametersSchema = z
  .object({
    JSONMappingParameters: z
      .intersection(
        JSONMappingParametersSchema,
        z
          .any()
          .meta({
            description:
              'Provides additional mapping information when JSON is the record format on the streaming source.',
          }),
      )
      .exactOptional(),
    CSVMappingParameters: z
      .intersection(
        CSVMappingParametersSchema,
        z
          .any()
          .meta({
            description:
              'Provides additional mapping information when the record format uses delimiters (for example, CSV).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'When configuring application input at the time of creating or updating an application, provides additional mapping information specific to the record format (such as JSON, CSV, or record fields delimited by some delimiter) on the streaming source.',
  })

export type MappingParameters = z.infer<typeof MappingParametersSchema>

export const RecordFormatSchema = z
  .object({
    RecordFormatType: z.intersection(
      RecordFormatTypeSchema,
      z.any().meta({ description: 'The type of record format.' }),
    ),
    MappingParameters: z
      .intersection(
        MappingParametersSchema,
        z
          .any()
          .meta({
            description:
              'When configuring application input at the time of creating or updating an application, provides additional mapping information specific to the record format (such as JSON, CSV, or record fields delimited by some delimiter) on the streaming source.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Describes the record format and relevant mapping information that should be applied to schematize the records on the stream. ',
  })

export type RecordFormat = z.infer<typeof RecordFormatSchema>

export const RecordEncodingSchema = z.string().regex(/UTF-8/)

export type RecordEncoding = z.infer<typeof RecordEncodingSchema>

export const RecordColumnNameSchema = z.string()

export type RecordColumnName = z.infer<typeof RecordColumnNameSchema>

export const RecordColumnMappingSchema = z.string()

export type RecordColumnMapping = z.infer<typeof RecordColumnMappingSchema>

export const RecordColumnSqlTypeSchema = z.string().min(1)

export type RecordColumnSqlType = z.infer<typeof RecordColumnSqlTypeSchema>

export const RecordColumnSchema = z
  .object({
    Name: z.intersection(
      RecordColumnNameSchema,
      z
        .any()
        .meta({
          description:
            'Name of the column created in the in-application input stream or reference table.',
        }),
    ),
    Mapping: z
      .intersection(
        RecordColumnMappingSchema,
        z
          .any()
          .meta({
            description:
              'Reference to the data element in the streaming input or the reference data source. This element is required if the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_RecordFormat.html#analytics-Type-RecordFormat-RecordFormatTypel">RecordFormatType</a> is <code>JSON</code>.',
          }),
      )
      .exactOptional(),
    SqlType: z.intersection(
      RecordColumnSqlTypeSchema,
      z
        .any()
        .meta({
          description:
            'Type of column created in the in-application input stream or reference table.',
        }),
    ),
  })
  .meta({
    description:
      '<p>Describes the mapping of each data element in the streaming source to the corresponding column in the in-application stream.</p> <p>Also used to describe the format of the reference data source.</p>',
  })

export type RecordColumn = z.infer<typeof RecordColumnSchema>

export const RecordColumnsSchema = z.array(RecordColumnSchema).min(1).max(1000)

export type RecordColumns = z.infer<typeof RecordColumnsSchema>

export const SourceSchemaSchema = z
  .object({
    RecordFormat: z.intersection(
      RecordFormatSchema,
      z.any().meta({ description: 'Specifies the format of the records on the streaming source.' }),
    ),
    RecordEncoding: z
      .intersection(
        RecordEncodingSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the encoding of the records in the streaming source. For example, UTF-8.',
          }),
      )
      .exactOptional(),
    RecordColumns: z.intersection(
      RecordColumnsSchema,
      z.any().meta({ description: 'A list of <code>RecordColumn</code> objects.' }),
    ),
  })
  .meta({
    description:
      'Describes the format of the data in the streaming source, and how each data element maps to corresponding columns created in the in-application stream.',
  })

export type SourceSchema = z.infer<typeof SourceSchemaSchema>

export const InputSchema = z
  .object({
    NamePrefix: z.intersection(
      InAppStreamNameSchema,
      z
        .any()
        .meta({
          description:
            'Name prefix to use when creating an in-application stream. Suppose that you specify a prefix "MyInApplicationStream." Amazon Kinesis Analytics then creates one or more (as per the <code>InputParallelism</code> count you specified) in-application streams with names "MyInApplicationStream_001," "MyInApplicationStream_002," and so on. ',
        }),
    ),
    InputProcessingConfiguration: z
      .intersection(
        InputProcessingConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputProcessingConfiguration.html">InputProcessingConfiguration</a> for the input. An input processor transforms records as they are received from the stream, before the application\'s SQL code executes. Currently, the only input processing configuration available is <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputLambdaProcessor.html">InputLambdaProcessor</a>.',
          }),
      )
      .exactOptional(),
    KinesisStreamsInput: z
      .intersection(
        KinesisStreamsInputSchema,
        z
          .any()
          .meta({
            description:
              "<p>If the streaming source is an Amazon Kinesis stream, identifies the stream's Amazon Resource Name (ARN) and an IAM role that enables Amazon Kinesis Analytics to access the stream on your behalf.</p> <p>Note: Either <code>KinesisStreamsInput</code> or <code>KinesisFirehoseInput</code> is required.</p>",
          }),
      )
      .exactOptional(),
    KinesisFirehoseInput: z
      .intersection(
        KinesisFirehoseInputSchema,
        z
          .any()
          .meta({
            description:
              "<p>If the streaming source is an Amazon Kinesis Firehose delivery stream, identifies the delivery stream's ARN and an IAM role that enables Amazon Kinesis Analytics to access the stream on your behalf.</p> <p>Note: Either <code>KinesisStreamsInput</code> or <code>KinesisFirehoseInput</code> is required.</p>",
          }),
      )
      .exactOptional(),
    InputParallelism: z
      .intersection(
        InputParallelismSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes the number of in-application streams to create. </p> <p>Data from your source is routed to these in-application input streams.</p> <p> (see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-input.html">Configuring Application Input</a>.</p>',
          }),
      )
      .exactOptional(),
    InputSchema: z.intersection(
      SourceSchemaSchema,
      z
        .any()
        .meta({
          description:
            '<p>Describes the format of the data in the streaming source, and how each data element maps to corresponding columns in the in-application stream that is being created.</p> <p>Also used to describe the format of the reference data source.</p>',
        }),
    ),
  })
  .meta({
    description:
      'When you configure the application input, you specify the streaming source, the in-application stream name that is created, and the mapping between the two. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-input.html">Configuring Application Input</a>. ',
  })

export type Input = z.infer<typeof InputSchema>

export const AddApplicationInputRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({
          description:
            'Name of your existing Amazon Kinesis Analytics application to which you want to add the streaming source.',
        }),
    ),
    CurrentApplicationVersionId: z.intersection(
      ApplicationVersionIdSchema,
      z
        .any()
        .meta({
          description:
            'Current version of your Amazon Kinesis Analytics application. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to find the current application version.',
        }),
    ),
    Input: z.intersection(
      InputSchema,
      z
        .any()
        .meta({
          description:
            'The <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_Input.html">Input</a> to add.',
        }),
    ),
  })
  .meta({ description: '<p/>' })

export type AddApplicationInputRequest = z.infer<typeof AddApplicationInputRequestSchema>

export const CodeValidationExceptionSchema = z.any()

export type CodeValidationException = z.infer<typeof CodeValidationExceptionSchema>

export const AddApplicationInputProcessingConfigurationResponseSchema = z.object({})

export type AddApplicationInputProcessingConfigurationResponse = z.infer<
  typeof AddApplicationInputProcessingConfigurationResponseSchema
>

export const IdSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.-]+/)
  .min(1)
  .max(50)

export type Id = z.infer<typeof IdSchema>

export const AddApplicationInputProcessingConfigurationRequestSchema = z.object({
  ApplicationName: z.intersection(
    ApplicationNameSchema,
    z
      .any()
      .meta({
        description:
          'Name of the application to which you want to add the input processing configuration.',
      }),
  ),
  CurrentApplicationVersionId: z.intersection(
    ApplicationVersionIdSchema,
    z
      .any()
      .meta({
        description:
          'Version of the application to which you want to add the input processing configuration. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned.',
      }),
  ),
  InputId: z.intersection(
    IdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the input configuration to add the input processing configuration to. You can get a list of the input IDs for an application using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation.',
      }),
  ),
  InputProcessingConfiguration: z.intersection(
    InputProcessingConfigurationSchema,
    z
      .any()
      .meta({
        description:
          'The <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputProcessingConfiguration.html">InputProcessingConfiguration</a> to add to the application.',
      }),
  ),
})

export type AddApplicationInputProcessingConfigurationRequest = z.infer<
  typeof AddApplicationInputProcessingConfigurationRequestSchema
>

export const AddApplicationOutputResponseSchema = z.object({}).meta({ description: '<p/>' })

export type AddApplicationOutputResponse = z.infer<typeof AddApplicationOutputResponseSchema>

export const KinesisStreamsOutputSchema = z
  .object({
    ResourceARN: z.intersection(
      ResourceARNSchema,
      z.any().meta({ description: 'ARN of the destination Amazon Kinesis stream to write to.' }),
    ),
    RoleARN: z.intersection(
      RoleARNSchema,
      z
        .any()
        .meta({
          description:
            'ARN of the IAM role that Amazon Kinesis Analytics can assume to write to the destination stream on your behalf. You need to grant the necessary permissions to this role.',
        }),
    ),
  })
  .meta({
    description:
      'When configuring application output, identifies an Amazon Kinesis stream as the destination. You provide the stream Amazon Resource Name (ARN) and also an IAM role ARN that Amazon Kinesis Analytics can use to write to the stream on your behalf.',
  })

export type KinesisStreamsOutput = z.infer<typeof KinesisStreamsOutputSchema>

export const KinesisFirehoseOutputSchema = z
  .object({
    ResourceARN: z.intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description:
            'ARN of the destination Amazon Kinesis Firehose delivery stream to write to.',
        }),
    ),
    RoleARN: z.intersection(
      RoleARNSchema,
      z
        .any()
        .meta({
          description:
            'ARN of the IAM role that Amazon Kinesis Analytics can assume to write to the destination stream on your behalf. You need to grant the necessary permissions to this role.',
        }),
    ),
  })
  .meta({
    description:
      'When configuring application output, identifies an Amazon Kinesis Firehose delivery stream as the destination. You provide the stream Amazon Resource Name (ARN) and an IAM role that enables Amazon Kinesis Analytics to write to the stream on your behalf.',
  })

export type KinesisFirehoseOutput = z.infer<typeof KinesisFirehoseOutputSchema>

export const LambdaOutputSchema = z
  .object({
    ResourceARN: z.intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description:
            '<p>Amazon Resource Name (ARN) of the destination Lambda function to write to.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: AWS Lambda</a> </p> </note>',
        }),
    ),
    RoleARN: z.intersection(
      RoleARNSchema,
      z
        .any()
        .meta({
          description:
            'ARN of the IAM role that Amazon Kinesis Analytics can assume to write to the destination function on your behalf. You need to grant the necessary permissions to this role. ',
        }),
    ),
  })
  .meta({
    description:
      'When configuring application output, identifies an AWS Lambda function as the destination. You provide the function Amazon Resource Name (ARN) and also an IAM role ARN that Amazon Kinesis Analytics can use to write to the function on your behalf. ',
  })

export type LambdaOutput = z.infer<typeof LambdaOutputSchema>

export const DestinationSchemaSchema = z
  .object({
    RecordFormatType: z.intersection(
      RecordFormatTypeSchema,
      z.any().meta({ description: 'Specifies the format of the records on the output stream.' }),
    ),
  })
  .meta({
    description:
      'Describes the data format when records are written to the destination. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-output.html">Configuring Application Output</a>. ',
  })

export type DestinationSchema = z.infer<typeof DestinationSchemaSchema>

export const OutputSchema = z
  .object({
    Name: z.intersection(
      InAppStreamNameSchema,
      z.any().meta({ description: 'Name of the in-application stream.' }),
    ),
    KinesisStreamsOutput: z
      .intersection(
        KinesisStreamsOutputSchema,
        z.any().meta({ description: 'Identifies an Amazon Kinesis stream as the destination.' }),
      )
      .exactOptional(),
    KinesisFirehoseOutput: z
      .intersection(
        KinesisFirehoseOutputSchema,
        z
          .any()
          .meta({
            description:
              'Identifies an Amazon Kinesis Firehose delivery stream as the destination.',
          }),
      )
      .exactOptional(),
    LambdaOutput: z
      .intersection(
        LambdaOutputSchema,
        z.any().meta({ description: 'Identifies an AWS Lambda function as the destination.' }),
      )
      .exactOptional(),
    DestinationSchema: z.intersection(
      DestinationSchemaSchema,
      z
        .any()
        .meta({
          description:
            'Describes the data format when records are written to the destination. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-output.html">Configuring Application Output</a>.',
        }),
    ),
  })
  .meta({
    description:
      '<p> Describes application output configuration in which you identify an in-application stream and a destination where you want the in-application stream data to be written. The destination can be an Amazon Kinesis stream or an Amazon Kinesis Firehose delivery stream. </p> <p/> <p>For limits on how many destinations an application can write and other limitations, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/limits.html">Limits</a>. </p>',
  })

export type Output = z.infer<typeof OutputSchema>

export const AddApplicationOutputRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({
          description: 'Name of the application to which you want to add the output configuration.',
        }),
    ),
    CurrentApplicationVersionId: z.intersection(
      ApplicationVersionIdSchema,
      z
        .any()
        .meta({
          description:
            'Version of the application to which you want to add the output configuration. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned. ',
        }),
    ),
    Output: z.intersection(
      OutputSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects, each describing one output configuration. In the output configuration, you specify the name of an in-application stream, a destination (that is, an Amazon Kinesis stream, an Amazon Kinesis Firehose delivery stream, or an AWS Lambda function), and record the formation to use when writing to the destination.',
        }),
    ),
  })
  .meta({ description: '<p/>' })

export type AddApplicationOutputRequest = z.infer<typeof AddApplicationOutputRequestSchema>

export const AddApplicationReferenceDataSourceResponseSchema = z
  .object({})
  .meta({ description: '<p/>' })

export type AddApplicationReferenceDataSourceResponse = z.infer<
  typeof AddApplicationReferenceDataSourceResponseSchema
>

export const InAppTableNameSchema = z.string().min(1).max(32)

export type InAppTableName = z.infer<typeof InAppTableNameSchema>

export const BucketARNSchema = z
  .string()
  .regex(/arn:.*/)
  .min(1)
  .max(2048)

export type BucketARN = z.infer<typeof BucketARNSchema>

export const FileKeySchema = z.string().min(1).max(1024)

export type FileKey = z.infer<typeof FileKeySchema>

export const S3ReferenceDataSourceSchema = z
  .object({
    BucketARN: z.intersection(
      BucketARNSchema,
      z.any().meta({ description: 'Amazon Resource Name (ARN) of the S3 bucket.' }),
    ),
    FileKey: z.intersection(
      FileKeySchema,
      z.any().meta({ description: 'Object key name containing reference data.' }),
    ),
    ReferenceRoleARN: z.intersection(
      RoleARNSchema,
      z
        .any()
        .meta({
          description:
            'ARN of the IAM role that the service can assume to read data on your behalf. This role must have permission for the <code>s3:GetObject</code> action on the object and trust policy that allows Amazon Kinesis Analytics service principal to assume this role.',
        }),
    ),
  })
  .meta({
    description:
      '<p>Identifies the S3 bucket and object that contains the reference data. Also identifies the IAM role Amazon Kinesis Analytics can assume to read this object on your behalf.</p> <p>An Amazon Kinesis Analytics application loads reference data only once. If the data changes, you call the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_UpdateApplication.html">UpdateApplication</a> operation to trigger reloading of data into your application.</p>',
  })

export type S3ReferenceDataSource = z.infer<typeof S3ReferenceDataSourceSchema>

export const ReferenceDataSourceSchema = z
  .object({
    TableName: z.intersection(
      InAppTableNameSchema,
      z.any().meta({ description: 'Name of the in-application table to create.' }),
    ),
    S3ReferenceDataSource: z
      .intersection(
        S3ReferenceDataSourceSchema,
        z
          .any()
          .meta({
            description:
              'Identifies the S3 bucket and object that contains the reference data. Also identifies the IAM role Amazon Kinesis Analytics can assume to read this object on your behalf. An Amazon Kinesis Analytics application loads reference data only once. If the data changes, you call the <code>UpdateApplication</code> operation to trigger reloading of data into your application. ',
          }),
      )
      .exactOptional(),
    ReferenceSchema: z.intersection(
      SourceSchemaSchema,
      z
        .any()
        .meta({
          description:
            'Describes the format of the data in the streaming source, and how each data element maps to corresponding columns created in the in-application stream.',
        }),
    ),
  })
  .meta({
    description:
      'Describes the reference data source by providing the source information (S3 bucket name and object key name), the resulting in-application table name that is created, and the necessary schema to map the data elements in the Amazon S3 object to the in-application table.',
  })

export type ReferenceDataSource = z.infer<typeof ReferenceDataSourceSchema>

export const AddApplicationReferenceDataSourceRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z.any().meta({ description: 'Name of an existing application.' }),
    ),
    CurrentApplicationVersionId: z.intersection(
      ApplicationVersionIdSchema,
      z
        .any()
        .meta({
          description:
            'Version of the application for which you are adding the reference data source. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned.',
        }),
    ),
    ReferenceDataSource: z.intersection(
      ReferenceDataSourceSchema,
      z
        .any()
        .meta({
          description:
            'The reference data source can be an object in your Amazon S3 bucket. Amazon Kinesis Analytics reads the object and copies the data into the in-application table that is created. You provide an S3 bucket, object key name, and the resulting in-application table that is created. You must also provide an IAM role with the necessary permissions that Amazon Kinesis Analytics can assume to read the object from your S3 bucket on your behalf.',
        }),
    ),
  })
  .meta({ description: '<p/>' })

export type AddApplicationReferenceDataSourceRequest = z.infer<
  typeof AddApplicationReferenceDataSourceRequestSchema
>

export const ApplicationStatusSchema = z.enum([
  'DELETING',
  'STARTING',
  'STOPPING',
  'READY',
  'RUNNING',
  'UPDATING',
])

export type ApplicationStatus = z.infer<typeof ApplicationStatusSchema>

export const ApplicationSummarySchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z.any().meta({ description: 'Name of the application.' }),
    ),
    ApplicationARN: z.intersection(
      ResourceARNSchema,
      z.any().meta({ description: 'ARN of the application.' }),
    ),
    ApplicationStatus: z.intersection(
      ApplicationStatusSchema,
      z.any().meta({ description: 'Status of the application.' }),
    ),
  })
  .meta({
    description:
      '<note> <p>This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see <a href="/kinesisanalytics/latest/apiv2/Welcome.html">Amazon Kinesis Data Analytics API V2 Documentation</a>.</p> </note> <p>Provides application summary information, including the application Amazon Resource Name (ARN), name, and status.</p>',
  })

export type ApplicationSummary = z.infer<typeof ApplicationSummarySchema>

export const CreateApplicationResponseSchema = z
  .object({
    ApplicationSummary: z.intersection(
      ApplicationSummarySchema,
      z
        .any()
        .meta({
          description:
            'In response to your <code>CreateApplication</code> request, Amazon Kinesis Analytics returns a response with a summary of the application it created, including the application Amazon Resource Name (ARN), name, and status.',
        }),
    ),
  })
  .meta({ description: 'TBD' })

export type CreateApplicationResponse = z.infer<typeof CreateApplicationResponseSchema>

export const ApplicationDescriptionSchema = z.string().min(0).max(1024)

export type ApplicationDescription = z.infer<typeof ApplicationDescriptionSchema>

export const InputsSchema = z.array(InputSchema)

export type Inputs = z.infer<typeof InputsSchema>

export const OutputsSchema = z.array(OutputSchema)

export type Outputs = z.infer<typeof OutputsSchema>

export const CloudWatchLoggingOptionsSchema = z.array(CloudWatchLoggingOptionSchema)

export type CloudWatchLoggingOptions = z.infer<typeof CloudWatchLoggingOptionsSchema>

export const ApplicationCodeSchema = z.string().min(0).max(102400)

export type ApplicationCode = z.infer<typeof ApplicationCodeSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z.any().meta({ description: 'The key of the key-value tag.' }),
    ),
    Value: z
      .intersection(
        TagValueSchema,
        z.any().meta({ description: 'The value of the key-value tag. The value is optional.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A key-value pair (the value is optional) that you can define and assign to AWS resources. If you specify a tag that already exists, the tag value is replaced with the value that you specify in the request. Note that the maximum number of application tags includes system tags. The maximum number of user-defined application tags is 50. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-tagging.html">Using Tagging</a>.',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagsSchema = z.array(TagSchema).min(1).max(200)

export type Tags = z.infer<typeof TagsSchema>

export const CreateApplicationRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({
          description:
            'Name of your Amazon Kinesis Analytics application (for example, <code>sample-app</code>).',
        }),
    ),
    ApplicationDescription: z
      .intersection(
        ApplicationDescriptionSchema,
        z.any().meta({ description: 'Summary description of the application.' }),
      )
      .exactOptional(),
    Inputs: z
      .intersection(
        InputsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Use this parameter to configure the application input.</p> <p>You can configure your application to receive input from a single streaming source. In this configuration, you map this streaming source to an in-application stream that is created. Your application code can then query the in-application stream like a table (you can think of it as a constantly updating table).</p> <p>For the streaming source, you provide its Amazon Resource Name (ARN) and format of data on the stream (for example, JSON, CSV, etc.). You also must provide an IAM role that Amazon Kinesis Analytics can assume to read this stream on your behalf.</p> <p>To create the in-application stream, you need to specify a schema to transform your data into a schematized version used in SQL. In the schema, you provide the necessary mapping of the data elements in the streaming source to record columns in the in-app stream.</p>',
          }),
      )
      .exactOptional(),
    Outputs: z
      .intersection(
        OutputsSchema,
        z
          .any()
          .meta({
            description:
              '<p>You can configure application output to write data from any of the in-application streams to up to three destinations.</p> <p>These destinations can be Amazon Kinesis streams, Amazon Kinesis Firehose delivery streams, AWS Lambda destinations, or any combination of the three.</p> <p>In the configuration, you specify the in-application stream name, the destination stream or Lambda function Amazon Resource Name (ARN), and the format to use when writing data. You must also provide an IAM role that Amazon Kinesis Analytics can assume to write to the destination stream or Lambda function on your behalf.</p> <p>In the output configuration, you also provide the output stream or Lambda function ARN. For stream destinations, you provide the format of data in the stream (for example, JSON, CSV). You also must provide an IAM role that Amazon Kinesis Analytics can assume to write to the stream or Lambda function on your behalf.</p>',
          }),
      )
      .exactOptional(),
    CloudWatchLoggingOptions: z
      .intersection(
        CloudWatchLoggingOptionsSchema,
        z
          .any()
          .meta({
            description:
              'Use this parameter to configure a CloudWatch log stream to monitor application configuration errors. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/cloudwatch-logs.html">Working with Amazon CloudWatch Logs</a>.',
          }),
      )
      .exactOptional(),
    ApplicationCode: z
      .intersection(
        ApplicationCodeSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more SQL statements that read input data, transform it, and generate output. For example, you can write a SQL statement that reads data from one in-application stream, generates a running average of the number of advertisement clicks by vendor, and insert resulting rows in another in-application stream using pumps. For more information about the typical pattern, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-app-code.html">Application Code</a>. </p> <p>You can provide such series of SQL statements, where output of one statement can be used as the input for the next statement. You store intermediate results by creating in-application streams and pumps.</p> <p>Note that the application code must create the streams with names specified in the <code>Outputs</code>. For example, if your <code>Outputs</code> defines output streams named <code>ExampleOutputStream1</code> and <code>ExampleOutputStream2</code>, then your application code must create these streams. </p>',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'A list of one or more tags to assign to the application. A tag is a key-value pair that identifies an application. Note that the maximum number of application tags includes system tags. The maximum number of user-defined application tags is 50. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-tagging.html">Using Tagging</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'TBD' })

export type CreateApplicationRequest = z.infer<typeof CreateApplicationRequestSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const TooManyTagsExceptionSchema = z.any()

export type TooManyTagsException = z.infer<typeof TooManyTagsExceptionSchema>

export const DeleteApplicationResponseSchema = z.object({}).meta({ description: '<p/>' })

export type DeleteApplicationResponse = z.infer<typeof DeleteApplicationResponseSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const DeleteApplicationRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z.any().meta({ description: 'Name of the Amazon Kinesis Analytics application to delete.' }),
    ),
    CreateTimestamp: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            ' You can use the <code>DescribeApplication</code> operation to get this value. ',
        }),
    ),
  })
  .meta({ description: '<p/>' })

export type DeleteApplicationRequest = z.infer<typeof DeleteApplicationRequestSchema>

export const DeleteApplicationCloudWatchLoggingOptionResponseSchema = z.object({})

export type DeleteApplicationCloudWatchLoggingOptionResponse = z.infer<
  typeof DeleteApplicationCloudWatchLoggingOptionResponseSchema
>

export const DeleteApplicationCloudWatchLoggingOptionRequestSchema = z.object({
  ApplicationName: z.intersection(
    ApplicationNameSchema,
    z.any().meta({ description: 'The Kinesis Analytics application name.' }),
  ),
  CurrentApplicationVersionId: z.intersection(
    ApplicationVersionIdSchema,
    z.any().meta({ description: 'The version ID of the Kinesis Analytics application.' }),
  ),
  CloudWatchLoggingOptionId: z.intersection(
    IdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>CloudWatchLoggingOptionId</code> of the CloudWatch logging option to delete. You can get the <code>CloudWatchLoggingOptionId</code> by using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation. ',
      }),
  ),
})

export type DeleteApplicationCloudWatchLoggingOptionRequest = z.infer<
  typeof DeleteApplicationCloudWatchLoggingOptionRequestSchema
>

export const DeleteApplicationInputProcessingConfigurationResponseSchema = z.object({})

export type DeleteApplicationInputProcessingConfigurationResponse = z.infer<
  typeof DeleteApplicationInputProcessingConfigurationResponseSchema
>

export const DeleteApplicationInputProcessingConfigurationRequestSchema = z.object({
  ApplicationName: z.intersection(
    ApplicationNameSchema,
    z.any().meta({ description: 'The Kinesis Analytics application name.' }),
  ),
  CurrentApplicationVersionId: z.intersection(
    ApplicationVersionIdSchema,
    z.any().meta({ description: 'The version ID of the Kinesis Analytics application.' }),
  ),
  InputId: z.intersection(
    IdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the input configuration from which to delete the input processing configuration. You can get a list of the input IDs for an application by using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation.',
      }),
  ),
})

export type DeleteApplicationInputProcessingConfigurationRequest = z.infer<
  typeof DeleteApplicationInputProcessingConfigurationRequestSchema
>

export const DeleteApplicationOutputResponseSchema = z.object({}).meta({ description: '<p/>' })

export type DeleteApplicationOutputResponse = z.infer<typeof DeleteApplicationOutputResponseSchema>

export const DeleteApplicationOutputRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z.any().meta({ description: 'Amazon Kinesis Analytics application name.' }),
    ),
    CurrentApplicationVersionId: z.intersection(
      ApplicationVersionIdSchema,
      z
        .any()
        .meta({
          description:
            'Amazon Kinesis Analytics application version. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned. ',
        }),
    ),
    OutputId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the configuration to delete. Each output configuration that is added to the application, either when the application is created or later using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_AddApplicationOutput.html">AddApplicationOutput</a> operation, has a unique ID. You need to provide the ID to uniquely identify the output configuration that you want to delete from the application configuration. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get the specific <code>OutputId</code>. ',
        }),
    ),
  })
  .meta({ description: '<p/>' })

export type DeleteApplicationOutputRequest = z.infer<typeof DeleteApplicationOutputRequestSchema>

export const DeleteApplicationReferenceDataSourceResponseSchema = z.object({})

export type DeleteApplicationReferenceDataSourceResponse = z.infer<
  typeof DeleteApplicationReferenceDataSourceResponseSchema
>

export const DeleteApplicationReferenceDataSourceRequestSchema = z.object({
  ApplicationName: z.intersection(
    ApplicationNameSchema,
    z.any().meta({ description: 'Name of an existing application.' }),
  ),
  CurrentApplicationVersionId: z.intersection(
    ApplicationVersionIdSchema,
    z
      .any()
      .meta({
        description:
          'Version of the application. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned.',
      }),
  ),
  ReferenceId: z.intersection(
    IdSchema,
    z
      .any()
      .meta({
        description:
          'ID of the reference data source. When you add a reference data source to your application using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_AddApplicationReferenceDataSource.html">AddApplicationReferenceDataSource</a>, Amazon Kinesis Analytics assigns an ID. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get the reference ID. ',
      }),
  ),
})

export type DeleteApplicationReferenceDataSourceRequest = z.infer<
  typeof DeleteApplicationReferenceDataSourceRequestSchema
>

export const InAppStreamNamesSchema = z.array(InAppStreamNameSchema)

export type InAppStreamNames = z.infer<typeof InAppStreamNamesSchema>

export const InputLambdaProcessorDescriptionSchema = z
  .object({
    ResourceARN: z
      .intersection(
        ResourceARNSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a> function that is used to preprocess the records in the stream.',
          }),
      )
      .exactOptional(),
    RoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description: 'The ARN of the IAM role that is used to access the AWS Lambda function.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains the Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a> function that is used to preprocess records in the stream, and the ARN of the IAM role that is used to access the AWS Lambda expression.',
  })

export type InputLambdaProcessorDescription = z.infer<typeof InputLambdaProcessorDescriptionSchema>

export const InputProcessingConfigurationDescriptionSchema = z
  .object({
    InputLambdaProcessorDescription: z
      .intersection(
        InputLambdaProcessorDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'Provides configuration information about the associated <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputLambdaProcessorDescription.html">InputLambdaProcessorDescription</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides configuration information about an input processor. Currently, the only input processor available is <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a>.',
  })

export type InputProcessingConfigurationDescription = z.infer<
  typeof InputProcessingConfigurationDescriptionSchema
>

export const KinesisStreamsInputDescriptionSchema = z
  .object({
    ResourceARN: z
      .intersection(
        ResourceARNSchema,
        z.any().meta({ description: 'Amazon Resource Name (ARN) of the Amazon Kinesis stream.' }),
      )
      .exactOptional(),
    RoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Describes the Amazon Kinesis stream that is configured as the streaming source in the application input configuration. ',
  })

export type KinesisStreamsInputDescription = z.infer<typeof KinesisStreamsInputDescriptionSchema>

export const KinesisFirehoseInputDescriptionSchema = z
  .object({
    ResourceARN: z
      .intersection(
        ResourceARNSchema,
        z
          .any()
          .meta({
            description:
              'Amazon Resource Name (ARN) of the Amazon Kinesis Firehose delivery stream.',
          }),
      )
      .exactOptional(),
    RoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              'ARN of the IAM role that Amazon Kinesis Analytics assumes to access the stream.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Describes the Amazon Kinesis Firehose delivery stream that is configured as the streaming source in the application input configuration. ',
  })

export type KinesisFirehoseInputDescription = z.infer<typeof KinesisFirehoseInputDescriptionSchema>

export const InputStartingPositionSchema = z.enum(['NOW', 'TRIM_HORIZON', 'LAST_STOPPED_POINT'])

export type InputStartingPosition = z.infer<typeof InputStartingPositionSchema>

export const InputStartingPositionConfigurationSchema = z
  .object({
    InputStartingPosition: z
      .intersection(
        InputStartingPositionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The starting position on the stream.</p> <ul> <li> <p> <code>NOW</code> - Start reading just after the most recent record in the stream, start at the request time stamp that the customer issued.</p> </li> <li> <p> <code>TRIM_HORIZON</code> - Start reading at the last untrimmed record in the stream, which is the oldest record available in the stream. This option is not available for an Amazon Kinesis Firehose delivery stream.</p> </li> <li> <p> <code>LAST_STOPPED_POINT</code> - Resume reading from where the application last stopped reading.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes the point at which the application reads from the streaming source.',
  })

export type InputStartingPositionConfiguration = z.infer<
  typeof InputStartingPositionConfigurationSchema
>

export const InputDescriptionSchema = z
  .object({
    InputId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'Input ID associated with the application input. This is the ID that Amazon Kinesis Analytics assigns to each input configuration you add to your application. ',
          }),
      )
      .exactOptional(),
    NamePrefix: z
      .intersection(
        InAppStreamNameSchema,
        z.any().meta({ description: 'In-application name prefix.' }),
      )
      .exactOptional(),
    InAppStreamNames: z
      .intersection(
        InAppStreamNamesSchema,
        z
          .any()
          .meta({
            description:
              'Returns the in-application stream names that are mapped to the stream source.',
          }),
      )
      .exactOptional(),
    InputProcessingConfigurationDescription: z
      .intersection(
        InputProcessingConfigurationDescriptionSchema,
        z
          .any()
          .meta({
            description:
              "The description of the preprocessor that executes on records in this input before the application's code is run.",
          }),
      )
      .exactOptional(),
    KinesisStreamsInputDescription: z
      .intersection(
        KinesisStreamsInputDescriptionSchema,
        z
          .any()
          .meta({
            description:
              "If an Amazon Kinesis stream is configured as streaming source, provides Amazon Kinesis stream's Amazon Resource Name (ARN) and an IAM role that enables Amazon Kinesis Analytics to access the stream on your behalf.",
          }),
      )
      .exactOptional(),
    KinesisFirehoseInputDescription: z
      .intersection(
        KinesisFirehoseInputDescriptionSchema,
        z
          .any()
          .meta({
            description:
              "If an Amazon Kinesis Firehose delivery stream is configured as a streaming source, provides the delivery stream's ARN and an IAM role that enables Amazon Kinesis Analytics to access the stream on your behalf.",
          }),
      )
      .exactOptional(),
    InputSchema: z
      .intersection(
        SourceSchemaSchema,
        z
          .any()
          .meta({
            description:
              'Describes the format of the data in the streaming source, and how each data element maps to corresponding columns in the in-application stream that is being created. ',
          }),
      )
      .exactOptional(),
    InputParallelism: z
      .intersection(
        InputParallelismSchema,
        z
          .any()
          .meta({
            description:
              'Describes the configured parallelism (number of in-application streams mapped to the streaming source).',
          }),
      )
      .exactOptional(),
    InputStartingPositionConfiguration: z
      .intersection(
        InputStartingPositionConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Point at which the application is configured to read from the input stream.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the application input configuration. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-input.html">Configuring Application Input</a>. ',
  })

export type InputDescription = z.infer<typeof InputDescriptionSchema>

export const InputDescriptionsSchema = z.array(InputDescriptionSchema)

export type InputDescriptions = z.infer<typeof InputDescriptionsSchema>

export const KinesisStreamsOutputDescriptionSchema = z
  .object({
    ResourceARN: z
      .intersection(
        ResourceARNSchema,
        z.any().meta({ description: 'Amazon Resource Name (ARN) of the Amazon Kinesis stream.' }),
      )
      .exactOptional(),
    RoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' For an application output, describes the Amazon Kinesis stream configured as its destination. ',
  })

export type KinesisStreamsOutputDescription = z.infer<typeof KinesisStreamsOutputDescriptionSchema>

export const KinesisFirehoseOutputDescriptionSchema = z
  .object({
    ResourceARN: z
      .intersection(
        ResourceARNSchema,
        z
          .any()
          .meta({
            description:
              'Amazon Resource Name (ARN) of the Amazon Kinesis Firehose delivery stream.',
          }),
      )
      .exactOptional(),
    RoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' For an application output, describes the Amazon Kinesis Firehose delivery stream configured as its destination. ',
  })

export type KinesisFirehoseOutputDescription = z.infer<
  typeof KinesisFirehoseOutputDescriptionSchema
>

export const LambdaOutputDescriptionSchema = z
  .object({
    ResourceARN: z
      .intersection(
        ResourceARNSchema,
        z
          .any()
          .meta({ description: 'Amazon Resource Name (ARN) of the destination Lambda function.' }),
      )
      .exactOptional(),
    RoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              'ARN of the IAM role that Amazon Kinesis Analytics can assume to write to the destination function.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'For an application output, describes the AWS Lambda function configured as its destination. ',
  })

export type LambdaOutputDescription = z.infer<typeof LambdaOutputDescriptionSchema>

export const OutputDescriptionSchema = z
  .object({
    OutputId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'A unique identifier for the output configuration.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        InAppStreamNameSchema,
        z.any().meta({ description: 'Name of the in-application stream configured as output.' }),
      )
      .exactOptional(),
    KinesisStreamsOutputDescription: z
      .intersection(
        KinesisStreamsOutputDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'Describes Amazon Kinesis stream configured as the destination where output is written.',
          }),
      )
      .exactOptional(),
    KinesisFirehoseOutputDescription: z
      .intersection(
        KinesisFirehoseOutputDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'Describes the Amazon Kinesis Firehose delivery stream configured as the destination where output is written.',
          }),
      )
      .exactOptional(),
    LambdaOutputDescription: z
      .intersection(
        LambdaOutputDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'Describes the AWS Lambda function configured as the destination where output is written.',
          }),
      )
      .exactOptional(),
    DestinationSchema: z
      .intersection(
        DestinationSchemaSchema,
        z.any().meta({ description: 'Data format used for writing data to the destination.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the application output configuration, which includes the in-application stream name and the destination where the stream data is written. The destination can be an Amazon Kinesis stream or an Amazon Kinesis Firehose delivery stream. ',
  })

export type OutputDescription = z.infer<typeof OutputDescriptionSchema>

export const OutputDescriptionsSchema = z.array(OutputDescriptionSchema)

export type OutputDescriptions = z.infer<typeof OutputDescriptionsSchema>

export const S3ReferenceDataSourceDescriptionSchema = z
  .object({
    BucketARN: z.intersection(
      BucketARNSchema,
      z.any().meta({ description: 'Amazon Resource Name (ARN) of the S3 bucket.' }),
    ),
    FileKey: z.intersection(
      FileKeySchema,
      z.any().meta({ description: 'Amazon S3 object key name.' }),
    ),
    ReferenceRoleARN: z.intersection(
      RoleARNSchema,
      z
        .any()
        .meta({
          description:
            'ARN of the IAM role that Amazon Kinesis Analytics can assume to read the Amazon S3 object on your behalf to populate the in-application reference table.',
        }),
    ),
  })
  .meta({
    description: 'Provides the bucket name and object key name that stores the reference data.',
  })

export type S3ReferenceDataSourceDescription = z.infer<
  typeof S3ReferenceDataSourceDescriptionSchema
>

export const ReferenceDataSourceDescriptionSchema = z
  .object({
    ReferenceId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'ID of the reference data source. This is the ID that Amazon Kinesis Analytics assigns when you add the reference data source to your application using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_AddApplicationReferenceDataSource.html">AddApplicationReferenceDataSource</a> operation.',
        }),
    ),
    TableName: z.intersection(
      InAppTableNameSchema,
      z
        .any()
        .meta({
          description:
            'The in-application table name created by the specific reference data source configuration.',
        }),
    ),
    S3ReferenceDataSourceDescription: z.intersection(
      S3ReferenceDataSourceDescriptionSchema,
      z
        .any()
        .meta({
          description:
            'Provides the S3 bucket name, the object key name that contains the reference data. It also provides the Amazon Resource Name (ARN) of the IAM role that Amazon Kinesis Analytics can assume to read the Amazon S3 object and populate the in-application reference table.',
        }),
    ),
    ReferenceSchema: z
      .intersection(
        SourceSchemaSchema,
        z
          .any()
          .meta({
            description:
              'Describes the format of the data in the streaming source, and how each data element maps to corresponding columns created in the in-application stream.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the reference data source configured for an application.' })

export type ReferenceDataSourceDescription = z.infer<typeof ReferenceDataSourceDescriptionSchema>

export const ReferenceDataSourceDescriptionsSchema = z.array(ReferenceDataSourceDescriptionSchema)

export type ReferenceDataSourceDescriptions = z.infer<typeof ReferenceDataSourceDescriptionsSchema>

export const CloudWatchLoggingOptionDescriptionSchema = z
  .object({
    CloudWatchLoggingOptionId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'ID of the CloudWatch logging option description.' }),
      )
      .exactOptional(),
    LogStreamARN: z.intersection(
      LogStreamARNSchema,
      z.any().meta({ description: 'ARN of the CloudWatch log to receive application messages.' }),
    ),
    RoleARN: z.intersection(
      RoleARNSchema,
      z
        .any()
        .meta({
          description:
            'IAM ARN of the role to use to send application messages. Note: To write application messages to CloudWatch, the IAM role used must have the <code>PutLogEvents</code> policy action enabled.',
        }),
    ),
  })
  .meta({ description: 'Description of the CloudWatch logging option.' })

export type CloudWatchLoggingOptionDescription = z.infer<
  typeof CloudWatchLoggingOptionDescriptionSchema
>

export const CloudWatchLoggingOptionDescriptionsSchema = z.array(
  CloudWatchLoggingOptionDescriptionSchema,
)

export type CloudWatchLoggingOptionDescriptions = z.infer<
  typeof CloudWatchLoggingOptionDescriptionsSchema
>

export const ApplicationDetailSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z.any().meta({ description: 'Name of the application.' }),
    ),
    ApplicationDescription: z
      .intersection(
        ApplicationDescriptionSchema,
        z.any().meta({ description: 'Description of the application.' }),
      )
      .exactOptional(),
    ApplicationARN: z.intersection(
      ResourceARNSchema,
      z.any().meta({ description: 'ARN of the application.' }),
    ),
    ApplicationStatus: z.intersection(
      ApplicationStatusSchema,
      z.any().meta({ description: 'Status of the application.' }),
    ),
    CreateTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'Time stamp when the application version was created.' }),
      )
      .exactOptional(),
    LastUpdateTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'Time stamp when the application was last updated.' }),
      )
      .exactOptional(),
    InputDescriptions: z
      .intersection(
        InputDescriptionsSchema,
        z
          .any()
          .meta({
            description:
              'Describes the application input configuration. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-input.html">Configuring Application Input</a>. ',
          }),
      )
      .exactOptional(),
    OutputDescriptions: z
      .intersection(
        OutputDescriptionsSchema,
        z
          .any()
          .meta({
            description:
              'Describes the application output configuration. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-output.html">Configuring Application Output</a>. ',
          }),
      )
      .exactOptional(),
    ReferenceDataSourceDescriptions: z
      .intersection(
        ReferenceDataSourceDescriptionsSchema,
        z
          .any()
          .meta({
            description:
              'Describes reference data sources configured for the application. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-input.html">Configuring Application Input</a>. ',
          }),
      )
      .exactOptional(),
    CloudWatchLoggingOptionDescriptions: z
      .intersection(
        CloudWatchLoggingOptionDescriptionsSchema,
        z
          .any()
          .meta({
            description:
              'Describes the CloudWatch log streams that are configured to receive application messages. For more information about using CloudWatch log streams with Amazon Kinesis Analytics applications, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/cloudwatch-logs.html">Working with Amazon CloudWatch Logs</a>. ',
          }),
      )
      .exactOptional(),
    ApplicationCode: z
      .intersection(
        ApplicationCodeSchema,
        z
          .any()
          .meta({
            description:
              'Returns the application code that you provided to perform data analysis on any of the in-application streams in your application.',
          }),
      )
      .exactOptional(),
    ApplicationVersionId: z.intersection(
      ApplicationVersionIdSchema,
      z.any().meta({ description: 'Provides the current application version.' }),
    ),
  })
  .meta({
    description:
      '<note> <p>This documentation is for version 1 of the Amazon Kinesis Data Analytics API, which only supports SQL applications. Version 2 of the API supports SQL and Java applications. For more information about version 2, see <a href="/kinesisanalytics/latest/apiv2/Welcome.html">Amazon Kinesis Data Analytics API V2 Documentation</a>.</p> </note> <p>Provides a description of the application, including the application Amazon Resource Name (ARN), status, latest version, and input and output configuration.</p>',
  })

export type ApplicationDetail = z.infer<typeof ApplicationDetailSchema>

export const DescribeApplicationResponseSchema = z
  .object({
    ApplicationDetail: z.intersection(
      ApplicationDetailSchema,
      z
        .any()
        .meta({
          description:
            'Provides a description of the application, such as the application Amazon Resource Name (ARN), status, latest version, and input and output configuration details.',
        }),
    ),
  })
  .meta({ description: '<p/>' })

export type DescribeApplicationResponse = z.infer<typeof DescribeApplicationResponseSchema>

export const DescribeApplicationRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z.any().meta({ description: 'Name of the application.' }),
    ),
  })
  .meta({ description: '<p/>' })

export type DescribeApplicationRequest = z.infer<typeof DescribeApplicationRequestSchema>

export const ParsedInputRecordFieldSchema = z.string()

export type ParsedInputRecordField = z.infer<typeof ParsedInputRecordFieldSchema>

export const ParsedInputRecordSchema = z.array(ParsedInputRecordFieldSchema)

export type ParsedInputRecord = z.infer<typeof ParsedInputRecordSchema>

export const ParsedInputRecordsSchema = z.array(ParsedInputRecordSchema)

export type ParsedInputRecords = z.infer<typeof ParsedInputRecordsSchema>

export const ProcessedInputRecordSchema = z.string()

export type ProcessedInputRecord = z.infer<typeof ProcessedInputRecordSchema>

export const ProcessedInputRecordsSchema = z.array(ProcessedInputRecordSchema)

export type ProcessedInputRecords = z.infer<typeof ProcessedInputRecordsSchema>

export const RawInputRecordSchema = z.string()

export type RawInputRecord = z.infer<typeof RawInputRecordSchema>

export const RawInputRecordsSchema = z.array(RawInputRecordSchema)

export type RawInputRecords = z.infer<typeof RawInputRecordsSchema>

export const DiscoverInputSchemaResponseSchema = z
  .object({
    InputSchema: z
      .intersection(
        SourceSchemaSchema,
        z
          .any()
          .meta({
            description:
              'Schema inferred from the streaming source. It identifies the format of the data in the streaming source and how each data element maps to corresponding columns in the in-application stream that you can create.',
          }),
      )
      .exactOptional(),
    ParsedInputRecords: z
      .intersection(
        ParsedInputRecordsSchema,
        z
          .any()
          .meta({
            description:
              'An array of elements, where each element corresponds to a row in a stream record (a stream record can have more than one row).',
          }),
      )
      .exactOptional(),
    ProcessedInputRecords: z
      .intersection(
        ProcessedInputRecordsSchema,
        z
          .any()
          .meta({
            description:
              'Stream data that was modified by the processor specified in the <code>InputProcessingConfiguration</code> parameter.',
          }),
      )
      .exactOptional(),
    RawInputRecords: z
      .intersection(
        RawInputRecordsSchema,
        z.any().meta({ description: 'Raw stream data that was sampled to infer the schema.' }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type DiscoverInputSchemaResponse = z.infer<typeof DiscoverInputSchemaResponseSchema>

export const S3ConfigurationSchema = z
  .object({
    RoleARN: z.intersection(
      RoleARNSchema,
      z.any().meta({ description: 'IAM ARN of the role used to access the data.' }),
    ),
    BucketARN: z.intersection(
      BucketARNSchema,
      z.any().meta({ description: 'ARN of the S3 bucket that contains the data.' }),
    ),
    FileKey: z.intersection(
      FileKeySchema,
      z.any().meta({ description: 'The name of the object that contains the data.' }),
    ),
  })
  .meta({
    description:
      'Provides a description of an Amazon S3 data source, including the Amazon Resource Name (ARN) of the S3 bucket, the ARN of the IAM role that is used to access the bucket, and the name of the Amazon S3 object that contains the data.',
  })

export type S3Configuration = z.infer<typeof S3ConfigurationSchema>

export const DiscoverInputSchemaRequestSchema = z.object({
  ResourceARN: z
    .intersection(
      ResourceARNSchema,
      z.any().meta({ description: 'Amazon Resource Name (ARN) of the streaming source.' }),
    )
    .exactOptional(),
  RoleARN: z
    .intersection(
      RoleARNSchema,
      z
        .any()
        .meta({
          description:
            'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream on your behalf.',
        }),
    )
    .exactOptional(),
  InputStartingPositionConfiguration: z
    .intersection(
      InputStartingPositionConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Point at which you want Amazon Kinesis Analytics to start reading records from the specified streaming source discovery purposes.',
        }),
    )
    .exactOptional(),
  S3Configuration: z
    .intersection(
      S3ConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Specify this parameter to discover a schema from data in an Amazon S3 object.',
        }),
    )
    .exactOptional(),
  InputProcessingConfiguration: z
    .intersection(
      InputProcessingConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputProcessingConfiguration.html">InputProcessingConfiguration</a> to use to preprocess the records before discovering the schema of the records.',
        }),
    )
    .exactOptional(),
})

export type DiscoverInputSchemaRequest = z.infer<typeof DiscoverInputSchemaRequestSchema>

export const UnableToDetectSchemaExceptionSchema = z.any()

export type UnableToDetectSchemaException = z.infer<typeof UnableToDetectSchemaExceptionSchema>

export const ResourceProvisionedThroughputExceededExceptionSchema = z.any()

export type ResourceProvisionedThroughputExceededException = z.infer<
  typeof ResourceProvisionedThroughputExceededExceptionSchema
>

export const ServiceUnavailableExceptionSchema = z.any()

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const ApplicationSummariesSchema = z.array(ApplicationSummarySchema)

export type ApplicationSummaries = z.infer<typeof ApplicationSummariesSchema>

export const BooleanObjectSchema = z.boolean()

export type BooleanObject = z.infer<typeof BooleanObjectSchema>

export const ListApplicationsResponseSchema = z
  .object({
    ApplicationSummaries: z.intersection(
      ApplicationSummariesSchema,
      z.any().meta({ description: 'List of <code>ApplicationSummary</code> objects. ' }),
    ),
    HasMoreApplications: z.intersection(
      BooleanObjectSchema,
      z.any().meta({ description: 'Returns true if there are more applications to retrieve.' }),
    ),
  })
  .meta({ description: '<p/>' })

export type ListApplicationsResponse = z.infer<typeof ListApplicationsResponseSchema>

export const ListApplicationsInputLimitSchema = z.int().min(1).max(50)

export type ListApplicationsInputLimit = z.infer<typeof ListApplicationsInputLimitSchema>

export const ListApplicationsRequestSchema = z
  .object({
    Limit: z
      .intersection(
        ListApplicationsInputLimitSchema,
        z.any().meta({ description: 'Maximum number of applications to list.' }),
      )
      .exactOptional(),
    ExclusiveStartApplicationName: z
      .intersection(
        ApplicationNameSchema,
        z
          .any()
          .meta({
            description:
              "Name of the application to start the list with. When using pagination to retrieve the list, you don't need to specify this parameter in the first request. However, in subsequent requests, you add the last application name from the previous response to get the next page of applications.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: '<p/>' })

export type ListApplicationsRequest = z.infer<typeof ListApplicationsRequestSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      TagsSchema,
      z.any().meta({ description: 'The key-value tags assigned to the application.' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const KinesisAnalyticsARNSchema = z
  .string()
  .regex(
    /arn:aws:kinesisanalytics:[a-z]\{2\}-[a-z]\+-\d\{1\}\+:\d\{12\}\+:application\/[a-zA-Z0-9_.-]\{1,128\}/,
  )
  .min(1)
  .max(2048)

export type KinesisAnalyticsARN = z.infer<typeof KinesisAnalyticsARNSchema>

export const ListTagsForResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    KinesisAnalyticsARNSchema,
    z.any().meta({ description: 'The ARN of the application for which to retrieve tags.' }),
  ),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const StartApplicationResponseSchema = z.object({}).meta({ description: '<p/>' })

export type StartApplicationResponse = z.infer<typeof StartApplicationResponseSchema>

export const InputConfigurationSchema = z
  .object({
    Id: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'Input source ID. You can get this ID by calling the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation.',
        }),
    ),
    InputStartingPositionConfiguration: z.intersection(
      InputStartingPositionConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Point at which you want the application to start processing records from the streaming source.',
        }),
    ),
  })
  .meta({
    description:
      'When you start your application, you provide this configuration, which identifies the input source and the point in the input source at which you want the application to start processing records.',
  })

export type InputConfiguration = z.infer<typeof InputConfigurationSchema>

export const InputConfigurationsSchema = z.array(InputConfigurationSchema)

export type InputConfigurations = z.infer<typeof InputConfigurationsSchema>

export const StartApplicationRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z.any().meta({ description: 'Name of the application.' }),
    ),
    InputConfigurations: z.intersection(
      InputConfigurationsSchema,
      z
        .any()
        .meta({
          description:
            'Identifies the specific input, by ID, that the application starts consuming. Amazon Kinesis Analytics starts reading the streaming source associated with the input. You can also specify where in the streaming source you want Amazon Kinesis Analytics to start reading.',
        }),
    ),
  })
  .meta({ description: '<p/>' })

export type StartApplicationRequest = z.infer<typeof StartApplicationRequestSchema>

export const InvalidApplicationConfigurationExceptionSchema = z.any()

export type InvalidApplicationConfigurationException = z.infer<
  typeof InvalidApplicationConfigurationExceptionSchema
>

export const StopApplicationResponseSchema = z.object({}).meta({ description: '<p/>' })

export type StopApplicationResponse = z.infer<typeof StopApplicationResponseSchema>

export const StopApplicationRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z.any().meta({ description: 'Name of the running application to stop.' }),
    ),
  })
  .meta({ description: '<p/>' })

export type StopApplicationRequest = z.infer<typeof StopApplicationRequestSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    KinesisAnalyticsARNSchema,
    z.any().meta({ description: 'The ARN of the application to assign the tags.' }),
  ),
  Tags: z.intersection(
    TagsSchema,
    z.any().meta({ description: 'The key-value tags to assign to the application.' }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeysSchema = z.array(TagKeySchema).min(1).max(200)

export type TagKeys = z.infer<typeof TagKeysSchema>

export const UntagResourceRequestSchema = z.object({
  ResourceARN: z.intersection(
    KinesisAnalyticsARNSchema,
    z
      .any()
      .meta({
        description: 'The ARN of the Kinesis Analytics application from which to remove the tags.',
      }),
  ),
  TagKeys: z.intersection(
    TagKeysSchema,
    z
      .any()
      .meta({ description: 'A list of keys of tags to remove from the specified application.' }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateApplicationResponseSchema = z.object({})

export type UpdateApplicationResponse = z.infer<typeof UpdateApplicationResponseSchema>

export const InputLambdaProcessorUpdateSchema = z
  .object({
    ResourceARNUpdate: z
      .intersection(
        ResourceARNSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the new <a href="https://docs.aws.amazon.com/lambda/">AWS Lambda</a> function that is used to preprocess the records in the stream.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: AWS Lambda</a> </p> </note>',
          }),
      )
      .exactOptional(),
    RoleARNUpdate: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the new IAM role that is used to access the AWS Lambda function.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an update to the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputLambdaProcessor.html">InputLambdaProcessor</a> that is used to preprocess the records in the stream.',
  })

export type InputLambdaProcessorUpdate = z.infer<typeof InputLambdaProcessorUpdateSchema>

export const InputProcessingConfigurationUpdateSchema = z
  .object({
    InputLambdaProcessorUpdate: z.intersection(
      InputLambdaProcessorUpdateSchema,
      z
        .any()
        .meta({
          description:
            'Provides update information for an <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputLambdaProcessor.html">InputLambdaProcessor</a>.',
        }),
    ),
  })
  .meta({
    description:
      'Describes updates to an <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_InputProcessingConfiguration.html">InputProcessingConfiguration</a>. ',
  })

export type InputProcessingConfigurationUpdate = z.infer<
  typeof InputProcessingConfigurationUpdateSchema
>

export const KinesisStreamsInputUpdateSchema = z
  .object({
    ResourceARNUpdate: z
      .intersection(
        ResourceARNSchema,
        z
          .any()
          .meta({
            description: 'Amazon Resource Name (ARN) of the input Amazon Kinesis stream to read.',
          }),
      )
      .exactOptional(),
    RoleARNUpdate: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream on your behalf. You need to grant the necessary permissions to this role.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'When updating application input configuration, provides information about an Amazon Kinesis stream as the streaming source.',
  })

export type KinesisStreamsInputUpdate = z.infer<typeof KinesisStreamsInputUpdateSchema>

export const KinesisFirehoseInputUpdateSchema = z
  .object({
    ResourceARNUpdate: z
      .intersection(
        ResourceARNSchema,
        z
          .any()
          .meta({
            description:
              'Amazon Resource Name (ARN) of the input Amazon Kinesis Firehose delivery stream to read.',
          }),
      )
      .exactOptional(),
    RoleARNUpdate: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream on your behalf. You need to grant the necessary permissions to this role.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'When updating application input configuration, provides information about an Amazon Kinesis Firehose delivery stream as the streaming source.',
  })

export type KinesisFirehoseInputUpdate = z.infer<typeof KinesisFirehoseInputUpdateSchema>

export const InputSchemaUpdateSchema = z
  .object({
    RecordFormatUpdate: z
      .intersection(
        RecordFormatSchema,
        z
          .any()
          .meta({ description: 'Specifies the format of the records on the streaming source.' }),
      )
      .exactOptional(),
    RecordEncodingUpdate: z
      .intersection(
        RecordEncodingSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the encoding of the records in the streaming source. For example, UTF-8.',
          }),
      )
      .exactOptional(),
    RecordColumnUpdates: z
      .intersection(
        RecordColumnsSchema,
        z
          .any()
          .meta({
            description:
              'A list of <code>RecordColumn</code> objects. Each object describes the mapping of the streaming source element to the corresponding column in the in-application stream. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "Describes updates for the application's input schema." })

export type InputSchemaUpdate = z.infer<typeof InputSchemaUpdateSchema>

export const InputParallelismUpdateSchema = z
  .object({
    CountUpdate: z
      .intersection(
        InputParallelismCountSchema,
        z
          .any()
          .meta({
            description:
              'Number of in-application streams to create for the specified streaming source.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides updates to the parallelism count.' })

export type InputParallelismUpdate = z.infer<typeof InputParallelismUpdateSchema>

export const InputUpdateSchema = z
  .object({
    InputId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'Input ID of the application input to be updated.' }),
    ),
    NamePrefixUpdate: z
      .intersection(
        InAppStreamNameSchema,
        z
          .any()
          .meta({
            description:
              'Name prefix for in-application streams that Amazon Kinesis Analytics creates for the specific streaming source.',
          }),
      )
      .exactOptional(),
    InputProcessingConfigurationUpdate: z
      .intersection(
        InputProcessingConfigurationUpdateSchema,
        z.any().meta({ description: 'Describes updates for an input processing configuration.' }),
      )
      .exactOptional(),
    KinesisStreamsInputUpdate: z
      .intersection(
        KinesisStreamsInputUpdateSchema,
        z
          .any()
          .meta({
            description:
              'If an Amazon Kinesis stream is the streaming source to be updated, provides an updated stream Amazon Resource Name (ARN) and IAM role ARN.',
          }),
      )
      .exactOptional(),
    KinesisFirehoseInputUpdate: z
      .intersection(
        KinesisFirehoseInputUpdateSchema,
        z
          .any()
          .meta({
            description:
              'If an Amazon Kinesis Firehose delivery stream is the streaming source to be updated, provides an updated stream ARN and IAM role ARN.',
          }),
      )
      .exactOptional(),
    InputSchemaUpdate: z
      .intersection(
        InputSchemaUpdateSchema,
        z
          .any()
          .meta({
            description:
              'Describes the data format on the streaming source, and how record elements on the streaming source map to columns of the in-application stream that is created.',
          }),
      )
      .exactOptional(),
    InputParallelismUpdate: z
      .intersection(
        InputParallelismUpdateSchema,
        z
          .any()
          .meta({
            description:
              'Describes the parallelism updates (the number in-application streams Amazon Kinesis Analytics creates for the specific streaming source).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes updates to a specific input configuration (identified by the <code>InputId</code> of an application). ',
  })

export type InputUpdate = z.infer<typeof InputUpdateSchema>

export const InputUpdatesSchema = z.array(InputUpdateSchema)

export type InputUpdates = z.infer<typeof InputUpdatesSchema>

export const KinesisStreamsOutputUpdateSchema = z
  .object({
    ResourceARNUpdate: z
      .intersection(
        ResourceARNSchema,
        z
          .any()
          .meta({
            description:
              'Amazon Resource Name (ARN) of the Amazon Kinesis stream where you want to write the output.',
          }),
      )
      .exactOptional(),
    RoleARNUpdate: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream on your behalf. You need to grant the necessary permissions to this role.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' When updating an output configuration using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_UpdateApplication.html">UpdateApplication</a> operation, provides information about an Amazon Kinesis stream configured as the destination. ',
  })

export type KinesisStreamsOutputUpdate = z.infer<typeof KinesisStreamsOutputUpdateSchema>

export const KinesisFirehoseOutputUpdateSchema = z
  .object({
    ResourceARNUpdate: z
      .intersection(
        ResourceARNSchema,
        z
          .any()
          .meta({
            description:
              'Amazon Resource Name (ARN) of the Amazon Kinesis Firehose delivery stream to write to.',
          }),
      )
      .exactOptional(),
    RoleARNUpdate: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              'ARN of the IAM role that Amazon Kinesis Analytics can assume to access the stream on your behalf. You need to grant the necessary permissions to this role.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' When updating an output configuration using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_UpdateApplication.html">UpdateApplication</a> operation, provides information about an Amazon Kinesis Firehose delivery stream configured as the destination. ',
  })

export type KinesisFirehoseOutputUpdate = z.infer<typeof KinesisFirehoseOutputUpdateSchema>

export const LambdaOutputUpdateSchema = z
  .object({
    ResourceARNUpdate: z
      .intersection(
        ResourceARNSchema,
        z
          .any()
          .meta({
            description:
              '<p>Amazon Resource Name (ARN) of the destination Lambda function.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: AWS Lambda</a> </p> </note>',
          }),
      )
      .exactOptional(),
    RoleARNUpdate: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              'ARN of the IAM role that Amazon Kinesis Analytics can assume to write to the destination function on your behalf. You need to grant the necessary permissions to this role. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'When updating an output configuration using the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_UpdateApplication.html">UpdateApplication</a> operation, provides information about an AWS Lambda function configured as the destination.',
  })

export type LambdaOutputUpdate = z.infer<typeof LambdaOutputUpdateSchema>

export const OutputUpdateSchema = z
  .object({
    OutputId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'Identifies the specific output configuration that you want to update.',
        }),
    ),
    NameUpdate: z
      .intersection(
        InAppStreamNameSchema,
        z
          .any()
          .meta({
            description:
              'If you want to specify a different in-application stream for this output configuration, use this field to specify the new in-application stream name.',
          }),
      )
      .exactOptional(),
    KinesisStreamsOutputUpdate: z
      .intersection(
        KinesisStreamsOutputUpdateSchema,
        z
          .any()
          .meta({
            description: 'Describes an Amazon Kinesis stream as the destination for the output.',
          }),
      )
      .exactOptional(),
    KinesisFirehoseOutputUpdate: z
      .intersection(
        KinesisFirehoseOutputUpdateSchema,
        z
          .any()
          .meta({
            description:
              'Describes an Amazon Kinesis Firehose delivery stream as the destination for the output.',
          }),
      )
      .exactOptional(),
    LambdaOutputUpdate: z
      .intersection(
        LambdaOutputUpdateSchema,
        z
          .any()
          .meta({
            description: 'Describes an AWS Lambda function as the destination for the output.',
          }),
      )
      .exactOptional(),
    DestinationSchemaUpdate: z
      .intersection(
        DestinationSchemaSchema,
        z
          .any()
          .meta({
            description:
              'Describes the data format when records are written to the destination. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/how-it-works-output.html">Configuring Application Output</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Describes updates to the output configuration identified by the <code>OutputId</code>. ',
  })

export type OutputUpdate = z.infer<typeof OutputUpdateSchema>

export const OutputUpdatesSchema = z.array(OutputUpdateSchema)

export type OutputUpdates = z.infer<typeof OutputUpdatesSchema>

export const S3ReferenceDataSourceUpdateSchema = z
  .object({
    BucketARNUpdate: z
      .intersection(
        BucketARNSchema,
        z.any().meta({ description: 'Amazon Resource Name (ARN) of the S3 bucket.' }),
      )
      .exactOptional(),
    FileKeyUpdate: z
      .intersection(FileKeySchema, z.any().meta({ description: 'Object key name.' }))
      .exactOptional(),
    ReferenceRoleARNUpdate: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              'ARN of the IAM role that Amazon Kinesis Analytics can assume to read the Amazon S3 object and populate the in-application.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the S3 bucket name, object key name, and IAM role that Amazon Kinesis Analytics can assume to read the Amazon S3 object on your behalf and populate the in-application reference table.',
  })

export type S3ReferenceDataSourceUpdate = z.infer<typeof S3ReferenceDataSourceUpdateSchema>

export const ReferenceDataSourceUpdateSchema = z
  .object({
    ReferenceId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'ID of the reference data source being updated. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get this value.',
        }),
    ),
    TableNameUpdate: z
      .intersection(
        InAppTableNameSchema,
        z.any().meta({ description: 'In-application table name that is created by this update.' }),
      )
      .exactOptional(),
    S3ReferenceDataSourceUpdate: z
      .intersection(
        S3ReferenceDataSourceUpdateSchema,
        z
          .any()
          .meta({
            description:
              'Describes the S3 bucket name, object key name, and IAM role that Amazon Kinesis Analytics can assume to read the Amazon S3 object on your behalf and populate the in-application reference table.',
          }),
      )
      .exactOptional(),
    ReferenceSchemaUpdate: z
      .intersection(
        SourceSchemaSchema,
        z
          .any()
          .meta({
            description:
              'Describes the format of the data in the streaming source, and how each data element maps to corresponding columns created in the in-application stream. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'When you update a reference data source configuration for an application, this object provides all the updated values (such as the source bucket name and object key name), the in-application table name that is created, and updated mapping information that maps the data in the Amazon S3 object to the in-application reference table that is created.',
  })

export type ReferenceDataSourceUpdate = z.infer<typeof ReferenceDataSourceUpdateSchema>

export const ReferenceDataSourceUpdatesSchema = z.array(ReferenceDataSourceUpdateSchema)

export type ReferenceDataSourceUpdates = z.infer<typeof ReferenceDataSourceUpdatesSchema>

export const CloudWatchLoggingOptionUpdateSchema = z
  .object({
    CloudWatchLoggingOptionId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'ID of the CloudWatch logging option to update' }),
    ),
    LogStreamARNUpdate: z
      .intersection(
        LogStreamARNSchema,
        z.any().meta({ description: 'ARN of the CloudWatch log to receive application messages.' }),
      )
      .exactOptional(),
    RoleARNUpdate: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              'IAM ARN of the role to use to send application messages. Note: To write application messages to CloudWatch, the IAM role used must have the <code>PutLogEvents</code> policy action enabled.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes CloudWatch logging option updates.' })

export type CloudWatchLoggingOptionUpdate = z.infer<typeof CloudWatchLoggingOptionUpdateSchema>

export const CloudWatchLoggingOptionUpdatesSchema = z.array(CloudWatchLoggingOptionUpdateSchema)

export type CloudWatchLoggingOptionUpdates = z.infer<typeof CloudWatchLoggingOptionUpdatesSchema>

export const ApplicationUpdateSchema = z
  .object({
    InputUpdates: z
      .intersection(
        InputUpdatesSchema,
        z.any().meta({ description: 'Describes application input configuration updates.' }),
      )
      .exactOptional(),
    ApplicationCodeUpdate: z
      .intersection(
        ApplicationCodeSchema,
        z.any().meta({ description: 'Describes application code updates.' }),
      )
      .exactOptional(),
    OutputUpdates: z
      .intersection(
        OutputUpdatesSchema,
        z.any().meta({ description: 'Describes application output configuration updates.' }),
      )
      .exactOptional(),
    ReferenceDataSourceUpdates: z
      .intersection(
        ReferenceDataSourceUpdatesSchema,
        z.any().meta({ description: 'Describes application reference data source updates.' }),
      )
      .exactOptional(),
    CloudWatchLoggingOptionUpdates: z
      .intersection(
        CloudWatchLoggingOptionUpdatesSchema,
        z.any().meta({ description: 'Describes application CloudWatch logging option updates.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes updates to apply to an existing Amazon Kinesis Analytics application.',
  })

export type ApplicationUpdate = z.infer<typeof ApplicationUpdateSchema>

export const UpdateApplicationRequestSchema = z.object({
  ApplicationName: z.intersection(
    ApplicationNameSchema,
    z.any().meta({ description: 'Name of the Amazon Kinesis Analytics application to update.' }),
  ),
  CurrentApplicationVersionId: z.intersection(
    ApplicationVersionIdSchema,
    z
      .any()
      .meta({
        description:
          'The current application version ID. You can use the <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/dev/API_DescribeApplication.html">DescribeApplication</a> operation to get this value.',
      }),
  ),
  ApplicationUpdate: z.intersection(
    ApplicationUpdateSchema,
    z.any().meta({ description: 'Describes application updates.' }),
  ),
})

export type UpdateApplicationRequest = z.infer<typeof UpdateApplicationRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetKinesisAnalytics20150814AddApplicationCloudWatchLoggingOptionHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('KinesisAnalytics_20150814.AddApplicationCloudWatchLoggingOption'),
    }),
    json: AddApplicationCloudWatchLoggingOptionRequestSchema,
    response: AddApplicationCloudWatchLoggingOptionResponseSchema,
  })

export const postXAmzTargetKinesisAnalytics20150814AddApplicationInputHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('KinesisAnalytics_20150814.AddApplicationInput'),
  }),
  json: AddApplicationInputRequestSchema,
  response: AddApplicationInputResponseSchema,
})

export const postXAmzTargetKinesisAnalytics20150814AddApplicationInputProcessingConfigurationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'KinesisAnalytics_20150814.AddApplicationInputProcessingConfiguration',
      ),
    }),
    json: AddApplicationInputProcessingConfigurationRequestSchema,
    response: AddApplicationInputProcessingConfigurationResponseSchema,
  })

export const postXAmzTargetKinesisAnalytics20150814AddApplicationOutputHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('KinesisAnalytics_20150814.AddApplicationOutput'),
  }),
  json: AddApplicationOutputRequestSchema,
  response: AddApplicationOutputResponseSchema,
})

export const postXAmzTargetKinesisAnalytics20150814AddApplicationReferenceDataSourceHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('KinesisAnalytics_20150814.AddApplicationReferenceDataSource'),
    }),
    json: AddApplicationReferenceDataSourceRequestSchema,
    response: AddApplicationReferenceDataSourceResponseSchema,
  })

export const postXAmzTargetKinesisAnalytics20150814CreateApplicationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('KinesisAnalytics_20150814.CreateApplication'),
  }),
  json: CreateApplicationRequestSchema,
  response: CreateApplicationResponseSchema,
})

export const postXAmzTargetKinesisAnalytics20150814DeleteApplicationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('KinesisAnalytics_20150814.DeleteApplication'),
  }),
  json: DeleteApplicationRequestSchema,
  response: DeleteApplicationResponseSchema,
})

export const postXAmzTargetKinesisAnalytics20150814DeleteApplicationCloudWatchLoggingOptionHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'KinesisAnalytics_20150814.DeleteApplicationCloudWatchLoggingOption',
      ),
    }),
    json: DeleteApplicationCloudWatchLoggingOptionRequestSchema,
    response: DeleteApplicationCloudWatchLoggingOptionResponseSchema,
  })

export const postXAmzTargetKinesisAnalytics20150814DeleteApplicationInputProcessingConfigurationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'KinesisAnalytics_20150814.DeleteApplicationInputProcessingConfiguration',
      ),
    }),
    json: DeleteApplicationInputProcessingConfigurationRequestSchema,
    response: DeleteApplicationInputProcessingConfigurationResponseSchema,
  })

export const postXAmzTargetKinesisAnalytics20150814DeleteApplicationOutputHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('KinesisAnalytics_20150814.DeleteApplicationOutput'),
  }),
  json: DeleteApplicationOutputRequestSchema,
  response: DeleteApplicationOutputResponseSchema,
})

export const postXAmzTargetKinesisAnalytics20150814DeleteApplicationReferenceDataSourceHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('KinesisAnalytics_20150814.DeleteApplicationReferenceDataSource'),
    }),
    json: DeleteApplicationReferenceDataSourceRequestSchema,
    response: DeleteApplicationReferenceDataSourceResponseSchema,
  })

export const postXAmzTargetKinesisAnalytics20150814DescribeApplicationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('KinesisAnalytics_20150814.DescribeApplication'),
  }),
  json: DescribeApplicationRequestSchema,
  response: DescribeApplicationResponseSchema,
})

export const postXAmzTargetKinesisAnalytics20150814DiscoverInputSchemaHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('KinesisAnalytics_20150814.DiscoverInputSchema'),
  }),
  json: DiscoverInputSchemaRequestSchema,
  response: DiscoverInputSchemaResponseSchema,
})

export const postXAmzTargetKinesisAnalytics20150814ListApplicationsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('KinesisAnalytics_20150814.ListApplications'),
  }),
  json: ListApplicationsRequestSchema,
  response: ListApplicationsResponseSchema,
})

export const postXAmzTargetKinesisAnalytics20150814ListTagsForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('KinesisAnalytics_20150814.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetKinesisAnalytics20150814StartApplicationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('KinesisAnalytics_20150814.StartApplication'),
  }),
  json: StartApplicationRequestSchema,
  response: StartApplicationResponseSchema,
})

export const postXAmzTargetKinesisAnalytics20150814StopApplicationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('KinesisAnalytics_20150814.StopApplication'),
  }),
  json: StopApplicationRequestSchema,
  response: StopApplicationResponseSchema,
})

export const postXAmzTargetKinesisAnalytics20150814TagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('KinesisAnalytics_20150814.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetKinesisAnalytics20150814UntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('KinesisAnalytics_20150814.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetKinesisAnalytics20150814UpdateApplicationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('KinesisAnalytics_20150814.UpdateApplication'),
  }),
  json: UpdateApplicationRequestSchema,
  response: UpdateApplicationResponseSchema,
})
