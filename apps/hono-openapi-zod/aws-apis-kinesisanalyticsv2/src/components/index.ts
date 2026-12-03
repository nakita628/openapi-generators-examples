import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ResourceARNSchema = z
  .string()
  .regex(/arn:.*/)
  .min(1)
  .max(2048)
  .meta({ ref: 'ResourceARN' })

export type ResourceARN = z.infer<typeof ResourceARNSchema>

export const ApplicationVersionIdSchema = z
  .int()
  .min(1)
  .max(999999999)
  .meta({ ref: 'ApplicationVersionId' })

export type ApplicationVersionId = z.infer<typeof ApplicationVersionIdSchema>

export const IdSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.-]+/)
  .min(1)
  .max(50)
  .meta({ ref: 'Id' })

export type Id = z.infer<typeof IdSchema>

export const LogStreamARNSchema = z
  .string()
  .regex(/arn:.*/)
  .min(1)
  .max(2048)
  .meta({ ref: 'LogStreamARN' })

export type LogStreamARN = z.infer<typeof LogStreamARNSchema>

export const RoleARNSchema = z
  .string()
  .regex(/arn:.*/)
  .min(1)
  .max(2048)
  .meta({ ref: 'RoleARN' })

export type RoleARN = z.infer<typeof RoleARNSchema>

export const CloudWatchLoggingOptionDescriptionSchema = z
  .object({
    CloudWatchLoggingOptionId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The ID of the CloudWatch logging option description.' }),
      )
      .exactOptional(),
    LogStreamARN: z.intersection(
      LogStreamARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the CloudWatch log to receive application messages.',
        }),
    ),
    RoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              '<p>The IAM ARN of the role to use to send application messages. </p> <note> <p>Provided for backward compatibility. Applications created with the current API version have an application-level service execution role rather than a resource-level role.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the Amazon CloudWatch logging option.' })
  .meta({ ref: 'CloudWatchLoggingOptionDescription' })

export type CloudWatchLoggingOptionDescription = z.infer<
  typeof CloudWatchLoggingOptionDescriptionSchema
>

export const CloudWatchLoggingOptionDescriptionsSchema = z
  .array(CloudWatchLoggingOptionDescriptionSchema)
  .meta({ ref: 'CloudWatchLoggingOptionDescriptions' })

export type CloudWatchLoggingOptionDescriptions = z.infer<
  typeof CloudWatchLoggingOptionDescriptionsSchema
>

export const AddApplicationCloudWatchLoggingOptionResponseSchema = z
  .object({
    ApplicationARN: z
      .intersection(ResourceARNSchema, z.any().meta({ description: "The application's ARN." }))
      .exactOptional(),
    ApplicationVersionId: z
      .intersection(
        ApplicationVersionIdSchema,
        z
          .any()
          .meta({
            description:
              'The new version ID of the Kinesis Data Analytics application. Kinesis Data Analytics updates the <code>ApplicationVersionId</code> each time you change the CloudWatch logging options. ',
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
              'The descriptions of the current CloudWatch logging options for the Kinesis Data Analytics application.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'AddApplicationCloudWatchLoggingOptionResponse' })

export type AddApplicationCloudWatchLoggingOptionResponse = z.infer<
  typeof AddApplicationCloudWatchLoggingOptionResponseSchema
>

export const ApplicationNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.-]+/)
  .min(1)
  .max(128)
  .meta({ ref: 'ApplicationName' })

export type ApplicationName = z.infer<typeof ApplicationNameSchema>

export const CloudWatchLoggingOptionSchema = z
  .object({
    LogStreamARN: z.intersection(
      LogStreamARNSchema,
      z
        .any()
        .meta({ description: 'The ARN of the CloudWatch log to receive application messages.' }),
    ),
  })
  .meta({
    description:
      'Provides a description of Amazon CloudWatch logging options, including the log stream Amazon Resource Name (ARN). ',
  })
  .meta({ ref: 'CloudWatchLoggingOption' })

export type CloudWatchLoggingOption = z.infer<typeof CloudWatchLoggingOptionSchema>

export const ConditionalTokenSchema = z
  .string()
  .regex(/[a-zA-Z0-9-_+\/=]+/)
  .min(1)
  .max(512)
  .meta({ ref: 'ConditionalToken' })

export type ConditionalToken = z.infer<typeof ConditionalTokenSchema>

export const AddApplicationCloudWatchLoggingOptionRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z.any().meta({ description: 'The Kinesis Data Analytics application name.' }),
    ),
    CurrentApplicationVersionId: z
      .intersection(
        ApplicationVersionIdSchema,
        z
          .any()
          .meta({
            description:
              'The version ID of the Kinesis Data Analytics application. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>.You can retrieve the application version ID using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.',
          }),
      )
      .exactOptional(),
    CloudWatchLoggingOption: z.intersection(
      CloudWatchLoggingOptionSchema,
      z
        .any()
        .meta({
          description: 'Provides the Amazon CloudWatch log stream Amazon Resource Name (ARN). ',
        }),
    ),
    ConditionalToken: z
      .intersection(
        ConditionalTokenSchema,
        z
          .any()
          .meta({
            description:
              "A value you use to implement strong concurrency for application updates. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You get the application's current <code>ConditionalToken</code> using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'AddApplicationCloudWatchLoggingOptionRequest' })

export type AddApplicationCloudWatchLoggingOptionRequest = z.infer<
  typeof AddApplicationCloudWatchLoggingOptionRequestSchema
>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ResourceInUseExceptionSchema = z.any().meta({ ref: 'ResourceInUseException' })

export type ResourceInUseException = z.infer<typeof ResourceInUseExceptionSchema>

export const InvalidArgumentExceptionSchema = z.any().meta({ ref: 'InvalidArgumentException' })

export type InvalidArgumentException = z.infer<typeof InvalidArgumentExceptionSchema>

export const ConcurrentModificationExceptionSchema = z
  .any()
  .meta({ ref: 'ConcurrentModificationException' })

export type ConcurrentModificationException = z.infer<typeof ConcurrentModificationExceptionSchema>

export const InvalidRequestExceptionSchema = z.any().meta({ ref: 'InvalidRequestException' })

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const InvalidApplicationConfigurationExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidApplicationConfigurationException' })

export type InvalidApplicationConfigurationException = z.infer<
  typeof InvalidApplicationConfigurationExceptionSchema
>

export const InAppStreamNameSchema = z
  .string()
  .regex(/[^-\s<>&]*/)
  .min(1)
  .max(32)
  .meta({ ref: 'InAppStreamName' })

export type InAppStreamName = z.infer<typeof InAppStreamNameSchema>

export const InAppStreamNamesSchema = z
  .array(InAppStreamNameSchema)
  .meta({ ref: 'InAppStreamNames' })

export type InAppStreamNames = z.infer<typeof InAppStreamNamesSchema>

export const InputLambdaProcessorDescriptionSchema = z
  .object({
    ResourceARN: z.intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ARN of the Amazon Lambda function that is used to preprocess the records in the stream.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: Amazon Lambda</a> </p> </note>',
        }),
    ),
    RoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ARN of the IAM role that is used to access the Amazon Lambda function.</p> <note> <p>Provided for backward compatibility. Applications that are created with the current API version have an application-level service execution role rather than a resource-level role.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'For a SQL-based Kinesis Data Analytics application, an object that contains the Amazon Resource Name (ARN) of the Amazon Lambda function that is used to preprocess records in the stream.',
  })
  .meta({ ref: 'InputLambdaProcessorDescription' })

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
              'Provides configuration information about the associated <a>InputLambdaProcessorDescription</a> ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'For a SQL-based Kinesis Data Analytics application, provides the configuration information about an input processor. Currently, the only input processor available is <a href="https://docs.aws.amazon.com/lambda/">Amazon Lambda</a>.',
  })
  .meta({ ref: 'InputProcessingConfigurationDescription' })

export type InputProcessingConfigurationDescription = z.infer<
  typeof InputProcessingConfigurationDescriptionSchema
>

export const KinesisStreamsInputDescriptionSchema = z
  .object({
    ResourceARN: z.intersection(
      ResourceARNSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the Kinesis data stream.' }),
    ),
    RoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ARN of the IAM role that Kinesis Data Analytics can assume to access the stream.</p> <note> <p>Provided for backward compatibility. Applications that are created with the current API version have an application-level service execution role rather than a resource-level role.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'For a SQL-based Kinesis Data Analytics application, describes the Kinesis data stream that is configured as the streaming source in the application input configuration. ',
  })
  .meta({ ref: 'KinesisStreamsInputDescription' })

export type KinesisStreamsInputDescription = z.infer<typeof KinesisStreamsInputDescriptionSchema>

export const KinesisFirehoseInputDescriptionSchema = z
  .object({
    ResourceARN: z.intersection(
      ResourceARNSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the delivery stream.' }),
    ),
    RoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ARN of the IAM role that Kinesis Data Analytics assumes to access the stream.</p> <note> <p>Provided for backward compatibility. Applications that are created with the current API version have an application-level service execution role rather than a resource-level role.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the Amazon Kinesis Data Firehose delivery stream that is configured as the streaming source in the application input configuration. ',
  })
  .meta({ ref: 'KinesisFirehoseInputDescription' })

export type KinesisFirehoseInputDescription = z.infer<typeof KinesisFirehoseInputDescriptionSchema>

export const RecordFormatTypeSchema = z.enum(['JSON', 'CSV']).meta({ ref: 'RecordFormatType' })

export type RecordFormatType = z.infer<typeof RecordFormatTypeSchema>

export const RecordRowPathSchema = z
  .string()
  .regex(/^(?=^\$)(?=^\S+$).*$/)
  .min(1)
  .max(65535)
  .meta({ ref: 'RecordRowPath' })

export type RecordRowPath = z.infer<typeof RecordRowPathSchema>

export const JSONMappingParametersSchema = z
  .object({
    RecordRowPath: z.intersection(
      RecordRowPathSchema,
      z.any().meta({ description: 'The path to the top-level parent that contains the records.' }),
    ),
  })
  .meta({
    description:
      'For a SQL-based Kinesis Data Analytics application, provides additional mapping information when JSON is the record format on the streaming source.',
  })
  .meta({ ref: 'JSONMappingParameters' })

export type JSONMappingParameters = z.infer<typeof JSONMappingParametersSchema>

export const RecordRowDelimiterSchema = z
  .string()
  .min(1)
  .max(1024)
  .meta({ ref: 'RecordRowDelimiter' })

export type RecordRowDelimiter = z.infer<typeof RecordRowDelimiterSchema>

export const RecordColumnDelimiterSchema = z
  .string()
  .min(1)
  .max(1024)
  .meta({ ref: 'RecordColumnDelimiter' })

export type RecordColumnDelimiter = z.infer<typeof RecordColumnDelimiterSchema>

export const CSVMappingParametersSchema = z
  .object({
    RecordRowDelimiter: z.intersection(
      RecordRowDelimiterSchema,
      z
        .any()
        .meta({
          description:
            "The row delimiter. For example, in a CSV format, <i>'\\n'</i> is the typical row delimiter.",
        }),
    ),
    RecordColumnDelimiter: z.intersection(
      RecordColumnDelimiterSchema,
      z
        .any()
        .meta({
          description:
            'The column delimiter. For example, in a CSV format, a comma (",") is the typical column delimiter.',
        }),
    ),
  })
  .meta({
    description:
      '<p>For a SQL-based Kinesis Data Analytics application, provides additional mapping information when the record format uses delimiters, such as CSV. For example, the following sample records use CSV format, where the records use the <i>\'\\n\'</i> as the row delimiter and a comma (",") as the column delimiter: </p> <p> <code>"name1", "address1"</code> </p> <p> <code>"name2", "address2"</code> </p>',
  })
  .meta({ ref: 'CSVMappingParameters' })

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
      "When you configure a SQL-based Kinesis Data Analytics application's input at the time of creating or updating an application, provides additional mapping information specific to the record format (such as JSON, CSV, or record fields delimited by some delimiter) on the streaming source.",
  })
  .meta({ ref: 'MappingParameters' })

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
              'When you configure application input at the time of creating or updating an application, provides additional mapping information specific to the record format (such as JSON, CSV, or record fields delimited by some delimiter) on the streaming source.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' For a SQL-based Kinesis Data Analytics application, describes the record format and relevant mapping information that should be applied to schematize the records on the stream. ',
  })
  .meta({ ref: 'RecordFormat' })

export type RecordFormat = z.infer<typeof RecordFormatSchema>

export const RecordEncodingSchema = z
  .string()
  .regex(/UTF-8/)
  .length(5)
  .meta({ ref: 'RecordEncoding' })

export type RecordEncoding = z.infer<typeof RecordEncodingSchema>

export const RecordColumnNameSchema = z
  .string()
  .regex(/[^-\s<>&]*/)
  .min(1)
  .max(256)
  .meta({ ref: 'RecordColumnName' })

export type RecordColumnName = z.infer<typeof RecordColumnNameSchema>

export const RecordColumnMappingSchema = z
  .string()
  .min(0)
  .max(65535)
  .meta({ ref: 'RecordColumnMapping' })

export type RecordColumnMapping = z.infer<typeof RecordColumnMappingSchema>

export const RecordColumnSqlTypeSchema = z
  .string()
  .min(1)
  .max(100)
  .meta({ ref: 'RecordColumnSqlType' })

export type RecordColumnSqlType = z.infer<typeof RecordColumnSqlTypeSchema>

export const RecordColumnSchema = z
  .object({
    Name: z.intersection(
      RecordColumnNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the column that is created in the in-application input stream or reference table.',
        }),
    ),
    Mapping: z
      .intersection(
        RecordColumnMappingSchema,
        z
          .any()
          .meta({
            description:
              'A reference to the data element in the streaming input or the reference data source.',
          }),
      )
      .exactOptional(),
    SqlType: z.intersection(
      RecordColumnSqlTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of column created in the in-application input stream or reference table.',
        }),
    ),
  })
  .meta({
    description:
      '<p>For a SQL-based Kinesis Data Analytics application, describes the mapping of each data element in the streaming source to the corresponding column in the in-application stream.</p> <p>Also used to describe the format of the reference data source.</p>',
  })
  .meta({ ref: 'RecordColumn' })

export type RecordColumn = z.infer<typeof RecordColumnSchema>

export const RecordColumnsSchema = z
  .array(RecordColumnSchema)
  .min(1)
  .max(1000)
  .meta({ ref: 'RecordColumns' })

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
      z.any().meta({ description: 'A list of <code>RecordColumn</code> objects. ' }),
    ),
  })
  .meta({
    description:
      'For a SQL-based Kinesis Data Analytics application, describes the format of the data in the streaming source, and how each data element maps to corresponding columns created in the in-application stream. ',
  })
  .meta({ ref: 'SourceSchema' })

export type SourceSchema = z.infer<typeof SourceSchemaSchema>

export const InputParallelismCountSchema = z
  .int()
  .min(1)
  .max(64)
  .meta({ ref: 'InputParallelismCount' })

export type InputParallelismCount = z.infer<typeof InputParallelismCountSchema>

export const InputParallelismSchema = z
  .object({
    Count: z
      .intersection(
        InputParallelismCountSchema,
        z.any().meta({ description: 'The number of in-application streams to create.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'For a SQL-based Kinesis Data Analytics application, describes the number of in-application streams to create for a given streaming source. ',
  })
  .meta({ ref: 'InputParallelism' })

export type InputParallelism = z.infer<typeof InputParallelismSchema>

export const InputStartingPositionSchema = z
  .enum(['NOW', 'TRIM_HORIZON', 'LAST_STOPPED_POINT'])
  .meta({ ref: 'InputStartingPosition' })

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
              '<p>The starting position on the stream.</p> <ul> <li> <p> <code>NOW</code> - Start reading just after the most recent record in the stream, and start at the request timestamp that the customer issued.</p> </li> <li> <p> <code>TRIM_HORIZON</code> - Start reading at the last untrimmed record in the stream, which is the oldest record available in the stream. This option is not available for an Amazon Kinesis Data Firehose delivery stream.</p> </li> <li> <p> <code>LAST_STOPPED_POINT</code> - Resume reading from where the application last stopped reading.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes the point at which the application reads from the streaming source.',
  })
  .meta({ ref: 'InputStartingPositionConfiguration' })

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
              'The input ID that is associated with the application input. This is the ID that Kinesis Data Analytics assigns to each input configuration that you add to your application. ',
          }),
      )
      .exactOptional(),
    NamePrefix: z
      .intersection(
        InAppStreamNameSchema,
        z.any().meta({ description: 'The in-application name prefix.' }),
      )
      .exactOptional(),
    InAppStreamNames: z
      .intersection(
        InAppStreamNamesSchema,
        z
          .any()
          .meta({
            description:
              'Returns the in-application stream names that are mapped to the stream source. ',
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
              "The description of the preprocessor that executes on records in this input before the application's code is run. ",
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
              "If a Kinesis data stream is configured as a streaming source, provides the Kinesis data stream's Amazon Resource Name (ARN). ",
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
              "If a Kinesis Data Firehose delivery stream is configured as a streaming source, provides the delivery stream's ARN. ",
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
              'Describes the configured parallelism (number of in-application streams mapped to the streaming source). ',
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
              'The point at which the application is configured to read from the input stream.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the application input configuration for a SQL-based Kinesis Data Analytics application. ',
  })
  .meta({ ref: 'InputDescription' })

export type InputDescription = z.infer<typeof InputDescriptionSchema>

export const InputDescriptionsSchema = z
  .array(InputDescriptionSchema)
  .meta({ ref: 'InputDescriptions' })

export type InputDescriptions = z.infer<typeof InputDescriptionsSchema>

export const AddApplicationInputResponseSchema = z
  .object({
    ApplicationARN: z
      .intersection(
        ResourceARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the application.' }),
      )
      .exactOptional(),
    ApplicationVersionId: z
      .intersection(
        ApplicationVersionIdSchema,
        z.any().meta({ description: 'Provides the current application version.' }),
      )
      .exactOptional(),
    InputDescriptions: z
      .intersection(
        InputDescriptionsSchema,
        z.any().meta({ description: 'Describes the application input configuration. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'AddApplicationInputResponse' })

export type AddApplicationInputResponse = z.infer<typeof AddApplicationInputResponseSchema>

export const InputLambdaProcessorSchema = z
  .object({
    ResourceARN: z.intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ARN of the Amazon Lambda function that operates on records in the stream.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: Amazon Lambda</a> </p> </note>',
        }),
    ),
  })
  .meta({
    description:
      'An object that contains the Amazon Resource Name (ARN) of the Amazon Lambda function that is used to preprocess records in the stream in a SQL-based Kinesis Data Analytics application. ',
  })
  .meta({ ref: 'InputLambdaProcessor' })

export type InputLambdaProcessor = z.infer<typeof InputLambdaProcessorSchema>

export const InputProcessingConfigurationSchema = z
  .object({
    InputLambdaProcessor: z.intersection(
      InputLambdaProcessorSchema,
      z
        .any()
        .meta({
          description:
            'The <a>InputLambdaProcessor</a> that is used to preprocess the records in the stream before being processed by your application code.',
        }),
    ),
  })
  .meta({
    description:
      'For a SQL-based Kinesis Data Analytics application, describes a processor that is used to preprocess the records in the stream before being processed by your application code. Currently, the only input processor available is <a href="https://docs.aws.amazon.com/lambda/">Amazon Lambda</a>.',
  })
  .meta({ ref: 'InputProcessingConfiguration' })

export type InputProcessingConfiguration = z.infer<typeof InputProcessingConfigurationSchema>

export const KinesisStreamsInputSchema = z
  .object({
    ResourceARN: z.intersection(
      ResourceARNSchema,
      z.any().meta({ description: 'The ARN of the input Kinesis data stream to read.' }),
    ),
  })
  .meta({
    description:
      " Identifies a Kinesis data stream as the streaming source. You provide the stream's Amazon Resource Name (ARN).",
  })
  .meta({ ref: 'KinesisStreamsInput' })

export type KinesisStreamsInput = z.infer<typeof KinesisStreamsInputSchema>

export const KinesisFirehoseInputSchema = z
  .object({
    ResourceARN: z.intersection(
      ResourceARNSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the delivery stream.' }),
    ),
  })
  .meta({
    description:
      "For a SQL-based Kinesis Data Analytics application, identifies a Kinesis Data Firehose delivery stream as the streaming source. You provide the delivery stream's Amazon Resource Name (ARN).",
  })
  .meta({ ref: 'KinesisFirehoseInput' })

export type KinesisFirehoseInput = z.infer<typeof KinesisFirehoseInputSchema>

export const InputSchema = z
  .object({
    NamePrefix: z.intersection(
      InAppStreamNameSchema,
      z
        .any()
        .meta({
          description:
            'The name prefix to use when creating an in-application stream. Suppose that you specify a prefix "<code>MyInApplicationStream</code>." Kinesis Data Analytics then creates one or more (as per the <code>InputParallelism</code> count you specified) in-application streams with the names "<code>MyInApplicationStream_001</code>," "<code>MyInApplicationStream_002</code>," and so on. ',
        }),
    ),
    InputProcessingConfiguration: z
      .intersection(
        InputProcessingConfigurationSchema,
        z
          .any()
          .meta({
            description:
              "The <a>InputProcessingConfiguration</a> for the input. An input processor transforms records as they are received from the stream, before the application's SQL code executes. Currently, the only input processing configuration available is <a>InputLambdaProcessor</a>. ",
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
              "If the streaming source is an Amazon Kinesis data stream, identifies the stream's Amazon Resource Name (ARN). ",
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
              "If the streaming source is an Amazon Kinesis Data Firehose delivery stream, identifies the delivery stream's ARN.",
          }),
      )
      .exactOptional(),
    InputParallelism: z
      .intersection(
        InputParallelismSchema,
        z.any().meta({ description: 'Describes the number of in-application streams to create. ' }),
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
      'When you configure the application input for a SQL-based Kinesis Data Analytics application, you specify the streaming source, the in-application stream name that is created, and the mapping between the two. ',
  })
  .meta({ ref: 'Input' })

export type Input = z.infer<typeof InputSchema>

export const AddApplicationInputRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of your existing application to which you want to add the streaming source.',
        }),
    ),
    CurrentApplicationVersionId: z.intersection(
      ApplicationVersionIdSchema,
      z
        .any()
        .meta({
          description:
            'The current version of your application. You must provide the <code>ApplicationVersionID</code> or the <code>ConditionalToken</code>.You can use the <a>DescribeApplication</a> operation to find the current application version.',
        }),
    ),
    Input: z.intersection(InputSchema, z.any().meta({ description: 'The <a>Input</a> to add.' })),
  })
  .meta({ ref: 'AddApplicationInputRequest' })

