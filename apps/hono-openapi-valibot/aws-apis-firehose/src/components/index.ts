import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const DeliveryStreamARNSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'DeliveryStreamARN' }),
)

export type DeliveryStreamARN = v.InferOutput<typeof DeliveryStreamARNSchema>

export const CreateDeliveryStreamOutputSchema = v.pipe(
  v.partial(
    v.object({
      DeliveryStreamARN: v.intersect([
        DeliveryStreamARNSchema,
        v.pipe(v.any(), v.description('The ARN of the delivery stream.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateDeliveryStreamOutput' }),
)

export type CreateDeliveryStreamOutput = v.InferOutput<typeof CreateDeliveryStreamOutputSchema>

export const DeliveryStreamNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'DeliveryStreamName' }),
)

export type DeliveryStreamName = v.InferOutput<typeof DeliveryStreamNameSchema>

export const DeliveryStreamTypeSchema = v.pipe(
  v.picklist(['DirectPut', 'KinesisStreamAsSource']),
  v.metadata({ ref: 'DeliveryStreamType' }),
)

export type DeliveryStreamType = v.InferOutput<typeof DeliveryStreamTypeSchema>

export const KinesisStreamARNSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'KinesisStreamARN' }),
)

export type KinesisStreamARN = v.InferOutput<typeof KinesisStreamARNSchema>

export const RoleARNSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'RoleARN' }),
)

export type RoleARN = v.InferOutput<typeof RoleARNSchema>

export const KinesisStreamSourceConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      KinesisStreamARN: v.intersect([
        KinesisStreamARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the source Kinesis data stream. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kinesis-streams">Amazon Kinesis Data Streams ARN Format</a>.',
          ),
        ),
      ]),
      RoleARN: v.intersect([
        RoleARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the role that provides access to the source Kinesis data stream. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-iam">Amazon Web Services Identity and Access Management (IAM) ARN Format</a>.',
          ),
        ),
      ]),
    }),
    v.description(
      'The stream and role Amazon Resource Names (ARNs) for a Kinesis data stream used as the source for a delivery stream.',
    ),
  ),
  v.metadata({ ref: 'KinesisStreamSourceConfiguration' }),
)

export type KinesisStreamSourceConfiguration = v.InferOutput<
  typeof KinesisStreamSourceConfigurationSchema
>

export const AWSKMSKeyARNSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'AWSKMSKeyARN' }),
)

export type AWSKMSKeyARN = v.InferOutput<typeof AWSKMSKeyARNSchema>

export const KeyTypeSchema = v.pipe(
  v.picklist(['AWS_OWNED_CMK', 'CUSTOMER_MANAGED_CMK']),
  v.metadata({ ref: 'KeyType' }),
)

export type KeyType = v.InferOutput<typeof KeyTypeSchema>

export const DeliveryStreamEncryptionConfigurationInputSchema = v.pipe(
  v.pipe(
    v.object({
      KeyARN: v.optional(
        v.intersect([
          AWSKMSKeyARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'If you set <code>KeyType</code> to <code>CUSTOMER_MANAGED_CMK</code>, you must specify the Amazon Resource Name (ARN) of the CMK. If you set <code>KeyType</code> to <code>Amazon Web Services_OWNED_CMK</code>, Kinesis Data Firehose uses a service-account CMK.',
            ),
          ),
        ]),
      ),
      KeyType: v.intersect([
        KeyTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates the type of customer master key (CMK) to use for encryption. The default setting is <code>Amazon Web Services_OWNED_CMK</code>. For more information about CMKs, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#master_keys">Customer Master Keys (CMKs)</a>. When you invoke <a>CreateDeliveryStream</a> or <a>StartDeliveryStreamEncryption</a> with <code>KeyType</code> set to CUSTOMER_MANAGED_CMK, Kinesis Data Firehose invokes the Amazon KMS operation <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_CreateGrant.html">CreateGrant</a> to create a grant that allows the Kinesis Data Firehose service to use the customer managed CMK to perform encryption and decryption. Kinesis Data Firehose manages that grant. </p> <p>When you invoke <a>StartDeliveryStreamEncryption</a> to change the CMK for a delivery stream that is encrypted with a customer managed CMK, Kinesis Data Firehose schedules the grant it had on the old CMK for retirement.</p> <p>You can use a CMK of type CUSTOMER_MANAGED_CMK to encrypt up to 500 delivery streams. If a <a>CreateDeliveryStream</a> or <a>StartDeliveryStreamEncryption</a> operation exceeds this limit, Kinesis Data Firehose throws a <code>LimitExceededException</code>. </p> <important> <p>To encrypt your delivery stream, use symmetric CMKs. Kinesis Data Firehose doesn\'t support asymmetric CMKs. For information about symmetric and asymmetric CMKs, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/symm-asymm-concepts.html">About Symmetric and Asymmetric CMKs</a> in the Amazon Web Services Key Management Service developer guide.</p> </important>',
          ),
        ),
      ]),
    }),
    v.description(
      'Specifies the type and Amazon Resource Name (ARN) of the CMK to use for Server-Side Encryption (SSE). ',
    ),
  ),
  v.metadata({ ref: 'DeliveryStreamEncryptionConfigurationInput' }),
)

export type DeliveryStreamEncryptionConfigurationInput = v.InferOutput<
  typeof DeliveryStreamEncryptionConfigurationInputSchema
>

export const BucketARNSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'BucketARN' }),
)

export type BucketARN = v.InferOutput<typeof BucketARNSchema>

export const PrefixSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(1024)),
  v.metadata({ ref: 'Prefix' }),
)

export type Prefix = v.InferOutput<typeof PrefixSchema>

export const ErrorOutputPrefixSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(1024)),
  v.metadata({ ref: 'ErrorOutputPrefix' }),
)

export type ErrorOutputPrefix = v.InferOutput<typeof ErrorOutputPrefixSchema>

export const SizeInMBsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(128)),
  v.metadata({ ref: 'SizeInMBs' }),
)

export type SizeInMBs = v.InferOutput<typeof SizeInMBsSchema>

export const IntervalInSecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(900)),
  v.metadata({ ref: 'IntervalInSeconds' }),
)

export type IntervalInSeconds = v.InferOutput<typeof IntervalInSecondsSchema>

export const BufferingHintsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SizeInMBs: v.intersect([
          SizeInMBsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Buffer incoming data to the specified size, in MiBs, before delivering it to the destination. The default value is 5. This parameter is optional but if you specify a value for it, you must also specify a value for <code>IntervalInSeconds</code>, and vice versa.</p> <p>We recommend setting this parameter to a value greater than the amount of data you typically ingest into the delivery stream in 10 seconds. For example, if you typically ingest data at 1 MiB/sec, the value should be 10 MiB or higher.</p>',
            ),
          ),
        ]),
        IntervalInSeconds: v.intersect([
          IntervalInSecondsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Buffer incoming data for the specified period of time, in seconds, before delivering it to the destination. The default value is 300. This parameter is optional but if you specify a value for it, you must also specify a value for <code>SizeInMBs</code>, and vice versa.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes hints for the buffering to perform before delivering data to the destination. These options are treated as hints, and therefore Kinesis Data Firehose might choose to use different values when it is optimal. The <code>SizeInMBs</code> and <code>IntervalInSeconds</code> parameters are optional. However, if specify a value for one of them, you must also provide a value for the other.',
    ),
  ),
  v.metadata({ ref: 'BufferingHints' }),
)

export type BufferingHints = v.InferOutput<typeof BufferingHintsSchema>

export const CompressionFormatSchema = v.pipe(
  v.picklist(['UNCOMPRESSED', 'GZIP', 'ZIP', 'Snappy', 'HADOOP_SNAPPY']),
  v.metadata({ ref: 'CompressionFormat' }),
)

export type CompressionFormat = v.InferOutput<typeof CompressionFormatSchema>

export const NoEncryptionConfigSchema = v.pipe(
  v.literal('NoEncryption'),
  v.metadata({ ref: 'NoEncryptionConfig' }),
)

export type NoEncryptionConfig = v.InferOutput<typeof NoEncryptionConfigSchema>

export const KMSEncryptionConfigSchema = v.pipe(
  v.pipe(
    v.object({
      AWSKMSKeyARN: v.intersect([
        AWSKMSKeyARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the encryption key. Must belong to the same Amazon Web Services Region as the destination Amazon S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
          ),
        ),
      ]),
    }),
    v.description('Describes an encryption key for a destination in Amazon S3.'),
  ),
  v.metadata({ ref: 'KMSEncryptionConfig' }),
)

export type KMSEncryptionConfig = v.InferOutput<typeof KMSEncryptionConfigSchema>

export const EncryptionConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        NoEncryptionConfig: v.intersect([
          NoEncryptionConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifically override existing encryption information to ensure that no encryption is used.',
            ),
          ),
        ]),
        KMSEncryptionConfig: v.intersect([
          KMSEncryptionConfigSchema,
          v.pipe(v.any(), v.description('The encryption key.')),
        ]),
      }),
    ),
    v.description('Describes the encryption for a destination in Amazon S3.'),
  ),
  v.metadata({ ref: 'EncryptionConfiguration' }),
)

export type EncryptionConfiguration = v.InferOutput<typeof EncryptionConfigurationSchema>

export const BooleanObjectSchema = v.pipe(v.boolean(), v.metadata({ ref: 'BooleanObject' }))

export type BooleanObject = v.InferOutput<typeof BooleanObjectSchema>

export const LogGroupNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\.\-_\/#A-Za-z0-9]*/), v.minCodePoints(0), v.maxCodePoints(512)),
  v.metadata({ ref: 'LogGroupName' }),
)

export type LogGroupName = v.InferOutput<typeof LogGroupNameSchema>

export const LogStreamNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[^:*]*/), v.minCodePoints(0), v.maxCodePoints(512)),
  v.metadata({ ref: 'LogStreamName' }),
)

export type LogStreamName = v.InferOutput<typeof LogStreamNameSchema>

export const CloudWatchLoggingOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Enabled: v.intersect([
          BooleanObjectSchema,
          v.pipe(v.any(), v.description('Enables or disables CloudWatch logging.')),
        ]),
        LogGroupName: v.intersect([
          LogGroupNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The CloudWatch group name for logging. This value is required if CloudWatch logging is enabled.',
            ),
          ),
        ]),
        LogStreamName: v.intersect([
          LogStreamNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The CloudWatch log stream name for logging. This value is required if CloudWatch logging is enabled.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes the Amazon CloudWatch logging options for your delivery stream.'),
  ),
  v.metadata({ ref: 'CloudWatchLoggingOptions' }),
)

export type CloudWatchLoggingOptions = v.InferOutput<typeof CloudWatchLoggingOptionsSchema>

export const S3DestinationConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      RoleARN: v.intersect([
        RoleARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
          ),
        ),
      ]),
      BucketARN: v.intersect([
        BucketARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
          ),
        ),
      ]),
      Prefix: v.optional(
        v.intersect([
          PrefixSchema,
          v.pipe(
            v.any(),
            v.description(
              'The "YYYY/MM/DD/HH" time format prefix is automatically used for delivered Amazon S3 files. You can also specify a custom prefix, as described in <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
            ),
          ),
        ]),
      ),
      ErrorOutputPrefix: v.optional(
        v.intersect([
          ErrorOutputPrefixSchema,
          v.pipe(
            v.any(),
            v.description(
              'A prefix that Kinesis Data Firehose evaluates and adds to failed records before writing them to S3. This prefix appears immediately following the bucket name. For information about how to specify this prefix, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
            ),
          ),
        ]),
      ),
      BufferingHints: v.optional(
        v.intersect([
          BufferingHintsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The buffering option. If no value is specified, <code>BufferingHints</code> object default values are used.',
            ),
          ),
        ]),
      ),
      CompressionFormat: v.optional(
        v.intersect([
          CompressionFormatSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The compression format. If no value is specified, the default is <code>UNCOMPRESSED</code>.</p> <p>The compression formats <code>SNAPPY</code> or <code>ZIP</code> cannot be specified for Amazon Redshift destinations because they are not supported by the Amazon Redshift <code>COPY</code> operation that reads from the S3 bucket.</p>',
            ),
          ),
        ]),
      ),
      EncryptionConfiguration: v.optional(
        v.intersect([
          EncryptionConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The encryption configuration. If no value is specified, the default is no encryption.',
            ),
          ),
        ]),
      ),
      CloudWatchLoggingOptions: v.optional(
        v.intersect([
          CloudWatchLoggingOptionsSchema,
          v.pipe(
            v.any(),
            v.description('The CloudWatch logging options for your delivery stream.'),
          ),
        ]),
      ),
    }),
    v.description('Describes the configuration of a destination in Amazon S3.'),
  ),
  v.metadata({ ref: 'S3DestinationConfiguration' }),
)

export type S3DestinationConfiguration = v.InferOutput<typeof S3DestinationConfigurationSchema>

export const ProcessorTypeSchema = v.pipe(
  v.picklist(['RecordDeAggregation', 'Lambda', 'MetadataExtraction', 'AppendDelimiterToRecord']),
  v.metadata({ ref: 'ProcessorType' }),
)

export type ProcessorType = v.InferOutput<typeof ProcessorTypeSchema>

export const ProcessorParameterNameSchema = v.pipe(
  v.picklist([
    'LambdaArn',
    'NumberOfRetries',
    'MetadataExtractionQuery',
    'JsonParsingEngine',
    'RoleArn',
    'BufferSizeInMBs',
    'BufferIntervalInSeconds',
    'SubRecordType',
    'Delimiter',
  ]),
  v.metadata({ ref: 'ProcessorParameterName' }),
)

export type ProcessorParameterName = v.InferOutput<typeof ProcessorParameterNameSchema>

export const ProcessorParameterValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(?!\s*$).+/), v.minCodePoints(1), v.maxCodePoints(5120)),
  v.metadata({ ref: 'ProcessorParameterValue' }),
)

export type ProcessorParameterValue = v.InferOutput<typeof ProcessorParameterValueSchema>

export const ProcessorParameterSchema = v.pipe(
  v.pipe(
    v.object({
      ParameterName: v.intersect([
        ProcessorParameterNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the parameter. Currently the following default values are supported: 3 for <code>NumberOfRetries</code> and 60 for the <code>BufferIntervalInSeconds</code>. The <code>BufferSizeInMBs</code> ranges between 0.2 MB and up to 3MB. The default buffering hint is 1MB for all destinations, except Splunk. For Splunk, the default buffering hint is 256 KB. ',
          ),
        ),
      ]),
      ParameterValue: v.intersect([
        ProcessorParameterValueSchema,
        v.pipe(v.any(), v.description('The parameter value.')),
      ]),
    }),
    v.description('Describes the processor parameter. '),
  ),
  v.metadata({ ref: 'ProcessorParameter' }),
)

export type ProcessorParameter = v.InferOutput<typeof ProcessorParameterSchema>

export const ProcessorParameterListSchema = v.pipe(
  v.array(ProcessorParameterSchema),
  v.metadata({ ref: 'ProcessorParameterList' }),
)

export type ProcessorParameterList = v.InferOutput<typeof ProcessorParameterListSchema>

export const ProcessorSchema = v.pipe(
  v.pipe(
    v.object({
      Type: v.intersect([
        ProcessorTypeSchema,
        v.pipe(v.any(), v.description('The type of processor.')),
      ]),
      Parameters: v.optional(
        v.intersect([
          ProcessorParameterListSchema,
          v.pipe(v.any(), v.description('The processor parameters.')),
        ]),
      ),
    }),
    v.description('Describes a data processor.'),
  ),
  v.metadata({ ref: 'Processor' }),
)

export type Processor = v.InferOutput<typeof ProcessorSchema>

export const ProcessorListSchema = v.pipe(
  v.array(ProcessorSchema),
  v.metadata({ ref: 'ProcessorList' }),
)

export type ProcessorList = v.InferOutput<typeof ProcessorListSchema>

export const ProcessingConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Enabled: v.intersect([
          BooleanObjectSchema,
          v.pipe(v.any(), v.description('Enables or disables data processing.')),
        ]),
        Processors: v.intersect([
          ProcessorListSchema,
          v.pipe(v.any(), v.description('The data processors.')),
        ]),
      }),
    ),
    v.description('Describes a data processing configuration.'),
  ),
  v.metadata({ ref: 'ProcessingConfiguration' }),
)

export type ProcessingConfiguration = v.InferOutput<typeof ProcessingConfigurationSchema>

export const S3BackupModeSchema = v.pipe(
  v.picklist(['Disabled', 'Enabled']),
  v.metadata({ ref: 'S3BackupMode' }),
)

export type S3BackupMode = v.InferOutput<typeof S3BackupModeSchema>

export const NonEmptyStringWithoutWhitespaceSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\S+$/), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'NonEmptyStringWithoutWhitespace' }),
)

export type NonEmptyStringWithoutWhitespace = v.InferOutput<
  typeof NonEmptyStringWithoutWhitespaceSchema
>

export const SchemaConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RoleARN: v.intersect([
          NonEmptyStringWithoutWhitespaceSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The role that Kinesis Data Firehose can use to access Amazon Web Services Glue. This role must be in the same account you use for Kinesis Data Firehose. Cross-account roles aren't allowed.</p> <important> <p>If the <code>SchemaConfiguration</code> request parameter is used as part of invoking the <code>CreateDeliveryStream</code> API, then the <code>RoleARN</code> property is required and its value must be specified.</p> </important>",
            ),
          ),
        ]),
        CatalogId: v.intersect([
          NonEmptyStringWithoutWhitespaceSchema,
          v.pipe(
            v.any(),
            v.description(
              "The ID of the Amazon Web Services Glue Data Catalog. If you don't supply this, the Amazon Web Services account ID is used by default.",
            ),
          ),
        ]),
        DatabaseName: v.intersect([
          NonEmptyStringWithoutWhitespaceSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the name of the Amazon Web Services Glue database that contains the schema for the output data.</p> <important> <p>If the <code>SchemaConfiguration</code> request parameter is used as part of invoking the <code>CreateDeliveryStream</code> API, then the <code>DatabaseName</code> property is required and its value must be specified.</p> </important>',
            ),
          ),
        ]),
        TableName: v.intersect([
          NonEmptyStringWithoutWhitespaceSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the Amazon Web Services Glue table that contains the column information that constitutes your data schema.</p> <important> <p>If the <code>SchemaConfiguration</code> request parameter is used as part of invoking the <code>CreateDeliveryStream</code> API, then the <code>TableName</code> property is required and its value must be specified.</p> </important>',
            ),
          ),
        ]),
        Region: v.intersect([
          NonEmptyStringWithoutWhitespaceSchema,
          v.pipe(
            v.any(),
            v.description(
              "If you don't specify an Amazon Web Services Region, the default is the current Region.",
            ),
          ),
        ]),
        VersionId: v.intersect([
          NonEmptyStringWithoutWhitespaceSchema,
          v.pipe(
            v.any(),
            v.description(
              "Specifies the table version for the output data schema. If you don't specify this version ID, or if you set it to <code>LATEST</code>, Kinesis Data Firehose uses the most recent version. This means that any updates to the table are automatically picked up.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Specifies the schema to which you want Kinesis Data Firehose to configure your data before it writes it to Amazon S3. This parameter is required if <code>Enabled</code> is set to true.',
    ),
  ),
  v.metadata({ ref: 'SchemaConfiguration' }),
)

export type SchemaConfiguration = v.InferOutput<typeof SchemaConfigurationSchema>

export const NonEmptyStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(?!\s*$).+/), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'NonEmptyString' }),
)

export type NonEmptyString = v.InferOutput<typeof NonEmptyStringSchema>

export const ColumnToJsonKeyMappingsSchema = v.pipe(
  v.record(v.string(), NonEmptyStringSchema),
  v.metadata({ ref: 'ColumnToJsonKeyMappings' }),
)

export type ColumnToJsonKeyMappings = v.InferOutput<typeof ColumnToJsonKeyMappingsSchema>

export const OpenXJsonSerDeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ConvertDotsInJsonKeysToUnderscores: v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>When set to <code>true</code>, specifies that the names of the keys include dots and that you want Kinesis Data Firehose to replace them with underscores. This is useful because Apache Hive does not allow dots in column names. For example, if the JSON contains a key whose name is "a.b", you can define the column name to be "a_b" when using this option.</p> <p>The default is <code>false</code>.</p>',
            ),
          ),
        ]),
        CaseInsensitive: v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'When set to <code>true</code>, which is the default, Kinesis Data Firehose converts JSON keys to lowercase before deserializing them.',
            ),
          ),
        ]),
        ColumnToJsonKeyMappings: v.intersect([
          ColumnToJsonKeyMappingsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Maps column names to JSON keys that aren\'t identical to the column names. This is useful when the JSON contains keys that are Hive keywords. For example, <code>timestamp</code> is a Hive keyword. If you have a JSON key named <code>timestamp</code>, set this parameter to <code>{"ts": "timestamp"}</code> to map this key to a column named <code>ts</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The OpenX SerDe. Used by Kinesis Data Firehose for deserializing data, which means converting it from the JSON format in preparation for serializing it to the Parquet or ORC format. This is one of two deserializers you can choose, depending on which one offers the functionality you need. The other option is the native Hive / HCatalog JsonSerDe.',
    ),
  ),
  v.metadata({ ref: 'OpenXJsonSerDe' }),
)

