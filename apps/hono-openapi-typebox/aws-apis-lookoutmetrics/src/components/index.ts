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

export const ActivateAnomalyDetectorResponseSchema = Type.Object(
  {},
  { ref: 'ActivateAnomalyDetectorResponse' },
)

export type ActivateAnomalyDetectorResponse = Static<typeof ActivateAnomalyDetectorResponseSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const TooManyRequestsExceptionSchema = Type.Any({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const BackTestAnomalyDetectorResponseSchema = Type.Object(
  {},
  { ref: 'BackTestAnomalyDetectorResponse' },
)

export type BackTestAnomalyDetectorResponse = Static<typeof BackTestAnomalyDetectorResponseSchema>

export const ArnSchema = Type.String({
  ref: 'Arn',
  pattern: 'arn:([a-z\\d-]+):.*:.*:.*:.+',
  maxLength: 256,
})

export type Arn = Static<typeof ArnSchema>

export const CreateAlertResponseSchema = Type.Object(
  {
    AlertArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the alert.' })]),
    ),
  },
  { ref: 'CreateAlertResponse' },
)

export type CreateAlertResponse = Static<typeof CreateAlertResponseSchema>

export const SnsFormatSchema = Type.Union(
  [Type.Literal('LONG_TEXT'), Type.Literal('SHORT_TEXT'), Type.Literal('JSON')],
  { ref: 'SnsFormat' },
)

export type SnsFormat = Static<typeof SnsFormatSchema>

export const SNSConfigurationSchema = Type.Object(
  {
    RoleArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the IAM role that has access to the target SNS topic.' }),
    ]),
    SnsTopicArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the target SNS topic.' }),
    ]),
    SnsFormat: Type.Optional(
      Type.Intersect([
        SnsFormatSchema,
        Type.Any({
          description:
            '<p>The format of the SNS topic.</p> <ul> <li> <p> <code>JSON</code> – Send JSON alerts with an anomaly ID and a link to the anomaly detail page. This is the default.</p> </li> <li> <p> <code>LONG_TEXT</code> – Send human-readable alerts with information about the impacted timeseries and a link to the anomaly detail page. We recommend this for email.</p> </li> <li> <p> <code>SHORT_TEXT</code> – Send human-readable alerts with a link to the anomaly detail page. We recommend this for SMS.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'SNSConfiguration',
    description:
      'Contains information about the SNS topic to which you want to send your alerts and the IAM role that has access to that topic.',
  },
)

export type SNSConfiguration = Static<typeof SNSConfigurationSchema>

export const LambdaConfigurationSchema = Type.Object(
  {
    RoleArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'The ARN of an IAM role that has permission to invoke the Lambda function.',
      }),
    ]),
    LambdaArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the Lambda function.' }),
    ]),
  },
  { ref: 'LambdaConfiguration', description: 'Contains information about a Lambda configuration.' },
)

export type LambdaConfiguration = Static<typeof LambdaConfigurationSchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const MetricNameSchema = Type.String({
  ref: 'MetricName',
  pattern: '^[a-zA-Z0-9][a-zA-Z0-9\\-_]*',
  maxLength: 256,
})

export type MetricName = Static<typeof MetricNameSchema>

export const MetricNameListSchema = Type.Array(MetricNameSchema, {
  ref: 'MetricNameList',
  minItems: 1,
  maxItems: 5,
})

export type MetricNameList = Static<typeof MetricNameListSchema>

export const ColumnNameSchema = Type.String({
  ref: 'ColumnName',
  pattern: '^[a-zA-Z0-9][a-zA-Z0-9\\-_]*',
  minLength: 1,
  maxLength: 63,
})

export type ColumnName = Static<typeof ColumnNameSchema>

export const DimensionValueSchema = Type.String({ ref: 'DimensionValue' })

export type DimensionValue = Static<typeof DimensionValueSchema>

export const DimensionValueListSchema = Type.Array(DimensionValueSchema, {
  ref: 'DimensionValueList',
  minItems: 1,
  maxItems: 10,
})

export type DimensionValueList = Static<typeof DimensionValueListSchema>

export const DimensionFilterSchema = Type.Object(
  {
    DimensionName: Type.Optional(
      Type.Intersect([
        ColumnNameSchema,
        Type.Any({ description: 'The name of the dimension to filter on.' }),
      ]),
    ),
    DimensionValueList: Type.Optional(
      Type.Intersect([
        DimensionValueListSchema,
        Type.Any({
          description:
            'The list of values for the dimension specified in DimensionName that you want to filter on.',
        }),
      ]),
    ),
  },
  {
    ref: 'DimensionFilter',
    description: 'The dimension filter, containing DimensionName and DimensionValueList.',
  },
)

export type DimensionFilter = Static<typeof DimensionFilterSchema>

export const DimensionFilterListSchema = Type.Array(DimensionFilterSchema, {
  ref: 'DimensionFilterList',
  minItems: 1,
  maxItems: 5,
})

export type DimensionFilterList = Static<typeof DimensionFilterListSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const CreateAnomalyDetectorResponseSchema = Type.Object(
  {
    AnomalyDetectorArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the detector.' })]),
    ),
  },
  { ref: 'CreateAnomalyDetectorResponse' },
)

export type CreateAnomalyDetectorResponse = Static<typeof CreateAnomalyDetectorResponseSchema>

export const FrequencySchema = Type.Union(
  [Type.Literal('P1D'), Type.Literal('PT1H'), Type.Literal('PT10M'), Type.Literal('PT5M')],
  { ref: 'Frequency' },
)

export type Frequency = Static<typeof FrequencySchema>

export const CreateMetricSetResponseSchema = Type.Object(
  {
    MetricSetArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the dataset.' })]),
    ),
  },
  { ref: 'CreateMetricSetResponse' },
)

export type CreateMetricSetResponse = Static<typeof CreateMetricSetResponseSchema>

export const AggregationFunctionSchema = Type.Union([Type.Literal('AVG'), Type.Literal('SUM')], {
  ref: 'AggregationFunction',
})

export type AggregationFunction = Static<typeof AggregationFunctionSchema>

export const NamespaceSchema = Type.String({
  ref: 'Namespace',
  pattern: '[^:].*',
  minLength: 1,
  maxLength: 255,
})

export type Namespace = Static<typeof NamespaceSchema>

export const MetricSchema = Type.Object(
  {
    MetricName: Type.Intersect([
      ColumnNameSchema,
      Type.Any({ description: 'The name of the metric.' }),
    ]),
    AggregationFunction: Type.Intersect([
      AggregationFunctionSchema,
      Type.Any({ description: 'The function with which the metric is calculated.' }),
    ]),
    Namespace: Type.Optional(
      Type.Intersect([NamespaceSchema, Type.Any({ description: 'The namespace for the metric.' })]),
    ),
  },
  {
    ref: 'Metric',
    description:
      'A calculation made by contrasting a measure and a dimension from your source data.',
  },
)

export type Metric = Static<typeof MetricSchema>

export const DateTimeFormatSchema = Type.String({
  ref: 'DateTimeFormat',
  pattern: '.*\\S.*',
  maxLength: 63,
})

export type DateTimeFormat = Static<typeof DateTimeFormatSchema>

export const TemplatedPathSchema = Type.String({
  ref: 'TemplatedPath',
  pattern: '^s3://[a-zA-Z0-9_\\-\\/ {}=]+$',
  maxLength: 1024,
})

export type TemplatedPath = Static<typeof TemplatedPathSchema>

export const TemplatedPathListSchema = Type.Array(TemplatedPathSchema, {
  ref: 'TemplatedPathList',
  minItems: 1,
  maxItems: 1,
})

export type TemplatedPathList = Static<typeof TemplatedPathListSchema>

export const HistoricalDataPathSchema = Type.String({
  ref: 'HistoricalDataPath',
  pattern: '^s3://[a-z0-9].+$',
  maxLength: 1024,
})

export type HistoricalDataPath = Static<typeof HistoricalDataPathSchema>

export const HistoricalDataPathListSchema = Type.Array(HistoricalDataPathSchema, {
  ref: 'HistoricalDataPathList',
  minItems: 1,
  maxItems: 1,
})

export type HistoricalDataPathList = Static<typeof HistoricalDataPathListSchema>

export const CSVFileCompressionSchema = Type.Union([Type.Literal('NONE'), Type.Literal('GZIP')], {
  ref: 'CSVFileCompression',
})

export type CSVFileCompression = Static<typeof CSVFileCompressionSchema>

export const CharsetSchema = Type.String({
  ref: 'Charset',
  pattern: '^[a-zA-Z0-9][a-zA-Z0-9\\-_]*',
  maxLength: 63,
})

export type Charset = Static<typeof CharsetSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const DelimiterSchema = Type.String({ ref: 'Delimiter', pattern: '[^\\r\\n]', maxLength: 1 })

export type Delimiter = Static<typeof DelimiterSchema>

export const HeaderListSchema = Type.Array(ColumnNameSchema, { ref: 'HeaderList' })

export type HeaderList = Static<typeof HeaderListSchema>

export const QuoteSymbolSchema = Type.String({
  ref: 'QuoteSymbol',
  pattern: '[^\\r\\n]|^$',
  maxLength: 1,
})

export type QuoteSymbol = Static<typeof QuoteSymbolSchema>

export const CsvFormatDescriptorSchema = Type.Object(
  {
    FileCompression: Type.Optional(
      Type.Intersect([
        CSVFileCompressionSchema,
        Type.Any({ description: 'The level of compression of the source CSV file.' }),
      ]),
    ),
    Charset: Type.Optional(
      Type.Intersect([
        CharsetSchema,
        Type.Any({ description: 'The character set in which the source CSV file is written.' }),
      ]),
    ),
    ContainsHeader: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Whether or not the source CSV file contains a header.' }),
      ]),
    ),
    Delimiter: Type.Optional(
      Type.Intersect([
        DelimiterSchema,
        Type.Any({ description: 'The character used to delimit the source CSV file.' }),
      ]),
    ),
    HeaderList: Type.Optional(
      Type.Intersect([
        HeaderListSchema,
        Type.Any({ description: "A list of the source CSV file's headers, if any." }),
      ]),
    ),
    QuoteSymbol: Type.Optional(
      Type.Intersect([
        QuoteSymbolSchema,
        Type.Any({ description: 'The character used as a quote character.' }),
      ]),
    ),
  },
  {
    ref: 'CsvFormatDescriptor',
    description: 'Contains information about how a source CSV data file should be analyzed.',
  },
)

export type CsvFormatDescriptor = Static<typeof CsvFormatDescriptorSchema>

export const JsonFileCompressionSchema = Type.Union([Type.Literal('NONE'), Type.Literal('GZIP')], {
  ref: 'JsonFileCompression',
})

export type JsonFileCompression = Static<typeof JsonFileCompressionSchema>

export const JsonFormatDescriptorSchema = Type.Object(
  {
    FileCompression: Type.Optional(
      Type.Intersect([
        JsonFileCompressionSchema,
        Type.Any({ description: 'The level of compression of the source CSV file.' }),
      ]),
    ),
    Charset: Type.Optional(
      Type.Intersect([
        CharsetSchema,
        Type.Any({ description: 'The character set in which the source JSON file is written.' }),
      ]),
    ),
  },
  {
    ref: 'JsonFormatDescriptor',
    description: 'Contains information about how a source JSON data file should be analyzed.',
  },
)

export type JsonFormatDescriptor = Static<typeof JsonFormatDescriptorSchema>

export const FileFormatDescriptorSchema = Type.Object(
  {
    CsvFormatDescriptor: Type.Optional(
      Type.Intersect([
        CsvFormatDescriptorSchema,
        Type.Any({
          description: 'Contains information about how a source CSV data file should be analyzed.',
        }),
      ]),
    ),
    JsonFormatDescriptor: Type.Optional(
      Type.Intersect([
        JsonFormatDescriptorSchema,
        Type.Any({
          description: 'Contains information about how a source JSON data file should be analyzed.',
        }),
      ]),
    ),
  },
  {
    ref: 'FileFormatDescriptor',
    description: "Contains information about a source file's formatting.",
  },
)

export type FileFormatDescriptor = Static<typeof FileFormatDescriptorSchema>

export const S3SourceConfigSchema = Type.Object(
  {
    RoleArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARN of an IAM role that has read and write access permissions to the source S3 bucket.',
        }),
      ]),
    ),
    TemplatedPathList: Type.Optional(
      Type.Intersect([
        TemplatedPathListSchema,
        Type.Any({ description: 'A list of templated paths to the source files.' }),
      ]),
    ),
    HistoricalDataPathList: Type.Optional(
      Type.Intersect([
        HistoricalDataPathListSchema,
        Type.Any({ description: 'A list of paths to the historical data files.' }),
      ]),
    ),
    FileFormatDescriptor: Type.Optional(
      Type.Intersect([
        FileFormatDescriptorSchema,
        Type.Any({ description: "Contains information about a source file's formatting." }),
      ]),
    ),
  },
  {
    ref: 'S3SourceConfig',
    description:
      'Contains information about the configuration of the S3 bucket that contains source files.',
  },
)