export type AddApplicationInputRequest = z.infer<typeof AddApplicationInputRequestSchema>

export const CodeValidationExceptionSchema = z.any().meta({ ref: 'CodeValidationException' })

export type CodeValidationException = z.infer<typeof CodeValidationExceptionSchema>

export const AddApplicationInputProcessingConfigurationResponseSchema = z
  .object({
    ApplicationARN: z
      .intersection(
        ResourceARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the application.' }),
      )
      .exactOptional(),
    ApplicationVersionId: z
      .intersection(
        ApplicationVersionIdSchema,
        z.any().meta({ description: 'Provides the current application version. ' }),
      )
      .exactOptional(),
    InputId: z
      .intersection(
        IdSchema,
        z
          .any()
          .meta({
            description:
              'The input ID that is associated with the application input. This is the ID that Kinesis Data Analytics assigns to each input configuration that you add to your application.',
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
  })
  .meta({ ref: 'AddApplicationInputProcessingConfigurationResponse' })

export type AddApplicationInputProcessingConfigurationResponse = z.infer<
  typeof AddApplicationInputProcessingConfigurationResponseSchema
>

export const AddApplicationInputProcessingConfigurationRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the application to which you want to add the input processing configuration.',
        }),
    ),
    CurrentApplicationVersionId: z.intersection(
      ApplicationVersionIdSchema,
      z
        .any()
        .meta({
          description:
            'The version of the application to which you want to add the input processing configuration. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned.',
        }),
    ),
    InputId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the input configuration to add the input processing configuration to. You can get a list of the input IDs for an application using the <a>DescribeApplication</a> operation.',
        }),
    ),
    InputProcessingConfiguration: z.intersection(
      InputProcessingConfigurationSchema,
      z
        .any()
        .meta({
          description: 'The <a>InputProcessingConfiguration</a> to add to the application.',
        }),
    ),
  })
  .meta({ ref: 'AddApplicationInputProcessingConfigurationRequest' })

export type AddApplicationInputProcessingConfigurationRequest = z.infer<
  typeof AddApplicationInputProcessingConfigurationRequestSchema
>

export const KinesisStreamsOutputDescriptionSchema = z
  .object({
    ResourceARN: z.intersection(
      ResourceARNSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the Kinesis data stream.' }),
    ),
    RoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ARN of the IAM role that Kinesis Data Analytics can assume to access the stream.</p> <note> <p>Provided for backward compatibility. Applications that are created with the current API version have an application-level service execution role rather than a resource-level role.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "For an SQL-based Kinesis Data Analytics application's output, describes the Kinesis data stream that is configured as its destination. ",
  })
  .meta({ ref: 'KinesisStreamsOutputDescription' })

export type KinesisStreamsOutputDescription = z.infer<typeof KinesisStreamsOutputDescriptionSchema>

export const KinesisFirehoseOutputDescriptionSchema = z
  .object({
    ResourceARN: z.intersection(
      ResourceARNSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the delivery stream.' }),
    ),
    RoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ARN of the IAM role that Kinesis Data Analytics can assume to access the stream.</p> <note> <p>Provided for backward compatibility. Applications that are created with the current API version have an application-level service execution role rather than a resource-level role.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "For a SQL-based Kinesis Data Analytics application's output, describes the Kinesis Data Firehose delivery stream that is configured as its destination.",
  })
  .meta({ ref: 'KinesisFirehoseOutputDescription' })

export type KinesisFirehoseOutputDescription = z.infer<
  typeof KinesisFirehoseOutputDescriptionSchema
>

export const LambdaOutputDescriptionSchema = z
  .object({
    ResourceARN: z.intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the destination Lambda function.',
        }),
    ),
    RoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ARN of the IAM role that Kinesis Data Analytics can assume to write to the destination function.</p> <note> <p>Provided for backward compatibility. Applications that are created with the current API version have an application-level service execution role rather than a resource-level role.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "For a SQL-based Kinesis Data Analytics application's output, describes the Amazon Lambda function that is configured as its destination. ",
  })
  .meta({ ref: 'LambdaOutputDescription' })

export type LambdaOutputDescription = z.infer<typeof LambdaOutputDescriptionSchema>

export const DestinationSchemaSchema = z
  .object({
    RecordFormatType: z.intersection(
      RecordFormatTypeSchema,
      z.any().meta({ description: 'Specifies the format of the records on the output stream.' }),
    ),
  })
  .meta({
    description:
      'Describes the data format when records are written to the destination in a SQL-based Kinesis Data Analytics application. ',
  })
  .meta({ ref: 'DestinationSchema' })

export type DestinationSchema = z.infer<typeof DestinationSchemaSchema>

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
        z
          .any()
          .meta({
            description: 'The name of the in-application stream that is configured as output.',
          }),
      )
      .exactOptional(),
    KinesisStreamsOutputDescription: z
      .intersection(
        KinesisStreamsOutputDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'Describes the Kinesis data stream that is configured as the destination where output is written.',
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
              'Describes the Kinesis Data Firehose delivery stream that is configured as the destination where output is written.',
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
              'Describes the Lambda function that is configured as the destination where output is written.',
          }),
      )
      .exactOptional(),
    DestinationSchema: z
      .intersection(
        DestinationSchemaSchema,
        z.any().meta({ description: 'The data format used for writing data to the destination.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'For a SQL-based Kinesis Data Analytics application, describes the application output configuration, which includes the in-application stream name and the destination where the stream data is written. The destination can be a Kinesis data stream or a Kinesis Data Firehose delivery stream. ',
  })
  .meta({ ref: 'OutputDescription' })

export type OutputDescription = z.infer<typeof OutputDescriptionSchema>

export const OutputDescriptionsSchema = z
  .array(OutputDescriptionSchema)
  .meta({ ref: 'OutputDescriptions' })

export type OutputDescriptions = z.infer<typeof OutputDescriptionsSchema>

export const AddApplicationOutputResponseSchema = z
  .object({
    ApplicationARN: z
      .intersection(
        ResourceARNSchema,
        z.any().meta({ description: 'The application Amazon Resource Name (ARN).' }),
      )
      .exactOptional(),
    ApplicationVersionId: z
      .intersection(
        ApplicationVersionIdSchema,
        z
          .any()
          .meta({
            description:
              'The updated application version ID. Kinesis Data Analytics increments this ID when the application is updated.',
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
  })
  .meta({ ref: 'AddApplicationOutputResponse' })

export type AddApplicationOutputResponse = z.infer<typeof AddApplicationOutputResponseSchema>

export const KinesisStreamsOutputSchema = z
  .object({
    ResourceARN: z.intersection(
      ResourceARNSchema,
      z.any().meta({ description: 'The ARN of the destination Kinesis data stream to write to.' }),
    ),
  })
  .meta({
    description:
      "When you configure a SQL-based Kinesis Data Analytics application's output, identifies a Kinesis data stream as the destination. You provide the stream Amazon Resource Name (ARN). ",
  })
  .meta({ ref: 'KinesisStreamsOutput' })

export type KinesisStreamsOutput = z.infer<typeof KinesisStreamsOutputSchema>

export const KinesisFirehoseOutputSchema = z
  .object({
    ResourceARN: z.intersection(
      ResourceARNSchema,
      z.any().meta({ description: 'The ARN of the destination delivery stream to write to.' }),
    ),
  })
  .meta({
    description:
      'For a SQL-based Kinesis Data Analytics application, when configuring application output, identifies a Kinesis Data Firehose delivery stream as the destination. You provide the stream Amazon Resource Name (ARN) of the delivery stream. ',
  })
  .meta({ ref: 'KinesisFirehoseOutput' })

export type KinesisFirehoseOutput = z.infer<typeof KinesisFirehoseOutputSchema>

export const LambdaOutputSchema = z
  .object({
    ResourceARN: z.intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the destination Lambda function to write to.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: Amazon Lambda</a> </p> </note>',
        }),
    ),
  })
  .meta({
    description:
      "When you configure a SQL-based Kinesis Data Analytics application's output, identifies an Amazon Lambda function as the destination. You provide the function Amazon Resource Name (ARN) of the Lambda function. ",
  })
  .meta({ ref: 'LambdaOutput' })

export type LambdaOutput = z.infer<typeof LambdaOutputSchema>

export const OutputSchema = z
  .object({
    Name: z.intersection(
      InAppStreamNameSchema,
      z.any().meta({ description: 'The name of the in-application stream.' }),
    ),
    KinesisStreamsOutput: z
      .intersection(
        KinesisStreamsOutputSchema,
        z.any().meta({ description: 'Identifies a Kinesis data stream as the destination.' }),
      )
      .exactOptional(),
    KinesisFirehoseOutput: z
      .intersection(
        KinesisFirehoseOutputSchema,
        z
          .any()
          .meta({
            description: 'Identifies a Kinesis Data Firehose delivery stream as the destination.',
          }),
      )
      .exactOptional(),
    LambdaOutput: z
      .intersection(
        LambdaOutputSchema,
        z.any().meta({ description: 'Identifies an Amazon Lambda function as the destination.' }),
      )
      .exactOptional(),
    DestinationSchema: z.intersection(
      DestinationSchemaSchema,
      z
        .any()
        .meta({
          description: 'Describes the data format when records are written to the destination. ',
        }),
    ),
  })
  .meta({
    description:
      "<p> Describes a SQL-based Kinesis Data Analytics application's output configuration, in which you identify an in-application stream and a destination where you want the in-application stream data to be written. The destination can be a Kinesis data stream or a Kinesis Data Firehose delivery stream. </p> <p/>",
  })
  .meta({ ref: 'Output' })

export type Output = z.infer<typeof OutputSchema>

export const AddApplicationOutputRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the application to which you want to add the output configuration.',
        }),
    ),
    CurrentApplicationVersionId: z.intersection(
      ApplicationVersionIdSchema,
      z
        .any()
        .meta({
          description:
            'The version of the application to which you want to add the output configuration. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned. ',
        }),
    ),
    Output: z.intersection(
      OutputSchema,
      z
        .any()
        .meta({
          description:
            'An array of objects, each describing one output configuration. In the output configuration, you specify the name of an in-application stream, a destination (that is, a Kinesis data stream, a Kinesis Data Firehose delivery stream, or an Amazon Lambda function), and record the formation to use when writing to the destination.',
        }),
    ),
  })
  .meta({ ref: 'AddApplicationOutputRequest' })

export type AddApplicationOutputRequest = z.infer<typeof AddApplicationOutputRequestSchema>

export const InAppTableNameSchema = z.string().min(1).max(32).meta({ ref: 'InAppTableName' })

export type InAppTableName = z.infer<typeof InAppTableNameSchema>

export const BucketARNSchema = z
  .string()
  .regex(/arn:.*/)
  .min(1)
  .max(2048)
  .meta({ ref: 'BucketARN' })

export type BucketARN = z.infer<typeof BucketARNSchema>

export const FileKeySchema = z.string().min(1).max(1024).meta({ ref: 'FileKey' })

export type FileKey = z.infer<typeof FileKeySchema>

export const S3ReferenceDataSourceDescriptionSchema = z
  .object({
    BucketARN: z.intersection(
      BucketARNSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the S3 bucket.' }),
    ),
    FileKey: z.intersection(
      FileKeySchema,
      z.any().meta({ description: 'Amazon S3 object key name.' }),
    ),
    ReferenceRoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ARN of the IAM role that Kinesis Data Analytics can assume to read the Amazon S3 object on your behalf to populate the in-application reference table. </p> <note> <p>Provided for backward compatibility. Applications that are created with the current API version have an application-level service execution role rather than a resource-level role.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'For a SQL-based Kinesis Data Analytics application, provides the bucket name and object key name that stores the reference data.',
  })
  .meta({ ref: 'S3ReferenceDataSourceDescription' })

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
            'The ID of the reference data source. This is the ID that Kinesis Data Analytics assigns when you add the reference data source to your application using the <a>CreateApplication</a> or <a>UpdateApplication</a> operation.',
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
            'Provides the Amazon S3 bucket name, the object key name that contains the reference data. ',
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
  .meta({
    description:
      'For a SQL-based Kinesis Data Analytics application, describes the reference data source configured for an application.',
  })
  .meta({ ref: 'ReferenceDataSourceDescription' })

export type ReferenceDataSourceDescription = z.infer<typeof ReferenceDataSourceDescriptionSchema>

export const ReferenceDataSourceDescriptionsSchema = z
  .array(ReferenceDataSourceDescriptionSchema)
  .meta({ ref: 'ReferenceDataSourceDescriptions' })

export type ReferenceDataSourceDescriptions = z.infer<typeof ReferenceDataSourceDescriptionsSchema>

