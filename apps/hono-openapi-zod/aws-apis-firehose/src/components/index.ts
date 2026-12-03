import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const DeliveryStreamARNSchema = z
  .string()
  .regex(/arn:.*/)
  .min(1)
  .max(512)
  .meta({ ref: 'DeliveryStreamARN' })

export type DeliveryStreamARN = z.infer<typeof DeliveryStreamARNSchema>

export const CreateDeliveryStreamOutputSchema = z
  .object({
    DeliveryStreamARN: z
      .intersection(
        DeliveryStreamARNSchema,
        z.any().meta({ description: 'The ARN of the delivery stream.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateDeliveryStreamOutput' })

export type CreateDeliveryStreamOutput = z.infer<typeof CreateDeliveryStreamOutputSchema>

export const DeliveryStreamNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.-]+/)
  .min(1)
  .max(64)
  .meta({ ref: 'DeliveryStreamName' })

export type DeliveryStreamName = z.infer<typeof DeliveryStreamNameSchema>

export const DeliveryStreamTypeSchema = z
  .enum(['DirectPut', 'KinesisStreamAsSource'])
  .meta({ ref: 'DeliveryStreamType' })

export type DeliveryStreamType = z.infer<typeof DeliveryStreamTypeSchema>

export const KinesisStreamARNSchema = z
  .string()
  .regex(/arn:.*/)
  .min(1)
  .max(512)
  .meta({ ref: 'KinesisStreamARN' })

export type KinesisStreamARN = z.infer<typeof KinesisStreamARNSchema>

export const RoleARNSchema = z
  .string()
  .regex(/arn:.*/)
  .min(1)
  .max(512)
  .meta({ ref: 'RoleARN' })

export type RoleARN = z.infer<typeof RoleARNSchema>

export const KinesisStreamSourceConfigurationSchema = z
  .object({
    KinesisStreamARN: z.intersection(
      KinesisStreamARNSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the source Kinesis data stream. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kinesis-streams">Amazon Kinesis Data Streams ARN Format</a>.',
        }),
    ),
    RoleARN: z.intersection(
      RoleARNSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the role that provides access to the source Kinesis data stream. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-iam">Amazon Web Services Identity and Access Management (IAM) ARN Format</a>.',
        }),
    ),
  })
  .meta({
    description:
      'The stream and role Amazon Resource Names (ARNs) for a Kinesis data stream used as the source for a delivery stream.',
  })
  .meta({ ref: 'KinesisStreamSourceConfiguration' })

export type KinesisStreamSourceConfiguration = z.infer<
  typeof KinesisStreamSourceConfigurationSchema
>

export const AWSKMSKeyARNSchema = z
  .string()
  .regex(/arn:.*/)
  .min(1)
  .max(512)
  .meta({ ref: 'AWSKMSKeyARN' })

export type AWSKMSKeyARN = z.infer<typeof AWSKMSKeyARNSchema>

export const KeyTypeSchema = z
  .enum(['AWS_OWNED_CMK', 'CUSTOMER_MANAGED_CMK'])
  .meta({ ref: 'KeyType' })

export type KeyType = z.infer<typeof KeyTypeSchema>

export const DeliveryStreamEncryptionConfigurationInputSchema = z
  .object({
    KeyARN: z
      .intersection(
        AWSKMSKeyARNSchema,
        z
          .any()
          .meta({
            description:
              'If you set <code>KeyType</code> to <code>CUSTOMER_MANAGED_CMK</code>, you must specify the Amazon Resource Name (ARN) of the CMK. If you set <code>KeyType</code> to <code>Amazon Web Services_OWNED_CMK</code>, Kinesis Data Firehose uses a service-account CMK.',
          }),
      )
      .exactOptional(),
    KeyType: z.intersection(
      KeyTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates the type of customer master key (CMK) to use for encryption. The default setting is <code>Amazon Web Services_OWNED_CMK</code>. For more information about CMKs, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#master_keys">Customer Master Keys (CMKs)</a>. When you invoke <a>CreateDeliveryStream</a> or <a>StartDeliveryStreamEncryption</a> with <code>KeyType</code> set to CUSTOMER_MANAGED_CMK, Kinesis Data Firehose invokes the Amazon KMS operation <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_CreateGrant.html">CreateGrant</a> to create a grant that allows the Kinesis Data Firehose service to use the customer managed CMK to perform encryption and decryption. Kinesis Data Firehose manages that grant. </p> <p>When you invoke <a>StartDeliveryStreamEncryption</a> to change the CMK for a delivery stream that is encrypted with a customer managed CMK, Kinesis Data Firehose schedules the grant it had on the old CMK for retirement.</p> <p>You can use a CMK of type CUSTOMER_MANAGED_CMK to encrypt up to 500 delivery streams. If a <a>CreateDeliveryStream</a> or <a>StartDeliveryStreamEncryption</a> operation exceeds this limit, Kinesis Data Firehose throws a <code>LimitExceededException</code>. </p> <important> <p>To encrypt your delivery stream, use symmetric CMKs. Kinesis Data Firehose doesn\'t support asymmetric CMKs. For information about symmetric and asymmetric CMKs, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symm-asymm-concepts.html">About Symmetric and Asymmetric CMKs</a> in the Amazon Web Services Key Management Service developer guide.</p> </important>',
        }),
    ),
  })
  .meta({
    description:
      'Specifies the type and Amazon Resource Name (ARN) of the CMK to use for Server-Side Encryption (SSE). ',
  })
  .meta({ ref: 'DeliveryStreamEncryptionConfigurationInput' })

export type DeliveryStreamEncryptionConfigurationInput = z.infer<
  typeof DeliveryStreamEncryptionConfigurationInputSchema
>

export const BucketARNSchema = z
  .string()
  .regex(/arn:.*/)
  .min(1)
  .max(2048)
  .meta({ ref: 'BucketARN' })

export type BucketARN = z.infer<typeof BucketARNSchema>

export const PrefixSchema = z.string().regex(/.*/).min(0).max(1024).meta({ ref: 'Prefix' })

export type Prefix = z.infer<typeof PrefixSchema>

export const ErrorOutputPrefixSchema = z
  .string()
  .regex(/.*/)
  .min(0)
  .max(1024)
  .meta({ ref: 'ErrorOutputPrefix' })

export type ErrorOutputPrefix = z.infer<typeof ErrorOutputPrefixSchema>

export const SizeInMBsSchema = z.int().min(1).max(128).meta({ ref: 'SizeInMBs' })

export type SizeInMBs = z.infer<typeof SizeInMBsSchema>

export const IntervalInSecondsSchema = z.int().min(60).max(900).meta({ ref: 'IntervalInSeconds' })

export type IntervalInSeconds = z.infer<typeof IntervalInSecondsSchema>

export const BufferingHintsSchema = z
  .object({
    SizeInMBs: z
      .intersection(
        SizeInMBsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Buffer incoming data to the specified size, in MiBs, before delivering it to the destination. The default value is 5. This parameter is optional but if you specify a value for it, you must also specify a value for <code>IntervalInSeconds</code>, and vice versa.</p> <p>We recommend setting this parameter to a value greater than the amount of data you typically ingest into the delivery stream in 10 seconds. For example, if you typically ingest data at 1 MiB/sec, the value should be 10 MiB or higher.</p>',
          }),
      )
      .exactOptional(),
    IntervalInSeconds: z
      .intersection(
        IntervalInSecondsSchema,
        z
          .any()
          .meta({
            description:
              'Buffer incoming data for the specified period of time, in seconds, before delivering it to the destination. The default value is 300. This parameter is optional but if you specify a value for it, you must also specify a value for <code>SizeInMBs</code>, and vice versa.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes hints for the buffering to perform before delivering data to the destination. These options are treated as hints, and therefore Kinesis Data Firehose might choose to use different values when it is optimal. The <code>SizeInMBs</code> and <code>IntervalInSeconds</code> parameters are optional. However, if specify a value for one of them, you must also provide a value for the other.',
  })
  .meta({ ref: 'BufferingHints' })

export type BufferingHints = z.infer<typeof BufferingHintsSchema>

export const CompressionFormatSchema = z
  .enum(['UNCOMPRESSED', 'GZIP', 'ZIP', 'Snappy', 'HADOOP_SNAPPY'])
  .meta({ ref: 'CompressionFormat' })

export type CompressionFormat = z.infer<typeof CompressionFormatSchema>

export const NoEncryptionConfigSchema = z
  .literal('NoEncryption')
  .meta({ ref: 'NoEncryptionConfig' })

export type NoEncryptionConfig = z.infer<typeof NoEncryptionConfigSchema>

export const KMSEncryptionConfigSchema = z
  .object({
    AWSKMSKeyARN: z.intersection(
      AWSKMSKeyARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the encryption key. Must belong to the same Amazon Web Services Region as the destination Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
        }),
    ),
  })
  .meta({ description: 'Describes an encryption key for a destination in Amazon S3.' })
  .meta({ ref: 'KMSEncryptionConfig' })

export type KMSEncryptionConfig = z.infer<typeof KMSEncryptionConfigSchema>