export type OpenXJsonSerDe = v.InferOutput<typeof OpenXJsonSerDeSchema>

export const ListOfNonEmptyStringsSchema = v.pipe(
  v.array(NonEmptyStringSchema),
  v.metadata({ ref: 'ListOfNonEmptyStrings' }),
)

export type ListOfNonEmptyStrings = v.InferOutput<typeof ListOfNonEmptyStringsSchema>

export const HiveJsonSerDeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        TimestampFormats: v.intersect([
          ListOfNonEmptyStringsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates how you want Kinesis Data Firehose to parse the date and timestamps that may be present in your input data JSON. To specify these format strings, follow the pattern syntax of JodaTime\'s DateTimeFormat format strings. For more information, see <a href="https://www.joda.org/joda-time/apidocs/org/joda/time/format/DateTimeFormat.html">Class DateTimeFormat</a>. You can also use the special value <code>millis</code> to parse timestamps in epoch milliseconds. If you don\'t specify a format, Kinesis Data Firehose uses <code>java.sql.Timestamp::valueOf</code> by default.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The native Hive / HCatalog JsonSerDe. Used by Kinesis Data Firehose for deserializing data, which means converting it from the JSON format in preparation for serializing it to the Parquet or ORC format. This is one of two deserializers you can choose, depending on which one offers the functionality you need. The other option is the OpenX SerDe.',
    ),
  ),
  v.metadata({ ref: 'HiveJsonSerDe' }),
)

export type HiveJsonSerDe = v.InferOutput<typeof HiveJsonSerDeSchema>

export const DeserializerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        OpenXJsonSerDe: v.intersect([
          OpenXJsonSerDeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The OpenX SerDe. Used by Kinesis Data Firehose for deserializing data, which means converting it from the JSON format in preparation for serializing it to the Parquet or ORC format. This is one of two deserializers you can choose, depending on which one offers the functionality you need. The other option is the native Hive / HCatalog JsonSerDe.',
            ),
          ),
        ]),
        HiveJsonSerDe: v.intersect([
          HiveJsonSerDeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The native Hive / HCatalog JsonSerDe. Used by Kinesis Data Firehose for deserializing data, which means converting it from the JSON format in preparation for serializing it to the Parquet or ORC format. This is one of two deserializers you can choose, depending on which one offers the functionality you need. The other option is the OpenX SerDe.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The deserializer you want Kinesis Data Firehose to use for converting the input data from JSON. Kinesis Data Firehose then serializes the data to its final format using the <a>Serializer</a>. Kinesis Data Firehose supports two types of deserializers: the <a href="https://cwiki.apache.org/confluence/display/Hive/LanguageManual+DDL#LanguageManualDDL-JSON">Apache Hive JSON SerDe</a> and the <a href="https://github.com/rcongiu/Hive-JSON-Serde">OpenX JSON SerDe</a>.',
    ),
  ),
  v.metadata({ ref: 'Deserializer' }),
)

export type Deserializer = v.InferOutput<typeof DeserializerSchema>

export const InputFormatConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Deserializer: v.intersect([
          DeserializerSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies which deserializer to use. You can choose either the Apache Hive JSON SerDe or the OpenX JSON SerDe. If both are non-null, the server rejects the request.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Specifies the deserializer you want to use to convert the format of the input data. This parameter is required if <code>Enabled</code> is set to true.',
    ),
  ),
  v.metadata({ ref: 'InputFormatConfiguration' }),
)

export type InputFormatConfiguration = v.InferOutput<typeof InputFormatConfigurationSchema>

export const BlockSizeBytesSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(67108864)),
  v.metadata({ ref: 'BlockSizeBytes' }),
)

export type BlockSizeBytes = v.InferOutput<typeof BlockSizeBytesSchema>

export const ParquetPageSizeBytesSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(65536)),
  v.metadata({ ref: 'ParquetPageSizeBytes' }),
)

export type ParquetPageSizeBytes = v.InferOutput<typeof ParquetPageSizeBytesSchema>

export const ParquetCompressionSchema = v.pipe(
  v.picklist(['UNCOMPRESSED', 'GZIP', 'SNAPPY']),
  v.metadata({ ref: 'ParquetCompression' }),
)

export type ParquetCompression = v.InferOutput<typeof ParquetCompressionSchema>

export const NonNegativeIntegerObjectSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'NonNegativeIntegerObject' }),
)

export type NonNegativeIntegerObject = v.InferOutput<typeof NonNegativeIntegerObjectSchema>

export const ParquetWriterVersionSchema = v.pipe(
  v.picklist(['V1', 'V2']),
  v.metadata({ ref: 'ParquetWriterVersion' }),
)

export type ParquetWriterVersion = v.InferOutput<typeof ParquetWriterVersionSchema>

export const ParquetSerDeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        BlockSizeBytes: v.intersect([
          BlockSizeBytesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Hadoop Distributed File System (HDFS) block size. This is useful if you intend to copy the data from Amazon S3 to HDFS before querying. The default is 256 MiB and the minimum is 64 MiB. Kinesis Data Firehose uses this value for padding calculations.',
            ),
          ),
        ]),
        PageSizeBytes: v.intersect([
          ParquetPageSizeBytesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Parquet page size. Column chunks are divided into pages. A page is conceptually an indivisible unit (in terms of compression and encoding). The minimum value is 64 KiB and the default is 1 MiB.',
            ),
          ),
        ]),
        Compression: v.intersect([
          ParquetCompressionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The compression code to use over data blocks. The possible values are <code>UNCOMPRESSED</code>, <code>SNAPPY</code>, and <code>GZIP</code>, with the default being <code>SNAPPY</code>. Use <code>SNAPPY</code> for higher decompression speed. Use <code>GZIP</code> if the compression ratio is more important than speed.',
            ),
          ),
        ]),
        EnableDictionaryCompression: v.intersect([
          BooleanObjectSchema,
          v.pipe(v.any(), v.description('Indicates whether to enable dictionary compression.')),
        ]),
        MaxPaddingBytes: v.intersect([
          NonNegativeIntegerObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'The maximum amount of padding to apply. This is useful if you intend to copy the data from Amazon S3 to HDFS before querying. The default is 0.',
            ),
          ),
        ]),
        WriterVersion: v.intersect([
          ParquetWriterVersionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates the version of row format to output. The possible values are <code>V1</code> and <code>V2</code>. The default is <code>V1</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A serializer to use for converting data to the Parquet format before storing it in Amazon S3. For more information, see <a href="https://parquet.apache.org/documentation/latest/">Apache Parquet</a>.',
    ),
  ),
  v.metadata({ ref: 'ParquetSerDe' }),
)

export type ParquetSerDe = v.InferOutput<typeof ParquetSerDeSchema>

export const OrcStripeSizeBytesSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(8388608)),
  v.metadata({ ref: 'OrcStripeSizeBytes' }),
)

export type OrcStripeSizeBytes = v.InferOutput<typeof OrcStripeSizeBytesSchema>

export const OrcRowIndexStrideSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1000)),
  v.metadata({ ref: 'OrcRowIndexStride' }),
)

export type OrcRowIndexStride = v.InferOutput<typeof OrcRowIndexStrideSchema>

export const ProportionSchema = v.pipe(
  v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
  v.metadata({ ref: 'Proportion' }),
)

export type Proportion = v.InferOutput<typeof ProportionSchema>

export const OrcCompressionSchema = v.pipe(
  v.picklist(['NONE', 'ZLIB', 'SNAPPY']),
  v.metadata({ ref: 'OrcCompression' }),
)

export type OrcCompression = v.InferOutput<typeof OrcCompressionSchema>

export const ListOfNonEmptyStringsWithoutWhitespaceSchema = v.pipe(
  v.array(NonEmptyStringWithoutWhitespaceSchema),
  v.metadata({ ref: 'ListOfNonEmptyStringsWithoutWhitespace' }),
)

export type ListOfNonEmptyStringsWithoutWhitespace = v.InferOutput<
  typeof ListOfNonEmptyStringsWithoutWhitespaceSchema
>

export const OrcFormatVersionSchema = v.pipe(
  v.picklist(['V0_11', 'V0_12']),
  v.metadata({ ref: 'OrcFormatVersion' }),
)

export type OrcFormatVersion = v.InferOutput<typeof OrcFormatVersionSchema>

export const OrcSerDeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StripeSizeBytes: v.intersect([
          OrcStripeSizeBytesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of bytes in each stripe. The default is 64 MiB and the minimum is 8 MiB.',
            ),
          ),
        ]),
        BlockSizeBytes: v.intersect([
          BlockSizeBytesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Hadoop Distributed File System (HDFS) block size. This is useful if you intend to copy the data from Amazon S3 to HDFS before querying. The default is 256 MiB and the minimum is 64 MiB. Kinesis Data Firehose uses this value for padding calculations.',
            ),
          ),
        ]),
        RowIndexStride: v.intersect([
          OrcRowIndexStrideSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of rows between index entries. The default is 10,000 and the minimum is 1,000.',
            ),
          ),
        ]),
        EnablePadding: v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'Set this to <code>true</code> to indicate that you want stripes to be padded to the HDFS block boundaries. This is useful if you intend to copy the data from Amazon S3 to HDFS before querying. The default is <code>false</code>.',
            ),
          ),
        ]),
        PaddingTolerance: v.intersect([
          ProportionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A number between 0 and 1 that defines the tolerance for block padding as a decimal fraction of stripe size. The default value is 0.05, which means 5 percent of stripe size.</p> <p>For the default values of 64 MiB ORC stripes and 256 MiB HDFS blocks, the default block padding tolerance of 5 percent reserves a maximum of 3.2 MiB for padding within the 256 MiB block. In such a case, if the available size within the block is more than 3.2 MiB, a new, smaller stripe is inserted to fit within that space. This ensures that no stripe crosses block boundaries and causes remote reads within a node-local task.</p> <p>Kinesis Data Firehose ignores this parameter when <a>OrcSerDe$EnablePadding</a> is <code>false</code>.</p>',
            ),
          ),
        ]),
        Compression: v.intersect([
          OrcCompressionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The compression code to use over data blocks. The default is <code>SNAPPY</code>.',
            ),
          ),
        ]),
        BloomFilterColumns: v.intersect([
          ListOfNonEmptyStringsWithoutWhitespaceSchema,
          v.pipe(
            v.any(),
            v.description(
              'The column names for which you want Kinesis Data Firehose to create bloom filters. The default is <code>null</code>.',
            ),
          ),
        ]),
        BloomFilterFalsePositiveProbability: v.intersect([
          ProportionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Bloom filter false positive probability (FPP). The lower the FPP, the bigger the Bloom filter. The default value is 0.05, the minimum is 0, and the maximum is 1.',
            ),
          ),
        ]),
        DictionaryKeyThreshold: v.intersect([
          ProportionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Represents the fraction of the total number of non-null rows. To turn off dictionary encoding, set this fraction to a number that is less than the number of distinct keys in a dictionary. To always use dictionary encoding, set this threshold to 1.',
            ),
          ),
        ]),
        FormatVersion: v.intersect([
          OrcFormatVersionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The version of the file to write. The possible values are <code>V0_11</code> and <code>V0_12</code>. The default is <code>V0_12</code>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A serializer to use for converting data to the ORC format before storing it in Amazon S3. For more information, see <a href="https://orc.apache.org/docs/">Apache ORC</a>.',
    ),
  ),
  v.metadata({ ref: 'OrcSerDe' }),
)

export type OrcSerDe = v.InferOutput<typeof OrcSerDeSchema>

export const SerializerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ParquetSerDe: v.intersect([
          ParquetSerDeSchema,
          v.pipe(
            v.any(),
            v.description(
              'A serializer to use for converting data to the Parquet format before storing it in Amazon S3. For more information, see <a href="https://parquet.apache.org/documentation/latest/">Apache Parquet</a>.',
            ),
          ),
        ]),
        OrcSerDe: v.intersect([
          OrcSerDeSchema,
          v.pipe(
            v.any(),
            v.description(
              'A serializer to use for converting data to the ORC format before storing it in Amazon S3. For more information, see <a href="https://orc.apache.org/docs/">Apache ORC</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The serializer that you want Kinesis Data Firehose to use to convert data to the target format before writing it to Amazon S3. Kinesis Data Firehose supports two types of serializers: the <a href="https://hive.apache.org/javadocs/r1.2.2/api/org/apache/hadoop/hive/ql/io/orc/OrcSerde.html">ORC SerDe</a> and the <a href="https://hive.apache.org/javadocs/r1.2.2/api/org/apache/hadoop/hive/ql/io/parquet/serde/ParquetHiveSerDe.html">Parquet SerDe</a>.',
    ),
  ),
  v.metadata({ ref: 'Serializer' }),
)

export type Serializer = v.InferOutput<typeof SerializerSchema>

export const OutputFormatConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Serializer: v.intersect([
          SerializerSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies which serializer to use. You can choose either the ORC SerDe or the Parquet SerDe. If both are non-null, the server rejects the request.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Specifies the serializer that you want Kinesis Data Firehose to use to convert the format of your data before it writes it to Amazon S3. This parameter is required if <code>Enabled</code> is set to true.',
    ),
  ),
  v.metadata({ ref: 'OutputFormatConfiguration' }),
)

export type OutputFormatConfiguration = v.InferOutput<typeof OutputFormatConfigurationSchema>

export const DataFormatConversionConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SchemaConfiguration: v.intersect([
          SchemaConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the Amazon Web Services Glue Data Catalog table that contains the column information. This parameter is required if <code>Enabled</code> is set to true.',
            ),
          ),
        ]),
        InputFormatConfiguration: v.intersect([
          InputFormatConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the deserializer that you want Kinesis Data Firehose to use to convert the format of your data from JSON. This parameter is required if <code>Enabled</code> is set to true.',
            ),
          ),
        ]),
        OutputFormatConfiguration: v.intersect([
          OutputFormatConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies the serializer that you want Kinesis Data Firehose to use to convert the format of your data to the Parquet or ORC format. This parameter is required if <code>Enabled</code> is set to true.',
            ),
          ),
        ]),
        Enabled: v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'Defaults to <code>true</code>. Set it to <code>false</code> if you want to disable format conversion while preserving the configuration details.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Specifies that you want Kinesis Data Firehose to convert data from the JSON format to the Parquet or ORC format before writing it to Amazon S3. Kinesis Data Firehose uses the serializer and deserializer that you specify, in addition to the column information from the Amazon Web Services Glue table, to deserialize your input data from JSON and then serialize it to the Parquet or ORC format. For more information, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/record-format-conversion.html">Kinesis Data Firehose Record Format Conversion</a>.',
    ),
  ),
  v.metadata({ ref: 'DataFormatConversionConfiguration' }),
)

export type DataFormatConversionConfiguration = v.InferOutput<
  typeof DataFormatConversionConfigurationSchema
>

export const RetryDurationInSecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(7200)),
  v.metadata({ ref: 'RetryDurationInSeconds' }),
)

export type RetryDurationInSeconds = v.InferOutput<typeof RetryDurationInSecondsSchema>

export const RetryOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DurationInSeconds: v.intersect([
          RetryDurationInSecondsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The period of time during which Kinesis Data Firehose retries to deliver data to the specified Amazon S3 prefix.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' The retry behavior in case Kinesis Data Firehose is unable to deliver data to an Amazon S3 prefix.',
    ),
  ),
  v.metadata({ ref: 'RetryOptions' }),
)

export type RetryOptions = v.InferOutput<typeof RetryOptionsSchema>

export const DynamicPartitioningConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RetryOptions: v.intersect([
          RetryOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The retry behavior in case Kinesis Data Firehose is unable to deliver data to an Amazon S3 prefix.',
            ),
          ),
        ]),
        Enabled: v.intersect([
          BooleanObjectSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies that the dynamic partitioning is enabled for this Kinesis Data Firehose delivery stream.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The configuration of the dynamic partitioning mechanism that creates smaller data sets from the streaming data by partitioning it based on partition keys. Currently, dynamic partitioning is only supported for Amazon S3 destinations. ',
    ),
  ),
  v.metadata({ ref: 'DynamicPartitioningConfiguration' }),
)

export type DynamicPartitioningConfiguration = v.InferOutput<
  typeof DynamicPartitioningConfigurationSchema
>

export const ExtendedS3DestinationConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      RoleARN: v.intersect([
        RoleARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
          ),
        ),
      ]),
      BucketARN: v.intersect([
        BucketARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
          ),
        ),
      ]),
      Prefix: v.optional(
        v.intersect([
          PrefixSchema,
          v.pipe(
            v.any(),
            v.description(
              'The "YYYY/MM/DD/HH" time format prefix is automatically used for delivered Amazon S3 files. You can also specify a custom prefix, as described in <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
            ),
          ),
        ]),
      ),
      ErrorOutputPrefix: v.optional(
        v.intersect([
          ErrorOutputPrefixSchema,
          v.pipe(
            v.any(),
            v.description(
              'A prefix that Kinesis Data Firehose evaluates and adds to failed records before writing them to S3. This prefix appears immediately following the bucket name. For information about how to specify this prefix, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
            ),
          ),
        ]),
      ),
      BufferingHints: v.optional(
        v.intersect([
          BufferingHintsSchema,
          v.pipe(v.any(), v.description('The buffering option.')),
        ]),
      ),
      CompressionFormat: v.optional(
        v.intersect([
          CompressionFormatSchema,
          v.pipe(
            v.any(),
            v.description(
              'The compression format. If no value is specified, the default is UNCOMPRESSED.',
            ),
          ),
        ]),
      ),
      EncryptionConfiguration: v.optional(
        v.intersect([
          EncryptionConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The encryption configuration. If no value is specified, the default is no encryption.',
            ),
          ),
        ]),
      ),
      CloudWatchLoggingOptions: v.optional(
        v.intersect([
          CloudWatchLoggingOptionsSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon CloudWatch logging options for your delivery stream.'),
          ),
        ]),
      ),
      ProcessingConfiguration: v.optional(
        v.intersect([
          ProcessingConfigurationSchema,
          v.pipe(v.any(), v.description('The data processing configuration.')),
        ]),
      ),
      S3BackupMode: v.optional(
        v.intersect([
          S3BackupModeSchema,
          v.pipe(
            v.any(),
            v.description(
              "The Amazon S3 backup mode. After you create a delivery stream, you can update it to enable Amazon S3 backup if it is disabled. If backup is enabled, you can't update the delivery stream to disable it. ",
            ),
          ),
        ]),
      ),
      S3BackupConfiguration: v.optional(
        v.intersect([
          S3DestinationConfigurationSchema,
          v.pipe(v.any(), v.description('The configuration for backup in Amazon S3.')),
        ]),
      ),
      DataFormatConversionConfiguration: v.optional(
        v.intersect([
          DataFormatConversionConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The serializer, deserializer, and schema for converting data from the JSON format to the Parquet or ORC format before writing it to Amazon S3.',
            ),
          ),
        ]),
      ),
      DynamicPartitioningConfiguration: v.optional(
        v.intersect([
          DynamicPartitioningConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The configuration of the dynamic partitioning mechanism that creates smaller data sets from the streaming data by partitioning it based on partition keys. Currently, dynamic partitioning is only supported for Amazon S3 destinations. ',
            ),
          ),
        ]),
      ),
    }),
    v.description('Describes the configuration of a destination in Amazon S3.'),
  ),
  v.metadata({ ref: 'ExtendedS3DestinationConfiguration' }),
)

export type ExtendedS3DestinationConfiguration = v.InferOutput<
  typeof ExtendedS3DestinationConfigurationSchema
>

export const ClusterJDBCURLSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /jdbc:(redshift|postgresql):\/\/((?!-)[A-Za-z0-9-]{1,63}(?<!-)\.)+redshift\.([a-zA-Z0-9\.]+):\d{1,5}\/[a-zA-Z0-9_$-]+/,
    ),
    v.minCodePoints(1),
    v.maxCodePoints(512),
  ),
  v.metadata({ ref: 'ClusterJDBCURL' }),
)

export type ClusterJDBCURL = v.InferOutput<typeof ClusterJDBCURLSchema>

export const DataTableNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'DataTableName' }),
)

export type DataTableName = v.InferOutput<typeof DataTableNameSchema>

export const DataTableColumnsSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(204800)),
  v.metadata({ ref: 'DataTableColumns' }),
)

export type DataTableColumns = v.InferOutput<typeof DataTableColumnsSchema>

export const CopyOptionsSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(204800)),
  v.metadata({ ref: 'CopyOptions' }),
)

export type CopyOptions = v.InferOutput<typeof CopyOptionsSchema>

