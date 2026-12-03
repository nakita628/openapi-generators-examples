import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ActivateAnomalyDetectorResponseSchema = type({})

export type ActivateAnomalyDetectorResponse = typeof ActivateAnomalyDetectorResponseSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown')

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const BackTestAnomalyDetectorResponseSchema = type({})

export type BackTestAnomalyDetectorResponse = typeof BackTestAnomalyDetectorResponseSchema.infer

export const ArnSchema = type('string')
  .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type Arn = typeof ArnSchema.infer

export const CreateAlertResponseSchema = type({
  'AlertArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the alert.')),
})

export type CreateAlertResponse = typeof CreateAlertResponseSchema.infer

export const SnsFormatSchema = type("'LONG_TEXT' | 'SHORT_TEXT' | 'JSON'")

export type SnsFormat = typeof SnsFormatSchema.infer

export const SNSConfigurationSchema = type({
  RoleArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the IAM role that has access to the target SNS topic.'),
  ),
  SnsTopicArn: type(ArnSchema).and(type('unknown').describe('The ARN of the target SNS topic.')),
  'SnsFormat?': type(SnsFormatSchema).and(
    type('unknown').describe(
      '<p>The format of the SNS topic.</p> <ul> <li> <p> <code>JSON</code> – Send JSON alerts with an anomaly ID and a link to the anomaly detail page. This is the default.</p> </li> <li> <p> <code>LONG_TEXT</code> – Send human-readable alerts with information about the impacted timeseries and a link to the anomaly detail page. We recommend this for email.</p> </li> <li> <p> <code>SHORT_TEXT</code> – Send human-readable alerts with a link to the anomaly detail page. We recommend this for SMS.</p> </li> </ul>',
    ),
  ),
}).describe(
  'Contains information about the SNS topic to which you want to send your alerts and the IAM role that has access to that topic.',
)

export type SNSConfiguration = typeof SNSConfigurationSchema.infer

export const LambdaConfigurationSchema = type({
  RoleArn: type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of an IAM role that has permission to invoke the Lambda function.',
    ),
  ),
  LambdaArn: type(ArnSchema).and(type('unknown').describe('The ARN of the Lambda function.')),
}).describe('Contains information about a Lambda configuration.')

export type LambdaConfiguration = typeof LambdaConfigurationSchema.infer

export const TagValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type TagValue = typeof TagValueSchema.infer

export const MetricNameSchema = type('string')
  .and(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type MetricName = typeof MetricNameSchema.infer

export const MetricNameListSchema = type(type(MetricNameSchema).array()).and(
  type('1 <= unknown[] <= 5'),
)

export type MetricNameList = typeof MetricNameListSchema.infer

export const ColumnNameSchema = type('string')
  .and(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type ColumnName = typeof ColumnNameSchema.infer

export const DimensionValueSchema = type('string')

export type DimensionValue = typeof DimensionValueSchema.infer

export const DimensionValueListSchema = type(type(DimensionValueSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type DimensionValueList = typeof DimensionValueListSchema.infer

export const DimensionFilterSchema = type({
  'DimensionName?': type(ColumnNameSchema).and(
    type('unknown').describe('The name of the dimension to filter on.'),
  ),
  'DimensionValueList?': type(DimensionValueListSchema).and(
    type('unknown').describe(
      'The list of values for the dimension specified in DimensionName that you want to filter on.',
    ),
  ),
}).describe('The dimension filter, containing DimensionName and DimensionValueList.')

export type DimensionFilter = typeof DimensionFilterSchema.infer

export const DimensionFilterListSchema = type(type(DimensionFilterSchema).array()).and(
  type('1 <= unknown[] <= 5'),
)

export type DimensionFilterList = typeof DimensionFilterListSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const CreateAnomalyDetectorResponseSchema = type({
  'AnomalyDetectorArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the detector.')),
})

export type CreateAnomalyDetectorResponse = typeof CreateAnomalyDetectorResponseSchema.infer

export const FrequencySchema = type("'P1D' | 'PT1H' | 'PT10M' | 'PT5M'")

export type Frequency = typeof FrequencySchema.infer

export const CreateMetricSetResponseSchema = type({
  'MetricSetArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the dataset.')),
})

export type CreateMetricSetResponse = typeof CreateMetricSetResponseSchema.infer

export const AggregationFunctionSchema = type("'AVG' | 'SUM'")

export type AggregationFunction = typeof AggregationFunctionSchema.infer