export const AddApplicationReferenceDataSourceResponseSchema = z
  .object({
    ApplicationARN: z
      .intersection(
        ResourceARNSchema,
        z.any().meta({ description: 'The application Amazon Resource Name (ARN).' }),
      )
      .exactOptional(),
    ApplicationVersionId: z
      .intersection(
        ApplicationVersionIdSchema,
        z
          .any()
          .meta({
            description:
              'The updated application version ID. Kinesis Data Analytics increments this ID when the application is updated.',
          }),
      )
      .exactOptional(),
    ReferenceDataSourceDescriptions: z
      .intersection(
        ReferenceDataSourceDescriptionsSchema,
        z
          .any()
          .meta({
            description: 'Describes reference data sources configured for the application. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'AddApplicationReferenceDataSourceResponse' })

export type AddApplicationReferenceDataSourceResponse = z.infer<
  typeof AddApplicationReferenceDataSourceResponseSchema
>

export const S3ReferenceDataSourceSchema = z
  .object({
    BucketARN: z
      .intersection(
        BucketARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the S3 bucket.' }),
      )
      .exactOptional(),
    FileKey: z
      .intersection(
        FileKeySchema,
        z.any().meta({ description: 'The object key name containing the reference data.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>For a SQL-based Kinesis Data Analytics application, identifies the Amazon S3 bucket and object that contains the reference data.</p> <p>A Kinesis Data Analytics application loads reference data only once. If the data changes, you call the <a>UpdateApplication</a> operation to trigger reloading of data into your application. </p>',
  })
  .meta({ ref: 'S3ReferenceDataSource' })

export type S3ReferenceDataSource = z.infer<typeof S3ReferenceDataSourceSchema>

export const ReferenceDataSourceSchema = z
  .object({
    TableName: z.intersection(
      InAppTableNameSchema,
      z.any().meta({ description: 'The name of the in-application table to create.' }),
    ),
    S3ReferenceDataSource: z
      .intersection(
        S3ReferenceDataSourceSchema,
        z
          .any()
          .meta({
            description:
              'Identifies the S3 bucket and object that contains the reference data. A Kinesis Data Analytics application loads reference data only once. If the data changes, you call the <a>UpdateApplication</a> operation to trigger reloading of data into your application. ',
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
      'For a SQL-based Kinesis Data Analytics application, describes the reference data source by providing the source information (Amazon S3 bucket name and object key name), the resulting in-application table name that is created, and the necessary schema to map the data elements in the Amazon S3 object to the in-application table.',
  })
  .meta({ ref: 'ReferenceDataSource' })

export type ReferenceDataSource = z.infer<typeof ReferenceDataSourceSchema>

export const AddApplicationReferenceDataSourceRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z.any().meta({ description: 'The name of an existing application.' }),
    ),
    CurrentApplicationVersionId: z.intersection(
      ApplicationVersionIdSchema,
      z
        .any()
        .meta({
          description:
            'The version of the application for which you are adding the reference data source. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned.',
        }),
    ),
    ReferenceDataSource: z.intersection(
      ReferenceDataSourceSchema,
      z
        .any()
        .meta({
          description:
            'The reference data source can be an object in your Amazon S3 bucket. Kinesis Data Analytics reads the object and copies the data into the in-application table that is created. You provide an S3 bucket, object key name, and the resulting in-application table that is created. ',
        }),
    ),
  })
  .meta({ ref: 'AddApplicationReferenceDataSourceRequest' })

export type AddApplicationReferenceDataSourceRequest = z.infer<
  typeof AddApplicationReferenceDataSourceRequestSchema
>

export const VpcIdSchema = z.string().meta({ ref: 'VpcId' })

export type VpcId = z.infer<typeof VpcIdSchema>

export const SubnetIdSchema = z.string().meta({ ref: 'SubnetId' })

export type SubnetId = z.infer<typeof SubnetIdSchema>

export const SubnetIdsSchema = z.array(SubnetIdSchema).min(1).max(16).meta({ ref: 'SubnetIds' })

export type SubnetIds = z.infer<typeof SubnetIdsSchema>

export const SecurityGroupIdSchema = z.string().meta({ ref: 'SecurityGroupId' })

export type SecurityGroupId = z.infer<typeof SecurityGroupIdSchema>

export const SecurityGroupIdsSchema = z
  .array(SecurityGroupIdSchema)
  .min(1)
  .max(5)
  .meta({ ref: 'SecurityGroupIds' })

export type SecurityGroupIds = z.infer<typeof SecurityGroupIdsSchema>

export const VpcConfigurationDescriptionSchema = z
  .object({
    VpcConfigurationId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The ID of the VPC configuration.' }),
    ),
    VpcId: z.intersection(
      VpcIdSchema,
      z.any().meta({ description: 'The ID of the associated VPC.' }),
    ),
    SubnetIds: z.intersection(
      SubnetIdsSchema,
      z
        .any()
        .meta({
          description:
            'The array of <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_Subnet.html">Subnet</a> IDs used by the VPC configuration.',
        }),
    ),
    SecurityGroupIds: z.intersection(
      SecurityGroupIdsSchema,
      z
        .any()
        .meta({
          description:
            'The array of <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_SecurityGroup.html">SecurityGroup</a> IDs used by the VPC configuration.',
        }),
    ),
  })
  .meta({ description: 'Describes the parameters of a VPC used by the application.' })
  .meta({ ref: 'VpcConfigurationDescription' })

export type VpcConfigurationDescription = z.infer<typeof VpcConfigurationDescriptionSchema>

export const AddApplicationVpcConfigurationResponseSchema = z
  .object({
    ApplicationARN: z
      .intersection(ResourceARNSchema, z.any().meta({ description: 'The ARN of the application.' }))
      .exactOptional(),
    ApplicationVersionId: z
      .intersection(
        ApplicationVersionIdSchema,
        z
          .any()
          .meta({
            description:
              'Provides the current application version. Kinesis Data Analytics updates the ApplicationVersionId each time you update the application.',
          }),
      )
      .exactOptional(),
    VpcConfigurationDescription: z
      .intersection(
        VpcConfigurationDescriptionSchema,
        z.any().meta({ description: 'The parameters of the new VPC configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'AddApplicationVpcConfigurationResponse' })

export type AddApplicationVpcConfigurationResponse = z.infer<
  typeof AddApplicationVpcConfigurationResponseSchema
>

export const VpcConfigurationSchema = z
  .object({
    SubnetIds: z.intersection(
      SubnetIdsSchema,
      z
        .any()
        .meta({
          description:
            'The array of <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_Subnet.html">Subnet</a> IDs used by the VPC configuration.',
        }),
    ),
    SecurityGroupIds: z.intersection(
      SecurityGroupIdsSchema,
      z
        .any()
        .meta({
          description:
            'The array of <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_SecurityGroup.html">SecurityGroup</a> IDs used by the VPC configuration.',
        }),
    ),
  })
  .meta({ description: 'Describes the parameters of a VPC used by the application.' })
  .meta({ ref: 'VpcConfiguration' })

export type VpcConfiguration = z.infer<typeof VpcConfigurationSchema>

export const AddApplicationVpcConfigurationRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z.any().meta({ description: 'The name of an existing application.' }),
    ),
    CurrentApplicationVersionId: z
      .intersection(
        ApplicationVersionIdSchema,
        z
          .any()
          .meta({
            description:
              'The version of the application to which you want to add the VPC configuration. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.',
          }),
      )
      .exactOptional(),
    VpcConfiguration: z.intersection(
      VpcConfigurationSchema,
      z.any().meta({ description: 'Description of the VPC to add to the application.' }),
    ),
    ConditionalToken: z
      .intersection(
        ConditionalTokenSchema,
        z
          .any()
          .meta({
            description:
              "A value you use to implement strong concurrency for application updates. You must provide the <code>ApplicationVersionID</code> or the <code>ConditionalToken</code>. You get the application's current <code>ConditionalToken</code> using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'AddApplicationVpcConfigurationRequest' })

export type AddApplicationVpcConfigurationRequest = z.infer<
  typeof AddApplicationVpcConfigurationRequestSchema
>

export const ApplicationDescriptionSchema = z
  .string()
  .min(0)
  .max(1024)
  .meta({ ref: 'ApplicationDescription' })

export type ApplicationDescription = z.infer<typeof ApplicationDescriptionSchema>

export const RuntimeEnvironmentSchema = z
  .enum([
    'SQL-1_0',
    'FLINK-1_6',
    'FLINK-1_8',
    'ZEPPELIN-FLINK-1_0',
    'FLINK-1_11',
    'FLINK-1_13',
    'ZEPPELIN-FLINK-2_0',
    'FLINK-1_15',
  ])
  .meta({ ref: 'RuntimeEnvironment' })

export type RuntimeEnvironment = z.infer<typeof RuntimeEnvironmentSchema>

export const ApplicationStatusSchema = z
  .enum([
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
  ])
  .meta({ ref: 'ApplicationStatus' })

export type ApplicationStatus = z.infer<typeof ApplicationStatusSchema>

export const TimestampSchema = z.iso.datetime({ offset: true }).meta({ ref: 'Timestamp' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const SqlApplicationConfigurationDescriptionSchema = z
  .object({
    InputDescriptions: z
      .intersection(
        InputDescriptionsSchema,
        z
          .any()
          .meta({
            description:
              'The array of <a>InputDescription</a> objects describing the input streams used by the application.',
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
              'The array of <a>OutputDescription</a> objects describing the destination streams used by the application.',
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
              'The array of <a>ReferenceDataSourceDescription</a> objects describing the reference data sources used by the application.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the inputs, outputs, and reference data sources for a SQL-based Kinesis Data Analytics application.',
  })
  .meta({ ref: 'SqlApplicationConfigurationDescription' })

export type SqlApplicationConfigurationDescription = z.infer<
  typeof SqlApplicationConfigurationDescriptionSchema
>

export const CodeContentTypeSchema = z
  .enum(['PLAINTEXT', 'ZIPFILE'])
  .meta({ ref: 'CodeContentType' })

export type CodeContentType = z.infer<typeof CodeContentTypeSchema>

export const TextContentSchema = z.string().min(0).max(102400).meta({ ref: 'TextContent' })

export type TextContent = z.infer<typeof TextContentSchema>

export const CodeMD5Schema = z.string().length(128).meta({ ref: 'CodeMD5' })

export type CodeMD5 = z.infer<typeof CodeMD5Schema>

export const CodeSizeSchema = z.int().min(0).max(52428800).meta({ ref: 'CodeSize' })

export type CodeSize = z.infer<typeof CodeSizeSchema>

export const ObjectVersionSchema = z.string().min(0).max(1024).meta({ ref: 'ObjectVersion' })

export type ObjectVersion = z.infer<typeof ObjectVersionSchema>

export const S3ApplicationCodeLocationDescriptionSchema = z
  .object({
    BucketARN: z.intersection(
      BucketARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) for the S3 bucket containing the application code.',
        }),
    ),
    FileKey: z.intersection(
      FileKeySchema,
      z.any().meta({ description: 'The file key for the object containing the application code.' }),
    ),
    ObjectVersion: z
      .intersection(
        ObjectVersionSchema,
        z.any().meta({ description: 'The version of the object containing the application code.' }),
      )
      .exactOptional(),
  })
  .meta({ description: "Describes the location of an application's code stored in an S3 bucket." })
  .meta({ ref: 'S3ApplicationCodeLocationDescription' })

export type S3ApplicationCodeLocationDescription = z.infer<
  typeof S3ApplicationCodeLocationDescriptionSchema
>

export const CodeContentDescriptionSchema = z
  .object({
    TextContent: z
      .intersection(TextContentSchema, z.any().meta({ description: 'The text-format code' }))
      .exactOptional(),
    CodeMD5: z
      .intersection(
        CodeMD5Schema,
        z.any().meta({ description: 'The checksum that can be used to validate zip-format code.' }),
      )
      .exactOptional(),
    CodeSize: z
      .intersection(
        CodeSizeSchema,
        z
          .any()
          .meta({
            description:
              'The size in bytes of the application code. Can be used to validate zip-format code.',
          }),
      )
      .exactOptional(),
    S3ApplicationCodeLocationDescription: z
      .intersection(
        S3ApplicationCodeLocationDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The S3 bucket Amazon Resource Name (ARN), file key, and object version of the application code stored in Amazon S3.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes details about the code of a Kinesis Data Analytics application.',
  })
  .meta({ ref: 'CodeContentDescription' })

export type CodeContentDescription = z.infer<typeof CodeContentDescriptionSchema>

export const ApplicationCodeConfigurationDescriptionSchema = z
  .object({
    CodeContentType: z.intersection(
      CodeContentTypeSchema,
      z.any().meta({ description: 'Specifies whether the code content is in text or zip format.' }),
    ),
    CodeContentDescription: z
      .intersection(
        CodeContentDescriptionSchema,
        z
          .any()
          .meta({
            description: 'Describes details about the location and format of the application code.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes code configuration for an application.' })
  .meta({ ref: 'ApplicationCodeConfigurationDescription' })

export type ApplicationCodeConfigurationDescription = z.infer<
  typeof ApplicationCodeConfigurationDescriptionSchema
>

export const ApplicationRestoreTypeSchema = z
  .enum([
    'SKIP_RESTORE_FROM_SNAPSHOT',
    'RESTORE_FROM_LATEST_SNAPSHOT',
    'RESTORE_FROM_CUSTOM_SNAPSHOT',
  ])
  .meta({ ref: 'ApplicationRestoreType' })

export type ApplicationRestoreType = z.infer<typeof ApplicationRestoreTypeSchema>

export const SnapshotNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.-]+/)
  .min(1)
  .max(256)
  .meta({ ref: 'SnapshotName' })

export type SnapshotName = z.infer<typeof SnapshotNameSchema>

export const ApplicationRestoreConfigurationSchema = z
  .object({
    ApplicationRestoreType: z.intersection(
      ApplicationRestoreTypeSchema,
      z.any().meta({ description: 'Specifies how the application should be restored.' }),
    ),
    SnapshotName: z
      .intersection(
        SnapshotNameSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of an existing snapshot of application state to use to restart an application. The application uses this value if <code>RESTORE_FROM_CUSTOM_SNAPSHOT</code> is specified for the <code>ApplicationRestoreType</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the method and snapshot to use when restarting an application using previously saved application state.',
  })
  .meta({ ref: 'ApplicationRestoreConfiguration' })

export type ApplicationRestoreConfiguration = z.infer<typeof ApplicationRestoreConfigurationSchema>

export const BooleanObjectSchema = z.boolean().meta({ ref: 'BooleanObject' })

export type BooleanObject = z.infer<typeof BooleanObjectSchema>

export const FlinkRunConfigurationSchema = z
  .object({
    AllowNonRestoredState: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              '<p>When restoring from a snapshot, specifies whether the runtime is allowed to skip a state that cannot be mapped to the new program. This will happen if the program is updated between snapshots to remove stateful parameters, and state data in the snapshot no longer corresponds to valid application data. For more information, see <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/ops/state/savepoints.html#allowing-non-restored-state"> Allowing Non-Restored State</a> in the <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/">Apache Flink documentation</a>.</p> <note> <p>This value defaults to <code>false</code>. If you update your application without specifying this parameter, <code>AllowNonRestoredState</code> will be set to <code>false</code>, even if it was previously set to <code>true</code>.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the starting parameters for a Flink-based Kinesis Data Analytics application.',
  })
  .meta({ ref: 'FlinkRunConfiguration' })

export type FlinkRunConfiguration = z.infer<typeof FlinkRunConfigurationSchema>

export const RunConfigurationDescriptionSchema = z
  .object({
    ApplicationRestoreConfigurationDescription: z
      .intersection(
        ApplicationRestoreConfigurationSchema,
        z
          .any()
          .meta({ description: 'Describes the restore behavior of a restarting application.' }),
      )
      .exactOptional(),
    FlinkRunConfigurationDescription: FlinkRunConfigurationSchema.exactOptional(),
  })
  .meta({
    description: 'Describes the starting properties for a Kinesis Data Analytics application.',
  })
  .meta({ ref: 'RunConfigurationDescription' })

export type RunConfigurationDescription = z.infer<typeof RunConfigurationDescriptionSchema>

export const ConfigurationTypeSchema = z
  .enum(['DEFAULT', 'CUSTOM'])
  .meta({ ref: 'ConfigurationType' })

export type ConfigurationType = z.infer<typeof ConfigurationTypeSchema>

export const CheckpointIntervalSchema = z.int().min(1).meta({ ref: 'CheckpointInterval' })

export type CheckpointInterval = z.infer<typeof CheckpointIntervalSchema>

export const MinPauseBetweenCheckpointsSchema = z
  .int()
  .min(0)
  .meta({ ref: 'MinPauseBetweenCheckpoints' })

export type MinPauseBetweenCheckpoints = z.infer<typeof MinPauseBetweenCheckpointsSchema>

export const CheckpointConfigurationDescriptionSchema = z
  .object({
    ConfigurationType: z
      .intersection(
        ConfigurationTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes whether the application uses the default checkpointing behavior in Kinesis Data Analytics. </p> <note> <p>If this value is set to <code>DEFAULT</code>, the application will use the following values, even if they are set to other values using APIs or application code:</p> <ul> <li> <p> <b>CheckpointingEnabled:</b> true</p> </li> <li> <p> <b>CheckpointInterval:</b> 60000</p> </li> <li> <p> <b>MinPauseBetweenCheckpoints:</b> 5000</p> </li> </ul> </note>',
          }),
      )
      .exactOptional(),
    CheckpointingEnabled: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes whether checkpointing is enabled for a Flink-based Kinesis Data Analytics application.</p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>CheckpointingEnabled</code> value of <code>true</code>, even if this value is set to another value using this API or in application code.</p> </note>',
          }),
      )
      .exactOptional(),
    CheckpointInterval: z
      .intersection(
        CheckpointIntervalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes the interval in milliseconds between checkpoint operations. </p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>CheckpointInterval</code> value of 60000, even if this value is set to another value using this API or in application code.</p> </note>',
          }),
      )
      .exactOptional(),
    MinPauseBetweenCheckpoints: z
      .intersection(
        MinPauseBetweenCheckpointsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes the minimum time in milliseconds after a checkpoint operation completes that a new checkpoint operation can start. </p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>MinPauseBetweenCheckpoints</code> value of 5000, even if this value is set using this API or in application code.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes checkpointing parameters for a Flink-based Kinesis Data Analytics application.',
  })
  .meta({ ref: 'CheckpointConfigurationDescription' })

export type CheckpointConfigurationDescription = z.infer<
  typeof CheckpointConfigurationDescriptionSchema
>

export const MetricsLevelSchema = z
  .enum(['APPLICATION', 'TASK', 'OPERATOR', 'PARALLELISM'])
  .meta({ ref: 'MetricsLevel' })

export type MetricsLevel = z.infer<typeof MetricsLevelSchema>

export const LogLevelSchema = z.enum(['INFO', 'WARN', 'ERROR', 'DEBUG']).meta({ ref: 'LogLevel' })

export type LogLevel = z.infer<typeof LogLevelSchema>

export const MonitoringConfigurationDescriptionSchema = z
  .object({
    ConfigurationType: z
      .intersection(
        ConfigurationTypeSchema,
        z
          .any()
          .meta({
            description:
              'Describes whether to use the default CloudWatch logging configuration for an application.',
          }),
      )
      .exactOptional(),
    MetricsLevel: z
      .intersection(
        MetricsLevelSchema,
        z
          .any()
          .meta({
            description: 'Describes the granularity of the CloudWatch Logs for an application.',
          }),
      )
      .exactOptional(),
    LogLevel: z
      .intersection(
        LogLevelSchema,
        z
          .any()
          .meta({
            description: 'Describes the verbosity of the CloudWatch Logs for an application.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes configuration parameters for CloudWatch logging for an application.',
  })
  .meta({ ref: 'MonitoringConfigurationDescription' })

export type MonitoringConfigurationDescription = z.infer<
  typeof MonitoringConfigurationDescriptionSchema
>

export const ParallelismSchema = z.int().min(1).meta({ ref: 'Parallelism' })

export type Parallelism = z.infer<typeof ParallelismSchema>

export const ParallelismPerKPUSchema = z.int().min(1).meta({ ref: 'ParallelismPerKPU' })

export type ParallelismPerKPU = z.infer<typeof ParallelismPerKPUSchema>

export const ParallelismConfigurationDescriptionSchema = z
  .object({
    ConfigurationType: z
      .intersection(
        ConfigurationTypeSchema,
        z
          .any()
          .meta({
            description:
              'Describes whether the application uses the default parallelism for the Kinesis Data Analytics service. ',
          }),
      )
      .exactOptional(),
    Parallelism: z
      .intersection(
        ParallelismSchema,
        z
          .any()
          .meta({
            description:
              'Describes the initial number of parallel tasks that a Flink-based Kinesis Data Analytics application can perform. If <code>AutoScalingEnabled</code> is set to True, then Kinesis Data Analytics can increase the <code>CurrentParallelism</code> value in response to application load. The service can increase <code>CurrentParallelism</code> up to the maximum parallelism, which is <code>ParalellismPerKPU</code> times the maximum KPUs for the application. The maximum KPUs for an application is 32 by default, and can be increased by requesting a limit increase. If application load is reduced, the service can reduce the <code>CurrentParallelism</code> value down to the <code>Parallelism</code> setting.',
          }),
      )
      .exactOptional(),
    ParallelismPerKPU: z
      .intersection(
        ParallelismPerKPUSchema,
        z
          .any()
          .meta({
            description:
              'Describes the number of parallel tasks that a Flink-based Kinesis Data Analytics application can perform per Kinesis Processing Unit (KPU) used by the application.',
          }),
      )
      .exactOptional(),
    CurrentParallelism: z
      .intersection(
        ParallelismSchema,
        z
          .any()
          .meta({
            description:
              'Describes the current number of parallel tasks that a Flink-based Kinesis Data Analytics application can perform. If <code>AutoScalingEnabled</code> is set to True, Kinesis Data Analytics can increase this value in response to application load. The service can increase this value up to the maximum parallelism, which is <code>ParalellismPerKPU</code> times the maximum KPUs for the application. The maximum KPUs for an application is 32 by default, and can be increased by requesting a limit increase. If application load is reduced, the service can reduce the <code>CurrentParallelism</code> value down to the <code>Parallelism</code> setting.',
          }),
      )
      .exactOptional(),
    AutoScalingEnabled: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              'Describes whether the Kinesis Data Analytics service can increase the parallelism of the application in response to increased throughput.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes parameters for how a Flink-based Kinesis Data Analytics application executes multiple tasks simultaneously.',
  })
  .meta({ ref: 'ParallelismConfigurationDescription' })

export type ParallelismConfigurationDescription = z.infer<
  typeof ParallelismConfigurationDescriptionSchema
>

export const JobPlanDescriptionSchema = z.string().meta({ ref: 'JobPlanDescription' })

export type JobPlanDescription = z.infer<typeof JobPlanDescriptionSchema>

export const FlinkApplicationConfigurationDescriptionSchema = z
  .object({
    CheckpointConfigurationDescription: z
      .intersection(
        CheckpointConfigurationDescriptionSchema,
        z
          .any()
          .meta({
            description:
              "Describes an application's checkpointing configuration. Checkpointing is the process of persisting application state for fault tolerance.",
          }),
      )
      .exactOptional(),
    MonitoringConfigurationDescription: z
      .intersection(
        MonitoringConfigurationDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'Describes configuration parameters for Amazon CloudWatch logging for an application.',
          }),
      )
      .exactOptional(),
    ParallelismConfigurationDescription: z
      .intersection(
        ParallelismConfigurationDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'Describes parameters for how an application executes multiple tasks simultaneously.',
          }),
      )
      .exactOptional(),
    JobPlanDescription: z
      .intersection(
        JobPlanDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The job plan for an application. For more information about the job plan, see <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/internals/job_scheduling.html">Jobs and Scheduling</a> in the <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/">Apache Flink Documentation</a>. To retrieve the job plan for the application, use the <a>DescribeApplicationRequest$IncludeAdditionalDetails</a> parameter of the <a>DescribeApplication</a> operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes configuration parameters for a Flink-based Kinesis Data Analytics application.',
  })
  .meta({ ref: 'FlinkApplicationConfigurationDescription' })

export type FlinkApplicationConfigurationDescription = z.infer<
  typeof FlinkApplicationConfigurationDescriptionSchema
>

export const PropertyValueSchema = z.string().min(1).max(2048).meta({ ref: 'PropertyValue' })

export type PropertyValue = z.infer<typeof PropertyValueSchema>

export const PropertyMapSchema = z
  .record(z.string(), PropertyValueSchema)
  .meta({ ref: 'PropertyMap' })

export type PropertyMap = z.infer<typeof PropertyMapSchema>

export const PropertyGroupSchema = z
  .object({
    PropertyGroupId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description: 'Describes the key of an application execution property key-value pair.',
        }),
    ),
    PropertyMap: z.intersection(
      PropertyMapSchema,
      z
        .any()
        .meta({
          description: 'Describes the value of an application execution property key-value pair.',
        }),
    ),
  })
  .meta({ description: 'Property key-value pairs passed into an application.' })
  .meta({ ref: 'PropertyGroup' })

export type PropertyGroup = z.infer<typeof PropertyGroupSchema>

export const PropertyGroupsSchema = z
  .array(PropertyGroupSchema)
  .max(50)
  .meta({ ref: 'PropertyGroups' })

export type PropertyGroups = z.infer<typeof PropertyGroupsSchema>

export const EnvironmentPropertyDescriptionsSchema = z
  .object({
    PropertyGroupDescriptions: z
      .intersection(
        PropertyGroupsSchema,
        z.any().meta({ description: 'Describes the execution property groups.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the execution properties for an Apache Flink runtime.' })
  .meta({ ref: 'EnvironmentPropertyDescriptions' })

export type EnvironmentPropertyDescriptions = z.infer<typeof EnvironmentPropertyDescriptionsSchema>

export const ApplicationSnapshotConfigurationDescriptionSchema = z
  .object({
    SnapshotsEnabled: z.intersection(
      BooleanObjectSchema,
      z
        .any()
        .meta({
          description:
            'Describes whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
        }),
    ),
  })
  .meta({
    description:
      'Describes whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
  })
  .meta({ ref: 'ApplicationSnapshotConfigurationDescription' })

export type ApplicationSnapshotConfigurationDescription = z.infer<
  typeof ApplicationSnapshotConfigurationDescriptionSchema
>

export const VpcConfigurationDescriptionsSchema = z
  .array(VpcConfigurationDescriptionSchema)
  .meta({ ref: 'VpcConfigurationDescriptions' })

export type VpcConfigurationDescriptions = z.infer<typeof VpcConfigurationDescriptionsSchema>

export const ZeppelinMonitoringConfigurationDescriptionSchema = z
  .object({
    LogLevel: z
      .intersection(
        LogLevelSchema,
        z
          .any()
          .meta({
            description: 'Describes the verbosity of the CloudWatch Logs for an application.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The monitoring configuration for Apache Zeppelin within a Kinesis Data Analytics Studio notebook.',
  })
  .meta({ ref: 'ZeppelinMonitoringConfigurationDescription' })

export type ZeppelinMonitoringConfigurationDescription = z.infer<
  typeof ZeppelinMonitoringConfigurationDescriptionSchema
>

export const DatabaseARNSchema = z
  .string()
  .regex(/arn:.*/)
  .min(1)
  .max(2048)
  .meta({ ref: 'DatabaseARN' })

export type DatabaseARN = z.infer<typeof DatabaseARNSchema>

export const GlueDataCatalogConfigurationDescriptionSchema = z
  .object({
    DatabaseARN: z.intersection(
      DatabaseARNSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the database.' }),
    ),
  })
  .meta({
    description:
      'The configuration of the Glue Data Catalog that you use for Apache Flink SQL queries and table API transforms that you write in an application.',
  })
  .meta({ ref: 'GlueDataCatalogConfigurationDescription' })

export type GlueDataCatalogConfigurationDescription = z.infer<
  typeof GlueDataCatalogConfigurationDescriptionSchema
>

export const CatalogConfigurationDescriptionSchema = z
  .object({
    GlueDataCatalogConfigurationDescription: z.intersection(
      GlueDataCatalogConfigurationDescriptionSchema,
      z
        .any()
        .meta({
          description:
            'The configuration parameters for the default Amazon Glue database. You use this database for SQL queries that you write in a Kinesis Data Analytics Studio notebook.',
        }),
    ),
  })
  .meta({
    description:
      'The configuration parameters for the default Amazon Glue database. You use this database for Apache Flink SQL queries and table API transforms that you write in a Kinesis Data Analytics Studio notebook.',
  })
  .meta({ ref: 'CatalogConfigurationDescription' })

export type CatalogConfigurationDescription = z.infer<typeof CatalogConfigurationDescriptionSchema>

export const BasePathSchema = z
  .string()
  .regex(/[a-zA-Z0-9\/!-_.*'()]+/)
  .min(1)
  .max(1024)
  .meta({ ref: 'BasePath' })

export type BasePath = z.infer<typeof BasePathSchema>

export const S3ContentBaseLocationDescriptionSchema = z
  .object({
    BucketARN: z.intersection(
      BucketARNSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the S3 bucket.' }),
    ),
    BasePath: z
      .intersection(
        BasePathSchema,
        z.any().meta({ description: 'The base path for the S3 bucket.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The description of the S3 base location that holds the application.' })
  .meta({ ref: 'S3ContentBaseLocationDescription' })

export type S3ContentBaseLocationDescription = z.infer<
  typeof S3ContentBaseLocationDescriptionSchema
>

export const DeployAsApplicationConfigurationDescriptionSchema = z
  .object({
    S3ContentLocationDescription: z.intersection(
      S3ContentBaseLocationDescriptionSchema,
      z
        .any()
        .meta({
          description:
            'The location that holds the data required to specify an Amazon Data Analytics application.',
        }),
    ),
  })
  .meta({
    description:
      'The configuration information required to deploy an Amazon Data Analytics Studio notebook as an application with durable state.',
  })
  .meta({ ref: 'DeployAsApplicationConfigurationDescription' })

export type DeployAsApplicationConfigurationDescription = z.infer<
  typeof DeployAsApplicationConfigurationDescriptionSchema
>

export const ArtifactTypeSchema = z.enum(['UDF', 'DEPENDENCY_JAR']).meta({ ref: 'ArtifactType' })

export type ArtifactType = z.infer<typeof ArtifactTypeSchema>

export const S3ContentLocationSchema = z
  .object({
    BucketARN: z.intersection(
      BucketARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) for the S3 bucket containing the application code.',
        }),
    ),
    FileKey: z.intersection(
      FileKeySchema,
      z.any().meta({ description: 'The file key for the object containing the application code.' }),
    ),
    ObjectVersion: z
      .intersection(
        ObjectVersionSchema,
        z.any().meta({ description: 'The version of the object containing the application code.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'For a Kinesis Data Analytics application provides a description of an Amazon S3 object, including the Amazon Resource Name (ARN) of the S3 bucket, the name of the Amazon S3 object that contains the data, and the version number of the Amazon S3 object that contains the data. ',
  })
  .meta({ ref: 'S3ContentLocation' })

export type S3ContentLocation = z.infer<typeof S3ContentLocationSchema>

export const MavenGroupIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.-]+/)
  .min(1)
  .max(256)
  .meta({ ref: 'MavenGroupId' })

export type MavenGroupId = z.infer<typeof MavenGroupIdSchema>

export const MavenArtifactIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.-]+/)
  .min(1)
  .max(256)
  .meta({ ref: 'MavenArtifactId' })

export type MavenArtifactId = z.infer<typeof MavenArtifactIdSchema>

export const MavenVersionSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.-]+/)
  .min(1)
  .max(256)
  .meta({ ref: 'MavenVersion' })

export type MavenVersion = z.infer<typeof MavenVersionSchema>

export const MavenReferenceSchema = z
  .object({
    GroupId: z.intersection(
      MavenGroupIdSchema,
      z.any().meta({ description: 'The group ID of the Maven reference.' }),
    ),
    ArtifactId: z.intersection(
      MavenArtifactIdSchema,
      z.any().meta({ description: 'The artifact ID of the Maven reference.' }),
    ),
    Version: z.intersection(
      MavenVersionSchema,
      z.any().meta({ description: 'The version of the Maven reference.' }),
    ),
  })
  .meta({
    description:
      'The information required to specify a Maven reference. You can use Maven references to specify dependency JAR files.',
  })
  .meta({ ref: 'MavenReference' })

export type MavenReference = z.infer<typeof MavenReferenceSchema>

export const CustomArtifactConfigurationDescriptionSchema = z
  .object({
    ArtifactType: z
      .intersection(
        ArtifactTypeSchema,
        z
          .any()
          .meta({
            description:
              ' <code>UDF</code> stands for user-defined functions. This type of artifact must be in an S3 bucket. A <code>DEPENDENCY_JAR</code> can be in either Maven or an S3 bucket.',
          }),
      )
      .exactOptional(),
    S3ContentLocationDescription: S3ContentLocationSchema.exactOptional(),
    MavenReferenceDescription: z
      .intersection(
        MavenReferenceSchema,
        z
          .any()
          .meta({ description: 'The parameters that are required to specify a Maven dependency.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies a dependency JAR or a JAR of user-defined functions.' })
  .meta({ ref: 'CustomArtifactConfigurationDescription' })

export type CustomArtifactConfigurationDescription = z.infer<
  typeof CustomArtifactConfigurationDescriptionSchema
>

export const CustomArtifactsConfigurationDescriptionListSchema = z
  .array(CustomArtifactConfigurationDescriptionSchema)
  .max(50)
  .meta({ ref: 'CustomArtifactsConfigurationDescriptionList' })

export type CustomArtifactsConfigurationDescriptionList = z.infer<
  typeof CustomArtifactsConfigurationDescriptionListSchema
>

export const ZeppelinApplicationConfigurationDescriptionSchema = z
  .object({
    MonitoringConfigurationDescription: z.intersection(
      ZeppelinMonitoringConfigurationDescriptionSchema,
      z
        .any()
        .meta({
          description: 'The monitoring configuration of a Kinesis Data Analytics Studio notebook.',
        }),
    ),
    CatalogConfigurationDescription: z
      .intersection(
        CatalogConfigurationDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Glue Data Catalog that is associated with the Kinesis Data Analytics Studio notebook.',
          }),
      )
      .exactOptional(),
    DeployAsApplicationConfigurationDescription: z
      .intersection(
        DeployAsApplicationConfigurationDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The parameters required to deploy a Kinesis Data Analytics Studio notebook as an application with durable state.',
          }),
      )
      .exactOptional(),
    CustomArtifactsConfigurationDescription: z
      .intersection(
        CustomArtifactsConfigurationDescriptionListSchema,
        z
          .any()
          .meta({
            description: 'Custom artifacts are dependency JARs and user-defined functions (UDF).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of a Kinesis Data Analytics Studio notebook.' })
  .meta({ ref: 'ZeppelinApplicationConfigurationDescription' })

export type ZeppelinApplicationConfigurationDescription = z.infer<
  typeof ZeppelinApplicationConfigurationDescriptionSchema
>

export const ApplicationConfigurationDescriptionSchema = z
  .object({
    SqlApplicationConfigurationDescription: z
      .intersection(
        SqlApplicationConfigurationDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The details about inputs, outputs, and reference data sources for a SQL-based Kinesis Data Analytics application.',
          }),
      )
      .exactOptional(),
    ApplicationCodeConfigurationDescription: z
      .intersection(
        ApplicationCodeConfigurationDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The details about the application code for a Flink-based Kinesis Data Analytics application.',
          }),
      )
      .exactOptional(),
    RunConfigurationDescription: z
      .intersection(
        RunConfigurationDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The details about the starting properties for a Kinesis Data Analytics application.',
          }),
      )
      .exactOptional(),
    FlinkApplicationConfigurationDescription: z
      .intersection(
        FlinkApplicationConfigurationDescriptionSchema,
        z
          .any()
          .meta({
            description: 'The details about a Flink-based Kinesis Data Analytics application.',
          }),
      )
      .exactOptional(),
    EnvironmentPropertyDescriptions: z
      .intersection(
        EnvironmentPropertyDescriptionsSchema,
        z
          .any()
          .meta({
            description:
              'Describes execution properties for a Flink-based Kinesis Data Analytics application.',
          }),
      )
      .exactOptional(),
    ApplicationSnapshotConfigurationDescription: z
      .intersection(
        ApplicationSnapshotConfigurationDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'Describes whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
          }),
      )
      .exactOptional(),
    VpcConfigurationDescriptions: z
      .intersection(
        VpcConfigurationDescriptionsSchema,
        z
          .any()
          .meta({
            description:
              'The array of descriptions of VPC configurations available to the application.',
          }),
      )
      .exactOptional(),
    ZeppelinApplicationConfigurationDescription: z
      .intersection(
        ZeppelinApplicationConfigurationDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The configuration parameters for a Kinesis Data Analytics Studio notebook.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes details about the application code and starting parameters for a Kinesis Data Analytics application.',
  })
  .meta({ ref: 'ApplicationConfigurationDescription' })

export type ApplicationConfigurationDescription = z.infer<
  typeof ApplicationConfigurationDescriptionSchema
>

export const ApplicationMaintenanceWindowStartTimeSchema = z
  .string()
  .regex(/([01][0-9]|2[0-3]):[0-5][0-9]/)
  .length(5)
  .meta({ ref: 'ApplicationMaintenanceWindowStartTime' })

export type ApplicationMaintenanceWindowStartTime = z.infer<
  typeof ApplicationMaintenanceWindowStartTimeSchema
>

export const ApplicationMaintenanceWindowEndTimeSchema = z
  .string()
  .regex(/([01][0-9]|2[0-3]):[0-5][0-9]/)
  .length(5)
  .meta({ ref: 'ApplicationMaintenanceWindowEndTime' })

export type ApplicationMaintenanceWindowEndTime = z.infer<
  typeof ApplicationMaintenanceWindowEndTimeSchema
>

export const ApplicationMaintenanceConfigurationDescriptionSchema = z
  .object({
    ApplicationMaintenanceWindowStartTime: z.intersection(
      ApplicationMaintenanceWindowStartTimeSchema,
      z.any().meta({ description: 'The start time for the maintenance window.' }),
    ),
    ApplicationMaintenanceWindowEndTime: z.intersection(
      ApplicationMaintenanceWindowEndTimeSchema,
      z.any().meta({ description: 'The end time for the maintenance window.' }),
    ),
  })
  .meta({ description: 'The details of the maintenance configuration for the application.' })
  .meta({ ref: 'ApplicationMaintenanceConfigurationDescription' })

export type ApplicationMaintenanceConfigurationDescription = z.infer<
  typeof ApplicationMaintenanceConfigurationDescriptionSchema
>

export const ApplicationModeSchema = z
  .enum(['STREAMING', 'INTERACTIVE'])
  .meta({ ref: 'ApplicationMode' })

export type ApplicationMode = z.infer<typeof ApplicationModeSchema>

export const ApplicationDetailSchema = z
  .object({
    ApplicationARN: z.intersection(
      ResourceARNSchema,
      z.any().meta({ description: 'The ARN of the application.' }),
    ),
    ApplicationDescription: z
      .intersection(
        ApplicationDescriptionSchema,
        z.any().meta({ description: 'The description of the application.' }),
      )
      .exactOptional(),
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z.any().meta({ description: 'The name of the application.' }),
    ),
    RuntimeEnvironment: z.intersection(
      RuntimeEnvironmentSchema,
      z.any().meta({ description: 'The runtime environment for the application.' }),
    ),
    ServiceExecutionRole: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the IAM role that the application uses to access external resources.',
          }),
      )
      .exactOptional(),
    ApplicationStatus: z.intersection(
      ApplicationStatusSchema,
      z.any().meta({ description: 'The status of the application.' }),
    ),
    ApplicationVersionId: z.intersection(
      ApplicationVersionIdSchema,
      z
        .any()
        .meta({
          description:
            'Provides the current application version. Kinesis Data Analytics updates the <code>ApplicationVersionId</code> each time you update the application.',
        }),
    ),
    CreateTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The current timestamp when the application was created.' }),
      )
      .exactOptional(),
    LastUpdateTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The current timestamp when the application was last updated.' }),
      )
      .exactOptional(),
    ApplicationConfigurationDescription: z
      .intersection(
        ApplicationConfigurationDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'Describes details about the application code and starting parameters for a Kinesis Data Analytics application.',
          }),
      )
      .exactOptional(),
    CloudWatchLoggingOptionDescriptions: z
      .intersection(
        CloudWatchLoggingOptionDescriptionsSchema,
        z
          .any()
          .meta({ description: 'Describes the application Amazon CloudWatch logging options.' }),
      )
      .exactOptional(),
    ApplicationMaintenanceConfigurationDescription: z
      .intersection(
        ApplicationMaintenanceConfigurationDescriptionSchema,
        z
          .any()
          .meta({
            description: 'The details of the maintenance configuration for the application.',
          }),
      )
      .exactOptional(),
    ApplicationVersionUpdatedFrom: z
      .intersection(
        ApplicationVersionIdSchema,
        z
          .any()
          .meta({
            description:
              'The previous application version before the latest application update. <a>RollbackApplication</a> reverts the application to this version.',
          }),
      )
      .exactOptional(),
    ApplicationVersionRolledBackFrom: z
      .intersection(
        ApplicationVersionIdSchema,
        z
          .any()
          .meta({
            description:
              'If you reverted the application using <a>RollbackApplication</a>, the application version when <code>RollbackApplication</code> was called.',
          }),
      )
      .exactOptional(),
    ConditionalToken: z
      .intersection(
        ConditionalTokenSchema,
        z
          .any()
          .meta({
            description: 'A value you use to implement strong concurrency for application updates.',
          }),
      )
      .exactOptional(),
    ApplicationVersionRolledBackTo: z
      .intersection(
        ApplicationVersionIdSchema,
        z
          .any()
          .meta({ description: 'The version to which you want to roll back the application.' }),
      )
      .exactOptional(),
    ApplicationMode: z
      .intersection(
        ApplicationModeSchema,
        z
          .any()
          .meta({
            description:
              'To create a Kinesis Data Analytics Studio notebook, you must set the mode to <code>INTERACTIVE</code>. However, for a Kinesis Data Analytics for Apache Flink application, the mode is optional.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the application, including the application Amazon Resource Name (ARN), status, latest version, and input and output configurations.',
  })
  .meta({ ref: 'ApplicationDetail' })

export type ApplicationDetail = z.infer<typeof ApplicationDetailSchema>

export const CreateApplicationResponseSchema = z
  .object({
    ApplicationDetail: z.intersection(
      ApplicationDetailSchema,
      z
        .any()
        .meta({
          description:
            'In response to your <code>CreateApplication</code> request, Kinesis Data Analytics returns a response with details of the application it created.',
        }),
    ),
  })
  .meta({ ref: 'CreateApplicationResponse' })

export type CreateApplicationResponse = z.infer<typeof CreateApplicationResponseSchema>

export const InputsSchema = z.array(InputSchema).meta({ ref: 'Inputs' })

export type Inputs = z.infer<typeof InputsSchema>

export const OutputsSchema = z.array(OutputSchema).meta({ ref: 'Outputs' })

export type Outputs = z.infer<typeof OutputsSchema>

export const ReferenceDataSourcesSchema = z
  .array(ReferenceDataSourceSchema)
  .meta({ ref: 'ReferenceDataSources' })

export type ReferenceDataSources = z.infer<typeof ReferenceDataSourcesSchema>

export const SqlApplicationConfigurationSchema = z
  .object({
    Inputs: z
      .intersection(
        InputsSchema,
        z
          .any()
          .meta({
            description:
              'The array of <a>Input</a> objects describing the input streams used by the application.',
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
              'The array of <a>Output</a> objects describing the destination streams used by the application.',
          }),
      )
      .exactOptional(),
    ReferenceDataSources: z
      .intersection(
        ReferenceDataSourcesSchema,
        z
          .any()
          .meta({
            description:
              'The array of <a>ReferenceDataSource</a> objects describing the reference data sources used by the application.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the inputs, outputs, and reference data sources for a SQL-based Kinesis Data Analytics application.',
  })
  .meta({ ref: 'SqlApplicationConfiguration' })

export type SqlApplicationConfiguration = z.infer<typeof SqlApplicationConfigurationSchema>

export const CheckpointConfigurationSchema = z
  .object({
    ConfigurationType: z.intersection(
      ConfigurationTypeSchema,
      z
        .any()
        .meta({
          description:
            "<p>Describes whether the application uses Kinesis Data Analytics' default checkpointing behavior. You must set this property to <code>CUSTOM</code> in order to set the <code>CheckpointingEnabled</code>, <code>CheckpointInterval</code>, or <code>MinPauseBetweenCheckpoints</code> parameters.</p> <note> <p>If this value is set to <code>DEFAULT</code>, the application will use the following values, even if they are set to other values using APIs or application code:</p> <ul> <li> <p> <b>CheckpointingEnabled:</b> true</p> </li> <li> <p> <b>CheckpointInterval:</b> 60000</p> </li> <li> <p> <b>MinPauseBetweenCheckpoints:</b> 5000</p> </li> </ul> </note>",
        }),
    ),
    CheckpointingEnabled: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes whether checkpointing is enabled for a Flink-based Kinesis Data Analytics application.</p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>CheckpointingEnabled</code> value of <code>true</code>, even if this value is set to another value using this API or in application code.</p> </note>',
          }),
      )
      .exactOptional(),
    CheckpointInterval: z
      .intersection(
        CheckpointIntervalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes the interval in milliseconds between checkpoint operations. </p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>CheckpointInterval</code> value of 60000, even if this value is set to another value using this API or in application code.</p> </note>',
          }),
      )
      .exactOptional(),
    MinPauseBetweenCheckpoints: z
      .intersection(
        MinPauseBetweenCheckpointsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes the minimum time in milliseconds after a checkpoint operation completes that a new checkpoint operation can start. If a checkpoint operation takes longer than the <code>CheckpointInterval</code>, the application otherwise performs continual checkpoint operations. For more information, see <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/ops/state/large_state_tuning.html#tuning-checkpointing"> Tuning Checkpointing</a> in the <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/">Apache Flink Documentation</a>.</p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>MinPauseBetweenCheckpoints</code> value of 5000, even if this value is set using this API or in application code.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes an application\'s checkpointing configuration. Checkpointing is the process of persisting application state for fault tolerance. For more information, see <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/concepts/programming-model.html#checkpoints-for-fault-tolerance"> Checkpoints for Fault Tolerance</a> in the <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/">Apache Flink Documentation</a>.',
  })
  .meta({ ref: 'CheckpointConfiguration' })

export type CheckpointConfiguration = z.infer<typeof CheckpointConfigurationSchema>

export const MonitoringConfigurationSchema = z
  .object({
    ConfigurationType: z.intersection(
      ConfigurationTypeSchema,
      z
        .any()
        .meta({
          description:
            'Describes whether to use the default CloudWatch logging configuration for an application. You must set this property to <code>CUSTOM</code> in order to set the <code>LogLevel</code> or <code>MetricsLevel</code> parameters.',
        }),
    ),
    MetricsLevel: z
      .intersection(
        MetricsLevelSchema,
        z
          .any()
          .meta({
            description:
              'Describes the granularity of the CloudWatch Logs for an application. The <code>Parallelism</code> level is not recommended for applications with a Parallelism over 64 due to excessive costs.',
          }),
      )
      .exactOptional(),
    LogLevel: z
      .intersection(
        LogLevelSchema,
        z
          .any()
          .meta({
            description: 'Describes the verbosity of the CloudWatch Logs for an application.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes configuration parameters for Amazon CloudWatch logging for an application. For more information about CloudWatch logging, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/java/monitoring-overview.html">Monitoring</a>.',
  })
  .meta({ ref: 'MonitoringConfiguration' })

export type MonitoringConfiguration = z.infer<typeof MonitoringConfigurationSchema>

export const ParallelismConfigurationSchema = z
  .object({
    ConfigurationType: z.intersection(
      ConfigurationTypeSchema,
      z
        .any()
        .meta({
          description:
            "Describes whether the application uses the default parallelism for the Kinesis Data Analytics service. You must set this property to <code>CUSTOM</code> in order to change your application's <code>AutoScalingEnabled</code>, <code>Parallelism</code>, or <code>ParallelismPerKPU</code> properties.",
        }),
    ),
    Parallelism: z
      .intersection(
        ParallelismSchema,
        z
          .any()
          .meta({
            description:
              'Describes the initial number of parallel tasks that a Flink-based Kinesis Data Analytics application can perform. If <code>AutoScalingEnabled</code> is set to True, Kinesis Data Analytics increases the <code>CurrentParallelism</code> value in response to application load. The service can increase the <code>CurrentParallelism</code> value up to the maximum parallelism, which is <code>ParalellismPerKPU</code> times the maximum KPUs for the application. The maximum KPUs for an application is 32 by default, and can be increased by requesting a limit increase. If application load is reduced, the service can reduce the <code>CurrentParallelism</code> value down to the <code>Parallelism</code> setting.',
          }),
      )
      .exactOptional(),
    ParallelismPerKPU: z
      .intersection(
        ParallelismPerKPUSchema,
        z
          .any()
          .meta({
            description:
              'Describes the number of parallel tasks that a Flink-based Kinesis Data Analytics application can perform per Kinesis Processing Unit (KPU) used by the application. For more information about KPUs, see <a href="http://aws.amazon.com/kinesis/data-analytics/pricing/">Amazon Kinesis Data Analytics Pricing</a>.',
          }),
      )
      .exactOptional(),
    AutoScalingEnabled: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              'Describes whether the Kinesis Data Analytics service can increase the parallelism of the application in response to increased throughput.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes parameters for how a Flink-based Kinesis Data Analytics application executes multiple tasks simultaneously. For more information about parallelism, see <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/dev/parallel.html">Parallel Execution</a> in the <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/">Apache Flink Documentation</a>.',
  })
  .meta({ ref: 'ParallelismConfiguration' })

export type ParallelismConfiguration = z.infer<typeof ParallelismConfigurationSchema>

export const FlinkApplicationConfigurationSchema = z
  .object({
    CheckpointConfiguration: z
      .intersection(
        CheckpointConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Describes an application\'s checkpointing configuration. Checkpointing is the process of persisting application state for fault tolerance. For more information, see <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/concepts/programming-model.html#checkpoints-for-fault-tolerance"> Checkpoints for Fault Tolerance</a> in the <a href="https://ci.apache.org/projects/flink/flink-docs-release-1.8/">Apache Flink Documentation</a>. ',
          }),
      )
      .exactOptional(),
    MonitoringConfiguration: z
      .intersection(
        MonitoringConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Describes configuration parameters for Amazon CloudWatch logging for an application.',
          }),
      )
      .exactOptional(),
    ParallelismConfiguration: z
      .intersection(
        ParallelismConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Describes parameters for how an application executes multiple tasks simultaneously.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes configuration parameters for a Flink-based Kinesis Data Analytics application or a Studio notebook.',
  })
  .meta({ ref: 'FlinkApplicationConfiguration' })

export type FlinkApplicationConfiguration = z.infer<typeof FlinkApplicationConfigurationSchema>

export const EnvironmentPropertiesSchema = z
  .object({
    PropertyGroups: z.intersection(
      PropertyGroupsSchema,
      z.any().meta({ description: 'Describes the execution property groups.' }),
    ),
  })
  .meta({
    description:
      'Describes execution properties for a Flink-based Kinesis Data Analytics application.',
  })
  .meta({ ref: 'EnvironmentProperties' })

export type EnvironmentProperties = z.infer<typeof EnvironmentPropertiesSchema>

export const ZipFileContentSchema = z.string().min(0).max(52428800).meta({ ref: 'ZipFileContent' })

export type ZipFileContent = z.infer<typeof ZipFileContentSchema>

export const CodeContentSchema = z
  .object({
    TextContent: z
      .intersection(
        TextContentSchema,
        z
          .any()
          .meta({
            description:
              'The text-format code for a Flink-based Kinesis Data Analytics application.',
          }),
      )
      .exactOptional(),
    ZipFileContent: z
      .intersection(
        ZipFileContentSchema,
        z
          .any()
          .meta({
            description:
              'The zip-format code for a Flink-based Kinesis Data Analytics application.',
          }),
      )
      .exactOptional(),
    S3ContentLocation: z
      .intersection(
        S3ContentLocationSchema,
        z
          .any()
          .meta({
            description:
              'Information about the Amazon S3 bucket that contains the application code.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies either the application code, or the location of the application code, for a Flink-based Kinesis Data Analytics application. ',
  })
  .meta({ ref: 'CodeContent' })

export type CodeContent = z.infer<typeof CodeContentSchema>

export const ApplicationCodeConfigurationSchema = z
  .object({
    CodeContent: z
      .intersection(
        CodeContentSchema,
        z.any().meta({ description: 'The location and type of the application code.' }),
      )
      .exactOptional(),
    CodeContentType: z.intersection(
      CodeContentTypeSchema,
      z.any().meta({ description: 'Specifies whether the code content is in text or zip format.' }),
    ),
  })
  .meta({ description: 'Describes code configuration for an application.' })
  .meta({ ref: 'ApplicationCodeConfiguration' })

export type ApplicationCodeConfiguration = z.infer<typeof ApplicationCodeConfigurationSchema>

export const ApplicationSnapshotConfigurationSchema = z
  .object({
    SnapshotsEnabled: z.intersection(
      BooleanObjectSchema,
      z
        .any()
        .meta({
          description:
            'Describes whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
        }),
    ),
  })
  .meta({
    description:
      'Describes whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
  })
  .meta({ ref: 'ApplicationSnapshotConfiguration' })

export type ApplicationSnapshotConfiguration = z.infer<
  typeof ApplicationSnapshotConfigurationSchema
>

export const VpcConfigurationsSchema = z
  .array(VpcConfigurationSchema)
  .meta({ ref: 'VpcConfigurations' })

export type VpcConfigurations = z.infer<typeof VpcConfigurationsSchema>

export const ZeppelinMonitoringConfigurationSchema = z
  .object({
    LogLevel: z.intersection(
      LogLevelSchema,
      z.any().meta({ description: 'The verbosity of the CloudWatch Logs for an application.' }),
    ),
  })
  .meta({
    description:
      'Describes configuration parameters for Amazon CloudWatch logging for a Kinesis Data Analytics Studio notebook. For more information about CloudWatch logging, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/java/monitoring-overview.html">Monitoring</a>.',
  })
  .meta({ ref: 'ZeppelinMonitoringConfiguration' })

export type ZeppelinMonitoringConfiguration = z.infer<typeof ZeppelinMonitoringConfigurationSchema>

export const GlueDataCatalogConfigurationSchema = z
  .object({
    DatabaseARN: z.intersection(
      DatabaseARNSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the database.' }),
    ),
  })
  .meta({
    description:
      'The configuration of the Glue Data Catalog that you use for Apache Flink SQL queries and table API transforms that you write in an application.',
  })
  .meta({ ref: 'GlueDataCatalogConfiguration' })

export type GlueDataCatalogConfiguration = z.infer<typeof GlueDataCatalogConfigurationSchema>

export const CatalogConfigurationSchema = z
  .object({
    GlueDataCatalogConfiguration: z.intersection(
      GlueDataCatalogConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The configuration parameters for the default Amazon Glue database. You use this database for Apache Flink SQL queries and table API transforms that you write in a Kinesis Data Analytics Studio notebook.',
        }),
    ),
  })
  .meta({
    description:
      'The configuration parameters for the default Amazon Glue database. You use this database for SQL queries that you write in a Kinesis Data Analytics Studio notebook.',
  })
  .meta({ ref: 'CatalogConfiguration' })

export type CatalogConfiguration = z.infer<typeof CatalogConfigurationSchema>

export const S3ContentBaseLocationSchema = z
  .object({
    BucketARN: z.intersection(
      BucketARNSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the S3 bucket.' }),
    ),
    BasePath: z
      .intersection(
        BasePathSchema,
        z.any().meta({ description: 'The base path for the S3 bucket.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The S3 bucket that holds the application information.' })
  .meta({ ref: 'S3ContentBaseLocation' })

export type S3ContentBaseLocation = z.infer<typeof S3ContentBaseLocationSchema>

export const DeployAsApplicationConfigurationSchema = z
  .object({
    S3ContentLocation: z.intersection(
      S3ContentBaseLocationSchema,
      z
        .any()
        .meta({
          description:
            'The description of an Amazon S3 object that contains the Amazon Data Analytics application, including the Amazon Resource Name (ARN) of the S3 bucket, the name of the Amazon S3 object that contains the data, and the version number of the Amazon S3 object that contains the data. ',
        }),
    ),
  })
  .meta({
    description:
      'The information required to deploy a Kinesis Data Analytics Studio notebook as an application with durable state.',
  })
  .meta({ ref: 'DeployAsApplicationConfiguration' })

export type DeployAsApplicationConfiguration = z.infer<
  typeof DeployAsApplicationConfigurationSchema
>

export const CustomArtifactConfigurationSchema = z
  .object({
    ArtifactType: z.intersection(
      ArtifactTypeSchema,
      z
        .any()
        .meta({
          description:
            ' <code>UDF</code> stands for user-defined functions. This type of artifact must be in an S3 bucket. A <code>DEPENDENCY_JAR</code> can be in either Maven or an S3 bucket.',
        }),
    ),
    S3ContentLocation: S3ContentLocationSchema.exactOptional(),
    MavenReference: z
      .intersection(
        MavenReferenceSchema,
        z
          .any()
          .meta({ description: 'The parameters required to fully specify a Maven reference.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies dependency JARs, as well as JAR files that contain user-defined functions (UDF).',
  })
  .meta({ ref: 'CustomArtifactConfiguration' })

export type CustomArtifactConfiguration = z.infer<typeof CustomArtifactConfigurationSchema>

export const CustomArtifactsConfigurationListSchema = z
  .array(CustomArtifactConfigurationSchema)
  .max(50)
  .meta({ ref: 'CustomArtifactsConfigurationList' })

export type CustomArtifactsConfigurationList = z.infer<
  typeof CustomArtifactsConfigurationListSchema
>

export const ZeppelinApplicationConfigurationSchema = z
  .object({
    MonitoringConfiguration: z
      .intersection(
        ZeppelinMonitoringConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The monitoring configuration of a Kinesis Data Analytics Studio notebook.',
          }),
      )
      .exactOptional(),
    CatalogConfiguration: z
      .intersection(
        CatalogConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Glue Data Catalog that you use in queries in a Kinesis Data Analytics Studio notebook.',
          }),
      )
      .exactOptional(),
    DeployAsApplicationConfiguration: z
      .intersection(
        DeployAsApplicationConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The information required to deploy a Kinesis Data Analytics Studio notebook as an application with durable state.',
          }),
      )
      .exactOptional(),
    CustomArtifactsConfiguration: z
      .intersection(
        CustomArtifactsConfigurationListSchema,
        z
          .any()
          .meta({
            description: 'Custom artifacts are dependency JARs and user-defined functions (UDF).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of a Kinesis Data Analytics Studio notebook.' })
  .meta({ ref: 'ZeppelinApplicationConfiguration' })

export type ZeppelinApplicationConfiguration = z.infer<
  typeof ZeppelinApplicationConfigurationSchema
>

export const ApplicationConfigurationSchema = z
  .object({
    SqlApplicationConfiguration: z
      .intersection(
        SqlApplicationConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The creation and update parameters for a SQL-based Kinesis Data Analytics application.',
          }),
      )
      .exactOptional(),
    FlinkApplicationConfiguration: z
      .intersection(
        FlinkApplicationConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The creation and update parameters for a Flink-based Kinesis Data Analytics application.',
          }),
      )
      .exactOptional(),
    EnvironmentProperties: z
      .intersection(
        EnvironmentPropertiesSchema,
        z
          .any()
          .meta({
            description:
              'Describes execution properties for a Flink-based Kinesis Data Analytics application.',
          }),
      )
      .exactOptional(),
    ApplicationCodeConfiguration: z
      .intersection(
        ApplicationCodeConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The code location and type parameters for a Flink-based Kinesis Data Analytics application.',
          }),
      )
      .exactOptional(),
    ApplicationSnapshotConfiguration: z
      .intersection(
        ApplicationSnapshotConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Describes whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
          }),
      )
      .exactOptional(),
    VpcConfigurations: z
      .intersection(
        VpcConfigurationsSchema,
        z
          .any()
          .meta({
            description:
              'The array of descriptions of VPC configurations available to the application.',
          }),
      )
      .exactOptional(),
    ZeppelinApplicationConfiguration: z
      .intersection(
        ZeppelinApplicationConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration parameters for a Kinesis Data Analytics Studio notebook.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Specifies the creation parameters for a Kinesis Data Analytics application.',
  })
  .meta({ ref: 'ApplicationConfiguration' })

export type ApplicationConfiguration = z.infer<typeof ApplicationConfigurationSchema>

export const CloudWatchLoggingOptionsSchema = z
  .array(CloudWatchLoggingOptionSchema)
  .meta({ ref: 'CloudWatchLoggingOptions' })

export type CloudWatchLoggingOptions = z.infer<typeof CloudWatchLoggingOptionsSchema>

export const TagKeySchema = z.string().min(1).max(128).meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256).meta({ ref: 'TagValue' })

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
      'A key-value pair (the value is optional) that you can define and assign to Amazon resources. If you specify a tag that already exists, the tag value is replaced with the value that you specify in the request. Note that the maximum number of application tags includes system tags. The maximum number of user-defined application tags is 50. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/java/how-tagging.html">Using Tagging</a>.',
  })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const TagsSchema = z.array(TagSchema).min(1).max(200).meta({ ref: 'Tags' })