export const CopyCommandSchema = v.pipe(
  v.pipe(
    v.object({
      DataTableName: v.intersect([
        DataTableNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the target table. The table must already exist in the database.',
          ),
        ),
      ]),
      DataTableColumns: v.optional(
        v.intersect([
          DataTableColumnsSchema,
          v.pipe(v.any(), v.description('A comma-separated list of column names.')),
        ]),
      ),
      CopyOptions: v.optional(
        v.intersect([
          CopyOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Optional parameters to use with the Amazon Redshift <code>COPY</code> command. For more information, see the "Optional Parameters" section of <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_COPY.html">Amazon Redshift COPY command</a>. Some possible examples that would apply to Kinesis Data Firehose are as follows:</p> <p> <code>delimiter \'\\t\' lzop;</code> - fields are delimited with "\\t" (TAB character) and compressed using lzop.</p> <p> <code>delimiter \'|\'</code> - fields are delimited with "|" (this is the default delimiter).</p> <p> <code>delimiter \'|\' escape</code> - the delimiter should be escaped.</p> <p> <code>fixedwidth \'venueid:3,venuename:25,venuecity:12,venuestate:2,venueseats:6\'</code> - fields are fixed width in the source, with each width specified after every column in the table.</p> <p> <code>JSON \'s3://mybucket/jsonpaths.txt\'</code> - data is in JSON format, and the path specified is the format of the data.</p> <p>For more examples, see <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_COPY_command_examples.html">Amazon Redshift COPY command examples</a>.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description('Describes a <code>COPY</code> command for Amazon Redshift.'),
  ),
  v.metadata({ ref: 'CopyCommand' }),
)

export type CopyCommand = v.InferOutput<typeof CopyCommandSchema>

export const UsernameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'Username' }),
)

export type Username = v.InferOutput<typeof UsernameSchema>

export const PasswordSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(6), v.maxCodePoints(512)),
  v.metadata({ ref: 'Password' }),
)

export type Password = v.InferOutput<typeof PasswordSchema>

export const RedshiftRetryDurationInSecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(7200)),
  v.metadata({ ref: 'RedshiftRetryDurationInSeconds' }),
)

export type RedshiftRetryDurationInSeconds = v.InferOutput<
  typeof RedshiftRetryDurationInSecondsSchema
>

export const RedshiftRetryOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DurationInSeconds: v.intersect([
          RedshiftRetryDurationInSecondsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The length of time during which Kinesis Data Firehose retries delivery after a failure, starting from the initial request and including the first attempt. The default value is 3600 seconds (60 minutes). Kinesis Data Firehose does not retry if the value of <code>DurationInSeconds</code> is 0 (zero) or if the first delivery attempt takes longer than the current value.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Configures retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon Redshift.',
    ),
  ),
  v.metadata({ ref: 'RedshiftRetryOptions' }),
)

export type RedshiftRetryOptions = v.InferOutput<typeof RedshiftRetryOptionsSchema>

export const RedshiftS3BackupModeSchema = v.pipe(
  v.picklist(['Disabled', 'Enabled']),
  v.metadata({ ref: 'RedshiftS3BackupMode' }),
)

export type RedshiftS3BackupMode = v.InferOutput<typeof RedshiftS3BackupModeSchema>

export const RedshiftDestinationConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      RoleARN: v.intersect([
        RoleARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
          ),
        ),
      ]),
      ClusterJDBCURL: v.intersect([
        ClusterJDBCURLSchema,
        v.pipe(v.any(), v.description('The database connection string.')),
      ]),
      CopyCommand: v.intersect([
        CopyCommandSchema,
        v.pipe(v.any(), v.description('The <code>COPY</code> command.')),
      ]),
      Username: v.intersect([
        UsernameSchema,
        v.pipe(v.any(), v.description('The name of the user.')),
      ]),
      Password: v.intersect([PasswordSchema, v.pipe(v.any(), v.description('The user password.'))]),
      RetryOptions: v.optional(
        v.intersect([
          RedshiftRetryOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon Redshift. Default value is 3600 (60 minutes).',
            ),
          ),
        ]),
      ),
      S3Configuration: v.intersect([
        S3DestinationConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The configuration for the intermediate Amazon S3 location from which Amazon Redshift obtains data. Restrictions are described in the topic for <a>CreateDeliveryStream</a>.</p> <p>The compression formats <code>SNAPPY</code> or <code>ZIP</code> cannot be specified in <code>RedshiftDestinationConfiguration.S3Configuration</code> because the Amazon Redshift <code>COPY</code> operation that reads from the S3 bucket doesn't support these compression formats.</p>",
          ),
        ),
      ]),
      ProcessingConfiguration: v.optional(
        v.intersect([
          ProcessingConfigurationSchema,
          v.pipe(v.any(), v.description('The data processing configuration.')),
        ]),
      ),
      S3BackupMode: v.optional(
        v.intersect([
          RedshiftS3BackupModeSchema,
          v.pipe(
            v.any(),
            v.description(
              "The Amazon S3 backup mode. After you create a delivery stream, you can update it to enable Amazon S3 backup if it is disabled. If backup is enabled, you can't update the delivery stream to disable it. ",
            ),
          ),
        ]),
      ),
      S3BackupConfiguration: v.optional(
        v.intersect([
          S3DestinationConfigurationSchema,
          v.pipe(v.any(), v.description('The configuration for backup in Amazon S3.')),
        ]),
      ),
      CloudWatchLoggingOptions: v.optional(
        v.intersect([
          CloudWatchLoggingOptionsSchema,
          v.pipe(
            v.any(),
            v.description('The CloudWatch logging options for your delivery stream.'),
          ),
        ]),
      ),
    }),
    v.description('Describes the configuration of a destination in Amazon Redshift.'),
  ),
  v.metadata({ ref: 'RedshiftDestinationConfiguration' }),
)

export type RedshiftDestinationConfiguration = v.InferOutput<
  typeof RedshiftDestinationConfigurationSchema
>

export const ElasticsearchDomainARNSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'ElasticsearchDomainARN' }),
)

export type ElasticsearchDomainARN = v.InferOutput<typeof ElasticsearchDomainARNSchema>

export const ElasticsearchClusterEndpointSchema = v.pipe(
  v.pipe(v.string(), v.regex(/https:.*/), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'ElasticsearchClusterEndpoint' }),
)

export type ElasticsearchClusterEndpoint = v.InferOutput<typeof ElasticsearchClusterEndpointSchema>

export const ElasticsearchIndexNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(80)),
  v.metadata({ ref: 'ElasticsearchIndexName' }),
)

export type ElasticsearchIndexName = v.InferOutput<typeof ElasticsearchIndexNameSchema>

export const ElasticsearchTypeNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(100)),
  v.metadata({ ref: 'ElasticsearchTypeName' }),
)

export type ElasticsearchTypeName = v.InferOutput<typeof ElasticsearchTypeNameSchema>

export const ElasticsearchIndexRotationPeriodSchema = v.pipe(
  v.picklist(['NoRotation', 'OneHour', 'OneDay', 'OneWeek', 'OneMonth']),
  v.metadata({ ref: 'ElasticsearchIndexRotationPeriod' }),
)

export type ElasticsearchIndexRotationPeriod = v.InferOutput<
  typeof ElasticsearchIndexRotationPeriodSchema
>

export const ElasticsearchBufferingIntervalInSecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(900)),
  v.metadata({ ref: 'ElasticsearchBufferingIntervalInSeconds' }),
)

export type ElasticsearchBufferingIntervalInSeconds = v.InferOutput<
  typeof ElasticsearchBufferingIntervalInSecondsSchema
>

export const ElasticsearchBufferingSizeInMBsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'ElasticsearchBufferingSizeInMBs' }),
)

export type ElasticsearchBufferingSizeInMBs = v.InferOutput<
  typeof ElasticsearchBufferingSizeInMBsSchema
>

export const ElasticsearchBufferingHintsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        IntervalInSeconds: v.intersect([
          ElasticsearchBufferingIntervalInSecondsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Buffer incoming data for the specified period of time, in seconds, before delivering it to the destination. The default value is 300 (5 minutes).',
            ),
          ),
        ]),
        SizeInMBs: v.intersect([
          ElasticsearchBufferingSizeInMBsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Buffer incoming data to the specified size, in MBs, before delivering it to the destination. The default value is 5.</p> <p>We recommend setting this parameter to a value greater than the amount of data you typically ingest into the delivery stream in 10 seconds. For example, if you typically ingest data at 1 MB/sec, the value should be 10 MB or higher.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes the buffering to perform before delivering data to the Amazon ES destination.',
    ),
  ),
  v.metadata({ ref: 'ElasticsearchBufferingHints' }),
)

export type ElasticsearchBufferingHints = v.InferOutput<typeof ElasticsearchBufferingHintsSchema>

export const ElasticsearchRetryDurationInSecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(7200)),
  v.metadata({ ref: 'ElasticsearchRetryDurationInSeconds' }),
)

export type ElasticsearchRetryDurationInSeconds = v.InferOutput<
  typeof ElasticsearchRetryDurationInSecondsSchema
>

export const ElasticsearchRetryOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DurationInSeconds: v.intersect([
          ElasticsearchRetryDurationInSecondsSchema,
          v.pipe(
            v.any(),
            v.description(
              'After an initial failure to deliver to Amazon ES, the total amount of time during which Kinesis Data Firehose retries delivery (including the first attempt). After this time has elapsed, the failed documents are written to Amazon S3. Default value is 300 seconds (5 minutes). A value of 0 (zero) results in no retries.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Configures retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon ES.',
    ),
  ),
  v.metadata({ ref: 'ElasticsearchRetryOptions' }),
)

export type ElasticsearchRetryOptions = v.InferOutput<typeof ElasticsearchRetryOptionsSchema>

export const ElasticsearchS3BackupModeSchema = v.pipe(
  v.picklist(['FailedDocumentsOnly', 'AllDocuments']),
  v.metadata({ ref: 'ElasticsearchS3BackupMode' }),
)

export type ElasticsearchS3BackupMode = v.InferOutput<typeof ElasticsearchS3BackupModeSchema>

export const SubnetIdListSchema = v.pipe(
  v.pipe(v.array(NonEmptyStringWithoutWhitespaceSchema), v.minLength(1), v.maxLength(16)),
  v.metadata({ ref: 'SubnetIdList' }),
)

export type SubnetIdList = v.InferOutput<typeof SubnetIdListSchema>

export const SecurityGroupIdListSchema = v.pipe(
  v.pipe(v.array(NonEmptyStringWithoutWhitespaceSchema), v.minLength(1), v.maxLength(5)),
  v.metadata({ ref: 'SecurityGroupIdList' }),
)

export type SecurityGroupIdList = v.InferOutput<typeof SecurityGroupIdListSchema>

export const VpcConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      SubnetIds: v.intersect([
        SubnetIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The IDs of the subnets that you want Kinesis Data Firehose to use to create ENIs in the VPC of the Amazon ES destination. Make sure that the routing tables and inbound and outbound rules allow traffic to flow from the subnets whose IDs are specified here to the subnets that have the destination Amazon ES endpoints. Kinesis Data Firehose creates at least one ENI in each of the subnets that are specified here. Do not delete or modify these ENIs.</p> <p>The number of ENIs that Kinesis Data Firehose creates in the subnets specified here scales up and down automatically based on throughput. To enable Kinesis Data Firehose to scale up the number of ENIs to match throughput, ensure that you have sufficient quota. To help you calculate the quota you need, assume that Kinesis Data Firehose can create up to three ENIs for this delivery stream for each of the subnets specified here. For more information about ENI quota, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html#vpc-limits-enis">Network Interfaces </a> in the Amazon VPC Quotas topic.</p>',
          ),
        ),
      ]),
      RoleARN: v.intersect([
        RoleARNSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The ARN of the IAM role that you want the delivery stream to use to create endpoints in the destination VPC. You can use your existing Kinesis Data Firehose delivery role or you can specify a new role. In either case, make sure that the role trusts the Kinesis Data Firehose service principal and that it grants the following permissions:</p> <ul> <li> <p> <code>ec2:DescribeVpcs</code> </p> </li> <li> <p> <code>ec2:DescribeVpcAttribute</code> </p> </li> <li> <p> <code>ec2:DescribeSubnets</code> </p> </li> <li> <p> <code>ec2:DescribeSecurityGroups</code> </p> </li> <li> <p> <code>ec2:DescribeNetworkInterfaces</code> </p> </li> <li> <p> <code>ec2:CreateNetworkInterface</code> </p> </li> <li> <p> <code>ec2:CreateNetworkInterfacePermission</code> </p> </li> <li> <p> <code>ec2:DeleteNetworkInterface</code> </p> </li> </ul> <p>If you revoke these permissions after you create the delivery stream, Kinesis Data Firehose can't scale out by creating more ENIs when necessary. You might therefore see a degradation in performance.</p>",
          ),
        ),
      ]),
      SecurityGroupIds: v.intersect([
        SecurityGroupIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IDs of the security groups that you want Kinesis Data Firehose to use when it creates ENIs in the VPC of the Amazon ES destination. You can use the same security group that the Amazon ES domain uses or different ones. If you specify different security groups here, ensure that they allow outbound HTTPS traffic to the Amazon ES domain\'s security group. Also ensure that the Amazon ES domain\'s security group allows HTTPS traffic from the security groups specified here. If you use the same security group for both your delivery stream and the Amazon ES domain, make sure the security group inbound rule allows HTTPS traffic. For more information about security group rules, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_SecurityGroups.html#SecurityGroupRules">Security group rules</a> in the Amazon VPC documentation.',
          ),
        ),
      ]),
    }),
    v.description('The details of the VPC of the Amazon ES destination.'),
  ),
  v.metadata({ ref: 'VpcConfiguration' }),
)

export type VpcConfiguration = v.InferOutput<typeof VpcConfigurationSchema>

export const ElasticsearchDestinationConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      RoleARN: v.intersect([
        RoleARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role to be assumed by Kinesis Data Firehose for calling the Amazon ES Configuration API and for indexing documents. For more information, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/controlling-access.html#using-iam-s3">Grant Kinesis Data Firehose Access to an Amazon S3 Destination</a> and <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
          ),
        ),
      ]),
      DomainARN: v.optional(
        v.intersect([
          ElasticsearchDomainARNSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The ARN of the Amazon ES domain. The IAM role must have permissions for <code>DescribeDomain</code>, <code>DescribeDomains</code>, and <code>DescribeDomainConfig</code> after assuming the role specified in <b>RoleARN</b>. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.</p> <p>Specify either <code>ClusterEndpoint</code> or <code>DomainARN</code>.</p>',
            ),
          ),
        ]),
      ),
      ClusterEndpoint: v.optional(
        v.intersect([
          ElasticsearchClusterEndpointSchema,
          v.pipe(
            v.any(),
            v.description(
              'The endpoint to use when communicating with the cluster. Specify either this <code>ClusterEndpoint</code> or the <code>DomainARN</code> field.',
            ),
          ),
        ]),
      ),
      IndexName: v.intersect([
        ElasticsearchIndexNameSchema,
        v.pipe(v.any(), v.description('The Elasticsearch index name.')),
      ]),
      TypeName: v.optional(
        v.intersect([
          ElasticsearchTypeNameSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The Elasticsearch type name. For Elasticsearch 6.x, there can be only one type per index. If you try to specify a new type for an existing index that already has another type, Kinesis Data Firehose returns an error during run time.</p> <p>For Elasticsearch 7.x, don't specify a <code>TypeName</code>.</p>",
            ),
          ),
        ]),
      ),
      IndexRotationPeriod: v.optional(
        v.intersect([
          ElasticsearchIndexRotationPeriodSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Elasticsearch index rotation period. Index rotation appends a timestamp to the <code>IndexName</code> to facilitate the expiration of old data. For more information, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/basic-deliver.html#es-index-rotation">Index Rotation for the Amazon ES Destination</a>. The default value is <code>OneDay</code>.',
            ),
          ),
        ]),
      ),
      BufferingHints: v.optional(
        v.intersect([
          ElasticsearchBufferingHintsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The buffering options. If no value is specified, the default values for <code>ElasticsearchBufferingHints</code> are used.',
            ),
          ),
        ]),
      ),
      RetryOptions: v.optional(
        v.intersect([
          ElasticsearchRetryOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon ES. The default value is 300 (5 minutes).',
            ),
          ),
        ]),
      ),
      S3BackupMode: v.optional(
        v.intersect([
          ElasticsearchS3BackupModeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Defines how documents should be delivered to Amazon S3. When it is set to <code>FailedDocumentsOnly</code>, Kinesis Data Firehose writes any documents that could not be indexed to the configured Amazon S3 destination, with <code>AmazonOpenSearchService-failed/</code> appended to the key prefix. When set to <code>AllDocuments</code>, Kinesis Data Firehose delivers all incoming records to Amazon S3, and also writes failed documents with <code>AmazonOpenSearchService-failed/</code> appended to the prefix. For more information, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/basic-deliver.html#es-s3-backup">Amazon S3 Backup for the Amazon ES Destination</a>. Default value is <code>FailedDocumentsOnly</code>.</p> <p>You can\'t change this backup mode after you create the delivery stream. </p>',
            ),
          ),
        ]),
      ),
      S3Configuration: v.intersect([
        S3DestinationConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration for the backup Amazon S3 location.')),
      ]),
      ProcessingConfiguration: v.optional(
        v.intersect([
          ProcessingConfigurationSchema,
          v.pipe(v.any(), v.description('The data processing configuration.')),
        ]),
      ),
      CloudWatchLoggingOptions: v.optional(
        v.intersect([
          CloudWatchLoggingOptionsSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon CloudWatch logging options for your delivery stream.'),
          ),
        ]),
      ),
      VpcConfiguration: v.optional(
        v.intersect([
          VpcConfigurationSchema,
          v.pipe(v.any(), v.description('The details of the VPC of the Amazon ES destination.')),
        ]),
      ),
    }),
    v.description('Describes the configuration of a destination in Amazon ES.'),
  ),
  v.metadata({ ref: 'ElasticsearchDestinationConfiguration' }),
)

export type ElasticsearchDestinationConfiguration = v.InferOutput<
  typeof ElasticsearchDestinationConfigurationSchema
>

export const AmazonopensearchserviceDomainARNSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'AmazonopensearchserviceDomainARN' }),
)

export type AmazonopensearchserviceDomainARN = v.InferOutput<
  typeof AmazonopensearchserviceDomainARNSchema
>

export const AmazonopensearchserviceClusterEndpointSchema = v.pipe(
  v.pipe(v.string(), v.regex(/https:.*/), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'AmazonopensearchserviceClusterEndpoint' }),
)

export type AmazonopensearchserviceClusterEndpoint = v.InferOutput<
  typeof AmazonopensearchserviceClusterEndpointSchema
>

export const AmazonopensearchserviceIndexNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(80)),
  v.metadata({ ref: 'AmazonopensearchserviceIndexName' }),
)

export type AmazonopensearchserviceIndexName = v.InferOutput<
  typeof AmazonopensearchserviceIndexNameSchema
>

export const AmazonopensearchserviceTypeNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(100)),
  v.metadata({ ref: 'AmazonopensearchserviceTypeName' }),
)

export type AmazonopensearchserviceTypeName = v.InferOutput<
  typeof AmazonopensearchserviceTypeNameSchema
>

export const AmazonopensearchserviceIndexRotationPeriodSchema = v.pipe(
  v.picklist(['NoRotation', 'OneHour', 'OneDay', 'OneWeek', 'OneMonth']),
  v.metadata({ ref: 'AmazonopensearchserviceIndexRotationPeriod' }),
)

export type AmazonopensearchserviceIndexRotationPeriod = v.InferOutput<
  typeof AmazonopensearchserviceIndexRotationPeriodSchema
>

export const AmazonopensearchserviceBufferingIntervalInSecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(900)),
  v.metadata({ ref: 'AmazonopensearchserviceBufferingIntervalInSeconds' }),
)

export type AmazonopensearchserviceBufferingIntervalInSeconds = v.InferOutput<
  typeof AmazonopensearchserviceBufferingIntervalInSecondsSchema
>

export const AmazonopensearchserviceBufferingSizeInMBsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'AmazonopensearchserviceBufferingSizeInMBs' }),
)

export type AmazonopensearchserviceBufferingSizeInMBs = v.InferOutput<
  typeof AmazonopensearchserviceBufferingSizeInMBsSchema
>

export const AmazonopensearchserviceBufferingHintsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        IntervalInSeconds: v.intersect([
          AmazonopensearchserviceBufferingIntervalInSecondsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Buffer incoming data for the specified period of time, in seconds, before delivering it to the destination. The default value is 300 (5 minutes). ',
            ),
          ),
        ]),
        SizeInMBs: v.intersect([
          AmazonopensearchserviceBufferingSizeInMBsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Buffer incoming data to the specified size, in MBs, before delivering it to the destination. The default value is 5.</p> <p>We recommend setting this parameter to a value greater than the amount of data you typically ingest into the delivery stream in 10 seconds. For example, if you typically ingest data at 1 MB/sec, the value should be 10 MB or higher. </p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes the buffering to perform before delivering data to the Amazon OpenSearch Service destination. ',
    ),
  ),
  v.metadata({ ref: 'AmazonopensearchserviceBufferingHints' }),
)

export type AmazonopensearchserviceBufferingHints = v.InferOutput<
  typeof AmazonopensearchserviceBufferingHintsSchema