export type S3SourceConfig = Static<typeof S3SourceConfigSchema>

export const FlowNameSchema = Type.String({
  ref: 'FlowName',
  pattern: '[a-zA-Z0-9][\\w!@#.-]+',
  maxLength: 256,
})

export type FlowName = Static<typeof FlowNameSchema>

export const AppFlowConfigSchema = Type.Object(
  {
    RoleArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'An IAM role that gives Amazon Lookout for Metrics permission to access the flow.',
        }),
      ]),
    ),
    FlowName: Type.Optional(
      Type.Intersect([FlowNameSchema, Type.Any({ description: ' name of the flow.' })]),
    ),
  },
  { ref: 'AppFlowConfig', description: 'Details about an Amazon AppFlow flow datasource.' },
)

export type AppFlowConfig = Static<typeof AppFlowConfigSchema>

export const BackTestConfigurationSchema = Type.Object(
  {
    RunBackTestMode: Type.Intersect([
      BooleanSchema,
      Type.Any({ description: 'Run a backtest instead of monitoring new data.' }),
    ]),
  },
  { ref: 'BackTestConfiguration', description: 'Settings for backtest mode.' },
)

export type BackTestConfiguration = Static<typeof BackTestConfigurationSchema>

export const CloudWatchConfigSchema = Type.Object(
  {
    RoleArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'An IAM role that gives Amazon Lookout for Metrics permission to access data in Amazon CloudWatch.',
        }),
      ]),
    ),
    BackTestConfiguration: Type.Optional(
      Type.Intersect([
        BackTestConfigurationSchema,
        Type.Any({ description: 'Settings for backtest mode.' }),
      ]),
    ),
  },
  { ref: 'CloudWatchConfig', description: 'Details about an Amazon CloudWatch datasource.' },
)

export type CloudWatchConfig = Static<typeof CloudWatchConfigSchema>

export const RDSDatabaseIdentifierSchema = Type.String({
  ref: 'RDSDatabaseIdentifier',
  pattern: '^[a-zA-Z](?!.*--)(?!.*-$)[0-9a-zA-Z\\-]*$',
  minLength: 1,
  maxLength: 63,
})

export type RDSDatabaseIdentifier = Static<typeof RDSDatabaseIdentifierSchema>

export const DatabaseHostSchema = Type.String({
  ref: 'DatabaseHost',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 253,
})

export type DatabaseHost = Static<typeof DatabaseHostSchema>

export const DatabasePortSchema = Type.Integer({ ref: 'DatabasePort', minimum: 1, maximum: 65535 })

export type DatabasePort = Static<typeof DatabasePortSchema>

export const PoirotSecretManagerArnSchema = Type.String({
  ref: 'PoirotSecretManagerArn',
  pattern: 'arn:([a-z\\d-]+):.*:.*:secret:AmazonLookoutMetrics-.+',
  maxLength: 256,
})

export type PoirotSecretManagerArn = Static<typeof PoirotSecretManagerArnSchema>

export const RDSDatabaseNameSchema = Type.String({
  ref: 'RDSDatabaseName',
  pattern: '[a-zA-Z0-9_.]+',
  minLength: 1,
  maxLength: 64,
})

export type RDSDatabaseName = Static<typeof RDSDatabaseNameSchema>

export const TableNameSchema = Type.String({
  ref: 'TableName',
  pattern: '^[a-zA-Z][a-zA-Z0-9_.]*$',
  minLength: 1,
  maxLength: 100,
})

export type TableName = Static<typeof TableNameSchema>

export const SubnetIdSchema = Type.String({
  ref: 'SubnetId',
  pattern: '[\\-0-9a-zA-Z]+',
  maxLength: 255,
})

export type SubnetId = Static<typeof SubnetIdSchema>

export const SubnetIdListSchema = Type.Array(SubnetIdSchema, { ref: 'SubnetIdList' })

export type SubnetIdList = Static<typeof SubnetIdListSchema>

export const SecurityGroupIdSchema = Type.String({
  ref: 'SecurityGroupId',
  pattern: '[-0-9a-zA-Z]+',
  minLength: 1,
  maxLength: 255,
})

export type SecurityGroupId = Static<typeof SecurityGroupIdSchema>

export const SecurityGroupIdListSchema = Type.Array(SecurityGroupIdSchema, {
  ref: 'SecurityGroupIdList',
})

export type SecurityGroupIdList = Static<typeof SecurityGroupIdListSchema>

export const VpcConfigurationSchema = Type.Object(
  {
    SubnetIdList: Type.Intersect([
      SubnetIdListSchema,
      Type.Any({
        description:
          'An array of strings containing the Amazon VPC subnet IDs (e.g., <code>subnet-0bb1c79de3EXAMPLE</code>.',
      }),
    ]),
    SecurityGroupIdList: Type.Intersect([
      SecurityGroupIdListSchema,
      Type.Any({ description: 'An array of strings containing the list of security groups.' }),
    ]),
  },
  {
    ref: 'VpcConfiguration',
    description: 'Contains configuration information about the Amazon Virtual Private Cloud (VPC).',
  },
)

export type VpcConfiguration = Static<typeof VpcConfigurationSchema>

export const RDSSourceConfigSchema = Type.Object(
  {
    DBInstanceIdentifier: Type.Optional(
      Type.Intersect([
        RDSDatabaseIdentifierSchema,
        Type.Any({ description: 'A string identifying the database instance.' }),
      ]),
    ),
    DatabaseHost: Type.Optional(
      Type.Intersect([
        DatabaseHostSchema,
        Type.Any({ description: 'The host name of the database.' }),
      ]),
    ),
    DatabasePort: Type.Optional(
      Type.Intersect([
        DatabasePortSchema,
        Type.Any({ description: 'The port number where the database can be accessed.' }),
      ]),
    ),
    SecretManagerArn: Type.Optional(
      Type.Intersect([
        PoirotSecretManagerArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the AWS Secrets Manager role.',
        }),
      ]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([
        RDSDatabaseNameSchema,
        Type.Any({ description: 'The name of the RDS database.' }),
      ]),
    ),
    TableName: Type.Optional(
      Type.Intersect([
        TableNameSchema,
        Type.Any({ description: 'The name of the table in the database.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the role.' }),
      ]),
    ),
    VpcConfiguration: Type.Optional(
      Type.Intersect([
        VpcConfigurationSchema,
        Type.Any({
          description:
            'An object containing information about the Amazon Virtual Private Cloud (VPC) configuration.',
        }),
      ]),
    ),
  },
  {
    ref: 'RDSSourceConfig',
    description:
      'Contains information about the Amazon Relational Database Service (RDS) configuration.',
  },
)

export type RDSSourceConfig = Static<typeof RDSSourceConfigSchema>

export const RedshiftClusterIdentifierSchema = Type.String({
  ref: 'RedshiftClusterIdentifier',
  pattern: '^[a-z](?!.*--)(?!.*-$)[0-9a-z\\-]*$',
  minLength: 1,
  maxLength: 63,
})

export type RedshiftClusterIdentifier = Static<typeof RedshiftClusterIdentifierSchema>

export const RedshiftDatabaseNameSchema = Type.String({
  ref: 'RedshiftDatabaseName',
  pattern: '[a-zA-Z0-9_.]+',
  minLength: 1,
  maxLength: 100,
})

export type RedshiftDatabaseName = Static<typeof RedshiftDatabaseNameSchema>

export const RedshiftSourceConfigSchema = Type.Object(
  {
    ClusterIdentifier: Type.Optional(
      Type.Intersect([
        RedshiftClusterIdentifierSchema,
        Type.Any({ description: 'A string identifying the Redshift cluster.' }),
      ]),
    ),
    DatabaseHost: Type.Optional(
      Type.Intersect([
        DatabaseHostSchema,
        Type.Any({ description: 'The name of the database host.' }),
      ]),
    ),
    DatabasePort: Type.Optional(
      Type.Intersect([
        DatabasePortSchema,
        Type.Any({ description: 'The port number where the database can be accessed.' }),
      ]),
    ),
    SecretManagerArn: Type.Optional(
      Type.Intersect([
        PoirotSecretManagerArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the AWS Secrets Manager role.',
        }),
      ]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([
        RedshiftDatabaseNameSchema,
        Type.Any({ description: 'The Redshift database name.' }),
      ]),
    ),
    TableName: Type.Optional(
      Type.Intersect([
        TableNameSchema,
        Type.Any({ description: 'The table name of the Redshift database.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the role providing access to the database.',
        }),
      ]),
    ),
    VpcConfiguration: Type.Optional(
      Type.Intersect([
        VpcConfigurationSchema,
        Type.Any({
          description:
            'Contains information about the Amazon Virtual Private Cloud (VPC) configuration.',
        }),
      ]),
    ),
  },
  {
    ref: 'RedshiftSourceConfig',
    description: 'Provides information about the Amazon Redshift database configuration.',
  },
)

export type RedshiftSourceConfig = Static<typeof RedshiftSourceConfigSchema>

export const AthenaDatabaseNameSchema = Type.String({
  ref: 'AthenaDatabaseName',
  pattern: '[a-zA-Z0-9_]+',
  minLength: 1,
  maxLength: 255,
})

export type AthenaDatabaseName = Static<typeof AthenaDatabaseNameSchema>

export const AthenaDataCatalogSchema = Type.String({
  ref: 'AthenaDataCatalog',
  minLength: 1,
  maxLength: 256,
})

export type AthenaDataCatalog = Static<typeof AthenaDataCatalogSchema>

export const AthenaTableNameSchema = Type.String({
  ref: 'AthenaTableName',
  pattern: '[a-zA-Z0-9_]+',
  minLength: 1,
  maxLength: 128,
})

export type AthenaTableName = Static<typeof AthenaTableNameSchema>

export const AthenaWorkGroupNameSchema = Type.String({
  ref: 'AthenaWorkGroupName',
  pattern: '[a-zA-Z0-9._-]{1,128}',
  minLength: 1,
  maxLength: 128,
})

export type AthenaWorkGroupName = Static<typeof AthenaWorkGroupNameSchema>

export const AthenaS3ResultsPathSchema = Type.String({
  ref: 'AthenaS3ResultsPath',
  pattern: '^s3://[a-z0-9].+$',
  maxLength: 1024,
})

export type AthenaS3ResultsPath = Static<typeof AthenaS3ResultsPathSchema>

export const AthenaSourceConfigSchema = Type.Object(
  {
    RoleArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'An IAM role that gives Amazon Lookout for Metrics permission to access the data.',
        }),
      ]),
    ),
    DatabaseName: Type.Optional(
      Type.Intersect([AthenaDatabaseNameSchema, Type.Any({ description: "The database's name." })]),
    ),
    DataCatalog: Type.Optional(
      Type.Intersect([
        AthenaDataCatalogSchema,
        Type.Any({ description: "The database's data catalog." }),
      ]),
    ),
    TableName: Type.Optional(
      Type.Intersect([
        AthenaTableNameSchema,
        Type.Any({ description: "The database's table name." }),
      ]),
    ),
    WorkGroupName: Type.Optional(
      Type.Intersect([
        AthenaWorkGroupNameSchema,
        Type.Any({ description: "The database's work group name." }),
      ]),
    ),
    S3ResultsPath: Type.Optional(
      Type.Intersect([
        AthenaS3ResultsPathSchema,
        Type.Any({ description: "The database's results path." }),
      ]),
    ),
    BackTestConfiguration: Type.Optional(
      Type.Intersect([
        BackTestConfigurationSchema,
        Type.Any({ description: 'Settings for backtest mode.' }),
      ]),
    ),
  },
  { ref: 'AthenaSourceConfig', description: 'Details about an Amazon Athena datasource.' },
)

export type AthenaSourceConfig = Static<typeof AthenaSourceConfigSchema>

export const FilterOperationSchema = Type.Literal('EQUALS', { ref: 'FilterOperation' })

export type FilterOperation = Static<typeof FilterOperationSchema>

export const FilterSchema = Type.Object(
  {
    DimensionValue: Type.Optional(
      Type.Intersect([
        DimensionValueSchema,
        Type.Any({ description: 'The value that you want to include in the filter.' }),
      ]),
    ),
    FilterOperation: Type.Optional(
      Type.Intersect([FilterOperationSchema, Type.Any({ description: 'The condition to apply.' })]),
    ),
  },
  {
    ref: 'Filter',
    description:
      'Describes a filter for choosing a subset of dimension values. Each filter consists of the dimension that you want to include and the condition statement. The condition statement is specified in the <code>FilterOperation</code> object.',
  },
)

export type Filter = Static<typeof FilterSchema>

export const FilterListSchema = Type.Array(FilterSchema, { ref: 'FilterList', minItems: 1 })