export const NamespaceSchema = type('string')
  .and(/[^:].*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type Namespace = typeof NamespaceSchema.infer

export const MetricSchema = type({
  MetricName: type(ColumnNameSchema).and(type('unknown').describe('The name of the metric.')),
  AggregationFunction: type(AggregationFunctionSchema).and(
    type('unknown').describe('The function with which the metric is calculated.'),
  ),
  'Namespace?': type(NamespaceSchema).and(
    type('unknown').describe('The namespace for the metric.'),
  ),
}).describe('A calculation made by contrasting a measure and a dimension from your source data.')

export type Metric = typeof MetricSchema.infer

export const DateTimeFormatSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type DateTimeFormat = typeof DateTimeFormatSchema.infer

export const TemplatedPathSchema = type('string')
  .and(/^s3:\/\/[a-zA-Z0-9_\-\/ {}=]+$/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type TemplatedPath = typeof TemplatedPathSchema.infer

export const TemplatedPathListSchema = type(type(TemplatedPathSchema).array()).and(
  type('unknown[] == 1'),
)

export type TemplatedPathList = typeof TemplatedPathListSchema.infer

export const HistoricalDataPathSchema = type('string')
  .and(/^s3:\/\/[a-z0-9].+$/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type HistoricalDataPath = typeof HistoricalDataPathSchema.infer

export const HistoricalDataPathListSchema = type(type(HistoricalDataPathSchema).array()).and(
  type('unknown[] == 1'),
)

export type HistoricalDataPathList = typeof HistoricalDataPathListSchema.infer

export const CSVFileCompressionSchema = type("'NONE' | 'GZIP'")

export type CSVFileCompression = typeof CSVFileCompressionSchema.infer

export const CharsetSchema = type('string')
  .and(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type Charset = typeof CharsetSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const DelimiterSchema = type('string')
  .and(/[^\r\n]/)
  .narrow((data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'))

export type Delimiter = typeof DelimiterSchema.infer

export const HeaderListSchema = type(ColumnNameSchema).array()

export type HeaderList = typeof HeaderListSchema.infer

export const QuoteSymbolSchema = type('string')
  .and(/[^\r\n]|^$/)
  .narrow((data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'))

export type QuoteSymbol = typeof QuoteSymbolSchema.infer

export const CsvFormatDescriptorSchema = type({
  'FileCompression?': type(CSVFileCompressionSchema).and(
    type('unknown').describe('The level of compression of the source CSV file.'),
  ),
  'Charset?': type(CharsetSchema).and(
    type('unknown').describe('The character set in which the source CSV file is written.'),
  ),
  'ContainsHeader?': type(BooleanSchema).and(
    type('unknown').describe('Whether or not the source CSV file contains a header.'),
  ),
  'Delimiter?': type(DelimiterSchema).and(
    type('unknown').describe('The character used to delimit the source CSV file.'),
  ),
  'HeaderList?': type(HeaderListSchema).and(
    type('unknown').describe("A list of the source CSV file's headers, if any."),
  ),
  'QuoteSymbol?': type(QuoteSymbolSchema).and(
    type('unknown').describe('The character used as a quote character.'),
  ),
}).describe('Contains information about how a source CSV data file should be analyzed.')

export type CsvFormatDescriptor = typeof CsvFormatDescriptorSchema.infer

export const JsonFileCompressionSchema = type("'NONE' | 'GZIP'")

export type JsonFileCompression = typeof JsonFileCompressionSchema.infer

export const JsonFormatDescriptorSchema = type({
  'FileCompression?': type(JsonFileCompressionSchema).and(
    type('unknown').describe('The level of compression of the source CSV file.'),
  ),
  'Charset?': type(CharsetSchema).and(
    type('unknown').describe('The character set in which the source JSON file is written.'),
  ),
}).describe('Contains information about how a source JSON data file should be analyzed.')

export type JsonFormatDescriptor = typeof JsonFormatDescriptorSchema.infer

export const FileFormatDescriptorSchema = type({
  'CsvFormatDescriptor?': type(CsvFormatDescriptorSchema).and(
    type('unknown').describe(
      'Contains information about how a source CSV data file should be analyzed.',
    ),
  ),
  'JsonFormatDescriptor?': type(JsonFormatDescriptorSchema).and(
    type('unknown').describe(
      'Contains information about how a source JSON data file should be analyzed.',
    ),
  ),
}).describe("Contains information about a source file's formatting.")

export type FileFormatDescriptor = typeof FileFormatDescriptorSchema.infer

export const S3SourceConfigSchema = type({
  'RoleArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of an IAM role that has read and write access permissions to the source S3 bucket.',
    ),
  ),
  'TemplatedPathList?': type(TemplatedPathListSchema).and(
    type('unknown').describe('A list of templated paths to the source files.'),
  ),
  'HistoricalDataPathList?': type(HistoricalDataPathListSchema).and(
    type('unknown').describe('A list of paths to the historical data files.'),
  ),
  'FileFormatDescriptor?': type(FileFormatDescriptorSchema).and(
    type('unknown').describe("Contains information about a source file's formatting."),
  ),
}).describe(
  'Contains information about the configuration of the S3 bucket that contains source files.',
)

export type S3SourceConfig = typeof S3SourceConfigSchema.infer

export const FlowNameSchema = type('string')
  .and(/[a-zA-Z0-9][\w!@#.-]+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type FlowName = typeof FlowNameSchema.infer

export const AppFlowConfigSchema = type({
  'RoleArn?': type(ArnSchema).and(
    type('unknown').describe(
      'An IAM role that gives Amazon Lookout for Metrics permission to access the flow.',
    ),
  ),
  'FlowName?': type(FlowNameSchema).and(type('unknown').describe(' name of the flow.')),
}).describe('Details about an Amazon AppFlow flow datasource.')

export type AppFlowConfig = typeof AppFlowConfigSchema.infer

export const BackTestConfigurationSchema = type({
  RunBackTestMode: type(BooleanSchema).and(
    type('unknown').describe('Run a backtest instead of monitoring new data.'),
  ),
}).describe('Settings for backtest mode.')

export type BackTestConfiguration = typeof BackTestConfigurationSchema.infer

export const CloudWatchConfigSchema = type({
  'RoleArn?': type(ArnSchema).and(
    type('unknown').describe(
      'An IAM role that gives Amazon Lookout for Metrics permission to access data in Amazon CloudWatch.',
    ),
  ),
  'BackTestConfiguration?': type(BackTestConfigurationSchema).and(
    type('unknown').describe('Settings for backtest mode.'),
  ),
}).describe('Details about an Amazon CloudWatch datasource.')

export type CloudWatchConfig = typeof CloudWatchConfigSchema.infer

export const RDSDatabaseIdentifierSchema = type('string')
  .and(/^[a-zA-Z](?!.*--)(?!.*-$)[0-9a-zA-Z\-]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type RDSDatabaseIdentifier = typeof RDSDatabaseIdentifierSchema.infer

export const DatabaseHostSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))

export type DatabaseHost = typeof DatabaseHostSchema.infer

export const DatabasePortSchema = type('number.integer >= 1 & number.integer <= 65535')

export type DatabasePort = typeof DatabasePortSchema.infer

export const PoirotSecretManagerArnSchema = type('string')
  .and(/arn:([a-z\d-]+):.*:.*:secret:AmazonLookoutMetrics-.+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type PoirotSecretManagerArn = typeof PoirotSecretManagerArnSchema.infer

export const RDSDatabaseNameSchema = type('string')
  .and(/[a-zA-Z0-9_.]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type RDSDatabaseName = typeof RDSDatabaseNameSchema.infer

export const TableNameSchema = type('string')
  .and(/^[a-zA-Z][a-zA-Z0-9_.]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type TableName = typeof TableNameSchema.infer

export const SubnetIdSchema = type('string')
  .and(/[\-0-9a-zA-Z]+/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type SubnetId = typeof SubnetIdSchema.infer

export const SubnetIdListSchema = type(SubnetIdSchema).array()

export type SubnetIdList = typeof SubnetIdListSchema.infer

export const SecurityGroupIdSchema = type('string')
  .and(/[-0-9a-zA-Z]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type SecurityGroupId = typeof SecurityGroupIdSchema.infer

export const SecurityGroupIdListSchema = type(SecurityGroupIdSchema).array()

export type SecurityGroupIdList = typeof SecurityGroupIdListSchema.infer

export const VpcConfigurationSchema = type({
  SubnetIdList: type(SubnetIdListSchema).and(
    type('unknown').describe(
      'An array of strings containing the Amazon VPC subnet IDs (e.g., <code>subnet-0bb1c79de3EXAMPLE</code>.',
    ),
  ),
  SecurityGroupIdList: type(SecurityGroupIdListSchema).and(
    type('unknown').describe('An array of strings containing the list of security groups.'),
  ),
}).describe('Contains configuration information about the Amazon Virtual Private Cloud (VPC).')

export type VpcConfiguration = typeof VpcConfigurationSchema.infer

export const RDSSourceConfigSchema = type({
  'DBInstanceIdentifier?': type(RDSDatabaseIdentifierSchema).and(
    type('unknown').describe('A string identifying the database instance.'),
  ),
  'DatabaseHost?': type(DatabaseHostSchema).and(
    type('unknown').describe('The host name of the database.'),
  ),
  'DatabasePort?': type(DatabasePortSchema).and(
    type('unknown').describe('The port number where the database can be accessed.'),
  ),
  'SecretManagerArn?': type(PoirotSecretManagerArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the AWS Secrets Manager role.'),
  ),
  'DatabaseName?': type(RDSDatabaseNameSchema).and(
    type('unknown').describe('The name of the RDS database.'),
  ),
  'TableName?': type(TableNameSchema).and(
    type('unknown').describe('The name of the table in the database.'),
  ),
  'RoleArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the role.'),
  ),
  'VpcConfiguration?': type(VpcConfigurationSchema).and(
    type('unknown').describe(
      'An object containing information about the Amazon Virtual Private Cloud (VPC) configuration.',
    ),
  ),
}).describe(
  'Contains information about the Amazon Relational Database Service (RDS) configuration.',
)

export type RDSSourceConfig = typeof RDSSourceConfigSchema.infer

export const RedshiftClusterIdentifierSchema = type('string')
  .and(/^[a-z](?!.*--)(?!.*-$)[0-9a-z\-]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type RedshiftClusterIdentifier = typeof RedshiftClusterIdentifierSchema.infer

export const RedshiftDatabaseNameSchema = type('string')
  .and(/[a-zA-Z0-9_.]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type RedshiftDatabaseName = typeof RedshiftDatabaseNameSchema.infer

export const RedshiftSourceConfigSchema = type({
  'ClusterIdentifier?': type(RedshiftClusterIdentifierSchema).and(
    type('unknown').describe('A string identifying the Redshift cluster.'),
  ),
  'DatabaseHost?': type(DatabaseHostSchema).and(
    type('unknown').describe('The name of the database host.'),
  ),
  'DatabasePort?': type(DatabasePortSchema).and(
    type('unknown').describe('The port number where the database can be accessed.'),
  ),
  'SecretManagerArn?': type(PoirotSecretManagerArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the AWS Secrets Manager role.'),
  ),
  'DatabaseName?': type(RedshiftDatabaseNameSchema).and(
    type('unknown').describe('The Redshift database name.'),
  ),
  'TableName?': type(TableNameSchema).and(
    type('unknown').describe('The table name of the Redshift database.'),
  ),
  'RoleArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the role providing access to the database.',
    ),
  ),
  'VpcConfiguration?': type(VpcConfigurationSchema).and(
    type('unknown').describe(
      'Contains information about the Amazon Virtual Private Cloud (VPC) configuration.',
    ),
  ),
}).describe('Provides information about the Amazon Redshift database configuration.')

export type RedshiftSourceConfig = typeof RedshiftSourceConfigSchema.infer

export const AthenaDatabaseNameSchema = type('string')
  .and(/[a-zA-Z0-9_]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type AthenaDatabaseName = typeof AthenaDatabaseNameSchema.infer

export const AthenaDataCatalogSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type AthenaDataCatalog = typeof AthenaDataCatalogSchema.infer

export const AthenaTableNameSchema = type('string')
  .and(/[a-zA-Z0-9_]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type AthenaTableName = typeof AthenaTableNameSchema.infer

export const AthenaWorkGroupNameSchema = type('string')
  .and(/[a-zA-Z0-9._-]{1,128}/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type AthenaWorkGroupName = typeof AthenaWorkGroupNameSchema.infer

export const AthenaS3ResultsPathSchema = type('string')
  .and(/^s3:\/\/[a-z0-9].+$/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type AthenaS3ResultsPath = typeof AthenaS3ResultsPathSchema.infer

export const AthenaSourceConfigSchema = type({
  'RoleArn?': type(ArnSchema).and(
    type('unknown').describe(
      'An IAM role that gives Amazon Lookout for Metrics permission to access the data.',
    ),
  ),
  'DatabaseName?': type(AthenaDatabaseNameSchema).and(
    type('unknown').describe("The database's name."),
  ),
  'DataCatalog?': type(AthenaDataCatalogSchema).and(
    type('unknown').describe("The database's data catalog."),
  ),
  'TableName?': type(AthenaTableNameSchema).and(
    type('unknown').describe("The database's table name."),
  ),
  'WorkGroupName?': type(AthenaWorkGroupNameSchema).and(
    type('unknown').describe("The database's work group name."),
  ),
  'S3ResultsPath?': type(AthenaS3ResultsPathSchema).and(
    type('unknown').describe("The database's results path."),
  ),
  'BackTestConfiguration?': type(BackTestConfigurationSchema).and(
    type('unknown').describe('Settings for backtest mode.'),
  ),
}).describe('Details about an Amazon Athena datasource.')

export type AthenaSourceConfig = typeof AthenaSourceConfigSchema.infer

export const FilterOperationSchema = type("'EQUALS'")

export type FilterOperation = typeof FilterOperationSchema.infer

export const FilterSchema = type({
  'DimensionValue?': type(DimensionValueSchema).and(
    type('unknown').describe('The value that you want to include in the filter.'),
  ),
  'FilterOperation?': type(FilterOperationSchema).and(
    type('unknown').describe('The condition to apply.'),
  ),
}).describe(
  'Describes a filter for choosing a subset of dimension values. Each filter consists of the dimension that you want to include and the condition statement. The condition statement is specified in the <code>FilterOperation</code> object.',
)

export type Filter = typeof FilterSchema.infer

export const FilterListSchema = type(type(FilterSchema).array()).and(type('unknown[] >= 1'))

export type FilterList = typeof FilterListSchema.infer

export const MetricSetDimensionFilterSchema = type({
  'Name?': type(ColumnNameSchema).and(
    type('unknown').describe('The dimension that you want to filter on.'),
  ),
  'FilterList?': type(FilterListSchema).and(
    type('unknown').describe('The list of filters that you are applying.'),
  ),
}).describe(
  'Describes a list of filters for choosing a subset of dimension values. Each filter consists of the dimension and one of its values that you want to include. When multiple dimensions or values are specified, the dimensions are joined with an AND operation and the values are joined with an OR operation. ',
)

export type MetricSetDimensionFilter = typeof MetricSetDimensionFilterSchema.infer

export const DeactivateAnomalyDetectorResponseSchema = type({})

export type DeactivateAnomalyDetectorResponse = typeof DeactivateAnomalyDetectorResponseSchema.infer

export const DeleteAlertResponseSchema = type({})

export type DeleteAlertResponse = typeof DeleteAlertResponseSchema.infer

export const DeleteAnomalyDetectorResponseSchema = type({})

export type DeleteAnomalyDetectorResponse = typeof DeleteAnomalyDetectorResponseSchema.infer

export const ActionSchema = type({
  'SNSConfiguration?': type(SNSConfigurationSchema).and(
    type('unknown').describe('A configuration for an Amazon SNS channel.'),
  ),
  'LambdaConfiguration?': type(LambdaConfigurationSchema).and(
    type('unknown').describe('A configuration for an AWS Lambda channel.'),
  ),
}).describe('A configuration that specifies the action to perform when anomalies are detected.')

export type Action = typeof ActionSchema.infer

export const AlertDescriptionSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type AlertDescription = typeof AlertDescriptionSchema.infer

export const AlertNameSchema = type('string')
  .and(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type AlertName = typeof AlertNameSchema.infer

export const SensitivityThresholdSchema = type('number.integer >= 0 & number.integer <= 100')

export type SensitivityThreshold = typeof SensitivityThresholdSchema.infer

export const AlertTypeSchema = type("'SNS' | 'LAMBDA'")

export type AlertType = typeof AlertTypeSchema.infer

export const AlertStatusSchema = type("'ACTIVE' | 'INACTIVE'")

export type AlertStatus = typeof AlertStatusSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const AlertFiltersSchema = type({
  'MetricList?': type(MetricNameListSchema).and(
    type('unknown').describe('The list of measures that you want to get alerts for.'),
  ),
  'DimensionFilterList?': type(DimensionFilterListSchema).and(
    type('unknown').describe(
      'The list of DimensionFilter objects that are used for dimension-based filtering.',
    ),
  ),
}).describe('The configuration of the alert filters.')

export type AlertFilters = typeof AlertFiltersSchema.infer

export const AlertSchema = type({
  'Action?': type(ActionSchema).and(
    type('unknown').describe('Action that will be triggered when there is an alert.'),
  ),
  'AlertDescription?': type(AlertDescriptionSchema).and(
    type('unknown').describe('A description of the alert.'),
  ),
  'AlertArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the alert.')),
  'AnomalyDetectorArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the detector to which the alert is attached.'),
  ),
  'AlertName?': type(AlertNameSchema).and(type('unknown').describe('The name of the alert.')),
  'AlertSensitivityThreshold?': type(SensitivityThresholdSchema).and(
    type('unknown').describe('The minimum severity for an anomaly to trigger the alert.'),
  ),
  'AlertType?': type(AlertTypeSchema).and(type('unknown').describe('The type of the alert.')),
  'AlertStatus?': type(AlertStatusSchema).and(type('unknown').describe('The status of the alert.')),
  'LastModificationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the alert was last modified.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the alert was created.'),
  ),
  'AlertFilters?': type(AlertFiltersSchema).and(
    type('unknown').describe(
      'The configuration of the alert filters, containing MetricList and DimensionFilter.',
    ),
  ),
}).describe('A configuration for Amazon SNS-integrated notifications.')

export type Alert = typeof AlertSchema.infer

export const DescribeAlertResponseSchema = type({
  'Alert?': type(AlertSchema).and(type('unknown').describe('Contains information about an alert.')),
})

export type DescribeAlertResponse = typeof DescribeAlertResponseSchema.infer

export const TimestampStringSchema = type('string')
  .and(
    /^([12]\d{3})-(1[0-2]|0[1-9])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):([0-5]\d):([0-5]\d)(Z|(\+|\-)(0\d|1[0-2]):([0-5]\d)(\[[[:alnum:]\/\_]+\])?)$/,
  )
  .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))

export type TimestampString = typeof TimestampStringSchema.infer

export const AnomalyDetectionTaskStatusSchema = type(
  "'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'FAILED' | 'FAILED_TO_SCHEDULE'",
)

export type AnomalyDetectionTaskStatus = typeof AnomalyDetectionTaskStatusSchema.infer

export const AnomalyDetectionTaskStatusMessageSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type AnomalyDetectionTaskStatusMessage = typeof AnomalyDetectionTaskStatusMessageSchema.infer

export const ExecutionStatusSchema = type({
  'Timestamp?': type(TimestampStringSchema).and(type('unknown').describe("The run's timestamp.")),
  'Status?': type(AnomalyDetectionTaskStatusSchema).and(
    type('unknown').describe("The run's status."),
  ),
  'FailureReason?': type(AnomalyDetectionTaskStatusMessageSchema).and(
    type('unknown').describe('The reason that the run failed, if applicable.'),
  ),
}).describe('The status of an anomaly detector run.')

export type ExecutionStatus = typeof ExecutionStatusSchema.infer

export const ExecutionListSchema = type(ExecutionStatusSchema).array()

export type ExecutionList = typeof ExecutionListSchema.infer

export const NextTokenSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const DescribeAnomalyDetectionExecutionsResponseSchema = type({
  'ExecutionList?': type(ExecutionListSchema).and(
    type('unknown').describe('A list of detection jobs.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe("The pagination token that's included if more results are available."),
  ),
})

export type DescribeAnomalyDetectionExecutionsResponse =
  typeof DescribeAnomalyDetectionExecutionsResponseSchema.infer

export const AnomalyDetectorNameSchema = type('string')
  .and(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type AnomalyDetectorName = typeof AnomalyDetectorNameSchema.infer

export const AnomalyDetectorDescriptionSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type AnomalyDetectorDescription = typeof AnomalyDetectorDescriptionSchema.infer

export const AnomalyDetectorConfigSummarySchema = type({
  'AnomalyDetectorFrequency?': type(FrequencySchema).and(
    type('unknown').describe('The interval at which the detector analyzes its source data.'),
  ),
}).describe("Contains information about a detector's configuration.")

export type AnomalyDetectorConfigSummary = typeof AnomalyDetectorConfigSummarySchema.infer

export const AnomalyDetectorStatusSchema = type(
  "'ACTIVE' | 'ACTIVATING' | 'DELETING' | 'FAILED' | 'INACTIVE' | 'LEARNING' | 'BACK_TEST_ACTIVATING' | 'BACK_TEST_ACTIVE' | 'BACK_TEST_COMPLETE' | 'DEACTIVATED' | 'DEACTIVATING'",
)

export type AnomalyDetectorStatus = typeof AnomalyDetectorStatusSchema.infer

export const ErrorMessageSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const KmsKeyArnSchema = type('string')
  .and(
    /arn:aws.*:kms:.*:[0-9]{12}:key\/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/,
  )
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type KmsKeyArn = typeof KmsKeyArnSchema.infer

export const AnomalyDetectorFailureTypeSchema = type(
  "'ACTIVATION_FAILURE' | 'BACK_TEST_ACTIVATION_FAILURE' | 'DELETION_FAILURE' | 'DEACTIVATION_FAILURE'",
)

export type AnomalyDetectorFailureType = typeof AnomalyDetectorFailureTypeSchema.infer

export const DescribeAnomalyDetectorResponseSchema = type({
  'AnomalyDetectorArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the detector.')),
  'AnomalyDetectorName?': type(AnomalyDetectorNameSchema).and(
    type('unknown').describe('The name of the detector.'),
  ),
  'AnomalyDetectorDescription?': type(AnomalyDetectorDescriptionSchema).and(
    type('unknown').describe('A description of the detector.'),
  ),
  'AnomalyDetectorConfig?': type(AnomalyDetectorConfigSummarySchema).and(
    type('unknown').describe("Contains information about the detector's configuration."),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the detector was created.'),
  ),
  'LastModificationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the detector was last modified.'),
  ),
  'Status?': type(AnomalyDetectorStatusSchema).and(
    type('unknown').describe('The status of the detector.'),
  ),
  'FailureReason?': type(ErrorMessageSchema).and(
    type('unknown').describe('The reason that the detector failed.'),
  ),
  'KmsKeyArn?': type(KmsKeyArnSchema).and(
    type('unknown').describe('The ARN of the KMS key to use to encrypt your data.'),
  ),
  'FailureType?': type(AnomalyDetectorFailureTypeSchema).and(
    type('unknown').describe('The process that caused the detector to fail.'),
  ),
})

export type DescribeAnomalyDetectorResponse = typeof DescribeAnomalyDetectorResponseSchema.infer

export const MetricSetNameSchema = type('string')
  .and(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type MetricSetName = typeof MetricSetNameSchema.infer

export const MetricSetDescriptionSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type MetricSetDescription = typeof MetricSetDescriptionSchema.infer

export const OffsetSchema = type('number.integer >= 0 & number.integer <= 432000')

export type Offset = typeof OffsetSchema.infer

export const MetricListSchema = type(type(MetricSchema).array()).and(type('unknown[] >= 1'))

export type MetricList = typeof MetricListSchema.infer

export const TimestampColumnSchema = type({
  'ColumnName?': type(ColumnNameSchema).and(
    type('unknown').describe('The name of the timestamp column.'),
  ),
  'ColumnFormat?': type(DateTimeFormatSchema).and(
    type('unknown').describe('The format of the timestamp column.'),
  ),
}).describe('Contains information about the column used to track time in a source data file.')

export type TimestampColumn = typeof TimestampColumnSchema.infer

export const DimensionListSchema = type(type(ColumnNameSchema).array()).and(type('unknown[] >= 1'))

export type DimensionList = typeof DimensionListSchema.infer

export const TimezoneSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))

export type Timezone = typeof TimezoneSchema.infer

export const MetricSourceSchema = type({
  'S3SourceConfig?': S3SourceConfigSchema,
  'AppFlowConfig?': type(AppFlowConfigSchema).and(
    type('unknown').describe('Details about an AppFlow datasource.'),
  ),
  'CloudWatchConfig?': type(CloudWatchConfigSchema).and(
    type('unknown').describe('Details about an Amazon CloudWatch monitoring datasource.'),
  ),
  'RDSSourceConfig?': type(RDSSourceConfigSchema).and(
    type('unknown').describe(
      'Details about an Amazon Relational Database Service (RDS) datasource.',
    ),
  ),
  'RedshiftSourceConfig?': type(RedshiftSourceConfigSchema).and(
    type('unknown').describe('Details about an Amazon Redshift database datasource.'),
  ),
  'AthenaSourceConfig?': type(AthenaSourceConfigSchema).and(
    type('unknown').describe('Details about an Amazon Athena datasource.'),
  ),
}).describe('Contains information about source data used to generate metrics.')

export type MetricSource = typeof MetricSourceSchema.infer

export const MetricSetDimensionFilterListSchema = type(MetricSetDimensionFilterSchema).array()

export type MetricSetDimensionFilterList = typeof MetricSetDimensionFilterListSchema.infer

export const DescribeMetricSetResponseSchema = type({
  'MetricSetArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the dataset.')),
  'AnomalyDetectorArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the detector that contains the dataset.'),
  ),
  'MetricSetName?': type(MetricSetNameSchema).and(
    type('unknown').describe('The name of the dataset.'),
  ),
  'MetricSetDescription?': type(MetricSetDescriptionSchema).and(
    type('unknown').describe("The dataset's description."),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the dataset was created.'),
  ),
  'LastModificationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the dataset was last modified.'),
  ),
  'Offset?': type(OffsetSchema).and(
    type('unknown').describe(
      'After an interval ends, the amount of seconds that the detector waits before importing data. Offset is only supported for S3, Redshift, Athena and datasources.',
    ),
  ),
  'MetricList?': type(MetricListSchema).and(
    type('unknown').describe('A list of the metrics defined by the dataset.'),
  ),
  'TimestampColumn?': type(TimestampColumnSchema).and(
    type('unknown').describe(
      'Contains information about the column used for tracking time in your source data.',
    ),
  ),
  'DimensionList?': type(DimensionListSchema).and(
    type('unknown').describe('A list of the dimensions chosen for analysis.'),
  ),
  'MetricSetFrequency?': type(FrequencySchema).and(
    type('unknown').describe('The interval at which the data will be analyzed for anomalies.'),
  ),
  'Timezone?': type(TimezoneSchema).and(
    type('unknown').describe("The time zone in which the dataset's data was recorded."),
  ),
  'MetricSource?': type(MetricSourceSchema).and(
    type('unknown').describe("Contains information about the dataset's source data."),
  ),
  'DimensionFilterList?': type(MetricSetDimensionFilterListSchema).and(
    type('unknown').describe(
      'The dimensions and their values that were used to filter the dataset.',
    ),
  ),
})

