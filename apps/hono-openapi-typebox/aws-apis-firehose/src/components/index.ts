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

export const DeliveryStreamARNSchema = Type.String({
  ref: 'DeliveryStreamARN',
  pattern: 'arn:.*',
  minLength: 1,
  maxLength: 512,
})

export type DeliveryStreamARN = Static<typeof DeliveryStreamARNSchema>

export const CreateDeliveryStreamOutputSchema = Type.Object(
  {
    DeliveryStreamARN: Type.Optional(
      Type.Intersect([
        DeliveryStreamARNSchema,
        Type.Any({ description: 'The ARN of the delivery stream.' }),
      ]),
    ),
  },
  { ref: 'CreateDeliveryStreamOutput' },
)

export type CreateDeliveryStreamOutput = Static<typeof CreateDeliveryStreamOutputSchema>

export const DeliveryStreamNameSchema = Type.String({
  ref: 'DeliveryStreamName',
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 64,
})

export type DeliveryStreamName = Static<typeof DeliveryStreamNameSchema>

export const DeliveryStreamTypeSchema = Type.Union(
  [Type.Literal('DirectPut'), Type.Literal('KinesisStreamAsSource')],
  { ref: 'DeliveryStreamType' },
)

export type DeliveryStreamType = Static<typeof DeliveryStreamTypeSchema>

export const KinesisStreamARNSchema = Type.String({
  ref: 'KinesisStreamARN',
  pattern: 'arn:.*',
  minLength: 1,
  maxLength: 512,
})

export type KinesisStreamARN = Static<typeof KinesisStreamARNSchema>

export const RoleARNSchema = Type.String({
  ref: 'RoleARN',
  pattern: 'arn:.*',
  minLength: 1,
  maxLength: 512,
})

export type RoleARN = Static<typeof RoleARNSchema>

export const KinesisStreamSourceConfigurationSchema = Type.Object(
  {
    KinesisStreamARN: Type.Intersect([
      KinesisStreamARNSchema,
      Type.Any({
        description:
          'The ARN of the source Kinesis data stream. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kinesis-streams">Amazon Kinesis Data Streams ARN Format</a>.',
      }),
    ]),
    RoleARN: Type.Intersect([
      RoleARNSchema,
      Type.Any({
        description:
          'The ARN of the role that provides access to the source Kinesis data stream. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-iam">Amazon Web Services Identity and Access Management (IAM) ARN Format</a>.',
      }),
    ]),
  },
  {
    ref: 'KinesisStreamSourceConfiguration',
    description:
      'The stream and role Amazon Resource Names (ARNs) for a Kinesis data stream used as the source for a delivery stream.',
  },
)

export type KinesisStreamSourceConfiguration = Static<typeof KinesisStreamSourceConfigurationSchema>

export const AWSKMSKeyARNSchema = Type.String({
  ref: 'AWSKMSKeyARN',
  pattern: 'arn:.*',
  minLength: 1,
  maxLength: 512,
})

export type AWSKMSKeyARN = Static<typeof AWSKMSKeyARNSchema>

export const KeyTypeSchema = Type.Union(
  [Type.Literal('AWS_OWNED_CMK'), Type.Literal('CUSTOMER_MANAGED_CMK')],
  { ref: 'KeyType' },
)

export type KeyType = Static<typeof KeyTypeSchema>

export const DeliveryStreamEncryptionConfigurationInputSchema = Type.Object(
  {
    KeyARN: Type.Optional(
      Type.Intersect([
        AWSKMSKeyARNSchema,
        Type.Any({
          description:
            'If you set <code>KeyType</code> to <code>CUSTOMER_MANAGED_CMK</code>, you must specify the Amazon Resource Name (ARN) of the CMK. If you set <code>KeyType</code> to <code>Amazon Web Services_OWNED_CMK</code>, Kinesis Data Firehose uses a service-account CMK.',
        }),
      ]),
    ),
    KeyType: Type.Intersect([
      KeyTypeSchema,
      Type.Any({
        description:
          '<p>Indicates the type of customer master key (CMK) to use for encryption. The default setting is <code>Amazon Web Services_OWNED_CMK</code>. For more information about CMKs, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#master_keys">Customer Master Keys (CMKs)</a>. When you invoke <a>CreateDeliveryStream</a> or <a>StartDeliveryStreamEncryption</a> with <code>KeyType</code> set to CUSTOMER_MANAGED_CMK, Kinesis Data Firehose invokes the Amazon KMS operation <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_CreateGrant.html">CreateGrant</a> to create a grant that allows the Kinesis Data Firehose service to use the customer managed CMK to perform encryption and decryption. Kinesis Data Firehose manages that grant. </p> <p>When you invoke <a>StartDeliveryStreamEncryption</a> to change the CMK for a delivery stream that is encrypted with a customer managed CMK, Kinesis Data Firehose schedules the grant it had on the old CMK for retirement.</p> <p>You can use a CMK of type CUSTOMER_MANAGED_CMK to encrypt up to 500 delivery streams. If a <a>CreateDeliveryStream</a> or <a>StartDeliveryStreamEncryption</a> operation exceeds this limit, Kinesis Data Firehose throws a <code>LimitExceededException</code>. </p> <important> <p>To encrypt your delivery stream, use symmetric CMKs. Kinesis Data Firehose doesn\'t support asymmetric CMKs. For information about symmetric and asymmetric CMKs, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symm-asymm-concepts.html">About Symmetric and Asymmetric CMKs</a> in the Amazon Web Services Key Management Service developer guide.</p> </important>',
      }),
    ]),
  },
  {
    ref: 'DeliveryStreamEncryptionConfigurationInput',
    description:
      'Specifies the type and Amazon Resource Name (ARN) of the CMK to use for Server-Side Encryption (SSE). ',
  },
)

export type DeliveryStreamEncryptionConfigurationInput = Static<
  typeof DeliveryStreamEncryptionConfigurationInputSchema
>

export const BucketARNSchema = Type.String({
  ref: 'BucketARN',
  pattern: 'arn:.*',
  minLength: 1,
  maxLength: 2048,
})

export type BucketARN = Static<typeof BucketARNSchema>

export const PrefixSchema = Type.String({
  ref: 'Prefix',
  pattern: '.*',
  minLength: 0,
  maxLength: 1024,
})

export type Prefix = Static<typeof PrefixSchema>

export const ErrorOutputPrefixSchema = Type.String({
  ref: 'ErrorOutputPrefix',
  pattern: '.*',
  minLength: 0,
  maxLength: 1024,
})

export type ErrorOutputPrefix = Static<typeof ErrorOutputPrefixSchema>

export const SizeInMBsSchema = Type.Integer({ ref: 'SizeInMBs', minimum: 1, maximum: 128 })

export type SizeInMBs = Static<typeof SizeInMBsSchema>

export const IntervalInSecondsSchema = Type.Integer({
  ref: 'IntervalInSeconds',
  minimum: 60,
  maximum: 900,
})

export type IntervalInSeconds = Static<typeof IntervalInSecondsSchema>

export const BufferingHintsSchema = Type.Object(
  {
    SizeInMBs: Type.Optional(
      Type.Intersect([
        SizeInMBsSchema,
        Type.Any({
          description:
            '<p>Buffer incoming data to the specified size, in MiBs, before delivering it to the destination. The default value is 5. This parameter is optional but if you specify a value for it, you must also specify a value for <code>IntervalInSeconds</code>, and vice versa.</p> <p>We recommend setting this parameter to a value greater than the amount of data you typically ingest into the delivery stream in 10 seconds. For example, if you typically ingest data at 1 MiB/sec, the value should be 10 MiB or higher.</p>',
        }),
      ]),
    ),
    IntervalInSeconds: Type.Optional(
      Type.Intersect([
        IntervalInSecondsSchema,
        Type.Any({
          description:
            'Buffer incoming data for the specified period of time, in seconds, before delivering it to the destination. The default value is 300. This parameter is optional but if you specify a value for it, you must also specify a value for <code>SizeInMBs</code>, and vice versa.',
        }),
      ]),
    ),
  },
  {
    ref: 'BufferingHints',
    description:
      'Describes hints for the buffering to perform before delivering data to the destination. These options are treated as hints, and therefore Kinesis Data Firehose might choose to use different values when it is optimal. The <code>SizeInMBs</code> and <code>IntervalInSeconds</code> parameters are optional. However, if specify a value for one of them, you must also provide a value for the other.',
  },
)

export type BufferingHints = Static<typeof BufferingHintsSchema>

export const CompressionFormatSchema = Type.Union(
  [
    Type.Literal('UNCOMPRESSED'),
    Type.Literal('GZIP'),
    Type.Literal('ZIP'),
    Type.Literal('Snappy'),
    Type.Literal('HADOOP_SNAPPY'),
  ],
  { ref: 'CompressionFormat' },
)

export type CompressionFormat = Static<typeof CompressionFormatSchema>

export const NoEncryptionConfigSchema = Type.Literal('NoEncryption', { ref: 'NoEncryptionConfig' })

export type NoEncryptionConfig = Static<typeof NoEncryptionConfigSchema>

export const KMSEncryptionConfigSchema = Type.Object(
  {
    AWSKMSKeyARN: Type.Intersect([
      AWSKMSKeyARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the encryption key. Must belong to the same Amazon Web Services Region as the destination Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
      }),
    ]),
  },
  {
    ref: 'KMSEncryptionConfig',
    description: 'Describes an encryption key for a destination in Amazon S3.',
  },
)

export type KMSEncryptionConfig = Static<typeof KMSEncryptionConfigSchema>

export const EncryptionConfigurationSchema = Type.Object(
  {
    NoEncryptionConfig: Type.Optional(
      Type.Intersect([
        NoEncryptionConfigSchema,
        Type.Any({
          description:
            'Specifically override existing encryption information to ensure that no encryption is used.',
        }),
      ]),
    ),
    KMSEncryptionConfig: Type.Optional(
      Type.Intersect([KMSEncryptionConfigSchema, Type.Any({ description: 'The encryption key.' })]),
    ),
  },
  {
    ref: 'EncryptionConfiguration',
    description: 'Describes the encryption for a destination in Amazon S3.',
  },
)

export type EncryptionConfiguration = Static<typeof EncryptionConfigurationSchema>

export const BooleanObjectSchema = Type.Boolean({ ref: 'BooleanObject' })

export type BooleanObject = Static<typeof BooleanObjectSchema>

export const LogGroupNameSchema = Type.String({
  ref: 'LogGroupName',
  pattern: '[\\.\\-_/#A-Za-z0-9]*',
  minLength: 0,
  maxLength: 512,
})

export type LogGroupName = Static<typeof LogGroupNameSchema>

export const LogStreamNameSchema = Type.String({
  ref: 'LogStreamName',
  pattern: '[^:*]*',
  minLength: 0,
  maxLength: 512,
})

export type LogStreamName = Static<typeof LogStreamNameSchema>

export const CloudWatchLoggingOptionsSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({ description: 'Enables or disables CloudWatch logging.' }),
      ]),
    ),
    LogGroupName: Type.Optional(
      Type.Intersect([
        LogGroupNameSchema,
        Type.Any({
          description:
            'The CloudWatch group name for logging. This value is required if CloudWatch logging is enabled.',
        }),
      ]),
    ),
    LogStreamName: Type.Optional(
      Type.Intersect([
        LogStreamNameSchema,
        Type.Any({
          description:
            'The CloudWatch log stream name for logging. This value is required if CloudWatch logging is enabled.',
        }),
      ]),
    ),
  },
  {
    ref: 'CloudWatchLoggingOptions',
    description: 'Describes the Amazon CloudWatch logging options for your delivery stream.',
  },
)

export type CloudWatchLoggingOptions = Static<typeof CloudWatchLoggingOptionsSchema>

export const S3DestinationConfigurationSchema = Type.Object(
  {
    RoleARN: Type.Intersect([
      RoleARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
      }),
    ]),
    BucketARN: Type.Intersect([
      BucketARNSchema,
      Type.Any({
        description:
          'The ARN of the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
      }),
    ]),
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({
          description:
            'The "YYYY/MM/DD/HH" time format prefix is automatically used for delivered Amazon S3 files. You can also specify a custom prefix, as described in <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
        }),
      ]),
    ),
    ErrorOutputPrefix: Type.Optional(
      Type.Intersect([
        ErrorOutputPrefixSchema,
        Type.Any({
          description:
            'A prefix that Kinesis Data Firehose evaluates and adds to failed records before writing them to S3. This prefix appears immediately following the bucket name. For information about how to specify this prefix, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
        }),
      ]),
    ),
    BufferingHints: Type.Optional(
      Type.Intersect([
        BufferingHintsSchema,
        Type.Any({
          description:
            'The buffering option. If no value is specified, <code>BufferingHints</code> object default values are used.',
        }),
      ]),
    ),
    CompressionFormat: Type.Optional(
      Type.Intersect([
        CompressionFormatSchema,
        Type.Any({
          description:
            '<p>The compression format. If no value is specified, the default is <code>UNCOMPRESSED</code>.</p> <p>The compression formats <code>SNAPPY</code> or <code>ZIP</code> cannot be specified for Amazon Redshift destinations because they are not supported by the Amazon Redshift <code>COPY</code> operation that reads from the S3 bucket.</p>',
        }),
      ]),
    ),
    EncryptionConfiguration: Type.Optional(
      Type.Intersect([
        EncryptionConfigurationSchema,
        Type.Any({
          description:
            'The encryption configuration. If no value is specified, the default is no encryption.',
        }),
      ]),
    ),
    CloudWatchLoggingOptions: Type.Optional(
      Type.Intersect([
        CloudWatchLoggingOptionsSchema,
        Type.Any({ description: 'The CloudWatch logging options for your delivery stream.' }),
      ]),
    ),
  },
  {
    ref: 'S3DestinationConfiguration',
    description: 'Describes the configuration of a destination in Amazon S3.',
  },
)

export type S3DestinationConfiguration = Static<typeof S3DestinationConfigurationSchema>

export const ProcessorTypeSchema = Type.Union(
  [
    Type.Literal('RecordDeAggregation'),
    Type.Literal('Lambda'),
    Type.Literal('MetadataExtraction'),
    Type.Literal('AppendDelimiterToRecord'),
  ],
  { ref: 'ProcessorType' },
)

export type ProcessorType = Static<typeof ProcessorTypeSchema>

export const ProcessorParameterNameSchema = Type.Union(
  [
    Type.Literal('LambdaArn'),
    Type.Literal('NumberOfRetries'),
    Type.Literal('MetadataExtractionQuery'),
    Type.Literal('JsonParsingEngine'),
    Type.Literal('RoleArn'),
    Type.Literal('BufferSizeInMBs'),
    Type.Literal('BufferIntervalInSeconds'),
    Type.Literal('SubRecordType'),
    Type.Literal('Delimiter'),
  ],
  { ref: 'ProcessorParameterName' },
)

export type ProcessorParameterName = Static<typeof ProcessorParameterNameSchema>

export const ProcessorParameterValueSchema = Type.String({
  ref: 'ProcessorParameterValue',
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 5120,
})

export type ProcessorParameterValue = Static<typeof ProcessorParameterValueSchema>

export const ProcessorParameterSchema = Type.Object(
  {
    ParameterName: Type.Intersect([
      ProcessorParameterNameSchema,
      Type.Any({
        description:
          'The name of the parameter. Currently the following default values are supported: 3 for <code>NumberOfRetries</code> and 60 for the <code>BufferIntervalInSeconds</code>. The <code>BufferSizeInMBs</code> ranges between 0.2 MB and up to 3MB. The default buffering hint is 1MB for all destinations, except Splunk. For Splunk, the default buffering hint is 256 KB. ',
      }),
    ]),
    ParameterValue: Type.Intersect([
      ProcessorParameterValueSchema,
      Type.Any({ description: 'The parameter value.' }),
    ]),
  },
  { ref: 'ProcessorParameter', description: 'Describes the processor parameter. ' },
)

export type ProcessorParameter = Static<typeof ProcessorParameterSchema>

export const ProcessorParameterListSchema = Type.Array(ProcessorParameterSchema, {
  ref: 'ProcessorParameterList',
})

export type ProcessorParameterList = Static<typeof ProcessorParameterListSchema>

export const ProcessorSchema = Type.Object(
  {
    Type: Type.Intersect([
      ProcessorTypeSchema,
      Type.Any({ description: 'The type of processor.' }),
    ]),
    Parameters: Type.Optional(
      Type.Intersect([
        ProcessorParameterListSchema,
        Type.Any({ description: 'The processor parameters.' }),
      ]),
    ),
  },
  { ref: 'Processor', description: 'Describes a data processor.' },
)

export type Processor = Static<typeof ProcessorSchema>

export const ProcessorListSchema = Type.Array(ProcessorSchema, { ref: 'ProcessorList' })

export type ProcessorList = Static<typeof ProcessorListSchema>

export const ProcessingConfigurationSchema = Type.Object(
  {
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({ description: 'Enables or disables data processing.' }),
      ]),
    ),
    Processors: Type.Optional(
      Type.Intersect([ProcessorListSchema, Type.Any({ description: 'The data processors.' })]),
    ),
  },
  { ref: 'ProcessingConfiguration', description: 'Describes a data processing configuration.' },
)

export type ProcessingConfiguration = Static<typeof ProcessingConfigurationSchema>

export const S3BackupModeSchema = Type.Union([Type.Literal('Disabled'), Type.Literal('Enabled')], {
  ref: 'S3BackupMode',
})

export type S3BackupMode = Static<typeof S3BackupModeSchema>

export const NonEmptyStringWithoutWhitespaceSchema = Type.String({
  ref: 'NonEmptyStringWithoutWhitespace',
  pattern: '^\\S+$',
  minLength: 1,
  maxLength: 1024,
})

export type NonEmptyStringWithoutWhitespace = Static<typeof NonEmptyStringWithoutWhitespaceSchema>