export type FilterList = Static<typeof FilterListSchema>

export const MetricSetDimensionFilterSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ColumnNameSchema,
        Type.Any({ description: 'The dimension that you want to filter on.' }),
      ]),
    ),
    FilterList: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({ description: 'The list of filters that you are applying.' }),
      ]),
    ),
  },
  {
    ref: 'MetricSetDimensionFilter',
    description:
      'Describes a list of filters for choosing a subset of dimension values. Each filter consists of the dimension and one of its values that you want to include. When multiple dimensions or values are specified, the dimensions are joined with an AND operation and the values are joined with an OR operation. ',
  },
)

export type MetricSetDimensionFilter = Static<typeof MetricSetDimensionFilterSchema>

export const DeactivateAnomalyDetectorResponseSchema = Type.Object(
  {},
  { ref: 'DeactivateAnomalyDetectorResponse' },
)

export type DeactivateAnomalyDetectorResponse = Static<
  typeof DeactivateAnomalyDetectorResponseSchema
>

export const DeleteAlertResponseSchema = Type.Object({}, { ref: 'DeleteAlertResponse' })

export type DeleteAlertResponse = Static<typeof DeleteAlertResponseSchema>

export const DeleteAnomalyDetectorResponseSchema = Type.Object(
  {},
  { ref: 'DeleteAnomalyDetectorResponse' },
)

export type DeleteAnomalyDetectorResponse = Static<typeof DeleteAnomalyDetectorResponseSchema>

export const ActionSchema = Type.Object(
  {
    SNSConfiguration: Type.Optional(
      Type.Intersect([
        SNSConfigurationSchema,
        Type.Any({ description: 'A configuration for an Amazon SNS channel.' }),
      ]),
    ),
    LambdaConfiguration: Type.Optional(
      Type.Intersect([
        LambdaConfigurationSchema,
        Type.Any({ description: 'A configuration for an AWS Lambda channel.' }),
      ]),
    ),
  },
  {
    ref: 'Action',
    description:
      'A configuration that specifies the action to perform when anomalies are detected.',
  },
)

export type Action = Static<typeof ActionSchema>

export const AlertDescriptionSchema = Type.String({
  ref: 'AlertDescription',
  pattern: '.*\\S.*',
  maxLength: 256,
})

export type AlertDescription = Static<typeof AlertDescriptionSchema>

export const AlertNameSchema = Type.String({
  ref: 'AlertName',
  pattern: '^[a-zA-Z0-9][a-zA-Z0-9\\-_]*',
  minLength: 1,
  maxLength: 63,
})

export type AlertName = Static<typeof AlertNameSchema>

export const SensitivityThresholdSchema = Type.Integer({
  ref: 'SensitivityThreshold',
  minimum: 0,
  maximum: 100,
})

export type SensitivityThreshold = Static<typeof SensitivityThresholdSchema>

export const AlertTypeSchema = Type.Union([Type.Literal('SNS'), Type.Literal('LAMBDA')], {
  ref: 'AlertType',
})

export type AlertType = Static<typeof AlertTypeSchema>

export const AlertStatusSchema = Type.Union([Type.Literal('ACTIVE'), Type.Literal('INACTIVE')], {
  ref: 'AlertStatus',
})

export type AlertStatus = Static<typeof AlertStatusSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const AlertFiltersSchema = Type.Object(
  {
    MetricList: Type.Optional(
      Type.Intersect([
        MetricNameListSchema,
        Type.Any({ description: 'The list of measures that you want to get alerts for.' }),
      ]),
    ),
    DimensionFilterList: Type.Optional(
      Type.Intersect([
        DimensionFilterListSchema,
        Type.Any({
          description:
            'The list of DimensionFilter objects that are used for dimension-based filtering.',
        }),
      ]),
    ),
  },
  { ref: 'AlertFilters', description: 'The configuration of the alert filters.' },
)

export type AlertFilters = Static<typeof AlertFiltersSchema>

export const AlertSchema = Type.Object(
  {
    Action: Type.Optional(
      Type.Intersect([
        ActionSchema,
        Type.Any({ description: 'Action that will be triggered when there is an alert.' }),
      ]),
    ),
    AlertDescription: Type.Optional(
      Type.Intersect([
        AlertDescriptionSchema,
        Type.Any({ description: 'A description of the alert.' }),
      ]),
    ),
    AlertArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the alert.' })]),
    ),
    AnomalyDetectorArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the detector to which the alert is attached.' }),
      ]),
    ),
    AlertName: Type.Optional(
      Type.Intersect([AlertNameSchema, Type.Any({ description: 'The name of the alert.' })]),
    ),
    AlertSensitivityThreshold: Type.Optional(
      Type.Intersect([
        SensitivityThresholdSchema,
        Type.Any({ description: 'The minimum severity for an anomaly to trigger the alert.' }),
      ]),
    ),
    AlertType: Type.Optional(
      Type.Intersect([AlertTypeSchema, Type.Any({ description: 'The type of the alert.' })]),
    ),
    AlertStatus: Type.Optional(
      Type.Intersect([AlertStatusSchema, Type.Any({ description: 'The status of the alert.' })]),
    ),
    LastModificationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the alert was last modified.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the alert was created.' }),
      ]),
    ),
    AlertFilters: Type.Optional(
      Type.Intersect([
        AlertFiltersSchema,
        Type.Any({
          description:
            'The configuration of the alert filters, containing MetricList and DimensionFilter.',
        }),
      ]),
    ),
  },
  { ref: 'Alert', description: 'A configuration for Amazon SNS-integrated notifications.' },
)

export type Alert = Static<typeof AlertSchema>

export const DescribeAlertResponseSchema = Type.Object(
  {
    Alert: Type.Optional(
      Type.Intersect([
        AlertSchema,
        Type.Any({ description: 'Contains information about an alert.' }),
      ]),
    ),
  },
  { ref: 'DescribeAlertResponse' },
)

export type DescribeAlertResponse = Static<typeof DescribeAlertResponseSchema>

export const TimestampStringSchema = Type.String({
  ref: 'TimestampString',
  pattern:
    '^([12]\\d{3})-(1[0-2]|0[1-9])-(0[1-9]|[12]\\d|3[01])T([01]\\d|2[0-3]):([0-5]\\d):([0-5]\\d)(Z|(\\+|\\-)(0\\d|1[0-2]):([0-5]\\d)(\\[[[:alnum:]\\/\\_]+\\])?)$',
  maxLength: 60,
})

export type TimestampString = Static<typeof TimestampStringSchema>

export const AnomalyDetectionTaskStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('COMPLETED'),
    Type.Literal('FAILED'),
    Type.Literal('FAILED_TO_SCHEDULE'),
  ],
  { ref: 'AnomalyDetectionTaskStatus' },
)

export type AnomalyDetectionTaskStatus = Static<typeof AnomalyDetectionTaskStatusSchema>

export const AnomalyDetectionTaskStatusMessageSchema = Type.String({
  ref: 'AnomalyDetectionTaskStatusMessage',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 256,
})

export type AnomalyDetectionTaskStatusMessage = Static<
  typeof AnomalyDetectionTaskStatusMessageSchema
>

export const ExecutionStatusSchema = Type.Object(
  {
    Timestamp: Type.Optional(
      Type.Intersect([TimestampStringSchema, Type.Any({ description: "The run's timestamp." })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        AnomalyDetectionTaskStatusSchema,
        Type.Any({ description: "The run's status." }),
      ]),
    ),
    FailureReason: Type.Optional(
      Type.Intersect([
        AnomalyDetectionTaskStatusMessageSchema,
        Type.Any({ description: 'The reason that the run failed, if applicable.' }),
      ]),
    ),
  },
  { ref: 'ExecutionStatus', description: 'The status of an anomaly detector run.' },
)

export type ExecutionStatus = Static<typeof ExecutionStatusSchema>

export const ExecutionListSchema = Type.Array(ExecutionStatusSchema, { ref: 'ExecutionList' })

export type ExecutionList = Static<typeof ExecutionListSchema>

export const NextTokenSchema = Type.String({
  ref: 'NextToken',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 3000,
})

export type NextToken = Static<typeof NextTokenSchema>

export const DescribeAnomalyDetectionExecutionsResponseSchema = Type.Object(
  {
    ExecutionList: Type.Optional(
      Type.Intersect([ExecutionListSchema, Type.Any({ description: 'A list of detection jobs.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: "The pagination token that's included if more results are available.",
        }),
      ]),
    ),
  },
  { ref: 'DescribeAnomalyDetectionExecutionsResponse' },
)

export type DescribeAnomalyDetectionExecutionsResponse = Static<
  typeof DescribeAnomalyDetectionExecutionsResponseSchema
>

export const AnomalyDetectorNameSchema = Type.String({
  ref: 'AnomalyDetectorName',
  pattern: '^[a-zA-Z0-9][a-zA-Z0-9\\-_]*',
  minLength: 1,
  maxLength: 63,
})

export type AnomalyDetectorName = Static<typeof AnomalyDetectorNameSchema>

export const AnomalyDetectorDescriptionSchema = Type.String({
  ref: 'AnomalyDetectorDescription',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 256,
})

export type AnomalyDetectorDescription = Static<typeof AnomalyDetectorDescriptionSchema>

export const AnomalyDetectorConfigSummarySchema = Type.Object(
  {
    AnomalyDetectorFrequency: Type.Optional(
      Type.Intersect([
        FrequencySchema,
        Type.Any({ description: 'The interval at which the detector analyzes its source data.' }),
      ]),
    ),
  },
  {
    ref: 'AnomalyDetectorConfigSummary',
    description: "Contains information about a detector's configuration.",
  },
)

export type AnomalyDetectorConfigSummary = Static<typeof AnomalyDetectorConfigSummarySchema>

export const AnomalyDetectorStatusSchema = Type.Union(
  [
    Type.Literal('ACTIVE'),
    Type.Literal('ACTIVATING'),
    Type.Literal('DELETING'),
    Type.Literal('FAILED'),
    Type.Literal('INACTIVE'),
    Type.Literal('LEARNING'),
    Type.Literal('BACK_TEST_ACTIVATING'),
    Type.Literal('BACK_TEST_ACTIVE'),
    Type.Literal('BACK_TEST_COMPLETE'),
    Type.Literal('DEACTIVATED'),
    Type.Literal('DEACTIVATING'),
  ],
  { ref: 'AnomalyDetectorStatus' },
)

export type AnomalyDetectorStatus = Static<typeof AnomalyDetectorStatusSchema>

export const ErrorMessageSchema = Type.String({ ref: 'ErrorMessage', maxLength: 256 })

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const KmsKeyArnSchema = Type.String({
  ref: 'KmsKeyArn',
  pattern:
    'arn:aws.*:kms:.*:[0-9]{12}:key/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}',
  minLength: 20,
  maxLength: 2048,
})

export type KmsKeyArn = Static<typeof KmsKeyArnSchema>

export const AnomalyDetectorFailureTypeSchema = Type.Union(
  [
    Type.Literal('ACTIVATION_FAILURE'),
    Type.Literal('BACK_TEST_ACTIVATION_FAILURE'),
    Type.Literal('DELETION_FAILURE'),
    Type.Literal('DEACTIVATION_FAILURE'),
  ],
  { ref: 'AnomalyDetectorFailureType' },
)

export type AnomalyDetectorFailureType = Static<typeof AnomalyDetectorFailureTypeSchema>

export const DescribeAnomalyDetectorResponseSchema = Type.Object(
  {
    AnomalyDetectorArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the detector.' })]),
    ),
    AnomalyDetectorName: Type.Optional(
      Type.Intersect([
        AnomalyDetectorNameSchema,
        Type.Any({ description: 'The name of the detector.' }),
      ]),
    ),
    AnomalyDetectorDescription: Type.Optional(
      Type.Intersect([
        AnomalyDetectorDescriptionSchema,
        Type.Any({ description: 'A description of the detector.' }),
      ]),
    ),
    AnomalyDetectorConfig: Type.Optional(
      Type.Intersect([
        AnomalyDetectorConfigSummarySchema,
        Type.Any({ description: "Contains information about the detector's configuration." }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the detector was created.' }),
      ]),
    ),
    LastModificationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the detector was last modified.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        AnomalyDetectorStatusSchema,
        Type.Any({ description: 'The status of the detector.' }),
      ]),
    ),
    FailureReason: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({ description: 'The reason that the detector failed.' }),
      ]),
    ),
    KmsKeyArn: Type.Optional(
      Type.Intersect([
        KmsKeyArnSchema,
        Type.Any({ description: 'The ARN of the KMS key to use to encrypt your data.' }),
      ]),
    ),
    FailureType: Type.Optional(
      Type.Intersect([
        AnomalyDetectorFailureTypeSchema,
        Type.Any({ description: 'The process that caused the detector to fail.' }),
      ]),
    ),
  },
  { ref: 'DescribeAnomalyDetectorResponse' },
)