export type DescribeMetricSetResponse = typeof DescribeMetricSetResponseSchema.infer

export const StringAttributeValueSchema = type('string')

export type StringAttributeValue = typeof StringAttributeValueSchema.infer

export const NumberAttributeValueSchema = type('string')

export type NumberAttributeValue = typeof NumberAttributeValueSchema.infer

export const BinaryAttributeValueSchema = type('string')

export type BinaryAttributeValue = typeof BinaryAttributeValueSchema.infer

export const StringListAttributeValueSchema = type(StringAttributeValueSchema).array()

export type StringListAttributeValue = typeof StringListAttributeValueSchema.infer

export const NumberListAttributeValueSchema = type(NumberAttributeValueSchema).array()

export type NumberListAttributeValue = typeof NumberListAttributeValueSchema.infer

export const BinaryListAttributeValueSchema = type(BinaryAttributeValueSchema).array()

export type BinaryListAttributeValue = typeof BinaryListAttributeValueSchema.infer

export const AttributeValueSchema = type({
  'S?': type(StringAttributeValueSchema).and(type('unknown').describe('A string.')),
  'N?': type(NumberAttributeValueSchema).and(type('unknown').describe('A number.')),
  'B?': type(BinaryAttributeValueSchema).and(type('unknown').describe('A binary value.')),
  'SS?': type(StringListAttributeValueSchema).and(type('unknown').describe('A list of strings.')),
  'NS?': type(NumberListAttributeValueSchema).and(type('unknown').describe('A list of numbers.')),
  'BS?': type(BinaryListAttributeValueSchema).and(
    type('unknown').describe('A list of binary values.'),
  ),
}).describe('An attribute value.')

export type AttributeValue = typeof AttributeValueSchema.infer

export const ConfidenceSchema = type("'HIGH' | 'LOW' | 'NONE'")

export type Confidence = typeof ConfidenceSchema.infer

export const MessageSchema = type('string')

export type Message = typeof MessageSchema.infer

export const DetectedFieldSchema = type({
  'Value?': type(AttributeValueSchema).and(type('unknown').describe("The field's value.")),
  'Confidence?': type(ConfidenceSchema).and(type('unknown').describe("The field's confidence.")),
  'Message?': type(MessageSchema).and(type('unknown').describe("The field's message.")),
}).describe('An inferred field.')

export type DetectedField = typeof DetectedFieldSchema.infer

export const DetectedCsvFormatDescriptorSchema = type({
  'FileCompression?': type(DetectedFieldSchema).and(
    type('unknown').describe("The format's file compression."),
  ),
  'Charset?': type(DetectedFieldSchema).and(type('unknown').describe("The format's charset.")),
  'ContainsHeader?': type(DetectedFieldSchema).and(
    type('unknown').describe('Whether the format includes a header.'),
  ),
  'Delimiter?': type(DetectedFieldSchema).and(type('unknown').describe("The format's delimiter.")),
  'HeaderList?': type(DetectedFieldSchema).and(
    type('unknown').describe("The format's header list."),
  ),
  'QuoteSymbol?': type(DetectedFieldSchema).and(
    type('unknown').describe("The format's quote symbol."),
  ),
}).describe('Properties of an inferred CSV format.')