export const SchemaConfigurationSchema = Type.Object(
  {
    RoleARN: Type.Optional(
      Type.Intersect([
        NonEmptyStringWithoutWhitespaceSchema,
        Type.Any({
          description:
            "<p>The role that Kinesis Data Firehose can use to access Amazon Web Services Glue. This role must be in the same account you use for Kinesis Data Firehose. Cross-account roles aren't allowed.</p> <important> <p>If the <code>SchemaConfiguration</code> request parameter is used as part of invoking the <code>CreateDeliveryStream</code> API, then the <code>RoleARN</code> property is required and its value must be specified.</p> </important>",
        }),
      ]),
    ),
    CatalogId: Type.Optional(
      Type.Intersect([
        NonEmptyStringWithoutWhitespaceSchema,
        Type.Any({
          description:
            "The ID of the Amazon Web Services Glue Data Catalog. If you don't supply this, the Amazon Web Services account ID is used by default.",
        }),
      ]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([
        NonEmptyStringWithoutWhitespaceSchema,
        Type.Any({
          description:
            '<p>Specifies the name of the Amazon Web Services Glue database that contains the schema for the output data.</p> <important> <p>If the <code>SchemaConfiguration</code> request parameter is used as part of invoking the <code>CreateDeliveryStream</code> API, then the <code>DatabaseName</code> property is required and its value must be specified.</p> </important>',
        }),
      ]),
    ),
    TableName: Type.Optional(
      Type.Intersect([
        NonEmptyStringWithoutWhitespaceSchema,
        Type.Any({
          description:
            '<p>Specifies the Amazon Web Services Glue table that contains the column information that constitutes your data schema.</p> <important> <p>If the <code>SchemaConfiguration</code> request parameter is used as part of invoking the <code>CreateDeliveryStream</code> API, then the <code>TableName</code> property is required and its value must be specified.</p> </important>',
        }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([
        NonEmptyStringWithoutWhitespaceSchema,
        Type.Any({
          description:
            "If you don't specify an Amazon Web Services Region, the default is the current Region.",
        }),
      ]),
    ),
    VersionId: Type.Optional(
      Type.Intersect([
        NonEmptyStringWithoutWhitespaceSchema,
        Type.Any({
          description:
            "Specifies the table version for the output data schema. If you don't specify this version ID, or if you set it to <code>LATEST</code>, Kinesis Data Firehose uses the most recent version. This means that any updates to the table are automatically picked up.",
        }),
      ]),
    ),
  },
  {
    ref: 'SchemaConfiguration',
    description:
      'Specifies the schema to which you want Kinesis Data Firehose to configure your data before it writes it to Amazon S3. This parameter is required if <code>Enabled</code> is set to true.',
  },
)

export type SchemaConfiguration = Static<typeof SchemaConfigurationSchema>

export const NonEmptyStringSchema = Type.String({
  ref: 'NonEmptyString',
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 1024,
})

export type NonEmptyString = Static<typeof NonEmptyStringSchema>

export const ColumnToJsonKeyMappingsSchema = Type.Record(Type.String(), NonEmptyStringSchema, {
  ref: 'ColumnToJsonKeyMappings',
})

export type ColumnToJsonKeyMappings = Static<typeof ColumnToJsonKeyMappingsSchema>

export const OpenXJsonSerDeSchema = Type.Object(
  {
    ConvertDotsInJsonKeysToUnderscores: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description:
            '<p>When set to <code>true</code>, specifies that the names of the keys include dots and that you want Kinesis Data Firehose to replace them with underscores. This is useful because Apache Hive does not allow dots in column names. For example, if the JSON contains a key whose name is "a.b", you can define the column name to be "a_b" when using this option.</p> <p>The default is <code>false</code>.</p>',
        }),
      ]),
    ),
    CaseInsensitive: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description:
            'When set to <code>true</code>, which is the default, Kinesis Data Firehose converts JSON keys to lowercase before deserializing them.',
        }),
      ]),
    ),
    ColumnToJsonKeyMappings: Type.Optional(
      Type.Intersect([
        ColumnToJsonKeyMappingsSchema,
        Type.Any({
          description:
            'Maps column names to JSON keys that aren\'t identical to the column names. This is useful when the JSON contains keys that are Hive keywords. For example, <code>timestamp</code> is a Hive keyword. If you have a JSON key named <code>timestamp</code>, set this parameter to <code>{"ts": "timestamp"}</code> to map this key to a column named <code>ts</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'OpenXJsonSerDe',
    description:
      'The OpenX SerDe. Used by Kinesis Data Firehose for deserializing data, which means converting it from the JSON format in preparation for serializing it to the Parquet or ORC format. This is one of two deserializers you can choose, depending on which one offers the functionality you need. The other option is the native Hive / HCatalog JsonSerDe.',
  },
)

export type OpenXJsonSerDe = Static<typeof OpenXJsonSerDeSchema>

export const ListOfNonEmptyStringsSchema = Type.Array(NonEmptyStringSchema, {
  ref: 'ListOfNonEmptyStrings',
})

export type ListOfNonEmptyStrings = Static<typeof ListOfNonEmptyStringsSchema>

export const HiveJsonSerDeSchema = Type.Object(
  {
    TimestampFormats: Type.Optional(
      Type.Intersect([
        ListOfNonEmptyStringsSchema,
        Type.Any({
          description:
            'Indicates how you want Kinesis Data Firehose to parse the date and timestamps that may be present in your input data JSON. To specify these format strings, follow the pattern syntax of JodaTime\'s DateTimeFormat format strings. For more information, see <a href="https://www.joda.org/joda-time/apidocs/org/joda/time/format/DateTimeFormat.html">Class DateTimeFormat</a>. You can also use the special value <code>millis</code> to parse timestamps in epoch milliseconds. If you don\'t specify a format, Kinesis Data Firehose uses <code>java.sql.Timestamp::valueOf</code> by default.',
        }),
      ]),
    ),
  },
  {
    ref: 'HiveJsonSerDe',
    description:
      'The native Hive / HCatalog JsonSerDe. Used by Kinesis Data Firehose for deserializing data, which means converting it from the JSON format in preparation for serializing it to the Parquet or ORC format. This is one of two deserializers you can choose, depending on which one offers the functionality you need. The other option is the OpenX SerDe.',
  },
)

export type HiveJsonSerDe = Static<typeof HiveJsonSerDeSchema>

export const DeserializerSchema = Type.Object(
  {
    OpenXJsonSerDe: Type.Optional(
      Type.Intersect([
        OpenXJsonSerDeSchema,
        Type.Any({
          description:
            'The OpenX SerDe. Used by Kinesis Data Firehose for deserializing data, which means converting it from the JSON format in preparation for serializing it to the Parquet or ORC format. This is one of two deserializers you can choose, depending on which one offers the functionality you need. The other option is the native Hive / HCatalog JsonSerDe.',
        }),
      ]),
    ),
    HiveJsonSerDe: Type.Optional(
      Type.Intersect([
        HiveJsonSerDeSchema,
        Type.Any({
          description:
            'The native Hive / HCatalog JsonSerDe. Used by Kinesis Data Firehose for deserializing data, which means converting it from the JSON format in preparation for serializing it to the Parquet or ORC format. This is one of two deserializers you can choose, depending on which one offers the functionality you need. The other option is the OpenX SerDe.',
        }),
      ]),
    ),
  },
  {
    ref: 'Deserializer',
    description:
      'The deserializer you want Kinesis Data Firehose to use for converting the input data from JSON. Kinesis Data Firehose then serializes the data to its final format using the <a>Serializer</a>. Kinesis Data Firehose supports two types of deserializers: the <a href="https://cwiki.apache.org/confluence/display/Hive/LanguageManual+DDL#LanguageManualDDL-JSON">Apache Hive JSON SerDe</a> and the <a href="https://github.com/rcongiu/Hive-JSON-Serde">OpenX JSON SerDe</a>.',
  },
)

export type Deserializer = Static<typeof DeserializerSchema>

export const InputFormatConfigurationSchema = Type.Object(
  {
    Deserializer: Type.Optional(
      Type.Intersect([
        DeserializerSchema,
        Type.Any({
          description:
            'Specifies which deserializer to use. You can choose either the Apache Hive JSON SerDe or the OpenX JSON SerDe. If both are non-null, the server rejects the request.',
        }),
      ]),
    ),
  },
  {
    ref: 'InputFormatConfiguration',
    description:
      'Specifies the deserializer you want to use to convert the format of the input data. This parameter is required if <code>Enabled</code> is set to true.',
  },
)

export type InputFormatConfiguration = Static<typeof InputFormatConfigurationSchema>

export const BlockSizeBytesSchema = Type.Integer({ ref: 'BlockSizeBytes', minimum: 67108864 })

export type BlockSizeBytes = Static<typeof BlockSizeBytesSchema>

export const ParquetPageSizeBytesSchema = Type.Integer({
  ref: 'ParquetPageSizeBytes',
  minimum: 65536,
})

export type ParquetPageSizeBytes = Static<typeof ParquetPageSizeBytesSchema>

export const ParquetCompressionSchema = Type.Union(
  [Type.Literal('UNCOMPRESSED'), Type.Literal('GZIP'), Type.Literal('SNAPPY')],
  { ref: 'ParquetCompression' },
)

export type ParquetCompression = Static<typeof ParquetCompressionSchema>

export const NonNegativeIntegerObjectSchema = Type.Integer({
  ref: 'NonNegativeIntegerObject',
  minimum: 0,
})

export type NonNegativeIntegerObject = Static<typeof NonNegativeIntegerObjectSchema>

export const ParquetWriterVersionSchema = Type.Union([Type.Literal('V1'), Type.Literal('V2')], {
  ref: 'ParquetWriterVersion',
})

export type ParquetWriterVersion = Static<typeof ParquetWriterVersionSchema>

export const ParquetSerDeSchema = Type.Object(
  {
    BlockSizeBytes: Type.Optional(
      Type.Intersect([
        BlockSizeBytesSchema,
        Type.Any({
          description:
            'The Hadoop Distributed File System (HDFS) block size. This is useful if you intend to copy the data from Amazon S3 to HDFS before querying. The default is 256 MiB and the minimum is 64 MiB. Kinesis Data Firehose uses this value for padding calculations.',
        }),
      ]),
    ),
    PageSizeBytes: Type.Optional(
      Type.Intersect([
        ParquetPageSizeBytesSchema,
        Type.Any({
          description:
            'The Parquet page size. Column chunks are divided into pages. A page is conceptually an indivisible unit (in terms of compression and encoding). The minimum value is 64 KiB and the default is 1 MiB.',
        }),
      ]),
    ),
    Compression: Type.Optional(
      Type.Intersect([
        ParquetCompressionSchema,
        Type.Any({
          description:
            'The compression code to use over data blocks. The possible values are <code>UNCOMPRESSED</code>, <code>SNAPPY</code>, and <code>GZIP</code>, with the default being <code>SNAPPY</code>. Use <code>SNAPPY</code> for higher decompression speed. Use <code>GZIP</code> if the compression ratio is more important than speed.',
        }),
      ]),
    ),
    EnableDictionaryCompression: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({ description: 'Indicates whether to enable dictionary compression.' }),
      ]),
    ),
    MaxPaddingBytes: Type.Optional(
      Type.Intersect([
        NonNegativeIntegerObjectSchema,
        Type.Any({
          description:
            'The maximum amount of padding to apply. This is useful if you intend to copy the data from Amazon S3 to HDFS before querying. The default is 0.',
        }),
      ]),
    ),
    WriterVersion: Type.Optional(
      Type.Intersect([
        ParquetWriterVersionSchema,
        Type.Any({
          description:
            'Indicates the version of row format to output. The possible values are <code>V1</code> and <code>V2</code>. The default is <code>V1</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ParquetSerDe',
    description:
      'A serializer to use for converting data to the Parquet format before storing it in Amazon S3. For more information, see <a href="https://parquet.apache.org/documentation/latest/">Apache Parquet</a>.',
  },
)

export type ParquetSerDe = Static<typeof ParquetSerDeSchema>

export const OrcStripeSizeBytesSchema = Type.Integer({
  ref: 'OrcStripeSizeBytes',
  minimum: 8388608,
})

export type OrcStripeSizeBytes = Static<typeof OrcStripeSizeBytesSchema>

export const OrcRowIndexStrideSchema = Type.Integer({ ref: 'OrcRowIndexStride', minimum: 1000 })

export type OrcRowIndexStride = Static<typeof OrcRowIndexStrideSchema>

export const ProportionSchema = Type.Number({ ref: 'Proportion', minimum: 0, maximum: 1 })

export type Proportion = Static<typeof ProportionSchema>

export const OrcCompressionSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('ZLIB'), Type.Literal('SNAPPY')],
  { ref: 'OrcCompression' },
)

export type OrcCompression = Static<typeof OrcCompressionSchema>

export const ListOfNonEmptyStringsWithoutWhitespaceSchema = Type.Array(
  NonEmptyStringWithoutWhitespaceSchema,
  { ref: 'ListOfNonEmptyStringsWithoutWhitespace' },
)

export type ListOfNonEmptyStringsWithoutWhitespace = Static<
  typeof ListOfNonEmptyStringsWithoutWhitespaceSchema
>

export const OrcFormatVersionSchema = Type.Union([Type.Literal('V0_11'), Type.Literal('V0_12')], {
  ref: 'OrcFormatVersion',
})

export type OrcFormatVersion = Static<typeof OrcFormatVersionSchema>

export const OrcSerDeSchema = Type.Object(
  {
    StripeSizeBytes: Type.Optional(
      Type.Intersect([
        OrcStripeSizeBytesSchema,
        Type.Any({
          description:
            'The number of bytes in each stripe. The default is 64 MiB and the minimum is 8 MiB.',
        }),
      ]),
    ),
    BlockSizeBytes: Type.Optional(
      Type.Intersect([
        BlockSizeBytesSchema,
        Type.Any({
          description:
            'The Hadoop Distributed File System (HDFS) block size. This is useful if you intend to copy the data from Amazon S3 to HDFS before querying. The default is 256 MiB and the minimum is 64 MiB. Kinesis Data Firehose uses this value for padding calculations.',
        }),
      ]),
    ),
    RowIndexStride: Type.Optional(
      Type.Intersect([
        OrcRowIndexStrideSchema,
        Type.Any({
          description:
            'The number of rows between index entries. The default is 10,000 and the minimum is 1,000.',
        }),
      ]),
    ),
    EnablePadding: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description:
            'Set this to <code>true</code> to indicate that you want stripes to be padded to the HDFS block boundaries. This is useful if you intend to copy the data from Amazon S3 to HDFS before querying. The default is <code>false</code>.',
        }),
      ]),
    ),
    PaddingTolerance: Type.Optional(
      Type.Intersect([
        ProportionSchema,
        Type.Any({
          description:
            '<p>A number between 0 and 1 that defines the tolerance for block padding as a decimal fraction of stripe size. The default value is 0.05, which means 5 percent of stripe size.</p> <p>For the default values of 64 MiB ORC stripes and 256 MiB HDFS blocks, the default block padding tolerance of 5 percent reserves a maximum of 3.2 MiB for padding within the 256 MiB block. In such a case, if the available size within the block is more than 3.2 MiB, a new, smaller stripe is inserted to fit within that space. This ensures that no stripe crosses block boundaries and causes remote reads within a node-local task.</p> <p>Kinesis Data Firehose ignores this parameter when <a>OrcSerDe$EnablePadding</a> is <code>false</code>.</p>',
        }),
      ]),
    ),
    Compression: Type.Optional(
      Type.Intersect([
        OrcCompressionSchema,
        Type.Any({
          description:
            'The compression code to use over data blocks. The default is <code>SNAPPY</code>.',
        }),
      ]),
    ),
    BloomFilterColumns: Type.Optional(
      Type.Intersect([
        ListOfNonEmptyStringsWithoutWhitespaceSchema,
        Type.Any({
          description:
            'The column names for which you want Kinesis Data Firehose to create bloom filters. The default is <code>null</code>.',
        }),
      ]),
    ),
    BloomFilterFalsePositiveProbability: Type.Optional(
      Type.Intersect([
        ProportionSchema,
        Type.Any({
          description:
            'The Bloom filter false positive probability (FPP). The lower the FPP, the bigger the Bloom filter. The default value is 0.05, the minimum is 0, and the maximum is 1.',
        }),
      ]),
    ),
    DictionaryKeyThreshold: Type.Optional(
      Type.Intersect([
        ProportionSchema,
        Type.Any({
          description:
            'Represents the fraction of the total number of non-null rows. To turn off dictionary encoding, set this fraction to a number that is less than the number of distinct keys in a dictionary. To always use dictionary encoding, set this threshold to 1.',
        }),
      ]),
    ),
    FormatVersion: Type.Optional(
      Type.Intersect([
        OrcFormatVersionSchema,
        Type.Any({
          description:
            'The version of the file to write. The possible values are <code>V0_11</code> and <code>V0_12</code>. The default is <code>V0_12</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'OrcSerDe',
    description:
      'A serializer to use for converting data to the ORC format before storing it in Amazon S3. For more information, see <a href="https://orc.apache.org/docs/">Apache ORC</a>.',
  },
)

export type OrcSerDe = Static<typeof OrcSerDeSchema>

export const SerializerSchema = Type.Object(
  {
    ParquetSerDe: Type.Optional(
      Type.Intersect([
        ParquetSerDeSchema,
        Type.Any({
          description:
            'A serializer to use for converting data to the Parquet format before storing it in Amazon S3. For more information, see <a href="https://parquet.apache.org/documentation/latest/">Apache Parquet</a>.',
        }),
      ]),
    ),
    OrcSerDe: Type.Optional(
      Type.Intersect([
        OrcSerDeSchema,
        Type.Any({
          description:
            'A serializer to use for converting data to the ORC format before storing it in Amazon S3. For more information, see <a href="https://orc.apache.org/docs/">Apache ORC</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'Serializer',
    description:
      'The serializer that you want Kinesis Data Firehose to use to convert data to the target format before writing it to Amazon S3. Kinesis Data Firehose supports two types of serializers: the <a href="https://hive.apache.org/javadocs/r1.2.2/api/org/apache/hadoop/hive/ql/io/orc/OrcSerde.html">ORC SerDe</a> and the <a href="https://hive.apache.org/javadocs/r1.2.2/api/org/apache/hadoop/hive/ql/io/parquet/serde/ParquetHiveSerDe.html">Parquet SerDe</a>.',
  },
)

export type Serializer = Static<typeof SerializerSchema>

export const OutputFormatConfigurationSchema = Type.Object(
  {
    Serializer: Type.Optional(
      Type.Intersect([
        SerializerSchema,
        Type.Any({
          description:
            'Specifies which serializer to use. You can choose either the ORC SerDe or the Parquet SerDe. If both are non-null, the server rejects the request.',
        }),
      ]),
    ),
  },
  {
    ref: 'OutputFormatConfiguration',
    description:
      'Specifies the serializer that you want Kinesis Data Firehose to use to convert the format of your data before it writes it to Amazon S3. This parameter is required if <code>Enabled</code> is set to true.',
  },
)

export type OutputFormatConfiguration = Static<typeof OutputFormatConfigurationSchema>

export const DataFormatConversionConfigurationSchema = Type.Object(
  {
    SchemaConfiguration: Type.Optional(
      Type.Intersect([
        SchemaConfigurationSchema,
        Type.Any({
          description:
            'Specifies the Amazon Web Services Glue Data Catalog table that contains the column information. This parameter is required if <code>Enabled</code> is set to true.',
        }),
      ]),
    ),
    InputFormatConfiguration: Type.Optional(
      Type.Intersect([
        InputFormatConfigurationSchema,
        Type.Any({
          description:
            'Specifies the deserializer that you want Kinesis Data Firehose to use to convert the format of your data from JSON. This parameter is required if <code>Enabled</code> is set to true.',
        }),
      ]),
    ),
    OutputFormatConfiguration: Type.Optional(
      Type.Intersect([
        OutputFormatConfigurationSchema,
        Type.Any({
          description:
            'Specifies the serializer that you want Kinesis Data Firehose to use to convert the format of your data to the Parquet or ORC format. This parameter is required if <code>Enabled</code> is set to true.',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description:
            'Defaults to <code>true</code>. Set it to <code>false</code> if you want to disable format conversion while preserving the configuration details.',
        }),
      ]),
    ),
  },
  {
    ref: 'DataFormatConversionConfiguration',
    description:
      'Specifies that you want Kinesis Data Firehose to convert data from the JSON format to the Parquet or ORC format before writing it to Amazon S3. Kinesis Data Firehose uses the serializer and deserializer that you specify, in addition to the column information from the Amazon Web Services Glue table, to deserialize your input data from JSON and then serialize it to the Parquet or ORC format. For more information, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/record-format-conversion.html">Kinesis Data Firehose Record Format Conversion</a>.',
  },
)

export type DataFormatConversionConfiguration = Static<
  typeof DataFormatConversionConfigurationSchema
>

export const RetryDurationInSecondsSchema = Type.Integer({
  ref: 'RetryDurationInSeconds',
  minimum: 0,
  maximum: 7200,
})

export type RetryDurationInSeconds = Static<typeof RetryDurationInSecondsSchema>

export const RetryOptionsSchema = Type.Object(
  {
    DurationInSeconds: Type.Optional(
      Type.Intersect([
        RetryDurationInSecondsSchema,
        Type.Any({
          description:
            'The period of time during which Kinesis Data Firehose retries to deliver data to the specified Amazon S3 prefix.',
        }),
      ]),
    ),
  },
  {
    ref: 'RetryOptions',
    description:
      ' The retry behavior in case Kinesis Data Firehose is unable to deliver data to an Amazon S3 prefix.',
  },
)

export type RetryOptions = Static<typeof RetryOptionsSchema>

export const DynamicPartitioningConfigurationSchema = Type.Object(
  {
    RetryOptions: Type.Optional(
      Type.Intersect([
        RetryOptionsSchema,
        Type.Any({
          description:
            'The retry behavior in case Kinesis Data Firehose is unable to deliver data to an Amazon S3 prefix.',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description:
            'Specifies that the dynamic partitioning is enabled for this Kinesis Data Firehose delivery stream.',
        }),
      ]),
    ),
  },
  {
    ref: 'DynamicPartitioningConfiguration',
    description:
      'The configuration of the dynamic partitioning mechanism that creates smaller data sets from the streaming data by partitioning it based on partition keys. Currently, dynamic partitioning is only supported for Amazon S3 destinations. ',
  },
)

export type DynamicPartitioningConfiguration = Static<typeof DynamicPartitioningConfigurationSchema>

export const ExtendedS3DestinationConfigurationSchema = Type.Object(
  {
    RoleARN: Type.Intersect([
      RoleARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
      }),
    ]),
    BucketARN: Type.Intersect([
      BucketARNSchema,
      Type.Any({
        description:
          'The ARN of the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
      }),
    ]),
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({
          description:
            'The "YYYY/MM/DD/HH" time format prefix is automatically used for delivered Amazon S3 files. You can also specify a custom prefix, as described in <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
        }),
      ]),
    ),
    ErrorOutputPrefix: Type.Optional(
      Type.Intersect([
        ErrorOutputPrefixSchema,
        Type.Any({
          description:
            'A prefix that Kinesis Data Firehose evaluates and adds to failed records before writing them to S3. This prefix appears immediately following the bucket name. For information about how to specify this prefix, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
        }),
      ]),
    ),
    BufferingHints: Type.Optional(
      Type.Intersect([BufferingHintsSchema, Type.Any({ description: 'The buffering option.' })]),
    ),
    CompressionFormat: Type.Optional(
      Type.Intersect([
        CompressionFormatSchema,
        Type.Any({
          description:
            'The compression format. If no value is specified, the default is UNCOMPRESSED.',
        }),
      ]),
    ),
    EncryptionConfiguration: Type.Optional(
      Type.Intersect([
        EncryptionConfigurationSchema,
        Type.Any({
          description:
            'The encryption configuration. If no value is specified, the default is no encryption.',
        }),
      ]),
    ),
    CloudWatchLoggingOptions: Type.Optional(
      Type.Intersect([
        CloudWatchLoggingOptionsSchema,
        Type.Any({
          description: 'The Amazon CloudWatch logging options for your delivery stream.',
        }),
      ]),
    ),
    ProcessingConfiguration: Type.Optional(
      Type.Intersect([
        ProcessingConfigurationSchema,
        Type.Any({ description: 'The data processing configuration.' }),
      ]),
    ),
    S3BackupMode: Type.Optional(
      Type.Intersect([
        S3BackupModeSchema,
        Type.Any({
          description:
            "The Amazon S3 backup mode. After you create a delivery stream, you can update it to enable Amazon S3 backup if it is disabled. If backup is enabled, you can't update the delivery stream to disable it. ",
        }),
      ]),
    ),
    S3BackupConfiguration: Type.Optional(
      Type.Intersect([
        S3DestinationConfigurationSchema,
        Type.Any({ description: 'The configuration for backup in Amazon S3.' }),
      ]),
    ),
    DataFormatConversionConfiguration: Type.Optional(
      Type.Intersect([
        DataFormatConversionConfigurationSchema,
        Type.Any({
          description:
            'The serializer, deserializer, and schema for converting data from the JSON format to the Parquet or ORC format before writing it to Amazon S3.',
        }),
      ]),
    ),
    DynamicPartitioningConfiguration: Type.Optional(
      Type.Intersect([
        DynamicPartitioningConfigurationSchema,
        Type.Any({
          description:
            'The configuration of the dynamic partitioning mechanism that creates smaller data sets from the streaming data by partitioning it based on partition keys. Currently, dynamic partitioning is only supported for Amazon S3 destinations. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ExtendedS3DestinationConfiguration',
    description: 'Describes the configuration of a destination in Amazon S3.',
  },
)

export type ExtendedS3DestinationConfiguration = Static<
  typeof ExtendedS3DestinationConfigurationSchema
>

export const ClusterJDBCURLSchema = Type.String({
  ref: 'ClusterJDBCURL',
  pattern:
    'jdbc:(redshift|postgresql)://((?!-)[A-Za-z0-9-]{1,63}(?<!-)\\.)+redshift\\.([a-zA-Z0-9\\.]+):\\d{1,5}/[a-zA-Z0-9_$-]+',
  minLength: 1,
  maxLength: 512,
})

export type ClusterJDBCURL = Static<typeof ClusterJDBCURLSchema>

export const DataTableNameSchema = Type.String({
  ref: 'DataTableName',
  pattern: '.*',
  minLength: 1,
  maxLength: 512,
})

export type DataTableName = Static<typeof DataTableNameSchema>

export const DataTableColumnsSchema = Type.String({
  ref: 'DataTableColumns',
  pattern: '.*',
  minLength: 0,
  maxLength: 204800,
})

export type DataTableColumns = Static<typeof DataTableColumnsSchema>

export const CopyOptionsSchema = Type.String({
  ref: 'CopyOptions',
  pattern: '.*',
  minLength: 0,
  maxLength: 204800,
})

export type CopyOptions = Static<typeof CopyOptionsSchema>

export const CopyCommandSchema = Type.Object(
  {
    DataTableName: Type.Intersect([
      DataTableNameSchema,
      Type.Any({
        description: 'The name of the target table. The table must already exist in the database.',
      }),
    ]),
    DataTableColumns: Type.Optional(
      Type.Intersect([
        DataTableColumnsSchema,
        Type.Any({ description: 'A comma-separated list of column names.' }),
      ]),
    ),
    CopyOptions: Type.Optional(
      Type.Intersect([
        CopyOptionsSchema,
        Type.Any({
          description:
            '<p>Optional parameters to use with the Amazon Redshift <code>COPY</code> command. For more information, see the "Optional Parameters" section of <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_COPY.html">Amazon Redshift COPY command</a>. Some possible examples that would apply to Kinesis Data Firehose are as follows:</p> <p> <code>delimiter \'\\t\' lzop;</code> - fields are delimited with "\\t" (TAB character) and compressed using lzop.</p> <p> <code>delimiter \'|\'</code> - fields are delimited with "|" (this is the default delimiter).</p> <p> <code>delimiter \'|\' escape</code> - the delimiter should be escaped.</p> <p> <code>fixedwidth \'venueid:3,venuename:25,venuecity:12,venuestate:2,venueseats:6\'</code> - fields are fixed width in the source, with each width specified after every column in the table.</p> <p> <code>JSON \'s3://mybucket/jsonpaths.txt\'</code> - data is in JSON format, and the path specified is the format of the data.</p> <p>For more examples, see <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_COPY_command_examples.html">Amazon Redshift COPY command examples</a>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CopyCommand', description: 'Describes a <code>COPY</code> command for Amazon Redshift.' },
)

export type CopyCommand = Static<typeof CopyCommandSchema>

export const UsernameSchema = Type.String({
  ref: 'Username',
  pattern: '.*',
  minLength: 1,
  maxLength: 512,
})

export type Username = Static<typeof UsernameSchema>

export const PasswordSchema = Type.String({
  ref: 'Password',
  pattern: '.*',
  minLength: 6,
  maxLength: 512,
})

export type Password = Static<typeof PasswordSchema>

export const RedshiftRetryDurationInSecondsSchema = Type.Integer({
  ref: 'RedshiftRetryDurationInSeconds',
  minimum: 0,
  maximum: 7200,
})

export type RedshiftRetryDurationInSeconds = Static<typeof RedshiftRetryDurationInSecondsSchema>

export const RedshiftRetryOptionsSchema = Type.Object(
  {
    DurationInSeconds: Type.Optional(
      Type.Intersect([
        RedshiftRetryDurationInSecondsSchema,
        Type.Any({
          description:
            'The length of time during which Kinesis Data Firehose retries delivery after a failure, starting from the initial request and including the first attempt. The default value is 3600 seconds (60 minutes). Kinesis Data Firehose does not retry if the value of <code>DurationInSeconds</code> is 0 (zero) or if the first delivery attempt takes longer than the current value.',
        }),
      ]),
    ),
  },
  {
    ref: 'RedshiftRetryOptions',
    description:
      'Configures retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon Redshift.',
  },
)

export type RedshiftRetryOptions = Static<typeof RedshiftRetryOptionsSchema>

export const RedshiftS3BackupModeSchema = Type.Union(
  [Type.Literal('Disabled'), Type.Literal('Enabled')],
  { ref: 'RedshiftS3BackupMode' },
)

export type RedshiftS3BackupMode = Static<typeof RedshiftS3BackupModeSchema>

export const RedshiftDestinationConfigurationSchema = Type.Object(
  {
    RoleARN: Type.Intersect([
      RoleARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
      }),
    ]),
    ClusterJDBCURL: Type.Intersect([
      ClusterJDBCURLSchema,
      Type.Any({ description: 'The database connection string.' }),
    ]),
    CopyCommand: Type.Intersect([
      CopyCommandSchema,
      Type.Any({ description: 'The <code>COPY</code> command.' }),
    ]),
    Username: Type.Intersect([UsernameSchema, Type.Any({ description: 'The name of the user.' })]),
    Password: Type.Intersect([PasswordSchema, Type.Any({ description: 'The user password.' })]),
    RetryOptions: Type.Optional(
      Type.Intersect([
        RedshiftRetryOptionsSchema,
        Type.Any({
          description:
            'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon Redshift. Default value is 3600 (60 minutes).',
        }),
      ]),
    ),
    S3Configuration: Type.Intersect([
      S3DestinationConfigurationSchema,
      Type.Any({
        description:
          "<p>The configuration for the intermediate Amazon S3 location from which Amazon Redshift obtains data. Restrictions are described in the topic for <a>CreateDeliveryStream</a>.</p> <p>The compression formats <code>SNAPPY</code> or <code>ZIP</code> cannot be specified in <code>RedshiftDestinationConfiguration.S3Configuration</code> because the Amazon Redshift <code>COPY</code> operation that reads from the S3 bucket doesn't support these compression formats.</p>",
      }),
    ]),
    ProcessingConfiguration: Type.Optional(
      Type.Intersect([
        ProcessingConfigurationSchema,
        Type.Any({ description: 'The data processing configuration.' }),
      ]),
    ),
    S3BackupMode: Type.Optional(
      Type.Intersect([
        RedshiftS3BackupModeSchema,
        Type.Any({
          description:
            "The Amazon S3 backup mode. After you create a delivery stream, you can update it to enable Amazon S3 backup if it is disabled. If backup is enabled, you can't update the delivery stream to disable it. ",
        }),
      ]),
    ),
    S3BackupConfiguration: Type.Optional(
      Type.Intersect([
        S3DestinationConfigurationSchema,
        Type.Any({ description: 'The configuration for backup in Amazon S3.' }),
      ]),
    ),
    CloudWatchLoggingOptions: Type.Optional(
      Type.Intersect([
        CloudWatchLoggingOptionsSchema,
        Type.Any({ description: 'The CloudWatch logging options for your delivery stream.' }),
      ]),
    ),
  },
  {
    ref: 'RedshiftDestinationConfiguration',
    description: 'Describes the configuration of a destination in Amazon Redshift.',
  },
)

export type RedshiftDestinationConfiguration = Static<typeof RedshiftDestinationConfigurationSchema>

export const ElasticsearchDomainARNSchema = Type.String({
  ref: 'ElasticsearchDomainARN',
  pattern: 'arn:.*',
  minLength: 1,
  maxLength: 512,
})

export type ElasticsearchDomainARN = Static<typeof ElasticsearchDomainARNSchema>

export const ElasticsearchClusterEndpointSchema = Type.String({
  ref: 'ElasticsearchClusterEndpoint',
  pattern: 'https:.*',
  minLength: 1,
  maxLength: 512,
})

export type ElasticsearchClusterEndpoint = Static<typeof ElasticsearchClusterEndpointSchema>

export const ElasticsearchIndexNameSchema = Type.String({
  ref: 'ElasticsearchIndexName',
  pattern: '.*',
  minLength: 1,
  maxLength: 80,
})

export type ElasticsearchIndexName = Static<typeof ElasticsearchIndexNameSchema>

export const ElasticsearchTypeNameSchema = Type.String({
  ref: 'ElasticsearchTypeName',
  pattern: '.*',
  minLength: 0,
  maxLength: 100,
})

export type ElasticsearchTypeName = Static<typeof ElasticsearchTypeNameSchema>

export const ElasticsearchIndexRotationPeriodSchema = Type.Union(
  [
    Type.Literal('NoRotation'),
    Type.Literal('OneHour'),
    Type.Literal('OneDay'),
    Type.Literal('OneWeek'),
    Type.Literal('OneMonth'),
  ],
  { ref: 'ElasticsearchIndexRotationPeriod' },
)

export type ElasticsearchIndexRotationPeriod = Static<typeof ElasticsearchIndexRotationPeriodSchema>

export const ElasticsearchBufferingIntervalInSecondsSchema = Type.Integer({
  ref: 'ElasticsearchBufferingIntervalInSeconds',
  minimum: 60,
  maximum: 900,
})

export type ElasticsearchBufferingIntervalInSeconds = Static<
  typeof ElasticsearchBufferingIntervalInSecondsSchema
>

export const ElasticsearchBufferingSizeInMBsSchema = Type.Integer({
  ref: 'ElasticsearchBufferingSizeInMBs',
  minimum: 1,
  maximum: 100,
})

export type ElasticsearchBufferingSizeInMBs = Static<typeof ElasticsearchBufferingSizeInMBsSchema>

export const ElasticsearchBufferingHintsSchema = Type.Object(
  {
    IntervalInSeconds: Type.Optional(
      Type.Intersect([
        ElasticsearchBufferingIntervalInSecondsSchema,
        Type.Any({
          description:
            'Buffer incoming data for the specified period of time, in seconds, before delivering it to the destination. The default value is 300 (5 minutes).',
        }),
      ]),
    ),
    SizeInMBs: Type.Optional(
      Type.Intersect([
        ElasticsearchBufferingSizeInMBsSchema,
        Type.Any({
          description:
            '<p>Buffer incoming data to the specified size, in MBs, before delivering it to the destination. The default value is 5.</p> <p>We recommend setting this parameter to a value greater than the amount of data you typically ingest into the delivery stream in 10 seconds. For example, if you typically ingest data at 1 MB/sec, the value should be 10 MB or higher.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ElasticsearchBufferingHints',
    description:
      'Describes the buffering to perform before delivering data to the Amazon ES destination.',
  },
)

export type ElasticsearchBufferingHints = Static<typeof ElasticsearchBufferingHintsSchema>

export const ElasticsearchRetryDurationInSecondsSchema = Type.Integer({
  ref: 'ElasticsearchRetryDurationInSeconds',
  minimum: 0,
  maximum: 7200,
})

export type ElasticsearchRetryDurationInSeconds = Static<
  typeof ElasticsearchRetryDurationInSecondsSchema
>

export const ElasticsearchRetryOptionsSchema = Type.Object(
  {
    DurationInSeconds: Type.Optional(
      Type.Intersect([
        ElasticsearchRetryDurationInSecondsSchema,
        Type.Any({
          description:
            'After an initial failure to deliver to Amazon ES, the total amount of time during which Kinesis Data Firehose retries delivery (including the first attempt). After this time has elapsed, the failed documents are written to Amazon S3. Default value is 300 seconds (5 minutes). A value of 0 (zero) results in no retries.',
        }),
      ]),
    ),
  },
  {
    ref: 'ElasticsearchRetryOptions',
    description:
      'Configures retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon ES.',
  },
)

export type ElasticsearchRetryOptions = Static<typeof ElasticsearchRetryOptionsSchema>

export const ElasticsearchS3BackupModeSchema = Type.Union(
  [Type.Literal('FailedDocumentsOnly'), Type.Literal('AllDocuments')],
  { ref: 'ElasticsearchS3BackupMode' },
)

export type ElasticsearchS3BackupMode = Static<typeof ElasticsearchS3BackupModeSchema>

export const SubnetIdListSchema = Type.Array(NonEmptyStringWithoutWhitespaceSchema, {
  ref: 'SubnetIdList',
  minItems: 1,
  maxItems: 16,
})

export type SubnetIdList = Static<typeof SubnetIdListSchema>

export const SecurityGroupIdListSchema = Type.Array(NonEmptyStringWithoutWhitespaceSchema, {
  ref: 'SecurityGroupIdList',
  minItems: 1,
  maxItems: 5,
})

export type SecurityGroupIdList = Static<typeof SecurityGroupIdListSchema>

export const VpcConfigurationSchema = Type.Object(
  {
    SubnetIds: Type.Intersect([
      SubnetIdListSchema,
      Type.Any({
        description:
          '<p>The IDs of the subnets that you want Kinesis Data Firehose to use to create ENIs in the VPC of the Amazon ES destination. Make sure that the routing tables and inbound and outbound rules allow traffic to flow from the subnets whose IDs are specified here to the subnets that have the destination Amazon ES endpoints. Kinesis Data Firehose creates at least one ENI in each of the subnets that are specified here. Do not delete or modify these ENIs.</p> <p>The number of ENIs that Kinesis Data Firehose creates in the subnets specified here scales up and down automatically based on throughput. To enable Kinesis Data Firehose to scale up the number of ENIs to match throughput, ensure that you have sufficient quota. To help you calculate the quota you need, assume that Kinesis Data Firehose can create up to three ENIs for this delivery stream for each of the subnets specified here. For more information about ENI quota, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html#vpc-limits-enis">Network Interfaces </a> in the Amazon VPC Quotas topic.</p>',
      }),
    ]),
    RoleARN: Type.Intersect([
      RoleARNSchema,
      Type.Any({
        description:
          "<p>The ARN of the IAM role that you want the delivery stream to use to create endpoints in the destination VPC. You can use your existing Kinesis Data Firehose delivery role or you can specify a new role. In either case, make sure that the role trusts the Kinesis Data Firehose service principal and that it grants the following permissions:</p> <ul> <li> <p> <code>ec2:DescribeVpcs</code> </p> </li> <li> <p> <code>ec2:DescribeVpcAttribute</code> </p> </li> <li> <p> <code>ec2:DescribeSubnets</code> </p> </li> <li> <p> <code>ec2:DescribeSecurityGroups</code> </p> </li> <li> <p> <code>ec2:DescribeNetworkInterfaces</code> </p> </li> <li> <p> <code>ec2:CreateNetworkInterface</code> </p> </li> <li> <p> <code>ec2:CreateNetworkInterfacePermission</code> </p> </li> <li> <p> <code>ec2:DeleteNetworkInterface</code> </p> </li> </ul> <p>If you revoke these permissions after you create the delivery stream, Kinesis Data Firehose can't scale out by creating more ENIs when necessary. You might therefore see a degradation in performance.</p>",
      }),
    ]),
    SecurityGroupIds: Type.Intersect([
      SecurityGroupIdListSchema,
      Type.Any({
        description:
          'The IDs of the security groups that you want Kinesis Data Firehose to use when it creates ENIs in the VPC of the Amazon ES destination. You can use the same security group that the Amazon ES domain uses or different ones. If you specify different security groups here, ensure that they allow outbound HTTPS traffic to the Amazon ES domain\'s security group. Also ensure that the Amazon ES domain\'s security group allows HTTPS traffic from the security groups specified here. If you use the same security group for both your delivery stream and the Amazon ES domain, make sure the security group inbound rule allows HTTPS traffic. For more information about security group rules, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_SecurityGroups.html#SecurityGroupRules">Security group rules</a> in the Amazon VPC documentation.',
      }),
    ]),
  },
  { ref: 'VpcConfiguration', description: 'The details of the VPC of the Amazon ES destination.' },
)

export type VpcConfiguration = Static<typeof VpcConfigurationSchema>

export const ElasticsearchDestinationConfigurationSchema = Type.Object(
  {
    RoleARN: Type.Intersect([
      RoleARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM role to be assumed by Kinesis Data Firehose for calling the Amazon ES Configuration API and for indexing documents. For more information, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/controlling-access.html#using-iam-s3">Grant Kinesis Data Firehose Access to an Amazon S3 Destination</a> and <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
      }),
    ]),
    DomainARN: Type.Optional(
      Type.Intersect([
        ElasticsearchDomainARNSchema,
        Type.Any({
          description:
            '<p>The ARN of the Amazon ES domain. The IAM role must have permissions for <code>DescribeDomain</code>, <code>DescribeDomains</code>, and <code>DescribeDomainConfig</code> after assuming the role specified in <b>RoleARN</b>. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.</p> <p>Specify either <code>ClusterEndpoint</code> or <code>DomainARN</code>.</p>',
        }),
      ]),
    ),
    ClusterEndpoint: Type.Optional(
      Type.Intersect([
        ElasticsearchClusterEndpointSchema,
        Type.Any({
          description:
            'The endpoint to use when communicating with the cluster. Specify either this <code>ClusterEndpoint</code> or the <code>DomainARN</code> field.',
        }),
      ]),
    ),
    IndexName: Type.Intersect([
      ElasticsearchIndexNameSchema,
      Type.Any({ description: 'The Elasticsearch index name.' }),
    ]),
    TypeName: Type.Optional(
      Type.Intersect([
        ElasticsearchTypeNameSchema,
        Type.Any({
          description:
            "<p>The Elasticsearch type name. For Elasticsearch 6.x, there can be only one type per index. If you try to specify a new type for an existing index that already has another type, Kinesis Data Firehose returns an error during run time.</p> <p>For Elasticsearch 7.x, don't specify a <code>TypeName</code>.</p>",
        }),
      ]),
    ),
    IndexRotationPeriod: Type.Optional(
      Type.Intersect([
        ElasticsearchIndexRotationPeriodSchema,
        Type.Any({
          description:
            'The Elasticsearch index rotation period. Index rotation appends a timestamp to the <code>IndexName</code> to facilitate the expiration of old data. For more information, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/basic-deliver.html#es-index-rotation">Index Rotation for the Amazon ES Destination</a>. The default value is <code>OneDay</code>.',
        }),
      ]),
    ),
    BufferingHints: Type.Optional(
      Type.Intersect([
        ElasticsearchBufferingHintsSchema,
        Type.Any({
          description:
            'The buffering options. If no value is specified, the default values for <code>ElasticsearchBufferingHints</code> are used.',
        }),
      ]),
    ),
    RetryOptions: Type.Optional(
      Type.Intersect([
        ElasticsearchRetryOptionsSchema,
        Type.Any({
          description:
            'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon ES. The default value is 300 (5 minutes).',
        }),
      ]),
    ),
    S3BackupMode: Type.Optional(
      Type.Intersect([
        ElasticsearchS3BackupModeSchema,
        Type.Any({
          description:
            '<p>Defines how documents should be delivered to Amazon S3. When it is set to <code>FailedDocumentsOnly</code>, Kinesis Data Firehose writes any documents that could not be indexed to the configured Amazon S3 destination, with <code>AmazonOpenSearchService-failed/</code> appended to the key prefix. When set to <code>AllDocuments</code>, Kinesis Data Firehose delivers all incoming records to Amazon S3, and also writes failed documents with <code>AmazonOpenSearchService-failed/</code> appended to the prefix. For more information, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/basic-deliver.html#es-s3-backup">Amazon S3 Backup for the Amazon ES Destination</a>. Default value is <code>FailedDocumentsOnly</code>.</p> <p>You can\'t change this backup mode after you create the delivery stream. </p>',
        }),
      ]),
    ),
    S3Configuration: Type.Intersect([
      S3DestinationConfigurationSchema,
      Type.Any({ description: 'The configuration for the backup Amazon S3 location.' }),
    ]),
    ProcessingConfiguration: Type.Optional(
      Type.Intersect([
        ProcessingConfigurationSchema,
        Type.Any({ description: 'The data processing configuration.' }),
      ]),
    ),
    CloudWatchLoggingOptions: Type.Optional(
      Type.Intersect([
        CloudWatchLoggingOptionsSchema,
        Type.Any({
          description: 'The Amazon CloudWatch logging options for your delivery stream.',
        }),
      ]),
    ),
    VpcConfiguration: Type.Optional(
      Type.Intersect([
        VpcConfigurationSchema,
        Type.Any({ description: 'The details of the VPC of the Amazon ES destination.' }),
      ]),
    ),
  },
  {
    ref: 'ElasticsearchDestinationConfiguration',
    description: 'Describes the configuration of a destination in Amazon ES.',
  },
)

export type ElasticsearchDestinationConfiguration = Static<
  typeof ElasticsearchDestinationConfigurationSchema
>

export const AmazonopensearchserviceDomainARNSchema = Type.String({
  ref: 'AmazonopensearchserviceDomainARN',
  pattern: 'arn:.*',
  minLength: 1,
  maxLength: 512,
})

export type AmazonopensearchserviceDomainARN = Static<typeof AmazonopensearchserviceDomainARNSchema>

export const AmazonopensearchserviceClusterEndpointSchema = Type.String({
  ref: 'AmazonopensearchserviceClusterEndpoint',
  pattern: 'https:.*',
  minLength: 1,
  maxLength: 512,
})

export type AmazonopensearchserviceClusterEndpoint = Static<
  typeof AmazonopensearchserviceClusterEndpointSchema
>

export const AmazonopensearchserviceIndexNameSchema = Type.String({
  ref: 'AmazonopensearchserviceIndexName',
  pattern: '.*',
  minLength: 1,
  maxLength: 80,
})

export type AmazonopensearchserviceIndexName = Static<typeof AmazonopensearchserviceIndexNameSchema>

export const AmazonopensearchserviceTypeNameSchema = Type.String({
  ref: 'AmazonopensearchserviceTypeName',
  pattern: '.*',
  minLength: 0,
  maxLength: 100,
})

export type AmazonopensearchserviceTypeName = Static<typeof AmazonopensearchserviceTypeNameSchema>

export const AmazonopensearchserviceIndexRotationPeriodSchema = Type.Union(
  [
    Type.Literal('NoRotation'),
    Type.Literal('OneHour'),
    Type.Literal('OneDay'),
    Type.Literal('OneWeek'),
    Type.Literal('OneMonth'),
  ],
  { ref: 'AmazonopensearchserviceIndexRotationPeriod' },
)

export type AmazonopensearchserviceIndexRotationPeriod = Static<
  typeof AmazonopensearchserviceIndexRotationPeriodSchema
>

export const AmazonopensearchserviceBufferingIntervalInSecondsSchema = Type.Integer({
  ref: 'AmazonopensearchserviceBufferingIntervalInSeconds',
  minimum: 60,
  maximum: 900,
})

export type AmazonopensearchserviceBufferingIntervalInSeconds = Static<
  typeof AmazonopensearchserviceBufferingIntervalInSecondsSchema
>

export const AmazonopensearchserviceBufferingSizeInMBsSchema = Type.Integer({
  ref: 'AmazonopensearchserviceBufferingSizeInMBs',
  minimum: 1,
  maximum: 100,
})

export type AmazonopensearchserviceBufferingSizeInMBs = Static<
  typeof AmazonopensearchserviceBufferingSizeInMBsSchema
>

export const AmazonopensearchserviceBufferingHintsSchema = Type.Object(
  {
    IntervalInSeconds: Type.Optional(
      Type.Intersect([
        AmazonopensearchserviceBufferingIntervalInSecondsSchema,
        Type.Any({
          description:
            'Buffer incoming data for the specified period of time, in seconds, before delivering it to the destination. The default value is 300 (5 minutes). ',
        }),
      ]),
    ),
    SizeInMBs: Type.Optional(
      Type.Intersect([
        AmazonopensearchserviceBufferingSizeInMBsSchema,
        Type.Any({
          description:
            '<p>Buffer incoming data to the specified size, in MBs, before delivering it to the destination. The default value is 5.</p> <p>We recommend setting this parameter to a value greater than the amount of data you typically ingest into the delivery stream in 10 seconds. For example, if you typically ingest data at 1 MB/sec, the value should be 10 MB or higher. </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'AmazonopensearchserviceBufferingHints',
    description:
      'Describes the buffering to perform before delivering data to the Amazon OpenSearch Service destination. ',
  },
)

export type AmazonopensearchserviceBufferingHints = Static<
  typeof AmazonopensearchserviceBufferingHintsSchema
>

export const AmazonopensearchserviceRetryDurationInSecondsSchema = Type.Integer({
  ref: 'AmazonopensearchserviceRetryDurationInSeconds',
  minimum: 0,
  maximum: 7200,
})

export type AmazonopensearchserviceRetryDurationInSeconds = Static<
  typeof AmazonopensearchserviceRetryDurationInSecondsSchema
>

export const AmazonopensearchserviceRetryOptionsSchema = Type.Object(
  {
    DurationInSeconds: Type.Optional(
      Type.Intersect([
        AmazonopensearchserviceRetryDurationInSecondsSchema,
        Type.Any({
          description:
            'After an initial failure to deliver to Amazon OpenSearch Service, the total amount of time during which Kinesis Data Firehose retries delivery (including the first attempt). After this time has elapsed, the failed documents are written to Amazon S3. Default value is 300 seconds (5 minutes). A value of 0 (zero) results in no retries. ',
        }),
      ]),
    ),
  },
  {
    ref: 'AmazonopensearchserviceRetryOptions',
    description:
      'Configures retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon OpenSearch Service. ',
  },
)

export type AmazonopensearchserviceRetryOptions = Static<
  typeof AmazonopensearchserviceRetryOptionsSchema
>

export const AmazonopensearchserviceS3BackupModeSchema = Type.Union(
  [Type.Literal('FailedDocumentsOnly'), Type.Literal('AllDocuments')],
  { ref: 'AmazonopensearchserviceS3BackupMode' },
)

export type AmazonopensearchserviceS3BackupMode = Static<
  typeof AmazonopensearchserviceS3BackupModeSchema
>

export const AmazonopensearchserviceDestinationConfigurationSchema = Type.Object(
  {
    RoleARN: Type.Intersect([
      RoleARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM role to be assumed by Kinesis Data Firehose for calling the Amazon OpenSearch Service Configuration API and for indexing documents.',
      }),
    ]),
    DomainARN: Type.Optional(
      Type.Intersect([
        AmazonopensearchserviceDomainARNSchema,
        Type.Any({
          description:
            'The ARN of the Amazon OpenSearch Service domain. The IAM role must have permissions for DescribeElasticsearchDomain, DescribeElasticsearchDomains, and DescribeElasticsearchDomainConfig after assuming the role specified in RoleARN. ',
        }),
      ]),
    ),
    ClusterEndpoint: Type.Optional(
      Type.Intersect([
        AmazonopensearchserviceClusterEndpointSchema,
        Type.Any({
          description:
            'The endpoint to use when communicating with the cluster. Specify either this ClusterEndpoint or the DomainARN field. ',
        }),
      ]),
    ),
    IndexName: Type.Intersect([
      AmazonopensearchserviceIndexNameSchema,
      Type.Any({ description: 'The ElasticsearAmazon OpenSearch Service index name.' }),
    ]),
    TypeName: Type.Optional(
      Type.Intersect([
        AmazonopensearchserviceTypeNameSchema,
        Type.Any({
          description:
            'The Amazon OpenSearch Service type name. For Elasticsearch 6.x, there can be only one type per index. If you try to specify a new type for an existing index that already has another type, Kinesis Data Firehose returns an error during run time. ',
        }),
      ]),
    ),
    IndexRotationPeriod: Type.Optional(
      Type.Intersect([
        AmazonopensearchserviceIndexRotationPeriodSchema,
        Type.Any({
          description:
            'The Amazon OpenSearch Service index rotation period. Index rotation appends a timestamp to the IndexName to facilitate the expiration of old data.',
        }),
      ]),
    ),
    BufferingHints: Type.Optional(
      Type.Intersect([
        AmazonopensearchserviceBufferingHintsSchema,
        Type.Any({
          description:
            'The buffering options. If no value is specified, the default values for AmazonopensearchserviceBufferingHints are used. ',
        }),
      ]),
    ),
    RetryOptions: Type.Optional(
      Type.Intersect([
        AmazonopensearchserviceRetryOptionsSchema,
        Type.Any({
          description:
            'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon OpenSearch Service. The default value is 300 (5 minutes). ',
        }),
      ]),
    ),
    S3BackupMode: Type.Optional(
      Type.Intersect([
        AmazonopensearchserviceS3BackupModeSchema,
        Type.Any({
          description:
            'Defines how documents should be delivered to Amazon S3. When it is set to FailedDocumentsOnly, Kinesis Data Firehose writes any documents that could not be indexed to the configured Amazon S3 destination, with AmazonOpenSearchService-failed/ appended to the key prefix. When set to AllDocuments, Kinesis Data Firehose delivers all incoming records to Amazon S3, and also writes failed documents with AmazonOpenSearchService-failed/ appended to the prefix. ',
        }),
      ]),
    ),
    S3Configuration: S3DestinationConfigurationSchema,
    ProcessingConfiguration: Type.Optional(ProcessingConfigurationSchema),
    CloudWatchLoggingOptions: Type.Optional(CloudWatchLoggingOptionsSchema),
    VpcConfiguration: Type.Optional(VpcConfigurationSchema),
  },
  {
    ref: 'AmazonopensearchserviceDestinationConfiguration',
    description: 'Describes the configuration of a destination in Amazon OpenSearch Service',
  },
)

export type AmazonopensearchserviceDestinationConfiguration = Static<
  typeof AmazonopensearchserviceDestinationConfigurationSchema
>

export const HECEndpointSchema = Type.String({
  ref: 'HECEndpoint',
  pattern: '.*',
  minLength: 0,
  maxLength: 2048,
})

export type HECEndpoint = Static<typeof HECEndpointSchema>

export const HECEndpointTypeSchema = Type.Union([Type.Literal('Raw'), Type.Literal('Event')], {
  ref: 'HECEndpointType',
})

export type HECEndpointType = Static<typeof HECEndpointTypeSchema>

export const HECTokenSchema = Type.String({
  ref: 'HECToken',
  pattern: '.*',
  minLength: 0,
  maxLength: 2048,
})

export type HECToken = Static<typeof HECTokenSchema>

export const HECAcknowledgmentTimeoutInSecondsSchema = Type.Integer({
  ref: 'HECAcknowledgmentTimeoutInSeconds',
  minimum: 180,
  maximum: 600,
})

export type HECAcknowledgmentTimeoutInSeconds = Static<
  typeof HECAcknowledgmentTimeoutInSecondsSchema
>

export const SplunkRetryDurationInSecondsSchema = Type.Integer({
  ref: 'SplunkRetryDurationInSeconds',
  minimum: 0,
  maximum: 7200,
})

export type SplunkRetryDurationInSeconds = Static<typeof SplunkRetryDurationInSecondsSchema>

export const SplunkRetryOptionsSchema = Type.Object(
  {
    DurationInSeconds: Type.Optional(
      Type.Intersect([
        SplunkRetryDurationInSecondsSchema,
        Type.Any({
          description:
            "The total amount of time that Kinesis Data Firehose spends on retries. This duration starts after the initial attempt to send data to Splunk fails. It doesn't include the periods during which Kinesis Data Firehose waits for acknowledgment from Splunk after each attempt.",
        }),
      ]),
    ),
  },
  {
    ref: 'SplunkRetryOptions',
    description:
      "Configures retry behavior in case Kinesis Data Firehose is unable to deliver documents to Splunk, or if it doesn't receive an acknowledgment from Splunk.",
  },
)

export type SplunkRetryOptions = Static<typeof SplunkRetryOptionsSchema>

export const SplunkS3BackupModeSchema = Type.Union(
  [Type.Literal('FailedEventsOnly'), Type.Literal('AllEvents')],
  { ref: 'SplunkS3BackupMode' },
)

export type SplunkS3BackupMode = Static<typeof SplunkS3BackupModeSchema>

export const SplunkDestinationConfigurationSchema = Type.Object(
  {
    HECEndpoint: Type.Intersect([
      HECEndpointSchema,
      Type.Any({
        description:
          'The HTTP Event Collector (HEC) endpoint to which Kinesis Data Firehose sends your data.',
      }),
    ]),
    HECEndpointType: Type.Intersect([
      HECEndpointTypeSchema,
      Type.Any({ description: 'This type can be either "Raw" or "Event."' }),
    ]),
    HECToken: Type.Intersect([
      HECTokenSchema,
      Type.Any({
        description:
          'This is a GUID that you obtain from your Splunk cluster when you create a new HEC endpoint.',
      }),
    ]),
    HECAcknowledgmentTimeoutInSeconds: Type.Optional(
      Type.Intersect([
        HECAcknowledgmentTimeoutInSecondsSchema,
        Type.Any({
          description:
            'The amount of time that Kinesis Data Firehose waits to receive an acknowledgment from Splunk after it sends it data. At the end of the timeout period, Kinesis Data Firehose either tries to send the data again or considers it an error, based on your retry settings.',
        }),
      ]),
    ),
    RetryOptions: Type.Optional(
      Type.Intersect([
        SplunkRetryOptionsSchema,
        Type.Any({
          description:
            "The retry behavior in case Kinesis Data Firehose is unable to deliver data to Splunk, or if it doesn't receive an acknowledgment of receipt from Splunk.",
        }),
      ]),
    ),
    S3BackupMode: Type.Optional(
      Type.Intersect([
        SplunkS3BackupModeSchema,
        Type.Any({
          description:
            "<p>Defines how documents should be delivered to Amazon S3. When set to <code>FailedEventsOnly</code>, Kinesis Data Firehose writes any data that could not be indexed to the configured Amazon S3 destination. When set to <code>AllEvents</code>, Kinesis Data Firehose delivers all incoming records to Amazon S3, and also writes failed documents to Amazon S3. The default value is <code>FailedEventsOnly</code>.</p> <p>You can update this backup mode from <code>FailedEventsOnly</code> to <code>AllEvents</code>. You can't update it from <code>AllEvents</code> to <code>FailedEventsOnly</code>.</p>",
        }),
      ]),
    ),
    S3Configuration: Type.Intersect([
      S3DestinationConfigurationSchema,
      Type.Any({ description: 'The configuration for the backup Amazon S3 location.' }),
    ]),
    ProcessingConfiguration: Type.Optional(
      Type.Intersect([
        ProcessingConfigurationSchema,
        Type.Any({ description: 'The data processing configuration.' }),
      ]),
    ),
    CloudWatchLoggingOptions: Type.Optional(
      Type.Intersect([
        CloudWatchLoggingOptionsSchema,
        Type.Any({
          description: 'The Amazon CloudWatch logging options for your delivery stream.',
        }),
      ]),
    ),
  },
  {
    ref: 'SplunkDestinationConfiguration',
    description: 'Describes the configuration of a destination in Splunk.',
  },
)

export type SplunkDestinationConfiguration = Static<typeof SplunkDestinationConfigurationSchema>

export const HttpEndpointUrlSchema = Type.String({
  ref: 'HttpEndpointUrl',
  pattern: 'https://.*',
  minLength: 1,
  maxLength: 1000,
})

export type HttpEndpointUrl = Static<typeof HttpEndpointUrlSchema>

export const HttpEndpointNameSchema = Type.String({
  ref: 'HttpEndpointName',
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 256,
})

export type HttpEndpointName = Static<typeof HttpEndpointNameSchema>

export const HttpEndpointAccessKeySchema = Type.String({
  ref: 'HttpEndpointAccessKey',
  pattern: '.*',
  minLength: 0,
  maxLength: 4096,
})

export type HttpEndpointAccessKey = Static<typeof HttpEndpointAccessKeySchema>

export const HttpEndpointConfigurationSchema = Type.Object(
  {
    Url: Type.Intersect([
      HttpEndpointUrlSchema,
      Type.Any({
        description:
          '<p>The URL of the HTTP endpoint selected as the destination.</p> <important> <p>If you choose an HTTP endpoint as your destination, review and follow the instructions in the <a href="https://docs.aws.amazon.com/firehose/latest/dev/httpdeliveryrequestresponse.html">Appendix - HTTP Endpoint Delivery Request and Response Specifications</a>.</p> </important>',
      }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        HttpEndpointNameSchema,
        Type.Any({ description: 'The name of the HTTP endpoint selected as the destination.' }),
      ]),
    ),
    AccessKey: Type.Optional(
      Type.Intersect([
        HttpEndpointAccessKeySchema,
        Type.Any({
          description:
            'The access key required for Kinesis Firehose to authenticate with the HTTP endpoint selected as the destination.',
        }),
      ]),
    ),
  },
  {
    ref: 'HttpEndpointConfiguration',
    description:
      'Describes the configuration of the HTTP endpoint to which Kinesis Firehose delivers data.',
  },
)

export type HttpEndpointConfiguration = Static<typeof HttpEndpointConfigurationSchema>

export const HttpEndpointBufferingSizeInMBsSchema = Type.Integer({
  ref: 'HttpEndpointBufferingSizeInMBs',
  minimum: 1,
  maximum: 64,
})

export type HttpEndpointBufferingSizeInMBs = Static<typeof HttpEndpointBufferingSizeInMBsSchema>

export const HttpEndpointBufferingIntervalInSecondsSchema = Type.Integer({
  ref: 'HttpEndpointBufferingIntervalInSeconds',
  minimum: 60,
  maximum: 900,
})

export type HttpEndpointBufferingIntervalInSeconds = Static<
  typeof HttpEndpointBufferingIntervalInSecondsSchema
>

export const HttpEndpointBufferingHintsSchema = Type.Object(
  {
    SizeInMBs: Type.Optional(
      Type.Intersect([
        HttpEndpointBufferingSizeInMBsSchema,
        Type.Any({
          description:
            '<p>Buffer incoming data to the specified size, in MBs, before delivering it to the destination. The default value is 5. </p> <p>We recommend setting this parameter to a value greater than the amount of data you typically ingest into the delivery stream in 10 seconds. For example, if you typically ingest data at 1 MB/sec, the value should be 10 MB or higher. </p>',
        }),
      ]),
    ),
    IntervalInSeconds: Type.Optional(
      Type.Intersect([
        HttpEndpointBufferingIntervalInSecondsSchema,
        Type.Any({
          description:
            'Buffer incoming data for the specified period of time, in seconds, before delivering it to the destination. The default value is 300 (5 minutes). ',
        }),
      ]),
    ),
  },
  {
    ref: 'HttpEndpointBufferingHints',
    description:
      'Describes the buffering options that can be applied before data is delivered to the HTTP endpoint destination. Kinesis Data Firehose treats these options as hints, and it might choose to use more optimal values. The <code>SizeInMBs</code> and <code>IntervalInSeconds</code> parameters are optional. However, if specify a value for one of them, you must also provide a value for the other. ',
  },
)

export type HttpEndpointBufferingHints = Static<typeof HttpEndpointBufferingHintsSchema>

export const ContentEncodingSchema = Type.Union([Type.Literal('NONE'), Type.Literal('GZIP')], {
  ref: 'ContentEncoding',
})

export type ContentEncoding = Static<typeof ContentEncodingSchema>

export const HttpEndpointAttributeNameSchema = Type.String({
  ref: 'HttpEndpointAttributeName',
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 256,
})

export type HttpEndpointAttributeName = Static<typeof HttpEndpointAttributeNameSchema>

export const HttpEndpointAttributeValueSchema = Type.String({
  ref: 'HttpEndpointAttributeValue',
  pattern: '.*',
  minLength: 0,
  maxLength: 1024,
})

export type HttpEndpointAttributeValue = Static<typeof HttpEndpointAttributeValueSchema>

export const HttpEndpointCommonAttributeSchema = Type.Object(
  {
    AttributeName: Type.Intersect([
      HttpEndpointAttributeNameSchema,
      Type.Any({ description: 'The name of the HTTP endpoint common attribute.' }),
    ]),
    AttributeValue: Type.Intersect([
      HttpEndpointAttributeValueSchema,
      Type.Any({ description: 'The value of the HTTP endpoint common attribute.' }),
    ]),
  },
  {
    ref: 'HttpEndpointCommonAttribute',
    description:
      "Describes the metadata that's delivered to the specified HTTP endpoint destination.",
  },
)

export type HttpEndpointCommonAttribute = Static<typeof HttpEndpointCommonAttributeSchema>

export const HttpEndpointCommonAttributesListSchema = Type.Array(
  HttpEndpointCommonAttributeSchema,
  { ref: 'HttpEndpointCommonAttributesList', minItems: 0, maxItems: 50 },
)

export type HttpEndpointCommonAttributesList = Static<typeof HttpEndpointCommonAttributesListSchema>

export const HttpEndpointRequestConfigurationSchema = Type.Object(
  {
    ContentEncoding: Type.Optional(
      Type.Intersect([
        ContentEncodingSchema,
        Type.Any({
          description:
            'Kinesis Data Firehose uses the content encoding to compress the body of a request before sending the request to the destination. For more information, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Encoding">Content-Encoding</a> in MDN Web Docs, the official Mozilla documentation.',
        }),
      ]),
    ),
    CommonAttributes: Type.Optional(
      Type.Intersect([
        HttpEndpointCommonAttributesListSchema,
        Type.Any({ description: 'Describes the metadata sent to the HTTP endpoint destination.' }),
      ]),
    ),
  },
  {
    ref: 'HttpEndpointRequestConfiguration',
    description: 'The configuration of the HTTP endpoint request.',
  },
)

export type HttpEndpointRequestConfiguration = Static<typeof HttpEndpointRequestConfigurationSchema>

export const HttpEndpointRetryDurationInSecondsSchema = Type.Integer({
  ref: 'HttpEndpointRetryDurationInSeconds',
  minimum: 0,
  maximum: 7200,
})

export type HttpEndpointRetryDurationInSeconds = Static<
  typeof HttpEndpointRetryDurationInSecondsSchema
>

export const HttpEndpointRetryOptionsSchema = Type.Object(
  {
    DurationInSeconds: Type.Optional(
      Type.Intersect([
        HttpEndpointRetryDurationInSecondsSchema,
        Type.Any({
          description:
            "The total amount of time that Kinesis Data Firehose spends on retries. This duration starts after the initial attempt to send data to the custom destination via HTTPS endpoint fails. It doesn't include the periods during which Kinesis Data Firehose waits for acknowledgment from the specified destination after each attempt. ",
        }),
      ]),
    ),
  },
  {
    ref: 'HttpEndpointRetryOptions',
    description:
      "Describes the retry behavior in case Kinesis Data Firehose is unable to deliver data to the specified HTTP endpoint destination, or if it doesn't receive a valid acknowledgment of receipt from the specified HTTP endpoint destination.",
  },
)

export type HttpEndpointRetryOptions = Static<typeof HttpEndpointRetryOptionsSchema>

export const HttpEndpointS3BackupModeSchema = Type.Union(
  [Type.Literal('FailedDataOnly'), Type.Literal('AllData')],
  { ref: 'HttpEndpointS3BackupMode' },
)

export type HttpEndpointS3BackupMode = Static<typeof HttpEndpointS3BackupModeSchema>

export const HttpEndpointDestinationConfigurationSchema = Type.Object(
  {
    EndpointConfiguration: Type.Intersect([
      HttpEndpointConfigurationSchema,
      Type.Any({
        description: 'The configuration of the HTTP endpoint selected as the destination.',
      }),
    ]),
    BufferingHints: Type.Optional(
      Type.Intersect([
        HttpEndpointBufferingHintsSchema,
        Type.Any({
          description:
            'The buffering options that can be used before data is delivered to the specified destination. Kinesis Data Firehose treats these options as hints, and it might choose to use more optimal values. The <code>SizeInMBs</code> and <code>IntervalInSeconds</code> parameters are optional. However, if you specify a value for one of them, you must also provide a value for the other. ',
        }),
      ]),
    ),
    CloudWatchLoggingOptions: Type.Optional(CloudWatchLoggingOptionsSchema),
    RequestConfiguration: Type.Optional(
      Type.Intersect([
        HttpEndpointRequestConfigurationSchema,
        Type.Any({
          description:
            'The configuration of the requeste sent to the HTTP endpoint specified as the destination.',
        }),
      ]),
    ),
    ProcessingConfiguration: Type.Optional(ProcessingConfigurationSchema),
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            'Kinesis Data Firehose uses this IAM role for all the permissions that the delivery stream needs.',
        }),
      ]),
    ),
    RetryOptions: Type.Optional(
      Type.Intersect([
        HttpEndpointRetryOptionsSchema,
        Type.Any({
          description:
            "Describes the retry behavior in case Kinesis Data Firehose is unable to deliver data to the specified HTTP endpoint destination, or if it doesn't receive a valid acknowledgment of receipt from the specified HTTP endpoint destination.",
        }),
      ]),
    ),
    S3BackupMode: Type.Optional(
      Type.Intersect([
        HttpEndpointS3BackupModeSchema,
        Type.Any({
          description:
            'Describes the S3 bucket backup options for the data that Kinesis Data Firehose delivers to the HTTP endpoint destination. You can back up all documents (<code>AllData</code>) or only the documents that Kinesis Data Firehose could not deliver to the specified HTTP endpoint destination (<code>FailedDataOnly</code>).',
        }),
      ]),
    ),
    S3Configuration: S3DestinationConfigurationSchema,
  },
  {
    ref: 'HttpEndpointDestinationConfiguration',
    description: 'Describes the configuration of the HTTP endpoint destination.',
  },
)

export type HttpEndpointDestinationConfiguration = Static<
  typeof HttpEndpointDestinationConfigurationSchema
>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^(?!aws:)[\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@%]*$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^[\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@%]*$',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description:
          'A unique identifier for the tag. Maximum length: 128 characters. Valid characters: Unicode letters, digits, white space, _ . / = + - % @',
      }),
    ]),
    Value: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({
          description:
            'An optional string, which you can use to describe or define the tag. Maximum length: 256 characters. Valid characters: Unicode letters, digits, white space, _ . / = + - % @',
        }),
      ]),
    ),
  },
  {
    ref: 'Tag',
    description:
      'Metadata that you can assign to a delivery stream, consisting of a key-value pair.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagDeliveryStreamInputTagListSchema = Type.Array(TagSchema, {
  ref: 'TagDeliveryStreamInputTagList',
  minItems: 1,
  maxItems: 50,
})

export type TagDeliveryStreamInputTagList = Static<typeof TagDeliveryStreamInputTagListSchema>

export const AmazonOpenSearchServerlessCollectionEndpointSchema = Type.String({
  ref: 'AmazonOpenSearchServerlessCollectionEndpoint',
  pattern: 'https:.*',
  minLength: 1,
  maxLength: 512,
})

export type AmazonOpenSearchServerlessCollectionEndpoint = Static<
  typeof AmazonOpenSearchServerlessCollectionEndpointSchema
>

export const AmazonOpenSearchServerlessIndexNameSchema = Type.String({
  ref: 'AmazonOpenSearchServerlessIndexName',
  pattern: '.*',
  minLength: 1,
  maxLength: 80,
})

export type AmazonOpenSearchServerlessIndexName = Static<
  typeof AmazonOpenSearchServerlessIndexNameSchema
>

export const AmazonOpenSearchServerlessBufferingIntervalInSecondsSchema = Type.Integer({
  ref: 'AmazonOpenSearchServerlessBufferingIntervalInSeconds',
  minimum: 60,
  maximum: 900,
})

export type AmazonOpenSearchServerlessBufferingIntervalInSeconds = Static<
  typeof AmazonOpenSearchServerlessBufferingIntervalInSecondsSchema
>

export const AmazonOpenSearchServerlessBufferingSizeInMBsSchema = Type.Integer({
  ref: 'AmazonOpenSearchServerlessBufferingSizeInMBs',
  minimum: 1,
  maximum: 100,
})

export type AmazonOpenSearchServerlessBufferingSizeInMBs = Static<
  typeof AmazonOpenSearchServerlessBufferingSizeInMBsSchema
>

export const AmazonOpenSearchServerlessBufferingHintsSchema = Type.Object(
  {
    IntervalInSeconds: Type.Optional(
      Type.Intersect([
        AmazonOpenSearchServerlessBufferingIntervalInSecondsSchema,
        Type.Any({
          description:
            'Buffer incoming data for the specified period of time, in seconds, before delivering it to the destination. The default value is 300 (5 minutes).',
        }),
      ]),
    ),
    SizeInMBs: Type.Optional(
      Type.Intersect([
        AmazonOpenSearchServerlessBufferingSizeInMBsSchema,
        Type.Any({
          description:
            '<p>Buffer incoming data to the specified size, in MBs, before delivering it to the destination. The default value is 5. </p> <p>We recommend setting this parameter to a value greater than the amount of data you typically ingest into the delivery stream in 10 seconds. For example, if you typically ingest data at 1 MB/sec, the value should be 10 MB or higher.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'AmazonOpenSearchServerlessBufferingHints',
    description:
      'Describes the buffering to perform before delivering data to the Serverless offering for Amazon OpenSearch Service destination.',
  },
)

export type AmazonOpenSearchServerlessBufferingHints = Static<
  typeof AmazonOpenSearchServerlessBufferingHintsSchema
>

export const AmazonOpenSearchServerlessRetryDurationInSecondsSchema = Type.Integer({
  ref: 'AmazonOpenSearchServerlessRetryDurationInSeconds',
  minimum: 0,
  maximum: 7200,
})

export type AmazonOpenSearchServerlessRetryDurationInSeconds = Static<
  typeof AmazonOpenSearchServerlessRetryDurationInSecondsSchema
>

export const AmazonOpenSearchServerlessRetryOptionsSchema = Type.Object(
  {
    DurationInSeconds: Type.Optional(
      Type.Intersect([
        AmazonOpenSearchServerlessRetryDurationInSecondsSchema,
        Type.Any({
          description:
            'After an initial failure to deliver to the Serverless offering for Amazon OpenSearch Service, the total amount of time during which Kinesis Data Firehose retries delivery (including the first attempt). After this time has elapsed, the failed documents are written to Amazon S3. Default value is 300 seconds (5 minutes). A value of 0 (zero) results in no retries.',
        }),
      ]),
    ),
  },
  {
    ref: 'AmazonOpenSearchServerlessRetryOptions',
    description:
      'Configures retry behavior in case Kinesis Data Firehose is unable to deliver documents to the Serverless offering for Amazon OpenSearch Service.',
  },
)

export type AmazonOpenSearchServerlessRetryOptions = Static<
  typeof AmazonOpenSearchServerlessRetryOptionsSchema
>

export const AmazonOpenSearchServerlessS3BackupModeSchema = Type.Union(
  [Type.Literal('FailedDocumentsOnly'), Type.Literal('AllDocuments')],
  { ref: 'AmazonOpenSearchServerlessS3BackupMode' },
)

export type AmazonOpenSearchServerlessS3BackupMode = Static<
  typeof AmazonOpenSearchServerlessS3BackupModeSchema
>

export const AmazonOpenSearchServerlessDestinationConfigurationSchema = Type.Object(
  {
    RoleARN: Type.Intersect([
      RoleARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM role to be assumed by Kinesis Data Firehose for calling the Serverless offering for Amazon OpenSearch Service Configuration API and for indexing documents.',
      }),
    ]),
    CollectionEndpoint: Type.Optional(
      Type.Intersect([
        AmazonOpenSearchServerlessCollectionEndpointSchema,
        Type.Any({
          description:
            'The endpoint to use when communicating with the collection in the Serverless offering for Amazon OpenSearch Service.',
        }),
      ]),
    ),
    IndexName: Type.Intersect([
      AmazonOpenSearchServerlessIndexNameSchema,
      Type.Any({
        description: 'The Serverless offering for Amazon OpenSearch Service index name.',
      }),
    ]),
    BufferingHints: Type.Optional(
      Type.Intersect([
        AmazonOpenSearchServerlessBufferingHintsSchema,
        Type.Any({
          description:
            'The buffering options. If no value is specified, the default values for AmazonopensearchserviceBufferingHints are used.',
        }),
      ]),
    ),
    RetryOptions: Type.Optional(
      Type.Intersect([
        AmazonOpenSearchServerlessRetryOptionsSchema,
        Type.Any({
          description:
            'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to the Serverless offering for Amazon OpenSearch Service. The default value is 300 (5 minutes).',
        }),
      ]),
    ),
    S3BackupMode: Type.Optional(
      Type.Intersect([
        AmazonOpenSearchServerlessS3BackupModeSchema,
        Type.Any({
          description:
            'Defines how documents should be delivered to Amazon S3. When it is set to FailedDocumentsOnly, Kinesis Data Firehose writes any documents that could not be indexed to the configured Amazon S3 destination, with AmazonOpenSearchService-failed/ appended to the key prefix. When set to AllDocuments, Kinesis Data Firehose delivers all incoming records to Amazon S3, and also writes failed documents with AmazonOpenSearchService-failed/ appended to the prefix.',
        }),
      ]),
    ),
    S3Configuration: S3DestinationConfigurationSchema,
    ProcessingConfiguration: Type.Optional(ProcessingConfigurationSchema),
    CloudWatchLoggingOptions: Type.Optional(CloudWatchLoggingOptionsSchema),
    VpcConfiguration: Type.Optional(VpcConfigurationSchema),
  },
  {
    ref: 'AmazonOpenSearchServerlessDestinationConfiguration',
    description:
      'Describes the configuration of a destination in the Serverless offering for Amazon OpenSearch Service.',
  },
)

export type AmazonOpenSearchServerlessDestinationConfiguration = Static<
  typeof AmazonOpenSearchServerlessDestinationConfigurationSchema
>

export const CreateDeliveryStreamInputSchema = Type.Object(
  {
    DeliveryStreamName: Type.Intersect([
      DeliveryStreamNameSchema,
      Type.Any({
        description:
          'The name of the delivery stream. This name must be unique per Amazon Web Services account in the same Amazon Web Services Region. If the delivery streams are in different accounts or different Regions, you can have multiple delivery streams with the same name.',
      }),
    ]),
    DeliveryStreamType: Type.Optional(
      Type.Intersect([
        DeliveryStreamTypeSchema,
        Type.Any({
          description:
            '<p>The delivery stream type. This parameter can be one of the following values:</p> <ul> <li> <p> <code>DirectPut</code>: Provider applications access the delivery stream directly.</p> </li> <li> <p> <code>KinesisStreamAsSource</code>: The delivery stream uses a Kinesis data stream as a source.</p> </li> </ul>',
        }),
      ]),
    ),
    KinesisStreamSourceConfiguration: Type.Optional(
      Type.Intersect([
        KinesisStreamSourceConfigurationSchema,
        Type.Any({
          description:
            'When a Kinesis data stream is used as the source for the delivery stream, a <a>KinesisStreamSourceConfiguration</a> containing the Kinesis data stream Amazon Resource Name (ARN) and the role ARN for the source stream.',
        }),
      ]),
    ),
    DeliveryStreamEncryptionConfigurationInput: Type.Optional(
      Type.Intersect([
        DeliveryStreamEncryptionConfigurationInputSchema,
        Type.Any({
          description:
            'Used to specify the type and Amazon Resource Name (ARN) of the KMS key needed for Server-Side Encryption (SSE).',
        }),
      ]),
    ),
    S3DestinationConfiguration: Type.Optional(
      Type.Intersect([
        S3DestinationConfigurationSchema,
        Type.Any({
          description:
            '[Deprecated] The destination in Amazon S3. You can specify only one destination.',
          deprecated: true,
        }),
      ]),
    ),
    ExtendedS3DestinationConfiguration: Type.Optional(
      Type.Intersect([
        ExtendedS3DestinationConfigurationSchema,
        Type.Any({
          description: 'The destination in Amazon S3. You can specify only one destination.',
        }),
      ]),
    ),
    RedshiftDestinationConfiguration: Type.Optional(
      Type.Intersect([
        RedshiftDestinationConfigurationSchema,
        Type.Any({
          description: 'The destination in Amazon Redshift. You can specify only one destination.',
        }),
      ]),
    ),
    ElasticsearchDestinationConfiguration: Type.Optional(
      Type.Intersect([
        ElasticsearchDestinationConfigurationSchema,
        Type.Any({
          description: 'The destination in Amazon ES. You can specify only one destination.',
        }),
      ]),
    ),
    AmazonopensearchserviceDestinationConfiguration: Type.Optional(
      Type.Intersect([
        AmazonopensearchserviceDestinationConfigurationSchema,
        Type.Any({
          description:
            'The destination in Amazon OpenSearch Service. You can specify only one destination.',
        }),
      ]),
    ),
    SplunkDestinationConfiguration: Type.Optional(
      Type.Intersect([
        SplunkDestinationConfigurationSchema,
        Type.Any({
          description: 'The destination in Splunk. You can specify only one destination.',
        }),
      ]),
    ),
    HttpEndpointDestinationConfiguration: Type.Optional(
      Type.Intersect([
        HttpEndpointDestinationConfigurationSchema,
        Type.Any({
          description:
            'Enables configuring Kinesis Firehose to deliver data to any HTTP endpoint destination. You can specify only one destination.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagDeliveryStreamInputTagListSchema,
        Type.Any({
          description:
            '<p>A set of tags to assign to the delivery stream. A tag is a key-value pair that you can define and assign to Amazon Web Services resources. Tags are metadata. For example, you can add friendly names and descriptions or other types of information that can help you distinguish the delivery stream. For more information about tags, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html">Using Cost Allocation Tags</a> in the Amazon Web Services Billing and Cost Management User Guide.</p> <p>You can specify up to 50 tags when creating a delivery stream.</p>',
        }),
      ]),
    ),
    AmazonOpenSearchServerlessDestinationConfiguration: Type.Optional(
      Type.Intersect([
        AmazonOpenSearchServerlessDestinationConfigurationSchema,
        Type.Any({
          description:
            'The destination in the Serverless offering for Amazon OpenSearch Service. You can specify only one destination.',
        }),
      ]),
    ),
  },
  { ref: 'CreateDeliveryStreamInput' },
)

export type CreateDeliveryStreamInput = Static<typeof CreateDeliveryStreamInputSchema>

export const InvalidArgumentExceptionSchema = Type.Any({ ref: 'InvalidArgumentException' })

export type InvalidArgumentException = Static<typeof InvalidArgumentExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const ResourceInUseExceptionSchema = Type.Any({ ref: 'ResourceInUseException' })

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const InvalidKMSResourceExceptionSchema = Type.Any({ ref: 'InvalidKMSResourceException' })

export type InvalidKMSResourceException = Static<typeof InvalidKMSResourceExceptionSchema>

export const DeleteDeliveryStreamOutputSchema = Type.Object(
  {},
  { ref: 'DeleteDeliveryStreamOutput' },
)

export type DeleteDeliveryStreamOutput = Static<typeof DeleteDeliveryStreamOutputSchema>

export const DeleteDeliveryStreamInputSchema = Type.Object(
  {
    DeliveryStreamName: Type.Intersect([
      DeliveryStreamNameSchema,
      Type.Any({ description: 'The name of the delivery stream.' }),
    ]),
    AllowForceDelete: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description:
            '<p>Set this to true if you want to delete the delivery stream even if Kinesis Data Firehose is unable to retire the grant for the CMK. Kinesis Data Firehose might be unable to retire the grant due to a customer error, such as when the CMK or the grant are in an invalid state. If you force deletion, you can then use the <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_RevokeGrant.html">RevokeGrant</a> operation to revoke the grant you gave to Kinesis Data Firehose. If a failure to retire the grant happens due to an Amazon Web Services KMS issue, Kinesis Data Firehose keeps retrying the delete operation.</p> <p>The default value is false.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DeleteDeliveryStreamInput' },
)

export type DeleteDeliveryStreamInput = Static<typeof DeleteDeliveryStreamInputSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const DeliveryStreamStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('CREATING_FAILED'),
    Type.Literal('DELETING'),
    Type.Literal('DELETING_FAILED'),
    Type.Literal('ACTIVE'),
  ],
  { ref: 'DeliveryStreamStatus' },
)

export type DeliveryStreamStatus = Static<typeof DeliveryStreamStatusSchema>

export const DeliveryStreamFailureTypeSchema = Type.Union(
  [
    Type.Literal('RETIRE_KMS_GRANT_FAILED'),
    Type.Literal('CREATE_KMS_GRANT_FAILED'),
    Type.Literal('KMS_ACCESS_DENIED'),
    Type.Literal('DISABLED_KMS_KEY'),
    Type.Literal('INVALID_KMS_KEY'),
    Type.Literal('KMS_KEY_NOT_FOUND'),
    Type.Literal('KMS_OPT_IN_REQUIRED'),
    Type.Literal('CREATE_ENI_FAILED'),
    Type.Literal('DELETE_ENI_FAILED'),
    Type.Literal('SUBNET_NOT_FOUND'),
    Type.Literal('SECURITY_GROUP_NOT_FOUND'),
    Type.Literal('ENI_ACCESS_DENIED'),
    Type.Literal('SUBNET_ACCESS_DENIED'),
    Type.Literal('SECURITY_GROUP_ACCESS_DENIED'),
    Type.Literal('UNKNOWN_ERROR'),
  ],
  { ref: 'DeliveryStreamFailureType' },
)

export type DeliveryStreamFailureType = Static<typeof DeliveryStreamFailureTypeSchema>

export const FailureDescriptionSchema = Type.Object(
  {
    Type: Type.Intersect([
      DeliveryStreamFailureTypeSchema,
      Type.Any({ description: 'The type of error that caused the failure.' }),
    ]),
    Details: Type.Intersect([
      NonEmptyStringSchema,
      Type.Any({
        description: 'A message providing details about the error that caused the failure.',
      }),
    ]),
  },
  {
    ref: 'FailureDescription',
    description:
      'Provides details in case one of the following operations fails due to an error related to KMS: <a>CreateDeliveryStream</a>, <a>DeleteDeliveryStream</a>, <a>StartDeliveryStreamEncryption</a>, <a>StopDeliveryStreamEncryption</a>.',
  },
)

export type FailureDescription = Static<typeof FailureDescriptionSchema>

export const DeliveryStreamEncryptionStatusSchema = Type.Union(
  [
    Type.Literal('ENABLED'),
    Type.Literal('ENABLING'),
    Type.Literal('ENABLING_FAILED'),
    Type.Literal('DISABLED'),
    Type.Literal('DISABLING'),
    Type.Literal('DISABLING_FAILED'),
  ],
  { ref: 'DeliveryStreamEncryptionStatus' },
)

export type DeliveryStreamEncryptionStatus = Static<typeof DeliveryStreamEncryptionStatusSchema>

export const DeliveryStreamEncryptionConfigurationSchema = Type.Object(
  {
    KeyARN: Type.Optional(
      Type.Intersect([
        AWSKMSKeyARNSchema,
        Type.Any({
          description:
            "If <code>KeyType</code> is <code>CUSTOMER_MANAGED_CMK</code>, this field contains the ARN of the customer managed CMK. If <code>KeyType</code> is <code>Amazon Web Services_OWNED_CMK</code>, <code>DeliveryStreamEncryptionConfiguration</code> doesn't contain a value for <code>KeyARN</code>.",
        }),
      ]),
    ),
    KeyType: Type.Optional(
      Type.Intersect([
        KeyTypeSchema,
        Type.Any({
          description:
            'Indicates the type of customer master key (CMK) that is used for encryption. The default setting is <code>Amazon Web Services_OWNED_CMK</code>. For more information about CMKs, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#master_keys">Customer Master Keys (CMKs)</a>.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        DeliveryStreamEncryptionStatusSchema,
        Type.Any({
          description:
            'This is the server-side encryption (SSE) status for the delivery stream. For a full description of the different values of this status, see <a>StartDeliveryStreamEncryption</a> and <a>StopDeliveryStreamEncryption</a>. If this status is <code>ENABLING_FAILED</code> or <code>DISABLING_FAILED</code>, it is the status of the most recent attempt to enable or disable SSE, respectively.',
        }),
      ]),
    ),
    FailureDescription: Type.Optional(
      Type.Intersect([
        FailureDescriptionSchema,
        Type.Any({
          description:
            'Provides details in case one of the following operations fails due to an error related to KMS: <a>CreateDeliveryStream</a>, <a>DeleteDeliveryStream</a>, <a>StartDeliveryStreamEncryption</a>, <a>StopDeliveryStreamEncryption</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeliveryStreamEncryptionConfiguration',
    description:
      'Contains information about the server-side encryption (SSE) status for the delivery stream, the type customer master key (CMK) in use, if any, and the ARN of the CMK. You can get <code>DeliveryStreamEncryptionConfiguration</code> by invoking the <a>DescribeDeliveryStream</a> operation. ',
  },
)

export type DeliveryStreamEncryptionConfiguration = Static<
  typeof DeliveryStreamEncryptionConfigurationSchema
>

export const DeliveryStreamVersionIdSchema = Type.String({
  ref: 'DeliveryStreamVersionId',
  pattern: '[0-9]+',
  minLength: 1,
  maxLength: 50,
})

export type DeliveryStreamVersionId = Static<typeof DeliveryStreamVersionIdSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const DeliveryStartTimestampSchema = Type.String({
  ref: 'DeliveryStartTimestamp',
  format: 'date-time',
})

export type DeliveryStartTimestamp = Static<typeof DeliveryStartTimestampSchema>

export const KinesisStreamSourceDescriptionSchema = Type.Object(
  {
    KinesisStreamARN: Type.Optional(
      Type.Intersect([
        KinesisStreamARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the source Kinesis data stream. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kinesis-streams">Amazon Kinesis Data Streams ARN Format</a>.',
        }),
      ]),
    ),
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            'The ARN of the role used by the source Kinesis data stream. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-iam">Amazon Web Services Identity and Access Management (IAM) ARN Format</a>.',
        }),
      ]),
    ),
    DeliveryStartTimestamp: Type.Optional(
      Type.Intersect([
        DeliveryStartTimestampSchema,
        Type.Any({
          description:
            'Kinesis Data Firehose starts retrieving records from the Kinesis data stream starting with this timestamp.',
        }),
      ]),
    ),
  },
  {
    ref: 'KinesisStreamSourceDescription',
    description:
      'Details about a Kinesis data stream used as the source for a Kinesis Data Firehose delivery stream.',
  },
)

export type KinesisStreamSourceDescription = Static<typeof KinesisStreamSourceDescriptionSchema>

export const SourceDescriptionSchema = Type.Object(
  {
    KinesisStreamSourceDescription: Type.Optional(
      Type.Intersect([
        KinesisStreamSourceDescriptionSchema,
        Type.Any({
          description:
            'The <a>KinesisStreamSourceDescription</a> value for the source Kinesis data stream.',
        }),
      ]),
    ),
  },
  {
    ref: 'SourceDescription',
    description:
      'Details about a Kinesis data stream used as the source for a Kinesis Data Firehose delivery stream.',
  },
)

export type SourceDescription = Static<typeof SourceDescriptionSchema>

export const DestinationIdSchema = Type.String({
  ref: 'DestinationId',
  pattern: '[a-zA-Z0-9-]+',
  minLength: 1,
  maxLength: 100,
})

export type DestinationId = Static<typeof DestinationIdSchema>

export const S3DestinationDescriptionSchema = Type.Object(
  {
    RoleARN: Type.Intersect([
      RoleARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
      }),
    ]),
    BucketARN: Type.Intersect([
      BucketARNSchema,
      Type.Any({
        description:
          'The ARN of the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
      }),
    ]),
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({
          description:
            'The "YYYY/MM/DD/HH" time format prefix is automatically used for delivered Amazon S3 files. You can also specify a custom prefix, as described in <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
        }),
      ]),
    ),
    ErrorOutputPrefix: Type.Optional(
      Type.Intersect([
        ErrorOutputPrefixSchema,
        Type.Any({
          description:
            'A prefix that Kinesis Data Firehose evaluates and adds to failed records before writing them to S3. This prefix appears immediately following the bucket name. For information about how to specify this prefix, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
        }),
      ]),
    ),
    BufferingHints: Type.Intersect([
      BufferingHintsSchema,
      Type.Any({
        description:
          'The buffering option. If no value is specified, <code>BufferingHints</code> object default values are used.',
      }),
    ]),
    CompressionFormat: Type.Intersect([
      CompressionFormatSchema,
      Type.Any({
        description:
          'The compression format. If no value is specified, the default is <code>UNCOMPRESSED</code>.',
      }),
    ]),
    EncryptionConfiguration: Type.Intersect([
      EncryptionConfigurationSchema,
      Type.Any({
        description:
          'The encryption configuration. If no value is specified, the default is no encryption.',
      }),
    ]),
    CloudWatchLoggingOptions: Type.Optional(
      Type.Intersect([
        CloudWatchLoggingOptionsSchema,
        Type.Any({
          description: 'The Amazon CloudWatch logging options for your delivery stream.',
        }),
      ]),
    ),
  },
  { ref: 'S3DestinationDescription', description: 'Describes a destination in Amazon S3.' },
)

export type S3DestinationDescription = Static<typeof S3DestinationDescriptionSchema>

export const ExtendedS3DestinationDescriptionSchema = Type.Object(
  {
    RoleARN: Type.Intersect([
      RoleARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
      }),
    ]),
    BucketARN: Type.Intersect([
      BucketARNSchema,
      Type.Any({
        description:
          'The ARN of the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
      }),
    ]),
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({
          description:
            'The "YYYY/MM/DD/HH" time format prefix is automatically used for delivered Amazon S3 files. You can also specify a custom prefix, as described in <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
        }),
      ]),
    ),
    ErrorOutputPrefix: Type.Optional(
      Type.Intersect([
        ErrorOutputPrefixSchema,
        Type.Any({
          description:
            'A prefix that Kinesis Data Firehose evaluates and adds to failed records before writing them to S3. This prefix appears immediately following the bucket name. For information about how to specify this prefix, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
        }),
      ]),
    ),
    BufferingHints: Type.Intersect([
      BufferingHintsSchema,
      Type.Any({ description: 'The buffering option.' }),
    ]),
    CompressionFormat: Type.Intersect([
      CompressionFormatSchema,
      Type.Any({
        description:
          'The compression format. If no value is specified, the default is <code>UNCOMPRESSED</code>.',
      }),
    ]),
    EncryptionConfiguration: Type.Intersect([
      EncryptionConfigurationSchema,
      Type.Any({
        description:
          'The encryption configuration. If no value is specified, the default is no encryption.',
      }),
    ]),
    CloudWatchLoggingOptions: Type.Optional(
      Type.Intersect([
        CloudWatchLoggingOptionsSchema,
        Type.Any({
          description: 'The Amazon CloudWatch logging options for your delivery stream.',
        }),
      ]),
    ),
    ProcessingConfiguration: Type.Optional(
      Type.Intersect([
        ProcessingConfigurationSchema,
        Type.Any({ description: 'The data processing configuration.' }),
      ]),
    ),
    S3BackupMode: Type.Optional(
      Type.Intersect([S3BackupModeSchema, Type.Any({ description: 'The Amazon S3 backup mode.' })]),
    ),
    S3BackupDescription: Type.Optional(
      Type.Intersect([
        S3DestinationDescriptionSchema,
        Type.Any({ description: 'The configuration for backup in Amazon S3.' }),
      ]),
    ),
    DataFormatConversionConfiguration: Type.Optional(
      Type.Intersect([
        DataFormatConversionConfigurationSchema,
        Type.Any({
          description:
            'The serializer, deserializer, and schema for converting data from the JSON format to the Parquet or ORC format before writing it to Amazon S3.',
        }),
      ]),
    ),
    DynamicPartitioningConfiguration: Type.Optional(
      Type.Intersect([
        DynamicPartitioningConfigurationSchema,
        Type.Any({
          description:
            'The configuration of the dynamic partitioning mechanism that creates smaller data sets from the streaming data by partitioning it based on partition keys. Currently, dynamic partitioning is only supported for Amazon S3 destinations. ',
        }),
      ]),
    ),
  },
  { ref: 'ExtendedS3DestinationDescription', description: 'Describes a destination in Amazon S3.' },
)