export type DescribeAnomalyDetectorResponse = Static<typeof DescribeAnomalyDetectorResponseSchema>

export const MetricSetNameSchema = Type.String({
  ref: 'MetricSetName',
  pattern: '^[a-zA-Z0-9][a-zA-Z0-9\\-_]*',
  minLength: 1,
  maxLength: 63,
})

export type MetricSetName = Static<typeof MetricSetNameSchema>

export const MetricSetDescriptionSchema = Type.String({
  ref: 'MetricSetDescription',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 256,
})

export type MetricSetDescription = Static<typeof MetricSetDescriptionSchema>

export const OffsetSchema = Type.Integer({ ref: 'Offset', minimum: 0, maximum: 432000 })

export type Offset = Static<typeof OffsetSchema>

export const MetricListSchema = Type.Array(MetricSchema, { ref: 'MetricList', minItems: 1 })

export type MetricList = Static<typeof MetricListSchema>

export const TimestampColumnSchema = Type.Object(
  {
    ColumnName: Type.Optional(
      Type.Intersect([
        ColumnNameSchema,
        Type.Any({ description: 'The name of the timestamp column.' }),
      ]),
    ),
    ColumnFormat: Type.Optional(
      Type.Intersect([
        DateTimeFormatSchema,
        Type.Any({ description: 'The format of the timestamp column.' }),
      ]),
    ),
  },
  {
    ref: 'TimestampColumn',
    description: 'Contains information about the column used to track time in a source data file.',
  },
)

export type TimestampColumn = Static<typeof TimestampColumnSchema>

export const DimensionListSchema = Type.Array(ColumnNameSchema, {
  ref: 'DimensionList',
  minItems: 1,
})

export type DimensionList = Static<typeof DimensionListSchema>

export const TimezoneSchema = Type.String({ ref: 'Timezone', pattern: '.*\\S.*', maxLength: 60 })

export type Timezone = Static<typeof TimezoneSchema>

export const MetricSourceSchema = Type.Object(
  {
    S3SourceConfig: Type.Optional(S3SourceConfigSchema),
    AppFlowConfig: Type.Optional(
      Type.Intersect([
        AppFlowConfigSchema,
        Type.Any({ description: 'Details about an AppFlow datasource.' }),
      ]),
    ),
    CloudWatchConfig: Type.Optional(
      Type.Intersect([
        CloudWatchConfigSchema,
        Type.Any({ description: 'Details about an Amazon CloudWatch monitoring datasource.' }),
      ]),
    ),
    RDSSourceConfig: Type.Optional(
      Type.Intersect([
        RDSSourceConfigSchema,
        Type.Any({
          description: 'Details about an Amazon Relational Database Service (RDS) datasource.',
        }),
      ]),
    ),
    RedshiftSourceConfig: Type.Optional(
      Type.Intersect([
        RedshiftSourceConfigSchema,
        Type.Any({ description: 'Details about an Amazon Redshift database datasource.' }),
      ]),
    ),
    AthenaSourceConfig: Type.Optional(
      Type.Intersect([
        AthenaSourceConfigSchema,
        Type.Any({ description: 'Details about an Amazon Athena datasource.' }),
      ]),
    ),
  },
  {
    ref: 'MetricSource',
    description: 'Contains information about source data used to generate metrics.',
  },
)

export type MetricSource = Static<typeof MetricSourceSchema>

export const MetricSetDimensionFilterListSchema = Type.Array(MetricSetDimensionFilterSchema, {
  ref: 'MetricSetDimensionFilterList',
})

export type MetricSetDimensionFilterList = Static<typeof MetricSetDimensionFilterListSchema>

export const DescribeMetricSetResponseSchema = Type.Object(
  {
    MetricSetArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the dataset.' })]),
    ),
    AnomalyDetectorArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the detector that contains the dataset.' }),
      ]),
    ),
    MetricSetName: Type.Optional(
      Type.Intersect([MetricSetNameSchema, Type.Any({ description: 'The name of the dataset.' })]),
    ),
    MetricSetDescription: Type.Optional(
      Type.Intersect([
        MetricSetDescriptionSchema,
        Type.Any({ description: "The dataset's description." }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the dataset was created.' }),
      ]),
    ),
    LastModificationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the dataset was last modified.' }),
      ]),
    ),
    Offset: Type.Optional(
      Type.Intersect([
        OffsetSchema,
        Type.Any({
          description:
            'After an interval ends, the amount of seconds that the detector waits before importing data. Offset is only supported for S3, Redshift, Athena and datasources.',
        }),
      ]),
    ),
    MetricList: Type.Optional(
      Type.Intersect([
        MetricListSchema,
        Type.Any({ description: 'A list of the metrics defined by the dataset.' }),
      ]),
    ),
    TimestampColumn: Type.Optional(
      Type.Intersect([
        TimestampColumnSchema,
        Type.Any({
          description:
            'Contains information about the column used for tracking time in your source data.',
        }),
      ]),
    ),
    DimensionList: Type.Optional(
      Type.Intersect([
        DimensionListSchema,
        Type.Any({ description: 'A list of the dimensions chosen for analysis.' }),
      ]),
    ),
    MetricSetFrequency: Type.Optional(
      Type.Intersect([
        FrequencySchema,
        Type.Any({ description: 'The interval at which the data will be analyzed for anomalies.' }),
      ]),
    ),
    Timezone: Type.Optional(
      Type.Intersect([
        TimezoneSchema,
        Type.Any({ description: "The time zone in which the dataset's data was recorded." }),
      ]),
    ),
    MetricSource: Type.Optional(
      Type.Intersect([
        MetricSourceSchema,
        Type.Any({ description: "Contains information about the dataset's source data." }),
      ]),
    ),
    DimensionFilterList: Type.Optional(
      Type.Intersect([
        MetricSetDimensionFilterListSchema,
        Type.Any({
          description: 'The dimensions and their values that were used to filter the dataset.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeMetricSetResponse' },
)

export type DescribeMetricSetResponse = Static<typeof DescribeMetricSetResponseSchema>

export const StringAttributeValueSchema = Type.String({ ref: 'StringAttributeValue' })

export type StringAttributeValue = Static<typeof StringAttributeValueSchema>

export const NumberAttributeValueSchema = Type.String({ ref: 'NumberAttributeValue' })

export type NumberAttributeValue = Static<typeof NumberAttributeValueSchema>

export const BinaryAttributeValueSchema = Type.String({ ref: 'BinaryAttributeValue' })

export type BinaryAttributeValue = Static<typeof BinaryAttributeValueSchema>

export const StringListAttributeValueSchema = Type.Array(StringAttributeValueSchema, {
  ref: 'StringListAttributeValue',
})

export type StringListAttributeValue = Static<typeof StringListAttributeValueSchema>

export const NumberListAttributeValueSchema = Type.Array(NumberAttributeValueSchema, {
  ref: 'NumberListAttributeValue',
})

export type NumberListAttributeValue = Static<typeof NumberListAttributeValueSchema>

export const BinaryListAttributeValueSchema = Type.Array(BinaryAttributeValueSchema, {
  ref: 'BinaryListAttributeValue',
})

export type BinaryListAttributeValue = Static<typeof BinaryListAttributeValueSchema>

export const AttributeValueSchema = Type.Object(
  {
    S: Type.Optional(
      Type.Intersect([StringAttributeValueSchema, Type.Any({ description: 'A string.' })]),
    ),
    N: Type.Optional(
      Type.Intersect([NumberAttributeValueSchema, Type.Any({ description: 'A number.' })]),
    ),
    B: Type.Optional(
      Type.Intersect([BinaryAttributeValueSchema, Type.Any({ description: 'A binary value.' })]),
    ),
    SS: Type.Optional(
      Type.Intersect([
        StringListAttributeValueSchema,
        Type.Any({ description: 'A list of strings.' }),
      ]),
    ),
    NS: Type.Optional(
      Type.Intersect([
        NumberListAttributeValueSchema,
        Type.Any({ description: 'A list of numbers.' }),
      ]),
    ),
    BS: Type.Optional(
      Type.Intersect([
        BinaryListAttributeValueSchema,
        Type.Any({ description: 'A list of binary values.' }),
      ]),
    ),
  },
  { ref: 'AttributeValue', description: 'An attribute value.' },
)

export type AttributeValue = Static<typeof AttributeValueSchema>

export const ConfidenceSchema = Type.Union(
  [Type.Literal('HIGH'), Type.Literal('LOW'), Type.Literal('NONE')],
  { ref: 'Confidence' },
)

export type Confidence = Static<typeof ConfidenceSchema>

export const MessageSchema = Type.String({ ref: 'Message' })

export type Message = Static<typeof MessageSchema>

export const DetectedFieldSchema = Type.Object(
  {
    Value: Type.Optional(
      Type.Intersect([AttributeValueSchema, Type.Any({ description: "The field's value." })]),
    ),
    Confidence: Type.Optional(
      Type.Intersect([ConfidenceSchema, Type.Any({ description: "The field's confidence." })]),
    ),
    Message: Type.Optional(
      Type.Intersect([MessageSchema, Type.Any({ description: "The field's message." })]),
    ),
  },
  { ref: 'DetectedField', description: 'An inferred field.' },
)

export type DetectedField = Static<typeof DetectedFieldSchema>

export const DetectedCsvFormatDescriptorSchema = Type.Object(
  {
    FileCompression: Type.Optional(
      Type.Intersect([
        DetectedFieldSchema,
        Type.Any({ description: "The format's file compression." }),
      ]),
    ),
    Charset: Type.Optional(
      Type.Intersect([DetectedFieldSchema, Type.Any({ description: "The format's charset." })]),
    ),
    ContainsHeader: Type.Optional(
      Type.Intersect([
        DetectedFieldSchema,
        Type.Any({ description: 'Whether the format includes a header.' }),
      ]),
    ),
    Delimiter: Type.Optional(
      Type.Intersect([DetectedFieldSchema, Type.Any({ description: "The format's delimiter." })]),
    ),
    HeaderList: Type.Optional(
      Type.Intersect([DetectedFieldSchema, Type.Any({ description: "The format's header list." })]),
    ),
    QuoteSymbol: Type.Optional(
      Type.Intersect([
        DetectedFieldSchema,
        Type.Any({ description: "The format's quote symbol." }),
      ]),
    ),
  },
  { ref: 'DetectedCsvFormatDescriptor', description: 'Properties of an inferred CSV format.' },
)

export type DetectedCsvFormatDescriptor = Static<typeof DetectedCsvFormatDescriptorSchema>

export const DetectedJsonFormatDescriptorSchema = Type.Object(
  {
    FileCompression: Type.Optional(
      Type.Intersect([
        DetectedFieldSchema,
        Type.Any({ description: "The format's file compression." }),
      ]),
    ),
    Charset: Type.Optional(
      Type.Intersect([
        DetectedFieldSchema,
        Type.Any({ description: "The format's character set." }),
      ]),
    ),
  },
  { ref: 'DetectedJsonFormatDescriptor', description: 'A detected JSON format descriptor.' },
)

export type DetectedJsonFormatDescriptor = Static<typeof DetectedJsonFormatDescriptorSchema>

export const DetectedFileFormatDescriptorSchema = Type.Object(
  {
    CsvFormatDescriptor: Type.Optional(
      Type.Intersect([
        DetectedCsvFormatDescriptorSchema,
        Type.Any({ description: 'Details about a CSV format.' }),
      ]),
    ),
    JsonFormatDescriptor: Type.Optional(
      Type.Intersect([
        DetectedJsonFormatDescriptorSchema,
        Type.Any({ description: 'Details about a JSON format.' }),
      ]),
    ),
  },
  { ref: 'DetectedFileFormatDescriptor', description: 'Properties of an inferred data format.' },
)

export type DetectedFileFormatDescriptor = Static<typeof DetectedFileFormatDescriptorSchema>

export const DetectedS3SourceConfigSchema = Type.Object(
  {
    FileFormatDescriptor: Type.Optional(
      Type.Intersect([
        DetectedFileFormatDescriptorSchema,
        Type.Any({ description: "The source's file format descriptor." }),
      ]),
    ),
  },
  { ref: 'DetectedS3SourceConfig', description: 'An inferred source configuration.' },
)

export type DetectedS3SourceConfig = Static<typeof DetectedS3SourceConfigSchema>

export const DetectedMetricSourceSchema = Type.Object(
  {
    S3SourceConfig: Type.Optional(
      Type.Intersect([
        DetectedS3SourceConfigSchema,
        Type.Any({ description: "The data source's source configuration." }),
      ]),
    ),
  },
  { ref: 'DetectedMetricSource', description: 'An inferred data source.' },
)

export type DetectedMetricSource = Static<typeof DetectedMetricSourceSchema>

export const DetectedMetricSetConfigSchema = Type.Object(
  {
    Offset: Type.Optional(
      Type.Intersect([DetectedFieldSchema, Type.Any({ description: "The dataset's offset." })]),
    ),
    MetricSetFrequency: Type.Optional(
      Type.Intersect([DetectedFieldSchema, Type.Any({ description: "The dataset's interval." })]),
    ),
    MetricSource: Type.Optional(
      Type.Intersect([
        DetectedMetricSourceSchema,
        Type.Any({ description: "The dataset's data source." }),
      ]),
    ),
  },
  { ref: 'DetectedMetricSetConfig', description: 'An inferred dataset configuration.' },
)

export type DetectedMetricSetConfig = Static<typeof DetectedMetricSetConfigSchema>

export const DetectMetricSetConfigResponseSchema = Type.Object(
  {
    DetectedMetricSetConfig: Type.Optional(
      Type.Intersect([
        DetectedMetricSetConfigSchema,
        Type.Any({ description: 'The inferred dataset configuration for the datasource.' }),
      ]),
    ),
  },
  { ref: 'DetectMetricSetConfigResponse' },
)

export type DetectMetricSetConfigResponse = Static<typeof DetectMetricSetConfigResponseSchema>

export const AutoDetectionS3SourceConfigSchema = Type.Object(
  {
    TemplatedPathList: Type.Optional(
      Type.Intersect([
        TemplatedPathListSchema,
        Type.Any({ description: "The config's templated path list." }),
      ]),
    ),
    HistoricalDataPathList: Type.Optional(
      Type.Intersect([
        HistoricalDataPathListSchema,
        Type.Any({ description: "The config's historical data path list." }),
      ]),
    ),
  },
  { ref: 'AutoDetectionS3SourceConfig', description: 'An auto detection source config.' },
)

export type AutoDetectionS3SourceConfig = Static<typeof AutoDetectionS3SourceConfigSchema>

export const UUIDSchema = Type.String({
  ref: 'UUID',
  pattern: '[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}',
  maxLength: 63,
})

export type UUID = Static<typeof UUIDSchema>

export const ScoreSchema = Type.Number({ ref: 'Score', minimum: 0, maximum: 100 })

export type Score = Static<typeof ScoreSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const DimensionValueContributionSchema = Type.Object(
  {
    DimensionValue: Type.Optional(
      Type.Intersect([
        DimensionValueSchema,
        Type.Any({ description: 'The value of the dimension.' }),
      ]),
    ),
    ContributionScore: Type.Optional(
      Type.Intersect([ScoreSchema, Type.Any({ description: 'The severity score of the value.' })]),
    ),
  },
  {
    ref: 'DimensionValueContribution',
    description: 'The severity of a value of a dimension that contributed to an anomaly.',
  },
)

export type DimensionValueContribution = Static<typeof DimensionValueContributionSchema>

export const DimensionValueContributionListSchema = Type.Array(DimensionValueContributionSchema, {
  ref: 'DimensionValueContributionList',
})

export type DimensionValueContributionList = Static<typeof DimensionValueContributionListSchema>

export const DimensionContributionSchema = Type.Object(
  {
    DimensionName: Type.Optional(
      Type.Intersect([ColumnNameSchema, Type.Any({ description: 'The name of the dimension.' })]),
    ),
    DimensionValueContributionList: Type.Optional(
      Type.Intersect([
        DimensionValueContributionListSchema,
        Type.Any({ description: 'A list of dimension values that contributed to the anomaly.' }),
      ]),
    ),
  },
  {
    ref: 'DimensionContribution',
    description: 'Details about a dimension that contributed to an anomaly.',
  },
)

export type DimensionContribution = Static<typeof DimensionContributionSchema>

export const DimensionContributionListSchema = Type.Array(DimensionContributionSchema, {
  ref: 'DimensionContributionList',
})

export type DimensionContributionList = Static<typeof DimensionContributionListSchema>

export const ContributionMatrixSchema = Type.Object(
  {
    DimensionContributionList: Type.Optional(
      Type.Intersect([
        DimensionContributionListSchema,
        Type.Any({ description: 'A list of contributing dimensions.' }),
      ]),
    ),
  },
  {
    ref: 'ContributionMatrix',
    description: 'Details about dimensions that contributed to an anomaly.',
  },
)

export type ContributionMatrix = Static<typeof ContributionMatrixSchema>

export const MetricLevelImpactSchema = Type.Object(
  {
    MetricName: Type.Optional(
      Type.Intersect([MetricNameSchema, Type.Any({ description: 'The name of the measure.' })]),
    ),
    NumTimeSeries: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of anomalous metrics for the measure.' }),
      ]),
    ),
    ContributionMatrix: Type.Optional(
      Type.Intersect([
        ContributionMatrixSchema,
        Type.Any({ description: 'Details about the dimensions that contributed to the anomaly.' }),
      ]),
    ),
  },
  { ref: 'MetricLevelImpact', description: 'Details about a measure affected by an anomaly.' },
)