export const EncryptionConfigurationSchema = z
  .object({
    NoEncryptionConfig: z
      .intersection(
        NoEncryptionConfigSchema,
        z
          .any()
          .meta({
            description:
              'Specifically override existing encryption information to ensure that no encryption is used.',
          }),
      )
      .exactOptional(),
    KMSEncryptionConfig: z
      .intersection(KMSEncryptionConfigSchema, z.any().meta({ description: 'The encryption key.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes the encryption for a destination in Amazon S3.' })
  .meta({ ref: 'EncryptionConfiguration' })

export type EncryptionConfiguration = z.infer<typeof EncryptionConfigurationSchema>

export const BooleanObjectSchema = z.boolean().meta({ ref: 'BooleanObject' })

export type BooleanObject = z.infer<typeof BooleanObjectSchema>

export const LogGroupNameSchema = z
  .string()
  .regex(/[\.\-_\/#A-Za-z0-9]*/)
  .min(0)
  .max(512)
  .meta({ ref: 'LogGroupName' })

export type LogGroupName = z.infer<typeof LogGroupNameSchema>

export const LogStreamNameSchema = z
  .string()
  .regex(/[^:*]*/)
  .min(0)
  .max(512)
  .meta({ ref: 'LogStreamName' })

export type LogStreamName = z.infer<typeof LogStreamNameSchema>

export const CloudWatchLoggingOptionsSchema = z
  .object({
    Enabled: z
      .intersection(
        BooleanObjectSchema,
        z.any().meta({ description: 'Enables or disables CloudWatch logging.' }),
      )
      .exactOptional(),
    LogGroupName: z
      .intersection(
        LogGroupNameSchema,
        z
          .any()
          .meta({
            description:
              'The CloudWatch group name for logging. This value is required if CloudWatch logging is enabled.',
          }),
      )
      .exactOptional(),
    LogStreamName: z
      .intersection(
        LogStreamNameSchema,
        z
          .any()
          .meta({
            description:
              'The CloudWatch log stream name for logging. This value is required if CloudWatch logging is enabled.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Describes the Amazon CloudWatch logging options for your delivery stream.',
  })
  .meta({ ref: 'CloudWatchLoggingOptions' })

export type CloudWatchLoggingOptions = z.infer<typeof CloudWatchLoggingOptionsSchema>

export const S3DestinationConfigurationSchema = z
  .object({
    RoleARN: z.intersection(
      RoleARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
        }),
    ),
    BucketARN: z.intersection(
      BucketARNSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
        }),
    ),
    Prefix: z
      .intersection(
        PrefixSchema,
        z
          .any()
          .meta({
            description:
              'The "YYYY/MM/DD/HH" time format prefix is automatically used for delivered Amazon S3 files. You can also specify a custom prefix, as described in <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
          }),
      )
      .exactOptional(),
    ErrorOutputPrefix: z
      .intersection(
        ErrorOutputPrefixSchema,
        z
          .any()
          .meta({
            description:
              'A prefix that Kinesis Data Firehose evaluates and adds to failed records before writing them to S3. This prefix appears immediately following the bucket name. For information about how to specify this prefix, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
          }),
      )
      .exactOptional(),
    BufferingHints: z
      .intersection(
        BufferingHintsSchema,
        z
          .any()
          .meta({
            description:
              'The buffering option. If no value is specified, <code>BufferingHints</code> object default values are used.',
          }),
      )
      .exactOptional(),
    CompressionFormat: z
      .intersection(
        CompressionFormatSchema,
        z
          .any()
          .meta({
            description:
              '<p>The compression format. If no value is specified, the default is <code>UNCOMPRESSED</code>.</p> <p>The compression formats <code>SNAPPY</code> or <code>ZIP</code> cannot be specified for Amazon Redshift destinations because they are not supported by the Amazon Redshift <code>COPY</code> operation that reads from the S3 bucket.</p>',
          }),
      )
      .exactOptional(),
    EncryptionConfiguration: z
      .intersection(
        EncryptionConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The encryption configuration. If no value is specified, the default is no encryption.',
          }),
      )
      .exactOptional(),
    CloudWatchLoggingOptions: z
      .intersection(
        CloudWatchLoggingOptionsSchema,
        z.any().meta({ description: 'The CloudWatch logging options for your delivery stream.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the configuration of a destination in Amazon S3.' })
  .meta({ ref: 'S3DestinationConfiguration' })

export type S3DestinationConfiguration = z.infer<typeof S3DestinationConfigurationSchema>

export const ProcessorTypeSchema = z
  .enum(['RecordDeAggregation', 'Lambda', 'MetadataExtraction', 'AppendDelimiterToRecord'])
  .meta({ ref: 'ProcessorType' })

export type ProcessorType = z.infer<typeof ProcessorTypeSchema>

export const ProcessorParameterNameSchema = z
  .enum([
    'LambdaArn',
    'NumberOfRetries',
    'MetadataExtractionQuery',
    'JsonParsingEngine',
    'RoleArn',
    'BufferSizeInMBs',
    'BufferIntervalInSeconds',
    'SubRecordType',
    'Delimiter',
  ])
  .meta({ ref: 'ProcessorParameterName' })

export type ProcessorParameterName = z.infer<typeof ProcessorParameterNameSchema>

export const ProcessorParameterValueSchema = z
  .string()
  .regex(/^(?!\s*$).+/)
  .min(1)
  .max(5120)
  .meta({ ref: 'ProcessorParameterValue' })

export type ProcessorParameterValue = z.infer<typeof ProcessorParameterValueSchema>

export const ProcessorParameterSchema = z
  .object({
    ParameterName: z.intersection(
      ProcessorParameterNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the parameter. Currently the following default values are supported: 3 for <code>NumberOfRetries</code> and 60 for the <code>BufferIntervalInSeconds</code>. The <code>BufferSizeInMBs</code> ranges between 0.2 MB and up to 3MB. The default buffering hint is 1MB for all destinations, except Splunk. For Splunk, the default buffering hint is 256 KB. ',
        }),
    ),
    ParameterValue: z.intersection(
      ProcessorParameterValueSchema,
      z.any().meta({ description: 'The parameter value.' }),
    ),
  })
  .meta({ description: 'Describes the processor parameter. ' })
  .meta({ ref: 'ProcessorParameter' })

export type ProcessorParameter = z.infer<typeof ProcessorParameterSchema>

export const ProcessorParameterListSchema = z
  .array(ProcessorParameterSchema)
  .meta({ ref: 'ProcessorParameterList' })

export type ProcessorParameterList = z.infer<typeof ProcessorParameterListSchema>

export const ProcessorSchema = z
  .object({
    Type: z.intersection(
      ProcessorTypeSchema,
      z.any().meta({ description: 'The type of processor.' }),
    ),
    Parameters: z
      .intersection(
        ProcessorParameterListSchema,
        z.any().meta({ description: 'The processor parameters.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a data processor.' })
  .meta({ ref: 'Processor' })

export type Processor = z.infer<typeof ProcessorSchema>

export const ProcessorListSchema = z.array(ProcessorSchema).meta({ ref: 'ProcessorList' })

export type ProcessorList = z.infer<typeof ProcessorListSchema>

export const ProcessingConfigurationSchema = z
  .object({
    Enabled: z
      .intersection(
        BooleanObjectSchema,
        z.any().meta({ description: 'Enables or disables data processing.' }),
      )
      .exactOptional(),
    Processors: z
      .intersection(ProcessorListSchema, z.any().meta({ description: 'The data processors.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes a data processing configuration.' })
  .meta({ ref: 'ProcessingConfiguration' })

export type ProcessingConfiguration = z.infer<typeof ProcessingConfigurationSchema>

export const S3BackupModeSchema = z.enum(['Disabled', 'Enabled']).meta({ ref: 'S3BackupMode' })

export type S3BackupMode = z.infer<typeof S3BackupModeSchema>

export const NonEmptyStringWithoutWhitespaceSchema = z
  .string()
  .regex(/^\S+$/)
  .min(1)
  .max(1024)
  .meta({ ref: 'NonEmptyStringWithoutWhitespace' })

export type NonEmptyStringWithoutWhitespace = z.infer<typeof NonEmptyStringWithoutWhitespaceSchema>

export const SchemaConfigurationSchema = z
  .object({
    RoleARN: z
      .intersection(
        NonEmptyStringWithoutWhitespaceSchema,
        z
          .any()
          .meta({
            description:
              "<p>The role that Kinesis Data Firehose can use to access Amazon Web Services Glue. This role must be in the same account you use for Kinesis Data Firehose. Cross-account roles aren't allowed.</p> <important> <p>If the <code>SchemaConfiguration</code> request parameter is used as part of invoking the <code>CreateDeliveryStream</code> API, then the <code>RoleARN</code> property is required and its value must be specified.</p> </important>",
          }),
      )
      .exactOptional(),
    CatalogId: z
      .intersection(
        NonEmptyStringWithoutWhitespaceSchema,
        z
          .any()
          .meta({
            description:
              "The ID of the Amazon Web Services Glue Data Catalog. If you don't supply this, the Amazon Web Services account ID is used by default.",
          }),
      )
      .exactOptional(),
    DatabaseName: z
      .intersection(
        NonEmptyStringWithoutWhitespaceSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the name of the Amazon Web Services Glue database that contains the schema for the output data.</p> <important> <p>If the <code>SchemaConfiguration</code> request parameter is used as part of invoking the <code>CreateDeliveryStream</code> API, then the <code>DatabaseName</code> property is required and its value must be specified.</p> </important>',
          }),
      )
      .exactOptional(),
    TableName: z
      .intersection(
        NonEmptyStringWithoutWhitespaceSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the Amazon Web Services Glue table that contains the column information that constitutes your data schema.</p> <important> <p>If the <code>SchemaConfiguration</code> request parameter is used as part of invoking the <code>CreateDeliveryStream</code> API, then the <code>TableName</code> property is required and its value must be specified.</p> </important>',
          }),
      )
      .exactOptional(),
    Region: z
      .intersection(
        NonEmptyStringWithoutWhitespaceSchema,
        z
          .any()
          .meta({
            description:
              "If you don't specify an Amazon Web Services Region, the default is the current Region.",
          }),
      )
      .exactOptional(),
    VersionId: z
      .intersection(
        NonEmptyStringWithoutWhitespaceSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the table version for the output data schema. If you don't specify this version ID, or if you set it to <code>LATEST</code>, Kinesis Data Firehose uses the most recent version. This means that any updates to the table are automatically picked up.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the schema to which you want Kinesis Data Firehose to configure your data before it writes it to Amazon S3. This parameter is required if <code>Enabled</code> is set to true.',
  })
  .meta({ ref: 'SchemaConfiguration' })

export type SchemaConfiguration = z.infer<typeof SchemaConfigurationSchema>

export const NonEmptyStringSchema = z
  .string()
  .regex(/^(?!\s*$).+/)
  .min(1)
  .max(1024)
  .meta({ ref: 'NonEmptyString' })

export type NonEmptyString = z.infer<typeof NonEmptyStringSchema>

export const ColumnToJsonKeyMappingsSchema = z
  .record(z.string(), NonEmptyStringSchema)
  .meta({ ref: 'ColumnToJsonKeyMappings' })

export type ColumnToJsonKeyMappings = z.infer<typeof ColumnToJsonKeyMappingsSchema>

export const OpenXJsonSerDeSchema = z
  .object({
    ConvertDotsInJsonKeysToUnderscores: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              '<p>When set to <code>true</code>, specifies that the names of the keys include dots and that you want Kinesis Data Firehose to replace them with underscores. This is useful because Apache Hive does not allow dots in column names. For example, if the JSON contains a key whose name is "a.b", you can define the column name to be "a_b" when using this option.</p> <p>The default is <code>false</code>.</p>',
          }),
      )
      .exactOptional(),
    CaseInsensitive: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              'When set to <code>true</code>, which is the default, Kinesis Data Firehose converts JSON keys to lowercase before deserializing them.',
          }),
      )
      .exactOptional(),
    ColumnToJsonKeyMappings: z
      .intersection(
        ColumnToJsonKeyMappingsSchema,
        z
          .any()
          .meta({
            description:
              'Maps column names to JSON keys that aren\'t identical to the column names. This is useful when the JSON contains keys that are Hive keywords. For example, <code>timestamp</code> is a Hive keyword. If you have a JSON key named <code>timestamp</code>, set this parameter to <code>{"ts": "timestamp"}</code> to map this key to a column named <code>ts</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The OpenX SerDe. Used by Kinesis Data Firehose for deserializing data, which means converting it from the JSON format in preparation for serializing it to the Parquet or ORC format. This is one of two deserializers you can choose, depending on which one offers the functionality you need. The other option is the native Hive / HCatalog JsonSerDe.',
  })
  .meta({ ref: 'OpenXJsonSerDe' })

export type OpenXJsonSerDe = z.infer<typeof OpenXJsonSerDeSchema>

export const ListOfNonEmptyStringsSchema = z
  .array(NonEmptyStringSchema)
  .meta({ ref: 'ListOfNonEmptyStrings' })

export type ListOfNonEmptyStrings = z.infer<typeof ListOfNonEmptyStringsSchema>

export const HiveJsonSerDeSchema = z
  .object({
    TimestampFormats: z
      .intersection(
        ListOfNonEmptyStringsSchema,
        z
          .any()
          .meta({
            description:
              'Indicates how you want Kinesis Data Firehose to parse the date and timestamps that may be present in your input data JSON. To specify these format strings, follow the pattern syntax of JodaTime\'s DateTimeFormat format strings. For more information, see <a href="https://www.joda.org/joda-time/apidocs/org/joda/time/format/DateTimeFormat.html">Class DateTimeFormat</a>. You can also use the special value <code>millis</code> to parse timestamps in epoch milliseconds. If you don\'t specify a format, Kinesis Data Firehose uses <code>java.sql.Timestamp::valueOf</code> by default.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The native Hive / HCatalog JsonSerDe. Used by Kinesis Data Firehose for deserializing data, which means converting it from the JSON format in preparation for serializing it to the Parquet or ORC format. This is one of two deserializers you can choose, depending on which one offers the functionality you need. The other option is the OpenX SerDe.',
  })
  .meta({ ref: 'HiveJsonSerDe' })

export type HiveJsonSerDe = z.infer<typeof HiveJsonSerDeSchema>

export const DeserializerSchema = z
  .object({
    OpenXJsonSerDe: z
      .intersection(
        OpenXJsonSerDeSchema,
        z
          .any()
          .meta({
            description:
              'The OpenX SerDe. Used by Kinesis Data Firehose for deserializing data, which means converting it from the JSON format in preparation for serializing it to the Parquet or ORC format. This is one of two deserializers you can choose, depending on which one offers the functionality you need. The other option is the native Hive / HCatalog JsonSerDe.',
          }),
      )
      .exactOptional(),
    HiveJsonSerDe: z
      .intersection(
        HiveJsonSerDeSchema,
        z
          .any()
          .meta({
            description:
              'The native Hive / HCatalog JsonSerDe. Used by Kinesis Data Firehose for deserializing data, which means converting it from the JSON format in preparation for serializing it to the Parquet or ORC format. This is one of two deserializers you can choose, depending on which one offers the functionality you need. The other option is the OpenX SerDe.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The deserializer you want Kinesis Data Firehose to use for converting the input data from JSON. Kinesis Data Firehose then serializes the data to its final format using the <a>Serializer</a>. Kinesis Data Firehose supports two types of deserializers: the <a href="https://cwiki.apache.org/confluence/display/Hive/LanguageManual+DDL#LanguageManualDDL-JSON">Apache Hive JSON SerDe</a> and the <a href="https://github.com/rcongiu/Hive-JSON-Serde">OpenX JSON SerDe</a>.',
  })
  .meta({ ref: 'Deserializer' })

export type Deserializer = z.infer<typeof DeserializerSchema>

export const InputFormatConfigurationSchema = z
  .object({
    Deserializer: z
      .intersection(
        DeserializerSchema,
        z
          .any()
          .meta({
            description:
              'Specifies which deserializer to use. You can choose either the Apache Hive JSON SerDe or the OpenX JSON SerDe. If both are non-null, the server rejects the request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the deserializer you want to use to convert the format of the input data. This parameter is required if <code>Enabled</code> is set to true.',
  })
  .meta({ ref: 'InputFormatConfiguration' })

export type InputFormatConfiguration = z.infer<typeof InputFormatConfigurationSchema>

export const BlockSizeBytesSchema = z.int().min(67108864).meta({ ref: 'BlockSizeBytes' })

export type BlockSizeBytes = z.infer<typeof BlockSizeBytesSchema>

export const ParquetPageSizeBytesSchema = z.int().min(65536).meta({ ref: 'ParquetPageSizeBytes' })

export type ParquetPageSizeBytes = z.infer<typeof ParquetPageSizeBytesSchema>

export const ParquetCompressionSchema = z
  .enum(['UNCOMPRESSED', 'GZIP', 'SNAPPY'])
  .meta({ ref: 'ParquetCompression' })

export type ParquetCompression = z.infer<typeof ParquetCompressionSchema>

export const NonNegativeIntegerObjectSchema = z
  .int()
  .min(0)
  .meta({ ref: 'NonNegativeIntegerObject' })

export type NonNegativeIntegerObject = z.infer<typeof NonNegativeIntegerObjectSchema>

export const ParquetWriterVersionSchema = z.enum(['V1', 'V2']).meta({ ref: 'ParquetWriterVersion' })

export type ParquetWriterVersion = z.infer<typeof ParquetWriterVersionSchema>

export const ParquetSerDeSchema = z
  .object({
    BlockSizeBytes: z
      .intersection(
        BlockSizeBytesSchema,
        z
          .any()
          .meta({
            description:
              'The Hadoop Distributed File System (HDFS) block size. This is useful if you intend to copy the data from Amazon S3 to HDFS before querying. The default is 256 MiB and the minimum is 64 MiB. Kinesis Data Firehose uses this value for padding calculations.',
          }),
      )
      .exactOptional(),
    PageSizeBytes: z
      .intersection(
        ParquetPageSizeBytesSchema,
        z
          .any()
          .meta({
            description:
              'The Parquet page size. Column chunks are divided into pages. A page is conceptually an indivisible unit (in terms of compression and encoding). The minimum value is 64 KiB and the default is 1 MiB.',
          }),
      )
      .exactOptional(),
    Compression: z
      .intersection(
        ParquetCompressionSchema,
        z
          .any()
          .meta({
            description:
              'The compression code to use over data blocks. The possible values are <code>UNCOMPRESSED</code>, <code>SNAPPY</code>, and <code>GZIP</code>, with the default being <code>SNAPPY</code>. Use <code>SNAPPY</code> for higher decompression speed. Use <code>GZIP</code> if the compression ratio is more important than speed.',
          }),
      )
      .exactOptional(),
    EnableDictionaryCompression: z
      .intersection(
        BooleanObjectSchema,
        z.any().meta({ description: 'Indicates whether to enable dictionary compression.' }),
      )
      .exactOptional(),
    MaxPaddingBytes: z
      .intersection(
        NonNegativeIntegerObjectSchema,
        z
          .any()
          .meta({
            description:
              'The maximum amount of padding to apply. This is useful if you intend to copy the data from Amazon S3 to HDFS before querying. The default is 0.',
          }),
      )
      .exactOptional(),
    WriterVersion: z
      .intersection(
        ParquetWriterVersionSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the version of row format to output. The possible values are <code>V1</code> and <code>V2</code>. The default is <code>V1</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A serializer to use for converting data to the Parquet format before storing it in Amazon S3. For more information, see <a href="https://parquet.apache.org/documentation/latest/">Apache Parquet</a>.',
  })
  .meta({ ref: 'ParquetSerDe' })

export type ParquetSerDe = z.infer<typeof ParquetSerDeSchema>

export const OrcStripeSizeBytesSchema = z.int().min(8388608).meta({ ref: 'OrcStripeSizeBytes' })

export type OrcStripeSizeBytes = z.infer<typeof OrcStripeSizeBytesSchema>

export const OrcRowIndexStrideSchema = z.int().min(1000).meta({ ref: 'OrcRowIndexStride' })

export type OrcRowIndexStride = z.infer<typeof OrcRowIndexStrideSchema>

export const ProportionSchema = z.number().min(0).max(1).meta({ ref: 'Proportion' })

export type Proportion = z.infer<typeof ProportionSchema>

export const OrcCompressionSchema = z
  .enum(['NONE', 'ZLIB', 'SNAPPY'])
  .meta({ ref: 'OrcCompression' })

export type OrcCompression = z.infer<typeof OrcCompressionSchema>

export const ListOfNonEmptyStringsWithoutWhitespaceSchema = z
  .array(NonEmptyStringWithoutWhitespaceSchema)
  .meta({ ref: 'ListOfNonEmptyStringsWithoutWhitespace' })

export type ListOfNonEmptyStringsWithoutWhitespace = z.infer<
  typeof ListOfNonEmptyStringsWithoutWhitespaceSchema
>

export const OrcFormatVersionSchema = z.enum(['V0_11', 'V0_12']).meta({ ref: 'OrcFormatVersion' })

export type OrcFormatVersion = z.infer<typeof OrcFormatVersionSchema>

export const OrcSerDeSchema = z
  .object({
    StripeSizeBytes: z
      .intersection(
        OrcStripeSizeBytesSchema,
        z
          .any()
          .meta({
            description:
              'The number of bytes in each stripe. The default is 64 MiB and the minimum is 8 MiB.',
          }),
      )
      .exactOptional(),
    BlockSizeBytes: z
      .intersection(
        BlockSizeBytesSchema,
        z
          .any()
          .meta({
            description:
              'The Hadoop Distributed File System (HDFS) block size. This is useful if you intend to copy the data from Amazon S3 to HDFS before querying. The default is 256 MiB and the minimum is 64 MiB. Kinesis Data Firehose uses this value for padding calculations.',
          }),
      )
      .exactOptional(),
    RowIndexStride: z
      .intersection(
        OrcRowIndexStrideSchema,
        z
          .any()
          .meta({
            description:
              'The number of rows between index entries. The default is 10,000 and the minimum is 1,000.',
          }),
      )
      .exactOptional(),
    EnablePadding: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              'Set this to <code>true</code> to indicate that you want stripes to be padded to the HDFS block boundaries. This is useful if you intend to copy the data from Amazon S3 to HDFS before querying. The default is <code>false</code>.',
          }),
      )
      .exactOptional(),
    PaddingTolerance: z
      .intersection(
        ProportionSchema,
        z
          .any()
          .meta({
            description:
              '<p>A number between 0 and 1 that defines the tolerance for block padding as a decimal fraction of stripe size. The default value is 0.05, which means 5 percent of stripe size.</p> <p>For the default values of 64 MiB ORC stripes and 256 MiB HDFS blocks, the default block padding tolerance of 5 percent reserves a maximum of 3.2 MiB for padding within the 256 MiB block. In such a case, if the available size within the block is more than 3.2 MiB, a new, smaller stripe is inserted to fit within that space. This ensures that no stripe crosses block boundaries and causes remote reads within a node-local task.</p> <p>Kinesis Data Firehose ignores this parameter when <a>OrcSerDe$EnablePadding</a> is <code>false</code>.</p>',
          }),
      )
      .exactOptional(),
    Compression: z
      .intersection(
        OrcCompressionSchema,
        z
          .any()
          .meta({
            description:
              'The compression code to use over data blocks. The default is <code>SNAPPY</code>.',
          }),
      )
      .exactOptional(),
    BloomFilterColumns: z
      .intersection(
        ListOfNonEmptyStringsWithoutWhitespaceSchema,
        z
          .any()
          .meta({
            description:
              'The column names for which you want Kinesis Data Firehose to create bloom filters. The default is <code>null</code>.',
          }),
      )
      .exactOptional(),
    BloomFilterFalsePositiveProbability: z
      .intersection(
        ProportionSchema,
        z
          .any()
          .meta({
            description:
              'The Bloom filter false positive probability (FPP). The lower the FPP, the bigger the Bloom filter. The default value is 0.05, the minimum is 0, and the maximum is 1.',
          }),
      )
      .exactOptional(),
    DictionaryKeyThreshold: z
      .intersection(
        ProportionSchema,
        z
          .any()
          .meta({
            description:
              'Represents the fraction of the total number of non-null rows. To turn off dictionary encoding, set this fraction to a number that is less than the number of distinct keys in a dictionary. To always use dictionary encoding, set this threshold to 1.',
          }),
      )
      .exactOptional(),
    FormatVersion: z
      .intersection(
        OrcFormatVersionSchema,
        z
          .any()
          .meta({
            description:
              'The version of the file to write. The possible values are <code>V0_11</code> and <code>V0_12</code>. The default is <code>V0_12</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A serializer to use for converting data to the ORC format before storing it in Amazon S3. For more information, see <a href="https://orc.apache.org/docs/">Apache ORC</a>.',
  })
  .meta({ ref: 'OrcSerDe' })

export type OrcSerDe = z.infer<typeof OrcSerDeSchema>

export const SerializerSchema = z
  .object({
    ParquetSerDe: z
      .intersection(
        ParquetSerDeSchema,
        z
          .any()
          .meta({
            description:
              'A serializer to use for converting data to the Parquet format before storing it in Amazon S3. For more information, see <a href="https://parquet.apache.org/documentation/latest/">Apache Parquet</a>.',
          }),
      )
      .exactOptional(),
    OrcSerDe: z
      .intersection(
        OrcSerDeSchema,
        z
          .any()
          .meta({
            description:
              'A serializer to use for converting data to the ORC format before storing it in Amazon S3. For more information, see <a href="https://orc.apache.org/docs/">Apache ORC</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The serializer that you want Kinesis Data Firehose to use to convert data to the target format before writing it to Amazon S3. Kinesis Data Firehose supports two types of serializers: the <a href="https://hive.apache.org/javadocs/r1.2.2/api/org/apache/hadoop/hive/ql/io/orc/OrcSerde.html">ORC SerDe</a> and the <a href="https://hive.apache.org/javadocs/r1.2.2/api/org/apache/hadoop/hive/ql/io/parquet/serde/ParquetHiveSerDe.html">Parquet SerDe</a>.',
  })
  .meta({ ref: 'Serializer' })

export type Serializer = z.infer<typeof SerializerSchema>

export const OutputFormatConfigurationSchema = z
  .object({
    Serializer: z
      .intersection(
        SerializerSchema,
        z
          .any()
          .meta({
            description:
              'Specifies which serializer to use. You can choose either the ORC SerDe or the Parquet SerDe. If both are non-null, the server rejects the request.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the serializer that you want Kinesis Data Firehose to use to convert the format of your data before it writes it to Amazon S3. This parameter is required if <code>Enabled</code> is set to true.',
  })
  .meta({ ref: 'OutputFormatConfiguration' })

export type OutputFormatConfiguration = z.infer<typeof OutputFormatConfigurationSchema>

export const DataFormatConversionConfigurationSchema = z
  .object({
    SchemaConfiguration: z
      .intersection(
        SchemaConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the Amazon Web Services Glue Data Catalog table that contains the column information. This parameter is required if <code>Enabled</code> is set to true.',
          }),
      )
      .exactOptional(),
    InputFormatConfiguration: z
      .intersection(
        InputFormatConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the deserializer that you want Kinesis Data Firehose to use to convert the format of your data from JSON. This parameter is required if <code>Enabled</code> is set to true.',
          }),
      )
      .exactOptional(),
    OutputFormatConfiguration: z
      .intersection(
        OutputFormatConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the serializer that you want Kinesis Data Firehose to use to convert the format of your data to the Parquet or ORC format. This parameter is required if <code>Enabled</code> is set to true.',
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              'Defaults to <code>true</code>. Set it to <code>false</code> if you want to disable format conversion while preserving the configuration details.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies that you want Kinesis Data Firehose to convert data from the JSON format to the Parquet or ORC format before writing it to Amazon S3. Kinesis Data Firehose uses the serializer and deserializer that you specify, in addition to the column information from the Amazon Web Services Glue table, to deserialize your input data from JSON and then serialize it to the Parquet or ORC format. For more information, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/record-format-conversion.html">Kinesis Data Firehose Record Format Conversion</a>.',
  })
  .meta({ ref: 'DataFormatConversionConfiguration' })

export type DataFormatConversionConfiguration = z.infer<
  typeof DataFormatConversionConfigurationSchema
>

export const RetryDurationInSecondsSchema = z
  .int()
  .min(0)
  .max(7200)
  .meta({ ref: 'RetryDurationInSeconds' })

export type RetryDurationInSeconds = z.infer<typeof RetryDurationInSecondsSchema>

export const RetryOptionsSchema = z
  .object({
    DurationInSeconds: z
      .intersection(
        RetryDurationInSecondsSchema,
        z
          .any()
          .meta({
            description:
              'The period of time during which Kinesis Data Firehose retries to deliver data to the specified Amazon S3 prefix.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' The retry behavior in case Kinesis Data Firehose is unable to deliver data to an Amazon S3 prefix.',
  })
  .meta({ ref: 'RetryOptions' })

export type RetryOptions = z.infer<typeof RetryOptionsSchema>

export const DynamicPartitioningConfigurationSchema = z
  .object({
    RetryOptions: z
      .intersection(
        RetryOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The retry behavior in case Kinesis Data Firehose is unable to deliver data to an Amazon S3 prefix.',
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              'Specifies that the dynamic partitioning is enabled for this Kinesis Data Firehose delivery stream.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration of the dynamic partitioning mechanism that creates smaller data sets from the streaming data by partitioning it based on partition keys. Currently, dynamic partitioning is only supported for Amazon S3 destinations. ',
  })
  .meta({ ref: 'DynamicPartitioningConfiguration' })

export type DynamicPartitioningConfiguration = z.infer<
  typeof DynamicPartitioningConfigurationSchema
>

export const ExtendedS3DestinationConfigurationSchema = z
  .object({
    RoleARN: z.intersection(
      RoleARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
        }),
    ),
    BucketARN: z.intersection(
      BucketARNSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
        }),
    ),
    Prefix: z
      .intersection(
        PrefixSchema,
        z
          .any()
          .meta({
            description:
              'The "YYYY/MM/DD/HH" time format prefix is automatically used for delivered Amazon S3 files. You can also specify a custom prefix, as described in <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
          }),
      )
      .exactOptional(),
    ErrorOutputPrefix: z
      .intersection(
        ErrorOutputPrefixSchema,
        z
          .any()
          .meta({
            description:
              'A prefix that Kinesis Data Firehose evaluates and adds to failed records before writing them to S3. This prefix appears immediately following the bucket name. For information about how to specify this prefix, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
          }),
      )
      .exactOptional(),
    BufferingHints: z
      .intersection(BufferingHintsSchema, z.any().meta({ description: 'The buffering option.' }))
      .exactOptional(),
    CompressionFormat: z
      .intersection(
        CompressionFormatSchema,
        z
          .any()
          .meta({
            description:
              'The compression format. If no value is specified, the default is UNCOMPRESSED.',
          }),
      )
      .exactOptional(),
    EncryptionConfiguration: z
      .intersection(
        EncryptionConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The encryption configuration. If no value is specified, the default is no encryption.',
          }),
      )
      .exactOptional(),
    CloudWatchLoggingOptions: z
      .intersection(
        CloudWatchLoggingOptionsSchema,
        z
          .any()
          .meta({ description: 'The Amazon CloudWatch logging options for your delivery stream.' }),
      )
      .exactOptional(),
    ProcessingConfiguration: z
      .intersection(
        ProcessingConfigurationSchema,
        z.any().meta({ description: 'The data processing configuration.' }),
      )
      .exactOptional(),
    S3BackupMode: z
      .intersection(
        S3BackupModeSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon S3 backup mode. After you create a delivery stream, you can update it to enable Amazon S3 backup if it is disabled. If backup is enabled, you can't update the delivery stream to disable it. ",
          }),
      )
      .exactOptional(),
    S3BackupConfiguration: z
      .intersection(
        S3DestinationConfigurationSchema,
        z.any().meta({ description: 'The configuration for backup in Amazon S3.' }),
      )
      .exactOptional(),
    DataFormatConversionConfiguration: z
      .intersection(
        DataFormatConversionConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The serializer, deserializer, and schema for converting data from the JSON format to the Parquet or ORC format before writing it to Amazon S3.',
          }),
      )
      .exactOptional(),
    DynamicPartitioningConfiguration: z
      .intersection(
        DynamicPartitioningConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration of the dynamic partitioning mechanism that creates smaller data sets from the streaming data by partitioning it based on partition keys. Currently, dynamic partitioning is only supported for Amazon S3 destinations. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the configuration of a destination in Amazon S3.' })
  .meta({ ref: 'ExtendedS3DestinationConfiguration' })

export type ExtendedS3DestinationConfiguration = z.infer<
  typeof ExtendedS3DestinationConfigurationSchema
>

export const ClusterJDBCURLSchema = z
  .string()
  .regex(
    /jdbc:(redshift|postgresql):\/\/((?!-)[A-Za-z0-9-]{1,63}(?<!-)\.)+redshift\.([a-zA-Z0-9\.]+):\d{1,5}\/[a-zA-Z0-9_$-]+/,
  )
  .min(1)
  .max(512)
  .meta({ ref: 'ClusterJDBCURL' })

export type ClusterJDBCURL = z.infer<typeof ClusterJDBCURLSchema>

export const DataTableNameSchema = z
  .string()
  .regex(/.*/)
  .min(1)
  .max(512)
  .meta({ ref: 'DataTableName' })

export type DataTableName = z.infer<typeof DataTableNameSchema>

export const DataTableColumnsSchema = z
  .string()
  .regex(/.*/)
  .min(0)
  .max(204800)
  .meta({ ref: 'DataTableColumns' })

export type DataTableColumns = z.infer<typeof DataTableColumnsSchema>

export const CopyOptionsSchema = z
  .string()
  .regex(/.*/)
  .min(0)
  .max(204800)
  .meta({ ref: 'CopyOptions' })

export type CopyOptions = z.infer<typeof CopyOptionsSchema>

export const CopyCommandSchema = z
  .object({
    DataTableName: z.intersection(
      DataTableNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the target table. The table must already exist in the database.',
        }),
    ),
    DataTableColumns: z
      .intersection(
        DataTableColumnsSchema,
        z.any().meta({ description: 'A comma-separated list of column names.' }),
      )
      .exactOptional(),
    CopyOptions: z
      .intersection(
        CopyOptionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Optional parameters to use with the Amazon Redshift <code>COPY</code> command. For more information, see the "Optional Parameters" section of <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_COPY.html">Amazon Redshift COPY command</a>. Some possible examples that would apply to Kinesis Data Firehose are as follows:</p> <p> <code>delimiter \'\\t\' lzop;</code> - fields are delimited with "\\t" (TAB character) and compressed using lzop.</p> <p> <code>delimiter \'|\'</code> - fields are delimited with "|" (this is the default delimiter).</p> <p> <code>delimiter \'|\' escape</code> - the delimiter should be escaped.</p> <p> <code>fixedwidth \'venueid:3,venuename:25,venuecity:12,venuestate:2,venueseats:6\'</code> - fields are fixed width in the source, with each width specified after every column in the table.</p> <p> <code>JSON \'s3://mybucket/jsonpaths.txt\'</code> - data is in JSON format, and the path specified is the format of the data.</p> <p>For more examples, see <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_COPY_command_examples.html">Amazon Redshift COPY command examples</a>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a <code>COPY</code> command for Amazon Redshift.' })
  .meta({ ref: 'CopyCommand' })

export type CopyCommand = z.infer<typeof CopyCommandSchema>

export const UsernameSchema = z.string().regex(/.*/).min(1).max(512).meta({ ref: 'Username' })

export type Username = z.infer<typeof UsernameSchema>

export const PasswordSchema = z.string().regex(/.*/).min(6).max(512).meta({ ref: 'Password' })

export type Password = z.infer<typeof PasswordSchema>

export const RedshiftRetryDurationInSecondsSchema = z
  .int()
  .min(0)
  .max(7200)
  .meta({ ref: 'RedshiftRetryDurationInSeconds' })

export type RedshiftRetryDurationInSeconds = z.infer<typeof RedshiftRetryDurationInSecondsSchema>

export const RedshiftRetryOptionsSchema = z
  .object({
    DurationInSeconds: z
      .intersection(
        RedshiftRetryDurationInSecondsSchema,
        z
          .any()
          .meta({
            description:
              'The length of time during which Kinesis Data Firehose retries delivery after a failure, starting from the initial request and including the first attempt. The default value is 3600 seconds (60 minutes). Kinesis Data Firehose does not retry if the value of <code>DurationInSeconds</code> is 0 (zero) or if the first delivery attempt takes longer than the current value.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Configures retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon Redshift.',
  })
  .meta({ ref: 'RedshiftRetryOptions' })

export type RedshiftRetryOptions = z.infer<typeof RedshiftRetryOptionsSchema>

export const RedshiftS3BackupModeSchema = z
  .enum(['Disabled', 'Enabled'])
  .meta({ ref: 'RedshiftS3BackupMode' })

export type RedshiftS3BackupMode = z.infer<typeof RedshiftS3BackupModeSchema>

export const RedshiftDestinationConfigurationSchema = z
  .object({
    RoleARN: z.intersection(
      RoleARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
        }),
    ),
    ClusterJDBCURL: z.intersection(
      ClusterJDBCURLSchema,
      z.any().meta({ description: 'The database connection string.' }),
    ),
    CopyCommand: z.intersection(
      CopyCommandSchema,
      z.any().meta({ description: 'The <code>COPY</code> command.' }),
    ),
    Username: z.intersection(
      UsernameSchema,
      z.any().meta({ description: 'The name of the user.' }),
    ),
    Password: z.intersection(PasswordSchema, z.any().meta({ description: 'The user password.' })),
    RetryOptions: z
      .intersection(
        RedshiftRetryOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon Redshift. Default value is 3600 (60 minutes).',
          }),
      )
      .exactOptional(),
    S3Configuration: z.intersection(
      S3DestinationConfigurationSchema,
      z
        .any()
        .meta({
          description:
            "<p>The configuration for the intermediate Amazon S3 location from which Amazon Redshift obtains data. Restrictions are described in the topic for <a>CreateDeliveryStream</a>.</p> <p>The compression formats <code>SNAPPY</code> or <code>ZIP</code> cannot be specified in <code>RedshiftDestinationConfiguration.S3Configuration</code> because the Amazon Redshift <code>COPY</code> operation that reads from the S3 bucket doesn't support these compression formats.</p>",
        }),
    ),
    ProcessingConfiguration: z
      .intersection(
        ProcessingConfigurationSchema,
        z.any().meta({ description: 'The data processing configuration.' }),
      )
      .exactOptional(),
    S3BackupMode: z
      .intersection(
        RedshiftS3BackupModeSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon S3 backup mode. After you create a delivery stream, you can update it to enable Amazon S3 backup if it is disabled. If backup is enabled, you can't update the delivery stream to disable it. ",
          }),
      )
      .exactOptional(),
    S3BackupConfiguration: z
      .intersection(
        S3DestinationConfigurationSchema,
        z.any().meta({ description: 'The configuration for backup in Amazon S3.' }),
      )
      .exactOptional(),
    CloudWatchLoggingOptions: z
      .intersection(
        CloudWatchLoggingOptionsSchema,
        z.any().meta({ description: 'The CloudWatch logging options for your delivery stream.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the configuration of a destination in Amazon Redshift.' })
  .meta({ ref: 'RedshiftDestinationConfiguration' })

export type RedshiftDestinationConfiguration = z.infer<
  typeof RedshiftDestinationConfigurationSchema
>

export const ElasticsearchDomainARNSchema = z
  .string()
  .regex(/arn:.*/)
  .min(1)
  .max(512)
  .meta({ ref: 'ElasticsearchDomainARN' })

export type ElasticsearchDomainARN = z.infer<typeof ElasticsearchDomainARNSchema>

export const ElasticsearchClusterEndpointSchema = z
  .string()
  .regex(/https:.*/)
  .min(1)
  .max(512)
  .meta({ ref: 'ElasticsearchClusterEndpoint' })

export type ElasticsearchClusterEndpoint = z.infer<typeof ElasticsearchClusterEndpointSchema>

export const ElasticsearchIndexNameSchema = z
  .string()
  .regex(/.*/)
  .min(1)
  .max(80)
  .meta({ ref: 'ElasticsearchIndexName' })

export type ElasticsearchIndexName = z.infer<typeof ElasticsearchIndexNameSchema>

export const ElasticsearchTypeNameSchema = z
  .string()
  .regex(/.*/)
  .min(0)
  .max(100)
  .meta({ ref: 'ElasticsearchTypeName' })

export type ElasticsearchTypeName = z.infer<typeof ElasticsearchTypeNameSchema>

export const ElasticsearchIndexRotationPeriodSchema = z
  .enum(['NoRotation', 'OneHour', 'OneDay', 'OneWeek', 'OneMonth'])
  .meta({ ref: 'ElasticsearchIndexRotationPeriod' })

export type ElasticsearchIndexRotationPeriod = z.infer<
  typeof ElasticsearchIndexRotationPeriodSchema
>

export const ElasticsearchBufferingIntervalInSecondsSchema = z
  .int()
  .min(60)
  .max(900)
  .meta({ ref: 'ElasticsearchBufferingIntervalInSeconds' })

export type ElasticsearchBufferingIntervalInSeconds = z.infer<
  typeof ElasticsearchBufferingIntervalInSecondsSchema
>

export const ElasticsearchBufferingSizeInMBsSchema = z
  .int()
  .min(1)
  .max(100)
  .meta({ ref: 'ElasticsearchBufferingSizeInMBs' })

export type ElasticsearchBufferingSizeInMBs = z.infer<typeof ElasticsearchBufferingSizeInMBsSchema>

export const ElasticsearchBufferingHintsSchema = z
  .object({
    IntervalInSeconds: z
      .intersection(
        ElasticsearchBufferingIntervalInSecondsSchema,
        z
          .any()
          .meta({
            description:
              'Buffer incoming data for the specified period of time, in seconds, before delivering it to the destination. The default value is 300 (5 minutes).',
          }),
      )
      .exactOptional(),
    SizeInMBs: z
      .intersection(
        ElasticsearchBufferingSizeInMBsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Buffer incoming data to the specified size, in MBs, before delivering it to the destination. The default value is 5.</p> <p>We recommend setting this parameter to a value greater than the amount of data you typically ingest into the delivery stream in 10 seconds. For example, if you typically ingest data at 1 MB/sec, the value should be 10 MB or higher.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the buffering to perform before delivering data to the Amazon ES destination.',
  })
  .meta({ ref: 'ElasticsearchBufferingHints' })

export type ElasticsearchBufferingHints = z.infer<typeof ElasticsearchBufferingHintsSchema>

export const ElasticsearchRetryDurationInSecondsSchema = z
  .int()
  .min(0)
  .max(7200)
  .meta({ ref: 'ElasticsearchRetryDurationInSeconds' })

export type ElasticsearchRetryDurationInSeconds = z.infer<
  typeof ElasticsearchRetryDurationInSecondsSchema
>

export const ElasticsearchRetryOptionsSchema = z
  .object({
    DurationInSeconds: z
      .intersection(
        ElasticsearchRetryDurationInSecondsSchema,
        z
          .any()
          .meta({
            description:
              'After an initial failure to deliver to Amazon ES, the total amount of time during which Kinesis Data Firehose retries delivery (including the first attempt). After this time has elapsed, the failed documents are written to Amazon S3. Default value is 300 seconds (5 minutes). A value of 0 (zero) results in no retries.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Configures retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon ES.',
  })
  .meta({ ref: 'ElasticsearchRetryOptions' })

export type ElasticsearchRetryOptions = z.infer<typeof ElasticsearchRetryOptionsSchema>

export const ElasticsearchS3BackupModeSchema = z
  .enum(['FailedDocumentsOnly', 'AllDocuments'])
  .meta({ ref: 'ElasticsearchS3BackupMode' })

export type ElasticsearchS3BackupMode = z.infer<typeof ElasticsearchS3BackupModeSchema>

export const SubnetIdListSchema = z
  .array(NonEmptyStringWithoutWhitespaceSchema)
  .min(1)
  .max(16)
  .meta({ ref: 'SubnetIdList' })

export type SubnetIdList = z.infer<typeof SubnetIdListSchema>

export const SecurityGroupIdListSchema = z
  .array(NonEmptyStringWithoutWhitespaceSchema)
  .min(1)
  .max(5)
  .meta({ ref: 'SecurityGroupIdList' })

export type SecurityGroupIdList = z.infer<typeof SecurityGroupIdListSchema>

export const VpcConfigurationSchema = z
  .object({
    SubnetIds: z.intersection(
      SubnetIdListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The IDs of the subnets that you want Kinesis Data Firehose to use to create ENIs in the VPC of the Amazon ES destination. Make sure that the routing tables and inbound and outbound rules allow traffic to flow from the subnets whose IDs are specified here to the subnets that have the destination Amazon ES endpoints. Kinesis Data Firehose creates at least one ENI in each of the subnets that are specified here. Do not delete or modify these ENIs.</p> <p>The number of ENIs that Kinesis Data Firehose creates in the subnets specified here scales up and down automatically based on throughput. To enable Kinesis Data Firehose to scale up the number of ENIs to match throughput, ensure that you have sufficient quota. To help you calculate the quota you need, assume that Kinesis Data Firehose can create up to three ENIs for this delivery stream for each of the subnets specified here. For more information about ENI quota, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html#vpc-limits-enis">Network Interfaces </a> in the Amazon VPC Quotas topic.</p>',
        }),
    ),
    RoleARN: z.intersection(
      RoleARNSchema,
      z
        .any()
        .meta({
          description:
            "<p>The ARN of the IAM role that you want the delivery stream to use to create endpoints in the destination VPC. You can use your existing Kinesis Data Firehose delivery role or you can specify a new role. In either case, make sure that the role trusts the Kinesis Data Firehose service principal and that it grants the following permissions:</p> <ul> <li> <p> <code>ec2:DescribeVpcs</code> </p> </li> <li> <p> <code>ec2:DescribeVpcAttribute</code> </p> </li> <li> <p> <code>ec2:DescribeSubnets</code> </p> </li> <li> <p> <code>ec2:DescribeSecurityGroups</code> </p> </li> <li> <p> <code>ec2:DescribeNetworkInterfaces</code> </p> </li> <li> <p> <code>ec2:CreateNetworkInterface</code> </p> </li> <li> <p> <code>ec2:CreateNetworkInterfacePermission</code> </p> </li> <li> <p> <code>ec2:DeleteNetworkInterface</code> </p> </li> </ul> <p>If you revoke these permissions after you create the delivery stream, Kinesis Data Firehose can't scale out by creating more ENIs when necessary. You might therefore see a degradation in performance.</p>",
        }),
    ),
    SecurityGroupIds: z.intersection(
      SecurityGroupIdListSchema,
      z
        .any()
        .meta({
          description:
            'The IDs of the security groups that you want Kinesis Data Firehose to use when it creates ENIs in the VPC of the Amazon ES destination. You can use the same security group that the Amazon ES domain uses or different ones. If you specify different security groups here, ensure that they allow outbound HTTPS traffic to the Amazon ES domain\'s security group. Also ensure that the Amazon ES domain\'s security group allows HTTPS traffic from the security groups specified here. If you use the same security group for both your delivery stream and the Amazon ES domain, make sure the security group inbound rule allows HTTPS traffic. For more information about security group rules, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_SecurityGroups.html#SecurityGroupRules">Security group rules</a> in the Amazon VPC documentation.',
        }),
    ),
  })
  .meta({ description: 'The details of the VPC of the Amazon ES destination.' })
  .meta({ ref: 'VpcConfiguration' })

export type VpcConfiguration = z.infer<typeof VpcConfigurationSchema>

export const ElasticsearchDestinationConfigurationSchema = z
  .object({
    RoleARN: z.intersection(
      RoleARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the IAM role to be assumed by Kinesis Data Firehose for calling the Amazon ES Configuration API and for indexing documents. For more information, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/controlling-access.html#using-iam-s3">Grant Kinesis Data Firehose Access to an Amazon S3 Destination</a> and <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
        }),
    ),
    DomainARN: z
      .intersection(
        ElasticsearchDomainARNSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ARN of the Amazon ES domain. The IAM role must have permissions for <code>DescribeDomain</code>, <code>DescribeDomains</code>, and <code>DescribeDomainConfig</code> after assuming the role specified in <b>RoleARN</b>. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.</p> <p>Specify either <code>ClusterEndpoint</code> or <code>DomainARN</code>.</p>',
          }),
      )
      .exactOptional(),
    ClusterEndpoint: z
      .intersection(
        ElasticsearchClusterEndpointSchema,
        z
          .any()
          .meta({
            description:
              'The endpoint to use when communicating with the cluster. Specify either this <code>ClusterEndpoint</code> or the <code>DomainARN</code> field.',
          }),
      )
      .exactOptional(),
    IndexName: z.intersection(
      ElasticsearchIndexNameSchema,
      z.any().meta({ description: 'The Elasticsearch index name.' }),
    ),
    TypeName: z
      .intersection(
        ElasticsearchTypeNameSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Elasticsearch type name. For Elasticsearch 6.x, there can be only one type per index. If you try to specify a new type for an existing index that already has another type, Kinesis Data Firehose returns an error during run time.</p> <p>For Elasticsearch 7.x, don't specify a <code>TypeName</code>.</p>",
          }),
      )
      .exactOptional(),
    IndexRotationPeriod: z
      .intersection(
        ElasticsearchIndexRotationPeriodSchema,
        z
          .any()
          .meta({
            description:
              'The Elasticsearch index rotation period. Index rotation appends a timestamp to the <code>IndexName</code> to facilitate the expiration of old data. For more information, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/basic-deliver.html#es-index-rotation">Index Rotation for the Amazon ES Destination</a>. The default value is <code>OneDay</code>.',
          }),
      )
      .exactOptional(),
    BufferingHints: z
      .intersection(
        ElasticsearchBufferingHintsSchema,
        z
          .any()
          .meta({
            description:
              'The buffering options. If no value is specified, the default values for <code>ElasticsearchBufferingHints</code> are used.',
          }),
      )
      .exactOptional(),
    RetryOptions: z
      .intersection(
        ElasticsearchRetryOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon ES. The default value is 300 (5 minutes).',
          }),
      )
      .exactOptional(),
    S3BackupMode: z
      .intersection(
        ElasticsearchS3BackupModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Defines how documents should be delivered to Amazon S3. When it is set to <code>FailedDocumentsOnly</code>, Kinesis Data Firehose writes any documents that could not be indexed to the configured Amazon S3 destination, with <code>AmazonOpenSearchService-failed/</code> appended to the key prefix. When set to <code>AllDocuments</code>, Kinesis Data Firehose delivers all incoming records to Amazon S3, and also writes failed documents with <code>AmazonOpenSearchService-failed/</code> appended to the prefix. For more information, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/basic-deliver.html#es-s3-backup">Amazon S3 Backup for the Amazon ES Destination</a>. Default value is <code>FailedDocumentsOnly</code>.</p> <p>You can\'t change this backup mode after you create the delivery stream. </p>',
          }),
      )
      .exactOptional(),
    S3Configuration: z.intersection(
      S3DestinationConfigurationSchema,
      z.any().meta({ description: 'The configuration for the backup Amazon S3 location.' }),
    ),
    ProcessingConfiguration: z
      .intersection(
        ProcessingConfigurationSchema,
        z.any().meta({ description: 'The data processing configuration.' }),
      )
      .exactOptional(),
    CloudWatchLoggingOptions: z
      .intersection(
        CloudWatchLoggingOptionsSchema,
        z
          .any()
          .meta({ description: 'The Amazon CloudWatch logging options for your delivery stream.' }),
      )
      .exactOptional(),
    VpcConfiguration: z
      .intersection(
        VpcConfigurationSchema,
        z.any().meta({ description: 'The details of the VPC of the Amazon ES destination.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the configuration of a destination in Amazon ES.' })
  .meta({ ref: 'ElasticsearchDestinationConfiguration' })

export type ElasticsearchDestinationConfiguration = z.infer<
  typeof ElasticsearchDestinationConfigurationSchema
>

export const AmazonopensearchserviceDomainARNSchema = z
  .string()
  .regex(/arn:.*/)
  .min(1)
  .max(512)
  .meta({ ref: 'AmazonopensearchserviceDomainARN' })

export type AmazonopensearchserviceDomainARN = z.infer<
  typeof AmazonopensearchserviceDomainARNSchema
>

export const AmazonopensearchserviceClusterEndpointSchema = z
  .string()
  .regex(/https:.*/)
  .min(1)
  .max(512)
  .meta({ ref: 'AmazonopensearchserviceClusterEndpoint' })

export type AmazonopensearchserviceClusterEndpoint = z.infer<
  typeof AmazonopensearchserviceClusterEndpointSchema
>

export const AmazonopensearchserviceIndexNameSchema = z
  .string()
  .regex(/.*/)
  .min(1)
  .max(80)
  .meta({ ref: 'AmazonopensearchserviceIndexName' })

export type AmazonopensearchserviceIndexName = z.infer<
  typeof AmazonopensearchserviceIndexNameSchema
>

export const AmazonopensearchserviceTypeNameSchema = z
  .string()
  .regex(/.*/)
  .min(0)
  .max(100)
  .meta({ ref: 'AmazonopensearchserviceTypeName' })

export type AmazonopensearchserviceTypeName = z.infer<typeof AmazonopensearchserviceTypeNameSchema>

export const AmazonopensearchserviceIndexRotationPeriodSchema = z
  .enum(['NoRotation', 'OneHour', 'OneDay', 'OneWeek', 'OneMonth'])
  .meta({ ref: 'AmazonopensearchserviceIndexRotationPeriod' })

export type AmazonopensearchserviceIndexRotationPeriod = z.infer<
  typeof AmazonopensearchserviceIndexRotationPeriodSchema
>

export const AmazonopensearchserviceBufferingIntervalInSecondsSchema = z
  .int()
  .min(60)
  .max(900)
  .meta({ ref: 'AmazonopensearchserviceBufferingIntervalInSeconds' })

export type AmazonopensearchserviceBufferingIntervalInSeconds = z.infer<
  typeof AmazonopensearchserviceBufferingIntervalInSecondsSchema
>

export const AmazonopensearchserviceBufferingSizeInMBsSchema = z
  .int()
  .min(1)
  .max(100)
  .meta({ ref: 'AmazonopensearchserviceBufferingSizeInMBs' })

export type AmazonopensearchserviceBufferingSizeInMBs = z.infer<
  typeof AmazonopensearchserviceBufferingSizeInMBsSchema
>

export const AmazonopensearchserviceBufferingHintsSchema = z
  .object({
    IntervalInSeconds: z
      .intersection(
        AmazonopensearchserviceBufferingIntervalInSecondsSchema,
        z
          .any()
          .meta({
            description:
              'Buffer incoming data for the specified period of time, in seconds, before delivering it to the destination. The default value is 300 (5 minutes). ',
          }),
      )
      .exactOptional(),
    SizeInMBs: z
      .intersection(
        AmazonopensearchserviceBufferingSizeInMBsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Buffer incoming data to the specified size, in MBs, before delivering it to the destination. The default value is 5.</p> <p>We recommend setting this parameter to a value greater than the amount of data you typically ingest into the delivery stream in 10 seconds. For example, if you typically ingest data at 1 MB/sec, the value should be 10 MB or higher. </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the buffering to perform before delivering data to the Amazon OpenSearch Service destination. ',
  })
  .meta({ ref: 'AmazonopensearchserviceBufferingHints' })

export type AmazonopensearchserviceBufferingHints = z.infer<
  typeof AmazonopensearchserviceBufferingHintsSchema
>

export const AmazonopensearchserviceRetryDurationInSecondsSchema = z
  .int()
  .min(0)
  .max(7200)
  .meta({ ref: 'AmazonopensearchserviceRetryDurationInSeconds' })

export type AmazonopensearchserviceRetryDurationInSeconds = z.infer<
  typeof AmazonopensearchserviceRetryDurationInSecondsSchema
>

export const AmazonopensearchserviceRetryOptionsSchema = z
  .object({
    DurationInSeconds: z
      .intersection(
        AmazonopensearchserviceRetryDurationInSecondsSchema,
        z
          .any()
          .meta({
            description:
              'After an initial failure to deliver to Amazon OpenSearch Service, the total amount of time during which Kinesis Data Firehose retries delivery (including the first attempt). After this time has elapsed, the failed documents are written to Amazon S3. Default value is 300 seconds (5 minutes). A value of 0 (zero) results in no retries. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Configures retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon OpenSearch Service. ',
  })
  .meta({ ref: 'AmazonopensearchserviceRetryOptions' })

export type AmazonopensearchserviceRetryOptions = z.infer<
  typeof AmazonopensearchserviceRetryOptionsSchema
>

export const AmazonopensearchserviceS3BackupModeSchema = z
  .enum(['FailedDocumentsOnly', 'AllDocuments'])
  .meta({ ref: 'AmazonopensearchserviceS3BackupMode' })

export type AmazonopensearchserviceS3BackupMode = z.infer<
  typeof AmazonopensearchserviceS3BackupModeSchema
>

export const AmazonopensearchserviceDestinationConfigurationSchema = z
  .object({
    RoleARN: z.intersection(
      RoleARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the IAM role to be assumed by Kinesis Data Firehose for calling the Amazon OpenSearch Service Configuration API and for indexing documents.',
        }),
    ),
    DomainARN: z
      .intersection(
        AmazonopensearchserviceDomainARNSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the Amazon OpenSearch Service domain. The IAM role must have permissions for DescribeElasticsearchDomain, DescribeElasticsearchDomains, and DescribeElasticsearchDomainConfig after assuming the role specified in RoleARN. ',
          }),
      )
      .exactOptional(),
    ClusterEndpoint: z
      .intersection(
        AmazonopensearchserviceClusterEndpointSchema,
        z
          .any()
          .meta({
            description:
              'The endpoint to use when communicating with the cluster. Specify either this ClusterEndpoint or the DomainARN field. ',
          }),
      )
      .exactOptional(),
    IndexName: z.intersection(
      AmazonopensearchserviceIndexNameSchema,
      z.any().meta({ description: 'The ElasticsearAmazon OpenSearch Service index name.' }),
    ),
    TypeName: z
      .intersection(
        AmazonopensearchserviceTypeNameSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon OpenSearch Service type name. For Elasticsearch 6.x, there can be only one type per index. If you try to specify a new type for an existing index that already has another type, Kinesis Data Firehose returns an error during run time. ',
          }),
      )
      .exactOptional(),
    IndexRotationPeriod: z
      .intersection(
        AmazonopensearchserviceIndexRotationPeriodSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon OpenSearch Service index rotation period. Index rotation appends a timestamp to the IndexName to facilitate the expiration of old data.',
          }),
      )
      .exactOptional(),
    BufferingHints: z
      .intersection(
        AmazonopensearchserviceBufferingHintsSchema,
        z
          .any()
          .meta({
            description:
              'The buffering options. If no value is specified, the default values for AmazonopensearchserviceBufferingHints are used. ',
          }),
      )
      .exactOptional(),
    RetryOptions: z
      .intersection(
        AmazonopensearchserviceRetryOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon OpenSearch Service. The default value is 300 (5 minutes). ',
          }),
      )
      .exactOptional(),
    S3BackupMode: z
      .intersection(
        AmazonopensearchserviceS3BackupModeSchema,
        z
          .any()
          .meta({
            description:
              'Defines how documents should be delivered to Amazon S3. When it is set to FailedDocumentsOnly, Kinesis Data Firehose writes any documents that could not be indexed to the configured Amazon S3 destination, with AmazonOpenSearchService-failed/ appended to the key prefix. When set to AllDocuments, Kinesis Data Firehose delivers all incoming records to Amazon S3, and also writes failed documents with AmazonOpenSearchService-failed/ appended to the prefix. ',
          }),
      )
      .exactOptional(),
    S3Configuration: S3DestinationConfigurationSchema,
    ProcessingConfiguration: ProcessingConfigurationSchema.exactOptional(),
    CloudWatchLoggingOptions: CloudWatchLoggingOptionsSchema.exactOptional(),
    VpcConfiguration: VpcConfigurationSchema.exactOptional(),
  })
  .meta({
    description: 'Describes the configuration of a destination in Amazon OpenSearch Service',
  })
  .meta({ ref: 'AmazonopensearchserviceDestinationConfiguration' })

export type AmazonopensearchserviceDestinationConfiguration = z.infer<
  typeof AmazonopensearchserviceDestinationConfigurationSchema
>

export const HECEndpointSchema = z
  .string()
  .regex(/.*/)
  .min(0)
  .max(2048)
  .meta({ ref: 'HECEndpoint' })

export type HECEndpoint = z.infer<typeof HECEndpointSchema>

export const HECEndpointTypeSchema = z.enum(['Raw', 'Event']).meta({ ref: 'HECEndpointType' })

export type HECEndpointType = z.infer<typeof HECEndpointTypeSchema>

export const HECTokenSchema = z.string().regex(/.*/).min(0).max(2048).meta({ ref: 'HECToken' })

export type HECToken = z.infer<typeof HECTokenSchema>

export const HECAcknowledgmentTimeoutInSecondsSchema = z
  .int()
  .min(180)
  .max(600)
  .meta({ ref: 'HECAcknowledgmentTimeoutInSeconds' })

export type HECAcknowledgmentTimeoutInSeconds = z.infer<
  typeof HECAcknowledgmentTimeoutInSecondsSchema
>

export const SplunkRetryDurationInSecondsSchema = z
  .int()
  .min(0)
  .max(7200)
  .meta({ ref: 'SplunkRetryDurationInSeconds' })

export type SplunkRetryDurationInSeconds = z.infer<typeof SplunkRetryDurationInSecondsSchema>

export const SplunkRetryOptionsSchema = z
  .object({
    DurationInSeconds: z
      .intersection(
        SplunkRetryDurationInSecondsSchema,
        z
          .any()
          .meta({
            description:
              "The total amount of time that Kinesis Data Firehose spends on retries. This duration starts after the initial attempt to send data to Splunk fails. It doesn't include the periods during which Kinesis Data Firehose waits for acknowledgment from Splunk after each attempt.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Configures retry behavior in case Kinesis Data Firehose is unable to deliver documents to Splunk, or if it doesn't receive an acknowledgment from Splunk.",
  })
  .meta({ ref: 'SplunkRetryOptions' })

export type SplunkRetryOptions = z.infer<typeof SplunkRetryOptionsSchema>

export const SplunkS3BackupModeSchema = z
  .enum(['FailedEventsOnly', 'AllEvents'])
  .meta({ ref: 'SplunkS3BackupMode' })

export type SplunkS3BackupMode = z.infer<typeof SplunkS3BackupModeSchema>

export const SplunkDestinationConfigurationSchema = z
  .object({
    HECEndpoint: z.intersection(
      HECEndpointSchema,
      z
        .any()
        .meta({
          description:
            'The HTTP Event Collector (HEC) endpoint to which Kinesis Data Firehose sends your data.',
        }),
    ),
    HECEndpointType: z.intersection(
      HECEndpointTypeSchema,
      z.any().meta({ description: 'This type can be either "Raw" or "Event."' }),
    ),
    HECToken: z.intersection(
      HECTokenSchema,
      z
        .any()
        .meta({
          description:
            'This is a GUID that you obtain from your Splunk cluster when you create a new HEC endpoint.',
        }),
    ),
    HECAcknowledgmentTimeoutInSeconds: z
      .intersection(
        HECAcknowledgmentTimeoutInSecondsSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time that Kinesis Data Firehose waits to receive an acknowledgment from Splunk after it sends it data. At the end of the timeout period, Kinesis Data Firehose either tries to send the data again or considers it an error, based on your retry settings.',
          }),
      )
      .exactOptional(),
    RetryOptions: z
      .intersection(
        SplunkRetryOptionsSchema,
        z
          .any()
          .meta({
            description:
              "The retry behavior in case Kinesis Data Firehose is unable to deliver data to Splunk, or if it doesn't receive an acknowledgment of receipt from Splunk.",
          }),
      )
      .exactOptional(),
    S3BackupMode: z
      .intersection(
        SplunkS3BackupModeSchema,
        z
          .any()
          .meta({
            description:
              "<p>Defines how documents should be delivered to Amazon S3. When set to <code>FailedEventsOnly</code>, Kinesis Data Firehose writes any data that could not be indexed to the configured Amazon S3 destination. When set to <code>AllEvents</code>, Kinesis Data Firehose delivers all incoming records to Amazon S3, and also writes failed documents to Amazon S3. The default value is <code>FailedEventsOnly</code>.</p> <p>You can update this backup mode from <code>FailedEventsOnly</code> to <code>AllEvents</code>. You can't update it from <code>AllEvents</code> to <code>FailedEventsOnly</code>.</p>",
          }),
      )
      .exactOptional(),
    S3Configuration: z.intersection(
      S3DestinationConfigurationSchema,
      z.any().meta({ description: 'The configuration for the backup Amazon S3 location.' }),
    ),
    ProcessingConfiguration: z
      .intersection(
        ProcessingConfigurationSchema,
        z.any().meta({ description: 'The data processing configuration.' }),
      )
      .exactOptional(),
    CloudWatchLoggingOptions: z
      .intersection(
        CloudWatchLoggingOptionsSchema,
        z
          .any()
          .meta({ description: 'The Amazon CloudWatch logging options for your delivery stream.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the configuration of a destination in Splunk.' })
  .meta({ ref: 'SplunkDestinationConfiguration' })

export type SplunkDestinationConfiguration = z.infer<typeof SplunkDestinationConfigurationSchema>

export const HttpEndpointUrlSchema = z
  .string()
  .regex(/https:\/\/.*/)
  .min(1)
  .max(1000)
  .meta({ ref: 'HttpEndpointUrl' })

export type HttpEndpointUrl = z.infer<typeof HttpEndpointUrlSchema>

export const HttpEndpointNameSchema = z
  .string()
  .regex(/^(?!\s*$).+/)
  .min(1)
  .max(256)
  .meta({ ref: 'HttpEndpointName' })

export type HttpEndpointName = z.infer<typeof HttpEndpointNameSchema>

export const HttpEndpointAccessKeySchema = z
  .string()
  .regex(/.*/)
  .min(0)
  .max(4096)
  .meta({ ref: 'HttpEndpointAccessKey' })

export type HttpEndpointAccessKey = z.infer<typeof HttpEndpointAccessKeySchema>

export const HttpEndpointConfigurationSchema = z
  .object({
    Url: z.intersection(
      HttpEndpointUrlSchema,
      z
        .any()
        .meta({
          description:
            '<p>The URL of the HTTP endpoint selected as the destination.</p> <important> <p>If you choose an HTTP endpoint as your destination, review and follow the instructions in the <a href="https://docs.aws.amazon.com/firehose/latest/dev/httpdeliveryrequestresponse.html">Appendix - HTTP Endpoint Delivery Request and Response Specifications</a>.</p> </important>',
        }),
    ),
    Name: z
      .intersection(
        HttpEndpointNameSchema,
        z.any().meta({ description: 'The name of the HTTP endpoint selected as the destination.' }),
      )
      .exactOptional(),
    AccessKey: z
      .intersection(
        HttpEndpointAccessKeySchema,
        z
          .any()
          .meta({
            description:
              'The access key required for Kinesis Firehose to authenticate with the HTTP endpoint selected as the destination.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the configuration of the HTTP endpoint to which Kinesis Firehose delivers data.',
  })
  .meta({ ref: 'HttpEndpointConfiguration' })

export type HttpEndpointConfiguration = z.infer<typeof HttpEndpointConfigurationSchema>

export const HttpEndpointBufferingSizeInMBsSchema = z
  .int()
  .min(1)
  .max(64)
  .meta({ ref: 'HttpEndpointBufferingSizeInMBs' })

export type HttpEndpointBufferingSizeInMBs = z.infer<typeof HttpEndpointBufferingSizeInMBsSchema>

export const HttpEndpointBufferingIntervalInSecondsSchema = z
  .int()
  .min(60)
  .max(900)
  .meta({ ref: 'HttpEndpointBufferingIntervalInSeconds' })

export type HttpEndpointBufferingIntervalInSeconds = z.infer<
  typeof HttpEndpointBufferingIntervalInSecondsSchema
>

export const HttpEndpointBufferingHintsSchema = z
  .object({
    SizeInMBs: z
      .intersection(
        HttpEndpointBufferingSizeInMBsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Buffer incoming data to the specified size, in MBs, before delivering it to the destination. The default value is 5. </p> <p>We recommend setting this parameter to a value greater than the amount of data you typically ingest into the delivery stream in 10 seconds. For example, if you typically ingest data at 1 MB/sec, the value should be 10 MB or higher. </p>',
          }),
      )
      .exactOptional(),
    IntervalInSeconds: z
      .intersection(
        HttpEndpointBufferingIntervalInSecondsSchema,
        z
          .any()
          .meta({
            description:
              'Buffer incoming data for the specified period of time, in seconds, before delivering it to the destination. The default value is 300 (5 minutes). ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the buffering options that can be applied before data is delivered to the HTTP endpoint destination. Kinesis Data Firehose treats these options as hints, and it might choose to use more optimal values. The <code>SizeInMBs</code> and <code>IntervalInSeconds</code> parameters are optional. However, if specify a value for one of them, you must also provide a value for the other. ',
  })
  .meta({ ref: 'HttpEndpointBufferingHints' })

export type HttpEndpointBufferingHints = z.infer<typeof HttpEndpointBufferingHintsSchema>

export const ContentEncodingSchema = z.enum(['NONE', 'GZIP']).meta({ ref: 'ContentEncoding' })

export type ContentEncoding = z.infer<typeof ContentEncodingSchema>

export const HttpEndpointAttributeNameSchema = z
  .string()
  .regex(/^(?!\s*$).+/)
  .min(1)
  .max(256)
  .meta({ ref: 'HttpEndpointAttributeName' })

export type HttpEndpointAttributeName = z.infer<typeof HttpEndpointAttributeNameSchema>

export const HttpEndpointAttributeValueSchema = z
  .string()
  .regex(/.*/)
  .min(0)
  .max(1024)
  .meta({ ref: 'HttpEndpointAttributeValue' })

export type HttpEndpointAttributeValue = z.infer<typeof HttpEndpointAttributeValueSchema>

export const HttpEndpointCommonAttributeSchema = z
  .object({
    AttributeName: z.intersection(
      HttpEndpointAttributeNameSchema,
      z.any().meta({ description: 'The name of the HTTP endpoint common attribute.' }),
    ),
    AttributeValue: z.intersection(
      HttpEndpointAttributeValueSchema,
      z.any().meta({ description: 'The value of the HTTP endpoint common attribute.' }),
    ),
  })
  .meta({
    description:
      "Describes the metadata that's delivered to the specified HTTP endpoint destination.",
  })
  .meta({ ref: 'HttpEndpointCommonAttribute' })

export type HttpEndpointCommonAttribute = z.infer<typeof HttpEndpointCommonAttributeSchema>

export const HttpEndpointCommonAttributesListSchema = z
  .array(HttpEndpointCommonAttributeSchema)
  .min(0)
  .max(50)
  .meta({ ref: 'HttpEndpointCommonAttributesList' })

export type HttpEndpointCommonAttributesList = z.infer<
  typeof HttpEndpointCommonAttributesListSchema
>

export const HttpEndpointRequestConfigurationSchema = z
  .object({
    ContentEncoding: z
      .intersection(
        ContentEncodingSchema,
        z
          .any()
          .meta({
            description:
              'Kinesis Data Firehose uses the content encoding to compress the body of a request before sending the request to the destination. For more information, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Encoding">Content-Encoding</a> in MDN Web Docs, the official Mozilla documentation.',
          }),
      )
      .exactOptional(),
    CommonAttributes: z
      .intersection(
        HttpEndpointCommonAttributesListSchema,
        z
          .any()
          .meta({ description: 'Describes the metadata sent to the HTTP endpoint destination.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of the HTTP endpoint request.' })
  .meta({ ref: 'HttpEndpointRequestConfiguration' })

export type HttpEndpointRequestConfiguration = z.infer<
  typeof HttpEndpointRequestConfigurationSchema
>

export const HttpEndpointRetryDurationInSecondsSchema = z
  .int()
  .min(0)
  .max(7200)
  .meta({ ref: 'HttpEndpointRetryDurationInSeconds' })

export type HttpEndpointRetryDurationInSeconds = z.infer<
  typeof HttpEndpointRetryDurationInSecondsSchema
>

export const HttpEndpointRetryOptionsSchema = z
  .object({
    DurationInSeconds: z
      .intersection(
        HttpEndpointRetryDurationInSecondsSchema,
        z
          .any()
          .meta({
            description:
              "The total amount of time that Kinesis Data Firehose spends on retries. This duration starts after the initial attempt to send data to the custom destination via HTTPS endpoint fails. It doesn't include the periods during which Kinesis Data Firehose waits for acknowledgment from the specified destination after each attempt. ",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Describes the retry behavior in case Kinesis Data Firehose is unable to deliver data to the specified HTTP endpoint destination, or if it doesn't receive a valid acknowledgment of receipt from the specified HTTP endpoint destination.",
  })
  .meta({ ref: 'HttpEndpointRetryOptions' })

export type HttpEndpointRetryOptions = z.infer<typeof HttpEndpointRetryOptionsSchema>

export const HttpEndpointS3BackupModeSchema = z
  .enum(['FailedDataOnly', 'AllData'])
  .meta({ ref: 'HttpEndpointS3BackupMode' })

export type HttpEndpointS3BackupMode = z.infer<typeof HttpEndpointS3BackupModeSchema>

export const HttpEndpointDestinationConfigurationSchema = z
  .object({
    EndpointConfiguration: z.intersection(
      HttpEndpointConfigurationSchema,
      z
        .any()
        .meta({
          description: 'The configuration of the HTTP endpoint selected as the destination.',
        }),
    ),
    BufferingHints: z
      .intersection(
        HttpEndpointBufferingHintsSchema,
        z
          .any()
          .meta({
            description:
              'The buffering options that can be used before data is delivered to the specified destination. Kinesis Data Firehose treats these options as hints, and it might choose to use more optimal values. The <code>SizeInMBs</code> and <code>IntervalInSeconds</code> parameters are optional. However, if you specify a value for one of them, you must also provide a value for the other. ',
          }),
      )
      .exactOptional(),
    CloudWatchLoggingOptions: CloudWatchLoggingOptionsSchema.exactOptional(),
    RequestConfiguration: z
      .intersection(
        HttpEndpointRequestConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration of the requeste sent to the HTTP endpoint specified as the destination.',
          }),
      )
      .exactOptional(),
    ProcessingConfiguration: ProcessingConfigurationSchema.exactOptional(),
    RoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              'Kinesis Data Firehose uses this IAM role for all the permissions that the delivery stream needs.',
          }),
      )
      .exactOptional(),
    RetryOptions: z
      .intersection(
        HttpEndpointRetryOptionsSchema,
        z
          .any()
          .meta({
            description:
              "Describes the retry behavior in case Kinesis Data Firehose is unable to deliver data to the specified HTTP endpoint destination, or if it doesn't receive a valid acknowledgment of receipt from the specified HTTP endpoint destination.",
          }),
      )
      .exactOptional(),
    S3BackupMode: z
      .intersection(
        HttpEndpointS3BackupModeSchema,
        z
          .any()
          .meta({
            description:
              'Describes the S3 bucket backup options for the data that Kinesis Data Firehose delivers to the HTTP endpoint destination. You can back up all documents (<code>AllData</code>) or only the documents that Kinesis Data Firehose could not deliver to the specified HTTP endpoint destination (<code>FailedDataOnly</code>).',
          }),
      )
      .exactOptional(),
    S3Configuration: S3DestinationConfigurationSchema,
  })
  .meta({ description: 'Describes the configuration of the HTTP endpoint destination.' })
  .meta({ ref: 'HttpEndpointDestinationConfiguration' })

export type HttpEndpointDestinationConfiguration = z.infer<
  typeof HttpEndpointDestinationConfigurationSchema
>

export const TagKeySchema = z
  .string()
  .regex(/^(?!aws:)[\p{L}\p{Z}\p{N}_.:\/=+\-@%]*$/u)
  .min(1)
  .max(128)
  .meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/^[\p{L}\p{Z}\p{N}_.:\/=+\-@%]*$/u)
  .min(0)
  .max(256)
  .meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the tag. Maximum length: 128 characters. Valid characters: Unicode letters, digits, white space, _ . / = + - % @',
        }),
    ),
    Value: z
      .intersection(
        TagValueSchema,
        z
          .any()
          .meta({
            description:
              'An optional string, which you can use to describe or define the tag. Maximum length: 256 characters. Valid characters: Unicode letters, digits, white space, _ . / = + - % @',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata that you can assign to a delivery stream, consisting of a key-value pair.',
  })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const TagDeliveryStreamInputTagListSchema = z
  .array(TagSchema)
  .min(1)
  .max(50)
  .meta({ ref: 'TagDeliveryStreamInputTagList' })

export type TagDeliveryStreamInputTagList = z.infer<typeof TagDeliveryStreamInputTagListSchema>

export const AmazonOpenSearchServerlessCollectionEndpointSchema = z
  .string()
  .regex(/https:.*/)
  .min(1)
  .max(512)
  .meta({ ref: 'AmazonOpenSearchServerlessCollectionEndpoint' })

export type AmazonOpenSearchServerlessCollectionEndpoint = z.infer<
  typeof AmazonOpenSearchServerlessCollectionEndpointSchema
>

export const AmazonOpenSearchServerlessIndexNameSchema = z
  .string()
  .regex(/.*/)
  .min(1)
  .max(80)
  .meta({ ref: 'AmazonOpenSearchServerlessIndexName' })

export type AmazonOpenSearchServerlessIndexName = z.infer<
  typeof AmazonOpenSearchServerlessIndexNameSchema
>

export const AmazonOpenSearchServerlessBufferingIntervalInSecondsSchema = z
  .int()
  .min(60)
  .max(900)
  .meta({ ref: 'AmazonOpenSearchServerlessBufferingIntervalInSeconds' })

export type AmazonOpenSearchServerlessBufferingIntervalInSeconds = z.infer<
  typeof AmazonOpenSearchServerlessBufferingIntervalInSecondsSchema
>

export const AmazonOpenSearchServerlessBufferingSizeInMBsSchema = z
  .int()
  .min(1)
  .max(100)
  .meta({ ref: 'AmazonOpenSearchServerlessBufferingSizeInMBs' })

export type AmazonOpenSearchServerlessBufferingSizeInMBs = z.infer<
  typeof AmazonOpenSearchServerlessBufferingSizeInMBsSchema
>

export const AmazonOpenSearchServerlessBufferingHintsSchema = z
  .object({
    IntervalInSeconds: z
      .intersection(
        AmazonOpenSearchServerlessBufferingIntervalInSecondsSchema,
        z
          .any()
          .meta({
            description:
              'Buffer incoming data for the specified period of time, in seconds, before delivering it to the destination. The default value is 300 (5 minutes).',
          }),
      )
      .exactOptional(),
    SizeInMBs: z
      .intersection(
        AmazonOpenSearchServerlessBufferingSizeInMBsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Buffer incoming data to the specified size, in MBs, before delivering it to the destination. The default value is 5. </p> <p>We recommend setting this parameter to a value greater than the amount of data you typically ingest into the delivery stream in 10 seconds. For example, if you typically ingest data at 1 MB/sec, the value should be 10 MB or higher.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the buffering to perform before delivering data to the Serverless offering for Amazon OpenSearch Service destination.',
  })
  .meta({ ref: 'AmazonOpenSearchServerlessBufferingHints' })

export type AmazonOpenSearchServerlessBufferingHints = z.infer<
  typeof AmazonOpenSearchServerlessBufferingHintsSchema
>

export const AmazonOpenSearchServerlessRetryDurationInSecondsSchema = z
  .int()
  .min(0)
  .max(7200)
  .meta({ ref: 'AmazonOpenSearchServerlessRetryDurationInSeconds' })

export type AmazonOpenSearchServerlessRetryDurationInSeconds = z.infer<
  typeof AmazonOpenSearchServerlessRetryDurationInSecondsSchema
>

export const AmazonOpenSearchServerlessRetryOptionsSchema = z
  .object({
    DurationInSeconds: z
      .intersection(
        AmazonOpenSearchServerlessRetryDurationInSecondsSchema,
        z
          .any()
          .meta({
            description:
              'After an initial failure to deliver to the Serverless offering for Amazon OpenSearch Service, the total amount of time during which Kinesis Data Firehose retries delivery (including the first attempt). After this time has elapsed, the failed documents are written to Amazon S3. Default value is 300 seconds (5 minutes). A value of 0 (zero) results in no retries.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Configures retry behavior in case Kinesis Data Firehose is unable to deliver documents to the Serverless offering for Amazon OpenSearch Service.',
  })
  .meta({ ref: 'AmazonOpenSearchServerlessRetryOptions' })

export type AmazonOpenSearchServerlessRetryOptions = z.infer<
  typeof AmazonOpenSearchServerlessRetryOptionsSchema
>

export const AmazonOpenSearchServerlessS3BackupModeSchema = z
  .enum(['FailedDocumentsOnly', 'AllDocuments'])
  .meta({ ref: 'AmazonOpenSearchServerlessS3BackupMode' })

export type AmazonOpenSearchServerlessS3BackupMode = z.infer<
  typeof AmazonOpenSearchServerlessS3BackupModeSchema
>

export const AmazonOpenSearchServerlessDestinationConfigurationSchema = z
  .object({
    RoleARN: z.intersection(
      RoleARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the IAM role to be assumed by Kinesis Data Firehose for calling the Serverless offering for Amazon OpenSearch Service Configuration API and for indexing documents.',
        }),
    ),
    CollectionEndpoint: z
      .intersection(
        AmazonOpenSearchServerlessCollectionEndpointSchema,
        z
          .any()
          .meta({
            description:
              'The endpoint to use when communicating with the collection in the Serverless offering for Amazon OpenSearch Service.',
          }),
      )
      .exactOptional(),
    IndexName: z.intersection(
      AmazonOpenSearchServerlessIndexNameSchema,
      z
        .any()
        .meta({ description: 'The Serverless offering for Amazon OpenSearch Service index name.' }),
    ),
    BufferingHints: z
      .intersection(
        AmazonOpenSearchServerlessBufferingHintsSchema,
        z
          .any()
          .meta({
            description:
              'The buffering options. If no value is specified, the default values for AmazonopensearchserviceBufferingHints are used.',
          }),
      )
      .exactOptional(),
    RetryOptions: z
      .intersection(
        AmazonOpenSearchServerlessRetryOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to the Serverless offering for Amazon OpenSearch Service. The default value is 300 (5 minutes).',
          }),
      )
      .exactOptional(),
    S3BackupMode: z
      .intersection(
        AmazonOpenSearchServerlessS3BackupModeSchema,
        z
          .any()
          .meta({
            description:
              'Defines how documents should be delivered to Amazon S3. When it is set to FailedDocumentsOnly, Kinesis Data Firehose writes any documents that could not be indexed to the configured Amazon S3 destination, with AmazonOpenSearchService-failed/ appended to the key prefix. When set to AllDocuments, Kinesis Data Firehose delivers all incoming records to Amazon S3, and also writes failed documents with AmazonOpenSearchService-failed/ appended to the prefix.',
          }),
      )
      .exactOptional(),
    S3Configuration: S3DestinationConfigurationSchema,
    ProcessingConfiguration: ProcessingConfigurationSchema.exactOptional(),
    CloudWatchLoggingOptions: CloudWatchLoggingOptionsSchema.exactOptional(),
    VpcConfiguration: VpcConfigurationSchema.exactOptional(),
  })
  .meta({
    description:
      'Describes the configuration of a destination in the Serverless offering for Amazon OpenSearch Service.',
  })
  .meta({ ref: 'AmazonOpenSearchServerlessDestinationConfiguration' })

export type AmazonOpenSearchServerlessDestinationConfiguration = z.infer<
  typeof AmazonOpenSearchServerlessDestinationConfigurationSchema
>

export const CreateDeliveryStreamInputSchema = z
  .object({
    DeliveryStreamName: z.intersection(
      DeliveryStreamNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the delivery stream. This name must be unique per Amazon Web Services account in the same Amazon Web Services Region. If the delivery streams are in different accounts or different Regions, you can have multiple delivery streams with the same name.',
        }),
    ),
    DeliveryStreamType: z
      .intersection(
        DeliveryStreamTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The delivery stream type. This parameter can be one of the following values:</p> <ul> <li> <p> <code>DirectPut</code>: Provider applications access the delivery stream directly.</p> </li> <li> <p> <code>KinesisStreamAsSource</code>: The delivery stream uses a Kinesis data stream as a source.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    KinesisStreamSourceConfiguration: z
      .intersection(
        KinesisStreamSourceConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'When a Kinesis data stream is used as the source for the delivery stream, a <a>KinesisStreamSourceConfiguration</a> containing the Kinesis data stream Amazon Resource Name (ARN) and the role ARN for the source stream.',
          }),
      )
      .exactOptional(),
    DeliveryStreamEncryptionConfigurationInput: z
      .intersection(
        DeliveryStreamEncryptionConfigurationInputSchema,
        z
          .any()
          .meta({
            description:
              'Used to specify the type and Amazon Resource Name (ARN) of the KMS key needed for Server-Side Encryption (SSE).',
          }),
      )
      .exactOptional(),
    S3DestinationConfiguration: z
      .intersection(
        S3DestinationConfigurationSchema,
        z
          .any()
          .meta({
            description:
              '[Deprecated] The destination in Amazon S3. You can specify only one destination.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    ExtendedS3DestinationConfiguration: z
      .intersection(
        ExtendedS3DestinationConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The destination in Amazon S3. You can specify only one destination.',
          }),
      )
      .exactOptional(),
    RedshiftDestinationConfiguration: z
      .intersection(
        RedshiftDestinationConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The destination in Amazon Redshift. You can specify only one destination.',
          }),
      )
      .exactOptional(),
    ElasticsearchDestinationConfiguration: z
      .intersection(
        ElasticsearchDestinationConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The destination in Amazon ES. You can specify only one destination.',
          }),
      )
      .exactOptional(),
    AmazonopensearchserviceDestinationConfiguration: z
      .intersection(
        AmazonopensearchserviceDestinationConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The destination in Amazon OpenSearch Service. You can specify only one destination.',
          }),
      )
      .exactOptional(),
    SplunkDestinationConfiguration: z
      .intersection(
        SplunkDestinationConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The destination in Splunk. You can specify only one destination.',
          }),
      )
      .exactOptional(),
    HttpEndpointDestinationConfiguration: z
      .intersection(
        HttpEndpointDestinationConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Enables configuring Kinesis Firehose to deliver data to any HTTP endpoint destination. You can specify only one destination.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagDeliveryStreamInputTagListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A set of tags to assign to the delivery stream. A tag is a key-value pair that you can define and assign to Amazon Web Services resources. Tags are metadata. For example, you can add friendly names and descriptions or other types of information that can help you distinguish the delivery stream. For more information about tags, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html">Using Cost Allocation Tags</a> in the Amazon Web Services Billing and Cost Management User Guide.</p> <p>You can specify up to 50 tags when creating a delivery stream.</p>',
          }),
      )
      .exactOptional(),
    AmazonOpenSearchServerlessDestinationConfiguration: z
      .intersection(
        AmazonOpenSearchServerlessDestinationConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The destination in the Serverless offering for Amazon OpenSearch Service. You can specify only one destination.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateDeliveryStreamInput' })

export type CreateDeliveryStreamInput = z.infer<typeof CreateDeliveryStreamInputSchema>

export const InvalidArgumentExceptionSchema = z.any().meta({ ref: 'InvalidArgumentException' })

export type InvalidArgumentException = z.infer<typeof InvalidArgumentExceptionSchema>

export const LimitExceededExceptionSchema = z.any().meta({ ref: 'LimitExceededException' })

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const ResourceInUseExceptionSchema = z.any().meta({ ref: 'ResourceInUseException' })

export type ResourceInUseException = z.infer<typeof ResourceInUseExceptionSchema>

export const InvalidKMSResourceExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidKMSResourceException' })

export type InvalidKMSResourceException = z.infer<typeof InvalidKMSResourceExceptionSchema>

export const DeleteDeliveryStreamOutputSchema = z
  .object({})
  .meta({ ref: 'DeleteDeliveryStreamOutput' })

export type DeleteDeliveryStreamOutput = z.infer<typeof DeleteDeliveryStreamOutputSchema>

export const DeleteDeliveryStreamInputSchema = z
  .object({
    DeliveryStreamName: z.intersection(
      DeliveryStreamNameSchema,
      z.any().meta({ description: 'The name of the delivery stream.' }),
    ),
    AllowForceDelete: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              '<p>Set this to true if you want to delete the delivery stream even if Kinesis Data Firehose is unable to retire the grant for the CMK. Kinesis Data Firehose might be unable to retire the grant due to a customer error, such as when the CMK or the grant are in an invalid state. If you force deletion, you can then use the <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_RevokeGrant.html">RevokeGrant</a> operation to revoke the grant you gave to Kinesis Data Firehose. If a failure to retire the grant happens due to an Amazon Web Services KMS issue, Kinesis Data Firehose keeps retrying the delete operation.</p> <p>The default value is false.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteDeliveryStreamInput' })

export type DeleteDeliveryStreamInput = z.infer<typeof DeleteDeliveryStreamInputSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const DeliveryStreamStatusSchema = z
  .enum(['CREATING', 'CREATING_FAILED', 'DELETING', 'DELETING_FAILED', 'ACTIVE'])
  .meta({ ref: 'DeliveryStreamStatus' })

export type DeliveryStreamStatus = z.infer<typeof DeliveryStreamStatusSchema>

export const DeliveryStreamFailureTypeSchema = z
  .enum([
    'RETIRE_KMS_GRANT_FAILED',
    'CREATE_KMS_GRANT_FAILED',
    'KMS_ACCESS_DENIED',
    'DISABLED_KMS_KEY',
    'INVALID_KMS_KEY',
    'KMS_KEY_NOT_FOUND',
    'KMS_OPT_IN_REQUIRED',
    'CREATE_ENI_FAILED',
    'DELETE_ENI_FAILED',
    'SUBNET_NOT_FOUND',
    'SECURITY_GROUP_NOT_FOUND',
    'ENI_ACCESS_DENIED',
    'SUBNET_ACCESS_DENIED',
    'SECURITY_GROUP_ACCESS_DENIED',
    'UNKNOWN_ERROR',
  ])
  .meta({ ref: 'DeliveryStreamFailureType' })

export type DeliveryStreamFailureType = z.infer<typeof DeliveryStreamFailureTypeSchema>

export const FailureDescriptionSchema = z
  .object({
    Type: z.intersection(
      DeliveryStreamFailureTypeSchema,
      z.any().meta({ description: 'The type of error that caused the failure.' }),
    ),
    Details: z.intersection(
      NonEmptyStringSchema,
      z
        .any()
        .meta({
          description: 'A message providing details about the error that caused the failure.',
        }),
    ),
  })
  .meta({
    description:
      'Provides details in case one of the following operations fails due to an error related to KMS: <a>CreateDeliveryStream</a>, <a>DeleteDeliveryStream</a>, <a>StartDeliveryStreamEncryption</a>, <a>StopDeliveryStreamEncryption</a>.',
  })
  .meta({ ref: 'FailureDescription' })

export type FailureDescription = z.infer<typeof FailureDescriptionSchema>

export const DeliveryStreamEncryptionStatusSchema = z
  .enum(['ENABLED', 'ENABLING', 'ENABLING_FAILED', 'DISABLED', 'DISABLING', 'DISABLING_FAILED'])
  .meta({ ref: 'DeliveryStreamEncryptionStatus' })

export type DeliveryStreamEncryptionStatus = z.infer<typeof DeliveryStreamEncryptionStatusSchema>

export const DeliveryStreamEncryptionConfigurationSchema = z
  .object({
    KeyARN: z
      .intersection(
        AWSKMSKeyARNSchema,
        z
          .any()
          .meta({
            description:
              "If <code>KeyType</code> is <code>CUSTOMER_MANAGED_CMK</code>, this field contains the ARN of the customer managed CMK. If <code>KeyType</code> is <code>Amazon Web Services_OWNED_CMK</code>, <code>DeliveryStreamEncryptionConfiguration</code> doesn't contain a value for <code>KeyARN</code>.",
          }),
      )
      .exactOptional(),
    KeyType: z
      .intersection(
        KeyTypeSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the type of customer master key (CMK) that is used for encryption. The default setting is <code>Amazon Web Services_OWNED_CMK</code>. For more information about CMKs, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#master_keys">Customer Master Keys (CMKs)</a>.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        DeliveryStreamEncryptionStatusSchema,
        z
          .any()
          .meta({
            description:
              'This is the server-side encryption (SSE) status for the delivery stream. For a full description of the different values of this status, see <a>StartDeliveryStreamEncryption</a> and <a>StopDeliveryStreamEncryption</a>. If this status is <code>ENABLING_FAILED</code> or <code>DISABLING_FAILED</code>, it is the status of the most recent attempt to enable or disable SSE, respectively.',
          }),
      )
      .exactOptional(),
    FailureDescription: z
      .intersection(
        FailureDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'Provides details in case one of the following operations fails due to an error related to KMS: <a>CreateDeliveryStream</a>, <a>DeleteDeliveryStream</a>, <a>StartDeliveryStreamEncryption</a>, <a>StopDeliveryStreamEncryption</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the server-side encryption (SSE) status for the delivery stream, the type customer master key (CMK) in use, if any, and the ARN of the CMK. You can get <code>DeliveryStreamEncryptionConfiguration</code> by invoking the <a>DescribeDeliveryStream</a> operation. ',
  })
  .meta({ ref: 'DeliveryStreamEncryptionConfiguration' })

export type DeliveryStreamEncryptionConfiguration = z.infer<
  typeof DeliveryStreamEncryptionConfigurationSchema
>

export const DeliveryStreamVersionIdSchema = z
  .string()
  .regex(/[0-9]+/)
  .min(1)
  .max(50)
  .meta({ ref: 'DeliveryStreamVersionId' })

export type DeliveryStreamVersionId = z.infer<typeof DeliveryStreamVersionIdSchema>

export const TimestampSchema = z.iso.datetime({ offset: true }).meta({ ref: 'Timestamp' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const DeliveryStartTimestampSchema = z.iso
  .datetime({ offset: true })
  .meta({ ref: 'DeliveryStartTimestamp' })

export type DeliveryStartTimestamp = z.infer<typeof DeliveryStartTimestampSchema>

export const KinesisStreamSourceDescriptionSchema = z
  .object({
    KinesisStreamARN: z
      .intersection(
        KinesisStreamARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the source Kinesis data stream. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kinesis-streams">Amazon Kinesis Data Streams ARN Format</a>.',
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
              'The ARN of the role used by the source Kinesis data stream. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-iam">Amazon Web Services Identity and Access Management (IAM) ARN Format</a>.',
          }),
      )
      .exactOptional(),
    DeliveryStartTimestamp: z
      .intersection(
        DeliveryStartTimestampSchema,
        z
          .any()
          .meta({
            description:
              'Kinesis Data Firehose starts retrieving records from the Kinesis data stream starting with this timestamp.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details about a Kinesis data stream used as the source for a Kinesis Data Firehose delivery stream.',
  })
  .meta({ ref: 'KinesisStreamSourceDescription' })

export type KinesisStreamSourceDescription = z.infer<typeof KinesisStreamSourceDescriptionSchema>

export const SourceDescriptionSchema = z
  .object({
    KinesisStreamSourceDescription: z
      .intersection(
        KinesisStreamSourceDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The <a>KinesisStreamSourceDescription</a> value for the source Kinesis data stream.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details about a Kinesis data stream used as the source for a Kinesis Data Firehose delivery stream.',
  })
  .meta({ ref: 'SourceDescription' })

export type SourceDescription = z.infer<typeof SourceDescriptionSchema>

export const DestinationIdSchema = z
  .string()
  .regex(/[a-zA-Z0-9-]+/)
  .min(1)
  .max(100)
  .meta({ ref: 'DestinationId' })

export type DestinationId = z.infer<typeof DestinationIdSchema>

export const S3DestinationDescriptionSchema = z
  .object({
    RoleARN: z.intersection(
      RoleARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
        }),
    ),
    BucketARN: z.intersection(
      BucketARNSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
        }),
    ),
    Prefix: z
      .intersection(
        PrefixSchema,
        z
          .any()
          .meta({
            description:
              'The "YYYY/MM/DD/HH" time format prefix is automatically used for delivered Amazon S3 files. You can also specify a custom prefix, as described in <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
          }),
      )
      .exactOptional(),
    ErrorOutputPrefix: z
      .intersection(
        ErrorOutputPrefixSchema,
        z
          .any()
          .meta({
            description:
              'A prefix that Kinesis Data Firehose evaluates and adds to failed records before writing them to S3. This prefix appears immediately following the bucket name. For information about how to specify this prefix, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
          }),
      )
      .exactOptional(),
    BufferingHints: z.intersection(
      BufferingHintsSchema,
      z
        .any()
        .meta({
          description:
            'The buffering option. If no value is specified, <code>BufferingHints</code> object default values are used.',
        }),
    ),
    CompressionFormat: z.intersection(
      CompressionFormatSchema,
      z
        .any()
        .meta({
          description:
            'The compression format. If no value is specified, the default is <code>UNCOMPRESSED</code>.',
        }),
    ),
    EncryptionConfiguration: z.intersection(
      EncryptionConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The encryption configuration. If no value is specified, the default is no encryption.',
        }),
    ),
    CloudWatchLoggingOptions: z
      .intersection(
        CloudWatchLoggingOptionsSchema,
        z
          .any()
          .meta({ description: 'The Amazon CloudWatch logging options for your delivery stream.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a destination in Amazon S3.' })
  .meta({ ref: 'S3DestinationDescription' })

export type S3DestinationDescription = z.infer<typeof S3DestinationDescriptionSchema>

export const ExtendedS3DestinationDescriptionSchema = z
  .object({
    RoleARN: z.intersection(
      RoleARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
        }),
    ),
    BucketARN: z.intersection(
      BucketARNSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
        }),
    ),
    Prefix: z
      .intersection(
        PrefixSchema,
        z
          .any()
          .meta({
            description:
              'The "YYYY/MM/DD/HH" time format prefix is automatically used for delivered Amazon S3 files. You can also specify a custom prefix, as described in <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
          }),
      )
      .exactOptional(),
    ErrorOutputPrefix: z
      .intersection(
        ErrorOutputPrefixSchema,
        z
          .any()
          .meta({
            description:
              'A prefix that Kinesis Data Firehose evaluates and adds to failed records before writing them to S3. This prefix appears immediately following the bucket name. For information about how to specify this prefix, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
          }),
      )
      .exactOptional(),
    BufferingHints: z.intersection(
      BufferingHintsSchema,
      z.any().meta({ description: 'The buffering option.' }),
    ),
    CompressionFormat: z.intersection(
      CompressionFormatSchema,
      z
        .any()
        .meta({
          description:
            'The compression format. If no value is specified, the default is <code>UNCOMPRESSED</code>.',
        }),
    ),
    EncryptionConfiguration: z.intersection(
      EncryptionConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The encryption configuration. If no value is specified, the default is no encryption.',
        }),
    ),
    CloudWatchLoggingOptions: z
      .intersection(
        CloudWatchLoggingOptionsSchema,
        z
          .any()
          .meta({ description: 'The Amazon CloudWatch logging options for your delivery stream.' }),
      )
      .exactOptional(),
    ProcessingConfiguration: z
      .intersection(
        ProcessingConfigurationSchema,
        z.any().meta({ description: 'The data processing configuration.' }),
      )
      .exactOptional(),
    S3BackupMode: z
      .intersection(S3BackupModeSchema, z.any().meta({ description: 'The Amazon S3 backup mode.' }))
      .exactOptional(),
    S3BackupDescription: z
      .intersection(
        S3DestinationDescriptionSchema,
        z.any().meta({ description: 'The configuration for backup in Amazon S3.' }),
      )
      .exactOptional(),
    DataFormatConversionConfiguration: z
      .intersection(
        DataFormatConversionConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The serializer, deserializer, and schema for converting data from the JSON format to the Parquet or ORC format before writing it to Amazon S3.',
          }),
      )
      .exactOptional(),
    DynamicPartitioningConfiguration: z
      .intersection(
        DynamicPartitioningConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration of the dynamic partitioning mechanism that creates smaller data sets from the streaming data by partitioning it based on partition keys. Currently, dynamic partitioning is only supported for Amazon S3 destinations. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a destination in Amazon S3.' })
  .meta({ ref: 'ExtendedS3DestinationDescription' })

export type ExtendedS3DestinationDescription = z.infer<
  typeof ExtendedS3DestinationDescriptionSchema
>

export const RedshiftDestinationDescriptionSchema = z
  .object({
    RoleARN: z.intersection(
      RoleARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
        }),
    ),
    ClusterJDBCURL: z.intersection(
      ClusterJDBCURLSchema,
      z.any().meta({ description: 'The database connection string.' }),
    ),
    CopyCommand: z.intersection(
      CopyCommandSchema,
      z.any().meta({ description: 'The <code>COPY</code> command.' }),
    ),
    Username: z.intersection(
      UsernameSchema,
      z.any().meta({ description: 'The name of the user.' }),
    ),
    RetryOptions: z
      .intersection(
        RedshiftRetryOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon Redshift. Default value is 3600 (60 minutes).',
          }),
      )
      .exactOptional(),
    S3DestinationDescription: z.intersection(
      S3DestinationDescriptionSchema,
      z.any().meta({ description: 'The Amazon S3 destination.' }),
    ),
    ProcessingConfiguration: z
      .intersection(
        ProcessingConfigurationSchema,
        z.any().meta({ description: 'The data processing configuration.' }),
      )
      .exactOptional(),
    S3BackupMode: z
      .intersection(
        RedshiftS3BackupModeSchema,
        z.any().meta({ description: 'The Amazon S3 backup mode.' }),
      )
      .exactOptional(),
    S3BackupDescription: z
      .intersection(
        S3DestinationDescriptionSchema,
        z.any().meta({ description: 'The configuration for backup in Amazon S3.' }),
      )
      .exactOptional(),
    CloudWatchLoggingOptions: z
      .intersection(
        CloudWatchLoggingOptionsSchema,
        z
          .any()
          .meta({ description: 'The Amazon CloudWatch logging options for your delivery stream.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a destination in Amazon Redshift.' })
  .meta({ ref: 'RedshiftDestinationDescription' })

export type RedshiftDestinationDescription = z.infer<typeof RedshiftDestinationDescriptionSchema>

export const VpcConfigurationDescriptionSchema = z
  .object({
    SubnetIds: z.intersection(
      SubnetIdListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The IDs of the subnets that Kinesis Data Firehose uses to create ENIs in the VPC of the Amazon ES destination. Make sure that the routing tables and inbound and outbound rules allow traffic to flow from the subnets whose IDs are specified here to the subnets that have the destination Amazon ES endpoints. Kinesis Data Firehose creates at least one ENI in each of the subnets that are specified here. Do not delete or modify these ENIs.</p> <p>The number of ENIs that Kinesis Data Firehose creates in the subnets specified here scales up and down automatically based on throughput. To enable Kinesis Data Firehose to scale up the number of ENIs to match throughput, ensure that you have sufficient quota. To help you calculate the quota you need, assume that Kinesis Data Firehose can create up to three ENIs for this delivery stream for each of the subnets specified here. For more information about ENI quota, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html#vpc-limits-enis">Network Interfaces </a> in the Amazon VPC Quotas topic.</p>',
        }),
    ),
    RoleARN: z.intersection(
      RoleARNSchema,
      z
        .any()
        .meta({
          description:
            "<p>The ARN of the IAM role that the delivery stream uses to create endpoints in the destination VPC. You can use your existing Kinesis Data Firehose delivery role or you can specify a new role. In either case, make sure that the role trusts the Kinesis Data Firehose service principal and that it grants the following permissions:</p> <ul> <li> <p> <code>ec2:DescribeVpcs</code> </p> </li> <li> <p> <code>ec2:DescribeVpcAttribute</code> </p> </li> <li> <p> <code>ec2:DescribeSubnets</code> </p> </li> <li> <p> <code>ec2:DescribeSecurityGroups</code> </p> </li> <li> <p> <code>ec2:DescribeNetworkInterfaces</code> </p> </li> <li> <p> <code>ec2:CreateNetworkInterface</code> </p> </li> <li> <p> <code>ec2:CreateNetworkInterfacePermission</code> </p> </li> <li> <p> <code>ec2:DeleteNetworkInterface</code> </p> </li> </ul> <p>If you revoke these permissions after you create the delivery stream, Kinesis Data Firehose can't scale out by creating more ENIs when necessary. You might therefore see a degradation in performance.</p>",
        }),
    ),
    SecurityGroupIds: z.intersection(
      SecurityGroupIdListSchema,
      z
        .any()
        .meta({
          description:
            'The IDs of the security groups that Kinesis Data Firehose uses when it creates ENIs in the VPC of the Amazon ES destination. You can use the same security group that the Amazon ES domain uses or different ones. If you specify different security groups, ensure that they allow outbound HTTPS traffic to the Amazon ES domain\'s security group. Also ensure that the Amazon ES domain\'s security group allows HTTPS traffic from the security groups specified here. If you use the same security group for both your delivery stream and the Amazon ES domain, make sure the security group inbound rule allows HTTPS traffic. For more information about security group rules, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_SecurityGroups.html#SecurityGroupRules">Security group rules</a> in the Amazon VPC documentation.',
        }),
    ),
    VpcId: z.intersection(
      NonEmptyStringWithoutWhitespaceSchema,
      z.any().meta({ description: "The ID of the Amazon ES destination's VPC." }),
    ),
  })
  .meta({ description: 'The details of the VPC of the Amazon ES destination.' })
  .meta({ ref: 'VpcConfigurationDescription' })