export type ExtendedS3DestinationDescription = Static<typeof ExtendedS3DestinationDescriptionSchema>

export const RedshiftDestinationDescriptionSchema = Type.Object(
  {
    RoleARN: Type.Intersect([
      RoleARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
      }),
    ]),
    ClusterJDBCURL: Type.Intersect([
      ClusterJDBCURLSchema,
      Type.Any({ description: 'The database connection string.' }),
    ]),
    CopyCommand: Type.Intersect([
      CopyCommandSchema,
      Type.Any({ description: 'The <code>COPY</code> command.' }),
    ]),
    Username: Type.Intersect([UsernameSchema, Type.Any({ description: 'The name of the user.' })]),
    RetryOptions: Type.Optional(
      Type.Intersect([
        RedshiftRetryOptionsSchema,
        Type.Any({
          description:
            'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon Redshift. Default value is 3600 (60 minutes).',
        }),
      ]),
    ),
    S3DestinationDescription: Type.Intersect([
      S3DestinationDescriptionSchema,
      Type.Any({ description: 'The Amazon S3 destination.' }),
    ]),
    ProcessingConfiguration: Type.Optional(
      Type.Intersect([
        ProcessingConfigurationSchema,
        Type.Any({ description: 'The data processing configuration.' }),
      ]),
    ),
    S3BackupMode: Type.Optional(
      Type.Intersect([
        RedshiftS3BackupModeSchema,
        Type.Any({ description: 'The Amazon S3 backup mode.' }),
      ]),
    ),
    S3BackupDescription: Type.Optional(
      Type.Intersect([
        S3DestinationDescriptionSchema,
        Type.Any({ description: 'The configuration for backup in Amazon S3.' }),
      ]),
    ),
    CloudWatchLoggingOptions: Type.Optional(
      Type.Intersect([
        CloudWatchLoggingOptionsSchema,
        Type.Any({
          description: 'The Amazon CloudWatch logging options for your delivery stream.',
        }),
      ]),
    ),
  },
  {
    ref: 'RedshiftDestinationDescription',
    description: 'Describes a destination in Amazon Redshift.',
  },
)