export type MetricLevelImpact = Static<typeof MetricLevelImpactSchema>

export const MetricLevelImpactListSchema = Type.Array(MetricLevelImpactSchema, {
  ref: 'MetricLevelImpactList',
})

export type MetricLevelImpactList = Static<typeof MetricLevelImpactListSchema>

export const AnomalyGroupSchema = Type.Object(
  {
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampStringSchema,
        Type.Any({ description: 'The start time for the group.' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampStringSchema,
        Type.Any({ description: 'The end time for the group.' }),
      ]),
    ),
    AnomalyGroupId: Type.Optional(
      Type.Intersect([UUIDSchema, Type.Any({ description: 'The ID of the anomaly group.' })]),
    ),
    AnomalyGroupScore: Type.Optional(
      Type.Intersect([ScoreSchema, Type.Any({ description: 'The severity score of the group.' })]),
    ),
    PrimaryMetricName: Type.Optional(
      Type.Intersect([
        MetricNameSchema,
        Type.Any({ description: 'The name of the primary affected measure for the group.' }),
      ]),
    ),
    MetricLevelImpactList: Type.Optional(
      Type.Intersect([
        MetricLevelImpactListSchema,
        Type.Any({ description: 'A list of measures affected by the anomaly.' }),
      ]),
    ),
  },
  { ref: 'AnomalyGroup', description: 'A group of anomalous metrics' },
)

export type AnomalyGroup = Static<typeof AnomalyGroupSchema>

export const GetAnomalyGroupResponseSchema = Type.Object(
  {
    AnomalyGroup: Type.Optional(
      Type.Intersect([
        AnomalyGroupSchema,
        Type.Any({ description: 'Details about the anomaly group.' }),
      ]),
    ),
  },
  { ref: 'GetAnomalyGroupResponse' },
)

export type GetAnomalyGroupResponse = Static<typeof GetAnomalyGroupResponseSchema>

export const DataQualityMetricTypeSchema = Type.Union(
  [
    Type.Literal('COLUMN_COMPLETENESS'),
    Type.Literal('DIMENSION_UNIQUENESS'),
    Type.Literal('TIME_SERIES_COUNT'),
    Type.Literal('ROWS_PROCESSED'),
    Type.Literal('ROWS_PARTIAL_COMPLIANCE'),
    Type.Literal('INVALID_ROWS_COMPLIANCE'),
    Type.Literal('BACKTEST_TRAINING_DATA_START_TIME_STAMP'),
    Type.Literal('BACKTEST_TRAINING_DATA_END_TIME_STAMP'),
    Type.Literal('BACKTEST_INFERENCE_DATA_START_TIME_STAMP'),
    Type.Literal('BACKTEST_INFERENCE_DATA_END_TIME_STAMP'),
  ],
  { ref: 'DataQualityMetricType' },
)

export type DataQualityMetricType = Static<typeof DataQualityMetricTypeSchema>

export const DataQualityMetricDescriptionSchema = Type.String({
  ref: 'DataQualityMetricDescription',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 256,
})

export type DataQualityMetricDescription = Static<typeof DataQualityMetricDescriptionSchema>

export const RelatedColumnNameSchema = Type.String({
  ref: 'RelatedColumnName',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 256,
})

export type RelatedColumnName = Static<typeof RelatedColumnNameSchema>

export const DoubleSchema = Type.Number({ ref: 'Double' })

export type Double = Static<typeof DoubleSchema>

export const DataQualityMetricSchema = Type.Object(
  {
    MetricType: Type.Optional(
      Type.Intersect([
        DataQualityMetricTypeSchema,
        Type.Any({ description: 'The name of the data quality metric.' }),
      ]),
    ),
    MetricDescription: Type.Optional(
      Type.Intersect([
        DataQualityMetricDescriptionSchema,
        Type.Any({ description: 'A description of the data quality metric.' }),
      ]),
    ),
    RelatedColumnName: Type.Optional(
      Type.Intersect([
        RelatedColumnNameSchema,
        Type.Any({ description: 'The column that is being monitored.' }),
      ]),
    ),
    MetricValue: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({ description: 'The value of the data quality metric.' }),
      ]),
    ),
  },
  {
    ref: 'DataQualityMetric',
    description:
      'An array that describes a data quality metric. Each <code>DataQualityMetric</code> object contains the data quality metric name, its value, a description of the metric, and the affected column.',
  },
)

export type DataQualityMetric = Static<typeof DataQualityMetricSchema>

export const DataQualityMetricListSchema = Type.Array(DataQualityMetricSchema, {
  ref: 'DataQualityMetricList',
})

export type DataQualityMetricList = Static<typeof DataQualityMetricListSchema>

export const MetricSetDataQualityMetricSchema = Type.Object(
  {
    MetricSetArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the data quality metric array.',
        }),
      ]),
    ),
    DataQualityMetricList: Type.Optional(
      Type.Intersect([
        DataQualityMetricListSchema,
        Type.Any({
          description:
            'The array of data quality metrics contained in the data quality metric set.',
        }),
      ]),
    ),
  },
  {
    ref: 'MetricSetDataQualityMetric',
    description:
      'An array of <code>DataQualityMetric</code> objects that describes one or more data quality metrics.',
  },
)

export type MetricSetDataQualityMetric = Static<typeof MetricSetDataQualityMetricSchema>

export const MetricSetDataQualityMetricListSchema = Type.Array(MetricSetDataQualityMetricSchema, {
  ref: 'MetricSetDataQualityMetricList',
})

export type MetricSetDataQualityMetricList = Static<typeof MetricSetDataQualityMetricListSchema>

export const AnomalyDetectorDataQualityMetricSchema = Type.Object(
  {
    StartTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The start time for the data quality metrics collection.' }),
      ]),
    ),
    MetricSetDataQualityMetricList: Type.Optional(
      Type.Intersect([
        MetricSetDataQualityMetricListSchema,
        Type.Any({
          description:
            'An array of <code>DataQualityMetricList</code> objects. Each object in the array contains information about a data quality metric.',
        }),
      ]),
    ),
  },
  {
    ref: 'AnomalyDetectorDataQualityMetric',
    description:
      'Aggregated details about the data quality metrics collected for the <code>AnomalyDetectorArn</code> provided in the <a>GetDataQualityMetrics</a> object.',
  },
)

export type AnomalyDetectorDataQualityMetric = Static<typeof AnomalyDetectorDataQualityMetricSchema>

export const AnomalyDetectorDataQualityMetricListSchema = Type.Array(
  AnomalyDetectorDataQualityMetricSchema,
  { ref: 'AnomalyDetectorDataQualityMetricList' },
)

export type AnomalyDetectorDataQualityMetricList = Static<
  typeof AnomalyDetectorDataQualityMetricListSchema
>

export const GetDataQualityMetricsResponseSchema = Type.Object(
  {
    AnomalyDetectorDataQualityMetricList: Type.Optional(
      Type.Intersect([
        AnomalyDetectorDataQualityMetricListSchema,
        Type.Any({
          description:
            'A list of the data quality metrics for the <code>AnomalyDetectorArn</code> that you requested.',
        }),
      ]),
    ),
  },
  { ref: 'GetDataQualityMetricsResponse' },
)

export type GetDataQualityMetricsResponse = Static<typeof GetDataQualityMetricsResponseSchema>

export const TimeSeriesIdSchema = Type.String({
  ref: 'TimeSeriesId',
  pattern: '.*\\S.*',
  maxLength: 520,
})

export type TimeSeriesId = Static<typeof TimeSeriesIdSchema>

export const TimeSeriesFeedbackSchema = Type.Object(
  {
    TimeSeriesId: Type.Optional(
      Type.Intersect([TimeSeriesIdSchema, Type.Any({ description: 'The ID of the metric.' })]),
    ),
    IsAnomaly: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Feedback on whether the metric is a legitimate anomaly.' }),
      ]),
    ),
  },
  {
    ref: 'TimeSeriesFeedback',
    description: 'Details about feedback submitted for an anomalous metric.',
  },
)

export type TimeSeriesFeedback = Static<typeof TimeSeriesFeedbackSchema>