export type DetectedCsvFormatDescriptor = typeof DetectedCsvFormatDescriptorSchema.infer

export const DetectedJsonFormatDescriptorSchema = type({
  'FileCompression?': type(DetectedFieldSchema).and(
    type('unknown').describe("The format's file compression."),
  ),
  'Charset?': type(DetectedFieldSchema).and(
    type('unknown').describe("The format's character set."),
  ),
}).describe('A detected JSON format descriptor.')

export type DetectedJsonFormatDescriptor = typeof DetectedJsonFormatDescriptorSchema.infer

export const DetectedFileFormatDescriptorSchema = type({
  'CsvFormatDescriptor?': type(DetectedCsvFormatDescriptorSchema).and(
    type('unknown').describe('Details about a CSV format.'),
  ),
  'JsonFormatDescriptor?': type(DetectedJsonFormatDescriptorSchema).and(
    type('unknown').describe('Details about a JSON format.'),
  ),
}).describe('Properties of an inferred data format.')

export type DetectedFileFormatDescriptor = typeof DetectedFileFormatDescriptorSchema.infer

export const DetectedS3SourceConfigSchema = type({
  'FileFormatDescriptor?': type(DetectedFileFormatDescriptorSchema).and(
    type('unknown').describe("The source's file format descriptor."),
  ),
}).describe('An inferred source configuration.')

export type DetectedS3SourceConfig = typeof DetectedS3SourceConfigSchema.infer

export const DetectedMetricSourceSchema = type({
  'S3SourceConfig?': type(DetectedS3SourceConfigSchema).and(
    type('unknown').describe("The data source's source configuration."),
  ),
}).describe('An inferred data source.')

export type DetectedMetricSource = typeof DetectedMetricSourceSchema.infer

export const DetectedMetricSetConfigSchema = type({
  'Offset?': type(DetectedFieldSchema).and(type('unknown').describe("The dataset's offset.")),
  'MetricSetFrequency?': type(DetectedFieldSchema).and(
    type('unknown').describe("The dataset's interval."),
  ),
  'MetricSource?': type(DetectedMetricSourceSchema).and(
    type('unknown').describe("The dataset's data source."),
  ),
}).describe('An inferred dataset configuration.')

export type DetectedMetricSetConfig = typeof DetectedMetricSetConfigSchema.infer

export const DetectMetricSetConfigResponseSchema = type({
  'DetectedMetricSetConfig?': type(DetectedMetricSetConfigSchema).and(
    type('unknown').describe('The inferred dataset configuration for the datasource.'),
  ),
})

export type DetectMetricSetConfigResponse = typeof DetectMetricSetConfigResponseSchema.infer

export const AutoDetectionS3SourceConfigSchema = type({
  'TemplatedPathList?': type(TemplatedPathListSchema).and(
    type('unknown').describe("The config's templated path list."),
  ),
  'HistoricalDataPathList?': type(HistoricalDataPathListSchema).and(
    type('unknown').describe("The config's historical data path list."),
  ),
}).describe('An auto detection source config.')

export type AutoDetectionS3SourceConfig = typeof AutoDetectionS3SourceConfigSchema.infer

export const UUIDSchema = type('string')
  .and(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/)
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type UUID = typeof UUIDSchema.infer

export const ScoreSchema = type('number >= 0 & number <= 100')

export type Score = typeof ScoreSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const DimensionValueContributionSchema = type({
  'DimensionValue?': type(DimensionValueSchema).and(
    type('unknown').describe('The value of the dimension.'),
  ),
  'ContributionScore?': type(ScoreSchema).and(
    type('unknown').describe('The severity score of the value.'),
  ),
}).describe('The severity of a value of a dimension that contributed to an anomaly.')

export type DimensionValueContribution = typeof DimensionValueContributionSchema.infer

export const DimensionValueContributionListSchema = type(DimensionValueContributionSchema).array()

export type DimensionValueContributionList = typeof DimensionValueContributionListSchema.infer

export const DimensionContributionSchema = type({
  'DimensionName?': type(ColumnNameSchema).and(
    type('unknown').describe('The name of the dimension.'),
  ),
  'DimensionValueContributionList?': type(DimensionValueContributionListSchema).and(
    type('unknown').describe('A list of dimension values that contributed to the anomaly.'),
  ),
}).describe('Details about a dimension that contributed to an anomaly.')

export type DimensionContribution = typeof DimensionContributionSchema.infer

export const DimensionContributionListSchema = type(DimensionContributionSchema).array()

export type DimensionContributionList = typeof DimensionContributionListSchema.infer

export const ContributionMatrixSchema = type({
  'DimensionContributionList?': type(DimensionContributionListSchema).and(
    type('unknown').describe('A list of contributing dimensions.'),
  ),
}).describe('Details about dimensions that contributed to an anomaly.')

export type ContributionMatrix = typeof ContributionMatrixSchema.infer

export const MetricLevelImpactSchema = type({
  'MetricName?': type(MetricNameSchema).and(type('unknown').describe('The name of the measure.')),
  'NumTimeSeries?': type(IntegerSchema).and(
    type('unknown').describe('The number of anomalous metrics for the measure.'),
  ),
  'ContributionMatrix?': type(ContributionMatrixSchema).and(
    type('unknown').describe('Details about the dimensions that contributed to the anomaly.'),
  ),
}).describe('Details about a measure affected by an anomaly.')

export type MetricLevelImpact = typeof MetricLevelImpactSchema.infer

export const MetricLevelImpactListSchema = type(MetricLevelImpactSchema).array()

export type MetricLevelImpactList = typeof MetricLevelImpactListSchema.infer

export const AnomalyGroupSchema = type({
  'StartTime?': type(TimestampStringSchema).and(
    type('unknown').describe('The start time for the group.'),
  ),
  'EndTime?': type(TimestampStringSchema).and(
    type('unknown').describe('The end time for the group.'),
  ),
  'AnomalyGroupId?': type(UUIDSchema).and(type('unknown').describe('The ID of the anomaly group.')),
  'AnomalyGroupScore?': type(ScoreSchema).and(
    type('unknown').describe('The severity score of the group.'),
  ),
  'PrimaryMetricName?': type(MetricNameSchema).and(
    type('unknown').describe('The name of the primary affected measure for the group.'),
  ),
  'MetricLevelImpactList?': type(MetricLevelImpactListSchema).and(
    type('unknown').describe('A list of measures affected by the anomaly.'),
  ),
}).describe('A group of anomalous metrics')

export type AnomalyGroup = typeof AnomalyGroupSchema.infer

export const GetAnomalyGroupResponseSchema = type({
  'AnomalyGroup?': type(AnomalyGroupSchema).and(
    type('unknown').describe('Details about the anomaly group.'),
  ),
})

export type GetAnomalyGroupResponse = typeof GetAnomalyGroupResponseSchema.infer

export const DataQualityMetricTypeSchema = type(
  "'COLUMN_COMPLETENESS' | 'DIMENSION_UNIQUENESS' | 'TIME_SERIES_COUNT' | 'ROWS_PROCESSED' | 'ROWS_PARTIAL_COMPLIANCE' | 'INVALID_ROWS_COMPLIANCE' | 'BACKTEST_TRAINING_DATA_START_TIME_STAMP' | 'BACKTEST_TRAINING_DATA_END_TIME_STAMP' | 'BACKTEST_INFERENCE_DATA_START_TIME_STAMP' | 'BACKTEST_INFERENCE_DATA_END_TIME_STAMP'",
)

export type DataQualityMetricType = typeof DataQualityMetricTypeSchema.infer

export const DataQualityMetricDescriptionSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DataQualityMetricDescription = typeof DataQualityMetricDescriptionSchema.infer

export const RelatedColumnNameSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type RelatedColumnName = typeof RelatedColumnNameSchema.infer

export const DoubleSchema = type('number')

export type Double = typeof DoubleSchema.infer

export const DataQualityMetricSchema = type({
  'MetricType?': type(DataQualityMetricTypeSchema).and(
    type('unknown').describe('The name of the data quality metric.'),
  ),
  'MetricDescription?': type(DataQualityMetricDescriptionSchema).and(
    type('unknown').describe('A description of the data quality metric.'),
  ),
  'RelatedColumnName?': type(RelatedColumnNameSchema).and(
    type('unknown').describe('The column that is being monitored.'),
  ),
  'MetricValue?': type(DoubleSchema).and(
    type('unknown').describe('The value of the data quality metric.'),
  ),
}).describe(
  'An array that describes a data quality metric. Each <code>DataQualityMetric</code> object contains the data quality metric name, its value, a description of the metric, and the affected column.',
)

export type DataQualityMetric = typeof DataQualityMetricSchema.infer

export const DataQualityMetricListSchema = type(DataQualityMetricSchema).array()

export type DataQualityMetricList = typeof DataQualityMetricListSchema.infer

export const MetricSetDataQualityMetricSchema = type({
  'MetricSetArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the data quality metric array.'),
  ),
  'DataQualityMetricList?': type(DataQualityMetricListSchema).and(
    type('unknown').describe(
      'The array of data quality metrics contained in the data quality metric set.',
    ),
  ),
}).describe(
  'An array of <code>DataQualityMetric</code> objects that describes one or more data quality metrics.',
)

export type MetricSetDataQualityMetric = typeof MetricSetDataQualityMetricSchema.infer

export const MetricSetDataQualityMetricListSchema = type(MetricSetDataQualityMetricSchema).array()

export type MetricSetDataQualityMetricList = typeof MetricSetDataQualityMetricListSchema.infer

export const AnomalyDetectorDataQualityMetricSchema = type({
  'StartTimestamp?': type(TimestampSchema).and(
    type('unknown').describe('The start time for the data quality metrics collection.'),
  ),
  'MetricSetDataQualityMetricList?': type(MetricSetDataQualityMetricListSchema).and(
    type('unknown').describe(
      'An array of <code>DataQualityMetricList</code> objects. Each object in the array contains information about a data quality metric.',
    ),
  ),
}).describe(
  'Aggregated details about the data quality metrics collected for the <code>AnomalyDetectorArn</code> provided in the <a>GetDataQualityMetrics</a> object.',
)

export type AnomalyDetectorDataQualityMetric = typeof AnomalyDetectorDataQualityMetricSchema.infer

export const AnomalyDetectorDataQualityMetricListSchema = type(
  AnomalyDetectorDataQualityMetricSchema,
).array()

export type AnomalyDetectorDataQualityMetricList =
  typeof AnomalyDetectorDataQualityMetricListSchema.infer

export const GetDataQualityMetricsResponseSchema = type({
  'AnomalyDetectorDataQualityMetricList?': type(AnomalyDetectorDataQualityMetricListSchema).and(
    type('unknown').describe(
      'A list of the data quality metrics for the <code>AnomalyDetectorArn</code> that you requested.',
    ),
  ),
})

export type GetDataQualityMetricsResponse = typeof GetDataQualityMetricsResponseSchema.infer

export const TimeSeriesIdSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length <= 520 || ctx.mustBe('at most 520 characters'))

export type TimeSeriesId = typeof TimeSeriesIdSchema.infer

export const TimeSeriesFeedbackSchema = type({
  'TimeSeriesId?': type(TimeSeriesIdSchema).and(type('unknown').describe('The ID of the metric.')),
  'IsAnomaly?': type(BooleanSchema).and(
    type('unknown').describe('Feedback on whether the metric is a legitimate anomaly.'),
  ),
}).describe('Details about feedback submitted for an anomalous metric.')

export type TimeSeriesFeedback = typeof TimeSeriesFeedbackSchema.infer

export const TimeSeriesFeedbackListSchema = type(TimeSeriesFeedbackSchema).array()