export type Tags = z.infer<typeof TagsSchema>

export const CreateApplicationRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({
          description: 'The name of your application (for example, <code>sample-app</code>).',
        }),
    ),
    ApplicationDescription: z
      .intersection(
        ApplicationDescriptionSchema,
        z.any().meta({ description: 'A summary description of the application.' }),
      )
      .exactOptional(),
    RuntimeEnvironment: z.intersection(
      RuntimeEnvironmentSchema,
      z.any().meta({ description: 'The runtime environment for the application.' }),
    ),
    ServiceExecutionRole: z.intersection(
      RoleARNSchema,
      z
        .any()
        .meta({
          description:
            'The IAM role used by the application to access Kinesis data streams, Kinesis Data Firehose delivery streams, Amazon S3 objects, and other external resources.',
        }),
    ),
    ApplicationConfiguration: z
      .intersection(
        ApplicationConfigurationSchema,
        z.any().meta({ description: 'Use this parameter to configure the application.' }),
      )
      .exactOptional(),
    CloudWatchLoggingOptions: z
      .intersection(
        CloudWatchLoggingOptionsSchema,
        z
          .any()
          .meta({
            description:
              'Use this parameter to configure an Amazon CloudWatch log stream to monitor application configuration errors. ',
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
              'A list of one or more tags to assign to the application. A tag is a key-value pair that identifies an application. Note that the maximum number of application tags includes system tags. The maximum number of user-defined application tags is 50. For more information, see <a href="https://docs.aws.amazon.com/kinesisanalytics/latest/java/how-tagging.html">Using Tagging</a>.',
          }),
      )
      .exactOptional(),
    ApplicationMode: z
      .intersection(
        ApplicationModeSchema,
        z
          .any()
          .meta({
            description:
              'Use the <code>STREAMING</code> mode to create a Kinesis Data Analytics For Flink application. To create a Kinesis Data Analytics Studio notebook, use the <code>INTERACTIVE</code> mode.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateApplicationRequest' })

export type CreateApplicationRequest = z.infer<typeof CreateApplicationRequestSchema>

export const LimitExceededExceptionSchema = z.any().meta({ ref: 'LimitExceededException' })

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const TooManyTagsExceptionSchema = z.any().meta({ ref: 'TooManyTagsException' })

export type TooManyTagsException = z.infer<typeof TooManyTagsExceptionSchema>

export const UnsupportedOperationExceptionSchema = z
  .any()
  .meta({ ref: 'UnsupportedOperationException' })

export type UnsupportedOperationException = z.infer<typeof UnsupportedOperationExceptionSchema>

export const AuthorizedUrlSchema = z.string().min(1).max(2048).meta({ ref: 'AuthorizedUrl' })

export type AuthorizedUrl = z.infer<typeof AuthorizedUrlSchema>

export const CreateApplicationPresignedUrlResponseSchema = z
  .object({
    AuthorizedUrl: z
      .intersection(AuthorizedUrlSchema, z.any().meta({ description: 'The URL of the extension.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateApplicationPresignedUrlResponse' })

export type CreateApplicationPresignedUrlResponse = z.infer<
  typeof CreateApplicationPresignedUrlResponseSchema
>

export const UrlTypeSchema = z
  .enum(['FLINK_DASHBOARD_URL', 'ZEPPELIN_UI_URL'])
  .meta({ ref: 'UrlType' })

export type UrlType = z.infer<typeof UrlTypeSchema>

export const SessionExpirationDurationInSecondsSchema = z
  .int()
  .min(1800)
  .max(43200)
  .meta({ ref: 'SessionExpirationDurationInSeconds' })

export type SessionExpirationDurationInSeconds = z.infer<
  typeof SessionExpirationDurationInSecondsSchema
>

export const CreateApplicationPresignedUrlRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z.any().meta({ description: 'The name of the application.' }),
    ),
    UrlType: z.intersection(
      UrlTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of the extension for which to create and return a URL. Currently, the only valid extension URL type is <code>FLINK_DASHBOARD_URL</code>. ',
        }),
    ),
    SessionExpirationDurationInSeconds: z
      .intersection(
        SessionExpirationDurationInSecondsSchema,
        z
          .any()
          .meta({
            description: 'The duration in seconds for which the returned URL will be valid.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateApplicationPresignedUrlRequest' })

export type CreateApplicationPresignedUrlRequest = z.infer<
  typeof CreateApplicationPresignedUrlRequestSchema
>

export const CreateApplicationSnapshotResponseSchema = z
  .object({})
  .meta({ ref: 'CreateApplicationSnapshotResponse' })

export type CreateApplicationSnapshotResponse = z.infer<
  typeof CreateApplicationSnapshotResponseSchema
>

export const CreateApplicationSnapshotRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z.any().meta({ description: 'The name of an existing application' }),
    ),
    SnapshotName: z.intersection(
      SnapshotNameSchema,
      z.any().meta({ description: 'An identifier for the application snapshot.' }),
    ),
  })
  .meta({ ref: 'CreateApplicationSnapshotRequest' })