export type RedshiftDestinationDescription = Static<typeof RedshiftDestinationDescriptionSchema>

export const VpcConfigurationDescriptionSchema = Type.Object(
  {
    SubnetIds: Type.Intersect([
      SubnetIdListSchema,
      Type.Any({
        description:
          '<p>The IDs of the subnets that Kinesis Data Firehose uses to create ENIs in the VPC of the Amazon ES destination. Make sure that the routing tables and inbound and outbound rules allow traffic to flow from the subnets whose IDs are specified here to the subnets that have the destination Amazon ES endpoints. Kinesis Data Firehose creates at least one ENI in each of the subnets that are specified here. Do not delete or modify these ENIs.</p> <p>The number of ENIs that Kinesis Data Firehose creates in the subnets specified here scales up and down automatically based on throughput. To enable Kinesis Data Firehose to scale up the number of ENIs to match throughput, ensure that you have sufficient quota. To help you calculate the quota you need, assume that Kinesis Data Firehose can create up to three ENIs for this delivery stream for each of the subnets specified here. For more information about ENI quota, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html#vpc-limits-enis">Network Interfaces </a> in the Amazon VPC Quotas topic.</p>',
      }),
    ]),
    RoleARN: Type.Intersect([
      RoleARNSchema,
      Type.Any({
        description:
          "<p>The ARN of the IAM role that the delivery stream uses to create endpoints in the destination VPC. You can use your existing Kinesis Data Firehose delivery role or you can specify a new role. In either case, make sure that the role trusts the Kinesis Data Firehose service principal and that it grants the following permissions:</p> <ul> <li> <p> <code>ec2:DescribeVpcs</code> </p> </li> <li> <p> <code>ec2:DescribeVpcAttribute</code> </p> </li> <li> <p> <code>ec2:DescribeSubnets</code> </p> </li> <li> <p> <code>ec2:DescribeSecurityGroups</code> </p> </li> <li> <p> <code>ec2:DescribeNetworkInterfaces</code> </p> </li> <li> <p> <code>ec2:CreateNetworkInterface</code> </p> </li> <li> <p> <code>ec2:CreateNetworkInterfacePermission</code> </p> </li> <li> <p> <code>ec2:DeleteNetworkInterface</code> </p> </li> </ul> <p>If you revoke these permissions after you create the delivery stream, Kinesis Data Firehose can't scale out by creating more ENIs when necessary. You might therefore see a degradation in performance.</p>",
      }),
    ]),
    SecurityGroupIds: Type.Intersect([
      SecurityGroupIdListSchema,
      Type.Any({
        description:
          'The IDs of the security groups that Kinesis Data Firehose uses when it creates ENIs in the VPC of the Amazon ES destination. You can use the same security group that the Amazon ES domain uses or different ones. If you specify different security groups, ensure that they allow outbound HTTPS traffic to the Amazon ES domain\'s security group. Also ensure that the Amazon ES domain\'s security group allows HTTPS traffic from the security groups specified here. If you use the same security group for both your delivery stream and the Amazon ES domain, make sure the security group inbound rule allows HTTPS traffic. For more information about security group rules, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_SecurityGroups.html#SecurityGroupRules">Security group rules</a> in the Amazon VPC documentation.',
      }),
    ]),
    VpcId: Type.Intersect([
      NonEmptyStringWithoutWhitespaceSchema,
      Type.Any({ description: "The ID of the Amazon ES destination's VPC." }),
    ]),
  },
  {
    ref: 'VpcConfigurationDescription',
    description: 'The details of the VPC of the Amazon ES destination.',
  },
)