export type TimeSeriesFeedbackList = typeof TimeSeriesFeedbackListSchema.infer

export const GetFeedbackResponseSchema = type({
  'AnomalyGroupTimeSeriesFeedback?': type(TimeSeriesFeedbackListSchema).and(
    type('unknown').describe('Feedback for an anomalous metric.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe("The pagination token that's included if more results are available."),
  ),
})

export type GetFeedbackResponse = typeof GetFeedbackResponseSchema.infer

export const HeaderValueSchema = type('string')

export type HeaderValue = typeof HeaderValueSchema.infer

export const HeaderValueListSchema = type(HeaderValueSchema).array()

export type HeaderValueList = typeof HeaderValueListSchema.infer

export const DataItemSchema = type('string')

export type DataItem = typeof DataItemSchema.infer

export const SampleRowSchema = type(DataItemSchema).array()

export type SampleRow = typeof SampleRowSchema.infer

export const SampleRowsSchema = type(SampleRowSchema).array()

export type SampleRows = typeof SampleRowsSchema.infer

export const GetSampleDataResponseSchema = type({
  'HeaderValues?': type(HeaderValueListSchema).and(
    type('unknown').describe('A list of header labels for the records.'),
  ),
  'SampleRows?': type(SampleRowsSchema).and(type('unknown').describe('A list of records.')),
})

export type GetSampleDataResponse = typeof GetSampleDataResponseSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMap = typeof TagMapSchema.infer

export const AlertSummarySchema = type({
  'AlertArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the alert.')),
  'AnomalyDetectorArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the detector to which the alert is attached.'),
  ),
  'AlertName?': type(AlertNameSchema).and(type('unknown').describe('The name of the alert.')),
  'AlertSensitivityThreshold?': type(SensitivityThresholdSchema).and(
    type('unknown').describe('The minimum severity for an anomaly to trigger the alert.'),
  ),
  'AlertType?': type(AlertTypeSchema).and(type('unknown').describe('The type of the alert.')),
  'AlertStatus?': type(AlertStatusSchema).and(type('unknown').describe('The status of the alert.')),
  'LastModificationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the alert was last modified.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the alert was created.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The alert\'s <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a>.',
    ),
  ),
}).describe("Provides a summary of an alert's configuration.")

export type AlertSummary = typeof AlertSummarySchema.infer

export const AlertSummaryListSchema = type(AlertSummarySchema).array()

export type AlertSummaryList = typeof AlertSummaryListSchema.infer

export const ListAlertsResponseSchema = type({
  'AlertSummaryList?': type(AlertSummaryListSchema).and(
    type('unknown').describe('Contains information about an alert.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, the service returns this token. To retrieve the next set of results, use this token in the next request.',
    ),
  ),
})

export type ListAlertsResponse = typeof ListAlertsResponseSchema.infer

export const AnomalyDetectorSummarySchema = type({
  'AnomalyDetectorArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the detector.')),
  'AnomalyDetectorName?': type(AnomalyDetectorNameSchema).and(
    type('unknown').describe('The name of the detector.'),
  ),
  'AnomalyDetectorDescription?': type(AnomalyDetectorDescriptionSchema).and(
    type('unknown').describe('A description of the detector.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the detector was created.'),
  ),
  'LastModificationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the detector was last modified.'),
  ),
  'Status?': type(AnomalyDetectorStatusSchema).and(
    type('unknown').describe('The status of detector.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The detector\'s <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a>.',
    ),
  ),
}).describe('Contains information about an an anomaly detector.')

export type AnomalyDetectorSummary = typeof AnomalyDetectorSummarySchema.infer

export const AnomalyDetectorSummaryListSchema = type(AnomalyDetectorSummarySchema).array()

export type AnomalyDetectorSummaryList = typeof AnomalyDetectorSummaryListSchema.infer

export const ListAnomalyDetectorsResponseSchema = type({
  'AnomalyDetectorSummaryList?': type(AnomalyDetectorSummaryListSchema).and(
    type('unknown').describe('A list of anomaly detectors in the account in the current region.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, the service returns this token. To retrieve the next set of results, use the token in the next request.',
    ),
  ),
})

export type ListAnomalyDetectorsResponse = typeof ListAnomalyDetectorsResponseSchema.infer

export const RelationshipTypeSchema = type(
  "'CAUSE_OF_INPUT_ANOMALY_GROUP' | 'EFFECT_OF_INPUT_ANOMALY_GROUP'",
)

export type RelationshipType = typeof RelationshipTypeSchema.infer

export const MetricChangePercentageSchema = type('number >= 0 & number <= 100')

export type MetricChangePercentage = typeof MetricChangePercentageSchema.infer

export const InterMetricImpactDetailsSchema = type({
  'MetricName?': type(MetricNameSchema).and(type('unknown').describe('The name of the measure.')),
  'AnomalyGroupId?': type(UUIDSchema).and(type('unknown').describe('The ID of the anomaly group.')),
  'RelationshipType?': type(RelationshipTypeSchema).and(
    type('unknown').describe(
      'Whether a measure is a potential cause of the anomaly group (<code>CAUSE_OF_INPUT_ANOMALY_GROUP</code>), or whether the measure is impacted by the anomaly group (<code>EFFECT_OF_INPUT_ANOMALY_GROUP</code>).',
    ),
  ),
  'ContributionPercentage?': type(MetricChangePercentageSchema).and(
    type('unknown').describe(
      'For potential causes (<code>CAUSE_OF_INPUT_ANOMALY_GROUP</code>), the percentage contribution the measure has in causing the anomalies.',
    ),
  ),
}).describe(
  '<p>Aggregated details about the measures contributing to the anomaly group, and the measures potentially impacted by the anomaly group.</p> <p/>',
)

export type InterMetricImpactDetails = typeof InterMetricImpactDetailsSchema.infer

export const InterMetricImpactListSchema = type(InterMetricImpactDetailsSchema).array()

export type InterMetricImpactList = typeof InterMetricImpactListSchema.infer

export const ListAnomalyGroupRelatedMetricsResponseSchema = type({
  'InterMetricImpactList?': type(InterMetricImpactListSchema).and(
    type('unknown').describe(
      'Aggregated details about the measures contributing to the anomaly group, and the measures potentially impacted by the anomaly group.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe("The pagination token that's included if more results are available."),
  ),
})

export type ListAnomalyGroupRelatedMetricsResponse =
  typeof ListAnomalyGroupRelatedMetricsResponseSchema.infer

export const AnomalyGroupSummarySchema = type({
  'StartTime?': type(TimestampStringSchema).and(
    type('unknown').describe('The start time for the group.'),
  ),
  'EndTime?': type(TimestampStringSchema).and(
    type('unknown').describe('The end time for the group.'),
  ),
  'AnomalyGroupId?': type(UUIDSchema).and(type('unknown').describe('The ID of the anomaly group.')),
  'AnomalyGroupScore?': type(ScoreSchema).and(
    type('unknown').describe('The severity score of the group.'),
  ),
  'PrimaryMetricName?': type(MetricNameSchema).and(
    type('unknown').describe('The name of the primary affected measure for the group.'),
  ),
}).describe('Details about a group of anomalous metrics.')

export type AnomalyGroupSummary = typeof AnomalyGroupSummarySchema.infer

export const AnomalyGroupSummaryListSchema = type(AnomalyGroupSummarySchema).array()

export type AnomalyGroupSummaryList = typeof AnomalyGroupSummaryListSchema.infer

export const ItemizedMetricStatsSchema = type({
  'MetricName?': type(ColumnNameSchema).and(type('unknown').describe('The name of the measure.')),
  'OccurrenceCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of times that the measure appears.'),
  ),
}).describe('Aggregated statistics about a measure affected by an anomaly.')

export type ItemizedMetricStats = typeof ItemizedMetricStatsSchema.infer

export const ItemizedMetricStatsListSchema = type(ItemizedMetricStatsSchema).array()

export type ItemizedMetricStatsList = typeof ItemizedMetricStatsListSchema.infer

export const AnomalyGroupStatisticsSchema = type({
  'EvaluationStartDate?': type(TimestampStringSchema).and(
    type('unknown').describe('The start of the time range that was searched.'),
  ),
  'TotalCount?': type(IntegerSchema).and(type('unknown').describe('The number of groups found.')),
  'ItemizedMetricStatsList?': type(ItemizedMetricStatsListSchema).and(
    type('unknown').describe('Statistics for individual metrics within the group.'),
  ),
}).describe('Aggregated statistics for a group of anomalous metrics.')

export type AnomalyGroupStatistics = typeof AnomalyGroupStatisticsSchema.infer

export const ListAnomalyGroupSummariesResponseSchema = type({
  'AnomalyGroupSummaryList?': type(AnomalyGroupSummaryListSchema).and(
    type('unknown').describe('A list of anomaly group summaries.'),
  ),
  'AnomalyGroupStatistics?': type(AnomalyGroupStatisticsSchema).and(
    type('unknown').describe('Aggregated details about the anomaly groups.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe("The pagination token that's included if more results are available."),
  ),
})

export type ListAnomalyGroupSummariesResponse = typeof ListAnomalyGroupSummariesResponseSchema.infer

export const TimestampListSchema = type(TimestampStringSchema).array()

export type TimestampList = typeof TimestampListSchema.infer

export const DimensionNameValueSchema = type({
  DimensionName: type(ColumnNameSchema).and(type('unknown').describe('The name of the dimension.')),
  DimensionValue: type(DimensionValueSchema).and(
    type('unknown').describe('The value of the dimension.'),
  ),
}).describe('A dimension name and value.')

export type DimensionNameValue = typeof DimensionNameValueSchema.infer

export const DimensionNameValueListSchema = type(DimensionNameValueSchema).array()

export type DimensionNameValueList = typeof DimensionNameValueListSchema.infer

export const MetricValueSchema = type('number')

export type MetricValue = typeof MetricValueSchema.infer

export const MetricValueListSchema = type(MetricValueSchema).array()

export type MetricValueList = typeof MetricValueListSchema.infer

export const TimeSeriesSchema = type({
  TimeSeriesId: type(TimeSeriesIdSchema).and(type('unknown').describe('The ID of the metric.')),
  DimensionList: type(DimensionNameValueListSchema).and(
    type('unknown').describe('The dimensions of the metric.'),
  ),
  MetricValueList: type(MetricValueListSchema).and(
    type('unknown').describe('The values for the metric.'),
  ),
}).describe(
  'Details about a metric. A metric is an aggregation of the values of a measure for a dimension value, such as <i>availability</i> in the <i>us-east-1</i> Region.',
)

export type TimeSeries = typeof TimeSeriesSchema.infer

export const TimeSeriesListSchema = type(TimeSeriesSchema).array()

export type TimeSeriesList = typeof TimeSeriesListSchema.infer

export const ListAnomalyGroupTimeSeriesResponseSchema = type({
  'AnomalyGroupId?': type(UUIDSchema).and(type('unknown').describe('The ID of the anomaly group.')),
  'MetricName?': type(MetricNameSchema).and(
    type('unknown').describe('The name of the measure field.'),
  ),
  'TimestampList?': type(TimestampListSchema).and(
    type('unknown').describe('Timestamps for the anomalous metrics.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe("The pagination token that's included if more results are available."),
  ),
  'TimeSeriesList?': type(TimeSeriesListSchema).and(
    type('unknown').describe('A list of anomalous metrics.'),
  ),
})

export type ListAnomalyGroupTimeSeriesResponse =
  typeof ListAnomalyGroupTimeSeriesResponseSchema.infer

export const MetricSetSummarySchema = type({
  'MetricSetArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the dataset.')),
  'AnomalyDetectorArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the detector to which the dataset belongs.'),
  ),
  'MetricSetDescription?': type(MetricSetDescriptionSchema).and(
    type('unknown').describe('The description of the dataset.'),
  ),
  'MetricSetName?': type(MetricSetNameSchema).and(
    type('unknown').describe('The name of the dataset.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the dataset was created.'),
  ),
  'LastModificationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the dataset was last modified.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'The dataset\'s <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a>.',
    ),
  ),
}).describe('Contains information about a dataset.')