export const TimeSeriesFeedbackListSchema = Type.Array(TimeSeriesFeedbackSchema, {
  ref: 'TimeSeriesFeedbackList',
})

export type TimeSeriesFeedbackList = Static<typeof TimeSeriesFeedbackListSchema>

export const GetFeedbackResponseSchema = Type.Object(
  {
    AnomalyGroupTimeSeriesFeedback: Type.Optional(
      Type.Intersect([
        TimeSeriesFeedbackListSchema,
        Type.Any({ description: 'Feedback for an anomalous metric.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: "The pagination token that's included if more results are available.",
        }),
      ]),
    ),
  },
  { ref: 'GetFeedbackResponse' },
)

export type GetFeedbackResponse = Static<typeof GetFeedbackResponseSchema>

export const HeaderValueSchema = Type.String({ ref: 'HeaderValue' })

export type HeaderValue = Static<typeof HeaderValueSchema>

export const HeaderValueListSchema = Type.Array(HeaderValueSchema, { ref: 'HeaderValueList' })

export type HeaderValueList = Static<typeof HeaderValueListSchema>

export const DataItemSchema = Type.String({ ref: 'DataItem' })

export type DataItem = Static<typeof DataItemSchema>

export const SampleRowSchema = Type.Array(DataItemSchema, { ref: 'SampleRow' })

export type SampleRow = Static<typeof SampleRowSchema>

export const SampleRowsSchema = Type.Array(SampleRowSchema, { ref: 'SampleRows' })

export type SampleRows = Static<typeof SampleRowsSchema>

export const GetSampleDataResponseSchema = Type.Object(
  {
    HeaderValues: Type.Optional(
      Type.Intersect([
        HeaderValueListSchema,
        Type.Any({ description: 'A list of header labels for the records.' }),
      ]),
    ),
    SampleRows: Type.Optional(
      Type.Intersect([SampleRowsSchema, Type.Any({ description: 'A list of records.' })]),
    ),
  },
  { ref: 'GetSampleDataResponse' },
)

export type GetSampleDataResponse = Static<typeof GetSampleDataResponseSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMap',
  minProperties: 1,
  maxProperties: 50,
})

export type TagMap = Static<typeof TagMapSchema>

export const AlertSummarySchema = Type.Object(
  {
    AlertArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the alert.' })]),
    ),
    AnomalyDetectorArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the detector to which the alert is attached.' }),
      ]),
    ),
    AlertName: Type.Optional(
      Type.Intersect([AlertNameSchema, Type.Any({ description: 'The name of the alert.' })]),
    ),
    AlertSensitivityThreshold: Type.Optional(
      Type.Intersect([
        SensitivityThresholdSchema,
        Type.Any({ description: 'The minimum severity for an anomaly to trigger the alert.' }),
      ]),
    ),
    AlertType: Type.Optional(
      Type.Intersect([AlertTypeSchema, Type.Any({ description: 'The type of the alert.' })]),
    ),
    AlertStatus: Type.Optional(
      Type.Intersect([AlertStatusSchema, Type.Any({ description: 'The status of the alert.' })]),
    ),
    LastModificationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the alert was last modified.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the alert was created.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The alert\'s <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a>.',
        }),
      ]),
    ),
  },
  { ref: 'AlertSummary', description: "Provides a summary of an alert's configuration." },
)

export type AlertSummary = Static<typeof AlertSummarySchema>

export const AlertSummaryListSchema = Type.Array(AlertSummarySchema, { ref: 'AlertSummaryList' })

export type AlertSummaryList = Static<typeof AlertSummaryListSchema>

export const ListAlertsResponseSchema = Type.Object(
  {
    AlertSummaryList: Type.Optional(
      Type.Intersect([
        AlertSummaryListSchema,
        Type.Any({ description: 'Contains information about an alert.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, the service returns this token. To retrieve the next set of results, use this token in the next request.',
        }),
      ]),
    ),
  },
  { ref: 'ListAlertsResponse' },
)

export type ListAlertsResponse = Static<typeof ListAlertsResponseSchema>

export const AnomalyDetectorSummarySchema = Type.Object(
  {
    AnomalyDetectorArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the detector.' })]),
    ),
    AnomalyDetectorName: Type.Optional(
      Type.Intersect([
        AnomalyDetectorNameSchema,
        Type.Any({ description: 'The name of the detector.' }),
      ]),
    ),
    AnomalyDetectorDescription: Type.Optional(
      Type.Intersect([
        AnomalyDetectorDescriptionSchema,
        Type.Any({ description: 'A description of the detector.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the detector was created.' }),
      ]),
    ),
    LastModificationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the detector was last modified.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        AnomalyDetectorStatusSchema,
        Type.Any({ description: 'The status of detector.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The detector\'s <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'AnomalyDetectorSummary',
    description: 'Contains information about an an anomaly detector.',
  },
)

export type AnomalyDetectorSummary = Static<typeof AnomalyDetectorSummarySchema>

export const AnomalyDetectorSummaryListSchema = Type.Array(AnomalyDetectorSummarySchema, {
  ref: 'AnomalyDetectorSummaryList',
})

export type AnomalyDetectorSummaryList = Static<typeof AnomalyDetectorSummaryListSchema>

export const ListAnomalyDetectorsResponseSchema = Type.Object(
  {
    AnomalyDetectorSummaryList: Type.Optional(
      Type.Intersect([
        AnomalyDetectorSummaryListSchema,
        Type.Any({
          description: 'A list of anomaly detectors in the account in the current region.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, the service returns this token. To retrieve the next set of results, use the token in the next request.',
        }),
      ]),
    ),
  },
  { ref: 'ListAnomalyDetectorsResponse' },
)

export type ListAnomalyDetectorsResponse = Static<typeof ListAnomalyDetectorsResponseSchema>

export const RelationshipTypeSchema = Type.Union(
  [Type.Literal('CAUSE_OF_INPUT_ANOMALY_GROUP'), Type.Literal('EFFECT_OF_INPUT_ANOMALY_GROUP')],
  { ref: 'RelationshipType' },
)

export type RelationshipType = Static<typeof RelationshipTypeSchema>

export const MetricChangePercentageSchema = Type.Number({
  ref: 'MetricChangePercentage',
  minimum: 0,
  maximum: 100,
})

export type MetricChangePercentage = Static<typeof MetricChangePercentageSchema>

export const InterMetricImpactDetailsSchema = Type.Object(
  {
    MetricName: Type.Optional(
      Type.Intersect([MetricNameSchema, Type.Any({ description: 'The name of the measure.' })]),
    ),
    AnomalyGroupId: Type.Optional(
      Type.Intersect([UUIDSchema, Type.Any({ description: 'The ID of the anomaly group.' })]),
    ),
    RelationshipType: Type.Optional(
      Type.Intersect([
        RelationshipTypeSchema,
        Type.Any({
          description:
            'Whether a measure is a potential cause of the anomaly group (<code>CAUSE_OF_INPUT_ANOMALY_GROUP</code>), or whether the measure is impacted by the anomaly group (<code>EFFECT_OF_INPUT_ANOMALY_GROUP</code>).',
        }),
      ]),
    ),
    ContributionPercentage: Type.Optional(
      Type.Intersect([
        MetricChangePercentageSchema,
        Type.Any({
          description:
            'For potential causes (<code>CAUSE_OF_INPUT_ANOMALY_GROUP</code>), the percentage contribution the measure has in causing the anomalies.',
        }),
      ]),
    ),
  },
  {
    ref: 'InterMetricImpactDetails',
    description:
      '<p>Aggregated details about the measures contributing to the anomaly group, and the measures potentially impacted by the anomaly group.</p> <p/>',
  },
)

export type InterMetricImpactDetails = Static<typeof InterMetricImpactDetailsSchema>

export const InterMetricImpactListSchema = Type.Array(InterMetricImpactDetailsSchema, {
  ref: 'InterMetricImpactList',
})

export type InterMetricImpactList = Static<typeof InterMetricImpactListSchema>

export const ListAnomalyGroupRelatedMetricsResponseSchema = Type.Object(
  {
    InterMetricImpactList: Type.Optional(
      Type.Intersect([
        InterMetricImpactListSchema,
        Type.Any({
          description:
            'Aggregated details about the measures contributing to the anomaly group, and the measures potentially impacted by the anomaly group.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: "The pagination token that's included if more results are available.",
        }),
      ]),
    ),
  },
  { ref: 'ListAnomalyGroupRelatedMetricsResponse' },
)

export type ListAnomalyGroupRelatedMetricsResponse = Static<
  typeof ListAnomalyGroupRelatedMetricsResponseSchema
>

export const AnomalyGroupSummarySchema = Type.Object(
  {
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampStringSchema,
        Type.Any({ description: 'The start time for the group.' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampStringSchema,
        Type.Any({ description: 'The end time for the group.' }),
      ]),
    ),
    AnomalyGroupId: Type.Optional(
      Type.Intersect([UUIDSchema, Type.Any({ description: 'The ID of the anomaly group.' })]),
    ),
    AnomalyGroupScore: Type.Optional(
      Type.Intersect([ScoreSchema, Type.Any({ description: 'The severity score of the group.' })]),
    ),
    PrimaryMetricName: Type.Optional(
      Type.Intersect([
        MetricNameSchema,
        Type.Any({ description: 'The name of the primary affected measure for the group.' }),
      ]),
    ),
  },
  { ref: 'AnomalyGroupSummary', description: 'Details about a group of anomalous metrics.' },
)

export type AnomalyGroupSummary = Static<typeof AnomalyGroupSummarySchema>

export const AnomalyGroupSummaryListSchema = Type.Array(AnomalyGroupSummarySchema, {
  ref: 'AnomalyGroupSummaryList',
})

export type AnomalyGroupSummaryList = Static<typeof AnomalyGroupSummaryListSchema>

export const ItemizedMetricStatsSchema = Type.Object(
  {
    MetricName: Type.Optional(
      Type.Intersect([ColumnNameSchema, Type.Any({ description: 'The name of the measure.' })]),
    ),
    OccurrenceCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of times that the measure appears.' }),
      ]),
    ),
  },
  {
    ref: 'ItemizedMetricStats',
    description: 'Aggregated statistics about a measure affected by an anomaly.',
  },
)

export type ItemizedMetricStats = Static<typeof ItemizedMetricStatsSchema>

export const ItemizedMetricStatsListSchema = Type.Array(ItemizedMetricStatsSchema, {
  ref: 'ItemizedMetricStatsList',
})

export type ItemizedMetricStatsList = Static<typeof ItemizedMetricStatsListSchema>

export const AnomalyGroupStatisticsSchema = Type.Object(
  {
    EvaluationStartDate: Type.Optional(
      Type.Intersect([
        TimestampStringSchema,
        Type.Any({ description: 'The start of the time range that was searched.' }),
      ]),
    ),
    TotalCount: Type.Optional(
      Type.Intersect([IntegerSchema, Type.Any({ description: 'The number of groups found.' })]),
    ),
    ItemizedMetricStatsList: Type.Optional(
      Type.Intersect([
        ItemizedMetricStatsListSchema,
        Type.Any({ description: 'Statistics for individual metrics within the group.' }),
      ]),
    ),
  },
  {
    ref: 'AnomalyGroupStatistics',
    description: 'Aggregated statistics for a group of anomalous metrics.',
  },
)

export type AnomalyGroupStatistics = Static<typeof AnomalyGroupStatisticsSchema>

export const ListAnomalyGroupSummariesResponseSchema = Type.Object(
  {
    AnomalyGroupSummaryList: Type.Optional(
      Type.Intersect([
        AnomalyGroupSummaryListSchema,
        Type.Any({ description: 'A list of anomaly group summaries.' }),
      ]),
    ),
    AnomalyGroupStatistics: Type.Optional(
      Type.Intersect([
        AnomalyGroupStatisticsSchema,
        Type.Any({ description: 'Aggregated details about the anomaly groups.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: "The pagination token that's included if more results are available.",
        }),
      ]),
    ),
  },
  { ref: 'ListAnomalyGroupSummariesResponse' },
)

export type ListAnomalyGroupSummariesResponse = Static<
  typeof ListAnomalyGroupSummariesResponseSchema
>

export const TimestampListSchema = Type.Array(TimestampStringSchema, { ref: 'TimestampList' })

export type TimestampList = Static<typeof TimestampListSchema>

export const DimensionNameValueSchema = Type.Object(
  {
    DimensionName: Type.Intersect([
      ColumnNameSchema,
      Type.Any({ description: 'The name of the dimension.' }),
    ]),
    DimensionValue: Type.Intersect([
      DimensionValueSchema,
      Type.Any({ description: 'The value of the dimension.' }),
    ]),
  },
  { ref: 'DimensionNameValue', description: 'A dimension name and value.' },
)

export type DimensionNameValue = Static<typeof DimensionNameValueSchema>

export const DimensionNameValueListSchema = Type.Array(DimensionNameValueSchema, {
  ref: 'DimensionNameValueList',
})