>

export const AmazonopensearchserviceRetryDurationInSecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(7200)),
  v.metadata({ ref: 'AmazonopensearchserviceRetryDurationInSeconds' }),
)

export type AmazonopensearchserviceRetryDurationInSeconds = v.InferOutput<
  typeof AmazonopensearchserviceRetryDurationInSecondsSchema
>

export const AmazonopensearchserviceRetryOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DurationInSeconds: v.intersect([
          AmazonopensearchserviceRetryDurationInSecondsSchema,
          v.pipe(
            v.any(),
            v.description(
              'After an initial failure to deliver to Amazon OpenSearch Service, the total amount of time during which Kinesis Data Firehose retries delivery (including the first attempt). After this time has elapsed, the failed documents are written to Amazon S3. Default value is 300 seconds (5 minutes). A value of 0 (zero) results in no retries. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Configures retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon OpenSearch Service. ',
    ),
  ),
  v.metadata({ ref: 'AmazonopensearchserviceRetryOptions' }),
)

export type AmazonopensearchserviceRetryOptions = v.InferOutput<
  typeof AmazonopensearchserviceRetryOptionsSchema
>

export const AmazonopensearchserviceS3BackupModeSchema = v.pipe(
  v.picklist(['FailedDocumentsOnly', 'AllDocuments']),
  v.metadata({ ref: 'AmazonopensearchserviceS3BackupMode' }),
)

export type AmazonopensearchserviceS3BackupMode = v.InferOutput<
  typeof AmazonopensearchserviceS3BackupModeSchema
>

export const AmazonopensearchserviceDestinationConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      RoleARN: v.intersect([
        RoleARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role to be assumed by Kinesis Data Firehose for calling the Amazon OpenSearch Service Configuration API and for indexing documents.',
          ),
        ),
      ]),
      DomainARN: v.optional(
        v.intersect([
          AmazonopensearchserviceDomainARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the Amazon OpenSearch Service domain. The IAM role must have permissions for DescribeElasticsearchDomain, DescribeElasticsearchDomains, and DescribeElasticsearchDomainConfig after assuming the role specified in RoleARN. ',
            ),
          ),
        ]),
      ),
      ClusterEndpoint: v.optional(
        v.intersect([
          AmazonopensearchserviceClusterEndpointSchema,
          v.pipe(
            v.any(),
            v.description(
              'The endpoint to use when communicating with the cluster. Specify either this ClusterEndpoint or the DomainARN field. ',
            ),
          ),
        ]),
      ),
      IndexName: v.intersect([
        AmazonopensearchserviceIndexNameSchema,
        v.pipe(v.any(), v.description('The ElasticsearAmazon OpenSearch Service index name.')),
      ]),
      TypeName: v.optional(
        v.intersect([
          AmazonopensearchserviceTypeNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon OpenSearch Service type name. For Elasticsearch 6.x, there can be only one type per index. If you try to specify a new type for an existing index that already has another type, Kinesis Data Firehose returns an error during run time. ',
            ),
          ),
        ]),
      ),
      IndexRotationPeriod: v.optional(
        v.intersect([
          AmazonopensearchserviceIndexRotationPeriodSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon OpenSearch Service index rotation period. Index rotation appends a timestamp to the IndexName to facilitate the expiration of old data.',
            ),
          ),
        ]),
      ),
      BufferingHints: v.optional(
        v.intersect([
          AmazonopensearchserviceBufferingHintsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The buffering options. If no value is specified, the default values for AmazonopensearchserviceBufferingHints are used. ',
            ),
          ),
        ]),
      ),
      RetryOptions: v.optional(
        v.intersect([
          AmazonopensearchserviceRetryOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon OpenSearch Service. The default value is 300 (5 minutes). ',
            ),
          ),
        ]),
      ),
      S3BackupMode: v.optional(
        v.intersect([
          AmazonopensearchserviceS3BackupModeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Defines how documents should be delivered to Amazon S3. When it is set to FailedDocumentsOnly, Kinesis Data Firehose writes any documents that could not be indexed to the configured Amazon S3 destination, with AmazonOpenSearchService-failed/ appended to the key prefix. When set to AllDocuments, Kinesis Data Firehose delivers all incoming records to Amazon S3, and also writes failed documents with AmazonOpenSearchService-failed/ appended to the prefix. ',
            ),
          ),
        ]),
      ),
      S3Configuration: S3DestinationConfigurationSchema,
      ProcessingConfiguration: v.optional(ProcessingConfigurationSchema),
      CloudWatchLoggingOptions: v.optional(CloudWatchLoggingOptionsSchema),
      VpcConfiguration: v.optional(VpcConfigurationSchema),
    }),
    v.description('Describes the configuration of a destination in Amazon OpenSearch Service'),
  ),
  v.metadata({ ref: 'AmazonopensearchserviceDestinationConfiguration' }),
)

export type AmazonopensearchserviceDestinationConfiguration = v.InferOutput<
  typeof AmazonopensearchserviceDestinationConfigurationSchema
>

export const HECEndpointSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(2048)),
  v.metadata({ ref: 'HECEndpoint' }),
)

export type HECEndpoint = v.InferOutput<typeof HECEndpointSchema>

export const HECEndpointTypeSchema = v.pipe(
  v.picklist(['Raw', 'Event']),
  v.metadata({ ref: 'HECEndpointType' }),
)

export type HECEndpointType = v.InferOutput<typeof HECEndpointTypeSchema>

export const HECTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(2048)),
  v.metadata({ ref: 'HECToken' }),
)

export type HECToken = v.InferOutput<typeof HECTokenSchema>

export const HECAcknowledgmentTimeoutInSecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(180), v.maxValue(600)),
  v.metadata({ ref: 'HECAcknowledgmentTimeoutInSeconds' }),
)

export type HECAcknowledgmentTimeoutInSeconds = v.InferOutput<
  typeof HECAcknowledgmentTimeoutInSecondsSchema
>

export const SplunkRetryDurationInSecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(7200)),
  v.metadata({ ref: 'SplunkRetryDurationInSeconds' }),
)

export type SplunkRetryDurationInSeconds = v.InferOutput<typeof SplunkRetryDurationInSecondsSchema>

export const SplunkRetryOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DurationInSeconds: v.intersect([
          SplunkRetryDurationInSecondsSchema,
          v.pipe(
            v.any(),
            v.description(
              "The total amount of time that Kinesis Data Firehose spends on retries. This duration starts after the initial attempt to send data to Splunk fails. It doesn't include the periods during which Kinesis Data Firehose waits for acknowledgment from Splunk after each attempt.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "Configures retry behavior in case Kinesis Data Firehose is unable to deliver documents to Splunk, or if it doesn't receive an acknowledgment from Splunk.",
    ),
  ),
  v.metadata({ ref: 'SplunkRetryOptions' }),
)

export type SplunkRetryOptions = v.InferOutput<typeof SplunkRetryOptionsSchema>

export const SplunkS3BackupModeSchema = v.pipe(
  v.picklist(['FailedEventsOnly', 'AllEvents']),
  v.metadata({ ref: 'SplunkS3BackupMode' }),
)

export type SplunkS3BackupMode = v.InferOutput<typeof SplunkS3BackupModeSchema>

export const SplunkDestinationConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      HECEndpoint: v.intersect([
        HECEndpointSchema,
        v.pipe(
          v.any(),
          v.description(
            'The HTTP Event Collector (HEC) endpoint to which Kinesis Data Firehose sends your data.',
          ),
        ),
      ]),
      HECEndpointType: v.intersect([
        HECEndpointTypeSchema,
        v.pipe(v.any(), v.description('This type can be either "Raw" or "Event."')),
      ]),
      HECToken: v.intersect([
        HECTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'This is a GUID that you obtain from your Splunk cluster when you create a new HEC endpoint.',
          ),
        ),
      ]),
      HECAcknowledgmentTimeoutInSeconds: v.optional(
        v.intersect([
          HECAcknowledgmentTimeoutInSecondsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The amount of time that Kinesis Data Firehose waits to receive an acknowledgment from Splunk after it sends it data. At the end of the timeout period, Kinesis Data Firehose either tries to send the data again or considers it an error, based on your retry settings.',
            ),
          ),
        ]),
      ),
      RetryOptions: v.optional(
        v.intersect([
          SplunkRetryOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              "The retry behavior in case Kinesis Data Firehose is unable to deliver data to Splunk, or if it doesn't receive an acknowledgment of receipt from Splunk.",
            ),
          ),
        ]),
      ),
      S3BackupMode: v.optional(
        v.intersect([
          SplunkS3BackupModeSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Defines how documents should be delivered to Amazon S3. When set to <code>FailedEventsOnly</code>, Kinesis Data Firehose writes any data that could not be indexed to the configured Amazon S3 destination. When set to <code>AllEvents</code>, Kinesis Data Firehose delivers all incoming records to Amazon S3, and also writes failed documents to Amazon S3. The default value is <code>FailedEventsOnly</code>.</p> <p>You can update this backup mode from <code>FailedEventsOnly</code> to <code>AllEvents</code>. You can't update it from <code>AllEvents</code> to <code>FailedEventsOnly</code>.</p>",
            ),
          ),
        ]),
      ),
      S3Configuration: v.intersect([
        S3DestinationConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration for the backup Amazon S3 location.')),
      ]),
      ProcessingConfiguration: v.optional(
        v.intersect([
          ProcessingConfigurationSchema,
          v.pipe(v.any(), v.description('The data processing configuration.')),
        ]),
      ),
      CloudWatchLoggingOptions: v.optional(
        v.intersect([
          CloudWatchLoggingOptionsSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon CloudWatch logging options for your delivery stream.'),
          ),
        ]),
      ),
    }),
    v.description('Describes the configuration of a destination in Splunk.'),
  ),
  v.metadata({ ref: 'SplunkDestinationConfiguration' }),
)

export type SplunkDestinationConfiguration = v.InferOutput<
  typeof SplunkDestinationConfigurationSchema
>

export const HttpEndpointUrlSchema = v.pipe(
  v.pipe(v.string(), v.regex(/https:\/\/.*/), v.minCodePoints(1), v.maxCodePoints(1000)),
  v.metadata({ ref: 'HttpEndpointUrl' }),
)

export type HttpEndpointUrl = v.InferOutput<typeof HttpEndpointUrlSchema>

export const HttpEndpointNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(?!\s*$).+/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'HttpEndpointName' }),
)

export type HttpEndpointName = v.InferOutput<typeof HttpEndpointNameSchema>

export const HttpEndpointAccessKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(4096)),
  v.metadata({ ref: 'HttpEndpointAccessKey' }),
)

export type HttpEndpointAccessKey = v.InferOutput<typeof HttpEndpointAccessKeySchema>

export const HttpEndpointConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      Url: v.intersect([
        HttpEndpointUrlSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The URL of the HTTP endpoint selected as the destination.</p> <important> <p>If you choose an HTTP endpoint as your destination, review and follow the instructions in the <a href="https://docs.aws.amazon.com/firehose/latest/dev/httpdeliveryrequestresponse.html">Appendix - HTTP Endpoint Delivery Request and Response Specifications</a>.</p> </important>',
          ),
        ),
      ]),
      Name: v.optional(
        v.intersect([
          HttpEndpointNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the HTTP endpoint selected as the destination.'),
          ),
        ]),
      ),
      AccessKey: v.optional(
        v.intersect([
          HttpEndpointAccessKeySchema,
          v.pipe(
            v.any(),
            v.description(
              'The access key required for Kinesis Firehose to authenticate with the HTTP endpoint selected as the destination.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Describes the configuration of the HTTP endpoint to which Kinesis Firehose delivers data.',
    ),
  ),
  v.metadata({ ref: 'HttpEndpointConfiguration' }),
)

export type HttpEndpointConfiguration = v.InferOutput<typeof HttpEndpointConfigurationSchema>

export const HttpEndpointBufferingSizeInMBsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)),
  v.metadata({ ref: 'HttpEndpointBufferingSizeInMBs' }),
)

export type HttpEndpointBufferingSizeInMBs = v.InferOutput<
  typeof HttpEndpointBufferingSizeInMBsSchema
>

export const HttpEndpointBufferingIntervalInSecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(900)),
  v.metadata({ ref: 'HttpEndpointBufferingIntervalInSeconds' }),
)

export type HttpEndpointBufferingIntervalInSeconds = v.InferOutput<
  typeof HttpEndpointBufferingIntervalInSecondsSchema
>

export const HttpEndpointBufferingHintsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SizeInMBs: v.intersect([
          HttpEndpointBufferingSizeInMBsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Buffer incoming data to the specified size, in MBs, before delivering it to the destination. The default value is 5. </p> <p>We recommend setting this parameter to a value greater than the amount of data you typically ingest into the delivery stream in 10 seconds. For example, if you typically ingest data at 1 MB/sec, the value should be 10 MB or higher. </p>',
            ),
          ),
        ]),
        IntervalInSeconds: v.intersect([
          HttpEndpointBufferingIntervalInSecondsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Buffer incoming data for the specified period of time, in seconds, before delivering it to the destination. The default value is 300 (5 minutes). ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes the buffering options that can be applied before data is delivered to the HTTP endpoint destination. Kinesis Data Firehose treats these options as hints, and it might choose to use more optimal values. The <code>SizeInMBs</code> and <code>IntervalInSeconds</code> parameters are optional. However, if specify a value for one of them, you must also provide a value for the other. ',
    ),
  ),
  v.metadata({ ref: 'HttpEndpointBufferingHints' }),
)

export type HttpEndpointBufferingHints = v.InferOutput<typeof HttpEndpointBufferingHintsSchema>

export const ContentEncodingSchema = v.pipe(
  v.picklist(['NONE', 'GZIP']),
  v.metadata({ ref: 'ContentEncoding' }),
)

export type ContentEncoding = v.InferOutput<typeof ContentEncodingSchema>

export const HttpEndpointAttributeNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(?!\s*$).+/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'HttpEndpointAttributeName' }),
)

export type HttpEndpointAttributeName = v.InferOutput<typeof HttpEndpointAttributeNameSchema>

export const HttpEndpointAttributeValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(1024)),
  v.metadata({ ref: 'HttpEndpointAttributeValue' }),
)

export type HttpEndpointAttributeValue = v.InferOutput<typeof HttpEndpointAttributeValueSchema>

export const HttpEndpointCommonAttributeSchema = v.pipe(
  v.pipe(
    v.object({
      AttributeName: v.intersect([
        HttpEndpointAttributeNameSchema,
        v.pipe(v.any(), v.description('The name of the HTTP endpoint common attribute.')),
      ]),
      AttributeValue: v.intersect([
        HttpEndpointAttributeValueSchema,
        v.pipe(v.any(), v.description('The value of the HTTP endpoint common attribute.')),
      ]),
    }),
    v.description(
      "Describes the metadata that's delivered to the specified HTTP endpoint destination.",
    ),
  ),
  v.metadata({ ref: 'HttpEndpointCommonAttribute' }),
)

export type HttpEndpointCommonAttribute = v.InferOutput<typeof HttpEndpointCommonAttributeSchema>

export const HttpEndpointCommonAttributesListSchema = v.pipe(
  v.pipe(v.array(HttpEndpointCommonAttributeSchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'HttpEndpointCommonAttributesList' }),
)

export type HttpEndpointCommonAttributesList = v.InferOutput<
  typeof HttpEndpointCommonAttributesListSchema
>

export const HttpEndpointRequestConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ContentEncoding: v.intersect([
          ContentEncodingSchema,
          v.pipe(
            v.any(),
            v.description(
              'Kinesis Data Firehose uses the content encoding to compress the body of a request before sending the request to the destination. For more information, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Encoding">Content-Encoding</a> in MDN Web Docs, the official Mozilla documentation.',
            ),
          ),
        ]),
        CommonAttributes: v.intersect([
          HttpEndpointCommonAttributesListSchema,
          v.pipe(
            v.any(),
            v.description('Describes the metadata sent to the HTTP endpoint destination.'),
          ),
        ]),
      }),
    ),
    v.description('The configuration of the HTTP endpoint request.'),
  ),
  v.metadata({ ref: 'HttpEndpointRequestConfiguration' }),
)

export type HttpEndpointRequestConfiguration = v.InferOutput<
  typeof HttpEndpointRequestConfigurationSchema
>

export const HttpEndpointRetryDurationInSecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(7200)),
  v.metadata({ ref: 'HttpEndpointRetryDurationInSeconds' }),
)

export type HttpEndpointRetryDurationInSeconds = v.InferOutput<
  typeof HttpEndpointRetryDurationInSecondsSchema
>

export const HttpEndpointRetryOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DurationInSeconds: v.intersect([
          HttpEndpointRetryDurationInSecondsSchema,
          v.pipe(
            v.any(),
            v.description(
              "The total amount of time that Kinesis Data Firehose spends on retries. This duration starts after the initial attempt to send data to the custom destination via HTTPS endpoint fails. It doesn't include the periods during which Kinesis Data Firehose waits for acknowledgment from the specified destination after each attempt. ",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "Describes the retry behavior in case Kinesis Data Firehose is unable to deliver data to the specified HTTP endpoint destination, or if it doesn't receive a valid acknowledgment of receipt from the specified HTTP endpoint destination.",
    ),
  ),
  v.metadata({ ref: 'HttpEndpointRetryOptions' }),
)

export type HttpEndpointRetryOptions = v.InferOutput<typeof HttpEndpointRetryOptionsSchema>

export const HttpEndpointS3BackupModeSchema = v.pipe(
  v.picklist(['FailedDataOnly', 'AllData']),
  v.metadata({ ref: 'HttpEndpointS3BackupMode' }),
)

export type HttpEndpointS3BackupMode = v.InferOutput<typeof HttpEndpointS3BackupModeSchema>

export const HttpEndpointDestinationConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      EndpointConfiguration: v.intersect([
        HttpEndpointConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The configuration of the HTTP endpoint selected as the destination.'),
        ),
      ]),
      BufferingHints: v.optional(
        v.intersect([
          HttpEndpointBufferingHintsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The buffering options that can be used before data is delivered to the specified destination. Kinesis Data Firehose treats these options as hints, and it might choose to use more optimal values. The <code>SizeInMBs</code> and <code>IntervalInSeconds</code> parameters are optional. However, if you specify a value for one of them, you must also provide a value for the other. ',
            ),
          ),
        ]),
      ),
      CloudWatchLoggingOptions: v.optional(CloudWatchLoggingOptionsSchema),
      RequestConfiguration: v.optional(
        v.intersect([
          HttpEndpointRequestConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The configuration of the requeste sent to the HTTP endpoint specified as the destination.',
            ),
          ),
        ]),
      ),
      ProcessingConfiguration: v.optional(ProcessingConfigurationSchema),
      RoleARN: v.optional(
        v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'Kinesis Data Firehose uses this IAM role for all the permissions that the delivery stream needs.',
            ),
          ),
        ]),
      ),
      RetryOptions: v.optional(
        v.intersect([
          HttpEndpointRetryOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              "Describes the retry behavior in case Kinesis Data Firehose is unable to deliver data to the specified HTTP endpoint destination, or if it doesn't receive a valid acknowledgment of receipt from the specified HTTP endpoint destination.",
            ),
          ),
        ]),
      ),
      S3BackupMode: v.optional(
        v.intersect([
          HttpEndpointS3BackupModeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the S3 bucket backup options for the data that Kinesis Data Firehose delivers to the HTTP endpoint destination. You can back up all documents (<code>AllData</code>) or only the documents that Kinesis Data Firehose could not deliver to the specified HTTP endpoint destination (<code>FailedDataOnly</code>).',
            ),
          ),
        ]),
      ),
      S3Configuration: S3DestinationConfigurationSchema,
    }),
    v.description('Describes the configuration of the HTTP endpoint destination.'),
  ),
  v.metadata({ ref: 'HttpEndpointDestinationConfiguration' }),
)

export type HttpEndpointDestinationConfiguration = v.InferOutput<
  typeof HttpEndpointDestinationConfigurationSchema
>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(?!aws:)[\p{L}\p{Z}\p{N}_.:\/=+\-@%]*$/u),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[\p{L}\p{Z}\p{N}_.:\/=+\-@%]*$/u),
    v.minCodePoints(0),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([
        TagKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the tag. Maximum length: 128 characters. Valid characters: Unicode letters, digits, white space, _ . / = + - % @',
          ),
        ),
      ]),
      Value: v.optional(
        v.intersect([
          TagValueSchema,
          v.pipe(
            v.any(),
            v.description(
              'An optional string, which you can use to describe or define the tag. Maximum length: 256 characters. Valid characters: Unicode letters, digits, white space, _ . / = + - % @',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Metadata that you can assign to a delivery stream, consisting of a key-value pair.',
    ),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagDeliveryStreamInputTagListSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'TagDeliveryStreamInputTagList' }),
)

export type TagDeliveryStreamInputTagList = v.InferOutput<
  typeof TagDeliveryStreamInputTagListSchema
>

export const AmazonOpenSearchServerlessCollectionEndpointSchema = v.pipe(
  v.pipe(v.string(), v.regex(/https:.*/), v.minCodePoints(1), v.maxCodePoints(512)),
  v.metadata({ ref: 'AmazonOpenSearchServerlessCollectionEndpoint' }),
)

export type AmazonOpenSearchServerlessCollectionEndpoint = v.InferOutput<
  typeof AmazonOpenSearchServerlessCollectionEndpointSchema
>

export const AmazonOpenSearchServerlessIndexNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(80)),
  v.metadata({ ref: 'AmazonOpenSearchServerlessIndexName' }),
)