export type MetricSetSummary = typeof MetricSetSummarySchema.infer

export const MetricSetSummaryListSchema = type(MetricSetSummarySchema).array()

export type MetricSetSummaryList = typeof MetricSetSummaryListSchema.infer

export const ListMetricSetsResponseSchema = type({
  'MetricSetSummaryList?': type(MetricSetSummaryListSchema).and(
    type('unknown').describe(
      'A list of the datasets in the AWS Region, with configuration details for each.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, the list call returns this token. To retrieve the next set of results, use the token in the next list request. ',
    ),
  ),
})

export type ListMetricSetsResponse = typeof ListMetricSetsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagMapSchema).and(type('unknown').describe("The resource's tags.")),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const PutFeedbackResponseSchema = type({})

export type PutFeedbackResponse = typeof PutFeedbackResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const UpdateAlertResponseSchema = type({
  'AlertArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the updated alert.')),
})

export type UpdateAlertResponse = typeof UpdateAlertResponseSchema.infer

export const UpdateAnomalyDetectorResponseSchema = type({
  'AnomalyDetectorArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the updated detector.'),
  ),
})

export type UpdateAnomalyDetectorResponse = typeof UpdateAnomalyDetectorResponseSchema.infer

export const UpdateMetricSetResponseSchema = type({
  'MetricSetArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the dataset.')),
})

export type UpdateMetricSetResponse = typeof UpdateMetricSetResponseSchema.infer

export const ActivateAnomalyDetectorRequestSchema = type({
  AnomalyDetectorArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the anomaly detector.'),
  ),
})

export type ActivateAnomalyDetectorRequest = typeof ActivateAnomalyDetectorRequestSchema.infer

export const AnomalyDetectorConfigSchema = type({
  'AnomalyDetectorFrequency?': type(FrequencySchema).and(
    type('unknown').describe('The frequency at which the detector analyzes its source data.'),
  ),
}).describe("Contains information about a detector's configuration.")

export type AnomalyDetectorConfig = typeof AnomalyDetectorConfigSchema.infer

export const AnomalyGroupTimeSeriesSchema = type({
  AnomalyGroupId: type(UUIDSchema).and(type('unknown').describe('The ID of the anomaly group.')),
  'TimeSeriesId?': type(TimeSeriesIdSchema).and(type('unknown').describe('The ID of the metric.')),
}).describe('An anomalous metric in an anomaly group.')

export type AnomalyGroupTimeSeries = typeof AnomalyGroupTimeSeriesSchema.infer

export const AnomalyGroupTimeSeriesFeedbackSchema = type({
  AnomalyGroupId: type(UUIDSchema).and(type('unknown').describe('The ID of the anomaly group.')),
  TimeSeriesId: type(TimeSeriesIdSchema).and(type('unknown').describe('The ID of the metric.')),
  IsAnomaly: type(BooleanSchema).and(
    type('unknown').describe('Feedback on whether the metric is a legitimate anomaly.'),
  ),
}).describe('Feedback for an anomalous metric.')

export type AnomalyGroupTimeSeriesFeedback = typeof AnomalyGroupTimeSeriesFeedbackSchema.infer

export const AutoDetectionMetricSourceSchema = type({
  'S3SourceConfig?': type(AutoDetectionS3SourceConfigSchema).and(
    type('unknown').describe("The source's source config."),
  ),
}).describe('An auto detection metric source.')

export type AutoDetectionMetricSource = typeof AutoDetectionMetricSourceSchema.infer

export const BackTestAnomalyDetectorRequestSchema = type({
  AnomalyDetectorArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
  ),
})

export type BackTestAnomalyDetectorRequest = typeof BackTestAnomalyDetectorRequestSchema.infer

export const CreateAlertRequestSchema = type({
  AlertName: type(AlertNameSchema).and(type('unknown').describe('The name of the alert.')),
  'AlertSensitivityThreshold?': type(SensitivityThresholdSchema).and(
    type('unknown').describe(
      'An integer from 0 to 100 specifying the alert sensitivity threshold.',
    ),
  ),
  'AlertDescription?': type(AlertDescriptionSchema).and(
    type('unknown').describe('A description of the alert.'),
  ),
  AnomalyDetectorArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the detector to which the alert is attached.'),
  ),
  Action: type(ActionSchema).and(
    type('unknown').describe('Action that will be triggered when there is an alert.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the alert.',
    ),
  ),
  'AlertFilters?': type(AlertFiltersSchema).and(
    type('unknown').describe(
      'The configuration of the alert filters, containing MetricList and DimensionFilterList.',
    ),
  ),
})

export type CreateAlertRequest = typeof CreateAlertRequestSchema.infer

export const CreateAnomalyDetectorRequestSchema = type({
  AnomalyDetectorName: type(AnomalyDetectorNameSchema).and(
    type('unknown').describe('The name of the detector.'),
  ),
  'AnomalyDetectorDescription?': type(AnomalyDetectorDescriptionSchema).and(
    type('unknown').describe('A description of the detector.'),
  ),
  AnomalyDetectorConfig: type(AnomalyDetectorConfigSchema).and(
    type('unknown').describe(
      'Contains information about the configuration of the anomaly detector.',
    ),
  ),
  'KmsKeyArn?': type(KmsKeyArnSchema).and(
    type('unknown').describe('The ARN of the KMS key to use to encrypt your data.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the anomaly detector.',
    ),
  ),
})

export type CreateAnomalyDetectorRequest = typeof CreateAnomalyDetectorRequestSchema.infer

export const CreateMetricSetRequestSchema = type({
  AnomalyDetectorArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the anomaly detector that will use the dataset.'),
  ),
  MetricSetName: type(MetricSetNameSchema).and(
    type('unknown').describe('The name of the dataset.'),
  ),
  'MetricSetDescription?': type(MetricSetDescriptionSchema).and(
    type('unknown').describe('A description of the dataset you are creating.'),
  ),
  MetricList: type(MetricListSchema).and(
    type('unknown').describe('A list of metrics that the dataset will contain.'),
  ),
  'Offset?': type(OffsetSchema).and(
    type('unknown').describe(
      'After an interval ends, the amount of seconds that the detector waits before importing data. Offset is only supported for S3, Redshift, Athena and datasources.',
    ),
  ),
  'TimestampColumn?': type(TimestampColumnSchema).and(
    type('unknown').describe(
      'Contains information about the column used for tracking time in your source data.',
    ),
  ),
  'DimensionList?': type(DimensionListSchema).and(
    type('unknown').describe('A list of the fields you want to treat as dimensions.'),
  ),
  'MetricSetFrequency?': type(FrequencySchema).and(
    type('unknown').describe(
      'The frequency with which the source data will be analyzed for anomalies.',
    ),
  ),
  MetricSource: type(MetricSourceSchema).and(
    type('unknown').describe(
      'Contains information about how the source data should be interpreted.',
    ),
  ),
  'Timezone?': type(TimezoneSchema).and(
    type('unknown').describe('The time zone in which your source data was recorded.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(
      'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the dataset.',
    ),
  ),
  'DimensionFilterList?': type(MetricSetDimensionFilterListSchema).and(
    type('unknown').describe(
      'A list of filters that specify which data is kept for anomaly detection.',
    ),
  ),
})

export type CreateMetricSetRequest = typeof CreateMetricSetRequestSchema.infer

export const DeactivateAnomalyDetectorRequestSchema = type({
  AnomalyDetectorArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
  ),
})

export type DeactivateAnomalyDetectorRequest = typeof DeactivateAnomalyDetectorRequestSchema.infer

export const DeleteAlertRequestSchema = type({
  AlertArn: type(ArnSchema).and(type('unknown').describe('The ARN of the alert to delete.')),
})

export type DeleteAlertRequest = typeof DeleteAlertRequestSchema.infer

export const DeleteAnomalyDetectorRequestSchema = type({
  AnomalyDetectorArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the detector to delete.'),
  ),
})

export type DeleteAnomalyDetectorRequest = typeof DeleteAnomalyDetectorRequestSchema.infer

export const DescribeAlertRequestSchema = type({
  AlertArn: type(ArnSchema).and(type('unknown').describe('The ARN of the alert to describe.')),
})

export type DescribeAlertRequest = typeof DescribeAlertRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResults = typeof MaxResultsSchema.infer

export const DescribeAnomalyDetectionExecutionsRequestSchema = type({
  AnomalyDetectorArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
  ),
  'Timestamp?': type(TimestampStringSchema).and(
    type('unknown').describe('The timestamp of the anomaly detection job.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The number of items to return in the response.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
    ),
  ),
})

export type DescribeAnomalyDetectionExecutionsRequest =
  typeof DescribeAnomalyDetectionExecutionsRequestSchema.infer

export const DescribeAnomalyDetectorRequestSchema = type({
  AnomalyDetectorArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the detector to describe.'),
  ),
})

export type DescribeAnomalyDetectorRequest = typeof DescribeAnomalyDetectorRequestSchema.infer

export const DescribeMetricSetRequestSchema = type({
  MetricSetArn: type(ArnSchema).and(type('unknown').describe('The ARN of the dataset.')),
})

export type DescribeMetricSetRequest = typeof DescribeMetricSetRequestSchema.infer

export const DetectMetricSetConfigRequestSchema = type({
  AnomalyDetectorArn: type(ArnSchema).and(type('unknown').describe('An anomaly detector ARN.')),
  AutoDetectionMetricSource: type(AutoDetectionMetricSourceSchema).and(
    type('unknown').describe('A data source.'),
  ),
})

export type DetectMetricSetConfigRequest = typeof DetectMetricSetConfigRequestSchema.infer

export const GetAnomalyGroupRequestSchema = type({
  AnomalyGroupId: type(UUIDSchema).and(type('unknown').describe('The ID of the anomaly group.')),
  AnomalyDetectorArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
  ),
})

export type GetAnomalyGroupRequest = typeof GetAnomalyGroupRequestSchema.infer

export const GetDataQualityMetricsRequestSchema = type({
  AnomalyDetectorArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the anomaly detector that you want to investigate.',
    ),
  ),
  'MetricSetArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of a specific data quality metric set.',
    ),
  ),
})

export type GetDataQualityMetricsRequest = typeof GetDataQualityMetricsRequestSchema.infer

export const GetFeedbackRequestSchema = type({
  AnomalyDetectorArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
  ),
  AnomalyGroupTimeSeriesFeedback: type(AnomalyGroupTimeSeriesSchema).and(
    type('unknown').describe('The anomalous metric and group ID.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
    ),
  ),
})

export type GetFeedbackRequest = typeof GetFeedbackRequestSchema.infer

export const SampleDataS3SourceConfigSchema = type({
  RoleArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the role.'),
  ),
  'TemplatedPathList?': type(TemplatedPathListSchema).and(
    type('unknown').describe('An array of strings containing the list of templated paths.'),
  ),
  'HistoricalDataPathList?': type(HistoricalDataPathListSchema).and(
    type('unknown').describe('An array of strings containing the historical set of data paths.'),
  ),
  FileFormatDescriptor: FileFormatDescriptorSchema,
}).describe('Contains information about the source configuration in Amazon S3.')

export type SampleDataS3SourceConfig = typeof SampleDataS3SourceConfigSchema.infer

export const GetSampleDataRequestSchema = type({
  'S3SourceConfig?': type(SampleDataS3SourceConfigSchema).and(
    type('unknown').describe('A datasource bucket in Amazon S3.'),
  ),
})