export type CreateApplicationSnapshotRequest = z.infer<
  typeof CreateApplicationSnapshotRequestSchema
>

export const DeleteApplicationResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteApplicationResponse' })

export type DeleteApplicationResponse = z.infer<typeof DeleteApplicationResponseSchema>

export const DeleteApplicationRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z.any().meta({ description: 'The name of the application to delete.' }),
    ),
    CreateTimestamp: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'Use the <code>DescribeApplication</code> operation to get this value.',
        }),
    ),
  })
  .meta({ ref: 'DeleteApplicationRequest' })

export type DeleteApplicationRequest = z.infer<typeof DeleteApplicationRequestSchema>

export const DeleteApplicationCloudWatchLoggingOptionResponseSchema = z
  .object({
    ApplicationARN: z
      .intersection(
        ResourceARNSchema,
        z.any().meta({ description: "The application's Amazon Resource Name (ARN)." }),
      )
      .exactOptional(),
    ApplicationVersionId: z
      .intersection(
        ApplicationVersionIdSchema,
        z
          .any()
          .meta({
            description:
              'The version ID of the application. Kinesis Data Analytics updates the <code>ApplicationVersionId</code> each time you change the CloudWatch logging options.',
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
              'The descriptions of the remaining CloudWatch logging options for the application.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteApplicationCloudWatchLoggingOptionResponse' })

export type DeleteApplicationCloudWatchLoggingOptionResponse = z.infer<
  typeof DeleteApplicationCloudWatchLoggingOptionResponseSchema
>

export const DeleteApplicationCloudWatchLoggingOptionRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z.any().meta({ description: 'The application name.' }),
    ),
    CurrentApplicationVersionId: z
      .intersection(
        ApplicationVersionIdSchema,
        z
          .any()
          .meta({
            description:
              'The version ID of the application. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You can retrieve the application version ID using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.',
          }),
      )
      .exactOptional(),
    CloudWatchLoggingOptionId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The <code>CloudWatchLoggingOptionId</code> of the Amazon CloudWatch logging option to delete. You can get the <code>CloudWatchLoggingOptionId</code> by using the <a>DescribeApplication</a> operation. ',
        }),
    ),
    ConditionalToken: z
      .intersection(
        ConditionalTokenSchema,
        z
          .any()
          .meta({
            description:
              "A value you use to implement strong concurrency for application updates. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You get the application's current <code>ConditionalToken</code> using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteApplicationCloudWatchLoggingOptionRequest' })

export type DeleteApplicationCloudWatchLoggingOptionRequest = z.infer<
  typeof DeleteApplicationCloudWatchLoggingOptionRequestSchema
>

export const DeleteApplicationInputProcessingConfigurationResponseSchema = z
  .object({
    ApplicationARN: z
      .intersection(
        ResourceARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the application.' }),
      )
      .exactOptional(),
    ApplicationVersionId: z
      .intersection(
        ApplicationVersionIdSchema,
        z.any().meta({ description: 'The current application version ID.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteApplicationInputProcessingConfigurationResponse' })

export type DeleteApplicationInputProcessingConfigurationResponse = z.infer<
  typeof DeleteApplicationInputProcessingConfigurationResponseSchema
>

export const DeleteApplicationInputProcessingConfigurationRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z.any().meta({ description: 'The name of the application.' }),
    ),
    CurrentApplicationVersionId: z.intersection(
      ApplicationVersionIdSchema,
      z
        .any()
        .meta({
          description:
            'The application version. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned. ',
        }),
    ),
    InputId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the input configuration from which to delete the input processing configuration. You can get a list of the input IDs for an application by using the <a>DescribeApplication</a> operation.',
        }),
    ),
  })
  .meta({ ref: 'DeleteApplicationInputProcessingConfigurationRequest' })