export type VpcConfigurationDescription = z.infer<typeof VpcConfigurationDescriptionSchema>

export const ElasticsearchDestinationDescriptionSchema = z
  .object({
    RoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
          }),
      )
      .exactOptional(),
    DomainARN: z
      .intersection(
        ElasticsearchDomainARNSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ARN of the Amazon ES domain. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.</p> <p>Kinesis Data Firehose uses either <code>ClusterEndpoint</code> or <code>DomainARN</code> to send data to Amazon ES.</p>',
          }),
      )
      .exactOptional(),
    ClusterEndpoint: z
      .intersection(
        ElasticsearchClusterEndpointSchema,
        z
          .any()
          .meta({
            description:
              'The endpoint to use when communicating with the cluster. Kinesis Data Firehose uses either this <code>ClusterEndpoint</code> or the <code>DomainARN</code> field to send data to Amazon ES.',
          }),
      )
      .exactOptional(),
    IndexName: z
      .intersection(
        ElasticsearchIndexNameSchema,
        z.any().meta({ description: 'The Elasticsearch index name.' }),
      )
      .exactOptional(),
    TypeName: z
      .intersection(
        ElasticsearchTypeNameSchema,
        z
          .any()
          .meta({
            description:
              "The Elasticsearch type name. This applies to Elasticsearch 6.x and lower versions. For Elasticsearch 7.x and OpenSearch Service 1.x, there's no value for <code>TypeName</code>.",
          }),
      )
      .exactOptional(),
    IndexRotationPeriod: z
      .intersection(
        ElasticsearchIndexRotationPeriodSchema,
        z.any().meta({ description: 'The Elasticsearch index rotation period' }),
      )
      .exactOptional(),
    BufferingHints: z
      .intersection(
        ElasticsearchBufferingHintsSchema,
        z.any().meta({ description: 'The buffering options.' }),
      )
      .exactOptional(),
    RetryOptions: z
      .intersection(
        ElasticsearchRetryOptionsSchema,
        z.any().meta({ description: 'The Amazon ES retry options.' }),
      )
      .exactOptional(),
    S3BackupMode: z
      .intersection(
        ElasticsearchS3BackupModeSchema,
        z.any().meta({ description: 'The Amazon S3 backup mode.' }),
      )
      .exactOptional(),
    S3DestinationDescription: z
      .intersection(
        S3DestinationDescriptionSchema,
        z.any().meta({ description: 'The Amazon S3 destination.' }),
      )
      .exactOptional(),
    ProcessingConfiguration: z
      .intersection(
        ProcessingConfigurationSchema,
        z.any().meta({ description: 'The data processing configuration.' }),
      )
      .exactOptional(),
    CloudWatchLoggingOptions: z
      .intersection(
        CloudWatchLoggingOptionsSchema,
        z.any().meta({ description: 'The Amazon CloudWatch logging options.' }),
      )
      .exactOptional(),
    VpcConfigurationDescription: z
      .intersection(
        VpcConfigurationDescriptionSchema,
        z.any().meta({ description: 'The details of the VPC of the Amazon ES destination.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The destination description in Amazon ES.' })
  .meta({ ref: 'ElasticsearchDestinationDescription' })

export type ElasticsearchDestinationDescription = z.infer<
  typeof ElasticsearchDestinationDescriptionSchema
>

export const AmazonopensearchserviceDestinationDescriptionSchema = z
  .object({
    RoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. ',
          }),
      )
      .exactOptional(),
    DomainARN: z
      .intersection(
        AmazonopensearchserviceDomainARNSchema,
        z.any().meta({ description: 'The ARN of the Amazon OpenSearch Service domain.' }),
      )
      .exactOptional(),
    ClusterEndpoint: z
      .intersection(
        AmazonopensearchserviceClusterEndpointSchema,
        z
          .any()
          .meta({
            description:
              'The endpoint to use when communicating with the cluster. Kinesis Data Firehose uses either this ClusterEndpoint or the DomainARN field to send data to Amazon OpenSearch Service. ',
          }),
      )
      .exactOptional(),
    IndexName: z
      .intersection(
        AmazonopensearchserviceIndexNameSchema,
        z.any().meta({ description: 'The Amazon OpenSearch Service index name.' }),
      )
      .exactOptional(),
    TypeName: z
      .intersection(
        AmazonopensearchserviceTypeNameSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon OpenSearch Service type name. This applies to Elasticsearch 6.x and lower versions. For Elasticsearch 7.x and OpenSearch Service 1.x, there's no value for TypeName. ",
          }),
      )
      .exactOptional(),
    IndexRotationPeriod: z
      .intersection(
        AmazonopensearchserviceIndexRotationPeriodSchema,
        z.any().meta({ description: 'The Amazon OpenSearch Service index rotation period' }),
      )
      .exactOptional(),
    BufferingHints: z
      .intersection(
        AmazonopensearchserviceBufferingHintsSchema,
        z.any().meta({ description: 'The buffering options.' }),
      )
      .exactOptional(),
    RetryOptions: z
      .intersection(
        AmazonopensearchserviceRetryOptionsSchema,
        z.any().meta({ description: 'The Amazon OpenSearch Service retry options.' }),
      )
      .exactOptional(),
    S3BackupMode: z
      .intersection(
        AmazonopensearchserviceS3BackupModeSchema,
        z.any().meta({ description: 'The Amazon S3 backup mode.' }),
      )
      .exactOptional(),
    S3DestinationDescription: S3DestinationDescriptionSchema.exactOptional(),
    ProcessingConfiguration: ProcessingConfigurationSchema.exactOptional(),
    CloudWatchLoggingOptions: CloudWatchLoggingOptionsSchema.exactOptional(),
    VpcConfigurationDescription: VpcConfigurationDescriptionSchema.exactOptional(),
  })
  .meta({ description: 'The destination description in Amazon OpenSearch Service.' })
  .meta({ ref: 'AmazonopensearchserviceDestinationDescription' })