export type VpcConfigurationDescription = Static<typeof VpcConfigurationDescriptionSchema>

export const ElasticsearchDestinationDescriptionSchema = Type.Object(
  {
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
        }),
      ]),
    ),
    DomainARN: Type.Optional(
      Type.Intersect([
        ElasticsearchDomainARNSchema,
        Type.Any({
          description:
            '<p>The ARN of the Amazon ES domain. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.</p> <p>Kinesis Data Firehose uses either <code>ClusterEndpoint</code> or <code>DomainARN</code> to send data to Amazon ES.</p>',
        }),
      ]),
    ),
    ClusterEndpoint: Type.Optional(
      Type.Intersect([
        ElasticsearchClusterEndpointSchema,
        Type.Any({
          description:
            'The endpoint to use when communicating with the cluster. Kinesis Data Firehose uses either this <code>ClusterEndpoint</code> or the <code>DomainARN</code> field to send data to Amazon ES.',
        }),
      ]),
    ),
    IndexName: Type.Optional(
      Type.Intersect([
        ElasticsearchIndexNameSchema,
        Type.Any({ description: 'The Elasticsearch index name.' }),
      ]),
    ),
    TypeName: Type.Optional(
      Type.Intersect([
        ElasticsearchTypeNameSchema,
        Type.Any({
          description:
            "The Elasticsearch type name. This applies to Elasticsearch 6.x and lower versions. For Elasticsearch 7.x and OpenSearch Service 1.x, there's no value for <code>TypeName</code>.",
        }),
      ]),
    ),
    IndexRotationPeriod: Type.Optional(
      Type.Intersect([
        ElasticsearchIndexRotationPeriodSchema,
        Type.Any({ description: 'The Elasticsearch index rotation period' }),
      ]),
    ),
    BufferingHints: Type.Optional(
      Type.Intersect([
        ElasticsearchBufferingHintsSchema,
        Type.Any({ description: 'The buffering options.' }),
      ]),
    ),
    RetryOptions: Type.Optional(
      Type.Intersect([
        ElasticsearchRetryOptionsSchema,
        Type.Any({ description: 'The Amazon ES retry options.' }),
      ]),
    ),
    S3BackupMode: Type.Optional(
      Type.Intersect([
        ElasticsearchS3BackupModeSchema,
        Type.Any({ description: 'The Amazon S3 backup mode.' }),
      ]),
    ),
    S3DestinationDescription: Type.Optional(
      Type.Intersect([
        S3DestinationDescriptionSchema,
        Type.Any({ description: 'The Amazon S3 destination.' }),
      ]),
    ),
    ProcessingConfiguration: Type.Optional(
      Type.Intersect([
        ProcessingConfigurationSchema,
        Type.Any({ description: 'The data processing configuration.' }),
      ]),
    ),
    CloudWatchLoggingOptions: Type.Optional(
      Type.Intersect([
        CloudWatchLoggingOptionsSchema,
        Type.Any({ description: 'The Amazon CloudWatch logging options.' }),
      ]),
    ),
    VpcConfigurationDescription: Type.Optional(
      Type.Intersect([
        VpcConfigurationDescriptionSchema,
        Type.Any({ description: 'The details of the VPC of the Amazon ES destination.' }),
      ]),
    ),
  },
  {
    ref: 'ElasticsearchDestinationDescription',
    description: 'The destination description in Amazon ES.',
  },
)