export type DeleteApplicationInputProcessingConfigurationRequest = z.infer<
  typeof DeleteApplicationInputProcessingConfigurationRequestSchema
>

export const DeleteApplicationOutputResponseSchema = z
  .object({
    ApplicationARN: z
      .intersection(
        ResourceARNSchema,
        z.any().meta({ description: 'The application Amazon Resource Name (ARN).' }),
      )
      .exactOptional(),
    ApplicationVersionId: z
      .intersection(
        ApplicationVersionIdSchema,
        z.any().meta({ description: 'The current application version ID.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteApplicationOutputResponse' })

export type DeleteApplicationOutputResponse = z.infer<typeof DeleteApplicationOutputResponseSchema>

export const DeleteApplicationOutputRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z.any().meta({ description: 'The application name.' }),
    ),
    CurrentApplicationVersionId: z.intersection(
      ApplicationVersionIdSchema,
      z
        .any()
        .meta({
          description:
            'The application version. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned. ',
        }),
    ),
    OutputId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the configuration to delete. Each output configuration that is added to the application (either when the application is created or later) using the <a>AddApplicationOutput</a> operation has a unique ID. You need to provide the ID to uniquely identify the output configuration that you want to delete from the application configuration. You can use the <a>DescribeApplication</a> operation to get the specific <code>OutputId</code>. ',
        }),
    ),
  })
  .meta({ ref: 'DeleteApplicationOutputRequest' })

export type DeleteApplicationOutputRequest = z.infer<typeof DeleteApplicationOutputRequestSchema>

export const DeleteApplicationReferenceDataSourceResponseSchema = z
  .object({
    ApplicationARN: z
      .intersection(
        ResourceARNSchema,
        z.any().meta({ description: 'The application Amazon Resource Name (ARN).' }),
      )
      .exactOptional(),
    ApplicationVersionId: z
      .intersection(
        ApplicationVersionIdSchema,
        z.any().meta({ description: 'The updated version ID of the application.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteApplicationReferenceDataSourceResponse' })

export type DeleteApplicationReferenceDataSourceResponse = z.infer<
  typeof DeleteApplicationReferenceDataSourceResponseSchema
>

export const DeleteApplicationReferenceDataSourceRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z.any().meta({ description: 'The name of an existing application.' }),
    ),
    CurrentApplicationVersionId: z.intersection(
      ApplicationVersionIdSchema,
      z
        .any()
        .meta({
          description:
            'The current application version. You can use the <a>DescribeApplication</a> operation to get the current application version. If the version specified is not the current version, the <code>ConcurrentModificationException</code> is returned.',
        }),
    ),
    ReferenceId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the reference data source. When you add a reference data source to your application using the <a>AddApplicationReferenceDataSource</a>, Kinesis Data Analytics assigns an ID. You can use the <a>DescribeApplication</a> operation to get the reference ID. ',
        }),
    ),
  })
  .meta({ ref: 'DeleteApplicationReferenceDataSourceRequest' })

export type DeleteApplicationReferenceDataSourceRequest = z.infer<
  typeof DeleteApplicationReferenceDataSourceRequestSchema
>

export const DeleteApplicationSnapshotResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteApplicationSnapshotResponse' })

export type DeleteApplicationSnapshotResponse = z.infer<
  typeof DeleteApplicationSnapshotResponseSchema
>

export const DeleteApplicationSnapshotRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z.any().meta({ description: 'The name of an existing application.' }),
    ),
    SnapshotName: z.intersection(
      SnapshotNameSchema,
      z.any().meta({ description: 'The identifier for the snapshot delete.' }),
    ),
    SnapshotCreationTimestamp: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The creation timestamp of the application snapshot to delete. You can retrieve this value using or .',
        }),
    ),
  })
  .meta({ ref: 'DeleteApplicationSnapshotRequest' })

export type DeleteApplicationSnapshotRequest = z.infer<
  typeof DeleteApplicationSnapshotRequestSchema
>

export const DeleteApplicationVpcConfigurationResponseSchema = z
  .object({
    ApplicationARN: z
      .intersection(
        ResourceARNSchema,
        z.any().meta({ description: 'The ARN of the Kinesis Data Analytics application.' }),
      )
      .exactOptional(),
    ApplicationVersionId: z
      .intersection(
        ApplicationVersionIdSchema,
        z.any().meta({ description: 'The updated version ID of the application.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteApplicationVpcConfigurationResponse' })

export type DeleteApplicationVpcConfigurationResponse = z.infer<
  typeof DeleteApplicationVpcConfigurationResponseSchema
>

export const DeleteApplicationVpcConfigurationRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z.any().meta({ description: 'The name of an existing application.' }),
    ),
    CurrentApplicationVersionId: z
      .intersection(
        ApplicationVersionIdSchema,
        z
          .any()
          .meta({
            description:
              'The current application version ID. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You can retrieve the application version ID using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.',
          }),
      )
      .exactOptional(),
    VpcConfigurationId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The ID of the VPC configuration to delete.' }),
    ),
    ConditionalToken: z
      .intersection(
        ConditionalTokenSchema,
        z
          .any()
          .meta({
            description:
              "A value you use to implement strong concurrency for application updates. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You get the application's current <code>ConditionalToken</code> using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteApplicationVpcConfigurationRequest' })

export type DeleteApplicationVpcConfigurationRequest = z.infer<
  typeof DeleteApplicationVpcConfigurationRequestSchema
>

export const DescribeApplicationResponseSchema = z
  .object({
    ApplicationDetail: z.intersection(
      ApplicationDetailSchema,
      z
        .any()
        .meta({
          description:
            "Provides a description of the application, such as the application's Amazon Resource Name (ARN), status, and latest version.",
        }),
    ),
  })
  .meta({ ref: 'DescribeApplicationResponse' })

export type DescribeApplicationResponse = z.infer<typeof DescribeApplicationResponseSchema>

export const DescribeApplicationRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z.any().meta({ description: 'The name of the application.' }),
    ),
    IncludeAdditionalDetails: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              "Displays verbose information about a Kinesis Data Analytics application, including the application's job plan.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeApplicationRequest' })

export type DescribeApplicationRequest = z.infer<typeof DescribeApplicationRequestSchema>

export const SnapshotStatusSchema = z
  .enum(['CREATING', 'READY', 'DELETING', 'FAILED'])
  .meta({ ref: 'SnapshotStatus' })

export type SnapshotStatus = z.infer<typeof SnapshotStatusSchema>

export const SnapshotDetailsSchema = z
  .object({
    SnapshotName: z.intersection(
      SnapshotNameSchema,
      z.any().meta({ description: 'The identifier for the application snapshot.' }),
    ),
    SnapshotStatus: z.intersection(
      SnapshotStatusSchema,
      z.any().meta({ description: 'The status of the application snapshot.' }),
    ),
    ApplicationVersionId: z.intersection(
      ApplicationVersionIdSchema,
      z
        .any()
        .meta({ description: 'The current application version ID when the snapshot was created.' }),
    ),
    SnapshotCreationTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The timestamp of the application snapshot.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides details about a snapshot of application state.' })
  .meta({ ref: 'SnapshotDetails' })

export type SnapshotDetails = z.infer<typeof SnapshotDetailsSchema>

export const DescribeApplicationSnapshotResponseSchema = z
  .object({
    SnapshotDetails: z.intersection(
      SnapshotDetailsSchema,
      z
        .any()
        .meta({ description: 'An object containing information about the application snapshot.' }),
    ),
  })
  .meta({ ref: 'DescribeApplicationSnapshotResponse' })

export type DescribeApplicationSnapshotResponse = z.infer<
  typeof DescribeApplicationSnapshotResponseSchema
>

export const DescribeApplicationSnapshotRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z.any().meta({ description: 'The name of an existing application.' }),
    ),
    SnapshotName: z.intersection(
      SnapshotNameSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of an application snapshot. You can retrieve this value using .',
        }),
    ),
  })
  .meta({ ref: 'DescribeApplicationSnapshotRequest' })

export type DescribeApplicationSnapshotRequest = z.infer<
  typeof DescribeApplicationSnapshotRequestSchema
>

export const DescribeApplicationVersionResponseSchema = z
  .object({ ApplicationVersionDetail: ApplicationDetailSchema.exactOptional() })
  .meta({ ref: 'DescribeApplicationVersionResponse' })

export type DescribeApplicationVersionResponse = z.infer<
  typeof DescribeApplicationVersionResponseSchema
>

export const DescribeApplicationVersionRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the application for which you want to get the version description.',
        }),
    ),
    ApplicationVersionId: z.intersection(
      ApplicationVersionIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the application version for which you want to get the description.',
        }),
    ),
  })
  .meta({ ref: 'DescribeApplicationVersionRequest' })

export type DescribeApplicationVersionRequest = z.infer<
  typeof DescribeApplicationVersionRequestSchema
>

export const ParsedInputRecordFieldSchema = z.string().meta({ ref: 'ParsedInputRecordField' })

export type ParsedInputRecordField = z.infer<typeof ParsedInputRecordFieldSchema>

export const ParsedInputRecordSchema = z
  .array(ParsedInputRecordFieldSchema)
  .meta({ ref: 'ParsedInputRecord' })

export type ParsedInputRecord = z.infer<typeof ParsedInputRecordSchema>

export const ParsedInputRecordsSchema = z
  .array(ParsedInputRecordSchema)
  .meta({ ref: 'ParsedInputRecords' })

export type ParsedInputRecords = z.infer<typeof ParsedInputRecordsSchema>

export const ProcessedInputRecordSchema = z.string().meta({ ref: 'ProcessedInputRecord' })

export type ProcessedInputRecord = z.infer<typeof ProcessedInputRecordSchema>

export const ProcessedInputRecordsSchema = z
  .array(ProcessedInputRecordSchema)
  .meta({ ref: 'ProcessedInputRecords' })

export type ProcessedInputRecords = z.infer<typeof ProcessedInputRecordsSchema>

export const RawInputRecordSchema = z.string().meta({ ref: 'RawInputRecord' })

export type RawInputRecord = z.infer<typeof RawInputRecordSchema>

export const RawInputRecordsSchema = z.array(RawInputRecordSchema).meta({ ref: 'RawInputRecords' })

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
              'The schema inferred from the streaming source. It identifies the format of the data in the streaming source and how each data element maps to corresponding columns in the in-application stream that you can create.',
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
              'The stream data that was modified by the processor specified in the <code>InputProcessingConfiguration</code> parameter.',
          }),
      )
      .exactOptional(),
    RawInputRecords: z
      .intersection(
        RawInputRecordsSchema,
        z.any().meta({ description: 'The raw stream data that was sampled to infer the schema.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DiscoverInputSchemaResponse' })

export type DiscoverInputSchemaResponse = z.infer<typeof DiscoverInputSchemaResponseSchema>

export const S3ConfigurationSchema = z
  .object({
    BucketARN: z.intersection(
      BucketARNSchema,
      z.any().meta({ description: 'The ARN of the S3 bucket that contains the data.' }),
    ),
    FileKey: z.intersection(
      FileKeySchema,
      z.any().meta({ description: 'The name of the object that contains the data.' }),
    ),
  })
  .meta({
    description:
      'For a SQL-based Kinesis Data Analytics application, provides a description of an Amazon S3 data source, including the Amazon Resource Name (ARN) of the S3 bucket and the name of the Amazon S3 object that contains the data.',
  })
  .meta({ ref: 'S3Configuration' })

export type S3Configuration = z.infer<typeof S3ConfigurationSchema>

export const DiscoverInputSchemaRequestSchema = z
  .object({
    ResourceARN: z
      .intersection(
        ResourceARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the streaming source.' }),
      )
      .exactOptional(),
    ServiceExecutionRole: z.intersection(
      RoleARNSchema,
      z
        .any()
        .meta({ description: 'The ARN of the role that is used to access the streaming source.' }),
    ),
    InputStartingPositionConfiguration: z
      .intersection(
        InputStartingPositionConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The point at which you want Kinesis Data Analytics to start reading records from the specified streaming source discovery purposes.',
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
              'The <a>InputProcessingConfiguration</a> to use to preprocess the records before discovering the schema of the records.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DiscoverInputSchemaRequest' })

export type DiscoverInputSchemaRequest = z.infer<typeof DiscoverInputSchemaRequestSchema>

export const UnableToDetectSchemaExceptionSchema = z
  .any()
  .meta({ ref: 'UnableToDetectSchemaException' })

export type UnableToDetectSchemaException = z.infer<typeof UnableToDetectSchemaExceptionSchema>

export const ResourceProvisionedThroughputExceededExceptionSchema = z
  .any()
  .meta({ ref: 'ResourceProvisionedThroughputExceededException' })

export type ResourceProvisionedThroughputExceededException = z.infer<
  typeof ResourceProvisionedThroughputExceededExceptionSchema
>

export const ServiceUnavailableExceptionSchema = z
  .any()
  .meta({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const SnapshotSummariesSchema = z
  .array(SnapshotDetailsSchema)
  .meta({ ref: 'SnapshotSummaries' })

export type SnapshotSummaries = z.infer<typeof SnapshotSummariesSchema>

export const NextTokenSchema = z.string().min(1).max(512).meta({ ref: 'NextToken' })

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListApplicationSnapshotsResponseSchema = z
  .object({
    SnapshotSummaries: z
      .intersection(
        SnapshotSummariesSchema,
        z
          .any()
          .meta({
            description:
              'A collection of objects containing information about the application snapshots.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token for the next set of results, or <code>null</code> if there are no additional results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListApplicationSnapshotsResponse' })

export type ListApplicationSnapshotsResponse = z.infer<
  typeof ListApplicationSnapshotsResponseSchema
>

export const ListSnapshotsInputLimitSchema = z
  .int()
  .min(1)
  .max(50)
  .meta({ ref: 'ListSnapshotsInputLimit' })

export type ListSnapshotsInputLimit = z.infer<typeof ListSnapshotsInputLimitSchema>

export const ListApplicationSnapshotsRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z.any().meta({ description: 'The name of an existing application.' }),
    ),
    Limit: z
      .intersection(
        ListSnapshotsInputLimitSchema,
        z.any().meta({ description: 'The maximum number of application snapshots to list.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              "Use this parameter if you receive a <code>NextToken</code> response in a previous request that indicates that there is more output available. Set it to the value of the previous call's <code>NextToken</code> response to indicate where the output should continue from. ",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListApplicationSnapshotsRequest' })

export type ListApplicationSnapshotsRequest = z.infer<typeof ListApplicationSnapshotsRequestSchema>

export const ApplicationVersionSummarySchema = z
  .object({
    ApplicationVersionId: z.intersection(
      ApplicationVersionIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the application version. Kinesis Data Analytics updates the <code>ApplicationVersionId</code> each time you update the application.',
        }),
    ),
    ApplicationStatus: z.intersection(
      ApplicationStatusSchema,
      z.any().meta({ description: 'The status of the application.' }),
    ),
  })
  .meta({ description: 'The summary of the application version.' })
  .meta({ ref: 'ApplicationVersionSummary' })

export type ApplicationVersionSummary = z.infer<typeof ApplicationVersionSummarySchema>

export const ApplicationVersionSummariesSchema = z
  .array(ApplicationVersionSummarySchema)
  .meta({ ref: 'ApplicationVersionSummaries' })

export type ApplicationVersionSummaries = z.infer<typeof ApplicationVersionSummariesSchema>

export const ListApplicationVersionsResponseSchema = z
  .object({
    ApplicationVersionSummaries: z
      .intersection(
        ApplicationVersionSummariesSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of the application versions and the associated configuration summaries. The list includes application versions that were rolled back.</p> <p>To get the complete description of a specific application version, invoke the <a>DescribeApplicationVersion</a> operation.</p>',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token for the next set of results, or <code>null</code> if there are no additional results. To retrieve the next set of items, pass this token into a subsequent invocation of this operation. For more information about pagination, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/pagination.html">Using the Amazon Command Line Interface\'s Pagination Options</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListApplicationVersionsResponse' })

export type ListApplicationVersionsResponse = z.infer<typeof ListApplicationVersionsResponseSchema>

export const ListApplicationVersionsInputLimitSchema = z
  .int()
  .min(1)
  .max(50)
  .meta({ ref: 'ListApplicationVersionsInputLimit' })

export type ListApplicationVersionsInputLimit = z.infer<
  typeof ListApplicationVersionsInputLimitSchema
>

export const ListApplicationVersionsRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the application for which you want to list all versions.',
        }),
    ),
    Limit: z
      .intersection(
        ListApplicationVersionsInputLimitSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of versions to list in this invocation of the operation.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If a previous invocation of this operation returned a pagination token, pass it into this value to retrieve the next set of results. For more information about pagination, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/pagination.html">Using the Amazon Command Line Interface\'s Pagination Options</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListApplicationVersionsRequest' })

export type ListApplicationVersionsRequest = z.infer<typeof ListApplicationVersionsRequestSchema>

export const ApplicationSummarySchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z.any().meta({ description: 'The name of the application.' }),
    ),
    ApplicationARN: z.intersection(
      ResourceARNSchema,
      z.any().meta({ description: 'The ARN of the application.' }),
    ),
    ApplicationStatus: z.intersection(
      ApplicationStatusSchema,
      z.any().meta({ description: 'The status of the application.' }),
    ),
    ApplicationVersionId: z.intersection(
      ApplicationVersionIdSchema,
      z.any().meta({ description: 'Provides the current application version.' }),
    ),
    RuntimeEnvironment: z.intersection(
      RuntimeEnvironmentSchema,
      z.any().meta({ description: 'The runtime environment for the application.' }),
    ),
    ApplicationMode: z
      .intersection(
        ApplicationModeSchema,
        z
          .any()
          .meta({
            description:
              'For a Kinesis Data Analytics for Apache Flink application, the mode is <code>STREAMING</code>. For a Kinesis Data Analytics Studio notebook, it is <code>INTERACTIVE</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides application summary information, including the application Amazon Resource Name (ARN), name, and status.',
  })
  .meta({ ref: 'ApplicationSummary' })

export type ApplicationSummary = z.infer<typeof ApplicationSummarySchema>

export const ApplicationSummariesSchema = z
  .array(ApplicationSummarySchema)
  .meta({ ref: 'ApplicationSummaries' })

export type ApplicationSummaries = z.infer<typeof ApplicationSummariesSchema>

export const ListApplicationsResponseSchema = z
  .object({
    ApplicationSummaries: z.intersection(
      ApplicationSummariesSchema,
      z.any().meta({ description: 'A list of <code>ApplicationSummary</code> objects.' }),
    ),
    NextToken: z
      .intersection(
        ApplicationNameSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token for the next set of results, or <code>null</code> if there are no additional results. Pass this token into a subsequent command to retrieve the next set of items For more information about pagination, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/pagination.html">Using the Amazon Command Line Interface\'s Pagination Options</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListApplicationsResponse' })

export type ListApplicationsResponse = z.infer<typeof ListApplicationsResponseSchema>

export const ListApplicationsInputLimitSchema = z
  .int()
  .min(1)
  .max(50)
  .meta({ ref: 'ListApplicationsInputLimit' })

export type ListApplicationsInputLimit = z.infer<typeof ListApplicationsInputLimitSchema>

export const ListApplicationsRequestSchema = z
  .object({
    Limit: z
      .intersection(
        ListApplicationsInputLimitSchema,
        z.any().meta({ description: 'The maximum number of applications to list.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        ApplicationNameSchema,
        z
          .any()
          .meta({
            description:
              'If a previous command returned a pagination token, pass it into this value to retrieve the next set of results. For more information about pagination, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/pagination.html">Using the Amazon Command Line Interface\'s Pagination Options</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListApplicationsRequest' })

export type ListApplicationsRequest = z.infer<typeof ListApplicationsRequestSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
    Tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'The key-value tags assigned to the application.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const KinesisAnalyticsARNSchema = z
  .string()
  .regex(/arn:.*/)
  .min(1)
  .max(2048)
  .meta({ ref: 'KinesisAnalyticsARN' })

export type KinesisAnalyticsARN = z.infer<typeof KinesisAnalyticsARNSchema>

export const ListTagsForResourceRequestSchema = z
  .object({
    ResourceARN: z.intersection(
      KinesisAnalyticsARNSchema,
      z.any().meta({ description: 'The ARN of the application for which to retrieve tags.' }),
    ),
  })
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const RollbackApplicationResponseSchema = z
  .object({ ApplicationDetail: ApplicationDetailSchema })
  .meta({ ref: 'RollbackApplicationResponse' })

export type RollbackApplicationResponse = z.infer<typeof RollbackApplicationResponseSchema>

export const RollbackApplicationRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z.any().meta({ description: 'The name of the application.' }),
    ),
    CurrentApplicationVersionId: z.intersection(
      ApplicationVersionIdSchema,
      z
        .any()
        .meta({
          description:
            'The current application version ID. You can retrieve the application version ID using <a>DescribeApplication</a>.',
        }),
    ),
  })
  .meta({ ref: 'RollbackApplicationRequest' })

export type RollbackApplicationRequest = z.infer<typeof RollbackApplicationRequestSchema>

export const StartApplicationResponseSchema = z.object({}).meta({ ref: 'StartApplicationResponse' })

export type StartApplicationResponse = z.infer<typeof StartApplicationResponseSchema>

export const SqlRunConfigurationSchema = z
  .object({
    InputId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The input source ID. You can get this ID by calling the <a>DescribeApplication</a> operation. ',
        }),
    ),
    InputStartingPositionConfiguration: z.intersection(
      InputStartingPositionConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The point at which you want the application to start processing records from the streaming source. ',
        }),
    ),
  })
  .meta({
    description:
      'Describes the starting parameters for a SQL-based Kinesis Data Analytics application.',
  })
  .meta({ ref: 'SqlRunConfiguration' })

export type SqlRunConfiguration = z.infer<typeof SqlRunConfigurationSchema>

export const SqlRunConfigurationsSchema = z
  .array(SqlRunConfigurationSchema)
  .meta({ ref: 'SqlRunConfigurations' })

export type SqlRunConfigurations = z.infer<typeof SqlRunConfigurationsSchema>

export const RunConfigurationSchema = z
  .object({
    FlinkRunConfiguration: z
      .intersection(
        FlinkRunConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Describes the starting parameters for a Flink-based Kinesis Data Analytics application.',
          }),
      )
      .exactOptional(),
    SqlRunConfigurations: z
      .intersection(
        SqlRunConfigurationsSchema,
        z
          .any()
          .meta({
            description:
              'Describes the starting parameters for a SQL-based Kinesis Data Analytics application application.',
          }),
      )
      .exactOptional(),
    ApplicationRestoreConfiguration: z
      .intersection(
        ApplicationRestoreConfigurationSchema,
        z
          .any()
          .meta({ description: 'Describes the restore behavior of a restarting application.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes the starting parameters for an Kinesis Data Analytics application.',
  })
  .meta({ ref: 'RunConfiguration' })

export type RunConfiguration = z.infer<typeof RunConfigurationSchema>

export const StartApplicationRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z.any().meta({ description: 'The name of the application.' }),
    ),
    RunConfiguration: z
      .intersection(
        RunConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Identifies the run configuration (start parameters) of a Kinesis Data Analytics application.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartApplicationRequest' })

export type StartApplicationRequest = z.infer<typeof StartApplicationRequestSchema>

export const StopApplicationResponseSchema = z.object({}).meta({ ref: 'StopApplicationResponse' })

export type StopApplicationResponse = z.infer<typeof StopApplicationResponseSchema>

export const StopApplicationRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z.any().meta({ description: 'The name of the running application to stop.' }),
    ),
    Force: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              "<p>Set to <code>true</code> to force the application to stop. If you set <code>Force</code> to <code>true</code>, Kinesis Data Analytics stops the application without taking a snapshot. </p> <note> <p>Force-stopping your application may lead to data loss or duplication. To prevent data loss or duplicate processing of data during application restarts, we recommend you to take frequent snapshots of your application.</p> </note> <p>You can only force stop a Flink-based Kinesis Data Analytics application. You can't force stop a SQL-based Kinesis Data Analytics application.</p> <p>The application must be in the <code>STARTING</code>, <code>UPDATING</code>, <code>STOPPING</code>, <code>AUTOSCALING</code>, or <code>RUNNING</code> status. </p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StopApplicationRequest' })

export type StopApplicationRequest = z.infer<typeof StopApplicationRequestSchema>

export const TagResourceResponseSchema = z.object({}).meta({ ref: 'TagResourceResponse' })

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z
  .object({
    ResourceARN: z.intersection(
      KinesisAnalyticsARNSchema,
      z.any().meta({ description: 'The ARN of the application to assign the tags.' }),
    ),
    Tags: z.intersection(
      TagsSchema,
      z.any().meta({ description: 'The key-value tags to assign to the application.' }),
    ),
  })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({}).meta({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeysSchema = z.array(TagKeySchema).min(1).max(200).meta({ ref: 'TagKeys' })

export type TagKeys = z.infer<typeof TagKeysSchema>

export const UntagResourceRequestSchema = z
  .object({
    ResourceARN: z.intersection(
      KinesisAnalyticsARNSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the Kinesis Data Analytics application from which to remove the tags.',
        }),
    ),
    TagKeys: z.intersection(
      TagKeysSchema,
      z
        .any()
        .meta({ description: 'A list of keys of tags to remove from the specified application.' }),
    ),
  })
  .meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateApplicationResponseSchema = z
  .object({
    ApplicationDetail: z.intersection(
      ApplicationDetailSchema,
      z.any().meta({ description: 'Describes application updates.' }),
    ),
  })
  .meta({ ref: 'UpdateApplicationResponse' })

export type UpdateApplicationResponse = z.infer<typeof UpdateApplicationResponseSchema>

export const InputLambdaProcessorUpdateSchema = z
  .object({
    ResourceARNUpdate: z.intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the new Amazon Lambda function that is used to preprocess the records in the stream.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: Amazon Lambda</a> </p> </note>',
        }),
    ),
  })
  .meta({
    description:
      'For a SQL-based Kinesis Data Analytics application, represents an update to the <a>InputLambdaProcessor</a> that is used to preprocess the records in the stream.',
  })
  .meta({ ref: 'InputLambdaProcessorUpdate' })

export type InputLambdaProcessorUpdate = z.infer<typeof InputLambdaProcessorUpdateSchema>

export const InputProcessingConfigurationUpdateSchema = z
  .object({
    InputLambdaProcessorUpdate: z.intersection(
      InputLambdaProcessorUpdateSchema,
      z
        .any()
        .meta({ description: 'Provides update information for an <a>InputLambdaProcessor</a>.' }),
    ),
  })
  .meta({
    description:
      'For a SQL-based Kinesis Data Analytics application, describes updates to an <a>InputProcessingConfiguration</a>.',
  })
  .meta({ ref: 'InputProcessingConfigurationUpdate' })

export type InputProcessingConfigurationUpdate = z.infer<
  typeof InputProcessingConfigurationUpdateSchema
>

export const KinesisStreamsInputUpdateSchema = z
  .object({
    ResourceARNUpdate: z.intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the input Kinesis data stream to read.',
        }),
    ),
  })
  .meta({
    description:
      'When you update the input configuration for a SQL-based Kinesis Data Analytics application, provides information about a Kinesis stream as the streaming source.',
  })
  .meta({ ref: 'KinesisStreamsInputUpdate' })