export type AmazonopensearchserviceDestinationDescription = z.infer<
  typeof AmazonopensearchserviceDestinationDescriptionSchema
>

export const SplunkDestinationDescriptionSchema = z
  .object({
    HECEndpoint: z
      .intersection(
        HECEndpointSchema,
        z
          .any()
          .meta({
            description:
              'The HTTP Event Collector (HEC) endpoint to which Kinesis Data Firehose sends your data.',
          }),
      )
      .exactOptional(),
    HECEndpointType: z
      .intersection(
        HECEndpointTypeSchema,
        z.any().meta({ description: 'This type can be either "Raw" or "Event."' }),
      )
      .exactOptional(),
    HECToken: z
      .intersection(
        HECTokenSchema,
        z
          .any()
          .meta({
            description:
              'A GUID you obtain from your Splunk cluster when you create a new HEC endpoint.',
          }),
      )
      .exactOptional(),
    HECAcknowledgmentTimeoutInSeconds: z
      .intersection(
        HECAcknowledgmentTimeoutInSecondsSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time that Kinesis Data Firehose waits to receive an acknowledgment from Splunk after it sends it data. At the end of the timeout period, Kinesis Data Firehose either tries to send the data again or considers it an error, based on your retry settings.',
          }),
      )
      .exactOptional(),
    RetryOptions: z
      .intersection(
        SplunkRetryOptionsSchema,
        z
          .any()
          .meta({
            description:
              "The retry behavior in case Kinesis Data Firehose is unable to deliver data to Splunk or if it doesn't receive an acknowledgment of receipt from Splunk.",
          }),
      )
      .exactOptional(),
    S3BackupMode: z
      .intersection(
        SplunkS3BackupModeSchema,
        z
          .any()
          .meta({
            description:
              'Defines how documents should be delivered to Amazon S3. When set to <code>FailedDocumentsOnly</code>, Kinesis Data Firehose writes any data that could not be indexed to the configured Amazon S3 destination. When set to <code>AllDocuments</code>, Kinesis Data Firehose delivers all incoming records to Amazon S3, and also writes failed documents to Amazon S3. Default value is <code>FailedDocumentsOnly</code>. ',
          }),
      )
      .exactOptional(),
    S3DestinationDescription: z
      .intersection(
        S3DestinationDescriptionSchema,
        z.any().meta({ description: 'The Amazon S3 destination.&gt;' }),
      )
      .exactOptional(),
    ProcessingConfiguration: z
      .intersection(
        ProcessingConfigurationSchema,
        z.any().meta({ description: 'The data processing configuration.' }),
      )
      .exactOptional(),
    CloudWatchLoggingOptions: z
      .intersection(
        CloudWatchLoggingOptionsSchema,
        z
          .any()
          .meta({ description: 'The Amazon CloudWatch logging options for your delivery stream.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a destination in Splunk.' })
  .meta({ ref: 'SplunkDestinationDescription' })

export type SplunkDestinationDescription = z.infer<typeof SplunkDestinationDescriptionSchema>

export const HttpEndpointDescriptionSchema = z
  .object({
    Url: z
      .intersection(
        HttpEndpointUrlSchema,
        z.any().meta({ description: 'The URL of the HTTP endpoint selected as the destination.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        HttpEndpointNameSchema,
        z.any().meta({ description: 'The name of the HTTP endpoint selected as the destination.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the HTTP endpoint selected as the destination. ' })
  .meta({ ref: 'HttpEndpointDescription' })

export type HttpEndpointDescription = z.infer<typeof HttpEndpointDescriptionSchema>

export const HttpEndpointDestinationDescriptionSchema = z
  .object({
    EndpointConfiguration: z
      .intersection(
        HttpEndpointDescriptionSchema,
        z
          .any()
          .meta({ description: 'The configuration of the specified HTTP endpoint destination.' }),
      )
      .exactOptional(),
    BufferingHints: z
      .intersection(
        HttpEndpointBufferingHintsSchema,
        z
          .any()
          .meta({
            description:
              'Describes buffering options that can be applied to the data before it is delivered to the HTTPS endpoint destination. Kinesis Data Firehose teats these options as hints, and it might choose to use more optimal values. The <code>SizeInMBs</code> and <code>IntervalInSeconds</code> parameters are optional. However, if specify a value for one of them, you must also provide a value for the other. ',
          }),
      )
      .exactOptional(),
    CloudWatchLoggingOptions: CloudWatchLoggingOptionsSchema.exactOptional(),
    RequestConfiguration: z
      .intersection(
        HttpEndpointRequestConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration of request sent to the HTTP endpoint specified as the destination.',
          }),
      )
      .exactOptional(),
    ProcessingConfiguration: ProcessingConfigurationSchema.exactOptional(),
    RoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              'Kinesis Data Firehose uses this IAM role for all the permissions that the delivery stream needs.',
          }),
      )
      .exactOptional(),
    RetryOptions: z
      .intersection(
        HttpEndpointRetryOptionsSchema,
        z
          .any()
          .meta({
            description:
              "Describes the retry behavior in case Kinesis Data Firehose is unable to deliver data to the specified HTTP endpoint destination, or if it doesn't receive a valid acknowledgment of receipt from the specified HTTP endpoint destination.",
          }),
      )
      .exactOptional(),
    S3BackupMode: z
      .intersection(
        HttpEndpointS3BackupModeSchema,
        z
          .any()
          .meta({
            description:
              'Describes the S3 bucket backup options for the data that Kinesis Firehose delivers to the HTTP endpoint destination. You can back up all documents (<code>AllData</code>) or only the documents that Kinesis Data Firehose could not deliver to the specified HTTP endpoint destination (<code>FailedDataOnly</code>).',
          }),
      )
      .exactOptional(),
    S3DestinationDescription: S3DestinationDescriptionSchema.exactOptional(),
  })
  .meta({ description: 'Describes the HTTP endpoint destination.' })
  .meta({ ref: 'HttpEndpointDestinationDescription' })

export type HttpEndpointDestinationDescription = z.infer<
  typeof HttpEndpointDestinationDescriptionSchema
>

export const AmazonOpenSearchServerlessDestinationDescriptionSchema = z
  .object({
    RoleARN: z
      .intersection(
        RoleARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the AWS credentials.' }),
      )
      .exactOptional(),
    CollectionEndpoint: z
      .intersection(
        AmazonOpenSearchServerlessCollectionEndpointSchema,
        z
          .any()
          .meta({
            description:
              'The endpoint to use when communicating with the collection in the Serverless offering for Amazon OpenSearch Service.',
          }),
      )
      .exactOptional(),
    IndexName: z
      .intersection(
        AmazonOpenSearchServerlessIndexNameSchema,
        z
          .any()
          .meta({
            description: 'The Serverless offering for Amazon OpenSearch Service index name.',
          }),
      )
      .exactOptional(),
    BufferingHints: z
      .intersection(
        AmazonOpenSearchServerlessBufferingHintsSchema,
        z.any().meta({ description: 'The buffering options.' }),
      )
      .exactOptional(),
    RetryOptions: z
      .intersection(
        AmazonOpenSearchServerlessRetryOptionsSchema,
        z
          .any()
          .meta({
            description: 'The Serverless offering for Amazon OpenSearch Service retry options.',
          }),
      )
      .exactOptional(),
    S3BackupMode: z
      .intersection(
        AmazonOpenSearchServerlessS3BackupModeSchema,
        z.any().meta({ description: 'The Amazon S3 backup mode.' }),
      )
      .exactOptional(),
    S3DestinationDescription: S3DestinationDescriptionSchema.exactOptional(),
    ProcessingConfiguration: ProcessingConfigurationSchema.exactOptional(),
    CloudWatchLoggingOptions: CloudWatchLoggingOptionsSchema.exactOptional(),
    VpcConfigurationDescription: VpcConfigurationDescriptionSchema.exactOptional(),
  })
  .meta({
    description:
      'The destination description in the Serverless offering for Amazon OpenSearch Service.',
  })
  .meta({ ref: 'AmazonOpenSearchServerlessDestinationDescription' })

export type AmazonOpenSearchServerlessDestinationDescription = z.infer<
  typeof AmazonOpenSearchServerlessDestinationDescriptionSchema
>

export const DestinationDescriptionSchema = z
  .object({
    DestinationId: z.intersection(
      DestinationIdSchema,
      z.any().meta({ description: 'The ID of the destination.' }),
    ),
    S3DestinationDescription: z
      .intersection(
        S3DestinationDescriptionSchema,
        z.any().meta({ description: '[Deprecated] The destination in Amazon S3.' }),
      )
      .exactOptional(),
    ExtendedS3DestinationDescription: z
      .intersection(
        ExtendedS3DestinationDescriptionSchema,
        z.any().meta({ description: 'The destination in Amazon S3.' }),
      )
      .exactOptional(),
    RedshiftDestinationDescription: z
      .intersection(
        RedshiftDestinationDescriptionSchema,
        z.any().meta({ description: 'The destination in Amazon Redshift.' }),
      )
      .exactOptional(),
    ElasticsearchDestinationDescription: z
      .intersection(
        ElasticsearchDestinationDescriptionSchema,
        z.any().meta({ description: 'The destination in Amazon ES.' }),
      )
      .exactOptional(),
    AmazonopensearchserviceDestinationDescription: z
      .intersection(
        AmazonopensearchserviceDestinationDescriptionSchema,
        z.any().meta({ description: 'The destination in Amazon OpenSearch Service.' }),
      )
      .exactOptional(),
    SplunkDestinationDescription: z
      .intersection(
        SplunkDestinationDescriptionSchema,
        z.any().meta({ description: 'The destination in Splunk.' }),
      )
      .exactOptional(),
    HttpEndpointDestinationDescription: z
      .intersection(
        HttpEndpointDestinationDescriptionSchema,
        z.any().meta({ description: 'Describes the specified HTTP endpoint destination.' }),
      )
      .exactOptional(),
    AmazonOpenSearchServerlessDestinationDescription: z
      .intersection(
        AmazonOpenSearchServerlessDestinationDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The destination in the Serverless offering for Amazon OpenSearch Service.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the destination for a delivery stream.' })
  .meta({ ref: 'DestinationDescription' })

export type DestinationDescription = z.infer<typeof DestinationDescriptionSchema>

export const DestinationDescriptionListSchema = z
  .array(DestinationDescriptionSchema)
  .meta({ ref: 'DestinationDescriptionList' })

export type DestinationDescriptionList = z.infer<typeof DestinationDescriptionListSchema>

export const DeliveryStreamDescriptionSchema = z
  .object({
    DeliveryStreamName: z.intersection(
      DeliveryStreamNameSchema,
      z.any().meta({ description: 'The name of the delivery stream.' }),
    ),
    DeliveryStreamARN: z.intersection(
      DeliveryStreamARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the delivery stream. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
        }),
    ),
    DeliveryStreamStatus: z.intersection(
      DeliveryStreamStatusSchema,
      z
        .any()
        .meta({
          description:
            "The status of the delivery stream. If the status of a delivery stream is <code>CREATING_FAILED</code>, this status doesn't change, and you can't invoke <code>CreateDeliveryStream</code> again on it. However, you can invoke the <a>DeleteDeliveryStream</a> operation to delete it.",
        }),
    ),
    FailureDescription: z
      .intersection(
        FailureDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'Provides details in case one of the following operations fails due to an error related to KMS: <a>CreateDeliveryStream</a>, <a>DeleteDeliveryStream</a>, <a>StartDeliveryStreamEncryption</a>, <a>StopDeliveryStreamEncryption</a>.',
          }),
      )
      .exactOptional(),
    DeliveryStreamEncryptionConfiguration: z
      .intersection(
        DeliveryStreamEncryptionConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the server-side encryption (SSE) status for the delivery stream.',
          }),
      )
      .exactOptional(),
    DeliveryStreamType: z.intersection(
      DeliveryStreamTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The delivery stream type. This can be one of the following values:</p> <ul> <li> <p> <code>DirectPut</code>: Provider applications access the delivery stream directly.</p> </li> <li> <p> <code>KinesisStreamAsSource</code>: The delivery stream uses a Kinesis data stream as a source.</p> </li> </ul>',
        }),
    ),
    VersionId: z.intersection(
      DeliveryStreamVersionIdSchema,
      z
        .any()
        .meta({
          description:
            'Each time the destination is updated for a delivery stream, the version ID is changed, and the current version ID is required when updating the destination. This is so that the service knows it is applying the changes to the correct version of the delivery stream.',
        }),
    ),
    CreateTimestamp: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the delivery stream was created.' }),
      )
      .exactOptional(),
    LastUpdateTimestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The date and time that the delivery stream was last updated.' }),
      )
      .exactOptional(),
    Source: z
      .intersection(
        SourceDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'If the <code>DeliveryStreamType</code> parameter is <code>KinesisStreamAsSource</code>, a <a>SourceDescription</a> object describing the source Kinesis data stream.',
          }),
      )
      .exactOptional(),
    Destinations: z.intersection(
      DestinationDescriptionListSchema,
      z.any().meta({ description: 'The destinations.' }),
    ),
    HasMoreDestinations: z.intersection(
      BooleanObjectSchema,
      z
        .any()
        .meta({ description: 'Indicates whether there are more destinations available to list.' }),
    ),
  })
  .meta({ description: 'Contains information about a delivery stream.' })
  .meta({ ref: 'DeliveryStreamDescription' })