export type AmazonOpenSearchServerlessIndexName = v.InferOutput<
  typeof AmazonOpenSearchServerlessIndexNameSchema
>

export const AmazonOpenSearchServerlessBufferingIntervalInSecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(900)),
  v.metadata({ ref: 'AmazonOpenSearchServerlessBufferingIntervalInSeconds' }),
)

export type AmazonOpenSearchServerlessBufferingIntervalInSeconds = v.InferOutput<
  typeof AmazonOpenSearchServerlessBufferingIntervalInSecondsSchema
>

export const AmazonOpenSearchServerlessBufferingSizeInMBsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'AmazonOpenSearchServerlessBufferingSizeInMBs' }),
)

export type AmazonOpenSearchServerlessBufferingSizeInMBs = v.InferOutput<
  typeof AmazonOpenSearchServerlessBufferingSizeInMBsSchema
>

export const AmazonOpenSearchServerlessBufferingHintsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        IntervalInSeconds: v.intersect([
          AmazonOpenSearchServerlessBufferingIntervalInSecondsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Buffer incoming data for the specified period of time, in seconds, before delivering it to the destination. The default value is 300 (5 minutes).',
            ),
          ),
        ]),
        SizeInMBs: v.intersect([
          AmazonOpenSearchServerlessBufferingSizeInMBsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Buffer incoming data to the specified size, in MBs, before delivering it to the destination. The default value is 5. </p> <p>We recommend setting this parameter to a value greater than the amount of data you typically ingest into the delivery stream in 10 seconds. For example, if you typically ingest data at 1 MB/sec, the value should be 10 MB or higher.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Describes the buffering to perform before delivering data to the Serverless offering for Amazon OpenSearch Service destination.',
    ),
  ),
  v.metadata({ ref: 'AmazonOpenSearchServerlessBufferingHints' }),
)

export type AmazonOpenSearchServerlessBufferingHints = v.InferOutput<
  typeof AmazonOpenSearchServerlessBufferingHintsSchema
>

export const AmazonOpenSearchServerlessRetryDurationInSecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(7200)),
  v.metadata({ ref: 'AmazonOpenSearchServerlessRetryDurationInSeconds' }),
)

export type AmazonOpenSearchServerlessRetryDurationInSeconds = v.InferOutput<
  typeof AmazonOpenSearchServerlessRetryDurationInSecondsSchema
>

export const AmazonOpenSearchServerlessRetryOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DurationInSeconds: v.intersect([
          AmazonOpenSearchServerlessRetryDurationInSecondsSchema,
          v.pipe(
            v.any(),
            v.description(
              'After an initial failure to deliver to the Serverless offering for Amazon OpenSearch Service, the total amount of time during which Kinesis Data Firehose retries delivery (including the first attempt). After this time has elapsed, the failed documents are written to Amazon S3. Default value is 300 seconds (5 minutes). A value of 0 (zero) results in no retries.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Configures retry behavior in case Kinesis Data Firehose is unable to deliver documents to the Serverless offering for Amazon OpenSearch Service.',
    ),
  ),
  v.metadata({ ref: 'AmazonOpenSearchServerlessRetryOptions' }),
)

export type AmazonOpenSearchServerlessRetryOptions = v.InferOutput<
  typeof AmazonOpenSearchServerlessRetryOptionsSchema
>

export const AmazonOpenSearchServerlessS3BackupModeSchema = v.pipe(
  v.picklist(['FailedDocumentsOnly', 'AllDocuments']),
  v.metadata({ ref: 'AmazonOpenSearchServerlessS3BackupMode' }),
)

export type AmazonOpenSearchServerlessS3BackupMode = v.InferOutput<
  typeof AmazonOpenSearchServerlessS3BackupModeSchema
>

export const AmazonOpenSearchServerlessDestinationConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      RoleARN: v.intersect([
        RoleARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role to be assumed by Kinesis Data Firehose for calling the Serverless offering for Amazon OpenSearch Service Configuration API and for indexing documents.',
          ),
        ),
      ]),
      CollectionEndpoint: v.optional(
        v.intersect([
          AmazonOpenSearchServerlessCollectionEndpointSchema,
          v.pipe(
            v.any(),
            v.description(
              'The endpoint to use when communicating with the collection in the Serverless offering for Amazon OpenSearch Service.',
            ),
          ),
        ]),
      ),
      IndexName: v.intersect([
        AmazonOpenSearchServerlessIndexNameSchema,
        v.pipe(
          v.any(),
          v.description('The Serverless offering for Amazon OpenSearch Service index name.'),
        ),
      ]),
      BufferingHints: v.optional(
        v.intersect([
          AmazonOpenSearchServerlessBufferingHintsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The buffering options. If no value is specified, the default values for AmazonopensearchserviceBufferingHints are used.',
            ),
          ),
        ]),
      ),
      RetryOptions: v.optional(
        v.intersect([
          AmazonOpenSearchServerlessRetryOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to the Serverless offering for Amazon OpenSearch Service. The default value is 300 (5 minutes).',
            ),
          ),
        ]),
      ),
      S3BackupMode: v.optional(
        v.intersect([
          AmazonOpenSearchServerlessS3BackupModeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Defines how documents should be delivered to Amazon S3. When it is set to FailedDocumentsOnly, Kinesis Data Firehose writes any documents that could not be indexed to the configured Amazon S3 destination, with AmazonOpenSearchService-failed/ appended to the key prefix. When set to AllDocuments, Kinesis Data Firehose delivers all incoming records to Amazon S3, and also writes failed documents with AmazonOpenSearchService-failed/ appended to the prefix.',
            ),
          ),
        ]),
      ),
      S3Configuration: S3DestinationConfigurationSchema,
      ProcessingConfiguration: v.optional(ProcessingConfigurationSchema),
      CloudWatchLoggingOptions: v.optional(CloudWatchLoggingOptionsSchema),
      VpcConfiguration: v.optional(VpcConfigurationSchema),
    }),
    v.description(
      'Describes the configuration of a destination in the Serverless offering for Amazon OpenSearch Service.',
    ),
  ),
  v.metadata({ ref: 'AmazonOpenSearchServerlessDestinationConfiguration' }),
)

export type AmazonOpenSearchServerlessDestinationConfiguration = v.InferOutput<
  typeof AmazonOpenSearchServerlessDestinationConfigurationSchema
>

export const CreateDeliveryStreamInputSchema = v.pipe(
  v.object({
    DeliveryStreamName: v.intersect([
      DeliveryStreamNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the delivery stream. This name must be unique per Amazon Web Services account in the same Amazon Web Services Region. If the delivery streams are in different accounts or different Regions, you can have multiple delivery streams with the same name.',
        ),
      ),
    ]),
    DeliveryStreamType: v.optional(
      v.intersect([
        DeliveryStreamTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The delivery stream type. This parameter can be one of the following values:</p> <ul> <li> <p> <code>DirectPut</code>: Provider applications access the delivery stream directly.</p> </li> <li> <p> <code>KinesisStreamAsSource</code>: The delivery stream uses a Kinesis data stream as a source.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    KinesisStreamSourceConfiguration: v.optional(
      v.intersect([
        KinesisStreamSourceConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'When a Kinesis data stream is used as the source for the delivery stream, a <a>KinesisStreamSourceConfiguration</a> containing the Kinesis data stream Amazon Resource Name (ARN) and the role ARN for the source stream.',
          ),
        ),
      ]),
    ),
    DeliveryStreamEncryptionConfigurationInput: v.optional(
      v.intersect([
        DeliveryStreamEncryptionConfigurationInputSchema,
        v.pipe(
          v.any(),
          v.description(
            'Used to specify the type and Amazon Resource Name (ARN) of the KMS key needed for Server-Side Encryption (SSE).',
          ),
        ),
      ]),
    ),
    S3DestinationConfiguration: v.optional(
      v.intersect([
        S3DestinationConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            '[Deprecated] The destination in Amazon S3. You can specify only one destination.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
    ),
    ExtendedS3DestinationConfiguration: v.optional(
      v.intersect([
        ExtendedS3DestinationConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The destination in Amazon S3. You can specify only one destination.'),
        ),
      ]),
    ),
    RedshiftDestinationConfiguration: v.optional(
      v.intersect([
        RedshiftDestinationConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The destination in Amazon Redshift. You can specify only one destination.',
          ),
        ),
      ]),
    ),
    ElasticsearchDestinationConfiguration: v.optional(
      v.intersect([
        ElasticsearchDestinationConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The destination in Amazon ES. You can specify only one destination.'),
        ),
      ]),
    ),
    AmazonopensearchserviceDestinationConfiguration: v.optional(
      v.intersect([
        AmazonopensearchserviceDestinationConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The destination in Amazon OpenSearch Service. You can specify only one destination.',
          ),
        ),
      ]),
    ),
    SplunkDestinationConfiguration: v.optional(
      v.intersect([
        SplunkDestinationConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The destination in Splunk. You can specify only one destination.'),
        ),
      ]),
    ),
    HttpEndpointDestinationConfiguration: v.optional(
      v.intersect([
        HttpEndpointDestinationConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Enables configuring Kinesis Firehose to deliver data to any HTTP endpoint destination. You can specify only one destination.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagDeliveryStreamInputTagListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A set of tags to assign to the delivery stream. A tag is a key-value pair that you can define and assign to Amazon Web Services resources. Tags are metadata. For example, you can add friendly names and descriptions or other types of information that can help you distinguish the delivery stream. For more information about tags, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html">Using Cost Allocation Tags</a> in the Amazon Web Services Billing and Cost Management User Guide.</p> <p>You can specify up to 50 tags when creating a delivery stream.</p>',
          ),
        ),
      ]),
    ),
    AmazonOpenSearchServerlessDestinationConfiguration: v.optional(
      v.intersect([
        AmazonOpenSearchServerlessDestinationConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The destination in the Serverless offering for Amazon OpenSearch Service. You can specify only one destination.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateDeliveryStreamInput' }),
)

export type CreateDeliveryStreamInput = v.InferOutput<typeof CreateDeliveryStreamInputSchema>

export const InvalidArgumentExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidArgumentException' }),
)

export type InvalidArgumentException = v.InferOutput<typeof InvalidArgumentExceptionSchema>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const ResourceInUseExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceInUseException' }),
)

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const InvalidKMSResourceExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidKMSResourceException' }),
)

export type InvalidKMSResourceException = v.InferOutput<typeof InvalidKMSResourceExceptionSchema>

export const DeleteDeliveryStreamOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteDeliveryStreamOutput' }),
)

export type DeleteDeliveryStreamOutput = v.InferOutput<typeof DeleteDeliveryStreamOutputSchema>

export const DeleteDeliveryStreamInputSchema = v.pipe(
  v.object({
    DeliveryStreamName: v.intersect([
      DeliveryStreamNameSchema,
      v.pipe(v.any(), v.description('The name of the delivery stream.')),
    ]),
    AllowForceDelete: v.optional(
      v.intersect([
        BooleanObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Set this to true if you want to delete the delivery stream even if Kinesis Data Firehose is unable to retire the grant for the CMK. Kinesis Data Firehose might be unable to retire the grant due to a customer error, such as when the CMK or the grant are in an invalid state. If you force deletion, you can then use the <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_RevokeGrant.html">RevokeGrant</a> operation to revoke the grant you gave to Kinesis Data Firehose. If a failure to retire the grant happens due to an Amazon Web Services KMS issue, Kinesis Data Firehose keeps retrying the delete operation.</p> <p>The default value is false.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DeleteDeliveryStreamInput' }),
)

export type DeleteDeliveryStreamInput = v.InferOutput<typeof DeleteDeliveryStreamInputSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const DeliveryStreamStatusSchema = v.pipe(
  v.picklist(['CREATING', 'CREATING_FAILED', 'DELETING', 'DELETING_FAILED', 'ACTIVE']),
  v.metadata({ ref: 'DeliveryStreamStatus' }),
)

export type DeliveryStreamStatus = v.InferOutput<typeof DeliveryStreamStatusSchema>

export const DeliveryStreamFailureTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'DeliveryStreamFailureType' }),
)

export type DeliveryStreamFailureType = v.InferOutput<typeof DeliveryStreamFailureTypeSchema>

export const FailureDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      Type: v.intersect([
        DeliveryStreamFailureTypeSchema,
        v.pipe(v.any(), v.description('The type of error that caused the failure.')),
      ]),
      Details: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description('A message providing details about the error that caused the failure.'),
        ),
      ]),
    }),
    v.description(
      'Provides details in case one of the following operations fails due to an error related to KMS: <a>CreateDeliveryStream</a>, <a>DeleteDeliveryStream</a>, <a>StartDeliveryStreamEncryption</a>, <a>StopDeliveryStreamEncryption</a>.',
    ),
  ),
  v.metadata({ ref: 'FailureDescription' }),
)

export type FailureDescription = v.InferOutput<typeof FailureDescriptionSchema>

export const DeliveryStreamEncryptionStatusSchema = v.pipe(
  v.picklist([
    'ENABLED',
    'ENABLING',
    'ENABLING_FAILED',
    'DISABLED',
    'DISABLING',
    'DISABLING_FAILED',
  ]),
  v.metadata({ ref: 'DeliveryStreamEncryptionStatus' }),
)

export type DeliveryStreamEncryptionStatus = v.InferOutput<
  typeof DeliveryStreamEncryptionStatusSchema
>

export const DeliveryStreamEncryptionConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        KeyARN: v.intersect([
          AWSKMSKeyARNSchema,
          v.pipe(
            v.any(),
            v.description(
              "If <code>KeyType</code> is <code>CUSTOMER_MANAGED_CMK</code>, this field contains the ARN of the customer managed CMK. If <code>KeyType</code> is <code>Amazon Web Services_OWNED_CMK</code>, <code>DeliveryStreamEncryptionConfiguration</code> doesn't contain a value for <code>KeyARN</code>.",
            ),
          ),
        ]),
        KeyType: v.intersect([
          KeyTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates the type of customer master key (CMK) that is used for encryption. The default setting is <code>Amazon Web Services_OWNED_CMK</code>. For more information about CMKs, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#master_keys">Customer Master Keys (CMKs)</a>.',
            ),
          ),
        ]),
        Status: v.intersect([
          DeliveryStreamEncryptionStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'This is the server-side encryption (SSE) status for the delivery stream. For a full description of the different values of this status, see <a>StartDeliveryStreamEncryption</a> and <a>StopDeliveryStreamEncryption</a>. If this status is <code>ENABLING_FAILED</code> or <code>DISABLING_FAILED</code>, it is the status of the most recent attempt to enable or disable SSE, respectively.',
            ),
          ),
        ]),
        FailureDescription: v.intersect([
          FailureDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides details in case one of the following operations fails due to an error related to KMS: <a>CreateDeliveryStream</a>, <a>DeleteDeliveryStream</a>, <a>StartDeliveryStreamEncryption</a>, <a>StopDeliveryStreamEncryption</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains information about the server-side encryption (SSE) status for the delivery stream, the type customer master key (CMK) in use, if any, and the ARN of the CMK. You can get <code>DeliveryStreamEncryptionConfiguration</code> by invoking the <a>DescribeDeliveryStream</a> operation. ',
    ),
  ),
  v.metadata({ ref: 'DeliveryStreamEncryptionConfiguration' }),
)

export type DeliveryStreamEncryptionConfiguration = v.InferOutput<
  typeof DeliveryStreamEncryptionConfigurationSchema
>

export const DeliveryStreamVersionIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9]+/), v.minCodePoints(1), v.maxCodePoints(50)),
  v.metadata({ ref: 'DeliveryStreamVersionId' }),
)

export type DeliveryStreamVersionId = v.InferOutput<typeof DeliveryStreamVersionIdSchema>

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

export const DeliveryStartTimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'DeliveryStartTimestamp' }),
)

export type DeliveryStartTimestamp = v.InferOutput<typeof DeliveryStartTimestampSchema>

export const KinesisStreamSourceDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        KinesisStreamARN: v.intersect([
          KinesisStreamARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the source Kinesis data stream. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-kinesis-streams">Amazon Kinesis Data Streams ARN Format</a>.',
            ),
          ),
        ]),
        RoleARN: v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the role used by the source Kinesis data stream. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html#arn-syntax-iam">Amazon Web Services Identity and Access Management (IAM) ARN Format</a>.',
            ),
          ),
        ]),
        DeliveryStartTimestamp: v.intersect([
          DeliveryStartTimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'Kinesis Data Firehose starts retrieving records from the Kinesis data stream starting with this timestamp.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Details about a Kinesis data stream used as the source for a Kinesis Data Firehose delivery stream.',
    ),
  ),
  v.metadata({ ref: 'KinesisStreamSourceDescription' }),
)

export type KinesisStreamSourceDescription = v.InferOutput<
  typeof KinesisStreamSourceDescriptionSchema
>

export const SourceDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        KinesisStreamSourceDescription: v.intersect([
          KinesisStreamSourceDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The <a>KinesisStreamSourceDescription</a> value for the source Kinesis data stream.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Details about a Kinesis data stream used as the source for a Kinesis Data Firehose delivery stream.',
    ),
  ),
  v.metadata({ ref: 'SourceDescription' }),
)

export type SourceDescription = v.InferOutput<typeof SourceDescriptionSchema>

export const DestinationIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9-]+/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.metadata({ ref: 'DestinationId' }),
)

export type DestinationId = v.InferOutput<typeof DestinationIdSchema>

export const S3DestinationDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      RoleARN: v.intersect([
        RoleARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
          ),
        ),
      ]),
      BucketARN: v.intersect([
        BucketARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
          ),
        ),
      ]),
      Prefix: v.optional(
        v.intersect([
          PrefixSchema,
          v.pipe(
            v.any(),
            v.description(
              'The "YYYY/MM/DD/HH" time format prefix is automatically used for delivered Amazon S3 files. You can also specify a custom prefix, as described in <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
            ),
          ),
        ]),
      ),
      ErrorOutputPrefix: v.optional(
        v.intersect([
          ErrorOutputPrefixSchema,
          v.pipe(
            v.any(),
            v.description(
              'A prefix that Kinesis Data Firehose evaluates and adds to failed records before writing them to S3. This prefix appears immediately following the bucket name. For information about how to specify this prefix, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
            ),
          ),
        ]),
      ),
      BufferingHints: v.intersect([
        BufferingHintsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The buffering option. If no value is specified, <code>BufferingHints</code> object default values are used.',
          ),
        ),
      ]),
      CompressionFormat: v.intersect([
        CompressionFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The compression format. If no value is specified, the default is <code>UNCOMPRESSED</code>.',
          ),
        ),
      ]),
      EncryptionConfiguration: v.intersect([
        EncryptionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The encryption configuration. If no value is specified, the default is no encryption.',
          ),
        ),
      ]),
      CloudWatchLoggingOptions: v.optional(
        v.intersect([
          CloudWatchLoggingOptionsSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon CloudWatch logging options for your delivery stream.'),
          ),
        ]),
      ),
    }),
    v.description('Describes a destination in Amazon S3.'),
  ),
  v.metadata({ ref: 'S3DestinationDescription' }),
)

export type S3DestinationDescription = v.InferOutput<typeof S3DestinationDescriptionSchema>

