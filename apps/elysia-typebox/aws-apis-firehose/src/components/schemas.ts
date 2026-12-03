import { t } from 'elysia'

export const DeliveryStreamARNSchema = t.String({ pattern: 'arn:.*', minLength: 1, maxLength: 512 })

export const CreateDeliveryStreamOutputSchema = t.Object({
  DeliveryStreamARN: t.Optional(t.Intersect([DeliveryStreamARNSchema, t.Unknown()])),
})

export const DeliveryStreamNameSchema = t.String({
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 64,
})

export const DeliveryStreamTypeSchema = t.UnionEnum(['DirectPut', 'KinesisStreamAsSource'], {
  default: undefined,
})

export const KinesisStreamARNSchema = t.String({ pattern: 'arn:.*', minLength: 1, maxLength: 512 })

export const RoleARNSchema = t.String({ pattern: 'arn:.*', minLength: 1, maxLength: 512 })

export const KinesisStreamSourceConfigurationSchema = t.Object(
  {
    KinesisStreamARN: t.Intersect([KinesisStreamARNSchema, t.Unknown()]),
    RoleARN: t.Intersect([RoleARNSchema, t.Unknown()]),
  },
  {
    description:
      'The stream and role Amazon Resource Names (ARNs) for a Kinesis data stream used as the source for a delivery stream.',
  },
)

export const AWSKMSKeyARNSchema = t.String({ pattern: 'arn:.*', minLength: 1, maxLength: 512 })

export const KeyTypeSchema = t.UnionEnum(['AWS_OWNED_CMK', 'CUSTOMER_MANAGED_CMK'], {
  default: undefined,
})