export type KinesisStreamsInputUpdate = z.infer<typeof KinesisStreamsInputUpdateSchema>

export const KinesisFirehoseInputUpdateSchema = z
  .object({
    ResourceARNUpdate: z.intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the input delivery stream to read.',
        }),
    ),
  })
  .meta({
    description:
      'For a SQL-based Kinesis Data Analytics application, when updating application input configuration, provides information about a Kinesis Data Firehose delivery stream as the streaming source.',
  })
  .meta({ ref: 'KinesisFirehoseInputUpdate' })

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
              'Specifies the encoding of the records in the streaming source; for example, UTF-8.',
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
              'A list of <code>RecordColumn</code> objects. Each object describes the mapping of the streaming source element to the corresponding column in the in-application stream.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Describes updates for an SQL-based Kinesis Data Analytics application's input schema.",
  })
  .meta({ ref: 'InputSchemaUpdate' })

export type InputSchemaUpdate = z.infer<typeof InputSchemaUpdateSchema>

export const InputParallelismUpdateSchema = z
  .object({
    CountUpdate: z.intersection(
      InputParallelismCountSchema,
      z
        .any()
        .meta({
          description:
            'The number of in-application streams to create for the specified streaming source.',
        }),
    ),
  })
  .meta({
    description:
      'For a SQL-based Kinesis Data Analytics application, provides updates to the parallelism count.',
  })
  .meta({ ref: 'InputParallelismUpdate' })

export type InputParallelismUpdate = z.infer<typeof InputParallelismUpdateSchema>

export const InputUpdateSchema = z
  .object({
    InputId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The input ID of the application input to be updated.' }),
    ),
    NamePrefixUpdate: z
      .intersection(
        InAppStreamNameSchema,
        z
          .any()
          .meta({
            description:
              'The name prefix for in-application streams that Kinesis Data Analytics creates for the specific streaming source.',
          }),
      )
      .exactOptional(),
    InputProcessingConfigurationUpdate: z
      .intersection(
        InputProcessingConfigurationUpdateSchema,
        z
          .any()
          .meta({ description: 'Describes updates to an <a>InputProcessingConfiguration</a>.' }),
      )
      .exactOptional(),
    KinesisStreamsInputUpdate: z
      .intersection(
        KinesisStreamsInputUpdateSchema,
        z
          .any()
          .meta({
            description:
              'If a Kinesis data stream is the streaming source to be updated, provides an updated stream Amazon Resource Name (ARN).',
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
              'If a Kinesis Data Firehose delivery stream is the streaming source to be updated, provides an updated stream ARN.',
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
              'Describes the parallelism updates (the number of in-application streams Kinesis Data Analytics creates for the specific streaming source).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'For a SQL-based Kinesis Data Analytics application, describes updates to a specific input configuration (identified by the <code>InputId</code> of an application). ',
  })
  .meta({ ref: 'InputUpdate' })

export type InputUpdate = z.infer<typeof InputUpdateSchema>

export const InputUpdatesSchema = z.array(InputUpdateSchema).meta({ ref: 'InputUpdates' })

export type InputUpdates = z.infer<typeof InputUpdatesSchema>

export const KinesisStreamsOutputUpdateSchema = z
  .object({
    ResourceARNUpdate: z.intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Kinesis data stream where you want to write the output.',
        }),
    ),
  })
  .meta({
    description:
      "When you update a SQL-based Kinesis Data Analytics application's output configuration using the <a>UpdateApplication</a> operation, provides information about a Kinesis data stream that is configured as the destination.",
  })
  .meta({ ref: 'KinesisStreamsOutputUpdate' })

export type KinesisStreamsOutputUpdate = z.infer<typeof KinesisStreamsOutputUpdateSchema>

export const KinesisFirehoseOutputUpdateSchema = z
  .object({
    ResourceARNUpdate: z.intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the delivery stream to write to. ',
        }),
    ),
  })
  .meta({
    description:
      'For a SQL-based Kinesis Data Analytics application, when updating an output configuration using the <a>UpdateApplication</a> operation, provides information about a Kinesis Data Firehose delivery stream that is configured as the destination.',
  })
  .meta({ ref: 'KinesisFirehoseOutputUpdate' })

export type KinesisFirehoseOutputUpdate = z.infer<typeof KinesisFirehoseOutputUpdateSchema>