export type DeliveryStreamDescription = z.infer<typeof DeliveryStreamDescriptionSchema>

export const DescribeDeliveryStreamOutputSchema = z
  .object({
    DeliveryStreamDescription: z.intersection(
      DeliveryStreamDescriptionSchema,
      z.any().meta({ description: 'Information about the delivery stream.' }),
    ),
  })
  .meta({ ref: 'DescribeDeliveryStreamOutput' })

export type DescribeDeliveryStreamOutput = z.infer<typeof DescribeDeliveryStreamOutputSchema>

export const DescribeDeliveryStreamInputLimitSchema = z
  .int()
  .min(1)
  .max(10000)
  .meta({ ref: 'DescribeDeliveryStreamInputLimit' })

export type DescribeDeliveryStreamInputLimit = z.infer<
  typeof DescribeDeliveryStreamInputLimitSchema
>

export const DescribeDeliveryStreamInputSchema = z
  .object({
    DeliveryStreamName: z.intersection(
      DeliveryStreamNameSchema,
      z.any().meta({ description: 'The name of the delivery stream.' }),
    ),
    Limit: z
      .intersection(
        DescribeDeliveryStreamInputLimitSchema,
        z
          .any()
          .meta({
            description:
              'The limit on the number of destinations to return. You can have one destination per delivery stream.',
          }),
      )
      .exactOptional(),
    ExclusiveStartDestinationId: z
      .intersection(
        DestinationIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the destination to start returning the destination information. Kinesis Data Firehose supports one destination per delivery stream.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeDeliveryStreamInput' })

export type DescribeDeliveryStreamInput = z.infer<typeof DescribeDeliveryStreamInputSchema>

export const DeliveryStreamNameListSchema = z
  .array(DeliveryStreamNameSchema)
  .meta({ ref: 'DeliveryStreamNameList' })

export type DeliveryStreamNameList = z.infer<typeof DeliveryStreamNameListSchema>

export const ListDeliveryStreamsOutputSchema = z
  .object({
    DeliveryStreamNames: z.intersection(
      DeliveryStreamNameListSchema,
      z.any().meta({ description: 'The names of the delivery streams.' }),
    ),
    HasMoreDeliveryStreams: z.intersection(
      BooleanObjectSchema,
      z
        .any()
        .meta({
          description: 'Indicates whether there are more delivery streams available to list.',
        }),
    ),
  })
  .meta({ ref: 'ListDeliveryStreamsOutput' })

export type ListDeliveryStreamsOutput = z.infer<typeof ListDeliveryStreamsOutputSchema>

export const ListDeliveryStreamsInputLimitSchema = z
  .int()
  .min(1)
  .max(10000)
  .meta({ ref: 'ListDeliveryStreamsInputLimit' })

export type ListDeliveryStreamsInputLimit = z.infer<typeof ListDeliveryStreamsInputLimitSchema>

export const ListDeliveryStreamsInputSchema = z
  .object({
    Limit: z
      .intersection(
        ListDeliveryStreamsInputLimitSchema,
        z
          .any()
          .meta({
            description: 'The maximum number of delivery streams to list. The default value is 10.',
          }),
      )
      .exactOptional(),
    DeliveryStreamType: z
      .intersection(
        DeliveryStreamTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The delivery stream type. This can be one of the following values:</p> <ul> <li> <p> <code>DirectPut</code>: Provider applications access the delivery stream directly.</p> </li> <li> <p> <code>KinesisStreamAsSource</code>: The delivery stream uses a Kinesis data stream as a source.</p> </li> </ul> <p>This parameter is optional. If this parameter is omitted, delivery streams of all types are returned.</p>',
          }),
      )
      .exactOptional(),
    ExclusiveStartDeliveryStreamName: z
      .intersection(
        DeliveryStreamNameSchema,
        z
          .any()
          .meta({
            description:
              'The list of delivery streams returned by this call to <code>ListDeliveryStreams</code> will start with the delivery stream whose name comes alphabetically immediately after the name you specify in <code>ExclusiveStartDeliveryStreamName</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDeliveryStreamsInput' })

export type ListDeliveryStreamsInput = z.infer<typeof ListDeliveryStreamsInputSchema>

export const ListTagsForDeliveryStreamOutputTagListSchema = z
  .array(TagSchema)
  .min(0)
  .max(50)
  .meta({ ref: 'ListTagsForDeliveryStreamOutputTagList' })

export type ListTagsForDeliveryStreamOutputTagList = z.infer<
  typeof ListTagsForDeliveryStreamOutputTagListSchema
>

export const ListTagsForDeliveryStreamOutputSchema = z
  .object({
    Tags: z.intersection(
      ListTagsForDeliveryStreamOutputTagListSchema,
      z
        .any()
        .meta({
          description:
            'A list of tags associated with <code>DeliveryStreamName</code>, starting with the first tag after <code>ExclusiveStartTagKey</code> and up to the specified <code>Limit</code>.',
        }),
    ),
    HasMoreTags: z.intersection(
      BooleanObjectSchema,
      z
        .any()
        .meta({
          description:
            'If this is <code>true</code> in the response, more tags are available. To list the remaining tags, set <code>ExclusiveStartTagKey</code> to the key of the last tag returned and call <code>ListTagsForDeliveryStream</code> again.',
        }),
    ),
  })
  .meta({ ref: 'ListTagsForDeliveryStreamOutput' })

export type ListTagsForDeliveryStreamOutput = z.infer<typeof ListTagsForDeliveryStreamOutputSchema>

export const ListTagsForDeliveryStreamInputLimitSchema = z
  .int()
  .min(1)
  .max(50)
  .meta({ ref: 'ListTagsForDeliveryStreamInputLimit' })

export type ListTagsForDeliveryStreamInputLimit = z.infer<
  typeof ListTagsForDeliveryStreamInputLimitSchema
>

export const ListTagsForDeliveryStreamInputSchema = z
  .object({
    DeliveryStreamName: z.intersection(
      DeliveryStreamNameSchema,
      z.any().meta({ description: 'The name of the delivery stream whose tags you want to list.' }),
    ),
    ExclusiveStartTagKey: z
      .intersection(
        TagKeySchema,
        z
          .any()
          .meta({
            description:
              'The key to use as the starting point for the list of tags. If you set this parameter, <code>ListTagsForDeliveryStream</code> gets all tags that occur after <code>ExclusiveStartTagKey</code>.',
          }),
      )
      .exactOptional(),
    Limit: z
      .intersection(
        ListTagsForDeliveryStreamInputLimitSchema,
        z
          .any()
          .meta({
            description:
              'The number of tags to return. If this number is less than the total number of tags associated with the delivery stream, <code>HasMoreTags</code> is set to <code>true</code> in the response. To list additional tags, set <code>ExclusiveStartTagKey</code> to the last key in the response. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsForDeliveryStreamInput' })

export type ListTagsForDeliveryStreamInput = z.infer<typeof ListTagsForDeliveryStreamInputSchema>

export const PutResponseRecordIdSchema = z.string().min(1).meta({ ref: 'PutResponseRecordId' })

export type PutResponseRecordId = z.infer<typeof PutResponseRecordIdSchema>

export const PutRecordOutputSchema = z
  .object({
    RecordId: z.intersection(
      PutResponseRecordIdSchema,
      z.any().meta({ description: 'The ID of the record.' }),
    ),
    Encrypted: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether server-side encryption (SSE) was enabled during this operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PutRecordOutput' })

export type PutRecordOutput = z.infer<typeof PutRecordOutputSchema>

export const DataSchema = z.string().min(0).max(1024000).meta({ ref: 'Data' })

export type Data = z.infer<typeof DataSchema>

export const RecordSchema = z
  .object({
    Data: z.intersection(
      DataSchema,
      z
        .any()
        .meta({
          description:
            'The data blob, which is base64-encoded when the blob is serialized. The maximum size of the data blob, before base64-encoding, is 1,000 KiB.',
        }),
    ),
  })
  .meta({ description: 'The unit of data in a delivery stream.' })
  .meta({ ref: 'Record' })

export type Record = z.infer<typeof RecordSchema>

export const PutRecordInputSchema = z
  .object({
    DeliveryStreamName: z.intersection(
      DeliveryStreamNameSchema,
      z.any().meta({ description: 'The name of the delivery stream.' }),
    ),
    Record: z.intersection(RecordSchema, z.any().meta({ description: 'The record.' })),
  })
  .meta({ ref: 'PutRecordInput' })

export type PutRecordInput = z.infer<typeof PutRecordInputSchema>

export const ServiceUnavailableExceptionSchema = z
  .any()
  .meta({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const ErrorCodeSchema = z.string().meta({ ref: 'ErrorCode' })

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const ErrorMessageSchema = z.string().meta({ ref: 'ErrorMessage' })

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const PutRecordBatchResponseEntrySchema = z
  .object({
    RecordId: z
      .intersection(
        PutResponseRecordIdSchema,
        z.any().meta({ description: 'The ID of the record.' }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        ErrorCodeSchema,
        z.any().meta({ description: 'The error code for an individual record result.' }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        ErrorMessageSchema,
        z.any().meta({ description: 'The error message for an individual record result.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the result for an individual record from a <a>PutRecordBatch</a> request. If the record is successfully added to your delivery stream, it receives a record ID. If the record fails to be added to your delivery stream, the result includes an error code and an error message.',
  })
  .meta({ ref: 'PutRecordBatchResponseEntry' })

export type PutRecordBatchResponseEntry = z.infer<typeof PutRecordBatchResponseEntrySchema>

export const PutRecordBatchResponseEntryListSchema = z
  .array(PutRecordBatchResponseEntrySchema)
  .min(1)
  .max(500)
  .meta({ ref: 'PutRecordBatchResponseEntryList' })

export type PutRecordBatchResponseEntryList = z.infer<typeof PutRecordBatchResponseEntryListSchema>

export const PutRecordBatchOutputSchema = z
  .object({
    FailedPutCount: z.intersection(
      NonNegativeIntegerObjectSchema,
      z
        .any()
        .meta({
          description:
            'The number of records that might have failed processing. This number might be greater than 0 even if the <a>PutRecordBatch</a> call succeeds. Check <code>FailedPutCount</code> to determine whether there are records that you need to resend.',
        }),
    ),
    Encrypted: z
      .intersection(
        BooleanObjectSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether server-side encryption (SSE) was enabled during this operation.',
          }),
      )
      .exactOptional(),
    RequestResponses: z.intersection(
      PutRecordBatchResponseEntryListSchema,
      z
        .any()
        .meta({
          description:
            'The results array. For each record, the index of the response element is the same as the index used in the request array.',
        }),
    ),
  })
  .meta({ ref: 'PutRecordBatchOutput' })

export type PutRecordBatchOutput = z.infer<typeof PutRecordBatchOutputSchema>

export const PutRecordBatchRequestEntryListSchema = z
  .array(RecordSchema)
  .min(1)
  .max(500)
  .meta({ ref: 'PutRecordBatchRequestEntryList' })

export type PutRecordBatchRequestEntryList = z.infer<typeof PutRecordBatchRequestEntryListSchema>

export const PutRecordBatchInputSchema = z
  .object({
    DeliveryStreamName: z.intersection(
      DeliveryStreamNameSchema,
      z.any().meta({ description: 'The name of the delivery stream.' }),
    ),
    Records: z.intersection(
      PutRecordBatchRequestEntryListSchema,
      z.any().meta({ description: 'One or more records.' }),
    ),
  })
  .meta({ ref: 'PutRecordBatchInput' })

export type PutRecordBatchInput = z.infer<typeof PutRecordBatchInputSchema>

export const StartDeliveryStreamEncryptionOutputSchema = z
  .object({})
  .meta({ ref: 'StartDeliveryStreamEncryptionOutput' })

export type StartDeliveryStreamEncryptionOutput = z.infer<
  typeof StartDeliveryStreamEncryptionOutputSchema
>

export const StartDeliveryStreamEncryptionInputSchema = z
  .object({
    DeliveryStreamName: z.intersection(
      DeliveryStreamNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the delivery stream for which you want to enable server-side encryption (SSE).',
        }),
    ),
    DeliveryStreamEncryptionConfigurationInput: z
      .intersection(
        DeliveryStreamEncryptionConfigurationInputSchema,
        z
          .any()
          .meta({
            description:
              'Used to specify the type and Amazon Resource Name (ARN) of the KMS key needed for Server-Side Encryption (SSE).',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartDeliveryStreamEncryptionInput' })

export type StartDeliveryStreamEncryptionInput = z.infer<
  typeof StartDeliveryStreamEncryptionInputSchema
>

export const StopDeliveryStreamEncryptionOutputSchema = z
  .object({})
  .meta({ ref: 'StopDeliveryStreamEncryptionOutput' })

export type StopDeliveryStreamEncryptionOutput = z.infer<
  typeof StopDeliveryStreamEncryptionOutputSchema
>

export const StopDeliveryStreamEncryptionInputSchema = z
  .object({
    DeliveryStreamName: z.intersection(
      DeliveryStreamNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the delivery stream for which you want to disable server-side encryption (SSE).',
        }),
    ),
  })
  .meta({ ref: 'StopDeliveryStreamEncryptionInput' })

export type StopDeliveryStreamEncryptionInput = z.infer<
  typeof StopDeliveryStreamEncryptionInputSchema
>

export const TagDeliveryStreamOutputSchema = z.object({}).meta({ ref: 'TagDeliveryStreamOutput' })

export type TagDeliveryStreamOutput = z.infer<typeof TagDeliveryStreamOutputSchema>

export const TagDeliveryStreamInputSchema = z
  .object({
    DeliveryStreamName: z.intersection(
      DeliveryStreamNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the delivery stream to which you want to add the tags.',
        }),
    ),
    Tags: z.intersection(
      TagDeliveryStreamInputTagListSchema,
      z.any().meta({ description: 'A set of key-value pairs to use to create the tags.' }),
    ),
  })
  .meta({ ref: 'TagDeliveryStreamInput' })

export type TagDeliveryStreamInput = z.infer<typeof TagDeliveryStreamInputSchema>

export const UntagDeliveryStreamOutputSchema = z
  .object({})
  .meta({ ref: 'UntagDeliveryStreamOutput' })

export type UntagDeliveryStreamOutput = z.infer<typeof UntagDeliveryStreamOutputSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(50).meta({ ref: 'TagKeyList' })

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagDeliveryStreamInputSchema = z
  .object({
    DeliveryStreamName: z.intersection(
      DeliveryStreamNameSchema,
      z.any().meta({ description: 'The name of the delivery stream.' }),
    ),
    TagKeys: z.intersection(
      TagKeyListSchema,
      z
        .any()
        .meta({
          description:
            'A list of tag keys. Each corresponding tag is removed from the delivery stream.',
        }),
    ),
  })
  .meta({ ref: 'UntagDeliveryStreamInput' })

export type UntagDeliveryStreamInput = z.infer<typeof UntagDeliveryStreamInputSchema>

export const UpdateDestinationOutputSchema = z.object({}).meta({ ref: 'UpdateDestinationOutput' })

export type UpdateDestinationOutput = z.infer<typeof UpdateDestinationOutputSchema>

export const S3DestinationUpdateSchema = z
  .object({
    RoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
          }),
      )
      .exactOptional(),
    BucketARN: z
      .intersection(
        BucketARNSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
          }),
      )
      .exactOptional(),
    Prefix: z
      .intersection(
        PrefixSchema,
        z
          .any()
          .meta({
            description:
              'The "YYYY/MM/DD/HH" time format prefix is automatically used for delivered Amazon S3 files. You can also specify a custom prefix, as described in <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
          }),
      )
      .exactOptional(),
    ErrorOutputPrefix: z
      .intersection(
        ErrorOutputPrefixSchema,
        z
          .any()
          .meta({
            description:
              'A prefix that Kinesis Data Firehose evaluates and adds to failed records before writing them to S3. This prefix appears immediately following the bucket name. For information about how to specify this prefix, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
          }),
      )
      .exactOptional(),
    BufferingHints: z
      .intersection(
        BufferingHintsSchema,
        z
          .any()
          .meta({
            description:
              'The buffering option. If no value is specified, <code>BufferingHints</code> object default values are used.',
          }),
      )
      .exactOptional(),
    CompressionFormat: z
      .intersection(
        CompressionFormatSchema,
        z
          .any()
          .meta({
            description:
              '<p>The compression format. If no value is specified, the default is <code>UNCOMPRESSED</code>.</p> <p>The compression formats <code>SNAPPY</code> or <code>ZIP</code> cannot be specified for Amazon Redshift destinations because they are not supported by the Amazon Redshift <code>COPY</code> operation that reads from the S3 bucket.</p>',
          }),
      )
      .exactOptional(),
    EncryptionConfiguration: z
      .intersection(
        EncryptionConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The encryption configuration. If no value is specified, the default is no encryption.',
          }),
      )
      .exactOptional(),
    CloudWatchLoggingOptions: z
      .intersection(
        CloudWatchLoggingOptionsSchema,
        z.any().meta({ description: 'The CloudWatch logging options for your delivery stream.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an update for a destination in Amazon S3.' })
  .meta({ ref: 'S3DestinationUpdate' })

export type S3DestinationUpdate = z.infer<typeof S3DestinationUpdateSchema>

export const ExtendedS3DestinationUpdateSchema = z
  .object({
    RoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
          }),
      )
      .exactOptional(),
    BucketARN: z
      .intersection(
        BucketARNSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
          }),
      )
      .exactOptional(),
    Prefix: z
      .intersection(
        PrefixSchema,
        z
          .any()
          .meta({
            description:
              'The "YYYY/MM/DD/HH" time format prefix is automatically used for delivered Amazon S3 files. You can also specify a custom prefix, as described in <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
          }),
      )
      .exactOptional(),
    ErrorOutputPrefix: z
      .intersection(
        ErrorOutputPrefixSchema,
        z
          .any()
          .meta({
            description:
              'A prefix that Kinesis Data Firehose evaluates and adds to failed records before writing them to S3. This prefix appears immediately following the bucket name. For information about how to specify this prefix, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
          }),
      )
      .exactOptional(),
    BufferingHints: z
      .intersection(BufferingHintsSchema, z.any().meta({ description: 'The buffering option.' }))
      .exactOptional(),
    CompressionFormat: z
      .intersection(
        CompressionFormatSchema,
        z
          .any()
          .meta({
            description:
              'The compression format. If no value is specified, the default is <code>UNCOMPRESSED</code>. ',
          }),
      )
      .exactOptional(),
    EncryptionConfiguration: z
      .intersection(
        EncryptionConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The encryption configuration. If no value is specified, the default is no encryption.',
          }),
      )
      .exactOptional(),
    CloudWatchLoggingOptions: z
      .intersection(
        CloudWatchLoggingOptionsSchema,
        z
          .any()
          .meta({ description: 'The Amazon CloudWatch logging options for your delivery stream.' }),
      )
      .exactOptional(),
    ProcessingConfiguration: z
      .intersection(
        ProcessingConfigurationSchema,
        z.any().meta({ description: 'The data processing configuration.' }),
      )
      .exactOptional(),
    S3BackupMode: z
      .intersection(
        S3BackupModeSchema,
        z
          .any()
          .meta({
            description:
              "You can update a delivery stream to enable Amazon S3 backup if it is disabled. If backup is enabled, you can't update the delivery stream to disable it. ",
          }),
      )
      .exactOptional(),
    S3BackupUpdate: z
      .intersection(
        S3DestinationUpdateSchema,
        z.any().meta({ description: 'The Amazon S3 destination for backup.' }),
      )
      .exactOptional(),
    DataFormatConversionConfiguration: z
      .intersection(
        DataFormatConversionConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The serializer, deserializer, and schema for converting data from the JSON format to the Parquet or ORC format before writing it to Amazon S3.',
          }),
      )
      .exactOptional(),
    DynamicPartitioningConfiguration: z
      .intersection(
        DynamicPartitioningConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration of the dynamic partitioning mechanism that creates smaller data sets from the streaming data by partitioning it based on partition keys. Currently, dynamic partitioning is only supported for Amazon S3 destinations. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an update for a destination in Amazon S3.' })
  .meta({ ref: 'ExtendedS3DestinationUpdate' })

export type ExtendedS3DestinationUpdate = z.infer<typeof ExtendedS3DestinationUpdateSchema>

export const RedshiftDestinationUpdateSchema = z
  .object({
    RoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
          }),
      )
      .exactOptional(),
    ClusterJDBCURL: z
      .intersection(
        ClusterJDBCURLSchema,
        z.any().meta({ description: 'The database connection string.' }),
      )
      .exactOptional(),
    CopyCommand: z
      .intersection(
        CopyCommandSchema,
        z.any().meta({ description: 'The <code>COPY</code> command.' }),
      )
      .exactOptional(),
    Username: z
      .intersection(UsernameSchema, z.any().meta({ description: 'The name of the user.' }))
      .exactOptional(),
    Password: z
      .intersection(PasswordSchema, z.any().meta({ description: 'The user password.' }))
      .exactOptional(),
    RetryOptions: z
      .intersection(
        RedshiftRetryOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon Redshift. Default value is 3600 (60 minutes).',
          }),
      )
      .exactOptional(),
    S3Update: z
      .intersection(
        S3DestinationUpdateSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon S3 destination.</p> <p>The compression formats <code>SNAPPY</code> or <code>ZIP</code> cannot be specified in <code>RedshiftDestinationUpdate.S3Update</code> because the Amazon Redshift <code>COPY</code> operation that reads from the S3 bucket doesn't support these compression formats.</p>",
          }),
      )
      .exactOptional(),
    ProcessingConfiguration: z
      .intersection(
        ProcessingConfigurationSchema,
        z.any().meta({ description: 'The data processing configuration.' }),
      )
      .exactOptional(),
    S3BackupMode: z
      .intersection(
        RedshiftS3BackupModeSchema,
        z
          .any()
          .meta({
            description:
              "You can update a delivery stream to enable Amazon S3 backup if it is disabled. If backup is enabled, you can't update the delivery stream to disable it. ",
          }),
      )
      .exactOptional(),
    S3BackupUpdate: z
      .intersection(
        S3DestinationUpdateSchema,
        z.any().meta({ description: 'The Amazon S3 destination for backup.' }),
      )
      .exactOptional(),
    CloudWatchLoggingOptions: z
      .intersection(
        CloudWatchLoggingOptionsSchema,
        z
          .any()
          .meta({ description: 'The Amazon CloudWatch logging options for your delivery stream.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an update for a destination in Amazon Redshift.' })
  .meta({ ref: 'RedshiftDestinationUpdate' })

export type RedshiftDestinationUpdate = z.infer<typeof RedshiftDestinationUpdateSchema>

export const ElasticsearchDestinationUpdateSchema = z
  .object({
    RoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM role to be assumed by Kinesis Data Firehose for calling the Amazon ES Configuration API and for indexing documents. For more information, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/controlling-access.html#using-iam-s3">Grant Kinesis Data Firehose Access to an Amazon S3 Destination</a> and <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
          }),
      )
      .exactOptional(),
    DomainARN: z
      .intersection(
        ElasticsearchDomainARNSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ARN of the Amazon ES domain. The IAM role must have permissions for <code>DescribeDomain</code>, <code>DescribeDomains</code>, and <code>DescribeDomainConfig</code> after assuming the IAM role specified in <code>RoleARN</code>. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.</p> <p>Specify either <code>ClusterEndpoint</code> or <code>DomainARN</code>.</p>',
          }),
      )
      .exactOptional(),
    ClusterEndpoint: z
      .intersection(
        ElasticsearchClusterEndpointSchema,
        z
          .any()
          .meta({
            description:
              'The endpoint to use when communicating with the cluster. Specify either this <code>ClusterEndpoint</code> or the <code>DomainARN</code> field.',
          }),
      )
      .exactOptional(),
    IndexName: z
      .intersection(
        ElasticsearchIndexNameSchema,
        z.any().meta({ description: 'The Elasticsearch index name.' }),
      )
      .exactOptional(),
    TypeName: z
      .intersection(
        ElasticsearchTypeNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Elasticsearch type name. For Elasticsearch 6.x, there can be only one type per index. If you try to specify a new type for an existing index that already has another type, Kinesis Data Firehose returns an error during runtime.</p> <p>If you upgrade Elasticsearch from 6.x to 7.x and don’t update your delivery stream, Kinesis Data Firehose still delivers data to Elasticsearch with the old index name and type name. If you want to update your delivery stream with a new index name, provide an empty string for <code>TypeName</code>. </p>',
          }),
      )
      .exactOptional(),
    IndexRotationPeriod: z
      .intersection(
        ElasticsearchIndexRotationPeriodSchema,
        z
          .any()
          .meta({
            description:
              'The Elasticsearch index rotation period. Index rotation appends a timestamp to <code>IndexName</code> to facilitate the expiration of old data. For more information, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/basic-deliver.html#es-index-rotation">Index Rotation for the Amazon ES Destination</a>. Default value is <code>OneDay</code>.',
          }),
      )
      .exactOptional(),
    BufferingHints: z
      .intersection(
        ElasticsearchBufferingHintsSchema,
        z
          .any()
          .meta({
            description:
              'The buffering options. If no value is specified, <code>ElasticsearchBufferingHints</code> object default values are used. ',
          }),
      )
      .exactOptional(),
    RetryOptions: z
      .intersection(
        ElasticsearchRetryOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon ES. The default value is 300 (5 minutes).',
          }),
      )
      .exactOptional(),
    S3Update: z
      .intersection(
        S3DestinationUpdateSchema,
        z.any().meta({ description: 'The Amazon S3 destination.' }),
      )
      .exactOptional(),
    ProcessingConfiguration: z
      .intersection(
        ProcessingConfigurationSchema,
        z.any().meta({ description: 'The data processing configuration.' }),
      )
      .exactOptional(),
    CloudWatchLoggingOptions: z
      .intersection(
        CloudWatchLoggingOptionsSchema,
        z.any().meta({ description: 'The CloudWatch logging options for your delivery stream.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an update for a destination in Amazon ES.' })
  .meta({ ref: 'ElasticsearchDestinationUpdate' })

export type ElasticsearchDestinationUpdate = z.infer<typeof ElasticsearchDestinationUpdateSchema>

export const AmazonopensearchserviceDestinationUpdateSchema = z
  .object({
    RoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM role to be assumed by Kinesis Data Firehose for calling the Amazon OpenSearch Service Configuration API and for indexing documents. ',
          }),
      )
      .exactOptional(),
    DomainARN: z
      .intersection(
        AmazonopensearchserviceDomainARNSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the Amazon OpenSearch Service domain. The IAM role must have permissions for DescribeDomain, DescribeDomains, and DescribeDomainConfig after assuming the IAM role specified in RoleARN.',
          }),
      )
      .exactOptional(),
    ClusterEndpoint: z
      .intersection(
        AmazonopensearchserviceClusterEndpointSchema,
        z
          .any()
          .meta({
            description:
              'The endpoint to use when communicating with the cluster. Specify either this ClusterEndpoint or the DomainARN field. ',
          }),
      )
      .exactOptional(),
    IndexName: z
      .intersection(
        AmazonopensearchserviceIndexNameSchema,
        z.any().meta({ description: 'The Amazon OpenSearch Service index name.' }),
      )
      .exactOptional(),
    TypeName: z
      .intersection(
        AmazonopensearchserviceTypeNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon OpenSearch Service type name. For Elasticsearch 6.x, there can be only one type per index. If you try to specify a new type for an existing index that already has another type, Kinesis Data Firehose returns an error during runtime. </p> <p>If you upgrade Elasticsearch from 6.x to 7.x and don’t update your delivery stream, Kinesis Data Firehose still delivers data to Elasticsearch with the old index name and type name. If you want to update your delivery stream with a new index name, provide an empty string for TypeName. </p>',
          }),
      )
      .exactOptional(),
    IndexRotationPeriod: z
      .intersection(
        AmazonopensearchserviceIndexRotationPeriodSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon OpenSearch Service index rotation period. Index rotation appends a timestamp to IndexName to facilitate the expiration of old data.',
          }),
      )
      .exactOptional(),
    BufferingHints: z
      .intersection(
        AmazonopensearchserviceBufferingHintsSchema,
        z
          .any()
          .meta({
            description:
              'The buffering options. If no value is specified, AmazonopensearchBufferingHints object default values are used. ',
          }),
      )
      .exactOptional(),
    RetryOptions: z
      .intersection(
        AmazonopensearchserviceRetryOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon OpenSearch Service. The default value is 300 (5 minutes). ',
          }),
      )
      .exactOptional(),
    S3Update: S3DestinationUpdateSchema.exactOptional(),
    ProcessingConfiguration: ProcessingConfigurationSchema.exactOptional(),
    CloudWatchLoggingOptions: CloudWatchLoggingOptionsSchema.exactOptional(),
  })
  .meta({ description: 'Describes an update for a destination in Amazon OpenSearch Service.' })
  .meta({ ref: 'AmazonopensearchserviceDestinationUpdate' })