export const DeliveryStreamEncryptionConfigurationInputSchema = t.Object(
  {
    KeyARN: t.Optional(t.Intersect([AWSKMSKeyARNSchema, t.Unknown()])),
    KeyType: t.Intersect([KeyTypeSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies the type and Amazon Resource Name (ARN) of the CMK to use for Server-Side Encryption (SSE). ',
  },
)

export const BucketARNSchema = t.String({ pattern: 'arn:.*', minLength: 1, maxLength: 2048 })

export const PrefixSchema = t.String({ pattern: '.*', minLength: 0, maxLength: 1024 })

export const ErrorOutputPrefixSchema = t.String({ pattern: '.*', minLength: 0, maxLength: 1024 })

export const SizeInMBsSchema = t.Integer({ minimum: 1, maximum: 128 })

export const IntervalInSecondsSchema = t.Integer({ minimum: 60, maximum: 900 })

export const BufferingHintsSchema = t.Object(
  {
    SizeInMBs: t.Optional(t.Intersect([SizeInMBsSchema, t.Unknown()])),
    IntervalInSeconds: t.Optional(t.Intersect([IntervalInSecondsSchema, t.Unknown()])),
  },
  {
    description:
      'Describes hints for the buffering to perform before delivering data to the destination. These options are treated as hints, and therefore Kinesis Data Firehose might choose to use different values when it is optimal. The <code>SizeInMBs</code> and <code>IntervalInSeconds</code> parameters are optional. However, if specify a value for one of them, you must also provide a value for the other.',
  },
)

export const CompressionFormatSchema = t.UnionEnum(
  ['UNCOMPRESSED', 'GZIP', 'ZIP', 'Snappy', 'HADOOP_SNAPPY'],
  { default: undefined },
)

export const NoEncryptionConfigSchema = t.Literal('NoEncryption')

export const KMSEncryptionConfigSchema = t.Object(
  { AWSKMSKeyARN: t.Intersect([AWSKMSKeyARNSchema, t.Unknown()]) },
  { description: 'Describes an encryption key for a destination in Amazon S3.' },
)

export const EncryptionConfigurationSchema = t.Object(
  {
    NoEncryptionConfig: t.Optional(t.Intersect([NoEncryptionConfigSchema, t.Unknown()])),
    KMSEncryptionConfig: t.Optional(t.Intersect([KMSEncryptionConfigSchema, t.Unknown()])),
  },
  { description: 'Describes the encryption for a destination in Amazon S3.' },
)

export const BooleanObjectSchema = t.Boolean()

export const LogGroupNameSchema = t.String({
  pattern: '[\\.\\-_/#A-Za-z0-9]*',
  minLength: 0,
  maxLength: 512,
})

export const LogStreamNameSchema = t.String({ pattern: '[^:*]*', minLength: 0, maxLength: 512 })

export const CloudWatchLoggingOptionsSchema = t.Object(
  {
    Enabled: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    LogGroupName: t.Optional(t.Intersect([LogGroupNameSchema, t.Unknown()])),
    LogStreamName: t.Optional(t.Intersect([LogStreamNameSchema, t.Unknown()])),
  },
  { description: 'Describes the Amazon CloudWatch logging options for your delivery stream.' },
)

export const S3DestinationConfigurationSchema = t.Object(
  {
    RoleARN: t.Intersect([RoleARNSchema, t.Unknown()]),
    BucketARN: t.Intersect([BucketARNSchema, t.Unknown()]),
    Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    ErrorOutputPrefix: t.Optional(t.Intersect([ErrorOutputPrefixSchema, t.Unknown()])),
    BufferingHints: t.Optional(t.Intersect([BufferingHintsSchema, t.Unknown()])),
    CompressionFormat: t.Optional(t.Intersect([CompressionFormatSchema, t.Unknown()])),
    EncryptionConfiguration: t.Optional(t.Intersect([EncryptionConfigurationSchema, t.Unknown()])),
    CloudWatchLoggingOptions: t.Optional(
      t.Intersect([CloudWatchLoggingOptionsSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes the configuration of a destination in Amazon S3.' },
)

export const ProcessorTypeSchema = t.UnionEnum(
  ['RecordDeAggregation', 'Lambda', 'MetadataExtraction', 'AppendDelimiterToRecord'],
  { default: undefined },
)

export const ProcessorParameterNameSchema = t.UnionEnum(
  [
    'LambdaArn',
    'NumberOfRetries',
    'MetadataExtractionQuery',
    'JsonParsingEngine',
    'RoleArn',
    'BufferSizeInMBs',
    'BufferIntervalInSeconds',
    'SubRecordType',
    'Delimiter',
  ],
  { default: undefined },
)

export const ProcessorParameterValueSchema = t.String({
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 5120,
})

export const ProcessorParameterSchema = t.Object(
  {
    ParameterName: t.Intersect([ProcessorParameterNameSchema, t.Unknown()]),
    ParameterValue: t.Intersect([ProcessorParameterValueSchema, t.Unknown()]),
  },
  { description: 'Describes the processor parameter. ' },
)

export const ProcessorParameterListSchema = t.Array(ProcessorParameterSchema)

export const ProcessorSchema = t.Object(
  {
    Type: t.Intersect([ProcessorTypeSchema, t.Unknown()]),
    Parameters: t.Optional(t.Intersect([ProcessorParameterListSchema, t.Unknown()])),
  },
  { description: 'Describes a data processor.' },
)

export const ProcessorListSchema = t.Array(ProcessorSchema)

export const ProcessingConfigurationSchema = t.Object(
  {
    Enabled: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    Processors: t.Optional(t.Intersect([ProcessorListSchema, t.Unknown()])),
  },
  { description: 'Describes a data processing configuration.' },
)

export const S3BackupModeSchema = t.UnionEnum(['Disabled', 'Enabled'], { default: undefined })

export const NonEmptyStringWithoutWhitespaceSchema = t.String({
  pattern: '^\\S+$',
  minLength: 1,
  maxLength: 1024,
})

export const SchemaConfigurationSchema = t.Object(
  {
    RoleARN: t.Optional(t.Intersect([NonEmptyStringWithoutWhitespaceSchema, t.Unknown()])),
    CatalogId: t.Optional(t.Intersect([NonEmptyStringWithoutWhitespaceSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([NonEmptyStringWithoutWhitespaceSchema, t.Unknown()])),
    TableName: t.Optional(t.Intersect([NonEmptyStringWithoutWhitespaceSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([NonEmptyStringWithoutWhitespaceSchema, t.Unknown()])),
    VersionId: t.Optional(t.Intersect([NonEmptyStringWithoutWhitespaceSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the schema to which you want Kinesis Data Firehose to configure your data before it writes it to Amazon S3. This parameter is required if <code>Enabled</code> is set to true.',
  },
)

export const NonEmptyStringSchema = t.String({
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 1024,
})

export const ColumnToJsonKeyMappingsSchema = t.Record(t.String(), NonEmptyStringSchema)

export const OpenXJsonSerDeSchema = t.Object(
  {
    ConvertDotsInJsonKeysToUnderscores: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    CaseInsensitive: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    ColumnToJsonKeyMappings: t.Optional(t.Intersect([ColumnToJsonKeyMappingsSchema, t.Unknown()])),
  },
  {
    description:
      'The OpenX SerDe. Used by Kinesis Data Firehose for deserializing data, which means converting it from the JSON format in preparation for serializing it to the Parquet or ORC format. This is one of two deserializers you can choose, depending on which one offers the functionality you need. The other option is the native Hive / HCatalog JsonSerDe.',
  },
)

export const ListOfNonEmptyStringsSchema = t.Array(NonEmptyStringSchema)

export const HiveJsonSerDeSchema = t.Object(
  { TimestampFormats: t.Optional(t.Intersect([ListOfNonEmptyStringsSchema, t.Unknown()])) },
  {
    description:
      'The native Hive / HCatalog JsonSerDe. Used by Kinesis Data Firehose for deserializing data, which means converting it from the JSON format in preparation for serializing it to the Parquet or ORC format. This is one of two deserializers you can choose, depending on which one offers the functionality you need. The other option is the OpenX SerDe.',
  },
)

export const DeserializerSchema = t.Object(
  {
    OpenXJsonSerDe: t.Optional(t.Intersect([OpenXJsonSerDeSchema, t.Unknown()])),
    HiveJsonSerDe: t.Optional(t.Intersect([HiveJsonSerDeSchema, t.Unknown()])),
  },
  {
    description:
      'The deserializer you want Kinesis Data Firehose to use for converting the input data from JSON. Kinesis Data Firehose then serializes the data to its final format using the <a>Serializer</a>. Kinesis Data Firehose supports two types of deserializers: the <a href="https://cwiki.apache.org/confluence/display/Hive/LanguageManual+DDL#LanguageManualDDL-JSON">Apache Hive JSON SerDe</a> and the <a href="https://github.com/rcongiu/Hive-JSON-Serde">OpenX JSON SerDe</a>.',
  },
)

export const InputFormatConfigurationSchema = t.Object(
  { Deserializer: t.Optional(t.Intersect([DeserializerSchema, t.Unknown()])) },
  {
    description:
      'Specifies the deserializer you want to use to convert the format of the input data. This parameter is required if <code>Enabled</code> is set to true.',
  },
)

export const BlockSizeBytesSchema = t.Integer({ minimum: 67108864, maximum: 9007199254740991 })

export const ParquetPageSizeBytesSchema = t.Integer({ minimum: 65536, maximum: 9007199254740991 })

export const ParquetCompressionSchema = t.UnionEnum(['UNCOMPRESSED', 'GZIP', 'SNAPPY'], {
  default: undefined,
})

export const NonNegativeIntegerObjectSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const ParquetWriterVersionSchema = t.UnionEnum(['V1', 'V2'], { default: undefined })

export const ParquetSerDeSchema = t.Object(
  {
    BlockSizeBytes: t.Optional(t.Intersect([BlockSizeBytesSchema, t.Unknown()])),
    PageSizeBytes: t.Optional(t.Intersect([ParquetPageSizeBytesSchema, t.Unknown()])),
    Compression: t.Optional(t.Intersect([ParquetCompressionSchema, t.Unknown()])),
    EnableDictionaryCompression: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    MaxPaddingBytes: t.Optional(t.Intersect([NonNegativeIntegerObjectSchema, t.Unknown()])),
    WriterVersion: t.Optional(t.Intersect([ParquetWriterVersionSchema, t.Unknown()])),
  },
  {
    description:
      'A serializer to use for converting data to the Parquet format before storing it in Amazon S3. For more information, see <a href="https://parquet.apache.org/documentation/latest/">Apache Parquet</a>.',
  },
)

export const OrcStripeSizeBytesSchema = t.Integer({ minimum: 8388608, maximum: 9007199254740991 })

export const OrcRowIndexStrideSchema = t.Integer({ minimum: 1000, maximum: 9007199254740991 })

export const ProportionSchema = t.Number({ format: 'double', minimum: 0, maximum: 1 })

export const OrcCompressionSchema = t.UnionEnum(['NONE', 'ZLIB', 'SNAPPY'], { default: undefined })

export const ListOfNonEmptyStringsWithoutWhitespaceSchema = t.Array(
  NonEmptyStringWithoutWhitespaceSchema,
)

export const OrcFormatVersionSchema = t.UnionEnum(['V0_11', 'V0_12'], { default: undefined })

export const OrcSerDeSchema = t.Object(
  {
    StripeSizeBytes: t.Optional(t.Intersect([OrcStripeSizeBytesSchema, t.Unknown()])),
    BlockSizeBytes: t.Optional(t.Intersect([BlockSizeBytesSchema, t.Unknown()])),
    RowIndexStride: t.Optional(t.Intersect([OrcRowIndexStrideSchema, t.Unknown()])),
    EnablePadding: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
    PaddingTolerance: t.Optional(t.Intersect([ProportionSchema, t.Unknown()])),
    Compression: t.Optional(t.Intersect([OrcCompressionSchema, t.Unknown()])),
    BloomFilterColumns: t.Optional(
      t.Intersect([ListOfNonEmptyStringsWithoutWhitespaceSchema, t.Unknown()]),
    ),
    BloomFilterFalsePositiveProbability: t.Optional(t.Intersect([ProportionSchema, t.Unknown()])),
    DictionaryKeyThreshold: t.Optional(t.Intersect([ProportionSchema, t.Unknown()])),
    FormatVersion: t.Optional(t.Intersect([OrcFormatVersionSchema, t.Unknown()])),
  },
  {
    description:
      'A serializer to use for converting data to the ORC format before storing it in Amazon S3. For more information, see <a href="https://orc.apache.org/docs/">Apache ORC</a>.',
  },
)

export const SerializerSchema = t.Object(
  {
    ParquetSerDe: t.Optional(t.Intersect([ParquetSerDeSchema, t.Unknown()])),
    OrcSerDe: t.Optional(t.Intersect([OrcSerDeSchema, t.Unknown()])),
  },
  {
    description:
      'The serializer that you want Kinesis Data Firehose to use to convert data to the target format before writing it to Amazon S3. Kinesis Data Firehose supports two types of serializers: the <a href="https://hive.apache.org/javadocs/r1.2.2/api/org/apache/hadoop/hive/ql/io/orc/OrcSerde.html">ORC SerDe</a> and the <a href="https://hive.apache.org/javadocs/r1.2.2/api/org/apache/hadoop/hive/ql/io/parquet/serde/ParquetHiveSerDe.html">Parquet SerDe</a>.',
  },
)

export const OutputFormatConfigurationSchema = t.Object(
  { Serializer: t.Optional(t.Intersect([SerializerSchema, t.Unknown()])) },
  {
    description:
      'Specifies the serializer that you want Kinesis Data Firehose to use to convert the format of your data before it writes it to Amazon S3. This parameter is required if <code>Enabled</code> is set to true.',
  },
)

export const DataFormatConversionConfigurationSchema = t.Object(
  {
    SchemaConfiguration: t.Optional(t.Intersect([SchemaConfigurationSchema, t.Unknown()])),
    InputFormatConfiguration: t.Optional(
      t.Intersect([InputFormatConfigurationSchema, t.Unknown()]),
    ),
    OutputFormatConfiguration: t.Optional(
      t.Intersect([OutputFormatConfigurationSchema, t.Unknown()]),
    ),
    Enabled: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies that you want Kinesis Data Firehose to convert data from the JSON format to the Parquet or ORC format before writing it to Amazon S3. Kinesis Data Firehose uses the serializer and deserializer that you specify, in addition to the column information from the Amazon Web Services Glue table, to deserialize your input data from JSON and then serialize it to the Parquet or ORC format. For more information, see <a href="https://docs.aws.amazon.com/firehose/latest/dev/record-format-conversion.html">Kinesis Data Firehose Record Format Conversion</a>.',
  },
)

export const RetryDurationInSecondsSchema = t.Integer({ minimum: 0, maximum: 7200 })

export const RetryOptionsSchema = t.Object(
  { DurationInSeconds: t.Optional(t.Intersect([RetryDurationInSecondsSchema, t.Unknown()])) },
  {
    description:
      ' The retry behavior in case Kinesis Data Firehose is unable to deliver data to an Amazon S3 prefix.',
  },
)

export const DynamicPartitioningConfigurationSchema = t.Object(
  {
    RetryOptions: t.Optional(t.Intersect([RetryOptionsSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
  },
  {
    description:
      'The configuration of the dynamic partitioning mechanism that creates smaller data sets from the streaming data by partitioning it based on partition keys. Currently, dynamic partitioning is only supported for Amazon S3 destinations. ',
  },
)

export const ExtendedS3DestinationConfigurationSchema = t.Object(
  {
    RoleARN: t.Intersect([RoleARNSchema, t.Unknown()]),
    BucketARN: t.Intersect([BucketARNSchema, t.Unknown()]),
    Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    ErrorOutputPrefix: t.Optional(t.Intersect([ErrorOutputPrefixSchema, t.Unknown()])),
    BufferingHints: t.Optional(t.Intersect([BufferingHintsSchema, t.Unknown()])),
    CompressionFormat: t.Optional(t.Intersect([CompressionFormatSchema, t.Unknown()])),
    EncryptionConfiguration: t.Optional(t.Intersect([EncryptionConfigurationSchema, t.Unknown()])),
    CloudWatchLoggingOptions: t.Optional(
      t.Intersect([CloudWatchLoggingOptionsSchema, t.Unknown()]),
    ),
    ProcessingConfiguration: t.Optional(t.Intersect([ProcessingConfigurationSchema, t.Unknown()])),
    S3BackupMode: t.Optional(t.Intersect([S3BackupModeSchema, t.Unknown()])),
    S3BackupConfiguration: t.Optional(t.Intersect([S3DestinationConfigurationSchema, t.Unknown()])),
    DataFormatConversionConfiguration: t.Optional(
      t.Intersect([DataFormatConversionConfigurationSchema, t.Unknown()]),
    ),
    DynamicPartitioningConfiguration: t.Optional(
      t.Intersect([DynamicPartitioningConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes the configuration of a destination in Amazon S3.' },
)

export const ClusterJDBCURLSchema = t.String({
  pattern:
    'jdbc:(redshift|postgresql)://((?!-)[A-Za-z0-9-]{1,63}(?<!-)\\.)+redshift\\.([a-zA-Z0-9\\.]+):\\d{1,5}/[a-zA-Z0-9_$-]+',
  minLength: 1,
  maxLength: 512,
})

export const DataTableNameSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 512 })

export const DataTableColumnsSchema = t.String({ pattern: '.*', minLength: 0, maxLength: 204800 })

export const CopyOptionsSchema = t.String({ pattern: '.*', minLength: 0, maxLength: 204800 })

export const CopyCommandSchema = t.Object(
  {
    DataTableName: t.Intersect([DataTableNameSchema, t.Unknown()]),
    DataTableColumns: t.Optional(t.Intersect([DataTableColumnsSchema, t.Unknown()])),
    CopyOptions: t.Optional(t.Intersect([CopyOptionsSchema, t.Unknown()])),
  },
  { description: 'Describes a <code>COPY</code> command for Amazon Redshift.' },
)

export const UsernameSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 512 })

export const PasswordSchema = t.String({ pattern: '.*', minLength: 6, maxLength: 512 })

export const RedshiftRetryDurationInSecondsSchema = t.Integer({ minimum: 0, maximum: 7200 })

export const RedshiftRetryOptionsSchema = t.Object(
  {
    DurationInSeconds: t.Optional(t.Intersect([RedshiftRetryDurationInSecondsSchema, t.Unknown()])),
  },
  {
    description:
      'Configures retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon Redshift.',
  },
)

export const RedshiftS3BackupModeSchema = t.UnionEnum(['Disabled', 'Enabled'], {
  default: undefined,
})

export const RedshiftDestinationConfigurationSchema = t.Object(
  {
    RoleARN: t.Intersect([RoleARNSchema, t.Unknown()]),
    ClusterJDBCURL: t.Intersect([ClusterJDBCURLSchema, t.Unknown()]),
    CopyCommand: t.Intersect([CopyCommandSchema, t.Unknown()]),
    Username: t.Intersect([UsernameSchema, t.Unknown()]),
    Password: t.Intersect([PasswordSchema, t.Unknown()]),
    RetryOptions: t.Optional(t.Intersect([RedshiftRetryOptionsSchema, t.Unknown()])),
    S3Configuration: t.Intersect([S3DestinationConfigurationSchema, t.Unknown()]),
    ProcessingConfiguration: t.Optional(t.Intersect([ProcessingConfigurationSchema, t.Unknown()])),
    S3BackupMode: t.Optional(t.Intersect([RedshiftS3BackupModeSchema, t.Unknown()])),
    S3BackupConfiguration: t.Optional(t.Intersect([S3DestinationConfigurationSchema, t.Unknown()])),
    CloudWatchLoggingOptions: t.Optional(
      t.Intersect([CloudWatchLoggingOptionsSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes the configuration of a destination in Amazon Redshift.' },
)

export const ElasticsearchDomainARNSchema = t.String({
  pattern: 'arn:.*',
  minLength: 1,
  maxLength: 512,
})

export const ElasticsearchClusterEndpointSchema = t.String({
  pattern: 'https:.*',
  minLength: 1,
  maxLength: 512,
})

export const ElasticsearchIndexNameSchema = t.String({ pattern: '.*', minLength: 1, maxLength: 80 })

export const ElasticsearchTypeNameSchema = t.String({ pattern: '.*', minLength: 0, maxLength: 100 })

export const ElasticsearchIndexRotationPeriodSchema = t.UnionEnum(
  ['NoRotation', 'OneHour', 'OneDay', 'OneWeek', 'OneMonth'],
  { default: undefined },
)

export const ElasticsearchBufferingIntervalInSecondsSchema = t.Integer({
  minimum: 60,
  maximum: 900,
})

export const ElasticsearchBufferingSizeInMBsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ElasticsearchBufferingHintsSchema = t.Object(
  {
    IntervalInSeconds: t.Optional(
      t.Intersect([ElasticsearchBufferingIntervalInSecondsSchema, t.Unknown()]),
    ),
    SizeInMBs: t.Optional(t.Intersect([ElasticsearchBufferingSizeInMBsSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the buffering to perform before delivering data to the Amazon ES destination.',
  },
)

export const ElasticsearchRetryDurationInSecondsSchema = t.Integer({ minimum: 0, maximum: 7200 })

export const ElasticsearchRetryOptionsSchema = t.Object(
  {
    DurationInSeconds: t.Optional(
      t.Intersect([ElasticsearchRetryDurationInSecondsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Configures retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon ES.',
  },
)

export const ElasticsearchS3BackupModeSchema = t.UnionEnum(
  ['FailedDocumentsOnly', 'AllDocuments'],
  { default: undefined },
)

export const SubnetIdListSchema = t.Array(NonEmptyStringWithoutWhitespaceSchema, {
  minItems: 1,
  maxItems: 16,
})

export const SecurityGroupIdListSchema = t.Array(NonEmptyStringWithoutWhitespaceSchema, {
  minItems: 1,
  maxItems: 5,
})

export const VpcConfigurationSchema = t.Object(
  {
    SubnetIds: t.Intersect([SubnetIdListSchema, t.Unknown()]),
    RoleARN: t.Intersect([RoleARNSchema, t.Unknown()]),
    SecurityGroupIds: t.Intersect([SecurityGroupIdListSchema, t.Unknown()]),
  },
  { description: 'The details of the VPC of the Amazon ES destination.' },
)

export const ElasticsearchDestinationConfigurationSchema = t.Object(
  {
    RoleARN: t.Intersect([RoleARNSchema, t.Unknown()]),
    DomainARN: t.Optional(t.Intersect([ElasticsearchDomainARNSchema, t.Unknown()])),
    ClusterEndpoint: t.Optional(t.Intersect([ElasticsearchClusterEndpointSchema, t.Unknown()])),
    IndexName: t.Intersect([ElasticsearchIndexNameSchema, t.Unknown()]),
    TypeName: t.Optional(t.Intersect([ElasticsearchTypeNameSchema, t.Unknown()])),
    IndexRotationPeriod: t.Optional(
      t.Intersect([ElasticsearchIndexRotationPeriodSchema, t.Unknown()]),
    ),
    BufferingHints: t.Optional(t.Intersect([ElasticsearchBufferingHintsSchema, t.Unknown()])),
    RetryOptions: t.Optional(t.Intersect([ElasticsearchRetryOptionsSchema, t.Unknown()])),
    S3BackupMode: t.Optional(t.Intersect([ElasticsearchS3BackupModeSchema, t.Unknown()])),
    S3Configuration: t.Intersect([S3DestinationConfigurationSchema, t.Unknown()]),
    ProcessingConfiguration: t.Optional(t.Intersect([ProcessingConfigurationSchema, t.Unknown()])),
    CloudWatchLoggingOptions: t.Optional(
      t.Intersect([CloudWatchLoggingOptionsSchema, t.Unknown()]),
    ),
    VpcConfiguration: t.Optional(t.Intersect([VpcConfigurationSchema, t.Unknown()])),
  },
  { description: 'Describes the configuration of a destination in Amazon ES.' },
)

export const AmazonopensearchserviceDomainARNSchema = t.String({
  pattern: 'arn:.*',
  minLength: 1,
  maxLength: 512,
})

export const AmazonopensearchserviceClusterEndpointSchema = t.String({
  pattern: 'https:.*',
  minLength: 1,
  maxLength: 512,
})

export const AmazonopensearchserviceIndexNameSchema = t.String({
  pattern: '.*',
  minLength: 1,
  maxLength: 80,
})

export const AmazonopensearchserviceTypeNameSchema = t.String({
  pattern: '.*',
  minLength: 0,
  maxLength: 100,
})

export const AmazonopensearchserviceIndexRotationPeriodSchema = t.UnionEnum(
  ['NoRotation', 'OneHour', 'OneDay', 'OneWeek', 'OneMonth'],
  { default: undefined },
)

export const AmazonopensearchserviceBufferingIntervalInSecondsSchema = t.Integer({
  minimum: 60,
  maximum: 900,
})

export const AmazonopensearchserviceBufferingSizeInMBsSchema = t.Integer({
  minimum: 1,
  maximum: 100,
})

export const AmazonopensearchserviceBufferingHintsSchema = t.Object(
  {
    IntervalInSeconds: t.Optional(
      t.Intersect([AmazonopensearchserviceBufferingIntervalInSecondsSchema, t.Unknown()]),
    ),
    SizeInMBs: t.Optional(
      t.Intersect([AmazonopensearchserviceBufferingSizeInMBsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Describes the buffering to perform before delivering data to the Amazon OpenSearch Service destination. ',
  },
)

export const AmazonopensearchserviceRetryDurationInSecondsSchema = t.Integer({
  minimum: 0,
  maximum: 7200,
})

export const AmazonopensearchserviceRetryOptionsSchema = t.Object(
  {
    DurationInSeconds: t.Optional(
      t.Intersect([AmazonopensearchserviceRetryDurationInSecondsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Configures retry behavior in case Kinesis Data Firehose is unable to deliver documents to Amazon OpenSearch Service. ',
  },
)

export const AmazonopensearchserviceS3BackupModeSchema = t.UnionEnum(
  ['FailedDocumentsOnly', 'AllDocuments'],
  { default: undefined },
)

export const AmazonopensearchserviceDestinationConfigurationSchema = t.Object(
  {
    RoleARN: t.Intersect([RoleARNSchema, t.Unknown()]),
    DomainARN: t.Optional(t.Intersect([AmazonopensearchserviceDomainARNSchema, t.Unknown()])),
    ClusterEndpoint: t.Optional(
      t.Intersect([AmazonopensearchserviceClusterEndpointSchema, t.Unknown()]),
    ),
    IndexName: t.Intersect([AmazonopensearchserviceIndexNameSchema, t.Unknown()]),
    TypeName: t.Optional(t.Intersect([AmazonopensearchserviceTypeNameSchema, t.Unknown()])),
    IndexRotationPeriod: t.Optional(
      t.Intersect([AmazonopensearchserviceIndexRotationPeriodSchema, t.Unknown()]),
    ),
    BufferingHints: t.Optional(
      t.Intersect([AmazonopensearchserviceBufferingHintsSchema, t.Unknown()]),
    ),
    RetryOptions: t.Optional(t.Intersect([AmazonopensearchserviceRetryOptionsSchema, t.Unknown()])),
    S3BackupMode: t.Optional(t.Intersect([AmazonopensearchserviceS3BackupModeSchema, t.Unknown()])),
    S3Configuration: S3DestinationConfigurationSchema,
    ProcessingConfiguration: t.Optional(ProcessingConfigurationSchema),
    CloudWatchLoggingOptions: t.Optional(CloudWatchLoggingOptionsSchema),
    VpcConfiguration: t.Optional(VpcConfigurationSchema),
  },
  { description: 'Describes the configuration of a destination in Amazon OpenSearch Service' },
)

export const HECEndpointSchema = t.String({ pattern: '.*', minLength: 0, maxLength: 2048 })

export const HECEndpointTypeSchema = t.UnionEnum(['Raw', 'Event'], { default: undefined })

export const HECTokenSchema = t.String({ pattern: '.*', minLength: 0, maxLength: 2048 })

export const HECAcknowledgmentTimeoutInSecondsSchema = t.Integer({ minimum: 180, maximum: 600 })

export const SplunkRetryDurationInSecondsSchema = t.Integer({ minimum: 0, maximum: 7200 })

export const SplunkRetryOptionsSchema = t.Object(
  { DurationInSeconds: t.Optional(t.Intersect([SplunkRetryDurationInSecondsSchema, t.Unknown()])) },
  {
    description:
      "Configures retry behavior in case Kinesis Data Firehose is unable to deliver documents to Splunk, or if it doesn't receive an acknowledgment from Splunk.",
  },
)

export const SplunkS3BackupModeSchema = t.UnionEnum(['FailedEventsOnly', 'AllEvents'], {
  default: undefined,
})

export const SplunkDestinationConfigurationSchema = t.Object(
  {
    HECEndpoint: t.Intersect([HECEndpointSchema, t.Unknown()]),
    HECEndpointType: t.Intersect([HECEndpointTypeSchema, t.Unknown()]),
    HECToken: t.Intersect([HECTokenSchema, t.Unknown()]),
    HECAcknowledgmentTimeoutInSeconds: t.Optional(
      t.Intersect([HECAcknowledgmentTimeoutInSecondsSchema, t.Unknown()]),
    ),
    RetryOptions: t.Optional(t.Intersect([SplunkRetryOptionsSchema, t.Unknown()])),
    S3BackupMode: t.Optional(t.Intersect([SplunkS3BackupModeSchema, t.Unknown()])),
    S3Configuration: t.Intersect([S3DestinationConfigurationSchema, t.Unknown()]),
    ProcessingConfiguration: t.Optional(t.Intersect([ProcessingConfigurationSchema, t.Unknown()])),
    CloudWatchLoggingOptions: t.Optional(
      t.Intersect([CloudWatchLoggingOptionsSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes the configuration of a destination in Splunk.' },
)

export const HttpEndpointUrlSchema = t.String({
  pattern: 'https://.*',
  minLength: 1,
  maxLength: 1000,
})

export const HttpEndpointNameSchema = t.String({
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 256,
})

export const HttpEndpointAccessKeySchema = t.String({
  pattern: '.*',
  minLength: 0,
  maxLength: 4096,
})

export const HttpEndpointConfigurationSchema = t.Object(
  {
    Url: t.Intersect([HttpEndpointUrlSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([HttpEndpointNameSchema, t.Unknown()])),
    AccessKey: t.Optional(t.Intersect([HttpEndpointAccessKeySchema, t.Unknown()])),
  },
  {
    description:
      'Describes the configuration of the HTTP endpoint to which Kinesis Firehose delivers data.',
  },
)

export const HttpEndpointBufferingSizeInMBsSchema = t.Integer({ minimum: 1, maximum: 64 })

export const HttpEndpointBufferingIntervalInSecondsSchema = t.Integer({ minimum: 60, maximum: 900 })

export const HttpEndpointBufferingHintsSchema = t.Object(
  {
    SizeInMBs: t.Optional(t.Intersect([HttpEndpointBufferingSizeInMBsSchema, t.Unknown()])),
    IntervalInSeconds: t.Optional(
      t.Intersect([HttpEndpointBufferingIntervalInSecondsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Describes the buffering options that can be applied before data is delivered to the HTTP endpoint destination. Kinesis Data Firehose treats these options as hints, and it might choose to use more optimal values. The <code>SizeInMBs</code> and <code>IntervalInSeconds</code> parameters are optional. However, if specify a value for one of them, you must also provide a value for the other. ',
  },
)

export const ContentEncodingSchema = t.UnionEnum(['NONE', 'GZIP'], { default: undefined })

export const HttpEndpointAttributeNameSchema = t.String({
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 256,
})

export const HttpEndpointAttributeValueSchema = t.String({
  pattern: '.*',
  minLength: 0,
  maxLength: 1024,
})

export const HttpEndpointCommonAttributeSchema = t.Object(
  {
    AttributeName: t.Intersect([HttpEndpointAttributeNameSchema, t.Unknown()]),
    AttributeValue: t.Intersect([HttpEndpointAttributeValueSchema, t.Unknown()]),
  },
  {
    description:
      "Describes the metadata that's delivered to the specified HTTP endpoint destination.",
  },
)

export const HttpEndpointCommonAttributesListSchema = t.Array(HttpEndpointCommonAttributeSchema, {
  minItems: 0,
  maxItems: 50,
})

export const HttpEndpointRequestConfigurationSchema = t.Object(
  {
    ContentEncoding: t.Optional(t.Intersect([ContentEncodingSchema, t.Unknown()])),
    CommonAttributes: t.Optional(
      t.Intersect([HttpEndpointCommonAttributesListSchema, t.Unknown()]),
    ),
  },
  { description: 'The configuration of the HTTP endpoint request.' },
)

export const HttpEndpointRetryDurationInSecondsSchema = t.Integer({ minimum: 0, maximum: 7200 })

export const HttpEndpointRetryOptionsSchema = t.Object(
  {
    DurationInSeconds: t.Optional(
      t.Intersect([HttpEndpointRetryDurationInSecondsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      "Describes the retry behavior in case Kinesis Data Firehose is unable to deliver data to the specified HTTP endpoint destination, or if it doesn't receive a valid acknowledgment of receipt from the specified HTTP endpoint destination.",
  },
)

export const HttpEndpointS3BackupModeSchema = t.UnionEnum(['FailedDataOnly', 'AllData'], {
  default: undefined,
})

export const HttpEndpointDestinationConfigurationSchema = t.Object(
  {
    EndpointConfiguration: t.Intersect([HttpEndpointConfigurationSchema, t.Unknown()]),
    BufferingHints: t.Optional(t.Intersect([HttpEndpointBufferingHintsSchema, t.Unknown()])),
    CloudWatchLoggingOptions: t.Optional(CloudWatchLoggingOptionsSchema),
    RequestConfiguration: t.Optional(
      t.Intersect([HttpEndpointRequestConfigurationSchema, t.Unknown()]),
    ),
    ProcessingConfiguration: t.Optional(ProcessingConfigurationSchema),
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
    RetryOptions: t.Optional(t.Intersect([HttpEndpointRetryOptionsSchema, t.Unknown()])),
    S3BackupMode: t.Optional(t.Intersect([HttpEndpointS3BackupModeSchema, t.Unknown()])),
    S3Configuration: S3DestinationConfigurationSchema,
  },
  { description: 'Describes the configuration of the HTTP endpoint destination.' },
)

export const TagKeySchema = t.String({
  pattern: '^(?!aws:)[\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@%]*$',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({
  pattern: '^[\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@%]*$',
  minLength: 0,
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  {
    description:
      'Metadata that you can assign to a delivery stream, consisting of a key-value pair.',
  },
)

export const TagDeliveryStreamInputTagListSchema = t.Array(TagSchema, { minItems: 1, maxItems: 50 })

export const AmazonOpenSearchServerlessCollectionEndpointSchema = t.String({
  pattern: 'https:.*',
  minLength: 1,
  maxLength: 512,
})

export const AmazonOpenSearchServerlessIndexNameSchema = t.String({
  pattern: '.*',
  minLength: 1,
  maxLength: 80,
})

export const AmazonOpenSearchServerlessBufferingIntervalInSecondsSchema = t.Integer({
  minimum: 60,
  maximum: 900,
})

export const AmazonOpenSearchServerlessBufferingSizeInMBsSchema = t.Integer({
  minimum: 1,
  maximum: 100,
})

export const AmazonOpenSearchServerlessBufferingHintsSchema = t.Object(
  {
    IntervalInSeconds: t.Optional(
      t.Intersect([AmazonOpenSearchServerlessBufferingIntervalInSecondsSchema, t.Unknown()]),
    ),
    SizeInMBs: t.Optional(
      t.Intersect([AmazonOpenSearchServerlessBufferingSizeInMBsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Describes the buffering to perform before delivering data to the Serverless offering for Amazon OpenSearch Service destination.',
  },
)

export const AmazonOpenSearchServerlessRetryDurationInSecondsSchema = t.Integer({
  minimum: 0,
  maximum: 7200,
})

export const AmazonOpenSearchServerlessRetryOptionsSchema = t.Object(
  {
    DurationInSeconds: t.Optional(
      t.Intersect([AmazonOpenSearchServerlessRetryDurationInSecondsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Configures retry behavior in case Kinesis Data Firehose is unable to deliver documents to the Serverless offering for Amazon OpenSearch Service.',
  },
)

export const AmazonOpenSearchServerlessS3BackupModeSchema = t.UnionEnum(
  ['FailedDocumentsOnly', 'AllDocuments'],
  { default: undefined },
)

export const AmazonOpenSearchServerlessDestinationConfigurationSchema = t.Object(
  {
    RoleARN: t.Intersect([RoleARNSchema, t.Unknown()]),
    CollectionEndpoint: t.Optional(
      t.Intersect([AmazonOpenSearchServerlessCollectionEndpointSchema, t.Unknown()]),
    ),
    IndexName: t.Intersect([AmazonOpenSearchServerlessIndexNameSchema, t.Unknown()]),
    BufferingHints: t.Optional(
      t.Intersect([AmazonOpenSearchServerlessBufferingHintsSchema, t.Unknown()]),
    ),
    RetryOptions: t.Optional(
      t.Intersect([AmazonOpenSearchServerlessRetryOptionsSchema, t.Unknown()]),
    ),
    S3BackupMode: t.Optional(
      t.Intersect([AmazonOpenSearchServerlessS3BackupModeSchema, t.Unknown()]),
    ),
    S3Configuration: S3DestinationConfigurationSchema,
    ProcessingConfiguration: t.Optional(ProcessingConfigurationSchema),
    CloudWatchLoggingOptions: t.Optional(CloudWatchLoggingOptionsSchema),
    VpcConfiguration: t.Optional(VpcConfigurationSchema),
  },
  {
    description:
      'Describes the configuration of a destination in the Serverless offering for Amazon OpenSearch Service.',
  },
)

export const CreateDeliveryStreamInputSchema = t.Object(
  {
    DeliveryStreamName: t.Intersect([DeliveryStreamNameSchema, t.Unknown()]),
    DeliveryStreamType: t.Optional(t.Intersect([DeliveryStreamTypeSchema, t.Unknown()])),
    KinesisStreamSourceConfiguration: t.Optional(
      t.Intersect([KinesisStreamSourceConfigurationSchema, t.Unknown()]),
    ),
    DeliveryStreamEncryptionConfigurationInput: t.Optional(
      t.Intersect([DeliveryStreamEncryptionConfigurationInputSchema, t.Unknown()]),
    ),
    S3DestinationConfiguration: t.Optional(
      t.Intersect([S3DestinationConfigurationSchema, t.Unknown()]),
    ),
    ExtendedS3DestinationConfiguration: t.Optional(
      t.Intersect([ExtendedS3DestinationConfigurationSchema, t.Unknown()]),
    ),
    RedshiftDestinationConfiguration: t.Optional(
      t.Intersect([RedshiftDestinationConfigurationSchema, t.Unknown()]),
    ),
    ElasticsearchDestinationConfiguration: t.Optional(
      t.Intersect([ElasticsearchDestinationConfigurationSchema, t.Unknown()]),
    ),
    AmazonopensearchserviceDestinationConfiguration: t.Optional(
      t.Intersect([AmazonopensearchserviceDestinationConfigurationSchema, t.Unknown()]),
    ),
    SplunkDestinationConfiguration: t.Optional(
      t.Intersect([SplunkDestinationConfigurationSchema, t.Unknown()]),
    ),
    HttpEndpointDestinationConfiguration: t.Optional(
      t.Intersect([HttpEndpointDestinationConfigurationSchema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([TagDeliveryStreamInputTagListSchema, t.Unknown()])),
    AmazonOpenSearchServerlessDestinationConfiguration: t.Optional(
      t.Intersect([AmazonOpenSearchServerlessDestinationConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateDeliveryStreamInput' },
)

export const InvalidArgumentExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const ResourceInUseExceptionSchema = t.Unknown()

export const InvalidKMSResourceExceptionSchema = t.Unknown()

export const DeleteDeliveryStreamOutputSchema = t.Object({})

export const DeleteDeliveryStreamInputSchema = t.Object(
  {
    DeliveryStreamName: t.Intersect([DeliveryStreamNameSchema, t.Unknown()]),
    AllowForceDelete: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
  },
  { title: 'DeleteDeliveryStreamInput' },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const DeliveryStreamStatusSchema = t.UnionEnum(
  ['CREATING', 'CREATING_FAILED', 'DELETING', 'DELETING_FAILED', 'ACTIVE'],
  { default: undefined },
)

export const DeliveryStreamFailureTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const FailureDescriptionSchema = t.Object(
  {
    Type: t.Intersect([DeliveryStreamFailureTypeSchema, t.Unknown()]),
    Details: t.Intersect([NonEmptyStringSchema, t.Unknown()]),
  },
  {
    description:
      'Provides details in case one of the following operations fails due to an error related to KMS: <a>CreateDeliveryStream</a>, <a>DeleteDeliveryStream</a>, <a>StartDeliveryStreamEncryption</a>, <a>StopDeliveryStreamEncryption</a>.',
  },
)

export const DeliveryStreamEncryptionStatusSchema = t.UnionEnum(
  ['ENABLED', 'ENABLING', 'ENABLING_FAILED', 'DISABLED', 'DISABLING', 'DISABLING_FAILED'],
  { default: undefined },
)

export const DeliveryStreamEncryptionConfigurationSchema = t.Object(
  {
    KeyARN: t.Optional(t.Intersect([AWSKMSKeyARNSchema, t.Unknown()])),
    KeyType: t.Optional(t.Intersect([KeyTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([DeliveryStreamEncryptionStatusSchema, t.Unknown()])),
    FailureDescription: t.Optional(t.Intersect([FailureDescriptionSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the server-side encryption (SSE) status for the delivery stream, the type customer master key (CMK) in use, if any, and the ARN of the CMK. You can get <code>DeliveryStreamEncryptionConfiguration</code> by invoking the <a>DescribeDeliveryStream</a> operation. ',
  },
)

export const DeliveryStreamVersionIdSchema = t.String({
  pattern: '[0-9]+',
  minLength: 1,
  maxLength: 50,
})

export const TimestampSchema = t.Date()

export const DeliveryStartTimestampSchema = t.Date()

export const KinesisStreamSourceDescriptionSchema = t.Object(
  {
    KinesisStreamARN: t.Optional(t.Intersect([KinesisStreamARNSchema, t.Unknown()])),
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
    DeliveryStartTimestamp: t.Optional(t.Intersect([DeliveryStartTimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Details about a Kinesis data stream used as the source for a Kinesis Data Firehose delivery stream.',
  },
)

export const SourceDescriptionSchema = t.Object(
  {
    KinesisStreamSourceDescription: t.Optional(
      t.Intersect([KinesisStreamSourceDescriptionSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Details about a Kinesis data stream used as the source for a Kinesis Data Firehose delivery stream.',
  },
)

export const DestinationIdSchema = t.String({
  pattern: '[a-zA-Z0-9-]+',
  minLength: 1,
  maxLength: 100,
})

export const S3DestinationDescriptionSchema = t.Object(
  {
    RoleARN: t.Intersect([RoleARNSchema, t.Unknown()]),
    BucketARN: t.Intersect([BucketARNSchema, t.Unknown()]),
    Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    ErrorOutputPrefix: t.Optional(t.Intersect([ErrorOutputPrefixSchema, t.Unknown()])),
    BufferingHints: t.Intersect([BufferingHintsSchema, t.Unknown()]),
    CompressionFormat: t.Intersect([CompressionFormatSchema, t.Unknown()]),
    EncryptionConfiguration: t.Intersect([EncryptionConfigurationSchema, t.Unknown()]),
    CloudWatchLoggingOptions: t.Optional(
      t.Intersect([CloudWatchLoggingOptionsSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes a destination in Amazon S3.' },
)

export const ExtendedS3DestinationDescriptionSchema = t.Object(
  {
    RoleARN: t.Intersect([RoleARNSchema, t.Unknown()]),
    BucketARN: t.Intersect([BucketARNSchema, t.Unknown()]),
    Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    ErrorOutputPrefix: t.Optional(t.Intersect([ErrorOutputPrefixSchema, t.Unknown()])),
    BufferingHints: t.Intersect([BufferingHintsSchema, t.Unknown()]),
    CompressionFormat: t.Intersect([CompressionFormatSchema, t.Unknown()]),
    EncryptionConfiguration: t.Intersect([EncryptionConfigurationSchema, t.Unknown()]),
    CloudWatchLoggingOptions: t.Optional(
      t.Intersect([CloudWatchLoggingOptionsSchema, t.Unknown()]),
    ),
    ProcessingConfiguration: t.Optional(t.Intersect([ProcessingConfigurationSchema, t.Unknown()])),
    S3BackupMode: t.Optional(t.Intersect([S3BackupModeSchema, t.Unknown()])),
    S3BackupDescription: t.Optional(t.Intersect([S3DestinationDescriptionSchema, t.Unknown()])),
    DataFormatConversionConfiguration: t.Optional(
      t.Intersect([DataFormatConversionConfigurationSchema, t.Unknown()]),
    ),
    DynamicPartitioningConfiguration: t.Optional(
      t.Intersect([DynamicPartitioningConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes a destination in Amazon S3.' },
)

export const RedshiftDestinationDescriptionSchema = t.Object(
  {
    RoleARN: t.Intersect([RoleARNSchema, t.Unknown()]),
    ClusterJDBCURL: t.Intersect([ClusterJDBCURLSchema, t.Unknown()]),
    CopyCommand: t.Intersect([CopyCommandSchema, t.Unknown()]),
    Username: t.Intersect([UsernameSchema, t.Unknown()]),
    RetryOptions: t.Optional(t.Intersect([RedshiftRetryOptionsSchema, t.Unknown()])),
    S3DestinationDescription: t.Intersect([S3DestinationDescriptionSchema, t.Unknown()]),
    ProcessingConfiguration: t.Optional(t.Intersect([ProcessingConfigurationSchema, t.Unknown()])),
    S3BackupMode: t.Optional(t.Intersect([RedshiftS3BackupModeSchema, t.Unknown()])),
    S3BackupDescription: t.Optional(t.Intersect([S3DestinationDescriptionSchema, t.Unknown()])),
    CloudWatchLoggingOptions: t.Optional(
      t.Intersect([CloudWatchLoggingOptionsSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes a destination in Amazon Redshift.' },
)

export const VpcConfigurationDescriptionSchema = t.Object(
  {
    SubnetIds: t.Intersect([SubnetIdListSchema, t.Unknown()]),
    RoleARN: t.Intersect([RoleARNSchema, t.Unknown()]),
    SecurityGroupIds: t.Intersect([SecurityGroupIdListSchema, t.Unknown()]),
    VpcId: t.Intersect([NonEmptyStringWithoutWhitespaceSchema, t.Unknown()]),
  },
  { description: 'The details of the VPC of the Amazon ES destination.' },
)

export const ElasticsearchDestinationDescriptionSchema = t.Object(
  {
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
    DomainARN: t.Optional(t.Intersect([ElasticsearchDomainARNSchema, t.Unknown()])),
    ClusterEndpoint: t.Optional(t.Intersect([ElasticsearchClusterEndpointSchema, t.Unknown()])),
    IndexName: t.Optional(t.Intersect([ElasticsearchIndexNameSchema, t.Unknown()])),
    TypeName: t.Optional(t.Intersect([ElasticsearchTypeNameSchema, t.Unknown()])),
    IndexRotationPeriod: t.Optional(
      t.Intersect([ElasticsearchIndexRotationPeriodSchema, t.Unknown()]),
    ),
    BufferingHints: t.Optional(t.Intersect([ElasticsearchBufferingHintsSchema, t.Unknown()])),
    RetryOptions: t.Optional(t.Intersect([ElasticsearchRetryOptionsSchema, t.Unknown()])),
    S3BackupMode: t.Optional(t.Intersect([ElasticsearchS3BackupModeSchema, t.Unknown()])),
    S3DestinationDescription: t.Optional(
      t.Intersect([S3DestinationDescriptionSchema, t.Unknown()]),
    ),
    ProcessingConfiguration: t.Optional(t.Intersect([ProcessingConfigurationSchema, t.Unknown()])),
    CloudWatchLoggingOptions: t.Optional(
      t.Intersect([CloudWatchLoggingOptionsSchema, t.Unknown()]),
    ),
    VpcConfigurationDescription: t.Optional(
      t.Intersect([VpcConfigurationDescriptionSchema, t.Unknown()]),
    ),
  },
  { description: 'The destination description in Amazon ES.' },
)

export const AmazonopensearchserviceDestinationDescriptionSchema = t.Object(
  {
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
    DomainARN: t.Optional(t.Intersect([AmazonopensearchserviceDomainARNSchema, t.Unknown()])),
    ClusterEndpoint: t.Optional(
      t.Intersect([AmazonopensearchserviceClusterEndpointSchema, t.Unknown()]),
    ),
    IndexName: t.Optional(t.Intersect([AmazonopensearchserviceIndexNameSchema, t.Unknown()])),
    TypeName: t.Optional(t.Intersect([AmazonopensearchserviceTypeNameSchema, t.Unknown()])),
    IndexRotationPeriod: t.Optional(
      t.Intersect([AmazonopensearchserviceIndexRotationPeriodSchema, t.Unknown()]),
    ),
    BufferingHints: t.Optional(
      t.Intersect([AmazonopensearchserviceBufferingHintsSchema, t.Unknown()]),
    ),
    RetryOptions: t.Optional(t.Intersect([AmazonopensearchserviceRetryOptionsSchema, t.Unknown()])),
    S3BackupMode: t.Optional(t.Intersect([AmazonopensearchserviceS3BackupModeSchema, t.Unknown()])),
    S3DestinationDescription: t.Optional(S3DestinationDescriptionSchema),
    ProcessingConfiguration: t.Optional(ProcessingConfigurationSchema),
    CloudWatchLoggingOptions: t.Optional(CloudWatchLoggingOptionsSchema),
    VpcConfigurationDescription: t.Optional(VpcConfigurationDescriptionSchema),
  },
  { description: 'The destination description in Amazon OpenSearch Service.' },
)

export const SplunkDestinationDescriptionSchema = t.Object(
  {
    HECEndpoint: t.Optional(t.Intersect([HECEndpointSchema, t.Unknown()])),
    HECEndpointType: t.Optional(t.Intersect([HECEndpointTypeSchema, t.Unknown()])),
    HECToken: t.Optional(t.Intersect([HECTokenSchema, t.Unknown()])),
    HECAcknowledgmentTimeoutInSeconds: t.Optional(
      t.Intersect([HECAcknowledgmentTimeoutInSecondsSchema, t.Unknown()]),
    ),
    RetryOptions: t.Optional(t.Intersect([SplunkRetryOptionsSchema, t.Unknown()])),
    S3BackupMode: t.Optional(t.Intersect([SplunkS3BackupModeSchema, t.Unknown()])),
    S3DestinationDescription: t.Optional(
      t.Intersect([S3DestinationDescriptionSchema, t.Unknown()]),
    ),
    ProcessingConfiguration: t.Optional(t.Intersect([ProcessingConfigurationSchema, t.Unknown()])),
    CloudWatchLoggingOptions: t.Optional(
      t.Intersect([CloudWatchLoggingOptionsSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes a destination in Splunk.' },
)

export const HttpEndpointDescriptionSchema = t.Object(
  {
    Url: t.Optional(t.Intersect([HttpEndpointUrlSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([HttpEndpointNameSchema, t.Unknown()])),
  },
  { description: 'Describes the HTTP endpoint selected as the destination. ' },
)

export const HttpEndpointDestinationDescriptionSchema = t.Object(
  {
    EndpointConfiguration: t.Optional(t.Intersect([HttpEndpointDescriptionSchema, t.Unknown()])),
    BufferingHints: t.Optional(t.Intersect([HttpEndpointBufferingHintsSchema, t.Unknown()])),
    CloudWatchLoggingOptions: t.Optional(CloudWatchLoggingOptionsSchema),
    RequestConfiguration: t.Optional(
      t.Intersect([HttpEndpointRequestConfigurationSchema, t.Unknown()]),
    ),
    ProcessingConfiguration: t.Optional(ProcessingConfigurationSchema),
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
    RetryOptions: t.Optional(t.Intersect([HttpEndpointRetryOptionsSchema, t.Unknown()])),
    S3BackupMode: t.Optional(t.Intersect([HttpEndpointS3BackupModeSchema, t.Unknown()])),
    S3DestinationDescription: t.Optional(S3DestinationDescriptionSchema),
  },
  { description: 'Describes the HTTP endpoint destination.' },
)

export const AmazonOpenSearchServerlessDestinationDescriptionSchema = t.Object(
  {
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
    CollectionEndpoint: t.Optional(
      t.Intersect([AmazonOpenSearchServerlessCollectionEndpointSchema, t.Unknown()]),
    ),
    IndexName: t.Optional(t.Intersect([AmazonOpenSearchServerlessIndexNameSchema, t.Unknown()])),
    BufferingHints: t.Optional(
      t.Intersect([AmazonOpenSearchServerlessBufferingHintsSchema, t.Unknown()]),
    ),
    RetryOptions: t.Optional(
      t.Intersect([AmazonOpenSearchServerlessRetryOptionsSchema, t.Unknown()]),
    ),
    S3BackupMode: t.Optional(
      t.Intersect([AmazonOpenSearchServerlessS3BackupModeSchema, t.Unknown()]),
    ),
    S3DestinationDescription: t.Optional(S3DestinationDescriptionSchema),
    ProcessingConfiguration: t.Optional(ProcessingConfigurationSchema),
    CloudWatchLoggingOptions: t.Optional(CloudWatchLoggingOptionsSchema),
    VpcConfigurationDescription: t.Optional(VpcConfigurationDescriptionSchema),
  },
  {
    description:
      'The destination description in the Serverless offering for Amazon OpenSearch Service.',
  },
)

export const DestinationDescriptionSchema = t.Object(
  {
    DestinationId: t.Intersect([DestinationIdSchema, t.Unknown()]),
    S3DestinationDescription: t.Optional(
      t.Intersect([S3DestinationDescriptionSchema, t.Unknown()]),
    ),
    ExtendedS3DestinationDescription: t.Optional(
      t.Intersect([ExtendedS3DestinationDescriptionSchema, t.Unknown()]),
    ),
    RedshiftDestinationDescription: t.Optional(
      t.Intersect([RedshiftDestinationDescriptionSchema, t.Unknown()]),
    ),
    ElasticsearchDestinationDescription: t.Optional(
      t.Intersect([ElasticsearchDestinationDescriptionSchema, t.Unknown()]),
    ),
    AmazonopensearchserviceDestinationDescription: t.Optional(
      t.Intersect([AmazonopensearchserviceDestinationDescriptionSchema, t.Unknown()]),
    ),
    SplunkDestinationDescription: t.Optional(
      t.Intersect([SplunkDestinationDescriptionSchema, t.Unknown()]),
    ),
    HttpEndpointDestinationDescription: t.Optional(
      t.Intersect([HttpEndpointDestinationDescriptionSchema, t.Unknown()]),
    ),
    AmazonOpenSearchServerlessDestinationDescription: t.Optional(
      t.Intersect([AmazonOpenSearchServerlessDestinationDescriptionSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes the destination for a delivery stream.' },
)

export const DestinationDescriptionListSchema = t.Array(DestinationDescriptionSchema)

export const DeliveryStreamDescriptionSchema = t.Object(
  {
    DeliveryStreamName: t.Intersect([DeliveryStreamNameSchema, t.Unknown()]),
    DeliveryStreamARN: t.Intersect([DeliveryStreamARNSchema, t.Unknown()]),
    DeliveryStreamStatus: t.Intersect([DeliveryStreamStatusSchema, t.Unknown()]),
    FailureDescription: t.Optional(t.Intersect([FailureDescriptionSchema, t.Unknown()])),
    DeliveryStreamEncryptionConfiguration: t.Optional(
      t.Intersect([DeliveryStreamEncryptionConfigurationSchema, t.Unknown()]),
    ),
    DeliveryStreamType: t.Intersect([DeliveryStreamTypeSchema, t.Unknown()]),
    VersionId: t.Intersect([DeliveryStreamVersionIdSchema, t.Unknown()]),
    CreateTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdateTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Source: t.Optional(t.Intersect([SourceDescriptionSchema, t.Unknown()])),
    Destinations: t.Intersect([DestinationDescriptionListSchema, t.Unknown()]),
    HasMoreDestinations: t.Intersect([BooleanObjectSchema, t.Unknown()]),
  },
  { description: 'Contains information about a delivery stream.' },
)

export const DescribeDeliveryStreamOutputSchema = t.Object({
  DeliveryStreamDescription: t.Intersect([DeliveryStreamDescriptionSchema, t.Unknown()]),
})

export const DescribeDeliveryStreamInputLimitSchema = t.Integer({ minimum: 1, maximum: 10000 })

export const DescribeDeliveryStreamInputSchema = t.Object(
  {
    DeliveryStreamName: t.Intersect([DeliveryStreamNameSchema, t.Unknown()]),
    Limit: t.Optional(t.Intersect([DescribeDeliveryStreamInputLimitSchema, t.Unknown()])),
    ExclusiveStartDestinationId: t.Optional(t.Intersect([DestinationIdSchema, t.Unknown()])),
  },
  { title: 'DescribeDeliveryStreamInput' },
)

export const DeliveryStreamNameListSchema = t.Array(DeliveryStreamNameSchema)

export const ListDeliveryStreamsOutputSchema = t.Object({
  DeliveryStreamNames: t.Intersect([DeliveryStreamNameListSchema, t.Unknown()]),
  HasMoreDeliveryStreams: t.Intersect([BooleanObjectSchema, t.Unknown()]),
})

export const ListDeliveryStreamsInputLimitSchema = t.Integer({ minimum: 1, maximum: 10000 })

export const ListDeliveryStreamsInputSchema = t.Object(
  {
    Limit: t.Optional(t.Intersect([ListDeliveryStreamsInputLimitSchema, t.Unknown()])),
    DeliveryStreamType: t.Optional(t.Intersect([DeliveryStreamTypeSchema, t.Unknown()])),
    ExclusiveStartDeliveryStreamName: t.Optional(
      t.Intersect([DeliveryStreamNameSchema, t.Unknown()]),
    ),
  },
  { title: 'ListDeliveryStreamsInput' },
)

export const ListTagsForDeliveryStreamOutputTagListSchema = t.Array(TagSchema, {
  minItems: 0,
  maxItems: 50,
})

export const ListTagsForDeliveryStreamOutputSchema = t.Object({
  Tags: t.Intersect([ListTagsForDeliveryStreamOutputTagListSchema, t.Unknown()]),
  HasMoreTags: t.Intersect([BooleanObjectSchema, t.Unknown()]),
})

export const ListTagsForDeliveryStreamInputLimitSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ListTagsForDeliveryStreamInputSchema = t.Object(
  {
    DeliveryStreamName: t.Intersect([DeliveryStreamNameSchema, t.Unknown()]),
    ExclusiveStartTagKey: t.Optional(t.Intersect([TagKeySchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([ListTagsForDeliveryStreamInputLimitSchema, t.Unknown()])),
  },
  { title: 'ListTagsForDeliveryStreamInput' },
)

export const PutResponseRecordIdSchema = t.String({ minLength: 1 })

export const PutRecordOutputSchema = t.Object({
  RecordId: t.Intersect([PutResponseRecordIdSchema, t.Unknown()]),
  Encrypted: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
})

export const DataSchema = t.String({ minLength: 0, maxLength: 1024000 })

export const RecordSchema = t.Object(
  { Data: t.Intersect([DataSchema, t.Unknown()]) },
  { description: 'The unit of data in a delivery stream.' },
)

export const PutRecordInputSchema = t.Object(
  {
    DeliveryStreamName: t.Intersect([DeliveryStreamNameSchema, t.Unknown()]),
    Record: t.Intersect([RecordSchema, t.Unknown()]),
  },
  { title: 'PutRecordInput' },
)

export const ServiceUnavailableExceptionSchema = t.Unknown()

export const ErrorCodeSchema = t.String()

export const ErrorMessageSchema = t.String()

export const PutRecordBatchResponseEntrySchema = t.Object(
  {
    RecordId: t.Optional(t.Intersect([PutResponseRecordIdSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the result for an individual record from a <a>PutRecordBatch</a> request. If the record is successfully added to your delivery stream, it receives a record ID. If the record fails to be added to your delivery stream, the result includes an error code and an error message.',
  },
)

export const PutRecordBatchResponseEntryListSchema = t.Array(PutRecordBatchResponseEntrySchema, {
  minItems: 1,
  maxItems: 500,
})

export const PutRecordBatchOutputSchema = t.Object({
  FailedPutCount: t.Intersect([NonNegativeIntegerObjectSchema, t.Unknown()]),
  Encrypted: t.Optional(t.Intersect([BooleanObjectSchema, t.Unknown()])),
  RequestResponses: t.Intersect([PutRecordBatchResponseEntryListSchema, t.Unknown()]),
})

export const PutRecordBatchRequestEntryListSchema = t.Array(RecordSchema, {
  minItems: 1,
  maxItems: 500,
})

export const PutRecordBatchInputSchema = t.Object(
  {
    DeliveryStreamName: t.Intersect([DeliveryStreamNameSchema, t.Unknown()]),
    Records: t.Intersect([PutRecordBatchRequestEntryListSchema, t.Unknown()]),
  },
  { title: 'PutRecordBatchInput' },
)

export const StartDeliveryStreamEncryptionOutputSchema = t.Object({})

export const StartDeliveryStreamEncryptionInputSchema = t.Object(
  {
    DeliveryStreamName: t.Intersect([DeliveryStreamNameSchema, t.Unknown()]),
    DeliveryStreamEncryptionConfigurationInput: t.Optional(
      t.Intersect([DeliveryStreamEncryptionConfigurationInputSchema, t.Unknown()]),
    ),
  },
  { title: 'StartDeliveryStreamEncryptionInput' },
)

export const StopDeliveryStreamEncryptionOutputSchema = t.Object({})

export const StopDeliveryStreamEncryptionInputSchema = t.Object(
  { DeliveryStreamName: t.Intersect([DeliveryStreamNameSchema, t.Unknown()]) },
  { title: 'StopDeliveryStreamEncryptionInput' },
)

export const TagDeliveryStreamOutputSchema = t.Object({})

export const TagDeliveryStreamInputSchema = t.Object(
  {
    DeliveryStreamName: t.Intersect([DeliveryStreamNameSchema, t.Unknown()]),
    Tags: t.Intersect([TagDeliveryStreamInputTagListSchema, t.Unknown()]),
  },
  { title: 'TagDeliveryStreamInput' },
)

export const UntagDeliveryStreamOutputSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const UntagDeliveryStreamInputSchema = t.Object(
  {
    DeliveryStreamName: t.Intersect([DeliveryStreamNameSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagDeliveryStreamInput' },
)

export const UpdateDestinationOutputSchema = t.Object({})

export const S3DestinationUpdateSchema = t.Object(
  {
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
    BucketARN: t.Optional(t.Intersect([BucketARNSchema, t.Unknown()])),
    Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    ErrorOutputPrefix: t.Optional(t.Intersect([ErrorOutputPrefixSchema, t.Unknown()])),
    BufferingHints: t.Optional(t.Intersect([BufferingHintsSchema, t.Unknown()])),
    CompressionFormat: t.Optional(t.Intersect([CompressionFormatSchema, t.Unknown()])),
    EncryptionConfiguration: t.Optional(t.Intersect([EncryptionConfigurationSchema, t.Unknown()])),
    CloudWatchLoggingOptions: t.Optional(
      t.Intersect([CloudWatchLoggingOptionsSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes an update for a destination in Amazon S3.' },
)

export const ExtendedS3DestinationUpdateSchema = t.Object(
  {
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
    BucketARN: t.Optional(t.Intersect([BucketARNSchema, t.Unknown()])),
    Prefix: t.Optional(t.Intersect([PrefixSchema, t.Unknown()])),
    ErrorOutputPrefix: t.Optional(t.Intersect([ErrorOutputPrefixSchema, t.Unknown()])),
    BufferingHints: t.Optional(t.Intersect([BufferingHintsSchema, t.Unknown()])),
    CompressionFormat: t.Optional(t.Intersect([CompressionFormatSchema, t.Unknown()])),
    EncryptionConfiguration: t.Optional(t.Intersect([EncryptionConfigurationSchema, t.Unknown()])),
    CloudWatchLoggingOptions: t.Optional(
      t.Intersect([CloudWatchLoggingOptionsSchema, t.Unknown()]),
    ),
    ProcessingConfiguration: t.Optional(t.Intersect([ProcessingConfigurationSchema, t.Unknown()])),
    S3BackupMode: t.Optional(t.Intersect([S3BackupModeSchema, t.Unknown()])),
    S3BackupUpdate: t.Optional(t.Intersect([S3DestinationUpdateSchema, t.Unknown()])),
    DataFormatConversionConfiguration: t.Optional(
      t.Intersect([DataFormatConversionConfigurationSchema, t.Unknown()]),
    ),
    DynamicPartitioningConfiguration: t.Optional(
      t.Intersect([DynamicPartitioningConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes an update for a destination in Amazon S3.' },
)

export const RedshiftDestinationUpdateSchema = t.Object(
  {
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
    ClusterJDBCURL: t.Optional(t.Intersect([ClusterJDBCURLSchema, t.Unknown()])),
    CopyCommand: t.Optional(t.Intersect([CopyCommandSchema, t.Unknown()])),
    Username: t.Optional(t.Intersect([UsernameSchema, t.Unknown()])),
    Password: t.Optional(t.Intersect([PasswordSchema, t.Unknown()])),
    RetryOptions: t.Optional(t.Intersect([RedshiftRetryOptionsSchema, t.Unknown()])),
    S3Update: t.Optional(t.Intersect([S3DestinationUpdateSchema, t.Unknown()])),
    ProcessingConfiguration: t.Optional(t.Intersect([ProcessingConfigurationSchema, t.Unknown()])),
    S3BackupMode: t.Optional(t.Intersect([RedshiftS3BackupModeSchema, t.Unknown()])),
    S3BackupUpdate: t.Optional(t.Intersect([S3DestinationUpdateSchema, t.Unknown()])),
    CloudWatchLoggingOptions: t.Optional(
      t.Intersect([CloudWatchLoggingOptionsSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes an update for a destination in Amazon Redshift.' },
)

export const ElasticsearchDestinationUpdateSchema = t.Object(
  {
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
    DomainARN: t.Optional(t.Intersect([ElasticsearchDomainARNSchema, t.Unknown()])),
    ClusterEndpoint: t.Optional(t.Intersect([ElasticsearchClusterEndpointSchema, t.Unknown()])),
    IndexName: t.Optional(t.Intersect([ElasticsearchIndexNameSchema, t.Unknown()])),
    TypeName: t.Optional(t.Intersect([ElasticsearchTypeNameSchema, t.Unknown()])),
    IndexRotationPeriod: t.Optional(
      t.Intersect([ElasticsearchIndexRotationPeriodSchema, t.Unknown()]),
    ),
    BufferingHints: t.Optional(t.Intersect([ElasticsearchBufferingHintsSchema, t.Unknown()])),
    RetryOptions: t.Optional(t.Intersect([ElasticsearchRetryOptionsSchema, t.Unknown()])),
    S3Update: t.Optional(t.Intersect([S3DestinationUpdateSchema, t.Unknown()])),
    ProcessingConfiguration: t.Optional(t.Intersect([ProcessingConfigurationSchema, t.Unknown()])),
    CloudWatchLoggingOptions: t.Optional(
      t.Intersect([CloudWatchLoggingOptionsSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes an update for a destination in Amazon ES.' },
)

export const AmazonopensearchserviceDestinationUpdateSchema = t.Object(
  {
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
    DomainARN: t.Optional(t.Intersect([AmazonopensearchserviceDomainARNSchema, t.Unknown()])),
    ClusterEndpoint: t.Optional(
      t.Intersect([AmazonopensearchserviceClusterEndpointSchema, t.Unknown()]),
    ),
    IndexName: t.Optional(t.Intersect([AmazonopensearchserviceIndexNameSchema, t.Unknown()])),
    TypeName: t.Optional(t.Intersect([AmazonopensearchserviceTypeNameSchema, t.Unknown()])),
    IndexRotationPeriod: t.Optional(
      t.Intersect([AmazonopensearchserviceIndexRotationPeriodSchema, t.Unknown()]),
    ),
    BufferingHints: t.Optional(
      t.Intersect([AmazonopensearchserviceBufferingHintsSchema, t.Unknown()]),
    ),
    RetryOptions: t.Optional(t.Intersect([AmazonopensearchserviceRetryOptionsSchema, t.Unknown()])),
    S3Update: t.Optional(S3DestinationUpdateSchema),
    ProcessingConfiguration: t.Optional(ProcessingConfigurationSchema),
    CloudWatchLoggingOptions: t.Optional(CloudWatchLoggingOptionsSchema),
  },
  { description: 'Describes an update for a destination in Amazon OpenSearch Service.' },
)

export const SplunkDestinationUpdateSchema = t.Object(
  {
    HECEndpoint: t.Optional(t.Intersect([HECEndpointSchema, t.Unknown()])),
    HECEndpointType: t.Optional(t.Intersect([HECEndpointTypeSchema, t.Unknown()])),
    HECToken: t.Optional(t.Intersect([HECTokenSchema, t.Unknown()])),
    HECAcknowledgmentTimeoutInSeconds: t.Optional(
      t.Intersect([HECAcknowledgmentTimeoutInSecondsSchema, t.Unknown()]),
    ),
    RetryOptions: t.Optional(t.Intersect([SplunkRetryOptionsSchema, t.Unknown()])),
    S3BackupMode: t.Optional(t.Intersect([SplunkS3BackupModeSchema, t.Unknown()])),
    S3Update: t.Optional(t.Intersect([S3DestinationUpdateSchema, t.Unknown()])),
    ProcessingConfiguration: t.Optional(t.Intersect([ProcessingConfigurationSchema, t.Unknown()])),
    CloudWatchLoggingOptions: t.Optional(
      t.Intersect([CloudWatchLoggingOptionsSchema, t.Unknown()]),
    ),
  },
  { description: 'Describes an update for a destination in Splunk.' },
)

export const HttpEndpointDestinationUpdateSchema = t.Object(
  {
    EndpointConfiguration: t.Optional(t.Intersect([HttpEndpointConfigurationSchema, t.Unknown()])),
    BufferingHints: t.Optional(t.Intersect([HttpEndpointBufferingHintsSchema, t.Unknown()])),
    CloudWatchLoggingOptions: t.Optional(CloudWatchLoggingOptionsSchema),
    RequestConfiguration: t.Optional(
      t.Intersect([HttpEndpointRequestConfigurationSchema, t.Unknown()]),
    ),
    ProcessingConfiguration: t.Optional(ProcessingConfigurationSchema),
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
    RetryOptions: t.Optional(t.Intersect([HttpEndpointRetryOptionsSchema, t.Unknown()])),
    S3BackupMode: t.Optional(t.Intersect([HttpEndpointS3BackupModeSchema, t.Unknown()])),
    S3Update: t.Optional(S3DestinationUpdateSchema),
  },
  { description: 'Updates the specified HTTP endpoint destination.' },
)

export const AmazonOpenSearchServerlessDestinationUpdateSchema = t.Object(
  {
    RoleARN: t.Optional(t.Intersect([RoleARNSchema, t.Unknown()])),
    CollectionEndpoint: t.Optional(
      t.Intersect([AmazonOpenSearchServerlessCollectionEndpointSchema, t.Unknown()]),
    ),
    IndexName: t.Optional(t.Intersect([AmazonOpenSearchServerlessIndexNameSchema, t.Unknown()])),
    BufferingHints: t.Optional(
      t.Intersect([AmazonOpenSearchServerlessBufferingHintsSchema, t.Unknown()]),
    ),
    RetryOptions: t.Optional(
      t.Intersect([AmazonOpenSearchServerlessRetryOptionsSchema, t.Unknown()]),
    ),
    S3Update: t.Optional(S3DestinationUpdateSchema),
    ProcessingConfiguration: t.Optional(ProcessingConfigurationSchema),
    CloudWatchLoggingOptions: t.Optional(CloudWatchLoggingOptionsSchema),
  },
  {
    description:
      'Describes an update for a destination in the Serverless offering for Amazon OpenSearch Service.',
  },
)

export const UpdateDestinationInputSchema = t.Object(
  {
    DeliveryStreamName: t.Intersect([DeliveryStreamNameSchema, t.Unknown()]),
    CurrentDeliveryStreamVersionId: t.Intersect([DeliveryStreamVersionIdSchema, t.Unknown()]),
    DestinationId: t.Intersect([DestinationIdSchema, t.Unknown()]),
    S3DestinationUpdate: t.Optional(t.Intersect([S3DestinationUpdateSchema, t.Unknown()])),
    ExtendedS3DestinationUpdate: t.Optional(
      t.Intersect([ExtendedS3DestinationUpdateSchema, t.Unknown()]),
    ),
    RedshiftDestinationUpdate: t.Optional(
      t.Intersect([RedshiftDestinationUpdateSchema, t.Unknown()]),
    ),
    ElasticsearchDestinationUpdate: t.Optional(
      t.Intersect([ElasticsearchDestinationUpdateSchema, t.Unknown()]),
    ),
    AmazonopensearchserviceDestinationUpdate: t.Optional(
      t.Intersect([AmazonopensearchserviceDestinationUpdateSchema, t.Unknown()]),
    ),
    SplunkDestinationUpdate: t.Optional(t.Intersect([SplunkDestinationUpdateSchema, t.Unknown()])),
    HttpEndpointDestinationUpdate: t.Optional(
      t.Intersect([HttpEndpointDestinationUpdateSchema, t.Unknown()]),
    ),
    AmazonOpenSearchServerlessDestinationUpdate: t.Optional(
      t.Intersect([AmazonOpenSearchServerlessDestinationUpdateSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateDestinationInput' },
)

export const ConcurrentModificationExceptionSchema = t.Unknown()