export type DimensionNameValueList = Static<typeof DimensionNameValueListSchema>

export const MetricValueSchema = Type.Number({ ref: 'MetricValue' })

export type MetricValue = Static<typeof MetricValueSchema>

export const MetricValueListSchema = Type.Array(MetricValueSchema, { ref: 'MetricValueList' })

export type MetricValueList = Static<typeof MetricValueListSchema>

export const TimeSeriesSchema = Type.Object(
  {
    TimeSeriesId: Type.Intersect([
      TimeSeriesIdSchema,
      Type.Any({ description: 'The ID of the metric.' }),
    ]),
    DimensionList: Type.Intersect([
      DimensionNameValueListSchema,
      Type.Any({ description: 'The dimensions of the metric.' }),
    ]),
    MetricValueList: Type.Intersect([
      MetricValueListSchema,
      Type.Any({ description: 'The values for the metric.' }),
    ]),
  },
  {
    ref: 'TimeSeries',
    description:
      'Details about a metric. A metric is an aggregation of the values of a measure for a dimension value, such as <i>availability</i> in the <i>us-east-1</i> Region.',
  },
)

export type TimeSeries = Static<typeof TimeSeriesSchema>

export const TimeSeriesListSchema = Type.Array(TimeSeriesSchema, { ref: 'TimeSeriesList' })

export type TimeSeriesList = Static<typeof TimeSeriesListSchema>

export const ListAnomalyGroupTimeSeriesResponseSchema = Type.Object(
  {
    AnomalyGroupId: Type.Optional(
      Type.Intersect([UUIDSchema, Type.Any({ description: 'The ID of the anomaly group.' })]),
    ),
    MetricName: Type.Optional(
      Type.Intersect([
        MetricNameSchema,
        Type.Any({ description: 'The name of the measure field.' }),
      ]),
    ),
    TimestampList: Type.Optional(
      Type.Intersect([
        TimestampListSchema,
        Type.Any({ description: 'Timestamps for the anomalous metrics.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: "The pagination token that's included if more results are available.",
        }),
      ]),
    ),
    TimeSeriesList: Type.Optional(
      Type.Intersect([
        TimeSeriesListSchema,
        Type.Any({ description: 'A list of anomalous metrics.' }),
      ]),
    ),
  },
  { ref: 'ListAnomalyGroupTimeSeriesResponse' },
)

export type ListAnomalyGroupTimeSeriesResponse = Static<
  typeof ListAnomalyGroupTimeSeriesResponseSchema
>

export const MetricSetSummarySchema = Type.Object(
  {
    MetricSetArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the dataset.' })]),
    ),
    AnomalyDetectorArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN of the detector to which the dataset belongs.' }),
      ]),
    ),
    MetricSetDescription: Type.Optional(
      Type.Intersect([
        MetricSetDescriptionSchema,
        Type.Any({ description: 'The description of the dataset.' }),
      ]),
    ),
    MetricSetName: Type.Optional(
      Type.Intersect([MetricSetNameSchema, Type.Any({ description: 'The name of the dataset.' })]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the dataset was created.' }),
      ]),
    ),
    LastModificationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the dataset was last modified.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'The dataset\'s <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a>.',
        }),
      ]),
    ),
  },
  { ref: 'MetricSetSummary', description: 'Contains information about a dataset.' },
)

export type MetricSetSummary = Static<typeof MetricSetSummarySchema>

export const MetricSetSummaryListSchema = Type.Array(MetricSetSummarySchema, {
  ref: 'MetricSetSummaryList',
})

export type MetricSetSummaryList = Static<typeof MetricSetSummaryListSchema>

export const ListMetricSetsResponseSchema = Type.Object(
  {
    MetricSetSummaryList: Type.Optional(
      Type.Intersect([
        MetricSetSummaryListSchema,
        Type.Any({
          description:
            'A list of the datasets in the AWS Region, with configuration details for each.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, the list call returns this token. To retrieve the next set of results, use the token in the next list request. ',
        }),
      ]),
    ),
  },
  { ref: 'ListMetricSetsResponse' },
)

export type ListMetricSetsResponse = Static<typeof ListMetricSetsResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: "The resource's tags." })]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const PutFeedbackResponseSchema = Type.Object({}, { ref: 'PutFeedbackResponse' })

export type PutFeedbackResponse = Static<typeof PutFeedbackResponseSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const UpdateAlertResponseSchema = Type.Object(
  {
    AlertArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the updated alert.' })]),
    ),
  },
  { ref: 'UpdateAlertResponse' },
)

export type UpdateAlertResponse = Static<typeof UpdateAlertResponseSchema>

export const UpdateAnomalyDetectorResponseSchema = Type.Object(
  {
    AnomalyDetectorArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the updated detector.' })]),
    ),
  },
  { ref: 'UpdateAnomalyDetectorResponse' },
)

export type UpdateAnomalyDetectorResponse = Static<typeof UpdateAnomalyDetectorResponseSchema>

export const UpdateMetricSetResponseSchema = Type.Object(
  {
    MetricSetArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the dataset.' })]),
    ),
  },
  { ref: 'UpdateMetricSetResponse' },
)

export type UpdateMetricSetResponse = Static<typeof UpdateMetricSetResponseSchema>

export const ActivateAnomalyDetectorRequestSchema = Type.Object(
  {
    AnomalyDetectorArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the anomaly detector.' }),
    ]),
  },
  { ref: 'ActivateAnomalyDetectorRequest' },
)

export type ActivateAnomalyDetectorRequest = Static<typeof ActivateAnomalyDetectorRequestSchema>

export const AnomalyDetectorConfigSchema = Type.Object(
  {
    AnomalyDetectorFrequency: Type.Optional(
      Type.Intersect([
        FrequencySchema,
        Type.Any({ description: 'The frequency at which the detector analyzes its source data.' }),
      ]),
    ),
  },
  {
    ref: 'AnomalyDetectorConfig',
    description: "Contains information about a detector's configuration.",
  },
)

export type AnomalyDetectorConfig = Static<typeof AnomalyDetectorConfigSchema>

export const AnomalyGroupTimeSeriesSchema = Type.Object(
  {
    AnomalyGroupId: Type.Intersect([
      UUIDSchema,
      Type.Any({ description: 'The ID of the anomaly group.' }),
    ]),
    TimeSeriesId: Type.Optional(
      Type.Intersect([TimeSeriesIdSchema, Type.Any({ description: 'The ID of the metric.' })]),
    ),
  },
  { ref: 'AnomalyGroupTimeSeries', description: 'An anomalous metric in an anomaly group.' },
)

export type AnomalyGroupTimeSeries = Static<typeof AnomalyGroupTimeSeriesSchema>

export const AnomalyGroupTimeSeriesFeedbackSchema = Type.Object(
  {
    AnomalyGroupId: Type.Intersect([
      UUIDSchema,
      Type.Any({ description: 'The ID of the anomaly group.' }),
    ]),
    TimeSeriesId: Type.Intersect([
      TimeSeriesIdSchema,
      Type.Any({ description: 'The ID of the metric.' }),
    ]),
    IsAnomaly: Type.Intersect([
      BooleanSchema,
      Type.Any({ description: 'Feedback on whether the metric is a legitimate anomaly.' }),
    ]),
  },
  { ref: 'AnomalyGroupTimeSeriesFeedback', description: 'Feedback for an anomalous metric.' },
)

export type AnomalyGroupTimeSeriesFeedback = Static<typeof AnomalyGroupTimeSeriesFeedbackSchema>

export const AutoDetectionMetricSourceSchema = Type.Object(
  {
    S3SourceConfig: Type.Optional(
      Type.Intersect([
        AutoDetectionS3SourceConfigSchema,
        Type.Any({ description: "The source's source config." }),
      ]),
    ),
  },
  { ref: 'AutoDetectionMetricSource', description: 'An auto detection metric source.' },
)

export type AutoDetectionMetricSource = Static<typeof AutoDetectionMetricSourceSchema>

export const BackTestAnomalyDetectorRequestSchema = Type.Object(
  {
    AnomalyDetectorArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
    ]),
  },
  { ref: 'BackTestAnomalyDetectorRequest' },
)

export type BackTestAnomalyDetectorRequest = Static<typeof BackTestAnomalyDetectorRequestSchema>

export const CreateAlertRequestSchema = Type.Object(
  {
    AlertName: Type.Intersect([
      AlertNameSchema,
      Type.Any({ description: 'The name of the alert.' }),
    ]),
    AlertSensitivityThreshold: Type.Optional(
      Type.Intersect([
        SensitivityThresholdSchema,
        Type.Any({
          description: 'An integer from 0 to 100 specifying the alert sensitivity threshold.',
        }),
      ]),
    ),
    AlertDescription: Type.Optional(
      Type.Intersect([
        AlertDescriptionSchema,
        Type.Any({ description: 'A description of the alert.' }),
      ]),
    ),
    AnomalyDetectorArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the detector to which the alert is attached.' }),
    ]),
    Action: Type.Intersect([
      ActionSchema,
      Type.Any({ description: 'Action that will be triggered when there is an alert.' }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the alert.',
        }),
      ]),
    ),
    AlertFilters: Type.Optional(
      Type.Intersect([
        AlertFiltersSchema,
        Type.Any({
          description:
            'The configuration of the alert filters, containing MetricList and DimensionFilterList.',
        }),
      ]),
    ),
  },
  { ref: 'CreateAlertRequest' },
)

export type CreateAlertRequest = Static<typeof CreateAlertRequestSchema>

export const CreateAnomalyDetectorRequestSchema = Type.Object(
  {
    AnomalyDetectorName: Type.Intersect([
      AnomalyDetectorNameSchema,
      Type.Any({ description: 'The name of the detector.' }),
    ]),
    AnomalyDetectorDescription: Type.Optional(
      Type.Intersect([
        AnomalyDetectorDescriptionSchema,
        Type.Any({ description: 'A description of the detector.' }),
      ]),
    ),
    AnomalyDetectorConfig: Type.Intersect([
      AnomalyDetectorConfigSchema,
      Type.Any({
        description: 'Contains information about the configuration of the anomaly detector.',
      }),
    ]),
    KmsKeyArn: Type.Optional(
      Type.Intersect([
        KmsKeyArnSchema,
        Type.Any({ description: 'The ARN of the KMS key to use to encrypt your data.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the anomaly detector.',
        }),
      ]),
    ),
  },
  { ref: 'CreateAnomalyDetectorRequest' },
)

export type CreateAnomalyDetectorRequest = Static<typeof CreateAnomalyDetectorRequestSchema>

export const CreateMetricSetRequestSchema = Type.Object(
  {
    AnomalyDetectorArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the anomaly detector that will use the dataset.' }),
    ]),
    MetricSetName: Type.Intersect([
      MetricSetNameSchema,
      Type.Any({ description: 'The name of the dataset.' }),
    ]),
    MetricSetDescription: Type.Optional(
      Type.Intersect([
        MetricSetDescriptionSchema,
        Type.Any({ description: 'A description of the dataset you are creating.' }),
      ]),
    ),
    MetricList: Type.Intersect([
      MetricListSchema,
      Type.Any({ description: 'A list of metrics that the dataset will contain.' }),
    ]),
    Offset: Type.Optional(
      Type.Intersect([
        OffsetSchema,
        Type.Any({
          description:
            'After an interval ends, the amount of seconds that the detector waits before importing data. Offset is only supported for S3, Redshift, Athena and datasources.',
        }),
      ]),
    ),
    TimestampColumn: Type.Optional(
      Type.Intersect([
        TimestampColumnSchema,
        Type.Any({
          description:
            'Contains information about the column used for tracking time in your source data.',
        }),
      ]),
    ),
    DimensionList: Type.Optional(
      Type.Intersect([
        DimensionListSchema,
        Type.Any({ description: 'A list of the fields you want to treat as dimensions.' }),
      ]),
    ),
    MetricSetFrequency: Type.Optional(
      Type.Intersect([
        FrequencySchema,
        Type.Any({
          description: 'The frequency with which the source data will be analyzed for anomalies.',
        }),
      ]),
    ),
    MetricSource: Type.Intersect([
      MetricSourceSchema,
      Type.Any({
        description: 'Contains information about how the source data should be interpreted.',
      }),
    ]),
    Timezone: Type.Optional(
      Type.Intersect([
        TimezoneSchema,
        Type.Any({ description: 'The time zone in which your source data was recorded.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({
          description:
            'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the dataset.',
        }),
      ]),
    ),
    DimensionFilterList: Type.Optional(
      Type.Intersect([
        MetricSetDimensionFilterListSchema,
        Type.Any({
          description: 'A list of filters that specify which data is kept for anomaly detection.',
        }),
      ]),
    ),
  },
  { ref: 'CreateMetricSetRequest' },
)

export type CreateMetricSetRequest = Static<typeof CreateMetricSetRequestSchema>