export type AmazonopensearchserviceDestinationUpdate = z.infer<
  typeof AmazonopensearchserviceDestinationUpdateSchema
>

export const SplunkDestinationUpdateSchema = z
  .object({
    HECEndpoint: z
      .intersection(
        HECEndpointSchema,
        z
          .any()
          .meta({
            description:
              'The HTTP Event Collector (HEC) endpoint to which Kinesis Data Firehose sends your data.',
          }),
      )
      .exactOptional(),
    HECEndpointType: z
      .intersection(
        HECEndpointTypeSchema,
        z.any().meta({ description: 'This type can be either "Raw" or "Event."' }),
      )
      .exactOptional(),
    HECToken: z
      .intersection(
        HECTokenSchema,
        z
          .any()
          .meta({
            description:
              'A GUID that you obtain from your Splunk cluster when you create a new HEC endpoint.',
          }),
      )
      .exactOptional(),
    HECAcknowledgmentTimeoutInSeconds: z
      .intersection(
        HECAcknowledgmentTimeoutInSecondsSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time that Kinesis Data Firehose waits to receive an acknowledgment from Splunk after it sends data. At the end of the timeout period, Kinesis Data Firehose either tries to send the data again or considers it an error, based on your retry settings.',
          }),
      )
      .exactOptional(),
    RetryOptions: z
      .intersection(
        SplunkRetryOptionsSchema,
        z
          .any()
          .meta({
            description:
              "The retry behavior in case Kinesis Data Firehose is unable to deliver data to Splunk or if it doesn't receive an acknowledgment of receipt from Splunk.",
          }),
      )
      .exactOptional(),
    S3BackupMode: z
      .intersection(
        SplunkS3BackupModeSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies how you want Kinesis Data Firehose to back up documents to Amazon S3. When set to <code>FailedDocumentsOnly</code>, Kinesis Data Firehose writes any data that could not be indexed to the configured Amazon S3 destination. When set to <code>AllEvents</code>, Kinesis Data Firehose delivers all incoming records to Amazon S3, and also writes failed documents to Amazon S3. The default value is <code>FailedEventsOnly</code>.</p> <p>You can update this backup mode from <code>FailedEventsOnly</code> to <code>AllEvents</code>. You can't update it from <code>AllEvents</code> to <code>FailedEventsOnly</code>.</p>",
          }),
      )
      .exactOptional(),
    S3Update: z
      .intersection(
        S3DestinationUpdateSchema,
        z
          .any()
          .meta({
            description: 'Your update to the configuration of the backup Amazon S3 location.',
          }),
      )
      .exactOptional(),
    ProcessingConfiguration: z
      .intersection(
        ProcessingConfigurationSchema,
        z.any().meta({ description: 'The data processing configuration.' }),
      )
      .exactOptional(),
    CloudWatchLoggingOptions: z
      .intersection(
        CloudWatchLoggingOptionsSchema,
        z
          .any()
          .meta({ description: 'The Amazon CloudWatch logging options for your delivery stream.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an update for a destination in Splunk.' })
  .meta({ ref: 'SplunkDestinationUpdate' })

export type SplunkDestinationUpdate = z.infer<typeof SplunkDestinationUpdateSchema>

export const HttpEndpointDestinationUpdateSchema = z
  .object({
    EndpointConfiguration: z
      .intersection(
        HttpEndpointConfigurationSchema,
        z
          .any()
          .meta({ description: 'Describes the configuration of the HTTP endpoint destination.' }),
      )
      .exactOptional(),
    BufferingHints: z
      .intersection(
        HttpEndpointBufferingHintsSchema,
        z
          .any()
          .meta({
            description:
              'Describes buffering options that can be applied to the data before it is delivered to the HTTPS endpoint destination. Kinesis Data Firehose teats these options as hints, and it might choose to use more optimal values. The <code>SizeInMBs</code> and <code>IntervalInSeconds</code> parameters are optional. However, if specify a value for one of them, you must also provide a value for the other. ',
          }),
      )
      .exactOptional(),
    CloudWatchLoggingOptions: CloudWatchLoggingOptionsSchema.exactOptional(),
    RequestConfiguration: z
      .intersection(
        HttpEndpointRequestConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration of the request sent to the HTTP endpoint specified as the destination.',
          }),
      )
      .exactOptional(),
    ProcessingConfiguration: ProcessingConfigurationSchema.exactOptional(),
    RoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              'Kinesis Data Firehose uses this IAM role for all the permissions that the delivery stream needs.',
          }),
      )
      .exactOptional(),
    RetryOptions: z
      .intersection(
        HttpEndpointRetryOptionsSchema,
        z
          .any()
          .meta({
            description:
              "Describes the retry behavior in case Kinesis Data Firehose is unable to deliver data to the specified HTTP endpoint destination, or if it doesn't receive a valid acknowledgment of receipt from the specified HTTP endpoint destination.",
          }),
      )
      .exactOptional(),
    S3BackupMode: z
      .intersection(
        HttpEndpointS3BackupModeSchema,
        z
          .any()
          .meta({
            description:
              'Describes the S3 bucket backup options for the data that Kinesis Firehose delivers to the HTTP endpoint destination. You can back up all documents (<code>AllData</code>) or only the documents that Kinesis Data Firehose could not deliver to the specified HTTP endpoint destination (<code>FailedDataOnly</code>).',
          }),
      )
      .exactOptional(),
    S3Update: S3DestinationUpdateSchema.exactOptional(),
  })
  .meta({ description: 'Updates the specified HTTP endpoint destination.' })
  .meta({ ref: 'HttpEndpointDestinationUpdate' })