export const ExtendedS3DestinationDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      RoleARN: v.intersect([
        RoleARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
          ),
        ),
      ]),
      BucketARN: v.intersect([
        BucketARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
          ),
        ),
      ]),
      Prefix: v.optional(
        v.intersect([
          PrefixSchema,
          v.pipe(
            v.any(),
            v.description(
              'The "YYYY/MM/DD/HH" time format prefix is automatically used for delivered Amazon S3 files. You can also specify a custom prefix, as described in <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
            ),
          ),
        ]),
      ),
      ErrorOutputPrefix: v.optional(
        v.intersect([
          ErrorOutputPrefixSchema,
          v.pipe(
            v.any(),
            v.description(
              'A prefix that Kinesis Data Firehose evaluates and adds to failed records before writing them to S3. This prefix appears immediately following the bucket name. For information about how to specify this prefix, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
            ),
          ),
        ]),
      ),
      BufferingHints: v.intersect([
        BufferingHintsSchema,
        v.pipe(v.any(), v.description('The buffering option.')),
      ]),
      CompressionFormat: v.intersect([
        CompressionFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The compression format. If no value is specified, the default is <code>UNCOMPRESSED</code>.',
          ),
        ),
      ]),
      EncryptionConfiguration: v.intersect([
        EncryptionConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The encryption configuration. If no value is specified, the default is no encryption.',
          ),
        ),
      ]),
      CloudWatchLoggingOptions: v.optional(
        v.intersect([
          CloudWatchLoggingOptionsSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon CloudWatch logging options for your delivery stream.'),
          ),
        ]),
      ),
      ProcessingConfiguration: v.optional(
        v.intersect([
          ProcessingConfigurationSchema,
          v.pipe(v.any(), v.description('The data processing configuration.')),
        ]),
      ),
      S3BackupMode: v.optional(
        v.intersect([
          S3BackupModeSchema,
          v.pipe(v.any(), v.description('The Amazon S3 backup mode.')),
        ]),
      ),
      S3BackupDescription: v.optional(
        v.intersect([
          S3DestinationDescriptionSchema,
          v.pipe(v.any(), v.description('The configuration for backup in Amazon S3.')),
        ]),
      ),
      DataFormatConversionConfiguration: v.optional(
        v.intersect([
          DataFormatConversionConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The serializer, deserializer, and schema for converting data from the JSON format to the Parquet or ORC format before writing it to Amazon S3.',
            ),
          ),
        ]),
      ),
      DynamicPartitioningConfiguration: v.optional(
        v.intersect([
          DynamicPartitioningConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The configuration of the dynamic partitioning mechanism that creates smaller data sets from the streaming data by partitioning it based on partition keys. Currently, dynamic partitioning is only supported for Amazon S3 destinations. ',
            ),
          ),
        ]),
      ),
    }),
    v.description('Describes a destination in Amazon S3.'),
  ),
  v.metadata({ ref: 'ExtendedS3DestinationDescription' }),
)

export type ExtendedS3DestinationDescription = v.InferOutput<
  typeof ExtendedS3DestinationDescriptionSchema
>

export const RedshiftDestinationDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      RoleARN: v.intersect([
        RoleARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
          ),
        ),
      ]),
      ClusterJDBCURL: v.intersect([
        ClusterJDBCURLSchema,
        v.pipe(v.any(), v.description('The database connection string.')),
      ]),
      CopyCommand: v.intersect([
        CopyCommandSchema,
        v.pipe(v.any(), v.description('The <code>COPY</code> command.')),
      ]),
      Username: v.intersect([
        UsernameSchema,
        v.pipe(v.any(), v.description('The name of the user.')),
      ]),
      RetryOptions: v.optional(
        v.intersect([
          RedshiftRetryOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon Redshift. Default value is 3600 (60 minutes).',
            ),
          ),
        ]),
      ),
      S3DestinationDescription: v.intersect([
        S3DestinationDescriptionSchema,
        v.pipe(v.any(), v.description('The Amazon S3 destination.')),
      ]),
      ProcessingConfiguration: v.optional(
        v.intersect([
          ProcessingConfigurationSchema,
          v.pipe(v.any(), v.description('The data processing configuration.')),
        ]),
      ),
      S3BackupMode: v.optional(
        v.intersect([
          RedshiftS3BackupModeSchema,
          v.pipe(v.any(), v.description('The Amazon S3 backup mode.')),
        ]),
      ),
      S3BackupDescription: v.optional(
        v.intersect([
          S3DestinationDescriptionSchema,
          v.pipe(v.any(), v.description('The configuration for backup in Amazon S3.')),
        ]),
      ),
      CloudWatchLoggingOptions: v.optional(
        v.intersect([
          CloudWatchLoggingOptionsSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon CloudWatch logging options for your delivery stream.'),
          ),
        ]),
      ),
    }),
    v.description('Describes a destination in Amazon Redshift.'),
  ),
  v.metadata({ ref: 'RedshiftDestinationDescription' }),
)

export type RedshiftDestinationDescription = v.InferOutput<
  typeof RedshiftDestinationDescriptionSchema
>

export const VpcConfigurationDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      SubnetIds: v.intersect([
        SubnetIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The IDs of the subnets that Kinesis Data Firehose uses to create ENIs in the VPC of the Amazon ES destination. Make sure that the routing tables and inbound and outbound rules allow traffic to flow from the subnets whose IDs are specified here to the subnets that have the destination Amazon ES endpoints. Kinesis Data Firehose creates at least one ENI in each of the subnets that are specified here. Do not delete or modify these ENIs.</p> <p>The number of ENIs that Kinesis Data Firehose creates in the subnets specified here scales up and down automatically based on throughput. To enable Kinesis Data Firehose to scale up the number of ENIs to match throughput, ensure that you have sufficient quota. To help you calculate the quota you need, assume that Kinesis Data Firehose can create up to three ENIs for this delivery stream for each of the subnets specified here. For more information about ENI quota, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html#vpc-limits-enis">Network Interfaces </a> in the Amazon VPC Quotas topic.</p>',
          ),
        ),
      ]),
      RoleARN: v.intersect([
        RoleARNSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The ARN of the IAM role that the delivery stream uses to create endpoints in the destination VPC. You can use your existing Kinesis Data Firehose delivery role or you can specify a new role. In either case, make sure that the role trusts the Kinesis Data Firehose service principal and that it grants the following permissions:</p> <ul> <li> <p> <code>ec2:DescribeVpcs</code> </p> </li> <li> <p> <code>ec2:DescribeVpcAttribute</code> </p> </li> <li> <p> <code>ec2:DescribeSubnets</code> </p> </li> <li> <p> <code>ec2:DescribeSecurityGroups</code> </p> </li> <li> <p> <code>ec2:DescribeNetworkInterfaces</code> </p> </li> <li> <p> <code>ec2:CreateNetworkInterface</code> </p> </li> <li> <p> <code>ec2:CreateNetworkInterfacePermission</code> </p> </li> <li> <p> <code>ec2:DeleteNetworkInterface</code> </p> </li> </ul> <p>If you revoke these permissions after you create the delivery stream, Kinesis Data Firehose can't scale out by creating more ENIs when necessary. You might therefore see a degradation in performance.</p>",
          ),
        ),
      ]),
      SecurityGroupIds: v.intersect([
        SecurityGroupIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IDs of the security groups that Kinesis Data Firehose uses when it creates ENIs in the VPC of the Amazon ES destination. You can use the same security group that the Amazon ES domain uses or different ones. If you specify different security groups, ensure that they allow outbound HTTPS traffic to the Amazon ES domain\'s security group. Also ensure that the Amazon ES domain\'s security group allows HTTPS traffic from the security groups specified here. If you use the same security group for both your delivery stream and the Amazon ES domain, make sure the security group inbound rule allows HTTPS traffic. For more information about security group rules, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_SecurityGroups.html#SecurityGroupRules">Security group rules</a> in the Amazon VPC documentation.',
          ),
        ),
      ]),
      VpcId: v.intersect([
        NonEmptyStringWithoutWhitespaceSchema,
        v.pipe(v.any(), v.description("The ID of the Amazon ES destination's VPC.")),
      ]),
    }),
    v.description('The details of the VPC of the Amazon ES destination.'),
  ),
  v.metadata({ ref: 'VpcConfigurationDescription' }),
)

export type VpcConfigurationDescription = v.InferOutput<typeof VpcConfigurationDescriptionSchema>

export const ElasticsearchDestinationDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RoleARN: v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
            ),
          ),
        ]),
        DomainARN: v.intersect([
          ElasticsearchDomainARNSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The ARN of the Amazon ES domain. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.</p> <p>Kinesis Data Firehose uses either <code>ClusterEndpoint</code> or <code>DomainARN</code> to send data to Amazon ES.</p>',
            ),
          ),
        ]),
        ClusterEndpoint: v.intersect([
          ElasticsearchClusterEndpointSchema,
          v.pipe(
            v.any(),
            v.description(
              'The endpoint to use when communicating with the cluster. Kinesis Data Firehose uses either this <code>ClusterEndpoint</code> or the <code>DomainARN</code> field to send data to Amazon ES.',
            ),
          ),
        ]),
        IndexName: v.intersect([
          ElasticsearchIndexNameSchema,
          v.pipe(v.any(), v.description('The Elasticsearch index name.')),
        ]),
        TypeName: v.intersect([
          ElasticsearchTypeNameSchema,
          v.pipe(
            v.any(),
            v.description(
              "The Elasticsearch type name. This applies to Elasticsearch 6.x and lower versions. For Elasticsearch 7.x and OpenSearch Service 1.x, there's no value for <code>TypeName</code>.",
            ),
          ),
        ]),
        IndexRotationPeriod: v.intersect([
          ElasticsearchIndexRotationPeriodSchema,
          v.pipe(v.any(), v.description('The Elasticsearch index rotation period')),
        ]),
        BufferingHints: v.intersect([
          ElasticsearchBufferingHintsSchema,
          v.pipe(v.any(), v.description('The buffering options.')),
        ]),
        RetryOptions: v.intersect([
          ElasticsearchRetryOptionsSchema,
          v.pipe(v.any(), v.description('The Amazon ES retry options.')),
        ]),
        S3BackupMode: v.intersect([
          ElasticsearchS3BackupModeSchema,
          v.pipe(v.any(), v.description('The Amazon S3 backup mode.')),
        ]),
        S3DestinationDescription: v.intersect([
          S3DestinationDescriptionSchema,
          v.pipe(v.any(), v.description('The Amazon S3 destination.')),
        ]),
        ProcessingConfiguration: v.intersect([
          ProcessingConfigurationSchema,
          v.pipe(v.any(), v.description('The data processing configuration.')),
        ]),
        CloudWatchLoggingOptions: v.intersect([
          CloudWatchLoggingOptionsSchema,
          v.pipe(v.any(), v.description('The Amazon CloudWatch logging options.')),
        ]),
        VpcConfigurationDescription: v.intersect([
          VpcConfigurationDescriptionSchema,
          v.pipe(v.any(), v.description('The details of the VPC of the Amazon ES destination.')),
        ]),
      }),
    ),
    v.description('The destination description in Amazon ES.'),
  ),
  v.metadata({ ref: 'ElasticsearchDestinationDescription' }),
)

export type ElasticsearchDestinationDescription = v.InferOutput<
  typeof ElasticsearchDestinationDescriptionSchema
>

export const AmazonopensearchserviceDestinationDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RoleARN: v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. ',
            ),
          ),
        ]),
        DomainARN: v.intersect([
          AmazonopensearchserviceDomainARNSchema,
          v.pipe(v.any(), v.description('The ARN of the Amazon OpenSearch Service domain.')),
        ]),
        ClusterEndpoint: v.intersect([
          AmazonopensearchserviceClusterEndpointSchema,
          v.pipe(
            v.any(),
            v.description(
              'The endpoint to use when communicating with the cluster. Kinesis Data Firehose uses either this ClusterEndpoint or the DomainARN field to send data to Amazon OpenSearch Service. ',
            ),
          ),
        ]),
        IndexName: v.intersect([
          AmazonopensearchserviceIndexNameSchema,
          v.pipe(v.any(), v.description('The Amazon OpenSearch Service index name.')),
        ]),
        TypeName: v.intersect([
          AmazonopensearchserviceTypeNameSchema,
          v.pipe(
            v.any(),
            v.description(
              "The Amazon OpenSearch Service type name. This applies to Elasticsearch 6.x and lower versions. For Elasticsearch 7.x and OpenSearch Service 1.x, there's no value for TypeName. ",
            ),
          ),
        ]),
        IndexRotationPeriod: v.intersect([
          AmazonopensearchserviceIndexRotationPeriodSchema,
          v.pipe(v.any(), v.description('The Amazon OpenSearch Service index rotation period')),
        ]),
        BufferingHints: v.intersect([
          AmazonopensearchserviceBufferingHintsSchema,
          v.pipe(v.any(), v.description('The buffering options.')),
        ]),
        RetryOptions: v.intersect([
          AmazonopensearchserviceRetryOptionsSchema,
          v.pipe(v.any(), v.description('The Amazon OpenSearch Service retry options.')),
        ]),
        S3BackupMode: v.intersect([
          AmazonopensearchserviceS3BackupModeSchema,
          v.pipe(v.any(), v.description('The Amazon S3 backup mode.')),
        ]),
        S3DestinationDescription: S3DestinationDescriptionSchema,
        ProcessingConfiguration: ProcessingConfigurationSchema,
        CloudWatchLoggingOptions: CloudWatchLoggingOptionsSchema,
        VpcConfigurationDescription: VpcConfigurationDescriptionSchema,
      }),
    ),
    v.description('The destination description in Amazon OpenSearch Service.'),
  ),
  v.metadata({ ref: 'AmazonopensearchserviceDestinationDescription' }),
)

export type AmazonopensearchserviceDestinationDescription = v.InferOutput<
  typeof AmazonopensearchserviceDestinationDescriptionSchema
>

export const SplunkDestinationDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        HECEndpoint: v.intersect([
          HECEndpointSchema,
          v.pipe(
            v.any(),
            v.description(
              'The HTTP Event Collector (HEC) endpoint to which Kinesis Data Firehose sends your data.',
            ),
          ),
        ]),
        HECEndpointType: v.intersect([
          HECEndpointTypeSchema,
          v.pipe(v.any(), v.description('This type can be either "Raw" or "Event."')),
        ]),
        HECToken: v.intersect([
          HECTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'A GUID you obtain from your Splunk cluster when you create a new HEC endpoint.',
            ),
          ),
        ]),
        HECAcknowledgmentTimeoutInSeconds: v.intersect([
          HECAcknowledgmentTimeoutInSecondsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The amount of time that Kinesis Data Firehose waits to receive an acknowledgment from Splunk after it sends it data. At the end of the timeout period, Kinesis Data Firehose either tries to send the data again or considers it an error, based on your retry settings.',
            ),
          ),
        ]),
        RetryOptions: v.intersect([
          SplunkRetryOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              "The retry behavior in case Kinesis Data Firehose is unable to deliver data to Splunk or if it doesn't receive an acknowledgment of receipt from Splunk.",
            ),
          ),
        ]),
        S3BackupMode: v.intersect([
          SplunkS3BackupModeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Defines how documents should be delivered to Amazon S3. When set to <code>FailedDocumentsOnly</code>, Kinesis Data Firehose writes any data that could not be indexed to the configured Amazon S3 destination. When set to <code>AllDocuments</code>, Kinesis Data Firehose delivers all incoming records to Amazon S3, and also writes failed documents to Amazon S3. Default value is <code>FailedDocumentsOnly</code>. ',
            ),
          ),
        ]),
        S3DestinationDescription: v.intersect([
          S3DestinationDescriptionSchema,
          v.pipe(v.any(), v.description('The Amazon S3 destination.&gt;')),
        ]),
        ProcessingConfiguration: v.intersect([
          ProcessingConfigurationSchema,
          v.pipe(v.any(), v.description('The data processing configuration.')),
        ]),
        CloudWatchLoggingOptions: v.intersect([
          CloudWatchLoggingOptionsSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon CloudWatch logging options for your delivery stream.'),
          ),
        ]),
      }),
    ),
    v.description('Describes a destination in Splunk.'),
  ),
  v.metadata({ ref: 'SplunkDestinationDescription' }),
)

export type SplunkDestinationDescription = v.InferOutput<typeof SplunkDestinationDescriptionSchema>

export const HttpEndpointDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Url: v.intersect([
          HttpEndpointUrlSchema,
          v.pipe(
            v.any(),
            v.description('The URL of the HTTP endpoint selected as the destination.'),
          ),
        ]),
        Name: v.intersect([
          HttpEndpointNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the HTTP endpoint selected as the destination.'),
          ),
        ]),
      }),
    ),
    v.description('Describes the HTTP endpoint selected as the destination. '),
  ),
  v.metadata({ ref: 'HttpEndpointDescription' }),
)

export type HttpEndpointDescription = v.InferOutput<typeof HttpEndpointDescriptionSchema>

export const HttpEndpointDestinationDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EndpointConfiguration: v.intersect([
          HttpEndpointDescriptionSchema,
          v.pipe(
            v.any(),
            v.description('The configuration of the specified HTTP endpoint destination.'),
          ),
        ]),
        BufferingHints: v.intersect([
          HttpEndpointBufferingHintsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes buffering options that can be applied to the data before it is delivered to the HTTPS endpoint destination. Kinesis Data Firehose teats these options as hints, and it might choose to use more optimal values. The <code>SizeInMBs</code> and <code>IntervalInSeconds</code> parameters are optional. However, if specify a value for one of them, you must also provide a value for the other. ',
            ),
          ),
        ]),
        CloudWatchLoggingOptions: CloudWatchLoggingOptionsSchema,
        RequestConfiguration: v.intersect([
          HttpEndpointRequestConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The configuration of request sent to the HTTP endpoint specified as the destination.',
            ),
          ),
        ]),
        ProcessingConfiguration: ProcessingConfigurationSchema,
        RoleARN: v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'Kinesis Data Firehose uses this IAM role for all the permissions that the delivery stream needs.',
            ),
          ),
        ]),
        RetryOptions: v.intersect([
          HttpEndpointRetryOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              "Describes the retry behavior in case Kinesis Data Firehose is unable to deliver data to the specified HTTP endpoint destination, or if it doesn't receive a valid acknowledgment of receipt from the specified HTTP endpoint destination.",
            ),
          ),
        ]),
        S3BackupMode: v.intersect([
          HttpEndpointS3BackupModeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the S3 bucket backup options for the data that Kinesis Firehose delivers to the HTTP endpoint destination. You can back up all documents (<code>AllData</code>) or only the documents that Kinesis Data Firehose could not deliver to the specified HTTP endpoint destination (<code>FailedDataOnly</code>).',
            ),
          ),
        ]),
        S3DestinationDescription: S3DestinationDescriptionSchema,
      }),
    ),
    v.description('Describes the HTTP endpoint destination.'),
  ),
  v.metadata({ ref: 'HttpEndpointDestinationDescription' }),
)

export type HttpEndpointDestinationDescription = v.InferOutput<
  typeof HttpEndpointDestinationDescriptionSchema
>

export const AmazonOpenSearchServerlessDestinationDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RoleARN: v.intersect([
          RoleARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the AWS credentials.')),
        ]),
        CollectionEndpoint: v.intersect([
          AmazonOpenSearchServerlessCollectionEndpointSchema,
          v.pipe(
            v.any(),
            v.description(
              'The endpoint to use when communicating with the collection in the Serverless offering for Amazon OpenSearch Service.',
            ),
          ),
        ]),
        IndexName: v.intersect([
          AmazonOpenSearchServerlessIndexNameSchema,
          v.pipe(
            v.any(),
            v.description('The Serverless offering for Amazon OpenSearch Service index name.'),
          ),
        ]),
        BufferingHints: v.intersect([
          AmazonOpenSearchServerlessBufferingHintsSchema,
          v.pipe(v.any(), v.description('The buffering options.')),
        ]),
        RetryOptions: v.intersect([
          AmazonOpenSearchServerlessRetryOptionsSchema,
          v.pipe(
            v.any(),
            v.description('The Serverless offering for Amazon OpenSearch Service retry options.'),
          ),
        ]),
        S3BackupMode: v.intersect([
          AmazonOpenSearchServerlessS3BackupModeSchema,
          v.pipe(v.any(), v.description('The Amazon S3 backup mode.')),
        ]),
        S3DestinationDescription: S3DestinationDescriptionSchema,
        ProcessingConfiguration: ProcessingConfigurationSchema,
        CloudWatchLoggingOptions: CloudWatchLoggingOptionsSchema,
        VpcConfigurationDescription: VpcConfigurationDescriptionSchema,
      }),
    ),
    v.description(
      'The destination description in the Serverless offering for Amazon OpenSearch Service.',
    ),
  ),
  v.metadata({ ref: 'AmazonOpenSearchServerlessDestinationDescription' }),
)

export type AmazonOpenSearchServerlessDestinationDescription = v.InferOutput<
  typeof AmazonOpenSearchServerlessDestinationDescriptionSchema
>

export const DestinationDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      DestinationId: v.intersect([
        DestinationIdSchema,
        v.pipe(v.any(), v.description('The ID of the destination.')),
      ]),
      S3DestinationDescription: v.optional(
        v.intersect([
          S3DestinationDescriptionSchema,
          v.pipe(v.any(), v.description('[Deprecated] The destination in Amazon S3.')),
        ]),
      ),
      ExtendedS3DestinationDescription: v.optional(
        v.intersect([
          ExtendedS3DestinationDescriptionSchema,
          v.pipe(v.any(), v.description('The destination in Amazon S3.')),
        ]),
      ),
      RedshiftDestinationDescription: v.optional(
        v.intersect([
          RedshiftDestinationDescriptionSchema,
          v.pipe(v.any(), v.description('The destination in Amazon Redshift.')),
        ]),
      ),
      ElasticsearchDestinationDescription: v.optional(
        v.intersect([
          ElasticsearchDestinationDescriptionSchema,
          v.pipe(v.any(), v.description('The destination in Amazon ES.')),
        ]),
      ),
      AmazonopensearchserviceDestinationDescription: v.optional(
        v.intersect([
          AmazonopensearchserviceDestinationDescriptionSchema,
          v.pipe(v.any(), v.description('The destination in Amazon OpenSearch Service.')),
        ]),
      ),
      SplunkDestinationDescription: v.optional(
        v.intersect([
          SplunkDestinationDescriptionSchema,
          v.pipe(v.any(), v.description('The destination in Splunk.')),
        ]),
      ),
      HttpEndpointDestinationDescription: v.optional(
        v.intersect([
          HttpEndpointDestinationDescriptionSchema,
          v.pipe(v.any(), v.description('Describes the specified HTTP endpoint destination.')),
        ]),
      ),
      AmazonOpenSearchServerlessDestinationDescription: v.optional(
        v.intersect([
          AmazonOpenSearchServerlessDestinationDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'The destination in the Serverless offering for Amazon OpenSearch Service.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Describes the destination for a delivery stream.'),
  ),
  v.metadata({ ref: 'DestinationDescription' }),
)