export const DeactivateAnomalyDetectorRequestSchema = Type.Object(
  {
    AnomalyDetectorArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
    ]),
  },
  { ref: 'DeactivateAnomalyDetectorRequest' },
)

export type DeactivateAnomalyDetectorRequest = Static<typeof DeactivateAnomalyDetectorRequestSchema>

export const DeleteAlertRequestSchema = Type.Object(
  {
    AlertArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the alert to delete.' }),
    ]),
  },
  { ref: 'DeleteAlertRequest' },
)

export type DeleteAlertRequest = Static<typeof DeleteAlertRequestSchema>

export const DeleteAnomalyDetectorRequestSchema = Type.Object(
  {
    AnomalyDetectorArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the detector to delete.' }),
    ]),
  },
  { ref: 'DeleteAnomalyDetectorRequest' },
)

export type DeleteAnomalyDetectorRequest = Static<typeof DeleteAnomalyDetectorRequestSchema>

export const DescribeAlertRequestSchema = Type.Object(
  {
    AlertArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the alert to describe.' }),
    ]),
  },
  { ref: 'DescribeAlertRequest' },
)

export type DescribeAlertRequest = Static<typeof DescribeAlertRequestSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const DescribeAnomalyDetectionExecutionsRequestSchema = Type.Object(
  {
    AnomalyDetectorArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
    ]),
    Timestamp: Type.Optional(
      Type.Intersect([
        TimestampStringSchema,
        Type.Any({ description: 'The timestamp of the anomaly detection job.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The number of items to return in the response.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
        }),
      ]),
    ),
  },
  { ref: 'DescribeAnomalyDetectionExecutionsRequest' },
)

export type DescribeAnomalyDetectionExecutionsRequest = Static<
  typeof DescribeAnomalyDetectionExecutionsRequestSchema
>

export const DescribeAnomalyDetectorRequestSchema = Type.Object(
  {
    AnomalyDetectorArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the detector to describe.' }),
    ]),
  },
  { ref: 'DescribeAnomalyDetectorRequest' },
)

export type DescribeAnomalyDetectorRequest = Static<typeof DescribeAnomalyDetectorRequestSchema>

export const DescribeMetricSetRequestSchema = Type.Object(
  {
    MetricSetArn: Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the dataset.' })]),
  },
  { ref: 'DescribeMetricSetRequest' },
)

export type DescribeMetricSetRequest = Static<typeof DescribeMetricSetRequestSchema>

export const DetectMetricSetConfigRequestSchema = Type.Object(
  {
    AnomalyDetectorArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'An anomaly detector ARN.' }),
    ]),
    AutoDetectionMetricSource: Type.Intersect([
      AutoDetectionMetricSourceSchema,
      Type.Any({ description: 'A data source.' }),
    ]),
  },
  { ref: 'DetectMetricSetConfigRequest' },
)

export type DetectMetricSetConfigRequest = Static<typeof DetectMetricSetConfigRequestSchema>

export const GetAnomalyGroupRequestSchema = Type.Object(
  {
    AnomalyGroupId: Type.Intersect([
      UUIDSchema,
      Type.Any({ description: 'The ID of the anomaly group.' }),
    ]),
    AnomalyDetectorArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
    ]),
  },
  { ref: 'GetAnomalyGroupRequest' },
)

export type GetAnomalyGroupRequest = Static<typeof GetAnomalyGroupRequestSchema>

export const GetDataQualityMetricsRequestSchema = Type.Object(
  {
    AnomalyDetectorArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the anomaly detector that you want to investigate.',
      }),
    ]),
    MetricSetArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of a specific data quality metric set.',
        }),
      ]),
    ),
  },
  { ref: 'GetDataQualityMetricsRequest' },
)

export type GetDataQualityMetricsRequest = Static<typeof GetDataQualityMetricsRequestSchema>

export const GetFeedbackRequestSchema = Type.Object(
  {
    AnomalyDetectorArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
    ]),
    AnomalyGroupTimeSeriesFeedback: Type.Intersect([
      AnomalyGroupTimeSeriesSchema,
      Type.Any({ description: 'The anomalous metric and group ID.' }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
        }),
      ]),
    ),
  },
  { ref: 'GetFeedbackRequest' },
)

export type GetFeedbackRequest = Static<typeof GetFeedbackRequestSchema>

export const SampleDataS3SourceConfigSchema = Type.Object(
  {
    RoleArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the role.' }),
    ]),
    TemplatedPathList: Type.Optional(
      Type.Intersect([
        TemplatedPathListSchema,
        Type.Any({ description: 'An array of strings containing the list of templated paths.' }),
      ]),
    ),
    HistoricalDataPathList: Type.Optional(
      Type.Intersect([
        HistoricalDataPathListSchema,
        Type.Any({
          description: 'An array of strings containing the historical set of data paths.',
        }),
      ]),
    ),
    FileFormatDescriptor: FileFormatDescriptorSchema,
  },
  {
    ref: 'SampleDataS3SourceConfig',
    description: 'Contains information about the source configuration in Amazon S3.',
  },
)

export type SampleDataS3SourceConfig = Static<typeof SampleDataS3SourceConfigSchema>

export const GetSampleDataRequestSchema = Type.Object(
  {
    S3SourceConfig: Type.Optional(
      Type.Intersect([
        SampleDataS3SourceConfigSchema,
        Type.Any({ description: 'A datasource bucket in Amazon S3.' }),
      ]),
    ),
  },
  { ref: 'GetSampleDataRequest' },
)

export type GetSampleDataRequest = Static<typeof GetSampleDataRequestSchema>

export const ListAlertsRequestSchema = Type.Object(
  {
    AnomalyDetectorArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: "The ARN of the alert's detector." })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the result of the previous request is truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description: 'The maximum number of results that will be displayed by the request.',
        }),
      ]),
    ),
  },
  { ref: 'ListAlertsRequest' },
)

export type ListAlertsRequest = Static<typeof ListAlertsRequestSchema>

export const ListAnomalyDetectorsRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
      ]),
    ),
  },
  { ref: 'ListAnomalyDetectorsRequest' },
)

export type ListAnomalyDetectorsRequest = Static<typeof ListAnomalyDetectorsRequestSchema>

export const ListAnomalyGroupRelatedMetricsRequestSchema = Type.Object(
  {
    AnomalyDetectorArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
    ]),
    AnomalyGroupId: Type.Intersect([
      UUIDSchema,
      Type.Any({ description: 'The ID of the anomaly group.' }),
    ]),
    RelationshipTypeFilter: Type.Optional(
      Type.Intersect([
        RelationshipTypeSchema,
        Type.Any({
          description:
            'Filter for potential causes (<code>CAUSE_OF_INPUT_ANOMALY_GROUP</code>) or downstream effects (<code>EFFECT_OF_INPUT_ANOMALY_GROUP</code>) of the anomaly group.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
        }),
      ]),
    ),
  },
  { ref: 'ListAnomalyGroupRelatedMetricsRequest' },
)

export type ListAnomalyGroupRelatedMetricsRequest = Static<
  typeof ListAnomalyGroupRelatedMetricsRequestSchema
>

export const ListAnomalyGroupSummariesRequestSchema = Type.Object(
  {
    AnomalyDetectorArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
    ]),
    SensitivityThreshold: Type.Intersect([
      SensitivityThresholdSchema,
      Type.Any({ description: 'The minimum severity score for inclusion in the output.' }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
        }),
      ]),
    ),
  },
  { ref: 'ListAnomalyGroupSummariesRequest' },
)

export type ListAnomalyGroupSummariesRequest = Static<typeof ListAnomalyGroupSummariesRequestSchema>

export const ListAnomalyGroupTimeSeriesRequestSchema = Type.Object(
  {
    AnomalyDetectorArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
    ]),
    AnomalyGroupId: Type.Intersect([
      UUIDSchema,
      Type.Any({ description: 'The ID of the anomaly group.' }),
    ]),
    MetricName: Type.Intersect([
      MetricNameSchema,
      Type.Any({ description: 'The name of the measure field.' }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
        }),
      ]),
    ),
  },
  { ref: 'ListAnomalyGroupTimeSeriesRequest' },
)

export type ListAnomalyGroupTimeSeriesRequest = Static<
  typeof ListAnomalyGroupTimeSeriesRequestSchema
>

export const ListMetricSetsRequestSchema = Type.Object(
  {
    AnomalyDetectorArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The ARN of the anomaly detector containing the metrics sets to list.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
        }),
      ]),
    ),
  },
  { ref: 'ListMetricSetsRequest' },
)

export type ListMetricSetsRequest = Static<typeof ListMetricSetsRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const PutFeedbackRequestSchema = Type.Object(
  {
    AnomalyDetectorArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
    ]),
    AnomalyGroupTimeSeriesFeedback: Type.Intersect([
      AnomalyGroupTimeSeriesFeedbackSchema,
      Type.Any({ description: 'Feedback for an anomalous metric.' }),
    ]),
  },
  { ref: 'PutFeedbackRequest' },
)

export type PutFeedbackRequest = Static<typeof PutFeedbackRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 1,
  maxItems: 50,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagMapSchema,
      Type.Any({
        description:
          'Tags to apply to the resource. Tag keys and values can contain letters, numbers, spaces, and the following symbols: <code>_.:/=+@-</code> ',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateAlertRequestSchema = Type.Object(
  {
    AlertArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the alert to update.' }),
    ]),
    AlertDescription: Type.Optional(
      Type.Intersect([
        AlertDescriptionSchema,
        Type.Any({ description: 'A description of the alert.' }),
      ]),
    ),
    AlertSensitivityThreshold: Type.Optional(
      Type.Intersect([
        SensitivityThresholdSchema,
        Type.Any({
          description: 'An integer from 0 to 100 specifying the alert sensitivity threshold.',
        }),
      ]),
    ),
    Action: Type.Optional(
      Type.Intersect([
        ActionSchema,
        Type.Any({ description: 'Action that will be triggered when there is an alert.' }),
      ]),
    ),
    AlertFilters: Type.Optional(
      Type.Intersect([
        AlertFiltersSchema,
        Type.Any({
          description:
            'The configuration of the alert filters, containing MetricList and DimensionFilterList.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateAlertRequest' },
)

export type UpdateAlertRequest = Static<typeof UpdateAlertRequestSchema>

export const UpdateAnomalyDetectorRequestSchema = Type.Object(
  {
    AnomalyDetectorArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the detector to update.' }),
    ]),
    KmsKeyArn: Type.Optional(
      Type.Intersect([
        KmsKeyArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of an AWS KMS encryption key.' }),
      ]),
    ),
    AnomalyDetectorDescription: Type.Optional(
      Type.Intersect([
        AnomalyDetectorDescriptionSchema,
        Type.Any({ description: 'The updated detector description.' }),
      ]),
    ),
    AnomalyDetectorConfig: Type.Optional(
      Type.Intersect([
        AnomalyDetectorConfigSchema,
        Type.Any({
          description:
            'Contains information about the configuration to which the detector will be updated.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateAnomalyDetectorRequest' },
)

export type UpdateAnomalyDetectorRequest = Static<typeof UpdateAnomalyDetectorRequestSchema>

export const UpdateMetricSetRequestSchema = Type.Object(
  {
    MetricSetArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The ARN of the dataset to update.' }),
    ]),
    MetricSetDescription: Type.Optional(
      Type.Intersect([
        MetricSetDescriptionSchema,
        Type.Any({ description: "The dataset's description." }),
      ]),
    ),
    MetricList: Type.Optional(
      Type.Intersect([MetricListSchema, Type.Any({ description: 'The metric list.' })]),
    ),
    Offset: Type.Optional(
      Type.Intersect([
        OffsetSchema,
        Type.Any({
          description:
            'After an interval ends, the amount of seconds that the detector waits before importing data. Offset is only supported for S3, Redshift, Athena and datasources.',
        }),
      ]),
    ),
    TimestampColumn: Type.Optional(
      Type.Intersect([TimestampColumnSchema, Type.Any({ description: 'The timestamp column.' })]),
    ),
    DimensionList: Type.Optional(
      Type.Intersect([DimensionListSchema, Type.Any({ description: 'The dimension list.' })]),
    ),
    MetricSetFrequency: Type.Optional(
      Type.Intersect([FrequencySchema, Type.Any({ description: "The dataset's interval." })]),
    ),
    MetricSource: Type.Optional(MetricSourceSchema),
    DimensionFilterList: Type.Optional(
      Type.Intersect([
        MetricSetDimensionFilterListSchema,
        Type.Any({
          description:
            'Describes a list of filters for choosing specific dimensions and specific values. Each filter consists of the dimension and one of its values that you want to include. When multiple dimensions or values are specified, the dimensions are joined with an AND operation and the values are joined with an OR operation.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateMetricSetRequest' },
)

export type UpdateMetricSetRequest = Static<typeof UpdateMetricSetRequestSchema>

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