export type HttpEndpointDestinationUpdate = z.infer<typeof HttpEndpointDestinationUpdateSchema>

export const AmazonOpenSearchServerlessDestinationUpdateSchema = z
  .object({
    RoleARN: z
      .intersection(
        RoleARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM role to be assumed by Kinesis Data Firehose for calling the Serverless offering for Amazon OpenSearch Service Configuration API and for indexing documents.',
          }),
      )
      .exactOptional(),
    CollectionEndpoint: z
      .intersection(
        AmazonOpenSearchServerlessCollectionEndpointSchema,
        z
          .any()
          .meta({
            description:
              'The endpoint to use when communicating with the collection in the Serverless offering for Amazon OpenSearch Service.',
          }),
      )
      .exactOptional(),
    IndexName: z
      .intersection(
        AmazonOpenSearchServerlessIndexNameSchema,
        z
          .any()
          .meta({
            description: 'The Serverless offering for Amazon OpenSearch Service index name.',
          }),
      )
      .exactOptional(),
    BufferingHints: z
      .intersection(
        AmazonOpenSearchServerlessBufferingHintsSchema,
        z
          .any()
          .meta({
            description:
              'The buffering options. If no value is specified, AmazonopensearchBufferingHints object default values are used.',
          }),
      )
      .exactOptional(),
    RetryOptions: z
      .intersection(
        AmazonOpenSearchServerlessRetryOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to the Serverless offering for Amazon OpenSearch Service. The default value is 300 (5 minutes).',
          }),
      )
      .exactOptional(),
    S3Update: S3DestinationUpdateSchema.exactOptional(),
    ProcessingConfiguration: ProcessingConfigurationSchema.exactOptional(),
    CloudWatchLoggingOptions: CloudWatchLoggingOptionsSchema.exactOptional(),
  })
  .meta({
    description:
      'Describes an update for a destination in the Serverless offering for Amazon OpenSearch Service.',
  })
  .meta({ ref: 'AmazonOpenSearchServerlessDestinationUpdate' })