export const LambdaOutputUpdateSchema = z
  .object({
    ResourceARNUpdate: z.intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the destination Amazon Lambda function.</p> <note> <p>To specify an earlier version of the Lambda function than the latest, include the Lambda function version in the Lambda function ARN. For more information about Lambda ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-lambda">Example ARNs: Amazon Lambda</a> </p> </note>',
        }),
    ),
  })
  .meta({
    description:
      "When you update an SQL-based Kinesis Data Analytics application's output configuration using the <a>UpdateApplication</a> operation, provides information about an Amazon Lambda function that is configured as the destination.",
  })
  .meta({ ref: 'LambdaOutputUpdate' })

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
            description: 'Describes a Kinesis data stream as the destination for the output.',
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
              'Describes a Kinesis Data Firehose delivery stream as the destination for the output.',
          }),
      )
      .exactOptional(),
    LambdaOutputUpdate: z
      .intersection(
        LambdaOutputUpdateSchema,
        z
          .any()
          .meta({
            description: 'Describes an Amazon Lambda function as the destination for the output.',
          }),
      )
      .exactOptional(),
    DestinationSchemaUpdate: z
      .intersection(
        DestinationSchemaSchema,
        z
          .any()
          .meta({
            description: 'Describes the data format when records are written to the destination. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' For a SQL-based Kinesis Data Analytics application, describes updates to the output configuration identified by the <code>OutputId</code>. ',
  })
  .meta({ ref: 'OutputUpdate' })

export type OutputUpdate = z.infer<typeof OutputUpdateSchema>

export const OutputUpdatesSchema = z.array(OutputUpdateSchema).meta({ ref: 'OutputUpdates' })

export type OutputUpdates = z.infer<typeof OutputUpdatesSchema>

export const S3ReferenceDataSourceUpdateSchema = z
  .object({
    BucketARNUpdate: z
      .intersection(
        BucketARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the S3 bucket.' }),
      )
      .exactOptional(),
    FileKeyUpdate: z
      .intersection(FileKeySchema, z.any().meta({ description: 'The object key name.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'For a SQL-based Kinesis Data Analytics application, describes the Amazon S3 bucket name and object key name for an in-application reference table. ',
  })
  .meta({ ref: 'S3ReferenceDataSourceUpdate' })

export type S3ReferenceDataSourceUpdate = z.infer<typeof S3ReferenceDataSourceUpdateSchema>

export const ReferenceDataSourceUpdateSchema = z
  .object({
    ReferenceId: z.intersection(
      IdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the reference data source that is being updated. You can use the <a>DescribeApplication</a> operation to get this value.',
        }),
    ),
    TableNameUpdate: z
      .intersection(
        InAppTableNameSchema,
        z
          .any()
          .meta({ description: 'The in-application table name that is created by this update.' }),
      )
      .exactOptional(),
    S3ReferenceDataSourceUpdate: z
      .intersection(
        S3ReferenceDataSourceUpdateSchema,
        z
          .any()
          .meta({
            description:
              'Describes the S3 bucket name, object key name, and IAM role that Kinesis Data Analytics can assume to read the Amazon S3 object on your behalf and populate the in-application reference table.',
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
      'When you update a reference data source configuration for a SQL-based Kinesis Data Analytics application, this object provides all the updated values (such as the source bucket name and object key name), the in-application table name that is created, and updated mapping information that maps the data in the Amazon S3 object to the in-application reference table that is created.',
  })
  .meta({ ref: 'ReferenceDataSourceUpdate' })

export type ReferenceDataSourceUpdate = z.infer<typeof ReferenceDataSourceUpdateSchema>

export const ReferenceDataSourceUpdatesSchema = z
  .array(ReferenceDataSourceUpdateSchema)
  .meta({ ref: 'ReferenceDataSourceUpdates' })

export type ReferenceDataSourceUpdates = z.infer<typeof ReferenceDataSourceUpdatesSchema>

export const SqlApplicationConfigurationUpdateSchema = z
  .object({
    InputUpdates: z
      .intersection(
        InputUpdatesSchema,
        z
          .any()
          .meta({
            description:
              'The array of <a>InputUpdate</a> objects describing the new input streams used by the application.',
          }),
      )
      .exactOptional(),
    OutputUpdates: z
      .intersection(
        OutputUpdatesSchema,
        z
          .any()
          .meta({
            description:
              'The array of <a>OutputUpdate</a> objects describing the new destination streams used by the application.',
          }),
      )
      .exactOptional(),
    ReferenceDataSourceUpdates: z
      .intersection(
        ReferenceDataSourceUpdatesSchema,
        z
          .any()
          .meta({
            description:
              'The array of <a>ReferenceDataSourceUpdate</a> objects describing the new reference data sources used by the application.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes updates to the input streams, destination streams, and reference data sources for a SQL-based Kinesis Data Analytics application.',
  })
  .meta({ ref: 'SqlApplicationConfigurationUpdate' })

export type SqlApplicationConfigurationUpdate = z.infer<
  typeof SqlApplicationConfigurationUpdateSchema
>

export const S3ContentLocationUpdateSchema = z
  .object({
    BucketARNUpdate: z
      .intersection(
        BucketARNSchema,
        z
          .any()
          .meta({
            description:
              'The new Amazon Resource Name (ARN) for the S3 bucket containing the application code.',
          }),
      )
      .exactOptional(),
    FileKeyUpdate: z
      .intersection(
        FileKeySchema,
        z
          .any()
          .meta({
            description: 'The new file key for the object containing the application code.',
          }),
      )
      .exactOptional(),
    ObjectVersionUpdate: z
      .intersection(
        ObjectVersionSchema,
        z
          .any()
          .meta({ description: 'The new version of the object containing the application code.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes an update for the Amazon S3 code content location for an application.',
  })
  .meta({ ref: 'S3ContentLocationUpdate' })

export type S3ContentLocationUpdate = z.infer<typeof S3ContentLocationUpdateSchema>

export const CodeContentUpdateSchema = z
  .object({
    TextContentUpdate: z
      .intersection(
        TextContentSchema,
        z.any().meta({ description: 'Describes an update to the text code for an application.' }),
      )
      .exactOptional(),
    ZipFileContentUpdate: z
      .intersection(
        ZipFileContentSchema,
        z.any().meta({ description: 'Describes an update to the zipped code for an application.' }),
      )
      .exactOptional(),
    S3ContentLocationUpdate: z
      .intersection(
        S3ContentLocationUpdateSchema,
        z
          .any()
          .meta({ description: 'Describes an update to the location of code for an application.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes an update to the code of an application. Not supported for Apache Zeppelin.',
  })
  .meta({ ref: 'CodeContentUpdate' })

export type CodeContentUpdate = z.infer<typeof CodeContentUpdateSchema>

export const ApplicationCodeConfigurationUpdateSchema = z
  .object({
    CodeContentTypeUpdate: z
      .intersection(
        CodeContentTypeSchema,
        z.any().meta({ description: 'Describes updates to the code content type.' }),
      )
      .exactOptional(),
    CodeContentUpdate: z
      .intersection(
        CodeContentUpdateSchema,
        z.any().meta({ description: 'Describes updates to the code content of an application.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes code configuration updates for an application. This is supported for a Flink-based Kinesis Data Analytics application or a SQL-based Kinesis Data Analytics application.',
  })
  .meta({ ref: 'ApplicationCodeConfigurationUpdate' })

export type ApplicationCodeConfigurationUpdate = z.infer<
  typeof ApplicationCodeConfigurationUpdateSchema
>

export const CheckpointConfigurationUpdateSchema = z
  .object({
    ConfigurationTypeUpdate: z
      .intersection(
        ConfigurationTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes updates to whether the application uses the default checkpointing behavior of Kinesis Data Analytics. You must set this property to <code>CUSTOM</code> in order to set the <code>CheckpointingEnabled</code>, <code>CheckpointInterval</code>, or <code>MinPauseBetweenCheckpoints</code> parameters. </p> <note> <p>If this value is set to <code>DEFAULT</code>, the application will use the following values, even if they are set to other values using APIs or application code:</p> <ul> <li> <p> <b>CheckpointingEnabled:</b> true</p> </li> <li> <p> <b>CheckpointInterval:</b> 60000</p> </li> <li> <p> <b>MinPauseBetweenCheckpoints:</b> 5000</p> </li> </ul> </note>',
          }),
      )
      .exactOptional(),
    CheckpointingEnabledUpdate: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes updates to whether checkpointing is enabled for an application.</p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>CheckpointingEnabled</code> value of <code>true</code>, even if this value is set to another value using this API or in application code.</p> </note>',
          }),
      )
      .exactOptional(),
    CheckpointIntervalUpdate: z
      .intersection(
        CheckpointIntervalSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes updates to the interval in milliseconds between checkpoint operations.</p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>CheckpointInterval</code> value of 60000, even if this value is set to another value using this API or in application code.</p> </note>',
          }),
      )
      .exactOptional(),
    MinPauseBetweenCheckpointsUpdate: z
      .intersection(
        MinPauseBetweenCheckpointsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes updates to the minimum time in milliseconds after a checkpoint operation completes that a new checkpoint operation can start.</p> <note> <p>If <code>CheckpointConfiguration.ConfigurationType</code> is <code>DEFAULT</code>, the application will use a <code>MinPauseBetweenCheckpoints</code> value of 5000, even if this value is set using this API or in application code.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes updates to the checkpointing parameters for a Flink-based Kinesis Data Analytics application.',
  })
  .meta({ ref: 'CheckpointConfigurationUpdate' })

export type CheckpointConfigurationUpdate = z.infer<typeof CheckpointConfigurationUpdateSchema>

export const MonitoringConfigurationUpdateSchema = z
  .object({
    ConfigurationTypeUpdate: z
      .intersection(
        ConfigurationTypeSchema,
        z
          .any()
          .meta({
            description:
              'Describes updates to whether to use the default CloudWatch logging configuration for an application. You must set this property to <code>CUSTOM</code> in order to set the <code>LogLevel</code> or <code>MetricsLevel</code> parameters.',
          }),
      )
      .exactOptional(),
    MetricsLevelUpdate: z
      .intersection(
        MetricsLevelSchema,
        z
          .any()
          .meta({
            description:
              'Describes updates to the granularity of the CloudWatch Logs for an application. The <code>Parallelism</code> level is not recommended for applications with a Parallelism over 64 due to excessive costs.',
          }),
      )
      .exactOptional(),
    LogLevelUpdate: z
      .intersection(
        LogLevelSchema,
        z
          .any()
          .meta({
            description:
              'Describes updates to the verbosity of the CloudWatch Logs for an application.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes updates to configuration parameters for Amazon CloudWatch logging for an application.',
  })
  .meta({ ref: 'MonitoringConfigurationUpdate' })

export type MonitoringConfigurationUpdate = z.infer<typeof MonitoringConfigurationUpdateSchema>

export const ParallelismConfigurationUpdateSchema = z
  .object({
    ConfigurationTypeUpdate: z
      .intersection(
        ConfigurationTypeSchema,
        z
          .any()
          .meta({
            description:
              "Describes updates to whether the application uses the default parallelism for the Kinesis Data Analytics service, or if a custom parallelism is used. You must set this property to <code>CUSTOM</code> in order to change your application's <code>AutoScalingEnabled</code>, <code>Parallelism</code>, or <code>ParallelismPerKPU</code> properties.",
          }),
      )
      .exactOptional(),
    ParallelismUpdate: z
      .intersection(
        ParallelismSchema,
        z
          .any()
          .meta({
            description:
              'Describes updates to the initial number of parallel tasks an application can perform. If <code>AutoScalingEnabled</code> is set to True, then Kinesis Data Analytics can increase the <code>CurrentParallelism</code> value in response to application load. The service can increase <code>CurrentParallelism</code> up to the maximum parallelism, which is <code>ParalellismPerKPU</code> times the maximum KPUs for the application. The maximum KPUs for an application is 32 by default, and can be increased by requesting a limit increase. If application load is reduced, the service will reduce <code>CurrentParallelism</code> down to the <code>Parallelism</code> setting.',
          }),
      )
      .exactOptional(),
    ParallelismPerKPUUpdate: z
      .intersection(
        ParallelismPerKPUSchema,
        z
          .any()
          .meta({
            description:
              'Describes updates to the number of parallel tasks an application can perform per Kinesis Processing Unit (KPU) used by the application.',
          }),
      )
      .exactOptional(),
    AutoScalingEnabledUpdate: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              'Describes updates to whether the Kinesis Data Analytics service can increase the parallelism of a Flink-based Kinesis Data Analytics application in response to increased throughput.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes updates to parameters for how an application executes multiple tasks simultaneously.',
  })
  .meta({ ref: 'ParallelismConfigurationUpdate' })

export type ParallelismConfigurationUpdate = z.infer<typeof ParallelismConfigurationUpdateSchema>

export const FlinkApplicationConfigurationUpdateSchema = z
  .object({
    CheckpointConfigurationUpdate: z
      .intersection(
        CheckpointConfigurationUpdateSchema,
        z
          .any()
          .meta({
            description:
              "Describes updates to an application's checkpointing configuration. Checkpointing is the process of persisting application state for fault tolerance.",
          }),
      )
      .exactOptional(),
    MonitoringConfigurationUpdate: z
      .intersection(
        MonitoringConfigurationUpdateSchema,
        z
          .any()
          .meta({
            description:
              'Describes updates to the configuration parameters for Amazon CloudWatch logging for an application.',
          }),
      )
      .exactOptional(),
    ParallelismConfigurationUpdate: z
      .intersection(
        ParallelismConfigurationUpdateSchema,
        z
          .any()
          .meta({
            description:
              'Describes updates to the parameters for how an application executes multiple tasks simultaneously.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes updates to the configuration parameters for a Flink-based Kinesis Data Analytics application.',
  })
  .meta({ ref: 'FlinkApplicationConfigurationUpdate' })

export type FlinkApplicationConfigurationUpdate = z.infer<
  typeof FlinkApplicationConfigurationUpdateSchema
>

export const EnvironmentPropertyUpdatesSchema = z
  .object({
    PropertyGroups: z.intersection(
      PropertyGroupsSchema,
      z.any().meta({ description: 'Describes updates to the execution property groups.' }),
    ),
  })
  .meta({
    description:
      'Describes updates to the execution property groups for a Flink-based Kinesis Data Analytics application or a Studio notebook.',
  })
  .meta({ ref: 'EnvironmentPropertyUpdates' })

export type EnvironmentPropertyUpdates = z.infer<typeof EnvironmentPropertyUpdatesSchema>

export const ApplicationSnapshotConfigurationUpdateSchema = z
  .object({
    SnapshotsEnabledUpdate: z.intersection(
      BooleanObjectSchema,
      z
        .any()
        .meta({
          description: 'Describes updates to whether snapshots are enabled for an application.',
        }),
    ),
  })
  .meta({
    description:
      'Describes updates to whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
  })
  .meta({ ref: 'ApplicationSnapshotConfigurationUpdate' })

export type ApplicationSnapshotConfigurationUpdate = z.infer<
  typeof ApplicationSnapshotConfigurationUpdateSchema
>

export const VpcConfigurationUpdateSchema = z
  .object({
    VpcConfigurationId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'Describes an update to the ID of the VPC configuration.' }),
    ),
    SubnetIdUpdates: z
      .intersection(
        SubnetIdsSchema,
        z
          .any()
          .meta({
            description:
              'Describes updates to the array of <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_Subnet.html">Subnet</a> IDs used by the VPC configuration.',
          }),
      )
      .exactOptional(),
    SecurityGroupIdUpdates: z
      .intersection(
        SecurityGroupIdsSchema,
        z
          .any()
          .meta({
            description:
              'Describes updates to the array of <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_SecurityGroup.html">SecurityGroup</a> IDs used by the VPC configuration.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes updates to the VPC configuration used by the application.' })
  .meta({ ref: 'VpcConfigurationUpdate' })

export type VpcConfigurationUpdate = z.infer<typeof VpcConfigurationUpdateSchema>

export const VpcConfigurationUpdatesSchema = z
  .array(VpcConfigurationUpdateSchema)
  .meta({ ref: 'VpcConfigurationUpdates' })

export type VpcConfigurationUpdates = z.infer<typeof VpcConfigurationUpdatesSchema>

export const ZeppelinMonitoringConfigurationUpdateSchema = z
  .object({
    LogLevelUpdate: z.intersection(
      LogLevelSchema,
      z
        .any()
        .meta({
          description:
            'Updates to the logging level for Apache Zeppelin within a Kinesis Data Analytics Studio notebook.',
        }),
    ),
  })
  .meta({
    description:
      'Updates to the monitoring configuration for Apache Zeppelin within a Kinesis Data Analytics Studio notebook.',
  })
  .meta({ ref: 'ZeppelinMonitoringConfigurationUpdate' })

export type ZeppelinMonitoringConfigurationUpdate = z.infer<
  typeof ZeppelinMonitoringConfigurationUpdateSchema
>

export const GlueDataCatalogConfigurationUpdateSchema = z
  .object({
    DatabaseARNUpdate: z.intersection(
      DatabaseARNSchema,
      z.any().meta({ description: 'The updated Amazon Resource Name (ARN) of the database.' }),
    ),
  })
  .meta({
    description:
      'Updates to the configuration of the Glue Data Catalog that you use for SQL queries that you write in a Kinesis Data Analytics Studio notebook.',
  })
  .meta({ ref: 'GlueDataCatalogConfigurationUpdate' })

export type GlueDataCatalogConfigurationUpdate = z.infer<
  typeof GlueDataCatalogConfigurationUpdateSchema
>

export const CatalogConfigurationUpdateSchema = z
  .object({
    GlueDataCatalogConfigurationUpdate: z.intersection(
      GlueDataCatalogConfigurationUpdateSchema,
      z
        .any()
        .meta({
          description:
            'Updates to the configuration parameters for the default Amazon Glue database. You use this database for SQL queries that you write in a Kinesis Data Analytics Studio notebook.',
        }),
    ),
  })
  .meta({
    description:
      'Updates to the configuration parameters for the default Amazon Glue database. You use this database for SQL queries that you write in a Kinesis Data Analytics Studio notebook.',
  })
  .meta({ ref: 'CatalogConfigurationUpdate' })

export type CatalogConfigurationUpdate = z.infer<typeof CatalogConfigurationUpdateSchema>

export const S3ContentBaseLocationUpdateSchema = z
  .object({
    BucketARNUpdate: z
      .intersection(
        BucketARNSchema,
        z.any().meta({ description: 'The updated Amazon Resource Name (ARN) of the S3 bucket.' }),
      )
      .exactOptional(),
    BasePathUpdate: z
      .intersection(BasePathSchema, z.any().meta({ description: 'The updated S3 bucket path.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'The information required to update the S3 base location that holds the application.',
  })
  .meta({ ref: 'S3ContentBaseLocationUpdate' })

export type S3ContentBaseLocationUpdate = z.infer<typeof S3ContentBaseLocationUpdateSchema>

export const DeployAsApplicationConfigurationUpdateSchema = z
  .object({
    S3ContentLocationUpdate: z
      .intersection(
        S3ContentBaseLocationUpdateSchema,
        z
          .any()
          .meta({
            description:
              'Updates to the location that holds the data required to specify an Amazon Data Analytics application.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Updates to the configuration information required to deploy an Amazon Data Analytics Studio notebook as an application with durable state.',
  })
  .meta({ ref: 'DeployAsApplicationConfigurationUpdate' })

export type DeployAsApplicationConfigurationUpdate = z.infer<
  typeof DeployAsApplicationConfigurationUpdateSchema
>

export const ZeppelinApplicationConfigurationUpdateSchema = z
  .object({
    MonitoringConfigurationUpdate: z
      .intersection(
        ZeppelinMonitoringConfigurationUpdateSchema,
        z
          .any()
          .meta({
            description:
              'Updates to the monitoring configuration of a Kinesis Data Analytics Studio notebook.',
          }),
      )
      .exactOptional(),
    CatalogConfigurationUpdate: z
      .intersection(
        CatalogConfigurationUpdateSchema,
        z
          .any()
          .meta({
            description:
              'Updates to the configuration of the Amazon Glue Data Catalog that is associated with the Kinesis Data Analytics Studio notebook.',
          }),
      )
      .exactOptional(),
    DeployAsApplicationConfigurationUpdate:
      DeployAsApplicationConfigurationUpdateSchema.exactOptional(),
    CustomArtifactsConfigurationUpdate: z
      .intersection(
        CustomArtifactsConfigurationListSchema,
        z
          .any()
          .meta({
            description:
              'Updates to the customer artifacts. Custom artifacts are dependency JAR files and user-defined functions (UDF).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Updates to the configuration of Kinesis Data Analytics Studio notebook.' })
  .meta({ ref: 'ZeppelinApplicationConfigurationUpdate' })

export type ZeppelinApplicationConfigurationUpdate = z.infer<
  typeof ZeppelinApplicationConfigurationUpdateSchema
>

export const ApplicationConfigurationUpdateSchema = z
  .object({
    SqlApplicationConfigurationUpdate: z
      .intersection(
        SqlApplicationConfigurationUpdateSchema,
        z
          .any()
          .meta({
            description:
              "Describes updates to a SQL-based Kinesis Data Analytics application's configuration.",
          }),
      )
      .exactOptional(),
    ApplicationCodeConfigurationUpdate: z
      .intersection(
        ApplicationCodeConfigurationUpdateSchema,
        z.any().meta({ description: "Describes updates to an application's code configuration." }),
      )
      .exactOptional(),
    FlinkApplicationConfigurationUpdate: z
      .intersection(
        FlinkApplicationConfigurationUpdateSchema,
        z
          .any()
          .meta({
            description:
              "Describes updates to a Flink-based Kinesis Data Analytics application's configuration.",
          }),
      )
      .exactOptional(),
    EnvironmentPropertyUpdates: z
      .intersection(
        EnvironmentPropertyUpdatesSchema,
        z
          .any()
          .meta({
            description:
              'Describes updates to the environment properties for a Flink-based Kinesis Data Analytics application.',
          }),
      )
      .exactOptional(),
    ApplicationSnapshotConfigurationUpdate: z
      .intersection(
        ApplicationSnapshotConfigurationUpdateSchema,
        z
          .any()
          .meta({
            description:
              'Describes whether snapshots are enabled for a Flink-based Kinesis Data Analytics application.',
          }),
      )
      .exactOptional(),
    VpcConfigurationUpdates: z
      .intersection(
        VpcConfigurationUpdatesSchema,
        z
          .any()
          .meta({
            description:
              'Updates to the array of descriptions of VPC configurations available to the application.',
          }),
      )
      .exactOptional(),
    ZeppelinApplicationConfigurationUpdate: z
      .intersection(
        ZeppelinApplicationConfigurationUpdateSchema,
        z
          .any()
          .meta({
            description:
              'Updates to the configuration of a Kinesis Data Analytics Studio notebook.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "Describes updates to an application's configuration." })
  .meta({ ref: 'ApplicationConfigurationUpdate' })

export type ApplicationConfigurationUpdate = z.infer<typeof ApplicationConfigurationUpdateSchema>

export const RunConfigurationUpdateSchema = z
  .object({
    FlinkRunConfiguration: z
      .intersection(
        FlinkRunConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Describes the starting parameters for a Flink-based Kinesis Data Analytics application.',
          }),
      )
      .exactOptional(),
    ApplicationRestoreConfiguration: z
      .intersection(
        ApplicationRestoreConfigurationSchema,
        z
          .any()
          .meta({
            description: 'Describes updates to the restore behavior of a restarting application.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the updates to the starting parameters for a Kinesis Data Analytics application.',
  })
  .meta({ ref: 'RunConfigurationUpdate' })

export type RunConfigurationUpdate = z.infer<typeof RunConfigurationUpdateSchema>

export const CloudWatchLoggingOptionUpdateSchema = z
  .object({
    CloudWatchLoggingOptionId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'The ID of the CloudWatch logging option to update' }),
    ),
    LogStreamARNUpdate: z
      .intersection(
        LogStreamARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the CloudWatch log to receive application messages.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the Amazon CloudWatch logging option updates.' })
  .meta({ ref: 'CloudWatchLoggingOptionUpdate' })

export type CloudWatchLoggingOptionUpdate = z.infer<typeof CloudWatchLoggingOptionUpdateSchema>

export const CloudWatchLoggingOptionUpdatesSchema = z
  .array(CloudWatchLoggingOptionUpdateSchema)
  .meta({ ref: 'CloudWatchLoggingOptionUpdates' })

export type CloudWatchLoggingOptionUpdates = z.infer<typeof CloudWatchLoggingOptionUpdatesSchema>

export const UpdateApplicationRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z.any().meta({ description: 'The name of the application to update.' }),
    ),
    CurrentApplicationVersionId: z
      .intersection(
        ApplicationVersionIdSchema,
        z
          .any()
          .meta({
            description:
              'The current application version ID. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>.You can retrieve the application version ID using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.',
          }),
      )
      .exactOptional(),
    ApplicationConfigurationUpdate: z
      .intersection(
        ApplicationConfigurationUpdateSchema,
        z.any().meta({ description: 'Describes application configuration updates.' }),
      )
      .exactOptional(),
    ServiceExecutionRoleUpdate: z
      .intersection(
        RoleARNSchema,
        z.any().meta({ description: 'Describes updates to the service execution role.' }),
      )
      .exactOptional(),
    RunConfigurationUpdate: z
      .intersection(
        RunConfigurationUpdateSchema,
        z
          .any()
          .meta({ description: "Describes updates to the application's starting parameters." }),
      )
      .exactOptional(),
    CloudWatchLoggingOptionUpdates: z
      .intersection(
        CloudWatchLoggingOptionUpdatesSchema,
        z
          .any()
          .meta({
            description:
              'Describes application Amazon CloudWatch logging option updates. You can only update existing CloudWatch logging options with this action. To add a new CloudWatch logging option, use <a>AddApplicationCloudWatchLoggingOption</a>.',
          }),
      )
      .exactOptional(),
    ConditionalToken: z
      .intersection(
        ConditionalTokenSchema,
        z
          .any()
          .meta({
            description:
              "A value you use to implement strong concurrency for application updates. You must provide the <code>CurrentApplicationVersionId</code> or the <code>ConditionalToken</code>. You get the application's current <code>ConditionalToken</code> using <a>DescribeApplication</a>. For better concurrency support, use the <code>ConditionalToken</code> parameter instead of <code>CurrentApplicationVersionId</code>.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateApplicationRequest' })

export type UpdateApplicationRequest = z.infer<typeof UpdateApplicationRequestSchema>

export const UpdateApplicationMaintenanceConfigurationResponseSchema = z
  .object({
    ApplicationARN: z
      .intersection(
        ResourceARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the application.' }),
      )
      .exactOptional(),
    ApplicationMaintenanceConfigurationDescription: z
      .intersection(
        ApplicationMaintenanceConfigurationDescriptionSchema,
        z
          .any()
          .meta({
            description: 'The application maintenance configuration description after the update.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateApplicationMaintenanceConfigurationResponse' })

export type UpdateApplicationMaintenanceConfigurationResponse = z.infer<
  typeof UpdateApplicationMaintenanceConfigurationResponseSchema
>

export const ApplicationMaintenanceConfigurationUpdateSchema = z
  .object({
    ApplicationMaintenanceWindowStartTimeUpdate: z.intersection(
      ApplicationMaintenanceWindowStartTimeSchema,
      z.any().meta({ description: 'The updated start time for the maintenance window.' }),
    ),
  })
  .meta({ description: 'Describes the updated maintenance configuration for the application.' })
  .meta({ ref: 'ApplicationMaintenanceConfigurationUpdate' })

export type ApplicationMaintenanceConfigurationUpdate = z.infer<
  typeof ApplicationMaintenanceConfigurationUpdateSchema
>

export const UpdateApplicationMaintenanceConfigurationRequestSchema = z
  .object({
    ApplicationName: z.intersection(
      ApplicationNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the application for which you want to update the maintenance configuration.',
        }),
    ),
    ApplicationMaintenanceConfigurationUpdate: z.intersection(
      ApplicationMaintenanceConfigurationUpdateSchema,
      z.any().meta({ description: 'Describes the application maintenance configuration update.' }),
    ),
  })
  .meta({ ref: 'UpdateApplicationMaintenanceConfigurationRequest' })

export type UpdateApplicationMaintenanceConfigurationRequest = z.infer<
  typeof UpdateApplicationMaintenanceConfigurationRequestSchema
>

export const PropertyKeySchema = z.string().min(1).max(2048).meta({ ref: 'PropertyKey' })

export type PropertyKey = z.infer<typeof PropertyKeySchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