export type ElasticsearchDestinationDescription = Static<
  typeof ElasticsearchDestinationDescriptionSchema
>

export const AmazonopensearchserviceDestinationDescriptionSchema = Type.Object(
  {
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. ',
        }),
      ]),
    ),
    DomainARN: Type.Optional(
      Type.Intersect([
        AmazonopensearchserviceDomainARNSchema,
        Type.Any({ description: 'The ARN of the Amazon OpenSearch Service domain.' }),
      ]),
    ),
    ClusterEndpoint: Type.Optional(
      Type.Intersect([
        AmazonopensearchserviceClusterEndpointSchema,
        Type.Any({
          description:
            'The endpoint to use when communicating with the cluster. Kinesis Data Firehose uses either this ClusterEndpoint or the DomainARN field to send data to Amazon OpenSearch Service. ',
        }),
      ]),
    ),
    IndexName: Type.Optional(
      Type.Intersect([
        AmazonopensearchserviceIndexNameSchema,
        Type.Any({ description: 'The Amazon OpenSearch Service index name.' }),
      ]),
    ),
    TypeName: Type.Optional(
      Type.Intersect([
        AmazonopensearchserviceTypeNameSchema,
        Type.Any({
          description:
            "The Amazon OpenSearch Service type name. This applies to Elasticsearch 6.x and lower versions. For Elasticsearch 7.x and OpenSearch Service 1.x, there's no value for TypeName. ",
        }),
      ]),
    ),
    IndexRotationPeriod: Type.Optional(
      Type.Intersect([
        AmazonopensearchserviceIndexRotationPeriodSchema,
        Type.Any({ description: 'The Amazon OpenSearch Service index rotation period' }),
      ]),
    ),
    BufferingHints: Type.Optional(
      Type.Intersect([
        AmazonopensearchserviceBufferingHintsSchema,
        Type.Any({ description: 'The buffering options.' }),
      ]),
    ),
    RetryOptions: Type.Optional(
      Type.Intersect([
        AmazonopensearchserviceRetryOptionsSchema,
        Type.Any({ description: 'The Amazon OpenSearch Service retry options.' }),
      ]),
    ),
    S3BackupMode: Type.Optional(
      Type.Intersect([
        AmazonopensearchserviceS3BackupModeSchema,
        Type.Any({ description: 'The Amazon S3 backup mode.' }),
      ]),
    ),
    S3DestinationDescription: Type.Optional(S3DestinationDescriptionSchema),
    ProcessingConfiguration: Type.Optional(ProcessingConfigurationSchema),
    CloudWatchLoggingOptions: Type.Optional(CloudWatchLoggingOptionsSchema),
    VpcConfigurationDescription: Type.Optional(VpcConfigurationDescriptionSchema),
  },
  {
    ref: 'AmazonopensearchserviceDestinationDescription',
    description: 'The destination description in Amazon OpenSearch Service.',
  },
)

export type AmazonopensearchserviceDestinationDescription = Static<
  typeof AmazonopensearchserviceDestinationDescriptionSchema
>

export const SplunkDestinationDescriptionSchema = Type.Object(
  {
    HECEndpoint: Type.Optional(
      Type.Intersect([
        HECEndpointSchema,
        Type.Any({
          description:
            'The HTTP Event Collector (HEC) endpoint to which Kinesis Data Firehose sends your data.',
        }),
      ]),
    ),
    HECEndpointType: Type.Optional(
      Type.Intersect([
        HECEndpointTypeSchema,
        Type.Any({ description: 'This type can be either "Raw" or "Event."' }),
      ]),
    ),
    HECToken: Type.Optional(
      Type.Intersect([
        HECTokenSchema,
        Type.Any({
          description:
            'A GUID you obtain from your Splunk cluster when you create a new HEC endpoint.',
        }),
      ]),
    ),
    HECAcknowledgmentTimeoutInSeconds: Type.Optional(
      Type.Intersect([
        HECAcknowledgmentTimeoutInSecondsSchema,
        Type.Any({
          description:
            'The amount of time that Kinesis Data Firehose waits to receive an acknowledgment from Splunk after it sends it data. At the end of the timeout period, Kinesis Data Firehose either tries to send the data again or considers it an error, based on your retry settings.',
        }),
      ]),
    ),
    RetryOptions: Type.Optional(
      Type.Intersect([
        SplunkRetryOptionsSchema,
        Type.Any({
          description:
            "The retry behavior in case Kinesis Data Firehose is unable to deliver data to Splunk or if it doesn't receive an acknowledgment of receipt from Splunk.",
        }),
      ]),
    ),
    S3BackupMode: Type.Optional(
      Type.Intersect([
        SplunkS3BackupModeSchema,
        Type.Any({
          description:
            'Defines how documents should be delivered to Amazon S3. When set to <code>FailedDocumentsOnly</code>, Kinesis Data Firehose writes any data that could not be indexed to the configured Amazon S3 destination. When set to <code>AllDocuments</code>, Kinesis Data Firehose delivers all incoming records to Amazon S3, and also writes failed documents to Amazon S3. Default value is <code>FailedDocumentsOnly</code>. ',
        }),
      ]),
    ),
    S3DestinationDescription: Type.Optional(
      Type.Intersect([
        S3DestinationDescriptionSchema,
        Type.Any({ description: 'The Amazon S3 destination.&gt;' }),
      ]),
    ),
    ProcessingConfiguration: Type.Optional(
      Type.Intersect([
        ProcessingConfigurationSchema,
        Type.Any({ description: 'The data processing configuration.' }),
      ]),
    ),
    CloudWatchLoggingOptions: Type.Optional(
      Type.Intersect([
        CloudWatchLoggingOptionsSchema,
        Type.Any({
          description: 'The Amazon CloudWatch logging options for your delivery stream.',
        }),
      ]),
    ),
  },
  { ref: 'SplunkDestinationDescription', description: 'Describes a destination in Splunk.' },
)

export type SplunkDestinationDescription = Static<typeof SplunkDestinationDescriptionSchema>

export const HttpEndpointDescriptionSchema = Type.Object(
  {
    Url: Type.Optional(
      Type.Intersect([
        HttpEndpointUrlSchema,
        Type.Any({ description: 'The URL of the HTTP endpoint selected as the destination.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        HttpEndpointNameSchema,
        Type.Any({ description: 'The name of the HTTP endpoint selected as the destination.' }),
      ]),
    ),
  },
  {
    ref: 'HttpEndpointDescription',
    description: 'Describes the HTTP endpoint selected as the destination. ',
  },
)

export type HttpEndpointDescription = Static<typeof HttpEndpointDescriptionSchema>

export const HttpEndpointDestinationDescriptionSchema = Type.Object(
  {
    EndpointConfiguration: Type.Optional(
      Type.Intersect([
        HttpEndpointDescriptionSchema,
        Type.Any({ description: 'The configuration of the specified HTTP endpoint destination.' }),
      ]),
    ),
    BufferingHints: Type.Optional(
      Type.Intersect([
        HttpEndpointBufferingHintsSchema,
        Type.Any({
          description:
            'Describes buffering options that can be applied to the data before it is delivered to the HTTPS endpoint destination. Kinesis Data Firehose teats these options as hints, and it might choose to use more optimal values. The <code>SizeInMBs</code> and <code>IntervalInSeconds</code> parameters are optional. However, if specify a value for one of them, you must also provide a value for the other. ',
        }),
      ]),
    ),
    CloudWatchLoggingOptions: Type.Optional(CloudWatchLoggingOptionsSchema),
    RequestConfiguration: Type.Optional(
      Type.Intersect([
        HttpEndpointRequestConfigurationSchema,
        Type.Any({
          description:
            'The configuration of request sent to the HTTP endpoint specified as the destination.',
        }),
      ]),
    ),
    ProcessingConfiguration: Type.Optional(ProcessingConfigurationSchema),
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            'Kinesis Data Firehose uses this IAM role for all the permissions that the delivery stream needs.',
        }),
      ]),
    ),
    RetryOptions: Type.Optional(
      Type.Intersect([
        HttpEndpointRetryOptionsSchema,
        Type.Any({
          description:
            "Describes the retry behavior in case Kinesis Data Firehose is unable to deliver data to the specified HTTP endpoint destination, or if it doesn't receive a valid acknowledgment of receipt from the specified HTTP endpoint destination.",
        }),
      ]),
    ),
    S3BackupMode: Type.Optional(
      Type.Intersect([
        HttpEndpointS3BackupModeSchema,
        Type.Any({
          description:
            'Describes the S3 bucket backup options for the data that Kinesis Firehose delivers to the HTTP endpoint destination. You can back up all documents (<code>AllData</code>) or only the documents that Kinesis Data Firehose could not deliver to the specified HTTP endpoint destination (<code>FailedDataOnly</code>).',
        }),
      ]),
    ),
    S3DestinationDescription: Type.Optional(S3DestinationDescriptionSchema),
  },
  {
    ref: 'HttpEndpointDestinationDescription',
    description: 'Describes the HTTP endpoint destination.',
  },
)

export type HttpEndpointDestinationDescription = Static<
  typeof HttpEndpointDestinationDescriptionSchema
>

export const AmazonOpenSearchServerlessDestinationDescriptionSchema = Type.Object(
  {
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the AWS credentials.' }),
      ]),
    ),
    CollectionEndpoint: Type.Optional(
      Type.Intersect([
        AmazonOpenSearchServerlessCollectionEndpointSchema,
        Type.Any({
          description:
            'The endpoint to use when communicating with the collection in the Serverless offering for Amazon OpenSearch Service.',
        }),
      ]),
    ),
    IndexName: Type.Optional(
      Type.Intersect([
        AmazonOpenSearchServerlessIndexNameSchema,
        Type.Any({
          description: 'The Serverless offering for Amazon OpenSearch Service index name.',
        }),
      ]),
    ),
    BufferingHints: Type.Optional(
      Type.Intersect([
        AmazonOpenSearchServerlessBufferingHintsSchema,
        Type.Any({ description: 'The buffering options.' }),
      ]),
    ),
    RetryOptions: Type.Optional(
      Type.Intersect([
        AmazonOpenSearchServerlessRetryOptionsSchema,
        Type.Any({
          description: 'The Serverless offering for Amazon OpenSearch Service retry options.',
        }),
      ]),
    ),
    S3BackupMode: Type.Optional(
      Type.Intersect([
        AmazonOpenSearchServerlessS3BackupModeSchema,
        Type.Any({ description: 'The Amazon S3 backup mode.' }),
      ]),
    ),
    S3DestinationDescription: Type.Optional(S3DestinationDescriptionSchema),
    ProcessingConfiguration: Type.Optional(ProcessingConfigurationSchema),
    CloudWatchLoggingOptions: Type.Optional(CloudWatchLoggingOptionsSchema),
    VpcConfigurationDescription: Type.Optional(VpcConfigurationDescriptionSchema),
  },
  {
    ref: 'AmazonOpenSearchServerlessDestinationDescription',
    description:
      'The destination description in the Serverless offering for Amazon OpenSearch Service.',
  },
)

export type AmazonOpenSearchServerlessDestinationDescription = Static<
  typeof AmazonOpenSearchServerlessDestinationDescriptionSchema
>

export const DestinationDescriptionSchema = Type.Object(
  {
    DestinationId: Type.Intersect([
      DestinationIdSchema,
      Type.Any({ description: 'The ID of the destination.' }),
    ]),
    S3DestinationDescription: Type.Optional(
      Type.Intersect([
        S3DestinationDescriptionSchema,
        Type.Any({ description: '[Deprecated] The destination in Amazon S3.' }),
      ]),
    ),
    ExtendedS3DestinationDescription: Type.Optional(
      Type.Intersect([
        ExtendedS3DestinationDescriptionSchema,
        Type.Any({ description: 'The destination in Amazon S3.' }),
      ]),
    ),
    RedshiftDestinationDescription: Type.Optional(
      Type.Intersect([
        RedshiftDestinationDescriptionSchema,
        Type.Any({ description: 'The destination in Amazon Redshift.' }),
      ]),
    ),
    ElasticsearchDestinationDescription: Type.Optional(
      Type.Intersect([
        ElasticsearchDestinationDescriptionSchema,
        Type.Any({ description: 'The destination in Amazon ES.' }),
      ]),
    ),
    AmazonopensearchserviceDestinationDescription: Type.Optional(
      Type.Intersect([
        AmazonopensearchserviceDestinationDescriptionSchema,
        Type.Any({ description: 'The destination in Amazon OpenSearch Service.' }),
      ]),
    ),
    SplunkDestinationDescription: Type.Optional(
      Type.Intersect([
        SplunkDestinationDescriptionSchema,
        Type.Any({ description: 'The destination in Splunk.' }),
      ]),
    ),
    HttpEndpointDestinationDescription: Type.Optional(
      Type.Intersect([
        HttpEndpointDestinationDescriptionSchema,
        Type.Any({ description: 'Describes the specified HTTP endpoint destination.' }),
      ]),
    ),
    AmazonOpenSearchServerlessDestinationDescription: Type.Optional(
      Type.Intersect([
        AmazonOpenSearchServerlessDestinationDescriptionSchema,
        Type.Any({
          description: 'The destination in the Serverless offering for Amazon OpenSearch Service.',
        }),
      ]),
    ),
  },
  {
    ref: 'DestinationDescription',
    description: 'Describes the destination for a delivery stream.',
  },
)

