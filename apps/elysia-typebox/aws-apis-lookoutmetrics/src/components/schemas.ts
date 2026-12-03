import { t } from 'elysia'

export const ActivateAnomalyDetectorResponseSchema = t.Object({})

export const ValidationExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const TooManyRequestsExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const BackTestAnomalyDetectorResponseSchema = t.Object({})

export const ArnSchema = t.String({ pattern: 'arn:([a-z\\d-]+):.*:.*:.*:.+', maxLength: 256 })

export const CreateAlertResponseSchema = t.Object({
  AlertArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const SnsFormatSchema = t.UnionEnum(['LONG_TEXT', 'SHORT_TEXT', 'JSON'], {
  default: undefined,
})

export const SNSConfigurationSchema = t.Object(
  {
    RoleArn: t.Intersect([ArnSchema, t.Unknown()]),
    SnsTopicArn: t.Intersect([ArnSchema, t.Unknown()]),
    SnsFormat: t.Optional(t.Intersect([SnsFormatSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the SNS topic to which you want to send your alerts and the IAM role that has access to that topic.',
  },
)

export const LambdaConfigurationSchema = t.Object(
  {
    RoleArn: t.Intersect([ArnSchema, t.Unknown()]),
    LambdaArn: t.Intersect([ArnSchema, t.Unknown()]),
  },
  { description: 'Contains information about a Lambda configuration.' },
)

export const TagValueSchema = t.String({ maxLength: 256 })

export const MetricNameSchema = t.String({
  pattern: '^[a-zA-Z0-9][a-zA-Z0-9\\-_]*',
  maxLength: 256,
})

export const MetricNameListSchema = t.Array(MetricNameSchema, { minItems: 1, maxItems: 5 })

export const ColumnNameSchema = t.String({
  pattern: '^[a-zA-Z0-9][a-zA-Z0-9\\-_]*',
  minLength: 1,
  maxLength: 63,
})

export const DimensionValueSchema = t.String()

export const DimensionValueListSchema = t.Array(DimensionValueSchema, { minItems: 1, maxItems: 10 })

export const DimensionFilterSchema = t.Object(
  {
    DimensionName: t.Optional(t.Intersect([ColumnNameSchema, t.Unknown()])),
    DimensionValueList: t.Optional(t.Intersect([DimensionValueListSchema, t.Unknown()])),
  },
  { description: 'The dimension filter, containing DimensionName and DimensionValueList.' },
)

export const DimensionFilterListSchema = t.Array(DimensionFilterSchema, {
  minItems: 1,
  maxItems: 5,
})

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const CreateAnomalyDetectorResponseSchema = t.Object({
  AnomalyDetectorArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const FrequencySchema = t.UnionEnum(['P1D', 'PT1H', 'PT10M', 'PT5M'], { default: undefined })

export const CreateMetricSetResponseSchema = t.Object({
  MetricSetArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const AggregationFunctionSchema = t.UnionEnum(['AVG', 'SUM'], { default: undefined })

export const NamespaceSchema = t.String({ pattern: '[^:].*', minLength: 1, maxLength: 255 })

export const MetricSchema = t.Object(
  {
    MetricName: t.Intersect([ColumnNameSchema, t.Unknown()]),
    AggregationFunction: t.Intersect([AggregationFunctionSchema, t.Unknown()]),
    Namespace: t.Optional(t.Intersect([NamespaceSchema, t.Unknown()])),
  },
  {
    description:
      'A calculation made by contrasting a measure and a dimension from your source data.',
  },
)

export const DateTimeFormatSchema = t.String({ pattern: '.*\\S.*', maxLength: 63 })

export const TemplatedPathSchema = t.String({
  pattern: '^s3://[a-zA-Z0-9_\\-\\/ {}=]+$',
  maxLength: 1024,
})

export const TemplatedPathListSchema = t.Array(TemplatedPathSchema, { minItems: 1, maxItems: 1 })

export const HistoricalDataPathSchema = t.String({ pattern: '^s3://[a-z0-9].+$', maxLength: 1024 })

export const HistoricalDataPathListSchema = t.Array(HistoricalDataPathSchema, {
  minItems: 1,
  maxItems: 1,
})

export const CSVFileCompressionSchema = t.UnionEnum(['NONE', 'GZIP'], { default: undefined })

export const CharsetSchema = t.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9\\-_]*', maxLength: 63 })

export const BooleanSchema = t.Boolean()

export const DelimiterSchema = t.String({ pattern: '[^\\r\\n]', maxLength: 1 })

export const HeaderListSchema = t.Array(ColumnNameSchema)

export const QuoteSymbolSchema = t.String({ pattern: '[^\\r\\n]|^$', maxLength: 1 })

export const CsvFormatDescriptorSchema = t.Object(
  {
    FileCompression: t.Optional(t.Intersect([CSVFileCompressionSchema, t.Unknown()])),
    Charset: t.Optional(t.Intersect([CharsetSchema, t.Unknown()])),
    ContainsHeader: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Delimiter: t.Optional(t.Intersect([DelimiterSchema, t.Unknown()])),
    HeaderList: t.Optional(t.Intersect([HeaderListSchema, t.Unknown()])),
    QuoteSymbol: t.Optional(t.Intersect([QuoteSymbolSchema, t.Unknown()])),
  },
  { description: 'Contains information about how a source CSV data file should be analyzed.' },
)

export const JsonFileCompressionSchema = t.UnionEnum(['NONE', 'GZIP'], { default: undefined })

export const JsonFormatDescriptorSchema = t.Object(
  {
    FileCompression: t.Optional(t.Intersect([JsonFileCompressionSchema, t.Unknown()])),
    Charset: t.Optional(t.Intersect([CharsetSchema, t.Unknown()])),
  },
  { description: 'Contains information about how a source JSON data file should be analyzed.' },
)

export const FileFormatDescriptorSchema = t.Object(
  {
    CsvFormatDescriptor: t.Optional(t.Intersect([CsvFormatDescriptorSchema, t.Unknown()])),
    JsonFormatDescriptor: t.Optional(t.Intersect([JsonFormatDescriptorSchema, t.Unknown()])),
  },
  { description: "Contains information about a source file's formatting." },
)

export const S3SourceConfigSchema = t.Object(
  {
    RoleArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    TemplatedPathList: t.Optional(t.Intersect([TemplatedPathListSchema, t.Unknown()])),
    HistoricalDataPathList: t.Optional(t.Intersect([HistoricalDataPathListSchema, t.Unknown()])),
    FileFormatDescriptor: t.Optional(t.Intersect([FileFormatDescriptorSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the configuration of the S3 bucket that contains source files.',
  },
)

export const FlowNameSchema = t.String({ pattern: '[a-zA-Z0-9][\\w!@#.-]+', maxLength: 256 })

export const AppFlowConfigSchema = t.Object(
  {
    RoleArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    FlowName: t.Optional(t.Intersect([FlowNameSchema, t.Unknown()])),
  },
  { description: 'Details about an Amazon AppFlow flow datasource.' },
)

export const BackTestConfigurationSchema = t.Object(
  { RunBackTestMode: t.Intersect([BooleanSchema, t.Unknown()]) },
  { description: 'Settings for backtest mode.' },
)

export const CloudWatchConfigSchema = t.Object(
  {
    RoleArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    BackTestConfiguration: t.Optional(t.Intersect([BackTestConfigurationSchema, t.Unknown()])),
  },
  { description: 'Details about an Amazon CloudWatch datasource.' },
)

export const RDSDatabaseIdentifierSchema = t.String({
  pattern: '^[a-zA-Z](?!.*--)(?!.*-$)[0-9a-zA-Z\\-]*$',
  minLength: 1,
  maxLength: 63,
})

export const DatabaseHostSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 253 })

export const DatabasePortSchema = t.Integer({ minimum: 1, maximum: 65535 })

export const PoirotSecretManagerArnSchema = t.String({
  pattern: 'arn:([a-z\\d-]+):.*:.*:secret:AmazonLookoutMetrics-.+',
  maxLength: 256,
})

export const RDSDatabaseNameSchema = t.String({
  pattern: '[a-zA-Z0-9_.]+',
  minLength: 1,
  maxLength: 64,
})

export const TableNameSchema = t.String({
  pattern: '^[a-zA-Z][a-zA-Z0-9_.]*$',
  minLength: 1,
  maxLength: 100,
})

export const SubnetIdSchema = t.String({ pattern: '[\\-0-9a-zA-Z]+', maxLength: 255 })

export const SubnetIdListSchema = t.Array(SubnetIdSchema)

export const SecurityGroupIdSchema = t.String({
  pattern: '[-0-9a-zA-Z]+',
  minLength: 1,
  maxLength: 255,
})

export const SecurityGroupIdListSchema = t.Array(SecurityGroupIdSchema)

export const VpcConfigurationSchema = t.Object(
  {
    SubnetIdList: t.Intersect([SubnetIdListSchema, t.Unknown()]),
    SecurityGroupIdList: t.Intersect([SecurityGroupIdListSchema, t.Unknown()]),
  },
  {
    description: 'Contains configuration information about the Amazon Virtual Private Cloud (VPC).',
  },
)

export const RDSSourceConfigSchema = t.Object(
  {
    DBInstanceIdentifier: t.Optional(t.Intersect([RDSDatabaseIdentifierSchema, t.Unknown()])),
    DatabaseHost: t.Optional(t.Intersect([DatabaseHostSchema, t.Unknown()])),
    DatabasePort: t.Optional(t.Intersect([DatabasePortSchema, t.Unknown()])),
    SecretManagerArn: t.Optional(t.Intersect([PoirotSecretManagerArnSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([RDSDatabaseNameSchema, t.Unknown()])),
    TableName: t.Optional(t.Intersect([TableNameSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    VpcConfiguration: t.Optional(t.Intersect([VpcConfigurationSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the Amazon Relational Database Service (RDS) configuration.',
  },
)

export const RedshiftClusterIdentifierSchema = t.String({
  pattern: '^[a-z](?!.*--)(?!.*-$)[0-9a-z\\-]*$',
  minLength: 1,
  maxLength: 63,
})

export const RedshiftDatabaseNameSchema = t.String({
  pattern: '[a-zA-Z0-9_.]+',
  minLength: 1,
  maxLength: 100,
})

export const RedshiftSourceConfigSchema = t.Object(
  {
    ClusterIdentifier: t.Optional(t.Intersect([RedshiftClusterIdentifierSchema, t.Unknown()])),
    DatabaseHost: t.Optional(t.Intersect([DatabaseHostSchema, t.Unknown()])),
    DatabasePort: t.Optional(t.Intersect([DatabasePortSchema, t.Unknown()])),
    SecretManagerArn: t.Optional(t.Intersect([PoirotSecretManagerArnSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([RedshiftDatabaseNameSchema, t.Unknown()])),
    TableName: t.Optional(t.Intersect([TableNameSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    VpcConfiguration: t.Optional(t.Intersect([VpcConfigurationSchema, t.Unknown()])),
  },
  { description: 'Provides information about the Amazon Redshift database configuration.' },
)

export const AthenaDatabaseNameSchema = t.String({
  pattern: '[a-zA-Z0-9_]+',
  minLength: 1,
  maxLength: 255,
})

export const AthenaDataCatalogSchema = t.String({ minLength: 1, maxLength: 256 })

export const AthenaTableNameSchema = t.String({
  pattern: '[a-zA-Z0-9_]+',
  minLength: 1,
  maxLength: 128,
})

export const AthenaWorkGroupNameSchema = t.String({
  pattern: '[a-zA-Z0-9._-]{1,128}',
  minLength: 1,
  maxLength: 128,
})

export const AthenaS3ResultsPathSchema = t.String({ pattern: '^s3://[a-z0-9].+$', maxLength: 1024 })

export const AthenaSourceConfigSchema = t.Object(
  {
    RoleArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([AthenaDatabaseNameSchema, t.Unknown()])),
    DataCatalog: t.Optional(t.Intersect([AthenaDataCatalogSchema, t.Unknown()])),
    TableName: t.Optional(t.Intersect([AthenaTableNameSchema, t.Unknown()])),
    WorkGroupName: t.Optional(t.Intersect([AthenaWorkGroupNameSchema, t.Unknown()])),
    S3ResultsPath: t.Optional(t.Intersect([AthenaS3ResultsPathSchema, t.Unknown()])),
    BackTestConfiguration: t.Optional(t.Intersect([BackTestConfigurationSchema, t.Unknown()])),
  },
  { description: 'Details about an Amazon Athena datasource.' },
)

export const FilterOperationSchema = t.Literal('EQUALS')

export const FilterSchema = t.Object(
  {
    DimensionValue: t.Optional(t.Intersect([DimensionValueSchema, t.Unknown()])),
    FilterOperation: t.Optional(t.Intersect([FilterOperationSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a filter for choosing a subset of dimension values. Each filter consists of the dimension that you want to include and the condition statement. The condition statement is specified in the <code>FilterOperation</code> object.',
  },
)

export const FilterListSchema = t.Array(FilterSchema, { minItems: 1 })

export const MetricSetDimensionFilterSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ColumnNameSchema, t.Unknown()])),
    FilterList: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a list of filters for choosing a subset of dimension values. Each filter consists of the dimension and one of its values that you want to include. When multiple dimensions or values are specified, the dimensions are joined with an AND operation and the values are joined with an OR operation. ',
  },
)

export const DeactivateAnomalyDetectorResponseSchema = t.Object({})

export const DeleteAlertResponseSchema = t.Object({})

export const DeleteAnomalyDetectorResponseSchema = t.Object({})

export const ActionSchema = t.Object(
  {
    SNSConfiguration: t.Optional(t.Intersect([SNSConfigurationSchema, t.Unknown()])),
    LambdaConfiguration: t.Optional(t.Intersect([LambdaConfigurationSchema, t.Unknown()])),
  },
  {
    description:
      'A configuration that specifies the action to perform when anomalies are detected.',
  },
)

export const AlertDescriptionSchema = t.String({ pattern: '.*\\S.*', maxLength: 256 })

export const AlertNameSchema = t.String({
  pattern: '^[a-zA-Z0-9][a-zA-Z0-9\\-_]*',
  minLength: 1,
  maxLength: 63,
})

export const SensitivityThresholdSchema = t.Integer({ minimum: 0, maximum: 100 })

export const AlertTypeSchema = t.UnionEnum(['SNS', 'LAMBDA'], { default: undefined })

export const AlertStatusSchema = t.UnionEnum(['ACTIVE', 'INACTIVE'], { default: undefined })

export const TimestampSchema = t.Date()

export const AlertFiltersSchema = t.Object(
  {
    MetricList: t.Optional(t.Intersect([MetricNameListSchema, t.Unknown()])),
    DimensionFilterList: t.Optional(t.Intersect([DimensionFilterListSchema, t.Unknown()])),
  },
  { description: 'The configuration of the alert filters.' },
)

export const AlertSchema = t.Object(
  {
    Action: t.Optional(t.Intersect([ActionSchema, t.Unknown()])),
    AlertDescription: t.Optional(t.Intersect([AlertDescriptionSchema, t.Unknown()])),
    AlertArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    AnomalyDetectorArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    AlertName: t.Optional(t.Intersect([AlertNameSchema, t.Unknown()])),
    AlertSensitivityThreshold: t.Optional(t.Intersect([SensitivityThresholdSchema, t.Unknown()])),
    AlertType: t.Optional(t.Intersect([AlertTypeSchema, t.Unknown()])),
    AlertStatus: t.Optional(t.Intersect([AlertStatusSchema, t.Unknown()])),
    LastModificationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    AlertFilters: t.Optional(t.Intersect([AlertFiltersSchema, t.Unknown()])),
  },
  { description: 'A configuration for Amazon SNS-integrated notifications.' },
)

export const DescribeAlertResponseSchema = t.Object({
  Alert: t.Optional(t.Intersect([AlertSchema, t.Unknown()])),
})

export const TimestampStringSchema = t.String({
  pattern:
    '^([12]\\d{3})-(1[0-2]|0[1-9])-(0[1-9]|[12]\\d|3[01])T([01]\\d|2[0-3]):([0-5]\\d):([0-5]\\d)(Z|(\\+|\\-)(0\\d|1[0-2]):([0-5]\\d)(\\[[[:alnum:]\\/\\_]+\\])?)$',
  maxLength: 60,
})

export const AnomalyDetectionTaskStatusSchema = t.UnionEnum(
  ['PENDING', 'IN_PROGRESS', 'COMPLETED', 'FAILED', 'FAILED_TO_SCHEDULE'],
  { default: undefined },
)

export const AnomalyDetectionTaskStatusMessageSchema = t.String({
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 256,
})

export const ExecutionStatusSchema = t.Object(
  {
    Timestamp: t.Optional(t.Intersect([TimestampStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([AnomalyDetectionTaskStatusSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([AnomalyDetectionTaskStatusMessageSchema, t.Unknown()])),
  },
  { description: 'The status of an anomaly detector run.' },
)

export const ExecutionListSchema = t.Array(ExecutionStatusSchema)

export const NextTokenSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 3000 })

export const DescribeAnomalyDetectionExecutionsResponseSchema = t.Object({
  ExecutionList: t.Optional(t.Intersect([ExecutionListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AnomalyDetectorNameSchema = t.String({
  pattern: '^[a-zA-Z0-9][a-zA-Z0-9\\-_]*',
  minLength: 1,
  maxLength: 63,
})

export const AnomalyDetectorDescriptionSchema = t.String({
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 256,
})

export const AnomalyDetectorConfigSummarySchema = t.Object(
  { AnomalyDetectorFrequency: t.Optional(t.Intersect([FrequencySchema, t.Unknown()])) },
  { description: "Contains information about a detector's configuration." },
)

export const AnomalyDetectorStatusSchema = t.UnionEnum(
  [
    'ACTIVE',
    'ACTIVATING',
    'DELETING',
    'FAILED',
    'INACTIVE',
    'LEARNING',
    'BACK_TEST_ACTIVATING',
    'BACK_TEST_ACTIVE',
    'BACK_TEST_COMPLETE',
    'DEACTIVATED',
    'DEACTIVATING',
  ],
  { default: undefined },
)

export const ErrorMessageSchema = t.String({ maxLength: 256 })

export const KmsKeyArnSchema = t.String({
  pattern:
    'arn:aws.*:kms:.*:[0-9]{12}:key/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}',
  minLength: 20,
  maxLength: 2048,
})

export const AnomalyDetectorFailureTypeSchema = t.UnionEnum(
  [
    'ACTIVATION_FAILURE',
    'BACK_TEST_ACTIVATION_FAILURE',
    'DELETION_FAILURE',
    'DEACTIVATION_FAILURE',
  ],
  { default: undefined },
)

export const DescribeAnomalyDetectorResponseSchema = t.Object({
  AnomalyDetectorArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  AnomalyDetectorName: t.Optional(t.Intersect([AnomalyDetectorNameSchema, t.Unknown()])),
  AnomalyDetectorDescription: t.Optional(
    t.Intersect([AnomalyDetectorDescriptionSchema, t.Unknown()]),
  ),
  AnomalyDetectorConfig: t.Optional(t.Intersect([AnomalyDetectorConfigSummarySchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModificationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([AnomalyDetectorStatusSchema, t.Unknown()])),
  FailureReason: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  KmsKeyArn: t.Optional(t.Intersect([KmsKeyArnSchema, t.Unknown()])),
  FailureType: t.Optional(t.Intersect([AnomalyDetectorFailureTypeSchema, t.Unknown()])),
})

export const MetricSetNameSchema = t.String({
  pattern: '^[a-zA-Z0-9][a-zA-Z0-9\\-_]*',
  minLength: 1,
  maxLength: 63,
})

export const MetricSetDescriptionSchema = t.String({
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 256,
})

export const OffsetSchema = t.Integer({ minimum: 0, maximum: 432000 })

export const MetricListSchema = t.Array(MetricSchema, { minItems: 1 })

export const TimestampColumnSchema = t.Object(
  {
    ColumnName: t.Optional(t.Intersect([ColumnNameSchema, t.Unknown()])),
    ColumnFormat: t.Optional(t.Intersect([DateTimeFormatSchema, t.Unknown()])),
  },
  {
    description: 'Contains information about the column used to track time in a source data file.',
  },
)

export const DimensionListSchema = t.Array(ColumnNameSchema, { minItems: 1 })

export const TimezoneSchema = t.String({ pattern: '.*\\S.*', maxLength: 60 })

export const MetricSourceSchema = t.Object(
  {
    S3SourceConfig: t.Optional(S3SourceConfigSchema),
    AppFlowConfig: t.Optional(t.Intersect([AppFlowConfigSchema, t.Unknown()])),
    CloudWatchConfig: t.Optional(t.Intersect([CloudWatchConfigSchema, t.Unknown()])),
    RDSSourceConfig: t.Optional(t.Intersect([RDSSourceConfigSchema, t.Unknown()])),
    RedshiftSourceConfig: t.Optional(t.Intersect([RedshiftSourceConfigSchema, t.Unknown()])),
    AthenaSourceConfig: t.Optional(t.Intersect([AthenaSourceConfigSchema, t.Unknown()])),
  },
  { description: 'Contains information about source data used to generate metrics.' },
)

export const MetricSetDimensionFilterListSchema = t.Array(MetricSetDimensionFilterSchema)

export const DescribeMetricSetResponseSchema = t.Object({
  MetricSetArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  AnomalyDetectorArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  MetricSetName: t.Optional(t.Intersect([MetricSetNameSchema, t.Unknown()])),
  MetricSetDescription: t.Optional(t.Intersect([MetricSetDescriptionSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModificationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  Offset: t.Optional(t.Intersect([OffsetSchema, t.Unknown()])),
  MetricList: t.Optional(t.Intersect([MetricListSchema, t.Unknown()])),
  TimestampColumn: t.Optional(t.Intersect([TimestampColumnSchema, t.Unknown()])),
  DimensionList: t.Optional(t.Intersect([DimensionListSchema, t.Unknown()])),
  MetricSetFrequency: t.Optional(t.Intersect([FrequencySchema, t.Unknown()])),
  Timezone: t.Optional(t.Intersect([TimezoneSchema, t.Unknown()])),
  MetricSource: t.Optional(t.Intersect([MetricSourceSchema, t.Unknown()])),
  DimensionFilterList: t.Optional(t.Intersect([MetricSetDimensionFilterListSchema, t.Unknown()])),
})

export const StringAttributeValueSchema = t.String()

export const NumberAttributeValueSchema = t.String()

export const BinaryAttributeValueSchema = t.String()

export const StringListAttributeValueSchema = t.Array(StringAttributeValueSchema)

export const NumberListAttributeValueSchema = t.Array(NumberAttributeValueSchema)

export const BinaryListAttributeValueSchema = t.Array(BinaryAttributeValueSchema)

export const AttributeValueSchema = t.Object(
  {
    S: t.Optional(t.Intersect([StringAttributeValueSchema, t.Unknown()])),
    N: t.Optional(t.Intersect([NumberAttributeValueSchema, t.Unknown()])),
    B: t.Optional(t.Intersect([BinaryAttributeValueSchema, t.Unknown()])),
    SS: t.Optional(t.Intersect([StringListAttributeValueSchema, t.Unknown()])),
    NS: t.Optional(t.Intersect([NumberListAttributeValueSchema, t.Unknown()])),
    BS: t.Optional(t.Intersect([BinaryListAttributeValueSchema, t.Unknown()])),
  },
  { description: 'An attribute value.' },
)

export const ConfidenceSchema = t.UnionEnum(['HIGH', 'LOW', 'NONE'], { default: undefined })

export const MessageSchema = t.String()

export const DetectedFieldSchema = t.Object(
  {
    Value: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
    Confidence: t.Optional(t.Intersect([ConfidenceSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
  },
  { description: 'An inferred field.' },
)

export const DetectedCsvFormatDescriptorSchema = t.Object(
  {
    FileCompression: t.Optional(t.Intersect([DetectedFieldSchema, t.Unknown()])),
    Charset: t.Optional(t.Intersect([DetectedFieldSchema, t.Unknown()])),
    ContainsHeader: t.Optional(t.Intersect([DetectedFieldSchema, t.Unknown()])),
    Delimiter: t.Optional(t.Intersect([DetectedFieldSchema, t.Unknown()])),
    HeaderList: t.Optional(t.Intersect([DetectedFieldSchema, t.Unknown()])),
    QuoteSymbol: t.Optional(t.Intersect([DetectedFieldSchema, t.Unknown()])),
  },
  { description: 'Properties of an inferred CSV format.' },
)

export const DetectedJsonFormatDescriptorSchema = t.Object(
  {
    FileCompression: t.Optional(t.Intersect([DetectedFieldSchema, t.Unknown()])),
    Charset: t.Optional(t.Intersect([DetectedFieldSchema, t.Unknown()])),
  },
  { description: 'A detected JSON format descriptor.' },
)

export const DetectedFileFormatDescriptorSchema = t.Object(
  {
    CsvFormatDescriptor: t.Optional(t.Intersect([DetectedCsvFormatDescriptorSchema, t.Unknown()])),
    JsonFormatDescriptor: t.Optional(
      t.Intersect([DetectedJsonFormatDescriptorSchema, t.Unknown()]),
    ),
  },
  { description: 'Properties of an inferred data format.' },
)

export const DetectedS3SourceConfigSchema = t.Object(
  {
    FileFormatDescriptor: t.Optional(
      t.Intersect([DetectedFileFormatDescriptorSchema, t.Unknown()]),
    ),
  },
  { description: 'An inferred source configuration.' },
)

export const DetectedMetricSourceSchema = t.Object(
  { S3SourceConfig: t.Optional(t.Intersect([DetectedS3SourceConfigSchema, t.Unknown()])) },
  { description: 'An inferred data source.' },
)

export const DetectedMetricSetConfigSchema = t.Object(
  {
    Offset: t.Optional(t.Intersect([DetectedFieldSchema, t.Unknown()])),
    MetricSetFrequency: t.Optional(t.Intersect([DetectedFieldSchema, t.Unknown()])),
    MetricSource: t.Optional(t.Intersect([DetectedMetricSourceSchema, t.Unknown()])),
  },
  { description: 'An inferred dataset configuration.' },
)

export const DetectMetricSetConfigResponseSchema = t.Object({
  DetectedMetricSetConfig: t.Optional(t.Intersect([DetectedMetricSetConfigSchema, t.Unknown()])),
})

export const AutoDetectionS3SourceConfigSchema = t.Object(
  {
    TemplatedPathList: t.Optional(t.Intersect([TemplatedPathListSchema, t.Unknown()])),
    HistoricalDataPathList: t.Optional(t.Intersect([HistoricalDataPathListSchema, t.Unknown()])),
  },
  { description: 'An auto detection source config.' },
)

export const UUIDSchema = t.String({
  pattern: '[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}',
  maxLength: 63,
})

export const ScoreSchema = t.Number({ format: 'double', minimum: 0, maximum: 100 })

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const DimensionValueContributionSchema = t.Object(
  {
    DimensionValue: t.Optional(t.Intersect([DimensionValueSchema, t.Unknown()])),
    ContributionScore: t.Optional(t.Intersect([ScoreSchema, t.Unknown()])),
  },
  { description: 'The severity of a value of a dimension that contributed to an anomaly.' },
)

export const DimensionValueContributionListSchema = t.Array(DimensionValueContributionSchema)

export const DimensionContributionSchema = t.Object(
  {
    DimensionName: t.Optional(t.Intersect([ColumnNameSchema, t.Unknown()])),
    DimensionValueContributionList: t.Optional(
      t.Intersect([DimensionValueContributionListSchema, t.Unknown()]),
    ),
  },
  { description: 'Details about a dimension that contributed to an anomaly.' },
)

export const DimensionContributionListSchema = t.Array(DimensionContributionSchema)

export const ContributionMatrixSchema = t.Object(
  {
    DimensionContributionList: t.Optional(
      t.Intersect([DimensionContributionListSchema, t.Unknown()]),
    ),
  },
  { description: 'Details about dimensions that contributed to an anomaly.' },
)

export const MetricLevelImpactSchema = t.Object(
  {
    MetricName: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
    NumTimeSeries: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ContributionMatrix: t.Optional(t.Intersect([ContributionMatrixSchema, t.Unknown()])),
  },
  { description: 'Details about a measure affected by an anomaly.' },
)

export const MetricLevelImpactListSchema = t.Array(MetricLevelImpactSchema)

export const AnomalyGroupSchema = t.Object(
  {
    StartTime: t.Optional(t.Intersect([TimestampStringSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampStringSchema, t.Unknown()])),
    AnomalyGroupId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    AnomalyGroupScore: t.Optional(t.Intersect([ScoreSchema, t.Unknown()])),
    PrimaryMetricName: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
    MetricLevelImpactList: t.Optional(t.Intersect([MetricLevelImpactListSchema, t.Unknown()])),
  },
  { description: 'A group of anomalous metrics' },
)

export const GetAnomalyGroupResponseSchema = t.Object({
  AnomalyGroup: t.Optional(t.Intersect([AnomalyGroupSchema, t.Unknown()])),
})

export const DataQualityMetricTypeSchema = t.UnionEnum(
  [
    'COLUMN_COMPLETENESS',
    'DIMENSION_UNIQUENESS',
    'TIME_SERIES_COUNT',
    'ROWS_PROCESSED',
    'ROWS_PARTIAL_COMPLIANCE',
    'INVALID_ROWS_COMPLIANCE',
    'BACKTEST_TRAINING_DATA_START_TIME_STAMP',
    'BACKTEST_TRAINING_DATA_END_TIME_STAMP',
    'BACKTEST_INFERENCE_DATA_START_TIME_STAMP',
    'BACKTEST_INFERENCE_DATA_END_TIME_STAMP',
  ],
  { default: undefined },
)

export const DataQualityMetricDescriptionSchema = t.String({
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 256,
})

export const RelatedColumnNameSchema = t.String({
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 256,
})

export const DoubleSchema = t.Number({ format: 'double' })

export const DataQualityMetricSchema = t.Object(
  {
    MetricType: t.Optional(t.Intersect([DataQualityMetricTypeSchema, t.Unknown()])),
    MetricDescription: t.Optional(t.Intersect([DataQualityMetricDescriptionSchema, t.Unknown()])),
    RelatedColumnName: t.Optional(t.Intersect([RelatedColumnNameSchema, t.Unknown()])),
    MetricValue: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
  },
  {
    description:
      'An array that describes a data quality metric. Each <code>DataQualityMetric</code> object contains the data quality metric name, its value, a description of the metric, and the affected column.',
  },
)

export const DataQualityMetricListSchema = t.Array(DataQualityMetricSchema)

export const MetricSetDataQualityMetricSchema = t.Object(
  {
    MetricSetArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    DataQualityMetricList: t.Optional(t.Intersect([DataQualityMetricListSchema, t.Unknown()])),
  },
  {
    description:
      'An array of <code>DataQualityMetric</code> objects that describes one or more data quality metrics.',
  },
)

export const MetricSetDataQualityMetricListSchema = t.Array(MetricSetDataQualityMetricSchema)

export const AnomalyDetectorDataQualityMetricSchema = t.Object(
  {
    StartTimestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    MetricSetDataQualityMetricList: t.Optional(
      t.Intersect([MetricSetDataQualityMetricListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Aggregated details about the data quality metrics collected for the <code>AnomalyDetectorArn</code> provided in the <a>GetDataQualityMetrics</a> object.',
  },
)

export const AnomalyDetectorDataQualityMetricListSchema = t.Array(
  AnomalyDetectorDataQualityMetricSchema,
)

export const GetDataQualityMetricsResponseSchema = t.Object({
  AnomalyDetectorDataQualityMetricList: t.Optional(
    t.Intersect([AnomalyDetectorDataQualityMetricListSchema, t.Unknown()]),
  ),
})

export const TimeSeriesIdSchema = t.String({ pattern: '.*\\S.*', maxLength: 520 })

export const TimeSeriesFeedbackSchema = t.Object(
  {
    TimeSeriesId: t.Optional(t.Intersect([TimeSeriesIdSchema, t.Unknown()])),
    IsAnomaly: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'Details about feedback submitted for an anomalous metric.' },
)

export const TimeSeriesFeedbackListSchema = t.Array(TimeSeriesFeedbackSchema)

export const GetFeedbackResponseSchema = t.Object({
  AnomalyGroupTimeSeriesFeedback: t.Optional(
    t.Intersect([TimeSeriesFeedbackListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const HeaderValueSchema = t.String()

export const HeaderValueListSchema = t.Array(HeaderValueSchema)

export const DataItemSchema = t.String()

export const SampleRowSchema = t.Array(DataItemSchema)

export const SampleRowsSchema = t.Array(SampleRowSchema)

export const GetSampleDataResponseSchema = t.Object({
  HeaderValues: t.Optional(t.Intersect([HeaderValueListSchema, t.Unknown()])),
  SampleRows: t.Optional(t.Intersect([SampleRowsSchema, t.Unknown()])),
})

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export const AlertSummarySchema = t.Object(
  {
    AlertArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    AnomalyDetectorArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    AlertName: t.Optional(t.Intersect([AlertNameSchema, t.Unknown()])),
    AlertSensitivityThreshold: t.Optional(t.Intersect([SensitivityThresholdSchema, t.Unknown()])),
    AlertType: t.Optional(t.Intersect([AlertTypeSchema, t.Unknown()])),
    AlertStatus: t.Optional(t.Intersect([AlertStatusSchema, t.Unknown()])),
    LastModificationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: "Provides a summary of an alert's configuration." },
)

export const AlertSummaryListSchema = t.Array(AlertSummarySchema)

export const ListAlertsResponseSchema = t.Object({
  AlertSummaryList: t.Optional(t.Intersect([AlertSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AnomalyDetectorSummarySchema = t.Object(
  {
    AnomalyDetectorArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    AnomalyDetectorName: t.Optional(t.Intersect([AnomalyDetectorNameSchema, t.Unknown()])),
    AnomalyDetectorDescription: t.Optional(
      t.Intersect([AnomalyDetectorDescriptionSchema, t.Unknown()]),
    ),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModificationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([AnomalyDetectorStatusSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'Contains information about an an anomaly detector.' },
)

export const AnomalyDetectorSummaryListSchema = t.Array(AnomalyDetectorSummarySchema)

export const ListAnomalyDetectorsResponseSchema = t.Object({
  AnomalyDetectorSummaryList: t.Optional(
    t.Intersect([AnomalyDetectorSummaryListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const RelationshipTypeSchema = t.UnionEnum(
  ['CAUSE_OF_INPUT_ANOMALY_GROUP', 'EFFECT_OF_INPUT_ANOMALY_GROUP'],
  { default: undefined },
)

export const MetricChangePercentageSchema = t.Number({ format: 'double', minimum: 0, maximum: 100 })

export const InterMetricImpactDetailsSchema = t.Object(
  {
    MetricName: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
    AnomalyGroupId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    RelationshipType: t.Optional(t.Intersect([RelationshipTypeSchema, t.Unknown()])),
    ContributionPercentage: t.Optional(t.Intersect([MetricChangePercentageSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Aggregated details about the measures contributing to the anomaly group, and the measures potentially impacted by the anomaly group.</p> <p/>',
  },
)

export const InterMetricImpactListSchema = t.Array(InterMetricImpactDetailsSchema)

export const ListAnomalyGroupRelatedMetricsResponseSchema = t.Object({
  InterMetricImpactList: t.Optional(t.Intersect([InterMetricImpactListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AnomalyGroupSummarySchema = t.Object(
  {
    StartTime: t.Optional(t.Intersect([TimestampStringSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampStringSchema, t.Unknown()])),
    AnomalyGroupId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    AnomalyGroupScore: t.Optional(t.Intersect([ScoreSchema, t.Unknown()])),
    PrimaryMetricName: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
  },
  { description: 'Details about a group of anomalous metrics.' },
)

export const AnomalyGroupSummaryListSchema = t.Array(AnomalyGroupSummarySchema)

export const ItemizedMetricStatsSchema = t.Object(
  {
    MetricName: t.Optional(t.Intersect([ColumnNameSchema, t.Unknown()])),
    OccurrenceCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Aggregated statistics about a measure affected by an anomaly.' },
)

export const ItemizedMetricStatsListSchema = t.Array(ItemizedMetricStatsSchema)

export const AnomalyGroupStatisticsSchema = t.Object(
  {
    EvaluationStartDate: t.Optional(t.Intersect([TimestampStringSchema, t.Unknown()])),
    TotalCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ItemizedMetricStatsList: t.Optional(t.Intersect([ItemizedMetricStatsListSchema, t.Unknown()])),
  },
  { description: 'Aggregated statistics for a group of anomalous metrics.' },
)

export const ListAnomalyGroupSummariesResponseSchema = t.Object({
  AnomalyGroupSummaryList: t.Optional(t.Intersect([AnomalyGroupSummaryListSchema, t.Unknown()])),
  AnomalyGroupStatistics: t.Optional(t.Intersect([AnomalyGroupStatisticsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const TimestampListSchema = t.Array(TimestampStringSchema)

export const DimensionNameValueSchema = t.Object(
  {
    DimensionName: t.Intersect([ColumnNameSchema, t.Unknown()]),
    DimensionValue: t.Intersect([DimensionValueSchema, t.Unknown()]),
  },
  { description: 'A dimension name and value.' },
)

export const DimensionNameValueListSchema = t.Array(DimensionNameValueSchema)

export const MetricValueSchema = t.Number({ format: 'double' })

export const MetricValueListSchema = t.Array(MetricValueSchema)

export const TimeSeriesSchema = t.Object(
  {
    TimeSeriesId: t.Intersect([TimeSeriesIdSchema, t.Unknown()]),
    DimensionList: t.Intersect([DimensionNameValueListSchema, t.Unknown()]),
    MetricValueList: t.Intersect([MetricValueListSchema, t.Unknown()]),
  },
  {
    description:
      'Details about a metric. A metric is an aggregation of the values of a measure for a dimension value, such as <i>availability</i> in the <i>us-east-1</i> Region.',
  },
)

export const TimeSeriesListSchema = t.Array(TimeSeriesSchema)

export const ListAnomalyGroupTimeSeriesResponseSchema = t.Object({
  AnomalyGroupId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
  MetricName: t.Optional(t.Intersect([MetricNameSchema, t.Unknown()])),
  TimestampList: t.Optional(t.Intersect([TimestampListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  TimeSeriesList: t.Optional(t.Intersect([TimeSeriesListSchema, t.Unknown()])),
})

export const MetricSetSummarySchema = t.Object(
  {
    MetricSetArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    AnomalyDetectorArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    MetricSetDescription: t.Optional(t.Intersect([MetricSetDescriptionSchema, t.Unknown()])),
    MetricSetName: t.Optional(t.Intersect([MetricSetNameSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModificationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'Contains information about a dataset.' },
)

export const MetricSetSummaryListSchema = t.Array(MetricSetSummarySchema)

export const ListMetricSetsResponseSchema = t.Object({
  MetricSetSummaryList: t.Optional(t.Intersect([MetricSetSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const PutFeedbackResponseSchema = t.Object({})

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const UpdateAlertResponseSchema = t.Object({
  AlertArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const UpdateAnomalyDetectorResponseSchema = t.Object({
  AnomalyDetectorArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const UpdateMetricSetResponseSchema = t.Object({
  MetricSetArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const ActivateAnomalyDetectorRequestSchema = t.Object(
  { AnomalyDetectorArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'ActivateAnomalyDetectorRequest' },
)

export const AnomalyDetectorConfigSchema = t.Object(
  { AnomalyDetectorFrequency: t.Optional(t.Intersect([FrequencySchema, t.Unknown()])) },
  { description: "Contains information about a detector's configuration." },
)

export const AnomalyGroupTimeSeriesSchema = t.Object(
  {
    AnomalyGroupId: t.Intersect([UUIDSchema, t.Unknown()]),
    TimeSeriesId: t.Optional(t.Intersect([TimeSeriesIdSchema, t.Unknown()])),
  },
  { description: 'An anomalous metric in an anomaly group.' },
)

export const AnomalyGroupTimeSeriesFeedbackSchema = t.Object(
  {
    AnomalyGroupId: t.Intersect([UUIDSchema, t.Unknown()]),
    TimeSeriesId: t.Intersect([TimeSeriesIdSchema, t.Unknown()]),
    IsAnomaly: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  { description: 'Feedback for an anomalous metric.' },
)

export const AutoDetectionMetricSourceSchema = t.Object(
  { S3SourceConfig: t.Optional(t.Intersect([AutoDetectionS3SourceConfigSchema, t.Unknown()])) },
  { description: 'An auto detection metric source.' },
)

export const BackTestAnomalyDetectorRequestSchema = t.Object(
  { AnomalyDetectorArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'BackTestAnomalyDetectorRequest' },
)

export const CreateAlertRequestSchema = t.Object(
  {
    AlertName: t.Intersect([AlertNameSchema, t.Unknown()]),
    AlertSensitivityThreshold: t.Optional(t.Intersect([SensitivityThresholdSchema, t.Unknown()])),
    AlertDescription: t.Optional(t.Intersect([AlertDescriptionSchema, t.Unknown()])),
    AnomalyDetectorArn: t.Intersect([ArnSchema, t.Unknown()]),
    Action: t.Intersect([ActionSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    AlertFilters: t.Optional(t.Intersect([AlertFiltersSchema, t.Unknown()])),
  },
  { title: 'CreateAlertRequest' },
)

export const CreateAnomalyDetectorRequestSchema = t.Object(
  {
    AnomalyDetectorName: t.Intersect([AnomalyDetectorNameSchema, t.Unknown()]),
    AnomalyDetectorDescription: t.Optional(
      t.Intersect([AnomalyDetectorDescriptionSchema, t.Unknown()]),
    ),
    AnomalyDetectorConfig: t.Intersect([AnomalyDetectorConfigSchema, t.Unknown()]),
    KmsKeyArn: t.Optional(t.Intersect([KmsKeyArnSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateAnomalyDetectorRequest' },
)

export const CreateMetricSetRequestSchema = t.Object(
  {
    AnomalyDetectorArn: t.Intersect([ArnSchema, t.Unknown()]),
    MetricSetName: t.Intersect([MetricSetNameSchema, t.Unknown()]),
    MetricSetDescription: t.Optional(t.Intersect([MetricSetDescriptionSchema, t.Unknown()])),
    MetricList: t.Intersect([MetricListSchema, t.Unknown()]),
    Offset: t.Optional(t.Intersect([OffsetSchema, t.Unknown()])),
    TimestampColumn: t.Optional(t.Intersect([TimestampColumnSchema, t.Unknown()])),
    DimensionList: t.Optional(t.Intersect([DimensionListSchema, t.Unknown()])),
    MetricSetFrequency: t.Optional(t.Intersect([FrequencySchema, t.Unknown()])),
    MetricSource: t.Intersect([MetricSourceSchema, t.Unknown()]),
    Timezone: t.Optional(t.Intersect([TimezoneSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    DimensionFilterList: t.Optional(t.Intersect([MetricSetDimensionFilterListSchema, t.Unknown()])),
  },
  { title: 'CreateMetricSetRequest' },
)

export const DeactivateAnomalyDetectorRequestSchema = t.Object(
  { AnomalyDetectorArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeactivateAnomalyDetectorRequest' },
)

export const DeleteAlertRequestSchema = t.Object(
  { AlertArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteAlertRequest' },
)

export const DeleteAnomalyDetectorRequestSchema = t.Object(
  { AnomalyDetectorArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DeleteAnomalyDetectorRequest' },
)

export const DescribeAlertRequestSchema = t.Object(
  { AlertArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeAlertRequest' },
)

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const DescribeAnomalyDetectionExecutionsRequestSchema = t.Object(
  {
    AnomalyDetectorArn: t.Intersect([ArnSchema, t.Unknown()]),
    Timestamp: t.Optional(t.Intersect([TimestampStringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeAnomalyDetectionExecutionsRequest' },
)

export const DescribeAnomalyDetectorRequestSchema = t.Object(
  { AnomalyDetectorArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeAnomalyDetectorRequest' },
)

export const DescribeMetricSetRequestSchema = t.Object(
  { MetricSetArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'DescribeMetricSetRequest' },
)

export const DetectMetricSetConfigRequestSchema = t.Object(
  {
    AnomalyDetectorArn: t.Intersect([ArnSchema, t.Unknown()]),
    AutoDetectionMetricSource: t.Intersect([AutoDetectionMetricSourceSchema, t.Unknown()]),
  },
  { title: 'DetectMetricSetConfigRequest' },
)

export const GetAnomalyGroupRequestSchema = t.Object(
  {
    AnomalyGroupId: t.Intersect([UUIDSchema, t.Unknown()]),
    AnomalyDetectorArn: t.Intersect([ArnSchema, t.Unknown()]),
  },
  { title: 'GetAnomalyGroupRequest' },
)

export const GetDataQualityMetricsRequestSchema = t.Object(
  {
    AnomalyDetectorArn: t.Intersect([ArnSchema, t.Unknown()]),
    MetricSetArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  { title: 'GetDataQualityMetricsRequest' },
)

export const GetFeedbackRequestSchema = t.Object(
  {
    AnomalyDetectorArn: t.Intersect([ArnSchema, t.Unknown()]),
    AnomalyGroupTimeSeriesFeedback: t.Intersect([AnomalyGroupTimeSeriesSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'GetFeedbackRequest' },
)

export const SampleDataS3SourceConfigSchema = t.Object(
  {
    RoleArn: t.Intersect([ArnSchema, t.Unknown()]),
    TemplatedPathList: t.Optional(t.Intersect([TemplatedPathListSchema, t.Unknown()])),
    HistoricalDataPathList: t.Optional(t.Intersect([HistoricalDataPathListSchema, t.Unknown()])),
    FileFormatDescriptor: FileFormatDescriptorSchema,
  },
  { description: 'Contains information about the source configuration in Amazon S3.' },
)

export const GetSampleDataRequestSchema = t.Object(
  { S3SourceConfig: t.Optional(t.Intersect([SampleDataS3SourceConfigSchema, t.Unknown()])) },
  { title: 'GetSampleDataRequest' },
)

export const ListAlertsRequestSchema = t.Object(
  {
    AnomalyDetectorArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListAlertsRequest' },
)

export const ListAnomalyDetectorsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListAnomalyDetectorsRequest' },
)

export const ListAnomalyGroupRelatedMetricsRequestSchema = t.Object(
  {
    AnomalyDetectorArn: t.Intersect([ArnSchema, t.Unknown()]),
    AnomalyGroupId: t.Intersect([UUIDSchema, t.Unknown()]),
    RelationshipTypeFilter: t.Optional(t.Intersect([RelationshipTypeSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListAnomalyGroupRelatedMetricsRequest' },
)

export const ListAnomalyGroupSummariesRequestSchema = t.Object(
  {
    AnomalyDetectorArn: t.Intersect([ArnSchema, t.Unknown()]),
    SensitivityThreshold: t.Intersect([SensitivityThresholdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListAnomalyGroupSummariesRequest' },
)

export const ListAnomalyGroupTimeSeriesRequestSchema = t.Object(
  {
    AnomalyDetectorArn: t.Intersect([ArnSchema, t.Unknown()]),
    AnomalyGroupId: t.Intersect([UUIDSchema, t.Unknown()]),
    MetricName: t.Intersect([MetricNameSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListAnomalyGroupTimeSeriesRequest' },
)

export const ListMetricSetsRequestSchema = t.Object(
  {
    AnomalyDetectorArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListMetricSetsRequest' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const PutFeedbackRequestSchema = t.Object(
  {
    AnomalyDetectorArn: t.Intersect([ArnSchema, t.Unknown()]),
    AnomalyGroupTimeSeriesFeedback: t.Intersect([
      AnomalyGroupTimeSeriesFeedbackSchema,
      t.Unknown(),
    ]),
  },
  { title: 'PutFeedbackRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const TagResourceRequestSchema = t.Object(
  { Tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateAlertRequestSchema = t.Object(
  {
    AlertArn: t.Intersect([ArnSchema, t.Unknown()]),
    AlertDescription: t.Optional(t.Intersect([AlertDescriptionSchema, t.Unknown()])),
    AlertSensitivityThreshold: t.Optional(t.Intersect([SensitivityThresholdSchema, t.Unknown()])),
    Action: t.Optional(t.Intersect([ActionSchema, t.Unknown()])),
    AlertFilters: t.Optional(t.Intersect([AlertFiltersSchema, t.Unknown()])),
  },
  { title: 'UpdateAlertRequest' },
)

export const UpdateAnomalyDetectorRequestSchema = t.Object(
  {
    AnomalyDetectorArn: t.Intersect([ArnSchema, t.Unknown()]),
    KmsKeyArn: t.Optional(t.Intersect([KmsKeyArnSchema, t.Unknown()])),
    AnomalyDetectorDescription: t.Optional(
      t.Intersect([AnomalyDetectorDescriptionSchema, t.Unknown()]),
    ),
    AnomalyDetectorConfig: t.Optional(t.Intersect([AnomalyDetectorConfigSchema, t.Unknown()])),
  },
  { title: 'UpdateAnomalyDetectorRequest' },
)

export const UpdateMetricSetRequestSchema = t.Object(
  {
    MetricSetArn: t.Intersect([ArnSchema, t.Unknown()]),
    MetricSetDescription: t.Optional(t.Intersect([MetricSetDescriptionSchema, t.Unknown()])),
    MetricList: t.Optional(t.Intersect([MetricListSchema, t.Unknown()])),
    Offset: t.Optional(t.Intersect([OffsetSchema, t.Unknown()])),
    TimestampColumn: t.Optional(t.Intersect([TimestampColumnSchema, t.Unknown()])),
    DimensionList: t.Optional(t.Intersect([DimensionListSchema, t.Unknown()])),
    MetricSetFrequency: t.Optional(t.Intersect([FrequencySchema, t.Unknown()])),
    MetricSource: t.Optional(MetricSourceSchema),
    DimensionFilterList: t.Optional(t.Intersect([MetricSetDimensionFilterListSchema, t.Unknown()])),
  },
  { title: 'UpdateMetricSetRequest' },
)