export type AmazonOpenSearchServerlessDestinationUpdate = z.infer<
  typeof AmazonOpenSearchServerlessDestinationUpdateSchema
>

export const UpdateDestinationInputSchema = z
  .object({
    DeliveryStreamName: z.intersection(
      DeliveryStreamNameSchema,
      z.any().meta({ description: 'The name of the delivery stream.' }),
    ),
    CurrentDeliveryStreamVersionId: z.intersection(
      DeliveryStreamVersionIdSchema,
      z
        .any()
        .meta({
          description:
            'Obtain this value from the <code>VersionId</code> result of <a>DeliveryStreamDescription</a>. This value is required, and helps the service perform conditional operations. For example, if there is an interleaving update and this value is null, then the update destination fails. After the update is successful, the <code>VersionId</code> value is updated. The service then performs a merge of the old configuration with the new configuration.',
        }),
    ),
    DestinationId: z.intersection(
      DestinationIdSchema,
      z.any().meta({ description: 'The ID of the destination.' }),
    ),
    S3DestinationUpdate: z
      .intersection(
        S3DestinationUpdateSchema,
        z
          .any()
          .meta({
            description: '[Deprecated] Describes an update for a destination in Amazon S3.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    ExtendedS3DestinationUpdate: z
      .intersection(
        ExtendedS3DestinationUpdateSchema,
        z.any().meta({ description: 'Describes an update for a destination in Amazon S3.' }),
      )
      .exactOptional(),
    RedshiftDestinationUpdate: z
      .intersection(
        RedshiftDestinationUpdateSchema,
        z.any().meta({ description: 'Describes an update for a destination in Amazon Redshift.' }),
      )
      .exactOptional(),
    ElasticsearchDestinationUpdate: z
      .intersection(
        ElasticsearchDestinationUpdateSchema,
        z.any().meta({ description: 'Describes an update for a destination in Amazon ES.' }),
      )
      .exactOptional(),
    AmazonopensearchserviceDestinationUpdate: z
      .intersection(
        AmazonopensearchserviceDestinationUpdateSchema,
        z
          .any()
          .meta({
            description: 'Describes an update for a destination in Amazon OpenSearch Service.',
          }),
      )
      .exactOptional(),
    SplunkDestinationUpdate: z
      .intersection(
        SplunkDestinationUpdateSchema,
        z.any().meta({ description: 'Describes an update for a destination in Splunk.' }),
      )
      .exactOptional(),
    HttpEndpointDestinationUpdate: z
      .intersection(
        HttpEndpointDestinationUpdateSchema,
        z
          .any()
          .meta({ description: 'Describes an update to the specified HTTP endpoint destination.' }),
      )
      .exactOptional(),
    AmazonOpenSearchServerlessDestinationUpdate: z
      .intersection(
        AmazonOpenSearchServerlessDestinationUpdateSchema,
        z
          .any()
          .meta({
            description:
              'Describes an update for a destination in the Serverless offering for Amazon OpenSearch Service.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateDestinationInput' })

export type UpdateDestinationInput = z.infer<typeof UpdateDestinationInputSchema>

export const ConcurrentModificationExceptionSchema = z
  .any()
  .meta({ ref: 'ConcurrentModificationException' })

export type ConcurrentModificationException = z.infer<typeof ConcurrentModificationExceptionSchema>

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