export type GetSampleDataRequest = typeof GetSampleDataRequestSchema.infer

export const ListAlertsRequestSchema = type({
  'AnomalyDetectorArn?': type(ArnSchema).and(
    type('unknown').describe("The ARN of the alert's detector."),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the result of the previous request is truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results that will be displayed by the request.',
    ),
  ),
})

export type ListAlertsRequest = typeof ListAlertsRequestSchema.infer

export const ListAnomalyDetectorsRequestSchema = type({
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
    ),
  ),
})

export type ListAnomalyDetectorsRequest = typeof ListAnomalyDetectorsRequestSchema.infer

export const ListAnomalyGroupRelatedMetricsRequestSchema = type({
  AnomalyDetectorArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
  ),
  AnomalyGroupId: type(UUIDSchema).and(type('unknown').describe('The ID of the anomaly group.')),
  'RelationshipTypeFilter?': type(RelationshipTypeSchema).and(
    type('unknown').describe(
      'Filter for potential causes (<code>CAUSE_OF_INPUT_ANOMALY_GROUP</code>) or downstream effects (<code>EFFECT_OF_INPUT_ANOMALY_GROUP</code>) of the anomaly group.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
    ),
  ),
})

export type ListAnomalyGroupRelatedMetricsRequest =
  typeof ListAnomalyGroupRelatedMetricsRequestSchema.infer

export const ListAnomalyGroupSummariesRequestSchema = type({
  AnomalyDetectorArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
  ),
  SensitivityThreshold: type(SensitivityThresholdSchema).and(
    type('unknown').describe('The minimum severity score for inclusion in the output.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
    ),
  ),
})

export type ListAnomalyGroupSummariesRequest = typeof ListAnomalyGroupSummariesRequestSchema.infer

export const ListAnomalyGroupTimeSeriesRequestSchema = type({
  AnomalyDetectorArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
  ),
  AnomalyGroupId: type(UUIDSchema).and(type('unknown').describe('The ID of the anomaly group.')),
  MetricName: type(MetricNameSchema).and(
    type('unknown').describe('The name of the measure field.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
    ),
  ),
})

export type ListAnomalyGroupTimeSeriesRequest = typeof ListAnomalyGroupTimeSeriesRequestSchema.infer

export const ListMetricSetsRequestSchema = type({
  'AnomalyDetectorArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the anomaly detector containing the metrics sets to list.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
    ),
  ),
})

export type ListMetricSetsRequest = typeof ListMetricSetsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const PutFeedbackRequestSchema = type({
  AnomalyDetectorArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
  ),
  AnomalyGroupTimeSeriesFeedback: type(AnomalyGroupTimeSeriesFeedbackSchema).and(
    type('unknown').describe('Feedback for an anomalous metric.'),
  ),
})

export type PutFeedbackRequest = typeof PutFeedbackRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(TagMapSchema).and(
    type('unknown').describe(
      'Tags to apply to the resource. Tag keys and values can contain letters, numbers, spaces, and the following symbols: <code>_.:/=+@-</code> ',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateAlertRequestSchema = type({
  AlertArn: type(ArnSchema).and(type('unknown').describe('The ARN of the alert to update.')),
  'AlertDescription?': type(AlertDescriptionSchema).and(
    type('unknown').describe('A description of the alert.'),
  ),
  'AlertSensitivityThreshold?': type(SensitivityThresholdSchema).and(
    type('unknown').describe(
      'An integer from 0 to 100 specifying the alert sensitivity threshold.',
    ),
  ),
  'Action?': type(ActionSchema).and(
    type('unknown').describe('Action that will be triggered when there is an alert.'),
  ),
  'AlertFilters?': type(AlertFiltersSchema).and(
    type('unknown').describe(
      'The configuration of the alert filters, containing MetricList and DimensionFilterList.',
    ),
  ),
})

export type UpdateAlertRequest = typeof UpdateAlertRequestSchema.infer

export const UpdateAnomalyDetectorRequestSchema = type({
  AnomalyDetectorArn: type(ArnSchema).and(
    type('unknown').describe('The ARN of the detector to update.'),
  ),
  'KmsKeyArn?': type(KmsKeyArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of an AWS KMS encryption key.'),
  ),
  'AnomalyDetectorDescription?': type(AnomalyDetectorDescriptionSchema).and(
    type('unknown').describe('The updated detector description.'),
  ),
  'AnomalyDetectorConfig?': type(AnomalyDetectorConfigSchema).and(
    type('unknown').describe(
      'Contains information about the configuration to which the detector will be updated.',
    ),
  ),
})

export type UpdateAnomalyDetectorRequest = typeof UpdateAnomalyDetectorRequestSchema.infer

export const UpdateMetricSetRequestSchema = type({
  MetricSetArn: type(ArnSchema).and(type('unknown').describe('The ARN of the dataset to update.')),
  'MetricSetDescription?': type(MetricSetDescriptionSchema).and(
    type('unknown').describe("The dataset's description."),
  ),
  'MetricList?': type(MetricListSchema).and(type('unknown').describe('The metric list.')),
  'Offset?': type(OffsetSchema).and(
    type('unknown').describe(
      'After an interval ends, the amount of seconds that the detector waits before importing data. Offset is only supported for S3, Redshift, Athena and datasources.',
    ),
  ),
  'TimestampColumn?': type(TimestampColumnSchema).and(
    type('unknown').describe('The timestamp column.'),
  ),
  'DimensionList?': type(DimensionListSchema).and(type('unknown').describe('The dimension list.')),
  'MetricSetFrequency?': type(FrequencySchema).and(
    type('unknown').describe("The dataset's interval."),
  ),
  'MetricSource?': MetricSourceSchema,
  'DimensionFilterList?': type(MetricSetDimensionFilterListSchema).and(
    type('unknown').describe(
      'Describes a list of filters for choosing specific dimensions and specific values. Each filter consists of the dimension and one of its values that you want to include. When multiple dimensions or values are specified, the dimensions are joined with an AND operation and the values are joined with an OR operation.',
    ),
  ),
})

export type UpdateMetricSetRequest = typeof UpdateMetricSetRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postActivateAnomalyDetectorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      AnomalyDetectorArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ARN of the anomaly detector.'),
    })['~standard'],
  },
  response: { '~standard': ActivateAnomalyDetectorResponseSchema['~standard'] },
})

export const postBackTestAnomalyDetectorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      AnomalyDetectorArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
    })['~standard'],
  },
  response: { '~standard': BackTestAnomalyDetectorResponseSchema['~standard'] },
})

export const postCreateAlertHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      AlertName: type('string')
        .and(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('The name of the alert.'),
      'AlertSensitivityThreshold?': type('number.integer >= 0 & number.integer <= 100').describe(
        'An integer from 0 to 100 specifying the alert sensitivity threshold.',
      ),
      'AlertDescription?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A description of the alert.'),
      AnomalyDetectorArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ARN of the detector to which the alert is attached.'),
      Action: type({
        'SNSConfiguration?': type(SNSConfigurationSchema).and(
          type('unknown').describe('A configuration for an Amazon SNS channel.'),
        ),
        'LambdaConfiguration?': type(LambdaConfigurationSchema).and(
          type('unknown').describe('A configuration for an AWS Lambda channel.'),
        ),
      }).describe(
        'A configuration that specifies the action to perform when anomalies are detected.',
      ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the alert.',
      ),
      'AlertFilters?': type({
        'MetricList?': type(MetricNameListSchema).and(
          type('unknown').describe('The list of measures that you want to get alerts for.'),
        ),
        'DimensionFilterList?': type(DimensionFilterListSchema).and(
          type('unknown').describe(
            'The list of DimensionFilter objects that are used for dimension-based filtering.',
          ),
        ),
      }).describe('The configuration of the alert filters.'),
    })['~standard'],
  },
  response: { '~standard': CreateAlertResponseSchema['~standard'] },
})

export const postCreateAnomalyDetectorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      AnomalyDetectorName: type('string')
        .and(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('The name of the detector.'),
      'AnomalyDetectorDescription?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A description of the detector.'),
      AnomalyDetectorConfig: type({
        'AnomalyDetectorFrequency?': type(FrequencySchema).and(
          type('unknown').describe('The frequency at which the detector analyzes its source data.'),
        ),
      }).describe("Contains information about a detector's configuration."),
      'KmsKeyArn?': type('string')
        .and(
          /arn:aws.*:kms:.*:[0-9]{12}:key\/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/,
        )
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the KMS key to use to encrypt your data.'),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the anomaly detector.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateAnomalyDetectorResponseSchema['~standard'] },
})

export const postCreateMetricSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      AnomalyDetectorArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ARN of the anomaly detector that will use the dataset.'),
      MetricSetName: type('string')
        .and(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('The name of the dataset.'),
      'MetricSetDescription?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A description of the dataset you are creating.'),
      MetricList: type(type(MetricSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('A list of metrics that the dataset will contain.'),
      'Offset?': type('number.integer >= 0 & number.integer <= 432000').describe(
        'After an interval ends, the amount of seconds that the detector waits before importing data. Offset is only supported for S3, Redshift, Athena and datasources.',
      ),
      'TimestampColumn?': type({
        'ColumnName?': type(ColumnNameSchema).and(
          type('unknown').describe('The name of the timestamp column.'),
        ),
        'ColumnFormat?': type(DateTimeFormatSchema).and(
          type('unknown').describe('The format of the timestamp column.'),
        ),
      }).describe(
        'Contains information about the column used to track time in a source data file.',
      ),
      'DimensionList?': type(type(ColumnNameSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('A list of the fields you want to treat as dimensions.'),
      'MetricSetFrequency?': type("'P1D' | 'PT1H' | 'PT10M' | 'PT5M'").describe(
        'The frequency with which the source data will be analyzed for anomalies.',
      ),
      MetricSource: type({
        'S3SourceConfig?': S3SourceConfigSchema,
        'AppFlowConfig?': type(AppFlowConfigSchema).and(
          type('unknown').describe('Details about an AppFlow datasource.'),
        ),
        'CloudWatchConfig?': type(CloudWatchConfigSchema).and(
          type('unknown').describe('Details about an Amazon CloudWatch monitoring datasource.'),
        ),
        'RDSSourceConfig?': type(RDSSourceConfigSchema).and(
          type('unknown').describe(
            'Details about an Amazon Relational Database Service (RDS) datasource.',
          ),
        ),
        'RedshiftSourceConfig?': type(RedshiftSourceConfigSchema).and(
          type('unknown').describe('Details about an Amazon Redshift database datasource.'),
        ),
        'AthenaSourceConfig?': type(AthenaSourceConfigSchema).and(
          type('unknown').describe('Details about an Amazon Athena datasource.'),
        ),
      }).describe('Contains information about source data used to generate metrics.'),
      'Timezone?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
        .describe('The time zone in which your source data was recorded.'),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the dataset.',
      ),
      'DimensionFilterList?': type(MetricSetDimensionFilterSchema)
        .array()
        .describe('A list of filters that specify which data is kept for anomaly detection.'),
    })['~standard'],
  },
  response: { '~standard': CreateMetricSetResponseSchema['~standard'] },
})

export const postDeactivateAnomalyDetectorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      AnomalyDetectorArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
    })['~standard'],
  },
  response: { '~standard': DeactivateAnomalyDetectorResponseSchema['~standard'] },
})

export const postDeleteAlertHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      AlertArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ARN of the alert to delete.'),
    })['~standard'],
  },
  response: { '~standard': DeleteAlertResponseSchema['~standard'] },
})

export const postDeleteAnomalyDetectorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      AnomalyDetectorArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ARN of the detector to delete.'),
    })['~standard'],
  },
  response: { '~standard': DeleteAnomalyDetectorResponseSchema['~standard'] },
})