export type DestinationDescription = Static<typeof DestinationDescriptionSchema>

export const DestinationDescriptionListSchema = Type.Array(DestinationDescriptionSchema, {
  ref: 'DestinationDescriptionList',
})

export type DestinationDescriptionList = Static<typeof DestinationDescriptionListSchema>

export const DeliveryStreamDescriptionSchema = Type.Object(
  {
    DeliveryStreamName: Type.Intersect([
      DeliveryStreamNameSchema,
      Type.Any({ description: 'The name of the delivery stream.' }),
    ]),
    DeliveryStreamARN: Type.Intersect([
      DeliveryStreamARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the delivery stream. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
      }),
    ]),
    DeliveryStreamStatus: Type.Intersect([
      DeliveryStreamStatusSchema,
      Type.Any({
        description:
          "The status of the delivery stream. If the status of a delivery stream is <code>CREATING_FAILED</code>, this status doesn't change, and you can't invoke <code>CreateDeliveryStream</code> again on it. However, you can invoke the <a>DeleteDeliveryStream</a> operation to delete it.",
      }),
    ]),
    FailureDescription: Type.Optional(
      Type.Intersect([
        FailureDescriptionSchema,
        Type.Any({
          description:
            'Provides details in case one of the following operations fails due to an error related to KMS: <a>CreateDeliveryStream</a>, <a>DeleteDeliveryStream</a>, <a>StartDeliveryStreamEncryption</a>, <a>StopDeliveryStreamEncryption</a>.',
        }),
      ]),
    ),
    DeliveryStreamEncryptionConfiguration: Type.Optional(
      Type.Intersect([
        DeliveryStreamEncryptionConfigurationSchema,
        Type.Any({
          description: 'Indicates the server-side encryption (SSE) status for the delivery stream.',
        }),
      ]),
    ),
    DeliveryStreamType: Type.Intersect([
      DeliveryStreamTypeSchema,
      Type.Any({
        description:
          '<p>The delivery stream type. This can be one of the following values:</p> <ul> <li> <p> <code>DirectPut</code>: Provider applications access the delivery stream directly.</p> </li> <li> <p> <code>KinesisStreamAsSource</code>: The delivery stream uses a Kinesis data stream as a source.</p> </li> </ul>',
      }),
    ]),
    VersionId: Type.Intersect([
      DeliveryStreamVersionIdSchema,
      Type.Any({
        description:
          'Each time the destination is updated for a delivery stream, the version ID is changed, and the current version ID is required when updating the destination. This is so that the service knows it is applying the changes to the correct version of the delivery stream.',
      }),
    ]),
    CreateTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the delivery stream was created.' }),
      ]),
    ),
    LastUpdateTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the delivery stream was last updated.' }),
      ]),
    ),
    Source: Type.Optional(
      Type.Intersect([
        SourceDescriptionSchema,
        Type.Any({
          description:
            'If the <code>DeliveryStreamType</code> parameter is <code>KinesisStreamAsSource</code>, a <a>SourceDescription</a> object describing the source Kinesis data stream.',
        }),
      ]),
    ),
    Destinations: Type.Intersect([
      DestinationDescriptionListSchema,
      Type.Any({ description: 'The destinations.' }),
    ]),
    HasMoreDestinations: Type.Intersect([
      BooleanObjectSchema,
      Type.Any({ description: 'Indicates whether there are more destinations available to list.' }),
    ]),
  },
  {
    ref: 'DeliveryStreamDescription',
    description: 'Contains information about a delivery stream.',
  },
)

export type DeliveryStreamDescription = Static<typeof DeliveryStreamDescriptionSchema>

export const DescribeDeliveryStreamOutputSchema = Type.Object(
  {
    DeliveryStreamDescription: Type.Intersect([
      DeliveryStreamDescriptionSchema,
      Type.Any({ description: 'Information about the delivery stream.' }),
    ]),
  },
  { ref: 'DescribeDeliveryStreamOutput' },
)

export type DescribeDeliveryStreamOutput = Static<typeof DescribeDeliveryStreamOutputSchema>

export const DescribeDeliveryStreamInputLimitSchema = Type.Integer({
  ref: 'DescribeDeliveryStreamInputLimit',
  minimum: 1,
  maximum: 10000,
})

export type DescribeDeliveryStreamInputLimit = Static<typeof DescribeDeliveryStreamInputLimitSchema>

export const DescribeDeliveryStreamInputSchema = Type.Object(
  {
    DeliveryStreamName: Type.Intersect([
      DeliveryStreamNameSchema,
      Type.Any({ description: 'The name of the delivery stream.' }),
    ]),
    Limit: Type.Optional(
      Type.Intersect([
        DescribeDeliveryStreamInputLimitSchema,
        Type.Any({
          description:
            'The limit on the number of destinations to return. You can have one destination per delivery stream.',
        }),
      ]),
    ),
    ExclusiveStartDestinationId: Type.Optional(
      Type.Intersect([
        DestinationIdSchema,
        Type.Any({
          description:
            'The ID of the destination to start returning the destination information. Kinesis Data Firehose supports one destination per delivery stream.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDeliveryStreamInput' },
)

export type DescribeDeliveryStreamInput = Static<typeof DescribeDeliveryStreamInputSchema>

export const DeliveryStreamNameListSchema = Type.Array(DeliveryStreamNameSchema, {
  ref: 'DeliveryStreamNameList',
})

export type DeliveryStreamNameList = Static<typeof DeliveryStreamNameListSchema>

export const ListDeliveryStreamsOutputSchema = Type.Object(
  {
    DeliveryStreamNames: Type.Intersect([
      DeliveryStreamNameListSchema,
      Type.Any({ description: 'The names of the delivery streams.' }),
    ]),
    HasMoreDeliveryStreams: Type.Intersect([
      BooleanObjectSchema,
      Type.Any({
        description: 'Indicates whether there are more delivery streams available to list.',
      }),
    ]),
  },
  { ref: 'ListDeliveryStreamsOutput' },
)

export type ListDeliveryStreamsOutput = Static<typeof ListDeliveryStreamsOutputSchema>

export const ListDeliveryStreamsInputLimitSchema = Type.Integer({
  ref: 'ListDeliveryStreamsInputLimit',
  minimum: 1,
  maximum: 10000,
})

export type ListDeliveryStreamsInputLimit = Static<typeof ListDeliveryStreamsInputLimitSchema>

export const ListDeliveryStreamsInputSchema = Type.Object(
  {
    Limit: Type.Optional(
      Type.Intersect([
        ListDeliveryStreamsInputLimitSchema,
        Type.Any({
          description: 'The maximum number of delivery streams to list. The default value is 10.',
        }),
      ]),
    ),
    DeliveryStreamType: Type.Optional(
      Type.Intersect([
        DeliveryStreamTypeSchema,
        Type.Any({
          description:
            '<p>The delivery stream type. This can be one of the following values:</p> <ul> <li> <p> <code>DirectPut</code>: Provider applications access the delivery stream directly.</p> </li> <li> <p> <code>KinesisStreamAsSource</code>: The delivery stream uses a Kinesis data stream as a source.</p> </li> </ul> <p>This parameter is optional. If this parameter is omitted, delivery streams of all types are returned.</p>',
        }),
      ]),
    ),
    ExclusiveStartDeliveryStreamName: Type.Optional(
      Type.Intersect([
        DeliveryStreamNameSchema,
        Type.Any({
          description:
            'The list of delivery streams returned by this call to <code>ListDeliveryStreams</code> will start with the delivery stream whose name comes alphabetically immediately after the name you specify in <code>ExclusiveStartDeliveryStreamName</code>.',
        }),
      ]),
    ),
  },
  { ref: 'ListDeliveryStreamsInput' },
)

export type ListDeliveryStreamsInput = Static<typeof ListDeliveryStreamsInputSchema>

export const ListTagsForDeliveryStreamOutputTagListSchema = Type.Array(TagSchema, {
  ref: 'ListTagsForDeliveryStreamOutputTagList',
  minItems: 0,
  maxItems: 50,
})

export type ListTagsForDeliveryStreamOutputTagList = Static<
  typeof ListTagsForDeliveryStreamOutputTagListSchema
>

export const ListTagsForDeliveryStreamOutputSchema = Type.Object(
  {
    Tags: Type.Intersect([
      ListTagsForDeliveryStreamOutputTagListSchema,
      Type.Any({
        description:
          'A list of tags associated with <code>DeliveryStreamName</code>, starting with the first tag after <code>ExclusiveStartTagKey</code> and up to the specified <code>Limit</code>.',
      }),
    ]),
    HasMoreTags: Type.Intersect([
      BooleanObjectSchema,
      Type.Any({
        description:
          'If this is <code>true</code> in the response, more tags are available. To list the remaining tags, set <code>ExclusiveStartTagKey</code> to the key of the last tag returned and call <code>ListTagsForDeliveryStream</code> again.',
      }),
    ]),
  },
  { ref: 'ListTagsForDeliveryStreamOutput' },
)

export type ListTagsForDeliveryStreamOutput = Static<typeof ListTagsForDeliveryStreamOutputSchema>

export const ListTagsForDeliveryStreamInputLimitSchema = Type.Integer({
  ref: 'ListTagsForDeliveryStreamInputLimit',
  minimum: 1,
  maximum: 50,
})

export type ListTagsForDeliveryStreamInputLimit = Static<
  typeof ListTagsForDeliveryStreamInputLimitSchema
>

export const ListTagsForDeliveryStreamInputSchema = Type.Object(
  {
    DeliveryStreamName: Type.Intersect([
      DeliveryStreamNameSchema,
      Type.Any({ description: 'The name of the delivery stream whose tags you want to list.' }),
    ]),
    ExclusiveStartTagKey: Type.Optional(
      Type.Intersect([
        TagKeySchema,
        Type.Any({
          description:
            'The key to use as the starting point for the list of tags. If you set this parameter, <code>ListTagsForDeliveryStream</code> gets all tags that occur after <code>ExclusiveStartTagKey</code>.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        ListTagsForDeliveryStreamInputLimitSchema,
        Type.Any({
          description:
            'The number of tags to return. If this number is less than the total number of tags associated with the delivery stream, <code>HasMoreTags</code> is set to <code>true</code> in the response. To list additional tags, set <code>ExclusiveStartTagKey</code> to the last key in the response. ',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForDeliveryStreamInput' },
)

export type ListTagsForDeliveryStreamInput = Static<typeof ListTagsForDeliveryStreamInputSchema>

export const PutResponseRecordIdSchema = Type.String({ ref: 'PutResponseRecordId', minLength: 1 })

export type PutResponseRecordId = Static<typeof PutResponseRecordIdSchema>

export const PutRecordOutputSchema = Type.Object(
  {
    RecordId: Type.Intersect([
      PutResponseRecordIdSchema,
      Type.Any({ description: 'The ID of the record.' }),
    ]),
    Encrypted: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description:
            'Indicates whether server-side encryption (SSE) was enabled during this operation.',
        }),
      ]),
    ),
  },
  { ref: 'PutRecordOutput' },
)

export type PutRecordOutput = Static<typeof PutRecordOutputSchema>

export const DataSchema = Type.String({ ref: 'Data', minLength: 0, maxLength: 1024000 })

export type Data = Static<typeof DataSchema>

export const RecordSchema = Type.Object(
  {
    Data: Type.Intersect([
      DataSchema,
      Type.Any({
        description:
          'The data blob, which is base64-encoded when the blob is serialized. The maximum size of the data blob, before base64-encoding, is 1,000 KiB.',
      }),
    ]),
  },
  { ref: 'Record', description: 'The unit of data in a delivery stream.' },
)

export type Record = Static<typeof RecordSchema>

export const PutRecordInputSchema = Type.Object(
  {
    DeliveryStreamName: Type.Intersect([
      DeliveryStreamNameSchema,
      Type.Any({ description: 'The name of the delivery stream.' }),
    ]),
    Record: Type.Intersect([RecordSchema, Type.Any({ description: 'The record.' })]),
  },
  { ref: 'PutRecordInput' },
)

export type PutRecordInput = Static<typeof PutRecordInputSchema>

export const ServiceUnavailableExceptionSchema = Type.Any({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = Static<typeof ServiceUnavailableExceptionSchema>

export const ErrorCodeSchema = Type.String({ ref: 'ErrorCode' })

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const ErrorMessageSchema = Type.String({ ref: 'ErrorMessage' })

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const PutRecordBatchResponseEntrySchema = Type.Object(
  {
    RecordId: Type.Optional(
      Type.Intersect([
        PutResponseRecordIdSchema,
        Type.Any({ description: 'The ID of the record.' }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({ description: 'The error code for an individual record result.' }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({ description: 'The error message for an individual record result.' }),
      ]),
    ),
  },
  {
    ref: 'PutRecordBatchResponseEntry',
    description:
      'Contains the result for an individual record from a <a>PutRecordBatch</a> request. If the record is successfully added to your delivery stream, it receives a record ID. If the record fails to be added to your delivery stream, the result includes an error code and an error message.',
  },
)

export type PutRecordBatchResponseEntry = Static<typeof PutRecordBatchResponseEntrySchema>

export const PutRecordBatchResponseEntryListSchema = Type.Array(PutRecordBatchResponseEntrySchema, {
  ref: 'PutRecordBatchResponseEntryList',
  minItems: 1,
  maxItems: 500,
})

export type PutRecordBatchResponseEntryList = Static<typeof PutRecordBatchResponseEntryListSchema>

export const PutRecordBatchOutputSchema = Type.Object(
  {
    FailedPutCount: Type.Intersect([
      NonNegativeIntegerObjectSchema,
      Type.Any({
        description:
          'The number of records that might have failed processing. This number might be greater than 0 even if the <a>PutRecordBatch</a> call succeeds. Check <code>FailedPutCount</code> to determine whether there are records that you need to resend.',
      }),
    ]),
    Encrypted: Type.Optional(
      Type.Intersect([
        BooleanObjectSchema,
        Type.Any({
          description:
            'Indicates whether server-side encryption (SSE) was enabled during this operation.',
        }),
      ]),
    ),
    RequestResponses: Type.Intersect([
      PutRecordBatchResponseEntryListSchema,
      Type.Any({
        description:
          'The results array. For each record, the index of the response element is the same as the index used in the request array.',
      }),
    ]),
  },
  { ref: 'PutRecordBatchOutput' },
)

export type PutRecordBatchOutput = Static<typeof PutRecordBatchOutputSchema>

export const PutRecordBatchRequestEntryListSchema = Type.Array(RecordSchema, {
  ref: 'PutRecordBatchRequestEntryList',
  minItems: 1,
  maxItems: 500,
})

export type PutRecordBatchRequestEntryList = Static<typeof PutRecordBatchRequestEntryListSchema>

export const PutRecordBatchInputSchema = Type.Object(
  {
    DeliveryStreamName: Type.Intersect([
      DeliveryStreamNameSchema,
      Type.Any({ description: 'The name of the delivery stream.' }),
    ]),
    Records: Type.Intersect([
      PutRecordBatchRequestEntryListSchema,
      Type.Any({ description: 'One or more records.' }),
    ]),
  },
  { ref: 'PutRecordBatchInput' },
)

export type PutRecordBatchInput = Static<typeof PutRecordBatchInputSchema>

export const StartDeliveryStreamEncryptionOutputSchema = Type.Object(
  {},
  { ref: 'StartDeliveryStreamEncryptionOutput' },
)

export type StartDeliveryStreamEncryptionOutput = Static<
  typeof StartDeliveryStreamEncryptionOutputSchema
>

export const StartDeliveryStreamEncryptionInputSchema = Type.Object(
  {
    DeliveryStreamName: Type.Intersect([
      DeliveryStreamNameSchema,
      Type.Any({
        description:
          'The name of the delivery stream for which you want to enable server-side encryption (SSE).',
      }),
    ]),
    DeliveryStreamEncryptionConfigurationInput: Type.Optional(
      Type.Intersect([
        DeliveryStreamEncryptionConfigurationInputSchema,
        Type.Any({
          description:
            'Used to specify the type and Amazon Resource Name (ARN) of the KMS key needed for Server-Side Encryption (SSE).',
        }),
      ]),
    ),
  },
  { ref: 'StartDeliveryStreamEncryptionInput' },
)

export type StartDeliveryStreamEncryptionInput = Static<
  typeof StartDeliveryStreamEncryptionInputSchema
>

export const StopDeliveryStreamEncryptionOutputSchema = Type.Object(
  {},
  { ref: 'StopDeliveryStreamEncryptionOutput' },
)

export type StopDeliveryStreamEncryptionOutput = Static<
  typeof StopDeliveryStreamEncryptionOutputSchema
>

export const StopDeliveryStreamEncryptionInputSchema = Type.Object(
  {
    DeliveryStreamName: Type.Intersect([
      DeliveryStreamNameSchema,
      Type.Any({
        description:
          'The name of the delivery stream for which you want to disable server-side encryption (SSE).',
      }),
    ]),
  },
  { ref: 'StopDeliveryStreamEncryptionInput' },
)

export type StopDeliveryStreamEncryptionInput = Static<
  typeof StopDeliveryStreamEncryptionInputSchema
>

export const TagDeliveryStreamOutputSchema = Type.Object({}, { ref: 'TagDeliveryStreamOutput' })

export type TagDeliveryStreamOutput = Static<typeof TagDeliveryStreamOutputSchema>

export const TagDeliveryStreamInputSchema = Type.Object(
  {
    DeliveryStreamName: Type.Intersect([
      DeliveryStreamNameSchema,
      Type.Any({
        description: 'The name of the delivery stream to which you want to add the tags.',
      }),
    ]),
    Tags: Type.Intersect([
      TagDeliveryStreamInputTagListSchema,
      Type.Any({ description: 'A set of key-value pairs to use to create the tags.' }),
    ]),
  },
  { ref: 'TagDeliveryStreamInput' },
)

export type TagDeliveryStreamInput = Static<typeof TagDeliveryStreamInputSchema>

export const UntagDeliveryStreamOutputSchema = Type.Object({}, { ref: 'UntagDeliveryStreamOutput' })

export type UntagDeliveryStreamOutput = Static<typeof UntagDeliveryStreamOutputSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 1,
  maxItems: 50,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagDeliveryStreamInputSchema = Type.Object(
  {
    DeliveryStreamName: Type.Intersect([
      DeliveryStreamNameSchema,
      Type.Any({ description: 'The name of the delivery stream.' }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({
        description:
          'A list of tag keys. Each corresponding tag is removed from the delivery stream.',
      }),
    ]),
  },
  { ref: 'UntagDeliveryStreamInput' },
)

export type UntagDeliveryStreamInput = Static<typeof UntagDeliveryStreamInputSchema>

export const UpdateDestinationOutputSchema = Type.Object({}, { ref: 'UpdateDestinationOutput' })

export type UpdateDestinationOutput = Static<typeof UpdateDestinationOutputSchema>

export const S3DestinationUpdateSchema = Type.Object(
  {
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
        }),
      ]),
    ),
    BucketARN: Type.Optional(
      Type.Intersect([
        BucketARNSchema,
        Type.Any({
          description:
            'The ARN of the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
        }),
      ]),
    ),
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({
          description:
            'The "YYYY/MM/DD/HH" time format prefix is automatically used for delivered Amazon S3 files. You can also specify a custom prefix, as described in <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
        }),
      ]),
    ),
    ErrorOutputPrefix: Type.Optional(
      Type.Intersect([
        ErrorOutputPrefixSchema,
        Type.Any({
          description:
            'A prefix that Kinesis Data Firehose evaluates and adds to failed records before writing them to S3. This prefix appears immediately following the bucket name. For information about how to specify this prefix, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
        }),
      ]),
    ),
    BufferingHints: Type.Optional(
      Type.Intersect([
        BufferingHintsSchema,
        Type.Any({
          description:
            'The buffering option. If no value is specified, <code>BufferingHints</code> object default values are used.',
        }),
      ]),
    ),
    CompressionFormat: Type.Optional(
      Type.Intersect([
        CompressionFormatSchema,
        Type.Any({
          description:
            '<p>The compression format. If no value is specified, the default is <code>UNCOMPRESSED</code>.</p> <p>The compression formats <code>SNAPPY</code> or <code>ZIP</code> cannot be specified for Amazon Redshift destinations because they are not supported by the Amazon Redshift <code>COPY</code> operation that reads from the S3 bucket.</p>',
        }),
      ]),
    ),
    EncryptionConfiguration: Type.Optional(
      Type.Intersect([
        EncryptionConfigurationSchema,
        Type.Any({
          description:
            'The encryption configuration. If no value is specified, the default is no encryption.',
        }),
      ]),
    ),
    CloudWatchLoggingOptions: Type.Optional(
      Type.Intersect([
        CloudWatchLoggingOptionsSchema,
        Type.Any({ description: 'The CloudWatch logging options for your delivery stream.' }),
      ]),
    ),
  },
  {
    ref: 'S3DestinationUpdate',
    description: 'Describes an update for a destination in Amazon S3.',
  },
)

export type S3DestinationUpdate = Static<typeof S3DestinationUpdateSchema>

export const ExtendedS3DestinationUpdateSchema = Type.Object(
  {
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
        }),
      ]),
    ),
    BucketARN: Type.Optional(
      Type.Intersect([
        BucketARNSchema,
        Type.Any({
          description:
            'The ARN of the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
        }),
      ]),
    ),
    Prefix: Type.Optional(
      Type.Intersect([
        PrefixSchema,
        Type.Any({
          description:
            'The "YYYY/MM/DD/HH" time format prefix is automatically used for delivered Amazon S3 files. You can also specify a custom prefix, as described in <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
        }),
      ]),
    ),
    ErrorOutputPrefix: Type.Optional(
      Type.Intersect([
        ErrorOutputPrefixSchema,
        Type.Any({
          description:
            'A prefix that Kinesis Data Firehose evaluates and adds to failed records before writing them to S3. This prefix appears immediately following the bucket name. For information about how to specify this prefix, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
        }),
      ]),
    ),
    BufferingHints: Type.Optional(
      Type.Intersect([BufferingHintsSchema, Type.Any({ description: 'The buffering option.' })]),
    ),
    CompressionFormat: Type.Optional(
      Type.Intersect([
        CompressionFormatSchema,
        Type.Any({
          description:
            'The compression format. If no value is specified, the default is <code>UNCOMPRESSED</code>. ',
        }),
      ]),
    ),
    EncryptionConfiguration: Type.Optional(
      Type.Intersect([
        EncryptionConfigurationSchema,
        Type.Any({
          description:
            'The encryption configuration. If no value is specified, the default is no encryption.',
        }),
      ]),
    ),
    CloudWatchLoggingOptions: Type.Optional(
      Type.Intersect([
        CloudWatchLoggingOptionsSchema,
        Type.Any({
          description: 'The Amazon CloudWatch logging options for your delivery stream.',
        }),
      ]),
    ),
    ProcessingConfiguration: Type.Optional(
      Type.Intersect([
        ProcessingConfigurationSchema,
        Type.Any({ description: 'The data processing configuration.' }),
      ]),
    ),
    S3BackupMode: Type.Optional(
      Type.Intersect([
        S3BackupModeSchema,
        Type.Any({
          description:
            "You can update a delivery stream to enable Amazon S3 backup if it is disabled. If backup is enabled, you can't update the delivery stream to disable it. ",
        }),
      ]),
    ),
    S3BackupUpdate: Type.Optional(
      Type.Intersect([
        S3DestinationUpdateSchema,
        Type.Any({ description: 'The Amazon S3 destination for backup.' }),
      ]),
    ),
    DataFormatConversionConfiguration: Type.Optional(
      Type.Intersect([
        DataFormatConversionConfigurationSchema,
        Type.Any({
          description:
            'The serializer, deserializer, and schema for converting data from the JSON format to the Parquet or ORC format before writing it to Amazon S3.',
        }),
      ]),
    ),
    DynamicPartitioningConfiguration: Type.Optional(
      Type.Intersect([
        DynamicPartitioningConfigurationSchema,
        Type.Any({
          description:
            'The configuration of the dynamic partitioning mechanism that creates smaller data sets from the streaming data by partitioning it based on partition keys. Currently, dynamic partitioning is only supported for Amazon S3 destinations. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ExtendedS3DestinationUpdate',
    description: 'Describes an update for a destination in Amazon S3.',
  },
)

export type ExtendedS3DestinationUpdate = Static<typeof ExtendedS3DestinationUpdateSchema>

export const RedshiftDestinationUpdateSchema = Type.Object(
  {
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
        }),
      ]),
    ),
    ClusterJDBCURL: Type.Optional(
      Type.Intersect([
        ClusterJDBCURLSchema,
        Type.Any({ description: 'The database connection string.' }),
      ]),
    ),
    CopyCommand: Type.Optional(
      Type.Intersect([
        CopyCommandSchema,
        Type.Any({ description: 'The <code>COPY</code> command.' }),
      ]),
    ),
    Username: Type.Optional(
      Type.Intersect([UsernameSchema, Type.Any({ description: 'The name of the user.' })]),
    ),
    Password: Type.Optional(
      Type.Intersect([PasswordSchema, Type.Any({ description: 'The user password.' })]),
    ),
    RetryOptions: Type.Optional(
      Type.Intersect([
        RedshiftRetryOptionsSchema,
        Type.Any({
          description:
            'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon Redshift. Default value is 3600 (60 minutes).',
        }),
      ]),
    ),
    S3Update: Type.Optional(
      Type.Intersect([
        S3DestinationUpdateSchema,
        Type.Any({
          description:
            "<p>The Amazon S3 destination.</p> <p>The compression formats <code>SNAPPY</code> or <code>ZIP</code> cannot be specified in <code>RedshiftDestinationUpdate.S3Update</code> because the Amazon Redshift <code>COPY</code> operation that reads from the S3 bucket doesn't support these compression formats.</p>",
        }),
      ]),
    ),
    ProcessingConfiguration: Type.Optional(
      Type.Intersect([
        ProcessingConfigurationSchema,
        Type.Any({ description: 'The data processing configuration.' }),
      ]),
    ),
    S3BackupMode: Type.Optional(
      Type.Intersect([
        RedshiftS3BackupModeSchema,
        Type.Any({
          description:
            "You can update a delivery stream to enable Amazon S3 backup if it is disabled. If backup is enabled, you can't update the delivery stream to disable it. ",
        }),
      ]),
    ),
    S3BackupUpdate: Type.Optional(
      Type.Intersect([
        S3DestinationUpdateSchema,
        Type.Any({ description: 'The Amazon S3 destination for backup.' }),
      ]),
    ),
    CloudWatchLoggingOptions: Type.Optional(
      Type.Intersect([
        CloudWatchLoggingOptionsSchema,
        Type.Any({
          description: 'The Amazon CloudWatch logging options for your delivery stream.',
        }),
      ]),
    ),
  },
  {
    ref: 'RedshiftDestinationUpdate',
    description: 'Describes an update for a destination in Amazon Redshift.',
  },
)