export type DestinationDescription = v.InferOutput<typeof DestinationDescriptionSchema>

export const DestinationDescriptionListSchema = v.pipe(
  v.array(DestinationDescriptionSchema),
  v.metadata({ ref: 'DestinationDescriptionList' }),
)

export type DestinationDescriptionList = v.InferOutput<typeof DestinationDescriptionListSchema>

export const DeliveryStreamDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      DeliveryStreamName: v.intersect([
        DeliveryStreamNameSchema,
        v.pipe(v.any(), v.description('The name of the delivery stream.')),
      ]),
      DeliveryStreamARN: v.intersect([
        DeliveryStreamARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the delivery stream. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
          ),
        ),
      ]),
      DeliveryStreamStatus: v.intersect([
        DeliveryStreamStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "The status of the delivery stream. If the status of a delivery stream is <code>CREATING_FAILED</code>, this status doesn't change, and you can't invoke <code>CreateDeliveryStream</code> again on it. However, you can invoke the <a>DeleteDeliveryStream</a> operation to delete it.",
          ),
        ),
      ]),
      FailureDescription: v.optional(
        v.intersect([
          FailureDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'Provides details in case one of the following operations fails due to an error related to KMS: <a>CreateDeliveryStream</a>, <a>DeleteDeliveryStream</a>, <a>StartDeliveryStreamEncryption</a>, <a>StopDeliveryStreamEncryption</a>.',
            ),
          ),
        ]),
      ),
      DeliveryStreamEncryptionConfiguration: v.optional(
        v.intersect([
          DeliveryStreamEncryptionConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates the server-side encryption (SSE) status for the delivery stream.',
            ),
          ),
        ]),
      ),
      DeliveryStreamType: v.intersect([
        DeliveryStreamTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The delivery stream type. This can be one of the following values:</p> <ul> <li> <p> <code>DirectPut</code>: Provider applications access the delivery stream directly.</p> </li> <li> <p> <code>KinesisStreamAsSource</code>: The delivery stream uses a Kinesis data stream as a source.</p> </li> </ul>',
          ),
        ),
      ]),
      VersionId: v.intersect([
        DeliveryStreamVersionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Each time the destination is updated for a delivery stream, the version ID is changed, and the current version ID is required when updating the destination. This is so that the service knows it is applying the changes to the correct version of the delivery stream.',
          ),
        ),
      ]),
      CreateTimestamp: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time that the delivery stream was created.')),
        ]),
      ),
      LastUpdateTimestamp: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The date and time that the delivery stream was last updated.'),
          ),
        ]),
      ),
      Source: v.optional(
        v.intersect([
          SourceDescriptionSchema,
          v.pipe(
            v.any(),
            v.description(
              'If the <code>DeliveryStreamType</code> parameter is <code>KinesisStreamAsSource</code>, a <a>SourceDescription</a> object describing the source Kinesis data stream.',
            ),
          ),
        ]),
      ),
      Destinations: v.intersect([
        DestinationDescriptionListSchema,
        v.pipe(v.any(), v.description('The destinations.')),
      ]),
      HasMoreDestinations: v.intersect([
        BooleanObjectSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether there are more destinations available to list.'),
        ),
      ]),
    }),
    v.description('Contains information about a delivery stream.'),
  ),
  v.metadata({ ref: 'DeliveryStreamDescription' }),
)

export type DeliveryStreamDescription = v.InferOutput<typeof DeliveryStreamDescriptionSchema>

export const DescribeDeliveryStreamOutputSchema = v.pipe(
  v.object({
    DeliveryStreamDescription: v.intersect([
      DeliveryStreamDescriptionSchema,
      v.pipe(v.any(), v.description('Information about the delivery stream.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeDeliveryStreamOutput' }),
)

export type DescribeDeliveryStreamOutput = v.InferOutput<typeof DescribeDeliveryStreamOutputSchema>

export const DescribeDeliveryStreamInputLimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
  v.metadata({ ref: 'DescribeDeliveryStreamInputLimit' }),
)

export type DescribeDeliveryStreamInputLimit = v.InferOutput<
  typeof DescribeDeliveryStreamInputLimitSchema
>

export const DescribeDeliveryStreamInputSchema = v.pipe(
  v.object({
    DeliveryStreamName: v.intersect([
      DeliveryStreamNameSchema,
      v.pipe(v.any(), v.description('The name of the delivery stream.')),
    ]),
    Limit: v.optional(
      v.intersect([
        DescribeDeliveryStreamInputLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The limit on the number of destinations to return. You can have one destination per delivery stream.',
          ),
        ),
      ]),
    ),
    ExclusiveStartDestinationId: v.optional(
      v.intersect([
        DestinationIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the destination to start returning the destination information. Kinesis Data Firehose supports one destination per delivery stream.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeDeliveryStreamInput' }),
)

export type DescribeDeliveryStreamInput = v.InferOutput<typeof DescribeDeliveryStreamInputSchema>

export const DeliveryStreamNameListSchema = v.pipe(
  v.array(DeliveryStreamNameSchema),
  v.metadata({ ref: 'DeliveryStreamNameList' }),
)

export type DeliveryStreamNameList = v.InferOutput<typeof DeliveryStreamNameListSchema>

export const ListDeliveryStreamsOutputSchema = v.pipe(
  v.object({
    DeliveryStreamNames: v.intersect([
      DeliveryStreamNameListSchema,
      v.pipe(v.any(), v.description('The names of the delivery streams.')),
    ]),
    HasMoreDeliveryStreams: v.intersect([
      BooleanObjectSchema,
      v.pipe(
        v.any(),
        v.description('Indicates whether there are more delivery streams available to list.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'ListDeliveryStreamsOutput' }),
)

export type ListDeliveryStreamsOutput = v.InferOutput<typeof ListDeliveryStreamsOutputSchema>

export const ListDeliveryStreamsInputLimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
  v.metadata({ ref: 'ListDeliveryStreamsInputLimit' }),
)

export type ListDeliveryStreamsInputLimit = v.InferOutput<
  typeof ListDeliveryStreamsInputLimitSchema
>

export const ListDeliveryStreamsInputSchema = v.pipe(
  v.partial(
    v.object({
      Limit: v.intersect([
        ListDeliveryStreamsInputLimitSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of delivery streams to list. The default value is 10.'),
        ),
      ]),
      DeliveryStreamType: v.intersect([
        DeliveryStreamTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The delivery stream type. This can be one of the following values:</p> <ul> <li> <p> <code>DirectPut</code>: Provider applications access the delivery stream directly.</p> </li> <li> <p> <code>KinesisStreamAsSource</code>: The delivery stream uses a Kinesis data stream as a source.</p> </li> </ul> <p>This parameter is optional. If this parameter is omitted, delivery streams of all types are returned.</p>',
          ),
        ),
      ]),
      ExclusiveStartDeliveryStreamName: v.intersect([
        DeliveryStreamNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of delivery streams returned by this call to <code>ListDeliveryStreams</code> will start with the delivery stream whose name comes alphabetically immediately after the name you specify in <code>ExclusiveStartDeliveryStreamName</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDeliveryStreamsInput' }),
)

export type ListDeliveryStreamsInput = v.InferOutput<typeof ListDeliveryStreamsInputSchema>

export const ListTagsForDeliveryStreamOutputTagListSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'ListTagsForDeliveryStreamOutputTagList' }),
)

export type ListTagsForDeliveryStreamOutputTagList = v.InferOutput<
  typeof ListTagsForDeliveryStreamOutputTagListSchema
>

export const ListTagsForDeliveryStreamOutputSchema = v.pipe(
  v.object({
    Tags: v.intersect([
      ListTagsForDeliveryStreamOutputTagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of tags associated with <code>DeliveryStreamName</code>, starting with the first tag after <code>ExclusiveStartTagKey</code> and up to the specified <code>Limit</code>.',
        ),
      ),
    ]),
    HasMoreTags: v.intersect([
      BooleanObjectSchema,
      v.pipe(
        v.any(),
        v.description(
          'If this is <code>true</code> in the response, more tags are available. To list the remaining tags, set <code>ExclusiveStartTagKey</code> to the key of the last tag returned and call <code>ListTagsForDeliveryStream</code> again.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'ListTagsForDeliveryStreamOutput' }),
)

export type ListTagsForDeliveryStreamOutput = v.InferOutput<
  typeof ListTagsForDeliveryStreamOutputSchema
>

export const ListTagsForDeliveryStreamInputLimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
  v.metadata({ ref: 'ListTagsForDeliveryStreamInputLimit' }),
)

export type ListTagsForDeliveryStreamInputLimit = v.InferOutput<
  typeof ListTagsForDeliveryStreamInputLimitSchema
>

export const ListTagsForDeliveryStreamInputSchema = v.pipe(
  v.object({
    DeliveryStreamName: v.intersect([
      DeliveryStreamNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the delivery stream whose tags you want to list.'),
      ),
    ]),
    ExclusiveStartTagKey: v.optional(
      v.intersect([
        TagKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The key to use as the starting point for the list of tags. If you set this parameter, <code>ListTagsForDeliveryStream</code> gets all tags that occur after <code>ExclusiveStartTagKey</code>.',
          ),
        ),
      ]),
    ),
    Limit: v.optional(
      v.intersect([
        ListTagsForDeliveryStreamInputLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of tags to return. If this number is less than the total number of tags associated with the delivery stream, <code>HasMoreTags</code> is set to <code>true</code> in the response. To list additional tags, set <code>ExclusiveStartTagKey</code> to the last key in the response. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListTagsForDeliveryStreamInput' }),
)

export type ListTagsForDeliveryStreamInput = v.InferOutput<
  typeof ListTagsForDeliveryStreamInputSchema
>

export const PutResponseRecordIdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'PutResponseRecordId' }),
)

export type PutResponseRecordId = v.InferOutput<typeof PutResponseRecordIdSchema>

export const PutRecordOutputSchema = v.pipe(
  v.object({
    RecordId: v.intersect([
      PutResponseRecordIdSchema,
      v.pipe(v.any(), v.description('The ID of the record.')),
    ]),
    Encrypted: v.optional(
      v.intersect([
        BooleanObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether server-side encryption (SSE) was enabled during this operation.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'PutRecordOutput' }),
)

export type PutRecordOutput = v.InferOutput<typeof PutRecordOutputSchema>

export const DataSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024000)),
  v.metadata({ ref: 'Data' }),
)

export type Data = v.InferOutput<typeof DataSchema>

export const RecordSchema = v.pipe(
  v.pipe(
    v.object({
      Data: v.intersect([
        DataSchema,
        v.pipe(
          v.any(),
          v.description(
            'The data blob, which is base64-encoded when the blob is serialized. The maximum size of the data blob, before base64-encoding, is 1,000 KiB.',
          ),
        ),
      ]),
    }),
    v.description('The unit of data in a delivery stream.'),
  ),
  v.metadata({ ref: 'Record' }),
)

export type Record = v.InferOutput<typeof RecordSchema>

export const PutRecordInputSchema = v.pipe(
  v.object({
    DeliveryStreamName: v.intersect([
      DeliveryStreamNameSchema,
      v.pipe(v.any(), v.description('The name of the delivery stream.')),
    ]),
    Record: v.intersect([RecordSchema, v.pipe(v.any(), v.description('The record.'))]),
  }),
  v.metadata({ ref: 'PutRecordInput' }),
)

export type PutRecordInput = v.InferOutput<typeof PutRecordInputSchema>

export const ServiceUnavailableExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceUnavailableException' }),
)

export type ServiceUnavailableException = v.InferOutput<typeof ServiceUnavailableExceptionSchema>

export const ErrorCodeSchema = v.pipe(v.string(), v.metadata({ ref: 'ErrorCode' }))

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const ErrorMessageSchema = v.pipe(v.string(), v.metadata({ ref: 'ErrorMessage' }))

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const PutRecordBatchResponseEntrySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RecordId: v.intersect([
          PutResponseRecordIdSchema,
          v.pipe(v.any(), v.description('The ID of the record.')),
        ]),
        ErrorCode: v.intersect([
          ErrorCodeSchema,
          v.pipe(v.any(), v.description('The error code for an individual record result.')),
        ]),
        ErrorMessage: v.intersect([
          ErrorMessageSchema,
          v.pipe(v.any(), v.description('The error message for an individual record result.')),
        ]),
      }),
    ),
    v.description(
      'Contains the result for an individual record from a <a>PutRecordBatch</a> request. If the record is successfully added to your delivery stream, it receives a record ID. If the record fails to be added to your delivery stream, the result includes an error code and an error message.',
    ),
  ),
  v.metadata({ ref: 'PutRecordBatchResponseEntry' }),
)

export type PutRecordBatchResponseEntry = v.InferOutput<typeof PutRecordBatchResponseEntrySchema>

export const PutRecordBatchResponseEntryListSchema = v.pipe(
  v.pipe(v.array(PutRecordBatchResponseEntrySchema), v.minLength(1), v.maxLength(500)),
  v.metadata({ ref: 'PutRecordBatchResponseEntryList' }),
)

export type PutRecordBatchResponseEntryList = v.InferOutput<
  typeof PutRecordBatchResponseEntryListSchema
>

export const PutRecordBatchOutputSchema = v.pipe(
  v.object({
    FailedPutCount: v.intersect([
      NonNegativeIntegerObjectSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of records that might have failed processing. This number might be greater than 0 even if the <a>PutRecordBatch</a> call succeeds. Check <code>FailedPutCount</code> to determine whether there are records that you need to resend.',
        ),
      ),
    ]),
    Encrypted: v.optional(
      v.intersect([
        BooleanObjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether server-side encryption (SSE) was enabled during this operation.',
          ),
        ),
      ]),
    ),
    RequestResponses: v.intersect([
      PutRecordBatchResponseEntryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The results array. For each record, the index of the response element is the same as the index used in the request array.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'PutRecordBatchOutput' }),
)

export type PutRecordBatchOutput = v.InferOutput<typeof PutRecordBatchOutputSchema>

export const PutRecordBatchRequestEntryListSchema = v.pipe(
  v.pipe(v.array(RecordSchema), v.minLength(1), v.maxLength(500)),
  v.metadata({ ref: 'PutRecordBatchRequestEntryList' }),
)

export type PutRecordBatchRequestEntryList = v.InferOutput<
  typeof PutRecordBatchRequestEntryListSchema
>

export const PutRecordBatchInputSchema = v.pipe(
  v.object({
    DeliveryStreamName: v.intersect([
      DeliveryStreamNameSchema,
      v.pipe(v.any(), v.description('The name of the delivery stream.')),
    ]),
    Records: v.intersect([
      PutRecordBatchRequestEntryListSchema,
      v.pipe(v.any(), v.description('One or more records.')),
    ]),
  }),
  v.metadata({ ref: 'PutRecordBatchInput' }),
)

export type PutRecordBatchInput = v.InferOutput<typeof PutRecordBatchInputSchema>

export const StartDeliveryStreamEncryptionOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StartDeliveryStreamEncryptionOutput' }),
)

export type StartDeliveryStreamEncryptionOutput = v.InferOutput<
  typeof StartDeliveryStreamEncryptionOutputSchema
>

export const StartDeliveryStreamEncryptionInputSchema = v.pipe(
  v.object({
    DeliveryStreamName: v.intersect([
      DeliveryStreamNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the delivery stream for which you want to enable server-side encryption (SSE).',
        ),
      ),
    ]),
    DeliveryStreamEncryptionConfigurationInput: v.optional(
      v.intersect([
        DeliveryStreamEncryptionConfigurationInputSchema,
        v.pipe(
          v.any(),
          v.description(
            'Used to specify the type and Amazon Resource Name (ARN) of the KMS key needed for Server-Side Encryption (SSE).',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'StartDeliveryStreamEncryptionInput' }),
)

export type StartDeliveryStreamEncryptionInput = v.InferOutput<
  typeof StartDeliveryStreamEncryptionInputSchema
>

export const StopDeliveryStreamEncryptionOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'StopDeliveryStreamEncryptionOutput' }),
)

export type StopDeliveryStreamEncryptionOutput = v.InferOutput<
  typeof StopDeliveryStreamEncryptionOutputSchema
>

export const StopDeliveryStreamEncryptionInputSchema = v.pipe(
  v.object({
    DeliveryStreamName: v.intersect([
      DeliveryStreamNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the delivery stream for which you want to disable server-side encryption (SSE).',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'StopDeliveryStreamEncryptionInput' }),
)

export type StopDeliveryStreamEncryptionInput = v.InferOutput<
  typeof StopDeliveryStreamEncryptionInputSchema
>

export const TagDeliveryStreamOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagDeliveryStreamOutput' }),
)

export type TagDeliveryStreamOutput = v.InferOutput<typeof TagDeliveryStreamOutputSchema>

export const TagDeliveryStreamInputSchema = v.pipe(
  v.object({
    DeliveryStreamName: v.intersect([
      DeliveryStreamNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the delivery stream to which you want to add the tags.'),
      ),
    ]),
    Tags: v.intersect([
      TagDeliveryStreamInputTagListSchema,
      v.pipe(v.any(), v.description('A set of key-value pairs to use to create the tags.')),
    ]),
  }),
  v.metadata({ ref: 'TagDeliveryStreamInput' }),
)

export type TagDeliveryStreamInput = v.InferOutput<typeof TagDeliveryStreamInputSchema>

export const UntagDeliveryStreamOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagDeliveryStreamOutput' }),
)

export type UntagDeliveryStreamOutput = v.InferOutput<typeof UntagDeliveryStreamOutputSchema>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagDeliveryStreamInputSchema = v.pipe(
  v.object({
    DeliveryStreamName: v.intersect([
      DeliveryStreamNameSchema,
      v.pipe(v.any(), v.description('The name of the delivery stream.')),
    ]),
    TagKeys: v.intersect([
      TagKeyListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of tag keys. Each corresponding tag is removed from the delivery stream.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UntagDeliveryStreamInput' }),
)

export type UntagDeliveryStreamInput = v.InferOutput<typeof UntagDeliveryStreamInputSchema>

export const UpdateDestinationOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateDestinationOutput' }),
)

export type UpdateDestinationOutput = v.InferOutput<typeof UpdateDestinationOutputSchema>

export const S3DestinationUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RoleARN: v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
            ),
          ),
        ]),
        BucketARN: v.intersect([
          BucketARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
            ),
          ),
        ]),
        Prefix: v.intersect([
          PrefixSchema,
          v.pipe(
            v.any(),
            v.description(
              'The "YYYY/MM/DD/HH" time format prefix is automatically used for delivered Amazon S3 files. You can also specify a custom prefix, as described in <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
            ),
          ),
        ]),
        ErrorOutputPrefix: v.intersect([
          ErrorOutputPrefixSchema,
          v.pipe(
            v.any(),
            v.description(
              'A prefix that Kinesis Data Firehose evaluates and adds to failed records before writing them to S3. This prefix appears immediately following the bucket name. For information about how to specify this prefix, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
            ),
          ),
        ]),
        BufferingHints: v.intersect([
          BufferingHintsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The buffering option. If no value is specified, <code>BufferingHints</code> object default values are used.',
            ),
          ),
        ]),
        CompressionFormat: v.intersect([
          CompressionFormatSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The compression format. If no value is specified, the default is <code>UNCOMPRESSED</code>.</p> <p>The compression formats <code>SNAPPY</code> or <code>ZIP</code> cannot be specified for Amazon Redshift destinations because they are not supported by the Amazon Redshift <code>COPY</code> operation that reads from the S3 bucket.</p>',
            ),
          ),
        ]),
        EncryptionConfiguration: v.intersect([
          EncryptionConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The encryption configuration. If no value is specified, the default is no encryption.',
            ),
          ),
        ]),
        CloudWatchLoggingOptions: v.intersect([
          CloudWatchLoggingOptionsSchema,
          v.pipe(
            v.any(),
            v.description('The CloudWatch logging options for your delivery stream.'),
          ),
        ]),
      }),
    ),
    v.description('Describes an update for a destination in Amazon S3.'),
  ),
  v.metadata({ ref: 'S3DestinationUpdate' }),
)

export type S3DestinationUpdate = v.InferOutput<typeof S3DestinationUpdateSchema>