export const postDescribeAlertHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      AlertArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ARN of the alert to describe.'),
    })['~standard'],
  },
  response: { '~standard': DescribeAlertResponseSchema['~standard'] },
})

export const postDescribeAnomalyDetectionExecutionsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      AnomalyDetectorArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
      'Timestamp?': type('string')
        .and(
          /^([12]\d{3})-(1[0-2]|0[1-9])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):([0-5]\d):([0-5]\d)(Z|(\+|\-)(0\d|1[0-2]):([0-5]\d)(\[[[:alnum:]\/\_]+\])?)$/,
        )
        .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
        .describe('The timestamp of the anomaly detection job.'),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The number of items to return in the response.',
      ),
      'NextToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
        .describe(
          "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
        ),
    })['~standard'],
  },
  response: { '~standard': DescribeAnomalyDetectionExecutionsResponseSchema['~standard'] },
})

export const postDescribeAnomalyDetectorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      AnomalyDetectorArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ARN of the detector to describe.'),
    })['~standard'],
  },
  response: { '~standard': DescribeAnomalyDetectorResponseSchema['~standard'] },
})

export const postDescribeMetricSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      MetricSetArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ARN of the dataset.'),
    })['~standard'],
  },
  response: { '~standard': DescribeMetricSetResponseSchema['~standard'] },
})

export const postDetectMetricSetConfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      AnomalyDetectorArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('An anomaly detector ARN.'),
      AutoDetectionMetricSource: type({
        'S3SourceConfig?': type(AutoDetectionS3SourceConfigSchema).and(
          type('unknown').describe("The source's source config."),
        ),
      }).describe('An auto detection metric source.'),
    })['~standard'],
  },
  response: { '~standard': DetectMetricSetConfigResponseSchema['~standard'] },
})

export const postGetAnomalyGroupHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      AnomalyGroupId: type('string')
        .and(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/)
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('The ID of the anomaly group.'),
      AnomalyDetectorArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
    })['~standard'],
  },
  response: { '~standard': GetAnomalyGroupResponseSchema['~standard'] },
})

export const postGetDataQualityMetricsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      AnomalyDetectorArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the anomaly detector that you want to investigate.',
        ),
      'MetricSetArn?': type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The Amazon Resource Name (ARN) of a specific data quality metric set.'),
    })['~standard'],
  },
  response: { '~standard': GetDataQualityMetricsResponseSchema['~standard'] },
})

export const postGetFeedbackHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      AnomalyDetectorArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
      AnomalyGroupTimeSeriesFeedback: type({
        'AnomalyGroupId?': type(UUIDSchema).and(
          type('unknown').describe('The ID of the anomaly group.'),
        ),
        'TimeSeriesId?': type(TimeSeriesIdSchema).and(
          type('unknown').describe('The ID of the metric.'),
        ),
      }).describe('An anomalous metric in an anomaly group.'),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The maximum number of results to return.',
      ),
      'NextToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
        .describe(
          "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
        ),
    })['~standard'],
  },
  response: { '~standard': GetFeedbackResponseSchema['~standard'] },
})

export const postGetSampleDataHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'S3SourceConfig?': type({
        'RoleArn?': type(ArnSchema).and(
          type('unknown').describe('The Amazon Resource Name (ARN) of the role.'),
        ),
        'TemplatedPathList?': type(TemplatedPathListSchema).and(
          type('unknown').describe('An array of strings containing the list of templated paths.'),
        ),
        'HistoricalDataPathList?': type(HistoricalDataPathListSchema).and(
          type('unknown').describe(
            'An array of strings containing the historical set of data paths.',
          ),
        ),
        'FileFormatDescriptor?': FileFormatDescriptorSchema,
      }).describe('Contains information about the source configuration in Amazon S3.'),
    })['~standard'],
  },
  response: { '~standard': GetSampleDataResponseSchema['~standard'] },
})

export const postListAlertsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'AnomalyDetectorArn?': type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The ARN of the alert's detector."),
      'NextToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
        .describe(
          'If the result of the previous request is truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The maximum number of results that will be displayed by the request.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListAlertsResponseSchema['~standard'] },
})

export const postListAnomalyDetectorsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The maximum number of results to return.',
      ),
      'NextToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
        .describe(
          'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        ),
    })['~standard'],
  },
  response: { '~standard': ListAnomalyDetectorsResponseSchema['~standard'] },
})

export const postListAnomalyGroupRelatedMetricsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      AnomalyDetectorArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
      AnomalyGroupId: type('string')
        .and(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/)
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('The ID of the anomaly group.'),
      'RelationshipTypeFilter?': type(
        "'CAUSE_OF_INPUT_ANOMALY_GROUP' | 'EFFECT_OF_INPUT_ANOMALY_GROUP'",
      ).describe(
        'Filter for potential causes (<code>CAUSE_OF_INPUT_ANOMALY_GROUP</code>) or downstream effects (<code>EFFECT_OF_INPUT_ANOMALY_GROUP</code>) of the anomaly group.',
      ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The maximum number of results to return.',
      ),
      'NextToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
        .describe(
          "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
        ),
    })['~standard'],
  },
  response: { '~standard': ListAnomalyGroupRelatedMetricsResponseSchema['~standard'] },
})

export const postListAnomalyGroupSummariesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      AnomalyDetectorArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
      SensitivityThreshold: type('number.integer >= 0 & number.integer <= 100').describe(
        'The minimum severity score for inclusion in the output.',
      ),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The maximum number of results to return.',
      ),
      'NextToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
        .describe(
          "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
        ),
    })['~standard'],
  },
  response: { '~standard': ListAnomalyGroupSummariesResponseSchema['~standard'] },
})

export const postListAnomalyGroupTimeSeriesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      AnomalyDetectorArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
      AnomalyGroupId: type('string')
        .and(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/)
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('The ID of the anomaly group.'),
      MetricName: type('string')
        .and(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The name of the measure field.'),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The maximum number of results to return.',
      ),
      'NextToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
        .describe(
          "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
        ),
    })['~standard'],
  },
  response: { '~standard': ListAnomalyGroupTimeSeriesResponseSchema['~standard'] },
})

export const postListMetricSetsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'AnomalyDetectorArn?': type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ARN of the anomaly detector containing the metrics sets to list.'),
      'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The maximum number of results to return.',
      ),
      'NextToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
        .describe(
          'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        ),
    })['~standard'],
  },
  response: { '~standard': ListMetricSetsResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      tags: type({ '[string]': TagValueSchema }).describe(
        'Tags to apply to the resource. Tag keys and values can contain letters, numbers, spaces, and the following symbols: <code>_.:/=+@-</code> ',
      ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50')),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postPutFeedbackHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      AnomalyDetectorArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The Amazon Resource Name (ARN) of the anomaly detector.'),
      AnomalyGroupTimeSeriesFeedback: type({
        'AnomalyGroupId?': type(UUIDSchema).and(
          type('unknown').describe('The ID of the anomaly group.'),
        ),
        'TimeSeriesId?': type(TimeSeriesIdSchema).and(
          type('unknown').describe('The ID of the metric.'),
        ),
        'IsAnomaly?': type(BooleanSchema).and(
          type('unknown').describe('Feedback on whether the metric is a legitimate anomaly.'),
        ),
      }).describe('Feedback for an anomalous metric.'),
    })['~standard'],
  },
  response: { '~standard': PutFeedbackResponseSchema['~standard'] },
})

export const postUpdateAlertHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      AlertArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ARN of the alert to update.'),
      'AlertDescription?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A description of the alert.'),
      'AlertSensitivityThreshold?': type('number.integer >= 0 & number.integer <= 100').describe(
        'An integer from 0 to 100 specifying the alert sensitivity threshold.',
      ),
      'Action?': type({
        'SNSConfiguration?': type(SNSConfigurationSchema).and(
          type('unknown').describe('A configuration for an Amazon SNS channel.'),
        ),
        'LambdaConfiguration?': type(LambdaConfigurationSchema).and(
          type('unknown').describe('A configuration for an AWS Lambda channel.'),
        ),
      }).describe(
        'A configuration that specifies the action to perform when anomalies are detected.',
      ),
      'AlertFilters?': type({
        'MetricList?': type(MetricNameListSchema).and(
          type('unknown').describe('The list of measures that you want to get alerts for.'),
        ),
        'DimensionFilterList?': type(DimensionFilterListSchema).and(
          type('unknown').describe(
            'The list of DimensionFilter objects that are used for dimension-based filtering.',
          ),
        ),
      }).describe('The configuration of the alert filters.'),
    })['~standard'],
  },
  response: { '~standard': UpdateAlertResponseSchema['~standard'] },
})

export const postUpdateAnomalyDetectorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      AnomalyDetectorArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ARN of the detector to update.'),
      'KmsKeyArn?': type('string')
        .and(
          /arn:aws.*:kms:.*:[0-9]{12}:key\/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/,
        )
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The Amazon Resource Name (ARN) of an AWS KMS encryption key.'),
      'AnomalyDetectorDescription?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The updated detector description.'),
      'AnomalyDetectorConfig?': type({
        'AnomalyDetectorFrequency?': type(FrequencySchema).and(
          type('unknown').describe('The frequency at which the detector analyzes its source data.'),
        ),
      }).describe("Contains information about a detector's configuration."),
    })['~standard'],
  },
  response: { '~standard': UpdateAnomalyDetectorResponseSchema['~standard'] },
})

export const postUpdateMetricSetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      MetricSetArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ARN of the dataset to update.'),
      'MetricSetDescription?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The dataset's description."),
      'MetricList?': type(type(MetricSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('The metric list.'),
      'Offset?': type('number.integer >= 0 & number.integer <= 432000').describe(
        'After an interval ends, the amount of seconds that the detector waits before importing data. Offset is only supported for S3, Redshift, Athena and datasources.',
      ),
      'TimestampColumn?': type({
        'ColumnName?': type(ColumnNameSchema).and(
          type('unknown').describe('The name of the timestamp column.'),
        ),
        'ColumnFormat?': type(DateTimeFormatSchema).and(
          type('unknown').describe('The format of the timestamp column.'),
        ),
      }).describe(
        'Contains information about the column used to track time in a source data file.',
      ),
      'DimensionList?': type(type(ColumnNameSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('The dimension list.'),
      'MetricSetFrequency?': type("'P1D' | 'PT1H' | 'PT10M' | 'PT5M'").describe(
        "The dataset's interval.",
      ),
      'MetricSource?': type({
        'S3SourceConfig?': S3SourceConfigSchema,
        'AppFlowConfig?': type(AppFlowConfigSchema).and(
          type('unknown').describe('Details about an AppFlow datasource.'),
        ),
        'CloudWatchConfig?': type(CloudWatchConfigSchema).and(
          type('unknown').describe('Details about an Amazon CloudWatch monitoring datasource.'),
        ),
        'RDSSourceConfig?': type(RDSSourceConfigSchema).and(
          type('unknown').describe(
            'Details about an Amazon Relational Database Service (RDS) datasource.',
          ),
        ),
        'RedshiftSourceConfig?': type(RedshiftSourceConfigSchema).and(
          type('unknown').describe('Details about an Amazon Redshift database datasource.'),
        ),
        'AthenaSourceConfig?': type(AthenaSourceConfigSchema).and(
          type('unknown').describe('Details about an Amazon Athena datasource.'),
        ),
      }).describe('Contains information about source data used to generate metrics.'),
      'DimensionFilterList?': type(MetricSetDimensionFilterSchema)
        .array()
        .describe(
          'Describes a list of filters for choosing specific dimensions and specific values. Each filter consists of the dimension and one of its values that you want to include. When multiple dimensions or values are specified, the dimensions are joined with an AND operation and the values are joined with an OR operation.',
        ),
    })['~standard'],
  },
  response: { '~standard': UpdateMetricSetResponseSchema['~standard'] },
})