export type RedshiftDestinationUpdate = Static<typeof RedshiftDestinationUpdateSchema>

export const ElasticsearchDestinationUpdateSchema = Type.Object(
  {
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM role to be assumed by Kinesis Data Firehose for calling the Amazon ES Configuration API and for indexing documents. For more information, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/controlling-access.html#using-iam-s3">Grant Kinesis Data Firehose Access to an Amazon S3 Destination</a> and <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
        }),
      ]),
    ),
    DomainARN: Type.Optional(
      Type.Intersect([
        ElasticsearchDomainARNSchema,
        Type.Any({
          description:
            '<p>The ARN of the Amazon ES domain. The IAM role must have permissions for <code>DescribeDomain</code>, <code>DescribeDomains</code>, and <code>DescribeDomainConfig</code> after assuming the IAM role specified in <code>RoleARN</code>. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.</p> <p>Specify either <code>ClusterEndpoint</code> or <code>DomainARN</code>.</p>',
        }),
      ]),
    ),
    ClusterEndpoint: Type.Optional(
      Type.Intersect([
        ElasticsearchClusterEndpointSchema,
        Type.Any({
          description:
            'The endpoint to use when communicating with the cluster. Specify either this <code>ClusterEndpoint</code> or the <code>DomainARN</code> field.',
        }),
      ]),
    ),
    IndexName: Type.Optional(
      Type.Intersect([
        ElasticsearchIndexNameSchema,
        Type.Any({ description: 'The Elasticsearch index name.' }),
      ]),
    ),
    TypeName: Type.Optional(
      Type.Intersect([
        ElasticsearchTypeNameSchema,
        Type.Any({
          description:
            '<p>The Elasticsearch type name. For Elasticsearch 6.x, there can be only one type per index. If you try to specify a new type for an existing index that already has another type, Kinesis Data Firehose returns an error during runtime.</p> <p>If you upgrade Elasticsearch from 6.x to 7.x and don’t update your delivery stream, Kinesis Data Firehose still delivers data to Elasticsearch with the old index name and type name. If you want to update your delivery stream with a new index name, provide an empty string for <code>TypeName</code>. </p>',
        }),
      ]),
    ),
    IndexRotationPeriod: Type.Optional(
      Type.Intersect([
        ElasticsearchIndexRotationPeriodSchema,
        Type.Any({
          description:
            'The Elasticsearch index rotation period. Index rotation appends a timestamp to <code>IndexName</code> to facilitate the expiration of old data. For more information, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/basic-deliver.html#es-index-rotation">Index Rotation for the Amazon ES Destination</a>. Default value is <code>OneDay</code>.',
        }),
      ]),
    ),
    BufferingHints: Type.Optional(
      Type.Intersect([
        ElasticsearchBufferingHintsSchema,
        Type.Any({
          description:
            'The buffering options. If no value is specified, <code>ElasticsearchBufferingHints</code> object default values are used. ',
        }),
      ]),
    ),
    RetryOptions: Type.Optional(
      Type.Intersect([
        ElasticsearchRetryOptionsSchema,
        Type.Any({
          description:
            'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon ES. The default value is 300 (5 minutes).',
        }),
      ]),
    ),
    S3Update: Type.Optional(
      Type.Intersect([
        S3DestinationUpdateSchema,
        Type.Any({ description: 'The Amazon S3 destination.' }),
      ]),
    ),
    ProcessingConfiguration: Type.Optional(
      Type.Intersect([
        ProcessingConfigurationSchema,
        Type.Any({ description: 'The data processing configuration.' }),
      ]),
    ),
    CloudWatchLoggingOptions: Type.Optional(
      Type.Intersect([
        CloudWatchLoggingOptionsSchema,
        Type.Any({ description: 'The CloudWatch logging options for your delivery stream.' }),
      ]),
    ),
  },
  {
    ref: 'ElasticsearchDestinationUpdate',
    description: 'Describes an update for a destination in Amazon ES.',
  },
)

export type ElasticsearchDestinationUpdate = Static<typeof ElasticsearchDestinationUpdateSchema>

export const AmazonopensearchserviceDestinationUpdateSchema = Type.Object(
  {
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM role to be assumed by Kinesis Data Firehose for calling the Amazon OpenSearch Service Configuration API and for indexing documents. ',
        }),
      ]),
    ),
    DomainARN: Type.Optional(
      Type.Intersect([
        AmazonopensearchserviceDomainARNSchema,
        Type.Any({
          description:
            'The ARN of the Amazon OpenSearch Service domain. The IAM role must have permissions for DescribeDomain, DescribeDomains, and DescribeDomainConfig after assuming the IAM role specified in RoleARN.',
        }),
      ]),
    ),
    ClusterEndpoint: Type.Optional(
      Type.Intersect([
        AmazonopensearchserviceClusterEndpointSchema,
        Type.Any({
          description:
            'The endpoint to use when communicating with the cluster. Specify either this ClusterEndpoint or the DomainARN field. ',
        }),
      ]),
    ),
    IndexName: Type.Optional(
      Type.Intersect([
        AmazonopensearchserviceIndexNameSchema,
        Type.Any({ description: 'The Amazon OpenSearch Service index name.' }),
      ]),
    ),
    TypeName: Type.Optional(
      Type.Intersect([
        AmazonopensearchserviceTypeNameSchema,
        Type.Any({
          description:
            '<p>The Amazon OpenSearch Service type name. For Elasticsearch 6.x, there can be only one type per index. If you try to specify a new type for an existing index that already has another type, Kinesis Data Firehose returns an error during runtime. </p> <p>If you upgrade Elasticsearch from 6.x to 7.x and don’t update your delivery stream, Kinesis Data Firehose still delivers data to Elasticsearch with the old index name and type name. If you want to update your delivery stream with a new index name, provide an empty string for TypeName. </p>',
        }),
      ]),
    ),
    IndexRotationPeriod: Type.Optional(
      Type.Intersect([
        AmazonopensearchserviceIndexRotationPeriodSchema,
        Type.Any({
          description:
            'The Amazon OpenSearch Service index rotation period. Index rotation appends a timestamp to IndexName to facilitate the expiration of old data.',
        }),
      ]),
    ),
    BufferingHints: Type.Optional(
      Type.Intersect([
        AmazonopensearchserviceBufferingHintsSchema,
        Type.Any({
          description:
            'The buffering options. If no value is specified, AmazonopensearchBufferingHints object default values are used. ',
        }),
      ]),
    ),
    RetryOptions: Type.Optional(
      Type.Intersect([
        AmazonopensearchserviceRetryOptionsSchema,
        Type.Any({
          description:
            'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon OpenSearch Service. The default value is 300 (5 minutes). ',
        }),
      ]),
    ),
    S3Update: Type.Optional(S3DestinationUpdateSchema),
    ProcessingConfiguration: Type.Optional(ProcessingConfigurationSchema),
    CloudWatchLoggingOptions: Type.Optional(CloudWatchLoggingOptionsSchema),
  },
  {
    ref: 'AmazonopensearchserviceDestinationUpdate',
    description: 'Describes an update for a destination in Amazon OpenSearch Service.',
  },
)

export type AmazonopensearchserviceDestinationUpdate = Static<
  typeof AmazonopensearchserviceDestinationUpdateSchema
>

export const SplunkDestinationUpdateSchema = Type.Object(
  {
    HECEndpoint: Type.Optional(
      Type.Intersect([
        HECEndpointSchema,
        Type.Any({
          description:
            'The HTTP Event Collector (HEC) endpoint to which Kinesis Data Firehose sends your data.',
        }),
      ]),
    ),
    HECEndpointType: Type.Optional(
      Type.Intersect([
        HECEndpointTypeSchema,
        Type.Any({ description: 'This type can be either "Raw" or "Event."' }),
      ]),
    ),
    HECToken: Type.Optional(
      Type.Intersect([
        HECTokenSchema,
        Type.Any({
          description:
            'A GUID that you obtain from your Splunk cluster when you create a new HEC endpoint.',
        }),
      ]),
    ),
    HECAcknowledgmentTimeoutInSeconds: Type.Optional(
      Type.Intersect([
        HECAcknowledgmentTimeoutInSecondsSchema,
        Type.Any({
          description:
            'The amount of time that Kinesis Data Firehose waits to receive an acknowledgment from Splunk after it sends data. At the end of the timeout period, Kinesis Data Firehose either tries to send the data again or considers it an error, based on your retry settings.',
        }),
      ]),
    ),
    RetryOptions: Type.Optional(
      Type.Intersect([
        SplunkRetryOptionsSchema,
        Type.Any({
          description:
            "The retry behavior in case Kinesis Data Firehose is unable to deliver data to Splunk or if it doesn't receive an acknowledgment of receipt from Splunk.",
        }),
      ]),
    ),
    S3BackupMode: Type.Optional(
      Type.Intersect([
        SplunkS3BackupModeSchema,
        Type.Any({
          description:
            "<p>Specifies how you want Kinesis Data Firehose to back up documents to Amazon S3. When set to <code>FailedDocumentsOnly</code>, Kinesis Data Firehose writes any data that could not be indexed to the configured Amazon S3 destination. When set to <code>AllEvents</code>, Kinesis Data Firehose delivers all incoming records to Amazon S3, and also writes failed documents to Amazon S3. The default value is <code>FailedEventsOnly</code>.</p> <p>You can update this backup mode from <code>FailedEventsOnly</code> to <code>AllEvents</code>. You can't update it from <code>AllEvents</code> to <code>FailedEventsOnly</code>.</p>",
        }),
      ]),
    ),
    S3Update: Type.Optional(
      Type.Intersect([
        S3DestinationUpdateSchema,
        Type.Any({
          description: 'Your update to the configuration of the backup Amazon S3 location.',
        }),
      ]),
    ),
    ProcessingConfiguration: Type.Optional(
      Type.Intersect([
        ProcessingConfigurationSchema,
        Type.Any({ description: 'The data processing configuration.' }),
      ]),
    ),
    CloudWatchLoggingOptions: Type.Optional(
      Type.Intersect([
        CloudWatchLoggingOptionsSchema,
        Type.Any({
          description: 'The Amazon CloudWatch logging options for your delivery stream.',
        }),
      ]),
    ),
  },
  {
    ref: 'SplunkDestinationUpdate',
    description: 'Describes an update for a destination in Splunk.',
  },
)

export type SplunkDestinationUpdate = Static<typeof SplunkDestinationUpdateSchema>

export const HttpEndpointDestinationUpdateSchema = Type.Object(
  {
    EndpointConfiguration: Type.Optional(
      Type.Intersect([
        HttpEndpointConfigurationSchema,
        Type.Any({ description: 'Describes the configuration of the HTTP endpoint destination.' }),
      ]),
    ),
    BufferingHints: Type.Optional(
      Type.Intersect([
        HttpEndpointBufferingHintsSchema,
        Type.Any({
          description:
            'Describes buffering options that can be applied to the data before it is delivered to the HTTPS endpoint destination. Kinesis Data Firehose teats these options as hints, and it might choose to use more optimal values. The <code>SizeInMBs</code> and <code>IntervalInSeconds</code> parameters are optional. However, if specify a value for one of them, you must also provide a value for the other. ',
        }),
      ]),
    ),
    CloudWatchLoggingOptions: Type.Optional(CloudWatchLoggingOptionsSchema),
    RequestConfiguration: Type.Optional(
      Type.Intersect([
        HttpEndpointRequestConfigurationSchema,
        Type.Any({
          description:
            'The configuration of the request sent to the HTTP endpoint specified as the destination.',
        }),
      ]),
    ),
    ProcessingConfiguration: Type.Optional(ProcessingConfigurationSchema),
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            'Kinesis Data Firehose uses this IAM role for all the permissions that the delivery stream needs.',
        }),
      ]),
    ),
    RetryOptions: Type.Optional(
      Type.Intersect([
        HttpEndpointRetryOptionsSchema,
        Type.Any({
          description:
            "Describes the retry behavior in case Kinesis Data Firehose is unable to deliver data to the specified HTTP endpoint destination, or if it doesn't receive a valid acknowledgment of receipt from the specified HTTP endpoint destination.",
        }),
      ]),
    ),
    S3BackupMode: Type.Optional(
      Type.Intersect([
        HttpEndpointS3BackupModeSchema,
        Type.Any({
          description:
            'Describes the S3 bucket backup options for the data that Kinesis Firehose delivers to the HTTP endpoint destination. You can back up all documents (<code>AllData</code>) or only the documents that Kinesis Data Firehose could not deliver to the specified HTTP endpoint destination (<code>FailedDataOnly</code>).',
        }),
      ]),
    ),
    S3Update: Type.Optional(S3DestinationUpdateSchema),
  },
  {
    ref: 'HttpEndpointDestinationUpdate',
    description: 'Updates the specified HTTP endpoint destination.',
  },
)

export type HttpEndpointDestinationUpdate = Static<typeof HttpEndpointDestinationUpdateSchema>

export const AmazonOpenSearchServerlessDestinationUpdateSchema = Type.Object(
  {
    RoleARN: Type.Optional(
      Type.Intersect([
        RoleARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the IAM role to be assumed by Kinesis Data Firehose for calling the Serverless offering for Amazon OpenSearch Service Configuration API and for indexing documents.',
        }),
      ]),
    ),
    CollectionEndpoint: Type.Optional(
      Type.Intersect([
        AmazonOpenSearchServerlessCollectionEndpointSchema,
        Type.Any({
          description:
            'The endpoint to use when communicating with the collection in the Serverless offering for Amazon OpenSearch Service.',
        }),
      ]),
    ),
    IndexName: Type.Optional(
      Type.Intersect([
        AmazonOpenSearchServerlessIndexNameSchema,
        Type.Any({
          description: 'The Serverless offering for Amazon OpenSearch Service index name.',
        }),
      ]),
    ),
    BufferingHints: Type.Optional(
      Type.Intersect([
        AmazonOpenSearchServerlessBufferingHintsSchema,
        Type.Any({
          description:
            'The buffering options. If no value is specified, AmazonopensearchBufferingHints object default values are used.',
        }),
      ]),
    ),
    RetryOptions: Type.Optional(
      Type.Intersect([
        AmazonOpenSearchServerlessRetryOptionsSchema,
        Type.Any({
          description:
            'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to the Serverless offering for Amazon OpenSearch Service. The default value is 300 (5 minutes).',
        }),
      ]),
    ),
    S3Update: Type.Optional(S3DestinationUpdateSchema),
    ProcessingConfiguration: Type.Optional(ProcessingConfigurationSchema),
    CloudWatchLoggingOptions: Type.Optional(CloudWatchLoggingOptionsSchema),
  },
  {
    ref: 'AmazonOpenSearchServerlessDestinationUpdate',
    description:
      'Describes an update for a destination in the Serverless offering for Amazon OpenSearch Service.',
  },
)

export type AmazonOpenSearchServerlessDestinationUpdate = Static<
  typeof AmazonOpenSearchServerlessDestinationUpdateSchema
>

export const UpdateDestinationInputSchema = Type.Object(
  {
    DeliveryStreamName: Type.Intersect([
      DeliveryStreamNameSchema,
      Type.Any({ description: 'The name of the delivery stream.' }),
    ]),
    CurrentDeliveryStreamVersionId: Type.Intersect([
      DeliveryStreamVersionIdSchema,
      Type.Any({
        description:
          'Obtain this value from the <code>VersionId</code> result of <a>DeliveryStreamDescription</a>. This value is required, and helps the service perform conditional operations. For example, if there is an interleaving update and this value is null, then the update destination fails. After the update is successful, the <code>VersionId</code> value is updated. The service then performs a merge of the old configuration with the new configuration.',
      }),
    ]),
    DestinationId: Type.Intersect([
      DestinationIdSchema,
      Type.Any({ description: 'The ID of the destination.' }),
    ]),
    S3DestinationUpdate: Type.Optional(
      Type.Intersect([
        S3DestinationUpdateSchema,
        Type.Any({
          description: '[Deprecated] Describes an update for a destination in Amazon S3.',
          deprecated: true,
        }),
      ]),
    ),
    ExtendedS3DestinationUpdate: Type.Optional(
      Type.Intersect([
        ExtendedS3DestinationUpdateSchema,
        Type.Any({ description: 'Describes an update for a destination in Amazon S3.' }),
      ]),
    ),
    RedshiftDestinationUpdate: Type.Optional(
      Type.Intersect([
        RedshiftDestinationUpdateSchema,
        Type.Any({ description: 'Describes an update for a destination in Amazon Redshift.' }),
      ]),
    ),
    ElasticsearchDestinationUpdate: Type.Optional(
      Type.Intersect([
        ElasticsearchDestinationUpdateSchema,
        Type.Any({ description: 'Describes an update for a destination in Amazon ES.' }),
      ]),
    ),
    AmazonopensearchserviceDestinationUpdate: Type.Optional(
      Type.Intersect([
        AmazonopensearchserviceDestinationUpdateSchema,
        Type.Any({
          description: 'Describes an update for a destination in Amazon OpenSearch Service.',
        }),
      ]),
    ),
    SplunkDestinationUpdate: Type.Optional(
      Type.Intersect([
        SplunkDestinationUpdateSchema,
        Type.Any({ description: 'Describes an update for a destination in Splunk.' }),
      ]),
    ),
    HttpEndpointDestinationUpdate: Type.Optional(
      Type.Intersect([
        HttpEndpointDestinationUpdateSchema,
        Type.Any({
          description: 'Describes an update to the specified HTTP endpoint destination.',
        }),
      ]),
    ),
    AmazonOpenSearchServerlessDestinationUpdate: Type.Optional(
      Type.Intersect([
        AmazonOpenSearchServerlessDestinationUpdateSchema,
        Type.Any({
          description:
            'Describes an update for a destination in the Serverless offering for Amazon OpenSearch Service.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDestinationInput' },
)

export type UpdateDestinationInput = Static<typeof UpdateDestinationInputSchema>

export const ConcurrentModificationExceptionSchema = Type.Any({
  ref: 'ConcurrentModificationException',
})

export type ConcurrentModificationException = Static<typeof ConcurrentModificationExceptionSchema>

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