export const ExtendedS3DestinationUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RoleARN: v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
            ),
          ),
        ]),
        BucketARN: v.intersect([
          BucketARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the S3 bucket. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
            ),
          ),
        ]),
        Prefix: v.intersect([
          PrefixSchema,
          v.pipe(
            v.any(),
            v.description(
              'The "YYYY/MM/DD/HH" time format prefix is automatically used for delivered Amazon S3 files. You can also specify a custom prefix, as described in <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
            ),
          ),
        ]),
        ErrorOutputPrefix: v.intersect([
          ErrorOutputPrefixSchema,
          v.pipe(
            v.any(),
            v.description(
              'A prefix that Kinesis Data Firehose evaluates and adds to failed records before writing them to S3. This prefix appears immediately following the bucket name. For information about how to specify this prefix, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/s3-prefixes.html">Custom Prefixes for Amazon S3 Objects</a>.',
            ),
          ),
        ]),
        BufferingHints: v.intersect([
          BufferingHintsSchema,
          v.pipe(v.any(), v.description('The buffering option.')),
        ]),
        CompressionFormat: v.intersect([
          CompressionFormatSchema,
          v.pipe(
            v.any(),
            v.description(
              'The compression format. If no value is specified, the default is <code>UNCOMPRESSED</code>. ',
            ),
          ),
        ]),
        EncryptionConfiguration: v.intersect([
          EncryptionConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The encryption configuration. If no value is specified, the default is no encryption.',
            ),
          ),
        ]),
        CloudWatchLoggingOptions: v.intersect([
          CloudWatchLoggingOptionsSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon CloudWatch logging options for your delivery stream.'),
          ),
        ]),
        ProcessingConfiguration: v.intersect([
          ProcessingConfigurationSchema,
          v.pipe(v.any(), v.description('The data processing configuration.')),
        ]),
        S3BackupMode: v.intersect([
          S3BackupModeSchema,
          v.pipe(
            v.any(),
            v.description(
              "You can update a delivery stream to enable Amazon S3 backup if it is disabled. If backup is enabled, you can't update the delivery stream to disable it. ",
            ),
          ),
        ]),
        S3BackupUpdate: v.intersect([
          S3DestinationUpdateSchema,
          v.pipe(v.any(), v.description('The Amazon S3 destination for backup.')),
        ]),
        DataFormatConversionConfiguration: v.intersect([
          DataFormatConversionConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The serializer, deserializer, and schema for converting data from the JSON format to the Parquet or ORC format before writing it to Amazon S3.',
            ),
          ),
        ]),
        DynamicPartitioningConfiguration: v.intersect([
          DynamicPartitioningConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The configuration of the dynamic partitioning mechanism that creates smaller data sets from the streaming data by partitioning it based on partition keys. Currently, dynamic partitioning is only supported for Amazon S3 destinations. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('Describes an update for a destination in Amazon S3.'),
  ),
  v.metadata({ ref: 'ExtendedS3DestinationUpdate' }),
)

export type ExtendedS3DestinationUpdate = v.InferOutput<typeof ExtendedS3DestinationUpdateSchema>

export const RedshiftDestinationUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RoleARN: v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
            ),
          ),
        ]),
        ClusterJDBCURL: v.intersect([
          ClusterJDBCURLSchema,
          v.pipe(v.any(), v.description('The database connection string.')),
        ]),
        CopyCommand: v.intersect([
          CopyCommandSchema,
          v.pipe(v.any(), v.description('The <code>COPY</code> command.')),
        ]),
        Username: v.intersect([
          UsernameSchema,
          v.pipe(v.any(), v.description('The name of the user.')),
        ]),
        Password: v.intersect([
          PasswordSchema,
          v.pipe(v.any(), v.description('The user password.')),
        ]),
        RetryOptions: v.intersect([
          RedshiftRetryOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon Redshift. Default value is 3600 (60 minutes).',
            ),
          ),
        ]),
        S3Update: v.intersect([
          S3DestinationUpdateSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The Amazon S3 destination.</p> <p>The compression formats <code>SNAPPY</code> or <code>ZIP</code> cannot be specified in <code>RedshiftDestinationUpdate.S3Update</code> because the Amazon Redshift <code>COPY</code> operation that reads from the S3 bucket doesn't support these compression formats.</p>",
            ),
          ),
        ]),
        ProcessingConfiguration: v.intersect([
          ProcessingConfigurationSchema,
          v.pipe(v.any(), v.description('The data processing configuration.')),
        ]),
        S3BackupMode: v.intersect([
          RedshiftS3BackupModeSchema,
          v.pipe(
            v.any(),
            v.description(
              "You can update a delivery stream to enable Amazon S3 backup if it is disabled. If backup is enabled, you can't update the delivery stream to disable it. ",
            ),
          ),
        ]),
        S3BackupUpdate: v.intersect([
          S3DestinationUpdateSchema,
          v.pipe(v.any(), v.description('The Amazon S3 destination for backup.')),
        ]),
        CloudWatchLoggingOptions: v.intersect([
          CloudWatchLoggingOptionsSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon CloudWatch logging options for your delivery stream.'),
          ),
        ]),
      }),
    ),
    v.description('Describes an update for a destination in Amazon Redshift.'),
  ),
  v.metadata({ ref: 'RedshiftDestinationUpdate' }),
)

export type RedshiftDestinationUpdate = v.InferOutput<typeof RedshiftDestinationUpdateSchema>

export const ElasticsearchDestinationUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RoleARN: v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the IAM role to be assumed by Kinesis Data Firehose for calling the Amazon ES Configuration API and for indexing documents. For more information, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/controlling-access.html#using-iam-s3">Grant Kinesis Data Firehose Access to an Amazon S3 Destination</a> and <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.',
            ),
          ),
        ]),
        DomainARN: v.intersect([
          ElasticsearchDomainARNSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The ARN of the Amazon ES domain. The IAM role must have permissions for <code>DescribeDomain</code>, <code>DescribeDomains</code>, and <code>DescribeDomainConfig</code> after assuming the IAM role specified in <code>RoleARN</code>. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces</a>.</p> <p>Specify either <code>ClusterEndpoint</code> or <code>DomainARN</code>.</p>',
            ),
          ),
        ]),
        ClusterEndpoint: v.intersect([
          ElasticsearchClusterEndpointSchema,
          v.pipe(
            v.any(),
            v.description(
              'The endpoint to use when communicating with the cluster. Specify either this <code>ClusterEndpoint</code> or the <code>DomainARN</code> field.',
            ),
          ),
        ]),
        IndexName: v.intersect([
          ElasticsearchIndexNameSchema,
          v.pipe(v.any(), v.description('The Elasticsearch index name.')),
        ]),
        TypeName: v.intersect([
          ElasticsearchTypeNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Elasticsearch type name. For Elasticsearch 6.x, there can be only one type per index. If you try to specify a new type for an existing index that already has another type, Kinesis Data Firehose returns an error during runtime.</p> <p>If you upgrade Elasticsearch from 6.x to 7.x and don’t update your delivery stream, Kinesis Data Firehose still delivers data to Elasticsearch with the old index name and type name. If you want to update your delivery stream with a new index name, provide an empty string for <code>TypeName</code>. </p>',
            ),
          ),
        ]),
        IndexRotationPeriod: v.intersect([
          ElasticsearchIndexRotationPeriodSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Elasticsearch index rotation period. Index rotation appends a timestamp to <code>IndexName</code> to facilitate the expiration of old data. For more information, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/basic-deliver.html#es-index-rotation">Index Rotation for the Amazon ES Destination</a>. Default value is <code>OneDay</code>.',
            ),
          ),
        ]),
        BufferingHints: v.intersect([
          ElasticsearchBufferingHintsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The buffering options. If no value is specified, <code>ElasticsearchBufferingHints</code> object default values are used. ',
            ),
          ),
        ]),
        RetryOptions: v.intersect([
          ElasticsearchRetryOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon ES. The default value is 300 (5 minutes).',
            ),
          ),
        ]),
        S3Update: v.intersect([
          S3DestinationUpdateSchema,
          v.pipe(v.any(), v.description('The Amazon S3 destination.')),
        ]),
        ProcessingConfiguration: v.intersect([
          ProcessingConfigurationSchema,
          v.pipe(v.any(), v.description('The data processing configuration.')),
        ]),
        CloudWatchLoggingOptions: v.intersect([
          CloudWatchLoggingOptionsSchema,
          v.pipe(
            v.any(),
            v.description('The CloudWatch logging options for your delivery stream.'),
          ),
        ]),
      }),
    ),
    v.description('Describes an update for a destination in Amazon ES.'),
  ),
  v.metadata({ ref: 'ElasticsearchDestinationUpdate' }),
)

export type ElasticsearchDestinationUpdate = v.InferOutput<
  typeof ElasticsearchDestinationUpdateSchema
>

export const AmazonopensearchserviceDestinationUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RoleARN: v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the IAM role to be assumed by Kinesis Data Firehose for calling the Amazon OpenSearch Service Configuration API and for indexing documents. ',
            ),
          ),
        ]),
        DomainARN: v.intersect([
          AmazonopensearchserviceDomainARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ARN of the Amazon OpenSearch Service domain. The IAM role must have permissions for DescribeDomain, DescribeDomains, and DescribeDomainConfig after assuming the IAM role specified in RoleARN.',
            ),
          ),
        ]),
        ClusterEndpoint: v.intersect([
          AmazonopensearchserviceClusterEndpointSchema,
          v.pipe(
            v.any(),
            v.description(
              'The endpoint to use when communicating with the cluster. Specify either this ClusterEndpoint or the DomainARN field. ',
            ),
          ),
        ]),
        IndexName: v.intersect([
          AmazonopensearchserviceIndexNameSchema,
          v.pipe(v.any(), v.description('The Amazon OpenSearch Service index name.')),
        ]),
        TypeName: v.intersect([
          AmazonopensearchserviceTypeNameSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon OpenSearch Service type name. For Elasticsearch 6.x, there can be only one type per index. If you try to specify a new type for an existing index that already has another type, Kinesis Data Firehose returns an error during runtime. </p> <p>If you upgrade Elasticsearch from 6.x to 7.x and don’t update your delivery stream, Kinesis Data Firehose still delivers data to Elasticsearch with the old index name and type name. If you want to update your delivery stream with a new index name, provide an empty string for TypeName. </p>',
            ),
          ),
        ]),
        IndexRotationPeriod: v.intersect([
          AmazonopensearchserviceIndexRotationPeriodSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon OpenSearch Service index rotation period. Index rotation appends a timestamp to IndexName to facilitate the expiration of old data.',
            ),
          ),
        ]),
        BufferingHints: v.intersect([
          AmazonopensearchserviceBufferingHintsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The buffering options. If no value is specified, AmazonopensearchBufferingHints object default values are used. ',
            ),
          ),
        ]),
        RetryOptions: v.intersect([
          AmazonopensearchserviceRetryOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon OpenSearch Service. The default value is 300 (5 minutes). ',
            ),
          ),
        ]),
        S3Update: S3DestinationUpdateSchema,
        ProcessingConfiguration: ProcessingConfigurationSchema,
        CloudWatchLoggingOptions: CloudWatchLoggingOptionsSchema,
      }),
    ),
    v.description('Describes an update for a destination in Amazon OpenSearch Service.'),
  ),
  v.metadata({ ref: 'AmazonopensearchserviceDestinationUpdate' }),
)

export type AmazonopensearchserviceDestinationUpdate = v.InferOutput<
  typeof AmazonopensearchserviceDestinationUpdateSchema
>

export const SplunkDestinationUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        HECEndpoint: v.intersect([
          HECEndpointSchema,
          v.pipe(
            v.any(),
            v.description(
              'The HTTP Event Collector (HEC) endpoint to which Kinesis Data Firehose sends your data.',
            ),
          ),
        ]),
        HECEndpointType: v.intersect([
          HECEndpointTypeSchema,
          v.pipe(v.any(), v.description('This type can be either "Raw" or "Event."')),
        ]),
        HECToken: v.intersect([
          HECTokenSchema,
          v.pipe(
            v.any(),
            v.description(
              'A GUID that you obtain from your Splunk cluster when you create a new HEC endpoint.',
            ),
          ),
        ]),
        HECAcknowledgmentTimeoutInSeconds: v.intersect([
          HECAcknowledgmentTimeoutInSecondsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The amount of time that Kinesis Data Firehose waits to receive an acknowledgment from Splunk after it sends data. At the end of the timeout period, Kinesis Data Firehose either tries to send the data again or considers it an error, based on your retry settings.',
            ),
          ),
        ]),
        RetryOptions: v.intersect([
          SplunkRetryOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              "The retry behavior in case Kinesis Data Firehose is unable to deliver data to Splunk or if it doesn't receive an acknowledgment of receipt from Splunk.",
            ),
          ),
        ]),
        S3BackupMode: v.intersect([
          SplunkS3BackupModeSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Specifies how you want Kinesis Data Firehose to back up documents to Amazon S3. When set to <code>FailedDocumentsOnly</code>, Kinesis Data Firehose writes any data that could not be indexed to the configured Amazon S3 destination. When set to <code>AllEvents</code>, Kinesis Data Firehose delivers all incoming records to Amazon S3, and also writes failed documents to Amazon S3. The default value is <code>FailedEventsOnly</code>.</p> <p>You can update this backup mode from <code>FailedEventsOnly</code> to <code>AllEvents</code>. You can't update it from <code>AllEvents</code> to <code>FailedEventsOnly</code>.</p>",
            ),
          ),
        ]),
        S3Update: v.intersect([
          S3DestinationUpdateSchema,
          v.pipe(
            v.any(),
            v.description('Your update to the configuration of the backup Amazon S3 location.'),
          ),
        ]),
        ProcessingConfiguration: v.intersect([
          ProcessingConfigurationSchema,
          v.pipe(v.any(), v.description('The data processing configuration.')),
        ]),
        CloudWatchLoggingOptions: v.intersect([
          CloudWatchLoggingOptionsSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon CloudWatch logging options for your delivery stream.'),
          ),
        ]),
      }),
    ),
    v.description('Describes an update for a destination in Splunk.'),
  ),
  v.metadata({ ref: 'SplunkDestinationUpdate' }),
)

export type SplunkDestinationUpdate = v.InferOutput<typeof SplunkDestinationUpdateSchema>

export const HttpEndpointDestinationUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EndpointConfiguration: v.intersect([
          HttpEndpointConfigurationSchema,
          v.pipe(
            v.any(),
            v.description('Describes the configuration of the HTTP endpoint destination.'),
          ),
        ]),
        BufferingHints: v.intersect([
          HttpEndpointBufferingHintsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes buffering options that can be applied to the data before it is delivered to the HTTPS endpoint destination. Kinesis Data Firehose teats these options as hints, and it might choose to use more optimal values. The <code>SizeInMBs</code> and <code>IntervalInSeconds</code> parameters are optional. However, if specify a value for one of them, you must also provide a value for the other. ',
            ),
          ),
        ]),
        CloudWatchLoggingOptions: CloudWatchLoggingOptionsSchema,
        RequestConfiguration: v.intersect([
          HttpEndpointRequestConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The configuration of the request sent to the HTTP endpoint specified as the destination.',
            ),
          ),
        ]),
        ProcessingConfiguration: ProcessingConfigurationSchema,
        RoleARN: v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'Kinesis Data Firehose uses this IAM role for all the permissions that the delivery stream needs.',
            ),
          ),
        ]),
        RetryOptions: v.intersect([
          HttpEndpointRetryOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              "Describes the retry behavior in case Kinesis Data Firehose is unable to deliver data to the specified HTTP endpoint destination, or if it doesn't receive a valid acknowledgment of receipt from the specified HTTP endpoint destination.",
            ),
          ),
        ]),
        S3BackupMode: v.intersect([
          HttpEndpointS3BackupModeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Describes the S3 bucket backup options for the data that Kinesis Firehose delivers to the HTTP endpoint destination. You can back up all documents (<code>AllData</code>) or only the documents that Kinesis Data Firehose could not deliver to the specified HTTP endpoint destination (<code>FailedDataOnly</code>).',
            ),
          ),
        ]),
        S3Update: S3DestinationUpdateSchema,
      }),
    ),
    v.description('Updates the specified HTTP endpoint destination.'),
  ),
  v.metadata({ ref: 'HttpEndpointDestinationUpdate' }),
)

export type HttpEndpointDestinationUpdate = v.InferOutput<
  typeof HttpEndpointDestinationUpdateSchema
>

export const AmazonOpenSearchServerlessDestinationUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RoleARN: v.intersect([
          RoleARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the IAM role to be assumed by Kinesis Data Firehose for calling the Serverless offering for Amazon OpenSearch Service Configuration API and for indexing documents.',
            ),
          ),
        ]),
        CollectionEndpoint: v.intersect([
          AmazonOpenSearchServerlessCollectionEndpointSchema,
          v.pipe(
            v.any(),
            v.description(
              'The endpoint to use when communicating with the collection in the Serverless offering for Amazon OpenSearch Service.',
            ),
          ),
        ]),
        IndexName: v.intersect([
          AmazonOpenSearchServerlessIndexNameSchema,
          v.pipe(
            v.any(),
            v.description('The Serverless offering for Amazon OpenSearch Service index name.'),
          ),
        ]),
        BufferingHints: v.intersect([
          AmazonOpenSearchServerlessBufferingHintsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The buffering options. If no value is specified, AmazonopensearchBufferingHints object default values are used.',
            ),
          ),
        ]),
        RetryOptions: v.intersect([
          AmazonOpenSearchServerlessRetryOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The retry behavior in case Kinesis Data Firehose is unable to deliver documents to the Serverless offering for Amazon OpenSearch Service. The default value is 300 (5 minutes).',
            ),
          ),
        ]),
        S3Update: S3DestinationUpdateSchema,
        ProcessingConfiguration: ProcessingConfigurationSchema,
        CloudWatchLoggingOptions: CloudWatchLoggingOptionsSchema,
      }),
    ),
    v.description(
      'Describes an update for a destination in the Serverless offering for Amazon OpenSearch Service.',
    ),
  ),
  v.metadata({ ref: 'AmazonOpenSearchServerlessDestinationUpdate' }),
)

export type AmazonOpenSearchServerlessDestinationUpdate = v.InferOutput<
  typeof AmazonOpenSearchServerlessDestinationUpdateSchema
>

export const UpdateDestinationInputSchema = v.pipe(
  v.object({
    DeliveryStreamName: v.intersect([
      DeliveryStreamNameSchema,
      v.pipe(v.any(), v.description('The name of the delivery stream.')),
    ]),
    CurrentDeliveryStreamVersionId: v.intersect([
      DeliveryStreamVersionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'Obtain this value from the <code>VersionId</code> result of <a>DeliveryStreamDescription</a>. This value is required, and helps the service perform conditional operations. For example, if there is an interleaving update and this value is null, then the update destination fails. After the update is successful, the <code>VersionId</code> value is updated. The service then performs a merge of the old configuration with the new configuration.',
        ),
      ),
    ]),
    DestinationId: v.intersect([
      DestinationIdSchema,
      v.pipe(v.any(), v.description('The ID of the destination.')),
    ]),
    S3DestinationUpdate: v.optional(
      v.intersect([
        S3DestinationUpdateSchema,
        v.pipe(
          v.any(),
          v.description('[Deprecated] Describes an update for a destination in Amazon S3.'),
          v.metadata({ deprecated: true }),
        ),
      ]),
    ),
    ExtendedS3DestinationUpdate: v.optional(
      v.intersect([
        ExtendedS3DestinationUpdateSchema,
        v.pipe(v.any(), v.description('Describes an update for a destination in Amazon S3.')),
      ]),
    ),
    RedshiftDestinationUpdate: v.optional(
      v.intersect([
        RedshiftDestinationUpdateSchema,
        v.pipe(v.any(), v.description('Describes an update for a destination in Amazon Redshift.')),
      ]),
    ),
    ElasticsearchDestinationUpdate: v.optional(
      v.intersect([
        ElasticsearchDestinationUpdateSchema,
        v.pipe(v.any(), v.description('Describes an update for a destination in Amazon ES.')),
      ]),
    ),
    AmazonopensearchserviceDestinationUpdate: v.optional(
      v.intersect([
        AmazonopensearchserviceDestinationUpdateSchema,
        v.pipe(
          v.any(),
          v.description('Describes an update for a destination in Amazon OpenSearch Service.'),
        ),
      ]),
    ),
    SplunkDestinationUpdate: v.optional(
      v.intersect([
        SplunkDestinationUpdateSchema,
        v.pipe(v.any(), v.description('Describes an update for a destination in Splunk.')),
      ]),
    ),
    HttpEndpointDestinationUpdate: v.optional(
      v.intersect([
        HttpEndpointDestinationUpdateSchema,
        v.pipe(
          v.any(),
          v.description('Describes an update to the specified HTTP endpoint destination.'),
        ),
      ]),
    ),
    AmazonOpenSearchServerlessDestinationUpdate: v.optional(
      v.intersect([
        AmazonOpenSearchServerlessDestinationUpdateSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes an update for a destination in the Serverless offering for Amazon OpenSearch Service.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateDestinationInput' }),
)

export type UpdateDestinationInput = v.InferOutput<typeof UpdateDestinationInputSchema>

export const ConcurrentModificationExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ConcurrentModificationException' }),
)

export type ConcurrentModificationException = v.InferOutput<
  typeof ConcurrentModificationExceptionSchema
>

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
